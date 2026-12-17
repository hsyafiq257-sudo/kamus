import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Circle, PenTool, RotateCcw, Volume2 } from 'lucide-react';
import { KANJI_LIST } from '@/src/data/kanji';
import { KANJI_STROKES_MAP } from '@/src/data/kanjiStrokes';
import { KanjiItem, StudyProgressState } from '@/src/types/learning';
import { SpeechSpeed, speakJapanese } from '@/src/utils/speech';
import { getTodayDateKey } from '@/src/utils/storage';
import { SpeedControl } from './SpeedControl';
import { KanaGuidePanel } from './KanaGuidePanel';

export type KanjiSubTab = 'kanji' | 'kana';

interface KanjiViewProps {
  progress: StudyProgressState;
  dailyKanji: KanjiItem;
  onToggleKanjiMastered: (kanjiId: string, mastered: boolean) => void;
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
  activeSubTab?: KanjiSubTab;
  onChangeSubTab?: (tab: KanjiSubTab) => void;
}

function getPathStartPoint(d: string): { x: number; y: number } | null {
  const m = d.match(/M\s*([0-9.]+)\s+([0-9.]+)/i);
  if (!m) return null;
  return { x: Number(m[1]), y: Number(m[2]) };
}

export const KanjiView: React.FC<KanjiViewProps> = ({
  progress,
  dailyKanji,
  onToggleKanjiMastered,
  speechSpeed,
  onChangeSpeechSpeed,
  activeSubTab: controlledSubTab,
  onChangeSubTab,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<KanjiSubTab>('kanji');
  const [selectedKanjiId, setSelectedKanjiId] = useState<string>(dailyKanji.id);
  const [filter, setFilter] = useState<'all' | 'mastered' | 'unmastered'>('all');
  const [playingWord, setPlayingWord] = useState<string | null>(null);
  const [strokeStep, setStrokeStep] = useState<number>(0);

  const subTab = controlledSubTab ?? internalSubTab;
  const setSubTab = (next: KanjiSubTab) => {
    if (onChangeSubTab) {
      onChangeSubTab(next);
    } else {
      setInternalSubTab(next);
    }
  };

  const activeKanji =
    KANJI_LIST.find((k) => k.id === selectedKanjiId) || dailyKanji;

  const strokeSteps = KANJI_STROKES_MAP[activeKanji.id] || [];

  useEffect(() => {
    setStrokeStep(0);
  }, [activeKanji.id]);

  const safeStep = Math.min(strokeStep, Math.max(0, strokeSteps.length - 1));
  const currentStroke = strokeSteps[safeStep];
  const startPt = currentStroke ? getPathStartPoint(currentStroke.path) : null;

  const masteredSet = new Set(progress.masteredKanjiIds);
  const isActiveMastered = masteredSet.has(activeKanji.id);
  const isDailyKanji = activeKanji.id === dailyKanji.id;

  const todayKey = getTodayDateKey();
  const todayKanjiCount = progress.dailyHistory[todayKey]?.kanjiIds.length || 0;

  const filteredList = KANJI_LIST.filter((k) => {
    if (filter === 'mastered') return masteredSet.has(k.id);
    if (filter === 'unmastered') return !masteredSet.has(k.id);
    return true;
  });

  const handleSpeakCompound = (key: string, reading: string) => {
    setPlayingWord(key);
    speakJapanese(reading, speechSpeed, () => {
      setPlayingWord((prev) => (prev === key ? null : prev));
    });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation inside Kanji */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Sub-menu Kanji & Kana"
          className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'kanji'}
            onClick={() => setSubTab('kanji')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kanji'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Kanji N5 &amp; Cara Menulis
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'kana'}
            onClick={() => setSubTab('kana')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kana'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Hiragana &amp; Katakana
          </button>
        </div>
      </div>

      {subTab === 'kana' ? (
        <KanaGuidePanel
          speechSpeed={speechSpeed}
          onChangeSpeechSpeed={onChangeSpeechSpeed}
        />
      ) : (
        <div className="space-y-8">
          {/* Header Toolbar */}
      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Target Kanji Harian · {todayKanjiCount} / 1 Kanji Hari Ini
          </p>
          <h1 className="mt-0.5 text-xl font-semibold text-slate-900 dark:text-white">
            Kanji Dasar Minna no Nihongo I
          </h1>
        </div>
        <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
      </div>

      {/* Featured Kanji Card (Kanji Hari Ini / Selected Kanji) */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Giant Kanji Display */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-center">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
              {isDailyKanji ? 'Kanji Hari Ini' : 'Detail Kanji'} · Bab {activeKanji.chapter}
            </p>
            <div className="text-8xl sm:text-9xl font-jp font-semibold text-slate-900 dark:text-white leading-none select-none py-2">
              {activeKanji.character}
            </div>
            <p className="mt-4 text-sm font-mono-num text-slate-600 dark:text-slate-300">
              {activeKanji.strokes} coretan (stroke)
            </p>
          </div>

          {/* Right: Meaning, Readings, Compounds, Action */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Arti Kanji
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                  {activeKanji.meaning}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  onToggleKanjiMastered(activeKanji.id, !isActiveMastered)
                }
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActiveMastered
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100'
                }`}
              >
                {isActiveMastered ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Sudah Hafal
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" aria-hidden="true" />
                    Tandai Sudah Hafal
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Onyomi (Bacaan Tionghoa)
                </p>
                <p className="mt-1 text-lg font-jp font-medium text-slate-900 dark:text-white">
                  {activeKanji.onyomi}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Kunyomi (Bacaan Asli Jepang)
                </p>
                <p className="mt-1 text-lg font-jp font-medium text-slate-900 dark:text-white">
                  {activeKanji.kunyomi}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Contoh Gabungan Kosakata
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {activeKanji.compounds.map((comp, idx) => {
                  const key = `${activeKanji.id}-c-${idx}`;
                  const isPlaying = playingWord === key;
                  return (
                    <div
                      key={key}
                      className="py-2.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
                        <span className="text-lg font-jp font-semibold text-slate-900 dark:text-white">
                          {comp.word}
                        </span>
                        <span className="text-sm font-jp text-blue-600 dark:text-blue-400">
                          {comp.reading}
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          — {comp.meaning}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeakCompound(key, comp.reading)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isPlaying
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {isPlaying ? 'Memutar...' : 'Putar'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Cara Menulis (Urutan Coretan Langkah Demi Langkah) */}
        {strokeSteps.length > 0 && (
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PenTool className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Cara Menulis Kanji &ldquo;{activeKanji.character}&rdquo;
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ikuti urutan coretan langkah demi langkah dari titik biru
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Interactive Stroke Order Canvas */}
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-2 relative">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full"
                    role="img"
                    aria-label={`Panduan coretan langkah ${safeStep + 1} untuk Kanji ${activeKanji.character}`}
                  >
                    {/* Genkouyoushi 2x2 dashed guide grid */}
                    <line
                      x1="50"
                      y1="4"
                      x2="50"
                      y2="96"
                      className="stroke-slate-200 dark:stroke-slate-700"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="4"
                      y1="50"
                      x2="96"
                      y2="50"
                      className="stroke-slate-200 dark:stroke-slate-700"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />

                    {/* Upcoming strokes (faint outline) */}
                    {strokeSteps.map((st, idx) =>
                      idx > safeStep ? (
                        <path
                          key={`future-${idx}`}
                          d={st.path}
                          fill="none"
                          className="stroke-slate-200 dark:stroke-slate-700"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : null
                    )}

                    {/* Completed strokes */}
                    {strokeSteps.map((st, idx) =>
                      idx < safeStep ? (
                        <path
                          key={`done-${idx}`}
                          d={st.path}
                          fill="none"
                          className="stroke-slate-800 dark:stroke-slate-200"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : null
                    )}

                    {/* Active stroke highlighted in Cobalt Blue */}
                    {currentStroke && (
                      <path
                        d={currentStroke.path}
                        fill="none"
                        className="stroke-blue-600 dark:stroke-blue-400"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {/* Start-point marker for active stroke */}
                    {startPt && (
                      <circle
                        cx={startPt.x}
                        cy={startPt.y}
                        r="4.2"
                        className="fill-blue-600 dark:fill-blue-400 stroke-white dark:stroke-slate-900"
                        strokeWidth="1.5"
                      />
                    )}
                  </svg>
                </div>
                <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono-num">
                  Biru = coretan aktif · Titik = awal tarikan
                </p>
              </div>

              {/* Step Instructions & Stepper Navigation */}
              <div className="md:col-span-8 space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 font-mono-num">
                      Langkah {safeStep + 1} dari {strokeSteps.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStrokeStep(0)}
                      disabled={safeStep === 0}
                      className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      Ulangi
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                    {currentStroke?.direction}
                  </p>
                </div>

                {/* Clickable Step Numbers */}
                <div className="space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pilih urutan langkah:
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {strokeSteps.map((_, idx) => {
                      const isCurrent = idx === safeStep;
                      const isPassed = idx < safeStep;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setStrokeStep(idx)}
                          aria-label={`Langkah ${idx + 1}`}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-num font-medium border transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : isPassed
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-400'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sebelumnya / Berikutnya Controls */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={safeStep <= 0}
                    onClick={() => setStrokeStep((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={safeStep >= strokeSteps.length - 1}
                    onClick={() =>
                      setStrokeStep((prev) =>
                        Math.min(strokeSteps.length - 1, prev + 1)
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Berikutnya
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Kanji Bank Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Bank Kanji N5 ({progress.masteredKanjiIds.length} / {KANJI_LIST.length} Dihafal)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pilih karakter Kanji mana saja untuk melihat detail bacaan dan kosakatanya
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter daftar kanji"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Semua ({KANJI_LIST.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('unmastered')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filter === 'unmastered'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Belum Hafal
            </button>
            <button
              type="button"
              onClick={() => setFilter('mastered')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filter === 'mastered'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Sudah Hafal
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2.5">
          {filteredList.map((k) => {
            const isSelected = k.id === activeKanji.id;
            const isDone = masteredSet.has(k.id);
            const isToday = k.id === dailyKanji.id;
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => setSelectedKanjiId(k.id)}
                className={`p-3 rounded-xl border text-center transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : isDone
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-slate-900 dark:text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-blue-400'
                }`}
              >
                <span className="block text-2xl font-jp font-semibold">
                  {k.character}
                </span>
                <span
                  className={`block mt-1 text-[11px] truncate ${
                    isSelected
                      ? 'text-blue-100'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {isToday ? 'Hari ini' : k.meaning.split('/')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>
      </section>
        </div>
      )}
    </div>
  );
};
