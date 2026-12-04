/* KOP DESK — 名場面アーカイブ
   リヴァプールFCの歴史を日本語で引けるようにしたもの。
   ここにあるのは「言葉」だけ。映像・写真は持たず、公式の配信先へ飛ばす。
   cat: european=欧州 / league=リーグ / cup=国内カップ / night=名勝負 / story=物語 / memory=記憶
   q   : YouTube/Web検索に使う英語クエリ（これを組み立ててリンクを作る）
   full: フルマッチが出回っている可能性が高いもの（「フルマッチを探す」ボタンを出す）
   memory が true の回は、敬意のため映像検索ボタンを出さない。 */
window.KOP_ARCHIVE = {
  cats: {
    european: { ja: "欧州の夜",   icon: "🏆", color: "#1B2A6B" },
    league:   { ja: "リーグ",     icon: "👑", color: "#C8102E" },
    cup:      { ja: "国内カップ", icon: "🥇", color: "#00B2A9" },
    night:    { ja: "名勝負",     icon: "🔥", color: "#F6A21D" },
    story:    { ja: "物語",       icon: "📖", color: "#6B4FA0" },
    memory:   { ja: "記憶",       icon: "🕯️", color: "#555B66" }
  },

  items: [

  /* ───────────── 欧州の夜 ───────────── */
  {
    id:"rome1977", d:"1977-05-25", cat:"european", full:true,
    t:"はじめての欧州制覇", sub:"欧州カップ決勝 vs ボルシアMG",
    score:"3-1", venue:"ローマ・オリンピコ", era:"ペイズリー",
    tags:["ペイズリー","決勝","欧州カップ","ローマ","初"],
    body:"ボブ・ペイズリーが監督2年目で頂点へ。マクダーモット、スミス、ニールのPKで3-1。ローマはペイズリーにとって第二次大戦で従軍した街で、「この街に来るのは2度目だ。1度目は戦車に乗ってきた」という言葉が残っている。リヴァプールが世界のクラブになった夜。",
    q:"Liverpool Borussia Monchengladbach 1977 European Cup final"
  },
  {
    id:"wembley1978", d:"1978-05-10", cat:"european", full:true,
    t:"ダルグリッシュの一撃で連覇", sub:"欧州カップ決勝 vs クラブ・ブルージュ",
    score:"1-0", venue:"ウェンブリー", era:"ペイズリー",
    tags:["ダルグリッシュ","ペイズリー","決勝","連覇"],
    body:"ケヴィン・キーガンの後釜として来たケニー・ダルグリッシュが、決勝の1点を決めて自分の時代を宣言した。GKの頭上を越す柔らかいループ。決めたあと広告板を飛び越えて走っていく姿が、そのまま伝説の絵になっている。",
    q:"Liverpool Club Brugge 1978 European Cup final Dalglish"
  },
  {
    id:"paris1981", d:"1981-05-27", cat:"european", full:true,
    t:"3度目の戴冠", sub:"欧州カップ決勝 vs レアル・マドリード",
    score:"1-0", venue:"パルク・デ・プランス（パリ）", era:"ペイズリー",
    tags:["アラン・ケネディ","ペイズリー","決勝","レアル"],
    body:"終盤、左サイドバックのアラン・ケネディがスローインから持ち込んで突き刺した。相手はレアル・マドリード。守って守って一発、という、リヴァプールらしい勝ち方だった。",
    q:"Liverpool Real Madrid 1981 European Cup final Alan Kennedy"
  },
  {
    id:"rome1984", d:"1984-05-30", cat:"european", full:true,
    t:"ぐにゃぐにゃ足のPK戦", sub:"欧州カップ決勝 vs ローマ",
    score:"1-1（PK 4-2）", venue:"ローマ・オリンピコ", era:"フェイガン",
    tags:["グロブラー","PK戦","決勝","アウェー同然"],
    body:"相手の本拠地での決勝という最悪の条件。PK戦でGKブルース・グロブラーが膝を笑わせる“スパゲッティ・レッグス”で相手を惑わせ、2人を外させた。ふざけているようで、極限の心理戦。4度目の欧州制覇。",
    q:"Liverpool Roma 1984 European Cup final Grobbelaar spaghetti legs"
  },
  {
    id:"istanbul2005", d:"2005-05-25", cat:"european", full:true,
    t:"イスタンブールの奇跡", sub:"CL決勝 vs ACミラン",
    score:"3-3（PK 3-2）", venue:"アタテュルク五輪スタジアム", era:"ベニテス",
    tags:["ジェラード","ベニテス","決勝","逆転","ドゥデク","CL"],
    body:"前半だけで0-3。ハーフタイムのロッカーで誰もが終わったと思っていた。後半54分から59分までのわずか6分間で、ジェラードのヘッド、シュミツェル、そしてシャビ・アロンソの詰めで3-3。延長でドゥデクがシェフチェンコの至近距離を2度止め、PK戦へ。サッカー史上もっとも有名な逆転劇で、5度目の欧州制覇＝カップ永久保持が決まった夜。",
    q:"Liverpool AC Milan 2005 Champions League final Istanbul"
  },
  {
    id:"athens2007", d:"2007-05-23", cat:"european", full:true,
    t:"アテネの雪辱戦、届かず", sub:"CL決勝 vs ACミラン",
    score:"1-2", venue:"アテネ・オリンピコ", era:"ベニテス",
    tags:["ベニテス","決勝","ミラン","敗戦"],
    body:"2年前と同じ相手との決勝。今度はインザーギに2点を取られ、カイトが1点返したが及ばず。イスタンブールの裏側にある夜として、セットで覚えておきたい試合。",
    q:"Liverpool AC Milan 2007 Champions League final Athens"
  },
  {
    id:"kyiv2018", d:"2018-05-26", cat:"european", full:true,
    t:"キエフの痛み", sub:"CL決勝 vs レアル・マドリード",
    score:"1-3", venue:"キエフ", era:"クロップ",
    tags:["クロップ","サラー","決勝","敗戦","ベイル"],
    body:"前半にサラーがラモスに肩を壊されて涙の交代。GKカリウスの2つのミスと、ベイルのオーバーヘッド。すべてが噛み合わなかった夜。ただしこの敗戦が翌年のマドリードにつながる。クロップが「来年もまた来る」と言って、本当に来た。",
    q:"Liverpool Real Madrid 2018 Champions League final Kyiv"
  },
  {
    id:"madrid2019", d:"2019-06-01", cat:"european", full:true,
    t:"6度目の欧州王者", sub:"CL決勝 vs トッテナム",
    score:"2-0", venue:"ワンダ・メトロポリターノ（マドリード）", era:"クロップ",
    tags:["クロップ","サラー","オリギ","決勝","CL","優勝"],
    body:"開始23秒でシッソコのハンド、サラーがPKを沈めて先制。あとはひたすら守り、終盤にオリギが決めて2-0。内容は決して派手ではなかったけれど、前年の涙を自分たちで拭いた試合。クロップにとって6回目の決勝でようやく掴んだタイトルでもある。",
    q:"Liverpool Tottenham 2019 Champions League final Madrid"
  },
  {
    id:"paris2022", d:"2022-05-28", cat:"european", full:true,
    t:"パリ、もう一度レアルに", sub:"CL決勝 vs レアル・マドリード",
    score:"0-1", venue:"スタッド・ド・フランス（パリ）", era:"クロップ",
    tags:["クロップ","決勝","レアル","クルトワ","敗戦"],
    body:"四冠を狙ったシーズンの最後。クルトワが当たりに当たって9本を止め、ヴィニシウスの1点に沈んだ。試合前のスタジアム外の大混乱も含めて、忘れられない夜になってしまった。",
    q:"Liverpool Real Madrid 2022 Champions League final Paris"
  },
  {
    id:"supercup2019", d:"2019-08-14", cat:"european", full:true,
    t:"スーパーカップもイスタンブールで", sub:"UEFAスーパーカップ vs チェルシー",
    score:"2-2（PK 5-4）", venue:"ヴォダフォン・パーク（イスタンブール）", era:"クロップ",
    tags:["アドリアン","PK戦","イスタンブール","初優勝"],
    body:"クラブ史上初のスーパーカップ。しかも舞台はイスタンブール。移籍してきたばかりのGKアドリアンが最後のPKを止めた。",
    q:"Liverpool Chelsea 2019 UEFA Super Cup Istanbul"
  },
  {
    id:"cwc2019", d:"2019-12-21", cat:"european", full:true,
    t:"ついに世界一", sub:"クラブW杯決勝 vs フラメンゴ",
    score:"1-0（延長）", venue:"ドーハ", era:"クロップ",
    tags:["フィルミーノ","クラブW杯","初優勝","世界一"],
    body:"何度も跳ね返されてきた世界一の称号を、延長のフィルミーノで掴んだ。ブラジル人がブラジルの雄から奪ったゴール。これでクラブはあらゆる主要タイトルを揃えた。",
    q:"Liverpool Flamengo 2019 Club World Cup final"
  },

  /* ───────────── リーグ ───────────── */
  {
    id:"thomas1989", d:"1989-05-26", cat:"league", full:true,
    t:"最後の一瞬で消えた優勝", sub:"リーグ最終節 vs アーセナル",
    score:"0-2", venue:"アンフィールド", era:"ダルグリッシュ",
    tags:["アーセナル","最終節","悲劇","マイケル・トーマス"],
    body:"引き分け以上で優勝という最終節。ロスタイムにマイケル・トーマスに走り込まれて2失点目。得失点差でも並び、総得点でアーセナルが上回って優勝をさらっていった。イングランドのリーグ戦史上もっとも劇的な最終節として、いまも語られる。",
    q:"Liverpool Arsenal 1989 Michael Thomas title decider"
  },
  {
    id:"wegoagain2014", d:"2014-04-13", cat:"league", full:true,
    t:"「We go again」", sub:"リーグ vs マンチェスター・シティ",
    score:"3-2", venue:"アンフィールド", era:"ロジャース",
    tags:["ジェラード","スアレス","スターリッジ","優勝争い"],
    body:"2-0から追いつかれ、コウチーニョが決めて3-2。試合後の円陣でジェラードが「この試合がどうでもよくならないように、We go again」と叫んだ。あの年のアンフィールドの空気を全部詰め込んだような90分。",
    q:"Liverpool Manchester City 2014 3-2 Gerrard we go again"
  },
  {
    id:"slip2014", d:"2014-04-27", cat:"league", full:true,
    t:"ジェラードのスリップ", sub:"リーグ vs チェルシー",
    score:"0-2", venue:"アンフィールド", era:"ロジャース",
    tags:["ジェラード","チェルシー","優勝争い","悲劇"],
    body:"前半終了間際、自陣でジェラードの足が滑ってデンバ・バに渡り、そのまま失点。24年ぶりの優勝が手から滑り落ちた瞬間として、残酷なくらい何度も繰り返し流される。それでも彼がこのクラブで何をしたかは、この1秒で決まらない。",
    q:"Liverpool Chelsea 2014 Gerrard slip"
  },
  {
    id:"title2020", d:"2020-06-25", cat:"league", full:false,
    t:"30年ぶりのリーグ優勝", sub:"プレミアリーグ 2019-20",
    score:"勝点99", venue:"—", era:"クロップ",
    tags:["クロップ","優勝","19回目","無観客"],
    body:"チェルシーがマンチェスター・シティを倒した瞬間、残り7試合を残して優勝が確定。1990年以来、30年ぶり19回目。コロナ禍で無観客という、誰も望まなかった形での戴冠だったけれど、勝点99・開幕から27試合26勝という数字が、この代のチームの異常さを物語っている。",
    q:"Liverpool 2020 Premier League champions 30 years"
  },
  {
    id:"title2025", d:"2025-04-27", cat:"league", full:true,
    t:"20回目、満員のアンフィールドで", sub:"リーグ vs トッテナム",
    score:"5-1", venue:"アンフィールド", era:"スロット",
    tags:["スロット","優勝","20回目","サラー"],
    body:"クロップの後を継いだアルネ・スロットが1年目で頂点へ。トッテナムに5-1で勝って優勝が確定した。2020年の無観客を取り返すように、今度は満員のアンフィールドで。リーグ優勝20回に到達した日。",
    q:"Liverpool Tottenham 2025 title clinched 5-1 Premier League champions"
  },
  {
    id:"utd7_2023", d:"2023-03-05", cat:"league", full:true,
    t:"7-0", sub:"リーグ vs マンチェスター・ユナイテッド",
    score:"7-0", venue:"アンフィールド", era:"クロップ",
    tags:["ヌニェス","ガクポ","サラー","ユナイテッド","記録"],
    body:"前半は0-0。後半に入って別の競技になった。ガクポ、ヌニェス、サラーが2点ずつ。この対戦カード史上最大の点差。苦しいシーズンの中で、ここだけ全部がつながった90分だった。",
    q:"Liverpool Manchester United 7-0 2023"
  },

  /* ───────────── 国内カップ ───────────── */
  {
    id:"facup1965", d:"1965-05-01", cat:"cup", full:true,
    t:"はじめてのFAカップ", sub:"FAカップ決勝 vs リーズ",
    score:"2-1（延長）", venue:"ウェンブリー", era:"シャンクリー",
    tags:["シャンクリー","FAカップ","初優勝","ハント"],
    body:"創設から73年、リヴァプールが一度も獲れずにいたFAカップをついに。延長でハントとセント・ジョンが決めた。シャンクリーが街に「君たちに約束したものを持ってきた」と言った日。",
    q:"Liverpool Leeds 1965 FA Cup final"
  },
  {
    id:"shankly1974", d:"1974-05-04", cat:"cup", full:true,
    t:"シャンクリー最後の決勝", sub:"FAカップ決勝 vs ニューカッスル",
    score:"3-0", venue:"ウェンブリー", era:"シャンクリー",
    tags:["シャンクリー","FAカップ","キーガン","別れ"],
    body:"キーガンが2点。完璧な内容で勝ったこの試合のあと、シャンクリーは突然の引退を発表する。誰も予期していなかった。この3-0が、彼が残した最後の絵になった。",
    q:"Liverpool Newcastle 1974 FA Cup final Shankly"
  },
  {
    id:"double1986", d:"1986-05-10", cat:"cup", full:true,
    t:"二冠、しかもマージーサイド決勝", sub:"FAカップ決勝 vs エヴァートン",
    score:"3-1", venue:"ウェンブリー", era:"ダルグリッシュ",
    tags:["ダルグリッシュ","ラッシュ","エヴァートン","二冠"],
    body:"選手兼任監督ダルグリッシュの1年目。リーグを獲り、さらにFAカップ決勝で隣人エヴァートンに逆転勝ち。イアン・ラッシュが2点。クラブ史上初の二冠を、よりによってダービーで決めた。",
    q:"Liverpool Everton 1986 FA Cup final"
  },
  {
    id:"treble2001a", d:"2001-05-12", cat:"cup", full:true,
    t:"オーウェンの2分間", sub:"FAカップ決勝 vs アーセナル",
    score:"2-1", venue:"ミレニアム・スタジアム（カーディフ）", era:"ウリエ",
    tags:["オーウェン","ウリエ","FAカップ","三冠"],
    body:"0-1で残り10分。そこからマイケル・オーウェンが83分と88分に決めて引っくり返した。2点目は左足一閃。三冠の2つめ。",
    q:"Liverpool Arsenal 2001 FA Cup final Owen"
  },
  {
    id:"treble2001b", d:"2001-05-16", cat:"cup", full:true,
    t:"5-4、ゴールデンゴールで三冠", sub:"UEFAカップ決勝 vs アラベス",
    score:"5-4（延長・ゴールデンゴール）", venue:"ドルトムント", era:"ウリエ",
    tags:["ウリエ","三冠","UEFAカップ","死闘"],
    body:"決勝とは思えない打ち合い。延長のゴールデンゴール（相手のオウンゴール）で決着した。この4日間でFAカップとUEFAカップを獲り、この年リーグカップと合わせて三冠。歴代でもいちばん忙しい5月。",
    q:"Liverpool Alaves 2001 UEFA Cup final 5-4"
  },
  {
    id:"gerrardfinal2006", d:"2006-05-13", cat:"cup", full:true,
    t:"ジェラード・ファイナル", sub:"FAカップ決勝 vs ウェストハム",
    score:"3-3（PK 3-1）", venue:"ミレニアム・スタジアム（カーディフ）", era:"ベニテス",
    tags:["ジェラード","FAカップ","PK戦","ロスタイム"],
    body:"2度のビハインドを追いつき、ロスタイム91分、ペナルティエリアのはるか外から右足一閃で3-3。足が攣っていた状態で打ったとは思えない弾道。のちに「ジェラード・ファイナル」と呼ばれるようになる。",
    q:"Liverpool West Ham 2006 FA Cup final Gerrard"
  },
  {
    id:"carabao2022", d:"2022-02-27", cat:"cup", full:true,
    t:"22人全員が蹴ったPK戦", sub:"リーグカップ決勝 vs チェルシー",
    score:"0-0（PK 11-10）", venue:"ウェンブリー", era:"クロップ",
    tags:["ケレハー","PK戦","チェルシー","四冠挑戦"],
    body:"120分を終えて0-0。PK戦は両GKまで蹴る展開になり、最後にチェルシーのGKケパが外して決着。リヴァプールのGKケレハーは自分のPKを決めていた。",
    q:"Liverpool Chelsea 2022 Carabao Cup final penalties"
  },
  {
    id:"facup2022", d:"2022-05-14", cat:"cup", full:true,
    t:"またチェルシー、またPK", sub:"FAカップ決勝 vs チェルシー",
    score:"0-0（PK 6-5）", venue:"ウェンブリー", era:"クロップ",
    tags:["アリソン","PK戦","チェルシー","二冠"],
    body:"2月とまったく同じ顔合わせ、同じスコア、同じ決着方法。この年、国内カップ2つを獲った。",
    q:"Liverpool Chelsea 2022 FA Cup final penalties"
  },
  {
    id:"carabao2024", d:"2024-02-25", cat:"cup", full:true,
    t:"クロップの子どもたち", sub:"リーグカップ決勝 vs チェルシー",
    score:"1-0（延長）", venue:"ウェンブリー", era:"クロップ",
    tags:["ファン・ダイク","クロップ","若手","延長"],
    body:"主力が軒並み負傷で、終盤はアカデミーの子どもたちがピッチに並んでいた。延長118分、ファン・ダイクのヘッドで1-0。クロップが退任を発表した直後の優勝で、試合後に彼が泣いていた理由がよく分かる試合。",
    q:"Liverpool Chelsea 2024 Carabao Cup final Van Dijk"
  },

  /* ───────────── 名勝負 ───────────── */
  {
    id:"barca2019", d:"2019-05-07", cat:"night", full:true,
    t:"アンフィールドの奇跡", sub:"CL準決勝2nd leg vs バルセロナ",
    score:"4-0", venue:"アンフィールド", era:"クロップ",
    tags:["オリギ","アーノルド","バルセロナ","逆転","CL","ヴェイナルドゥム"],
    body:"1st legで0-3。サラーもフィルミーノも負傷で欠場。誰も勝てると思っていなかった。オリギが先制し、ヴェイナルドゥムが2分間で2点。そして79分、アーノルドが「蹴らないふり」をしてから素早く出したコーナーに、誰も気づいていなかったオリギが合わせて4-0。サッカー史上最高の逆転劇のひとつ。試合後の『You'll Never Walk Alone』の映像は、これだけで泣ける。",
    q:"Liverpool Barcelona 4-0 2019 Champions League semi final corner Origi"
  },
  {
    id:"ghost2005", d:"2005-05-03", cat:"night", full:true,
    t:"ゴーストゴール", sub:"CL準決勝2nd leg vs チェルシー",
    score:"1-0", venue:"アンフィールド", era:"ベニテス",
    tags:["ガルシア","チェルシー","CL","準決勝","アンフィールド"],
    body:"開始4分、ルイス・ガルシアのシュートがライン を割ったかどうか誰にも分からないまま得点が認められた。モウリーニョは「ゴーストゴール」と呼び続けた。この1点でイスタンブールへの扉が開く。判定の是非より、あの夜のアンフィールドの音圧のほうが有名。",
    q:"Liverpool Chelsea 2005 ghost goal Luis Garcia semi final"
  },
  {
    id:"dortmund2016", d:"2016-04-14", cat:"night", full:true,
    t:"ロヴレンのヘッド", sub:"EL準々決勝2nd leg vs ドルトムント",
    score:"4-3", venue:"アンフィールド", era:"クロップ",
    tags:["クロップ","ロヴレン","ドルトムント","逆転","EL"],
    body:"前半で1-3、合計で2点のビハインド。古巣相手にクロップがひっくり返した。91分、ミルナーのクロスにロヴレンが飛び込んで4-3。クロップが「アンフィールドでは信じられないことが起きる」を証明した最初の夜で、2019年のバルセロナ戦の予告編でもあった。",
    q:"Liverpool Borussia Dortmund 4-3 2016 Europa League Lovren"
  },
  {
    id:"newcastle1996", d:"1996-04-03", cat:"night", full:true,
    t:"4-3、プレミア史上最高の試合", sub:"リーグ vs ニューカッスル",
    score:"4-3", venue:"アンフィールド", era:"エヴァンス",
    tags:["ファウラー","コリモア","ニューカッスル","死闘"],
    body:"打ち合いの末、ロスタイムにコリモアが決めて4-3。実況の「Collymore closing in!」と、ベンチで崩れ落ちるケヴィン・キーガンの姿があまりにも有名。プレミアリーグ史上最高の試合によく挙げられる90分。",
    q:"Liverpool Newcastle 4-3 1996 Collymore closing in"
  },
  {
    id:"city2018", d:"2018-04-04", cat:"night", full:true,
    t:"前半だけで終わらせた", sub:"CL準々決勝1st leg vs マンチェスター・シティ",
    score:"3-0", venue:"アンフィールド", era:"クロップ",
    tags:["サラー","マネ","クロップ","シティ","CL"],
    body:"開始31分で3-0。サラー、オックスレイド＝チェンバレン、マネ。あの年のシティ（勝点100の化け物）を、前半だけで黙らせた。バスがスタジアムに入ってくるところからアンフィールドが燃えていた夜。",
    q:"Liverpool Manchester City 3-0 2018 Champions League quarter final"
  },
  {
    id:"olympiacos2004", d:"2004-12-08", cat:"night", full:true,
    t:"「ジェラードのやつが決めた！」", sub:"CLグループ最終節 vs オリンピアコス",
    score:"3-1", venue:"アンフィールド", era:"ベニテス",
    tags:["ジェラード","CL","グループリーグ","イスタンブールへ"],
    body:"2点差で勝たないと敗退という状況から、残り4分でジェラードがペナルティエリア外から突き刺して3-1。実況の絶叫「Oh you beauty! What a hit son, what a hit!」ごと記憶されている。この1点がなければイスタンブールは無かった。",
    q:"Liverpool Olympiacos 2004 Gerrard what a hit"
  },

  /* ───────────── 物語 ───────────── */
  {
    id:"shankly1959", d:"1959-12-01", cat:"story", full:false,
    t:"シャンクリーが来た", sub:"ビル・シャンクリー監督就任",
    score:"—", venue:"アンフィールド", era:"シャンクリー",
    tags:["シャンクリー","2部","はじまり","ブートルーム"],
    body:"当時のリヴァプールは2部で、練習場も施設もひどい状態だった。シャンクリーは選手を大量に入れ替え、コーチ陣と「ブートルーム」で議論する文化をつくり、クラブを一から組み直した。今のリヴァプールの性格は、ほぼこの人が設計したもの。",
    q:"Bill Shankly Liverpool 1959 appointed documentary"
  },
  {
    id:"ynwa1963", d:"1963-01-01", cat:"story", full:false,
    t:"『You'll Never Walk Alone』の由来", sub:"ジェリー&ザ・ペースメイカーズ",
    score:"—", venue:"アンフィールド", era:"シャンクリー",
    tags:["YNWA","コップ","歌","文化"],
    body:"もとはミュージカル『回転木馬』の曲。1963年に地元リヴァプールのバンド、ジェリー&ザ・ペースメイカーズのカバーが大ヒットし、試合前にヒットチャートを流していたコップが歌い始めた。チャートから落ちても歌は残り、クラブの旗印になった。シャンクリーは「あの歌をもらったことが、私がこのクラブに与えたどんなものより大きい」と語っている。",
    q:"You'll Never Walk Alone Liverpool Anfield history Gerry and the Pacemakers"
  },
  {
    id:"klopp2015", d:"2015-10-08", cat:"story", full:false,
    t:"「ノーマル・ワンです」", sub:"ユルゲン・クロップ監督就任",
    score:"—", venue:"アンフィールド", era:"クロップ",
    tags:["クロップ","就任","会見","はじまり"],
    body:"就任会見で「自分をどう呼ぶか」と問われ、モウリーニョの“スペシャル・ワン”をもじって「ノーマル・ワン」と答えた。そして「私たちは疑う者から信じる者へ変わらなければならない」と宣言。実際に4年で欧州王者、5年でリーグ王者にした。",
    q:"Jurgen Klopp Liverpool first press conference normal one 2015"
  },
  {
    id:"kloppbye2024", d:"2024-05-19", cat:"story", full:true,
    t:"クロップ、最後の日", sub:"リーグ最終節 vs ウルヴァーハンプトン",
    score:"2-0", venue:"アンフィールド", era:"クロップ",
    tags:["クロップ","別れ","YNWA","アンフィールド"],
    body:"1月に退任を発表してからの数か月を経て迎えた最後の試合。試合後のセレモニーでクロップが自ら歌い、『You'll Never Walk Alone』を全員で。「私は“ノーマル・ワン”として来て、いまは“ハッピー・ワン”として去る」。9年間の終わり方としてこれ以上はなかった。",
    q:"Jurgen Klopp final game Liverpool Wolves 2024 farewell speech"
  },
  {
    id:"fsg2010", d:"2010-10-15", cat:"story", full:false,
    t:"クラブが潰れかけた話", sub:"ヒックス&ジレット退場、FSG買収",
    score:"—", venue:"—", era:"—",
    tags:["経営","FSG","危機","裁判"],
    body:"アメリカ人オーナー2人の借金経営でクラブは管理処分（勝点剥奪）の寸前まで行き、売却をめぐって裁判沙汰になった。最終的にFSG（当時NESV）が買収して生き延びた。いまの強さの前に、クラブが本当に消えかけた数年があったことは覚えておきたい。",
    q:"Liverpool Hicks Gillett takeover FSG 2010 documentary"
  },
  {
    id:"thiswayround", d:"1960-01-01", cat:"story", full:false,
    t:"「ここはリヴァプールだ」の看板", sub:"THIS IS ANFIELD",
    score:"—", venue:"アンフィールド", era:"シャンクリー",
    tags:["シャンクリー","アンフィールド","文化","看板"],
    body:"選手通路に掲げられた赤い看板。シャンクリーが「味方には誇りを、相手には恐怖を思い出させるため」に取り付けた。触ってから出ていくのが伝統になっている。",
    q:"This Is Anfield sign Shankly history"
  },

  /* ───────────── 記憶（映像検索ボタンは出さない） ───────────── */
  {
    id:"heysel1985", d:"1985-05-29", cat:"memory", memorial:true,
    t:"ヘイゼルの悲劇", sub:"欧州カップ決勝 vs ユヴェントス",
    score:"—", venue:"ヘイゼル・スタジアム（ブリュッセル）", era:"フェイガン",
    tags:["追悼","ヘイゼル","1985","ユヴェントス"],
    body:"決勝のキックオフ前、観客席で起きた混乱により壁が崩れ、39人が亡くなった。多くはユヴェントスのサポーターだった。イングランドのクラブは5年間、欧州の大会から締め出された。勝ち負けの話ではない日として、ここに置いておく。",
    link:"https://www.liverpoolfc.com/"
  },
  {
    id:"hillsborough1989", d:"1989-04-15", cat:"memory", memorial:true,
    t:"ヒルズボロ", sub:"FAカップ準決勝 vs ノッティンガム・フォレスト",
    score:"—", venue:"ヒルズボロ（シェフィールド）", era:"ダルグリッシュ",
    tags:["追悼","ヒルズボロ","97","正義"],
    body:"観客席の過密により97人のリヴァプールサポーターが亡くなった。その後27年にわたって被害者側に責任があるかのような報道と主張が続き、2016年の審問でようやく「不法な殺害」と認定された。遺族が戦い続けた27年間があって、いまの『Justice for the 97』がある。リヴァプールというクラブを理解するのに、この日を外すことはできない。",
    link:"https://www.liverpoolfc.com/hillsborough"
  },
  {
    id:"jota2025", d:"2025-07-03", cat:"memory", memorial:true,
    t:"ディオゴ・ジョッタ", sub:"背番号20",
    score:"—", venue:"—", era:"スロット",
    tags:["追悼","ジョッタ","20"],
    body:"2025年7月、交通事故により弟アンドレとともに亡くなった。28歳だった。クラブは背番号20を永久欠番とした。前年のリーグ優勝を一緒に勝ち取った選手で、アンフィールドではいまも彼のチャントが歌われている。",
    link:"https://www.liverpoolfc.com/"
  }

  ]
};
