import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Lightweight built-in ID <-> EN glossary for instant fallback translation
const ID_TO_EN_GLOSSARY: Record<string, string> = {
  'kupu-kupu': 'butterfly',
  kupukupu: 'butterfly',
  kelinci: 'rabbit',
  kucing: 'cat',
  anjing: 'dog',
  naga: 'dragon',
  harimau: 'tiger',
  singa: 'lion',
  gajah: 'elephant',
  monyet: 'monkey',
  ular: 'snake',
  katak: 'frog',
  semut: 'ant',
  lebah: 'bee',
  matahari: 'sun',
  rembulan: 'moon',
  pelangi: 'rainbow',
  angin: 'wind',
  petir: 'lightning',
  guntur: 'thunder',
  gempa: 'earthquake',
  tsunami: 'tsunami',
  samudra: 'ocean',
  danau: 'lake',
  airterjun: 'waterfall',
  'air terjun': 'waterfall',
  lembah: 'valley',
  gurun: 'desert',
  api: 'fire',
  tanah: 'earth',
  batu: 'stone',
  emas: 'gold',
  perak: 'silver',
  besi: 'iron',
  kaca: 'glass',
  kayu: 'wood',
  daun: 'leaf',
  akar: 'root',
  biji: 'seed',
  rumput: 'grass',
  mawar: 'rose',
  teratai: 'lotus',
  bambu: 'bamboo',
  cinta: 'love',
  damai: 'peace',
  bahagia: 'happy',
  sedih: 'sad',
  marah: 'angry',
  takut: 'afraid',
  terkejut: 'surprised',
  malu: 'shy',
  rindu: 'miss',
  harapan: 'hope',
  mimpi: 'dream',
  masa: 'time',
  'masa depan': 'future',
  kenangan: 'memory',
  rahasia: 'secret',
  kebenaran: 'truth',
  keadilan: 'justice',
  kebebasan: 'freedom',
  kekuatan: 'strength',
  keberanian: 'courage',
  semangat: 'spirit',
  jantung: 'heart',
  darah: 'blood',
  tulang: 'bone',
  kulit: 'skin',
  otak: 'brain',
  paru: 'lung',
  lambung: 'stomach',
  punggung: 'back',
  bahu: 'shoulder',
  jari: 'finger',
  kuku: 'nail',
  raja: 'king',
  ratu: 'queen',
  pangeran: 'prince',
  putri: 'princess',
  pahlawan: 'hero',
  seniman: 'artist',
  penulis: 'writer',
  penyanyi: 'singer',
  aktor: 'actor',
  polisi: 'police',
  tentara: 'soldier',
  petani: 'farmer',
  nelayan: 'fisherman',
  pedagang: 'merchant',
  koki: 'chef',
  sopir: 'driver',
  pilot: 'pilot',
  komputer: 'computer',
  internet: 'internet',
  aplikasi: 'application',
  ponsel: 'smartphone',
  televisi: 'television',
  musik: 'music',
  lagu: 'song',
  tarian: 'dance',
  lukisan: 'painting',
  patung: 'statue',
  sejarah: 'history',
  budaya: 'culture',
  tradisi: 'tradition',
  bahasa: 'language',
  matematika: 'mathematics',
  sains: 'science',
  fisika: 'physics',
  kimia: 'chemistry',
  biologi: 'biology',
  ekonomi: 'economics',
  politik: 'politics',
  hukum: 'law',
  olahraga: 'sports',
  renang: 'swimming',
  panahan: 'archery',
  pedang: 'sword',
  perisai: 'shield',
  kastil: 'castle',
  istana: 'palace',
  jembatan: 'bridge',
  pelabuhan: 'harbor',
  stasiun: 'station',
  bandara: 'airport',
  pasar: 'market',
  masjid: 'mosque',
  perpustakaan: 'library',
  penjara: 'prison',
  kuburan: 'grave',
};

const EN_TO_ID_GLOSSARY: Record<string, string> = {
  butterfly: 'kupu-kupu',
  cat: 'kucing',
  dog: 'anjing',
  rabbit: 'kelinci',
  dragon: 'naga',
  tiger: 'harimau',
  lion: 'singa',
  elephant: 'gajah',
  monkey: 'monyet',
  snake: 'ular',
  bird: 'burung',
  fish: 'ikan',
  sun: 'matahari',
  moon: 'bulan',
  star: 'bintang',
  sky: 'langit',
  cloud: 'awan',
  rainbow: 'pelangi',
  rain: 'hujan',
  snow: 'salju',
  wind: 'angin',
  fire: 'api',
  water: 'air',
  earth: 'bumi / tanah',
  stone: 'batu',
  mountain: 'gunung',
  sea: 'laut',
  ocean: 'samudra',
  river: 'sungai',
  forest: 'hutan',
  tree: 'pohon',
  flower: 'bunga',
  leaf: 'daun',
  love: 'cinta / kasih sayang',
  peace: 'perdamaian / tenang',
  happy: 'bahagia / senang',
  sad: 'sedih',
  angry: 'marah',
  dream: 'mimpi',
  hope: 'harapan',
  future: 'masa depan',
  memory: 'kenangan / ingatan',
  friend: 'teman',
  family: 'keluarga',
  house: 'rumah',
  home: 'rumah / tempat tinggal',
  school: 'sekolah',
  teacher: 'guru',
  student: 'pelajar / mahasiswa',
  book: 'buku',
  food: 'makanan',
  drink: 'minuman',
  coffee: 'kopi',
  tea: 'teh',
  music: 'musik',
  song: 'lagu',
  movie: 'film',
  game: 'permainan',
  work: 'pekerjaan / bekerja',
  study: 'belajar',
  eat: 'makan',
  drink_verb: 'minum',
  sleep: 'tidur',
  run: 'berlari',
  walk: 'berjalan',
  read: 'membaca',
  write: 'menulis',
  speak: 'berbicara',
  listen: 'mendengar',
  see: 'melihat',
  go: 'pergi',
  come: 'datang',
  return: 'pulang / kembali',
  buy: 'membeli',
  sell: 'menjual',
  big: 'besar',
  small: 'kecil',
  new: 'baru',
  old: 'lama / tua',
  good: 'bagus / baik',
  bad: 'buruk / jelek',
  hot: 'panas',
  cold: 'dingin',
  beautiful: 'indah / cantik',
  cute: 'lucu / imut',
  strong: 'kuat',
  weak: 'lemah',
  fast: 'cepat',
  slow: 'lambat',
  delicious: 'enak / lezat',
};

// Natural action/adjective/expression mappings so Indonesian phrases resolve to everyday Japanese/English terms
interface NaturalPhraseSpec {
  queries: string[];
  displayLabel: string;
  conjugatedHint?: {
    kana: string;
    kanji?: string;
    englishMeaning: string;
    indonesianMeaning: string;
    partOfSpeech: string;
    jlptLevel: string;
  };
}

const ID_NATURAL_PHRASE_MAP: Record<string, NaturalPhraseSpec> = {
  'pantang menyerah': {
    queries: ['akiramenai', 'give up', 'ganbaru'],
    displayLabel: 'akiramenai / give up / ganbaru',
    conjugatedHint: {
      kana: 'あきらめない',
      kanji: '諦めない',
      englishMeaning: 'never give up; not give up (negative of akirameru)',
      indonesianMeaning:
        'pantang menyerah; tidak menyerah (bentuk negatif dari あきらめる)',
      partOfSpeech: 'Ungkapan · Kata Kerja Negatif',
      jlptLevel: 'JLPT-N3',
    },
  },
  'tidak menyerah': {
    queries: ['akiramenai', 'give up', 'ganbaru'],
    displayLabel: 'akiramenai / give up / ganbaru',
    conjugatedHint: {
      kana: 'あきらめない',
      kanji: '諦めない',
      englishMeaning: 'not give up (negative of akirameru)',
      indonesianMeaning: 'tidak menyerah (bentuk negatif dari あきらめる)',
      partOfSpeech: 'Ungkapan · Kata Kerja Negatif',
      jlptLevel: 'JLPT-N3',
    },
  },
  'tak menyerah': {
    queries: ['akiramenai', 'give up', 'ganbaru'],
    displayLabel: 'akiramenai / give up / ganbaru',
  },
  'tidak mudah menyerah': {
    queries: ['akiramenai', 'give up', 'ganbaru'],
    displayLabel: 'akiramenai / give up / ganbaru',
  },
  menyerah: {
    queries: ['give up', 'akirameru'],
    displayLabel: 'give up / akirameru',
  },
  'putus asa': {
    queries: ['give up', 'despair', 'akirameru'],
    displayLabel: 'give up / despair',
  },
  'kerja keras': {
    queries: ['work hard', 'ganbaru', 'isshoukenmei'],
    displayLabel: 'work hard / ganbaru',
  },
  'bekerja keras': {
    queries: ['work hard', 'ganbaru', 'hataraku'],
    displayLabel: 'work hard / ganbaru',
  },
  'berusaha keras': {
    queries: ['try hard', 'ganbaru', 'doryoku'],
    displayLabel: 'try hard / ganbaru',
  },
  berusaha: {
    queries: ['try hard', 'ganbaru'],
    displayLabel: 'try hard / ganbaru',
  },
  semangat: {
    queries: ['ganbaru', 'cheer up', 'genki'],
    displayLabel: 'ganbaru / cheer up / genki',
  },
  bersemangat: {
    queries: ['genki', 'energetic', 'ganbaru'],
    displayLabel: 'genki / energetic',
  },
  'hati-hati': {
    queries: ['careful', 'ki o tsukeru'],
    displayLabel: 'careful / ki o tsukeru',
  },
  'berhati-hati': {
    queries: ['careful', 'ki o tsukeru'],
    displayLabel: 'careful / ki o tsukeru',
  },
  'percaya diri': {
    queries: ['confident', 'jishin'],
    displayLabel: 'confident / jishin',
  },
  'tidak apa-apa': {
    queries: ['daijoubu', 'all right'],
    displayLabel: 'daijoubu / all right',
  },
  sabar: {
    queries: ['patient', 'gaman'],
    displayLabel: 'patient / gaman',
  },
  bersabar: {
    queries: ['patient', 'gaman'],
    displayLabel: 'patient / gaman',
  },
  rajin: {
    queries: ['diligent', 'majime', 'nesshin'],
    displayLabel: 'diligent / majime',
  },
  malas: {
    queries: ['lazy', 'namakeru'],
    displayLabel: 'lazy / namakeru',
  },
  berani: {
    queries: ['brave', 'yuuki'],
    displayLabel: 'brave / yuuki',
  },
  jujur: {
    queries: ['honest', 'shoujiki'],
    displayLabel: 'honest / shoujiki',
  },
  ramah: {
    queries: ['kind', 'shinsetsu', 'yasashii'],
    displayLabel: 'kind / shinsetsu / yasashii',
  },
  sopan: {
    queries: ['polite', 'teinei'],
    displayLabel: 'polite / teinei',
  },
  khawatir: {
    queries: ['worry', 'shinpai'],
    displayLabel: 'worry / shinpai',
  },
  kecewa: {
    queries: ['disappointed', 'zannen', 'gakkari'],
    displayLabel: 'disappointed / zannen',
  },
  bangga: {
    queries: ['proud', 'hokori'],
    displayLabel: 'proud / hokori',
  },
  lelah: {
    queries: ['tired', 'tsukareru'],
    displayLabel: 'tired / tsukareru',
  },
  capek: {
    queries: ['tired', 'tsukareru'],
    displayLabel: 'tired / tsukareru',
  },
  mengantuk: {
    queries: ['sleepy', 'nemui'],
    displayLabel: 'sleepy / nemui',
  },
  ngantuk: {
    queries: ['sleepy', 'nemui'],
    displayLabel: 'sleepy / nemui',
  },
  lapar: {
    queries: ['hungry', 'onaka ga suku'],
    displayLabel: 'hungry',
  },
  haus: {
    queries: ['thirsty', 'nodo ga kawaku'],
    displayLabel: 'thirsty',
  },
  bingung: {
    queries: ['confused', 'troubled', 'komaru'],
    displayLabel: 'confused / komaru',
  },
  bosan: {
    queries: ['bored', 'taikutsu', 'akiru'],
    displayLabel: 'bored / taikutsu',
  },
  terlambat: {
    queries: ['late', 'okureru', 'chikoku'],
    displayLabel: 'late / okureru',
  },
  'tepat waktu': {
    queries: ['on time', 'ma ni au'],
    displayLabel: 'on time / ma ni au',
  },
  berhasil: {
    queries: ['succeed', 'seikou'],
    displayLabel: 'succeed / seikou',
  },
  gagal: {
    queries: ['fail', 'shippai'],
    displayLabel: 'fail / shippai',
  },
  'terima kasih': {
    queries: ['thank you', 'arigatou'],
    displayLabel: 'thank you / arigatou',
  },
  'minta maaf': {
    queries: ['sorry', 'apologize', 'ayamaru'],
    displayLabel: 'sorry / apologize',
  },
  membantu: {
    queries: ['help', 'tetsudau', 'tasukeru'],
    displayLabel: 'help / tetsudau',
  },
  peduli: {
    queries: ['care', 'ki ni suru'],
    displayLabel: 'care / ki ni suru',
  },
};

// Normalize stiff abstract English nouns returned by translators into natural everyday verbs/adjectives
const ABSTRACT_EN_TO_DAILY: Record<string, string[]> = {
  persistence: ['give up', 'persevere', 'try hard'],
  perseverance: ['try hard', 'persevere', 'ganbaru'],
  resilience: ['give up', 'strong', 'recover'],
  tenacity: ['give up', 'try hard'],
  determination: ['decide', 'try hard'],
  patience: ['patient', 'gaman'],
  diligence: ['diligent', 'hardworking'],
  bravery: ['brave', 'courage'],
  courage: ['brave', 'courage'],
  honesty: ['honest'],
  kindness: ['kind', 'gentle'],
  laziness: ['lazy'],
  confidence: ['confident'],
  carefulness: ['careful'],
  happiness: ['happy'],
  sadness: ['sad'],
  anger: ['angry'],
  fear: ['afraid', 'scared'],
  shyness: ['shy', 'embarrassed'],
  fatigue: ['tired'],
  exhaustion: ['tired'],
  sleepiness: ['sleepy'],
  hunger: ['hungry'],
  thirst: ['thirsty'],
  confusion: ['confused'],
  boredom: ['bored'],
  disappointment: ['disappointed'],
  pride: ['proud'],
  failure: ['fail'],
  success: ['succeed'],
  effort: ['try hard'],
  politeness: ['polite'],
  sincerity: ['sincere', 'serious'],
};

const NEGATIVE_ID_PREFIXES = [
  'pantang ',
  'tidak mudah ',
  'tidak pernah ',
  'tidak ',
  'tak mudah ',
  'tak ',
  'kurang ',
  'jangan ',
  'anti ',
];

const translationCache = new Map<string, string>();

function containsJapanese(text: string): boolean {
  return /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(text);
}

async function translateText(
  text: string,
  from: 'id' | 'en',
  to: 'id' | 'en'
): Promise<string | null> {
  const clean = text.trim();
  if (!clean) return null;

  const lower = clean.toLowerCase();
  const cacheKey = `${from}|${to}|${lower}`;
  const cached = translationCache.get(cacheKey);
  if (cached) return cached;

  if (from === 'id' && to === 'en' && ID_TO_EN_GLOSSARY[lower]) {
    const val = ID_TO_EN_GLOSSARY[lower];
    translationCache.set(cacheKey, val);
    return val;
  }
  if (from === 'en' && to === 'id' && EN_TO_ID_GLOSSARY[lower]) {
    const val = EN_TO_ID_GLOSSARY[lower];
    translationCache.set(cacheKey, val);
    return val;
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      clean
    )}&langpair=${from}|${to}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      responseStatus?: number;
      responseData?: { translatedText?: string };
    };
    const translated = data?.responseData?.translatedText?.trim();
    if (
      !translated ||
      translated.toLowerCase() === lower ||
      /mymemory warning/i.test(translated)
    ) {
      return null;
    }
    translationCache.set(cacheKey, translated);
    return translated;
  } catch {
    return null;
  }
}

interface JishoRawItem {
  slug?: string;
  is_common?: boolean;
  jlpt?: string[];
  japanese?: { word?: string; reading?: string }[];
  senses?: {
    english_definitions?: string[];
    parts_of_speech?: string[];
  }[];
}

async function fetchJishoWords(keyword: string): Promise<JishoRawItem[]> {
  const url = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(
    keyword
  )}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`Jisho HTTP ${res.status}`);
  }

  const json = (await res.json()) as {
    meta?: { status?: number };
    data?: JishoRawItem[];
  };
  return Array.isArray(json.data) ? json.data : [];
}

function mapJishoPosToIndonesian(rawPosList: string[]): string {
  const joined = rawPosList.join(' ').toLowerCase();
  if (!joined) return 'Kosakata';
  if (joined.includes('ichidan verb')) return 'Kata Kerja (Gol. II)';
  if (joined.includes('godan verb')) return 'Kata Kerja (Gol. I)';
  if (joined.includes('suru verb') || joined.includes('kuru verb')) {
    return 'Kata Kerja (Gol. III)';
  }
  if (joined.includes('verb')) return 'Kata Kerja';
  if (joined.includes('i-adjective')) return 'Kata Sifat -i';
  if (joined.includes('na-adjective')) return 'Kata Sifat -na';
  if (joined.includes('adjective')) return 'Kata Sifat';
  if (joined.includes('adverb')) return 'Kata Keterangan';
  if (joined.includes('pronoun')) return 'Kata Ganti';
  if (joined.includes('expression')) return 'Ungkapan';
  if (joined.includes('counter')) return 'Kata Bantu Bilangan';
  if (joined.includes('suffix') || joined.includes('prefix')) return 'Imbuhan';
  if (joined.includes('noun')) return 'Kata Benda';
  return rawPosList[0];
}

function pickBestJlptLevel(jlptTags?: string[]): string | undefined {
  if (!jlptTags || jlptTags.length === 0) return undefined;
  const upper = jlptTags.map((t) => t.toUpperCase());
  const priorityOrder = [
    'JLPT-N5',
    'JLPT-N4',
    'JLPT-N3',
    'JLPT-N2',
    'JLPT-N1',
  ];
  for (const level of priorityOrder) {
    if (upper.includes(level)) return level;
  }
  return upper[0];
}

function isBasicJlptLevel(jlptLevel?: string): boolean {
  return (
    jlptLevel === 'JLPT-N5' ||
    jlptLevel === 'JLPT-N4' ||
    jlptLevel === 'JLPT-N3'
  );
}

function computeEverydayScore(
  jlptLevel: string | undefined,
  isCommon: boolean,
  originalIndex: number,
  isPrimaryMatch: boolean
): number {
  let score = 0;
  if (jlptLevel === 'JLPT-N5') score += 500;
  else if (jlptLevel === 'JLPT-N4') score += 400;
  else if (jlptLevel === 'JLPT-N3') score += 320;
  else if (jlptLevel === 'JLPT-N2') score += 120;
  else if (jlptLevel === 'JLPT-N1') score += 40;

  if (isCommon) {
    score += jlptLevel ? 50 : 220;
  }

  // Boost entries whose primary sense or Japanese reading directly matches the query
  if (isPrimaryMatch && (isBasicJlptLevel(jlptLevel) || isCommon)) {
    score += 180;
  }

  // Gentle tie-breaker preserving Jisho relevance within the same everyday tier
  return score - originalIndex * 0.1;
}

function expandAbstractEnglishToDaily(enText: string): string[] {
  const clean = enText.trim().toLowerCase();
  const results: string[] = [];

  if (ABSTRACT_EN_TO_DAILY[clean]) {
    results.push(...ABSTRACT_EN_TO_DAILY[clean]);
  }

  // Check individual words if phrase didn't match directly
  const tokens = clean.split(/[\s,;/]+/).filter(Boolean);
  for (const token of tokens) {
    if (ABSTRACT_EN_TO_DAILY[token]) {
      results.push(...ABSTRACT_EN_TO_DAILY[token]);
    }
  }

  results.push(enText.trim());
  return Array.from(new Set(results.filter(Boolean)));
}

async function resolveNaturalJishoQueries(rawKeyword: string): Promise<{
  queries: string[];
  translatedQuery?: string;
  conjugatedHint?: NaturalPhraseSpec['conjugatedHint'];
}> {
  const clean = rawKeyword.trim();
  const lower = clean.toLowerCase();

  // 1. Curated natural Indonesian action/adjective phrase map
  const phraseSpec = ID_NATURAL_PHRASE_MAP[lower];
  if (phraseSpec) {
    return {
      queries: phraseSpec.queries,
      translatedQuery: phraseSpec.displayLabel,
      conjugatedHint: phraseSpec.conjugatedHint,
    };
  }

  // 2. Single-word / glossary match
  if (ID_TO_EN_GLOSSARY[lower]) {
    const enWord = ID_TO_EN_GLOSSARY[lower];
    const expanded = expandAbstractEnglishToDaily(enWord);
    return {
      queries: expanded,
      translatedQuery: expanded.slice(0, 2).join(' / '),
    };
  }

  // 3. Japanese characters -> direct Jisho query
  if (containsJapanese(clean)) {
    return { queries: [clean] };
  }

  // 4. Negative or modifier Indonesian phrase decomposition (e.g. "pantang X", "tidak X")
  const matchedPrefix = NEGATIVE_ID_PREFIXES.find((p) => lower.startsWith(p));
  if (matchedPrefix) {
    const rootPhrase = clean.slice(matchedPrefix.length).trim();
    if (rootPhrase.length >= 2) {
      const rootLower = rootPhrase.toLowerCase();
      if (ID_NATURAL_PHRASE_MAP[rootLower]) {
        const rootSpec = ID_NATURAL_PHRASE_MAP[rootLower];
        return {
          queries: rootSpec.queries,
          translatedQuery: `${rootSpec.displayLabel} (dari "${rootPhrase}")`,
        };
      }

      const [fullEn, rootEn] = await Promise.all([
        translateText(clean, 'id', 'en'),
        translateText(rootPhrase, 'id', 'en'),
      ]);

      const querySet: string[] = [];
      if (rootEn) {
        querySet.push(...expandAbstractEnglishToDaily(rootEn));
      }
      if (fullEn) {
        querySet.push(...expandAbstractEnglishToDaily(fullEn));
      }
      const uniqueQueries = Array.from(
        new Set(querySet.filter((q) => q.toLowerCase() !== lower))
      );

      if (uniqueQueries.length > 0) {
        return {
          queries: uniqueQueries.slice(0, 3),
          translatedQuery: uniqueQueries.slice(0, 2).join(' / '),
        };
      }
    }
  }

  // 5. General query: try direct Jisho first, fallback to natural ID -> EN if needed
  return { queries: [clean] };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Renren Archive Page Grammar Processor (Gemini Interactions API)
  app.post('/api/archive/process-page', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        code: 'MISSING_API_KEY',
        error:
          'GEMINI_API_KEY belum diatur di environment server (Settings > Secrets). Gunakan tombol "Proses Cepat Lokal (Template)" untuk pemrosesan instan tanpa API key.',
      });
      return;
    }

    const body = (req.body || {}) as {
      bookId?: string;
      bookTitle?: string;
      language?: 'id' | 'en' | 'ja';
      pageNumber?: number;
      rawText?: string;
    };

    const rawText = typeof body.rawText === 'string' ? body.rawText.trim() : '';
    const bookTitle =
      typeof body.bookTitle === 'string' && body.bookTitle.trim()
        ? body.bookTitle.trim()
        : 'Sumber Materi Renren Archive';
    const language =
      body.language === 'en' || body.language === 'ja' ? body.language : 'id';
    const pageNumber = Number(body.pageNumber) || 1;

    if (!rawText || rawText.length < 10) {
      res.status(400).json({
        ok: false,
        error: 'Tempel teks halaman minimal 10 karakter terlebih dahulu.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });

      const sourceLangName =
        language === 'en'
          ? 'Bahasa Inggris'
          : language === 'ja'
            ? 'Bahasa Jepang'
            : 'Bahasa Indonesia';

      const systemInstruction = `Anda adalah tutor tata bahasa Jepang (Bunpou) berbahasa Indonesia yang teliti.
Tugas Anda adalah memproses kutipan teks halaman dari buku "${bookTitle}" (bahasa sumber: ${sourceLangName}) menjadi catatan Bunpou terstruktur berbahasa Indonesia.

ATURAN WAJIB YANG TIDAK BOLEH DILANGGAR:
1. FOKUS BUNPOU SAJA: Fokus penuh pada pola tata bahasa (Bunpou), fungsi struktur kalimat, dan nuansa penggunaannya. JANGAN membahas daftar kotoba/kosakata terpisah kecuali sekadar membantu memahami pola tersebut.
2. TANPA KANJI SAMA SEKALI: Semua contoh kalimat Jepang (jpKana) dan bagian bahasa Jepang pada pattern WAJIB ditulis 100% dalam huruf Hiragana dan Katakana saja. JANGAN sertakan satu huruf Kanji pun di field jpKana atau pattern.
3. PARTIKEL DICETAK TEBAL: Di setiap field pattern dan contoh kalimat jpKana, bungkus SEMUA partikel dengan tanda **...** (misalnya: わたし **は** かいしゃいん です。 / ここ **で** ほん **を** よみます。).
4. PENJELASAN & TERJEMAHAN INDONESIA: Terjemahkan dan adaptasikan seluruh penjelasan dari sumber (${sourceLangName}) ke dalam Bahasa Indonesia yang jelas, rapi, dan alami, lengkap dengan catatan singkat fungsi tiap partikel pada kalimat contoh.`;

      const prompt = `Buku: ${bookTitle}
Halaman: ${pageNumber}
Bahasa Sumber: ${sourceLangName}

Teks halaman yang ditempel:
"""
${rawText.slice(0, 8000)}
"""

Ekstrak dan susun menjadi catatan Bunpou berbahasa Indonesia (tanpa Kanji di contoh kalimat, semua partikel dibungkus **...**).`;

      const responseSchema = {
        type: 'object',
        properties: {
          topicTitle: {
            type: 'string',
            description: 'Judul singkat topik Bunpou halaman ini dalam Bahasa Indonesia',
          },
          summaryId: {
            type: 'string',
            description: 'Ringkasan 1-2 kalimat fokus Bunpou pada halaman ini dalam Bahasa Indonesia',
          },
          grammarPoints: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                pattern: {
                  type: 'string',
                  description:
                    'Rumus pola Bunpou tanpa Kanji dengan partikel dibungkus **...**',
                },
                explanationId: {
                  type: 'string',
                  description:
                    'Penjelasan tata bahasa dan cara pakai dalam Bahasa Indonesia (boleh bold partikel **...**)',
                },
                examples: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      jpKana: {
                        type: 'string',
                        description:
                          'Contoh kalimat 100% Hiragana & Katakana (TANPA Kanji) dengan semua partikel dibungkus **...**',
                      },
                      meaningId: {
                        type: 'string',
                        description: 'Terjemahan alami Bahasa Indonesia',
                      },
                      particleNotes: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            particle: { type: 'string' },
                            role: {
                              type: 'string',
                              description: 'Penjelasan singkat fungsi partikel di kalimat ini dalam Bahasa Indonesia',
                            },
                          },
                          required: ['particle', 'role'],
                        },
                      },
                    },
                    required: ['jpKana', 'meaningId', 'particleNotes'],
                  },
                },
              },
              required: ['pattern', 'explanationId', 'examples'],
            },
          },
        },
        required: ['topicTitle', 'summaryId', 'grammarPoints'],
      };

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: systemInstruction,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: responseSchema,
        },
      });

      const rawOutput =
        typeof interaction.output_text === 'string'
          ? interaction.output_text.trim()
          : '';

      if (!rawOutput) {
        throw new Error('Respons model kosong. Silakan coba lagi.');
      }

      const parsed = JSON.parse(rawOutput);
      res.json({ ok: true, result: parsed });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Gagal memproses teks halaman menggunakan Gemini API.';
      res.status(502).json({
        ok: false,
        error: message,
      });
    }
  });

  // Jisho.org Hybrid Search API Proxy
  app.get('/api/jisho', async (req: Request, res: Response) => {
    const rawKeyword =
      typeof req.query.keyword === 'string' ? req.query.keyword.trim() : '';

    if (!rawKeyword || rawKeyword.length > 100) {
      res.status(400).json({
        ok: false,
        error: 'Kata kunci pencarian tidak valid.',
        entries: [],
      });
      return;
    }

    try {
      const resolved = await resolveNaturalJishoQueries(rawKeyword);
      let queriesToRun = resolved.queries;
      let translatedQuery = resolved.translatedQuery;

      const fetchAndMergeQueries = async (
        queries: string[]
      ): Promise<{ item: JishoRawItem; matchedQuery: string }[]> => {
        const resultsList = await Promise.all(
          queries.map((q) => fetchJishoWords(q).catch(() => [] as JishoRawItem[]))
        );
        const merged: { item: JishoRawItem; matchedQuery: string }[] = [];
        const seenKeys = new Set<string>();
        const maxPerQuery = queries.length > 1 ? 8 : 20;

        resultsList.forEach((items, qIdx) => {
          const matchedQuery = queries[qIdx] || '';
          for (const item of items.slice(0, maxPerQuery)) {
            const primary = item.japanese?.[0] || {};
            const key = `${primary.reading || ''}|${primary.word || ''}|${
              item.slug || ''
            }`;
            if (!seenKeys.has(key)) {
              seenKeys.add(key);
              merged.push({ item, matchedQuery });
            }
          }
        });
        return merged;
      };

      let rawItems = await fetchAndMergeQueries(queriesToRun);

      // If non-Japanese direct query returned empty, attempt natural id -> en translation + abstract-noun expansion
      if (
        rawItems.length === 0 &&
        !translatedQuery &&
        !containsJapanese(rawKeyword) &&
        /[a-zA-Z]/.test(rawKeyword)
      ) {
        const enQuery = await translateText(rawKeyword, 'id', 'en');
        if (enQuery && enQuery.toLowerCase() !== rawKeyword.toLowerCase()) {
          const expandedQueries = expandAbstractEnglishToDaily(enQuery).slice(
            0,
            3
          );
          const retryItems = await fetchAndMergeQueries(expandedQueries);
          if (retryItems.length > 0) {
            rawItems = retryItems;
            queriesToRun = expandedQueries;
            translatedQuery = expandedQueries.slice(0, 2).join(' / ');
          }
        }
      }

      const candidatePool = rawItems.slice(0, 20);

      // Map entries with everyday JLPT N5-N3 scoring
      const mappedRaw = candidatePool.map(({ item, matchedQuery }, index) => {
        const primaryJp = item.japanese?.[0] || {};
        const reading =
          primaryJp.reading || primaryJp.word || item.slug || rawKeyword;
        const kanji =
          primaryJp.word && primaryJp.word !== reading
            ? primaryJp.word
            : undefined;

        const topDefs = (item.senses || [])
          .slice(0, 2)
          .flatMap((s) => (s.english_definitions || []).slice(0, 2))
          .slice(0, 4);

        const firstSenseDef = (
          item.senses?.[0]?.english_definitions || []
        )
          .join(' ')
          .toLowerCase();
        const normalizedQuery = matchedQuery.trim().toLowerCase();
        const isPrimaryMatch =
          Boolean(normalizedQuery) &&
          (firstSenseDef.includes(normalizedQuery) ||
            ['akiramenai', 'akirameru', 'ganbaru', 'daijoubu'].includes(
              normalizedQuery
            ));

        const englishMeaning =
          topDefs.length > 0 ? topDefs.join('; ') : 'Tidak ada definisi';
        const firstDefForTranslate = topDefs.slice(0, 2).join(', ');
        const rawPos = item.senses?.[0]?.parts_of_speech || [];
        const partOfSpeech = mapJishoPosToIndonesian(rawPos);
        const jlptLevel = pickBestJlptLevel(item.jlpt);
        const isCommon = Boolean(item.is_common);
        const isJlptBasic = isBasicJlptLevel(jlptLevel);
        const everydayScore = computeEverydayScore(
          jlptLevel,
          isCommon,
          index,
          isPrimaryMatch
        );

        return {
          id: `jisho-${item.slug || reading}-${index}`,
          kana: reading,
          kanji,
          englishMeaning,
          firstDefForTranslate,
          partOfSpeech,
          jlptLevel,
          isCommon,
          isJlptBasic,
          everydayScore,
          originalIndex: index,
        };
      });

      // Default ranking puts JLPT N5-N3 & everyday common words at the top, taking top 12
      const prioritizedTop = [...mappedRaw]
        .sort((a, b) => b.everydayScore - a.everydayScore)
        .slice(0, 12);

      const entries = await Promise.all(
        prioritizedTop.map(async (item) => {
          const translatedId = item.firstDefForTranslate
            ? await translateText(item.firstDefForTranslate, 'en', 'id')
            : null;
          return {
            id: item.id,
            kana: item.kana,
            kanji: item.kanji,
            englishMeaning: item.englishMeaning,
            indonesianMeaning: translatedId || undefined,
            partOfSpeech: item.partOfSpeech,
            jlptLevel: item.jlptLevel,
            isCommon: item.isCommon,
            isJlptBasic: item.isJlptBasic,
            everydayScore: item.everydayScore,
            originalIndex: item.originalIndex,
          };
        })
      );

      // Include natural conjugated everyday hint if applicable (e.g. あきらめない for "pantang menyerah")
      if (resolved.conjugatedHint) {
        const hint = resolved.conjugatedHint;
        entries.unshift({
          id: `jisho-phrase-${hint.kana}`,
          kana: hint.kana,
          kanji: hint.kanji,
          englishMeaning: hint.englishMeaning,
          indonesianMeaning: hint.indonesianMeaning,
          partOfSpeech: hint.partOfSpeech,
          jlptLevel: hint.jlptLevel,
          isCommon: true,
          isJlptBasic: true,
          everydayScore: 760,
          originalIndex: -1,
        });
      }

      res.json({
        ok: true,
        keywordUsed: queriesToRun[0] || rawKeyword,
        translatedQuery,
        entries,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Gagal menghubungi Jisho.org';
      res.status(502).json({
        ok: false,
        error: message,
        entries: [],
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nihongo Note server listening on port ${PORT}`);
  });
}

startServer();
