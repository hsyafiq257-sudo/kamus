export interface KanaCharacterItem {
  id: string;
  hiragana: string;
  katakana: string;
  romaji: string;
  tip: string;
  hiraganaExample: {
    word: string; // strictly Hiragana/Katakana (no Kanji)
    romaji: string;
    meaning: string;
  };
  katakanaExample: {
    word: string;
    romaji: string;
    meaning: string;
  };
}

export interface KanaRow {
  rowLabel: string;
  cells: (KanaCharacterItem | null)[];
}

export interface KanaSpecialExample {
  id: string;
  ruleType: 'chouon-hiragana' | 'chouon-katakana' | 'sokuon';
  title: string;
  patternLabel: string;
  explanation: string;
  examples: {
    jpKana: string;
    romaji: string;
    meaning: string;
    note: string;
  }[];
}

function k(
  romaji: string,
  hiragana: string,
  katakana: string,
  tip: string,
  hWord: string,
  hRomaji: string,
  hMeaning: string,
  kWord: string,
  kRomaji: string,
  kMeaning: string
): KanaCharacterItem {
  return {
    id: `${romaji}-${hiragana}`,
    hiragana,
    katakana,
    romaji,
    tip,
    hiraganaExample: { word: hWord, romaji: hRomaji, meaning: hMeaning },
    katakanaExample: { word: kWord, romaji: kRomaji, meaning: kMeaning },
  };
}

// 1. Gojuuon (50 Suara Dasar / 清音) - grid 5 kolom (a, i, u, e, o)
export const GOJUUON_ROWS: KanaRow[] = [
  {
    rowLabel: 'Vokal (あ)',
    cells: [
      k('a', 'あ', 'ア', 'Diucapkan jelas seperti "a" pada kata "apa".', 'あめ', 'ame', 'hujan', 'アイス', 'aisu', 'es krim'),
      k('i', 'い', 'イ', 'Diucapkan seperti "i" pada kata "ikan".', 'いぬ', 'inu', 'anjing', 'インク', 'inku', 'tinta'),
      k('u', 'う', 'ウ', 'Diucapkan seperti "u" dengan bibir lebih rileks (tidak terlalu maju).', 'うみ', 'umi', 'laut', 'ウイスキー', 'uisukii', 'wiski'),
      k('e', 'え', 'エ', 'Diucapkan seperti "e" pada kata "enak".', 'えき', 'eki', 'stasiun', 'エレベーター', 'erebeetaa', 'lift'),
      k('o', 'お', 'オ', 'Diucapkan bulat seperti "o" pada kata "obat".', 'おちゃ', 'ocha', 'teh hijau', 'オレンジ', 'orenji', 'jeruk'),
    ],
  },
  {
    rowLabel: 'K- (か)',
    cells: [
      k('ka', 'か', 'カ', 'Bunyi "k" + "a" ringan tanpa letupan keras.', 'かさ', 'kasa', 'payung', 'カメラ', 'kamera', 'kamera'),
      k('ki', 'き', 'キ', 'Bunyi "k" + "i" jelas.', 'きって', 'kitte', 'perangko', 'キー', 'kii', 'kunci'),
      k('ku', 'く', 'ク', 'Bunyi "k" + "u" dengan bibir rileks.', 'くるま', 'kuruma', 'mobil', 'クラス', 'kurasu', 'kelas'),
      k('ke', 'け', 'ケ', 'Bunyi "k" + "e" jelas.', 'けさ', 'kesa', 'tadi pagi', 'ケーキ', 'keeki', 'kue'),
      k('ko', 'こ', 'コ', 'Bunyi "k" + "o" bulat.', 'こども', 'kodomo', 'anak-anak', 'コーヒー', 'koohii', 'kopi'),
    ],
  },
  {
    rowLabel: 'S- (さ)',
    cells: [
      k('sa', 'さ', 'サ', 'Bunyi "s" + "a" jernih.', 'さくら', 'sakura', 'bunga sakura', 'サラダ', 'sarada', 'salad'),
      k('shi', 'し', 'シ', 'Bukan "si", melainkan lembut seperti "syi" pada kata "syarat".', 'しごと', 'shigoto', 'pekerjaan', 'シャツ', 'shatsu', 'kemeja'),
      k('su', 'す', 'ス', 'Bunyi "s" + "u". Di akhir kata sering terdengar samar.', 'すし', 'sushi', 'sushi', 'スプーン', 'supuun', 'sendok'),
      k('se', 'せ', 'セ', 'Bunyi "s" + "e" jelas.', 'せんせい', 'sensei', 'guru', 'セーター', 'seetaa', 'sweter'),
      k('so', 'そ', 'ソ', 'Bunyi "s" + "o" jelas.', 'そら', 'sora', 'langit', 'ソファ', 'sofa', 'sofa'),
    ],
  },
  {
    rowLabel: 'T- (た)',
    cells: [
      k('ta', 'た', 'タ', 'Bunyi "t" + "a" tegas.', 'たまご', 'tamago', 'telur', 'タクシー', 'takushii', 'taksi'),
      k('chi', 'ち', 'チ', 'Bukan "ti", melainkan "ci" seperti pada kata "cinta".', 'ちず', 'chizu', 'peta', 'チーズ', 'chiizu', 'keju'),
      k('tsu', 'つ', 'ツ', 'Gabungan lembut "t" dan "s" diikuti "u" (bukan "tu").', 'つくえ', 'tsukue', 'meja belajar', 'ツアー', 'tsuaa', 'tur wisata'),
      k('te', 'て', 'テ', 'Bunyi "t" + "e" jelas.', 'てがみ', 'tegami', 'surat', 'テーブル', 'teeburu', 'meja makan'),
      k('to', 'と', 'ト', 'Bunyi "t" + "o" jelas.', 'ともだち', 'tomodachi', 'teman', 'トイレ', 'toire', 'toilet'),
    ],
  },
  {
    rowLabel: 'N- (な)',
    cells: [
      k('na', 'な', 'ナ', 'Bunyi "n" + "a" jelas.', 'なつ', 'natsu', 'musim panas', 'ナイフ', 'naifu', 'pisau'),
      k('ni', 'に', 'ニ', 'Bunyi "n" + "i" jelas.', 'にほん', 'nihon', 'Jepang', 'ニュース', 'nyuusu', 'berita'),
      k('nu', 'ぬ', 'ヌ', 'Bunyi "n" + "u" jelas.', 'ぬの', 'nuno', 'kain', 'ヌードル', 'nuudoru', 'mi'),
      k('ne', 'ね', 'ネ', 'Bunyi "n" + "e" jelas.', 'ねこ', 'neko', 'kucing', 'ネクタイ', 'nekutai', 'dasi'),
      k('no', 'の', 'ノ', 'Bunyi "n" + "o" jelas.', 'のみもの', 'nomimono', 'minuman', 'ノート', 'nooto', 'buku catatan'),
    ],
  },
  {
    rowLabel: 'H- (は)',
    cells: [
      k('ha', 'は', 'ハ', 'Bunyi "h" + "a". Sebagai partikel topik kalimat dibaca "wa".', 'はな', 'hana', 'bunga', 'ハンカチ', 'hankachi', 'saputangan'),
      k('hi', 'ひ', 'ヒ', 'Bunyi "h" + "i" lembut berhembus.', 'ひこうき', 'hikouki', 'pesawat terbang', 'ヒント', 'hinto', 'petunjuk'),
      k('fu', 'ふ', 'フ', 'Diucapkan antara "hu" dan "fu" dengan meniup udara lembut lewat kedua bibir.', 'ふゆ', 'fuyu', 'musim dingin', 'フォーク', 'fooku', 'garpu'),
      k('he', 'へ', 'ヘ', 'Bunyi "h" + "e". Sebagai partikel arah tujuan dibaca "e".', 'へや', 'heya', 'kamar', 'ヘルメット', 'herumetto', 'helm'),
      k('ho', 'ほ', 'ホ', 'Bunyi "h" + "o" jelas.', 'ほん', 'hon', 'buku', 'ホテル', 'hoteru', 'hotel'),
    ],
  },
  {
    rowLabel: 'M- (ま)',
    cells: [
      k('ma', 'ま', 'マ', 'Bunyi "m" + "a" jelas.', 'まど', 'mado', 'jendela', 'マップ', 'mappu', 'peta'),
      k('mi', 'み', 'ミ', 'Bunyi "m" + "i" jelas.', 'みず', 'mizu', 'air', 'ミルク', 'miruku', 'susu'),
      k('mu', 'む', 'ム', 'Bunyi "m" + "u" jelas.', 'むし', 'mushi', 'serangga', 'ムービー', 'muubii', 'film'),
      k('me', 'め', 'メ', 'Bunyi "m" + "e" jelas.', 'めがね', 'megane', 'kacamata', 'メニュー', 'menyuu', 'menu'),
      k('mo', 'も', 'モ', 'Bunyi "m" + "o" jelas.', 'もも', 'momo', 'buah persik', 'モニター', 'monitaa', 'monitor'),
    ],
  },
  {
    rowLabel: 'Y- (や)',
    cells: [
      k('ya', 'や', 'ヤ', 'Bunyi "y" + "a" jelas.', 'やま', 'yama', 'gunung', 'ヤシ', 'yashi', 'pohon palem'),
      null,
      k('yu', 'ゆ', 'ユ', 'Bunyi "y" + "u" jelas.', 'ゆき', 'yuki', 'salju', 'ユニフォーム', 'yunifoomu', 'seragam'),
      null,
      k('yo', 'よ', 'ヨ', 'Bunyi "y" + "o" jelas.', 'よる', 'yoru', 'malam', 'ヨーグルト', 'yooguruto', 'yoghurt'),
    ],
  },
  {
    rowLabel: 'R- (ら)',
    cells: [
      k('ra', 'ら', 'ラ', 'Bunyi "r" Jepang ringan (sentuh langit-langit sekali seperti antara R dan L).', 'らいねん', 'rainen', 'tahun depan', 'ラジオ', 'rajio', 'radio'),
      k('ri', 'り', 'リ', 'Bunyi "r" ringan + "i".', 'りんご', 'ringo', 'apel', 'リスト', 'risuto', 'daftar'),
      k('ru', 'る', 'ル', 'Bunyi "r" ringan + "u".', 'るす', 'rusu', 'tidak ada di rumah', 'ルール', 'ruuru', 'aturan'),
      k('re', 'れ', 'レ', 'Bunyi "r" ringan + "e".', 'れいぞうこ', 'reizooko', 'kulkas', 'レストラン', 'resutoran', 'restoran'),
      k('ro', 'ろ', 'ロ', 'Bunyi "r" ringan + "o".', 'ろうか', 'rouka', 'koridor', 'ロボット', 'robotto', 'robot'),
    ],
  },
  {
    rowLabel: 'W / N (わ)',
    cells: [
      k('wa', 'わ', 'ワ', 'Bunyi "w" + "a" lembut.', 'わたし', 'watashi', 'saya', 'ワイン', 'wain', 'anggur (minuman)'),
      null,
      null,
      null,
      k('wo (o)', 'を', 'ヲ', 'Hampir selalu dipakai sebagai partikel objek (を) dan diucapkan "o".', 'みず を のむ', 'mizu o nomu', 'minum air', 'ヲタク', 'otaku', 'penggemar berat'),
    ],
  },
  {
    rowLabel: 'Sengau (ん)',
    cells: [
      k('n', 'ん', 'ン', 'Konsonan sengau mandiri (1 ketukan). Diucapkan "m" sebelum huruf b/p/m.', 'ほん', 'hon', 'buku', 'パン', 'pan', 'roti'),
      null,
      null,
      null,
      null,
    ],
  },
];

// 2. Dakuten (゛) & Handakuten (゜)
export const DAKUTEN_ROWS: KanaRow[] = [
  {
    rowLabel: 'G- (が)',
    cells: [
      k('ga', 'が', 'ガ', 'Ka + dakuten (゛) menjadi bunyi "ga" jelas.', 'がっこう', 'gakkou', 'sekolah', 'ガラス', 'garasu', 'kaca'),
      k('gi', 'ぎ', 'ギ', 'Ki + dakuten menjadi "gi".', 'ぎんこう', 'ginkou', 'bank', 'ギター', 'gitaa', 'gitar'),
      k('gu', 'ぐ', 'グ', 'Ku + dakuten menjadi "gu".', 'ぐあい', 'guai', 'kondisi tubuh', 'グラス', 'gurasu', 'gelas kaca'),
      k('ge', 'げ', 'ゲ', 'Ke + dakuten menjadi "ge" (seperti "gelas").', 'げんき', 'genki', 'sehat / semangat', 'ゲーム', 'geemu', 'permainan'),
      k('go', 'ご', 'ゴ', 'Ko + dakuten menjadi "go".', 'ごはん', 'gohan', 'nasi / makanan', 'ゴミ', 'gomi', 'sampah'),
    ],
  },
  {
    rowLabel: 'Z- (ざ)',
    cells: [
      k('za', 'ざ', 'ザ', 'Sa + dakuten menjadi "za".', 'ざっし', 'zasshi', 'majalah', 'サイズ', 'saizu', 'ukuran'),
      k('ji', 'じ', 'ジ', 'Shi + dakuten menjadi "ji" (seperti "jika").', 'じかん', 'jikan', 'waktu / jam', 'ジュース', 'juusu', 'jus'),
      k('zu', 'ず', 'ズ', 'Su + dakuten menjadi "zu".', 'ずぼん', 'zubon', 'celana panjang', 'ズボン', 'zubon', 'celana panjang'),
      k('ze', 'ぜ', 'ゼ', 'Se + dakuten menjadi "ze".', 'ぜんぶ', 'zenbu', 'semuanya', 'ゼロ', 'zero', 'nol'),
      k('zo', 'ぞ', 'ゾ', 'So + dakuten menjadi "zo".', 'ぞう', 'zou', 'gajah', 'ゾーン', 'zoon', 'zona'),
    ],
  },
  {
    rowLabel: 'D- (だ)',
    cells: [
      k('da', 'だ', 'ダ', 'Ta + dakuten menjadi "da".', 'だいがく', 'daigaku', 'universitas', 'ダンス', 'dansu', 'tarian'),
      k('ji (di)', 'ぢ', 'ヂ', 'Chi + dakuten (jarang muncul, diucapkan sama dengan じ "ji").', 'はなぢ', 'hanaji', 'mimisan', 'ヂ', 'ji', 'bunyi ji/di'),
      k('zu (du)', 'づ', 'ヅ', 'Tsu + dakuten (jarang muncul, diucapkan sama dengan ず "zu").', 'つづく', 'tsuzuku', 'berlanjut', 'ヅ', 'zu', 'bunyi zu/du'),
      k('de', 'で', 'デ', 'Te + dakuten menjadi "de".', 'でんしゃ', 'densha', 'kereta listrik', 'デスク', 'desuku', 'meja kerja'),
      k('do', 'ど', 'ド', 'To + dakuten menjadi "do".', 'ドア', 'doa', 'pintu', 'ドア', 'doa', 'pintu'),
    ],
  },
  {
    rowLabel: 'B- (ば)',
    cells: [
      k('ba', 'ば', 'バ', 'Ha + dakuten menjadi "ba".', 'ばしょ', 'basho', 'tempat', 'バス', 'basu', 'bus'),
      k('bi', 'び', 'ビ', 'Hi + dakuten menjadi "bi".', 'びょういん', 'byouin', 'rumah sakit', 'ビール', 'biiru', 'bir'),
      k('bu', 'ぶ', 'ブ', 'Fu + dakuten menjadi "bu".', 'ぶたにく', 'butaniku', 'daging babi', 'テーブル', 'teeburu', 'meja'),
      k('be', 'べ', 'ベ', 'He + dakuten menjadi "be".', 'べんきょう', 'benkyou', 'belajar', 'ベッド', 'beddo', 'tempat tidur'),
      k('bo', 'ぼ', 'ボ', 'Ho + dakuten menjadi "bo".', 'ぼうし', 'boushi', 'topi', 'ボールペン', 'boorupen', 'bolpoin'),
    ],
  },
  {
    rowLabel: 'P- (ぱ)',
    cells: [
      k('pa', 'ぱ', 'パ', 'Ha + handakuten (゜) menjadi "pa".', 'いっぴき', 'ippiki', 'satu ekor (hewan kecil)', 'パン', 'pan', 'roti'),
      k('pi', 'ぴ', 'ピ', 'Hi + handakuten menjadi "pi".', 'えんぴつ', 'enpitsu', 'pensil', 'ピアノ', 'piano', 'piano'),
      k('pu', 'ぷ', 'プ', 'Fu + handakuten menjadi "pu".', 'きっぷ', 'kippu', 'karcis / tiket', 'プレゼント', 'purezento', 'hadiah'),
      k('pe', 'ぺ', 'ペ', 'He + handakuten menjadi "pe".', 'ぺらぺら', 'perapera', 'fasih berbicara', 'ペン', 'pen', 'pena'),
      k('po', 'ぽ', 'ポ', 'Ho + handakuten menjadi "po".', 'さんぽ', 'sanpo', 'jalan-jalan santai', 'ポケット', 'poketto', 'saku'),
    ],
  },
];

// 3. Youon (Bunyi Gabungan / 拗音) - 3 kolom (-ya, -yu, -yo)
export const YOUON_ROWS: KanaRow[] = [
  {
    rowLabel: 'Ky- (きゃ)',
    cells: [
      k('kya', 'きゃ', 'キャ', 'Gabungan き + ゃ kecil menjadi 1 ketukan "kya".', 'きゃく', 'kyaku', 'tamu / pelanggan', 'キャンプ', 'kyanpu', 'berkemah'),
      k('kyu', 'きゅ', 'キュ', 'Gabungan き + ゅ kecil menjadi "kyu".', 'きゅう', 'kyuu', 'sembilan', 'キュート', 'kyuuto', 'imut'),
      k('kyo', 'きょ', 'キョ', 'Gabungan き + ょ kecil menjadi "kyo".', 'きょう', 'kyou', 'hari ini', 'キョウト', 'kyouto', 'Kyoto'),
    ],
  },
  {
    rowLabel: 'Sh- (しゃ)',
    cells: [
      k('sha', 'しゃ', 'シャ', 'Gabungan し + ゃ kecil menjadi "sya".', 'しゃしん', 'shashin', 'foto', 'シャワー', 'shawaa', 'shower'),
      k('shu', 'しゅ', 'シュ', 'Gabungan し + ゅ kecil menjadi "syu".', 'しゅみ', 'shumi', 'hobi', 'シューズ', 'shuuzu', 'sepatu'),
      k('sho', 'しょ', 'ショ', 'Gabungan し + ょ kecil menjadi "syo".', 'しょうゆ', 'shouyu', 'kecap asin', 'ショッピング', 'shoppingu', 'belanja'),
    ],
  },
  {
    rowLabel: 'Ch- (ちゃ)',
    cells: [
      k('cha', 'ちゃ', 'チャ', 'Gabungan ち + ゃ kecil menjadi "ca".', 'おちゃ', 'ocha', 'teh hijau', 'チャンス', 'chansu', 'kesempatan'),
      k('chu', 'ちゅ', 'チュ', 'Gabungan ち + ゅ kecil menjadi "cu".', 'ちゅうごく', 'chuugoku', 'Tiongkok', 'チューリップ', 'chuurippu', 'bunga tulip'),
      k('cho', 'ちょ', 'チョ', 'Gabungan ち + ょ kecil menjadi "co".', 'ちょっと', 'chotto', 'sedikit / sebentar', 'チョコレート', 'chokoreeto', 'cokelat'),
    ],
  },
  {
    rowLabel: 'Ny- (にゃ)',
    cells: [
      k('nya', 'にゃ', 'ニャ', 'Gabungan に + ゃ kecil menjadi "nya".', 'にゃんこ', 'nyanko', 'kucing (akrab)', 'ニャー', 'nyaa', 'suara meong'),
      k('nyu', 'にゅ', 'ニュ', 'Gabungan に + ゅ kecil menjadi "nyu".', 'にゅうがく', 'nyuugaku', 'masuk sekolah', 'ニュース', 'nyuusu', 'berita'),
      k('nyo', 'にょ', 'ニョ', 'Gabungan に + ょ kecil menjadi "nyo".', 'にょうぼう', 'nyoubou', 'istri (informal)', 'ニョッキ', 'nyokki', 'gnocchi'),
    ],
  },
  {
    rowLabel: 'Hy- (ひゃ)',
    cells: [
      k('hya', 'ひゃ', 'ヒャ', 'Gabungan ひ + ゃ kecil menjadi "hya".', 'ひゃく', 'hyaku', 'seratus', 'ヒャッホー', 'hyahhoo', 'seruan gembira'),
      k('hyu', 'ひゅ', 'ヒュ', 'Gabungan ひ + ゅ kecil menjadi "hyu".', 'ひゅうが', 'hyuuga', 'sinar matahari hangat', 'ヒューズ', 'hyuuzu', 'sekring'),
      k('hyo', 'ひょ', 'ヒョ', 'Gabungan ひ + ょ kecil menjadi "hyo".', 'ひょう', 'hyou', 'tabel / daftar', 'ヒョウ', 'hyou', 'macan tutul'),
    ],
  },
  {
    rowLabel: 'My- (みゃ)',
    cells: [
      k('mya', 'みゃ', 'ミャ', 'Gabungan み + ゃ kecil menjadi "mya".', 'みゃく', 'myaku', 'denyut nadi', 'ミャンマー', 'myanmaa', 'Myanmar'),
      k('myu', 'みゅ', 'ミュ', 'Gabungan み + ゅ kecil menjadi "myu".', 'みゅう', 'myuu', 'bunyi myu', 'ミュージック', 'myuujikku', 'musik'),
      k('myo', 'みょ', 'ミョ', 'Gabungan み + ょ kecil menjadi "myo".', 'みょうじ', 'myouji', 'nama keluarga / marga', 'ミョウガ', 'myouga', 'jahe jepang'),
    ],
  },
  {
    rowLabel: 'Ry- (りゃ)',
    cells: [
      k('rya', 'りゃ', 'リャ', 'Gabungan り + ゃ kecil menjadi "rya".', 'りゃくご', 'ryakugo', 'singkatan kata', 'リャマ', 'ryama', 'llama'),
      k('ryu', 'りゅ', 'リュ', 'Gabungan り + ゅ kecil menjadi "ryu".', 'りゅうがく', 'ryuugaku', 'studi ke luar negeri', 'リュック', 'ryukku', 'ransel'),
      k('ryo', 'りょ', 'リョ', 'Gabungan り + ょ kecil menjadi "ryo".', 'りょこう', 'ryokou', 'wisata / perjalanan', 'リョウ', 'ryou', 'nama tempat/asrama'),
    ],
  },
  {
    rowLabel: 'Gy / J / B / P',
    cells: [
      k('gya', 'ぎゃ', 'ギャ', 'Gabungan ぎ + ゃ kecil menjadi "gya".', 'ぎゃく', 'gyaku', 'kebalikan', 'ギャラリー', 'gyararii', 'galeri'),
      k('ja', 'じゃ', 'ジャ', 'Gabungan じ + ゃ kecil menjadi "ja".', 'じゃあね', 'jaa ne', 'sampai jumpa', 'ジャケット', 'jaketto', 'jaket'),
      k('byo', 'びょ', 'ビョ', 'Gabungan び + ょ kecil menjadi "byo".', 'びょういん', 'byouin', 'rumah sakit', 'ビョウ', 'byou', 'detik'),
    ],
  },
  {
    rowLabel: 'Ju / Jo / Pya',
    cells: [
      k('ju', 'じゅ', 'ジュ', 'Gabungan じ + ゅ kecil menjadi "ju".', 'じゅぎょう', 'jugyou', 'jam pelajaran', 'ジュース', 'juusu', 'jus'),
      k('jo', 'じょ', 'ジョ', 'Gabungan じ + ょ kecil menjadi "jo".', 'じょうず', 'jouzu', 'pandai / mahir', 'ジョギング', 'jogingu', 'joging'),
      k('pya', 'ぴゃ', 'ピャ', 'Gabungan ぴ + ゃ kecil menjadi "pya".', 'ろっぴゃく', 'roppyaku', 'enam ratus', 'ピャ', 'pya', 'suku kata pya'),
    ],
  },
];

// 4. Aturan Khusus: Chouon (Vokal Panjang) & Sokuon (っ / ッ)
export const KANA_SPECIAL_RULES: KanaSpecialExample[] = [
  {
    id: 'chouon-hiragana',
    ruleType: 'chouon-hiragana',
    title: 'Vokal Panjang Hiragana (Chouon / 長音)',
    patternLabel: 'Vokal Ganda (あ・い・う・えい・おう)',
    explanation:
      'Dalam bahasa Jepang, panjang pendek vokal membedakan arti kata. Pada Hiragana, vokal dipanjangkan dengan huruf vokal pasangannya (khusus bunyi "e" sering ditambah い, dan bunyi "o" hampir selalu ditambah う).',
    examples: [
      {
        jpKana: 'おばあさん',
        romaji: 'obaasan',
        meaning: 'nenek',
        note: 'Bandingkan dengan おばさん (obasan = bibi/tante)',
      },
      {
        jpKana: 'おにいさん',
        romaji: 'oniisan',
        meaning: 'kakak laki-laki',
        note: 'Vokal i dipanjangkan: に + い',
      },
      {
        jpKana: 'くうこう',
        romaji: 'kuukou',
        meaning: 'bandara',
        note: 'Vokal u (く+う) dan vokal o (こ+う)',
      },
      {
        jpKana: 'せんせい',
        romaji: 'sensei',
        meaning: 'guru / pengajar',
        note: 'Bunyi せ + い dibaca "ee" panjang (sensee)',
      },
      {
        jpKana: 'おとうさん',
        romaji: 'otousan',
        meaning: 'ayah',
        note: 'Bunyi と + う dibaca "oo" panjang (otoosan)',
      },
    ],
  },
  {
    id: 'chouon-katakana',
    ruleType: 'chouon-katakana',
    title: 'Vokal Panjang Katakana (Chouonpu / ー)',
    patternLabel: 'Tanda Garis Panjang (ー)',
    explanation:
      'Pada Katakana, seluruh vokal panjang (a, i, u, e, o) cukup ditandai dengan satu garis lurus (ー) setelah suku katanya (horizontal saat teks mendatar).',
    examples: [
      {
        jpKana: 'コーヒー',
        romaji: 'koohii',
        meaning: 'kopi',
        note: 'コ + ー (koo) dan ヒ + ー (hii)',
      },
      {
        jpKana: 'スーパー',
        romaji: 'suupaa',
        meaning: 'supermarket',
        note: 'ス + ー (suu) dan パ + ー (paa)',
      },
      {
        jpKana: 'ケーキ',
        romaji: 'keeki',
        meaning: 'kue',
        note: 'ケ + ー memanjangkan bunyi "e"',
      },
      {
        jpKana: 'ノート',
        romaji: 'nooto',
        meaning: 'buku catatan',
        note: 'ノ + ー memanjangkan bunyi "o"',
      },
      {
        jpKana: 'タクシー',
        romaji: 'takushii',
        meaning: 'taksi',
        note: 'シ + ー memanjangkan bunyi "i"',
      },
    ],
  },
  {
    id: 'sokuon',
    ruleType: 'sokuon',
    title: 'Konsonan Rangkap / Jeda Kecil (Sokuon / っ・ッ)',
    patternLabel: 'Huruf Kecil っ (Hiragana) & ッ (Katakana)',
    explanation:
      'Huruf つ kecil (っ / ッ) tidak diucapkan sebagai "tsu", melainkan menggandakan konsonan huruf berikutnya (k, s, t, p) dengan jeda singkat 1 ketukan sebelum konsonan tersebut dilepaskan.',
    examples: [
      {
        jpKana: 'きって',
        romaji: 'kitte',
        meaning: 'perangko',
        note: 'Bandingkan dengan きて (kite = datanglah)',
      },
      {
        jpKana: 'きっぷ',
        romaji: 'kippu',
        meaning: 'tiket / karcis',
        note: 'っ menggandakan huruf p pada ぷ',
      },
      {
        jpKana: 'ざっし',
        romaji: 'zasshi',
        meaning: 'majalah',
        note: 'っ menggandakan bunyi s pada し',
      },
      {
        jpKana: 'コップ',
        romaji: 'koppu',
        meaning: 'gelas',
        note: 'ッ menggandakan huruf p pada プ',
      },
      {
        jpKana: 'サッカー',
        romaji: 'sakkaa',
        meaning: 'sepak bola',
        note: 'ッ menggandakan k (sakkaa) + ー panjang',
      },
      {
        jpKana: 'ベッド',
        romaji: 'beddo',
        meaning: 'tempat tidur',
        note: 'ッ menggandakan d pada ド',
      },
    ],
  },
];
