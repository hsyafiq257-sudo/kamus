import { ChapterData } from '@/src/types/learning';

export const CHAPTERS_1_TO_13: ChapterData[] = [
  {
    chapter: 1,
    title: 'Perkenalan Diri & Identitas',
    topic: 'Pola kalimat dasar dengan は, です, dan も',
    grammar: [
      {
        id: 'b1-g1',
        pattern: 'Kata Benda 1 **は** Kata Benda 2 **です**',
        explanation:
          'Partikel **は** (dibaca "wa") menandai topik kalimat. **です** di akhir kalimat menyatakan bentuk sopan dan positif ("adalah").',
        examples: [
          {
            jpKana: 'わたし **は** マイク・ミラー **です**。',
            meaning: 'Saya adalah Mike Miller.',
          },
          {
            jpKana: 'サントスさん **は** かいしゃいん **です**。',
            meaning: 'Saudara Santos adalah karyawan perusahaan.',
          },
        ],
      },
      {
        id: 'b1-g2',
        pattern: 'Kata Benda 1 **は** Kata Benda 2 **じゃ ありません**',
        explanation:
          '**じゃ ありません** (atau **では ありません** dalam situasi formal) adalah bentuk negatif dari **です** ("bukan").',
        examples: [
          {
            jpKana: 'わたし **は** せんせい **じゃ ありません**。',
            meaning: 'Saya bukan guru.',
          },
          {
            jpKana: 'ミラーさん **は** いしゃ **では ありません**。',
            meaning: 'Saudara Miller bukan dokter.',
          },
        ],
      },
      {
        id: 'b1-g3',
        pattern: 'Kalimat **か** / Kata Benda **も** / Kata Benda 1 **の** Kata Benda 2',
        explanation:
          'Partikel **か** di akhir kalimat membentuk kalimat tanya. **も** berarti "juga" (menggantikan **は**). **の** menghubungkan dua kata benda (kepemilikan atau afiliasi).',
        examples: [
          {
            jpKana: 'あなた **は** がくせい **です** **か**。',
            meaning: 'Apakah Anda seorang mahasiswa?',
          },
          {
            jpKana: 'グプタさん **も** エンジニア **です**。',
            meaning: 'Saudara Gupta juga seorang insinyur.',
          },
          {
            jpKana: 'わたし **は** IMC **の** しゃいん **です**。',
            meaning: 'Saya adalah karyawan perusahaan IMC.',
          },
        ],
      },
    ],
    kaiwaTitle: 'はじめまして (Salam Kenal)',
    kaiwaLines: [
      {
        speaker: 'サトウ',
        jpKana: 'おはようございます。',
        meaning: 'Selamat pagi.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'おはようございます。はじめまして。わたし **は** マイク・ミラー **です**。アメリカ **から** きました。どうぞ よろしく おねがいします。',
        meaning: 'Selamat pagi. Salam kenal. Saya Mike Miller. Saya datang dari Amerika. Mohon bantuannya.',
      },
      {
        speaker: 'サトウ',
        jpKana: 'さとう **です**。こちら **こそ** よろしく おねがいします。ミラーさん **は** かいしゃいん **です** **か**。',
        meaning: 'Saya Sato. Sebaliknya, mohon bantuannya juga. Apakah Saudara Miller karyawan perusahaan?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'はい、IMC **の** しゃいん **です**。さとうさん **も** かいしゃいん **です** **か**。',
        meaning: 'Ya, saya karyawan IMC. Apakah Saudari Sato juga karyawan perusahaan?',
      },
      {
        speaker: 'サトウ',
        jpKana: 'いいえ、わたし **は** ぎんこういん **です**。',
        meaning: 'Bukan, saya adalah pegawai bank.',
      },
    ],
  },
  {
    chapter: 2,
    title: 'Kata Tunjuk Benda & Kepemilikan',
    topic: 'これ・それ・あれ, この・その・あの, dan partikel の',
    grammar: [
      {
        id: 'b2-g1',
        pattern: 'これ / それ / あれ **は** Kata Benda **です**',
        explanation:
          '**これ** (ini, dekat pembicara), **それ** (itu, dekat lawan bicara), **あれ** (itu jauh dari keduanya). Digunakan berdiri sendiri sebagai kata benda.',
        examples: [
          {
            jpKana: 'これ **は** じしょ **です**。',
            meaning: 'Ini adalah kamus.',
          },
          {
            jpKana: 'それ **は** なん **です** **か**。',
            meaning: 'Itu apa?',
          },
        ],
      },
      {
        id: 'b2-g2',
        pattern: 'この / その / あの Kata Benda **は** ... **です**',
        explanation:
          '**この**, **その**, **あの** selalu diikuti langsung oleh kata benda untuk menerangkan benda tersebut secara spesifik.',
        examples: [
          {
            jpKana: 'この ほん **は** わたし **の** **です**。',
            meaning: 'Buku ini milik saya.',
          },
          {
            jpKana: 'あの かさ **は** だれ **の** **です** **か**。',
            meaning: 'Payung itu milik siapa?',
          },
        ],
      },
      {
        id: 'b2-g3',
        pattern: 'Kata Benda 1 **の** Kata Benda 2 (Kepemilikan / Isi)',
        explanation:
          'Partikel **の** menyatakan kepemilikan (milik siapa) maupun topik/isi dari suatu benda (seperti buku tentang bahasa Jepang).',
        examples: [
          {
            jpKana: 'これ **は** にほんご **の** ほん **です**。',
            meaning: 'Ini adalah buku bahasa Jepang.',
          },
          {
            jpKana: 'それ **は** わたし **の** かぎ **じゃ ありません**。',
            meaning: 'Itu bukan kunci saya.',
          },
        ],
      },
    ],
    kaiwaTitle: 'ほんの きもちです (Sekadar Tanda Terima Kasih)',
    kaiwaLines: [
      {
        speaker: 'ミラー',
        jpKana: 'あのう、これ、ほん **の** きもち **です**。どうぞ。',
        meaning: 'Permisi, ini sekadar tanda perkenalan dari saya. Silakan.',
      },
      {
        speaker: 'やまだ',
        jpKana: 'えっ、なん **です** **か**。',
        meaning: 'Eh, apa ini?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'コーヒー **です**。どうぞ。',
        meaning: 'Kopi. Silakan diterima.',
      },
      {
        speaker: 'やまだ',
        jpKana: 'どうも ありがとう ございます。これから おせわ **に** なります。',
        meaning: 'Terima kasih banyak. Mulai sekarang saya mohon kerja samanya.',
      },
    ],
  },
  {
    chapter: 3,
    title: 'Kata Tunjuk Tempat & Lokasi',
    topic: 'ここ・そこ・あそこ, こちら・そちら・あちら, dan harga',
    grammar: [
      {
        id: 'b3-g1',
        pattern: 'ここ / そこ / あそこ **は** Tempat **です**',
        explanation:
          '**ここ** (sini), **そこ** (situ), **あそこ** (sana). Bentuk sopannya adalah **こちら**, **そちら**, **あちら**.',
        examples: [
          {
            jpKana: 'ここ **は** しょくどう **です**。',
            meaning: 'Di sini adalah kantin.',
          },
          {
            jpKana: 'エレベーター **は** あちら **です**。',
            meaning: 'Lift ada di sebelah sana.',
          },
        ],
      },
      {
        id: 'b3-g2',
        pattern: 'Kata Benda **は** Tempat **です**',
        explanation:
          'Menanyakan atau menjelaskan letak suatu tempat atau orang menggunakan partikel topik **は**.',
        examples: [
          {
            jpKana: 'おてあらい **は** どこ **です** **か**。',
            meaning: 'Toilet ada di mana?',
          },
          {
            jpKana: 'やまださん **は** じむしょ **です**。',
            meaning: 'Saudara Yamada ada di kantor.',
          },
        ],
      },
      {
        id: 'b3-g3',
        pattern: 'おいくらか / どこの Kata Benda',
        explanation:
          'Menanyakan asal merek/negara suatu barang dengan **どこ の**, dan menanyakan harga dengan **いくら**.',
        examples: [
          {
            jpKana: 'これ **は** どこ **の** とけい **です** **か**。',
            meaning: 'Ini jam tangan buatan mana?',
          },
          {
            jpKana: 'この ワイン **は** いくら **です** **か**。',
            meaning: 'Anggur ini harganya berapa?',
          },
        ],
      },
    ],
    kaiwaTitle: 'これを ください (Tolong Berikan yang Ini)',
    kaiwaLines: [
      {
        speaker: 'マリア',
        jpKana: 'すみません。ワインうりば **は** どこ **です** **か**。',
        meaning: 'Permisi. Bagian penjualan anggur ada di mana?',
      },
      {
        speaker: 'てんいん',
        jpKana: 'ちか いっかい **です**。あちら **の** エスカレーター **で** どうぞ。',
        meaning: 'Lantai basement 1. Silakan lewat eskalator sebelah sana.',
      },
      {
        speaker: 'マリア',
        jpKana: 'すみません、その ワイン **を** みせて ください。これ **は** いくら **です** **か**。',
        meaning: 'Permisi, tolong perlihatkan anggur itu. Ini harganya berapa?',
      },
      {
        speaker: 'てんいん',
        jpKana: 'にせんごひゃくえん **です**。',
        meaning: '2.500 yen.',
      },
      {
        speaker: 'マリア',
        jpKana: 'じゃあ、これ **を** ください。',
        meaning: 'Kalau begitu, saya beli yang ini.',
      },
    ],
  },
  {
    chapter: 4,
    title: 'Waktu, Hari, dan Kata Kerja Dasar',
    topic: 'Menyebut jam, bentuk ます/ません/ました, dan partikel に・から・まで',
    grammar: [
      {
        id: 'b4-g1',
        pattern: 'いま 〇じ 〇ふん **です**',
        explanation:
          'Menyebutkan waktu saat ini. Gunakan **じ** untuk jam dan **ふん/ぷん** untuk menit.',
        examples: [
          {
            jpKana: 'いま ごぜん くじ はん **です**。',
            meaning: 'Sekarang pukul 9:30 pagi.',
          },
          {
            jpKana: 'とうきょう **は** いま なんじ **です** **か**。',
            meaning: 'Di Tokyo sekarang jam berapa?',
          },
        ],
      },
      {
        id: 'b4-g2',
        pattern: 'Kata Kerja **ます / ません / ました / ませんでした**',
        explanation:
          'Bentuk sopan kata kerja: **ます** (sekarang/akan), **ません** (negatif sekarang/akan), **ました** (lampau), **ませんでした** (negatif lampau).',
        examples: [
          {
            jpKana: 'わたし **は** まいにち はたらき**ます**。',
            meaning: 'Saya bekerja setiap hari.',
          },
          {
            jpKana: 'きのう べんきょう し**ませんでした**。',
            meaning: 'Kemarin saya tidak belajar.',
          },
        ],
      },
      {
        id: 'b4-g3',
        pattern: 'Waktu **に** Kata Kerja / Waktu 1 **から** Waktu 2 **まで**',
        explanation:
          'Partikel **に** menandai waktu spesifik terjadinya aksi (jam, hari). **から** berarti "dari" dan **まで** berarti "sampai".',
        examples: [
          {
            jpKana: 'まいあさ ろくじ **に** おき**ます**。',
            meaning: 'Setiap pagi saya bangun pada jam 6.',
          },
          {
            jpKana: 'ぎんこう **は** くじ **から** さんじ **まで** **です**。',
            meaning: 'Bank buka dari jam 9 sampai jam 3.',
          },
        ],
      },
    ],
    kaiwaTitle: 'なんじから なんじまでですか (Dari Jam Berapa Sampai Jam Berapa?)',
    kaiwaLines: [
      {
        speaker: 'ミラー',
        jpKana: 'すみません。あすかびじゅつかん **の** でんわばんごう **は** なんばん **です** **か**。',
        meaning: 'Permisi. Nomor telepon Museum Asuka berapa?',
      },
      {
        speaker: 'てんいん',
        jpKana: '０７９７ の ３８ の ５４３２ **です**。',
        meaning: '0797-38-5432.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'びじゅつかん **は** なんじ **から** なんじ **まで** **です** **か**。',
        meaning: 'Museumnya buka dari jam berapa sampai jam berapa?',
      },
      {
        speaker: 'てんいん',
        jpKana: 'じゅうじ **から** ごじ **まで** **です**。やすみ **は** げつようび **です**。',
        meaning: 'Dari jam 10 sampai jam 5. Hari liburnya hari Senin.',
      },
    ],
  },
  {
    chapter: 5,
    title: 'Pergi, Datang, Pulang & Transportasi',
    topic: 'Partikel へ (arah), で (alat transportasi), dan と (bersama)',
    grammar: [
      {
        id: 'b5-g1',
        pattern: 'Tempat **へ** いきます / きます / かえります',
        explanation:
          'Partikel **へ** (dibaca "e") menunjukkan arah tujuan untuk kata kerja perpindahan seperti pergi (**いきます**), datang (**きます**), dan pulang (**かえります**).',
        examples: [
          {
            jpKana: 'わたし **は** きょうと **へ** いき**ます**。',
            meaning: 'Saya pergi ke Kyoto.',
          },
          {
            jpKana: 'らいしゅう くに **へ** かえり**ます**。',
            meaning: 'Minggu depan saya pulang ke negara asal.',
          },
        ],
      },
      {
        id: 'b5-g2',
        pattern: 'Kendaraan **で** いきます / きます / かえります',
        explanation:
          'Partikel **で** menandai alat transportasi yang digunakan. Jika berjalan kaki, gunakan **あるいて** tanpa **で**.',
        examples: [
          {
            jpKana: 'しんかんせん **で** とうきょう **へ** いき**ます**。',
            meaning: 'Saya pergi ke Tokyo naik Shinkansen.',
          },
          {
            jpKana: 'えき **から** あるいて かえり**ました**。',
            meaning: 'Saya pulang berjalan kaki dari stasiun.',
          },
        ],
      },
      {
        id: 'b5-g3',
        pattern: 'Orang **と** Kata Kerja / Tanggal **に** Kata Kerja',
        explanation:
          'Partikel **と** berarti "bersama (orang)". Jika sendirian, gunakan **ひとりで** tanpa **と**.',
        examples: [
          {
            jpKana: 'ともだち **と** にほん **へ** き**ました**。',
            meaning: 'Saya datang ke Jepang bersama teman.',
          },
          {
            jpKana: 'たんじょうび **は** しちがつ じゅうごにち **です**。',
            meaning: 'Ulang tahun saya tanggal 15 Juli.',
          },
        ],
      },
    ],
    kaiwaTitle: 'この でんしゃは こうしえんへ いきますか (Apakah Kereta Ini Pergi ke Koshien?)',
    kaiwaLines: [
      {
        speaker: 'サントス',
        jpKana: 'すみません。こうしえん **まで** いくら **です** **か**。',
        meaning: 'Permisi. Sampai Koshien ongkosnya berapa?',
      },
      {
        speaker: 'えきいん',
        jpKana: 'さんびゃくごじゅうえん **です**。',
        meaning: '350 yen.',
      },
      {
        speaker: 'サントス',
        jpKana: 'この でんしゃ **は** こうしえん **へ** いき**ます** **か**。',
        meaning: 'Apakah kereta ini menuju Koshien?',
      },
      {
        speaker: 'えきいん',
        jpKana: 'いいえ。つぎ **の** ふつう **に** のって ください。ごばんせん **です**。',
        meaning: 'Bukan. Silakan naik kereta lokal berikutnya di peron nomor 5.',
      },
    ],
  },
  {
    chapter: 6,
    title: 'Objek Langsung & Tempat Aktivitas',
    topic: 'Partikel を (objek), で (tempat aksi), dan ajakan ませんか / ましょう',
    grammar: [
      {
        id: 'b6-g1',
        pattern: 'Kata Benda **を** Kata Kerja (Transitif)',
        explanation:
          'Partikel **を** (dibaca "o") menandai objek langsung dari suatu kata kerja aktif seperti makan, minum, membaca, membeli.',
        examples: [
          {
            jpKana: 'わたし **は** まいあさ パン **を** たべ**ます**。',
            meaning: 'Setiap pagi saya makan roti.',
          },
          {
            jpKana: 'えき **で** しんぶん **を** かい**ました**。',
            meaning: 'Saya membeli koran di stasiun.',
          },
        ],
      },
      {
        id: 'b6-g2',
        pattern: 'Tempat **で** Kata Kerja',
        explanation:
          'Partikel **で** menandai tempat berlangsungnya suatu aktivitas atau kejadian.',
        examples: [
          {
            jpKana: 'としょかん **で** にほんご **を** べんきょう し**ます**。',
            meaning: 'Saya belajar bahasa Jepang di perpustakaan.',
          },
          {
            jpKana: 'デパート **で** かばん **を** かい**ました**。',
            meaning: 'Saya membeli tas di department store.',
          },
        ],
      },
      {
        id: 'b6-g3',
        pattern: 'Kata Kerja **ませんか** / **ましょう**',
        explanation:
          '**～ませんか** digunakan untuk mengajak lawan bicara dengan sopan ("Maukah...?"). **～ましょう** berarti "Mari / Ayo...".',
        examples: [
          {
            jpKana: 'いっしょに ひるごはん **を** たべ**ませんか**。',
            meaning: 'Maukah makan siang bersama?',
          },
          {
            jpKana: 'ええ、たべ**ましょう**。',
            meaning: 'Ya, mari kita makan.',
          },
        ],
      },
    ],
    kaiwaTitle: 'いっしょに いきませんか (Maukah Pergi Bersama?)',
    kaiwaLines: [
      {
        speaker: 'サトウ',
        jpKana: 'ミラーさん、こんにちは。あした なに **を** し**ます** **か**。',
        meaning: 'Halo Pak Miller. Besok melakukan apa?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'あした **は** おおさかじょう **へ** いき**ます**。さとうさん **も** いっしょに いき**ませんか**。',
        meaning: 'Besok saya pergi ke Kastil Osaka. Maukah Ibu Sato pergi bersama?',
      },
      {
        speaker: 'サトウ',
        jpKana: 'いい **です** **ね**。いき**ましょう**。なんじ **に** あい**ます** **か**。',
        meaning: 'Ide bagus ya. Ayo pergi. Jam berapa kita bertemu?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'じゅうじ **に** えき **で** あい**ましょう**。',
        meaning: 'Mari bertemu di stasiun jam 10.',
      },
    ],
  },
  {
    chapter: 7,
    title: 'Alat, Bahasa & Memberi/Menerima',
    topic: 'Partikel で (alat/bahasa), あげます・もらいます, dan もう～ました',
    grammar: [
      {
        id: 'b7-g1',
        pattern: 'Alat / Bahasa **で** Kata Kerja',
        explanation:
          'Partikel **で** juga digunakan untuk menunjukkan alat, cara, atau bahasa yang dipakai saat melakukan sesuatu.',
        examples: [
          {
            jpKana: 'わたし **は** はし **で** ごはん **を** たべ**ます**。',
            meaning: 'Saya makan nasi menggunakan sumpit.',
          },
          {
            jpKana: 'にほんご **で** レポート **を** かき**ます**。',
            meaning: 'Saya menulis laporan dalam bahasa Jepang.',
          },
        ],
      },
      {
        id: 'b7-g2',
        pattern: 'Orang **に** Kata Benda **を** あげます / もらいます',
        explanation:
          '**あげます** berarti memberi (kepada seseorang yang ditandai **に**). **もらいます** berarti menerima (dari seseorang yang ditandai **に** atau **から**).',
        examples: [
          {
            jpKana: 'わたし **は** きむらさん **に** はな **を** あげ**ました**。',
            meaning: 'Saya memberi bunga kepada Saudari Kimura.',
          },
          {
            jpKana: 'カリナさん **に** チョコレート **を** もらい**ました**。',
            meaning: 'Saya menerima cokelat dari Saudari Karina.',
          },
        ],
      },
      {
        id: 'b7-g3',
        pattern: 'もう Kata Kerja **ました** **か**',
        explanation:
          '**もう** berarti "sudah". Untuk menjawab belum, gunakan **いいえ、まだ です**.',
        examples: [
          {
            jpKana: 'もう ひるごはん **を** たべ**ました** **か**。',
            meaning: 'Apakah sudah makan siang?',
          },
          {
            jpKana: 'いいえ、まだ **です**。これから たべ**ます**。',
            meaning: 'Belum. Sebentar lagi saya akan makan.',
          },
        ],
      },
    ],
    kaiwaTitle: 'ごめんください (Permisi)',
    kaiwaLines: [
      {
        speaker: 'サンタナ',
        jpKana: 'ごめんください。',
        meaning: 'Permisi (bertamu).',
      },
      {
        speaker: 'やまだ',
        jpKana: 'いらっしゃい。どうぞ おあがり ください。コーヒー **は** いかが **です** **か**。',
        meaning: 'Selamat datang. Silakan masuk. Bagaimana kalau minum kopi?',
      },
      {
        speaker: 'サンタナ',
        jpKana: 'ありがとう ございます。いただきます。この カップ **は** すてき **です** **ね**。',
        meaning: 'Terima kasih. Saya nikmati ya. Cangkir ini bagus sekali ya.',
      },
      {
        speaker: 'やまだ',
        jpKana: 'それ **は** ともだち **に** もらい**ました**。ブラジル **の** おみやげ **です**。',
        meaning: 'Itu saya terima dari teman. Oleh-oleh dari Brasil.',
      },
    ],
  },
  {
    chapter: 8,
    title: 'Kata Sifat (-i dan -na)',
    topic: 'Perubahan bentuk positif/negatif kata sifat serta penghubung が',
    grammar: [
      {
        id: 'b8-g1',
        pattern: 'Kata Sifat-な (tanpa な) **です** / **じゃ ありません**',
        explanation:
          'Kata sifat -な tidak memakai "な" saat berada di akhir kalimat sebelum **です**. Bentuk negatifnya memakai **じゃ ありません**.',
        examples: [
          {
            jpKana: 'なら **は** しずか **です**。',
            meaning: 'Nara itu tenang.',
          },
          {
            jpKana: 'ここ **は** にぎやか **じゃ ありません**。',
            meaning: 'Di sini tidak ramai.',
          },
        ],
      },
      {
        id: 'b8-g2',
        pattern: 'Kata Sifat-い **です** / **～くない です**',
        explanation:
          'Untuk bentuk negatif kata sifat -い, ubah akhiran **い** menjadi **くない です** (khusus **いい** menjadi **よくない です**).',
        examples: [
          {
            jpKana: 'この ラーメン **は** おいしい **です**。',
            meaning: 'Ramen ini enak.',
          },
          {
            jpKana: 'きのう **の** えいが **は** おもしろく**ない** **です**。',
            meaning: 'Film kemarin tidak menarik.',
          },
        ],
      },
      {
        id: 'b8-g3',
        pattern: 'Kata Sifat-な **な** Kata Benda / Kalimat 1 **が** Kalimat 2',
        explanation:
          'Saat menerangkan kata benda, kata sifat -な memakai **な**. Partikel **が** di tengah kalimat menghubungkan dua kalimat yang kontras ("tetapi").',
        examples: [
          {
            jpKana: 'とうきょう **は** べんり **な** まち **です**。',
            meaning: 'Tokyo adalah kota yang praktis.',
          },
          {
            jpKana: 'にほん **の** たべもの **は** おいしい **です** **が**、たかい **です**。',
            meaning: 'Makanan Jepang enak, tetapi mahal.',
          },
        ],
      },
    ],
    kaiwaTitle: 'そろそろ しつれいします (Saya Mohon Pamit)',
    kaiwaLines: [
      {
        speaker: 'マリア',
        jpKana: 'にほん **の** せいかつ **は** どう **です** **か**。',
        meaning: 'Bagaimana kehidupan di Jepang?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'まいにち とても たのしい **です**。しごと **は** いそがしい **です** **が**、おもしろい **です**。',
        meaning: 'Setiap hari sangat menyenangkan. Pekerjaannya sibuk, tetapi menarik.',
      },
      {
        speaker: 'マリア',
        jpKana: 'そう **です** **か**。それ **は** よかった **です** **ね**。',
        meaning: 'Oh begitu. Syukurlah ya.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'あっ、もう はちじ **です** **ね**。そろそろ しつれい し**ます**。',
        meaning: 'Oh, sudah jam 8 ya. Saya mohon pamit dulu.',
      },
    ],
  },
  {
    chapter: 9,
    title: 'Kesukaan, Kemampuan & Alasan',
    topic: 'Partikel が dengan すき・じょうず・わかります・あります, dan から (karena)',
    grammar: [
      {
        id: 'b9-g1',
        pattern: 'Kata Benda **が** すき です / じょうず です / わかります / あります',
        explanation:
          'Objek untuk kata sifat suka/benci (**すき/きらい**), pandai/tidak pandai (**じょうず/へた**), serta kata kerja mengerti (**わかります**) dan punya (**あります**) menggunakan partikel **が**.',
        examples: [
          {
            jpKana: 'わたし **は** りょうり **が** すき **です**。',
            meaning: 'Saya suka masakan.',
          },
          {
            jpKana: 'カリナさん **は** え **が** じょうず **です**。',
            meaning: 'Saudari Karina pandai menggambar.',
          },
          {
            jpKana: 'わたし **は** ひらがな **が** わかり**ます**。',
            meaning: 'Saya mengerti huruf Hiragana.',
          },
        ],
      },
      {
        id: 'b9-g2',
        pattern: 'Kalimat 1 **から**、Kalimat 2',
        explanation:
          '**から** setelah kalimat menyatakan alasan ("karena..."). Juga dipakai untuk menjawab pertanyaan **どうして** (mengapa).',
        examples: [
          {
            jpKana: 'じかん **が** ありません **から**、しんぶん **を** よみ**ません**。',
            meaning: 'Karena tidak ada waktu, saya tidak membaca koran.',
          },
          {
            jpKana: 'どうして きょう やすみ**ます** **か**。— あたま **が** いたい **から** **です**。',
            meaning: 'Mengapa hari ini libur? — Karena kepala saya sakit.',
          },
        ],
      },
    ],
    kaiwaTitle: 'ざんねんですが (Sayang Sekali, Tetapi...)',
    kaiwaLines: [
      {
        speaker: 'キムラ',
        jpKana: 'ミラーさん、クラシック **が** すき **です** **か**。',
        meaning: 'Pak Miller, apakah suka musik klasik?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'はい、だいすき **です**。よく きき**ます**。',
        meaning: 'Ya, saya sangat suka. Saya sering mendengarkannya.',
      },
      {
        speaker: 'キムラ',
        jpKana: 'らいしゅう **の** どようび、コンサート **が** あり**ます**。いっしょに いき**ませんか**。',
        meaning: 'Sabtu depan ada konser. Maukah pergi bersama?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'すみません。どようび **は** ともだち **と** やくそく **が** あり**ます** **から**、ちょっと…。',
        meaning: 'Maaf. Karena hari Sabtu ada janji dengan teman, agak sulit...',
      },
    ],
  },
  {
    chapter: 10,
    title: 'Keberadaan Benda & Orang',
    topic: 'います (makhluk hidup), あります (benda mati), dan posisi lokasi',
    grammar: [
      {
        id: 'b10-g1',
        pattern: 'Tempat **に** Orang/Hewan **が** います / Benda **が** あります',
        explanation:
          '**います** dipakai untuk manusia dan hewan. **あります** dipakai untuk benda mati dan tumbuhan. Lokasi tempat ditandai dengan partikel **に** dan subjek dengan **が**.',
        examples: [
          {
            jpKana: 'へや **に** いぬ **が** い**ます**。',
            meaning: 'Di dalam kamar ada anjing.',
          },
          {
            jpKana: 'つくえ **の** うえ **に** ほん **が** あり**ます**。',
            meaning: 'Di atas meja ada buku.',
          },
        ],
      },
      {
        id: 'b10-g2',
        pattern: 'Subjek **は** Tempat **に** います / あります',
        explanation:
          'Jika ingin menonjolkan di mana keberadaan subjek yang sudah diketahui, letakkan subjek di depan dengan partikel **は**.',
        examples: [
          {
            jpKana: 'ミラーさん **は** かいぎしつ **に** い**ます**。',
            meaning: 'Saudara Miller ada di ruang rapat.',
          },
          {
            jpKana: 'ゆうびんきょく **は** ぎんこう **の** となり **に** あり**ます**。',
            meaning: 'Kantor pos ada di sebelah bank.',
          },
        ],
      },
      {
        id: 'b10-g3',
        pattern: 'Kata Benda 1 **や** Kata Benda 2 **など**',
        explanation:
          'Partikel **や** berarti "dan (lain-lain)" untuk menyebutkan beberapa contoh benda, sering diikuti **など**.',
        examples: [
          {
            jpKana: 'はこ **の** なか **に** てがみ **や** しゃしん **など** **が** あり**ます**。',
            meaning: 'Di dalam kotak ada surat, foto, dan lain-lain.',
          },
        ],
      },
    ],
    kaiwaTitle: 'チリソースは ありますか (Apakah Ada Saus Cabai?)',
    kaiwaLines: [
      {
        speaker: 'ミラー',
        jpKana: 'すみません。アジアストア **は** どこ **に** あり**ます** **か**。',
        meaning: 'Permisi. Toko Asia ada di mana?',
      },
      {
        speaker: 'おんなのひと',
        jpKana: 'あの しろい ビル **の** なか **に** あり**ます** **よ**。',
        meaning: 'Ada di dalam gedung putih itu lho.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'あのう、ナンプラー **や** チリソース **は** あり**ます** **か**。',
        meaning: 'Permisi, apakah ada kecap ikan atau saus cabai?',
      },
      {
        speaker: 'てんいん',
        jpKana: 'はい。あちら **の** たな **の** いちばん した **に** あり**ます**。',
        meaning: 'Ya. Ada di rak sebelah sana, paling bawah.',
      },
    ],
  },
  {
    chapter: 11,
    title: 'Kata Bantu Bilangan & Durasi Waktu',
    topic: 'Menghitung benda/orang dan menyatakan lama waktu (どのくらい)',
    grammar: [
      {
        id: 'b11-g1',
        pattern: 'Kata Benda **を** [Jumlah] Kata Kerja',
        explanation:
          'Kata bilangan diletakkan tepat sebelum kata kerja tanpa partikel di antaranya (misalnya **ひとつ**, **ふたつ**, **ひとり**, **ふたり**, **〇まい**).',
        examples: [
          {
            jpKana: 'りんご **を** よっつ かい**ました**。',
            meaning: 'Saya membeli empat buah apel.',
          },
          {
            jpKana: 'わたし **は** かぞく **が** よにん い**ます**。',
            meaning: 'Keluarga saya berjumlah empat orang.',
          },
        ],
      },
      {
        id: 'b11-g2',
        pattern: 'Periode **に** [Frekuensi] Kata Kerja',
        explanation:
          'Menyatakan frekuensi kegiatan dalam rentang waktu tertentu dengan partikel **に**.',
        examples: [
          {
            jpKana: 'いっしゅうかん **に** にかい テニス **を** し**ます**。',
            meaning: 'Dalam seminggu saya bermain tenis dua kali.',
          },
        ],
      },
      {
        id: 'b11-g3',
        pattern: '[Durasi] **かかります** / どのくらい',
        explanation:
          '**かかります** dipakai untuk menyatakan waktu atau biaya yang dibutuhkan.',
        examples: [
          {
            jpKana: 'うち **から** かいしゃ **まで** いちじかん かかり**ます**。',
            meaning: 'Dari rumah ke kantor memakan waktu satu jam.',
          },
        ],
      },
    ],
    kaiwaTitle: 'これ、おねがいします (Tolong Kirimkan Ini)',
    kaiwaLines: [
      {
        speaker: 'ワット',
        jpKana: 'すみません。この にほんご **の** ほん **を** イギリス **まで** おねがい し**ます**。',
        meaning: 'Permisi. Tolong kirimkan buku bahasa Jepang ini ke Inggris.',
      },
      {
        speaker: 'ゆうびんきょくいん',
        jpKana: 'ふなびん **です** **か**、こうくうびん **です** **か**。',
        meaning: 'Lewat pos laut atau pos udara?',
      },
      {
        speaker: 'ワット',
        jpKana: 'こうくうびん **は** いくら **です** **か**。また、どのくらい かかり**ます** **か**。',
        meaning: 'Pos udara berapa ongkosnya? Lalu, memakan waktu berapa lama?',
      },
      {
        speaker: 'ゆうびんきょくいん',
        jpKana: 'にせんえん **で**、いっしゅうかん ぐらい かかり**ます**。',
        meaning: '2.000 yen, dan memakan waktu sekitar satu minggu.',
      },
    ],
  },
  {
    chapter: 12,
    title: 'Bentuk Lampau Kata Sifat & Perbandingan',
    topic: 'Perbandingan より・ほど・のほうが dan pilihan のなかで～がいちばん',
    grammar: [
      {
        id: 'b12-g1',
        pattern: 'Kata Sifat-な **でした** / Kata Sifat-い **かった です**',
        explanation:
          'Bentuk lampau sopan: Kata benda & Kata sifat-な memakai **でした** (**じゃ ありませんでした**). Kata sifat-い mengubah **い** menjadi **かった です** (**くなかった です**).',
        examples: [
          {
            jpKana: 'きのう **の** パーティー **は** とても にぎやか **でした**。',
            meaning: 'Pesta kemarin sangat meriah.',
          },
          {
            jpKana: 'きょねん **の** ふゆ **は** さむく**なかった** **です**。',
            meaning: 'Musim dingin tahun lalu tidak dingin.',
          },
        ],
      },
      {
        id: 'b12-g2',
        pattern: 'A **は** B **より** Kata Sifat **です**',
        explanation:
          'Membandingkan dua hal: "A lebih [sifat] daripada B". Partikel **より** menandai pembanding ("daripada").',
        examples: [
          {
            jpKana: 'ほっかいどう **は** きゅうしゅう **より** おおきい **です**。',
            meaning: 'Hokkaido lebih besar daripada Kyushu.',
          },
          {
            jpKana: 'くるま **より** でんしゃ **の** ほう **が** はやい **です**。',
            meaning: 'Daripada mobil, kereta lebih cepat.',
          },
        ],
      },
      {
        id: 'b12-g3',
        pattern: 'Kategori **の** なか **で** N **が** いちばん Kata Sifat **です**',
        explanation:
          'Menyatakan tingkat paling/superlatif ("Di antara..., ... yang paling...").',
        examples: [
          {
            jpKana: 'にほんりょうり **の** なか **で** すし **が** いちばん すき **です**。',
            meaning: 'Di antara masakan Jepang, saya paling suka sushi.',
          },
        ],
      },
    ],
    kaiwaTitle: 'おまつりは どうでしたか (Bagaimana Festivalnya?)',
    kaiwaLines: [
      {
        speaker: 'ミラー',
        jpKana: 'ただいま。きょうと **の** ぎおんまつり **へ** いって き**ました**。',
        meaning: 'Saya pulang. Saya baru saja pergi ke Festival Gion di Kyoto.',
      },
      {
        speaker: 'かんりにん',
        jpKana: 'おかえりなさい。おまつり **は** どう **でした** **か**。',
        meaning: 'Selamat datang kembali. Bagaimana festivalnya?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'とても にぎやか **でした**。ひと **が** おおかった **です** **が**、たのしかった **です**。',
        meaning: 'Sangat meriah. Orangnya banyak sekali, tetapi menyenangkan.',
      },
    ],
  },
  {
    chapter: 13,
    title: 'Keinginan (～が ほしい / ～たいです)',
    topic: 'Menyatakan keinginan benda, keinginan berbuat, dan tujuan pergi',
    grammar: [
      {
        id: 'b13-g1',
        pattern: 'Kata Benda **が** ほしい **です**',
        explanation:
          'Menyatakan keinginan memiliki suatu benda. Objek keinginan ditandai dengan partikel **が**.',
        examples: [
          {
            jpKana: 'わたし **は** あたらしい パソコン **が** ほしい **です**。',
            meaning: 'Saya ingin komputer baru.',
          },
          {
            jpKana: 'いま なに **が** いちばん ほしい **です** **か**。',
            meaning: 'Sekarang apa yang paling Anda inginkan?',
          },
        ],
      },
      {
        id: 'b13-g2',
        pattern: 'Kata Kerja (bentuk ます) **たい です**',
        explanation:
          'Hilangkan **ます** lalu tambahkan **たい です** untuk menyatakan keinginan melakukan suatu aksi ("ingin melakukan..."). Partikel objek boleh **を** atau **が**.',
        examples: [
          {
            jpKana: 'わたし **は** てんぷら **を** たべ**たい** **です**。',
            meaning: 'Saya ingin makan tempura.',
          },
          {
            jpKana: 'きょうと **へ** いき**たい** **です**。',
            meaning: 'Saya ingin pergi ke Kyoto.',
          },
        ],
      },
      {
        id: 'b13-g3',
        pattern: 'Tempat **へ** [Tujuan] **に** いきます / きます / かえります',
        explanation:
          'Partikel **に** di sini menandai tujuan dari perpindahan tempat ("pergi ke [tempat] untuk [tujuan]").',
        examples: [
          {
            jpKana: 'こうべ **へ** ふね **を** み **に** いき**ます**。',
            meaning: 'Saya pergi ke Kobe untuk melihat kapal.',
          },
          {
            jpKana: 'にほん **へ** けいざい **の** べんきょう **に** き**ました**。',
            meaning: 'Saya datang ke Jepang untuk belajar ekonomi.',
          },
        ],
      },
    ],
    kaiwaTitle: 'べつべつに おねがいします (Tolong Dipisah Bayarnya)',
    kaiwaLines: [
      {
        speaker: 'やまだ',
        jpKana: 'もう じゅうにじ **です** **ね**。ひるごはん **を** たべ **に** いき**ませんか**。',
        meaning: 'Sudah jam 12 ya. Maukah pergi makan siang?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'ええ。なに **が** たべ**たい** **です** **か**。',
        meaning: 'Ya. Ingin makan apa?',
      },
      {
        speaker: 'やまだ',
        jpKana: 'わたし **は** ぎゅうどん **が** たべ**たい** **です**。',
        meaning: 'Saya ingin makan gyudon.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'すみません。ていしょく **と** ぎゅうどん **を** おねがい し**ます**。おかいけい **は** べつべつ **に** おねがい し**ます**。',
        meaning: 'Permisi. Pesan satu paket makan dan satu gyudon. Pembayarannya tolong dipisah.',
      },
    ],
  },
];
