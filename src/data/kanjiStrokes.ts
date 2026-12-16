import { KanjiStrokeStep } from '@/src/types/learning';

export const KANJI_STROKES_MAP: Record<string, KanjiStrokeStep[]> = {
  // k-01: 日 (4)
  'k-01': [
    { path: 'M 26 20 L 26 82', direction: 'Tarik garis vertikal lurus dari atas ke bawah untuk sisi kiri kotak.' },
    { path: 'M 26 22 L 74 22 L 74 82', direction: 'Tarik dari kiri ke kanan, lalu belokkan tajam ke bawah membentuk sudut kanan atas.' },
    { path: 'M 28 50 L 72 50', direction: 'Tarik garis horizontal tengah dari kiri ke kanan di dalam kotak.' },
    { path: 'M 26 78 L 74 78', direction: 'Tarik garis horizontal penutup bawah dari kiri ke kanan.' },
  ],
  // k-02: 本 (5)
  'k-02': [
    { path: 'M 18 32 L 82 32', direction: 'Tarik garis horizontal panjang di bagian atas dari kiri ke kanan.' },
    { path: 'M 50 12 L 50 90', direction: 'Tarik garis vertikal lurus di tengah dari atas hingga ke bawah.' },
    { path: 'M 50 32 Q 36 58 14 74', direction: 'Dari titik perpotongan tengah, tarik melengkung ke kiri bawah.' },
    { path: 'M 50 32 Q 66 58 88 74', direction: 'Dari titik perpotongan tengah, tarik melengkung ke kanan bawah.' },
    { path: 'M 30 70 L 70 70', direction: 'Tarik garis horizontal pendek di bagian bawah memotong garis vertikal.' },
  ],
  // k-03: 人 (2)
  'k-03': [
    { path: 'M 52 16 Q 46 56 16 84', direction: 'Mulai dari atas tengah, tarik melengkung halus ke kiri bawah.' },
    { path: 'M 46 46 Q 62 68 86 84', direction: 'Dari bagian tengah garis pertama, tarik miring ke kanan bawah.' },
  ],
  // k-04: 一 (1)
  'k-04': [
    { path: 'M 14 50 L 86 50', direction: 'Tarik satu garis horizontal lurus dari kiri ke kanan dengan tegas.' },
  ],
  // k-05: 二 (2)
  'k-05': [
    { path: 'M 26 34 L 74 34', direction: 'Tarik garis horizontal pendek di bagian atas dari kiri ke kanan.' },
    { path: 'M 16 68 L 84 68', direction: 'Tarik garis horizontal yang lebih panjang di bagian bawah dari kiri ke kanan.' },
  ],
  // k-06: 三 (3)
  'k-06': [
    { path: 'M 24 26 L 76 26', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 28 50 L 72 50', direction: 'Tarik garis horizontal tengah (sedikit lebih pendek) dari kiri ke kanan.' },
    { path: 'M 16 76 L 84 76', direction: 'Tarik garis horizontal paling panjang di bagian bawah dari kiri ke kanan.' },
  ],
  // k-07: 月 (4)
  'k-07': [
    { path: 'M 32 18 L 32 58 Q 32 76 20 88', direction: 'Tarik vertikal kiri dari atas ke bawah, lalu sedikit melengkung ke kiri di ujung.' },
    { path: 'M 32 20 L 72 20 L 72 82 L 62 76', direction: 'Tarik horizontal ke kanan, belok turun vertikal, dan akhiri dengan kait kecil ke kiri atas.' },
    { path: 'M 33 42 L 71 42', direction: 'Tarik garis horizontal dalam pertama dari kiri ke kanan.' },
    { path: 'M 33 62 L 71 62', direction: 'Tarik garis horizontal dalam kedua dari kiri ke kanan.' },
  ],
  // k-08: 火 (4)
  'k-08': [
    { path: 'M 26 36 L 32 52', direction: 'Tarik goresan pendek di sisi kiri miring dari atas ke kanan bawah.' },
    { path: 'M 78 32 L 66 48', direction: 'Tarik goresan pendek di sisi kanan miring dari kanan atas ke kiri bawah.' },
    { path: 'M 50 14 Q 50 62 18 86', direction: 'Dari tengah atas, tarik lurus ke bawah lalu melengkung ke kiri bawah.' },
    { path: 'M 50 52 Q 66 72 86 86', direction: 'Dari bagian tengah garis ketiga, tarik miring ke kanan bawah.' },
  ],
  // k-09: 水 (4)
  'k-09': [
    { path: 'M 50 12 L 50 86 L 40 78', direction: 'Tarik garis vertikal lurus di tengah dari atas ke bawah dengan kait kecil ke kiri.' },
    { path: 'M 16 42 L 38 42 Q 30 66 14 78', direction: 'Tarik horizontal di sisi kiri, lalu belok melengkung ke kiri bawah.' },
    { path: 'M 80 28 L 54 46', direction: 'Tarik miring pendek dari kanan atas menuju tengah.' },
    { path: 'M 54 46 Q 68 68 88 80', direction: 'Dari pertemuan di tengah, tarik miring ke kanan bawah.' },
  ],
  // k-10: 木 (4)
  'k-10': [
    { path: 'M 16 36 L 84 36', direction: 'Tarik garis horizontal dari kiri ke kanan.' },
    { path: 'M 50 12 L 50 90', direction: 'Tarik garis vertikal lurus di tengah dari atas ke bawah memotong garis pertama.' },
    { path: 'M 50 36 Q 36 62 14 78', direction: 'Dari titik tengah, tarik melengkung ke kiri bawah.' },
    { path: 'M 50 36 Q 64 62 86 78', direction: 'Dari titik tengah, tarik melengkung ke kanan bawah.' },
  ],
  // k-11: 金 (8)
  'k-11': [
    { path: 'M 50 14 Q 34 32 14 46', direction: 'Dari puncak tengah, tarik miring ke kiri bawah membentuk sisi kiri atap.' },
    { path: 'M 50 14 Q 68 32 86 46', direction: 'Dari puncak tengah, tarik miring ke kanan bawah membentuk sisi kanan atap.' },
    { path: 'M 32 42 L 68 42', direction: 'Tarik garis horizontal pendek di bawah atap dari kiri ke kanan.' },
    { path: 'M 24 58 L 76 58', direction: 'Tarik garis horizontal kedua yang lebih lebar dari kiri ke kanan.' },
    { path: 'M 50 42 L 50 84', direction: 'Tarik garis vertikal tengah dari garis horizontal pertama hingga ke bawah.' },
    { path: 'M 28 66 L 36 78', direction: 'Buat goresan titik pendek di sisi kiri bawah miring ke kanan bawah.' },
    { path: 'M 72 66 L 62 78', direction: 'Buat goresan titik pendek di sisi kanan bawah miring ke kiri bawah.' },
    { path: 'M 18 84 L 82 84', direction: 'Tarik garis horizontal panjang penutup di bagian paling bawah.' },
  ],
  // k-12: 土 (3)
  'k-12': [
    { path: 'M 24 42 L 76 42', direction: 'Tarik garis horizontal pendek di bagian atas dari kiri ke kanan.' },
    { path: 'M 50 16 L 50 82', direction: 'Tarik garis vertikal tengah dari atas sampai ke dasar.' },
    { path: 'M 14 82 L 86 82', direction: 'Tarik garis horizontal panjang di bagian bawah dari kiri ke kanan.' },
  ],
  // k-13: 山 (3)
  'k-13': [
    { path: 'M 50 16 L 50 80', direction: 'Tarik garis vertikal tengah terlebih dahulu dari atas ke bawah.' },
    { path: 'M 22 40 L 22 80 L 78 80', direction: 'Tarik vertikal kiri turun ke bawah, lalu belokkan horizontal ke kanan.' },
    { path: 'M 78 38 L 78 86', direction: 'Tarik garis vertikal kanan dari atas ke bawah untuk menutup sisi kanan.' },
  ],
  // k-14: 川 (3)
  'k-14': [
    { path: 'M 26 20 L 26 56 Q 26 76 16 86', direction: 'Tarik vertikal kiri dari atas ke bawah, melengkung halus ke kiri di bagian ujung.' },
    { path: 'M 50 24 L 50 76', direction: 'Tarik vertikal tengah lurus dari atas ke bawah (lebih pendek).' },
    { path: 'M 76 16 L 76 88', direction: 'Tarik vertikal kanan paling panjang lurus dari atas ke bawah.' },
  ],
  // k-15: 田 (5)
  'k-15': [
    { path: 'M 20 22 L 20 82', direction: 'Tarik garis vertikal sisi kiri kotak dari atas ke bawah.' },
    { path: 'M 20 22 L 80 22 L 80 82', direction: 'Tarik horizontal atas ke kanan, lalu belok turun ke bawah menutup sisi kanan.' },
    { path: 'M 22 50 L 78 50', direction: 'Tarik garis horizontal di tengah bagian dalam dari kiri ke kanan.' },
    { path: 'M 50 22 L 50 78', direction: 'Tarik garis vertikal di tengah bagian dalam dari atas ke bawah.' },
    { path: 'M 20 78 L 80 78', direction: 'Tarik garis horizontal penutup paling bawah dari kiri ke kanan.' },
  ],
  // k-16: 学 (8)
  'k-16': [
    { path: 'M 24 16 L 30 28', direction: 'Buat titik pertama di kiri atas miring ke kanan bawah.' },
    { path: 'M 46 14 L 50 26', direction: 'Buat titik kedua di tengah atas miring ke bawah.' },
    { path: 'M 74 14 L 66 28', direction: 'Buat titik ketiga di kanan atas miring ke kiri bawah.' },
    { path: 'M 18 32 L 16 46', direction: 'Tarik garis vertikal pendek di sisi kiri untuk ujung atap.' },
    { path: 'M 18 34 L 82 34 L 74 44', direction: 'Tarik garis horizontal atap ke kanan lalu kaitkan miring ke dalam.' },
    { path: 'M 32 48 L 66 48 L 50 58', direction: 'Tarik horizontal pendek di tengah lalu miringkan ke pusat huruf 子.' },
    { path: 'M 50 58 Q 56 74 48 88 L 40 82', direction: 'Tarik vertikal melengkung ke bawah dengan kait kecil ke kiri.' },
    { path: 'M 16 68 L 84 68', direction: 'Tarik garis horizontal panjang memotong bagian bawah huruf 子.' },
  ],
  // k-17: 生 (5)
  'k-17': [
    { path: 'M 32 18 Q 26 34 16 46', direction: 'Tarik garis miring pendek di kiri atas ke arah kiri bawah.' },
    { path: 'M 28 34 L 78 34', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 26 56 L 74 56', direction: 'Tarik garis horizontal tengah dari kiri ke kanan.' },
    { path: 'M 50 14 L 50 82', direction: 'Tarik garis vertikal tengah lurus dari paling atas hingga dasar.' },
    { path: 'M 16 82 L 84 82', direction: 'Tarik garis horizontal panjang penutup di paling bawah.' },
  ],
  // k-18: 先 (6)
  'k-18': [
    { path: 'M 32 18 Q 26 32 18 42', direction: 'Tarik garis miring pendek di kiri atas ke arah kiri bawah.' },
    { path: 'M 28 32 L 76 32', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 50 14 L 50 52', direction: 'Tarik garis vertikal tengah turun memotong garis horizontal atas.' },
    { path: 'M 16 52 L 84 52', direction: 'Tarik garis horizontal panjang di bagian tengah dari kiri ke kanan.' },
    { path: 'M 40 52 Q 36 74 18 86', direction: 'Tarik kaki kiri melengkung ke kiri bawah.' },
    { path: 'M 60 52 L 60 80 Q 60 86 70 86 L 84 86 L 84 76', direction: 'Tarik kaki kanan turun, belok horizontal ke kanan, lalu kaitkan ke atas.' },
  ],
  // k-19: 大 (3)
  'k-19': [
    { path: 'M 16 38 L 84 38', direction: 'Tarik garis horizontal dari kiri ke kanan.' },
    { path: 'M 50 14 L 50 42 Q 44 68 16 86', direction: 'Dari atas tengah, tarik lurus ke bawah lalu melengkung lebar ke kiri bawah.' },
    { path: 'M 50 42 Q 66 70 86 86', direction: 'Dari perpotongan tengah, tarik miring melebar ke kanan bawah.' },
  ],
  // k-20: 小 (3)
  'k-20': [
    { path: 'M 50 16 L 50 84 L 40 74', direction: 'Tarik garis vertikal lurus di tengah dengan kait kecil ke kiri atas.' },
    { path: 'M 28 40 Q 24 58 14 68', direction: 'Buat tarikan melengkung pendek di sisi kiri menuju kiri bawah.' },
    { path: 'M 72 40 Q 78 58 86 68', direction: 'Buat tarikan melengkung pendek di sisi kanan menuju kanan bawah.' },
  ],
  // k-21: 中 (4)
  'k-21': [
    { path: 'M 20 32 L 20 64', direction: 'Tarik garis vertikal pendek sisi kiri kotak dari atas ke bawah.' },
    { path: 'M 20 32 L 80 32 L 80 64', direction: 'Tarik horizontal atas ke kanan lalu belok turun menutup sisi kanan kotak.' },
    { path: 'M 20 62 L 80 62', direction: 'Tarik garis horizontal penutup bawah kotak dari kiri ke kanan.' },
    { path: 'M 50 12 L 50 90', direction: 'Tarik garis vertikal panjang di tengah menembus kotak dari atas ke bawah.' },
  ],
  // k-22: 上 (3)
  'k-22': [
    { path: 'M 50 16 L 50 82', direction: 'Tarik garis vertikal tengah terlebih dahulu dari atas sampai dasar.' },
    { path: 'M 50 46 L 78 46', direction: 'Dari tengah garis vertikal, tarik garis horizontal pendek ke kanan.' },
    { path: 'M 14 82 L 86 82', direction: 'Tarik garis horizontal panjang di bagian bawah dari kiri ke kanan.' },
  ],
  // k-23: 下 (3)
  'k-23': [
    { path: 'M 14 22 L 86 22', direction: 'Tarik garis horizontal panjang di bagian atas dari kiri ke kanan.' },
    { path: 'M 50 22 L 50 86', direction: 'Dari tengah garis atas, tarik garis vertikal lurus turun ke bawah.' },
    { path: 'M 54 44 L 78 60', direction: 'Dari sisi kanan garis vertikal, tarik titik miring ke kanan bawah.' },
  ],
  // k-24: 左 (5)
  'k-24': [
    { path: 'M 18 32 L 82 32', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 48 14 Q 40 54 14 80', direction: 'Dari atas tengah, tarik miring panjang melengkung ke kiri bawah.' },
    { path: 'M 38 52 L 76 52', direction: 'Tarik garis horizontal pendek bagian atas untuk huruf 工 di kanan bawah.' },
    { path: 'M 56 52 L 56 80', direction: 'Tarik garis vertikal pendek di tengah bagian 工.' },
    { path: 'M 28 80 L 84 80', direction: 'Tarik garis horizontal dasar penutup di paling bawah.' },
  ],
  // k-25: 右 (5)
  'k-25': [
    { path: 'M 50 14 Q 40 48 16 72', direction: 'Tarik garis miring panjang dari atas tengah ke kiri bawah terlebih dahulu.' },
    { path: 'M 18 34 L 82 34', direction: 'Tarik garis horizontal atas dari kiri ke kanan memotong garis pertama.' },
    { path: 'M 38 52 L 38 84', direction: 'Tarik garis vertikal kiri kotak 口 di bawah.' },
    { path: 'M 38 52 L 76 52 L 76 84', direction: 'Tarik horizontal atas kotak 口 lalu belok turun ke bawah.' },
    { path: 'M 38 82 L 76 82', direction: 'Tarik garis horizontal penutup bawah kotak 口.' },
  ],
  // k-26: 時 (10)
  'k-26': [
    { path: 'M 14 26 L 14 76', direction: 'Radikal 日 kiri: tarik garis vertikal kiri atas ke bawah.' },
    { path: 'M 14 26 L 34 26 L 34 76', direction: 'Radikal 日 kiri: tarik ke kanan lalu belok turun ke bawah.' },
    { path: 'M 15 50 L 33 50', direction: 'Radikal 日 kiri: tarik garis horizontal tengah.' },
    { path: 'M 14 74 L 34 74', direction: 'Radikal 日 kiri: tarik garis horizontal penutup bawah.' },
    { path: 'M 44 26 L 82 26', direction: 'Sisi kanan atas (土): tarik horizontal atas kiri ke kanan.' },
    { path: 'M 63 14 L 63 42', direction: 'Sisi kanan atas (土): tarik vertikal tengah atas ke bawah.' },
    { path: 'M 38 42 L 88 42', direction: 'Sisi kanan atas (土): tarik horizontal pembatas tengah.' },
    { path: 'M 40 58 L 86 58', direction: 'Bagian kanan bawah (寸): tarik horizontal kiri ke kanan.' },
    { path: 'M 74 44 L 74 86 L 64 80', direction: 'Bagian kanan bawah (寸): tarik vertikal ke bawah dengan kait ke kiri.' },
    { path: 'M 48 68 L 56 76', direction: 'Buat titik pendek di dalam bagian 寸 miring ke kanan bawah.' },
  ],
  // k-27: 分 (4)
  'k-27': [
    { path: 'M 38 18 Q 28 36 14 48', direction: 'Dari kiri atas, tarik miring ke kiri bawah.' },
    { path: 'M 60 18 Q 70 36 86 48', direction: 'Dari kanan atas, tarik miring ke kanan bawah.' },
    { path: 'M 28 48 L 72 48 Q 70 76 62 84 L 54 78', direction: 'Tarik horizontal di tengah lalu belok turun ke bawah dengan kait ke kiri (bagian 刀).' },
    { path: 'M 48 48 Q 42 70 22 86', direction: 'Dari bagian dalam garis ketiga, tarik melengkung ke kiri bawah.' },
  ],
  // k-28: 半 (5)
  'k-28': [
    { path: 'M 24 20 L 32 32', direction: 'Buat titik kiri atas miring ke kanan bawah.' },
    { path: 'M 76 18 L 66 32', direction: 'Buat titik kanan atas miring ke kiri bawah.' },
    { path: 'M 20 40 L 80 40', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 14 62 L 86 62', direction: 'Tarik garis horizontal tengah yang lebih panjang dari kiri ke kanan.' },
    { path: 'M 50 12 L 50 90', direction: 'Tarik garis vertikal panjang di tengah menembus dari atas hingga ke bawah.' },
  ],
  // k-29: 年 (6)
  'k-29': [
    { path: 'M 34 14 Q 26 32 16 42', direction: 'Tarik garis miring di kiri atas menuju kiri bawah.' },
    { path: 'M 28 28 L 80 28', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 26 48 L 76 48', direction: 'Tarik garis horizontal tengah dari kiri ke kanan.' },
    { path: 'M 28 48 L 28 68', direction: 'Tarik garis vertikal pendek di sisi kiri menghubungkan baris tengah dan bawah.' },
    { path: 'M 14 68 L 86 68', direction: 'Tarik garis horizontal panjang di bagian bawah dari kiri ke kanan.' },
    { path: 'M 54 28 L 54 90', direction: 'Tarik garis vertikal panjang tengah menembus hingga bagian paling bawah.' },
  ],
  // k-30: 今 (4)
  'k-30': [
    { path: 'M 50 14 Q 34 34 14 48', direction: 'Dari puncak tengah, tarik miring ke kiri bawah.' },
    { path: 'M 50 14 Q 68 34 86 48', direction: 'Dari puncak tengah, tarik miring ke kanan bawah.' },
    { path: 'M 34 44 L 66 44', direction: 'Tarik garis horizontal pendek di bawah atap dari kiri ke kanan.' },
    { path: 'M 24 60 L 72 60 L 54 86', direction: 'Tarik horizontal di tengah lalu belok miring turun ke kiri bawah.' },
  ],
  // k-31: 行 (6)
  'k-31': [
    { path: 'M 34 18 Q 26 30 16 38', direction: 'Tarik miring pendek pertama di sisi kiri atas ke kiri bawah.' },
    { path: 'M 36 38 Q 26 52 14 64', direction: 'Tarik miring kedua di bawahnya sejajar ke kiri bawah.' },
    { path: 'M 26 52 L 26 86', direction: 'Dari tengah garis kedua, tarik garis vertikal lurus turun ke bawah.' },
    { path: 'M 48 24 L 82 24', direction: 'Di sisi kanan atas, tarik garis horizontal pendek dari kiri ke kanan.' },
    { path: 'M 44 46 L 86 46', direction: 'Di bawahnya, tarik garis horizontal yang lebih panjang dari kiri ke kanan.' },
    { path: 'M 68 46 L 68 86 L 56 78', direction: 'Tarik garis vertikal sisi kanan ke bawah dengan kait ke kiri.' },
  ],
  // k-32: 来 (7)
  'k-32': [
    { path: 'M 22 26 L 78 26', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 28 34 L 34 46', direction: 'Buat titik pendek kiri di bawah garis pertama miring ke kanan bawah.' },
    { path: 'M 72 32 L 64 46', direction: 'Buat titik pendek kanan miring ke kiri bawah.' },
    { path: 'M 16 52 L 84 52', direction: 'Tarik garis horizontal tengah yang panjang dari kiri ke kanan.' },
    { path: 'M 50 12 L 50 90', direction: 'Tarik garis vertikal lurus di tengah menembus dari atas hingga ke bawah.' },
    { path: 'M 50 52 Q 36 72 14 84', direction: 'Dari perpotongan tengah, tarik melengkung ke kiri bawah.' },
    { path: 'M 50 52 Q 66 72 86 84', direction: 'Dari perpotongan tengah, tarik melengkung ke kanan bawah.' },
  ],
  // k-33: 帰 (10)
  'k-33': [
    { path: 'M 16 30 L 16 64', direction: 'Sisi kiri: tarik vertikal pendek pertama dari atas ke bawah.' },
    { path: 'M 30 18 L 28 60 Q 26 74 16 84', direction: 'Sisi kiri: tarik vertikal kedua agak melengkung ke kiri di ujung.' },
    { path: 'M 44 18 L 78 18 L 78 40', direction: 'Kanan atas (ヨ): tarik horizontal lalu belok turun ke bawah.' },
    { path: 'M 46 28 L 77 28', direction: 'Kanan atas (ヨ): tarik horizontal tengah kiri ke kanan.' },
    { path: 'M 42 40 L 78 40', direction: 'Kanan atas (ヨ): tarik horizontal bawah penutup ヨ.' },
    { path: 'M 40 48 L 38 60', direction: 'Atap tengah: tarik vertikal pendek kiri turun ke bawah.' },
    { path: 'M 40 50 L 86 50 L 78 58', direction: 'Atap tengah: tarik horizontal ke kanan lalu kaitkan miring ke dalam.' },
    { path: 'M 46 62 L 46 84', direction: 'Bagian bawah (巾): tarik vertikal kiri ke bawah.' },
    { path: 'M 46 62 L 80 62 L 80 82 L 72 76', direction: 'Bagian bawah (巾): tarik ke kanan, belok turun, dan kaitkan ke kiri.' },
    { path: 'M 63 50 L 63 90', direction: 'Bagian bawah (巾): tarik garis vertikal tengah paling panjang ke bawah.' },
  ],
  // k-34: 食 (9)
  'k-34': [
    { path: 'M 50 12 Q 34 28 14 40', direction: 'Atap atas: tarik miring dari puncak ke kiri bawah.' },
    { path: 'M 50 12 Q 66 28 86 40', direction: 'Atap atas: tarik miring dari puncak ke kanan bawah.' },
    { path: 'M 50 22 L 50 32', direction: 'Buat garis pendek vertikal di bawah puncak atap.' },
    { path: 'M 32 34 L 68 34 L 68 58', direction: 'Kotak tengah: tarik horizontal lalu belok turun ke bawah.' },
    { path: 'M 33 46 L 67 46', direction: 'Kotak tengah: tarik garis horizontal tengah di dalam kotak.' },
    { path: 'M 33 58 L 68 58', direction: 'Kotak tengah: tarik garis horizontal penutup bawah kotak.' },
    { path: 'M 32 34 L 32 86 L 52 76', direction: 'Tarik sisi kiri kotak turun ke bawah lalu kaitkan miring ke kanan atas.' },
    { path: 'M 76 58 L 62 70', direction: 'Tarik goresan pendek di kanan miring ke kiri bawah.' },
    { path: 'M 46 62 Q 64 78 86 88', direction: 'Tarik garis miring penutup ke arah kanan bawah.' },
  ],
  // k-35: 飲 (12)
  'k-35': [
    { path: 'M 30 14 Q 20 28 10 38', direction: 'Radikal kiri (飠): tarik miring atas ke kiri bawah.' },
    { path: 'M 30 14 L 46 28', direction: 'Radikal kiri (飠): tarik miring ke kanan bawah.' },
    { path: 'M 30 24 L 30 34', direction: 'Radikal kiri (飠): buat garis vertikal pendek di bawah atap.' },
    { path: 'M 18 36 L 42 36 L 42 58', direction: 'Radikal kiri (飠): tarik horizontal lalu belok turun.' },
    { path: 'M 19 46 L 41 46', direction: 'Radikal kiri (飠): tarik horizontal tengah dalam kotak.' },
    { path: 'M 19 58 L 42 58', direction: 'Radikal kiri (飠): tarik horizontal penutup kotak.' },
    { path: 'M 18 36 L 18 84 L 38 74', direction: 'Radikal kiri (飠): tarik vertikal kiri sampai dasar lalu kaitkan ke kanan.' },
    { path: 'M 38 66 L 46 76', direction: 'Radikal kiri (飠): buat titik pendek miring ke kanan bawah.' },
    { path: 'M 62 14 Q 56 32 48 44', direction: 'Sisi kanan (欠): tarik miring dari atas ke kiri bawah.' },
    { path: 'M 58 32 L 86 32 L 78 46', direction: 'Sisi kanan (欠): tarik horizontal lalu kaitkan miring ke bawah.' },
    { path: 'M 66 44 Q 62 70 46 86', direction: 'Sisi kanan (欠): tarik kaki kiri melengkung ke kiri bawah.' },
    { path: 'M 65 56 Q 74 74 88 86', direction: 'Sisi kanan (欠): tarik kaki kanan miring ke kanan bawah.' },
  ],
  // k-36: 見 (7)
  'k-36': [
    { path: 'M 28 16 L 28 60', direction: 'Bagian atas (目): tarik vertikal kiri dari atas ke bawah.' },
    { path: 'M 28 16 L 72 16 L 72 60', direction: 'Bagian atas (目): tarik horizontal lalu belok turun sisi kanan.' },
    { path: 'M 29 30 L 71 30', direction: 'Bagian atas (目): tarik horizontal dalam pertama.' },
    { path: 'M 29 44 L 71 44', direction: 'Bagian atas (目): tarik horizontal dalam kedua.' },
    { path: 'M 28 58 L 72 58', direction: 'Bagian atas (目): tarik horizontal penutup bawah 目.' },
    { path: 'M 42 58 Q 38 76 16 88', direction: 'Kaki bawah (儿): tarik melengkung ke kiri bawah.' },
    { path: 'M 58 58 L 58 80 Q 58 88 70 88 L 84 88 L 84 76', direction: 'Kaki bawah (儿): tarik turun, belok ke kanan, lalu kaitkan ke atas.' },
  ],
  // k-37: 聞 (14)
  'k-37': [
    { path: 'M 18 16 L 18 86', direction: 'Pintu kiri (門): tarik vertikal kiri paling luar dari atas ke bawah.' },
    { path: 'M 18 16 L 44 16 L 44 44', direction: 'Pintu kiri: tarik horizontal ke kanan lalu belok turun.' },
    { path: 'M 19 30 L 43 30', direction: 'Pintu kiri: tarik horizontal tengah.' },
    { path: 'M 19 44 L 44 44', direction: 'Pintu kiri: tarik horizontal penutup.' },
    { path: 'M 56 16 L 56 44', direction: 'Pintu kanan (門): tarik vertikal kiri kotak kanan.' },
    { path: 'M 56 16 L 82 16 L 82 86 L 72 80', direction: 'Pintu kanan: tarik ke kanan, turun panjang sampai bawah, lalu kaitkan ke kiri.' },
    { path: 'M 57 30 L 81 30', direction: 'Pintu kanan: tarik horizontal tengah.' },
    { path: 'M 57 44 L 81 44', direction: 'Pintu kanan: tarik horizontal penutup.' },
    { path: 'M 32 52 L 68 52', direction: 'Telinga (耳) di dalam: tarik horizontal atas.' },
    { path: 'M 38 52 L 38 76', direction: 'Telinga (耳): tarik vertikal kiri ke bawah.' },
    { path: 'M 62 52 L 62 84', direction: 'Telinga (耳): tarik vertikal kanan lurus ke bawah.' },
    { path: 'M 39 60 L 61 60', direction: 'Telinga (耳): tarik horizontal dalam pertama.' },
    { path: 'M 39 68 L 61 68', direction: 'Telinga (耳): tarik horizontal dalam kedua.' },
    { path: 'M 30 78 L 70 72', direction: 'Telinga (耳): tarik horizontal penutup bawah agak miring ke kanan atas.' },
  ],
  // k-38: 読 (14)
  'k-38': [
    { path: 'M 22 14 L 28 24', direction: 'Radikal 言 kiri: buat titik paling atas.' },
    { path: 'M 12 30 L 40 30', direction: 'Radikal 言 kiri: tarik horizontal lebar di bawah titik.' },
    { path: 'M 16 42 L 36 42', direction: 'Radikal 言 kiri: tarik horizontal pendek pertama.' },
    { path: 'M 16 54 L 36 54', direction: 'Radikal 言 kiri: tarik horizontal pendek kedua.' },
    { path: 'M 16 66 L 16 84', direction: 'Radikal 言 kiri: tarik vertikal kiri kotak 口.' },
    { path: 'M 16 66 L 36 66 L 36 84', direction: 'Radikal 言 kiri: tarik atas lalu turun sisi kanan kotak 口.' },
    { path: 'M 16 82 L 36 82', direction: 'Radikal 言 kiri: tarik penutup kotak 口.' },
    { path: 'M 48 24 L 84 24', direction: 'Sisi kanan (売): tarik horizontal atas (土).' },
    { path: 'M 66 12 L 66 36', direction: 'Sisi kanan (売): tarik vertikal tengah (土).' },
    { path: 'M 52 36 L 80 36', direction: 'Sisi kanan (売): tarik horizontal bawah (土).' },
    { path: 'M 46 46 L 44 58', direction: 'Sisi kanan: tarik vertikal pendek atap (冖).' },
    { path: 'M 46 48 L 86 48 L 80 56', direction: 'Sisi kanan: tarik atap 冖 ke kanan lalu kaitkan ke dalam.' },
    { path: 'M 58 58 Q 54 76 42 86', direction: 'Sisi kanan bawah (儿): tarik kaki kiri melengkung ke kiri bawah.' },
    { path: 'M 72 58 L 72 80 Q 72 86 80 86 L 88 86 L 88 76', direction: 'Sisi kanan bawah (儿): tarik kaki kanan turun, belok kanan, lalu kait ke atas.' },
  ],
  // k-39: 書 (10)
  'k-39': [
    { path: 'M 26 22 L 74 22 L 74 44', direction: 'Tarik horizontal atas ke kanan lalu belok turun ke bawah.' },
    { path: 'M 14 34 L 86 34', direction: 'Tarik garis horizontal panjang menembus dari kiri ke kanan.' },
    { path: 'M 26 44 L 74 44', direction: 'Tarik horizontal pendek ketiga di bawahnya.' },
    { path: 'M 24 54 L 76 54', direction: 'Tarik horizontal keempat dari kiri ke kanan.' },
    { path: 'M 16 64 L 84 64', direction: 'Tarik horizontal panjang kelima di atas kotak 日.' },
    { path: 'M 50 12 L 50 64', direction: 'Tarik garis vertikal tengah memotong semua 5 garis horizontal di atas.' },
    { path: 'M 28 70 L 28 90', direction: 'Bagian bawah (日): tarik vertikal kiri dari atas ke bawah.' },
    { path: 'M 28 70 L 72 70 L 72 90', direction: 'Bagian bawah (日): tarik ke kanan lalu belok turun.' },
    { path: 'M 29 80 L 71 80', direction: 'Bagian bawah (日): tarik horizontal tengah.' },
    { path: 'M 28 88 L 72 88', direction: 'Bagian bawah (日): tarik horizontal penutup paling bawah.' },
  ],
  // k-40: 買 (12)
  'k-40': [
    { path: 'M 20 16 L 24 34', direction: 'Bagian atas (罒): tarik vertikal kiri agak miring masuk ke bawah.' },
    { path: 'M 20 16 L 80 16 L 76 34', direction: 'Bagian atas (罒): tarik horizontal ke kanan lalu belok turun miring masuk.' },
    { path: 'M 40 16 L 40 34', direction: 'Bagian atas (罒): tarik vertikal dalam kiri.' },
    { path: 'M 60 16 L 60 34', direction: 'Bagian atas (罒): tarik vertikal dalam kanan.' },
    { path: 'M 24 34 L 76 34', direction: 'Bagian atas (罒): tarik horizontal penutup.' },
    { path: 'M 28 42 L 28 74', direction: 'Bagian bawah (貝): tarik vertikal kiri kotak 目.' },
    { path: 'M 28 42 L 72 42 L 72 74', direction: 'Bagian bawah (貝): tarik horizontal lalu belok turun sisi kanan.' },
    { path: 'M 29 52 L 71 52', direction: 'Bagian bawah (貝): tarik horizontal dalam pertama.' },
    { path: 'M 29 62 L 71 62', direction: 'Bagian bawah (貝): tarik horizontal dalam kedua.' },
    { path: 'M 28 72 L 72 72', direction: 'Bagian bawah (貝): tarik horizontal penutup kotak.' },
    { path: 'M 38 78 L 22 88', direction: 'Kaki kiri bawah: tarik miring pendek ke kiri bawah.' },
    { path: 'M 62 78 L 78 88', direction: 'Kaki kanan bawah: tarik miring pendek ke kanan bawah.' },
  ],
  // k-41: 話 (13)
  'k-41': [
    { path: 'M 22 14 L 28 24', direction: 'Radikal 言 kiri: buat titik paling atas.' },
    { path: 'M 12 30 L 40 30', direction: 'Radikal 言 kiri: tarik horizontal di bawah titik.' },
    { path: 'M 16 42 L 36 42', direction: 'Radikal 言 kiri: tarik horizontal pendek pertama.' },
    { path: 'M 16 54 L 36 54', direction: 'Radikal 言 kiri: tarik horizontal pendek kedua.' },
    { path: 'M 16 66 L 16 84', direction: 'Radikal 言 kiri: tarik vertikal kiri kotak 口.' },
    { path: 'M 16 66 L 36 66 L 36 84', direction: 'Radikal 言 kiri: tarik atas lalu belok turun sisi kanan 口.' },
    { path: 'M 16 82 L 36 82', direction: 'Radikal 言 kiri: tarik penutup bawah 口.' },
    { path: 'M 80 18 Q 62 24 46 28', direction: 'Sisi kanan (舌): tarik miring pendek dari kanan atas ke kiri bawah.' },
    { path: 'M 44 44 L 88 44', direction: 'Sisi kanan (舌): tarik garis horizontal tengah dari kiri ke kanan.' },
    { path: 'M 66 24 L 66 60', direction: 'Sisi kanan (舌): tarik garis vertikal dari atas menembus garis ke-9.' },
    { path: 'M 50 60 L 50 84', direction: 'Sisi kanan bawah (口): tarik vertikal kiri.' },
    { path: 'M 50 60 L 82 60 L 82 84', direction: 'Sisi kanan bawah (口): tarik atas lalu belok turun.' },
    { path: 'M 50 82 L 82 82', direction: 'Sisi kanan bawah (口): tarik horizontal penutup bawah.' },
  ],
  // k-42: 電 (13)
  'k-42': [
    { path: 'M 26 14 L 74 14', direction: 'Radikal 雨 atas: tarik horizontal paling atas.' },
    { path: 'M 16 24 L 14 36', direction: 'Radikal 雨 atas: tarik vertikal pendek sisi kiri.' },
    { path: 'M 16 24 L 84 24 L 78 34', direction: 'Radikal 雨 atas: tarik horizontal lebar lalu kaitkan ke dalam.' },
    { path: 'M 50 14 L 50 48', direction: 'Radikal 雨 atas: tarik garis vertikal tengah ke bawah.' },
    { path: 'M 24 32 L 38 36', direction: 'Titik 1 di sisi kiri dalam.' },
    { path: 'M 22 42 L 38 46', direction: 'Titik 2 di sisi kiri dalam.' },
    { path: 'M 62 32 L 76 36', direction: 'Titik 3 di sisi kanan dalam.' },
    { path: 'M 62 42 L 76 46', direction: 'Titik 4 di sisi kanan dalam.' },
    { path: 'M 24 54 L 24 78', direction: 'Bagian bawah: tarik vertikal kiri kotak.' },
    { path: 'M 24 54 L 76 54 L 76 78', direction: 'Bagian bawah: tarik horizontal atas lalu belok turun.' },
    { path: 'M 25 66 L 75 66', direction: 'Bagian bawah: tarik horizontal tengah dalam kotak.' },
    { path: 'M 24 76 L 76 76', direction: 'Bagian bawah: tarik horizontal penutup bawah kotak.' },
    { path: 'M 50 54 L 50 80 Q 50 88 64 88 L 86 88 L 86 78', direction: 'Tarik vertikal tengah ke bawah, belok kanan hingga ujung, lalu kaitkan ke atas.' },
  ],
  // k-43: 車 (7)
  'k-43': [
    { path: 'M 22 22 L 78 22', direction: 'Tarik garis horizontal atas dari kiri ke kanan.' },
    { path: 'M 24 34 L 24 62', direction: 'Tarik garis vertikal kiri kotak tengah.' },
    { path: 'M 24 34 L 76 34 L 76 62', direction: 'Tarik horizontal atas kotak lalu belok turun sisi kanan.' },
    { path: 'M 25 48 L 75 48', direction: 'Tarik garis horizontal tengah di dalam kotak.' },
    { path: 'M 24 60 L 76 60', direction: 'Tarik garis horizontal penutup bawah kotak.' },
    { path: 'M 14 74 L 86 74', direction: 'Tarik garis horizontal panjang di bagian bawah dari kiri ke kanan.' },
    { path: 'M 50 12 L 50 90', direction: 'Tarik garis vertikal tengah paling panjang menembus dari atas ke bawah.' },
  ],
  // k-44: 駅 (14)
  'k-44': [
    { path: 'M 16 18 L 16 60', direction: 'Radikal 馬 kiri: tarik vertikal kiri ke bawah.' },
    { path: 'M 16 18 L 42 18', direction: 'Radikal 馬 kiri: tarik horizontal atas.' },
    { path: 'M 30 18 L 30 58', direction: 'Radikal 馬 kiri: tarik vertikal tengah.' },
    { path: 'M 17 32 L 40 32', direction: 'Radikal 馬 kiri: tarik horizontal tengah pertama.' },
    { path: 'M 17 45 L 40 45', direction: 'Radikal 馬 kiri: tarik horizontal tengah kedua.' },
    { path: 'M 16 58 L 44 58 L 40 84 L 34 78', direction: 'Radikal 馬 kiri: tarik horizontal bawah lalu belok turun melengkung dengan kait.' },
    { path: 'M 12 68 L 10 80', direction: 'Kaki 馬 titik 1 (kiri miring ke kiri).' },
    { path: 'M 19 68 L 20 78', direction: 'Kaki 馬 titik 2.' },
    { path: 'M 26 68 L 28 76', direction: 'Kaki 馬 titik 3.' },
    { path: 'M 33 66 L 36 74', direction: 'Kaki 馬 titik 4.' },
    { path: 'M 54 20 L 84 20 L 84 44', direction: 'Bagian kanan (尺): tarik horizontal atas lalu belok turun.' },
    { path: 'M 56 44 L 84 44', direction: 'Bagian kanan (尺): tarik horizontal penutup.' },
    { path: 'M 54 20 Q 54 62 42 86', direction: 'Bagian kanan (尺): tarik vertikal kiri melengkung panjang ke kiri bawah.' },
    { path: 'M 64 44 Q 72 68 88 86', direction: 'Bagian kanan (尺): tarik kaki miring ke kanan bawah.' },
  ],
  // k-45: 会 (6)
  'k-45': [
    { path: 'M 50 12 Q 34 32 14 46', direction: 'Atap 人: tarik miring dari puncak ke kiri bawah.' },
    { path: 'M 50 12 Q 68 32 86 46', direction: 'Atap 人: tarik miring dari puncak ke kanan bawah.' },
    { path: 'M 32 42 L 68 42', direction: 'Tarik garis horizontal pendek di bawah atap.' },
    { path: 'M 18 58 L 82 58', direction: 'Tarik garis horizontal lebih panjang di bawahnya.' },
    { path: 'M 44 58 L 28 84 L 74 80', direction: 'Dari tengah garis keempat, tarik miring ke kiri bawah lalu belok ke kanan.' },
    { path: 'M 66 68 L 80 86', direction: 'Buat titik besar penutup di kanan bawah miring ke kanan bawah.' },
  ],
  // k-46: 社 (7)
  'k-46': [
    { path: 'M 28 16 L 34 26', direction: 'Radikal 礻 kiri: buat titik paling atas.' },
    { path: 'M 14 34 L 40 34 Q 30 52 12 66', direction: 'Radikal 礻 kiri: tarik horizontal pendek lalu miring ke kiri bawah.' },
    { path: 'M 28 48 L 28 88', direction: 'Radikal 礻 kiri: tarik vertikal lurus ke bawah.' },
    { path: 'M 30 52 L 42 62', direction: 'Radikal 礻 kiri: buat titik pendek ke kanan bawah.' },
    { path: 'M 48 44 L 84 44', direction: 'Bagian kanan (土): tarik horizontal pendek dari kiri ke kanan.' },
    { path: 'M 66 16 L 66 84', direction: 'Bagian kanan (土): tarik vertikal tengah dari atas ke bawah.' },
    { path: 'M 40 84 L 88 84', direction: 'Bagian kanan (土): tarik horizontal panjang penutup bawah.' },
  ],
  // k-47: 新 (13)
  'k-47': [
    { path: 'M 28 14 L 28 24', direction: 'Kiri atas (立): buat titik puncak.' },
    { path: 'M 14 26 L 44 26', direction: 'Kiri atas (立): tarik horizontal atas.' },
    { path: 'M 20 30 L 24 42', direction: 'Kiri atas (立): buat titik miring kiri.' },
    { path: 'M 38 28 L 34 42', direction: 'Kiri atas (立): buat titik miring kanan.' },
    { path: 'M 12 44 L 46 44', direction: 'Kiri atas (立): tarik horizontal pembatas.' },
    { path: 'M 14 58 L 44 58', direction: 'Kiri bawah (木): tarik horizontal tengah.' },
    { path: 'M 29 44 L 29 88', direction: 'Kiri bawah (木): tarik vertikal ke bawah.' },
    { path: 'M 29 58 Q 22 72 12 80', direction: 'Kiri bawah (木): tarik miring ke kiri bawah.' },
    { path: 'M 29 58 L 42 70', direction: 'Kiri bawah (木): buat titik ke kanan bawah.' },
    { path: 'M 80 18 Q 66 24 54 28', direction: 'Sisi kanan (斤): tarik miring pendek dari kanan atas ke kiri.' },
    { path: 'M 54 28 L 54 56 Q 52 74 44 86', direction: 'Sisi kanan (斤): tarik vertikal turun melengkung ke kiri di ujung.' },
    { path: 'M 54 44 L 88 44', direction: 'Sisi kanan (斤): tarik horizontal ke kanan.' },
    { path: 'M 74 44 L 74 88', direction: 'Sisi kanan (斤): tarik vertikal lurus paling panjang ke bawah.' },
  ],
  // k-48: 高 (10)
  'k-48': [
    { path: 'M 50 10 L 50 20', direction: 'Buat garis vertikal pendek (titik) di paling puncak.' },
    { path: 'M 14 22 L 86 22', direction: 'Tarik garis horizontal atap yang lebar dari kiri ke kanan.' },
    { path: 'M 32 30 L 32 46', direction: 'Kotak atas (口): tarik vertikal kiri.' },
    { path: 'M 32 30 L 68 30 L 68 46', direction: 'Kotak atas (口): tarik horizontal lalu belok turun.' },
    { path: 'M 32 44 L 68 44', direction: 'Kotak atas (口): tarik horizontal penutup.' },
    { path: 'M 20 54 L 20 88', direction: 'Bagian bawah luar: tarik vertikal kiri lurus sampai bawah.' },
    { path: 'M 20 54 L 80 54 L 80 86 L 70 80', direction: 'Bagian bawah luar: tarik ke kanan, belok turun, dan kaitkan ke kiri.' },
    { path: 'M 38 64 L 38 78', direction: 'Kotak dalam (口): tarik vertikal kiri.' },
    { path: 'M 38 64 L 62 64 L 62 78', direction: 'Kotak dalam (口): tarik horizontal lalu belok turun.' },
    { path: 'M 38 76 L 62 76', direction: 'Kotak dalam (口): tarik horizontal penutup bawah.' },
  ],
  // k-49: 安 (6)
  'k-49': [
    { path: 'M 50 12 L 50 22', direction: 'Atap 宀: buat garis vertikal pendek (titik) di paling atas.' },
    { path: 'M 20 24 L 18 38', direction: 'Atap 宀: tarik garis vertikal pendek sisi kiri.' },
    { path: 'M 20 26 L 82 26 L 74 36', direction: 'Atap 宀: tarik garis horizontal atap ke kanan lalu kaitkan ke dalam.' },
    { path: 'M 48 34 Q 40 54 32 64 L 72 84', direction: 'Bagian 女: tarik miring ke kiri bawah lalu belok miring ke kanan bawah.' },
    { path: 'M 66 48 Q 56 76 22 88', direction: 'Bagian 女: tarik miring dari kanan memotong garis keempat ke kiri bawah.' },
    { path: 'M 14 54 L 86 54', direction: 'Tarik garis horizontal panjang di tengah memotong bagian 女.' },
  ],
  // k-50: 語 (14)
  'k-50': [
    { path: 'M 22 14 L 28 24', direction: 'Radikal 言 kiri: buat titik paling atas.' },
    { path: 'M 12 30 L 40 30', direction: 'Radikal 言 kiri: tarik horizontal di bawah titik.' },
    { path: 'M 16 42 L 36 42', direction: 'Radikal 言 kiri: tarik horizontal pendek pertama.' },
    { path: 'M 16 54 L 36 54', direction: 'Radikal 言 kiri: tarik horizontal pendek kedua.' },
    { path: 'M 16 66 L 16 84', direction: 'Radikal 言 kiri: tarik vertikal kiri kotak 口.' },
    { path: 'M 16 66 L 36 66 L 36 84', direction: 'Radikal 言 kiri: tarik atas lalu belok turun sisi kanan 口.' },
    { path: 'M 16 82 L 36 82', direction: 'Radikal 言 kiri: tarik penutup bawah 口.' },
    { path: 'M 50 20 L 84 20', direction: 'Sisi kanan atas (五): tarik horizontal atas.' },
    { path: 'M 66 20 L 60 52', direction: 'Sisi kanan atas (五): tarik vertikal agak miring dari atas ke baris bawah.' },
    { path: 'M 52 36 L 78 36 L 76 52', direction: 'Sisi kanan atas (五): tarik horizontal tengah lalu belok turun.' },
    { path: 'M 46 52 L 88 52', direction: 'Sisi kanan atas (五): tarik horizontal dasar 五.' },
    { path: 'M 52 62 L 52 84', direction: 'Sisi kanan bawah (口): tarik vertikal kiri.' },
    { path: 'M 52 62 L 82 62 L 82 84', direction: 'Sisi kanan bawah (口): tarik horizontal atas lalu belok turun.' },
    { path: 'M 52 82 L 82 82', direction: 'Sisi kanan bawah (口): tarik horizontal penutup bawah 口.' },
  ],
};
