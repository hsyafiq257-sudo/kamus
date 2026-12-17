export type VerbGroup = 1 | 2 | 3;

export interface ConjugatedFormItem {
  id: string;
  label: string;
  shortDesc: string;
  kana: string; // strictly Hiragana & Katakana (no Kanji)
  romaji: string;
  meaning: string;
}

export interface ConjugationExampleItem {
  formLabel: string;
  jpKana: string; // strictly Hiragana & Katakana with **particle** markers
  romaji: string;
  meaning: string;
}

export interface VerbConjugationEntry {
  id: string;
  group: VerbGroup;
  groupLabel: string;
  subGroupTag: string;
  chapter: number;
  baseMasu: string;
  baseJishokei: string;
  romaji: string;
  meaning: string;
  ruleNote: string;
  forms: ConjugatedFormItem[];
  examples: ConjugationExampleItem[];
}

export interface AdjectiveConjugationEntry {
  id: string;
  adjType: 'i-adj' | 'na-adj';
  typeLabel: string;
  chapter: number;
  baseKana: string;
  romaji: string;
  meaning: string;
  ruleNote: string;
  forms: ConjugatedFormItem[];
  examples: ConjugationExampleItem[];
}

export const VERB_GROUP_RULES: {
  group: VerbGroup;
  title: string;
  description: string;
  patternRows: { ending: string; masu: string; jishokei: string; nai: string; te: string; ta: string }[];
}[] = [
  {
    group: 1,
    title: 'Kelompok 1 · Godan (五段動詞)',
    description:
      'Suku kata sebelum ます berakhiran vokal "i" (い, ち, り, び, み, に, き, ぎ, し). Saat berubah ke bentuk kamus berubah ke vokal "u", dan ke bentuk -nai berubah ke vokal "a" (khusus い menjadi わ).',
    patternRows: [
      { ending: 'い・ち・り', masu: 'あいます / まちます', jishokei: 'あう / まつ', nai: 'あわない / またない', te: '〜って (あって)', ta: '〜った (あった)' },
      { ending: 'び・み・に', masu: 'のみます / あそびます', jishokei: 'のむ / あそぶ', nai: 'のまない / あそばない', te: '〜んで (のんで)', ta: '〜んだ (のんだ)' },
      { ending: 'き (kecuali いく)', masu: 'かきます / ききます', jishokei: 'かく / きく', nai: 'かかない / きかない', te: '〜いて (かいて)', ta: '〜いた (かいた)' },
      { ending: 'ぎ', masu: 'およぎます / いそぎます', jishokei: 'およぐ / いそぐ', nai: 'およがない / いそがない', te: '〜いで (およいで)', ta: '〜いだ (およいだ)' },
      { ending: 'し', masu: 'はなします / かします', jishokei: 'はなす / かす', nai: 'はなさない / かさない', te: '〜して (はなして)', ta: '〜した (はなした)' },
      { ending: 'Pengecualian いきます', masu: 'いきます', jishokei: 'いく', nai: 'いかない', te: 'いって', ta: 'いった' },
    ],
  },
  {
    group: 2,
    title: 'Kelompok 2 · Ichidan (一段動詞)',
    description:
      'Umumnya berakhiran vokal "e" sebelum ます (たべます, ねます), ditambah beberapa kata berakhiran "i" khusus (みます, おきます, かります). Cukup buang ます lalu tempelkan akhiran bentuknya!',
    patternRows: [
      { ending: '-emasu / -imasu', masu: 'たべます / みます', jishokei: '〜る (たべる)', nai: '〜ない (たべない)', te: '〜て (たべて)', ta: '〜た (たべた)' },
    ],
  },
  {
    group: 3,
    title: 'Kelompok 3 · Irregular (変格動詞)',
    description:
      'Hanya terdiri dari 2 kata kerja utama: します (melakukan) dan きます (datang), termasuk kata benda + します (misalnya べんきょうします). Perubahannya harus dihafal secara utuh.',
    patternRows: [
      { ending: 'します (suru)', masu: 'します', jishokei: 'する', nai: 'しない', te: 'して', ta: 'した' },
      { ending: 'きます (kuru)', masu: 'きます', jishokei: 'くる', nai: 'こない', te: 'きて', ta: 'きた' },
    ],
  },
];

export const VERB_CONJUGATIONS: VerbConjugationEntry[] = [
  {
    id: 'verb-kaku',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -き (-ku)',
    chapter: 6,
    baseMasu: 'かきます',
    baseJishokei: 'かく',
    romaji: 'kaku',
    meaning: 'menulis / menggambar',
    ruleNote: 'Akhiran き berubah menjadi く (kamus), か (nai), dan いて / いた pada bentuk te/ta.',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'かきます', romaji: 'kakimasu', meaning: 'menulis' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'かきません', romaji: 'kakimasen', meaning: 'tidak menulis' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'かきました', romaji: 'kakimashita', meaning: 'sudah menulis' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'かきませんでした', romaji: 'kakimasendeshita', meaning: 'tidak menulis (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'かく', romaji: 'kaku', meaning: 'menulis (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'かかない', romaji: 'kakanai', meaning: 'tidak menulis (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'かいた', romaji: 'kaita', meaning: 'sudah menulis (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'かいて', romaji: 'kaite', meaning: 'menulis lalu... / tulislah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'まいにち にっき **を** かきます。', romaji: 'Mainichi nikki o kakimasu.', meaning: 'Setiap hari saya menulis buku harian.' },
      { formLabel: 'Bentuk Nai', jpKana: 'きょう **は** レポート **を** かかない つもり です。', romaji: 'Kyou wa repooto o kakanai tsumori desu.', meaning: 'Hari ini saya berencana tidak menulis laporan.' },
      { formLabel: 'Bentuk Ta', jpKana: 'きのう ともだち **に** てがみ **を** かいた。', romaji: 'Kinou tomodachi ni tegami o kaita.', meaning: 'Kemarin saya menulis surat untuk teman.' },
      { formLabel: 'Bentuk Te', jpKana: 'ここ **に** なまえ **を** かいて ください。', romaji: 'Koko ni namae o kaite kudasai.', meaning: 'Tolong tulis nama di sini.' },
    ],
  },
  {
    id: 'verb-nomu',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -み (-mu)',
    chapter: 6,
    baseMasu: 'のみます',
    baseJishokei: 'のむ',
    romaji: 'nomu',
    meaning: 'minum',
    ruleNote: 'Akhiran み berubah menjadi む (kamus), ま (nai), dan んで / んだ pada bentuk te/ta.',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'のみます', romaji: 'nomimasu', meaning: 'minum' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'のみません', romaji: 'nomimasen', meaning: 'tidak minum' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'のみました', romaji: 'nomimashita', meaning: 'sudah minum' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'のみませんでした', romaji: 'nomimasendeshita', meaning: 'tidak minum (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'のむ', romaji: 'nomu', meaning: 'minum (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'のまない', romaji: 'nomanai', meaning: 'tidak minum (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'のんだ', romaji: 'nonda', meaning: 'sudah minum (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'のんで', romaji: 'nonde', meaning: 'minum lalu... / minumlah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'あさ コーヒー **を** のみます。', romaji: 'Asa koohii o nomimasu.', meaning: 'Pagi hari saya minum kopi.' },
      { formLabel: 'Bentuk Nai', jpKana: 'おさけ **を** のまない ほう **が** いい です。', romaji: 'Osake o nomanai hou ga ii desu.', meaning: 'Sebaiknya tidak minum alkohol.' },
      { formLabel: 'Bentuk Ta', jpKana: 'さっき おちゃ **を** のんだ。', romaji: 'Sakki ocha o nonda.', meaning: 'Tadi saya sudah minum teh hijau.' },
      { formLabel: 'Bentuk Te', jpKana: 'くすり **を** のんで、ねました。', romaji: 'Kusuri o nonde, nemashita.', meaning: 'Saya minum obat, lalu tidur.' },
    ],
  },
  {
    id: 'verb-iku',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan · Pengecualian)',
    subGroupTag: 'Pengecualian いって / いった',
    chapter: 5,
    baseMasu: 'いきます',
    baseJishokei: 'いく',
    romaji: 'iku',
    meaning: 'pergi',
    ruleNote: 'Meskipun berakhiran き, khusus いきます berubah menjadi いって dan いった (bukan いいて).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'いきます', romaji: 'ikimasu', meaning: 'pergi' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'いきません', romaji: 'ikimasen', meaning: 'tidak pergi' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'いきました', romaji: 'ikimashita', meaning: 'sudah pergi' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'いきませんでした', romaji: 'ikimasendeshita', meaning: 'tidak pergi (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'いく', romaji: 'iku', meaning: 'pergi (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'いかない', romaji: 'ikanai', meaning: 'tidak pergi (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'いった', romaji: 'itta', meaning: 'sudah pergi (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'いって', romaji: 'itte', meaning: 'pergi lalu... / pergilah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'あした とうきょう **へ** いきます。', romaji: 'Ashita toukyou e ikimasu.', meaning: 'Besok saya pergi ke Tokyo.' },
      { formLabel: 'Bentuk Nai', jpKana: 'にちようび **は** かいしゃ **へ** いかない。', romaji: 'Nichiyoubi wa kaisha e ikanai.', meaning: 'Hari Minggu tidak pergi ke kantor.' },
      { formLabel: 'Bentuk Ta', jpKana: 'きょねん きょうと **へ** いった こと **が** あります。', romaji: 'Kyonen kyouto e itta koto ga arimasu.', meaning: 'Tahun lalu saya pernah pergi ke Kyoto.' },
      { formLabel: 'Bentuk Te', jpKana: 'スーパー **へ** いって、りんご **を** かいました。', romaji: 'Suupaa e itte, ringo o kaimashita.', meaning: 'Saya pergi ke supermarket, lalu membeli apel.' },
    ],
  },
  {
    id: 'verb-au',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -い (-u)',
    chapter: 6,
    baseMasu: 'あいます',
    baseJishokei: 'あう',
    romaji: 'au',
    meaning: 'bertemu',
    ruleNote: 'Akhiran い pada Kelompok 1 berubah menjadi う (kamus), わ (nai: あわない), dan って / った (あう → あって).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'あいます', romaji: 'aimasu', meaning: 'bertemu' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'あいません', romaji: 'aimasen', meaning: 'tidak bertemu' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'あいました', romaji: 'aimashita', meaning: 'sudah bertemu' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'あいませんでした', romaji: 'aimasendeshita', meaning: 'tidak bertemu (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'あう', romaji: 'au', meaning: 'bertemu (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'あわない', romaji: 'awanai', meaning: 'tidak bertemu (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'あった', romaji: 'atta', meaning: 'sudah bertemu (biasa)' },
      { formLabel: 'te', id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'あって', romaji: 'atte', meaning: 'bertemu lalu...' } as unknown as ConjugatedFormItem,
    ].map((f) => ({ id: f.id, label: f.label, shortDesc: f.shortDesc, kana: f.kana, romaji: f.romaji, meaning: f.meaning })),
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'えき **で** ともだち **に** あいます。', romaji: 'Eki de tomodachi ni aimasu.', meaning: 'Saya bertemu teman di stasiun.' },
      { formLabel: 'Bentuk Nai', jpKana: 'きょう **は** だれ **にも** あわない。', romaji: 'Kyou wa dare nimo awanai.', meaning: 'Hari ini tidak bertemu siapa pun.' },
      { formLabel: 'Bentuk Ta', jpKana: 'せんせい **に** あった ばかり です。', romaji: 'Sensei ni atta bakari desu.', meaning: 'Baru saja bertemu guru.' },
      { formLabel: 'Bentuk Te', jpKana: 'ともだち **に** あって、ごはん **を** たべました。', romaji: 'Tomodachi ni atte, gohan o tabemashita.', meaning: 'Bertemu teman, lalu makan bersama.' },
    ],
  },
  {
    id: 'verb-matsu',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -ち (-tsu)',
    chapter: 14,
    baseMasu: 'まちます',
    baseJishokei: 'まつ',
    romaji: 'matsu',
    meaning: 'menunggu',
    ruleNote: 'Akhiran ち berubah menjadi つ (kamus), た (nai), dan って / った (まって / まった).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'まちます', romaji: 'machimasu', meaning: 'menunggu' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'まちません', romaji: 'machimasen', meaning: 'tidak menunggu' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'まちました', romaji: 'machimashita', meaning: 'sudah menunggu' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'まちませんでした', romaji: 'machimasendeshita', meaning: 'tidak menunggu (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'まつ', romaji: 'matsu', meaning: 'menunggu (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'またない', romaji: 'matanai', meaning: 'tidak menunggu (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'まった', romaji: 'matta', meaning: 'sudah menunggu (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'まって', romaji: 'matte', meaning: 'menunggu / tunggulah' },
    ],
    examples: [
      { formLabel: 'Bentuk Te', jpKana: 'ちょっと まって ください。', romaji: 'Chotto matte kudasai.', meaning: 'Tolong tunggu sebentar.' },
      { formLabel: 'Sopan Masu', jpKana: 'ここで バス **を** まちます。', romaji: 'Koko de basu o machimasu.', meaning: 'Saya menunggu bus di sini.' },
      { formLabel: 'Bentuk Nai', jpKana: 'ながく またない で ください。', romaji: 'Nagaku matanai de kudasai.', meaning: 'Tolong jangan menunggu lama.' },
    ],
  },
  {
    id: 'verb-kaeru',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan · Pengecualian)',
    subGroupTag: 'Akhiran -り (-ru Gol. 1)',
    chapter: 5,
    baseMasu: 'かえります',
    baseJishokei: 'かえる',
    romaji: 'kaeru',
    meaning: 'pulang',
    ruleNote: 'Perhatian! かえる berakhiran -eru tapi tetap termasuk Kelompok 1 (かえります → かえらない / かえって).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'かえります', romaji: 'kaerimasu', meaning: 'pulang' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'かえりません', romaji: 'kaerimasen', meaning: 'tidak pulang' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'かえりました', romaji: 'kaerimashita', meaning: 'sudah pulang' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'かえりませんでした', romaji: 'kaerimasendeshita', meaning: 'tidak pulang (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'かえる', romaji: 'kaeru', meaning: 'pulang (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'かえらない', romaji: 'kaeranai', meaning: 'tidak pulang (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'かえった', romaji: 'kaetta', meaning: 'sudah pulang (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'かえって', romaji: 'kaette', meaning: 'pulang lalu...' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'きょう **は** ろくじ **に** うち **へ** かえります。', romaji: 'Kyou wa rokuji ni uchi e kaerimasu.', meaning: 'Hari ini saya pulang ke rumah jam 6.' },
      { formLabel: 'Bentuk Nai', jpKana: 'しゅくだい **が** ある ので、まだ かえらない。', romaji: 'Shukudai ga aru node, mada kaeranai.', meaning: 'Karena ada PR, saya belum pulang.' },
      { formLabel: 'Bentuk Te', jpKana: 'うち **へ** かえって、シャワー **を** あびました。', romaji: 'Uchi e kaette, shawaa o abimashita.', meaning: 'Pulang ke rumah, lalu mandi shower.' },
    ],
  },
  {
    id: 'verb-oyogu',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -ぎ (-gu)',
    chapter: 13,
    baseMasu: 'およぎます',
    baseJishokei: 'およぐ',
    romaji: 'oyogu',
    meaning: 'berenang',
    ruleNote: 'Akhiran ぎ berubah menjadi ぐ (kamus), が (nai), dan いで / いだ (pakai tenten!).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'およぎます', romaji: 'oyogimasu', meaning: 'berenang' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'およぎません', romaji: 'oyogimasen', meaning: 'tidak berenang' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'およぎました', romaji: 'oyogimashita', meaning: 'sudah berenang' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'およぎませんでした', romaji: 'oyogimasendeshita', meaning: 'tidak berenang (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'およぐ', romaji: 'oyogu', meaning: 'berenang (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'およがない', romaji: 'oyoganai', meaning: 'tidak berenang (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'およいだ', romaji: 'oyoida', meaning: 'sudah berenang (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'およいで', romaji: 'oyoide', meaning: 'berenang lalu...' },
    ],
    examples: [
      { formLabel: 'Bentuk Kamus', jpKana: 'わたし **は** プール **で** およぐ こと **が** できます。', romaji: 'Watashi wa puuru de oyogu koto ga dekimasu.', meaning: 'Saya bisa berenang di kolam renang.' },
      { formLabel: 'Bentuk Nai', jpKana: 'うみ **が** あぶない から、およがない で ください。', romaji: 'Umi ga abunai kara, oyoganai de kudasai.', meaning: 'Karena laut berbahaya, tolong jangan berenang.' },
      { formLabel: 'Bentuk Ta', jpKana: 'きのう ともだち **と** およいだ。', romaji: 'Kinou tomodachi to oyoida.', meaning: 'Kemarin saya berenang bersama teman.' },
    ],
  },
  {
    id: 'verb-hanasu',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -し (-su)',
    chapter: 14,
    baseMasu: 'はなします',
    baseJishokei: 'はなす',
    romaji: 'hanasu',
    meaning: 'berbicara',
    ruleNote: 'Akhiran し berubah menjadi す (kamus), さ (nai), dan して / した pada bentuk te/ta.',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'はなします', romaji: 'hanashimasu', meaning: 'berbicara' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'はなしません', romaji: 'hanashimasen', meaning: 'tidak berbicara' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'はなしました', romaji: 'hanashimashita', meaning: 'sudah berbicara' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'はなしませんでした', romaji: 'hanashimasendeshita', meaning: 'tidak berbicara (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'はなす', romaji: 'hanasu', meaning: 'berbicara (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'はなさない', romaji: 'hanasanai', meaning: 'tidak berbicara (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'はなした', romaji: 'hanashita', meaning: 'sudah berbicara (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'はなして', romaji: 'hanashite', meaning: 'berbicara / katakanlah' },
    ],
    examples: [
      { formLabel: 'Bentuk Te', jpKana: 'もう すこし ゆっくり はなして ください。', romaji: 'Mou sukoshi yukkuri hanashite kudasai.', meaning: 'Tolong berbicara sedikit lebih pelan.' },
      { formLabel: 'Sopan Masu', jpKana: 'にほんご **で** はなします。', romaji: 'Nihongo de hanashimasu.', meaning: 'Saya berbicara dalam bahasa Jepang.' },
      { formLabel: 'Bentuk Ta', jpKana: 'せんせい **と** テスト **に** ついて はなした。', romaji: 'Sensei to tesuto ni tsuite hanashita.', meaning: 'Sudah berbicara dengan guru mengenai ujian.' },
    ],
  },
  {
    id: 'verb-asobu',
    group: 1,
    groupLabel: 'Kelompok 1 (Godan)',
    subGroupTag: 'Akhiran -び (-bu)',
    chapter: 13,
    baseMasu: 'あそびます',
    baseJishokei: 'あそぶ',
    romaji: 'asobu',
    meaning: 'bermain / jalan-jalan',
    ruleNote: 'Akhiran び berubah menjadi ぶ (kamus), ば (nai), dan んで / んだ (あそんで / あそんだ).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'あそびます', romaji: 'asobimasu', meaning: 'bermain' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'あそびません', romaji: 'asobimasen', meaning: 'tidak bermain' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'あそびました', romaji: 'asobimashita', meaning: 'sudah bermain' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'あそびませんでした', romaji: 'asobimasendeshita', meaning: 'tidak bermain (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'あそぶ', romaji: 'asobu', meaning: 'bermain (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'あそばない', romaji: 'asobanai', meaning: 'tidak bermain (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'あそんだ', romaji: 'asonda', meaning: 'sudah bermain (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'あそんで', romaji: 'asonde', meaning: 'bermain lalu...' },
    ],
    examples: [
      { formLabel: 'Bentuk Kamus', jpKana: 'しゅうまつ **は** こうえん **で** あそぶ の **が** すき です。', romaji: 'Shuumatsu wa kouen de asobu no ga suki desu.', meaning: 'Di akhir pekan saya suka bermain di taman.' },
      { formLabel: 'Bentuk Te', jpKana: 'わたしの うち **へ** あそんで ください。', romaji: 'Watashi no uchi e asonde kudasai.', meaning: 'Silakan main ke rumah saya.' },
    ],
  },
  {
    id: 'verb-taberu',
    group: 2,
    groupLabel: 'Kelompok 2 (Ichidan)',
    subGroupTag: 'Akhiran -eru (-べます)',
    chapter: 6,
    baseMasu: 'たべます',
    baseJishokei: 'たべる',
    romaji: 'taberu',
    meaning: 'makan',
    ruleNote: 'Kelompok 2 sangat mudah: ganti akhiran ます dengan る (kamus), ない (negatif), た (lampau), dan て (te).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'たべます', romaji: 'tabemasu', meaning: 'makan' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'たべません', romaji: 'tabemasen', meaning: 'tidak makan' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'たべました', romaji: 'tabemashita', meaning: 'sudah makan' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'たべませんでした', romaji: 'tabemasendeshita', meaning: 'tidak makan (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'たべる', romaji: 'taberu', meaning: 'makan (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'たべない', romaji: 'tabenai', meaning: 'tidak makan (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'たべた', romaji: 'tabeta', meaning: 'sudah makan (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'たべて', romaji: 'tabete', meaning: 'makan lalu... / makanlah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'あさごはん **に** パン **を** たべます。', romaji: 'Asagohan ni pan o tabemasu.', meaning: 'Untuk sarapan saya makan roti.' },
      { formLabel: 'Bentuk Nai', jpKana: 'にく **は** あまり たべない です。', romaji: 'Niku wa amari tabenai desu.', meaning: 'Saya jarang makan daging.' },
      { formLabel: 'Bentuk Ta', jpKana: 'もう ひるごはん **を** たべた？', romaji: 'Mou hirugohan o tabeta?', meaning: 'Sudah makan siang?' },
      { formLabel: 'Bentuk Te', jpKana: 'おいしい ケーキ **を** たべて ください。', romaji: 'Oishii keeki o tabete kudasai.', meaning: 'Silakan makan kue yang enak ini.' },
    ],
  },
  {
    id: 'verb-miru',
    group: 2,
    groupLabel: 'Kelompok 2 (Ichidan)',
    subGroupTag: 'Akhiran -iru Khusus (みます)',
    chapter: 6,
    baseMasu: 'みます',
    baseJishokei: 'みる',
    romaji: 'miru',
    meaning: 'melihat / menonton',
    ruleNote: 'Meskipun berakhiran -imasu, みます masuk Kelompok 2 (みる / みない / みた / みて).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'みます', romaji: 'mimasu', meaning: 'melihat / menonton' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'みません', romaji: 'mimasen', meaning: 'tidak melihat' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'みました', romaji: 'mimashita', meaning: 'sudah melihat' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'みませんでした', romaji: 'mimasendeshita', meaning: 'tidak melihat (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'みる', romaji: 'miru', meaning: 'melihat (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'みない', romaji: 'minai', meaning: 'tidak melihat (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'みた', romaji: 'mita', meaning: 'sudah melihat (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'みて', romaji: 'mite', meaning: 'lihatlah / melihat lalu...' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'よる テレビ **を** みます。', romaji: 'Yoru terebi o mimasu.', meaning: 'Malam hari saya menonton televisi.' },
      { formLabel: 'Bentuk Ta', jpKana: 'にほん **の** えいが **を** みた こと **が** あります。', romaji: 'Nihon no eiga o mita koto ga arimasu.', meaning: 'Saya pernah menonton film Jepang.' },
      { formLabel: 'Bentuk Te', jpKana: 'この しゃしん **を** みて ください。', romaji: 'Kono shashin o mite kudasai.', meaning: 'Tolong lihat foto ini.' },
    ],
  },
  {
    id: 'verb-neru',
    group: 2,
    groupLabel: 'Kelompok 2 (Ichidan)',
    subGroupTag: 'Akhiran -eru (ねます)',
    chapter: 4,
    baseMasu: 'ねます',
    baseJishokei: 'ねる',
    romaji: 'neru',
    meaning: 'tidur',
    ruleNote: 'Kata kerja Kelompok 2 berakhiran -emasu: langsung buang ます lalu tambah る / ない / た / て.',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'ねます', romaji: 'nemasu', meaning: 'tidur' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'ねません', romaji: 'nemasen', meaning: 'tidak tidur' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'ねました', romaji: 'nemashita', meaning: 'sudah tidur' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'ねませんでした', romaji: 'nemasendeshita', meaning: 'tidak tidur (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'ねる', romaji: 'neru', meaning: 'tidur (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'ねない', romaji: 'nenai', meaning: 'tidak tidur (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'ねた', romaji: 'neta', meaning: 'sudah tidur (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'ねて', romaji: 'nete', meaning: 'tidur lalu... / tidurlah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'まいばん じゅういちじ **に** ねます。', romaji: 'Maiban juuichiji ni nemasu.', meaning: 'Setiap malam saya tidur jam 11.' },
      { formLabel: 'Bentuk Te', jpKana: 'はやく ねて ください。', romaji: 'Hayaku nete kudasai.', meaning: 'Tolong tidur lebih awal.' },
    ],
  },
  {
    id: 'verb-okiru',
    group: 2,
    groupLabel: 'Kelompok 2 (Ichidan)',
    subGroupTag: 'Akhiran -iru Khusus (おきます)',
    chapter: 4,
    baseMasu: 'おきます',
    baseJishokei: 'おきる',
    romaji: 'okiru',
    meaning: 'bangun tidur',
    ruleNote: 'おきます adalah pengecualian berakhiran -imasu yang masuk Kelompok 2 (おきる / おきない / おきた / おきて).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'おきます', romaji: 'okimasu', meaning: 'bangun' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'おきません', romaji: 'okimasen', meaning: 'tidak bangun' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'おきました', romaji: 'okimashita', meaning: 'sudah bangun' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'おきませんでした', romaji: 'okimasendeshita', meaning: 'tidak bangun (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'おきる', romaji: 'okiru', meaning: 'bangun (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'おきない', romaji: 'okinai', meaning: 'tidak bangun (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'おきた', romaji: 'okita', meaning: 'sudah bangun (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'おきて', romaji: 'okite', meaning: 'bangun lalu... / bangunlah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'まいあさ ごじはん **に** おきます。', romaji: 'Maiasa gojihan ni okimasu.', meaning: 'Setiap pagi saya bangun jam 5.30.' },
      { formLabel: 'Bentuk Te', jpKana: 'あさ おきて、みず **を** のみました。', romaji: 'Asa okite, mizu o nomimashita.', meaning: 'Pagi bangun tidur, lalu minum air.' },
    ],
  },
  {
    id: 'verb-suru',
    group: 3,
    groupLabel: 'Kelompok 3 (Irregular)',
    subGroupTag: 'Kata Kerja Tak Beraturan (する)',
    chapter: 6,
    baseMasu: 'します',
    baseJishokei: 'する',
    romaji: 'suru',
    meaning: 'melakukan / mengerjakan',
    ruleNote: 'Kata kerja Kelompok 3 berubah menjadi する (kamus), しない (nai), した (ta), dan して (te).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'します', romaji: 'shimasu', meaning: 'melakukan' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'しません', romaji: 'shimasen', meaning: 'tidak melakukan' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'しました', romaji: 'shimashita', meaning: 'sudah melakukan' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'しませんでした', romaji: 'shimasendeshita', meaning: 'tidak melakukan (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'する', romaji: 'suru', meaning: 'melakukan (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'しない', romaji: 'shinai', meaning: 'tidak melakukan (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'した', romaji: 'shita', meaning: 'sudah melakukan (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'して', romaji: 'shite', meaning: 'melakukan / lakukanlah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'きょう **は** サッカー **を** します。', romaji: 'Kyou wa sakkaa o shimasu.', meaning: 'Hari ini saya bermain sepak bola.' },
      { formLabel: 'Bentuk Nai', jpKana: 'あした **は** しごと **を** しない つもり です。', romaji: 'Ashita wa shigoto o shinai tsumori desu.', meaning: 'Besok saya berencana tidak bekerja.' },
      { formLabel: 'Bentuk Te', jpKana: 'へや **を** そうじ して ください。', romaji: 'Heya o souji shite kudasai.', meaning: 'Tolong bersihkan kamar.' },
    ],
  },
  {
    id: 'verb-kuru',
    group: 3,
    groupLabel: 'Kelompok 3 (Irregular)',
    subGroupTag: 'Kata Kerja Tak Beraturan (くる)',
    chapter: 5,
    baseMasu: 'きます',
    baseJishokei: 'くる',
    romaji: 'kuru',
    meaning: 'datang',
    ruleNote: 'Perhatikan perubahan vokalnya: きます → くる (u), こない (o-nai), きた (i-ta), dan きて (i-te).',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'きます', romaji: 'kimasu', meaning: 'datang' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'きません', romaji: 'kimasen', meaning: 'tidak datang' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'きました', romaji: 'kimashita', meaning: 'sudah datang' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'きませんでした', romaji: 'kimasendeshita', meaning: 'tidak datang (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'くる', romaji: 'kuru', meaning: 'datang (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'こない', romaji: 'konai', meaning: 'tidak datang (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'きた', romaji: 'kita', meaning: 'sudah datang (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'きて', romaji: 'kite', meaning: 'datanglah / datang lalu...' },
    ],
    examples: [
      { formLabel: 'Sopan Mashita', jpKana: 'インドネシア **から** きました。', romaji: 'Indoneshia kara kimashita.', meaning: 'Saya datang dari Indonesia.' },
      { formLabel: 'Bentuk Nai', jpKana: 'バス **が** なかなか こない です。', romaji: 'Basu ga nakanaka konai desu.', meaning: 'Busnya tidak kunjung datang.' },
      { formLabel: 'Bentuk Te', jpKana: 'あした わたしの うち **へ** きて ください。', romaji: 'Ashita watashi no uchi e kite kudasai.', meaning: 'Besok tolong datang ke rumah saya.' },
    ],
  },
  {
    id: 'verb-benkyousuru',
    group: 3,
    groupLabel: 'Kelompok 3 (Irregular)',
    subGroupTag: 'Kata Benda + します',
    chapter: 4,
    baseMasu: 'べんきょうします',
    baseJishokei: 'べんきょうする',
    romaji: 'benkyou suru',
    meaning: 'belajar',
    ruleNote: 'Kata benda + します mengikuti pola perubahan します: する / しない / した / して.',
    forms: [
      { id: 'masu', label: 'Bentuk Masu (Sopan Positif)', shortDesc: 'Kini / Akan', kana: 'べんきょうします', romaji: 'benkyou shimasu', meaning: 'belajar' },
      { id: 'masen', label: 'Bentuk Masen (Sopan Negatif)', shortDesc: 'Kini / Akan Negatif', kana: 'べんきょうしません', romaji: 'benkyou shimasen', meaning: 'tidak belajar' },
      { id: 'mashita', label: 'Bentuk Mashita (Sopan Lampau)', shortDesc: 'Lampau Positif', kana: 'べんきょうしました', romaji: 'benkyou shimashita', meaning: 'sudah belajar' },
      { id: 'masendeshita', label: 'Bentuk Masendeshita', shortDesc: 'Lampau Negatif', kana: 'べんきょうしませんでした', romaji: 'benkyou shimasendeshita', meaning: 'tidak belajar (lampau)' },
      { id: 'jishokei', label: 'Bentuk Kamus (Jishokei)', shortDesc: 'Biasa Positif', kana: 'べんきょうする', romaji: 'benkyou suru', meaning: 'belajar (biasa)' },
      { id: 'nai', label: 'Bentuk Nai (Biasa Negatif)', shortDesc: 'Biasa Negatif', kana: 'べんきょうしない', romaji: 'benkyou shinai', meaning: 'tidak belajar (biasa)' },
      { id: 'ta', label: 'Bentuk Ta (Lampau Biasa)', shortDesc: 'Biasa Lampau', kana: 'べんきょうした', romaji: 'benkyou shita', meaning: 'sudah belajar (biasa)' },
      { id: 'te', label: 'Bentuk Te (Penghubung/Minta)', shortDesc: 'Sambung / ~てください', kana: 'べんきょうして', romaji: 'benkyou shite', meaning: 'belajar lalu... / belajarlah' },
    ],
    examples: [
      { formLabel: 'Sopan Masu', jpKana: 'まいにち にほんご **を** べんきょうします。', romaji: 'Mainichi nihongo o benkyou shimasu.', meaning: 'Setiap hari saya belajar bahasa Jepang.' },
      { formLabel: 'Bentuk Te', jpKana: 'いっしょ **に** ひらがな **を** べんきょうして います。', romaji: 'Issho ni hiragana o benkyou shite imasu.', meaning: 'Sedang belajar Hiragana bersama.' },
    ],
  },
];

export const ADJECTIVE_CONJUGATIONS: AdjectiveConjugationEntry[] = [
  {
    id: 'adj-ookii',
    adjType: 'i-adj',
    typeLabel: 'Kata Sifat -i (い形容詞)',
    chapter: 8,
    baseKana: 'おおきい',
    romaji: 'ookii',
    meaning: 'besar',
    ruleNote: 'Buang huruf い terakhir, lalu ganti dengan くない (negatif), かった (lampau), くなかった (lampau negatif), dan くて (penghubung).',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Bentuk Dasar / Sopan', kana: 'おおきい (です)', romaji: 'ookii (desu)', meaning: 'besar' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: 'い → くない', kana: 'おおきくない (です)', romaji: 'ookikunai (desu)', meaning: 'tidak besar' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: 'い → かった', kana: 'おおきかった (です)', romaji: 'ookikatta (desu)', meaning: 'dulu besar' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: 'い → くなかった', kana: 'おおきくなかった (です)', romaji: 'ookikunakatta (desu)', meaning: 'dulu tidak besar' },
      { id: 'te-link', label: 'Bentuk Penghubung (-kute)', shortDesc: 'い → くて (dan / karena)', kana: 'おおきくて', romaji: 'ookikute', meaning: 'besar dan...' },
    ],
    examples: [
      { formLabel: 'Kini Positif', jpKana: 'わたし **の** まち **に** おおきい こうえん **が** あります。', romaji: 'Watashi no machi ni ookii kouen ga arimasu.', meaning: 'Di kota saya ada taman yang besar.' },
      { formLabel: 'Kini Negatif', jpKana: 'この へや **は** あまり おおきくない です。', romaji: 'Kono heya wa amari ookikunai desu.', meaning: 'Kamar ini tidak terlalu besar.' },
      { formLabel: 'Penghubung -kute', jpKana: 'この かばん **は** おおきくて べんり です。', romaji: 'Kono kaban wa ookikute benri desu.', meaning: 'Tas ini besar dan praktis.' },
    ],
  },
  {
    id: 'adj-atarashii',
    adjType: 'i-adj',
    typeLabel: 'Kata Sifat -i (い形容詞)',
    chapter: 8,
    baseKana: 'あたらしい',
    romaji: 'atarashii',
    meaning: 'baru',
    ruleNote: 'Ikuti pola standar kata sifat -i: あたらしい → あたらしくない / あたらしかった / あたらしくて.',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Bentuk Dasar / Sopan', kana: 'あたらしい (です)', romaji: 'atarashii (desu)', meaning: 'baru' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: 'い → くない', kana: 'あたらしくない (です)', romaji: 'atarashikunai (desu)', meaning: 'tidak baru' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: 'い → かった', kana: 'あたらしかった (です)', romaji: 'atarashikatta (desu)', meaning: 'dulu baru' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: 'い → くなかった', kana: 'あたらしくなかった (です)', romaji: 'atarashikunakatta (desu)', meaning: 'dulu tidak baru' },
      { id: 'te-link', label: 'Bentuk Penghubung (-kute)', shortDesc: 'い → くて (dan / karena)', kana: 'あたらしくて', romaji: 'atarashikute', meaning: 'baru dan...' },
    ],
    examples: [
      { formLabel: 'Kini Positif', jpKana: 'あたらしい スマートフォン **を** かいました。', romaji: 'Atarashii sumaatofon o kaimashita.', meaning: 'Saya membeli ponsel baru.' },
      { formLabel: 'Penghubung -kute', jpKana: 'その カメラ **は** あたらしくて きれい です。', romaji: 'Sono kamera wa atarashikute kirei desu.', meaning: 'Kamera itu baru dan bagus.' },
    ],
  },
  {
    id: 'adj-oishii',
    adjType: 'i-adj',
    typeLabel: 'Kata Sifat -i (い形容詞)',
    chapter: 8,
    baseKana: 'おいしい',
    romaji: 'oishii',
    meaning: 'enak / lezat',
    ruleNote: 'Untuk lampau positif buang い terakhir menjadi かった: おいしい → おいしかった です.',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Bentuk Dasar / Sopan', kana: 'おいしい (です)', romaji: 'oishii (desu)', meaning: 'enak' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: 'い → くない', kana: 'おいしくない (です)', romaji: 'oishikunai (desu)', meaning: 'tidak enak' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: 'い → かった', kana: 'おいしかった (です)', romaji: 'oishikatta (desu)', meaning: 'tadi enak' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: 'い → くなかった', kana: 'おいしくなかった (です)', romaji: 'oishikunakatta (desu)', meaning: 'tadi tidak enak' },
      { id: 'te-link', label: 'Bentuk Penghubung (-kute)', shortDesc: 'い → くて (dan / karena)', kana: 'おいしくて', romaji: 'oishikute', meaning: 'enak dan...' },
    ],
    examples: [
      { formLabel: 'Lampau Positif', jpKana: 'きのう **の** すし **は** とても おいしかった です。', romaji: 'Kinou no sushi wa totemo oishikatta desu.', meaning: 'Sushi kemarin sangat enak.' },
      { formLabel: 'Penghubung -kute', jpKana: 'この りょうり **は** おいしくて やすい です。', romaji: 'Kono ryouri wa oishikute yasui desu.', meaning: 'Masakan ini enak dan murah.' },
    ],
  },
  {
    id: 'adj-samui',
    adjType: 'i-adj',
    typeLabel: 'Kata Sifat -i (い形容詞)',
    chapter: 8,
    baseKana: 'さむい',
    romaji: 'samui',
    meaning: 'dingin (cuaca)',
    ruleNote: 'Dipakai untuk cuaca/suhu udara dingin. Penghubung: さむくて.',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Bentuk Dasar / Sopan', kana: 'さむい (です)', romaji: 'samui (desu)', meaning: 'dingin' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: 'い → くない', kana: 'さむくない (です)', romaji: 'samukunai (desu)', meaning: 'tidak dingin' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: 'い → かった', kana: 'さむかった (です)', romaji: 'samukatta (desu)', meaning: 'tadi dingin' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: 'い → くなかった', kana: 'さむくなかった (です)', romaji: 'samukunakatta (desu)', meaning: 'tadi tidak dingin' },
      { id: 'te-link', label: 'Bentuk Penghubung (-kute)', shortDesc: 'い → くて (dan / karena)', kana: 'さむくて', romaji: 'samukute', meaning: 'dingin dan...' },
    ],
    examples: [
      { formLabel: 'Kini Positif', jpKana: 'ふゆ **は** とても さむい です **ね**。', romaji: 'Fuyu wa totemo samui desu ne.', meaning: 'Musim dingin sangat dingin ya.' },
      { formLabel: 'Lampau Negatif', jpKana: 'きのう **は** あまり さむくなかった です。', romaji: 'Kinou wa amari samukunakatta desu.', meaning: 'Kemarin tidak terlalu dingin.' },
    ],
  },
  {
    id: 'adj-ii',
    adjType: 'i-adj',
    typeLabel: 'Kata Sifat -i (Pengecualian)',
    chapter: 8,
    baseKana: 'いい / よい',
    romaji: 'ii / yoi',
    meaning: 'bagus / baik',
    ruleNote: 'Pengecualian penting! Saat berubah bentuk, いい kembali ke bentuk aslinya よい (よくない / よかった / よくて).',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Bentuk Dasar / Sopan', kana: 'いい (です)', romaji: 'ii (desu)', meaning: 'bagus / baik' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: 'よ + くない', kana: 'よくない (です)', romaji: 'yokunai (desu)', meaning: 'tidak bagus' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: 'よ + かった', kana: 'よかった (です)', romaji: 'yokatta (desu)', meaning: 'tadi bagus / syukurlah' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: 'よ + くなかった', kana: 'よくなかった (です)', romaji: 'yokunakatta (desu)', meaning: 'tadi tidak bagus' },
      { id: 'te-link', label: 'Bentuk Penghubung (-kute)', shortDesc: 'よ + くて', kana: 'よくて', romaji: 'yokute', meaning: 'bagus dan...' },
    ],
    examples: [
      { formLabel: 'Lampau Positif', jpKana: 'テスト **の** けっか **が** よかった です。', romaji: 'Tesuto no kekka ga yokatta desu.', meaning: 'Hasil ujiannya bagus.' },
      { formLabel: 'Kini Negatif', jpKana: 'きょう **は** てんき **が** よくない です。', romaji: 'Kyou wa tenki ga yokunai desu.', meaning: 'Hari ini cuacanya kurang bagus.' },
    ],
  },
  {
    id: 'adj-kirei',
    adjType: 'na-adj',
    typeLabel: 'Kata Sifat -na (な形容詞)',
    chapter: 8,
    baseKana: 'きれい',
    romaji: 'kirei',
    meaning: 'cantik / indah / bersih',
    ruleNote: 'Hati-hati! Berakhiran huruf い, tetapi きれい adalah Kata Sifat -na (sehingga negatifnya きれい じゃない / ではない, bukan きれくない).',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Dasar / Sopan', kana: 'きれい (だ / です)', romaji: 'kirei (da / desu)', meaning: 'cantik / bersih' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: '+ ではない / じゃない', kana: 'きれい じゃない (です)', romaji: 'kirei janai (desu)', meaning: 'tidak bersih / tidak cantik' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: '+ だった / でした', kana: 'きれい でした', romaji: 'kirei deshita', meaning: 'dulu cantik / bersih' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: '+ じゃなかった (です)', kana: 'きれい じゃなかった (です)', romaji: 'kirei janakatta (desu)', meaning: 'dulu tidak bersih' },
      { id: 'te-link', label: 'Bentuk Penghubung (de)', shortDesc: '+ で (dan / karena)', kana: 'きれい で', romaji: 'kirei de', meaning: 'cantik/bersih dan...' },
    ],
    examples: [
      { formLabel: 'Kini Positif', jpKana: 'さくら **は** とても きれい です。', romaji: 'Sakura wa totemo kirei desu.', meaning: 'Bunga sakura sangat indah.' },
      { formLabel: 'Penghubung de', jpKana: 'この こうえん **は** きれい **で** しずか です。', romaji: 'Kono kouen wa kirei de shizuka desu.', meaning: 'Taman ini bersih dan tenang.' },
    ],
  },
  {
    id: 'adj-genki',
    adjType: 'na-adj',
    typeLabel: 'Kata Sifat -na (な形容詞)',
    chapter: 8,
    baseKana: 'げんき',
    romaji: 'genki',
    meaning: 'sehat / bersemangat',
    ruleNote: 'Saat menerangkan kata benda memakai な (げんき な ひと), saat menyambung dua sifat memakai で (げんき で).',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Dasar / Sopan', kana: 'げんき (だ / です)', romaji: 'genki (da / desu)', meaning: 'sehat / semangat' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: '+ ではない / じゃない', kana: 'げんき じゃない (です)', romaji: 'genki janai (desu)', meaning: 'tidak sehat / kurang bersemangat' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: '+ だった / でした', kana: 'げんき でした', romaji: 'genki deshita', meaning: 'dulu sehat' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: '+ じゃなかった (です)', kana: 'げんき じゃなかった (です)', romaji: 'genki janakatta (desu)', meaning: 'tadi tidak sehat' },
      { id: 'te-link', label: 'Bentuk Penghubung (de)', shortDesc: '+ で (dan / karena)', kana: 'げんき で', romaji: 'genki de', meaning: 'sehat dan...' },
    ],
    examples: [
      { formLabel: 'Kini Positif', jpKana: 'わたし **の** おばあさん **は** とても げんき です。', romaji: 'Watashi no obaasan wa totemo genki desu.', meaning: 'Nenek saya sangat sehat.' },
      { formLabel: 'Lampau Negatif', jpKana: 'きのう **は** あまり げんき じゃなかった です。', romaji: 'Kinou wa amari genki janakatta desu.', meaning: 'Kemarin saya kurang sehat.' },
    ],
  },
  {
    id: 'adj-shizuka',
    adjType: 'na-adj',
    typeLabel: 'Kata Sifat -na (な形容詞)',
    chapter: 8,
    baseKana: 'しずか',
    romaji: 'shizuka',
    meaning: 'tenang / sunyi',
    ruleNote: 'Kata sifat -na tidak memakai くて; penghubungnya adalah で (しずか で).',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Dasar / Sopan', kana: 'しずか (だ / です)', romaji: 'shizuka (da / desu)', meaning: 'tenang' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: '+ ではない / じゃない', kana: 'しずか じゃない (です)', romaji: 'shizuka janai (desu)', meaning: 'tidak tenang' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: '+ だった / でした', kana: 'しずか でした', romaji: 'shizuka deshita', meaning: 'dulu tenang' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: '+ じゃなかった (です)', kana: 'しずか じゃなかった (です)', romaji: 'shizuka janakatta (desu)', meaning: 'dulu tidak tenang' },
      { id: 'te-link', label: 'Bentuk Penghubung (de)', shortDesc: '+ で (dan / karena)', kana: 'しずか で', romaji: 'shizuka de', meaning: 'tenang dan...' },
    ],
    examples: [
      { formLabel: 'Penghubung de', jpKana: 'この まち **は** しずか **で** すみやすい です。', romaji: 'Kono machi wa shizuka de sumiyasui desu.', meaning: 'Kota ini tenang dan nyaman ditinggali.' },
      { formLabel: 'Kini Negatif', jpKana: 'えき **の** まえ **は** しずか じゃない です。', romaji: 'Eki no mae wa shizuka janai desu.', meaning: 'Depan stasiun tidak tenang (ramai).' },
    ],
  },
  {
    id: 'adj-benri',
    adjType: 'na-adj',
    typeLabel: 'Kata Sifat -na (な形容詞)',
    chapter: 8,
    baseKana: 'べんり',
    romaji: 'benri',
    meaning: 'praktis / nyaman',
    ruleNote: 'Bentuk formal tulisan negatif memakai ではありません / ではありませんでした, sedangkan lisan memakai じゃない です.',
    forms: [
      { id: 'pres-pos', label: 'Kini Positif', shortDesc: 'Dasar / Sopan', kana: 'べんり (だ / です)', romaji: 'benri (da / desu)', meaning: 'praktis' },
      { id: 'pres-neg', label: 'Kini Negatif', shortDesc: '+ ではない / じゃない', kana: 'べんり じゃない (です)', romaji: 'benri janai (desu)', meaning: 'tidak praktis' },
      { id: 'past-pos', label: 'Lampau Positif', shortDesc: '+ だった / でした', kana: 'べんり でした', romaji: 'benri deshita', meaning: 'dulu praktis' },
      { id: 'past-neg', label: 'Lampau Negatif', shortDesc: '+ じゃなかった (です)', kana: 'べんり じゃなかった (です)', romaji: 'benri janakatta (desu)', meaning: 'dulu tidak praktis' },
      { id: 'te-link', label: 'Bentuk Penghubung (de)', shortDesc: '+ で (dan / karena)', kana: 'べんり で', romaji: 'benri de', meaning: 'praktis dan...' },
    ],
    examples: [
      { formLabel: 'Kini Positif', jpKana: 'にほん **の** でんしゃ **は** とても べんり です。', romaji: 'Nihon no densha wa totemo benri desu.', meaning: 'Kereta di Jepang sangat praktis.' },
      { formLabel: 'Penghubung de', jpKana: 'この アプリ **は** べんり **で** かんたん です。', romaji: 'Kono apuri wa benri de kantan desu.', meaning: 'Aplikasi ini praktis dan mudah.' },
    ],
  },
];
