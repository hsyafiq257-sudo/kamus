import { BookGrammarUnit } from '@/src/types/learning';

/**
 * Full Bab 26 - 50 syllabus for 005 — Minna no Nihongo II (edisi Indonesia)
 * Strictly follows user rules: Bunpou-focused, 100% Hiragana/Katakana (ZERO Kanji), bold **particles**.
 */
export const MINNA_2_UNITS: BookGrammarUnit[] = [
  {
    unitNumber: 26,
    codeLabel: 'Bab 26',
    title: 'Penjelasan Situasi ～んです & Saran ～たらいいですか',
    topic: 'Meminta/memberi penjelasan alasan serta meminta saran secara lembut',
    pageHint: 10,
    grammar: [
      {
        pattern: 'Bentuk Biasa + **ん** です',
        explanationId:
          'Dipakai untuk menjelaskan alasan atau menanyakan kondisi di hadapan lawan bicara. Untuk KB dan KS-na bentuk kini positif, wajib sisipkan **な** sebelum **ん** です.',
        examples: [
          {
            jpKana: 'どう した **ん** です **か**。おなか **が** いたい **ん** です。',
            meaningId: 'Ada apa? — Perut saya sakit.',
            particleNotes: [
              { particle: 'ん', role: 'Bentuk lisan dari の sebagai penegas penjelasan.' },
              { particle: 'か', role: 'Penanda kalimat tanya.' },
              { particle: 'が', role: 'Penanda subjek bagian yang terasa sakit.' },
            ],
          },
          {
            jpKana: 'にちようび **は** ひま **な** **ん** です。',
            meaningId: 'Hari Minggu saya senggang (memberi penjelasan).',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik waktu.' },
              { particle: 'な', role: 'Penghubung wajib KS-na sebelum んです.' },
            ],
          },
        ],
      },
      {
        pattern: 'Kata Tanya + KK-**たら** いい です **か** / KK-て いただけません **か**',
        explanationId:
          'Meminta nasihat ("sebaiknya bagaimana?") serta meminta bantuan dengan sangat sopan.',
        examples: [
          {
            jpKana: 'どこ **で** カメラ **を** かったら いい です **か**。',
            meaningId: 'Sebaiknya saya membeli kamera di mana?',
            particleNotes: [
              { particle: 'で', role: 'Penanda tempat transaksi pembelian.' },
              { particle: 'を', role: 'Penanda objek langsung yang dibeli.' },
              { particle: 'か', role: 'Penanda kalimat tanya meminta saran.' },
            ],
          },
          {
            jpKana: 'もう すこし ゆっくり はなして いただけません **か**。',
            meaningId: 'Bisakah Anda berbicara sedikit lebih pelan?',
            particleNotes: [
              { particle: 'か', role: 'Penanda pertanyaan permintaan yang sangat sopan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 27,
    codeLabel: 'Bab 27',
    title: 'Bentuk Potensial (Kanoukei) & Pembatas ～しか',
    topic: 'Menyatakan kemampuan serta menandai hal yang hanya bisa dilakukan',
    pageHint: 14,
    grammar: [
      {
        pattern: 'KB1 **は** KB2 **が** KK (Potensial)',
        explanationId:
          'Pada kata kerja potensial ("bisa melakukan"), objek kemampuan ditandai partikel **が**, bukan **を**.',
        examples: [
          {
            jpKana: 'わたし **は** にほんご **が** はなせます。',
            meaningId: 'Saya bisa berbicara bahasa Jepang.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik pelaku.' },
              { particle: 'が', role: 'Penanda objek kemampuan kata kerja potensial.' },
            ],
          },
          {
            jpKana: 'ここ **から** うみ **が** みえます **よ**。',
            meaningId: 'Dari sini laut bisa terlihat lho.',
            particleNotes: [
              { particle: 'から', role: 'Penanda titik asal pandangan.' },
              { particle: 'が', role: 'Penanda benda yang tampak alami (みえます).' },
              { particle: 'よ', role: 'Penegas informasi baru.' },
            ],
          },
        ],
      },
      {
        pattern: 'KB **しか** ～ません',
        explanationId:
          'Menyatakan "hanya ..." dan wajib berpasangan dengan predikat negatif di akhir kalimat.',
        examples: [
          {
            jpKana: 'ひらがな **しか** かけません。',
            meaningId: 'Saya hanya bisa menulis Hiragana.',
            particleNotes: [
              { particle: 'しか', role: 'Pembatas jumlah/cakupan ("hanya") dengan akhir negatif.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 28,
    codeLabel: 'Bab 28',
    title: 'Aksi Bersamaan ～ながら & Alasan Ganda ～し',
    topic: 'Menggabungkan dua aktivitas sekaligus, kebiasaan rutin, dan alasan majemuk',
    pageHint: 18,
    grammar: [
      {
        pattern: 'KK1 (akar masu) **ながら**、KK2',
        explanationId:
          'Menyatakan dua kegiatan dilakukan bersamaan oleh satu pelaku (KK2 adalah fokus utama).',
        examples: [
          {
            jpKana: 'おんがく **を** きき **ながら**、べんきょうします。',
            meaningId: 'Saya belajar sambil mendengarkan musik.',
            particleNotes: [
              { particle: 'を', role: 'Objek langsung aksi mendengarkan.' },
              { particle: 'ながら', role: 'Penanda dua aktivitas simultan ("sambil").' },
            ],
          },
        ],
      },
      {
        pattern: 'Kalimat **し**、Kalimat **し**',
        explanationId:
          'Menyebutkan beberapa sifat atau alasan sekaligus ("sudah ..., lagi pula ...").',
        examples: [
          {
            jpKana: 'この へや **は** ひろい **し**、えき **から** ちかい **し**、とても いい です。',
            meaningId: 'Kamar ini sudah luas, dekat dari stasiun pula, sangat bagus.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik kamar.' },
              { particle: 'し', role: 'Penghubung alasan secara bertingkat.' },
              { particle: 'から', role: 'Penanda titik acuan jarak ("dari stasiun").' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 29,
    codeLabel: 'Bab 29',
    title: 'Keadaan Alami KK (Intransitif)-ています & Tuntas ～てしまいます',
    topic: 'Menyatakan kondisi benda yang tampak sekarang serta aksi yang terlanjur/selesai tuntas',
    pageHint: 22,
    grammar: [
      {
        pattern: 'KB **が** KK (Intransitif)-て います',
        explanationId:
          'Menggambarkan keadaan benda saat ini akibat peristiwa yang sudah terjadi. Subjek benda ditandai **が**.',
        examples: [
          {
            jpKana: 'まど **が** あいて います。',
            meaningId: 'Jendelanya dalam keadaan terbuka.',
            particleNotes: [
              { particle: 'が', role: 'Penanda subjek benda yang berada dalam kondisi tersebut.' },
            ],
          },
        ],
      },
      {
        pattern: 'KK-て しまいます / しまいました',
        explanationId:
          'Menyatakan aksi selesai tuntas seluruhnya, atau penyesalan karena terlanjur terjadi.',
        examples: [
          {
            jpKana: 'しゅくだい **は** もう ぜんぶ やって しまいました。',
            meaningId: 'PR sudah saya kerjakan tuntas semuanya.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik PR yang dibahas.' },
            ],
          },
          {
            jpKana: 'パスポート **を** なくして しまいました。',
            meaningId: 'Saya terlanjur menghilangkan paspor.',
            particleNotes: [
              { particle: 'を', role: 'Objek yang hilang (dengan rasa menyesal).' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 30,
    codeLabel: 'Bab 30',
    title: 'Kondisi Disiapkan ～てあります & Persiapan ～ておきます',
    topic: 'Membedakan hasil tindakan disengaja (~てあります) dan langkah persiapan (~ておきます)',
    pageHint: 26,
    grammar: [
      {
        pattern: 'KB **が** KK (Transitif)-て あります',
        explanationId:
          'Menunjukkan hasil tindakan seseorang yang sengaja disiapkan. Objek asli **を** berganti menjadi **が**.',
        examples: [
          {
            jpKana: 'つくえ **の** うえ **に** メモ **が** おいて あります。',
            meaningId: 'Di atas meja sudah diletakkan catatan.',
            particleNotes: [
              { particle: 'の', role: 'Penghubung posisi "di atas meja".' },
              { particle: 'に', role: 'Penanda lokasi keberadaan benda.' },
              { particle: 'が', role: 'Subjek benda yang sengaja diletakkan.' },
            ],
          },
        ],
      },
      {
        pattern: 'KK-て おきます',
        explanationId:
          'Melakukan suatu tindakan lebih awal untuk persiapan menghadapi kegiatan berikutnya.',
        examples: [
          {
            jpKana: 'りょこう **の** まえ **に** きっぷ **を** かって おきます。',
            meaningId: 'Sebelum berangkat wisata, saya membeli tiket terlebih dahulu.',
            particleNotes: [
              { particle: 'の', role: 'Penghubung keterangan waktu ("sebelum wisata").' },
              { particle: 'に', role: 'Penanda titik waktu.' },
              { particle: 'を', role: 'Objek yang disiapkan (tiket).' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 31,
    codeLabel: 'Bab 31',
    title: 'Bentuk Maksud (Ikoukei) ～ようとおもっています & Rencana ～つもり',
    topic: 'Menyatakan niat, rencana pribadi, dan jadwal pasti',
    pageHint: 30,
    grammar: [
      {
        pattern: 'KK (Maksud) **と** おもって います',
        explanationId:
          'Menyatakan niat atau tekad yang sudah dipikirkan pembicara.',
        examples: [
          {
            jpKana: 'なつやすみ **に** きょうと **へ** いこう **と** おもって います。',
            meaningId: 'Pada liburan musim panas saya berniat pergi ke Kyoto.',
            particleNotes: [
              { particle: 'に', role: 'Penanda waktu liburan.' },
              { particle: 'へ', role: 'Penanda arah tujuan perjalanan.' },
              { particle: 'と', role: 'Penanda isi niat yang dipikirkan.' },
            ],
          },
        ],
      },
      {
        pattern: 'KK (Kamus/ない) つもり です / KB **の** よてい です',
        explanationId:
          'Menyatakan rencana pasti (**つもり**) atau jadwal resmi (**よてい**).',
        examples: [
          {
            jpKana: 'らいねん **は** にほん **へ** いく つもり です。',
            meaningId: 'Tahun depan saya berencana pergi ke Jepang.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik waktu.' },
              { particle: 'へ', role: 'Penanda arah tujuan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 32,
    codeLabel: 'Bab 32',
    title: 'Nasihat ～ほうがいいです & Dugaan ～でしょう / ～かもしれません',
    topic: 'Memberi saran pilihan yang lebih baik serta menyatakan perkiraan',
    pageHint: 34,
    grammar: [
      {
        pattern: 'KK-た / KK-ない ほう **が** いい です',
        explanationId:
          'Dipakai untuk menyarankan pilihan yang sebaiknya dilakukan (pakai bentuk -た) atau dihindari (bentuk -ない).',
        examples: [
          {
            jpKana: 'ねつ **が** ある とき **は**、はやく ねた ほう **が** いい です **よ**。',
            meaningId: 'Saat demam, sebaiknya Anda tidur lebih cepat lho.',
            particleNotes: [
              { particle: 'が', role: 'Penanda subjek keluhan (demam).' },
              { particle: 'は', role: 'Penanda topik kondisi waktu.' },
              { particle: 'が', role: 'Penanda perbandingan sisi yang lebih baik.' },
              { particle: 'よ', role: 'Penegas saran perhatian.' },
            ],
          },
        ],
      },
      {
        pattern: 'Bentuk Biasa + でしょう / かもしれません',
        explanationId:
          '**でしょう** bernuansa dugaan cukup kuat ("kemungkinan besar"), sedangkan **かもしれません** bermakna "mungkin saja" (~50%).',
        examples: [
          {
            jpKana: 'あした **は** あめ **が** ふる かもしれません。',
            meaningId: 'Besok mungkin saja turun hujan.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik hari esok.' },
              { particle: 'が', role: 'Penanda subjek hujan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 33,
    codeLabel: 'Bab 33',
    title: 'Bentuk Perintah (Meireikei), Larangan ～な, & Kutipan ～と',
    topic: 'Memahami rambu instruksi singkat dan menerjemahkan arti tulisan/kata',
    pageHint: 38,
    grammar: [
      {
        pattern: 'KK (Perintah) / KK (Kamus) な / ～**と** かいて あります',
        explanationId:
          'Bentuk perintah & larangan dipakai di rambu atau keadaan darurat. Untuk mengutip tulisan rambu atau arti kata, gunakan partikel **と**.',
        examples: [
          {
            jpKana: 'あそこ **に** 「とまれ」 **と** かいて あります。',
            meaningId: 'Di sana tertulis "Berhenti".',
            particleNotes: [
              { particle: 'に', role: 'Penanda tempat tulisan tertera.' },
              { particle: 'と', role: 'Penanda kutipan isi teks.' },
            ],
          },
          {
            jpKana: 'あぶない **から**、ここ **に** はいる な。',
            meaningId: 'Karena berbahaya, jangan masuk ke sini!',
            particleNotes: [
              { particle: 'から', role: 'Penanda alasan larangan.' },
              { particle: 'に', role: 'Penanda titik masuk terlarang.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 34,
    codeLabel: 'Bab 34',
    title: 'Mengikuti Contoh ～とおりに, Urutan ～あとで, & Cara ～ないで',
    topic: 'Melakukan aksi sesuai petunjuk serta menyatakan opsi tanpa melakukan sesuatu',
    pageHint: 42,
    grammar: [
      {
        pattern: 'KK-た / KB **の** とおり **に** / ～あと **で**',
        explanationId:
          '**とおりに** berarti persis sesuai contoh/petunjuk; **あとで** berarti setelah kegiatan selesai.',
        examples: [
          {
            jpKana: 'せんせい **の** とおり **に** かいて ください。',
            meaningId: 'Tolong tulis persis seperti contoh guru.',
            particleNotes: [
              { particle: 'の', role: 'Penghubung kata benda sebelum とおりに.' },
              { particle: 'に', role: 'Penanda kesesuaian cara.' },
            ],
          },
          {
            jpKana: 'あさごはん **を** たべない **で**、かいしゃ **へ** いきます。',
            meaningId: 'Saya pergi ke perusahaan tanpa makan sarapan.',
            particleNotes: [
              { particle: 'を', role: 'Objek sarapan.' },
              { particle: 'で', role: 'Bagian bentuk ～ないで ("tanpa melakukan ...").' },
              { particle: 'へ', role: 'Penanda arah tujuan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 35,
    codeLabel: 'Bab 35',
    title: 'Bentuk Syarat ～ば, Topik Kondisi ～なら, & ～ば～ほど',
    topic: 'Menyatakan syarat logis, saran spesifik topik, serta perbandingan bertingkat',
    pageHint: 46,
    grammar: [
      {
        pattern: 'KK-ば / KS-ければ / KB なら',
        explanationId:
          'Bentuk syarat **～ば** menekankan kondisi yang harus dipenuhi agar hasil terjadi; **なら** dipakai menanggapi topik dari lawan bicara.',
        examples: [
          {
            jpKana: 'まいにち れんしゅうすれば、じょうず **に** なります。',
            meaningId: 'Jika berlatih setiap hari, Anda akan menjadi mahir.',
            particleNotes: [
              { particle: 'に', role: 'Penanda hasil perubahan kemampuan.' },
            ],
          },
          {
            jpKana: 'カメラ **を** かう なら、しんじゅく **が** いい です **よ**。',
            meaningId: 'Kalau mau membeli kamera, Shinjuku bagus lho.',
            particleNotes: [
              { particle: 'を', role: 'Objek langsung kata kerja membeli.' },
              { particle: 'が', role: 'Penanda pilihan tempat terbaik.' },
              { particle: 'よ', role: 'Penegas saran kepada lawan bicara.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 36,
    codeLabel: 'Bab 36',
    title: 'Tujuan ～ように, Perubahan ～ようになる, & Usaha ～ようにする',
    topic: 'Membedakan perubahan kemampuan alami dan kebiasaan yang diusahakan',
    pageHint: 50,
    grammar: [
      {
        pattern: 'KK (Kamus/Potensial/ない) よう **に** なる / する',
        explanationId:
          '**ようになる** menyatakan perubahan kemampuan/keadaan; **ようにする** menyatakan upaya membiasakan diri.',
        examples: [
          {
            jpKana: 'にほんご **が** じょうず **に** はなせる よう **に** なりました。',
            meaningId: 'Saya sudah menjadi bisa berbicara bahasa Jepang dengan lancar.',
            particleNotes: [
              { particle: 'が', role: 'Penanda subjek kemampuan potensial.' },
              { particle: 'に', role: 'Penanda keterangan cara dan hasil pada ようになる.' },
            ],
          },
          {
            jpKana: 'まいにち うんどうする よう **に** して います。',
            meaningId: 'Saya berusaha membiasakan berolahraga setiap hari.',
            particleNotes: [
              { particle: 'に', role: 'Pengikat pola pembiasaan ようにする.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 37,
    codeLabel: 'Bab 37',
    title: 'Kalimat Pasif (Ukemikei)',
    topic: 'Subjek sebagai pihak penerima tindakan dan keterangan pencipta karya',
    pageHint: 54,
    grammar: [
      {
        pattern: 'KB1 **は** KB2 **に** KK (Pasif) / KB **に** よって',
        explanationId:
          'Dalam kalimat pasif ("di-..."), pelaku ditandai **に**. Untuk karya/penemuan penting dipakai **に よって**.',
        examples: [
          {
            jpKana: 'わたし **は** せんせい **に** ほめられました。',
            meaningId: 'Saya dipuji oleh guru.',
            particleNotes: [
              { particle: 'は', role: 'Topik penerima pujian.' },
              { particle: 'に', role: 'Penanda pelaku aksi dalam kalimat pasif.' },
            ],
          },
          {
            jpKana: 'この くるま **は** にほん **で** つくられました。',
            meaningId: 'Mobil ini dibuat di Jepang.',
            particleNotes: [
              { particle: 'は', role: 'Topik benda hasil buatan.' },
              { particle: 'で', role: 'Penanda lokasi proses pembuatan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 38,
    codeLabel: 'Bab 38',
    title: 'Nominalisasi Kata Kerja dengan の (～のは / ～のが / ～のを)',
    topic: 'Mengubah klausa kerja menjadi subjek, topik, atau objek kalimat',
    pageHint: 58,
    grammar: [
      {
        pattern: 'KK (Biasa) + **の** **は** / **が** / **を** ~',
        explanationId:
          'Membungkus kata kerja bentuk biasa dengan **の** menjadikannya kata benda abstrak agar bisa menerima partikel **は**, **が**, atau **を**.',
        examples: [
          {
            jpKana: 'わたし **は** うた **を** うたう **の** **が** すき です。',
            meaningId: 'Saya suka bernyanyi lagu.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik pemilik rasa suka.' },
              { particle: 'を', role: 'Objek dalam klausa ("menyanyikan lagu").' },
              { particle: 'の', role: 'Mengubah aksi うたう menjadi kata benda.' },
              { particle: 'が', role: 'Penanda hal yang disukai.' },
            ],
          },
          {
            jpKana: 'てがみ **に** きって **を** はる **の** **を** わすれました。',
            meaningId: 'Saya lupa menempelkan prangko pada surat.',
            particleNotes: [
              { particle: 'に', role: 'Titik sasaran tempat menempel.' },
              { particle: 'の', role: 'Nominalisasi tindakan menempel.' },
              { particle: 'を', role: 'Objek yang terlupa untuk dilakukan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 39,
    codeLabel: 'Bab 39',
    title: 'Penyebab Perasaan ～て / ～くて / ～で & Alasan Sopan ～ので',
    topic: 'Menghubungkan sebab peristiwa/emosi serta alasan yang halus',
    pageHint: 62,
    grammar: [
      {
        pattern: 'KK-て / KS-くて / KB で ~ / Bentuk Biasa + **ので**',
        explanationId:
          'Bentuk -て dipakai ketika sebab menimbulkan reaksi/keadaan otomatis (kaget, senang, telat), sedangkan **ので** memberi alasan sopan.',
        examples: [
          {
            jpKana: 'ニュース **を** きいて、びっくり しました。',
            meaningId: 'Mendengar berita itu, saya terkejut.',
            particleNotes: [
              { particle: 'を', role: 'Objek berita yang didengar.' },
            ],
          },
          {
            jpKana: 'ようじ **が** ある **ので**、おさき **に** しつれいします。',
            meaningId: 'Karena ada urusan, saya permisi pulang duluan.',
            particleNotes: [
              { particle: 'が', role: 'Penanda subjek adanya urusan.' },
              { particle: 'ので', role: 'Penghubung alasan sopan yang lembut.' },
              { particle: 'に', role: 'Penanda urutan pulang lebih dulu.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 40,
    codeLabel: 'Bab 40',
    title: 'Pertanyaan Sisipan ～かどうか & Mencoba ～てみます',
    topic: 'Menyisipkan klausa tanya ke dalam kalimat serta mencoba pengalaman baru',
    pageHint: 66,
    grammar: [
      {
        pattern: 'Biasa **か** どう **か** / Kata Tanya ~ Biasa **か**',
        explanationId:
          'Menyisipkan pertanyaan ya/tidak (**かどうか**) atau kata tanya (**～か**) ke depan kata kerja seperti tahu, tanya, atau cek.',
        examples: [
          {
            jpKana: 'あした テスト **が** ある **か** どう **か** しりません。',
            meaningId: 'Saya tidak tahu apakah besok ada ujian atau tidak.',
            particleNotes: [
              { particle: 'が', role: 'Subjek ujian.' },
              { particle: 'か', role: 'Penanda klausa tanya ya/tidak di dalam kalimat.' },
            ],
          },
          {
            jpKana: 'この くつ **を** はいて みても いい です **か**。',
            meaningId: 'Bolehkah saya mencoba memakai sepatu ini?',
            particleNotes: [
              { particle: 'を', role: 'Objek sepatu yang dicoba.' },
              { particle: 'か', role: 'Penanda permintaan izin.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 41,
    codeLabel: 'Bab 41',
    title: 'Memberi & Menerima Sopan (いただきます / くださいます)',
    topic: 'Tingkatan kesopanan saat menerima atau memberi bantuan/barang',
    pageHint: 70,
    grammar: [
      {
        pattern: 'KB **に** KK-て いただきました / KB **が** KK-て くださいました',
        explanationId:
          '**いただきます** dipakai merendah saat menerima dari atasan/guru; **くださいます** dipakai menghormati pihak pemberi.',
        examples: [
          {
            jpKana: 'ぶちょう **に** にほんご **を** なおして いただきました。',
            meaningId: 'Saya diperbaiki bahasa Jepangnya oleh kepala bagian.',
            particleNotes: [
              { particle: 'に', role: 'Penanda pihak pemberi kebaikan/bantuan.' },
              { particle: 'を', role: 'Objek yang dikoreksi.' },
            ],
          },
          {
            jpKana: 'せんせい **が** じしょ **を** かして くださいました。',
            meaningId: 'Guru (dengan baik hati) meminjami saya kamus.',
            particleNotes: [
              { particle: 'が', role: 'Penanda subjek guru yang memberi bantuan.' },
              { particle: 'を', role: 'Objek kamus yang dipinjamkan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 42,
    codeLabel: 'Bab 42',
    title: 'Tujuan ～ために & Kegunaan ～のに',
    topic: 'Membedakan tujuan demi sesuatu (ために) dengan fungsi kegunaan alat/waktu (のに)',
    pageHint: 74,
    grammar: [
      {
        pattern: 'KK (Kamus) / KB **の** ため **に** vs KK (Kamus) **のに**',
        explanationId:
          '**ために** menyatakan tujuan ("demi ...") yang dikendalikan keinginan; **のに** menyatakan kegunaan alat atau jumlah waktu/biaya yang dibutuhkan.',
        examples: [
          {
            jpKana: 'じぶん **の** みせ **を** もつ ため **に**、ちょきんして います。',
            meaningId: 'Demi memiliki toko sendiri, saya sedang menabung.',
            particleNotes: [
              { particle: 'の', role: 'Penghubung kepemilikan ("toko sendiri").' },
              { particle: 'を', role: 'Objek langsung memiliki toko.' },
              { particle: 'に', role: 'Bagian frasa tujuan ために.' },
            ],
          },
          {
            jpKana: 'この はさみ **は** はな **を** きる **のに** つかいます。',
            meaningId: 'Gunting ini dipakai untuk memotong bunga.',
            particleNotes: [
              { particle: 'は', role: 'Topik benda alat (gunting).' },
              { particle: 'を', role: 'Objek bunga.' },
              { particle: 'のに', role: 'Penanda kegunaan fungsi alat ("untuk").' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 43,
    codeLabel: 'Bab 43',
    title: 'Kelihatan Hampir/Tampak ～そうです & Pergi Kembali ～てきます',
    topic: 'Menyatakan kesan visual langsung serta aksi keluar lalu kembali ke tempat asal',
    pageHint: 78,
    grammar: [
      {
        pattern: 'KK (akar masu) / KS (tanpa い/な) + そう です',
        explanationId:
          'Untuk kata kerja, **～そうです** berarti "kelihatannya hampir/akan segera terjadi". Untuk kata sifat, berarti "kelihatannya ...".',
        examples: [
          {
            jpKana: 'いま **にも** あめ **が** ふり そう です。',
            meaningId: 'Kelihatannya sebentar lagi akan turun hujan.',
            particleNotes: [
              { particle: 'が', role: 'Subjek hujan yang tampaknya segera turun.' },
            ],
          },
          {
            jpKana: 'ちょっと コーヒー **を** かって きます。',
            meaningId: 'Saya pergi membeli kopi sebentar (lalu kembali ke sini).',
            particleNotes: [
              { particle: 'を', role: 'Objek kopi yang dibeli.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 44,
    codeLabel: 'Bab 44',
    title: 'Terlalu ～すぎます, Mudah/Sulit ～やすい/にくい, & Memilih ～にする',
    topic: 'Menyatakan kadar berlebih, kemudahan penggunaan, dan keputusan pilihan',
    pageHint: 82,
    grammar: [
      {
        pattern: 'KK (akar masu) + すぎます / やすい / にくい · KB **に** する',
        explanationId:
          'Menempel langsung ke akar kata kerja bentuk masu (atau akar kata sifat). Untuk memilih menu/opsi, gunakan **KB にします**.',
        examples: [
          {
            jpKana: 'この じしょ **は** とても つかいやすい です。',
            meaningId: 'Kamus ini sangat mudah digunakan.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik kamus yang dinilai.' },
            ],
          },
          {
            jpKana: 'きょう **の** ひるごはん **は** カレー **に** します。',
            meaningId: 'Makan siang hari ini saya pilih kari saja.',
            particleNotes: [
              { particle: 'の', role: 'Penghubung waktu makan siang.' },
              { particle: 'は', role: 'Topik makan siang.' },
              { particle: 'に', role: 'Penanda pilihan yang diputuskan (～にします).' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 45,
    codeLabel: 'Bab 45',
    title: 'Apabila Terjadi Kasus ～ばあいは & Kontras ～のに',
    topic: 'Menjelaskan prosedur kondisi khusus (ばあいは) dan hasil berlawanan dari dugaan (のに)',
    pageHint: 85,
    grammar: [
      {
        pattern: 'Bentuk Biasa / KB **の** ばあい **は** / Bentuk Biasa + **のに**',
        explanationId:
          '**ばあいは** sering dipakai di panduan/aturan ("dalam kasus apabila ..."). **のに** bernuansa kecewa atau heran ("padahal ...").',
        examples: [
          {
            jpKana: 'かじ **の** ばあい **は**、エレベーター **を** つかわない で ください。',
            meaningId: 'Apabila terjadi kebakaran, jangan gunakan lift.',
            particleNotes: [
              { particle: 'の', role: 'Penghubung kata benda sebelum ばあい.' },
              { particle: 'は', role: 'Penanda topik skenario darurat.' },
              { particle: 'を', role: 'Objek lift.' },
            ],
          },
          {
            jpKana: 'いっしょうけんめい べんきょうした **のに**、テスト **が** できませんでした。',
            meaningId: 'Padahal sudah belajar sungguh-sungguh, saya tidak bisa mengerjakan ujian.',
            particleNotes: [
              { particle: 'のに', role: 'Penghubung kontras bernuansa kecewa ("padahal").' },
              { particle: 'が', role: 'Penanda objek kemampuan ujian.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 46,
    codeLabel: 'Bab 46',
    title: 'Titik Waktu ～ところです, Baru Saja ～ばかり, & Keyakinan ～はず',
    topic: 'Ketepatan fase waktu aksi dan dugaan berdasar fakta logis',
    pageHint: 88,
    grammar: [
      {
        pattern: 'KK (Kamus/ている/た) ところ です / KK-た ばかり です / ～はず です',
        explanationId:
          '**ところです** menandai tepat saat akan/sedang/baru selesai. **ばかり** menekankan rasa masih baru saja terjadi. **はずです** menyatakan keyakinan beralasan.',
        examples: [
          {
            jpKana: 'いま **から** ひるごはん **を** たべる ところ です。',
            meaningId: 'Sekarang saya tepat baru akan makan siang.',
            particleNotes: [
              { particle: 'から', role: 'Penanda titik mula saat ini ("mulai sekarang").' },
              { particle: 'を', role: 'Objek makan siang.' },
            ],
          },
          {
            jpKana: 'かれ **は** きょう くる はず です **よ**。',
            meaningId: 'Dia seharusnya datang hari ini lho (berdasar jadwal/janji).',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik orangnya.' },
              { particle: 'よ', role: 'Penegas keyakinan kepada lawan bicara.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 47,
    codeLabel: 'Bab 47',
    title: 'Kabar Berita ～そうです & Pengamatan Indra ～ようです',
    topic: 'Membedakan info yang didengar dari sumber lain vs kesimpulan dari pengamatan sendiri',
    pageHint: 91,
    grammar: [
      {
        pattern: 'Bentuk Biasa + そう です (Kabar) / Bentuk Biasa + よう です (Tampak)',
        explanationId:
          '**そうです** di belakang bentuk biasa utuh melaporkan kabar dari berita/orang lain ("katanya ..."). **ようです** berasal dari pengamatan pribadi ("tampaknya ...").',
        examples: [
          {
            jpKana: 'てんきよほう **に** よる **と**、あした **は** さむい そう です。',
            meaningId: 'Menurut prakiraan cuaca, katanya besok dingin.',
            particleNotes: [
              { particle: 'に', role: 'Bagian pola sumber informasi 〜によると.' },
              { particle: 'と', role: 'Penanda acuan sumber berita.' },
              { particle: 'は', role: 'Topik hari esok.' },
            ],
          },
          {
            jpKana: 'だれ **か** へや **に** いる よう です。',
            meaningId: 'Tampaknya ada seseorang di dalam kamar.',
            particleNotes: [
              { particle: 'か', role: 'Pembentuk kata ganti tak tentu ("seseorang").' },
              { particle: 'に', role: 'Penanda lokasi keberadaan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 48,
    codeLabel: 'Bab 48',
    title: 'Bentuk Kausatif (Shiekikei): Menyuruh / Mengizinkan',
    topic: 'Meminta, menugaskan, atau memberi izin seseorang melakukan suatu aksi',
    pageHint: 94,
    grammar: [
      {
        pattern: 'KB1 **は** KB2 **に** / **を** KK (Kausatif) / ～させて いただけません **か**',
        explanationId:
          'Jika KK punya objek **を**, pelakunya ditandai **に**; jika KK intransitif, pelakunya ditandai **を**. Bentuk **～させていただけませんか** dipakai untuk meminta izin.',
        examples: [
          {
            jpKana: 'ぶちょう **は** わたし **に** しゅっちょう **を** させました。',
            meaningId: 'Kepala bagian menugaskan saya melakukan perjalanan dinas.',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik pihak yang memberi tugas.' },
              { particle: 'に', role: 'Penanda orang yang disuruh/diberi tugas.' },
              { particle: 'を', role: 'Objek perjalanan dinas.' },
            ],
          },
          {
            jpKana: 'あした やすませて いただけません **か**。',
            meaningId: 'Bolehkah saya meminta izin libur besok?',
            particleNotes: [
              { particle: 'か', role: 'Penanda permintaan izin yang sangat sopan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 49,
    codeLabel: 'Bab 49',
    title: 'Bahasa Hormat Meninggikan Lawan (Sonkeigo)',
    topic: 'Mengubah kata kerja menjadi bentuk hormat untuk tindakan atasan/tamu',
    pageHint: 97,
    grammar: [
      {
        pattern: 'お + KK (akar masu) **に** なります / KK (Pasif Hormat)',
        explanationId:
          'Sonkeigo dipakai untuk meninggikan tindakan orang lain (atasan, tamu, guru), bukan untuk diri sendiri.',
        examples: [
          {
            jpKana: 'しゃちょう **は** もう おかえり **に** なりました。',
            meaningId: 'Direktur sudah pulang (bahasa hormat).',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik pihak yang dihormati.' },
              { particle: 'に', role: 'Bagian wajib pola hormat お〜になります.' },
            ],
          },
          {
            jpKana: 'せんせい **は** まいにち コーヒー **を** めしあがります **か**。',
            meaningId: 'Apakah guru setiap hari minum kopi? (kata khusus hormat)',
            particleNotes: [
              { particle: 'は', role: 'Penanda topik guru.' },
              { particle: 'を', role: 'Objek kopi.' },
              { particle: 'か', role: 'Penanda pertanyaan sopan.' },
            ],
          },
        ],
      },
    ],
  },
  {
    unitNumber: 50,
    codeLabel: 'Bab 50',
    title: 'Bahasa Merendahkan Diri Sendiri (Kenjougo)',
    topic: 'Menunjukkan kerendahan hati saat membicarakan tindakan diri sendiri kepada pihak terhormat',
    pageHint: 100,
    grammar: [
      {
        pattern: 'お + KK (akar masu) します / Kata Khusus Merendah',
        explanationId:
          'Kenjougo dipakai untuk tindakan pembicara sendiri yang berkaitan dengan tamu, klien, atau atasan.',
        examples: [
          {
            jpKana: 'にもつ **を** おもち しましょう **か**。',
            meaningId: 'Bolehkah saya bawakan barang Anda? (sopan merendah)',
            particleNotes: [
              { particle: 'を', role: 'Penanda objek barang bawaan tamu.' },
              { particle: 'か', role: 'Penanda tawaran bantuan.' },
            ],
          },
          {
            jpKana: 'あした １０じ **に** うかがいます。',
            meaningId: 'Besok pukul 10 saya akan berkunjung (merendah dari いきます).',
            particleNotes: [
              { particle: 'に', role: 'Penanda waktu kunjungan.' },
            ],
          },
        ],
      },
    ],
  },
];
