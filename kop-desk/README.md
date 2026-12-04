# KOP DESK

リヴァプールFC 2026/27 を追いかける、個人用ダッシュボード。
試合・スカッド・フォーメーション・監督/戦術・移籍を1画面にまとめています。

日程・スコア・試合スタッツ・負傷者は **FotMobから自動で取得**します。
スマホ（iPhone Safari）で見ることを前提に作ってあります。

---

## ファイルの中身

| ファイル | 役割 | 触るか |
|---|---|---|
| `index.html` | アプリ本体（見た目と動き） | ほぼ触らない |
| `data.js` | **中身のデータ全部**（寸評・移籍・戦術…） | ここだけ書き換える |
| `manifest.webmanifest` | ホーム画面に追加したときの設定 | 触らない |
| `icon-180.png` / `icon-512.png` | ホーム画面アイコン | 触らない |

---

## データの仕組み（2段構え）

```
起動
 ├─ ① data.js を読む     ← 必ず表示される土台。オフラインでもここまでは出る
 └─ ② FotMob に取りに行く ← つながれば日程・スコア・スタッツ・負傷者を上書き
      失敗したら①のまま（画面は壊れない）
```

画面右上のバッジが今どちらかを示します。

- 緑の **`FotMob 03:45`** … 最新データを取得済み（時刻は取得した時間）
- グレーの **`保存データ`** … 取得できなかったので data.js の内容を表示中

**バッジをタップすると、その場で取り直します。**

### FotMobから自動で入るもの

- プレシーズン／プレミアリーグの日程（キックオフ時刻は日本時間に自動換算）
- 試合結果とスコア、得点者と時間
- 試合スタッツ（支配率・シュート・パス・守備・デュエル）→ 棒グラフ
- 実際のスタメンとフォーメーション、**選手ごとの採点**、マン・オブ・ザ・マッチ
- 負傷者リストと復帰見込み
- 背番号・年齢・身長・市場価値

### data.js に手で書くもの

- 選手の日本語名と寸評
- 移籍の解説文、監督の戦術メモ
- 予想スタメン（`formation`）
- 試合のコメント（`notes`）とハイライト動画のリンク
- クラブの日本語名とエンブレム番号

つまり **「数字はFotMob、言葉は data.js」** です。

---

## GitHub に置いて iPhone から見る（初回だけ）

git のコマンドは使いません。全部ブラウザの画面操作でできます。

### 1. リポジトリを作る

1. GitHub にログイン → 右上の **＋** → **New repository**
2. **Repository name** に `kop-desk` と入力
3. **Public** を選ぶ（※ GitHub Pages を無料で使うため）
4. **Create repository** を押す

### 2. ファイルを上げる

1. **Add file** → **Upload files**
2. `kop-desk` フォルダの中の**5つのファイルを全部**ドラッグ＆ドロップ
3. 下の **Commit changes** を押す

### 3. サイトとして公開する（GitHub Pages）

1. **Settings** → 左メニューの **Pages**
2. **Source** を `Deploy from a branch`
3. **Branch** を `main` ／ フォルダは `/ (root)` にして **Save**
4. 1〜2分待って再読み込みすると、上の方にアドレスが出る

```
https://miyarn69.github.io/kop-desk/
```

### 4. iPhone のホーム画面に置く

1. iPhone の **Safari** で上のアドレスを開く
2. 画面下の**共有ボタン**（□に↑のマーク）をタップ
3. **「ホーム画面に追加」** を選ぶ
4. アイコンから起動すると、Safariのバーが消えて**アプリと同じ見た目**になる

---

## data.js を書き換える

1. GitHub で **`data.js`** をクリック
2. 右上の**鉛筆マーク**（Edit this file）を押す
3. 書き換える
4. 下の **Commit changes** を押す
5. **1〜2分**でサイトに反映（iPhone側は再読み込み）

### コツ

- **記号（ `,` `"` `{` `}` ）は消さない。** 中の文字だけ書き換える。
- 迷ったら、すでにある行を**まるごとコピーして下に貼り、中身だけ変える**のが安全。
- 画面が真っ白になったら記号がどこか欠けている。
  GitHub の **History** から1つ前に戻せば必ず直る。
  （アプリ側も、読めなかったときは日本語で案内を出すようにしてある）

---

## よくある書き換え

### 試合のコメントを書く

`results` の中の `notes` を書き換える。`<b>ここ</b>` で太字になる。

```js
notes: [
  "<b>イラオラ体制の初陣を勝利で飾る。</b>後半に3点を奪って逆転。",
  "Joe Gomez が10分で負傷交代。"
],
```

試合が新しくなると FotMob 側のデータで結果カードが差し替わるので、
新しい試合のコメントを書きたいときは `fmMatchId` を新しい試合のものに合わせて
`notes` と `video` を書き換える。

### 選手の寸評を直す

`squad` の中の該当行の `note` を書き換えるだけ。

```js
{ id:"florian-wirtz", ..., note:"背番号7。トップ下の主役。" },
```

年齢・身長・背番号・負傷はFotMobが上書きするので、触らなくてよい。

### 予想スタメンを変える

`formation` の `xi` を書き換える。
`id` は `squad` の `id` と同じ文字列にすること。
`x` は左右（0=左端、100=右端）、`y` は縦（0=自陣ゴール、100=相手ゴール）。

### 新しいクラブのロゴを出す

`clubs` に1行足すだけ。`code` はプレミアリーグ公式のエンブレム番号。

```js
everton: { ja:"エヴァートン", en:"Everton", short:"EVE", code:"t11", color:"#003399" },
```

番号が分からないクラブ（海外クラブなど）は `code:null` にすると、
自動で `short` の頭文字マーク（例：`MON`）で表示される。

**プレミア勢の番号**
Arsenal `t3` / Aston Villa `t7` / Bournemouth `t91` / Brentford `t94` / Brighton `t36` /
Chelsea `t8` / Coventry `t9` / Crystal Palace `t31` / Everton `t11` / Fulham `t54` /
Hull `t88` / Ipswich `t40` / Leeds `t2` / **Liverpool `t14`** / Man City `t43` /
Man Utd `t1` / Newcastle `t4` / Nott'm Forest `t17` / Sunderland `t56` / Tottenham `t6`

**その他** Wrexham `t109` / Bolton `t30` / West Brom `t35` / Blackburn `t5` / Leicester `t13` /
Southampton `t20` / Sheffield Utd `t49` / Norwich `t45` / Watford `t57` / Stoke `t110` /
Wigan `t111` / Bristol City `t113` / West Ham `t21` / Wolves `t39` / Burnley `t90`

### 自動更新を止めたい

`data.js` の先頭にある行を `false` にする。

```js
fotmob: { teamId: 8650, enabled: false },
```

---

## 技術メモ

- 外部ライブラリなし。`index.html` と `data.js` だけで動く。ローカルでもそのまま動く。
- エンブレムはプレミアリーグ公式CDNの200px PNG。
  読み込めないクラブは自動で頭文字マークに落ちるので、画面が壊れることはない。
  （SVG版は一部クラブが単色の簡略ロゴなので、あえてPNGに統一している）
- `data.js` は毎回 `?v=時刻` を付けて読み込む。
  こうしないと、GitHubで更新しても iPhone が古いデータをキャッシュし続ける。
- FotMob は `Access-Control-Allow-Origin: *` を返すので、
  サーバーもAPIキーもなしにブラウザから直接読める。
  ただし**公式に公開されたAPIではない**ため、仕様変更で止まる可能性がある。
  そのときも `保存データ` にフォールバックするだけで、アプリは動き続ける。

## この先

FotMobの自動更新が止まったとき、あるいは履歴を貯めたくなったときは、
配車システムと同じ **Xserver + MySQL + cron** の構成に移せる。
アプリ側は「データを読んで表示するだけ」なので、
`data.js` を PHP が吐き出す形に差し替えれば画面はそのまま使える。

---

データ出典：FotMob（非公式の公開JSON）、Premier League、Sky Sports、liverpoolfc.com、Wikipedia
エンブレムはプレミアリーグ公式の配信画像。個人利用のファンページです。

---

# v2（2026-12-04）— 「探すのを肩代わりする」アプリへ

情報を見るだけのアプリはXとFotMobに勝てないので、**方向を変えた**。
Xにできないこと＝「過去を掘る」「自分の記録を溜める」「結果を隠す」に寄せている。

## ファイル
| ファイル | 役割 |
|---|---|
| `index.html` | アプリ本体 |
| `data.js` | 今季のデータ（スカッド・日程・結果） |
| **`archive.js`** | **★新規** 名場面アーカイブ41件（言葉だけ。映像は持たない） |
| `manifest.webmanifest` / `icon-*.png` | ホーム画面に追加する用 |

**GitHubに上げるときは `archive.js` も必ず一緒に**。これが無いとアーカイブタブが空になる
（アプリ自体は落ちない。ローダーが片方失敗しても起動する作りにしてある）。

## 追加した機能
1. **📚 アーカイブタブ** — リヴァプール史41件を日本語解説つきで。
   カテゴリは 欧州の夜／リーグ／国内カップ／名勝負／物語／記憶。
2. **🔍 横断検索** — 打った言葉でアーカイブを絞り込み、同時に
   YouTube（ハイライト／フルマッチ／LFC公式チャンネル／日本語）・Wikipedia（日英）・
   LFC公式・X への検索リンクを組み立てる。**探す作業そのものを肩代わりする。**
3. **📅 今日は何の日** — 試合タブの先頭。今日が無ければ7日以内の記念日を出す。
4. **📸 顔写真** — FotMobの画像CDN `images.fotmob.com/image_resources/playerimages/{fmId}.png`。
   `data.js` の `fmId` をそのまま使う。無い選手は背番号の丸に自動で落ちる。
5. **🙈 ネタバレ防止** — 既定でON。スコア・得点経過・HT・MOM・メモ・日程リストの結果を伏せ、
   タップで開く。開いた試合は `localStorage` に覚えるので二度は隠れない。
6. **⭐ わたしの評価** — 選手に5段階。`localStorage` にこの端末だけで保存。

## 著作権についての方針（守ること）
- **報道写真（Getty/Reuters/PA等）をこのリポジトリに置かない。** GitHub Pagesは公開URLなので配布になる。
- 映像は**公式の配信先へリンクで飛ばす**（YouTube公式プレイヤー、LFC公式、All Red Video）。
- 使ってよい画像＝FotMobの選手画像CDN、Premier League公式のエンブレムCDN、Wikimedia Commons（自由ライセンス）。
- **記憶カテゴリ（ヘイゼル・ヒルズボロ・ジョッタ）は映像検索ボタンを出さない**（`memorial:true`）。

## 🔁 データ源を FotMob → ESPN に差し替えた（2026-12-04）

**きっかけ**：`https://www.fotmob.com/api/data/teams?id=8650` が **HTTP 401** を返すようになった
（Originを付けたcurlで確認済み＝CDNのキャッシュ汚染ではなく、本当に閉じられた）。
**画像CDN `images.fotmob.com` だけは200で生きている**ので、顔写真は引き続きFotMobを使う。

### ESPN公開JSON（APIキー不要・`Access-Control-Allow-Origin: *`）
ベース `https://site.api.espn.com/apis/site/v2/sports/soccer/` ／ Liverpool のチームID = **364**

| 用途 | エンドポイント |
|---|---|
| 今季の結果 | `{league}/teams/364/schedule` |
| これからの日程 | `{league}/scoreboard?dates=YYYYMM&limit=400` |
| スタッツ・スタメン・得点経過 | `{league}/summary?event={id}` |
| 名簿 | `eng.1/teams/364/roster` |

大会コード＝`eng.1`（プレミア）/ `uefa.champions` / `eng.fa` / `eng.league_cup`。

### ⚠️ ハマりどころ（次に触るとき必読）
- **日付レンジ `dates=20261204-20261214` は効かない**（0件が返る）。使えるのは**単日 `YYYYMMDD`** か **月 `YYYYMM`**。月指定が一番おいしい。
- `competitor.score` は **schedule では `{displayValue}` オブジェクト、scoreboard では文字列**。両対応が必要（`escore()`）。
- `teams/364/schedule` は**終わった試合しか返さない**。これからの日程は scoreboard から取る。
- 選手名の表記ゆれが多い。**「Joe Gomez / Joseph Gomez」「Kostas / Konstantinos Tsimikas」「Vitezslav Jaros / Vítězslav Jaroš」は同じ人**。
  → `deacc()`（NFDでアクセント除去）＋フルネーム一致＋姓一致（同姓が1人のときだけ）で照合する。背番号での照合は使わない（退団者の番号が再利用されるため）。
- ESPNは**座標をくれない**ので、`position.abbreviation`（G/CD-L/LB/AM-R…）から `ESPN_POS` でピッチ上に並べている。
- ESPNに**選手採点は無い**。ピッチ上の採点バッジは出ない（`rating:null`）。自分でつける★で代用する。
- `summary` は1試合で約400KB。**直近1試合だけ**、描画のあとから取りに行く（`espnEnrich()`）。
- **FotMobの画像CDNは30枚以上を一斉に取ると一時的に403を返す**。`kopFaceErr()` で最大2回、時間をずらして取り直す。
  すぐ `this.remove()` すると一瞬の失敗で写真が消えたままになる。

### ESPNで良くなったこと
- プレミア外の相手（アトレティコ、ビジャレアル、LASK、クラブ・ブルージュ…）も**ESPNのロゴで正しく出る**
  （`espnTeamKey()` が未知のクラブを `D.clubs` にその場で登録し、`crest()` が `c.logo` を優先する）。
- 日程が**全大会まとめて時系列**になった（CL・FAカップ・リーグカップ込み）。
- 名簿が今のものに更新され、**ESPNに居ない選手は「いまの名簿にいない」欄**に分けて表示（消さない）。

旧FotMob版の処理は `refreshFotmob()` として残してある（復活したとき用）。
