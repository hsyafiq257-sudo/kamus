import { BookGrammarUnit } from '@/src/types/learning';

/**
 * Rich structured Bunpou units for:
 * 003 — Tae Kim's Japanese Grammar Guide (8 topik)
 * 004 — Cure Dolly Complete Grammar Series Transcript (8 pelajaran)
 * 006 — JLPT N3 日本語の森 (8 pola inti)
 * 007 — JLPT N2 日本語の森 (8 pola inti)
 * 008 — JLPT N1 日本語の森 (8 pola inti)
 * 001 — 中学理科が面白いほどわかる本 (6 topik pola kalimat Rika)
 *
 * Strictly Bunpou-focused, 100% Hiragana/Katakana (ZERO Kanji), bold **particles**.
 */
export const EXTRA_BOOK_UNITS: Record<string, BookGrammarUnit[]> = {
  '003': [
    {
      unitNumber: 1,
      codeLabel: 'Bagian 1',
      title: 'Partikel Topik は vs Penegas Subjek が',
      topic: 'Membedakan konteks pembicaraan lama (は) dan identifikasi fokus baru (が)',
      pageHint: 42,
      grammar: [
        {
          pattern: 'Topik **は** ~ / Penegas Subjek **が** ~',
          explanationId:
            'Tae Kim menekankan bahwa **は** menetapkan topik umum ("mengenai ..."), sedangkan **が** menyoroti subjek spesifik yang menjawab pertanyaan siapa atau apa.',
          examples: [
            {
              jpKana: 'わたし **は** がくせい です。',
              meaningId: 'Kalau saya, saya adalah pelajar.',
              particleNotes: [
                { particle: 'は', role: 'Menetapkan "saya" sebagai topik kalimat.' },
              ],
            },
            {
              jpKana: 'だれ **が** がくせい です **か**。わたし **が** がくせい です。',
              meaningId: 'Siapa yang pelajar? — Sayalah yang pelajarnya.',
              particleNotes: [
                { particle: 'が', role: 'Mengidentifikasi pelaku spesifik.' },
                { particle: 'か', role: 'Penanda pertanyaan.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 2,
      codeLabel: 'Bagian 2',
      title: 'Kata Sifat (-い / -な) & Predikat Nominal だ',
      topic: 'Memahami aturan penghubung kata sifat dan ragam biasa vs sopan',
      pageHint: 68,
      grammar: [
        {
          pattern: 'KS-**な** KB / KS-い KB / KB **だ** (biasa)',
          explanationId:
            'Kata sifat -na mempertahankan **な** sebelum kata benda, sedangkan kata sifat -i menempel langsung. Di ragam biasa, predikat nominal memakai **だ** (atau **だった** untuk lampau).',
          examples: [
            {
              jpKana: 'しずか **な** まち **に** すんで います。',
              meaningId: 'Saya tinggal di kota yang tenang.',
              particleNotes: [
                { particle: 'な', role: 'Pengikat kata sifat -na sebelum kata benda まち.' },
                { particle: 'に', role: 'Penanda lokasi tempat tinggal.' },
              ],
            },
            {
              jpKana: 'きのう **は** ひま **じゃ** なかった。',
              meaningId: 'Kemarin saya tidak senggang. (ragam biasa)',
              particleNotes: [
                { particle: 'は', role: 'Penanda topik waktu.' },
                { particle: 'じゃ', role: 'Penanda sangkalan kasual sebelum なかった.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 3,
      codeLabel: 'Bagian 3',
      title: 'Partikel Aksi Dasar: を, に, へ, dan で',
      topic: 'Pemetaan peran kata benda terhadap kata kerja (objek, tujuan, lokasi, alat)',
      pageHint: 96,
      grammar: [
        {
          pattern: 'Tempat **で** + Objek **を** + Arah **に** / **へ** + KK',
          explanationId:
            '**を** menandai objek yang dikenai tindakan, **に** titik target/waktu, **へ** arah perjalanan, dan **で** lokasi aksi atau sarana.',
          examples: [
            {
              jpKana: 'としょかん **で** ともだち **に** ほん **を** かしました。',
              meaningId: 'Di perpustakaan, saya meminjamkan buku kepada teman.',
              particleNotes: [
                { particle: 'で', role: 'Lokasi berlangsungnya tindakan meminjamkan.' },
                { particle: 'に', role: 'Penerima buku ("kepada teman").' },
                { particle: 'を', role: 'Objek langsung yang dipinjamkan (buku).' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 4,
      codeLabel: 'Bagian 4',
      title: 'Sub-Kalimat sebagai Penjelas Kata Benda',
      topic: 'Menempelkan kalimat utuh di depan kata benda tanpa kata sambung "yang"',
      pageHint: 124,
      grammar: [
        {
          pattern: '[Kalimat Biasa] + KB **は** / **が** / **を** ~',
          explanationId:
            'Klausa penjelas diletakkan tepat di depan kata benda menggunakan bentuk biasa (kamus, ない, た).',
          examples: [
            {
              jpKana: 'きのう かった ほん **は** おもしろい です。',
              meaningId: 'Buku yang saya beli kemarin menarik.',
              particleNotes: [
                { particle: 'は', role: 'Menandai seluruh frasa penjelas sebagai topik.' },
              ],
            },
            {
              jpKana: 'あそこ **で** コーヒー **を** のんで いる ひと **は** たなかさん です。',
              meaningId: 'Orang yang sedang minum kopi di sana adalah Saudara Tanaka.',
              particleNotes: [
                { particle: 'で', role: 'Tempat minum di dalam klausa.' },
                { particle: 'を', role: 'Objek minuman (kopi).' },
                { particle: 'は', role: 'Topik kalimat utama.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 5,
      codeLabel: 'Bagian 5',
      title: 'Alasan dengan から vs ので',
      topic: 'Memilih penghubung sebab tegas (から) vs sopan objektif (ので)',
      pageHint: 175,
      grammar: [
        {
          pattern: 'Kalimat **から** / Kalimat **ので**',
          explanationId:
            '**ので** terdengar lebih halus dan objektif saat memberi alasan dibanding **から**. Untuk KB dan KS-na, tambahkan **な** sebelum **ので**.',
          examples: [
            {
              jpKana: 'あした テスト **が** ある **ので**、きょう **は** はやく ねます。',
              meaningId: 'Karena besok ada ujian, hari ini saya tidur lebih cepat.',
              particleNotes: [
                { particle: 'が', role: 'Subjek adanya ujian.' },
                { particle: 'ので', role: 'Penghubung alasan bernuansa lembut.' },
                { particle: 'は', role: 'Kontras topik waktu hari ini.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 6,
      codeLabel: 'Bagian 6',
      title: 'Bentuk Potensial & Keinginan (～たい / ～ほしい)',
      topic: 'Mengekspresikan kemampuan dan hasrat dengan partikel objek が',
      pageHint: 218,
      grammar: [
        {
          pattern: 'KB **が** KK (Potensial) / KK (akar)-たい / KB **が** ほしい',
          explanationId:
            'Keinginan (**～たい**, **ほしい**) dan kemampuan potensial kerap menandai sasarannya dengan partikel **が**.',
          examples: [
            {
              jpKana: 'わたし **は** あたらしい パソコン **が** ほしい です。',
              meaningId: 'Saya menginginkan komputer baru.',
              particleNotes: [
                { particle: 'は', role: 'Topik pemilik keinginan.' },
                { particle: 'が', role: 'Objek yang diinginkan.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 7,
      codeLabel: 'Bagian 7',
      title: 'Empat Jenis Pengandaian (と / ば / たら / なら)',
      topic: 'Memilih konjungsi syarat alami, logis, berurutan waktu, dan kontekstual',
      pageHint: 264,
      grammar: [
        {
          pattern: '～**と** (otomatis) / ～ば (syarat) / ～たら (kalau nanti) / なら (konteks)',
          explanationId:
            '**と** untuk hasil pasti/otomatis; **ば** fokus pada syarat; **たら** paling serbaguna untuk urutan waktu; **なら** merespons topik lawan bicara.',
          examples: [
            {
              jpKana: 'はる **に** なる **と**、あたたかく なります。',
              meaningId: 'Jika sudah masuk musim semi, udara menjadi hangat.',
              particleNotes: [
                { particle: 'に', role: 'Penanda pergantian musim.' },
                { particle: 'と', role: 'Penanda akibat alamiah yang pasti terjadi.' },
              ],
            },
            {
              jpKana: 'じかん **が** あったら、えいが **を** みましょう。',
              meaningId: 'Kalau ada waktu nanti, mari menonton film.',
              particleNotes: [
                { particle: 'が', role: 'Subjek ketersediaan waktu.' },
                { particle: 'を', role: 'Objek film.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 8,
      codeLabel: 'Bagian 8',
      title: 'Memberi & Menerima (あげる / もらう / くれる)',
      topic: 'Menentukan arah bantuan sosial dengan sudut pandang pembicara',
      pageHint: 312,
      grammar: [
        {
          pattern: 'KK-て あげる (memberi) / もらう (menerima) / くれる (diberi untuk kita)',
          explanationId:
            'Saat orang lain melakukan sesuatu untuk pembicara atau keluarga pembicara, gunakan **くれる** (bukan あげる).',
          examples: [
            {
              jpKana: 'ともだち **が** わたし **に** にほんご **を** おしえて くれました。',
              meaningId: 'Teman (dengan baik hati) mengajari saya bahasa Jepang.',
              particleNotes: [
                { particle: 'が', role: 'Subjek teman yang memberi bantuan.' },
                { particle: 'に', role: 'Penerima bantuan (diri pembicara).' },
                { particle: 'を', role: 'Materi yang diajarkan.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  '004': [
    {
      unitNumber: 1,
      codeLabel: 'Pelajaran 1',
      title: 'Mesin Inti Kalimat [A が B] & Zero Pronoun',
      topic: 'Setiap kalimat Jepang bertumpu pada pelaku inti bertanda が',
      pageHint: 12,
      grammar: [
        {
          pattern: 'Pelaku **が** + Predikat (KK / KS / KBだ)',
          explanationId:
            'Cure Dolly menjelaskan bahwa **が** mengikat subjek langsung ke mesin predikat. Jika subjek tidak diucapkan ("zero pronoun"), partikel **が** ikut tersimpan secara mental.',
          examples: [
            {
              jpKana: 'さくら **が** さきます。',
              meaningId: 'Bunga sakura bermekaran.',
              particleNotes: [
                { particle: 'が', role: 'Pengikat pelaku inti ke kata kerja.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 2,
      codeLabel: 'Pelajaran 2',
      title: 'Bendera Topik は di Luar Mesin Inti',
      topic: 'Memahami perbedaan tugas は (topik bahasan) dan が (subjek tata bahasa)',
      pageHint: 24,
      grammar: [
        {
          pattern: '[Topik **は**] + [Subjek **が** + Predikat]',
          explanationId:
            '**は** tidak pernah menjadi subjek mesin inti; ia hanya menetapkan panggung topik ("berbicara tentang ...").',
          examples: [
            {
              jpKana: 'ぞう **は** はな **が** ながい です。',
              meaningId: 'Mengenai gajah, belalainya panjang.',
              particleNotes: [
                { particle: 'は', role: 'Bendera topik utama (gajah).' },
                { particle: 'が', role: 'Subjek inti dari sifat panjang (belalai).' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 3,
      codeLabel: 'Pelajaran 3',
      title: 'Logika Partikel を, に, dan で',
      topic: 'Sasaran langsung aksi (を), titik mendarat/keberadaan (に), dan panggung aksi (で)',
      pageHint: 38,
      grammar: [
        {
          pattern: 'Panggung **で** + Sasaran **に** + Objek **を** + KK',
          explanationId:
            'Dalam model logika Cure Dolly, **に** menunjuk titik statis atau tujuan akhir, sedangkan **で** adalah area batas berlangsungnya aksi.',
          examples: [
            {
              jpKana: 'カフェ **で** ノート **に** なまえ **を** かきます。',
              meaningId: 'Di kafe, saya menulis nama ke buku catatan.',
              particleNotes: [
                { particle: 'で', role: 'Area tempat kegiatan berlangsung.' },
                { particle: 'に', role: 'Titik tujuan tulisan mendarat.' },
                { particle: 'を', role: 'Objek langsung yang ditulis.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 4,
      codeLabel: 'Pelajaran 4',
      title: 'Nominalisasi Aksi dengan の & こと',
      topic: 'Membungkus klausa kerja agar berfungsi seperti kata benda',
      pageHint: 51,
      grammar: [
        {
          pattern: '[Klausa Biasa] **の** / こと **が**・**を** ~',
          explanationId:
            'Partikel nominalisasi **の** atau こと mengubah seluruh aksi menjadi objek atau subjek agar dapat diberi partikel **が** atau **を**.',
          examples: [
            {
              jpKana: 'え **を** かく **の** **が** たのしい です。',
              meaningId: 'Menggambar itu menyenangkan.',
              particleNotes: [
                { particle: 'を', role: 'Objek di dalam klausa anak.' },
                { particle: 'の', role: 'Pembungkus kata kerja menjadi kata benda abstrak.' },
                { particle: 'が', role: 'Subjek inti dari sifat menyenangkan.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 5,
      codeLabel: 'Pelajaran 5',
      title: 'Sambungan -て & Keadaan Berkelanjutan -ている',
      topic: 'Memahami -ている sebagai "memiliki/berada dalam kondisi aksi"',
      pageHint: 63,
      grammar: [
        {
          pattern: 'KK-て + いる (sedang / hasil keadaan)',
          explanationId:
            'Bentuk -て menggandengkan aksi berurutan, dan bersama いる menyatakan keadaan yang sedang berlangsung atau kondisi hasil yang menetap.',
          examples: [
            {
              jpKana: 'でんき **が** ついて います。',
              meaningId: 'Lampunya sedang menyala.',
              particleNotes: [
                { particle: 'が', role: 'Subjek benda yang berada dalam kondisi menyala.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 6,
      codeLabel: 'Pelajaran 6',
      title: 'Kalimat Reseptif / Pasif (～られる)',
      topic: 'Melihat pasif Jepang sebagai penerimaan aksi dari sumber bertanda に',
      pageHint: 74,
      grammar: [
        {
          pattern: 'Penerima **は** / **が** Sumber **に** KK-られる',
          explanationId:
            'Subjek menerima dampak aksi yang datang dari pelaku bertanda **に**.',
          examples: [
            {
              jpKana: 'ねこ **が** いぬ **に** おいかけられました。',
              meaningId: 'Kucing itu dikejar oleh anjing.',
              particleNotes: [
                { particle: 'が', role: 'Subjek yang menerima tindakan.' },
                { particle: 'に', role: 'Sumber asal aksi (anjing).' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 7,
      codeLabel: 'Pelajaran 7',
      title: 'Kausatif (～させる) & Menyebabkan Aksi',
      topic: 'Struktur menyuruh atau membiarkan pelaku lain menjalankan aksi',
      pageHint: 86,
      grammar: [
        {
          pattern: 'Pengarah **は** Pelaksana **に** / **を** KK-させる',
          explanationId:
            'Bentuk kausatif menandai pembawa aksi oleh pelaksana bertanda **に** (jika ada objek **を**) atau **を** (jika intransitif).',
          examples: [
            {
              jpKana: 'はは **は** こども **に** やさい **を** たべさせました。',
              meaningId: 'Ibu menyuruh anak makan sayur.',
              particleNotes: [
                { particle: 'は', role: 'Topik pihak pengarah.' },
                { particle: 'に', role: 'Pelaku yang disuruh makan.' },
                { particle: 'を', role: 'Objek makanan (sayur).' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 8,
      codeLabel: 'Pelajaran 8',
      title: 'Klausa Kutipan & Pikiran dengan と',
      topic: 'Menutup isi kutipan ucapan atau pikiran sebelum いう / おもう',
      pageHint: 96,
      grammar: [
        {
          pattern: '[Isi Kalimat] **と** いいます / おもいます',
          explanationId:
            'Partikel **と** berfungsi seperti tanda petik yang menempelkan isi pikiran atau perkataan ke kata kerja utama.',
          examples: [
            {
              jpKana: 'にほんご **は** おもしろい **と** おもいます。',
              meaningId: 'Saya berpendapat bahwa bahasa Jepang itu menarik.',
              particleNotes: [
                { particle: 'は', role: 'Topik di dalam isi pikiran.' },
                { particle: 'と', role: 'Penutup kutipan pendapat sebelum おもいます.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  '006': [
    {
      unitNumber: 1,
      codeLabel: 'Pola N3-1',
      title: 'Penyebab Positif ～おかげで & Negatif ～せいで',
      topic: 'Membedakan sebab hasil baik (berkat) dan sebab hasil buruk (gara-gara)',
      pageHint: 48,
      grammar: [
        {
          pattern: 'Biasa + おかげ**で** (baik) / せい**で** (buruk)',
          explanationId:
            'Gunakan **おかげで** saat bersyukur atas hasil baik, dan **せいで** saat menyalahkan penyebab masalah. Kata benda memakai **の** di depannya.',
          examples: [
            {
              jpKana: 'いい せんせい **に** あえた おかげ**で**、にほんご **が** じょうず **に** なりました。',
              meaningId: 'Berkat bertemu guru yang baik, bahasa Jepang saya jadi mahir.',
              particleNotes: [
                { particle: 'に', role: 'Penanda lawan yang ditemui.' },
                { particle: 'で', role: 'Penanda sebab pada おかげで.' },
                { particle: 'が', role: 'Subjek kemampuan yang meningkat.' },
              ],
            },
            {
              jpKana: 'あめ **が** ふる せい**で**、せんたくもの **が** かわきません。',
              meaningId: 'Gara-gara turun hujan, jemuran tidak kering.',
              particleNotes: [
                { particle: 'が', role: 'Subjek hujan.' },
                { particle: 'で', role: 'Penanda penyebab hasil buruk pada せいで.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 2,
      codeLabel: 'Pola N3-2',
      title: 'Perubahan ～ようになる & Pembiasaan ～ようにする',
      topic: 'Membedakan perubahan kemampuan bertahap dengan usaha sadar sehari-hari',
      pageHint: 96,
      grammar: [
        {
          pattern: 'KK (Kamus/Potensial/ない) よう **に** なる / する',
          explanationId:
            '**ようになる** menyoroti hasil perubahan kemampuan, sedangkan **ようにする** menekankan tekad usaha agar terbiasa.',
          examples: [
            {
              jpKana: 'ひらがな **が** すらすら よめる よう **に** なりました。',
              meaningId: 'Saya sudah menjadi bisa membaca Hiragana dengan lancar.',
              particleNotes: [
                { particle: 'が', role: 'Objek kemampuan membaca.' },
                { particle: 'に', role: 'Target hasil perubahan pada ようになる.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 3,
      codeLabel: 'Pola N3-3',
      title: 'Tuntas ～てしまう & Persiapan ～ておく',
      topic: 'Mengungkapkan aksi yang selesai seluruhnya/terlanjur serta persiapan awal',
      pageHint: 152,
      grammar: [
        {
          pattern: 'KK-て しまう / KK-て おく',
          explanationId:
            '**てしまう** bernuansa tuntas atau penyesalan tak sengaja; **ておく** melakukan sesuatu lebih awal sebagai persiapan.',
          examples: [
            {
              jpKana: 'りょこう **の** まえ **に** ホテル **を** よやくして おきます。',
              meaningId: 'Sebelum berwisata, saya memesan hotel terlebih dahulu.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung waktu ("sebelum wisata").' },
                { particle: 'に', role: 'Penanda titik waktu.' },
                { particle: 'を', role: 'Objek hotel yang dipesan.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 4,
      codeLabel: 'Pola N3-4',
      title: 'Keputusan ～ことにする vs Ketetapan ～ことになる',
      topic: 'Membedakan keputusan diri sendiri dengan aturan atau hasil keputusan luar',
      pageHint: 204,
      grammar: [
        {
          pattern: 'KK (Kamus/ない) こと **に** する / なる',
          explanationId:
            '**ことにする** = keputusan pribadi; **ことになる** = keputusan kantor, aturan, atau situasi eksternal.',
          examples: [
            {
              jpKana: 'まいにち ３０ぷん はしる こと **に** しました。',
              meaningId: 'Saya memutuskan untuk berlari 30 menit setiap hari.',
              particleNotes: [
                { particle: 'に', role: 'Penanda ketetapan keputusan pribadi.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 5,
      codeLabel: 'Pola N3-5',
      title: 'Dugaan ～ようだ vs Kabar ～そうだ vs Info ～らしい',
      topic: 'Membedakan sumber dugaan: pengamatan sendiri, laporan langsung, dan kabar umum',
      pageHint: 260,
      grammar: [
        {
          pattern: 'Biasa + よう だ / そう だ / らしい',
          explanationId:
            '**ようだ** berdasarkan bukti yang dilihat/dirasa langsung; **らしい** berdasarkan kabar atau rumor yang terdengar objektif.',
          examples: [
            {
              jpKana: 'あした **の** パーティー **は** ちゅうし らしい です **よ**。',
              meaningId: 'Kabarnya pesta besok dibatalkan lho.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung kata benda waktu.' },
                { particle: 'は', role: 'Topik acara pesta.' },
                { particle: 'よ', role: 'Penegas penyampaian kabar.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 6,
      codeLabel: 'Pola N3-6',
      title: 'Rentang Waktu ～あいだ vs ～あいだに',
      topic: 'Aksi terus-menerus sepanjang periode (あいだ) vs satu momen di tengah periode (あいだに)',
      pageHint: 312,
      grammar: [
        {
          pattern: '～あいだ (terus) vs ～あいだ **に** (sesaat di tengah)',
          explanationId:
            'Tambahkan **に** di belakang あいだ apabila aksi utamanya hanya terjadi sesekali di tengah rentang waktu tersebut.',
          examples: [
            {
              jpKana: 'こども **が** ねて いる あいだ **に**、そうじ **を** しました。',
              meaningId: 'Sementara anak sedang tidur, saya membersihkan ruangan.',
              particleNotes: [
                { particle: 'が', role: 'Subjek yang tidur.' },
                { particle: 'に', role: 'Penanda titik waktu di sela aktivitas lain.' },
                { particle: 'を', role: 'Objek pekerjaan bersih-bersih.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 7,
      codeLabel: 'Pola N3-7',
      title: 'Bukan Berarti ～わけではない & Tak Mungkin ～わけがない',
      topic: 'Menyangkal kesimpulan ekstrem serta menyangkal kemungkinan secara tegas',
      pageHint: 368,
      grammar: [
        {
          pattern: 'Biasa + わけ **では** ない / わけ **が** ない',
          explanationId:
            '**わけではない** meluruskan salah paham ("bukan berarti ..."); **わけがない** menegaskan mustahil terjadi.',
          examples: [
            {
              jpKana: 'あまい もの **が** きらい **な** わけ **では** ありません。',
              meaningId: 'Bukan berarti saya membenci makanan manis.',
              particleNotes: [
                { particle: 'が', role: 'Objek rasa tidak suka.' },
                { particle: 'な', role: 'Penghubung KS-na sebelum わけ.' },
                { particle: 'では', role: 'Penanda penyangkalan nuansa ("bukan berarti").' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 8,
      codeLabel: 'Pola N3-8',
      title: 'Sedang / Baru Saja ～ところだ & Hampir Terjadi ～ばかりだ',
      topic: 'Menunjukkan fase waktu kegiatan serta kejadian yang baru saja berlalu',
      pageHint: 412,
      grammar: [
        {
          pattern: 'KK-て いる ところ だ / KK-た ばかり だ',
          explanationId:
            '**ているところだ** menyatakan tepat sedang berlangsung saat ini; **たばかりだ** menyatakan perasaan bahwa kejadiannya baru saja berlalu.',
          examples: [
            {
              jpKana: 'いま でかける ところ です **から**、あと **で** でんわ します。',
              meaningId: 'Karena sekarang saya tepat baru akan berangkat, saya menelepon nanti ya.',
              particleNotes: [
                { particle: 'から', role: 'Penanda alasan.' },
                { particle: 'で', role: 'Penanda keterangan waktu nanti.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  '007': [
    {
      unitNumber: 1,
      codeLabel: 'Pola N2-1',
      title: 'Tidak Hanya ... Melainkan Juga ～だけでなく～も',
      topic: 'Menggabungkan dua sifat atau fakta secara bertingkat (JLPT N2)',
      pageHint: 76,
      grammar: [
        {
          pattern: 'Biasa + だけ**で**なく、KB **も**',
          explanationId:
            'Menegaskan bahwa selain aspek pertama, aspek lain juga berlaku.',
          examples: [
            {
              jpKana: 'この みせ **は** おいしい だけ**で**なく、ねだん **も** やすい です。',
              meaningId: 'Toko ini tidak hanya enak, harganya juga murah.',
              particleNotes: [
                { particle: 'は', role: 'Topik toko.' },
                { particle: 'で', role: 'Penghubung pola だけでなく.' },
                { particle: 'も', role: 'Penanda unsur tambahan ("juga").' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 2,
      codeLabel: 'Pola N2-2',
      title: 'Tidak Pantas / Tidak Bisa ～わけにはいかない',
      topic: 'Menolak melakukan hal karena tanggung jawab sosial, janji, atau keadaan',
      pageHint: 132,
      grammar: [
        {
          pattern: 'KK (Kamus/ない) わけ **には** いかない',
          explanationId:
            'Meskipun bisa saja dilakukan, secara moral atau situasi hal tersebut tidak mungkin dilakukan.',
          examples: [
            {
              jpKana: 'あした しけん **が** ある **ので**、きょう **は** あそぶ わけ **には** いきません。',
              meaningId: 'Karena besok ada ujian, hari ini saya tidak bisa bermain.',
              particleNotes: [
                { particle: 'が', role: 'Subjek ujian.' },
                { particle: 'には', role: 'Gabungan partikel pola わけにはいかない.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 3,
      codeLabel: 'Pola N2-3',
      title: 'Meskipun Kondisi Berat ～にもかかわらず',
      topic: 'Pertentangan formal atas dua fakta yang bertolak belakang',
      pageHint: 194,
      grammar: [
        {
          pattern: 'KB / Biasa + **に** **も** かかわらず',
          explanationId:
            'Berarti "meskipun / terlepas dari kondisi berat tersebut" dalam konteks formal atau berita.',
          examples: [
            {
              jpKana: 'ひどい あめ **に** **も** かかわらず、おおぜい **の** ひと **が** あつまりました。',
              meaningId: 'Meskipun hujan lebat, banyak orang berkumpul.',
              particleNotes: [
                { particle: 'に', role: 'Pengikat keadaan ke pola kontras.' },
                { particle: 'も', role: 'Penegas pola にもかかわらず.' },
                { particle: 'の', role: 'Penghubung jumlah orang.' },
                { particle: 'が', role: 'Subjek orang yang hadir.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 4,
      codeLabel: 'Pola N2-4',
      title: 'Berdasarkan Acuan ～をもとに / ～にもとづいて',
      topic: 'Menyebutkan bahan dasar karya atau dasar hukum/riset suatu keputusan',
      pageHint: 256,
      grammar: [
        {
          pattern: 'KB **を** もと **に** / KB **に** もとづいて',
          explanationId:
            '**をもとに** dipakai untuk ide/karya berbahan kisah/data; **にもとづいて** dipakai untuk keputusan berlandas aturan atau hasil riset.',
          examples: [
            {
              jpKana: 'この えいが **は** ほんとう **の** はなし **を** もと **に** つくられました。',
              meaningId: 'Film ini dibuat berdasarkan kisah nyata.',
              particleNotes: [
                { particle: 'は', role: 'Topik film.' },
                { particle: 'の', role: 'Penghubung kisah nyata.' },
                { particle: 'を', role: 'Sumber bahan dasar.' },
                { particle: 'に', role: 'Penanda dasar acuan.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 5,
      codeLabel: 'Pola N2-5',
      title: 'Seiring Perubahan ～につれて / ～にしたがって',
      topic: 'Menggambarkan perubahan kedua yang berjalan seiring perubahan pertama',
      pageHint: 318,
      grammar: [
        {
          pattern: 'KK (Kamus) / KB + **に** つれて / **に** したがって',
          explanationId:
            'Ketika satu variabel berubah (misal waktu, usia, teknologi), kondisi lain ikut bergeser secara paralel.',
          examples: [
            {
              jpKana: 'とし **を** とる **に** つれて、ふるい こと **を** おもいだします。',
              meaningId: 'Seiring bertambahnya usia, saya teringat hal-hal lama.',
              particleNotes: [
                { particle: 'を', role: 'Objek usia dan kenangan lama.' },
                { particle: 'に', role: 'Bagian pola sejajar 〜につれて.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 6,
      codeLabel: 'Pola N2-6',
      title: 'Dikhawatirkan Terjadi ～おそれがある / ～かねない',
      topic: 'Menyatakan potensi risiko negatif yang mungkin timbul di masa depan',
          pageHint: 382,
      grammar: [
        {
          pattern: 'KK (Kamus) / KB **の** おそれ **が** ある · KK (akar masu) かねない',
          explanationId:
            '**おそれがある** dipakai pada berita/peringatan resmi ("ada risiko ..."); **かねない** bernuansa kekhawatiran ("bisa-bisa ...").',
          examples: [
            {
              jpKana: 'このまま では、たいふう **が** くる おそれ **が** あります。',
              meaningId: 'Jika terus begini, ada risiko topan akan datang.',
              particleNotes: [
                { particle: 'が', role: 'Subjek topan dan subjek risiko おそれ.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 7,
      codeLabel: 'Pola N2-7',
      title: 'Tanpa Memandang ～にかかわらず / ～をとわず',
      topic: 'Menegaskan aturan berlaku umum tanpa membedakan kategori apa pun',
      pageHint: 440,
      grammar: [
        {
          pattern: 'KB **に** かかわらず / KB **を** とわず',
          explanationId:
            'Sering muncul pada pengumuman lowongan kerja atau acara ("tanpa memandang usia, pengalaman, atau cuaca").',
          examples: [
            {
              jpKana: 'ねんれい **を** とわず、だれ **でも** さんか できます。',
              meaningId: 'Tanpa memandang usia, siapa pun boleh berpartisipasi.',
              particleNotes: [
                { particle: 'を', role: 'Bagian pola 〜をとわず.' },
                { particle: 'でも', role: 'Penanda mencakup siapa saja.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 8,
      codeLabel: 'Pola N2-8',
      title: 'Meskipun Memang Demikian ～ものの / ～というより',
      topic: 'Nuansa keterbatasan fakta (ものの) dan koreksi istilah yang lebih tepat (というより)',
      pageHint: 492,
      grammar: [
        {
          pattern: 'Biasa + ものの / A **と** いう より B',
          explanationId:
            '**ものの** berarti "memang sih sudah ..., namun belum sepenuhnya ideal". **というより** berarti "lebih tepatnya disebut B daripada A".',
          examples: [
            {
              jpKana: 'かれ **は** せんせい **と** いう より、ともだち **の** よう です。',
              meaningId: 'Dia lebih terasa seperti teman daripada guru.',
              particleNotes: [
                { particle: 'は', role: 'Topik orang yang dibahas.' },
                { particle: 'と', role: 'Bagian pola perbandingan istilah 〜というより.' },
                { particle: 'の', role: 'Penghubung sebelum よう.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  '008': [
    {
      unitNumber: 1,
      codeLabel: 'Pola N1-1',
      title: 'Penegasan Mutlak ～にほかならない',
      topic: 'Kesimpulan tunggal yang pasti dalam esai atau pidato formal (JLPT N1)',
      pageHint: 72,
      grammar: [
        {
          pattern: 'KB **に** ほかならない',
          explanationId:
            'Menegaskan bahwa suatu hal tidak lain adalah hasil atau sebab tunggal tersebut.',
          examples: [
            {
              jpKana: 'かれ **の** せいこう **は** まいにち **の** どりょく **の** けっか **に** ほかならない。',
              meaningId: 'Keberhasilannya tidak lain adalah hasil usaha setiap hari.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung keterangan antar kata benda.' },
                { particle: 'は', role: 'Topik kalimat.' },
                { particle: 'に', role: 'Bagian tetap pola 〜にほかならない.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 2,
      codeLabel: 'Pola N1-2',
      title: 'Terpaksa Mengambil Langkah ～をよぎなくされる',
      topic: 'Kondisi terpaksa akibat tekanan situasi luar yang tidak terelakkan',
      pageHint: 138,
      grammar: [
        {
          pattern: 'KB **を** よぎなく される',
          explanationId:
            'Dipakai dalam berita/artikel resmi saat sesuatu terpaksa dibatalkan, ditunda, atau diubah karena bencana/krisis.',
          examples: [
            {
              jpKana: 'たいふう **の** えいきょう **で**、イベント **は** ちゅうし **を** よぎなく されました。',
              meaningId: 'Akibat topan, acara tersebut terpaksa dibatalkan.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung kata benda.' },
                { particle: 'で', role: 'Penanda penyebab situasi terpaksa.' },
                { particle: 'は', role: 'Topik acara.' },
                { particle: 'を', role: 'Objek tindakan yang terpaksa ditempuh.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 3,
      codeLabel: 'Pola N1-3',
      title: 'Walau Dikatakan Demikian ～とはいえ',
      topic: 'Mengakui suatu kenyataan namun tetap membatasi kesimpulannya',
      pageHint: 196,
      grammar: [
        {
          pattern: 'Biasa / KB + **と** **は** いえ',
          explanationId:
            'Berarti "meskipun memang demikian ..., kenyataannya tetap masih ...".',
          examples: [
            {
              jpKana: 'はる **に** なった **と** **は** いえ、あさばん **は** まだ さむい です。',
              meaningId: 'Meskipun sudah musim semi, pagi dan malam hari masih dingin.',
              particleNotes: [
                { particle: 'に', role: 'Penanda perubahan musim.' },
                { particle: 'と', role: 'Penanda kutipan kenyataan.' },
                { particle: 'は', role: 'Penegas kontras.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 4,
      codeLabel: 'Pola N1-4',
      title: 'Menjelang Momen Penting ～にあたって',
      topic: 'Pembuka resmi sebelum memulai acara, proyek, atau babak baru',
      pageHint: 254,
      grammar: [
        {
          pattern: 'KB / KK (Kamus) **に** あたって',
          explanationId:
            'Menandai kesempatan penting menjelang dilaksanakannya suatu agenda besar.',
          examples: [
            {
              jpKana: 'あたらしい プロジェクト **を** はじめる **に** あたって、ルール **を** かくにんします。',
              meaningId: 'Dalam rangka memulai proyek baru, mari kita konfirmasi aturannya.',
              particleNotes: [
                { particle: 'を', role: 'Objek langsung proyek dan aturan.' },
                { particle: 'に', role: 'Bagian pola resmi 〜にあたって.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 5,
      codeLabel: 'Pola N1-5',
      title: 'Pasti Menimbulkan Efek ～ずにはおかない',
      topic: 'Menegaskan bahwa suatu hal pasti memicu emosi atau reaksi dari siapa pun',
      pageHint: 318,
      grammar: [
        {
          pattern: 'KK (akar ない) **ず** **には** おかない',
          explanationId:
            'Ungkapan sastra/kritik yang bermakna "pasti membuat semua orang merasakan atau bereaksi ...".',
          examples: [
            {
              jpKana: 'かのじょ **の** うた **は**、きく ひと **を** かんどう させ**ず** **には** おきません。',
              meaningId: 'Lagunya pasti membuat siapa pun yang mendengarnya terharu.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung kepemilikan lagu.' },
                { particle: 'は', role: 'Topik kalimat.' },
                { particle: 'を', role: 'Objek pendengar yang tersentuh.' },
                { particle: 'には', role: 'Bagian wajib pola 〜ずにはおかない.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 6,
      codeLabel: 'Pola N1-6',
      title: 'Sekalipun Dia/Itu ～といえども',
      topic: 'Bentuk sangat formal dari "bahkan bagi pakar/status tinggi sekalipun..."',
      pageHint: 384,
      grammar: [
        {
          pattern: 'KB / Biasa + **と** いえども',
          explanationId:
            'Menegaskan tidak ada pengecualian bahkan bagi pihak yang sangat ahli atau berpengalaman.',
          examples: [
            {
              jpKana: 'プロ **と** いえども、しっぱい する こと **が** あります。',
              meaningId: 'Sekalipun seorang profesional, ada kalanya melakukan kesalahan.',
              particleNotes: [
                { particle: 'と', role: 'Bagian tetap pola 〜といえども.' },
                { particle: 'が', role: 'Penanda subjek kemungkinan gagal.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 7,
      codeLabel: 'Pola N1-7',
      title: 'Cenderung Bersifat Negatif ～きらいがある',
      topic: 'Menggambarkan kecenderungan kebiasaan yang kurang baik secara objektif',
      pageHint: 446,
      grammar: [
        {
          pattern: 'KK (Kamus) / KB **の** きらい **が** ある',
          explanationId:
            'Sering dipakai dalam analisis sosial/psikologi ("memiliki kecenderungan untuk terlalu ...").',
          examples: [
            {
              jpKana: 'かれ **は** ものごと **を** かんがえすぎる きらい **が** あります。',
              meaningId: 'Dia memiliki kecenderungan terlalu memikirkan segala hal secara berlebihan.',
              particleNotes: [
                { particle: 'は', role: 'Topik subjek.' },
                { particle: 'を', role: 'Objek hal yang dipikirkan.' },
                { particle: 'が', role: 'Subjek pola kecenderungan きらいがある.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 8,
      codeLabel: 'Pola N1-8',
      title: 'Memang Sudah Sepantasnya ～べくして & Jika Sudah ～ともなると',
      topic: 'Menegaskan keniscayaan hasil serta standar tinggi pada level tertentu',
      pageHint: 498,
      grammar: [
        {
          pattern: 'KK (Kamus) べく して + KK-た / KB **と** **も** なる **と**',
          explanationId:
            '**べくして** berarti "terjadi sesuai sebab yang memang wajar"; **ともなると** berarti "kalau sudah sampai pada tingkat setinggi ...".',
          examples: [
            {
              jpKana: 'この レベル **と** **も** なる **と**、だれ **でも** かんたん **には** とけません。',
              meaningId: 'Jika sudah mencapai level ini, tidak sembarang orang bisa menyelesaikannya dengan mudah.',
              particleNotes: [
                { particle: 'と', role: 'Penanda titik batas level pada 〜ともなると.' },
                { particle: 'も', role: 'Penegas pola.' },
                { particle: 'には', role: 'Penanda cara dengan mudah dalam bentuk negatif.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  '001': [
    {
      unitNumber: 1,
      codeLabel: 'Topik Rika 1',
      title: 'Urutan Proses Alami ～て、～から～をつくる',
      topic: 'Merangkai tahapan proses biologi/kimia dan menandai bahan bakunya',
      pageHint: 34,
      grammar: [
        {
          pattern: 'KB1 **は** KB2 **を** KK-て、KB3 **から** KB4 **を** つくる',
          explanationId:
            'Bentuk -て menghubungkan tahapan proses berurutan, sedangkan **から** menandai bahan baku dasar.',
          examples: [
            {
              jpKana: 'しょくぶつ **は** ひかり **を** あびて、みず **と** にさんかたんそ **から** えいよう **を** つくります。',
              meaningId: 'Tumbuhan menyerap cahaya, lalu membuat nutrisi dari air dan karbon dioksida.',
              particleNotes: [
                { particle: 'は', role: 'Topik makhluk hidup (tumbuhan).' },
                { particle: 'を', role: 'Objek langsung cahaya dan nutrisi.' },
                { particle: 'と', role: 'Kata hubung "dan" di antara dua bahan.' },
                { particle: 'から', role: 'Asal bahan baku pembentukan nutrisi.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 2,
      codeLabel: 'Topik Rika 2',
      title: 'Hukum Alam Pasti ～と & Mekanisme ～によって',
      topic: 'Menjelaskan hukum fisika/kimia yang pasti terjadi dan faktor penyebabnya',
      pageHint: 82,
      grammar: [
        {
          pattern: 'KK (Kamus) **と**、Hasil Pasti / KB **に** よって',
          explanationId:
            'Partikel **と** setelah kata kerja kamus menandai hukum alam yang konsisten terjadi setiap kali kondisi tercapai.',
          examples: [
            {
              jpKana: 'みず **を** ０ど いかに ひやす **と**、こおり **に** なります。',
              meaningId: 'Apabila air didinginkan di bawah 0 derajat, air menjadi es.',
              particleNotes: [
                { particle: 'を', role: 'Objek zat air.' },
                { particle: 'に', role: 'Target perubahan wujud menjadi es.' },
                { particle: 'と', role: 'Kondisi hukum alam otomatis.' },
              ],
            },
            {
              jpKana: 'じしゃく **の** ちから **に** よって、てつ **が** ひきつけられます。',
              meaningId: 'Oleh gaya magnet, besi ditarik mendekat.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung kepemilikan gaya.' },
                { particle: 'に', role: 'Bagian pola penyebab mekanisme 〜によって.' },
                { particle: 'が', role: 'Subjek zat yang tertarik.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 3,
      codeLabel: 'Topik Rika 3',
      title: 'Perbandingan Sifat Zat ～より～ほうが',
      topic: 'Membandingkan massa jenis, titik didih, atau kecepatan antar zat',
      pageHint: 128,
      grammar: [
        {
          pattern: 'A **は** B **より** ～ / B **より** A **の** ほう **が** ～',
          explanationId:
            'Dipakai dalam soal IPA untuk membandingkan dua benda atau hasil pengukuran.',
          examples: [
            {
              jpKana: 'あぶら **は** みず **より** かるい ため、うえ **に** うきます。',
              meaningId: 'Karena minyak lebih ringan daripada air, minyak mengapung di atas.',
              particleNotes: [
                { particle: 'は', role: 'Topik zat yang diuji.' },
                { particle: 'より', role: 'Penanda pembanding ("daripada air").' },
                { particle: 'に', role: 'Posisi mengapung di permukaan atas.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 4,
      codeLabel: 'Topik Rika 4',
      title: 'Definisi Ilmiah ～とよばれる & Klasifikasi ～にわかれる',
      topic: 'Pola kalimat definisi istilah sains serta pembagian jenis/kelompok',
      pageHint: 176,
      grammar: [
        {
          pattern: 'KB1 **は** KB2 **と** よばれる / KB1 **は** KB2 **に** わかれる',
          explanationId:
            '**～とよばれる** mendefinisikan nama istilah ilmiah ("disebut ..."); **～にわかれる** membagi kelompok fenomena atau makhluk hidup.',
          examples: [
            {
              jpKana: 'ちきゅう **の** まわり **を** まわる ほし **は** えいせい **と** よばれます。',
              meaningId: 'Benda langit yang mengitari sekeliling bumi disebut satelit.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung posisi ("sekeliling bumi").' },
                { particle: 'を', role: 'Jalur ruang yang dikelilingi.' },
                { particle: 'は', role: 'Topik definisi.' },
                { particle: 'と', role: 'Penanda sebutan istilah.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 5,
      codeLabel: 'Topik Rika 5',
      title: 'Hubungan Sebanding ～につれて & ～ほど',
      topic: 'Menjelaskan perubahan variabel eksperimen yang naik atau turun beriringan',
      pageHint: 224,
      grammar: [
        {
          pattern: 'KK (Kamus) **に** つれて / ～ば ～ほど',
          explanationId:
            'Sangat berguna membaca grafik eksperimen: ketika satu faktor meningkat, hasil eksperimen berubah sebanding.',
          examples: [
            {
              jpKana: 'やま **の** うえ **へ** いく **ほど**、きおん **が** ひくく なります。',
              meaningId: 'Semakin tinggi pergi ke puncak gunung, suhu udara semakin rendah.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung lokasi puncak gunung.' },
                { particle: 'へ', role: 'Arah kenaikan posisi.' },
                { particle: 'が', role: 'Subjek suhu udara.' },
              ],
            },
          ],
        },
      ],
    },
    {
      unitNumber: 6,
      codeLabel: 'Topik Rika 6',
      title: 'Kesimpulan Eksperimen ～ことがわかる / ～ためだ',
      topic: 'Menyatakan kesimpulan yang terbukti dari hasil pengamatan percobaan',
      pageHint: 268,
      grammar: [
        {
          pattern: '[Fakta] こと **が** わかる / ～ため だ',
          explanationId:
            'Menutup laporan percobaan dengan menyatakan fakta yang berhasil dibuktikan atau penyebab ilmiahnya.',
          examples: [
            {
              jpKana: 'じっけん **の** けっか **から**、くうき **にも** おもさ **が** ある こと **が** わかります。',
              meaningId: 'Dari hasil eksperimen, dapat diketahui bahwa udara pun memiliki massa/berat.',
              particleNotes: [
                { particle: 'の', role: 'Penghubung "hasil eksperimen".' },
                { particle: 'から', role: 'Penanda dasar sumber bukti.' },
                { particle: 'にも', role: 'Penekanan inklusif ("pada udara juga").' },
                { particle: 'が', role: 'Subjek keberadaan massa dan fakta yang diketahui.' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
