const COMMON_PLACES: Record<string, { kana: string; idLabel: string }> = {
  indonesia: { kana: 'インドネシア', idLabel: 'Indonesia' },
  jakarta: { kana: 'ジャカルタ', idLabel: 'Jakarta' },
  bandung: { kana: 'バンドン', idLabel: 'Bandung' },
  surabaya: { kana: 'スラバヤ', idLabel: 'Surabaya' },
  yogyakarta: { kana: 'ジョグジャカルタ', idLabel: 'Yogyakarta' },
  jogja: { kana: 'ジョグジャ', idLabel: 'Jogja' },
  bali: { kana: 'バリ', idLabel: 'Bali' },
  medan: { kana: 'メダン', idLabel: 'Medan' },
  semarang: { kana: 'スマラン', idLabel: 'Semarang' },
  makassar: { kana: 'マカッサル', idLabel: 'Makassar' },
  jepang: { kana: 'にほん', idLabel: 'Jepang' },
  tokyo: { kana: 'とうきょう', idLabel: 'Tokyo' },
  osaka: { kana: 'おおさか', idLabel: 'Osaka' },
};

const COMMON_OCCUPATIONS: Record<string, string> = {
  mahasiswa: 'だいがくせい',
  pelajar: 'がくせい',
  siswa: 'がくせい',
  karyawan: 'かいしゃいん',
  pegawai: 'かいしゃいん',
  'karyawan perusahaan': 'かいしゃいん',
  insinyur: 'エンジニア',
  engineer: 'エンジニア',
  programmer: 'プログラマー',
  developer: 'デベロッパー',
  desainer: 'デザイナー',
  guru: 'きょうし',
  dosen: 'きょうし',
  dokter: 'いしゃ',
  perawat: 'かんごし',
  peneliti: 'けんきゅうしゃ',
  wiraswasta: 'じえいぎょう',
  pengusaha: 'かいしゃの しゃちょう',
  'pegawai bank': 'ぎんこういん',
};

const COMMON_HOBBIES: Record<string, string> = {
  'belajar bahasa jepang': 'にほんごの べんきょう',
  musik: 'おんがく',
  'mendengarkan musik': 'おんがくを きくこと',
  film: 'えいが',
  'menonton film': 'えいがを みること',
  membaca: 'どくしょ',
  'membaca buku': 'ほんを よむこと',
  memasak: 'りょうり',
  traveling: 'りょこう',
  wisata: 'りょこう',
  olahraga: 'スポーツ',
  fotografi: 'しゃしん',
  game: 'ゲーム',
  anime: 'アニメ',
};

const KATAKANA_DIGRAPHS: Record<string, string> = {
  sha: 'シャ', shi: 'シ', shu: 'シュ', she: 'シェ', sho: 'ショ',
  cha: 'チャ', chi: 'チ', chu: 'チュ', che: 'チェ', cho: 'チョ',
  sya: 'シャ', syi: 'シ', syu: 'シュ', sye: 'シェ', syo: 'ショ',
  nya: 'ニャ', nyu: 'ニュ', nyo: 'ニョ',
  hya: 'ヒャ', hyu: 'ヒュ', hyo: 'ヒョ',
  mya: 'ミャ', myu: 'ミュ', myo: 'ミョ',
  rya: 'リャ', ryu: 'リュ', ryo: 'リョ',
  kya: 'キャ', kyu: 'キュ', kyo: 'キョ',
  gya: 'ギャ', gyu: 'ギュ', gyo: 'ギョ',
  ja: 'ジャ', ji: 'ジ', ju: 'ジュ', je: 'ジェ', jo: 'ジョ',
  fa: 'ファ', fi: 'フィ', fe: 'フェ', fo: 'フォ', fu: 'フ',
  va: 'ヴァ', vi: 'ヴィ', ve: 'ヴェ', vo: 'ヴォ', vu: 'ヴ',
  ti: 'ティ', di: 'ディ', tu: 'トゥ', du: 'ドゥ',
  tsu: 'ツ',
  ka: 'カ', ki: 'キ', ku: 'ク', ke: 'ケ', ko: 'コ',
  ga: 'ガ', gi: 'ギ', gu: 'グ', ge: 'ゲ', go: 'ゴ',
  sa: 'サ', si: 'シ', su: 'ス', se: 'セ', so: 'ソ',
  za: 'ザ', zi: 'ジ', zu: 'ズ', ze: 'ゼ', zo: 'ゾ',
  ta: 'タ', te: 'テ', to: 'ト',
  da: 'ダ', de: 'デ', do: 'ド',
  na: 'ナ', ni: 'ニ', nu: 'ヌ', ne: 'ネ', no: 'ノ',
  ha: 'ハ', hi: 'ヒ', hu: 'フ', he: 'ヘ', ho: 'ホ',
  ba: 'バ', bi: 'ビ', bu: 'ブ', be: 'ベ', bo: 'ボ',
  pa: 'パ', pi: 'ピ', pu: 'プ', pe: 'ペ', po: 'ポ',
  ma: 'マ', mi: 'ミ', mu: 'ム', me: 'メ', mo: 'モ',
  ya: 'ヤ', yi: 'イ', yu: 'ユ', ye: 'イェ', yo: 'ヨ',
  ra: 'ラ', ri: 'リ', ru: 'ル', re: 'レ', ro: 'ロ',
  la: 'ラ', li: 'リ', lu: 'ル', le: 'レ', lo: 'ロ',
  wa: 'ワ', wi: 'ウィ', wu: 'ウ', we: 'ウェ', wo: 'ウォ',
};

const SINGLE_VOWELS: Record<string, string> = {
  a: 'ア', i: 'イ', u: 'ウ', e: 'エ', o: 'オ',
};

const TRAILING_CONSONANTS: Record<string, string> = {
  n: 'ン', m: 'ム', k: 'ク', g: 'グ', s: 'ス', z: 'ズ',
  t: 'ト', d: 'ド', p: 'プ', b: 'ブ', r: 'ル', l: 'ル',
  f: 'フ', h: 'フ', j: 'ジ', c: 'ク', w: 'ウ', y: 'イ',
};

/**
 * Converts Latin text (Indonesian names, cities, etc.) into approximate Katakana
 * so Web Speech API ja-JP pronounces them cleanly and naturally.
 */
export function latinToKatakana(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  // If already contains Japanese characters, return as-is
  if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(trimmed)) {
    return trimmed;
  }

  return trimmed
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => {
      // Handle ng -> ング
      const normalized = word.replace(/ng/g, 'n').replace(/ny/g, 'ni');
      let out = '';
      let i = 0;
      while (i < normalized.length) {
        const tri = normalized.slice(i, i + 3);
        if (KATAKANA_DIGRAPHS[tri]) {
          out += KATAKANA_DIGRAPHS[tri];
          i += 3;
          continue;
        }
        const bi = normalized.slice(i, i + 2);
        if (KATAKANA_DIGRAPHS[bi]) {
          out += KATAKANA_DIGRAPHS[bi];
          i += 2;
          continue;
        }
        const ch = normalized[i];
        if (SINGLE_VOWELS[ch]) {
          out += SINGLE_VOWELS[ch];
          i += 1;
          continue;
        }
        if (TRAILING_CONSONANTS[ch]) {
          out += TRAILING_CONSONANTS[ch];
          i += 1;
          continue;
        }
        i += 1;
      }
      return out;
    })
    .join('・');
}

export function translatePlaceToKana(input: string): string {
  const key = input.trim().toLowerCase();
  if (!key) return 'インドネシア';
  if (COMMON_PLACES[key]) return COMMON_PLACES[key].kana;
  return latinToKatakana(input);
}

export function translateOccupationToKana(input: string): string {
  const key = input.trim().toLowerCase();
  if (!key) return 'かいしゃいん';
  if (COMMON_OCCUPATIONS[key]) return COMMON_OCCUPATIONS[key];
  return latinToKatakana(input);
}

export function translateHobbyToKana(input: string): string {
  const key = input.trim().toLowerCase();
  if (!key) return 'にほんごの べんきょう';
  if (COMMON_HOBBIES[key]) return COMMON_HOBBIES[key];
  return latinToKatakana(input);
}
