#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
===============================================================================
日本プロスポーツ8大リーグ 順位データ自動取得・更新スクリプト
ファイル：scripts/fetch_standings.py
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

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
MASTER_PATH = DATA_DIR / "teams_master.json"
STANDINGS_PATH = DATA_DIR / "standings_data.json"
FALLBACK_JS_PATH = DATA_DIR / "fallback_data.js"

JST = timezone(timedelta(hours=9))

REQUEST_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (compatible; PrefSportsStandingsBot/1.0; "
        "+https://github.com/regional-sports-standings)"
    ),
    "Accept-Language": "ja,en;q=0.8",
}
REQUEST_TIMEOUT_SEC = 20

LEAGUE_SOURCES: List[Dict[str, Any]] = [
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
    {
        "league": "weleague",
        "division": "we",
        "url": "https://weleague.jp/standings/",
        "columns": ["rank", "team", "played", "won", "drawn", "lost", "gd", "points"],
        "min_teams": 8,
        "parser": "soccer_points",
    },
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
    {
        "league": "alhockey",
        "division": "asia",
        "url": "https://asiaicehockey.com/standings",
        "columns": ["rank", "team", "played", "won", "lost", "gd", "points"],
        "min_teams": 4,
        "parser": "hockey_points",
    },
]


def normalize_text(text: str) -> str:
    s = unicodedata.normalize("NFKC", text or "")
    s = re.sub(r"[\s ・\.\-‐−_（）()\[\]]+", "", s)
    return s.lower()


def clean_season_label(raw_season: str, fallback_year: int) -> str:
    """season表記から「12月9日時点・」「12月上旬時点」「第21節終了時点」等の古い日付部分を自動除去する。"""
    s = (raw_season or f"{fallback_year}シーズン").strip()
    # カッコ内の日付・節数表記を削除
    s = re.sub(
        r"(?:\d+月(?:\d+日|上旬|中旬|下旬)|第\d+節終了?)時点[・、\s]*",
        "",
        s,
    )
    # 中身が空になったカッコ（）を削除
    s = re.sub(r"（\s*）|\(\s*\)", "", s)
    # 先頭や末尾に残った不要な区切り文字を整える
    s = re.sub(r"（[・、\s]+", "（", s)
    s = re.sub(r"[・、\s]+）", "）", s)
    return s.strip()


def build_team_matcher(
    master_data: Dict[str, Any], league_id: str, division_id: str
) -> List[Tuple[str, Dict[str, Any]]]:
    candidates: List[Tuple[str, Dict[str, Any]]] = []
    for team in master_data.get("teams", []):
        if team.get("league") != league_id or team.get("division") != division_id:
            continue
        names = [team["name"]] + list(team.get("aliases", []))
        for nm in names:
            norm = normalize_text(nm)
            if norm:
                candidates.append((norm, team))
    candidates.sort(key=lambda item: len(item[0]), reverse=True)
    return candidates


def match_team(
    raw_name: str, matcher: List[Tuple[str, Dict[str, Any]]]
) -> Optional[Dict[str, Any]]:
    norm = normalize_text(raw_name)
    # 1文字以下や数字のみのセル（順位 "8", "9" 等）は誤一致（例: 仙台89ERS）を防ぐため除外
    if len(norm) < 2 or norm.isdigit():
        return None
    for key, team in matcher:
        if key == norm:
            return team
    for key, team in matcher:
        if len(key) >= 2 and (key in norm or norm in key):
            return team
    return None


def parse_int(val: str) -> Optional[int]:
    s = unicodedata.normalize("NFKC", val or "").strip()
    m = re.search(r"-?\d+", s)
    return int(m.group(0)) if m else None


def parse_float_pct(val: str) -> Optional[str]:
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
    n = parse_int(val)
    if n is None:
        return "0"
    if n > 0:
        return f"+{n}"
    return str(n)


def fetch_html(url: str) -> BeautifulSoup:
    resp = requests.get(url, headers=REQUEST_HEADERS, timeout=REQUEST_TIMEOUT_SEC)
    resp.raise_for_status()
    if resp.encoding is None or resp.encoding.lower() == "iso-8859-1":
        resp.encoding = resp.apparent_encoding or "utf-8"
    return BeautifulSoup(resp.text, "html.parser")


def extract_rows_from_tables(
    soup: BeautifulSoup,
    matcher: List[Tuple[str, Dict[str, Any]]],
    parser_kind: str,
) -> List[Dict[str, Any]]:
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
        merged_rows.sort(key=lambda r: r["rank"])

    return merged_rows


def detect_column_hints(headers: List[str]) -> Dict[str, int]:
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
    rank = fallback_rank
    if team_col_idx > 0:
        r_candidate = parse_int(cells[0])
        if r_candidate is not None and 1 <= r_candidate <= 40:
            rank = r_candidate

    right_cells = cells[team_col_idx + 1 :]
    nums = [parse_int(c) for c in right_cells]

    def get_by_hint(key: str) -> Optional[str]:
        idx = col_hints.get(key)
        if idx is not None and 0 <= idx < len(cells):
            return cells[idx]
        return None

    if parser_kind == "soccer_points":
        points = parse_int(get_by_hint("points") or "")
        played = parse_int(get_by_hint("played") or "")
        won = parse_int(get_by_hint("won") or "")
        drawn = parse_int(get_by_hint("drawn") or "")
        lost = parse_int(get_by_hint("lost") or "")
        gd_raw = get_by_hint("gd")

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
        won = parse_int(right_cells[0]) if len(right_cells) > 0 else None
        lost = parse_int(right_cells[1]) if len(right_cells) > 1 else None
        win_pct = parse_float_pct(right_cells[2]) if len(right_cells) > 2 else None
        gb = (right_cells[3] if len(right_cells) > 3 else "-").strip() or "-"

        if won is None or lost is None or won < 0 or lost < 0:
            return None
        played = won + lost
        if win_pct is None:
            win_pct = f"{(won / played):.3f}"[1:] if played > 0 else ".000"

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


def validate_division_rows(
    rows: List[Dict[str, Any]], min_teams: int
) -> Tuple[bool, str]:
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

    if not MASTER_PATH.exists() or not STANDINGS_PATH.exists():
        print("[FATAL] data/teams_master.json または data/standings_data.json が見つかりません。")
        return 1

    with MASTER_PATH.open("r", encoding="utf-8") as f:
        master_data = json.load(f)

    with STANDINGS_PATH.open("r", encoding="utf-8") as f:
        standings_data = json.load(f)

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

            standings_data.setdefault("leagues", {}).setdefault(
                league_id, {}
            ).setdefault("divisions", {})
            existing_div = standings_data["leagues"][league_id]["divisions"].get(
                div_id, {}
            )
            cleaned_season = clean_season_label(
                existing_div.get("season", ""), now_jst.year
            )
            standings_data["leagues"][league_id]["divisions"][div_id] = {
                "season": cleaned_season,
                "status": "active",
                "source_updated_at": today_str,
                "columns": src["columns"],
                "standings": rows,
            }
            updated_count += 1
            print(f"[OK]   {label}: {len(rows)}チーム取得・更新成功")

        except Exception as exc:
            print(f"[KEEP] {label}: 取得失敗のため前回データを保持 ({type(exc).__name__}: {exc})")
            kept_count += 1

    print(f"=== 集計結果: 更新成功 {updated_count}件 / 前回保持 {kept_count}件 ===")

    if updated_count > 0:
        standings_data["updated_at"] = today_str
        standings_data["updated_at_jst"] = now_jst_label

        if args.dry_run:
            print("[DRY-RUN] --dry-run 指定のため standings_data.json / fallback_data.js への書き込みをスキップしました。")
        else:
            tmp_path = STANDINGS_PATH.with_suffix(".json.tmp")
            with tmp_path.open("w", encoding="utf-8") as f:
                json.dump(standings_data, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp_path, STANDINGS_PATH)
            write_fallback_js(master_data, standings_data)
            print(f"[SAVED] data/standings_data.json および data/fallback_data.js を更新しました (updated_at: {today_str})")
    else:
        print("[INFO] 正常に更新されたディビジョンが0件だったため、既存JSONと updated_at を無変更のまま保護しました。")

    return 0


if __name__ == "__main__":
    sys.exit(main())
