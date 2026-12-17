import { useEffect, useMemo, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  CustomJikoshoukaiLine,
  CustomQuestionItem,
  StudyProgressState,
} from '@/src/types/learning';
import { DEFAULT_BOOK_ID, getBookById } from '@/src/data/books';
import {
  getBookProgressRecord,
  getDailyKanji,
  getDefaultJikoshoukaiLines,
  getDefaultProgressState,
  getSavedTheme,
  getTodayDateKey,
  loadProgress,
  saveProgress,
  saveTheme,
} from '@/src/utils/storage';
import { SpeechSpeed, isSpeechSupported, stopSpeech } from '@/src/utils/speech';
import { AppSection, DashboardView } from '@/src/components/DashboardView';
import { BunpouSubTab, BunpouView } from '@/src/components/BunpouView';
import { KaiwaView } from '@/src/components/KaiwaView';
import { FlashcardView } from '@/src/components/FlashcardView';
import { KanjiSubTab, KanjiView } from '@/src/components/KanjiView';
import { KamusView } from '@/src/components/KamusView';

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'dashboard', label: 'Ringkasan' },
  { id: 'bunpou', label: 'Bunpou' },
  { id: 'kaiwa', label: 'Kaiwa & Bicara' },
  { id: 'flashcard', label: 'Flashcard' },
  { id: 'kanji', label: 'Kanji' },
  { id: 'kamus', label: 'Kamus' },
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getSavedTheme());
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  const [bunpouSubTab, setBunpouSubTab] = useState<BunpouSubTab>('bab');
  const [kanjiSubTab, setKanjiSubTab] = useState<KanjiSubTab>('kanji');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [speechSpeed, setSpeechSpeed] = useState<SpeechSpeed>(1.0);
  const [progress, setProgress] = useState<StudyProgressState>(() =>
    loadProgress()
  );

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Persist progress whenever it changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Warm up speech synthesis voice list
  useEffect(() => {
    if (isSpeechSupported()) {
      window.speechSynthesis.getVoices();
    }
    return () => stopSpeech();
  }, []);

  const dailyKanji = useMemo(() => getDailyKanji(progress), [progress]);

  const handleNavigate = (
    section: AppSection,
    chapter?: number,
    subTab?: 'bab' | 'konjugasi' | 'kanji' | 'kana'
  ) => {
    stopSpeech();
    if (chapter !== undefined) {
      setSelectedChapter(chapter);
    }
    if (section === 'bunpou') {
      setBunpouSubTab(subTab === 'konjugasi' ? 'konjugasi' : 'bab');
    } else if (section === 'kanji') {
      setKanjiSubTab(subTab === 'kana' ? 'kana' : 'kanji');
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleChapterComplete = (chapter: number) => {
    const today = getTodayDateKey();
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapter);
      const completedChapters = exists
        ? prev.completedChapters.filter((c) => c !== chapter)
        : [...prev.completedChapters, chapter].sort((a, b) => a - b);

      const prevToday = prev.dailyHistory[today] || {
        date: today,
        vocabIds: [],
        kanjiIds: [],
        chaptersStudied: [],
      };

      const chaptersStudied = exists
        ? prevToday.chaptersStudied.filter((c) => c !== chapter)
        : Array.from(new Set([...prevToday.chaptersStudied, chapter]));

      const prev002 = getBookProgressRecord(prev, DEFAULT_BOOK_ID);

      return {
        ...prev,
        completedChapters,
        bookProgress: {
          ...prev.bookProgress,
          [DEFAULT_BOOK_ID]: {
            ...prev002,
            completedChapters,
            lastStudiedAt: new Date().toISOString(),
          },
        },
        dailyHistory: {
          ...prev.dailyHistory,
          [today]: {
            ...prevToday,
            chaptersStudied,
          },
        },
      };
    });
  };

  const handleSelectBook = (bookId: string) => {
    const valid = getBookById(bookId);
    setProgress((prev) => ({
      ...prev,
      activeBookId: valid.id,
    }));
  };

  const handleToggleBookUnitComplete = (bookId: string, unitNumber: number) => {
    if (bookId === DEFAULT_BOOK_ID) {
      handleToggleChapterComplete(unitNumber);
      return;
    }
    const book = getBookById(bookId);
    setProgress((prev) => {
      const cur = getBookProgressRecord(prev, book.id);
      const exists = cur.completedChapters.includes(unitNumber);
      const completedChapters = exists
        ? cur.completedChapters.filter((u) => u !== unitNumber)
        : [...cur.completedChapters, unitNumber].sort((a, b) => a - b);

      return {
        ...prev,
        bookProgress: {
          ...prev.bookProgress,
          [book.id]: {
            ...cur,
            completedChapters,
            lastStudiedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleMarkVocabStatus = (vocabId: string, mastered: boolean) => {
    const today = getTodayDateKey();
    setProgress((prev) => {
      const prevToday = prev.dailyHistory[today] || {
        date: today,
        vocabIds: [],
        kanjiIds: [],
        chaptersStudied: [],
      };

      if (mastered) {
        const masteredVocabIds = Array.from(
          new Set([...prev.masteredVocabIds, vocabId])
        );
        const learningVocabIds = prev.learningVocabIds.filter(
          (id) => id !== vocabId
        );
        const vocabIds = Array.from(new Set([...prevToday.vocabIds, vocabId]));

        return {
          ...prev,
          masteredVocabIds,
          learningVocabIds,
          vocabMasteredAt: {
            ...prev.vocabMasteredAt,
            [vocabId]: prev.vocabMasteredAt[vocabId] || today,
          },
          dailyHistory: {
            ...prev.dailyHistory,
            [today]: {
              ...prevToday,
              vocabIds,
            },
          },
        };
      } else {
        const masteredVocabIds = prev.masteredVocabIds.filter(
          (id) => id !== vocabId
        );
        const learningVocabIds = Array.from(
          new Set([...prev.learningVocabIds, vocabId])
        );
        const vocabIds = prevToday.vocabIds.filter((id) => id !== vocabId);
        const nextVocabMasteredAt = { ...prev.vocabMasteredAt };
        delete nextVocabMasteredAt[vocabId];

        return {
          ...prev,
          masteredVocabIds,
          learningVocabIds,
          vocabMasteredAt: nextVocabMasteredAt,
          dailyHistory: {
            ...prev.dailyHistory,
            [today]: {
              ...prevToday,
              vocabIds,
            },
          },
        };
      }
    });
  };

  const handleToggleKanjiMastered = (kanjiId: string, mastered: boolean) => {
    const today = getTodayDateKey();
    setProgress((prev) => {
      const prevToday = prev.dailyHistory[today] || {
        date: today,
        vocabIds: [],
        kanjiIds: [],
        chaptersStudied: [],
      };

      if (mastered) {
        const masteredKanjiIds = Array.from(
          new Set([...prev.masteredKanjiIds, kanjiId])
        );
        const kanjiIds = Array.from(new Set([...prevToday.kanjiIds, kanjiId]));

        return {
          ...prev,
          masteredKanjiIds,
          kanjiMasteredAt: {
            ...prev.kanjiMasteredAt,
            [kanjiId]: prev.kanjiMasteredAt[kanjiId] || today,
          },
          dailyHistory: {
            ...prev.dailyHistory,
            [today]: {
              ...prevToday,
              kanjiIds,
            },
          },
        };
      } else {
        const masteredKanjiIds = prev.masteredKanjiIds.filter(
          (id) => id !== kanjiId
        );
        const kanjiIds = prevToday.kanjiIds.filter((id) => id !== kanjiId);
        const nextKanjiMasteredAt = { ...prev.kanjiMasteredAt };
        delete nextKanjiMasteredAt[kanjiId];

        return {
          ...prev,
          masteredKanjiIds,
          kanjiMasteredAt: nextKanjiMasteredAt,
          dailyHistory: {
            ...prev.dailyHistory,
            [today]: {
              ...prevToday,
              kanjiIds,
            },
          },
        };
      }
    });
  };

  const handleUpdateProfile = (
    jikoshoukaiProfile: StudyProgressState['jikoshoukaiProfile']
  ) => {
    setProgress((prev) => ({
      ...prev,
      jikoshoukaiProfile,
    }));
  };

  const handleChangeJikoshoukaiMode = (jikoshoukaiMode: 'auto' | 'manual') => {
    setProgress((prev) => ({
      ...prev,
      jikoshoukaiMode,
    }));
  };

  const handleUpdateCustomJikoshoukaiLines = (
    customJikoshoukaiLines: CustomJikoshoukaiLine[]
  ) => {
    setProgress((prev) => ({
      ...prev,
      customJikoshoukaiLines,
    }));
  };

  const handleResetJikoshoukaiTemplate = () => {
    setProgress((prev) => ({
      ...prev,
      customJikoshoukaiLines: getDefaultJikoshoukaiLines(),
    }));
  };

  const handleUpdateCustomQuestions = (
    customQuestions: CustomQuestionItem[]
  ) => {
    setProgress((prev) => ({
      ...prev,
      customQuestions,
    }));
  };

  const handleResetProgress = () => {
    const fresh = getDefaultProgressState();
    setProgress(fresh);
    saveProgress(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single line, no descriptor/badge) */}
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Nihongo Note
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                    active
                      ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                      : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Light/Dark Mode toggle) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
              }
              aria-label={
                theme === 'light' ? 'Aktifkan Dark Mode' : 'Aktifkan Light Mode'
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  Dark Mode
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  Light Mode
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Strip (non-sticky so sticky cap is 0%) */}
        <nav
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-2 flex items-center gap-2 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        {activeSection === 'dashboard' && (
          <DashboardView
            progress={progress}
            dailyKanji={dailyKanji}
            onNavigate={handleNavigate}
            onSelectBook={handleSelectBook}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'bunpou' && (
          <BunpouView
            selectedChapter={selectedChapter}
            onSelectChapter={setSelectedChapter}
            progress={progress}
            onToggleChapterComplete={handleToggleChapterComplete}
            speechSpeed={speechSpeed}
            onChangeSpeechSpeed={setSpeechSpeed}
            onGoToKaiwa={(ch) => handleNavigate('kaiwa', ch)}
            activeSubTab={bunpouSubTab}
            onChangeSubTab={setBunpouSubTab}
            onToggleBookUnitComplete={handleToggleBookUnitComplete}
          />
        )}

        {activeSection === 'kaiwa' && (
          <KaiwaView
            selectedChapter={selectedChapter}
            onSelectChapter={setSelectedChapter}
            speechSpeed={speechSpeed}
            onChangeSpeechSpeed={setSpeechSpeed}
            profile={progress.jikoshoukaiProfile}
            onUpdateProfile={handleUpdateProfile}
            jikoshoukaiMode={progress.jikoshoukaiMode}
            onChangeJikoshoukaiMode={handleChangeJikoshoukaiMode}
            customJikoshoukaiLines={progress.customJikoshoukaiLines}
            onUpdateCustomJikoshoukaiLines={handleUpdateCustomJikoshoukaiLines}
            onResetJikoshoukaiTemplate={handleResetJikoshoukaiTemplate}
            customQuestions={progress.customQuestions}
            onUpdateCustomQuestions={handleUpdateCustomQuestions}
          />
        )}

        {activeSection === 'flashcard' && (
          <FlashcardView
            progress={progress}
            onMarkVocabStatus={handleMarkVocabStatus}
            speechSpeed={speechSpeed}
            onChangeSpeechSpeed={setSpeechSpeed}
          />
        )}

        {activeSection === 'kanji' && (
          <KanjiView
            progress={progress}
            dailyKanji={dailyKanji}
            onToggleKanjiMastered={handleToggleKanjiMastered}
            speechSpeed={speechSpeed}
            onChangeSpeechSpeed={setSpeechSpeed}
            activeSubTab={kanjiSubTab}
            onChangeSubTab={setKanjiSubTab}
          />
        )}

        {activeSection === 'kamus' && (
          <KamusView
            speechSpeed={speechSpeed}
            onChangeSpeechSpeed={setSpeechSpeed}
          />
        )}
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-5 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Nihongo Note · Referensi Silabus Minna no Nihongo I (Bab 1–25)</span>
          <span>Audio pelafalan menggunakan Web Speech API (ja-JP) · Data tersimpan di browser</span>
        </div>
      </footer>
    </div>
  );
}
