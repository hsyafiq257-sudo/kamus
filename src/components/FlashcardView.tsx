import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { VOCABULARY_LIST, getVocabCountByChapter } from '@/src/data/vocabulary';
import { StudyProgressState, VocabItem } from '@/src/types/learning';
import { SpeechSpeed, speakJapanese } from '@/src/utils/speech';
import { getDailyVocabularyDeck, getTodayDateKey } from '@/src/utils/storage';
import { SpeedControl } from './SpeedControl';

interface FlashcardViewProps {
  progress: StudyProgressState;
  onMarkVocabStatus: (vocabId: string, mastered: boolean) => void;
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
}

export const FlashcardView: React.FC<FlashcardViewProps> = ({
  progress,
  onMarkVocabStatus,
  speechSpeed,
  onChangeSpeechSpeed,
}) => {
  const [deckMode, setDeckMode] = useState<'daily' | 'chapter'>('daily');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  const dailyDeck = useMemo(() => getDailyVocabularyDeck(progress), [progress]);

  const activeDeck: VocabItem[] = useMemo(() => {
    if (deckMode === 'daily') return dailyDeck;
    return VOCABULARY_LIST.filter((v) => v.chapter === selectedChapter);
  }, [deckMode, dailyDeck, selectedChapter]);

  const safeIndex = Math.min(currentIndex, Math.max(0, activeDeck.length - 1));
  const card = activeDeck[safeIndex];

  const todayKey = getTodayDateKey();
  const todayMasteredCount = progress.dailyHistory[todayKey]?.vocabIds.length || 0;
  const masteredSet = new Set(progress.masteredVocabIds);
  const learningSet = new Set(progress.learningVocabIds);

  const handlePlayAudio = (
    e: React.MouseEvent,
    key: string,
    text: string
  ) => {
    e.stopPropagation();
    setPlayingKey(key);
    speakJapanese(text, speechSpeed, () => {
      setPlayingKey((prev) => (prev === key ? null : prev));
    });
  };

  const goToIndex = (idx: number) => {
    setIsFlipped(false);
    setCurrentIndex(idx);
  };

  const handleStatusClick = (mastered: boolean) => {
    if (!card) return;
    onMarkVocabStatus(card.id, mastered);
    // Advance smoothly to next card if available
    if (safeIndex < activeDeck.length - 1) {
      setTimeout(() => {
        setIsFlipped(false);
        setCurrentIndex((prev) => Math.min(activeDeck.length - 1, prev + 1));
      }, 180);
    }
  };

  if (!card) {
    return null;
  }

  const isMastered = masteredSet.has(card.id);
  const isMarkedLearning = learningSet.has(card.id);
  const chapterMasteredCount = activeDeck.filter((v) => masteredSet.has(v.id)).length;

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Sumber dek flashcard"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <button
              type="button"
              role="tab"
              aria-selected={deckMode === 'daily'}
              onClick={() => {
                setDeckMode('daily');
                goToIndex(0);
              }}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                deckMode === 'daily'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Target Hari Ini (10 Kata)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={deckMode === 'chapter'}
              onClick={() => {
                setDeckMode('chapter');
                goToIndex(0);
              }}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                deckMode === 'chapter'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Latihan Per Bab
            </button>
          </div>

          {deckMode === 'chapter' && (
            <select
              aria-label="Pilih bab kosakata"
              value={selectedChapter}
              onChange={(e) => {
                setSelectedChapter(Number(e.target.value));
                goToIndex(0);
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white"
            >
              {Array.from({ length: 25 }, (_, i) => i + 1).map((ch) => (
                <option key={ch} value={ch}>
                  Bab {ch} ({getVocabCountByChapter(ch)} Kata)
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300 font-mono-num">
            {deckMode === 'daily'
              ? `Target harian: ${todayMasteredCount} / 10 kata`
              : `Hafal Bab ${selectedChapter}: ${chapterMasteredCount} / ${activeDeck.length} kata`}
          </p>
          <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
        </div>
      </div>

      {/* Main Flashcard Stage */}
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Card Stepper Dots / Numbers */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num shrink-0">
            Kartu {safeIndex + 1} dari {activeDeck.length} · Bab {card.chapter}
          </p>
          <div className="flex items-center gap-1 flex-wrap">
            {activeDeck.map((item, idx) => {
              const itemMastered = masteredSet.has(item.id);
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Kartu ${idx + 1}: ${item.kana}`}
                  className={`w-7 h-7 rounded-md text-xs font-mono-num font-medium border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : itemMastered
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Flip Card */}
        <div
          role="button"
          tabIndex={0}
          aria-label={
            isFlipped
              ? `Sisi belakang kartu: ${card.meaning}. Klik untuk balik ke depan.`
              : `Sisi depan kartu: ${card.kana}. Klik untuk lihat arti dan contoh kalimat.`
          }
          onClick={() => setIsFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFlipped((prev) => !prev);
            }
          }}
          className="perspective-1000 w-full h-[340px] sm:h-[360px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl"
        >
          <div
            className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front Face */}
            <div className="absolute inset-0 backface-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Bab {card.chapter} · {card.partOfSpeech}
                </span>
                <span className="font-medium">
                  {isMastered
                    ? 'Sudah Hafal'
                    : isMarkedLearning
                    ? 'Belum Hafal'
                    : 'Kosakata Baru'}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center text-center gap-5 my-auto">
                <p className="text-4xl sm:text-5xl font-jp font-semibold text-slate-900 dark:text-white tracking-wide">
                  {card.kana}
                </p>

                <button
                  type="button"
                  onClick={(e) => handlePlayAudio(e, `front-${card.id}`, card.kana)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                    playingKey === `front-${card.id}`
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  Dengarkan Pengucapan
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                Klik kartu untuk melihat arti & contoh kalimat
              </div>
            </div>

            {/* Back Face */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {card.kana}
                  {card.kanji ? ` (${card.kanji})` : ''}
                </span>
                <span>{card.partOfSpeech}</span>
              </div>

              <div className="space-y-5 my-auto">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Arti Bahasa Indonesia
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                    {card.meaning}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Contoh Kalimat
                    </p>
                    <button
                      type="button"
                      onClick={(e) =>
                        handlePlayAudio(e, `ex-${card.id}`, card.exampleKana)
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        playingKey === `ex-${card.id}`
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Putar Contoh
                    </button>
                  </div>
                  <p className="text-base sm:text-lg font-jp text-slate-900 dark:text-slate-100">
                    {card.exampleKana}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {card.exampleMeaning}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                Klik kartu untuk kembali ke sisi depan
              </div>
            </div>
          </div>
        </div>

        {/* Status & Navigation Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => handleStatusClick(false)}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                isMarkedLearning && !isMastered
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Belum Hafal
            </button>

            <button
              type="button"
              onClick={() => handleStatusClick(true)}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Sudah Hafal
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safeIndex <= 0}
              onClick={() => goToIndex(safeIndex - 1)}
              aria-label="Kartu sebelumnya"
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={safeIndex >= activeDeck.length - 1}
              onClick={() => goToIndex(safeIndex + 1)}
              aria-label="Kartu berikutnya"
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
