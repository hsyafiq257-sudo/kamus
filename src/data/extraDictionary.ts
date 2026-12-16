export interface ExtraN5RawWord {
  id: string;
  kana: string;
  kanji?: string;
  meaning: string;
  partOfSpeech: string;
  searchAliases?: string[];
  examples: { jpKana: string; meaning: string }[];
}

/**
 * Curated multi-variation Hiragana/Katakana examples (no Kanji) for popular N5 words
 * including words from Bab 1-25 and core dictionary lookups.
 */
export const CURATED_DICTIONARY_EXAMPLES: Record<
  string,
  { jpKana: string; meaning: string }[]
> = {
  うち: [
    {
      jpKana: 'きょう **は** ろくじ **に** うち **へ** かえります。',
      meaning: 'Hari ini saya pulang ke rumah pada pukul 6.',
    },
    {
      jpKana: 'にちようび **は** うち **で** にほんご **を** べんきょうします。',
      meaning: 'Hari Minggu saya belajar bahasa Jepang di rumah.',
    },
    {
      jpKana: 'わたし **の** うち **は** えき **から** あるいて じゅっぷん です。',
      meaning: 'Rumah saya berjarak 10 menit jalan kaki dari stasiun.',
    },
    {
      jpKana: 'いま うち **に** はは **と** ねこ **が** います。',
      meaning: 'Sekarang di rumah ada ibu dan kucing.',
    },
  ],
  いえ: [
    {
      jpKana: 'あそこ **に** おおきい いえ **が** あります。',
      meaning: 'Di sana ada rumah yang besar.',
    },
    {
      jpKana: 'ともだち **の** いえ **へ** あそび **に** いきます。',
      meaning: 'Saya pergi main ke rumah teman.',
    },
    {
      jpKana: 'あたらしい いえ **は** しずか **で** きれい です。',
      meaning: 'Rumah yang baru itu tenang dan bersih.',
    },
    {
      jpKana: 'この いえ **の** にわ **に** しろい はな **が** あります。',
      meaning: 'Di halaman rumah ini ada bunga berwarna putih.',
    },
  ],
  ほん: [
    {
      jpKana: 'これ **は** にほんご **の** ほん です。',
      meaning: 'Ini adalah buku bahasa Jepang.',
    },
    {
      jpKana: 'としょかん **で** おもしろい ほん **を** かりました。',
      meaning: 'Saya meminjam buku yang menarik di perpustakaan.',
    },
    {
      jpKana: 'つくえ **の** うえ **に** ほん **が** さんさつ あります。',
      meaning: 'Di atas meja ada tiga buah buku.',
    },
    {
      jpKana: 'まいばん ねる まえ **に** ほん **を** よみます。',
      meaning: 'Setiap malam sebelum tidur saya membaca buku.',
    },
  ],
  がっこう: [
    {
      jpKana: 'まいあさ じてんしゃ **で** がっこう **へ** いきます。',
      meaning: 'Setiap pagi saya pergi ke sekolah naik sepeda.',
    },
    {
      jpKana: 'がっこう **の** じゅぎょう **は** はちじ **から** です。',
      meaning: 'Pelajaran di sekolah dimulai dari jam 8.',
    },
    {
      jpKana: 'がっこう **で** ともだち **と** ひるごはん **を** たべます。',
      meaning: 'Di sekolah saya makan siang bersama teman.',
    },
  ],
  せんせい: [
    {
      jpKana: 'やまださん **は** にほんご **の** せんせい です。',
      meaning: 'Saudara Yamada adalah guru bahasa Jepang.',
    },
    {
      jpKana: 'わからない とき、せんせい **に** しつもん **を** します。',
      meaning: 'Saat tidak mengerti, saya bertanya kepada guru.',
    },
    {
      jpKana: 'せんせい **は** とても やさしくて しんせつ です。',
      meaning: 'Guru itu sangat baik hati dan ramah.',
    },
  ],
  ともだち: [
    {
      jpKana: 'どようび **に** ともだち **と** えいが **を** みます。',
      meaning: 'Hari Sabtu saya menonton film bersama teman.',
    },
    {
      jpKana: 'インドネシアじん **の** ともだち **が** たくさん います。',
      meaning: 'Saya punya banyak teman orang Indonesia.',
    },
    {
      jpKana: 'ともだち **に** たんじょうび **の** プレゼント **を** あげました。',
      meaning: 'Saya memberi hadiah ulang tahun kepada teman.',
    },
  ],
  にほんご: [
    {
      jpKana: 'わたし **は** まいにち にほんご **を** べんきょうしています。',
      meaning: 'Setiap hari saya belajar bahasa Jepang.',
    },
    {
      jpKana: 'にほんご **は** すこし むずかしい です **が**、たのしい です。',
      meaning: 'Bahasa Jepang sedikit sulit, tetapi menyenangkan.',
    },
    {
      jpKana: 'きょうしつ **で** せんせい **と** にほんご **で** はなします。',
      meaning: 'Di ruang kelas saya berbicara dengan guru menggunakan bahasa Jepang.',
    },
  ],
  みず: [
    {
      jpKana: 'あつい です **から**、つめたい みず **を** のみます。',
      meaning: 'Karena panas, saya minum air dingin.',
    },
    {
      jpKana: 'すみません、おみず **を** ひとつ ください。',
      meaning: 'Permisi, tolong berikan satu gelas air.',
    },
    {
      jpKana: 'まいあさ おきて **から**、みず **を** いっぱい のみます。',
      meaning: 'Setiap pagi setelah bangun tidur, saya minum segelas air.',
    },
  ],
  たべます: [
    {
      jpKana: 'あさごはん **に** パン **と** たまご **を** たべます。',
      meaning: 'Untuk sarapan saya makan roti dan telur.',
    },
    {
      jpKana: 'しょくどう **で** ともだち **と** ひるごはん **を** たべました。',
      meaning: 'Saya sudah makan siang bersama teman di kantin.',
    },
    {
      jpKana: 'いっしょ **に** ばんごはん **を** たべません **か**。',
      meaning: 'Maukah makan malam bersama?',
    },
  ],
  のみます: [
    {
      jpKana: 'まいあさ コーヒー **を** のみます。',
      meaning: 'Setiap pagi saya minum kopi.',
    },
    {
      jpKana: 'きっさてん **で** おちゃ **を** のみましょう。',
      meaning: 'Mari kita minum teh di kedai kopi.',
    },
    {
      jpKana: 'よる **は** あたたかい ぎゅうにゅう **を** のみます。',
      meaning: 'Pada malam hari saya minum susu hangat.',
    },
  ],
  いきます: [
    {
      jpKana: 'あした でんしゃ **で** とうきょう **へ** いきます。',
      meaning: 'Besok saya pergi ke Tokyo naik kereta.',
    },
    {
      jpKana: 'しゅうまつ **に** かぞく **と** うみ **へ** いきます。',
      meaning: 'Akhir pekan saya pergi ke laut bersama keluarga.',
    },
    {
      jpKana: 'スーパー **へ** かいもの **に** いきました。',
      meaning: 'Saya pergi berbelanja ke supermarket.',
    },
  ],
  きます: [
    {
      jpKana: 'わたし **は** インドネシア **から** きました。',
      meaning: 'Saya datang dari Indonesia.',
    },
    {
      jpKana: 'らいげつ ともだち **が** うち **へ** きます。',
      meaning: 'Bulan depan teman saya akan datang ke rumah.',
    },
    {
      jpKana: 'バス **で** かいしゃ **へ** きました。',
      meaning: 'Saya datang ke perusahaan naik bus.',
    },
  ],
  かえります: [
    {
      jpKana: 'ごじ **に** しごと **が** おわって、うち **へ** かえります。',
      meaning: 'Jam 5 pekerjaan selesai, lalu saya pulang ke rumah.',
    },
    {
      jpKana: 'らいねん **の** なつ **に** くに **へ** かえります。',
      meaning: 'Musim panas tahun depan saya pulang ke negara asal.',
    },
    {
      jpKana: 'きのう **は** おそく いえ **に** かえりました。',
      meaning: 'Kemarin saya pulang ke rumah larut malam.',
    },
  ],
  べんきょうします: [
    {
      jpKana: 'としょかん **で** にほんご **を** べんきょうします。',
      meaning: 'Saya belajar bahasa Jepang di perpustakaan.',
    },
    {
      jpKana: 'まいばん いちじかん くらい かんじ **を** べんきょうします。',
      meaning: 'Setiap malam saya belajar kanji sekitar satu jam.',
    },
    {
      jpKana: 'きのう ともだち **と** えいご **を** べんきょうしました。',
      meaning: 'Kemarin saya belajar bahasa Inggris bersama teman.',
    },
  ],
};

/**
 * Kosakata dasar JLPT N5 tambahan (di luar 588 kosakata Bab 1-25) untuk memperkaya Kamus Mini.
 */
export const EXTRA_N5_DICTIONARY_WORDS: ExtraN5RawWord[] = [
  {
    id: 'ext-01',
    kana: 'いえ',
    kanji: '家',
    meaning: 'Rumah / Bangunan rumah',
    partOfSpeech: 'Kata Benda',
    searchAliases: ['house', 'home'],
    examples: CURATED_DICTIONARY_EXAMPLES['いえ'],
  },
  {
    id: 'ext-02',
    kana: 'やま',
    kanji: '山',
    meaning: 'Gunung',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あそこ **に** たかい やま **が** みえます。',
        meaning: 'Di sana terlihat gunung yang tinggi.',
      },
      {
        jpKana: 'あき **に** ともだち **と** やま **へ** のぼります。',
        meaning: 'Pada musim gugur saya mendaki gunung bersama teman.',
      },
      {
        jpKana: 'ふじさん **は** にほん **で** いちばん たかい やま です。',
        meaning: 'Gunung Fuji adalah gunung tertinggi di Jepang.',
      },
    ],
  },
  {
    id: 'ext-03',
    kana: 'うみ',
    kanji: '海',
    meaning: 'Laut / Pantai',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'なつやすみ **に** かぞく **と** うみ **へ** いきます。',
        meaning: 'Saat liburan musim panas saya pergi ke laut bersama keluarga.',
      },
      {
        jpKana: 'この まち **の** うみ **は** とても きれい です。',
        meaning: 'Laut di kota ini sangat indah.',
      },
      {
        jpKana: 'うみ **で** およぐ こと **が** すき です。',
        meaning: 'Saya suka berenang di laut.',
      },
    ],
  },
  {
    id: 'ext-04',
    kana: 'そら',
    kanji: '空',
    meaning: 'Langit',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'きょう **の** そら **は** とても あおい です **ね**。',
        meaning: 'Langit hari ini sangat biru ya.',
      },
      {
        jpKana: 'そら **に** しろい くも **が** たくさん あります。',
        meaning: 'Di langit ada banyak awan putih.',
      },
      {
        jpKana: 'よる **の** そら **で** ほし **を** みます。',
        meaning: 'Melihat bintang di langit malam.',
      },
    ],
  },
  {
    id: 'ext-05',
    kana: 'はな',
    kanji: '花',
    meaning: 'Bunga',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'にわ **に** きれいな はな **が** さいています。',
        meaning: 'Di halaman sedang mekar bunga yang indah.',
      },
      {
        jpKana: 'はは **の** ひ **に** あかい はな **を** あげました。',
        meaning: 'Pada Hari Ibu saya memberikan bunga merah.',
      },
      {
        jpKana: 'はる **に** さくら **の** はな **を** みに いきます。',
        meaning: 'Di musim semi saya pergi melihat bunga sakura.',
      },
    ],
  },
  {
    id: 'ext-06',
    kana: 'くも',
    kanji: '雲',
    meaning: 'Awan',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'そら **に** しろい くも **が** うかんでいます。',
        meaning: 'Di langit mengambang awan putih.',
      },
      {
        jpKana: 'くろい くも **が** おおい です **から**、あめ **が** ふる でしょう。',
        meaning: 'Karena banyak awan hitam, mungkin akan turun hujan.',
      },
      {
        jpKana: 'ひこうき **の** まど **から** くも **を** みました。',
        meaning: 'Saya melihat awan dari jendela pesawat.',
      },
    ],
  },
  {
    id: 'ext-07',
    kana: 'ほし',
    kanji: '星',
    meaning: 'Bintang',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'こんや **は** ほし **が** よく みえます **ね**。',
        meaning: 'Malam ini bintang terlihat dengan jelas ya.',
      },
      {
        jpKana: 'やま **の** うえ **から** ほし **を** みる こと **が** すき です。',
        meaning: 'Saya suka melihat bintang dari atas gunung.',
      },
      {
        jpKana: 'よぞら **に** ちいさい ほし **が** たくさん あります。',
        meaning: 'Di langit malam ada banyak bintang kecil.',
      },
    ],
  },
  {
    id: 'ext-08',
    kana: 'つき',
    kanji: '月',
    meaning: 'Bulan (di langit)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'きょう **の** よる **は** つき **が** とても あかるい です。',
        meaning: 'Malam ini bulannya sangat terang.',
      },
      {
        jpKana: 'まど **から** まるい つき **が** みえます。',
        meaning: 'Dari jendela terlihat bulan yang bulat.',
      },
      {
        jpKana: 'おつきさま **の** しゃしん **を** とりました。',
        meaning: 'Saya mengambil foto bulan.',
      },
    ],
  },
  {
    id: 'ext-09',
    kana: 'あおい',
    kanji: '青い',
    meaning: 'Biru',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'わたし **は** あおい かさ **を** かいました。',
        meaning: 'Saya membeli payung berwarna biru.',
      },
      {
        jpKana: 'きょう **は** あおい そら **が** とても きれい です。',
        meaning: 'Hari ini langit birunya sangat indah.',
      },
      {
        jpKana: 'あの あおい くるま **は** せんせい **の** です。',
        meaning: 'Mobil biru itu milik guru.',
      },
    ],
  },
  {
    id: 'ext-10',
    kana: 'きいろい',
    kanji: '黄色い',
    meaning: 'Kuning',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'テーブル **の** うえ **に** きいろい はな **が** あります。',
        meaning: 'Di atas meja ada bunga berwarna kuning.',
      },
      {
        jpKana: 'きいろい シャツ **を** きて いる ひと **は** だれ です **か**。',
        meaning: 'Siapa orang yang sedang memakai kemeja kuning itu?',
      },
      {
        jpKana: 'こども **は** きいろい ぼうし **を** かぶっています。',
        meaning: 'Anak itu memakai topi kuning.',
      },
    ],
  },
  {
    id: 'ext-11',
    kana: 'ちゃいろ',
    kanji: '茶色',
    meaning: 'Cokelat (warna)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'わたし **の** くつ **は** ちゃいろ です。',
        meaning: 'Sepatu saya berwarna cokelat.',
      },
      {
        jpKana: 'ちゃいろ **の** かばん **を** さがしています。',
        meaning: 'Saya sedang mencari tas berwarna cokelat.',
      },
      {
        jpKana: 'あの ちゃいろ **の** いぬ **は** とても かわいい です。',
        meaning: 'Anjing cokelat itu sangat lucu.',
      },
    ],
  },
  {
    id: 'ext-12',
    kana: 'ピンク',
    meaning: 'Merah muda (Pink)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'さくら **の** はな **は** ピンク です。',
        meaning: 'Bunga sakura berwarna merah muda.',
      },
      {
        jpKana: 'いもうと **は** ピンク **の** ノート **を** つかっています。',
        meaning: 'Adik perempuan saya memakai buku catatan warna pink.',
      },
      {
        jpKana: 'ピンク **の** ふく **が** すき です **か**。',
        meaning: 'Apakah Anda suka baju warna merah muda?',
      },
    ],
  },
  {
    id: 'ext-13',
    kana: 'むらさき',
    kanji: '紫',
    meaning: 'Ungu',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'むらさき **の** かさ **は** わたし **の** です。',
        meaning: 'Payung warna ungu itu milik saya.',
      },
      {
        jpKana: 'この へや **の** カーテン **は** むらさき です。',
        meaning: 'Tirai kamar ini berwarna ungu.',
      },
      {
        jpKana: 'はは **は** むらさき **の** はな **が** すき です。',
        meaning: 'Ibu saya suka bunga berwarna ungu.',
      },
    ],
  },
  {
    id: 'ext-14',
    kana: 'オレンジ',
    meaning: 'Oranye / Jeruk',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あさごはん **で** オレンジ **の** ジュース **を** のみました。',
        meaning: 'Saat sarapan saya minum jus jeruk.',
      },
      {
        jpKana: 'オレンジ **を** みっつ かいました。',
        meaning: 'Saya membeli tiga buah jeruk.',
      },
      {
        jpKana: 'オレンジいろ **の** ネクタイ **が** きれい です。',
        meaning: 'Dasi warna oranye itu bagus.',
      },
    ],
  },
  {
    id: 'ext-15',
    kana: 'はしります',
    kanji: '走ります',
    meaning: 'Berlari',
    partOfSpeech: 'Kata Kerja (Gol. I)',
    examples: [
      {
        jpKana: 'まいあさ こうえん **で** にじゅっぷん はしります。',
        meaning: 'Setiap pagi saya berlari 20 menit di taman.',
      },
      {
        jpKana: 'ろうか **を** はしらないで ください。',
        meaning: 'Tolong jangan berlari di lorong.',
      },
      {
        jpKana: 'じかん **が** ありません **から**、えき **まで** はしりました。',
        meaning: 'Karena tidak ada waktu, saya berlari sampai stasiun.',
      },
    ],
  },
  {
    id: 'ext-16',
    kana: 'とびます',
    kanji: '飛びます',
    meaning: 'Terbang / Melompat',
    partOfSpeech: 'Kata Kerja (Gol. I)',
    examples: [
      {
        jpKana: 'そら **を** とり **が** とんでいます。',
        meaning: 'Burung sedang terbang di langit.',
      },
      {
        jpKana: 'ひこうき **で** ジャカルタ **から** とうきょう **へ** とびます。',
        meaning: 'Terbang dari Jakarta ke Tokyo dengan pesawat.',
      },
      {
        jpKana: 'こどもたち **が** にわ **で** たかく とびました。',
        meaning: 'Anak-anak melompat tinggi di halaman.',
      },
    ],
  },
  {
    id: 'ext-17',
    kana: 'わらいます',
    kanji: '笑います',
    meaning: 'Tertawa / Tersenyum',
    partOfSpeech: 'Kata Kerja (Gol. I)',
    examples: [
      {
        jpKana: 'ともだち **と** おもしろい はなし **を** して わらいました。',
        meaning: 'Saya tertawa sambil mengobrol hal lucu bersama teman.',
      },
      {
        jpKana: 'あかちゃん **が** ニコニコ わらっています。',
        meaning: 'Bayi itu sedang tersenyum ceria.',
      },
      {
        jpKana: 'みんな **で** いっしょ **に** わらいましょう。',
        meaning: 'Mari tertawa bersama-sama semuanya.',
      },
    ],
  },
  {
    id: 'ext-18',
    kana: 'なきます',
    kanji: '泣きます',
    meaning: 'Menangis',
    partOfSpeech: 'Kata Kerja (Gol. I)',
    examples: [
      {
        jpKana: 'あかちゃん **が** よる **に** なきました。',
        meaning: 'Bayi itu menangis pada malam hari.',
      },
      {
        jpKana: 'かなしい えいが **を** みて、すこし なきました。',
        meaning: 'Saya sedikit menangis setelah menonton film sedih.',
      },
      {
        jpKana: 'もう だいじょうぶ です **から**、なかないで ください。',
        meaning: 'Sudah tidak apa-apa, jadi tolong jangan menangis.',
      },
    ],
  },
  {
    id: 'ext-19',
    kana: 'とり',
    kanji: '鳥',
    meaning: 'Burung',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あさ こうえん **で** とり **の** こえ **が** きこえます。',
        meaning: 'Pagi hari suara burung terdengar di taman.',
      },
      {
        jpKana: 'そら **に** しろい とり **が** とんでいます。',
        meaning: 'Di langit ada burung putih sedang terbang.',
      },
      {
        jpKana: 'き **の** うえ **に** ちいさい とり **が** います。',
        meaning: 'Di atas pohon ada burung kecil.',
      },
    ],
  },
  {
    id: 'ext-20',
    kana: 'まち',
    kanji: '町',
    meaning: 'Kota / Lingkungan kota',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'わたし **の** まち **は** しずか **で** すみやすい です。',
        meaning: 'Kota saya tenang dan nyaman untuk ditinggali.',
      },
      {
        jpKana: 'どようび **に** ともだち **と** まち **へ** でかけます。',
        meaning: 'Hari Sabtu saya pergi ke pusat kota bersama teman.',
      },
      {
        jpKana: 'この まち **には** おいしい みせ **が** たくさん あります。',
        meaning: 'Di kota ini ada banyak toko makanan enak.',
      },
    ],
  },
  {
    id: 'ext-21',
    kana: 'むら',
    kanji: '村',
    meaning: 'Desa',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'そふ **は** やま **の** ちかく **の** むら **に** すんでいます。',
        meaning: 'Kakek saya tinggal di desa dekat gunung.',
      },
      {
        jpKana: 'この むら **は** くうき **が** きれい です。',
        meaning: 'Desa ini udaranya bersih.',
      },
      {
        jpKana: 'なつやすみ **に** ちいさい むら **へ** あそび **に** いきました。',
        meaning: 'Saat liburan musim panas saya pergi berlibur ke desa kecil.',
      },
    ],
  },
  {
    id: 'ext-22',
    kana: 'しま',
    kanji: '島',
    meaning: 'Pulau',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'インドネシア **には** しま **が** たくさん あります。',
        meaning: 'Di Indonesia ada banyak pulau.',
      },
      {
        jpKana: 'ふね **で** となりの しま **へ** わたります。',
        meaning: 'Menyeberang ke pulau sebelah dengan kapal.',
      },
      {
        jpKana: 'バリとう **は** とても ゆうめい **な** しま です。',
        meaning: 'Pulau Bali adalah pulau yang sangat terkenal.',
      },
    ],
  },
  {
    id: 'ext-23',
    kana: 'もり',
    kanji: '森',
    meaning: 'Hutan',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'もり **の** なか **を** さんぽします。',
        meaning: 'Berjalan-jalan di dalam hutan.',
      },
      {
        jpKana: 'この もり **には** おおきい き **が** おおい です。',
        meaning: 'Di hutan ini banyak pohon besar.',
      },
      {
        jpKana: 'もり **の** そば **に** きれい **な** かわ **が** あります。',
        meaning: 'Di dekat hutan ada sungai yang jernih.',
      },
    ],
  },
  {
    id: 'ext-24',
    kana: 'いけ',
    kanji: '池',
    meaning: 'Kolam',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'こうえん **の** いけ **に** さかな **が** およいでいます。',
        meaning: 'Di kolam taman ada ikan sedang berenang.',
      },
      {
        jpKana: 'にわ **に** ちいさい いけ **を** つくりました。',
        meaning: 'Saya membuat kolam kecil di halaman.',
      },
      {
        jpKana: 'いけ **の** まわり **を** あるきます。',
        meaning: 'Berjalan mengelilingi kolam.',
      },
    ],
  },
  {
    id: 'ext-25',
    kana: 'もん',
    kanji: '門',
    meaning: 'Gerbang',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'がっこう **の** もん **の** まえ **で** まちます。',
        meaning: 'Saya menunggu di depan gerbang sekolah.',
      },
      {
        jpKana: 'あの おおきい もん **を** はいる **と**、おてら **が** あります。',
        meaning: 'Jika masuk lewat gerbang besar itu, ada kuil Buddha.',
      },
      {
        jpKana: 'よる くじ **に** もん **が** しまります。',
        meaning: 'Gerbang tutup pada pukul 9 malam.',
      },
    ],
  },
  {
    id: 'ext-26',
    kana: 'おてら',
    kanji: 'お寺',
    meaning: 'Kuil Buddha',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'きょうと **で** ふるい おてら **を** けんがくしました。',
        meaning: 'Saya mengunjungi kuil Buddha tua di Kyoto.',
      },
      {
        jpKana: 'この おてら **の** にわ **は** とても ゆうめい です。',
        meaning: 'Taman kuil Buddha ini sangat terkenal.',
      },
      {
        jpKana: 'おてら **の** なか **は** しずか です。',
        meaning: 'Di dalam kuil Buddha suasananya tenang.',
      },
    ],
  },
  {
    id: 'ext-27',
    kana: 'じんじゃ',
    kanji: '神社',
    meaning: 'Kuil Shinto',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'おしょうがつ **に** じんじゃ **へ** おまいり **に** いきます。',
        meaning: 'Saat Tahun Baru pergi berdoa ke kuil Shinto.',
      },
      {
        jpKana: 'やま **の** なか **に** ちいさい じんじゃ **が** あります。',
        meaning: 'Di dalam gunung ada kuil Shinto kecil.',
      },
      {
        jpKana: 'ともだち **と** じんじゃ **の** しゃしん **を** とりました。',
        meaning: 'Saya berfoto kuil Shinto bersama teman.',
      },
    ],
  },
  {
    id: 'ext-28',
    kana: 'きょうかい',
    kanji: '教会',
    meaning: 'Gereja',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'にちようび **の** あさ、きょうかい **へ** いきます。',
        meaning: 'Minggu pagi saya pergi ke gereja.',
      },
      {
        jpKana: 'こうえん **の** となり **に** しろい きょうかい **が** あります。',
        meaning: 'Di sebelah taman ada gereja berwarna putih.',
      },
      {
        jpKana: 'この きょうかい **は** とても ふるい たてもの です。',
        meaning: 'Gereja ini adalah bangunan yang sangat tua.',
      },
    ],
  },
  {
    id: 'ext-29',
    kana: 'まるい',
    kanji: '丸い',
    meaning: 'Bulat',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'へや **に** まるい テーブル **が** あります。',
        meaning: 'Di kamar ada meja yang bulat.',
      },
      {
        jpKana: 'こんや **の** つき **は** おおきくて まるい です。',
        meaning: 'Bulan malam ini besar dan bulat.',
      },
      {
        jpKana: 'まるい めがね **を** かけている ひと **は** せんせい です。',
        meaning: 'Orang yang memakai kacamata bulat itu adalah guru.',
      },
    ],
  },
  {
    id: 'ext-30',
    kana: 'うすい',
    kanji: '薄い',
    meaning: 'Tipis / Tawar (rasa)',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'この ノート **は** うすくて かるい です。',
        meaning: 'Buku catatan ini tipis dan ringan.',
      },
      {
        jpKana: 'なつ **は** うすい ふく **を** きます。',
        meaning: 'Musim panas memakai pakaian yang tipis.',
      },
      {
        jpKana: 'きょう **の** スープ **は** あじ **が** すこし うすい です。',
        meaning: 'Sup hari ini rasanya agak hambar/tipis.',
      },
    ],
  },
  {
    id: 'ext-31',
    kana: 'ふとい',
    kanji: '太い',
    meaning: 'Tebal (garis/batang) / Gemuk',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'ふとい ペン **で** じゅうしょ **を** かいて ください。',
        meaning: 'Tolong tulis alamat dengan pena yang tebal.',
      },
      {
        jpKana: 'あの き **は** みき **が** とても ふとい です。',
        meaning: 'Pohon itu batangnya sangat tebal/besar.',
      },
      {
        jpKana: 'ほそい みち **より** ふとい みち **の** ほう **が** あんぜん です。',
        meaning: 'Jalan yang lebar lebih aman daripada jalan yang sempit.',
      },
    ],
  },
  {
    id: 'ext-32',
    kana: 'ほそい',
    kanji: '細い',
    meaning: 'Tipis / Ramping / Sempit',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'この ほそい えんぴつ **は** かきやすい です。',
        meaning: 'Pensil yang ramping ini mudah dipakai menulis.',
      },
      {
        jpKana: 'えき **の** うしろ **に** ほそい みち **が** あります。',
        meaning: 'Di belakang stasiun ada jalan kecil/sempit.',
      },
      {
        jpKana: 'この ながい いと **は** とても ほそい です。',
        meaning: 'Benang panjang ini sangat halus/tipis.',
      },
    ],
  },
  {
    id: 'ext-33',
    kana: 'きたない',
    kanji: '汚い',
    meaning: 'Kotor',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'くつ **が** きたない です **から**、げんかん **で** あらいます。',
        meaning: 'Karena sepatunya kotor, saya mencucinya di teras masuk.',
      },
      {
        jpKana: 'そうじ **を** しません でした **から**、へや **が** きたない です。',
        meaning: 'Karena belum dibersihkan, kamarnya kotor.',
      },
      {
        jpKana: 'きたない て **で** たべもの **を** さわらないで ください。',
        meaning: 'Jangan menyentuh makanan dengan tangan kotor.',
      },
    ],
  },
  {
    id: 'ext-34',
    kana: 'うるさい',
    meaning: 'Berisik / Cerewet',
    partOfSpeech: 'Kata Sifat -i',
    examples: [
      {
        jpKana: 'くるま **の** おと **が** うるさい です **から**、まど **を** しめます。',
        meaning: 'Karena suara mobil berisik, saya menutup jendela.',
      },
      {
        jpKana: 'としょかん **の** なか **で** うるさく しないで ください。',
        meaning: 'Tolong jangan berisik di dalam perpustakaan.',
      },
      {
        jpKana: 'きのう **の** よる **は** そと **が** とても うるさかった です。',
        meaning: 'Tadi malam di luar sangat berisik.',
      },
    ],
  },
  {
    id: 'ext-35',
    kana: 'おとな',
    kanji: '大人',
    meaning: 'Orang dewasa',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'おとな **の** きっぷ **は** せんえん です。',
        meaning: 'Tiket untuk orang dewasa harganya 1.000 yen.',
      },
      {
        jpKana: 'おとな **も** こども **も** いっしょ **に** たのしめます。',
        meaning: 'Baik orang dewasa maupun anak-anak bisa menikmati bersama.',
      },
      {
        jpKana: 'おとうと **は** もう おとな **に** なりました。',
        meaning: 'Adik laki-laki saya sudah menjadi orang dewasa.',
      },
    ],
  },
  {
    id: 'ext-36',
    kana: 'あかちゃん',
    kanji: '赤ちゃん',
    meaning: 'Bayi',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あね **の** うち **に** かわいい あかちゃん **が** うまれました。',
        meaning: 'Di rumah kakak perempuan saya lahir bayi yang lucu.',
      },
      {
        jpKana: 'あかちゃん **が** ねています **から**、しずか **に** して ください。',
        meaning: 'Karena bayi sedang tidur, tolong tenang ya.',
      },
      {
        jpKana: 'あかちゃん **は** まいにち ぎゅうにゅう **を** のみます。',
        meaning: 'Bayi itu minum susu setiap hari.',
      },
    ],
  },
  {
    id: 'ext-37',
    kana: 'おにいさん',
    kanji: 'お兄さん',
    meaning: 'Kakak laki-laki (orang lain / sapaan)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'やまださん **の** おにいさん **は** いしゃ です。',
        meaning: 'Kakak laki-laki Saudara Yamada adalah dokter.',
      },
      {
        jpKana: 'おにいさん **は** どこ **で** はたらいています **か**。',
        meaning: 'Kakak laki-laki Anda bekerja di mana?',
      },
      {
        jpKana: 'おにいさん **と** いっしょ **に** サッカー **を** します **か**。',
        meaning: 'Apakah Anda bermain sepak bola bersama kakak laki-laki?',
      },
    ],
  },
  {
    id: 'ext-38',
    kana: 'おねえさん',
    kanji: 'お姉さん',
    meaning: 'Kakak perempuan (orang lain / sapaan)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'おねえさん **は** もう けっこんしています **か**。',
        meaning: 'Apakah kakak perempuan Anda sudah menikah?',
      },
      {
        jpKana: 'カリナさん **の** おねえさん **は** とても きれい です。',
        meaning: 'Kakak perempuan Saudari Karina sangat cantik.',
      },
      {
        jpKana: 'おねえさん **に** にほんご **を** ならいました。',
        meaning: 'Saya belajar bahasa Jepang dari kakak perempuan.',
      },
    ],
  },
  {
    id: 'ext-39',
    kana: 'ひるごはん',
    kanji: '昼ご飯',
    meaning: 'Makan siang',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'じゅうにじ **に** しょくどう **で** ひるごはん **を** たべます。',
        meaning: 'Jam 12 saya makan siang di kantin.',
      },
      {
        jpKana: 'きょう **の** ひるごはん **は** なん です **か**。',
        meaning: 'Makan siang hari ini apa?',
      },
      {
        jpKana: 'ともだち **と** レストラン **で** ひるごはん **を** たべました。',
        meaning: 'Saya makan siang bersama teman di restoran.',
      },
    ],
  },
  {
    id: 'ext-40',
    kana: 'ぶたにく',
    kanji: '豚肉',
    meaning: 'Daging babi',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'わたし **は** ぶたにく **を** たべません。',
        meaning: 'Saya tidak makan daging babi.',
      },
      {
        jpKana: 'この りょうり **に** ぶたにく **が** はいっています **か**。',
        meaning: 'Apakah masakan ini mengandung daging babi?',
      },
      {
        jpKana: 'ぶたにく **じゃなく** て、とりにく **を** えらびました。',
        meaning: 'Saya memilih daging ayam, bukan daging babi.',
      },
    ],
  },
  {
    id: 'ext-41',
    kana: 'ぎゅうにく',
    kanji: '牛肉',
    meaning: 'Daging sapi',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'きょう **は** ぎゅうにく **と** やさい **を** かいました。',
        meaning: 'Hari ini saya membeli daging sapi dan sayuran.',
      },
      {
        jpKana: 'ぎゅうにく **の** カレー **は** とても おいしい です。',
        meaning: 'Kari daging sapi sangat lezat.',
      },
      {
        jpKana: 'スーパー **で** あたらしい ぎゅうにく **を** うっています。',
        meaning: 'Di supermarket menjual daging sapi segar.',
      },
    ],
  },
  {
    id: 'ext-42',
    kana: 'とりにく',
    kanji: '鶏肉',
    meaning: 'Daging ayam',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'わたし **は** ぎゅうにく **より** とりにく **が** すき です。',
        meaning: 'Saya lebih suka daging ayam daripada daging sapi.',
      },
      {
        jpKana: 'だいどころ **で** とりにく **を** やいています。',
        meaning: 'Sedang memanggang daging ayam di dapur.',
      },
      {
        jpKana: 'ひるごはん **に** とりにく **の** べんとう **を** たべました。',
        meaning: 'Untuk makan siang saya makan bekal daging ayam.',
      },
    ],
  },
  {
    id: 'ext-43',
    kana: 'チーズ',
    meaning: 'Keju',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'パン **に** チーズ **を** のせて たべます。',
        meaning: 'Makan roti dengan meletakkan keju di atasnya.',
      },
      {
        jpKana: 'れいぞうこ **の** なか **に** チーズ **が** あります。',
        meaning: 'Di dalam kulkas ada keju.',
      },
      {
        jpKana: 'この サンドイッチ **は** チーズ **が** たくさん はいっています。',
        meaning: 'Sandwich ini berisi banyak keju.',
      },
    ],
  },
  {
    id: 'ext-44',
    kana: 'バター',
    meaning: 'Mentega',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あつい パン **に** バター **を** ぬります。',
        meaning: 'Mengoleskan mentega ke roti yang hangat.',
      },
      {
        jpKana: 'ケーキ **を** つくる ため **に** バター **を** かいました。',
        meaning: 'Saya membeli mentega untuk membuat kue.',
      },
      {
        jpKana: 'バター **と** さとう **を** まぜて ください。',
        meaning: 'Tolong campurkan mentega dan gula.',
      },
    ],
  },
  {
    id: 'ext-45',
    kana: 'コップ',
    meaning: 'Gelas / Cangkir',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'コップ **に** つめたい みず **を** いれます。',
        meaning: 'Memasukkan air dingin ke dalam gelas.',
      },
      {
        jpKana: 'テーブル **の** うえ **に** コップ **が** よっつ あります。',
        meaning: 'Di atas meja ada empat buah gelas.',
      },
      {
        jpKana: 'ガラス **の** コップ **を** あらって ください。',
        meaning: 'Tolong cuci gelas kaca itu.',
      },
    ],
  },
  {
    id: 'ext-46',
    kana: 'おさら',
    kanji: 'お皿',
    meaning: 'Piring',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'しろい おさら **に** りょうり **を** ならべます。',
        meaning: 'Menata masakan di piring putih.',
      },
      {
        jpKana: 'ばんごはん **の** あと **で** おさら **を** あらいます。',
        meaning: 'Setelah makan malam mencuci piring.',
      },
      {
        jpKana: 'おおきい おさら **を** まいまい ください。',
        meaning: 'Tolong ambilkan piring besar dua buah.',
      },
    ],
  },
  {
    id: 'ext-47',
    kana: 'ちゃわん',
    kanji: '茶碗',
    meaning: 'Mangkuk nasi',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ちゃわん **に** あたたかい ごはん **を** いれます。',
        meaning: 'Memasukkan nasi hangat ke dalam mangkuk nasi.',
      },
      {
        jpKana: 'この ちゃわん **は** かるくて もちやすい です。',
        meaning: 'Mangkuk nasi ini ringan dan mudah dipegang.',
      },
      {
        jpKana: 'きょうと **で** きれい **な** ちゃわん **を** かいました。',
        meaning: 'Saya membeli mangkuk cantik di Kyoto.',
      },
    ],
  },
  {
    id: 'ext-48',
    kana: 'くつした',
    kanji: '靴下',
    meaning: 'Kaus kaki',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あさ しろい くつした **を** はきます。',
        meaning: 'Pagi hari memakai kaus kaki putih.',
      },
      {
        jpKana: 'この くつした **は** とても あたたかい です。',
        meaning: 'Kaus kaki ini sangat hangat.',
      },
      {
        jpKana: 'デパート **で** あたらしい くつした **を** さんぞく かいました。',
        meaning: 'Saya membeli tiga pasang kaus kaki baru di toserba.',
      },
    ],
  },
  {
    id: 'ext-49',
    kana: 'ハンカチ',
    meaning: 'Sapu tangan',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ポケット **の** なか **に** ハンカチ **を** いれています。',
        meaning: 'Saya menaruh sapu tangan di dalam saku.',
      },
      {
        jpKana: 'て **を** あらって **から**、ハンカチ **で** ふきます。',
        meaning: 'Setelah mencuci tangan, saya mengeringkannya dengan sapu tangan.',
      },
      {
        jpKana: 'ともだち **に** きれい **な** ハンカチ **を** もらいました。',
        meaning: 'Saya mendapat sapu tangan cantik dari teman.',
      },
    ],
  },
  {
    id: 'ext-50',
    kana: 'ポケット',
    meaning: 'Saku / Kantong baju/celana',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ポケット **から** かぎ **を** だしました。',
        meaning: 'Saya mengeluarkan kunci dari saku.',
      },
      {
        jpKana: 'きっぷ **を** ポケット **に** いれて ください。',
        meaning: 'Tolong masukkan tiket ke dalam saku.',
      },
      {
        jpKana: 'この ズボン **には** ポケット **が** よっつ あります。',
        meaning: 'Celana ini memiliki empat saku.',
      },
    ],
  },
  {
    id: 'ext-51',
    kana: 'きっぷ',
    kanji: '切符',
    meaning: 'Tiket / Karcis',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'えき **で** でんしゃ **の** きっぷ **を** かいます。',
        meaning: 'Membeli tiket kereta di stasiun.',
      },
      {
        jpKana: 'きょうと **まで** の きっぷ **は** いくら です **か**。',
        meaning: 'Berapa harga tiket sampai Kyoto?',
      },
      {
        jpKana: 'きっぷ **を** なくさないで ください。',
        meaning: 'Tolong jangan sampai menghilangkan tiketnya.',
      },
    ],
  },
  {
    id: 'ext-52',
    kana: 'ほんだな',
    kanji: '本棚',
    meaning: 'Rak buku',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ほんだな **に** じしょ **や** ざっし **が** ならんでいます。',
        meaning: 'Di rak buku berjajar kamus, majalah, dan lainnya.',
      },
      {
        jpKana: 'よんだ ほん **を** ほんだな **に** もどします。',
        meaning: 'Mengembalikan buku yang sudah dibaca ke rak buku.',
      },
      {
        jpKana: 'つくえ **の** となり **に** おおきい ほんだな **が** あります。',
        meaning: 'Di sebelah meja ada rak buku yang besar.',
      },
    ],
  },
  {
    id: 'ext-53',
    kana: 'せんたくき',
    kanji: '洗濯機',
    meaning: 'Mesin cuci',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あたらしい せんたくき **は** おと **が** とても しずか です。',
        meaning: 'Mesin cuci baru suaranya sangat tenang.',
      },
      {
        jpKana: 'にちようび **に** せんたくき **で** ふく **を** あらいます。',
        meaning: 'Hari Minggu mencuci pakaian dengan mesin cuci.',
      },
      {
        jpKana: 'おふろ **の** となり **に** せんたくき **が** あります。',
        meaning: 'Di sebelah kamar mandi ada mesin cuci.',
      },
    ],
  },
  {
    id: 'ext-54',
    kana: 'まど',
    kanji: '窓',
    meaning: 'Jendela',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あつい です **から**、まど **を** あけて も いい です **か**。',
        meaning: 'Karena panas, bolehkah saya membuka jendela?',
      },
      {
        jpKana: 'まど **の** そば **に** つくえ **を** おきました。',
        meaning: 'Saya meletakkan meja di dekat jendela.',
      },
      {
        jpKana: 'ねる まえ **に** まど **を** しめて ください。',
        meaning: 'Sebelum tidur tolong tutup jendela.',
      },
    ],
  },
  {
    id: 'ext-55',
    kana: 'ドア',
    meaning: 'Pintu',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ドア **を** しめて ください。',
        meaning: 'Tolong tutup pintunya.',
      },
      {
        jpKana: 'へや **から** でる とき、ドア **の** かぎ **を** かけます。',
        meaning: 'Saat keluar dari kamar, saya mengunci pintu.',
      },
      {
        jpKana: 'この ドア **は** じどう **で** あきます。',
        meaning: 'Pintu ini terbuka secara otomatis.',
      },
    ],
  },
  {
    id: 'ext-56',
    kana: 'おととし',
    meaning: 'Dua tahun yang lalu',
    partOfSpeech: 'Kata Keterangan',
    examples: [
      {
        jpKana: 'おととし にほん **へ** きました。',
        meaning: 'Saya datang ke Jepang dua tahun yang lalu.',
      },
      {
        jpKana: 'おととし **の** なつ **に** ふじさん **へ** のぼりました。',
        meaning: 'Musim panas dua tahun lalu saya mendaki Gunung Fuji.',
      },
      {
        jpKana: 'おととし **から** にほんご **を** べんきょうしています。',
        meaning: 'Saya belajar bahasa Jepang sejak dua tahun yang lalu.',
      },
    ],
  },
  {
    id: 'ext-57',
    kana: 'まいしゅう',
    kanji: '毎週',
    meaning: 'Setiap minggu',
    partOfSpeech: 'Kata Keterangan',
    examples: [
      {
        jpKana: 'まいしゅう どようび **に** としょかん **へ** いきます。',
        meaning: 'Setiap hari Sabtu saya pergi ke perpustakaan.',
      },
      {
        jpKana: 'まいしゅう にちようび **は** かぞく **に** でんわ **を** かけます。',
        meaning: 'Setiap hari Minggu saya menelepon keluarga.',
      },
      {
        jpKana: 'まいしゅう きんようび **に** かんじ **の** テスト **が** あります。',
        meaning: 'Setiap hari Jumat ada tes kanji.',
      },
    ],
  },
  {
    id: 'ext-58',
    kana: 'まいつき',
    kanji: '毎月',
    meaning: 'Setiap bulan',
    partOfSpeech: 'Kata Keterangan',
    examples: [
      {
        jpKana: 'まいつき にじゅうごにち **に** きゅうりょう **を** もらいます。',
        meaning: 'Setiap bulan tanggal 25 menerima gaji.',
      },
      {
        jpKana: 'まいつき あたらしい ほん **を** にさつ よみます。',
        meaning: 'Setiap bulan saya membaca dua buku baru.',
      },
      {
        jpKana: 'まいつき いっかい ともだち **と** あいます。',
        meaning: 'Setiap bulan saya bertemu teman satu kali.',
      },
    ],
  },
  {
    id: 'ext-59',
    kana: 'まいとし',
    kanji: '毎年',
    meaning: 'Setiap tahun',
    partOfSpeech: 'Kata Keterangan',
    examples: [
      {
        jpKana: 'まいとし はちがつ **に** くに **へ** かえります。',
        meaning: 'Setiap tahun bulan Agustus saya pulang ke negara asal.',
      },
      {
        jpKana: 'まいとし はる **は** とても あたたかい です。',
        meaning: 'Setiap tahun musim semi sangat hangat.',
      },
      {
        jpKana: 'まいとし たんじょうび **に** ケーキ **を** たべます。',
        meaning: 'Setiap tahun di hari ulang tahun saya makan kue.',
      },
    ],
  },
  {
    id: 'ext-60',
    kana: 'せんげつ',
    kanji: '先月',
    meaning: 'Bulan lalu',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'せんげつ あたらしい パソコン **を** かいました。',
        meaning: 'Bulan lalu saya membeli komputer baru.',
      },
      {
        jpKana: 'せんげつ **の** にじゅうにち **に** とうきょう **へ** いきました。',
        meaning: 'Bulan lalu tanggal 20 saya pergi ke Tokyo.',
      },
      {
        jpKana: 'せんげつ **は** まいにち とても いそがしかった です。',
        meaning: 'Bulan lalu setiap hari sangat sibuk.',
      },
    ],
  },
  {
    id: 'ext-61',
    kana: 'らいげつ',
    kanji: '来月',
    meaning: 'Bulan depan',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'らいげつ **から** あたらしい かいしゃ **で** はたらきます。',
        meaning: 'Mulai bulan depan saya bekerja di perusahaan baru.',
      },
      {
        jpKana: 'らいげつ **の** はじめ **に** しけん **が** あります。',
        meaning: 'Pada awal bulan depan ada ujian.',
      },
      {
        jpKana: 'らいげつ ともだち **と** りょこう **に** いきます。',
        meaning: 'Bulan depan saya pergi berwisata bersama teman.',
      },
    ],
  },
  {
    id: 'ext-62',
    kana: 'らいねん',
    kanji: '来年',
    meaning: 'Tahun depan',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'らいねん **の** しがつ **に** だいがく **を** そつぎょうします。',
        meaning: 'Bulan April tahun depan saya lulus universitas.',
      },
      {
        jpKana: 'らいねん もっといい しごと **を** したい です。',
        meaning: 'Tahun depan saya ingin melakukan pekerjaan yang lebih baik.',
      },
      {
        jpKana: 'らいねん **は** にほん **へ** りょこうします。',
        meaning: 'Tahun depan saya berwisata ke Jepang.',
      },
    ],
  },
  {
    id: 'ext-63',
    kana: 'ゆうべ',
    meaning: 'Tadi malam / Semalam',
    partOfSpeech: 'Kata Keterangan',
    examples: [
      {
        jpKana: 'ゆうべ じゅうにじ **に** ねました。',
        meaning: 'Semalam saya tidur pukul 12.',
      },
      {
        jpKana: 'ゆうべ **は** おそく **まで** べんきょうしました。',
        meaning: 'Semalam saya belajar sampai larut.',
      },
      {
        jpKana: 'ゆうべ てんき **が** わるくて、あめ **が** ふりました。',
        meaning: 'Semalam cuacanya buruk dan turun hujan.',
      },
    ],
  },
  {
    id: 'ext-64',
    kana: 'ひるやすみ',
    kanji: '昼休み',
    meaning: 'Istirahat siang',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ひるやすみ **は** じゅうにじ **から** いちじ **まで** です。',
        meaning: 'Istirahat siang adalah dari jam 12 sampai jam 1.',
      },
      {
        jpKana: 'ひるやすみ **に** こうえん **を** さんぽします。',
        meaning: 'Saat istirahat siang saya jalan-jalan di taman.',
      },
      {
        jpKana: 'ひるやすみ **に** ともだち **と** コーヒー **を** のみました。',
        meaning: 'Saat istirahat siang saya minum kopi bersama teman.',
      },
    ],
  },
  {
    id: 'ext-65',
    kana: 'しゅくだい',
    kanji: '宿題',
    meaning: 'Pekerjaan rumah (PR)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'うち **へ** かえって **から**、しゅくだい **を** します。',
        meaning: 'Setelah pulang ke rumah, saya mengerjakan PR.',
      },
      {
        jpKana: 'きょう **の** しゅくだい **は** とても おおい です。',
        meaning: 'PR hari ini sangat banyak.',
      },
      {
        jpKana: 'もう しゅくだい **を** おわりました **か**。',
        meaning: 'Apakah PR-nya sudah selesai?',
      },
    ],
  },
  {
    id: 'ext-66',
    kana: 'テスト',
    meaning: 'Tes / Ujian',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あした にほんご **の** テスト **が** あります。',
        meaning: 'Besok ada tes bahasa Jepang.',
      },
      {
        jpKana: 'テスト **の** けっか **が** とても よかった です。',
        meaning: 'Hasil tesnya sangat bagus.',
      },
      {
        jpKana: 'テスト **の** まえ **に** よく ふくしゅうします。',
        meaning: 'Sebelum tes saya mengulang pelajaran dengan baik.',
      },
    ],
  },
  {
    id: 'ext-67',
    kana: 'じゅぎょう',
    kanji: '授業',
    meaning: 'Pelajaran / Jam kuliah',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'ごぜん **の** じゅぎょう **は** くじ **に** はじまります。',
        meaning: 'Pelajaran pagi dimulai pukul 9.',
      },
      {
        jpKana: 'きょう **の** じゅぎょう **は** とても おもしろかった です。',
        meaning: 'Pelajaran hari ini sangat menarik.',
      },
      {
        jpKana: 'じゅぎょう **が** おわって **から**、としょかん **へ** いきます。',
        meaning: 'Setelah pelajaran selesai, saya pergi ke perpustakaan.',
      },
    ],
  },
  {
    id: 'ext-68',
    kana: 'きょうかしょ',
    kanji: '教科書',
    meaning: 'Buku pelajaran / Buku paket',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'きょうかしょ **の** さんじゅうページ **を** あけて ください。',
        meaning: 'Tolong buka buku pelajaran halaman 30.',
      },
      {
        jpKana: 'かばん **の** なか **に** きょうかしょ **を** いれました。',
        meaning: 'Saya memasukkan buku pelajaran ke dalam tas.',
      },
      {
        jpKana: 'きょうかしょ **を** よんで から、もんだい **を** ときます。',
        meaning: 'Setelah membaca buku pelajaran, saya mengerjakan soal.',
      },
    ],
  },
  {
    id: 'ext-69',
    kana: 'けしゴム',
    kanji: '消しゴム',
    meaning: 'Penghapus karet',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'すみません、けしゴム **を** かして ください。',
        meaning: 'Permisi, tolong pinjamkan penghapusnya.',
      },
      {
        jpKana: 'えんぴつ **で** かいて、けしゴム **で** けします。',
        meaning: 'Menulis dengan pensil, lalu menghapus dengan penghapus.',
      },
      {
        jpKana: 'つくえ **の** した **に** けしゴム **が** おちました。',
        meaning: 'Penghapus terjatuh di bawah meja.',
      },
    ],
  },
  {
    id: 'ext-70',
    kana: 'カレンダー',
    meaning: 'Kalender',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'かべ **に** あたらしい カレンダー **を** かけました。',
        meaning: 'Saya menggantung kalender baru di dinding.',
      },
      {
        jpKana: 'カレンダー **を** みて、やすみ **の** ひ **を** かくにんします。',
        meaning: 'Melihat kalender untuk mengecek hari libur.',
      },
      {
        jpKana: 'つくえ **の** うえ **に** ちいさい カレンダー **が** あります。',
        meaning: 'Di atas meja ada kalender kecil.',
      },
    ],
  },
  {
    id: 'ext-71',
    kana: 'カーテン',
    meaning: 'Tirai / Gorden',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あさ おきて、へや **の** カーテン **を** あけます。',
        meaning: 'Pagi hari bangun tidur lalu membuka tirai kamar.',
      },
      {
        jpKana: 'この しろい カーテン **は** とても さわやか です。',
        meaning: 'Tirai putih ini terasa sangat segar.',
      },
      {
        jpKana: 'よる **は** まど **の** カーテン **を** しめます。',
        meaning: 'Malam hari menutup tirai jendela.',
      },
    ],
  },
  {
    id: 'ext-72',
    kana: 'だいどころ',
    kanji: '台所',
    meaning: 'Dapur',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'はは **は** だいどころ **で** ばんごはん **を** つくっています。',
        meaning: 'Ibu sedang membuat makan malam di dapur.',
      },
      {
        jpKana: 'うち **の** だいどころ **は** ひろくて つかいやすい です。',
        meaning: 'Dapur di rumah saya luas dan mudah digunakan.',
      },
      {
        jpKana: 'だいどころ **に** れいぞうこ **と** レンジ **が** あります。',
        meaning: 'Di dapur ada kulkas dan microwave.',
      },
    ],
  },
  {
    id: 'ext-73',
    kana: 'げんかん',
    kanji: '玄関',
    meaning: 'Pintu masuk rumah (teras masuk)',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'にほん **の** うち **では**、げんかん **で** くつ **を** ぬぎます。',
        meaning: 'Di rumah Jepang, melepas sepatu di pintu masuk (genkan).',
      },
      {
        jpKana: 'げんかん **の** まえ **に** きれい **な** はな **を** おきました。',
        meaning: 'Saya meletakkan bunga cantik di depan pintu masuk.',
      },
      {
        jpKana: 'げんかん **の** ドア **の** かぎ **を** かけて ください。',
        meaning: 'Tolong kunci pintu masuknya.',
      },
    ],
  },
  {
    id: 'ext-74',
    kana: 'ろうか',
    kanji: '廊下',
    meaning: 'Lorong / Koridor',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'がっこう **の** ろうか **を** しずか **に** あるいて ください。',
        meaning: 'Tolong berjalan dengan tenang di lorong sekolah.',
      },
      {
        jpKana: 'ろうか **の** でんき **が** ついています。',
        meaning: 'Lampu di lorong sedang menyala.',
      },
      {
        jpKana: 'ろうか **の** いちばん おく **に** かいぎしつ **が** あります。',
        meaning: 'Di paling ujung lorong ada ruang rapat.',
      },
    ],
  },
  {
    id: 'ext-75',
    kana: 'りっぱ',
    kanji: '立派',
    meaning: 'Megah / Luar biasa / Terpuji',
    partOfSpeech: 'Kata Sifat -na',
    examples: [
      {
        jpKana: 'とうきょうえき **は** とても りっぱ **な** たてもの です。',
        meaning: 'Stasiun Tokyo adalah bangunan yang sangat megah.',
      },
      {
        jpKana: 'おにいさん **は** りっぱ **な** エンジニア **に** なりました。',
        meaning: 'Kakak laki-laki saya menjadi insinyur yang hebat.',
      },
      {
        jpKana: 'この こうえん **の** にわ **は** りっぱ です **ね**。',
        meaning: 'Taman di taman kota ini megah sekali ya.',
      },
    ],
  },
  {
    id: 'ext-76',
    kana: 'ゆっくり',
    meaning: 'Pelan-pelan / Santai',
    partOfSpeech: 'Kata Keterangan',
    examples: [
      {
        jpKana: 'すみません、もうすこし ゆっくり はなして ください。',
        meaning: 'Permisi, tolong bicara sedikit lebih pelan.',
      },
      {
        jpKana: 'にちようび **は** うち **で** ゆっくり やすみます。',
        meaning: 'Hari Minggu saya beristirahat dengan santai di rumah.',
      },
      {
        jpKana: 'じかん **が** あります **から**、ゆっくり たべて ください。',
        meaning: 'Karena ada waktu, silakan makan pelan-pelan.',
      },
    ],
  },
  {
    id: 'ext-77',
    kana: 'だいじょうぶ',
    kanji: '大丈夫',
    meaning: 'Tidak apa-apa / Baik-baik saja',
    partOfSpeech: 'Kata Sifat -na',
    examples: [
      {
        jpKana: 'すこし あめ **が** ふっていますが、かさ **が** あります **から** だいじょうぶ です。',
        meaning: 'Sedikit turun hujan, tapi karena ada payung jadi tidak apa-apa.',
      },
      {
        jpKana: 'あした **の** かいぎ **の** じゅんび **は** だいじょうぶ です **か**。',
        meaning: 'Apakah persiapan rapat besok sudah aman/beres?',
      },
      {
        jpKana: 'しんぱい しないで ください。きっと だいじょうぶ です **よ**。',
        meaning: 'Jangan khawatir. Pasti baik-baik saja lho.',
      },
    ],
  },
  {
    id: 'ext-78',
    kana: 'ざんねん',
    kanji: '残念',
    meaning: 'Sayang sekali / Disayangkan',
    partOfSpeech: 'Kata Sifat -na',
    examples: [
      {
        jpKana: 'あした ともだち **と** あえません。とても ざんねん です。',
        meaning: 'Besok tidak bisa bertemu teman. Sayang sekali.',
      },
      {
        jpKana: 'しあい **に** まけて、ざんねん でした。',
        meaning: 'Kalah di pertandingan, sayang sekali.',
      },
      {
        jpKana: 'ざんねん です **が**、きょう **は** いそがしい です。',
        meaning: 'Sayang sekali, hari ini saya sibuk.',
      },
    ],
  },
  {
    id: 'ext-79',
    kana: 'ふくろ',
    kanji: '袋',
    meaning: 'Kantong / Tas plastik atau kertas',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'コンビニ **で** 「ふくろ **は** いります **か**」 **と** きかれました。',
        meaning: 'Di minimarket saya ditanya "Apakah butuh kantong?".',
      },
      {
        jpKana: 'りんご **を** かみ **の** ふくろ **に** いれました。',
        meaning: 'Saya memasukkan apel ke dalam kantong kertas.',
      },
      {
        jpKana: 'マイバッグ **が** あります **から**、ふくろ **は** いりません。',
        meaning: 'Karena saya bawa tas belanja sendiri, tidak perlu kantong.',
      },
    ],
  },
  {
    id: 'ext-80',
    kana: 'さいふ',
    kanji: '財布',
    meaning: 'Dompet',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'かばん **の** なか **に** さいふ **を** いれています。',
        meaning: 'Saya menaruh dompet di dalam tas.',
      },
      {
        jpKana: 'くろい さいふ **が** おちて いました。',
        meaning: 'Ada dompet hitam yang terjatuh.',
      },
      {
        jpKana: 'おとうさん **に** あたらしい さいふ **を** もらいました。',
        meaning: 'Saya mendapat dompet baru dari ayah.',
      },
    ],
  },
  {
    id: 'ext-81',
    kana: 'たてもの',
    kanji: '建物',
    meaning: 'Bangunan / Gedung',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'あの たかい たてもの **は** なん です **か**。',
        meaning: 'Gedung tinggi itu apa?',
      },
      {
        jpKana: 'この まち **には** あたらしい たてもの **が** おおい です。',
        meaning: 'Di kota ini ada banyak bangunan baru.',
      },
      {
        jpKana: 'えき **の** まえ **に** しろい たてもの **が** あります。',
        meaning: 'Di depan stasiun ada bangunan berwarna putih.',
      },
    ],
  },
  {
    id: 'ext-82',
    kana: 'コンビニ',
    meaning: 'Minimarket / Toko 24 jam',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'うち **の** ちかく **に** コンビニ **が** あります。',
        meaning: 'Di dekat rumah saya ada minimarket.',
      },
      {
        jpKana: 'コンビニ **で** おべんとう **と** おちゃ **を** かいました。',
        meaning: 'Saya membeli bento dan teh di minimarket.',
      },
      {
        jpKana: 'コンビニ **は** にじゅうよじかん あいています。',
        meaning: 'Minimarket buka selama 24 jam.',
      },
    ],
  },
  {
    id: 'ext-83',
    kana: 'くうこう',
    kanji: '空港',
    meaning: 'Bandara',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'バス **で** くうこう **へ** いきます。',
        meaning: 'Saya pergi ke bandara naik bus.',
      },
      {
        jpKana: 'くうこう **で** ともだち **を** むかえ **に** いきます。',
        meaning: 'Saya pergi menjemput teman di bandara.',
      },
      {
        jpKana: 'くうこう **の** ロビー **で** コーヒー **を** のみました。',
        meaning: 'Saya minum kopi di lobi bandara.',
      },
    ],
  },
  {
    id: 'ext-84',
    kana: 'ホテル',
    meaning: 'Hotel',
    partOfSpeech: 'Kata Benda',
    examples: [
      {
        jpKana: 'えき **の** そば **の** ホテル **に** とまります。',
        meaning: 'Saya menginap di hotel dekat stasiun.',
      },
      {
        jpKana: 'この ホテル **は** へや **が** ひろくて きれい です。',
        meaning: 'Hotel ini kamarnya luas dan bersih.',
      },
      {
        jpKana: 'きょうと **の** ホテル **を** よやくしました。',
        meaning: 'Saya sudah memesan hotel di Kyoto.',
      },
    ],
  },
];
