# 維持費0円・毎日自動更新デプロイ完全ガイド（DEPLOY_GUIDE.md）

本ドキュメントは、`pref_sports_standings`（日本プロスポーツ9大リーグ順位表＆地元チーム自動ハイライトウィジェット）を **完全無料（維持費0円）** で公開し、毎日深夜3時に自動更新しながら Jimdo（`social-present.com` 等）の47都道府県ページへ埋め込むための手順書です。

---

## 全体構成（維持費0円アーキテクチャ）

```
[毎日 JST 03:00]
  GitHub Actions（無料枠：Publicリポジトリは無制限）
    └─ scripts/fetch_standings.py 実行
    └─ 9大リーグの公式順位を安全取得（失敗リーグは前回データ自動保護）
    └─ 差分があれば data/standings_data.json を自動 commit & push
           ↓（pushを自動検知して約30秒で反映）
  Cloudflare Pages（無料枠：帯域無制限・高速CDN）
    └─ https://〇〇.pages.dev/index.html?pref=tochigi 等を配信
           ↓（<iframe>で各県ページに表示）
  Jimdo（47都道府県別の各ページ）
```

---

## STEP 1：GitHub Publicリポジトリを作成してファイルを配置

1. [GitHub](https://github.com/) にログインし、右上の **「+」→「New repository」** をクリックします。
2. 以下のように設定して **「Create repository」** を押します。
   - **Repository name**：例 `pref-sports-standings`
   - **Visibility**：**`Public`**（重要：Publicにすることで GitHub Actions の実行時間が無料・無制限になります）
3. `04_apps_games/pref_sports_standings/` フォルダの中身一式をリポジトリのルート直下にアップロード（push）します。

> **重要**：`.github/workflows/update_standings.yml` が **リポジトリ直下の `.github/workflows/`** に配置されていることを確認してください（フォルダが1段ズレると自動実行されません）。

---

## STEP 2：GitHub Actions の書き込み権限を有効化＆初回テスト

自動更新スクリプトが `data/standings_data.json` をリポジトリへ自動保存できるように、最初に1回だけ権限をONにします。

1. 作成したGitHubリポジトリの上部タブから **「Settings」** を開きます。
2. 左メニューの **「Actions」→「General」** をクリックします。
3. 下へスクロールし、**「Workflow permissions」** 欄で以下を選択して **「Save」** を押します。
   - ✅ **`Read and write permissions`**
4. 上部タブの **「Actions」** を開き、左メニューの **`Update Sports Standings Daily`** を選択します。
5. 右側の **「Run workflow」→「Run workflow」** を押して手動テストを実行します。
   - 緑のチェックマーク（成功）になれば完了です。
   - 以降は **毎日 日本時間 03:00（UTC 18:00）** に自動起動し、順位に変動があった日だけ自動コミット＆プッシュされます。

---

## STEP 3：Cloudflare Pages で無料公開（所要時間 約3分）

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) にログイン（無料アカウントでOK）します。
2. 左メニューの **「Workers & Pages」** → **「Create」** → **「Pages」** タブ → **「Connect to Git」** をクリックします。
3. GitHubアカウントを連携し、STEP 1で作成したリポジトリ（`pref-sports-standings`）を選択して **「Begin setup」** を押します。
4. ビルド設定は以下のように **すべて空欄（静的ファイルそのまま配信）** のまま **「Save and Deploy」** を押します。
   - **Framework preset**：`None`
   - **Build command**：（空欄）
   - **Build output directory**：（空欄 または `/`）
5. 約30〜60秒で公開が完了し、`https://pref-sports-standings.pages.dev` のような公開URLが発行されます。
6. ブラウザで以下のURLを開き、動作を確認します。
   - 栃木県表示テスト：`https://あなたのURL.pages.dev/index.html?pref=tochigi`
   - 北海道表示テスト：`https://あなたのURL.pages.dev/index.html?pref=hokkaido`
   - 京都府表示テスト：`https://あなたのURL.pages.dev/index.html?pref=kyoto`

> 今後 GitHub Actions が深夜に `data/standings_data.json` を自動 push すると、Cloudflare Pages 側も**自動で最新データに再デプロイ**されます。

---

## STEP 4：Jimdo の47都道府県ページへ埋め込む

1. 公開した **`https://あなたのURL.pages.dev/embed_codes.html`** をブラウザで開きます。
2. 上部の「公開ベースURL」に自動であなたの Cloudflare Pages URL が入っていることを確認します。
   - 各都道府県ページ専用の固定表示にする場合は「地域切替プルダウン：`非表示（その県専用に固定）`」のままでOKです。
3. 設置したい都道府県（例：栃木県）の **「📋 埋め込みコードをコピー」** ボタンを押します。
4. Jimdo管理画面で該当する都道府県ページを開き、**「コンテンツを追加」→「ウィジェット / HTML」** を選択します。
5. コピーした `<iframe>` コードを貼り付けて **「保存」** すれば設置完了です！

---

## 運用・メンテナンスのポイント

### フェイルセーフ（壊れない設計）
- 9競技のうち1つの公式サイトがメンテナンス中・シーズンオフ・HTML仕様変更になっても、他の競技の更新は止まりません。
- 取得件数が0件または異常値だった場合は既存データを絶対に上書きせず、前回の正常データを保護します。

### 緊急時や開幕直後の手動更新（`admin.html`）
- 公式サイトのHTMLリニューアル等で特定リーグだけ手動反映したい場合は、**`https://あなたのURL.pages.dev/admin.html`** を開きます。
- 順位テキストを貼り付けて **「JSONへ変換＆プレビュー」→「マージ済み standings_data.json を保存」** を押し、ダウンロードした `standings_data.json` を GitHub の `data/standings_data.json` に上書きアップロードすれば即座に全47都道府県ページへ反映されます。
