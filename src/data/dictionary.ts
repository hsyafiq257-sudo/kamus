import {
  DictionaryEntry,
  DictionaryExample,
  VocabItem,
} from '@/src/types/learning';
import { VOCABULARY_LIST } from './vocabulary';
import {
  CURATED_DICTIONARY_EXAMPLES,
  EXTRA_N5_DICTIONARY_WORDS,
} from './extraDictionary';
import { buildRomajiSearchTerms, katakanaToHiragana } from '@/src/utils/romaji';
import {
  annotateJapaneseParticles,
  getParticleExplanations,
} from '@/src/utils/particles';

function toDictionaryExample(
  jpKana: string,
  meaning: string
): DictionaryExample {
  return {
    jpKana,
    meaning,
    particles: getParticleExplanations(jpKana),
  };
}

function buildFallbackContextualExamples(
  item: VocabItem
): { jpKana: string; meaning: string }[] {
  const { kana, meaning, partOfSpeech } = item;
  const cleanKana = kana.replace(/^～|～$/g, '').trim();
  const shortMeaning = meaning.split('/')[0].trim().toLowerCase();
  const list: { jpKana: string; meaning: string }[] = [];

  if (partOfSpeech.startsWith('Kata Kerja') && cleanKana.endsWith('ます')) {
    const stem = cleanKana.slice(0, -2);
    if (cleanKana === 'あります') {
      list.push(
        {
          jpKana: 'つくえ **の** うえ **に** ほん **が** あります。',
          meaning: 'Di atas meja ada buku.',
        },
        {
          jpKana: 'きょう **は** じかん **が** ありません。',
          meaning: 'Hari ini saya tidak ada waktu.',
        },
        {
          jpKana: 'えき **の** ちかく **に** ぎんこう **が** あります。',
          meaning: 'Di dekat stasiun ada bank.',
        }
      );
    } else if (cleanKana === 'います') {
      list.push(
        {
          jpKana: 'きょうしつ **に** せんせい **が** います。',
          meaning: 'Di ruang kelas ada guru.',
        },
        {
          jpKana: 'わたし **には** いもうと **が** ひとり います。',
          meaning: 'Saya memiliki satu orang adik perempuan.',
        },
        {
          jpKana: 'にわ **に** しろい ねこ **が** います。',
          meaning: 'Di halaman ada kucing putih.',
        }
      );
    } else {
      list.push(
        {
          jpKana: `きのう **は** ともだち **と** ${stem}ました。`,
          meaning: `Kemarin saya sudah ${shortMeaning} bersama teman.`,
        },
        {
          jpKana: `いっしょ **に** ${stem}ましょう **か**。`,
          meaning: `Bagaimana kalau kita ${shortMeaning} bersama?`,
        },
        {
          jpKana: `すみません、ここ **で** ${stem}ません **か**。`,
          meaning: `Permisi, maukah ${shortMeaning} di sini?`,
        }
      );
    }
  } else if (partOfSpeech === 'Kata Sifat -i') {
    const isIi = cleanKana === 'いい' || cleanKana === 'よい';
    const neg = isIi ? 'よくない' : `${cleanKana.slice(0, -1)}くない`;
    const past = isIi ? 'よかった' : `${cleanKana.slice(0, -1)}かった`;
    list.push(
      {
        jpKana: `これ **は** とても ${cleanKana} です **ね**。`,
        meaning: `Ini sangat ${shortMeaning} ya.`,
      },
      {
        jpKana: `きのう **の** もの **は** あまり ${neg} です。`,
        meaning: `Yang kemarin tidak terlalu ${shortMeaning}.`,
      },
      {
        jpKana: `せんしゅう **は** とても ${past} です **よ**。`,
        meaning: `Minggu lalu sangat ${shortMeaning} lho.`,
      }
    );
  } else if (partOfSpeech === 'Kata Sifat -na') {
    list.push(
      {
        jpKana: `ここ **は** とても ${cleanKana} です **ね**。`,
        meaning: `Tempat ini sangat ${shortMeaning} ya.`,
      },
      {
        jpKana: `わたし **は** ${cleanKana} **な** ところ **が** すき です。`,
        meaning: `Saya suka tempat yang ${shortMeaning}.`,
      },
      {
        jpKana: `きのう **は** あまり ${cleanKana} **じゃ** ありません でした。`,
        meaning: `Kemarin tidak begitu ${shortMeaning}.`,
      }
    );
  } else if (partOfSpeech === 'Kata Benda') {
    const lowerM = meaning.toLowerCase();
    if (
      /(stasiun|sekolah|universitas|rumah sakit|bank|kantor|toko|taman|perpustakaan|bandara|hotel|museum|kantin|kelas|kamar|restoran|negara|kota)/.test(
        lowerM
      )
    ) {
      list.push(
        {
          jpKana: `あした ${cleanKana} **へ** いきます。`,
          meaning: `Besok saya pergi ke ${shortMeaning}.`,
        },
        {
          jpKana: `${cleanKana} **は** えき **から** ちかい です。`,
          meaning: `${meaning.split('/')[0].trim()} dekat dari stasiun.`,
        },
        {
          jpKana: `${cleanKana} **で** ともだち **と** あいました。`,
          meaning: `Saya bertemu teman di ${shortMeaning}.`,
        }
      );
    } else if (
      /(kereta|bus|taksi|mobil|sepeda|pesawat|kapal|lift|eskalator)/.test(
        lowerM
      )
    ) {
      list.push(
        {
          jpKana: `まいにち ${cleanKana} **で** かいしゃ **へ** いきます。`,
          meaning: `Setiap hari saya pergi ke perusahaan naik ${shortMeaning}.`,
        },
        {
          jpKana: `えき **から** ${cleanKana} **に** のります。`,
          meaning: `Dari stasiun naik ${shortMeaning}.`,
        },
        {
          jpKana: `この ${cleanKana} **は** とても べんり です。`,
          meaning: `${meaning.split('/')[0].trim()} ini sangat praktis.`,
        }
      );
    } else if (
      /(guru|dosen|mahasiswa|dokter|karyawan|pegawai|peneliti|insinyur|ayah|ibu|kakak|adik|teman|keluarga|orang|anak)/.test(
        lowerM
      )
    ) {
      list.push(
        {
          jpKana: `あの ${cleanKana} **は** とても しんせつ です。`,
          meaning: `${meaning.split('/')[0].trim()} itu sangat ramah.`,
        },
        {
          jpKana: `きのう ${cleanKana} **と** いっしょ **に** はなしました。`,
          meaning: `Kemarin saya berbicara bersama ${shortMeaning}.`,
        },
        {
          jpKana: `あした ${cleanKana} **に** あいます。`,
          meaning: `Besok saya bertemu dengan ${shortMeaning}.`,
        }
      );
    } else {
      list.push(
        {
          jpKana: `これ **は** わたし **の** ${cleanKana} です。`,
          meaning: `Ini adalah ${shortMeaning} saya.`,
        },
        {
          jpKana: `あたらしい ${cleanKana} **が** ほしい です。`,
          meaning: `Saya ingin ${shortMeaning} yang baru.`,
        },
        {
          jpKana: `みせ **で** ${cleanKana} **を** みました。`,
          meaning: `Saya melihat ${shortMeaning} di toko.`,
        }
      );
    }
  } else if (partOfSpeech === 'Kata Tanya') {
    list.push(
      {
        jpKana: `すみません、${cleanKana} です **か**。`,
        meaning: `Permisi, ${shortMeaning}?`,
      },
      {
        jpKana: `ともだち **に** 「${cleanKana} です **か**」 **と** ききました。`,
        meaning: `Saya bertanya kepada teman "${shortMeaning}?".`,
      },
      {
        jpKana: `せんせい **に** ${cleanKana} **か** きいて みましょう。`,
        meaning: `Mari coba tanyakan kepada guru (${shortMeaning}).`,
      }
    );
  } else if (partOfSpeech === 'Kata Ganti' || partOfSpeech === 'Kata Tunjuk') {
    list.push(
      {
        jpKana: `${cleanKana} **は** にほんご **の** ほん です。`,
        meaning: `${meaning.split('/')[0].trim()} adalah buku bahasa Jepang.`,
      },
      {
        jpKana: `${cleanKana} **も** とても おもしろい です **よ**。`,
        meaning: `${meaning.split('/')[0].trim()} juga sangat menarik lho.`,
      },
      {
        jpKana: `${cleanKana} **を** みて ください。`,
        meaning: `Tolong lihat yang ini (${shortMeaning}).`,
      }
    );
  } else if (partOfSpeech === 'Kata Keterangan') {
    list.push(
      {
        jpKana: `${cleanKana} にほんご **を** べんきょうします。`,
        meaning: `Belajar bahasa Jepang (${shortMeaning}).`,
      },
      {
        jpKana: `${cleanKana} **は** うち **で** ほん **を** よみます。`,
        meaning: `Membaca buku di rumah (${shortMeaning}).`,
      },
      {
        jpKana: `ともだち **と** ${cleanKana} はなします。`,
        meaning: `Berbicara bersama teman (${shortMeaning}).`,
      }
    );
  } else if (partOfSpeech === 'Akhiran') {
    const suffixExample = cleanKana === 'さん'
      ? 'やまだ**さん** **は** かいしゃいん です。'
      : cleanKana === 'じん'
      ? 'わたし **は** インドネシア**じん** です。'
      : cleanKana === 'さい'
      ? 'おとうと **は** にじゅう**さい** です。'
      : cleanKana === 'じ'
      ? 'いま しち**じ** **に** なりました。'
      : cleanKana === 'ふん'
      ? 'えき **まで** じゅっ**ぷん** かかります。'
      : `これ **は** ${cleanKana} **を** つかいます。`;
    list.push(
      {
        jpKana: suffixExample,
        meaning: `Contoh penggunaan akhiran "${cleanKana}" (${shortMeaning}).`,
      },
      {
        jpKana: `にほんご **で** ${cleanKana} **は** よく つかいます **よ**。`,
        meaning: `Dalam bahasa Jepang, "${cleanKana}" sering digunakan lho.`,
      },
      {
        jpKana: `かいわ **の** なか **で** ${cleanKana} **を** おぼえましょう。`,
        meaning: `Mari hafalkan penggunaan "${cleanKana}" di dalam percakapan.`,
      }
    );
  } else {
    list.push(
      {
        jpKana: `かいわ **で** 「${cleanKana}」 **と** いいます。`,
        meaning: `Dalam percakapan diucapkan "${shortMeaning}".`,
      },
      {
        jpKana: `まいにち ${cleanKana} **を** おぼえて つかいます。`,
        meaning: `Setiap hari menghafal dan memakai ungkapan "${shortMeaning}".`,
      },
      {
        jpKana: `せんせい **に** 「${cleanKana}」 **と** あいさつしました。`,
        meaning: `Saya menyapa guru dengan "${shortMeaning}".`,
      }
    );
  }

  return list;
}

function buildVocabEntry(item: VocabItem): DictionaryEntry {
  const rawList: { jpKana: string; meaning: string }[] = [];
  const seenPlain = new Set<string>();

  const pushUnique = (jpKana: string, meaning: string) => {
    const plain = jpKana.replace(/\*\*/g, '').replace(/\s+/g, '');
    if (!plain || seenPlain.has(plain)) return;
    seenPlain.add(plain);
    rawList.push({ jpKana, meaning });
  };

  // 1. Add curated multi-variations first if available
  const curated = CURATED_DICTIONARY_EXAMPLES[item.kana];
  if (curated) {
    for (const ex of curated) {
      pushUnique(ex.jpKana, ex.meaning);
    }
  }

  // 2. Add original Minna no Nihongo example with safe particle annotation
  const annotatedOriginal = annotateJapaneseParticles(
    item.exampleKana,
    item.kana
  );
  pushUnique(annotatedOriginal, item.exampleMeaning);

  // 3. Ensure at least 3 distinct contextual variations
  if (rawList.length < 3) {
    for (const ex of buildFallbackContextualExamples(item)) {
      if (rawList.length >= 4) break;
      pushUnique(ex.jpKana, ex.meaning);
    }
  }

  return {
    id: item.id,
    kana: item.kana,
    kanji: item.kanji,
    meaning: item.meaning,
    partOfSpeech: item.partOfSpeech,
    chapter: item.chapter,
    sourceLabel: `Minna no Nihongo · Bab ${item.chapter}`,
    examples: rawList.map((ex) => toDictionaryExample(ex.jpKana, ex.meaning)),
    romajiTerms: buildRomajiSearchTerms(item.kana, item.partOfSpeech),
  };
}

function buildExtraEntries(): DictionaryEntry[] {
  return EXTRA_N5_DICTIONARY_WORDS.map((item) => ({
    id: item.id,
    kana: item.kana,
    kanji: item.kanji,
    meaning: item.meaning,
    partOfSpeech: item.partOfSpeech,
    sourceLabel: 'Kosakata Dasar N5',
    examples: item.examples.map((ex) =>
      toDictionaryExample(ex.jpKana, ex.meaning)
    ),
    romajiTerms: buildRomajiSearchTerms(item.kana, item.partOfSpeech),
    searchAliases: item.searchAliases,
  }));
}

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [
  ...VOCABULARY_LIST.map(buildVocabEntry),
  ...buildExtraEntries(),
];

export type DictionaryPosFilter =
  | 'all'
  | 'noun'
  | 'verb'
  | 'adj'
  | 'other';

export function matchesPosFilter(
  partOfSpeech: string,
  filter: DictionaryPosFilter
): boolean {
  if (filter === 'all') return true;
  if (filter === 'noun') return partOfSpeech === 'Kata Benda';
  if (filter === 'verb') return partOfSpeech.startsWith('Kata Kerja');
  if (filter === 'adj') return partOfSpeech.startsWith('Kata Sifat');
  return (
    partOfSpeech !== 'Kata Benda' &&
    !partOfSpeech.startsWith('Kata Kerja') &&
    !partOfSpeech.startsWith('Kata Sifat')
  );
}

export function searchDictionary(
  rawQuery: string,
  posFilter: DictionaryPosFilter = 'all'
): DictionaryEntry[] {
  const query = rawQuery.trim().toLowerCase();
  const baseList = DICTIONARY_ENTRIES.filter((entry) =>
    matchesPosFilter(entry.partOfSpeech, posFilter)
  );

  if (!query) return baseList;

  const hiraQuery = katakanaToHiragana(query).replace(/\s+/g, '');
  const compactQuery = query.replace(/\s+/g, '');

  const scored: { entry: DictionaryEntry; score: number }[] = [];

  for (const entry of baseList) {
    const meaningLower = entry.meaning.toLowerCase();
    const kanaHira = katakanaToHiragana(entry.kana).replace(/\s+/g, '');
    const kanaRaw = entry.kana.toLowerCase().replace(/\s+/g, '');
    const kanji = (entry.kanji || '').toLowerCase();
    const meaningParts = meaningLower
      .split(/[\/,;()]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    let score = 0;

    // Exact matches get highest priority
    if (
      kanaHira === hiraQuery ||
      kanaRaw === compactQuery ||
      kanji === compactQuery ||
      entry.romajiTerms.some((r) => r === compactQuery) ||
      meaningParts.some((m) => m === query)
    ) {
      score = 100;
    } else if (
      kanaHira.startsWith(hiraQuery) ||
      entry.romajiTerms.some((r) => r.startsWith(compactQuery)) ||
      meaningParts.some((m) => m.startsWith(query))
    ) {
      score = 70;
    } else if (
      kanaHira.includes(hiraQuery) ||
      kanaRaw.includes(compactQuery) ||
      (kanji && kanji.includes(compactQuery)) ||
      entry.romajiTerms.some((r) => r.includes(compactQuery)) ||
      meaningLower.includes(query) ||
      (entry.searchAliases &&
        entry.searchAliases.some((a) => a.toLowerCase().includes(query)))
    ) {
      score = 40;
    }

    if (score > 0) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.entry.kana.length - b.entry.kana.length;
  });

  return scored.map((s) => s.entry);
}
