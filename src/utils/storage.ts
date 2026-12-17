import {
  BookProgressRecord,
  CustomJikoshoukaiLine,
  CustomQuestionItem,
  KanjiItem,
  StudyProgressState,
  VocabItem,
} from '@/src/types/learning';
import { VOCABULARY_LIST } from '@/src/data/vocabulary';
import { KANJI_LIST } from '@/src/data/kanji';
import { ARCHIVE_BOOKS, DEFAULT_BOOK_ID } from '@/src/data/books';

const STORAGE_KEY = 'nihongo_note_progress_v1';
const THEME_KEY = 'nihongo_note_theme';

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDateKeyOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDefaultJikoshoukaiLines(): CustomJikoshoukaiLine[] {
  return [
    {
      id: 'jiko-1',
      label: 'Salam Pembuka',
      jpText: 'はじめまして。',
      jpKana: 'はじめまして。',
      meaning: 'Salam kenal.',
    },
    {
      id: 'jiko-2',
      label: 'Nama',
      jpText: '私 **は** ブディ **です**。',
      jpKana: 'わたし **は** ブディ **です**。',
      meaning: 'Saya adalah Budi.',
    },
    {
      id: 'jiko-3',
      label: 'Asal',
      jpText: 'インドネシア **から** 来**ました**。',
      jpKana: 'インドネシア **から** き**ました**。',
      meaning: 'Saya berasal dari Indonesia.',
    },
    {
      id: 'jiko-4',
      label: 'Pekerjaan',
      jpText: '会社員 **です**。',
      jpKana: 'かいしゃいん **です**。',
      meaning: 'Saya seorang karyawan perusahaan.',
    },
    {
      id: 'jiko-5',
      label: 'Hobi / Minat',
      jpText: '趣味 **は** 日本語 **の** 勉強 **です**。',
      jpKana: 'しゅみ **は** にほんご **の** べんきょう **です**。',
      meaning: 'Hobi saya adalah belajar bahasa Jepang.',
    },
    {
      id: 'jiko-6',
      label: 'Penutup',
      jpText: 'どうぞ よろしく お願いします。',
      jpKana: 'どうぞ よろしく おねがいします。',
      meaning: 'Mohon bantuannya / Senang berkenalan dengan Anda.',
    },
  ];
}

export function getDefaultCustomQuestions(): CustomQuestionItem[] {
  return [
    {
      id: 'q-default-1',
      questionJp: 'お名前 **は** 何 **ですか**。',
      questionKana: 'おなまえ **は** なん **ですか**。',
      meaning: 'Siapa nama Anda?',
      answerJp: '私 **は** ブディ **です**。',
      answerKana: 'わたし **は** ブディ **です**。',
      answerNote: 'Saya Budi. (Ganti nama sesuai profil Anda)',
      mastered: false,
      createdAt: '2026-01-01',
    },
    {
      id: 'q-default-2',
      questionJp: 'お国 **は** どちら **ですか**。',
      questionKana: 'おくに **は** どちら **ですか**。',
      meaning: 'Dari negara mana Anda berasal?',
      answerJp: 'インドネシア **から** 来**ました**。',
      answerKana: 'インドネシア **から** き**ました**。',
      answerNote: 'Saya datang dari Indonesia.',
      mastered: false,
      createdAt: '2026-01-01',
    },
    {
      id: 'q-default-3',
      questionJp: 'お仕事 **は** 何 **ですか**。',
      questionKana: 'おしごと **は** なん **ですか**。',
      meaning: 'Apa pekerjaan Anda?',
      answerJp: '会社員 **です**。',
      answerKana: 'かいしゃいん **です**。',
      answerNote: 'Saya karyawan perusahaan.',
      mastered: false,
      createdAt: '2026-01-01',
    },
  ];
}

export function getEmptyBookProgressRecord(): BookProgressRecord {
  return {
    activePage: 1,
    completedPages: [],
    completedChapters: [],
    savedNotes: [],
  };
}

export function getDefaultBookProgressMap(): Record<string, BookProgressRecord> {
  const map: Record<string, BookProgressRecord> = {};
  for (const book of ARCHIVE_BOOKS) {
    map[book.id] = getEmptyBookProgressRecord();
  }
  return map;
}

export function getBookProgressRecord(
  state: StudyProgressState,
  bookId: string
): BookProgressRecord {
  return state.bookProgress?.[bookId] || getEmptyBookProgressRecord();
}

export function getDefaultProgressState(): StudyProgressState {
  return {
    masteredVocabIds: [],
    learningVocabIds: [],
    masteredKanjiIds: [],
    learningKanjiIds: [],
    completedChapters: [],
    dailyHistory: {},
    vocabMasteredAt: {},
    kanjiMasteredAt: {},
    jikoshoukaiProfile: {
      name: '',
      origin: 'Indonesia',
      occupation: 'Karyawan',
      hobby: 'Belajar bahasa Jepang',
    },
    jikoshoukaiMode: 'auto',
    customJikoshoukaiLines: getDefaultJikoshoukaiLines(),
    customQuestions: getDefaultCustomQuestions(),
    activeBookId: DEFAULT_BOOK_ID,
    bookProgress: getDefaultBookProgressMap(),
  };
}

export function loadProgress(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgressState();
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    const defaults = getDefaultProgressState();

    const defaultBooks = getDefaultBookProgressMap();
    const parsedBooks = parsed.bookProgress || {};
    const mergedBookProgress: Record<string, BookProgressRecord> = {};

    for (const book of ARCHIVE_BOOKS) {
      const existing = parsedBooks[book.id];
      const clampedPage = existing?.activePage
        ? Math.min(Math.max(1, Number(existing.activePage) || 1), book.totalPages)
        : 1;
      mergedBookProgress[book.id] = {
        activePage: clampedPage,
        completedPages: Array.isArray(existing?.completedPages)
          ? existing.completedPages
          : [],
        completedChapters: Array.isArray(existing?.completedChapters)
          ? existing.completedChapters
          : [],
        savedNotes: Array.isArray(existing?.savedNotes)
          ? existing.savedNotes
          : [],
        lastStudiedAt: existing?.lastStudiedAt,
      };
    }

    // Preserve legacy Minna no Nihongo I (002) completedChapters seamlessly
    const legacyChapters = Array.isArray(parsed.completedChapters)
      ? parsed.completedChapters
      : [];
    const book002Chapters = mergedBookProgress[DEFAULT_BOOK_ID].completedChapters;
    const synced002Chapters = Array.from(
      new Set([...legacyChapters, ...book002Chapters])
    ).sort((a, b) => a - b);
    mergedBookProgress[DEFAULT_BOOK_ID].completedChapters = synced002Chapters;

    const validActiveBookId =
      typeof parsed.activeBookId === 'string' &&
      ARCHIVE_BOOKS.some((b) => b.id === parsed.activeBookId)
        ? parsed.activeBookId
        : DEFAULT_BOOK_ID;

    return {
      ...defaults,
      ...parsed,
      completedChapters: synced002Chapters,
      jikoshoukaiProfile: {
        ...defaults.jikoshoukaiProfile,
        ...(parsed.jikoshoukaiProfile || {}),
      },
      jikoshoukaiMode: parsed.jikoshoukaiMode === 'manual' ? 'manual' : 'auto',
      customJikoshoukaiLines:
        Array.isArray(parsed.customJikoshoukaiLines) &&
        parsed.customJikoshoukaiLines.length > 0
          ? parsed.customJikoshoukaiLines
          : defaults.customJikoshoukaiLines,
      customQuestions: Array.isArray(parsed.customQuestions)
        ? parsed.customQuestions
        : defaults.customQuestions,
      dailyHistory: parsed.dailyHistory || {},
      vocabMasteredAt: parsed.vocabMasteredAt || {},
      kanjiMasteredAt: parsed.kanjiMasteredAt || {},
      activeBookId: validActiveBookId,
      bookProgress: {
        ...defaultBooks,
        ...mergedBookProgress,
      },
    };
  } catch {
    return getDefaultProgressState();
  }
}

export function saveProgress(state: StudyProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function getSavedTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

/**
 * Deterministic day index from epoch days so daily selection rotates automatically every day
 */
function getEpochDayIndex(): number {
  const now = new Date();
  const localMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.floor(localMidnight / 86_400_000);
}

/**
 * Returns 10 vocabulary items for today.
 * Keeps items mastered today inside today's deck so the user sees their 10/10 completion,
 * and fills remaining slots from unmastered items starting at today's rotating offset.
 */
export function getDailyVocabularyDeck(state: StudyProgressState): VocabItem[] {
  const today = getTodayDateKey();
  const todayMasteredIds = state.dailyHistory[today]?.vocabIds || [];
  const todayMasteredSet = new Set(todayMasteredIds);
  const allMasteredSet = new Set(state.masteredVocabIds);

  const keptToday = VOCABULARY_LIST.filter((v) => todayMasteredSet.has(v.id));
  const unmastered = VOCABULARY_LIST.filter((v) => !allMasteredSet.has(v.id));

  const pool = unmastered.length > 0 ? unmastered : VOCABULARY_LIST;
  const startOffset = (getEpochDayIndex() * 10) % pool.length;

  const result: VocabItem[] = [...keptToday];
  const seen = new Set(result.map((v) => v.id));

  for (let i = 0; i < pool.length && result.length < 10; i++) {
    const candidate = pool[(startOffset + i) % pool.length];
    if (!seen.has(candidate.id)) {
      result.push(candidate);
      seen.add(candidate.id);
    }
  }

  // Fallback if fewer than 10 unmastered exist in total
  if (result.length < 10) {
    for (const v of VOCABULARY_LIST) {
      if (result.length >= 10) break;
      if (!seen.has(v.id)) {
        result.push(v);
        seen.add(v.id);
      }
    }
  }

  return result.slice(0, 10);
}

/**
 * Returns 1 Kanji for today.
 */
export function getDailyKanji(state: StudyProgressState): KanjiItem {
  const today = getTodayDateKey();
  const todayKanjiIds = state.dailyHistory[today]?.kanjiIds || [];
  if (todayKanjiIds.length > 0) {
    const found = KANJI_LIST.find((k) => k.id === todayKanjiIds[0]);
    if (found) return found;
  }

  const masteredSet = new Set(state.masteredKanjiIds);
  const unmastered = KANJI_LIST.filter((k) => !masteredSet.has(k.id));
  const pool = unmastered.length > 0 ? unmastered : KANJI_LIST;
  const idx = getEpochDayIndex() % pool.length;
  return pool[idx];
}

/**
 * Counts consecutive active study days up to today (or yesterday if user hasn't started today yet).
 */
export function calculateStudyStreak(state: StudyProgressState): number {
  const isDayActive = (dateKey: string): boolean => {
    const rec = state.dailyHistory[dateKey];
    if (!rec) return false;
    return rec.vocabIds.length > 0 || rec.kanjiIds.length > 0 || rec.chaptersStudied.length > 0;
  };

  let streak = 0;
  let offset = isDayActive(getTodayDateKey()) ? 0 : -1;

  while (true) {
    const key = getDateKeyOffset(offset);
    if (isDayActive(key)) {
      streak++;
      offset--;
    } else {
      break;
    }
  }

  return streak;
}
