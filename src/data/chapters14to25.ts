import { ChapterData } from '@/src/types/learning';

export const CHAPTERS_14_TO_25: ChapterData[] = [
  {
    chapter: 14,
    title: 'Bentuk て (て-form) & Permintaan',
    topic: 'Meminta tolong (～てください), sedang berlangsung (～ています), dan tawaran (～ましょうか)',
    grammar: [
      {
        id: 'b14-g1',
        pattern: 'Kata Kerja (bentuk て) **ください**',
        explanation:
          'Digunakan untuk meminta atau mempersilakan orang lain melakukan sesuatu dengan sopan ("Tolong... / Silakan...").',
        examples: [
          {
            jpKana: 'すみません、ここ **に** なまえ **を** かいて **ください**。',
            meaning: 'Permisi, tolong tulis nama di sini.',
          },
          {
            jpKana: 'ゆっくり はなして **ください**。',
            meaning: 'Tolong bicara pelan-pelan.',
          },
        ],
      },
      {
        id: 'b14-g2',
        pattern: 'Kata Kerja (bentuk て) **います**',
        explanation:
          'Menyatakan aktivitas yang sedang berlangsung saat ini ("sedang...").',
        examples: [
          {
            jpKana: 'ミラーさん **は** いま でんわ **を** かけて **います**。',
            meaning: 'Saudara Miller sekarang sedang menelepon.',
          },
          {
            jpKana: 'あめ **が** ふって **います**。',
            meaning: 'Sekarang sedang turun hujan.',
          },
        ],
      },
      {
        id: 'b14-g3',
        pattern: 'Kata Kerja (bentuk ます) **ましょうか**',
        explanation:
          'Menawarkan bantuan kepada lawan bicara ("Bagaimana kalau saya...? / Bolehkah saya bantu...?").',
        examples: [
          {
            jpKana: 'にもつ **を** もち**ましょうか**。',
            meaning: 'Bagaimana kalau saya bawakan barangnya?',
          },
          {
            jpKana: 'まど **を** あけ**ましょうか**。',
            meaning: 'Bagaimana kalau saya bukakan jendelanya?',
          },
        ],
      },
    ],
    kaiwaTitle: 'みどりちょうまで おねがいします (Tolong ke Midoricho)',
    kaiwaLines: [
      {
        speaker: 'カリナ',
        jpKana: 'みどりちょう **まで** おねがい し**ます**。',
        meaning: 'Tolong antar ke Midoricho.',
      },
      {
        speaker: 'うんてんしゅ',
        jpKana: 'はい、わかり**ました**。',
        meaning: 'Baik, dimengerti.',
      },
      {
        speaker: 'カリナ',
        jpKana: 'すみません、あの しんごう **を** みぎ **へ** まがって **ください**。',
        meaning: 'Permisi, di lampu merah itu tolong belok ke kanan.',
      },
      {
        speaker: 'うんてんしゅ',
        jpKana: 'みぎ **です** **ね**。わかり**ました**。',
        meaning: 'Belok kanan ya. Baik.',
      },
    ],
  },
  {
    chapter: 15,
    title: 'Izin, Larangan & Keadaan/Kebiasaan',
    topic: '～てもいいですか (bolehkah), ～てはいけません (dilarang), dan ～ています (status)',
    grammar: [
      {
        id: 'b15-g1',
        pattern: 'Kata Kerja (bentuk て) **もいいです** **か**',
        explanation:
          'Meminta izin melakukan sesuatu ("Bolehkah saya...?").',
        examples: [
          {
            jpKana: 'しゃしん **を** とって **もいいです** **か**。',
            meaning: 'Bolehkah saya mengambil foto?',
          },
          {
            jpKana: 'ここ **に** すわって **もいいです** **よ**。',
            meaning: 'Boleh duduk di sini kok.',
          },
        ],
      },
      {
        id: 'b15-g2',
        pattern: 'Kata Kerja (bentuk て) **はいけません**',
        explanation:
          'Menyatakan larangan ("Tidak boleh... / Dilarang...").',
        examples: [
          {
            jpKana: 'ここ **で** タバコ **を** すって **はいけません**。',
            meaning: 'Di sini dilarang merokok.',
          },
        ],
      },
      {
        id: 'b15-g3',
        pattern: 'Kata Kerja (bentuk て) **います** (Status / Pekerjaan / Kebiasaan)',
        explanation:
          'Selain aksi yang sedang berlangsung, **～ています** juga menyatakan keadaan yang berlanjut (sudah menikah, tinggal di mana, bekerja di mana).',
        examples: [
          {
            jpKana: 'わたし **は** ジャカルタ **に** すんで **います**。',
            meaning: 'Saya tinggal di Jakarta.',
          },
          {
            jpKana: 'サントスさん **は** けっこん して **います**。',
            meaning: 'Saudara Santos sudah menikah.',
          },
        ],
      },
    ],
    kaiwaTitle: 'ごかぞくは？ (Bagaimana Keluarga Anda?)',
    kaiwaLines: [
      {
        speaker: 'きむら',
        jpKana: 'ミラーさん **は** にほん **の** どこ **に** すんで **います** **か**。',
        meaning: 'Pak Miller tinggal di mana di Jepang?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'おおさか **に** すんで **います**。',
        meaning: 'Saya tinggal di Osaka.',
      },
      {
        speaker: 'きむら',
        jpKana: 'ごかぞく **は** どこ **に** いらっしゃい**ます** **か**。',
        meaning: 'Keluarga Anda berada di mana?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'りょうしん **は** ニューヨーク **に** すんで **います**。いもうと **は** ロンドン **で** はたらいて **います**。',
        meaning: 'Orang tua saya tinggal di New York. Adik perempuan saya bekerja di London.',
      },
    ],
  },
  {
    chapter: 16,
    title: 'Menyambung Kalimat & Urutan Aksi',
    topic: '～て、～て (urutan aksi), ～てから (setelah), dan menyambung kata sifat',
    grammar: [
      {
        id: 'b16-g1',
        pattern: 'Kata Kerja 1 (bentuk て)、Kata Kerja 2 (bentuk て)、...',
        explanation:
          'Menyambungkan dua atau lebih tindakan yang terjadi secara berurutan. Tense kalimat mengikuti kata kerja paling akhir.',
        examples: [
          {
            jpKana: 'あさ おきて、シャワー **を** あびて、かいしゃ **へ** いき**ます**。',
            meaning: 'Pagi bangun, mandi shower, lalu pergi ke kantor.',
          },
        ],
      },
      {
        id: 'b16-g2',
        pattern: 'Kata Kerja 1 (bentuk て) **から**、Kata Kerja 2',
        explanation:
          'Menekankan bahwa aksi kedua dilakukan setelah aksi pertama selesai ("Setelah melakukan..., lalu...").',
        examples: [
          {
            jpKana: 'しごと **が** おわって **から**、のみ **に** いき**ます**。',
            meaning: 'Setelah pekerjaan selesai, saya pergi minum.',
          },
        ],
      },
      {
        id: 'b16-g3',
        pattern: 'Kata Sifat-い (**くて**) / Kata Sifat-な (**で**) / Kata Benda (**で**)',
        explanation:
          'Cara menyambung dua kata sifat atau kata benda dalam satu kalimat.',
        examples: [
          {
            jpKana: 'おおさか **は** にぎやか **で**、たのしい まち **です**。',
            meaning: 'Osaka adalah kota yang ramai dan menyenangkan.',
          },
          {
            jpKana: 'ミラーさん **は** わかく **て**、げんき **です**。',
            meaning: 'Saudara Miller muda dan bersemangat.',
          },
        ],
      },
    ],
    kaiwaTitle: 'つかいかたを おしえて ください (Tolong Ajari Cara Memakainya)',
    kaiwaLines: [
      {
        speaker: 'マリア',
        jpKana: 'すみません、この きかい **の** つかいかた **を** おしえて **ください**。',
        meaning: 'Permisi, tolong ajari cara memakai mesin ATM ini.',
      },
      {
        speaker: 'ぎんこういん',
        jpKana: 'まず、ここ **に** キャッシュカード **を** いれて **ください**。',
        meaning: 'Pertama, silakan masukkan kartu ATM ke sini.',
      },
      {
        speaker: 'マリア',
        jpKana: 'それから、どう し**ます** **か**。',
        meaning: 'Lalu, bagaimana selanjutnya?',
      },
      {
        speaker: 'ぎんこういん',
        jpKana: 'あんしょうばんごう **を** おして **から**、きんがく **を** おして **ください**。',
        meaning: 'Setelah menekan nomor PIN, silakan tekan jumlah uangnya.',
      },
    ],
  },
  {
    chapter: 17,
    title: 'Bentuk ない (ない-form) & Keharusan',
    topic: '～ないでください (jangan), ～なければなりません (harus), ～なくてもいいです (tidak usah)',
    grammar: [
      {
        id: 'b17-g1',
        pattern: 'Kata Kerja (bentuk ない) **で ください**',
        explanation:
          'Meminta seseorang untuk tidak melakukan sesuatu dengan sopan ("Tolong jangan...").',
        examples: [
          {
            jpKana: 'ここ **で** しゃしん **を** とら**ないで ください**。',
            meaning: 'Tolong jangan mengambil foto di sini.',
          },
        ],
      },
      {
        id: 'b17-g2',
        pattern: 'Kata Kerja (hilangkan い dari ない) **なければ なりません**',
        explanation:
          'Menyatakan kewajiban atau keharusan ("Harus...").',
        examples: [
          {
            jpKana: 'まいにち くすり **を** のま**なければ なりません**。',
            meaning: 'Setiap hari harus minum obat.',
          },
          {
            jpKana: 'あした はやく おき**なければ なりません**。',
            meaning: 'Besok saya harus bangun pagi.',
          },
        ],
      },
      {
        id: 'b17-g3',
        pattern: 'Kata Kerja (hilangkan い dari ない) **なくても いい です**',
        explanation:
          'Menyatakan tidak perlu/tidak wajib melakukan sesuatu ("Tidak harus... / Tidak apa-apa kalau tidak...").',
        examples: [
          {
            jpKana: 'どようび **は** かいしゃ **へ** いか**なくても いい です**。',
            meaning: 'Hari Sabtu tidak perlu pergi ke kantor.',
          },
        ],
      },
    ],
    kaiwaTitle: 'どう しましたか (Ada Keluhan Apa?)',
    kaiwaLines: [
      {
        speaker: 'いしゃ',
        jpKana: 'どう し**ました** **か**。',
        meaning: 'Ada keluhan apa?',
      },
      {
        speaker: 'まつもと',
        jpKana: 'きのう **から** のど **が** いたく **て**、ねつ **も** あり**ます**。',
        meaning: 'Sejak kemarin tenggorokan saya sakit, dan saya juga demam.',
      },
      {
        speaker: 'いしゃ',
        jpKana: 'かぜ **です** **ね**。きょう **は** おふろ **に** はいら**ないで ください**。',
        meaning: 'Masuk angin/flu ya. Hari ini tolong jangan berendam/mandi dulu.',
      },
      {
        speaker: 'まつもと',
        jpKana: 'はい、わかり**ました**。あした かいしゃ **へ** いか**なければ なりません** **か**。',
        meaning: 'Baik, mengerti. Apakah besok saya harus pergi ke kantor?',
      },
      {
        speaker: 'いしゃ',
        jpKana: 'いいえ、あした **は** いか**なくても いい です**。ゆっくり やすんで **ください**。',
        meaning: 'Tidak, besok tidak usah pergi. Silakan istirahat dengan tenang.',
      },
    ],
  },
  {
    chapter: 18,
    title: 'Bentuk Kamus (辞書形) & Kemampuan',
    topic: '～ことができます (bisa), しゅみは～ことです (hobi), dan ～まえに (sebelum)',
    grammar: [
      {
        id: 'b18-g1',
        pattern: 'Kata Kerja (bentuk kamus) **こと が できます**',
        explanation:
          'Menyatakan kemampuan atau kemungkinan melakukan sesuatu ("Bisa..."). Bentuk kamus juga bisa diganti langsung dengan kata benda kemampuan seperti **にほんご が できます**.',
        examples: [
          {
            jpKana: 'ミラーさん **は** かんじ **を** よむ **こと が できます**。',
            meaning: 'Saudara Miller bisa membaca Kanji.',
          },
          {
            jpKana: 'カード **で** はらう **こと が できます** **か**。',
            meaning: 'Apakah bisa membayar dengan kartu?',
          },
        ],
      },
      {
        id: 'b18-g2',
        pattern: 'わたし **の** しゅみ **は** Kata Kerja (bentuk kamus) **こと です**',
        explanation:
          'Menjelaskan hobi dalam bentuk aksi menggunakan nominalisasi **こと**.',
        examples: [
          {
            jpKana: 'わたし **の** しゅみ **は** えいが **を** みる **こと です**。',
            meaning: 'Hobi saya adalah menonton film.',
          },
        ],
      },
      {
        id: 'b18-g3',
        pattern: 'Kata Kerja (bentuk kamus) / Kata Benda **の** **まえ に**、Kalimat',
        explanation:
          'Menyatakan waktu sebelum aksi lain terjadi ("Sebelum...").',
        examples: [
          {
            jpKana: 'ねる **まえ に**、ほん **を** よみ**ます**。',
            meaning: 'Sebelum tidur, saya membaca buku.',
          },
          {
            jpKana: 'しょくじ **の** **まえ に**、て **を** あらい**ます**。',
            meaning: 'Sebelum makan, saya mencuci tangan.',
          },
        ],
      },
    ],
    kaiwaTitle: 'しゅみは なんですか (Apa Hobi Anda?)',
    kaiwaLines: [
      {
        speaker: 'やまだ',
        jpKana: 'サントスさん **の** しゅみ **は** なん **です** **か**。',
        meaning: 'Hobi Pak Santos apa?',
      },
      {
        speaker: 'サントス',
        jpKana: 'しゃしん **を** とる **こと です**。',
        meaning: 'Mengambil foto.',
      },
      {
        speaker: 'やまだ',
        jpKana: 'へえ、どんな しゃしん **を** とり**ます** **か**。',
        meaning: 'Wah, foto seperti apa yang Anda ambil?',
      },
      {
        speaker: 'サントス',
        jpKana: 'どうぶつ **の** しゃしん **です**。うま **に** のる **こと も できます** **よ**。',
        meaning: 'Foto binatang. Saya juga bisa menunggang kuda lho.',
      },
    ],
  },
  {
    chapter: 19,
    title: 'Bentuk た (た-form) & Pengalaman',
    topic: '～たことがあります (pernah), ～たり～たりします (melakukan A, B, dll), dan ～くなります',
    grammar: [
      {
        id: 'b19-g1',
        pattern: 'Kata Kerja (bentuk た) **こと が あります**',
        explanation:
          'Menyatakan pengalaman hidup di masa lampau ("Pernah...").',
        examples: [
          {
            jpKana: 'わたし **は** ふじさん **に** のぼった **こと が あります**。',
            meaning: 'Saya pernah mendaki Gunung Fuji.',
          },
          {
            jpKana: 'すし **を** たべた **こと が ありません**。',
            meaning: 'Saya belum pernah makan sushi.',
          },
        ],
      },
      {
        id: 'b19-g2',
        pattern: 'Kata Kerja 1 (bentuk た) **り**、Kata Kerja 2 (bentuk た) **り** し**ます**',
        explanation:
          'Menyebutkan beberapa contoh kegiatan yang dilakukan secara acak atau tidak berurutan ("melakukan..., ..., dan sebagainya").',
        examples: [
          {
            jpKana: 'にちようび **は** テニス **を** し**たり**、えいが **を** み**たり** し**ます**。',
            meaning: 'Hari Minggu saya bermain tenis, menonton film, dan lain-lain.',
          },
        ],
      },
      {
        id: 'b19-g3',
        pattern: 'Kata Sifat-い (**く**) / Kata Sifat-な (**に**) / Kata Benda (**に**) なります',
        explanation:
          'Menyatakan perubahan keadaan ("Menjadi...").',
        examples: [
          {
            jpKana: 'だんだん あたたかく なり**ました**。',
            meaning: 'Berangsur-angsur menjadi hangat.',
          },
          {
            jpKana: 'にほんご **が** じょうず **に** なり**ました** **ね**。',
            meaning: 'Bahasa Jepang Anda sudah menjadi mahir ya.',
          },
        ],
      },
    ],
    kaiwaTitle: 'ダイエットは あしたから します (Dietnya Mulai Besok Saja)',
    kaiwaLines: [
      {
        speaker: 'まつもと',
        jpKana: 'マリアさん、おひさしぶり **です** **ね**。げんき **です** **か**。',
        meaning: 'Maria, lama tidak berjumpa ya. Apa kabar?',
      },
      {
        speaker: 'マリア',
        jpKana: 'はい、げんき **です**。まつもとさん、しゅうまつ **は** なに **を** し**ました** **か**。',
        meaning: 'Ya, baik. Ibu Matsumoto, akhir pekan lalu melakukan apa?',
      },
      {
        speaker: 'まつもと',
        jpKana: 'うち **で** ケーキ **を** つくっ**たり**、ほん **を** よん**だり** し**ました**。',
        meaning: 'Di rumah saya membuat kue, membaca buku, dan lain-lain.',
      },
    ],
  },
  {
    chapter: 20,
    title: 'Bentuk Biasa / Kasual (普通形)',
    topic: 'Mengubah kalimat sopan (丁寧形) ke bentuk biasa (普通形) untuk percakapan akrab',
    grammar: [
      {
        id: 'b20-g1',
        pattern: 'Bentuk Biasa Kata Kerja: Kamus / ない / た / なかった',
        explanation:
          'Dalam percakapan akrab dengan teman atau keluarga, **ます** diganti bentuk kamus, **ません** menjadi **ない**, **ました** menjadi **た**, dan **ませんでした** menjadi **なかった**.',
        examples: [
          {
            jpKana: 'あした とうきょう **へ** いく。',
            meaning: 'Besok (aku) pergi ke Tokyo. (bentuk biasa)',
          },
          {
            jpKana: 'きのう **は** なにも たべ**なかった**。',
            meaning: 'Kemarin (aku) tidak makan apa-apa.',
          },
        ],
      },
      {
        id: 'b20-g2',
        pattern: 'Bentuk Biasa Kata Benda & Kata Sifat: ～だ / ～だった / ～じゃない',
        explanation:
          '**です** menjadi **だ** (sering dihilangkan pada kata sifat -い atau di akhir kalimat tanya). **でした** menjadi **だった**.',
        examples: [
          {
            jpKana: 'きょう **は** いいてんき **だ** **ね**。',
            meaning: 'Hari ini cuacanya cerah ya.',
          },
          {
            jpKana: 'その ほん、おもしろかった？ — うん、とても おもしろかった。',
            meaning: 'Buku itu menarik? — Ya, sangat menarik.',
          },
        ],
      },
    ],
    kaiwaTitle: 'なつやすみは どうするの？ (Libur Musim Panas Mau Ngapain?)',
    kaiwaLines: [
      {
        speaker: 'こばやし',
        jpKana: 'タワポンさん、なつやすみ **は** くに **へ** かえる？',
        meaning: 'Thawaphon, libur musim panas pulang ke negara asal?',
      },
      {
        speaker: 'タワポン',
        jpKana: 'ううん、かえら**ない**。ふじさん **に** のぼりたい **ん** **だ**。',
        meaning: 'Enggak, nggak pulang. Aku pengen mendaki Gunung Fuji.',
      },
      {
        speaker: 'こばやし',
        jpKana: 'ふじさん？ すごい **ね**。だれ **と** いく **の**？',
        meaning: 'Gunung Fuji? Hebat ya. Pergi sama siapa?',
      },
      {
        speaker: 'タワポン',
        jpKana: 'ともだち **と** いく。いっしょに いか**ない**？',
        meaning: 'Pergi sama teman. Mau ikut bareng nggak?',
      },
    ],
  },
  {
    chapter: 21,
    title: 'Pendapat & Kutipan (～とおもいます / ～といいます)',
    topic: 'Menyatakan opini (～とおもいます), kutipan (～といいます), dan ～でしょう',
    grammar: [
      {
        id: 'b21-g1',
        pattern: 'Kalimat (bentuk biasa) **と おもいます**',
        explanation:
          'Menyatakan pendapat atau dugaan pribadi ("Menurut saya... / Saya pikir..."). Gunakan bentuk biasa sebelum partikel **と**.',
        examples: [
          {
            jpKana: 'あした あめ **が** ふる **と おもいます**。',
            meaning: 'Saya rasa besok akan turun hujan.',
          },
          {
            jpKana: 'にほん **は** ぶっか **が** たかい **と おもいます**。',
            meaning: 'Menurut saya harga barang di Jepang mahal.',
          },
        ],
      },
      {
        id: 'b21-g2',
        pattern: 'Kalimat **と いいました**',
        explanation:
          'Mengutip perkataan seseorang baik secara langsung maupun tidak langsung.',
        examples: [
          {
            jpKana: 'ミラーさん **は** らいしゅう とうきょう **へ** いく **と いいました**。',
            meaning: 'Saudara Miller mengatakan bahwa minggu depan akan pergi ke Tokyo.',
          },
        ],
      },
      {
        id: 'b21-g3',
        pattern: 'Kalimat (bentuk biasa) **でしょう**？',
        explanation:
          'Meminta persetujuan dari lawan bicara ("...kan?").',
        examples: [
          {
            jpKana: 'ほっかいどう **は** さむかった **でしょう**？',
            meaning: 'Di Hokkaido dingin kan?',
          },
        ],
      },
    ],
    kaiwaTitle: 'わたしも そう おもいます (Saya Juga Berpikir Begitu)',
    kaiwaLines: [
      {
        speaker: 'サントス',
        jpKana: 'ミラーさん、この ニュース **を** み**ました** **か**。',
        meaning: 'Pak Miller, apakah sudah melihat berita ini?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'ええ。じしん **が** おおかった **です** **ね**。',
        meaning: 'Ya. Gempanya cukup besar ya.',
      },
      {
        speaker: 'サントス',
        jpKana: 'これから **も** き **を** つけなければ ならない **と おもいます**。',
        meaning: 'Saya pikir ke depannya kita juga harus tetap berhati-hati.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'ええ、わたし **も** そう おもい**ます**。',
        meaning: 'Ya, saya juga berpikir demikian.',
      },
    ],
  },
  {
    chapter: 22,
    title: 'Modifikasi Kata Benda (Anak Kalimat)',
    topic: 'Menerangkan kata benda dengan kata kerja atau kalimat lengkap sebelum kata benda',
    grammar: [
      {
        id: 'b22-g1',
        pattern: '[Anak Kalimat bentuk biasa] + Kata Benda',
        explanation:
          'Dalam bahasa Jepang, kalimat keterangan selalu berada di SEBELUM kata benda yang diterangkan (berbeda dari bahasa Indonesia yang memakai "yang"). Subjek dalam anak kalimat ditandai partikel **が**.',
        examples: [
          {
            jpKana: 'これ **は** ミラーさん **が** つくった ケーキ **です**。',
            meaning: 'Ini adalah kue yang dibuat oleh Saudara Miller.',
          },
          {
            jpKana: 'わたし **が** すんで いる まち **は** しずか **です**。',
            meaning: 'Kota tempat saya tinggal itu tenang.',
          },
        ],
      },
      {
        id: 'b22-g2',
        pattern: '[Anak Kalimat] + じかん / やくそく / ようじ **が** あります',
        explanation:
          'Digunakan untuk menjelaskan waktu, janji, atau urusan spesifik yang dimiliki.',
        examples: [
          {
            jpKana: 'わたし **は** あさごはん **を** たべる じかん **が** ありません。',
            meaning: 'Saya tidak punya waktu untuk makan sarapan.',
          },
          {
            jpKana: 'きょう **は** ともだち **と** あう やくそく **が** あり**ます**。',
            meaning: 'Hari ini ada janji bertemu dengan teman.',
          },
        ],
      },
    ],
    kaiwaTitle: 'どんな へやを おさがしですか (Kamar Seperti Apa yang Anda Cari?)',
    kaiwaLines: [
      {
        speaker: 'ふどうさんや',
        jpKana: 'いらっしゃいませ。どんな へや **を** おさがし **です** **か**。',
        meaning: 'Selamat datang. Kamar seperti apa yang Anda cari?',
      },
      {
        speaker: 'ワン',
        jpKana: 'えき **から** ちかく **て**、やちん **が** やすい へや **が** いい **です**。',
        meaning: 'Saya mau kamar yang dekat dari stasiun dan uang sewanya murah.',
      },
      {
        speaker: 'ふどうさんや',
        jpKana: 'こちら **の** アパート **は** いかが **です** **か**。えき **から** あるいて ごふん **です**。',
        meaning: 'Bagaimana dengan apartemen yang ini? Dari stasiun berjalan kaki 5 menit.',
      },
      {
        speaker: 'ワン',
        jpKana: 'いい **です** **ね**。それ **を** みせて **ください**。',
        meaning: 'Bagus ya. Tolong perlihatkan yang itu.',
      },
    ],
  },
  {
    chapter: 23,
    title: 'Keterangan Waktu (～とき) & Petunjuk Jalan (～と)',
    topic: 'Menyatakan "ketika/saat" dengan とき, serta kondisi otomatis dengan と',
    grammar: [
      {
        id: 'b23-g1',
        pattern: 'Kata Kerja (kamus / た / ない) + **とき**、Kalimat',
        explanation:
          '**とき** berarti "ketika / saat". Bentuk kamus dipakai jika aksi utama terjadi SEBELUM aksi di **とき** selesai; bentuk **た** dipakai jika aksi utama terjadi SETELAH aksi di **とき** selesai.',
        examples: [
          {
            jpKana: 'としょかん **で** ほん **を** かりる **とき**、カード **が** いり**ます**。',
            meaning: 'Saat meminjam buku di perpustakaan, perlu kartu.',
          },
          {
            jpKana: 'にほん **へ** きた **とき**、この カメラ **を** かい**ました**。',
            meaning: 'Ketika sudah tiba di Jepang, saya membeli kamera ini.',
          },
        ],
      },
      {
        id: 'b23-g2',
        pattern: 'Kata Kerja (bentuk kamus) **と**、Kalimat (Hasil Otomatis / Petunjuk Jalan)',
        explanation:
          'Partikel **と** menyatakan bahwa setiap kali A dilakukan, B pasti terjadi secara alami/otomatis (juga dipakai untuk petunjuk arah).',
        examples: [
          {
            jpKana: 'この ボタン **を** おす **と**、おつり **が** で**ます**。',
            meaning: 'Kalau menekan tombol ini, uang kembaliannya keluar.',
          },
          {
            jpKana: 'まっすぐ いく **と**、みぎ **に** ぎんこう **が** あり**ます**。',
            meaning: 'Kalau jalan lurus, di sebelah kanan ada bank.',
          },
        ],
      },
    ],
    kaiwaTitle: 'どうやって いきますか (Bagaimana Cara Perginya?)',
    kaiwaLines: [
      {
        speaker: 'カリナ',
        jpKana: 'すみません。みどりとしょかん **へ** いきたい **ん** **です** **が**、どうやって いき**ます** **か**。',
        meaning: 'Permisi. Saya ingin pergi ke Perpustakaan Midori, bagaimana cara perginya?',
      },
      {
        speaker: 'おとこのひと',
        jpKana: 'この みち **を** まっすぐ いって **ください**。はし **を** わたる **と**、こうえん **が** あり**ます**。',
        meaning: 'Silakan jalan lurus di jalan ini. Setelah menyeberangi jembatan, ada taman.',
      },
      {
        speaker: 'カリナ',
        jpKana: 'はい、こうえん **です** **ね**。',
        meaning: 'Ya, taman ya.',
      },
      {
        speaker: 'おとこのひと',
        jpKana: 'ええ。としょかん **は** その こうえん **の** なか **に** あり**ます**。',
        meaning: 'Betul. Perpustakaannya ada di dalam taman itu.',
      },
    ],
  },
  {
    chapter: 24,
    title: 'Memberi & Menerima Jasa/Bantuan',
    topic: 'くれます, ～てあげます, ～てもらいます, dan ～てくれます',
    grammar: [
      {
        id: 'b24-g1',
        pattern: 'Orang **が** (わたし **に**) Kata Benda **を** **くれます**',
        explanation:
          '**くれます** digunakan ketika orang lain memberi sesuatu kepada SAYA (atau anggota keluarga saya).',
        examples: [
          {
            jpKana: 'さとうさん **が** わたし **に** クリスマスカード **を** くれ**ました**。',
            meaning: 'Saudari Sato memberi saya kartu Natal.',
          },
        ],
      },
      {
        id: 'b24-g2',
        pattern: 'Kata Kerja (bentuk て) **あげます / もらいます / くれます**',
        explanation:
          'Digunakan untuk menyatakan memberi atau menerima bantuan/perbuatan (jasa).',
        examples: [
          {
            jpKana: 'わたし **は** おばあさん **の** にもつ **を** もって あげ**ました**。',
            meaning: 'Saya membawakan barang nenek.',
          },
          {
            jpKana: 'やまださん **に** にほんご **を** おしえて もらい**ました**。',
            meaning: 'Saya diajari bahasa Jepang oleh Saudara Yamada.',
          },
          {
            jpKana: 'カリナさん **が** わたし **の** しゃしん **を** とって くれ**ました**。',
            meaning: 'Saudari Karina mengambilkan foto saya.',
          },
        ],
      },
    ],
    kaiwaTitle: 'てつだって くれますか (Maukah Membantu Saya?)',
    kaiwaLines: [
      {
        speaker: 'ミラー',
        jpKana: 'ワンさん、らいしゅう にちようび、ひっこし **を** し**ます**。てつだって **くれます** **か**。',
        meaning: 'Wang, hari Minggu depan saya pindah rumah. Maukah membantu saya?',
      },
      {
        speaker: 'ワン',
        jpKana: 'いい **です** **よ**。だれ **が** てつだって くれ**ます** **か**。',
        meaning: 'Boleh. Siapa saja yang akan membantu?',
      },
      {
        speaker: 'ミラー',
        jpKana: 'サントスさん **も** きて くれ**ます**。おひる **に** おいしい おべんとう **を** かいます **よ**。',
        meaning: 'Santos juga akan datang membantu. Siangnya nanti saya belikan bento yang enak lho.',
      },
    ],
  },
  {
    chapter: 25,
    title: 'Pengandaian (～たら) & Kondisi Kontras (～ても)',
    topic: 'Kalimat syarat "kalau/jika" (～たら) dan "walaupun" (～ても)',
    grammar: [
      {
        id: 'b25-g1',
        pattern: 'Bentuk Lampau Biasa (～た) + **ら**、Kalimat',
        explanation:
          '**～たら** menyatakan pengandaian ("Jika / Kalau..."), atau waktu setelah sesuatu terjadi ("Kalau nanti sudah...").',
        examples: [
          {
            jpKana: 'おかね **が** あった**ら**、りょこう し**たい** **です**。',
            meaning: 'Kalau punya uang, saya ingin berwisata.',
          },
          {
            jpKana: 'あした あめ **が** ふった**ら**、うち **に** い**ます**。',
            meaning: 'Kalau besok turun hujan, saya tinggal di rumah.',
          },
          {
            jpKana: 'えき **に** ついた**ら**、でんわ **を** して **ください**。',
            meaning: 'Kalau sudah sampai di stasiun, tolong telepon saya.',
          },
        ],
      },
      {
        id: 'b25-g2',
        pattern: 'Kata Kerja (bentuk て) **も** / Kata Sifat-い (**くても**) / Kata Sifat-な (**でも**)',
        explanation:
          '**～ても** berarti "Meskipun / Walaupun..." (hasil tetap sama meskipun kondisi terpenuhi).',
        examples: [
          {
            jpKana: 'あめ **が** ふって **も**、サッカー **を** し**ます**。',
            meaning: 'Walaupun turun hujan, kami tetap bermain sepak bola.',
          },
          {
            jpKana: 'たかく **ても**、その カメラ **が** ほしい **です**。',
            meaning: 'Meskipun mahal, saya tetap ingin kamera itu.',
          },
        ],
      },
    ],
    kaiwaTitle: 'いろいろ おせわに なりました (Terima Kasih atas Segala Bantuannya)',
    kaiwaLines: [
      {
        speaker: 'ミラー',
        jpKana: 'やまださん、いろいろ おせわ **に** なり**ました**。',
        meaning: 'Pak Yamada, terima kasih banyak atas segala bantuannya selama ini.',
      },
      {
        speaker: 'やまだ',
        jpKana: 'ミラーさん **が** くに **へ** かえった**ら**、さびしく なり**ます** **ね**。',
        meaning: 'Kalau Pak Miller sudah pulang ke negara asal, suasana akan jadi sepi ya.',
      },
      {
        speaker: 'ミラー',
        jpKana: 'にほん **へ** きた**ら**、ぜひ また あい**ましょう**。おげんき **で**。',
        meaning: 'Kalau nanti saya datang ke Jepang lagi, mari bertemu lagi. Jaga kesehatan ya.',
      },
      {
        speaker: 'やまだ',
        jpKana: 'はい、ミラーさん **も** おげんき **で**。また あい**ましょう**。',
        meaning: 'Ya, Pak Miller juga jaga kesehatan. Sampai jumpa lagi.',
      },
    ],
  },
];
