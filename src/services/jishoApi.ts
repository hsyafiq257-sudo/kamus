import {
  DictionaryExample,
  OnlineDictionaryEntry,
} from '@/src/types/learning';
import { getParticleExplanations } from '@/src/utils/particles';

interface JishoApiResponse {
  ok: boolean;
  keywordUsed?: string;
  translatedQuery?: string;
  error?: string;
  entries: {
    id: string;
    kana: string;
    kanji?: string;
    englishMeaning: string;
    indonesianMeaning?: string;
    partOfSpeech: string;
    jlptLevel?: string;
    isCommon: boolean;
    isJlptBasic?: boolean;
    everydayScore?: number;
    originalIndex?: number;
  }[];
}

export interface OnlineSearchResult {
  entries: OnlineDictionaryEntry[];
  keywordUsed: string;
  translatedQuery?: string;
}

function isPureKana(text: string): boolean {
  return /^[\u3040-\u309f\u30a0-\u30ffー・\s]+$/.test(text);
}

/**
 * Generates simple Hiragana/Katakana contextual sentences (without Kanji)
 * and particle breakdowns for any online Jisho vocabulary entry.
 */
function buildOnlineExamples(
  kana: string,
  shortMeaning: string,
  partOfSpeech: string
): DictionaryExample[] {
  const cleanKana = kana.trim();
  const displayWord = isPureKana(cleanKana) ? cleanKana : cleanKana;
  const label = shortMeaning.toLowerCase();

  const raw: { jpKana: string; meaning: string }[] = [];

  if (partOfSpeech.startsWith('Kata Kerja')) {
    raw.push(
      {
        jpKana: `わたし **は** まいにち ${displayWord} こと **が** すき です。`,
        meaning: `Saya suka melakukan aktivitas "${label}" setiap hari.`,
      },
      {
        jpKana: `これから いっしょ **に** ${displayWord} つもり です。`,
        meaning: `Setelah ini saya berencana untuk "${label}" bersama.`,
      },
      {
        jpKana: `にほんご **で** ${displayWord} ことば **を** おぼえました。`,
        meaning: `Saya sudah menghafal kata kerja "${label}" dalam bahasa Jepang.`,
      }
    );
  } else if (partOfSpeech === 'Kata Sifat -i') {
    raw.push(
      {
        jpKana: `これ **は** とても ${displayWord} です **ね**。`,
        meaning: `Ini sangat "${label}" ya.`,
      },
      {
        jpKana: `わたし **は** ${displayWord} もの **が** すき です。`,
        meaning: `Saya menyukai hal yang "${label}".`,
      },
      {
        jpKana: `きょう **は** きのう **より** ${displayWord} です **よ**。`,
        meaning: `Hari ini lebih "${label}" daripada kemarin lho.`,
      }
    );
  } else if (partOfSpeech === 'Kata Sifat -na') {
    raw.push(
      {
        jpKana: `ここ **は** とても ${displayWord} です **ね**。`,
        meaning: `Di sini sangat "${label}" ya.`,
      },
      {
        jpKana: `わたし **は** ${displayWord} **な** ひと **と** はなしました。`,
        meaning: `Saya berbicara dengan orang yang "${label}".`,
      },
      {
        jpKana: `この まち **は** ${displayWord} です **から**、すき です。`,
        meaning: `Karena kota ini "${label}", saya menyukainya.`,
      }
    );
  } else if (partOfSpeech.startsWith('Ungkapan')) {
    raw.push(
      {
        jpKana: `どんな とき **も** ${displayWord} きもち **が** たいせつ です。`,
        meaning: `Dalam situasi apa pun, sikap "${label}" itu penting.`,
      },
      {
        jpKana: `わたし **は** さいご **まで** ${displayWord} **と** きめました。`,
        meaning: `Saya memutuskan untuk "${label}" sampai akhir.`,
      },
      {
        jpKana: `ともだち **に** ${displayWord} よう **に** つたえました。`,
        meaning: `Saya berpesan kepada teman agar tetap "${label}".`,
      }
    );
  } else if (partOfSpeech === 'Kata Keterangan') {
    raw.push(
      {
        jpKana: `いつも ${displayWord} にほんご **を** べんきょうします。`,
        meaning: `Selalu belajar bahasa Jepang (${label}).`,
      },
      {
        jpKana: `ともだち **と** ${displayWord} はなしました。`,
        meaning: `Berbicara bersama teman (${label}).`,
      }
    );
  } else {
    raw.push(
      {
        jpKana: `これ **は** ${displayWord} です。`,
        meaning: `Ini adalah ${label}.`,
      },
      {
        jpKana: `あそこ **に** ${displayWord} **が** あります。`,
        meaning: `Di sana terdapat ${label}.`,
      },
      {
        jpKana: `きのう ${displayWord} **に** ついて しらべました。`,
        meaning: `Kemarin saya mencari tahu tentang ${label}.`,
      }
    );
  }

  return raw.map((item) => ({
    jpKana: item.jpKana,
    meaning: item.meaning,
    particles: getParticleExplanations(item.jpKana),
  }));
}

export async function searchJishoOnline(
  keyword: string,
  signal?: AbortSignal
): Promise<OnlineSearchResult> {
  const clean = keyword.trim();
  if (!clean) {
    return { entries: [], keywordUsed: '' };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('OFFLINE');
  }

  const response = await fetch(
    `/api/jisho?keyword=${encodeURIComponent(clean)}`,
    { signal }
  );

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('RATE_LIMIT');
    }
    throw new Error('UPSTREAM_ERROR');
  }

  const payload = (await response.json()) as JishoApiResponse;
  if (!payload.ok) {
    throw new Error(payload.error || 'UPSTREAM_ERROR');
  }

  const mapped: OnlineDictionaryEntry[] = (payload.entries || []).map((raw) => {
    const shortMeaning =
      raw.indonesianMeaning ||
      raw.englishMeaning.split(';')[0].trim() ||
      raw.kana;
    return {
      ...raw,
      examples: buildOnlineExamples(raw.kana, shortMeaning, raw.partOfSpeech),
    };
  });

  return {
    entries: mapped,
    keywordUsed: payload.keywordUsed || clean,
    translatedQuery: payload.translatedQuery,
  };
}
