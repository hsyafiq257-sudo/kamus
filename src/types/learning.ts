export interface GrammarExample {
  /** Strictly Hiragana & Katakana with **particle** markers for bold rendering */
  jpKana: string;
  meaning: string;
}

export interface GrammarPoint {
  id: string;
  /** Pattern formula with **particle** markers */
  pattern: string;
  explanation: string;
  examples: GrammarExample[];
}

export interface KaiwaLine {
  speaker: string;
  jpKana: string;
  meaning: string;
}

export interface ChapterData {
  chapter: number;
  title: string;
  topic: string;
  grammar: GrammarPoint[];
  kaiwaTitle: string;
  kaiwaLines: KaiwaLine[];
}

export interface VocabItem {
  id: string;
  chapter: number;
  kana: string;
  kanji?: string;
  meaning: string;
  partOfSpeech: string;
  exampleKana: string;
  exampleMeaning: string;
}

export interface KanjiCompound {
  word: string;
  reading: string;
  meaning: string;
}

export interface KanjiStrokeStep {
  path: string;
  direction: string;
}

export interface KanjiItem {
  id: string;
  character: string;
  meaning: string;
  onyomi: string;
  kunyomi: string;
  strokes: number;
  chapter: number;
  compounds: KanjiCompound[];
  strokeOrder?: KanjiStrokeStep[];
}

export interface DailyProgressRecord {
  date: string; // YYYY-MM-DD
  vocabIds: string[];
  kanjiIds: string[];
  chaptersStudied: number[];
}

export interface CustomJikoshoukaiLine {
  id: string;
  label: string;
  jpText: string;
  jpKana: string;
  meaning: string;
}

export interface CustomQuestionItem {
  id: string;
  questionJp: string;
  questionKana: string;
  meaning: string;
  answerJp: string;
  answerKana: string;
  answerNote: string;
  mastered: boolean;
  createdAt: string;
}

export interface StudyProgressState {
  masteredVocabIds: string[];
  learningVocabIds: string[]; // marked "Belum Hafal" explicitly
  masteredKanjiIds: string[];
  learningKanjiIds: string[];
  completedChapters: number[];
  dailyHistory: Record<string, DailyProgressRecord>;
  vocabMasteredAt: Record<string, string>; // id -> YYYY-MM-DD
  kanjiMasteredAt: Record<string, string>; // id -> YYYY-MM-DD
  jikoshoukaiProfile: {
    name: string;
    origin: string;
    occupation: string;
    hobby: string;
  };
  jikoshoukaiMode: 'auto' | 'manual';
  customJikoshoukaiLines: CustomJikoshoukaiLine[];
  customQuestions: CustomQuestionItem[];
}

export interface DictionaryParticleNote {
  particle: string;
  role: string;
}

export interface DictionaryExample {
  /** Strictly Hiragana & Katakana (no Kanji) with **particle** markers */
  jpKana: string;
  meaning: string;
  particles: DictionaryParticleNote[];
}

export interface DictionaryEntry {
  id: string;
  kana: string;
  kanji?: string;
  meaning: string;
  partOfSpeech: string;
  chapter?: number; // undefined for extra N5 dictionary entries
  sourceLabel: string;
  examples: DictionaryExample[];
  romajiTerms: string[];
  searchAliases?: string[];
}

export interface OnlineDictionaryEntry {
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
  examples: DictionaryExample[];
}



