export interface KanaStrokeStep {
  path: string;
  direction: string;
}

export interface LookalikeCharNote {
  glyph: string;
  romaji: string;
  scriptLabel: 'Hiragana' | 'Katakana';
  focusCue: string;
  exampleWord: string; // strictly Hiragana/Katakana (no Kanji)
  exampleRomaji: string;
  exampleMeaning: string;
}

export interface LookalikeGroup {
  id: string;
  title: string;
  summary: string;
  keyTip: string;
  items: LookalikeCharNote[];
}

export interface LookalikeQuizQuestion {
  id: string;
  promptType: 'identify-kana' | 'identify-cue';
  questionText: string;
  hintText: string;
  audioText: string;
  options: { id: string; label: string; subLabel: string }[];
  correctId: string;
  explanation: string;
}

// =====================================================================
// 1. 46 HIRAGANA STROKE ORDER (viewBox 0 0 100 100)
// =====================================================================
export const HIRAGANA_STROKES: Record<string, KanaStrokeStep[]> = {
  あ: [
    { path: 'M 22 28 L 72 28', direction: 'Guratan 1: Tarik garis mendatar dari kiri ke kanan di bagian atas.' },
    { path: 'M 46 14 Q 42 52 46 84', direction: 'Guratan 2: Tarik vertikal agak melengkung dari atas ke bawah memotong guratan pertama.' },
    { path: 'M 66 42 Q 44 74 22 76 Q 16 58 46 46 Q 78 44 76 70 Q 74 86 52 86', direction: 'Guratan 3: Mulai miring ke kiri bawah, lalu putar melingkar besar ke kanan dan akhiri melengkung ke kiri.' },
  ],
  い: [
    { path: 'M 26 24 Q 24 64 38 78 L 46 66', direction: 'Guratan 1: Tarik melengkung dari atas ke bawah di sisi kiri, akhiri dengan kait tajam ke kanan atas.' },
    { path: 'M 66 30 Q 76 50 72 72', direction: 'Guratan 2: Di sisi kanan, tarik garis melengkung pendek dari atas ke bawah.' },
  ],
  う: [
    { path: 'M 40 16 L 56 26', direction: 'Guratan 1: Buat tarikan pendek miring dari kiri atas ke kanan bawah di bagian puncak.' },
    { path: 'M 26 42 Q 62 28 66 56 Q 64 78 36 86', direction: 'Guratan 2: Tarik melengkung naik sedikit ke kanan, lalu belok turun melengkung ke kiri bawah.' },
  ],
  え: [
    { path: 'M 40 16 L 56 24', direction: 'Guratan 1: Buat tarikan pendek miring dari kiri atas ke kanan bawah.' },
    { path: 'M 24 38 L 66 34 L 22 80 Q 48 56 54 64 Q 56 80 68 80 L 82 78', direction: 'Guratan 2: Tarik ke kanan, serong tajam ke kiri bawah, kembali naik setengah jalan lalu turun mendatar ke kanan.' },
  ],
  お: [
    { path: 'M 20 30 L 58 30', direction: 'Guratan 1: Tarik garis mendatar dari kiri ke kanan.' },
    { path: 'M 40 14 L 40 74 Q 40 84 26 76 Q 18 62 46 48 Q 78 46 76 72 Q 74 84 54 84', direction: 'Guratan 2: Tarik vertikal ke bawah, putar ke kiri lalu melengkung besar ke kanan bawah tanpa mengangkat pena.' },
    { path: 'M 68 22 L 80 34', direction: 'Guratan 3: Tambahkan titik miring pendek di kanan atas.' },
  ],
  か: [
    { path: 'M 18 38 Q 46 30 52 44 Q 52 70 44 82 L 34 74', direction: 'Guratan 1: Tarik melengkung dari kiri ke kanan, lalu belok tajam ke bawah dan beri kait kecil ke kiri.' },
    { path: 'M 42 16 Q 34 52 20 82', direction: 'Guratan 2: Tarik serong melengkung dari atas tengah ke kiri bawah.' },
    { path: 'M 68 30 L 82 50', direction: 'Guratan 3: Buat tarikan pendek miring di sisi kanan.' },
  ],
  き: [
    { path: 'M 24 30 L 72 26', direction: 'Guratan 1: Tarik garis mendatar atas dari kiri ke kanan (sedikit menanjak).' },
    { path: 'M 20 48 L 76 44', direction: 'Guratan 2: Tarik garis mendatar kedua lebih lebar sejajar di bawahnya.' },
    { path: 'M 44 16 L 56 60 L 42 58', direction: 'Guratan 3: Tarik miring dari atas ke kanan bawah memotong dua garis, akhiri kait kecil ke kiri.' },
    { path: 'M 30 70 Q 34 84 68 82', direction: 'Guratan 4: Buat lengkungan bawah dari kiri turun ke kanan bawah.' },
  ],
  く: [
    { path: 'M 64 16 L 30 50 L 68 84', direction: 'Guratan 1: Mulai dari kanan atas, tarik serong ke tengah kiri, lalu belokkan tajam ke kanan bawah dalam satu tarikan.' },
  ],
  け: [
    { path: 'M 26 20 Q 22 52 26 82 L 34 70', direction: 'Guratan 1: Di sisi kiri, tarik vertikal agak melengkung dari atas ke bawah dengan kait kecil ke kanan atas.' },
    { path: 'M 44 38 L 80 34', direction: 'Guratan 2: Di sisi kanan, tarik garis mendatar dari kiri ke kanan.' },
    { path: 'M 64 18 Q 66 64 46 84', direction: 'Guratan 3: Tarik vertikal dari atas ke bawah memotong garis kedua lalu melengkung ke kiri bawah.' },
  ],
  こ: [
    { path: 'M 26 28 Q 52 24 72 30 L 62 40', direction: 'Guratan 1: Tarik mendatar melengkung dari kiri ke kanan di atas dengan ujung sedikit turun.' },
    { path: 'M 24 64 Q 34 78 76 76', direction: 'Guratan 2: Tarik melengkung dari kiri ke kanan di bagian bawah.' },
  ],
  さ: [
    { path: 'M 22 36 L 76 30', direction: 'Guratan 1: Tarik garis mendatar dari kiri ke kanan (sedikit menanjak).' },
    { path: 'M 46 16 L 58 60 L 42 58', direction: 'Guratan 2: Tarik miring dari atas ke kanan bawah memotong garis pertama, akhiri kait kecil.' },
    { path: 'M 28 70 Q 36 84 68 82', direction: 'Guratan 3: Tarik lengkungan bawah dari kiri turun ke kanan.' },
  ],
  し: [
    { path: 'M 32 18 L 32 66 Q 34 86 76 70', direction: 'Guratan 1: Tarik vertikal lurus ke bawah, lalu belokkan melengkung lebar ke kanan atas.' },
  ],
  す: [
    { path: 'M 18 30 L 82 28', direction: 'Guratan 1: Tarik garis mendatar panjang dari kiri ke kanan.' },
    { path: 'M 56 14 L 56 54 Q 44 66 36 52 Q 36 38 56 44 Q 64 72 44 86', direction: 'Guratan 2: Tarik vertikal ke bawah, buat simpul kecil ke kiri, lalu teruskan melengkung ke kiri bawah.' },
  ],
  せ: [
    { path: 'M 16 44 L 84 38', direction: 'Guratan 1: Tarik garis mendatar panjang dari kiri ke kanan.' },
    { path: 'M 66 20 L 66 56 L 54 54', direction: 'Guratan 2: Di kanan, tarik vertikal ke bawah dengan kait kecil ke kiri.' },
    { path: 'M 36 24 L 36 72 Q 38 82 76 78', direction: 'Guratan 3: Di kiri, tarik vertikal ke bawah lalu belokkan mendatar ke kanan.' },
  ],
  そ: [
    { path: 'M 30 22 L 66 20 L 24 52 L 76 46 Q 42 62 46 78 Q 50 86 70 84', direction: 'Guratan 1: Tarik zigzag mendatar-serong-mendatar dalam satu tarikan, lalu lengkungkan ke bawah kanan membentuk huruf C.' },
  ],
  た: [
    { path: 'M 20 34 L 56 30', direction: 'Guratan 1: Tarik garis mendatar pendek di kiri atas.' },
    { path: 'M 40 16 Q 34 52 24 84', direction: 'Guratan 2: Tarik serong dari atas ke kiri bawah memotong guratan pertama.' },
    { path: 'M 54 46 L 78 44', direction: 'Guratan 3: Buat garis mendatar pendek di kanan tengah.' },
    { path: 'M 52 72 Q 62 82 82 78', direction: 'Guratan 4: Buat lengkungan kecil di kanan bawah ke kanan.' },
  ],
  ち: [
    { path: 'M 22 32 L 72 28', direction: 'Guratan 1: Tarik garis mendatar dari kiri ke kanan.' },
    { path: 'M 48 16 Q 42 42 38 56 Q 66 44 74 62 Q 74 82 42 84', direction: 'Guratan 2: Tarik serong ke bawah, lalu putar melengkung besar ke kanan dan akhiri melengkung ke kiri bawah.' },
  ],
  つ: [
    { path: 'M 18 36 Q 80 22 76 54 Q 72 78 36 80', direction: 'Guratan 1: Tarik melengkung ke kanan, lalu belok membulat besar ke kiri bawah dalam satu tarikan.' },
  ],
  て: [
    { path: 'M 20 28 Q 52 22 78 24 Q 40 42 44 68 Q 48 82 70 82', direction: 'Guratan 1: Tarik mendatar ke kanan, lalu belok melengkung membentuk huruf C ke kanan bawah.' },
  ],
  と: [
    { path: 'M 36 16 L 46 52', direction: 'Guratan 1: Tarik serong dari atas ke kanan bawah menuju tengah.' },
    { path: 'M 74 34 Q 34 52 30 70 Q 32 84 74 80', direction: 'Guratan 2: Dari kanan, tarik melengkung ke kiri bawah lalu mendatar ke kanan.' },
  ],
  な: [
    { path: 'M 20 34 L 54 30', direction: 'Guratan 1: Tarik garis mendatar di bagian kiri atas.' },
    { path: 'M 38 16 Q 32 48 22 74', direction: 'Guratan 2: Tarik serong dari atas ke kiri bawah memotong guratan pertama.' },
    { path: 'M 64 26 L 78 38', direction: 'Guratan 3: Tambahkan tarikan miring pendek di kanan atas.' },
    { path: 'M 58 46 L 58 76 Q 48 86 38 76 Q 40 66 76 76', direction: 'Guratan 4: Tarik vertikal turun, buat simpul kecil ke kiri, lalu keluarkan ekor ke kanan.' },
  ],
  に: [
    { path: 'M 26 20 Q 22 52 26 82 L 34 70', direction: 'Guratan 1: Tarik vertikal agak melengkung di kiri dengan kait ke kanan atas.' },
    { path: 'M 48 34 L 78 32', direction: 'Guratan 2: Tarik mendatar di bagian kanan atas.' },
    { path: 'M 46 66 Q 56 78 82 76', direction: 'Guratan 3: Tarik lengkungan bawah di sisi kanan ke arah kanan.' },
  ],
  ぬ: [
    { path: 'M 28 24 Q 26 56 36 80', direction: 'Guratan 1: Tarik melengkung dari kiri atas menuju kanan bawah.' },
    { path: 'M 56 20 Q 44 68 20 74 Q 18 52 54 42 Q 84 42 82 68 Q 76 82 62 78 Q 54 70 64 62 Q 74 62 76 76', direction: 'Guratan 2: Tarik turun memotong garis pertama, putar ke kiri lalu melengkung besar ke kanan dan akhiri simpul kecil.' },
  ],
  ね: [
    { path: 'M 30 16 L 30 86', direction: 'Guratan 1: Tarik garis vertikal lurus dari atas ke bawah.' },
    { path: 'M 18 38 L 42 32 L 18 72 Q 52 34 74 44 Q 82 68 68 80 Q 58 82 58 70 Q 66 64 82 78', direction: 'Guratan 2: Tarik zigzag melintasi tiang vertikal, lengkungkan besar ke kanan lalu akhiri simpul ke dalam.' },
  ],
  の: [
    { path: 'M 54 24 Q 44 68 24 72 Q 16 48 48 32 Q 82 32 80 64 Q 76 82 56 86', direction: 'Guratan 1: Mulai dari tengah atas, tarik melengkung ke kiri lalu putar besar ke kanan bawah.' },
  ],
  は: [
    { path: 'M 26 20 Q 22 52 26 82 L 34 70', direction: 'Guratan 1: Di kiri, tarik vertikal agak melengkung dari atas ke bawah dengan kait kecil.' },
    { path: 'M 46 36 L 78 34', direction: 'Guratan 2: Tarik garis mendatar di bagian kanan atas.' },
    { path: 'M 66 18 L 66 74 Q 56 84 46 74 Q 48 64 82 74', direction: 'Guratan 3: Tarik vertikal memotong garis kedua, buat simpul kecil di bawah dan arahkan ekor ke kanan.' },
  ],
  ひ: [
    { path: 'M 18 34 L 40 28 Q 28 66 44 80 Q 68 82 66 30 Q 74 52 84 62', direction: 'Guratan 1: Tarik ke kanan, turun melengkung besar membentuk huruf U lalu naik dan akhiri tarikan turun di kanan.' },
  ],
  ふ: [
    { path: 'M 44 16 L 56 26', direction: 'Guratan 1: Buat tarikan miring pendek di puncak tengah.' },
    { path: 'M 40 42 Q 58 56 46 78 L 38 72', direction: 'Guratan 2: Di tengah, buat lengkungan ke bawah dengan kait ke kiri.' },
    { path: 'M 24 54 L 18 72', direction: 'Guratan 3: Buat tarikan pendek miring ke kiri bawah di sisi kiri.' },
    { path: 'M 72 52 L 82 72', direction: 'Guratan 4: Buat tarikan pendek miring ke kanan bawah di sisi kanan.' },
  ],
  へ: [
    { path: 'M 14 58 L 36 36 Q 58 56 86 70', direction: 'Guratan 1: Mulai dari kiri, tarik naik ke puncak gunung, lalu turun miring panjang ke kanan bawah.' },
  ],
  ほ: [
    { path: 'M 24 20 Q 20 52 24 82 L 32 70', direction: 'Guratan 1: Tarik vertikal melengkung di sisi kiri dengan kait kecil ke kanan atas.' },
    { path: 'M 44 30 L 78 28', direction: 'Guratan 2: Tarik garis mendatar atas di sisi kanan.' },
    { path: 'M 46 48 L 76 46', direction: 'Guratan 3: Tarik garis mendatar tengah sejajar di bawahnya.' },
    { path: 'M 64 30 L 64 74 Q 54 84 44 74 Q 46 64 82 74', direction: 'Guratan 4: Tarik vertikal memotong garis tengah (tidak menembus atas!), buat simpul kecil di bawah.' },
  ],
  ま: [
    { path: 'M 22 30 L 76 28', direction: 'Guratan 1: Tarik garis mendatar atas dari kiri ke kanan.' },
    { path: 'M 26 50 L 72 48', direction: 'Guratan 2: Tarik garis mendatar tengah sejajar di bawahnya.' },
    { path: 'M 52 16 L 52 74 Q 40 84 30 74 Q 32 64 74 74', direction: 'Guratan 3: Tarik vertikal dari atas menembus dua garis, lalu buat simpul kecil di bawah.' },
  ],
  み: [
    { path: 'M 26 28 L 56 26 Q 44 62 24 72 Q 18 60 54 58 Q 76 62 78 72', direction: 'Guratan 1: Tarik mendatar lalu serong ke kiri bawah, buat simpul dan teruskan melengkung ke kanan.' },
    { path: 'M 72 42 Q 68 68 54 84', direction: 'Guratan 2: Tarik vertikal melengkung dari kanan ke kiri bawah memotong ekor.' },
  ],
  む: [
    { path: 'M 20 34 L 54 32', direction: 'Guratan 1: Tarik garis mendatar di kiri atas.' },
    { path: 'M 38 16 L 38 66 Q 28 74 24 60 Q 28 50 38 58 L 38 78 Q 44 86 76 80 L 74 68', direction: 'Guratan 2: Tarik vertikal turun, buat simpul di tengah, lalu belokkan jauh ke kanan dengan kait naik.' },
    { path: 'M 68 30 L 82 42', direction: 'Guratan 3: Tambahkan titik miring pendek di kanan atas.' },
  ],
  め: [
    { path: 'M 28 24 Q 26 56 36 80', direction: 'Guratan 1: Tarik melengkung dari kiri atas ke kanan bawah.' },
    { path: 'M 56 20 Q 44 68 20 74 Q 18 52 54 42 Q 84 42 80 70 Q 76 84 56 84', direction: 'Guratan 2: Tarik turun memotong guratan pertama, putar ke kiri lalu melengkung besar ke kanan bawah (tanpa simpul akhir).' },
  ],
  も: [
    { path: 'M 46 16 Q 36 62 42 78 Q 52 88 74 74', direction: 'Guratan 1: Mulai dari garis vertikal melengkung lebih dulu, akhiri dengan lengkungan naik ke kanan!' },
    { path: 'M 24 38 L 66 36', direction: 'Guratan 2: Tarik garis mendatar atas memotong batang vertikal.' },
    { path: 'M 22 58 L 66 56', direction: 'Guratan 3: Tarik garis mendatar kedua di bawahnya.' },
  ],
  や: [
    { path: 'M 18 46 Q 68 22 76 46 Q 74 64 56 62', direction: 'Guratan 1: Tarik melengkung naik ke kanan lalu memutar turun ke kiri.' },
    { path: 'M 52 18 L 62 30', direction: 'Guratan 2: Tambahkan titik miring di atas.' },
    { path: 'M 32 22 L 54 84', direction: 'Guratan 3: Tarik garis miring lurus dari kiri atas ke kanan bawah.' },
  ],
  ゆ: [
    { path: 'M 28 24 Q 22 58 28 78 Q 46 38 72 38 Q 84 54 70 72 Q 56 76 42 66', direction: 'Guratan 1: Tarik vertikal turun di kiri, naik lagi ke kanan melengkung membentuk lingkaran.' },
    { path: 'M 54 16 Q 56 62 42 84', direction: 'Guratan 2: Tarik vertikal membelah di tengah dari atas ke kiri bawah.' },
  ],
  よ: [
    { path: 'M 50 38 L 76 36', direction: 'Guratan 1: Tarik garis mendatar pendek di sisi kanan terlebih dahulu.' },
    { path: 'M 48 16 L 48 74 Q 36 84 26 74 Q 28 62 76 74', direction: 'Guratan 2: Tarik vertikal dari atas ke bawah melewati pertemuan garis pertama, lalu buat simpul di bawah.' },
  ],
  ら: [
    { path: 'M 40 16 L 58 26', direction: 'Guratan 1: Buat tarikan miring pendek di bagian atas.' },
    { path: 'M 34 38 L 30 60 Q 62 42 70 60 Q 70 82 38 86', direction: 'Guratan 2: Tarik turun lalu belokkan melengkung besar ke kanan dan turun ke kiri bawah.' },
  ],
  り: [
    { path: 'M 30 22 Q 26 52 34 62 L 40 52', direction: 'Guratan 1: Tarik vertikal melengkung di kiri dengan kait pendek naik ke kanan.' },
    { path: 'M 66 20 Q 70 62 44 84', direction: 'Guratan 2: Tarik vertikal lebih panjang di kanan melengkung ke kiri bawah.' },
  ],
  る: [
    { path: 'M 28 22 L 64 20 L 24 62 Q 58 42 74 58 Q 76 80 54 84 Q 40 84 40 74 Q 48 68 60 80', direction: 'Guratan 1: Tarik mendatar, serong ke kiri bawah, lengkungkan besar ke kanan lalu akhiri simpul di dalam.' },
  ],
  れ: [
    { path: 'M 30 16 L 30 86', direction: 'Guratan 1: Tarik garis vertikal lurus dari atas ke bawah.' },
    { path: 'M 18 38 L 42 32 L 18 72 Q 54 32 70 42 Q 66 74 74 82 L 84 72', direction: 'Guratan 2: Tarik zigzag melintasi tiang vertikal, lalu ayunkan ke kanan bawah dengan ujung ekor mengarah keluar.' },
  ],
  ろ: [
    { path: 'M 28 22 L 64 20 L 24 60 Q 60 44 74 62 Q 74 82 40 84', direction: 'Guratan 1: Tarik mendatar, serong ke kiri bawah, lalu lengkungkan ke kanan bawah tanpa simpul.' },
  ],
  わ: [
    { path: 'M 30 16 L 30 86', direction: 'Guratan 1: Tarik garis vertikal lurus dari atas ke bawah.' },
    { path: 'M 18 38 L 42 32 L 18 72 Q 54 34 74 44 Q 82 68 50 84', direction: 'Guratan 2: Tarik zigzag melintasi tiang vertikal, lalu lengkungkan besar ke kanan dan akhiri melengkung ke dalam.' },
  ],
  を: [
    { path: 'M 22 28 L 68 24', direction: 'Guratan 1: Tarik garis mendatar dari kiri ke kanan di bagian atas.' },
    { path: 'M 46 14 Q 38 38 26 52 Q 48 38 56 54 L 56 72', direction: 'Guratan 2: Tarik serong ke kiri bawah, naik sedikit lalu turun vertikal di tengah.' },
    { path: 'M 74 44 Q 34 56 32 72 Q 34 86 76 80', direction: 'Guratan 3: Dari kanan, tarik melengkung ke kiri lalu mendatar ke kanan.' },
  ],
  ん: [
    { path: 'M 46 18 L 20 82 Q 40 48 52 52 Q 54 78 66 78 Q 78 78 84 56', direction: 'Guratan 1: Tarik miring dari atas ke kiri bawah, kembali naik setengah jalan lalu melengkung turun dan naik di kanan.' },
  ],
};

// =====================================================================
// 2. 46 KATAKANA STROKE ORDER (viewBox 0 0 100 100)
// =====================================================================
export const KATAKANA_STROKES: Record<string, KanaStrokeStep[]> = {
  ア: [
    { path: 'M 20 24 L 80 24 L 56 48', direction: 'Guratan 1: Tarik mendatar dari kiri ke kanan, lalu tekuk tajam serong ke kiri bawah.' },
    { path: 'M 50 38 Q 48 68 26 84', direction: 'Guratan 2: Dari bawah belokan, tarik melengkung ke kiri bawah.' },
  ],
  イ: [
    { path: 'M 66 18 Q 46 42 20 56', direction: 'Guratan 1: Mulai dari kanan atas, tarik serong melengkung ke kiri bawah.' },
    { path: 'M 50 40 L 50 86', direction: 'Guratan 2: Dari bagian tengah garis pertama, tarik vertikal lurus ke bawah.' },
  ],
  ウ: [
    { path: 'M 50 14 L 50 28', direction: 'Guratan 1: Tarik garis vertikal pendek di bagian puncak tengah.' },
    { path: 'M 24 30 L 24 48', direction: 'Guratan 2: Tarik vertikal pendek di sisi kiri.' },
    { path: 'M 24 30 L 76 30 Q 72 68 38 86', direction: 'Guratan 3: Dari atas guratan 2, tarik mendatar ke kanan lalu belok melengkung ke kiri bawah.' },
  ],
  エ: [
    { path: 'M 26 26 L 74 26', direction: 'Guratan 1: Tarik garis mendatar atas dari kiri ke kanan.' },
    { path: 'M 50 26 L 50 74', direction: 'Guratan 2: Tarik vertikal lurus di tengah dari atas ke bawah.' },
    { path: 'M 18 74 L 82 74', direction: 'Guratan 3: Tarik garis mendatar lebih panjang di bagian bawah.' },
  ],
  オ: [
    { path: 'M 20 34 L 80 34', direction: 'Guratan 1: Tarik garis mendatar dari kiri ke kanan.' },
    { path: 'M 56 16 L 56 84 L 44 74', direction: 'Guratan 2: Tarik vertikal lurus memotong di kanan tengah dengan kait ke kiri.' },
    { path: 'M 56 34 Q 40 58 18 74', direction: 'Guratan 3: Dari pertemuan, tarik serong melengkung ke kiri bawah.' },
  ],
  カ: [
    { path: 'M 22 34 L 74 34 Q 72 68 62 82 L 50 72', direction: 'Guratan 1: Tarik mendatar ke kanan, belok tajam turun dan beri kait kecil ke kiri.' },
    { path: 'M 48 16 Q 44 56 20 82', direction: 'Guratan 2: Tarik miring melengkung dari atas ke kiri bawah memotong garis pertama.' },
  ],
  キ: [
    { path: 'M 24 34 L 76 28', direction: 'Guratan 1: Tarik garis mendatar atas dari kiri ke kanan.' },
    { path: 'M 18 56 L 82 50', direction: 'Guratan 2: Tarik garis mendatar kedua lebih panjang di bawahnya.' },
    { path: 'M 44 16 L 58 84', direction: 'Guratan 3: Tarik garis miring lurus dari atas ke kanan bawah memotong kedua garis.' },
  ],
  ク: [
    { path: 'M 44 18 Q 36 38 22 50', direction: 'Guratan 1: Tarik miring pendek dari atas ke kiri bawah.' },
    { path: 'M 38 30 L 74 30 Q 62 66 26 84', direction: 'Guratan 2: Tarik mendatar ke kanan lalu belok melengkung ke kiri bawah.' },
  ],
  ケ: [
    { path: 'M 38 18 Q 32 40 20 56', direction: 'Guratan 1: Tarik miring pendek dari atas ke kiri bawah di sisi kiri.' },
    { path: 'M 32 36 L 82 36', direction: 'Guratan 2: Tarik garis mendatar panjang dari tengah ke kanan.' },
    { path: 'M 58 36 Q 54 66 30 84', direction: 'Guratan 3: Dari tengah garis mendatar, tarik melengkung ke kiri bawah.' },
  ],
  コ: [
    { path: 'M 24 26 L 74 26 L 74 74', direction: 'Guratan 1: Tarik mendatar dari kiri ke kanan, lalu belok tajam lurus ke bawah.' },
    { path: 'M 24 74 L 74 74', direction: 'Guratan 2: Tarik garis mendatar penutup dari kiri ke kanan di bawah.' },
  ],
  サ: [
    { path: 'M 18 38 L 82 38', direction: 'Guratan 1: Tarik garis mendatar panjang dari kiri ke kanan.' },
    { path: 'M 36 20 L 36 58', direction: 'Guratan 2: Di sisi kiri, tarik garis vertikal lebih pendek ke bawah.' },
    { path: 'M 64 18 L 64 48 Q 62 72 36 84', direction: 'Guratan 3: Di sisi kanan, tarik vertikal lebih panjang lalu melengkung ke kiri bawah.' },
  ],
  シ: [
    { path: 'M 24 22 L 38 32', direction: 'Guratan 1: Buat titik pendek miring ke kanan bawah (hampir mendatar!).' },
    { path: 'M 18 44 L 32 54', direction: 'Guratan 2: Buat titik kedua sejajar di bawahnya.' },
    { path: 'M 28 82 Q 60 66 82 28', direction: 'Guratan 3: PENTING! Tarik dari KIRI BAWAH menyapu NAIK ke KANAN ATAS.' },
  ],
  ス: [
    { path: 'M 24 28 L 72 28 Q 52 62 20 82', direction: 'Guratan 1: Tarik mendatar ke kanan lalu belok serong melengkung ke kiri bawah.' },
    { path: 'M 52 54 Q 68 68 84 82', direction: 'Guratan 2: Dari tengah lengkungan, tarik miring ke kanan bawah.' },
  ],
  セ: [
    { path: 'M 18 46 L 78 36 L 58 58', direction: 'Guratan 1: Tarik mendatar agak naik ke kanan, lalu belok kait tajam ke kiri bawah.' },
    { path: 'M 40 20 L 40 74 Q 42 82 80 80', direction: 'Guratan 2: Tarik vertikal memotong garis pertama, lalu belokkan mendatar ke kanan.' },
  ],
  ソ: [
    { path: 'M 26 24 L 38 44', direction: 'Guratan 1: Buat titik miring ke bawah (lebih tegak daripada ン!).' },
    { path: 'M 78 24 Q 64 62 30 82', direction: 'Guratan 2: PENTING! Tarik dari KANAN ATAS menyapu TURUN ke KIRI BAWAH.' },
  ],
  タ: [
    { path: 'M 44 18 Q 36 40 20 56', direction: 'Guratan 1: Tarik miring pendek dari atas ke kiri bawah.' },
    { path: 'M 38 30 L 72 30 Q 60 68 26 84', direction: 'Guratan 2: Tarik mendatar ke kanan lalu belok melengkung ke kiri bawah.' },
    { path: 'M 38 48 L 58 62', direction: 'Guratan 3: Buat garis miring pendek di dalam menyentuh lengkungan.' },
  ],
  チ: [
    { path: 'M 68 18 Q 48 26 26 30', direction: 'Guratan 1: Mulai dari kanan atas, tarik serong landai ke kiri bawah.' },
    { path: 'M 18 48 L 82 48', direction: 'Guratan 2: Tarik garis mendatar panjang di tengah dari kiri ke kanan.' },
    { path: 'M 52 24 L 52 54 Q 50 76 30 86', direction: 'Guratan 3: Tarik vertikal dari bawah garis pertama memotong tengah, lalu melengkung ke kiri bawah.' },
  ],
  ツ: [
    { path: 'M 24 22 L 32 42', direction: 'Guratan 1: Buat titik kiri mengarah ke BAWAH (lebih vertikal daripada シ!).' },
    { path: 'M 48 18 L 54 38', direction: 'Guratan 2: Buat titik tengah mengarah ke bawah sejajar.' },
    { path: 'M 78 24 Q 66 62 30 82', direction: 'Guratan 3: PENTING! Tarik dari KANAN ATAS menyapu TURUN ke KIRI BAWAH.' },
  ],
  テ: [
    { path: 'M 28 24 L 72 24', direction: 'Guratan 1: Tarik garis mendatar pendek di bagian atas.' },
    { path: 'M 18 44 L 82 44', direction: 'Guratan 2: Tarik garis mendatar lebih panjang di bagian tengah.' },
    { path: 'M 52 44 Q 50 70 32 84', direction: 'Guratan 3: Dari tengah garis kedua, tarik vertikal lalu melengkung ke kiri bawah.' },
  ],
  ト: [
    { path: 'M 40 16 L 40 84', direction: 'Guratan 1: Tarik garis vertikal lurus dari atas ke bawah.' },
    { path: 'M 40 44 L 74 60', direction: 'Guratan 2: Dari bagian tengah tiang vertikal, tarik miring ke kanan bawah.' },
  ],
  ナ: [
    { path: 'M 18 38 L 82 38', direction: 'Guratan 1: Tarik garis mendatar panjang dari kiri ke kanan.' },
    { path: 'M 52 16 L 52 50 Q 50 74 28 84', direction: 'Guratan 2: Tarik vertikal dari atas ke bawah lalu melengkung ke kiri bawah.' },
  ],
  ニ: [
    { path: 'M 28 32 L 72 32', direction: 'Guratan 1: Tarik garis mendatar lebih pendek di bagian atas.' },
    { path: 'M 18 70 L 82 70', direction: 'Guratan 2: Tarik garis mendatar lebih panjang di bagian bawah.' },
  ],
  ヌ: [
    { path: 'M 24 26 L 74 26 Q 58 62 22 84', direction: 'Guratan 1: Tarik mendatar ke kanan lalu belok melengkung ke kiri bawah.' },
    { path: 'M 36 44 L 74 76', direction: 'Guratan 2: Tarik miring dari kiri atas memotong lengkungan menuju kanan bawah.' },
  ],
  ネ: [
    { path: 'M 46 14 L 56 24', direction: 'Guratan 1: Buat tarikan pendek miring di puncak tengah.' },
    { path: 'M 24 34 L 74 34 Q 54 56 18 70', direction: 'Guratan 2: Tarik mendatar ke kanan lalu serong tajam ke kiri bawah.' },
    { path: 'M 50 50 L 50 86', direction: 'Guratan 3: Dari tengah garis serong, tarik vertikal lurus ke bawah.' },
    { path: 'M 56 54 L 80 70', direction: 'Guratan 4: Buat tarikan pendek miring ke kanan bawah di sisi kanan.' },
  ],
  ノ: [
    { path: 'M 66 20 Q 56 60 24 82', direction: 'Guratan 1: Mulai dari kanan atas, tarik serong melengkung ke kiri bawah dalam satu tarikan halus.' },
  ],
  ハ: [
    { path: 'M 38 28 Q 32 58 18 78', direction: 'Guratan 1: Di sisi kiri, tarik miring melengkung ke kiri bawah.' },
    { path: 'M 62 28 Q 68 58 84 78', direction: 'Guratan 2: Di sisi kanan, tarik miring mengarah ke kanan bawah.' },
  ],
  ヒ: [
    { path: 'M 76 34 L 32 48', direction: 'Guratan 1: Tarik garis mendatar/landai dari kanan ke kiri (bisa juga miring ke kiri bawah).' },
    { path: 'M 32 20 L 32 72 Q 34 80 78 78', direction: 'Guratan 2: Tarik vertikal dari atas ke bawah memotong awal garis pertama, lalu belokkan mendatar ke kanan.' },
  ],
  フ: [
    { path: 'M 22 28 L 76 28 Q 64 66 26 84', direction: 'Guratan 1: Tarik mendatar ke kanan lalu tekuk melengkung ke kiri bawah dalam satu tarikan.' },
  ],
  ヘ: [
    { path: 'M 14 58 L 36 34 L 86 70', direction: 'Guratan 1: Tarik naik tajam ke puncak, lalu turun miring panjang ke kanan bawah.' },
  ],
  ホ: [
    { path: 'M 20 34 L 80 34', direction: 'Guratan 1: Tarik garis mendatar panjang di bagian atas.' },
    { path: 'M 50 16 L 50 84 L 38 74', direction: 'Guratan 2: Tarik vertikal lurus di tengah dengan kait kecil ke kiri.' },
    { path: 'M 30 52 L 18 72', direction: 'Guratan 3: Buat tarikan pendek miring ke kiri bawah di sisi kiri.' },
    { path: 'M 70 52 L 84 72', direction: 'Guratan 4: Buat tarikan pendek miring ke kanan bawah di sisi kanan.' },
  ],
  マ: [
    { path: 'M 22 30 L 78 30 L 52 60', direction: 'Guratan 1: Tarik mendatar ke kanan, lalu belok serong ke kiri bawah menuju tengah.' },
    { path: 'M 36 52 L 66 78', direction: 'Guratan 2: Buat tarikan miring ke kanan bawah memotong ujung guratan pertama.' },
  ],
  ミ: [
    { path: 'M 30 24 L 68 34', direction: 'Guratan 1: Tarik garis pendek sedikit menurun dari kiri atas ke kanan.' },
    { path: 'M 28 48 L 68 58', direction: 'Guratan 2: Tarik garis tengah sejajar di bawahnya.' },
    { path: 'M 24 72 L 74 84', direction: 'Guratan 3: Tarik garis bawah sedikit lebih panjang dengan kemiringan yang sama.' },
  ],
  ム: [
    { path: 'M 50 20 L 22 76 L 76 70', direction: 'Guratan 1: Tarik serong dari atas ke kiri bawah, lalu belok mendatar ke kanan.' },
    { path: 'M 64 56 L 82 80', direction: 'Guratan 2: Di kanan bawah, buat tarikan miring pendek melewati ujung garis pertama.' },
  ],
  メ: [
    { path: 'M 66 20 Q 54 58 22 82', direction: 'Guratan 1: Tarik serong melengkung panjang dari kanan atas ke kiri bawah.' },
    { path: 'M 32 38 L 72 72', direction: 'Guratan 2: Tarik miring dari kiri atas memotong tengah menuju kanan bawah.' },
  ],
  モ: [
    { path: 'M 24 30 L 74 30', direction: 'Guratan 1: Tarik garis mendatar atas dari kiri ke kanan.' },
    { path: 'M 18 50 L 82 50', direction: 'Guratan 2: Tarik garis mendatar kedua lebih panjang di tengah.' },
    { path: 'M 48 30 L 48 72 Q 50 80 78 78', direction: 'Guratan 3: Mulai dari garis pertama (tidak menembus ke atas!), tarik turun lalu belokkan mendatar ke kanan.' },
  ],
  ヤ: [
    { path: 'M 18 42 L 78 30 L 58 54', direction: 'Guratan 1: Tarik miring naik ke kanan lalu tekuk pendek ke kiri bawah.' },
    { path: 'M 38 18 L 56 84', direction: 'Guratan 2: Tarik garis miring lurus dari kiri atas ke kanan bawah.' },
  ],
  ユ: [
    { path: 'M 28 32 L 66 32 L 58 74', direction: 'Guratan 1: Tarik mendatar ke kanan lalu belok turun ke bawah.' },
    { path: 'M 18 76 L 82 76', direction: 'Guratan 2: Tarik garis dasar mendatar panjang di bawah menyentuh ujung guratan pertama.' },
  ],
  ヨ: [
    { path: 'M 26 26 L 74 26 L 74 76', direction: 'Guratan 1: Tarik mendatar ke kanan, lalu belok tajam lurus ke bawah.' },
    { path: 'M 28 50 L 74 50', direction: 'Guratan 2: Tarik garis mendatar tengah dari kiri ke kanan.' },
    { path: 'M 26 76 L 74 76', direction: 'Guratan 3: Tarik garis mendatar bawah penutup dari kiri ke kanan.' },
  ],
  ラ: [
    { path: 'M 30 24 L 68 24', direction: 'Guratan 1: Tarik garis mendatar pendek di bagian atas.' },
    { path: 'M 22 44 L 76 44 Q 64 74 30 84', direction: 'Guratan 2: Tarik mendatar lebih panjang di bawahnya, lalu belok melengkung ke kiri bawah.' },
  ],
  リ: [
    { path: 'M 32 24 L 32 58', direction: 'Guratan 1: Di sisi kiri, tarik garis vertikal lebih pendek dari atas ke bawah.' },
    { path: 'M 66 20 L 66 52 Q 64 74 42 86', direction: 'Guratan 2: Di sisi kanan, tarik vertikal lebih panjang lalu melengkung ke kiri bawah.' },
  ],
  ル: [
    { path: 'M 34 24 L 34 54 Q 32 72 18 82', direction: 'Guratan 1: Di sisi kiri, tarik vertikal lalu melengkung ke kiri bawah.' },
    { path: 'M 58 20 L 58 78 L 82 60', direction: 'Guratan 2: Di sisi kanan, tarik vertikal turun lalu kaitkan tajam naik ke kanan atas.' },
  ],
  レ: [
    { path: 'M 32 22 L 32 78 L 80 54', direction: 'Guratan 1: Tarik vertikal lurus ke bawah, lalu kaitkan naik ke kanan atas dalam satu tarikan tegas.' },
  ],
  ロ: [
    { path: 'M 24 26 L 24 78', direction: 'Guratan 1: Tarik sisi vertikal kiri kotak dari atas ke bawah.' },
    { path: 'M 24 26 L 76 26 L 76 76', direction: 'Guratan 2: Tarik sisi atas ke kanan lalu belok turun sisi kanan kotak.' },
    { path: 'M 24 74 L 76 74', direction: 'Guratan 3: Tarik garis mendatar penutup di bawah.' },
  ],
  ワ: [
    { path: 'M 26 26 L 26 50', direction: 'Guratan 1: Tarik vertikal pendek di sisi kiri.' },
    { path: 'M 26 26 L 76 26 Q 72 68 38 84', direction: 'Guratan 2: Dari atas guratan pertama, tarik mendatar ke kanan lalu melengkung ke kiri bawah (seperti ウ tanpa puncak!).' },
  ],
  ヲ: [
    { path: 'M 24 28 L 76 28 Q 74 42 70 50', direction: 'Guratan 1: Tarik mendatar ke kanan dan sedikit turun di ujung kanan.' },
    { path: 'M 24 50 L 72 50', direction: 'Guratan 2: Tarik garis mendatar kedua di bagian tengah.' },
    { path: 'M 70 50 Q 56 72 28 84', direction: 'Guratan 3: Dari ujung kanan tengah, tarik melengkung ke kiri bawah.' },
  ],
  ン: [
    { path: 'M 24 28 L 42 40', direction: 'Guratan 1: Buat titik pendek miring mendatar (lebih landai daripada ソ!).' },
    { path: 'M 26 80 Q 60 66 82 28', direction: 'Guratan 2: PENTING! Tarik dari KIRI BAWAH menyapu NAIK ke KANAN ATAS.' },
  ],
};

// Map Dakuten/Handakuten glyphs back to their base glyph + modifier type
const DAKUTEN_BASE_MAP: Record<
  string,
  { base: string; mark: 'dakuten' | 'handakuten' }
> = {
  が: { base: 'か', mark: 'dakuten' },
  ぎ: { base: 'き', mark: 'dakuten' },
  ぐ: { base: 'く', mark: 'dakuten' },
  げ: { base: 'け', mark: 'dakuten' },
  ご: { base: 'こ', mark: 'dakuten' },
  ざ: { base: 'さ', mark: 'dakuten' },
  じ: { base: 'し', mark: 'dakuten' },
  ず: { base: 'す', mark: 'dakuten' },
  ぜ: { base: 'せ', mark: 'dakuten' },
  ぞ: { base: 'そ', mark: 'dakuten' },
  だ: { base: 'た', mark: 'dakuten' },
  ぢ: { base: 'ち', mark: 'dakuten' },
  づ: { base: 'つ', mark: 'dakuten' },
  で: { base: 'て', mark: 'dakuten' },
  ど: { base: 'と', mark: 'dakuten' },
  ば: { base: 'は', mark: 'dakuten' },
  び: { base: 'ひ', mark: 'dakuten' },
  ぶ: { base: 'ふ', mark: 'dakuten' },
  べ: { base: 'へ', mark: 'dakuten' },
  ぼ: { base: 'ほ', mark: 'dakuten' },
  ぱ: { base: 'は', mark: 'handakuten' },
  ぴ: { base: 'ひ', mark: 'handakuten' },
  ぷ: { base: 'ふ', mark: 'handakuten' },
  ぺ: { base: 'へ', mark: 'handakuten' },
  ぽ: { base: 'ほ', mark: 'handakuten' },
  ガ: { base: 'カ', mark: 'dakuten' },
  ギ: { base: 'キ', mark: 'dakuten' },
  グ: { base: 'ク', mark: 'dakuten' },
  ゲ: { base: 'ケ', mark: 'dakuten' },
  ゴ: { base: 'コ', mark: 'dakuten' },
  ザ: { base: 'サ', mark: 'dakuten' },
  ジ: { base: 'シ', mark: 'dakuten' },
  ズ: { base: 'ス', mark: 'dakuten' },
  ゼ: { base: 'セ', mark: 'dakuten' },
  ゾ: { base: 'ソ', mark: 'dakuten' },
  ダ: { base: 'タ', mark: 'dakuten' },
  ヂ: { base: 'チ', mark: 'dakuten' },
  ヅ: { base: 'ツ', mark: 'dakuten' },
  デ: { base: 'テ', mark: 'dakuten' },
  ド: { base: 'ト', mark: 'dakuten' },
  バ: { base: 'ハ', mark: 'dakuten' },
  ビ: { base: 'ヒ', mark: 'dakuten' },
  ブ: { base: 'フ', mark: 'dakuten' },
  ベ: { base: 'ヘ', mark: 'dakuten' },
  ボ: { base: 'ホ', mark: 'dakuten' },
  パ: { base: 'ハ', mark: 'handakuten' },
  ピ: { base: 'ヒ', mark: 'handakuten' },
  プ: { base: 'フ', mark: 'handakuten' },
  ペ: { base: 'ヘ', mark: 'handakuten' },
  ポ: { base: 'ホ', mark: 'handakuten' },
};

function transformSvgPath(
  path: string,
  scaleX: number,
  scaleY: number,
  offsetX: number,
  offsetY: number
): string {
  // Replace coordinate pairs inside SVG path d string (M x y L x y Q cx cy x y)
  let isX = true;
  return path.replace(/-?\d+(?:\.\d+)?/g, (numStr) => {
    const val = Number(numStr);
    const transformed = isX
      ? Math.round((val * scaleX + offsetX) * 10) / 10
      : Math.round((val * scaleY + offsetY) * 10) / 10;
    isX = !isX;
    return String(transformed);
  });
}

/**
 * Returns stroke order steps for any Gojuuon, Dakuten, Handakuten, or Youon glyph.
 */
export function getKanaStrokeSteps(
  glyph: string,
  script: 'hiragana' | 'katakana'
): KanaStrokeStep[] {
  const dict = script === 'hiragana' ? HIRAGANA_STROKES : KATAKANA_STROKES;

  // Direct Gojuuon lookup
  if (dict[glyph]) {
    return dict[glyph];
  }

  // Dakuten / Handakuten lookup
  const dak = DAKUTEN_BASE_MAP[glyph];
  if (dak && dict[dak.base]) {
    const baseSteps = dict[dak.base].map((st) => ({
      path: transformSvgPath(st.path, 0.84, 0.9, 2, 6),
      direction: st.direction,
    }));

    if (dak.mark === 'dakuten') {
      return [
        ...baseSteps,
        {
          path: 'M 77 15 L 83 25',
          direction: `Guratan ${baseSteps.length + 1}: Tambahkan garis tenten (゛) pertama miring ke kanan bawah di sudut kanan atas.`,
        },
        {
          path: 'M 86 13 L 92 23',
          direction: `Guratan ${baseSteps.length + 2}: Tambahkan garis tenten (゛) kedua sejajar di sebelahnya.`,
        },
      ];
    }

    return [
      ...baseSteps,
      {
        path: 'M 84 12 Q 91 12 91 19 Q 91 26 84 26 Q 77 26 77 19 Q 77 12 84 12',
        direction: `Guratan ${baseSteps.length + 1}: Gambar lingkaran kecil maru (゜) searah putaran penuh di sudut kanan atas.`,
      },
    ];
  }

  // Youon compound lookup (2 characters: e.g. きゃ or ギャ or キャ)
  if (glyph.length === 2) {
    const firstChar = glyph[0];
    const secondChar = glyph[1];
    const smallMap: Record<string, string> = {
      ゃ: 'や',
      ゅ: 'ゆ',
      ょ: 'よ',
      ャ: 'ヤ',
      ュ: 'ユ',
      ョ: 'ヨ',
    };
    const bigSecond = smallMap[secondChar] || secondChar;
    const firstSteps = getKanaStrokeSteps(firstChar, script).map((st) => ({
      path: transformSvgPath(st.path, 0.56, 0.72, 2, 12),
      direction: `[Huruf kiri "${firstChar}"] ${st.direction}`,
    }));
    const rawSecond = dict[bigSecond] || [];
    const secondSteps = rawSecond.map((st, idx) => ({
      path: transformSvgPath(st.path, 0.42, 0.46, 54, 42),
      direction: `[Huruf kecil "${secondChar}" langkah ${idx + 1}] ${st.direction.replace(/^Guratan \d+:\s*/, '')}`,
    }));
    return [...firstSteps, ...secondSteps];
  }

  return [];
}

// =====================================================================
// 3. TIPS PEMBEDA HURUF MIRIP (LOOKALIKE GROUPS) & LATIHAN SINGKAT
// =====================================================================
export const LOOKALIKE_GROUPS: LookalikeGroup[] = [
  {
    id: 'katakana-shi-tsu',
    title: 'Katakana: シ (shi) vs ツ (tsu)',
    summary:
      'Pasangan paling sering tertukar di Katakana. Keduanya punya dua titik dan satu garis panjang, tetapi arah tarikannya berkebalikan.',
    keyTip:
      'Ingat aturan arah: シ (shi) bergerak DARI BAWAH KE ATAS seperti huruf hiragana し; ツ (tsu) bergerak DARI ATAS KE BAWAH seperti taring.',
    items: [
      {
        glyph: 'シ',
        romaji: 'shi',
        scriptLabel: 'Katakana',
        focusCue:
          'Dua titik miring mendatar (kiri atas ke kanan), lalu garis ketiga menyapu NAIK dari kiri bawah ke kanan atas.',
        exampleWord: 'シャツ',
        exampleRomaji: 'shatsu',
        exampleMeaning: 'kemeja',
      },
      {
        glyph: 'ツ',
        romaji: 'tsu',
        scriptLabel: 'Katakana',
        focusCue:
          'Dua titik berdiri tegak (atas ke bawah) sejajar di atas, lalu garis ketiga menyapu TURUN dari kanan atas ke kiri bawah.',
        exampleWord: 'ツアー',
        exampleRomaji: 'tsuaa',
        exampleMeaning: 'tur wisata',
      },
    ],
  },
  {
    id: 'katakana-so-n',
    title: 'Katakana: ソ (so) vs ン (n)',
    summary:
      'Sama seperti shi/tsu versi satu titik! Posisi titik dan arah sapuan garis panjang menentukan apakah itu "so" atau "n".',
    keyTip:
      'ソ (so) jatuh dari ATAS KE BAWAH (sejajar bagian atas); ン (n) menyapu dari BAWAH NAIK KE ATAS (sejajar garis bawah).',
    items: [
      {
        glyph: 'ソ',
        romaji: 'so',
        scriptLabel: 'Katakana',
        focusCue:
          'Titik pertama tegak ke bawah, lalu garis kedua turun tajam dari kanan atas ke kiri bawah.',
        exampleWord: 'ソファ',
        exampleRomaji: 'sofa',
        exampleMeaning: 'sofa',
      },
      {
        glyph: 'ン',
        romaji: 'n',
        scriptLabel: 'Katakana',
        focusCue:
          'Titik pertama miring mendatar, lalu garis kedua naik dari kiri bawah ke kanan atas.',
        exampleWord: 'パン',
        exampleRomaji: 'pan',
        exampleMeaning: 'roti',
      },
    ],
  },
  {
    id: 'hiragana-wa-re-ne',
    title: 'Hiragana: わ (wa) vs れ (re) vs ね (ne)',
    summary:
      'Ketiganya diawali batang vertikal dan zigzag yang identik — pembedanya hanya ada pada bentuk EKOR di bagian kanan bawah.',
    keyTip:
      'わ (wa) melengkung membulat ke dalam; れ (re) menendang keluar ke kanan atas; ね (ne) membuat simpul bulat kecil di bawah.',
    items: [
      {
        glyph: 'わ',
        romaji: 'wa',
        scriptLabel: 'Hiragana',
        focusCue: 'Ekor kanan melengkung bulat ke dalam tanpa simpul dan tanpa tendangan keluar.',
        exampleWord: 'わたし',
        exampleRomaji: 'watashi',
        exampleMeaning: 'saya',
      },
      {
        glyph: 'れ',
        romaji: 're',
        scriptLabel: 'Hiragana',
        focusCue: 'Ekor kanan turun lalu mengait keluar mengarah ke kanan atas.',
        exampleWord: 'れいぞうこ',
        exampleRomaji: 'reizooko',
        exampleMeaning: 'kulkas',
      },
      {
        glyph: 'ね',
        romaji: 'ne',
        scriptLabel: 'Hiragana',
        focusCue: 'Ekor kanan melingkar membentuk simpul bulat kecil (seperti ekor kucing!).',
        exampleWord: 'ねこ',
        exampleRomaji: 'neko',
        exampleMeaning: 'kucing',
      },
    ],
  },
  {
    id: 'ku-ke-pair',
    title: 'Pasangan Mirip: く vs け (Hiragana) & ク vs ケ (Katakana)',
    summary:
      'Bunyi "ku" dan "ke" baik di Hiragana maupun Katakana mirip, namun jumlah guratan dan sudut bukaan atasnya berbeda.',
    keyTip:
      'Hiragana く hanya 1 guratan lancip ke kiri (tanpa garis vertikal); け punya 3 guratan. Di Katakana, ク punya atap sempit dari kiri; ケ punya garis mendatar menembus ke kanan.',
    items: [
      {
        glyph: 'く',
        romaji: 'ku',
        scriptLabel: 'Hiragana',
        focusCue: '1 guratan saja: garis miring menekuk tajam seperti paruh burung ke kiri.',
        exampleWord: 'くるま',
        exampleRomaji: 'kuruma',
        exampleMeaning: 'mobil',
      },
      {
        glyph: 'け',
        romaji: 'ke',
        scriptLabel: 'Hiragana',
        focusCue: '3 guratan: batang vertikal kiri berkait + garis mendatar + garis turun di kanan.',
        exampleWord: 'けさ',
        exampleRomaji: 'kesa',
        exampleMeaning: 'tadi pagi',
      },
      {
        glyph: 'ク',
        romaji: 'ku',
        scriptLabel: 'Katakana',
        focusCue: '2 guratan: garis miring pendek di kiri lalu atap pendek berbelok ke kiri bawah.',
        exampleWord: 'クラス',
        exampleRomaji: 'kurasu',
        exampleMeaning: 'kelas',
      },
      {
        glyph: 'ケ',
        romaji: 'ke',
        scriptLabel: 'Katakana',
        focusCue: '3 guratan: mirip huruf K miring dengan garis mendatar datar dan kaki turun dari tengah.',
        exampleWord: 'ケーキ',
        exampleRomaji: 'keeki',
        exampleMeaning: 'kue',
      },
    ],
  },
  {
    id: 'shi-hiragana-katakana',
    title: 'Bentuk し (Hiragana) vs シ (Katakana) & ぬ vs め',
    summary:
      'Membedakan "shi" di Hiragana vs Katakana serta pasangan berekor simpul ぬ (nu) vs め (me) di Hiragana.',
    keyTip:
      'し (shi) cukup 1 tarikan huruf J terbalik halus, sedangkan シ memakai 2 titik + 1 sapuan naik. Untuk ぬ vs め, ぬ punya simpul tambahan di ujung ekornya.',
    items: [
      {
        glyph: 'し',
        romaji: 'shi',
        scriptLabel: 'Hiragana',
        focusCue: '1 guratan tunggal turun lurus lalu melengkung ke kanan.',
        exampleWord: 'しごと',
        exampleRomaji: 'shigoto',
        exampleMeaning: 'pekerjaan',
      },
      {
        glyph: 'シ',
        romaji: 'shi',
        scriptLabel: 'Katakana',
        focusCue: '3 guratan: 2 titik mendatar + 1 tarikan sapuan dari kiri bawah naik ke kanan atas.',
        exampleWord: 'シャツ',
        exampleRomaji: 'shatsu',
        exampleMeaning: 'kemeja',
      },
      {
        glyph: 'ぬ',
        romaji: 'nu',
        scriptLabel: 'Hiragana',
        focusCue: 'Mirip め tetapi ujung ekor kanannya berputar membuat simpul bulat kecil.',
        exampleWord: 'いぬ',
        exampleRomaji: 'inu',
        exampleMeaning: 'anjing',
      },
      {
        glyph: 'め',
        romaji: 'me',
        scriptLabel: 'Hiragana',
        focusCue: '2 guratan menyilang lalu melengkung besar tanpa simpul di ujung.',
        exampleWord: 'めがね',
        exampleRomaji: 'megane',
        exampleMeaning: 'kacamata',
      },
    ],
  },
];

export const LOOKALIKE_QUIZ_ITEMS: LookalikeQuizQuestion[] = [
  {
    id: 'q-shi-katakana',
    promptType: 'identify-kana',
    questionText: 'Manakah huruf Katakana "shi" yang garis ketiganya ditarik NAIK dari kiri bawah ke kanan atas?',
    hintText: 'Titiknya dua dan posisinya cenderung bertumpuk vertikal di kiri.',
    audioText: 'し',
    options: [
      { id: 'shi', label: 'シ', subLabel: 'Katakana' },
      { id: 'tsu', label: 'ツ', subLabel: 'Katakana' },
      { id: 'so', label: 'ソ', subLabel: 'Katakana' },
      { id: 'n', label: 'ン', subLabel: 'Katakana' },
    ],
    correctId: 'shi',
    explanation: 'シ (shi) memiliki dua titik miring mendatar dan garis ketiga menyapu NAIK dari kiri bawah ke kanan atas. ツ (tsu) justru menyapu TURUN dari atas.',
  },
  {
    id: 'q-n-katakana',
    promptType: 'identify-kana',
    questionText: 'Pilih huruf Katakana "n" (seperti pada kata パン / pan) yang garis panjangnya menyapu naik ke kanan atas.',
    hintText: 'Hanya ada 1 titik di kiri atas.',
    audioText: 'ぱん',
    options: [
      { id: 'so', label: 'ソ', subLabel: 'Katakana' },
      { id: 'n', label: 'ン', subLabel: 'Katakana' },
      { id: 'no', label: 'ノ', subLabel: 'Katakana' },
      { id: 'tsu', label: 'ツ', subLabel: 'Katakana' },
    ],
    correctId: 'n',
    explanation: 'ン (n) punya titik lebih mendatar dan garis keduanya menyapu NAIK dari kiri bawah ke kanan atas, kebalikan dari ソ (so) yang turun dari atas.',
  },
  {
    id: 'q-ne-hiragana',
    promptType: 'identify-kana',
    questionText: 'Huruf Hiragana "ne" (pada kata ねこ / kucing) ditandai oleh ekornya yang...',
    hintText: 'Bandingkan わ, れ, dan ね.',
    audioText: 'ねこ',
    options: [
      { id: 'wa', label: 'わ', subLabel: 'Melengkung bulat ke dalam' },
      { id: 're', label: 'れ', subLabel: 'Menendang keluar ke kanan atas' },
      { id: 'ne', label: 'ね', subLabel: 'Membuat simpul bulat kecil di bawah' },
      { id: 'nu', label: 'ぬ', subLabel: 'Dua garis menyilang bersimpul' },
    ],
    correctId: 'ne',
    explanation: 'ね (ne) selalu berakhir dengan simpul bulat kecil di bagian kanan bawah, sedangkan わ membulat ke dalam dan れ mengarah keluar.',
  },
  {
    id: 'q-re-hiragana',
    promptType: 'identify-kana',
    questionText: 'Manakah huruf Hiragana "re" (pada kata れいぞうこ / kulkas)?',
    hintText: 'Perhatikan arah ujung ekor di bagian kanan bawah.',
    audioText: 'れいぞうこ',
    options: [
      { id: 'wa', label: 'わ', subLabel: 'Hiragana' },
      { id: 're', label: 'れ', subLabel: 'Hiragana' },
      { id: 'ne', label: 'ね', subLabel: 'Hiragana' },
      { id: 'ru', label: 'る', subLabel: 'Hiragana' },
    ],
    correctId: 're',
    explanation: 'れ (re) memiliki ujung ekor yang membelok keluar ke kanan atas, berbeda dari わ (melengkung ke dalam) dan ね (bersimpul).',
  },
  {
    id: 'q-tsu-katakana',
    promptType: 'identify-kana',
    questionText: 'Huruf Katakana "tsu" memiliki 2 titik berdiri tegak sejajar di atas, dan garis panjangnya ditarik turun ke kiri bawah. Huruf manakah itu?',
    hintText: 'Dipakai pada kata ツアー (tsuaa).',
    audioText: 'つ',
    options: [
      { id: 'shi', label: 'シ', subLabel: 'Katakana' },
      { id: 'tsu', label: 'ツ', subLabel: 'Katakana' },
      { id: 'su', label: 'ス', subLabel: 'Katakana' },
      { id: 'te', label: 'テ', subLabel: 'Katakana' },
    ],
    correctId: 'tsu',
    explanation: 'ツ (tsu) ditulis dengan 2 titik vertikal dari atas ke bawah, lalu garis ketiga turun dari kanan atas ke kiri bawah.',
  },
  {
    id: 'q-ke-katakana',
    promptType: 'identify-kana',
    questionText: 'Pilih huruf Katakana "ke" (pada kata ケーキ / keeki = kue).',
    hintText: 'Terdiri dari 3 guratan dengan garis mendatar panjang menembus ke kanan.',
    audioText: 'けーき',
    options: [
      { id: 'ku', label: 'ク', subLabel: '2 guratan' },
      { id: 'ke', label: 'ケ', subLabel: '3 guratan' },
      { id: 'ta', label: 'タ', subLabel: '3 guratan bertitik dalam' },
      { id: 'wa', label: 'ワ', subLabel: '2 guratan sudut kiri' },
    ],
    correctId: 'ke',
    explanation: 'ケ (ke) memiliki 3 guratan (miring kiri, garis mendatar panjang ke kanan, lalu lengkungan turun dari tengah), sedangkan ク (ku) hanya 2 guratan.',
  },
  {
    id: 'q-me-hiragana',
    promptType: 'identify-kana',
    questionText: 'Manakah huruf Hiragana "me" (pada kata めがね / kacamata) yang TIDAK memiliki simpul di ujungnya?',
    hintText: 'Bandingkan dengan ぬ (nu).',
    audioText: 'めがね',
    options: [
      { id: 'nu', label: 'ぬ', subLabel: 'Hiragana' },
      { id: 'me', label: 'め', subLabel: 'Hiragana' },
      { id: 'no', label: 'の', subLabel: 'Hiragana' },
      { id: 'a', label: 'あ', subLabel: 'Hiragana' },
    ],
    correctId: 'me',
    explanation: 'め (me) berakhir halus melengkung ke bawah tanpa simpul, sedangkan ぬ (nu) selalu ditutup dengan simpul bulat di kanan bawah.',
  },
];
