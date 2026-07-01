export const siteData = {
  websiteName: "海月庭園",
  romanizedName: "Kurage Teien",
  tagline: "海の静けさを、街の中で学ぶ。",
  description: "海月庭園は、クラゲ、深海魚、サンゴ、沿岸の生きものを通して、海のふしぎと環境をやさしく学べる架空の都市型アクアリウムです。",
  organizationName: "海月庭園アクアリウム",
  address: "東京都港区海岸2-7-12 ブルーハーバーガーデン 1F",
  email: "hello@kurage-teien.jp",
  businessHours: "10:00〜18:00 / 火曜休館",
  instagram: "https://instagram.com/kurage.teien",
  disclaimer: "掲載している展示内容、開館時間、料金、イベント情報、生きもの情報は架空または編集上の情報を含みます。実際の来館や学習利用の際は、各施設・公式情報をご確認ください。",
  aboutDisclaimer: "当サイトは架空の水族館のウェブサイトコンセプトであり、実在の水族館、公式の海洋研究機関、政府機関を代表するものではありません。",
  navigation: [
    { label: "私たちについて", path: "/about" },
    { label: "展示", path: "/exhibits" },
    { label: "生きもの図鑑", path: "/marine-life" },
    { label: "来館ガイド", path: "/visit" },
    { label: "海を守る取り組み", path: "/conservation" },
    { label: "お問い合わせ", path: "/contact" }
  ],
  footerLinks: [
    { label: "ホーム", path: "/" },
    { label: "私たちについて", path: "/about" },
    { label: "展示", path: "/exhibits" },
    { label: "生きもの図鑑", path: "/marine-life" },
    { label: "来館ガイド", path: "/visit" },
    { label: "海を守る取り組み", path: "/conservation" },
    { label: "お問い合わせ", path: "/contact" },
    { label: "プライバシーポリシー", path: "/privacy-policy" },
    { label: "利用規約", path: "/terms" }
  ],
  exhibits: [
    {
      id: "jellyfish-garden",
      name: "クラゲの庭",
      zone: "Zone A",
      mood: "静寂・リラックス",
      recommendedTime: "20分",
      learningPoint: "クラゲの生活史と不思議な生態",
      featuredLife: "ミズクラゲ、アカクラゲ",
      accessibility: "車椅子・ベビーカー可、照明暗め",
      description: "無数のクラゲが浮遊する幻想的な空間。時間を忘れて海の静けさに浸ることができます。",
      image: "/assets/exhibit_jellyfish.jpg"
    },
    {
      id: "deep-sea-blue",
      name: "深海の青",
      zone: "Zone B",
      mood: "神秘・探究",
      recommendedTime: "15分",
      learningPoint: "深海の過酷な環境と適応",
      featuredLife: "オオグソクムシ、深海魚",
      accessibility: "車椅子・ベビーカー可、照明かなり暗め",
      description: "光の届かない海の底。そこに広がる静かな青の世界と、生命の力強さを学びます。"
    },
    {
      id: "coral-path",
      name: "サンゴの小径",
      zone: "Zone C",
      mood: "鮮やか・活発",
      recommendedTime: "15分",
      learningPoint: "サンゴ礁の多様な生態系",
      featuredLife: "ナンヨウハギ、サンゴ類",
      accessibility: "車椅子・ベビーカー可、明るめ",
      description: "色鮮やかなサンゴと小さな魚たちが織りなす、活気ある海の様子を観察できます。",
      image: "/assets/coral.jpg"
    },
    {
      id: "tokyo-bay-creatures",
      name: "東京湾の生きもの",
      zone: "Zone D",
      mood: "身近・発見",
      recommendedTime: "10分",
      learningPoint: "都市の海に息づく生命",
      featuredLife: "ハゼ類、カニ類",
      accessibility: "車椅子・ベビーカー可",
      description: "私たちのすぐそばにある海、東京湾。その豊かな生態系を再発見できるエリアです。"
    },
    {
      id: "night-bioluminescence",
      name: "夜の発光生物",
      zone: "Zone E",
      mood: "幻想・驚き",
      recommendedTime: "10分",
      learningPoint: "海で光る生きものの仕組み",
      featuredLife: "ウミホタル、発光クラゲ",
      accessibility: "車椅子・ベビーカー可、暗闇",
      description: "自ら光を放つ生きものたち。生命の放つ小さな光が暗闇に浮かび上がります。",
      image: "/assets/exhibit_glow.jpg"
    },
    {
      id: "ocean-classroom",
      name: "親子で学ぶ海の教室",
      zone: "Zone F",
      mood: "学び・体験",
      recommendedTime: "30分",
      learningPoint: "海の環境と私たちの暮らしのつながり",
      featuredLife: "ヒトデ（観察用）",
      accessibility: "車椅子・ベビーカー可、座席あり",
      description: "海について楽しく学べる体験エリア。海の環境を守るためのヒントがたくさんあります。"
    }
  ],
  marineLife: [
    {
      id: "moon-jellyfish",
      name: "ミズクラゲ",
      category: "クラゲ",
      habitat: "日本近海を含む世界中の海",
      characteristic: "四つ葉のクローバーのような模様",
      observationTip: "拍動と呼ばれる、傘を開閉する動きをじっくり観察してみましょう。",
      conservationNote: "水温上昇により発生時期や量に変化が見られることがあります。",
      description: "最もよく見られるクラゲの一種。半透明の傘が水中でフワフワと舞う姿は、見る人を癒やしてくれます。",
      image: "/assets/life_moonjelly.jpg"
    },
    {
      id: "japanese-sea-nettle",
      name: "アカクラゲ",
      category: "クラゲ",
      habitat: "日本近海",
      characteristic: "赤い縞模様と長い触手",
      observationTip: "長く伸びる美しい触手が、水流に乗ってどのように動くか見てみましょう。",
      conservationNote: "自然界のバランスを保つための重要な捕食者です。",
      description: "傘にある赤い放射状の縞模様が特徴。毒を持ちますが、水槽越しに見るその姿はとても優雅です。"
    },
    {
      id: "spotted-garden-eel",
      name: "チンアナゴ",
      category: "魚類",
      habitat: "サンゴ礁の砂底",
      characteristic: "砂から顔を出し、ゆらゆらと揺れる",
      observationTip: "危険を感じると一斉に砂の中に隠れます。静かに見守りましょう。",
      conservationNote: "彼らの住処であるサンゴ礁や砂地を守ることが大切です。",
      description: "砂底から上半身を出し、プランクトンを食べる姿が愛らしい生きもの。群れで生活しています。",
      image: "/assets/life_gardeneel.jpg"
    },
    {
      id: "palette-surgeonfish",
      name: "ナンヨウハギ",
      category: "魚類",
      habitat: "サンゴ礁",
      characteristic: "鮮やかな青色の体と黄色の尾ビレ",
      observationTip: "サンゴの隙間をスイスイと泳ぐ姿や、寝るときの姿勢に注目してください。",
      conservationNote: "サンゴ礁の減少は彼らの生存に直結します。",
      description: "青と黄色のコントラストが美しい魚。サンゴ礁の海を彩る代表的な生きものです。"
    },
    {
      id: "sea-turtle",
      name: "ウミガメ",
      category: "爬虫類",
      habitat: "世界中の暖かい海",
      characteristic: "硬い甲羅とヒレのような手足",
      observationTip: "息継ぎのために水面へ上がってくる瞬間を見逃さないようにしましょう。",
      conservationNote: "海洋プラスチックごみの誤飲が深刻な問題となっています。",
      description: "ゆっくりと水中を羽ばたくように泳ぐ姿が印象的。世界中の海を旅する長寿のシンボルです。",
      image: "/assets/life_turtle.jpg"
    },
    {
      id: "coral",
      name: "サンゴ",
      category: "刺胞動物",
      habitat: "浅く温かい海",
      characteristic: "無数の小さなポリプが集まってできている",
      observationTip: "植物のように見えますが、実は動物です。小さな触手を出しているか見てみましょう。",
      conservationNote: "海水温の上昇による白化現象が危機をもたらしています。",
      description: "「海のオアシス」と呼ばれるサンゴ礁を作り、多くの海の生きものたちに住処を提供しています。"
    },
    {
      id: "seahorse",
      name: "タツノオトシゴ",
      category: "魚類",
      habitat: "藻場やサンゴ礁",
      characteristic: "竜のような頭と巻き付く尾",
      observationTip: "尾を海藻などに巻き付けて体を固定している様子を探してみましょう。",
      conservationNote: "生息環境である藻場の保全が重要です。",
      description: "変わった形をしていますが、実は魚の仲間。オスが育児嚢で卵を育てるという珍しい生態を持っています。"
    },
    {
      id: "deep-sea-fish",
      name: "深海魚",
      category: "魚類",
      habitat: "水深200m以深の海",
      characteristic: "大きな目や発光器など、暗闇への適応",
      observationTip: "暗い環境でどのように獲物を見つけ、身を守るのか想像してみましょう。",
      conservationNote: "深海の環境も、地上の環境変化やプラスチックごみの影響を受けています。",
      description: "高い水圧と光の届かない過酷な環境で生き抜くため、独特な進化を遂げた不思議な魚たちです。"
    }
  ],
  visitGuide: [
    {
      title: "開館時間",
      content: "10:00 〜 18:00 (最終入館 17:30)\n火曜休館 (祝日の場合は翌日休館)"
    },
    {
      title: "アクセス",
      content: "電車：海浜公園駅より徒歩5分\nバス：ブルーハーバーガーデン前下車すぐ\n※専用駐車場はございません。公共交通機関をご利用ください。"
    },
    {
      title: "館内マップ",
      content: "全6つの展示ゾーン（Zone A〜F）に分かれています。順路に沿ってゆっくりと海の旅をお楽しみください。各ゾーンの詳細はエントランスの案内板でご確認いただけます。"
    },
    {
      title: "親子での来館",
      content: "ベビーカーのまま全館ご見学いただけます。授乳室、おむつ替えスペースは1階エントランス横にございます。「親子で学ぶ海の教室」では、お子様向けのワークシートも配布しています。"
    },
    {
      title: "バリアフリー情報",
      content: "館内は段差のないフラットな構造です。車椅子用の多目的トイレを設置しております。また、一部の展示では聴覚や視覚をサポートするツールをご用意しております。"
    },
    {
      title: "静かに楽しむためのお願い",
      content: "海月庭園は、静かな海の世界を体験する場所です。館内ではお静かにご観覧いただき、フラッシュ撮影はご遠慮ください。"
    },
    {
      title: "雨の日の過ごし方",
      content: "完全屋内の施設のため、天候に関わらず快適にお過ごしいただけます。雨の日は館内が少し暗く感じられ、深海や夜の海の展示がより一層神秘的に見えます。"
    }
  ],
  conservation: [
    {
      title: "海洋プラスチックについて",
      content: "海に流れ出るプラスチックごみは、多くの海の生きものの命を脅かしています。私たちは、使い捨てプラスチックの削減と、ごみの適切な分別の重要性を伝えています。"
    },
    {
      title: "サンゴと海水温",
      content: "地球温暖化による海水温の上昇は、サンゴの白化現象を引き起こします。サンゴ礁を守ることは、そこを住処とする無数の命を守ることにつながります。"
    },
    {
      title: "東京湾の生態系",
      content: "都市のそばにある東京湾にも、驚くほど豊かな生態系が存在します。身近な海の環境を知ることが、海を守る第一歩です。"
    },
    {
      title: "小さな行動で守れる海",
      content: "マイボトルの利用、エコバッグの持参、海辺のごみ拾いなど。私たちの日常の小さな選択が、未来の豊かな海へとつながっています。"
    },
    {
      title: "展示を通じた学び",
      content: "海月庭園では、美しい展示を見るだけでなく、その背景にある環境課題についても学べる解説パネルを設置しています。"
    },
    {
      title: "学校・団体向け学習",
      content: "小中学校や団体向けに、海の環境保護について考える学習プログラム（架空）を提供しています。次世代へ海の美しさを伝える活動を重視しています。"
    }
  ],
  privacyPolicy: [
    {
      title: "個人情報の取得について",
      content: "当サイト（架空のウェブサイト）は、お問い合わせフォームなどを通じて、氏名、メールアドレスなどの個人情報を取得する場合があります。これらは架空のサービス運営の範囲内でのみ想定されています。"
    },
    {
      title: "利用目的",
      content: "取得した情報は、お問い合わせへの回答や、当架空施設に関するお知らせのために利用し、それ以外の目的には利用しません。"
    },
    {
      title: "お問い合わせ情報の管理",
      content: "送信された情報は適切に管理し、不正アクセスや紛失、漏洩の防止に努めます。"
    },
    {
      title: "Cookieの利用について",
      content: "当サイトでは、サービスの利便性向上やアクセス状況の把握のためにCookieを使用することがあります。ブラウザの設定でCookieを無効にすることも可能です。"
    },
    {
      title: "アクセス解析について",
      content: "サイトの利用状況を把握するため、アクセス解析ツールを利用する場合があります。これらは匿名で収集され、個人を特定するものではありません。"
    },
    {
      title: "第三者提供について",
      content: "法令に基づく場合を除き、本人の同意を得ることなく個人情報を第三者に提供することはありません。"
    },
    {
      title: "安全管理",
      content: "個人情報の漏洩、滅失、または毀損の防止その他の安全管理のために必要かつ適切な措置を講じます。"
    },
    {
      title: "免責事項",
      content: "当サイトは架空の施設のものであり、実際に個人情報を収集・利用してサービスを提供するものではありません。入力された情報はデモンストレーション用として扱われます。"
    },
    {
      title: "お問い合わせ窓口",
      content: "プライバシーポリシーに関するお問い合わせは、お問い合わせフォームよりお願いいたします。"
    },
    {
      title: "改定について",
      content: "本ポリシーは、必要に応じて改定されることがあります。改定された場合は、当サイト上でお知らせします。"
    }
  ],
  terms: [
    {
      title: "サービスの利用条件",
      content: "本サイトをご利用いただくにあたり、本利用規約に同意したものとみなされます。本サイトは架空の水族館のデモンストレーションサイトです。"
    },
    {
      title: "掲載情報について",
      content: "本サイトに掲載されている情報（展示内容、営業時間、料金等）はすべて架空のものであり、現実の施設やサービスを反映したものではありません。"
    },
    {
      title: "展示・来館情報について",
      content: "来館ガイドやチケットに関する記載はデザイン上の演出であり、実際の予約や購入を行うことはできません。"
    },
    {
      title: "生きもの情報について",
      content: "生きものに関する情報は一般的な知識に基づいて記載されていますが、学術的な正確性を保証するものではありません。"
    },
    {
      title: "禁止事項",
      content: "本サイトのコンテンツを無断で複製、転載、改変、商業目的で利用することは禁止します。"
    },
    {
      title: "免責事項",
      content: "本サイトの利用によって生じたいかなる損害についても、運営者は一切の責任を負いません。すべて架空のコンテンツであることをご理解の上ご利用ください。"
    },
    {
      title: "知的財産権",
      content: "本サイト上のテキスト、画像、デザイン等の著作権およびその他の知的財産権は、作成者または正当な権利者に帰属します。"
    },
    {
      title: "外部リンクについて",
      content: "本サイトからリンクされている外部サイトについて、その内容の正確性や安全性を保証するものではありません。"
    },
    {
      title: "コンテンツ変更について",
      content: "本サイトの構成、利用条件、URLおよびコンテンツ等は、予告なしに変更または中止されることがあります。"
    },
    {
      title: "準拠法",
      content: "本規約の解釈および適用は、日本国法に準拠するものとします。"
    },
    {
      title: "お問い合わせ",
      content: "本規約に関するお問い合わせは、お問い合わせページよりご連絡ください。"
    }
  ]
};
