import React, { useState } from 'react';
import { CheckCircle2, Circle, MessageSquare, Volume2 } from 'lucide-react';
import { ALL_CHAPTERS } from '@/src/data/chapters';
import { getVocabCountByChapter } from '@/src/data/vocabulary';
import { StudyProgressState } from '@/src/types/learning';
import { SpeechSpeed, speakJapanese } from '@/src/utils/speech';
import { renderBoldParticles } from '@/src/utils/text';
import { SpeedControl } from './SpeedControl';
import { ConjugationPanel } from './ConjugationPanel';

export type BunpouSubTab = 'bab' | 'konjugasi';

interface BunpouViewProps {
  selectedChapter: number;
  onSelectChapter: (chapter: number) => void;
  progress: StudyProgressState;
  onToggleChapterComplete: (chapter: number) => void;
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
  onGoToKaiwa: (chapter: number) => void;
  activeSubTab?: BunpouSubTab;
  onChangeSubTab?: (tab: BunpouSubTab) => void;
}

export const BunpouView: React.FC<BunpouViewProps> = ({
  selectedChapter,
  onSelectChapter,
  progress,
  onToggleChapterComplete,
  speechSpeed,
  onChangeSpeechSpeed,
  onGoToKaiwa,
  activeSubTab: controlledSubTab,
  onChangeSubTab,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<BunpouSubTab>('bab');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const subTab = controlledSubTab ?? internalSubTab;
  const setSubTab = (next: BunpouSubTab) => {
    if (onChangeSubTab) {
      onChangeSubTab(next);
    } else {
      setInternalSubTab(next);
    }
  };

  const chapterData =
    ALL_CHAPTERS.find((c) => c.chapter === selectedChapter) || ALL_CHAPTERS[0];
  const isCompleted = progress.completedChapters.includes(chapterData.chapter);

  const handleSpeak = (id: string, text: string) => {
    setPlayingId(id);
    speakJapanese(text, speechSpeed, () => {
      setPlayingId((prev) => (prev === id ? null : prev));
    });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation inside Bunpou */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Sub-menu Bunpou"
          className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'bab'}
            onClick={() => setSubTab('bab')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'bab'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Materi Bab 1–25
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'konjugasi'}
            onClick={() => setSubTab('konjugasi')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'konjugasi'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Perubahan Kata (Konjugasi)
          </button>
        </div>
      </div>

      {subTab === 'konjugasi' ? (
        <ConjugationPanel
          speechSpeed={speechSpeed}
          onChangeSpeechSpeed={onChangeSpeechSpeed}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Sidebar: Bab 1 - 25 Navigation */}
      <aside className="lg:col-span-4 xl:col-span-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
        <div className="pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Daftar Bab (Minna no Nihongo I)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {progress.completedChapters.length} dari 25 bab selesai
          </p>
        </div>

        {/* Mobile select dropdown for quick jump */}
        <div className="lg:hidden mb-2">
          <label htmlFor="bab-select" className="sr-only">
            Pilih Bab
          </label>
          <select
            id="bab-select"
            value={chapterData.chapter}
            onChange={(e) => onSelectChapter(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white"
          >
            {ALL_CHAPTERS.map((ch) => (
              <option key={ch.chapter} value={ch.chapter}>
                Bab {ch.chapter}: {ch.title} ({getVocabCountByChapter(ch.chapter)} Kata)
              </option>
            ))}
          </select>
        </div>

        {/* Desktop scrollable chapter list */}
        <div className="hidden lg:flex flex-col gap-1 max-h-[68vh] overflow-y-auto pr-1">
          {ALL_CHAPTERS.map((ch) => {
            const active = ch.chapter === chapterData.chapter;
            const done = progress.completedChapters.includes(ch.chapter);
            return (
              <button
                key={ch.chapter}
                type="button"
                onClick={() => onSelectChapter(ch.chapter)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                }`}
              >
                <span className="truncate">
                  <span className="font-mono-num mr-1.5 text-xs text-slate-400 dark:text-slate-500">
                    {String(ch.chapter).padStart(2, '0')}.
                  </span>
                  {ch.title}
                </span>
                <span className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] font-mono-num text-slate-400 dark:text-slate-500">
                    {getVocabCountByChapter(ch.chapter)}
                  </span>
                  {done && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                      aria-label="Selesai"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Content: Grammar Patterns */}
      <main className="lg:col-span-8 xl:col-span-9 space-y-6">
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Bunpou · Bab {chapterData.chapter} dari 25 · {getVocabCountByChapter(chapterData.chapter)} Kosakata
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                {chapterData.title}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {chapterData.topic}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onToggleChapterComplete(chapterData.chapter)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Bab Selesai
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" aria-hidden="true" />
                    Tandai Selesai
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Contoh kalimat ditampilkan dalam Hiragana & Katakana dengan partikel dicetak tebal agar fokus ke pola kalimat.
            </p>
            <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
          </div>
        </div>

        {/* Grammar Cards */}
        <div className="space-y-5">
          {chapterData.grammar.map((item, idx) => (
            <section
              key={item.id}
              className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono-num">
                  Pola Kalimat {idx + 1}
                </p>
                <h3 className="text-lg sm:text-xl font-jp font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {renderBoldParticles(item.pattern)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {renderBoldParticles(item.explanation)}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Contoh Kalimat (Hiragana & Katakana)
                </p>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {item.examples.map((ex, exIdx) => {
                    const exId = `${item.id}-ex-${exIdx}`;
                    const isPlaying = playingId === exId;
                    return (
                      <div
                        key={exId}
                        className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-base sm:text-lg font-jp text-slate-900 dark:text-slate-100 leading-relaxed">
                            {renderBoldParticles(ex.jpKana)}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {ex.meaning}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSpeak(exId, ex.jpKana)}
                          aria-label={`Putar audio contoh kalimat: ${ex.meaning}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isPlaying
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500'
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
            </section>
          ))}
        </div>

        {/* Footer Chapter Navigation & Jump to Kaiwa */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={chapterData.chapter <= 1}
              onClick={() => onSelectChapter(chapterData.chapter - 1)}
              className="px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              ← Bab Sebelumnya
            </button>
            <button
              type="button"
              disabled={chapterData.chapter >= 25}
              onClick={() => onSelectChapter(chapterData.chapter + 1)}
              className="px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Bab Berikutnya →
            </button>
          </div>

          <button
            type="button"
            onClick={() => onGoToKaiwa(chapterData.chapter)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Latihan Kaiwa Bab {chapterData.chapter}
          </button>
        </div>
      </main>
        </div>
      )}
    </div>
  );
};
