/* ============================================================================
   file:// ローカル直開き・オフライン時フォールバック用データ
   ※ 本ファイルは data/teams_master.json と data/standings_data.json から
      scripts/fetch_standings.py により自動生成・同期されます。
============================================================================ */
window.PSS_FALLBACK_MASTER = {
  "schema_version": "1.1",
  "season_reference": "2026-27シーズン（2026年12月11日時点）",
  "description": "日本プロスポーツ9大リーグ 47都道府県＆全チームマスターデータ（2026-27シーズン最新所属対応）",
  "prefectures": [
    {
      "code": "hokkaido",
      "name": "北海道",
      "region": "北海道・東北"
    },
    {
      "code": "aomori",
      "name": "青森県",
      "region": "北海道・東北"
    },
    {
      "code": "iwate",
      "name": "岩手県",
      "region": "北海道・東北"
    },
    {
      "code": "miyagi",
      "name": "宮城県",
      "region": "北海道・東北"
    },
    {
      "code": "akita",
      "name": "秋田県",
      "region": "北海道・東北"
    },
    {
      "code": "yamagata",
      "name": "山形県",
      "region": "北海道・東北"
    },
    {
      "code": "fukushima",
      "name": "福島県",
      "region": "北海道・東北"
    },
    {
      "code": "ibaraki",
      "name": "茨城県",
      "region": "関東"
    },
    {
      "code": "tochigi",
      "name": "栃木県",
      "region": "関東"
    },
    {
      "code": "gunma",
      "name": "群馬県",
      "region": "関東"
    },
    {
      "code": "saitama",
      "name": "埼玉県",
      "region": "関東"
    },
    {
      "code": "chiba",
      "name": "千葉県",
      "region": "関東"
    },
    {
      "code": "tokyo",
      "name": "東京都",
      "region": "関東"
    },
    {
      "code": "kanagawa",
      "name": "神奈川県",
      "region": "関東"
    },
    {
      "code": "niigata",
      "name": "新潟県",
      "region": "中部"
    },
    {
      "code": "toyama",
      "name": "富山県",
      "region": "中部"
    },
    {
      "code": "ishikawa",
      "name": "石川県",
      "region": "中部"
    },
    {
      "code": "fukui",
      "name": "福井県",
      "region": "中部"
    },
    {
      "code": "yamanashi",
      "name": "山梨県",
      "region": "中部"
    },
    {
      "code": "nagano",
      "name": "長野県",
      "region": "中部"
    },
    {
      "code": "gifu",
      "name": "岐阜県",
      "region": "中部"
    },
    {
      "code": "shizuoka",
      "name": "静岡県",
      "region": "中部"
    },
    {
      "code": "aichi",
      "name": "愛知県",
      "region": "中部"
    },
    {
      "code": "mie",
      "name": "三重県",
      "region": "近畿"
    },
    {
      "code": "shiga",
      "name": "滋賀県",
      "region": "近畿"
    },
    {
      "code": "kyoto",
      "name": "京都府",
      "region": "近畿"
    },
    {
      "code": "osaka",
      "name": "大阪府",
      "region": "近畿"
    },
    {
      "code": "hyogo",
      "name": "兵庫県",
      "region": "近畿"
    },
    {
      "code": "nara",
      "name": "奈良県",
      "region": "近畿"
    },
    {
      "code": "wakayama",
      "name": "和歌山県",
      "region": "近畿"
    },
    {
      "code": "tottori",
      "name": "鳥取県",
      "region": "中国・四国"
    },
    {
      "code": "shimane",
      "name": "島根県",
      "region": "中国・四国"
    },
    {
      "code": "okayama",
      "name": "岡山県",
      "region": "中国・四国"
    },
    {
      "code": "hiroshima",
      "name": "広島県",
      "region": "中国・四国"
    },
    {
      "code": "yamaguchi",
      "name": "山口県",
      "region": "中国・四国"
    },
    {
      "code": "tokushima",
      "name": "徳島県",
      "region": "中国・四国"
    },
    {
      "code": "kagawa",
      "name": "香川県",
      "region": "中国・四国"
    },
    {
      "code": "ehime",
      "name": "愛媛県",
      "region": "中国・四国"
    },
    {
      "code": "kochi",
      "name": "高知県",
      "region": "中国・四国"
    },
    {
      "code": "fukuoka",
      "name": "福岡県",
      "region": "九州・沖縄"
    },
    {
      "code": "saga",
      "name": "佐賀県",
      "region": "九州・沖縄"
    },
    {
      "code": "nagasaki",
      "name": "長崎県",
      "region": "九州・沖縄"
    },
    {
      "code": "kumamoto",
      "name": "熊本県",
      "region": "九州・沖縄"
    },
    {
      "code": "oita",
      "name": "大分県",
      "region": "九州・沖縄"
    },
    {
      "code": "miyazaki",
      "name": "宮崎県",
      "region": "九州・沖縄"
    },
    {
      "code": "kagoshima",
      "name": "鹿児島県",
      "region": "九州・沖縄"
    },
    {
      "code": "okinawa",
      "name": "沖縄県",
      "region": "九州・沖縄"
    }
  ],
  "leagues": [
    {
      "id": "jleague",
      "name": "サッカー（Jリーグ）",
      "short_name": "Jリーグ",
      "icon": "⚽",
      "metric_type": "points",
      "official_url": "https://www.jleague.jp/standings/",
      "divisions": [
        {
          "id": "j1",
          "name": "J1"
        },
        {
          "id": "j2",
          "name": "J2"
        },
        {
          "id": "j3",
          "name": "J3"
        }
      ]
    },
    {
      "id": "bleague",
      "name": "バスケ（Bリーグ）",
      "short_name": "Bリーグ",
      "icon": "🏀",
      "metric_type": "win_pct",
      "official_url": "https://www.bleague.jp/standings/",
      "divisions": [
        {
          "id": "b1",
          "name": "B1（B.PREMIER）"
        },
        {
          "id": "b2",
          "name": "B2（B.ONE）"
        }
      ]
    },
    {
      "id": "npb",
      "name": "プロ野球（NPB）",
      "short_name": "NPB",
      "icon": "⚾",
      "metric_type": "win_pct",
      "official_url": "https://npb.jp/bis/standings/",
      "divisions": [
        {
          "id": "central",
          "name": "セ・リーグ"
        },
        {
          "id": "pacific",
          "name": "パ・リーグ"
        }
      ]
    },
    {
      "id": "weleague",
      "name": "女子サッカー（WEリーグ）",
      "short_name": "WEリーグ",
      "icon": "⚽",
      "metric_type": "points",
      "official_url": "https://weleague.jp/standings/",
      "divisions": [
        {
          "id": "we",
          "name": "WEリーグ"
        }
      ]
    },
    {
      "id": "leagueone",
      "name": "ラグビー（リーグワン）",
      "short_name": "リーグワン",
      "icon": "🏉",
      "metric_type": "points",
      "official_url": "https://league-one.jp/standings/",
      "divisions": [
        {
          "id": "d1",
          "name": "D1"
        },
        {
          "id": "d2",
          "name": "D2"
        },
        {
          "id": "d3",
          "name": "D3"
        }
      ]
    },
    {
      "id": "svleague",
      "name": "バレー（SVリーグ）",
      "short_name": "SVリーグ",
      "icon": "🏐",
      "metric_type": "win_pct",
      "official_url": "https://www.svleague.jp/ja/sv_men/standings",
      "divisions": [
        {
          "id": "men",
          "name": "男子"
        },
        {
          "id": "women",
          "name": "女子"
        }
      ]
    },
    {
      "id": "vleague",
      "name": "バレー（Vリーグ／SV.GROWTH）",
      "short_name": "Vリーグ",
      "icon": "🏐",
      "metric_type": "win_pct",
      "official_url": "https://www.svleague.jp/",
      "divisions": [
        {
          "id": "men",
          "name": "男子"
        },
        {
          "id": "women",
          "name": "女子"
        }
      ]
    },
    {
      "id": "tleague",
      "name": "卓球（Tリーグ）",
      "short_name": "Tリーグ",
      "icon": "🏓",
      "metric_type": "points",
      "official_url": "https://tleague.jp/ranking/",
      "divisions": [
        {
          "id": "men",
          "name": "男子"
        },
        {
          "id": "women",
          "name": "女子"
        }
      ]
    },
    {
      "id": "alhockey",
      "name": "アイスホッケー（アジアリーグ）",
      "short_name": "アジアリーグ",
      "icon": "🏒",
      "metric_type": "points",
      "official_url": "https://www.alhockey.com/standings/",
      "divisions": [
        {
          "id": "asia",
          "name": "アジアリーグ"
        }
      ]
    }
  ],
  "teams": [
    {
      "id": "j1_kashima",
      "name": "鹿島アントラーズ",
      "aliases": [
        "鹿島"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "ibaraki",
      "pref_name": "茨城県"
    },
    {
      "id": "j1_mito",
      "name": "水戸ホーリーホック",
      "aliases": [
        "水戸"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "ibaraki",
      "pref_name": "茨城県"
    },
    {
      "id": "j1_urawa",
      "name": "浦和レッズ",
      "aliases": [
        "浦和"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "j1_kashiwa",
      "name": "柏レイソル",
      "aliases": [
        "柏"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "j1_chiba",
      "name": "ジェフユナイテッド千葉",
      "aliases": [
        "千葉",
        "ジェフ千葉"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "j1_fctokyo",
      "name": "FC東京",
      "aliases": [
        "ＦＣ東京"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "j1_verdy",
      "name": "東京ヴェルディ",
      "aliases": [
        "東京Ｖ",
        "東京V"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "j1_machida",
      "name": "FC町田ゼルビア",
      "aliases": [
        "町田"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "j1_kawasaki",
      "name": "川崎フロンターレ",
      "aliases": [
        "川崎Ｆ",
        "川崎F"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "j1_fmarinos",
      "name": "横浜F・マリノス",
      "aliases": [
        "横浜FM",
        "横浜ＦＭ"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "j1_shimizu",
      "name": "清水エスパルス",
      "aliases": [
        "清水"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "j1_nagoya",
      "name": "名古屋グランパス",
      "aliases": [
        "名古屋"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "j1_kyoto",
      "name": "京都サンガF.C.",
      "aliases": [
        "京都"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "kyoto",
      "pref_name": "京都府"
    },
    {
      "id": "j1_gosaka",
      "name": "ガンバ大阪",
      "aliases": [
        "G大阪",
        "Ｇ大阪"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "j1_cosaka",
      "name": "セレッソ大阪",
      "aliases": [
        "C大阪",
        "Ｃ大阪"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "j1_kobe",
      "name": "ヴィッセル神戸",
      "aliases": [
        "神戸"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "j1_okayama",
      "name": "ファジアーノ岡山",
      "aliases": [
        "岡山"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "okayama",
      "pref_name": "岡山県"
    },
    {
      "id": "j1_hiroshima",
      "name": "サンフレッチェ広島",
      "aliases": [
        "広島"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "j1_fukuoka",
      "name": "アビスパ福岡",
      "aliases": [
        "福岡"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "j1_nagasaki",
      "name": "V・ファーレン長崎",
      "aliases": [
        "長崎"
      ],
      "league": "jleague",
      "division": "j1",
      "pref": "nagasaki",
      "pref_name": "長崎県"
    },
    {
      "id": "j2_sapporo",
      "name": "北海道コンサドーレ札幌",
      "aliases": [
        "札幌"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "hokkaido",
      "pref_name": "北海道"
    },
    {
      "id": "j2_hachinohe",
      "name": "ヴァンラーレ八戸",
      "aliases": [
        "八戸"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "aomori",
      "pref_name": "青森県"
    },
    {
      "id": "j2_sendai",
      "name": "ベガルタ仙台",
      "aliases": [
        "仙台"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "miyagi",
      "pref_name": "宮城県"
    },
    {
      "id": "j2_akita",
      "name": "ブラウブリッツ秋田",
      "aliases": [
        "秋田"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "akita",
      "pref_name": "秋田県"
    },
    {
      "id": "j2_yamagata",
      "name": "モンテディオ山形",
      "aliases": [
        "山形"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "yamagata",
      "pref_name": "山形県"
    },
    {
      "id": "j2_iwaki",
      "name": "いわきFC",
      "aliases": [
        "いわき"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "fukushima",
      "pref_name": "福島県"
    },
    {
      "id": "j2_tochigicity",
      "name": "栃木シティ",
      "aliases": [
        "栃木C",
        "栃木シティFC"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "tochigi",
      "pref_name": "栃木県"
    },
    {
      "id": "j2_omiya",
      "name": "RB大宮アルディージャ",
      "aliases": [
        "大宮",
        "RB大宮"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "j2_yokohamafc",
      "name": "横浜FC",
      "aliases": [
        "横浜ＦＣ"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "j2_shonan",
      "name": "湘南ベルマーレ",
      "aliases": [
        "湘南"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "j2_niigata",
      "name": "アルビレックス新潟",
      "aliases": [
        "新潟"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "niigata",
      "pref_name": "新潟県"
    },
    {
      "id": "j2_toyama",
      "name": "カターレ富山",
      "aliases": [
        "富山"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "toyama",
      "pref_name": "富山県"
    },
    {
      "id": "j2_kofu",
      "name": "ヴァンフォーレ甲府",
      "aliases": [
        "甲府"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "yamanashi",
      "pref_name": "山梨県"
    },
    {
      "id": "j2_iwata",
      "name": "ジュビロ磐田",
      "aliases": [
        "磐田"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "j2_fujieda",
      "name": "藤枝MYFC",
      "aliases": [
        "藤枝"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "j2_tokushima",
      "name": "徳島ヴォルティス",
      "aliases": [
        "徳島"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "tokushima",
      "pref_name": "徳島県"
    },
    {
      "id": "j2_imabari",
      "name": "FC今治",
      "aliases": [
        "今治"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "ehime",
      "pref_name": "愛媛県"
    },
    {
      "id": "j2_tosu",
      "name": "サガン鳥栖",
      "aliases": [
        "鳥栖"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "saga",
      "pref_name": "佐賀県"
    },
    {
      "id": "j2_oita",
      "name": "大分トリニータ",
      "aliases": [
        "大分"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "oita",
      "pref_name": "大分県"
    },
    {
      "id": "j2_miyazaki",
      "name": "テゲバジャーロ宮崎",
      "aliases": [
        "宮崎"
      ],
      "league": "jleague",
      "division": "j2",
      "pref": "miyazaki",
      "pref_name": "宮崎県"
    },
    {
      "id": "j3_fukushima",
      "name": "福島ユナイテッドFC",
      "aliases": [
        "福島"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "fukushima",
      "pref_name": "福島県"
    },
    {
      "id": "j3_tochigisc",
      "name": "栃木SC",
      "aliases": [
        "栃木ＳＣ",
        "栃木"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "tochigi",
      "pref_name": "栃木県"
    },
    {
      "id": "j3_gunma",
      "name": "ザスパ群馬",
      "aliases": [
        "群馬",
        "ザスパクサツ群馬"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "gunma",
      "pref_name": "群馬県"
    },
    {
      "id": "j3_sagamihara",
      "name": "SC相模原",
      "aliases": [
        "相模原"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "j3_matsumoto",
      "name": "松本山雅FC",
      "aliases": [
        "松本"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "nagano",
      "pref_name": "長野県"
    },
    {
      "id": "j3_nagano",
      "name": "AC長野パルセイロ",
      "aliases": [
        "長野"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "nagano",
      "pref_name": "長野県"
    },
    {
      "id": "j3_kanazawa",
      "name": "ツエーゲン金沢",
      "aliases": [
        "金沢"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "ishikawa",
      "pref_name": "石川県"
    },
    {
      "id": "j3_gifu",
      "name": "FC岐阜",
      "aliases": [
        "岐阜"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "gifu",
      "pref_name": "岐阜県"
    },
    {
      "id": "j3_shiga",
      "name": "レイラック滋賀FC",
      "aliases": [
        "滋賀",
        "レイラック滋賀"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "shiga",
      "pref_name": "滋賀県"
    },
    {
      "id": "j3_fcosaka",
      "name": "FC大阪",
      "aliases": [
        "ＦＣ大阪"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "j3_nara",
      "name": "奈良クラブ",
      "aliases": [
        "奈良"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "nara",
      "pref_name": "奈良県"
    },
    {
      "id": "j3_tottori",
      "name": "ガイナーレ鳥取",
      "aliases": [
        "鳥取"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "tottori",
      "pref_name": "鳥取県"
    },
    {
      "id": "j3_yamaguchi",
      "name": "レノファ山口FC",
      "aliases": [
        "山口"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "yamaguchi",
      "pref_name": "山口県"
    },
    {
      "id": "j3_sanuki",
      "name": "カマタマーレ讃岐",
      "aliases": [
        "讃岐"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "kagawa",
      "pref_name": "香川県"
    },
    {
      "id": "j3_ehime",
      "name": "愛媛FC",
      "aliases": [
        "愛媛"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "ehime",
      "pref_name": "愛媛県"
    },
    {
      "id": "j3_kochi",
      "name": "高知ユナイテッドSC",
      "aliases": [
        "高知"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "kochi",
      "pref_name": "高知県"
    },
    {
      "id": "j3_kitakyushu",
      "name": "ギラヴァンツ北九州",
      "aliases": [
        "北九州"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "j3_kumamoto",
      "name": "ロアッソ熊本",
      "aliases": [
        "熊本"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "kumamoto",
      "pref_name": "熊本県"
    },
    {
      "id": "j3_kagoshima",
      "name": "鹿児島ユナイテッドFC",
      "aliases": [
        "鹿児島"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "kagoshima",
      "pref_name": "鹿児島県"
    },
    {
      "id": "j3_ryukyu",
      "name": "FC琉球",
      "aliases": [
        "琉球"
      ],
      "league": "jleague",
      "division": "j3",
      "pref": "okinawa",
      "pref_name": "沖縄県"
    },
    {
      "id": "b1_hokkaido",
      "name": "レバンガ北海道",
      "aliases": [
        "北海道"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "hokkaido",
      "pref_name": "北海道"
    },
    {
      "id": "b1_sendai",
      "name": "仙台89ERS",
      "aliases": [
        "仙台"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "miyagi",
      "pref_name": "宮城県"
    },
    {
      "id": "b1_akita",
      "name": "秋田ノーザンハピネッツ",
      "aliases": [
        "秋田"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "akita",
      "pref_name": "秋田県"
    },
    {
      "id": "b1_ibaraki",
      "name": "茨城ロボッツ",
      "aliases": [
        "茨城"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "ibaraki",
      "pref_name": "茨城県"
    },
    {
      "id": "b1_utsunomiya",
      "name": "宇都宮ブレックス",
      "aliases": [
        "宇都宮",
        "ブレックス"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "tochigi",
      "pref_name": "栃木県"
    },
    {
      "id": "b1_gunma",
      "name": "群馬クレインサンダーズ",
      "aliases": [
        "群馬"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "gunma",
      "pref_name": "群馬県"
    },
    {
      "id": "b1_achiba",
      "name": "アルティーリ千葉",
      "aliases": [
        "A千葉"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "b1_chibajets",
      "name": "千葉ジェッツ",
      "aliases": [
        "千葉J"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "b1_alvark",
      "name": "アルバルク東京",
      "aliases": [
        "A東京"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b1_shibuya",
      "name": "サンロッカーズ東京",
      "aliases": [
        "SR渋谷",
        "サンロッカーズ渋谷",
        "東京サンロッカーズ"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b1_kawasaki",
      "name": "川崎ブレイブサンダース",
      "aliases": [
        "川崎"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "b1_yokohama",
      "name": "横浜ビー・コルセアーズ",
      "aliases": [
        "横浜BC"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "b1_toyama",
      "name": "富山グラウジーズ",
      "aliases": [
        "富山"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "toyama",
      "pref_name": "富山県"
    },
    {
      "id": "b1_shinshu",
      "name": "信州ブレイブウォリアーズ",
      "aliases": [
        "信州"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "nagano",
      "pref_name": "長野県"
    },
    {
      "id": "b1_sanen",
      "name": "三遠ネオフェニックス",
      "aliases": [
        "三遠"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "b1_mikawa",
      "name": "シーホース三河",
      "aliases": [
        "三河"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "b1_nagoyad",
      "name": "名古屋ダイヤモンドドルフィンズ",
      "aliases": [
        "名古屋D"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "b1_shiga",
      "name": "滋賀レイクス",
      "aliases": [
        "滋賀"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "shiga",
      "pref_name": "滋賀県"
    },
    {
      "id": "b1_kyoto",
      "name": "京都ハンナリーズ",
      "aliases": [
        "京都"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "kyoto",
      "pref_name": "京都府"
    },
    {
      "id": "b1_osaka",
      "name": "大阪エヴェッサ",
      "aliases": [
        "大阪"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "b1_kobe",
      "name": "神戸ストークス",
      "aliases": [
        "神戸"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "b1_shimane",
      "name": "島根スサノオマジック",
      "aliases": [
        "島根"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "shimane",
      "pref_name": "島根県"
    },
    {
      "id": "b1_hiroshima",
      "name": "広島ドラゴンフライズ",
      "aliases": [
        "広島"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "b1_saga",
      "name": "佐賀バルーナーズ",
      "aliases": [
        "佐賀"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "saga",
      "pref_name": "佐賀県"
    },
    {
      "id": "b1_nagasaki",
      "name": "長崎ヴェルカ",
      "aliases": [
        "長崎"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "nagasaki",
      "pref_name": "長崎県"
    },
    {
      "id": "b1_ryukyu",
      "name": "琉球ゴールデンキングス",
      "aliases": [
        "琉球"
      ],
      "league": "bleague",
      "division": "b1",
      "pref": "okinawa",
      "pref_name": "沖縄県"
    },
    {
      "id": "b2_aomori",
      "name": "青森ワッツ",
      "aliases": [
        "青森"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "aomori",
      "pref_name": "青森県"
    },
    {
      "id": "b2_iwate",
      "name": "岩手ビッグブルズ",
      "aliases": [
        "岩手"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "iwate",
      "pref_name": "岩手県"
    },
    {
      "id": "b2_yamagata",
      "name": "山形ワイヴァンズ",
      "aliases": [
        "山形"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "yamagata",
      "pref_name": "山形県"
    },
    {
      "id": "b2_fukushima",
      "name": "福島ファイヤーボンズ",
      "aliases": [
        "福島"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "fukushima",
      "pref_name": "福島県"
    },
    {
      "id": "b2_koshigaya",
      "name": "越谷アルファーズ",
      "aliases": [
        "越谷"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "b2_saitama",
      "name": "さいたまブロンコス",
      "aliases": [
        "埼玉"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "b2_tachikawa",
      "name": "立川ダイス",
      "aliases": [
        "立川"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b2_tubc",
      "name": "東京ユナイテッドBC",
      "aliases": [
        "東京U"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b2_shinagawa",
      "name": "しながわシティバスケットボールクラブ",
      "aliases": [
        "品川",
        "しながわシティ"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b2_hachioji",
      "name": "東京八王子ビートレインズ",
      "aliases": [
        "八王子"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b2_tokyoz",
      "name": "アースフレンズ東京Z",
      "aliases": [
        "東京Z"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "b2_yokohamaex",
      "name": "横浜エクセレンス",
      "aliases": [
        "横浜EX"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "b2_niigata",
      "name": "新潟アルビレックスBB",
      "aliases": [
        "新潟"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "niigata",
      "pref_name": "新潟県"
    },
    {
      "id": "b2_kanazawa",
      "name": "金沢武士団",
      "aliases": [
        "金沢"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "ishikawa",
      "pref_name": "石川県"
    },
    {
      "id": "b2_fukui",
      "name": "福井ブローウィンズ",
      "aliases": [
        "福井"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "fukui",
      "pref_name": "福井県"
    },
    {
      "id": "b2_gifu",
      "name": "岐阜スゥープス",
      "aliases": [
        "岐阜"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "gifu",
      "pref_name": "岐阜県"
    },
    {
      "id": "b2_shizuoka",
      "name": "ベルテックス静岡",
      "aliases": [
        "静岡"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "b2_fenagoya",
      "name": "ファイティングイーグルス名古屋",
      "aliases": [
        "FE名古屋"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "b2_nara",
      "name": "バンビシャス奈良",
      "aliases": [
        "奈良"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "nara",
      "pref_name": "奈良県"
    },
    {
      "id": "b2_okayama",
      "name": "トライフープ岡山",
      "aliases": [
        "岡山"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "okayama",
      "pref_name": "岡山県"
    },
    {
      "id": "b2_tokushima",
      "name": "徳島ガンバロウズ",
      "aliases": [
        "徳島"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "tokushima",
      "pref_name": "徳島県"
    },
    {
      "id": "b2_kagawa",
      "name": "香川ファイブアローズ",
      "aliases": [
        "香川"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "kagawa",
      "pref_name": "香川県"
    },
    {
      "id": "b2_ehime",
      "name": "愛媛オレンジバイキングス",
      "aliases": [
        "愛媛"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "ehime",
      "pref_name": "愛媛県"
    },
    {
      "id": "b2_fukuoka",
      "name": "ライジングゼファー福岡",
      "aliases": [
        "福岡"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "b2_kumamoto",
      "name": "熊本ヴォルターズ",
      "aliases": [
        "熊本"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "kumamoto",
      "pref_name": "熊本県"
    },
    {
      "id": "b2_kagoshima",
      "name": "鹿児島レブナイズ",
      "aliases": [
        "鹿児島"
      ],
      "league": "bleague",
      "division": "b2",
      "pref": "kagoshima",
      "pref_name": "鹿児島県"
    },
    {
      "id": "npb_giants",
      "name": "読売ジャイアンツ",
      "aliases": [
        "巨人",
        "読売"
      ],
      "league": "npb",
      "division": "central",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "npb_swallows",
      "name": "東京ヤクルトスワローズ",
      "aliases": [
        "ヤクルト"
      ],
      "league": "npb",
      "division": "central",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "npb_baystars",
      "name": "横浜DeNAベイスターズ",
      "aliases": [
        "DeNA",
        "横浜DeNA"
      ],
      "league": "npb",
      "division": "central",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "npb_dragons",
      "name": "中日ドラゴンズ",
      "aliases": [
        "中日"
      ],
      "league": "npb",
      "division": "central",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "npb_tigers",
      "name": "阪神タイガース",
      "aliases": [
        "阪神"
      ],
      "league": "npb",
      "division": "central",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "npb_carp",
      "name": "広島東洋カープ",
      "aliases": [
        "広島"
      ],
      "league": "npb",
      "division": "central",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "npb_fighters",
      "name": "北海道日本ハムファイターズ",
      "aliases": [
        "日本ハム",
        "北海道日本ハム"
      ],
      "league": "npb",
      "division": "pacific",
      "pref": "hokkaido",
      "pref_name": "北海道"
    },
    {
      "id": "npb_eagles",
      "name": "東北楽天ゴールデンイーグルス",
      "aliases": [
        "楽天",
        "東北楽天"
      ],
      "league": "npb",
      "division": "pacific",
      "pref": "miyagi",
      "pref_name": "宮城県"
    },
    {
      "id": "npb_lions",
      "name": "埼玉西武ライオンズ",
      "aliases": [
        "西武",
        "埼玉西武"
      ],
      "league": "npb",
      "division": "pacific",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "npb_marines",
      "name": "千葉ロッテマリーンズ",
      "aliases": [
        "ロッテ",
        "千葉ロッテ"
      ],
      "league": "npb",
      "division": "pacific",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "npb_buffaloes",
      "name": "オリックス・バファローズ",
      "aliases": [
        "オリックス"
      ],
      "league": "npb",
      "division": "pacific",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "npb_hawks",
      "name": "福岡ソフトバンクホークス",
      "aliases": [
        "ソフトバンク",
        "福岡ソフトバンク"
      ],
      "league": "npb",
      "division": "pacific",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "we_sendai",
      "name": "マイナビ仙台レディース",
      "aliases": [
        "マイ仙台"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "miyagi",
      "pref_name": "宮城県"
    },
    {
      "id": "we_urawa",
      "name": "三菱重工浦和レッズレディース",
      "aliases": [
        "浦和L",
        "浦和"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "we_omiya",
      "name": "RB大宮アルディージャWOMEN",
      "aliases": [
        "RB大宮W",
        "大宮V"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "we_elfen",
      "name": "ちふれASエルフェン埼玉",
      "aliases": [
        "EL埼玉"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "we_chiba",
      "name": "ジェフユナイテッド市原・千葉レディース",
      "aliases": [
        "千葉L"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "we_beleza",
      "name": "日テレ・東京ヴェルディベレーザ",
      "aliases": [
        "東京NB",
        "ベレーザ"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "we_nojima",
      "name": "ノジマステラ神奈川相模原",
      "aliases": [
        "N相模原"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "we_nagano",
      "name": "AC長野パルセイロ・レディース",
      "aliases": [
        "AC長野"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "nagano",
      "pref_name": "長野県"
    },
    {
      "id": "we_niigata",
      "name": "アルビレックス新潟レディース",
      "aliases": [
        "新潟L"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "niigata",
      "pref_name": "新潟県"
    },
    {
      "id": "we_cosaka",
      "name": "セレッソ大阪ヤンマーレディース",
      "aliases": [
        "C大阪L"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "we_kobe",
      "name": "INAC神戸レオネッサ",
      "aliases": [
        "I神戸"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "we_hiroshima",
      "name": "サンフレッチェ広島レジーナ",
      "aliases": [
        "S広島R"
      ],
      "league": "weleague",
      "division": "we",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "lo_tochigi",
      "name": "栃木ホンダヒート",
      "aliases": [
        "三重ホンダヒート",
        "栃木H",
        "ホンダヒート"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "tochigi",
      "pref_name": "栃木県"
    },
    {
      "id": "lo_saitama",
      "name": "埼玉パナソニックワイルドナイツ",
      "aliases": [
        "埼玉WK"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "lo_urayasu",
      "name": "浦安D-Rocks",
      "aliases": [
        "浦安DR"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "lo_kubota",
      "name": "クボタスピアーズ船橋・東京ベイ",
      "aliases": [
        "S東京ベイ"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "lo_suntory",
      "name": "東京サントリーサンゴリアス",
      "aliases": [
        "東京SG"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "lo_toshiba",
      "name": "東芝ブレイブルーパス武蔵",
      "aliases": [
        "東芝ブレイブルーパス東京",
        "BL東京",
        "BL武蔵"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "lo_ricoh",
      "name": "リコーブラックラムズ東京",
      "aliases": [
        "BR東京"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "lo_canon",
      "name": "横浜キヤノンイーグルス",
      "aliases": [
        "横浜E"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "lo_dynaboars",
      "name": "三菱重工相模原ダイナボアーズ",
      "aliases": [
        "相模原DB"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "lo_shizuoka",
      "name": "ヤマハ静岡ブルーレヴズ",
      "aliases": [
        "静岡ブルーレヴズ",
        "静岡BR"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "lo_toyota",
      "name": "トヨタヴェルブリッツ",
      "aliases": [
        "トヨタV"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "lo_kobe",
      "name": "コベルコ神戸スティーラーズ",
      "aliases": [
        "神戸S"
      ],
      "league": "leagueone",
      "division": "d1",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "lo_secom",
      "name": "川越狭山セコムラガッツ",
      "aliases": [
        "狭山セコムラガッツ",
        "狭山RG"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "lo_jrtokatsu",
      "name": "JR東日本グリーンウォリアーズ東葛",
      "aliases": [
        "NECグリーンロケッツ東葛",
        "GR東葛"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "lo_shimizu",
      "name": "清水建設江東ブルーシャークス",
      "aliases": [
        "江東BS"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "lo_shuttles",
      "name": "豊田自動織機シャトルズ愛知",
      "aliases": [
        "S愛知"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "lo_kintetsu",
      "name": "花園近鉄ライナーズ",
      "aliases": [
        "花園L"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "lo_rhosaka",
      "name": "レッドハリケーンズ大阪",
      "aliases": [
        "RH大阪"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "lo_mazda",
      "name": "マツダスカイアクティブズ広島",
      "aliases": [
        "SA広島"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "lo_kyuden",
      "name": "九州電力キューデンヴォルテクス",
      "aliases": [
        "九州KV"
      ],
      "league": "leagueone",
      "division": "d2",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "lo_kamaishi",
      "name": "日本製鉄釜石シーウェイブス",
      "aliases": [
        "釜石SW"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "iwate",
      "pref_name": "岩手県"
    },
    {
      "id": "lo_yakult",
      "name": "ヤクルトレビンズ戸田",
      "aliases": [
        "L戸田"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "lo_maruwa",
      "name": "丸和MOMOTARO'S成田",
      "aliases": [
        "丸和成田",
        "AZ-COM丸和"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "lo_hino",
      "name": "日野レッドドルフィンズ",
      "aliases": [
        "日野RD"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "lo_kurita",
      "name": "クリタウォーターガッシュ昭島",
      "aliases": [
        "WG昭島"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "lo_chugoku",
      "name": "中国電力レッドレグリオンズ",
      "aliases": [
        "中国RR"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "lo_leriro",
      "name": "ルリーロ福岡",
      "aliases": [
        "LR福岡"
      ],
      "league": "leagueone",
      "division": "d3",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "svm_voreas",
      "name": "ヴォレアス北海道",
      "aliases": [
        "ヴォレアス"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "hokkaido",
      "pref_name": "北海道"
    },
    {
      "id": "svm_hokkaidoys",
      "name": "北海道イエロースターズ",
      "aliases": [
        "北海道YS"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "hokkaido",
      "pref_name": "北海道"
    },
    {
      "id": "svm_gbears",
      "name": "東京グレートベアーズ",
      "aliases": [
        "東京GB"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "svm_vcnagano",
      "name": "VC長野トライデンツ",
      "aliases": [
        "VC長野"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "nagano",
      "pref_name": "長野県"
    },
    {
      "id": "svm_toray",
      "name": "東レアローズ静岡",
      "aliases": [
        "東レ静岡"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "svm_jtekt",
      "name": "ジェイテクトSTINGS愛知",
      "aliases": [
        "STINGS愛知"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "svm_wdnagoya",
      "name": "ウルフドッグス名古屋",
      "aliases": [
        "WD名古屋"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "svm_suntory",
      "name": "サントリーサンバーズ大阪",
      "aliases": [
        "サントリー"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "svm_bluteon",
      "name": "大阪ブルテオン",
      "aliases": [
        "大阪B"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "svm_sakai",
      "name": "日本製鉄堺ブレイザーズ",
      "aliases": [
        "日鉄堺BZ"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "svm_hiroshima",
      "name": "広島サンダーズ",
      "aliases": [
        "広島TH"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "hiroshima",
      "pref_name": "広島県"
    },
    {
      "id": "svm_kagoshima",
      "name": "フラーゴラッド鹿児島",
      "aliases": [
        "鹿児島"
      ],
      "league": "svleague",
      "division": "men",
      "pref": "kagoshima",
      "pref_name": "鹿児島県"
    },
    {
      "id": "svw_aranmare",
      "name": "アランマーレ秋田庄内",
      "aliases": [
        "プレステージ・インターナショナルアランマーレ秋田庄内",
        "アランマーレ山形",
        "A秋田庄内"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "akita",
      "pref_name": "秋田県"
    },
    {
      "id": "svw_denso",
      "name": "デンソーエアリービーズ",
      "aliases": [
        "デンソー"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "fukushima",
      "pref_name": "福島県"
    },
    {
      "id": "svw_astemo",
      "name": "Astemoリヴァーレ茨城",
      "aliases": [
        "Astemo"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "ibaraki",
      "pref_name": "茨城県"
    },
    {
      "id": "svw_gunma",
      "name": "群馬グリーンウイングス",
      "aliases": [
        "群馬"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "gunma",
      "pref_name": "群馬県"
    },
    {
      "id": "svw_ageo",
      "name": "埼玉上尾メディックス",
      "aliases": [
        "埼玉上尾"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "svw_nec",
      "name": "NECレッドロケッツ川崎",
      "aliases": [
        "NEC川崎"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "svw_kurobe",
      "name": "KUROBEアクアフェアリーズ富山",
      "aliases": [
        "KUROBEアクアフェアリーズ",
        "KUROBE"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "toyama",
      "pref_name": "富山県"
    },
    {
      "id": "svw_pfu",
      "name": "PFUブルーキャッツ石川かほく",
      "aliases": [
        "PFU"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "ishikawa",
      "pref_name": "石川県"
    },
    {
      "id": "svw_kariya",
      "name": "アリーザ愛知",
      "aliases": [
        "クインシーズ刈谷",
        "刈谷"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "svw_toray",
      "name": "東レアローズ滋賀",
      "aliases": [
        "東レ滋賀"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "shiga",
      "pref_name": "滋賀県"
    },
    {
      "id": "svw_marvelous",
      "name": "大阪マーヴェラス",
      "aliases": [
        "大阪MV"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "svw_himeji",
      "name": "ヴィクトリーナ姫路",
      "aliases": [
        "姫路"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "svw_okayama",
      "name": "岡山シーガルズ",
      "aliases": [
        "岡山"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "okayama",
      "pref_name": "岡山県"
    },
    {
      "id": "svw_hisamitsu",
      "name": "SAGA久光スプリングス",
      "aliases": [
        "SAGA久光"
      ],
      "league": "svleague",
      "division": "women",
      "pref": "saga",
      "pref_name": "佐賀県"
    },
    {
      "id": "vm_tsukuba",
      "name": "つくばユナイテッドSun GAIA",
      "aliases": [
        "つくば"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "ibaraki",
      "pref_name": "茨城県"
    },
    {
      "id": "vm_tochigi",
      "name": "レーヴィス栃木",
      "aliases": [
        "R栃木"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "tochigi",
      "pref_name": "栃木県"
    },
    {
      "id": "vm_chiba",
      "name": "千葉ドット",
      "aliases": [
        "千葉ZELVA",
        "千葉"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "chiba",
      "pref_name": "千葉県"
    },
    {
      "id": "vm_fujitsu",
      "name": "富士通カワサキレッドスピリッツ",
      "aliases": [
        "富士通"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "vm_aisin",
      "name": "アイシンティルマーレ碧南",
      "aliases": [
        "アイシン"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "vm_mie",
      "name": "ヴィアティン三重・四日市",
      "aliases": [
        "ヴィアティン四日市",
        "ヴィアティン三重"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "mie",
      "pref_name": "三重県"
    },
    {
      "id": "vm_kubota",
      "name": "クボタスピアーズ大阪",
      "aliases": [
        "クボタ"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "vm_kinden",
      "name": "きんでんトリニティーブリッツ",
      "aliases": [
        "きんでん"
      ],
      "league": "vleague",
      "division": "men",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "vw_sendai",
      "name": "リガーレ仙台",
      "aliases": [
        "仙台"
      ],
      "league": "vleague",
      "division": "women",
      "pref": "miyagi",
      "pref_name": "宮城県"
    },
    {
      "id": "vw_shinshu",
      "name": "信州ブリリアントアリーズ",
      "aliases": [
        "ルートインホテルズ信州ブリリアントアリーズ",
        "信州Aries"
      ],
      "league": "vleague",
      "division": "women",
      "pref": "nagano",
      "pref_name": "長野県"
    },
    {
      "id": "vw_gifu",
      "name": "JAぎふリオレーナ",
      "aliases": [
        "岐阜リオレーナ",
        "JAぎふ"
      ],
      "league": "vleague",
      "division": "women",
      "pref": "gifu",
      "pref_name": "岐阜県"
    },
    {
      "id": "vw_hamamatsu",
      "name": "ブレス浜松",
      "aliases": [
        "浜松"
      ],
      "league": "vleague",
      "division": "women",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "vw_fukuoka",
      "name": "カノアラウレアーズ福岡",
      "aliases": [
        "カノア"
      ],
      "league": "vleague",
      "division": "women",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "vw_kumamoto",
      "name": "フォレストリーヴズ熊本",
      "aliases": [
        "熊本"
      ],
      "league": "vleague",
      "division": "women",
      "pref": "kumamoto",
      "pref_name": "熊本県"
    },
    {
      "id": "tm_saitama",
      "name": "T.T彩たま",
      "aliases": [
        "彩たま"
      ],
      "league": "tleague",
      "division": "men",
      "pref": "saitama",
      "pref_name": "埼玉県"
    },
    {
      "id": "tm_kinoshita",
      "name": "木下マイスター東京",
      "aliases": [
        "KM東京"
      ],
      "league": "tleague",
      "division": "men",
      "pref": "tokyo",
      "pref_name": "東京都"
    },
    {
      "id": "tm_shizuoka",
      "name": "静岡ジェード",
      "aliases": [
        "静岡"
      ],
      "league": "tleague",
      "division": "men",
      "pref": "shizuoka",
      "pref_name": "静岡県"
    },
    {
      "id": "tm_kanazawa",
      "name": "金沢ポート",
      "aliases": [
        "金沢"
      ],
      "league": "tleague",
      "division": "men",
      "pref": "ishikawa",
      "pref_name": "石川県"
    },
    {
      "id": "tm_okayama",
      "name": "岡山リベッツ",
      "aliases": [
        "岡山"
      ],
      "league": "tleague",
      "division": "men",
      "pref": "okayama",
      "pref_name": "岡山県"
    },
    {
      "id": "tm_ryukyu",
      "name": "琉球アスティーダ",
      "aliases": [
        "琉球"
      ],
      "league": "tleague",
      "division": "men",
      "pref": "okinawa",
      "pref_name": "沖縄県"
    },
    {
      "id": "tw_kanagawa",
      "name": "木下アビエル神奈川",
      "aliases": [
        "KA神奈川"
      ],
      "league": "tleague",
      "division": "women",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "tw_nagoya",
      "name": "トップおとめピンポンズ名古屋",
      "aliases": [
        "トップ名古屋"
      ],
      "league": "tleague",
      "division": "women",
      "pref": "aichi",
      "pref_name": "愛知県"
    },
    {
      "id": "tw_kyoto",
      "name": "京都カグヤライズ",
      "aliases": [
        "京都"
      ],
      "league": "tleague",
      "division": "women",
      "pref": "kyoto",
      "pref_name": "京都府"
    },
    {
      "id": "tw_nissay",
      "name": "日本生命レッドエルフ",
      "aliases": [
        "日本生命"
      ],
      "league": "tleague",
      "division": "women",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "tw_nippe",
      "name": "日本ペイントマレッツ",
      "aliases": [
        "ニッペM"
      ],
      "league": "tleague",
      "division": "women",
      "pref": "osaka",
      "pref_name": "大阪府"
    },
    {
      "id": "tw_kyushu",
      "name": "九州カリーナ",
      "aliases": [
        "九州アスティーダ",
        "九州"
      ],
      "league": "tleague",
      "division": "women",
      "pref": "fukuoka",
      "pref_name": "福岡県"
    },
    {
      "id": "al_redeagles",
      "name": "レッドイーグルス北海道",
      "aliases": [
        "レッドイーグルス",
        "RE北海道"
      ],
      "league": "alhockey",
      "division": "asia",
      "pref": "hokkaido",
      "pref_name": "北海道"
    },
    {
      "id": "al_freeblades",
      "name": "東北フリーブレイズ",
      "aliases": [
        "フリーブレイズ"
      ],
      "league": "alhockey",
      "division": "asia",
      "pref": "aomori",
      "pref_name": "青森県"
    },
    {
      "id": "al_icebucks",
      "name": "H.C.栃木日光アイスバックス",
      "aliases": [
        "日光アイスバックス",
        "アイスバックス"
      ],
      "league": "alhockey",
      "division": "asia",
      "pref": "tochigi",
      "pref_name": "栃木県"
    },
    {
      "id": "al_grits",
      "name": "横浜GRITS",
      "aliases": [
        "GRITS",
        "横浜グリッツ"
      ],
      "league": "alhockey",
      "division": "asia",
      "pref": "kanagawa",
      "pref_name": "神奈川県"
    },
    {
      "id": "al_kobe",
      "name": "スターズ神戸",
      "aliases": [
        "STARS KOBE",
        "神戸"
      ],
      "league": "alhockey",
      "division": "asia",
      "pref": "hyogo",
      "pref_name": "兵庫県"
    },
    {
      "id": "al_anyang",
      "name": "HLアニャン",
      "aliases": [
        "HL ANYANG",
        "アニャン"
      ],
      "league": "alhockey",
      "division": "asia",
      "pref": "overseas",
      "pref_name": "韓国"
    }
  ]
};

window.PSS_FALLBACK_STANDINGS = {
  "updated_at": "2026-12-27",
  "updated_at_jst": "2026-12-27 03:28 JST",
  "schema_version": "1.1",
  "note": "2026年12月11日時点（2026-27シーズン最新・NPBは2026最終順位・リーグワンは12/12開幕直前）の実在最新順位データです。",
  "leagues": {
    "jleague": {
      "divisions": {
        "j1": {
          "season": "2026/27シーズン（12月上旬時点）",
          "status": "active",
          "source_updated_at": "2026-12-27",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "j1_fctokyo",
              "team": "FC東京",
              "pref": "tokyo",
              "played": 20,
              "won": 13,
              "drawn": 6,
              "lost": 1,
              "gd": "+31",
              "points": 45
            },
            {
              "rank": 2,
              "team_id": "j1_hiroshima",
              "team": "サンフレッチェ広島",
              "pref": "hiroshima",
              "played": 20,
              "won": 11,
              "drawn": 5,
              "lost": 4,
              "gd": "+25",
              "points": 38
            },
            {
              "rank": 3,
              "team_id": "j1_kashiwa",
              "team": "柏レイソル",
              "pref": "chiba",
              "played": 20,
              "won": 12,
              "drawn": 2,
              "lost": 6,
              "gd": "+8",
              "points": 38
            },
            {
              "rank": 4,
              "team_id": "j1_machida",
              "team": "FC町田ゼルビア",
              "pref": "tokyo",
              "played": 20,
              "won": 10,
              "drawn": 7,
              "lost": 3,
              "gd": "+22",
              "points": 37
            },
            {
              "rank": 5,
              "team_id": "j1_kobe",
              "team": "ヴィッセル神戸",
              "pref": "hyogo",
              "played": 19,
              "won": 11,
              "drawn": 3,
              "lost": 5,
              "gd": "+11",
              "points": 36
            },
            {
              "rank": 6,
              "team_id": "j1_kawasaki",
              "team": "川崎フロンターレ",
              "pref": "kanagawa",
              "played": 20,
              "won": 10,
              "drawn": 4,
              "lost": 6,
              "gd": "+11",
              "points": 34
            },
            {
              "rank": 7,
              "team_id": "j1_fmarinos",
              "team": "横浜F・マリノス",
              "pref": "kanagawa",
              "played": 20,
              "won": 7,
              "drawn": 10,
              "lost": 3,
              "gd": "+7",
              "points": 31
            },
            {
              "rank": 8,
              "team_id": "j1_kashima",
              "team": "鹿島アントラーズ",
              "pref": "ibaraki",
              "played": 20,
              "won": 9,
              "drawn": 4,
              "lost": 7,
              "gd": "+4",
              "points": 31
            },
            {
              "rank": 9,
              "team_id": "j1_okayama",
              "team": "ファジアーノ岡山",
              "pref": "okayama",
              "played": 20,
              "won": 7,
              "drawn": 5,
              "lost": 8,
              "gd": "-7",
              "points": 26
            },
            {
              "rank": 10,
              "team_id": "j1_kyoto",
              "team": "京都サンガF.C.",
              "pref": "kyoto",
              "played": 19,
              "won": 7,
              "drawn": 4,
              "lost": 8,
              "gd": "+1",
              "points": 25
            },
            {
              "rank": 11,
              "team_id": "j1_gosaka",
              "team": "ガンバ大阪",
              "pref": "osaka",
              "played": 20,
              "won": 6,
              "drawn": 7,
              "lost": 7,
              "gd": "-5",
              "points": 25
            },
            {
              "rank": 12,
              "team_id": "j1_chiba",
              "team": "ジェフユナイテッド千葉",
              "pref": "chiba",
              "played": 20,
              "won": 7,
              "drawn": 4,
              "lost": 9,
              "gd": "-6",
              "points": 25
            },
            {
              "rank": 13,
              "team_id": "j1_urawa",
              "team": "浦和レッズ",
              "pref": "saitama",
              "played": 20,
              "won": 7,
              "drawn": 4,
              "lost": 9,
              "gd": "-11",
              "points": 25
            },
            {
              "rank": 14,
              "team_id": "j1_nagoya",
              "team": "名古屋グランパス",
              "pref": "aichi",
              "played": 20,
              "won": 6,
              "drawn": 5,
              "lost": 9,
              "gd": "-10",
              "points": 23
            },
            {
              "rank": 15,
              "team_id": "j1_shimizu",
              "team": "清水エスパルス",
              "pref": "shizuoka",
              "played": 20,
              "won": 6,
              "drawn": 5,
              "lost": 9,
              "gd": "-13",
              "points": 23
            },
            {
              "rank": 16,
              "team_id": "j1_mito",
              "team": "水戸ホーリーホック",
              "pref": "ibaraki",
              "played": 20,
              "won": 5,
              "drawn": 6,
              "lost": 9,
              "gd": "-11",
              "points": 21
            },
            {
              "rank": 17,
              "team_id": "j1_cosaka",
              "team": "セレッソ大阪",
              "pref": "osaka",
              "played": 20,
              "won": 4,
              "drawn": 7,
              "lost": 9,
              "gd": "-17",
              "points": 19
            },
            {
              "rank": 18,
              "team_id": "j1_verdy",
              "team": "東京ヴェルディ",
              "pref": "tokyo",
              "played": 20,
              "won": 4,
              "drawn": 6,
              "lost": 10,
              "gd": "-15",
              "points": 18
            },
            {
              "rank": 19,
              "team_id": "j1_nagasaki",
              "team": "V・ファーレン長崎",
              "pref": "nagasaki",
              "played": 20,
              "won": 3,
              "drawn": 7,
              "lost": 10,
              "gd": "-8",
              "points": 16
            },
            {
              "rank": 20,
              "team_id": "j1_fukuoka",
              "team": "アビスパ福岡",
              "pref": "fukuoka",
              "played": 20,
              "won": 2,
              "drawn": 3,
              "lost": 15,
              "gd": "-17",
              "points": 9
            }
          ]
        },
        "j2": {
          "season": "2026/27シーズン（第21節終了時点）",
          "status": "active",
          "source_updated_at": "2026-12-27",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "j2_niigata",
              "team": "アルビレックス新潟",
              "pref": "niigata",
              "played": 22,
              "won": 15,
              "drawn": 2,
              "lost": 5,
              "gd": "+10",
              "points": 47
            },
            {
              "rank": 2,
              "team_id": "j2_sendai",
              "team": "ベガルタ仙台",
              "pref": "miyagi",
              "played": 22,
              "won": 12,
              "drawn": 5,
              "lost": 5,
              "gd": "+21",
              "points": 41
            },
            {
              "rank": 3,
              "team_id": "j2_toyama",
              "team": "カターレ富山",
              "pref": "toyama",
              "played": 22,
              "won": 11,
              "drawn": 6,
              "lost": 5,
              "gd": "+14",
              "points": 39
            },
            {
              "rank": 4,
              "team_id": "j2_yokohamafc",
              "team": "横浜FC",
              "pref": "kanagawa",
              "played": 22,
              "won": 11,
              "drawn": 5,
              "lost": 6,
              "gd": "+12",
              "points": 38
            },
            {
              "rank": 5,
              "team_id": "j2_omiya",
              "team": "RB大宮アルディージャ",
              "pref": "saitama",
              "played": 22,
              "won": 10,
              "drawn": 8,
              "lost": 4,
              "gd": "+11",
              "points": 38
            },
            {
              "rank": 6,
              "team_id": "j2_miyazaki",
              "team": "テゲバジャーロ宮崎",
              "pref": "miyazaki",
              "played": 22,
              "won": 10,
              "drawn": 7,
              "lost": 5,
              "gd": "+10",
              "points": 37
            },
            {
              "rank": 7,
              "team_id": "j2_tosu",
              "team": "サガン鳥栖",
              "pref": "saga",
              "played": 22,
              "won": 11,
              "drawn": 3,
              "lost": 8,
              "gd": "+7",
              "points": 36
            },
            {
              "rank": 8,
              "team_id": "j2_sapporo",
              "team": "北海道コンサドーレ札幌",
              "pref": "hokkaido",
              "played": 22,
              "won": 11,
              "drawn": 2,
              "lost": 9,
              "gd": "+3",
              "points": 35
            },
            {
              "rank": 9,
              "team_id": "j2_shonan",
              "team": "湘南ベルマーレ",
              "pref": "kanagawa",
              "played": 22,
              "won": 9,
              "drawn": 8,
              "lost": 5,
              "gd": "+3",
              "points": 35
            },
            {
              "rank": 10,
              "team_id": "j2_iwata",
              "team": "ジュビロ磐田",
              "pref": "shizuoka",
              "played": 22,
              "won": 9,
              "drawn": 6,
              "lost": 7,
              "gd": "0",
              "points": 33
            },
            {
              "rank": 11,
              "team_id": "j2_iwaki",
              "team": "いわきFC",
              "pref": "fukushima",
              "played": 22,
              "won": 8,
              "drawn": 6,
              "lost": 8,
              "gd": "+5",
              "points": 30
            },
            {
              "rank": 12,
              "team_id": "j2_tokushima",
              "team": "徳島ヴォルティス",
              "pref": "tokushima",
              "played": 22,
              "won": 8,
              "drawn": 4,
              "lost": 10,
              "gd": "-3",
              "points": 28
            },
            {
              "rank": 13,
              "team_id": "j2_akita",
              "team": "ブラウブリッツ秋田",
              "pref": "akita",
              "played": 22,
              "won": 6,
              "drawn": 8,
              "lost": 8,
              "gd": "-3",
              "points": 26
            },
            {
              "rank": 14,
              "team_id": "j2_oita",
              "team": "大分トリニータ",
              "pref": "oita",
              "played": 21,
              "won": 5,
              "drawn": 9,
              "lost": 7,
              "gd": "-5",
              "points": 24
            },
            {
              "rank": 15,
              "team_id": "j2_hachinohe",
              "team": "ヴァンラーレ八戸",
              "pref": "aomori",
              "played": 22,
              "won": 7,
              "drawn": 3,
              "lost": 12,
              "gd": "-14",
              "points": 24
            },
            {
              "rank": 16,
              "team_id": "j2_yamagata",
              "team": "モンテディオ山形",
              "pref": "yamagata",
              "played": 22,
              "won": 7,
              "drawn": 2,
              "lost": 13,
              "gd": "-8",
              "points": 23
            },
            {
              "rank": 17,
              "team_id": "j2_fujieda",
              "team": "藤枝MYFC",
              "pref": "shizuoka",
              "played": 22,
              "won": 5,
              "drawn": 7,
              "lost": 10,
              "gd": "-6",
              "points": 22
            },
            {
              "rank": 18,
              "team_id": "j2_tochigicity",
              "team": "栃木シティ",
              "pref": "tochigi",
              "played": 22,
              "won": 5,
              "drawn": 4,
              "lost": 13,
              "gd": "-9",
              "points": 19
            },
            {
              "rank": 19,
              "team_id": "j2_imabari",
              "team": "FC今治",
              "pref": "ehime",
              "played": 21,
              "won": 5,
              "drawn": 3,
              "lost": 13,
              "gd": "-18",
              "points": 18
            },
            {
              "rank": 20,
              "team_id": "j2_kofu",
              "team": "ヴァンフォーレ甲府",
              "pref": "yamanashi",
              "played": 22,
              "won": 3,
              "drawn": 4,
              "lost": 15,
              "gd": "-30",
              "points": 13
            }
          ]
        },
        "j3": {
          "season": "2026/27シーズン（第21節終了時点）",
          "status": "active",
          "source_updated_at": "2026-12-27",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "j3_sagamihara",
              "team": "SC相模原",
              "pref": "kanagawa",
              "played": 22,
              "won": 13,
              "drawn": 5,
              "lost": 4,
              "gd": "+22",
              "points": 44
            },
            {
              "rank": 2,
              "team_id": "j3_yamaguchi",
              "team": "レノファ山口FC",
              "pref": "yamaguchi",
              "played": 22,
              "won": 13,
              "drawn": 4,
              "lost": 5,
              "gd": "+13",
              "points": 43
            },
            {
              "rank": 3,
              "team_id": "j3_fcosaka",
              "team": "FC大阪",
              "pref": "osaka",
              "played": 22,
              "won": 11,
              "drawn": 8,
              "lost": 3,
              "gd": "+17",
              "points": 41
            },
            {
              "rank": 4,
              "team_id": "j3_kagoshima",
              "team": "鹿児島ユナイテッドFC",
              "pref": "kagoshima",
              "played": 22,
              "won": 11,
              "drawn": 6,
              "lost": 5,
              "gd": "+10",
              "points": 39
            },
            {
              "rank": 5,
              "team_id": "j3_gifu",
              "team": "FC岐阜",
              "pref": "gifu",
              "played": 22,
              "won": 11,
              "drawn": 5,
              "lost": 6,
              "gd": "+14",
              "points": 38
            },
            {
              "rank": 6,
              "team_id": "j3_nara",
              "team": "奈良クラブ",
              "pref": "nara",
              "played": 22,
              "won": 11,
              "drawn": 3,
              "lost": 8,
              "gd": "+6",
              "points": 36
            },
            {
              "rank": 7,
              "team_id": "j3_nagano",
              "team": "AC長野パルセイロ",
              "pref": "nagano",
              "played": 22,
              "won": 11,
              "drawn": 2,
              "lost": 9,
              "gd": "+3",
              "points": 35
            },
            {
              "rank": 8,
              "team_id": "j3_ryukyu",
              "team": "FC琉球",
              "pref": "okinawa",
              "played": 21,
              "won": 10,
              "drawn": 3,
              "lost": 8,
              "gd": "+5",
              "points": 33
            },
            {
              "rank": 9,
              "team_id": "j3_kanazawa",
              "team": "ツエーゲン金沢",
              "pref": "ishikawa",
              "played": 22,
              "won": 9,
              "drawn": 5,
              "lost": 8,
              "gd": "+8",
              "points": 32
            },
            {
              "rank": 10,
              "team_id": "j3_ehime",
              "team": "愛媛FC",
              "pref": "ehime",
              "played": 21,
              "won": 10,
              "drawn": 2,
              "lost": 9,
              "gd": "0",
              "points": 32
            },
            {
              "rank": 11,
              "team_id": "j3_kumamoto",
              "team": "ロアッソ熊本",
              "pref": "kumamoto",
              "played": 22,
              "won": 8,
              "drawn": 7,
              "lost": 7,
              "gd": "+4",
              "points": 31
            },
            {
              "rank": 12,
              "team_id": "j3_tochigisc",
              "team": "栃木SC",
              "pref": "tochigi",
              "played": 22,
              "won": 8,
              "drawn": 7,
              "lost": 7,
              "gd": "+1",
              "points": 31
            },
            {
              "rank": 13,
              "team_id": "j3_fukushima",
              "team": "福島ユナイテッドFC",
              "pref": "fukushima",
              "played": 21,
              "won": 7,
              "drawn": 6,
              "lost": 8,
              "gd": "0",
              "points": 27
            },
            {
              "rank": 14,
              "team_id": "j3_kitakyushu",
              "team": "ギラヴァンツ北九州",
              "pref": "fukuoka",
              "played": 22,
              "won": 6,
              "drawn": 6,
              "lost": 10,
              "gd": "-7",
              "points": 24
            },
            {
              "rank": 15,
              "team_id": "j3_matsumoto",
              "team": "松本山雅FC",
              "pref": "nagano",
              "played": 22,
              "won": 5,
              "drawn": 8,
              "lost": 9,
              "gd": "-7",
              "points": 23
            },
            {
              "rank": 16,
              "team_id": "j3_shiga",
              "team": "レイラック滋賀FC",
              "pref": "shiga",
              "played": 22,
              "won": 6,
              "drawn": 4,
              "lost": 12,
              "gd": "-10",
              "points": 22
            },
            {
              "rank": 17,
              "team_id": "j3_tottori",
              "team": "ガイナーレ鳥取",
              "pref": "tottori",
              "played": 22,
              "won": 6,
              "drawn": 4,
              "lost": 12,
              "gd": "-15",
              "points": 22
            },
            {
              "rank": 18,
              "team_id": "j3_gunma",
              "team": "ザスパ群馬",
              "pref": "gunma",
              "played": 22,
              "won": 6,
              "drawn": 2,
              "lost": 14,
              "gd": "-22",
              "points": 20
            },
            {
              "rank": 19,
              "team_id": "j3_sanuki",
              "team": "カマタマーレ讃岐",
              "pref": "kagawa",
              "played": 21,
              "won": 5,
              "drawn": 3,
              "lost": 13,
              "gd": "-15",
              "points": 18
            },
            {
              "rank": 20,
              "team_id": "j3_kochi",
              "team": "高知ユナイテッドSC",
              "pref": "kochi",
              "played": 22,
              "won": 4,
              "drawn": 4,
              "lost": 14,
              "gd": "-27",
              "points": 16
            }
          ]
        }
      }
    },
    "bleague": {
      "divisions": {
        "b1": {
          "season": "2026-27 B.PREMIER（12月9日時点・東西総合勝率順）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "win_pct",
            "gb"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "b1_nagoyad",
              "team": "名古屋ダイヤモンドドルフィンズ",
              "pref": "aichi",
              "played": 17,
              "won": 14,
              "lost": 3,
              "win_pct": ".824",
              "gb": "-"
            },
            {
              "rank": 2,
              "team_id": "b1_hiroshima",
              "team": "広島ドラゴンフライズ",
              "pref": "hiroshima",
              "played": 20,
              "won": 16,
              "lost": 4,
              "win_pct": ".800",
              "gb": "0.0"
            },
            {
              "rank": 3,
              "team_id": "b1_gunma",
              "team": "群馬クレインサンダーズ",
              "pref": "gunma",
              "played": 19,
              "won": 15,
              "lost": 4,
              "win_pct": ".789",
              "gb": "0.0"
            },
            {
              "rank": 4,
              "team_id": "b1_sendai",
              "team": "仙台89ERS",
              "pref": "miyagi",
              "played": 19,
              "won": 15,
              "lost": 4,
              "win_pct": ".789",
              "gb": "0.0"
            },
            {
              "rank": 5,
              "team_id": "b1_alvark",
              "team": "アルバルク東京",
              "pref": "tokyo",
              "played": 22,
              "won": 17,
              "lost": 5,
              "win_pct": ".773",
              "gb": "0.5"
            },
            {
              "rank": 6,
              "team_id": "b1_sanen",
              "team": "三遠ネオフェニックス",
              "pref": "aichi",
              "played": 16,
              "won": 12,
              "lost": 4,
              "win_pct": ".750",
              "gb": "1.5"
            },
            {
              "rank": 7,
              "team_id": "b1_mikawa",
              "team": "シーホース三河",
              "pref": "aichi",
              "played": 17,
              "won": 12,
              "lost": 5,
              "win_pct": ".706",
              "gb": "2.0"
            },
            {
              "rank": 8,
              "team_id": "b1_shibuya",
              "team": "サンロッカーズ東京",
              "pref": "tokyo",
              "played": 20,
              "won": 14,
              "lost": 6,
              "win_pct": ".700",
              "gb": "1.5"
            },
            {
              "rank": 9,
              "team_id": "b1_kyoto",
              "team": "京都ハンナリーズ",
              "pref": "kyoto",
              "played": 19,
              "won": 12,
              "lost": 7,
              "win_pct": ".632",
              "gb": "3.0"
            },
            {
              "rank": 10,
              "team_id": "b1_toyama",
              "team": "富山グラウジーズ",
              "pref": "toyama",
              "played": 20,
              "won": 11,
              "lost": 9,
              "win_pct": ".550",
              "gb": "4.5"
            },
            {
              "rank": 11,
              "team_id": "b1_hokkaido",
              "team": "レバンガ北海道",
              "pref": "hokkaido",
              "played": 20,
              "won": 11,
              "lost": 9,
              "win_pct": ".550",
              "gb": "4.5"
            },
            {
              "rank": 12,
              "team_id": "b1_chibajets",
              "team": "千葉ジェッツ",
              "pref": "chiba",
              "played": 22,
              "won": 12,
              "lost": 10,
              "win_pct": ".545",
              "gb": "4.5"
            },
            {
              "rank": 13,
              "team_id": "b1_ryukyu",
              "team": "琉球ゴールデンキングス",
              "pref": "okinawa",
              "played": 18,
              "won": 9,
              "lost": 9,
              "win_pct": ".500",
              "gb": "5.5"
            },
            {
              "rank": 14,
              "team_id": "b1_ibaraki",
              "team": "茨城ロボッツ",
              "pref": "ibaraki",
              "played": 21,
              "won": 10,
              "lost": 11,
              "win_pct": ".476",
              "gb": "6.0"
            },
            {
              "rank": 15,
              "team_id": "b1_nagasaki",
              "team": "長崎ヴェルカ",
              "pref": "nagasaki",
              "played": 21,
              "won": 9,
              "lost": 12,
              "win_pct": ".429",
              "gb": "7.0"
            },
            {
              "rank": 16,
              "team_id": "b1_utsunomiya",
              "team": "宇都宮ブレックス",
              "pref": "tochigi",
              "played": 19,
              "won": 8,
              "lost": 11,
              "win_pct": ".421",
              "gb": "7.0"
            },
            {
              "rank": 17,
              "team_id": "b1_shimane",
              "team": "島根スサノオマジック",
              "pref": "shimane",
              "played": 19,
              "won": 8,
              "lost": 11,
              "win_pct": ".421",
              "gb": "7.0"
            },
            {
              "rank": 18,
              "team_id": "b1_shiga",
              "team": "滋賀レイクス",
              "pref": "shiga",
              "played": 18,
              "won": 7,
              "lost": 11,
              "win_pct": ".389",
              "gb": "7.5"
            },
            {
              "rank": 19,
              "team_id": "b1_yokohama",
              "team": "横浜ビー・コルセアーズ",
              "pref": "kanagawa",
              "played": 21,
              "won": 8,
              "lost": 13,
              "win_pct": ".381",
              "gb": "8.0"
            },
            {
              "rank": 20,
              "team_id": "b1_kawasaki",
              "team": "川崎ブレイブサンダース",
              "pref": "kanagawa",
              "played": 20,
              "won": 7,
              "lost": 13,
              "win_pct": ".350",
              "gb": "8.5"
            },
            {
              "rank": 21,
              "team_id": "b1_achiba",
              "team": "アルティーリ千葉",
              "pref": "chiba",
              "played": 21,
              "won": 7,
              "lost": 14,
              "win_pct": ".333",
              "gb": "9.0"
            },
            {
              "rank": 22,
              "team_id": "b1_shinshu",
              "team": "信州ブレイブウォリアーズ",
              "pref": "nagano",
              "played": 21,
              "won": 7,
              "lost": 14,
              "win_pct": ".333",
              "gb": "9.0"
            },
            {
              "rank": 23,
              "team_id": "b1_akita",
              "team": "秋田ノーザンハピネッツ",
              "pref": "akita",
              "played": 20,
              "won": 5,
              "lost": 15,
              "win_pct": ".250",
              "gb": "10.5"
            },
            {
              "rank": 24,
              "team_id": "b1_kobe",
              "team": "神戸ストークス",
              "pref": "hyogo",
              "played": 20,
              "won": 5,
              "lost": 15,
              "win_pct": ".250",
              "gb": "10.5"
            },
            {
              "rank": 25,
              "team_id": "b1_saga",
              "team": "佐賀バルーナーズ",
              "pref": "saga",
              "played": 19,
              "won": 2,
              "lost": 17,
              "win_pct": ".105",
              "gb": "13.0"
            },
            {
              "rank": 26,
              "team_id": "b1_osaka",
              "team": "大阪エヴェッサ",
              "pref": "osaka",
              "played": 19,
              "won": 1,
              "lost": 18,
              "win_pct": ".053",
              "gb": "14.0"
            }
          ]
        },
        "b2": {
          "season": "2026-27 B.ONE（12月上旬時点・総合勝率順）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "win_pct",
            "gb"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "b2_koshigaya",
              "team": "越谷アルファーズ",
              "pref": "saitama",
              "played": 15,
              "won": 13,
              "lost": 2,
              "win_pct": ".867",
              "gb": "-"
            },
            {
              "rank": 2,
              "team_id": "b2_tokushima",
              "team": "徳島ガンバロウズ",
              "pref": "tokushima",
              "played": 15,
              "won": 12,
              "lost": 3,
              "win_pct": ".800",
              "gb": "1.0"
            },
            {
              "rank": 3,
              "team_id": "b2_saitama",
              "team": "さいたまブロンコス",
              "pref": "saitama",
              "played": 16,
              "won": 12,
              "lost": 4,
              "win_pct": ".750",
              "gb": "1.5"
            },
            {
              "rank": 4,
              "team_id": "b2_kumamoto",
              "team": "熊本ヴォルターズ",
              "pref": "kumamoto",
              "played": 14,
              "won": 10,
              "lost": 4,
              "win_pct": ".714",
              "gb": "2.5"
            },
            {
              "rank": 5,
              "team_id": "b2_yokohamaex",
              "team": "横浜エクセレンス",
              "pref": "kanagawa",
              "played": 14,
              "won": 10,
              "lost": 4,
              "win_pct": ".714",
              "gb": "2.5"
            },
            {
              "rank": 6,
              "team_id": "b2_okayama",
              "team": "トライフープ岡山",
              "pref": "okayama",
              "played": 16,
              "won": 11,
              "lost": 5,
              "win_pct": ".688",
              "gb": "2.5"
            },
            {
              "rank": 7,
              "team_id": "b2_tachikawa",
              "team": "立川ダイス",
              "pref": "tokyo",
              "played": 14,
              "won": 9,
              "lost": 5,
              "win_pct": ".643",
              "gb": "3.5"
            },
            {
              "rank": 8,
              "team_id": "b2_iwate",
              "team": "岩手ビッグブルズ",
              "pref": "iwate",
              "played": 14,
              "won": 9,
              "lost": 5,
              "win_pct": ".643",
              "gb": "3.5"
            },
            {
              "rank": 9,
              "team_id": "b2_tubc",
              "team": "東京ユナイテッドBC",
              "pref": "tokyo",
              "played": 16,
              "won": 10,
              "lost": 6,
              "win_pct": ".625",
              "gb": "3.5"
            },
            {
              "rank": 10,
              "team_id": "b2_niigata",
              "team": "新潟アルビレックスBB",
              "pref": "niigata",
              "played": 14,
              "won": 8,
              "lost": 6,
              "win_pct": ".571",
              "gb": "4.5"
            },
            {
              "rank": 11,
              "team_id": "b2_fenagoya",
              "team": "ファイティングイーグルス名古屋",
              "pref": "aichi",
              "played": 16,
              "won": 9,
              "lost": 7,
              "win_pct": ".563",
              "gb": "4.5"
            },
            {
              "rank": 12,
              "team_id": "b2_fukushima",
              "team": "福島ファイヤーボンズ",
              "pref": "fukushima",
              "played": 15,
              "won": 8,
              "lost": 7,
              "win_pct": ".533",
              "gb": "5.0"
            },
            {
              "rank": 13,
              "team_id": "b2_shizuoka",
              "team": "ベルテックス静岡",
              "pref": "shizuoka",
              "played": 15,
              "won": 8,
              "lost": 7,
              "win_pct": ".533",
              "gb": "5.0"
            },
            {
              "rank": 14,
              "team_id": "b2_fukui",
              "team": "福井ブローウィンズ",
              "pref": "fukui",
              "played": 23,
              "won": 11,
              "lost": 12,
              "win_pct": ".478",
              "gb": "6.0"
            },
            {
              "rank": 15,
              "team_id": "b2_fukuoka",
              "team": "ライジングゼファー福岡",
              "pref": "fukuoka",
              "played": 23,
              "won": 11,
              "lost": 12,
              "win_pct": ".478",
              "gb": "6.0"
            },
            {
              "rank": 16,
              "team_id": "b2_shinagawa",
              "team": "しながわシティバスケットボールクラブ",
              "pref": "tokyo",
              "played": 16,
              "won": 7,
              "lost": 9,
              "win_pct": ".438",
              "gb": "6.5"
            },
            {
              "rank": 17,
              "team_id": "b2_hachioji",
              "team": "東京八王子ビートレインズ",
              "pref": "tokyo",
              "played": 16,
              "won": 7,
              "lost": 9,
              "win_pct": ".438",
              "gb": "6.5"
            },
            {
              "rank": 18,
              "team_id": "b2_kanazawa",
              "team": "金沢武士団",
              "pref": "ishikawa",
              "played": 16,
              "won": 6,
              "lost": 10,
              "win_pct": ".375",
              "gb": "7.5"
            },
            {
              "rank": 19,
              "team_id": "b2_ehime",
              "team": "愛媛オレンジバイキングス",
              "pref": "ehime",
              "played": 24,
              "won": 9,
              "lost": 15,
              "win_pct": ".375",
              "gb": "8.5"
            },
            {
              "rank": 20,
              "team_id": "b2_kagawa",
              "team": "香川ファイブアローズ",
              "pref": "kagawa",
              "played": 16,
              "won": 6,
              "lost": 10,
              "win_pct": ".375",
              "gb": "7.5"
            },
            {
              "rank": 21,
              "team_id": "b2_kagoshima",
              "team": "鹿児島レブナイズ",
              "pref": "kagoshima",
              "played": 16,
              "won": 5,
              "lost": 11,
              "win_pct": ".313",
              "gb": "8.5"
            },
            {
              "rank": 22,
              "team_id": "b2_tokyoz",
              "team": "アースフレンズ東京Z",
              "pref": "tokyo",
              "played": 16,
              "won": 5,
              "lost": 11,
              "win_pct": ".313",
              "gb": "8.5"
            },
            {
              "rank": 23,
              "team_id": "b2_aomori",
              "team": "青森ワッツ",
              "pref": "aomori",
              "played": 16,
              "won": 4,
              "lost": 12,
              "win_pct": ".250",
              "gb": "9.5"
            },
            {
              "rank": 24,
              "team_id": "b2_gifu",
              "team": "岐阜スゥープス",
              "pref": "gifu",
              "played": 16,
              "won": 4,
              "lost": 12,
              "win_pct": ".250",
              "gb": "9.5"
            },
            {
              "rank": 25,
              "team_id": "b2_nara",
              "team": "バンビシャス奈良",
              "pref": "nara",
              "played": 24,
              "won": 5,
              "lost": 19,
              "win_pct": ".208",
              "gb": "12.5"
            },
            {
              "rank": 26,
              "team_id": "b2_yamagata",
              "team": "山形ワイヴァンズ",
              "pref": "yamagata",
              "played": 25,
              "won": 2,
              "lost": 23,
              "win_pct": ".080",
              "gb": "16.0"
            }
          ]
        }
      }
    },
    "npb": {
      "divisions": {
        "central": {
          "season": "2026シーズン最終順位",
          "status": "final",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "drawn",
            "win_pct",
            "gb"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "npb_tigers",
              "team": "阪神タイガース",
              "pref": "hyogo",
              "played": 143,
              "won": 79,
              "lost": 62,
              "drawn": 2,
              "win_pct": ".560",
              "gb": "-"
            },
            {
              "rank": 2,
              "team_id": "npb_giants",
              "team": "読売ジャイアンツ",
              "pref": "tokyo",
              "played": 143,
              "won": 76,
              "lost": 64,
              "drawn": 3,
              "win_pct": ".543",
              "gb": "2.5"
            },
            {
              "rank": 3,
              "team_id": "npb_baystars",
              "team": "横浜DeNAベイスターズ",
              "pref": "kanagawa",
              "played": 143,
              "won": 71,
              "lost": 69,
              "drawn": 3,
              "win_pct": ".507",
              "gb": "7.5"
            },
            {
              "rank": 4,
              "team_id": "npb_carp",
              "team": "広島東洋カープ",
              "pref": "hiroshima",
              "played": 143,
              "won": 61,
              "lost": 78,
              "drawn": 4,
              "win_pct": ".439",
              "gb": "17.0"
            },
            {
              "rank": 5,
              "team_id": "npb_swallows",
              "team": "東京ヤクルトスワローズ",
              "pref": "tokyo",
              "played": 143,
              "won": 61,
              "lost": 80,
              "drawn": 2,
              "win_pct": ".433",
              "gb": "18.0"
            },
            {
              "rank": 6,
              "team_id": "npb_dragons",
              "team": "中日ドラゴンズ",
              "pref": "aichi",
              "played": 143,
              "won": 60,
              "lost": 81,
              "drawn": 2,
              "win_pct": ".426",
              "gb": "19.0"
            }
          ]
        },
        "pacific": {
          "season": "2026シーズン最終順位",
          "status": "final",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "drawn",
            "win_pct",
            "gb"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "npb_hawks",
              "team": "福岡ソフトバンクホークス",
              "pref": "fukuoka",
              "played": 143,
              "won": 91,
              "lost": 49,
              "drawn": 3,
              "win_pct": ".650",
              "gb": "-"
            },
            {
              "rank": 2,
              "team_id": "npb_lions",
              "team": "埼玉西武ライオンズ",
              "pref": "saitama",
              "played": 143,
              "won": 79,
              "lost": 60,
              "drawn": 4,
              "win_pct": ".568",
              "gb": "11.5"
            },
            {
              "rank": 3,
              "team_id": "npb_fighters",
              "team": "北海道日本ハムファイターズ",
              "pref": "hokkaido",
              "played": 143,
              "won": 78,
              "lost": 62,
              "drawn": 3,
              "win_pct": ".557",
              "gb": "13.0"
            },
            {
              "rank": 4,
              "team_id": "npb_buffaloes",
              "team": "オリックス・バファローズ",
              "pref": "osaka",
              "played": 143,
              "won": 65,
              "lost": 76,
              "drawn": 2,
              "win_pct": ".460",
              "gb": "26.5"
            },
            {
              "rank": 5,
              "team_id": "npb_marines",
              "team": "千葉ロッテマリーンズ",
              "pref": "chiba",
              "played": 143,
              "won": 63,
              "lost": 77,
              "drawn": 3,
              "win_pct": ".450",
              "gb": "28.0"
            },
            {
              "rank": 6,
              "team_id": "npb_eagles",
              "team": "東北楽天ゴールデンイーグルス",
              "pref": "miyagi",
              "played": 143,
              "won": 58,
              "lost": 84,
              "drawn": 1,
              "win_pct": ".408",
              "gb": "34.0"
            }
          ]
        }
      }
    },
    "weleague": {
      "divisions": {
        "we": {
          "season": "2026-27シーズン（第11節終了時点）",
          "status": "active",
          "source_updated_at": "2026-12-27",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "we_urawa",
              "team": "三菱重工浦和レッズレディース",
              "pref": "saitama",
              "played": 11,
              "won": 8,
              "drawn": 1,
              "lost": 2,
              "gd": "+14",
              "points": 25
            },
            {
              "rank": 2,
              "team_id": "we_beleza",
              "team": "日テレ・東京ヴェルディベレーザ",
              "pref": "tokyo",
              "played": 11,
              "won": 8,
              "drawn": 0,
              "lost": 3,
              "gd": "+13",
              "points": 24
            },
            {
              "rank": 3,
              "team_id": "we_cosaka",
              "team": "セレッソ大阪ヤンマーレディース",
              "pref": "osaka",
              "played": 11,
              "won": 5,
              "drawn": 5,
              "lost": 1,
              "gd": "+9",
              "points": 20
            },
            {
              "rank": 4,
              "team_id": "we_hiroshima",
              "team": "サンフレッチェ広島レジーナ",
              "pref": "hiroshima",
              "played": 11,
              "won": 6,
              "drawn": 0,
              "lost": 5,
              "gd": "+2",
              "points": 18
            },
            {
              "rank": 5,
              "team_id": "we_chiba",
              "team": "ジェフユナイテッド市原・千葉レディース",
              "pref": "chiba",
              "played": 11,
              "won": 5,
              "drawn": 1,
              "lost": 5,
              "gd": "-1",
              "points": 16
            },
            {
              "rank": 6,
              "team_id": "we_nojima",
              "team": "ノジマステラ神奈川相模原",
              "pref": "kanagawa",
              "played": 11,
              "won": 4,
              "drawn": 4,
              "lost": 3,
              "gd": "-3",
              "points": 16
            },
            {
              "rank": 7,
              "team_id": "we_kobe",
              "team": "INAC神戸レオネッサ",
              "pref": "hyogo",
              "played": 11,
              "won": 4,
              "drawn": 2,
              "lost": 5,
              "gd": "-9",
              "points": 14
            },
            {
              "rank": 8,
              "team_id": "we_omiya",
              "team": "RB大宮アルディージャWOMEN",
              "pref": "saitama",
              "played": 11,
              "won": 4,
              "drawn": 1,
              "lost": 6,
              "gd": "-1",
              "points": 13
            },
            {
              "rank": 9,
              "team_id": "we_sendai",
              "team": "マイナビ仙台レディース",
              "pref": "miyagi",
              "played": 11,
              "won": 4,
              "drawn": 1,
              "lost": 6,
              "gd": "-4",
              "points": 13
            },
            {
              "rank": 10,
              "team_id": "we_nagano",
              "team": "AC長野パルセイロ・レディース",
              "pref": "nagano",
              "played": 11,
              "won": 2,
              "drawn": 4,
              "lost": 5,
              "gd": "-6",
              "points": 10
            },
            {
              "rank": 11,
              "team_id": "we_elfen",
              "team": "ちふれASエルフェン埼玉",
              "pref": "saitama",
              "played": 11,
              "won": 3,
              "drawn": 1,
              "lost": 7,
              "gd": "-8",
              "points": 10
            },
            {
              "rank": 12,
              "team_id": "we_niigata",
              "team": "アルビレックス新潟レディース",
              "pref": "niigata",
              "played": 11,
              "won": 2,
              "drawn": 2,
              "lost": 7,
              "gd": "-6",
              "points": 8
            }
          ]
        }
      }
    },
    "leagueone": {
      "divisions": {
        "d1": {
          "season": "2026-27シーズン（12月12日開幕前）",
          "status": "active",
          "source_updated_at": "2026-12-27",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 2,
              "team_id": "lo_kubota",
              "team": "クボタスピアーズ船橋・東京ベイ",
              "pref": "chiba",
              "played": 3,
              "won": 2,
              "drawn": 0,
              "lost": 1,
              "gd": "+61",
              "points": 10
            },
            {
              "rank": 3,
              "team_id": "lo_shizuoka",
              "team": "ヤマハ静岡ブルーレヴズ",
              "pref": "shizuoka",
              "played": 2,
              "won": 2,
              "drawn": 0,
              "lost": 0,
              "gd": "+23",
              "points": 9
            },
            {
              "rank": 4,
              "team_id": "lo_urayasu",
              "team": "浦安D-Rocks",
              "pref": "chiba",
              "played": 3,
              "won": 1,
              "drawn": 0,
              "lost": 2,
              "gd": "-97",
              "points": 5
            },
            {
              "rank": 5,
              "team_id": "lo_toyota",
              "team": "トヨタヴェルブリッツ",
              "pref": "aichi",
              "played": 3,
              "won": 1,
              "drawn": 0,
              "lost": 2,
              "gd": "-17",
              "points": 4
            },
            {
              "rank": 6,
              "team_id": "lo_kobe",
              "team": "コベルコ神戸スティーラーズ",
              "pref": "hyogo",
              "played": 2,
              "won": 1,
              "drawn": 0,
              "lost": 1,
              "gd": "-3",
              "points": 4
            },
            {
              "rank": 7,
              "team_id": "lo_ricoh",
              "team": "リコーブラックラムズ東京",
              "pref": "tokyo",
              "played": 2,
              "won": 1,
              "drawn": 0,
              "lost": 1,
              "gd": "-2",
              "points": 4
            },
            {
              "rank": 9,
              "team_id": "lo_canon",
              "team": "横浜キヤノンイーグルス",
              "pref": "kanagawa",
              "played": 2,
              "won": 1,
              "drawn": 0,
              "lost": 1,
              "gd": "-4",
              "points": 4
            },
            {
              "rank": 10,
              "team_id": "lo_toshiba",
              "team": "東芝ブレイブルーパス武蔵",
              "pref": "tokyo",
              "played": 2,
              "won": 0,
              "drawn": 1,
              "lost": 1,
              "gd": "-12",
              "points": 2
            },
            {
              "rank": 11,
              "team_id": "lo_tochigi",
              "team": "栃木ホンダヒート",
              "pref": "tochigi",
              "played": 2,
              "won": 0,
              "drawn": 1,
              "lost": 1,
              "gd": "-24",
              "points": 2
            },
            {
              "rank": 12,
              "team_id": "lo_dynaboars",
              "team": "三菱重工相模原ダイナボアーズ",
              "pref": "kanagawa",
              "played": 2,
              "won": 0,
              "drawn": 0,
              "lost": 2,
              "gd": "-34",
              "points": 0
            }
          ]
        },
        "d2": {
          "season": "2026-27シーズン（12月12日開幕前）",
          "status": "preseason",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "lo_shuttles",
              "team": "豊田自動織機シャトルズ愛知",
              "pref": "aichi",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_kintetsu",
              "team": "花園近鉄ライナーズ",
              "pref": "osaka",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_jrtokatsu",
              "team": "JR東日本グリーンウォリアーズ東葛",
              "pref": "chiba",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_rhosaka",
              "team": "レッドハリケーンズ大阪",
              "pref": "osaka",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_shimizu",
              "team": "清水建設江東ブルーシャークス",
              "pref": "tokyo",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_kyuden",
              "team": "九州電力キューデンヴォルテクス",
              "pref": "fukuoka",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_mazda",
              "team": "マツダスカイアクティブズ広島",
              "pref": "hiroshima",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_secom",
              "team": "川越狭山セコムラガッツ",
              "pref": "saitama",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            }
          ]
        },
        "d3": {
          "season": "2026-27シーズン（12月12日開幕前）",
          "status": "preseason",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "drawn",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "lo_kamaishi",
              "team": "日本製鉄釜石シーウェイブス",
              "pref": "iwate",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_hino",
              "team": "日野レッドドルフィンズ",
              "pref": "tokyo",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_kurita",
              "team": "クリタウォーターガッシュ昭島",
              "pref": "tokyo",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_chugoku",
              "team": "中国電力レッドレグリオンズ",
              "pref": "hiroshima",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_yakult",
              "team": "ヤクルトレビンズ戸田",
              "pref": "saitama",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_leriro",
              "team": "ルリーロ福岡",
              "pref": "fukuoka",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            },
            {
              "rank": 1,
              "team_id": "lo_maruwa",
              "team": "丸和MOMOTARO'S成田",
              "pref": "chiba",
              "played": 0,
              "won": 0,
              "drawn": 0,
              "lost": 0,
              "gd": "0",
              "points": 0
            }
          ]
        }
      }
    },
    "svleague": {
      "divisions": {
        "men": {
          "season": "2026-27シーズン（12月6日終了時点）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "win_pct",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "svm_wdnagoya",
              "team": "ウルフドッグス名古屋",
              "pref": "aichi",
              "played": 14,
              "won": 12,
              "lost": 2,
              "win_pct": ".857",
              "points": 33
            },
            {
              "rank": 2,
              "team_id": "svm_bluteon",
              "team": "大阪ブルテオン",
              "pref": "osaka",
              "played": 14,
              "won": 11,
              "lost": 3,
              "win_pct": ".786",
              "points": 33
            },
            {
              "rank": 3,
              "team_id": "svm_suntory",
              "team": "サントリーサンバーズ大阪",
              "pref": "osaka",
              "played": 14,
              "won": 10,
              "lost": 4,
              "win_pct": ".714",
              "points": 30
            },
            {
              "rank": 4,
              "team_id": "svm_voreas",
              "team": "ヴォレアス北海道",
              "pref": "hokkaido",
              "played": 14,
              "won": 9,
              "lost": 5,
              "win_pct": ".643",
              "points": 25
            },
            {
              "rank": 5,
              "team_id": "svm_jtekt",
              "team": "ジェイテクトSTINGS愛知",
              "pref": "aichi",
              "played": 14,
              "won": 8,
              "lost": 6,
              "win_pct": ".571",
              "points": 24
            },
            {
              "rank": 6,
              "team_id": "svm_sakai",
              "team": "日本製鉄堺ブレイザーズ",
              "pref": "osaka",
              "played": 14,
              "won": 6,
              "lost": 8,
              "win_pct": ".429",
              "points": 21
            },
            {
              "rank": 7,
              "team_id": "svm_gbears",
              "team": "東京グレートベアーズ",
              "pref": "tokyo",
              "played": 14,
              "won": 6,
              "lost": 8,
              "win_pct": ".429",
              "points": 20
            },
            {
              "rank": 8,
              "team_id": "svm_hiroshima",
              "team": "広島サンダーズ",
              "pref": "hiroshima",
              "played": 14,
              "won": 5,
              "lost": 9,
              "win_pct": ".357",
              "points": 16
            },
            {
              "rank": 9,
              "team_id": "svm_toray",
              "team": "東レアローズ静岡",
              "pref": "shizuoka",
              "played": 14,
              "won": 5,
              "lost": 9,
              "win_pct": ".357",
              "points": 16
            },
            {
              "rank": 10,
              "team_id": "svm_hokkaidoys",
              "team": "北海道イエロースターズ",
              "pref": "hokkaido",
              "played": 14,
              "won": 5,
              "lost": 9,
              "win_pct": ".357",
              "points": 16
            },
            {
              "rank": 11,
              "team_id": "svm_vcnagano",
              "team": "VC長野トライデンツ",
              "pref": "nagano",
              "played": 14,
              "won": 4,
              "lost": 10,
              "win_pct": ".286",
              "points": 11
            },
            {
              "rank": 12,
              "team_id": "svm_kagoshima",
              "team": "フラーゴラッド鹿児島",
              "pref": "kagoshima",
              "played": 14,
              "won": 3,
              "lost": 11,
              "win_pct": ".214",
              "points": 7
            }
          ]
        },
        "women": {
          "season": "2026-27シーズン（12月6日時点・東西総合勝率順）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "win_pct",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "svw_hisamitsu",
              "team": "SAGA久光スプリングス",
              "pref": "saga",
              "played": 16,
              "won": 13,
              "lost": 3,
              "win_pct": ".813",
              "points": 40
            },
            {
              "rank": 2,
              "team_id": "svw_gunma",
              "team": "群馬グリーンウイングス",
              "pref": "gunma",
              "played": 14,
              "won": 11,
              "lost": 3,
              "win_pct": ".786",
              "points": 31
            },
            {
              "rank": 3,
              "team_id": "svw_marvelous",
              "team": "大阪マーヴェラス",
              "pref": "osaka",
              "played": 16,
              "won": 12,
              "lost": 4,
              "win_pct": ".750",
              "points": 32
            },
            {
              "rank": 4,
              "team_id": "svw_kurobe",
              "team": "KUROBEアクアフェアリーズ富山",
              "pref": "toyama",
              "played": 14,
              "won": 10,
              "lost": 4,
              "win_pct": ".714",
              "points": 32
            },
            {
              "rank": 5,
              "team_id": "svw_himeji",
              "team": "ヴィクトリーナ姫路",
              "pref": "hyogo",
              "played": 16,
              "won": 11,
              "lost": 5,
              "win_pct": ".688",
              "points": 31
            },
            {
              "rank": 6,
              "team_id": "svw_nec",
              "team": "NECレッドロケッツ川崎",
              "pref": "kanagawa",
              "played": 14,
              "won": 9,
              "lost": 5,
              "win_pct": ".643",
              "points": 27
            },
            {
              "rank": 7,
              "team_id": "svw_kariya",
              "team": "アリーザ愛知",
              "pref": "aichi",
              "played": 16,
              "won": 10,
              "lost": 6,
              "win_pct": ".625",
              "points": 33
            },
            {
              "rank": 8,
              "team_id": "svw_pfu",
              "team": "PFUブルーキャッツ石川かほく",
              "pref": "ishikawa",
              "played": 16,
              "won": 8,
              "lost": 8,
              "win_pct": ".500",
              "points": 23
            },
            {
              "rank": 9,
              "team_id": "svw_astemo",
              "team": "Astemoリヴァーレ茨城",
              "pref": "ibaraki",
              "played": 16,
              "won": 7,
              "lost": 9,
              "win_pct": ".438",
              "points": 21
            },
            {
              "rank": 10,
              "team_id": "svw_ageo",
              "team": "埼玉上尾メディックス",
              "pref": "saitama",
              "played": 14,
              "won": 4,
              "lost": 10,
              "win_pct": ".286",
              "points": 13
            },
            {
              "rank": 11,
              "team_id": "svw_okayama",
              "team": "岡山シーガルズ",
              "pref": "okayama",
              "played": 16,
              "won": 4,
              "lost": 12,
              "win_pct": ".250",
              "points": 12
            },
            {
              "rank": 12,
              "team_id": "svw_toray",
              "team": "東レアローズ滋賀",
              "pref": "shiga",
              "played": 16,
              "won": 4,
              "lost": 12,
              "win_pct": ".250",
              "points": 11
            },
            {
              "rank": 13,
              "team_id": "svw_denso",
              "team": "デンソーエアリービーズ",
              "pref": "fukushima",
              "played": 16,
              "won": 4,
              "lost": 12,
              "win_pct": ".250",
              "points": 11
            },
            {
              "rank": 14,
              "team_id": "svw_aranmare",
              "team": "アランマーレ秋田庄内",
              "pref": "akita",
              "played": 16,
              "won": 1,
              "lost": 15,
              "win_pct": ".063",
              "points": 4
            }
          ]
        }
      }
    },
    "vleague": {
      "divisions": {
        "men": {
          "season": "2026-27 SV.LEAGUE GROWTH（11月28日時点）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "win_pct",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "vm_mie",
              "team": "ヴィアティン三重・四日市",
              "pref": "mie",
              "played": 9,
              "won": 8,
              "lost": 1,
              "win_pct": ".889",
              "points": 22
            },
            {
              "rank": 2,
              "team_id": "vm_fujitsu",
              "team": "富士通カワサキレッドスピリッツ",
              "pref": "kanagawa",
              "played": 9,
              "won": 6,
              "lost": 3,
              "win_pct": ".667",
              "points": 16
            },
            {
              "rank": 3,
              "team_id": "vm_kubota",
              "team": "クボタスピアーズ大阪",
              "pref": "osaka",
              "played": 8,
              "won": 5,
              "lost": 3,
              "win_pct": ".625",
              "points": 15
            },
            {
              "rank": 4,
              "team_id": "vm_chiba",
              "team": "千葉ドット",
              "pref": "chiba",
              "played": 9,
              "won": 4,
              "lost": 5,
              "win_pct": ".444",
              "points": 13
            },
            {
              "rank": 5,
              "team_id": "vm_aisin",
              "team": "アイシンティルマーレ碧南",
              "pref": "aichi",
              "played": 8,
              "won": 3,
              "lost": 5,
              "win_pct": ".375",
              "points": 12
            },
            {
              "rank": 6,
              "team_id": "vm_tsukuba",
              "team": "つくばユナイテッドSun GAIA",
              "pref": "ibaraki",
              "played": 7,
              "won": 2,
              "lost": 5,
              "win_pct": ".286",
              "points": 6
            },
            {
              "rank": 7,
              "team_id": "vm_kinden",
              "team": "きんでんトリニティーブリッツ",
              "pref": "osaka",
              "played": 7,
              "won": 2,
              "lost": 5,
              "win_pct": ".286",
              "points": 5
            },
            {
              "rank": 8,
              "team_id": "vm_tochigi",
              "team": "レーヴィス栃木",
              "pref": "tochigi",
              "played": 5,
              "won": 1,
              "lost": 4,
              "win_pct": ".200",
              "points": 4
            }
          ]
        },
        "women": {
          "season": "2026-27 SV.LEAGUE GROWTH（12月6日終了時点）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "win_pct",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "vw_gifu",
              "team": "JAぎふリオレーナ",
              "pref": "gifu",
              "played": 14,
              "won": 9,
              "lost": 5,
              "win_pct": ".643",
              "points": 27
            },
            {
              "rank": 2,
              "team_id": "vw_shinshu",
              "team": "信州ブリリアントアリーズ",
              "pref": "nagano",
              "played": 14,
              "won": 9,
              "lost": 5,
              "win_pct": ".643",
              "points": 26
            },
            {
              "rank": 3,
              "team_id": "vw_fukuoka",
              "team": "カノアラウレアーズ福岡",
              "pref": "fukuoka",
              "played": 14,
              "won": 8,
              "lost": 6,
              "win_pct": ".571",
              "points": 21
            },
            {
              "rank": 4,
              "team_id": "vw_sendai",
              "team": "リガーレ仙台",
              "pref": "miyagi",
              "played": 14,
              "won": 7,
              "lost": 7,
              "win_pct": ".500",
              "points": 23
            },
            {
              "rank": 5,
              "team_id": "vw_hamamatsu",
              "team": "ブレス浜松",
              "pref": "shizuoka",
              "played": 14,
              "won": 5,
              "lost": 9,
              "win_pct": ".357",
              "points": 18
            },
            {
              "rank": 6,
              "team_id": "vw_kumamoto",
              "team": "フォレストリーヴズ熊本",
              "pref": "kumamoto",
              "played": 14,
              "won": 4,
              "lost": 10,
              "win_pct": ".286",
              "points": 11
            }
          ]
        }
      }
    },
    "tleague": {
      "divisions": {
        "men": {
          "season": "2026-27シーズン（12月上旬時点）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "tm_kanazawa",
              "team": "金沢ポート",
              "pref": "ishikawa",
              "played": 13,
              "won": 9,
              "lost": 4,
              "gd": "+14",
              "points": 30
            },
            {
              "rank": 2,
              "team_id": "tm_ryukyu",
              "team": "琉球アスティーダ",
              "pref": "okinawa",
              "played": 14,
              "won": 9,
              "lost": 5,
              "gd": "+11",
              "points": 30
            },
            {
              "rank": 3,
              "team_id": "tm_kinoshita",
              "team": "木下マイスター東京",
              "pref": "tokyo",
              "played": 13,
              "won": 8,
              "lost": 5,
              "gd": "+5",
              "points": 26
            },
            {
              "rank": 4,
              "team_id": "tm_okayama",
              "team": "岡山リベッツ",
              "pref": "okayama",
              "played": 15,
              "won": 7,
              "lost": 8,
              "gd": "-4",
              "points": 23
            },
            {
              "rank": 5,
              "team_id": "tm_saitama",
              "team": "T.T彩たま",
              "pref": "saitama",
              "played": 13,
              "won": 5,
              "lost": 8,
              "gd": "-5",
              "points": 19
            },
            {
              "rank": 6,
              "team_id": "tm_shizuoka",
              "team": "静岡ジェード",
              "pref": "shizuoka",
              "played": 14,
              "won": 3,
              "lost": 11,
              "gd": "-21",
              "points": 11
            }
          ]
        },
        "women": {
          "season": "2026-27シーズン（12月上旬時点）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "tw_nagoya",
              "team": "トップおとめピンポンズ名古屋",
              "pref": "aichi",
              "played": 15,
              "won": 11,
              "lost": 4,
              "gd": "+12",
              "points": 35
            },
            {
              "rank": 2,
              "team_id": "tw_nippe",
              "team": "日本ペイントマレッツ",
              "pref": "osaka",
              "played": 14,
              "won": 10,
              "lost": 4,
              "gd": "+17",
              "points": 34
            },
            {
              "rank": 3,
              "team_id": "tw_nissay",
              "team": "日本生命レッドエルフ",
              "pref": "osaka",
              "played": 10,
              "won": 7,
              "lost": 3,
              "gd": "+14",
              "points": 25
            },
            {
              "rank": 4,
              "team_id": "tw_kanagawa",
              "team": "木下アビエル神奈川",
              "pref": "kanagawa",
              "played": 13,
              "won": 6,
              "lost": 7,
              "gd": "-6",
              "points": 20
            },
            {
              "rank": 5,
              "team_id": "tw_kyushu",
              "team": "九州カリーナ",
              "pref": "fukuoka",
              "played": 14,
              "won": 3,
              "lost": 11,
              "gd": "-15",
              "points": 13
            },
            {
              "rank": 6,
              "team_id": "tw_kyoto",
              "team": "京都カグヤライズ",
              "pref": "kyoto",
              "played": 14,
              "won": 3,
              "lost": 11,
              "gd": "-22",
              "points": 12
            }
          ]
        }
      }
    },
    "alhockey": {
      "divisions": {
        "asia": {
          "season": "2026-27シーズン（12月上旬時点）",
          "status": "active",
          "source_updated_at": "2026-12-11",
          "columns": [
            "rank",
            "team",
            "played",
            "won",
            "lost",
            "gd",
            "points"
          ],
          "standings": [
            {
              "rank": 1,
              "team_id": "al_redeagles",
              "team": "レッドイーグルス北海道",
              "pref": "hokkaido",
              "played": 19,
              "won": 13,
              "lost": 6,
              "gd": "+29",
              "points": 39
            },
            {
              "rank": 2,
              "team_id": "al_grits",
              "team": "横浜GRITS",
              "pref": "kanagawa",
              "played": 21,
              "won": 12,
              "lost": 9,
              "gd": "+7",
              "points": 37
            },
            {
              "rank": 3,
              "team_id": "al_icebucks",
              "team": "H.C.栃木日光アイスバックス",
              "pref": "tochigi",
              "played": 17,
              "won": 12,
              "lost": 5,
              "gd": "+10",
              "points": 33
            },
            {
              "rank": 4,
              "team_id": "al_freeblades",
              "team": "東北フリーブレイズ",
              "pref": "aomori",
              "played": 17,
              "won": 9,
              "lost": 8,
              "gd": "+4",
              "points": 29
            },
            {
              "rank": 5,
              "team_id": "al_anyang",
              "team": "HLアニャン",
              "pref": "overseas",
              "played": 19,
              "won": 9,
              "lost": 10,
              "gd": "+1",
              "points": 26
            },
            {
              "rank": 6,
              "team_id": "al_kobe",
              "team": "スターズ神戸",
              "pref": "hyogo",
              "played": 21,
              "won": 2,
              "lost": 19,
              "gd": "-51",
              "points": 7
            }
          ]
        }
      }
    }
  }
};
