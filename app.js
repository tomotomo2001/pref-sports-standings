/* ============================================================================
   日本プロスポーツ9大リーグ順位表＆地元チーム自動ハイライトウィジェット
   ファイル：app.js
   機能：
   1. URLパラメータ（?pref=tochigi 等）解析と47都道府県対応
   2. 地元プロチーム現在地まとめカードの自動生成＆ワンタップ遷移
   3. 地元チームがある競技への「地元★」バッジ自動点灯＆初期タブ自動選択
   4. 「地元チームがある競技のみ」／「全9競技を表示」フィルター切替
   5. 順位表テーブル描画＆地元チーム行のアクセント強調表示
   6. standings_data.json の updated_at をヘッダー右上へ自動表示
============================================================================ */
"use strict";

(function () {
  // ▼ 列IDごとの日本語ラベル定義（競技別テーブル描画に使用）
  const COLUMN_LABELS = {
    rank: "順位",
    team: "チーム名",
    played: "試合",
    won: "勝",
    drawn: "分",
    lost: "敗",
    gd: "得失",
    points: "勝点",
    win_pct: "勝率",
    gb: "差"
  };

  // ▼ DOM要素キャッシュ
  const dom = {
    title: document.getElementById("pssTitle"),
    updatedAt: document.getElementById("pssUpdatedAt"),
    prefPickerWrap: document.getElementById("pssPrefPickerWrap"),
    prefSelect: document.getElementById("pssPrefSelect"),
    summaryTitle: document.getElementById("pssSummaryTitle"),
    summaryCount: document.getElementById("pssSummaryCount"),
    summaryGrid: document.getElementById("pssSummaryGrid"),
    filterLocalBtn: document.getElementById("pssFilterLocalBtn"),
    filterAllBtn: document.getElementById("pssFilterAllBtn"),
    officialLink: document.getElementById("pssOfficialLink"),
    leagueTabs: document.getElementById("pssLeagueTabs"),
    divisionBar: document.getElementById("pssDivisionBar"),
    currentHeading: document.getElementById("pssCurrentLeagueHeading"),
    seasonTag: document.getElementById("pssSeasonTag"),
    tableHead: document.getElementById("pssTableHead"),
    tableBody: document.getElementById("pssTableBody"),
    errorBox: document.getElementById("pssErrorBox")
  };

  // ▼ アプリ内部状態
  const state = {
    master: null,
    standings: null,
    prefCode: "tochigi",      // デフォルト都道府県（URLパラメータで上書き）
    filterMode: "local",      // "local" | "all"
    selectedLeagueId: null,
    selectedDivisionId: null,
    lockedPref: false,
    prefMap: new Map(),       // code -> prefecture obj
    teamMap: new Map(),       // team_id -> team obj
    localEntries: []          // 現在都道府県の全地元チーム順位サマリー配列
  };

  /* ==========================================================================
     ▼ ユーティリティ関数
  ========================================================================== */
  function escapeHtml(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatJpDate(dateStr) {
    if (!dateStr) return "未更新";
    const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
      return `${m[1]}年${Number(m[2])}月${Number(m[3])}日`;
    }
    return String(dateStr);
  }

  function getQueryParams() {
    const params = new URLSearchParams(window.location.search);
    return {
      pref: (params.get("pref") || "").trim().toLowerCase(),
      filter: (params.get("filter") || "").trim().toLowerCase(),
      league: (params.get("league") || "").trim().toLowerCase(),
      division: (params.get("division") || "").trim().toLowerCase(),
      lock: params.get("lock") === "1"
    };
  }

  // iframe埋め込み時に親ページへ高さを通知（任意の自動リサイズ連携用）
  function notifyParentHeight() {
    if (window.parent && window.parent !== window) {
      try {
        const height = document.documentElement.scrollHeight;
        window.parent.postMessage({ type: "pss-resize", height }, "*");
      } catch (_) {}
    }
  }

  /* ==========================================================================
     ▼ JSONデータ読み込み（http/httpsはfetch優先、file://やCORSブロック時は内蔵JSへ自動フォールバック）
  ========================================================================== */
  function applyLoadedData(masterJson, standingsJson) {
    state.master = masterJson;
    state.standings = standingsJson;

    // 都道府県・チーム検索用マップを構築
    state.prefMap.clear();
    (state.master.prefectures || []).forEach((p) => state.prefMap.set(p.code, p));

    state.teamMap.clear();
    (state.master.teams || []).forEach((t) => state.teamMap.set(t.id, t));

    dom.errorBox.style.display = "none";
    initAppWithParams();
  }

  function hasFallbackData() {
    return Boolean(window.PSS_FALLBACK_MASTER && window.PSS_FALLBACK_STANDINGS);
  }

  async function loadData() {
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";

    // file:// 直開きなど非HTTP環境では、CORSエラーを出さずに即座にフォールバック内蔵データを使用
    if (!isHttp && hasFallbackData()) {
      applyLoadedData(window.PSS_FALLBACK_MASTER, window.PSS_FALLBACK_STANDINGS);
      return;
    }

    try {
      // 通常（http/https環境・Cloudflare Pages公開時）は常に最新のJSONをfetchで取得
      const cacheBust = `?v=${Date.now()}`;
      const [masterRes, standingsRes] = await Promise.all([
        fetch(`./data/teams_master.json${cacheBust}`, { cache: "no-cache" }),
        fetch(`./data/standings_data.json${cacheBust}`, { cache: "no-cache" })
      ]);

      if (!masterRes.ok || !standingsRes.ok) {
        throw new Error(`データ取得エラー (master:${masterRes.status}, standings:${standingsRes.status})`);
      }

      const [masterJson, standingsJson] = await Promise.all([
        masterRes.json(),
        standingsRes.json()
      ]);
      applyLoadedData(masterJson, standingsJson);
    } catch (err) {
      // CORSブロック・ネットワーク不調時は data/fallback_data.js へ安全フォールバック
      if (hasFallbackData()) {
        console.warn("fetch取得に失敗したため、data/fallback_data.js をフォールバック使用します:", err);
        applyLoadedData(window.PSS_FALLBACK_MASTER, window.PSS_FALLBACK_STANDINGS);
        return;
      }

      console.error("順位ウィジェット読込エラー:", err);
      dom.errorBox.style.display = "block";
      dom.errorBox.innerHTML =
        "<strong>順位データの読み込みに失敗しました。</strong><br>" +
        "<code>data/standings_data.json</code> および <code>data/fallback_data.js</code> が同じフォルダ配下に配置されているかご確認ください。";
      dom.summaryGrid.innerHTML = '<div class="pss-no-local-msg">データを読み込めませんでした。</div>';
      dom.tableBody.innerHTML = '<tr><td colspan="8" class="pss-empty-cell">データを読み込めませんでした。</td></tr>';
    }
  }

  /* ==========================================================================
     ▼ 初期化：URLパラメータ適用・都道府県プルダウン生成
  ========================================================================== */
  function initAppWithParams() {
    const q = getQueryParams();

    // 都道府県プルダウンを構築
    dom.prefSelect.innerHTML = (state.master.prefectures || [])
      .map((p) => `<option value="${escapeHtml(p.code)}">${escapeHtml(p.name)}</option>`)
      .join("");

    // URLパラメータの都道府県コードが有効なら採用、未指定なら栃木県を初期表示
    if (q.pref && state.prefMap.has(q.pref)) {
      state.prefCode = q.pref;
    } else {
      state.prefCode = "tochigi";
    }
    dom.prefSelect.value = state.prefCode;

    // ?lock=1 のときは埋め込み固定表示のため地域プルダウンを非表示
    state.lockedPref = q.lock;
    if (state.lockedPref) {
      dom.prefPickerWrap.style.display = "none";
    }

    // ヘッダー右上に updated_at を反映
    const updatedLabel = formatJpDate(state.standings.updated_at);
    dom.updatedAt.textContent = `順位データ更新日：${updatedLabel}`;

    // 初期フィルター設定
    if (q.filter === "all" || q.filter === "local") {
      state.filterMode = q.filter;
    }

    applyPrefectureSelection(state.prefCode, q.league, q.division);
  }

  /* ==========================================================================
     ▼ 選択都道府県の地元チーム抽出 ＆ 初期リーグ／ディビジョン自動決定
  ========================================================================== */
  function collectLocalEntries(prefCode) {
    const entries = [];
    const leaguesMeta = state.master.leagues || [];
    const leaguesData = (state.standings && state.standings.leagues) || {};

    leaguesMeta.forEach((league) => {
      const leagueNode = leaguesData[league.id];
      if (!leagueNode || !leagueNode.divisions) return;

      league.divisions.forEach((div) => {
        const divNode = leagueNode.divisions[div.id];
        if (!divNode || !Array.isArray(divNode.standings)) return;

        divNode.standings.forEach((row) => {
          const masterTeam = state.teamMap.get(row.team_id);
          const rowPref = row.pref || (masterTeam ? masterTeam.pref : "");
          if (rowPref === prefCode) {
            entries.push({
              leagueId: league.id,
              leagueName: league.short_name,
              leagueIcon: league.icon,
              divisionId: div.id,
              divisionName: div.name,
              metricType: league.metric_type,
              row
            });
          }
        });
      });
    });

    return entries;
  }

  function hasLocalTeamInLeague(leagueId) {
    return state.localEntries.some((e) => e.leagueId === leagueId);
  }

  function hasLocalTeamInDivision(leagueId, divisionId) {
    return state.localEntries.some((e) => e.leagueId === leagueId && e.divisionId === divisionId);
  }

  function applyPrefectureSelection(prefCode, preferredLeagueId = "", preferredDivisionId = "") {
    state.prefCode = prefCode;
    const prefObj = state.prefMap.get(prefCode) || { code: prefCode, name: prefCode };

    // 地元チーム一覧を抽出
    state.localEntries = collectLocalEntries(prefCode);

    // タイトルと見出しを更新
    dom.title.textContent = `${prefObj.name} 地元プロチーム＆9大リーグ順位表`;
    dom.summaryTitle.textContent = `📍 ${prefObj.name}の地元プロチーム現在地まとめ`;
    dom.summaryCount.textContent = `${state.localEntries.length}チーム所属`;

    // 地元チームが0件の県では自動的に「全9競技を表示」へ切替
    if (state.localEntries.length === 0) {
      state.filterMode = "all";
    }

    // 初期表示リーグ・ディビジョンを決定（優先：URL指定 → 地元チームが存在する最初の競技 → 先頭競技）
    const allLeagues = state.master.leagues || [];
    let targetLeague = null;
    let targetDivisionId = null;

    if (preferredLeagueId) {
      targetLeague = allLeagues.find((l) => l.id === preferredLeagueId) || null;
    }
    if (!targetLeague && state.localEntries.length > 0) {
      const firstLocal = state.localEntries[0];
      targetLeague = allLeagues.find((l) => l.id === firstLocal.leagueId) || null;
      targetDivisionId = firstLocal.divisionId;
    }
    if (!targetLeague && allLeagues.length > 0) {
      targetLeague = allLeagues[0];
    }

    if (targetLeague) {
      state.selectedLeagueId = targetLeague.id;
      if (preferredDivisionId && targetLeague.divisions.some((d) => d.id === preferredDivisionId)) {
        state.selectedDivisionId = preferredDivisionId;
      } else if (targetDivisionId) {
        state.selectedDivisionId = targetDivisionId;
      } else {
        // 選択リーグ内で地元チームがいる最初のディビジョンを自動選択
        const localDiv = targetLeague.divisions.find((d) => hasLocalTeamInDivision(targetLeague.id, d.id));
        state.selectedDivisionId = localDiv ? localDiv.id : (targetLeague.divisions[0] && targetLeague.divisions[0].id);
      }
    }

    renderAll();
  }

  /* ==========================================================================
     ▼ 画面全体レンダリング（サマリーカード・タブ・ディビジョン・順位表）
  ========================================================================== */
  function renderAll() {
    renderSummaryCards();
    renderFilterButtons();
    renderLeagueTabs();
    renderDivisionTabs();
    renderStandingsTable();
    notifyParentHeight();
  }

  function formatCompactStats(entry) {
    const r = entry.row;
    const wlPart = r.drawn !== undefined && r.drawn !== null
      ? `${r.won}勝${r.drawn}分${r.lost}敗`
      : `${r.won}勝${r.lost}敗`;

    if (r.win_pct !== undefined && r.win_pct !== null && entry.metricType === "win_pct") {
      return `${wlPart} ／ 勝率 ${r.win_pct}`;
    }
    if (r.points !== undefined && r.points !== null) {
      return `${wlPart} ／ 勝点 ${r.points}`;
    }
    return wlPart;
  }

  function renderSummaryCards() {
    const prefObj = state.prefMap.get(state.prefCode) || { name: "" };

    if (state.localEntries.length === 0) {
      dom.summaryGrid.innerHTML =
        `<div class="pss-no-local-msg">現在、${escapeHtml(prefObj.name)}に本拠地を置く9大リーグ登録チームはありません。下のタブから全9競技の最新順位表をご覧いただけます。</div>`;
      return;
    }

    dom.summaryGrid.innerHTML = state.localEntries.map((entry) => {
      const isActive =
        entry.leagueId === state.selectedLeagueId &&
        entry.divisionId === state.selectedDivisionId;
      const rankNum = Number(entry.row.rank);
      const topClass = rankNum > 0 && rankNum <= 3 ? " rank-top3" : "";
      const leagueDivLabel = entry.divisionName === entry.leagueName
        ? `${entry.leagueIcon} ${entry.leagueName}`
        : `${entry.leagueIcon} ${entry.leagueName} ${entry.divisionName}`;

      return `
        <button
          type="button"
          class="pss-local-card${isActive ? " is-active" : ""}"
          data-league="${escapeHtml(entry.leagueId)}"
          data-division="${escapeHtml(entry.divisionId)}"
          title="クリックして${escapeHtml(entry.leagueName)} ${escapeHtml(entry.divisionName)}の順位表を表示"
        >
          <div class="pss-local-card-top">
            <span class="pss-local-league-tag">${escapeHtml(leagueDivLabel)}</span>
            <span class="pss-local-rank-pill${topClass}">${escapeHtml(entry.row.rank)}位</span>
          </div>
          <div class="pss-local-team-name">${escapeHtml(entry.row.team)}</div>
          <div class="pss-local-stats">${escapeHtml(formatCompactStats(entry))}</div>
        </button>
      `;
    }).join("");

    // カードクリックで該当リーグ＆ディビジョンの順位表へ即ジャンプ
    dom.summaryGrid.querySelectorAll(".pss-local-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedLeagueId = btn.dataset.league;
        state.selectedDivisionId = btn.dataset.division;
        renderAll();
      });
    });
  }

  function renderFilterButtons() {
    const hasLocal = state.localEntries.length > 0;
    dom.filterLocalBtn.disabled = !hasLocal;
    dom.filterLocalBtn.classList.toggle("active", state.filterMode === "local");
    dom.filterAllBtn.classList.toggle("active", state.filterMode === "all");
  }

  function renderLeagueTabs() {
    const allLeagues = state.master.leagues || [];
    const visibleLeagues = state.filterMode === "local"
      ? allLeagues.filter((l) => hasLocalTeamInLeague(l.id))
      : allLeagues;

    // フィルター切替後に選択中リーグが非表示になった場合は先頭を表示
    if (visibleLeagues.length > 0 && !visibleLeagues.some((l) => l.id === state.selectedLeagueId)) {
      const nextLeague = visibleLeagues[0];
      state.selectedLeagueId = nextLeague.id;
      const localDiv = nextLeague.divisions.find((d) => hasLocalTeamInDivision(nextLeague.id, d.id));
      state.selectedDivisionId = localDiv ? localDiv.id : nextLeague.divisions[0].id;
    }

    dom.leagueTabs.innerHTML = visibleLeagues.map((league) => {
      const isActive = league.id === state.selectedLeagueId;
      const isLocal = hasLocalTeamInLeague(league.id);
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
          class="pss-league-tab${isActive ? " active" : ""}"
          data-league="${escapeHtml(league.id)}"
        >
          <span>${escapeHtml(league.icon)} ${escapeHtml(league.short_name)}</span>
          ${isLocal ? '<span class="pss-local-star-badge">地元★</span>' : ""}
        </button>
      `;
    }).join("");

    dom.leagueTabs.querySelectorAll(".pss-league-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const leagueId = btn.dataset.league;
        const leagueObj = allLeagues.find((l) => l.id === leagueId);
        if (!leagueObj) return;
        state.selectedLeagueId = leagueId;
        // 地元チームが存在するディビジョンを優先自動選択
        const localDiv = leagueObj.divisions.find((d) => hasLocalTeamInDivision(leagueId, d.id));
        state.selectedDivisionId = localDiv ? localDiv.id : leagueObj.divisions[0].id;
        renderAll();
      });
    });
  }

  function renderDivisionTabs() {
    const leagueObj = (state.master.leagues || []).find((l) => l.id === state.selectedLeagueId);
    if (!leagueObj) {
      dom.divisionBar.innerHTML = "";
      dom.officialLink.style.display = "none";
      return;
    }

    if (leagueObj.official_url) {
      dom.officialLink.href = leagueObj.official_url;
      dom.officialLink.style.display = "inline";
    } else {
      dom.officialLink.style.display = "none";
    }

    // ディビジョンが1つのみの競技は余計なボタン行を省いてスッキリ見せる
    if (!leagueObj.divisions || leagueObj.divisions.length <= 1) {
      dom.divisionBar.innerHTML = "";
      return;
    }

    dom.divisionBar.innerHTML = leagueObj.divisions.map((div) => {
      const isActive = div.id === state.selectedDivisionId;
      const hasLocal = hasLocalTeamInDivision(leagueObj.id, div.id);
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
          class="pss-div-btn${isActive ? " active" : ""}"
          data-division="${escapeHtml(div.id)}"
        >
          ${hasLocal ? '<span class="pss-div-dot" title="地元チーム所属"></span>' : ""}
          <span>${escapeHtml(div.name)}</span>
        </button>
      `;
    }).join("");

    dom.divisionBar.querySelectorAll(".pss-div-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDivisionId = btn.dataset.division;
        renderAll();
      });
    });
  }

  function renderStandingsTable() {
    const leagueObj = (state.master.leagues || []).find((l) => l.id === state.selectedLeagueId);
    if (!leagueObj) return;

    const divObj = leagueObj.divisions.find((d) => d.id === state.selectedDivisionId) || leagueObj.divisions[0];
    const divData =
      state.standings &&
      state.standings.leagues &&
      state.standings.leagues[leagueObj.id] &&
      state.standings.leagues[leagueObj.id].divisions &&
      state.standings.leagues[leagueObj.id].divisions[divObj.id];

    const headingLabel = divObj.name === leagueObj.short_name
      ? `${leagueObj.icon} ${leagueObj.name} 順位表`
      : `${leagueObj.icon} ${leagueObj.name} ${divObj.name} 順位表`;
    dom.currentHeading.textContent = headingLabel;

    if (!divData || !Array.isArray(divData.standings) || divData.standings.length === 0) {
      dom.seasonTag.textContent = "";
      dom.tableHead.innerHTML = "";
      dom.tableBody.innerHTML = '<tr><td colspan="8" class="pss-empty-cell">現在表示できる順位データがありません（シーズン開幕待機中）。</td></tr>';
      return;
    }

    dom.seasonTag.textContent = divData.season ? `${divData.season}` : "";

    const columns = divData.columns || ["rank", "team", "played", "won", "lost", "points"];
    const keyCol = leagueObj.metric_type === "win_pct" ? "win_pct" : "points";

    // テーブルヘッダー描画
    dom.tableHead.innerHTML = `<tr>${columns.map((col) => {
      const cls = col === "team" ? "col-team" : "";
      return `<th class="${cls}">${escapeHtml(COLUMN_LABELS[col] || col)}</th>`;
    }).join("")}</tr>`;

    // テーブルボディ描画（地元チーム行を自動強調表示）
    dom.tableBody.innerHTML = divData.standings.map((row) => {
      const masterTeam = state.teamMap.get(row.team_id);
      const rowPref = row.pref || (masterTeam ? masterTeam.pref : "");
      const isLocal = rowPref === state.prefCode;

      const cells = columns.map((col) => {
        const val = row[col];
        if (col === "rank") {
          const rNum = Number(val);
          const rankBadgeCls = rNum >= 1 && rNum <= 3 ? ` pss-rank-${rNum}` : "";
          return `<td class="col-rank"><span class="pss-rank-num${rankBadgeCls}">${escapeHtml(val)}</span></td>`;
        }
        if (col === "team") {
          return `
            <td class="col-team">
              <div class="pss-team-cell-inner">
                <span>${escapeHtml(val)}</span>
                ${isLocal ? '<span class="pss-local-row-badge">地元チーム</span>' : ""}
              </div>
            </td>
          `;
        }
        const extraCls = col === keyCol ? "col-key" : "";
        return `<td class="${extraCls}">${escapeHtml(val !== undefined && val !== null ? val : "-")}</td>`;
      }).join("");

      return `<tr class="${isLocal ? "pss-local-row" : ""}">${cells}</tr>`;
    }).join("");
  }

  /* ==========================================================================
     ▼ イベントリスナー登録
  ========================================================================== */
  dom.filterLocalBtn.addEventListener("click", () => {
    if (state.localEntries.length === 0) return;
    state.filterMode = "local";
    renderAll();
  });

  dom.filterAllBtn.addEventListener("click", () => {
    state.filterMode = "all";
    renderAll();
  });

  dom.prefSelect.addEventListener("change", (e) => {
    const nextPref = e.target.value;
    applyPrefectureSelection(nextPref);
  });

  window.addEventListener("resize", notifyParentHeight);

  // 起動時にJSONデータを読み込み
  loadData();
})();
