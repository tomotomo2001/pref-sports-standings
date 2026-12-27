#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
===============================================================================
日本プロスポーツ8大リーグ 順位データ自動取得・更新スクリプト
ファイル：scripts/fetch_standings.py

【役割】
- 対象8競技（全16ディビジョン）の公式順位ページから最新順位テーブルを取得し、
  data/standings_data.json を安全に自動更新します。
- GitHub Actions（毎日 JST 03:00 自動実行）および手動実行に対応しています。

【フェイルセーフ安全装置（重要）】
1. 競技・ディビジョンごとに try-except で完全独立実行。1つのリーグが
   シーズンオフやHTML構造変更で取得失敗しても、他リーグの更新を止めません。
2. 取得件数が0件、または規定チーム数未満・数値異常が検出された場合は、
   既存データを絶対に破壊・上書きせず「前回の正常データ」をそのまま保持します。
3. 少なくとも1つ以上のディビジョンが正常更新された場合のみ、先頭の
   "updated_at"（JST日付）を更新し、一時ファイル経由でアトミック保存します。

【カスタマイズ・デバッグ方法】
- テスト実行（JSONを書き換えず確認）:
    python scripts/fetch_standings.py --dry-run
- 特定リーグのみテスト:
    python scripts/fetch_standings.py --league jleague --dry-run
===============================================================================
"""

import argparse
import json
import os
import re
import sys
import unicodedata
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests
from bs4 import BeautifulSoup

# ▼ パス定義（リポジトリルート基準）
ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
MASTER_PATH = DATA_DIR / "teams_master.json"
STANDINGS_PATH = DATA_DIR / "standings_data.json"
FALLBACK_JS_PATH = DATA_DIR / "fallback_data.js"

# ▼ 日本標準時（JST = UTC+9）
JST = timezone(timedelta(hours=9))

# ▼ HTTPリクエスト共通設定（公式サイトへ負荷をかけない丁寧なタイムアウト＆UA）
REQUEST_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (compatible; PrefSportsStandingsBot/1.0; "
        "+https://github.com/regional-sports-standings)"
    ),
    "Accept-Language": "ja,en;q=0.8",
}
REQUEST_TIMEOUT_SEC = 20


# =============================================================================
# ▼ 対象8競技・16ディビジョンの公開順位表URL定義
#   ※ シーズン替わりや公式サイトリニューアルでURLが変わった場合はここを修正してください。
#   ※ Tリーグは除外済み。
# =============================================================================
LEAGUE_SOURCES: List[Dict[str, Any]] = [
    # 1. サッカー（Jリーグ）
    {
        "league": "jleague",
        "division": "j1",
        "url": "https://www.jleague.jp/standings/j1/",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 14,
        "parser": "soccer_points",
    },
    {
        "league": "jleague",
        "division": "j2",
        "url": "https://www.jleague.jp/standings/j2/",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 14,
        "parser": "soccer_points",
    },
    {
        "league": "jleague",
        "division": "j3",
        "url": "https://www.jleague.jp/standings/j3/",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 14,
        "parser": "soccer_points",
    },
    # 2. バスケットボール（Bリーグ）
    {
        "league": "bleague",
        "division": "b1",
        "url": "https://www.bleague.jp/standings/?tab=1",
        "columns": ["rank", "team", "played", "won", "lost", "win_pct", "gb"],
        "min_teams": 16,
        "parser": "win_pct_gb",
    },
    {
        "league": "bleague",
        "division": "b2",
        "url": "https://www.bleague.jp/standings/?tab=2",
        "columns": ["rank", "team", "played", "won", "lost", "win_pct", "gb"],
        "min_teams": 10,
        "parser": "win_pct_gb",
    },
    # 3. プロ野球（NPB）
    {
        "league": "npb",
        "division": "central",
        "url": "https://npb.jp/bis/2026/stats/",
        "columns": ["rank", "team", "played", "won", "lost", "drawn", "win_pct", "gb"],
        "min_teams": 6,
        "parser": "npb_table",
    },
    {
        "league": "npb",
        "division": "pacific",
        "url": "https://npb.jp/bis/2026/stats/",
        "columns": ["rank", "team", "played", "won", "lost", "drawn", "win_pct", "gb"],
        "min_teams": 6,
        "parser": "npb_table",
    },
    # 4. 女子サッカー（WEリーグ）
    {
        "league": "weleague",
        "division": "we",
        "url": "https://weleague.jp/standings/",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 8,
        "parser": "soccer_points",
    },
    # 5. ラグビー（ジャパンラグビー リーグワン）
    {
        "league": "leagueone",
        "division": "d1",
        "url": "https://league-one.jp/standings/?year=2026&t1=0",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 8,
        "parser": "soccer_points",
    },
    {
        "league": "leagueone",
        "division": "d2",
        "url": "https://league-one.jp/standings/?year=2026&t1=1",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 6,
        "parser": "soccer_points",
    },
    {
        "league": "leagueone",
        "division": "d3",
        "url": "https://league-one.jp/standings/?year=2026&t1=2",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 4,
        "parser": "soccer_points",
    },
    # 6. バレーボール（大同生命SV.LEAGUE）
    {
        "league": "svleague",
        "division": "men",
        "url": "https://www.svleague.jp/match/sv/men/standings/",
        "columns": ["rank", "team", "played", "won", "lost", "win_pct", "points"],
        "min_teams": 6,
        "parser": "volley_table",
    },
    {
        "league": "svleague",
        "division": "women",
        "url": "https://www.svleague.jp/match/sv/women/standings/",
        "columns": ["rank", "team", "played", "won", "lost", "win_pct", "points"],
        "min_teams": 8,
        "parser": "volley_table",
    },
    # 7. バレーボール（大同生命SV.LEAGUE GROWTH / 旧vleague枠）
    {
        "league": "vleague",
        "division": "men",
        "url": "https://www.svleague.jp/match/svg/men/standings/",
        "columns": ["rank", "team", "played", "won", "lost", "win_pct", "points"],
        "min_teams": 8,
        "parser": "volley_table",
    },
    {
        "league": "vleague",
        "division": "women",
        "url": "https://www.svleague.jp/match/svg/women/standings/",
        "columns": ["rank", "team", "played", "won", "lost", "win_pct", "points"],
        "min_teams": 6,
        "parser": "volley_table",
    },
    # 8. アイスホッケー（アジアリーグアイスホッケー）
    {
        "league": "alhockey",
        "division": "asia",
        "url": "https://asiaicehockey.com/standings",
        "columns": ["rank", "team", "played", "won", "lost", "gd", "points"],
        "min_teams": 4,
        "parser": "hockey_points",
    },
]


# =============================================================================
# ▼ テキスト正規化・チーム名照合ヘルパー
# =============================================================================
def normalize_text(text: str) -> str:
    """全角半角・空白・記号ゆらぎを吸収してチーム名照合精度を高める。"""
    s = unicodedata.normalize("NFKC", text or "")
    s = re.sub(r"[\s ・\.\-‐−_（）()\[\]]+", "", s)
    return s.lower()


def build_team_matcher(
    master_data: Dict[str, Any], league_id: str, division_id: str
) -> List[Tuple[str, Dict[str, Any]]]:
    """対象リーグ・ディビジョンの照合辞書（長い名称を優先マッチ）を作成する。"""
    candidates: List[Tuple[str, Dict[str, Any]]] = []
    for team in master_data.get("teams", []):
        if team.get("league") != league_id or team.get("division") != division_id:
            continue
        names = [team["name"]] + list(team.get("aliases", []))
        for nm in names:
            norm = normalize_text(nm)
            if norm:
                candidates.append((norm, team))
    # 誤一致を防ぐため長い文字列から先に照合
    candidates.sort(key=lambda item: len(item[0]), reverse=True)
    return candidates


def match_team(
    raw_name: str, matcher: List[Tuple[str, Dict[str, Any]]]
) -> Optional[Dict[str, Any]]:
    """HTMLセルの文字列からマスターデータ内のチーム定義を特定する。"""
    norm = normalize_text(raw_name)
    if not norm:
        return None
    for key, team in matcher:
        if key == norm:
            return team
    for key, team in matcher:
        if len(key) >= 2 and (key in norm or norm in key):
            return team
    return None


def parse_int(val: str) -> Optional[int]:
    """整数値を安全に抽出（取得不能時は None）。"""
    s = unicodedata.normalize("NFKC", val or "").strip()
    m = re.search(r"-?\d+", s)
    return int(m.group(0)) if m else None


def parse_float_pct(val: str) -> Optional[str]:
    """勝率（.580 / 0.580 / 58.0% など）を .XXX 形式へ正規化する。"""
    s = unicodedata.normalize("NFKC", val or "").strip()
    m = re.search(r"(\d+\.\d+|\.\d+)", s)
    if not m:
        return None
    num = float(m.group(1))
    if num > 1.0:
        num = num / 100.0
    if num < 0 or num > 1.0:
        return None
    formatted = f"{num:.3f}"
    return formatted[1:] if formatted.startswith("0.") else formatted


def format_gd(val: str) -> str:
    """得失点差を +12 / -5 / 0 形式へ統一する。"""
    n = parse_int(val)
    if n is None:
        return "0"
    if n > 0:
        return f"+{n}"
    return str(n)


# =============================================================================
# ▼ HTML順位テーブルの汎用・競技別パーサー
# =============================================================================
def fetch_html(url: str) -> BeautifulSoup:
    """公開順位ページを取得してBeautifulSoupオブジェクトを返す。"""
    resp = requests.get(url, headers=REQUEST_HEADERS, timeout=REQUEST_TIMEOUT_SEC)
    resp.raise_for_status()
    # 文字化け対策：見かけ上のエンコーディングを優先採用
    if resp.encoding is None or resp.encoding.lower() == "iso-8859-1":
        resp.encoding = resp.apparent_encoding or "utf-8"
    return BeautifulSoup(resp.text, "html.parser")


def extract_rows_from_tables(
    soup: BeautifulSoup,
    matcher: List[Tuple[str, Dict[str, Any]]],
    parser_kind: str,
) -> List[Dict[str, Any]]:
    """
    ページ内のすべての <table> を走査し、対象ディビジョンのチーム名を
    地区別テーブルなどに分割されていてもすべて合算して抽出する。
    """
    merged_rows: List[Dict[str, Any]] = []
    seen_team_ids = set()

    for table in soup.find_all("table"):
        header_cells = [
            unicodedata.normalize("NFKC", th.get_text(" ", strip=True))
            for th in table.find_all("th")
        ]
        col_hints = detect_column_hints(header_cells)

        for tr in table.find_all("tr"):
            cells = [
                unicodedata.normalize("NFKC", td.get_text(" ", strip=True))
                for td in tr.find_all(["td", "th"])
            ]
            # ▼ デバッグ出力（bleague/b1の8位・9位周辺を確認）
            if parser_kind == "win_pct_gb" and any(
                k in " ".join(cells) for k in ("宇都宮", "茨城", "島根", "滋賀")
            ):
                print(f"[DEBUG b1] len={len(cells)} cells={cells[:8]}")

            if len(cells) < 4:
                continue

            matched_team = None
            team_col_idx = -1
            for idx, txt in enumerate(cells[:5]):
                t = match_team(txt, matcher)
                if t is not None:
                    matched_team = t
                    team_col_idx = idx
                    break

            if matched_team is None or matched_team["id"] in seen_team_ids:
                continue

            row_obj = build_row_object(
                cells=cells,
                team_col_idx=team_col_idx,
                team=matched_team,
                col_hints=col_hints,
                parser_kind=parser_kind,
                fallback_rank=len(merged_rows) + 1,
            )
            if row_obj is not None:
                seen_team_ids.add(matched_team["id"])
                merged_rows.append(row_obj)

    # Bリーグは複数地区テーブルが混ざるため、勝率降順で総合順位を振り直す
    if parser_kind == "win_pct_gb":
        def pct_key(r: Dict[str, Any]) -> Tuple[float, int, int]:
            try:
                pct = float(r.get("win_pct", ".000"))
            except (TypeError, ValueError):
                pct = 0.0
            return (pct, int(r.get("won", 0)), -int(r.get("lost", 0)))

        merged_rows.sort(key=pct_key, reverse=True)
        for i, row in enumerate(merged_rows, start=1):
            row["rank"] = i
    else:
        # 他競技は順位昇順で整列し直す
        merged_rows.sort(key=lambda r: r["rank"])

    return merged_rows


def detect_column_hints(headers: List[str]) -> Dict[str, int]:
    """テーブルのヘッダー日本語ラベルから各指標の列番号を推定する。"""
    hints: Dict[str, int] = {}
    patterns = {
        "played": r"^(試合|試合数|試|G|GP|P)$",
        "won": r"^(勝|勝利|勝数|W)$",
        "drawn": r"^(分|引分|引き分け|D|T)$",
        "lost": r"^(敗|敗戦|負|敗数|L)$",
        "points": r"^(勝点|勝ち点|P|PTS|Pt|ポイント)$",
        "gd": r"^(得失|得失点|得失点差|GD|差)$",
        "win_pct": r"^(勝率|PCT|%|勝敗率)$",
        "gb": r"^(ゲーム差|差|GB)$",
    }
    for idx, label in enumerate(headers):
        cleaned = re.sub(r"\s+", "", label)
        for key, pat in patterns.items():
            if key not in hints and re.search(pat, cleaned, re.IGNORECASE):
                hints[key] = idx
    return hints


def build_row_object(
    cells: List[str],
    team_col_idx: int,
    team: Dict[str, Any],
    col_hints: Dict[str, int],
    parser_kind: str,
    fallback_rank: int,
) -> Optional[Dict[str, Any]]:
    """抽出したセル配列から、競技仕様に沿った正規化済み順位辞書を組み立てる。"""
    # 順位の取得（チーム名より左のセル、なければ連番）
    rank = fallback_rank
    if team_col_idx > 0:
        r_candidate = parse_int(cells[0])
        if r_candidate is not None and 1 <= r_candidate <= 40:
            rank = r_candidate

    # チーム名より右側の数値セル一覧
    right_cells = cells[team_col_idx + 1 :]
    nums = [parse_int(c) for c in right_cells]

    def get_by_hint(key: str) -> Optional[str]:
        idx = col_hints.get(key)
        if idx is not None and 0 <= idx < len(cells):
            return cells[idx]
        return None

    if parser_kind == "soccer_points":
        # Jリーグ / WEリーグ / リーグワン：試合・勝・分・敗・得失・勝点
        points = parse_int(get_by_hint("points") or "")
        played = parse_int(get_by_hint("played") or "")
        won = parse_int(get_by_hint("won") or "")
        drawn = parse_int(get_by_hint("drawn") or "")
        lost = parse_int(get_by_hint("lost") or "")
        gd_raw = get_by_hint("gd")

        # ヘッダーヒントで取れない場合はJリーグ標準順（勝点,試合,勝,分,敗,...,得失）等から補完
        valid_ints = [n for n in nums if n is not None]
        if points is None and len(valid_ints) >= 5:
            points = valid_ints[0]
        if played is None and len(valid_ints) >= 5:
            played = valid_ints[1]
        if won is None and len(valid_ints) >= 5:
            won = valid_ints[2]
        if drawn is None and len(valid_ints) >= 5:
            drawn = valid_ints[3]
        if lost is None and len(valid_ints) >= 5:
            lost = valid_ints[4]
        if gd_raw is None and len(right_cells) >= 8:
            gd_raw = right_cells[7]

        if any(v is None or v < 0 for v in (played, won, drawn, lost, points)):
            return None

        return {
            "rank": rank,
            "team_id": team["id"],
            "team": team["name"],
            "pref": team["pref"],
            "played": played,
            "won": won,
            "drawn": drawn,
            "lost": lost,
            "gd": format_gd(gd_raw or "0"),
            "points": points,
        }

    if parser_kind == "npb_table":
        # NPB：試合・勝・敗・分・勝率・ゲーム差
        played = parse_int(get_by_hint("played") or (right_cells[0] if len(right_cells) > 0 else ""))
        won = parse_int(get_by_hint("won") or (right_cells[1] if len(right_cells) > 1 else ""))
        lost = parse_int(get_by_hint("lost") or (right_cells[2] if len(right_cells) > 2 else ""))
        drawn = parse_int(get_by_hint("drawn") or (right_cells[3] if len(right_cells) > 3 else "0"))
        win_pct = parse_float_pct(get_by_hint("win_pct") or (right_cells[4] if len(right_cells) > 4 else ""))
        gb = (get_by_hint("gb") or (right_cells[5] if len(right_cells) > 5 else "-")).strip() or "-"

        if any(v is None or v < 0 for v in (played, won, lost, drawn)):
            return None
        if win_pct is None:
            denom = won + lost
            win_pct = f"{(won / denom):.3f}"[1:] if denom > 0 else ".000"

        return {
            "rank": rank,
            "team_id": team["id"],
            "team": team["name"],
            "pref": team["pref"],
            "played": played,
            "won": won,
            "lost": lost,
            "drawn": drawn,
            "win_pct": win_pct,
            "gb": gb,
        }

    if parser_kind == "win_pct_gb":
        # Bリーグ：試合・勝・敗・勝率・ゲーム差
        played = parse_int(get_by_hint("played") or (right_cells[0] if len(right_cells) > 0 else ""))
        won = parse_int(get_by_hint("won") or (right_cells[1] if len(right_cells) > 1 else ""))
        lost = parse_int(get_by_hint("lost") or (right_cells[2] if len(right_cells) > 2 else ""))
        win_pct = parse_float_pct(get_by_hint("win_pct") or (right_cells[3] if len(right_cells) > 3 else ""))
        gb = (get_by_hint("gb") or (right_cells[4] if len(right_cells) > 4 else "-")).strip() or "-"

        if any(v is None or v < 0 for v in (played, won, lost)):
            return None
        if win_pct is None:
            denom = won + lost
            win_pct = f"{(won / denom):.3f}"[1:] if denom > 0 else ".000"

        return {
            "rank": rank,
            "team_id": team["id"],
            "team": team["name"],
            "pref": team["pref"],
            "played": played,
            "won": won,
            "lost": lost,
            "win_pct": win_pct,
            "gb": gb,
        }

    if parser_kind == "volley_table":
        # SVリーグ / SV.LEAGUE GROWTH：試合・勝・敗・勝率・ポイント
        played = parse_int(get_by_hint("played") or (right_cells[0] if len(right_cells) > 0 else ""))
        won = parse_int(get_by_hint("won") or (right_cells[1] if len(right_cells) > 1 else ""))
        lost = parse_int(get_by_hint("lost") or (right_cells[2] if len(right_cells) > 2 else ""))
        win_pct = parse_float_pct(get_by_hint("win_pct") or (right_cells[3] if len(right_cells) > 3 else ""))
        points = parse_int(get_by_hint("points") or (right_cells[4] if len(right_cells) > 4 else "0"))

        if any(v is None or v < 0 for v in (played, won, lost)):
            return None
        if win_pct is None:
            denom = won + lost
            win_pct = f"{(won / denom):.3f}"[1:] if denom > 0 else ".000"

        return {
            "rank": rank,
            "team_id": team["id"],
            "team": team["name"],
            "pref": team["pref"],
            "played": played,
            "won": won,
            "lost": lost,
            "win_pct": win_pct,
            "points": points if points is not None and points >= 0 else 0,
        }

    if parser_kind == "points_nodraw":
        played = parse_int(get_by_hint("played") or (right_cells[0] if len(right_cells) > 0 else ""))
        won = parse_int(get_by_hint("won") or (right_cells[1] if len(right_cells) > 1 else ""))
        lost = parse_int(get_by_hint("lost") or (right_cells[2] if len(right_cells) > 2 else ""))
        points = parse_int(get_by_hint("points") or (right_cells[3] if len(right_cells) > 3 else ""))

        if any(v is None or v < 0 for v in (played, won, lost, points)):
            return None

        return {
            "rank": rank,
            "team_id": team["id"],
            "team": team["name"],
            "pref": team["pref"],
            "played": played,
            "won": won,
            "lost": lost,
            "points": points,
        }

    if parser_kind == "hockey_points":
        # アジアリーグアイスホッケー：試合・勝・敗・得失・勝点
        played = parse_int(get_by_hint("played") or (right_cells[0] if len(right_cells) > 0 else ""))
        won = parse_int(get_by_hint("won") or (right_cells[1] if len(right_cells) > 1 else ""))
        lost = parse_int(get_by_hint("lost") or (right_cells[2] if len(right_cells) > 2 else ""))
        gd_raw = get_by_hint("gd") or "0"
        points = parse_int(get_by_hint("points") or (right_cells[-1] if right_cells else ""))

        if any(v is None or v < 0 for v in (played, won, lost, points)):
            return None

        return {
            "rank": rank,
            "team_id": team["id"],
            "team": team["name"],
            "pref": team["pref"],
            "played": played,
            "won": won,
            "lost": lost,
            "gd": format_gd(gd_raw),
            "points": points,
        }

    return None


# =============================================================================
# ▼ フェイルセーフ検証ロジック（異常データによる上書き破壊を完全防止）
# =============================================================================
def validate_division_rows(
    rows: List[Dict[str, Any]], min_teams: int
) -> Tuple[bool, str]:
    """
    取得した順位配列が正常かどうかを厳格チェックする。
    0件・チーム数不足・異常数値・重複チームがある場合は False を返し上書きを中止する。
    """
    if not rows:
        return False, "取得件数が0件のため前回データを保持します"

    if len(rows) < min_teams:
        return (
            False,
            f"取得チーム数({len(rows)})が最低基準({min_teams})未満のため前回データを保持します",
        )

    seen_ids = set()
    for row in rows:
        tid = row.get("team_id")
        if not tid or tid in seen_ids:
            return False, f"チームID異常または重複({tid})を検出したため保持します"
        seen_ids.add(tid)

        played = row.get("played", -1)
        won = row.get("won", -1)
        lost = row.get("lost", -1)
        if not isinstance(played, int) or played < 0 or played > 200:
            return False, f"試合数異常({played})を検出したため保持します"
        if not isinstance(won, int) or won < 0 or not isinstance(lost, int) or lost < 0:
            return False, "勝敗数に異常値を検出したため保持します"

    return True, "OK"


def write_fallback_js(
    master_data: Dict[str, Any], standings_data: Dict[str, Any]
) -> None:
    """
    file:// 直開き時のCORS回避用フォールバックJS（data/fallback_data.js）を
    teams_master.json / standings_data.json と完全同期してアトミック保存する。
    """
    header = (
        "/* ============================================================================\n"
        "   file:// ローカル直開き・オフライン時フォールバック用データ\n"
        "   ※ 本ファイルは data/teams_master.json と data/standings_data.json から\n"
        "      scripts/fetch_standings.py により自動生成・同期されます。\n"
        "============================================================================ */\n"
    )
    master_json = json.dumps(master_data, ensure_ascii=False, indent=2)
    standings_json = json.dumps(standings_data, ensure_ascii=False, indent=2)
    content = (
        f"{header}"
        f"window.PSS_FALLBACK_MASTER = {master_json};\n\n"
        f"window.PSS_FALLBACK_STANDINGS = {standings_json};\n"
    )
    tmp_js = FALLBACK_JS_PATH.with_suffix(".js.tmp")
    with tmp_js.open("w", encoding="utf-8") as f:
        f.write(content)
    os.replace(tmp_js, FALLBACK_JS_PATH)


# =============================================================================
# ▼ メイン実行フロー
# =============================================================================
def main() -> int:
    parser = argparse.ArgumentParser(
        description="日本プロスポーツ8大リーグ順位データ自動更新スクリプト"
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="JSONファイルを書き換えずに取得テスト結果のみ出力する",
    )
    parser.add_argument(
        "--league",
        type=str,
        default="",
        help="特定の競技IDのみ実行（例: jleague, bleague, npb）",
    )
    args = parser.parse_args()

    now_jst = datetime.now(JST)
    today_str = now_jst.strftime("%Y-%m-%d")
    now_jst_label = now_jst.strftime("%Y-%m-%d %H:%M JST")

    print(f"=== 順位データ自動更新開始: {now_jst_label} ===")

    # マスターデータと既存順位データの読み込み
    if not MASTER_PATH.exists() or not STANDINGS_PATH.exists():
        print("[FATAL] data/teams_master.json または data/standings_data.json が見つかりません。")
        return 1

    with MASTER_PATH.open("r", encoding="utf-8") as f:
        master_data = json.load(f)

    with STANDINGS_PATH.open("r", encoding="utf-8") as f:
        standings_data = json.load(f)

    # 同一URLの重複アクセスを避ける簡易キャッシュ
    soup_cache: Dict[str, BeautifulSoup] = {}

    updated_count = 0
    kept_count = 0

    for src in LEAGUE_SOURCES:
        league_id = src["league"]
        div_id = src["division"]
        if args.league and league_id != args.league:
            continue

        label = f"{league_id}/{div_id}"
        try:
            url = src["url"]
            if url not in soup_cache:
                soup_cache[url] = fetch_html(url)
            soup = soup_cache[url]

            matcher = build_team_matcher(master_data, league_id, div_id)
            rows = extract_rows_from_tables(soup, matcher, src["parser"])
            is_valid, reason = validate_division_rows(rows, src["min_teams"])

            if not is_valid:
                print(f"[KEEP] {label}: {reason}")
                kept_count += 1
                continue

            # 正常データのみ安全に更新
            standings_data.setdefault("leagues", {}).setdefault(
                league_id, {}
            ).setdefault("divisions", {})
            existing_div = standings_data["leagues"][league_id]["divisions"].get(
                div_id, {}
            )
            standings_data["leagues"][league_id]["divisions"][div_id] = {
                "season": existing_div.get("season", f"{now_jst.year}シーズン"),
                "status": "active",
                "source_updated_at": today_str,
                "columns": src["columns"],
                "standings": rows,
            }
            updated_count += 1
            print(f"[OK]   {label}: {len(rows)}チーム取得・更新成功")

        except Exception as exc:
            # 1つのリーグで通信エラー・HTML変更が発生しても他リーグを絶対止めない
            print(f"[KEEP] {label}: 取得失敗のため前回データを保持 ({type(exc).__name__}: {exc})")
            kept_count += 1

    print(f"=== 集計結果: 更新成功 {updated_count}件 / 前回保持 {kept_count}件 ===")

    # 正常更新が1件以上あった場合のみ updated_at を日本時間の現在日付へ更新
    if updated_count > 0:
        standings_data["updated_at"] = today_str
        standings_data["updated_at_jst"] = now_jst_label

        if args.dry_run:
            print("[DRY-RUN] --dry-run 指定のため standings_data.json / fallback_data.js への書き込みをスキップしました。")
        else:
            # 一時ファイルへ書き出してからアトミック置換（ファイル破損を防止）
            tmp_path = STANDINGS_PATH.with_suffix(".json.tmp")
            with tmp_path.open("w", encoding="utf-8") as f:
                json.dump(standings_data, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp_path, STANDINGS_PATH)
            # file:// 直開き用フォールバックJSも同時更新
            write_fallback_js(master_data, standings_data)
            print(f"[SAVED] data/standings_data.json および data/fallback_data.js を更新しました (updated_at: {today_str})")
    else:
        print("[INFO] 正常に更新されたディビジョンが0件だったため、既存JSONと updated_at を無変更のまま保護しました。")

    # フェイルセーフ運用として一部・全部保持でもワークフロー自体は正常終了(0)にする
    return 0


if __name__ == "__main__":
    sys.exit(main())
