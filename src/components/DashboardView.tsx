import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Flame,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { KanjiItem, StudyProgressState } from '@/src/types/learning';
import { VOCABULARY_LIST, getVocabCountByChapter } from '@/src/data/vocabulary';
import { KANJI_LIST } from '@/src/data/kanji';
import { ALL_CHAPTERS } from '@/src/data/chapters';
import {
  BOOK_CURATED_UNITS,
  DEFAULT_BOOK_ID,
  getBookById,
} from '@/src/data/books';
import {
  calculateStudyStreak,
  getBookProgressRecord,
  getDateKeyOffset,
  getTodayDateKey,
} from '@/src/utils/storage';
import { exportToCsv, exportToExcelXlsx } from '@/src/utils/exportData';
import { BookSelectorBar } from './BookSelectorBar';

export type AppSection =
  | 'dashboard'
  | 'bunpou'
  | 'kaiwa'
  | 'flashcard'
  | 'kanji'
  | 'kamus';

interface DashboardViewProps {
  progress: StudyProgressState;
  dailyKanji: KanjiItem;
  onNavigate: (
    section: AppSection,
    chapter?: number,
    subTab?: 'bab' | 'konjugasi' | 'kanji' | 'kana'
  ) => void;
  onSelectBook: (bookId: string) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  dailyKanji,
  onNavigate,
  onSelectBook,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const todayKey = getTodayDateKey();
  const todayRecord = progress.dailyHistory[todayKey] || {
    date: todayKey,
    vocabIds: [],
    kanjiIds: [],
    chaptersStudied: [],
  };

  const todayVocabCount = todayRecord.vocabIds.length;
  const todayKanjiCount = todayRecord.kanjiIds.length;
  const vocabTargetDone = todayVocabCount >= 10;
  const kanjiTargetDone = todayKanjiCount >= 1;
  const streak = calculateStudyStreak(progress);

  const totalMasteredVocab = progress.masteredVocabIds.length;
  const totalMasteredKanji = progress.masteredKanjiIds.length;
  const totalCompletedChapters = progress.completedChapters.length;

  const vocabPct = Math.min(100, Math.round((todayVocabCount / 10) * 100));
  const kanjiPct = Math.min(100, Math.round((todayKanjiCount / 1) * 100));

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const offset = i - 6;
    const key = getDateKeyOffset(offset);
    const rec = progress.dailyHistory[key];
    const dateObj = new Date();
    dateObj.setDate(dateObj.getDate() + offset);
    const dayLabel = dateObj.toLocaleDateString('id-ID', { weekday: 'short' });
    const vCount = rec?.vocabIds.length || 0;
    const kCount = rec?.kanjiIds.length || 0;
    const isTargetMet = vCount >= 10 && kCount >= 1;
    const hasActivity = vCount > 0 || kCount > 0 || (rec?.chaptersStudied.length || 0) > 0;
    return { key, dayLabel, vCount, kCount, isTargetMet, hasActivity, isToday: offset === 0 };
  });

  const activeBook = getBookById(progress.activeBookId);
  const activeBookProg = getBookProgressRecord(progress, activeBook.id);
  const curatedUnits = BOOK_CURATED_UNITS[activeBook.id] || [];

  const formattedDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-8">
      {/* Hero / Daily Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Buku {activeBook.id} — {activeBook.title} ({activeBook.totalPages} halaman, {activeBook.language}) · {formattedDate}
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
            Pelacak Target Belajar Harian
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Bangun konsistensi harian dengan target minimal 10 kosakata baru dan 1 kanji baru setiap hari.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => exportToExcelXlsx(progress)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
            Export Excel (.xlsx)
          </button>
          <button
            type="button"
            onClick={() => exportToCsv(progress)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Export CSV
          </button>
        </div>
      </section>

      {/* Active Course / Book Selector Buttons */}
      <BookSelectorBar
        progress={progress}
        onSelectBook={onSelectBook}
        onOpenActiveMaterial={() => onNavigate('bunpou', undefined, 'bab')}
      />

      {/* 4-Column KPI Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Streak Belajar</span>
            <Flame
              className={`w-4 h-4 ${
                streak > 0 ? 'text-amber-500' : 'text-slate-400 dark:text-slate-600'
              }`}
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white font-mono-num">
            {streak} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">hari berturut-turut</span>
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Kosakata Dikuasai</span>
            <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white font-mono-num">
            {totalMasteredVocab}{' '}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / {VOCABULARY_LIST.length} kata
            </span>
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Kanji Dikuasai</span>
            <span className="text-sm font-jp font-semibold text-blue-600 dark:text-blue-400" aria-hidden="true">
              字
            </span>
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white font-mono-num">
            {totalMasteredKanji}{' '}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / {KANJI_LIST.length} kanji
            </span>
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Materi Bunpou</span>
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white font-mono-num">
            {totalCompletedChapters}{' '}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / {ALL_CHAPTERS.length} bab
            </span>
          </p>
        </div>
      </section>

      {/* Daily Targets: 2 Balanced Columns */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Target 1: 10 Kosakata Hari Ini */}
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Target Harian 01 · Flashcard
                </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                  10 Kosakata Baru Hari Ini
                </h2>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xl font-semibold font-mono-num text-slate-900 dark:text-white">
                  {todayVocabCount} / 10
                </span>
                <div className="mt-0.5 flex items-center justify-end gap-1 text-xs font-medium">
                  {vocabTargetDone ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Target Tercapai
                    </span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                      Sisa {Math.max(0, 10 - todayVocabCount)} kata lagi
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  vocabTargetDone ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-blue-600 dark:bg-blue-500'
                }`}
                style={{ width: `${vocabPct}%` }}
              />
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Latih pelafalan dan arti kosakata harian melalui kartu bolak-balik interaktif dengan audio penutur Jepang.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
              Progres hari ini: {vocabPct}%
            </span>
            <button
              type="button"
              onClick={() => onNavigate('flashcard')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Buka Flashcard
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Target 2: 1 Kanji Hari Ini */}
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Target Harian 02 · Kanji N5
                </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                  1 Kanji Baru Hari Ini
                </h2>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xl font-semibold font-mono-num text-slate-900 dark:text-white">
                  {todayKanjiCount} / 1
                </span>
                <div className="mt-0.5 flex items-center justify-end gap-1 text-xs font-medium">
                  {kanjiTargetDone ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Target Tercapai
                    </span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                      Belum diselesaikan
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  kanjiTargetDone ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-blue-600 dark:bg-blue-500'
                }`}
                style={{ width: `${kanjiPct}%` }}
              />
            </div>

            <div className="flex items-center gap-5 pt-1">
              <div className="w-16 h-16 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                <span className="text-3xl font-jp font-semibold text-slate-900 dark:text-white">
                  {dailyKanji.character}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {dailyKanji.meaning}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Onyomi: {dailyKanji.onyomi} · Kunyomi: {dailyKanji.kunyomi} · {dailyKanji.strokes} coretan
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
              Progres hari ini: {kanjiPct}%
            </span>
            <button
              type="button"
              onClick={() => onNavigate('kanji')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pelajari Kanji
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 7-Day Activity Strip & Quick Curriculum Jump */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Aktivitas 7 Hari Terakhir
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Rekap jumlah kosakata & kanji dihafal per hari
            </p>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {last7Days.map((day) => (
              <div
                key={day.key}
                className={`p-2 rounded-lg border text-center ${
                  day.isTargetMet
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                    : day.hasActivity
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                }`}
              >
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  {day.isToday ? 'Hari ini' : day.dayLabel}
                </p>
                <p className="mt-1.5 text-sm font-semibold font-mono-num text-slate-900 dark:text-white">
                  {day.vCount}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono-num">
                  +{day.kCount}字
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Data tersimpan otomatis di browser Anda (localStorage).
          </p>
        </div>

        <div className="lg:col-span-2 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {activeBook.id === DEFAULT_BOOK_ID
                  ? 'Peta Silabus 002 — Minna no Nihongo I (Bab 1–25)'
                  : `Peta Materi ${activeBook.id} — ${activeBook.title}`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {activeBook.id === DEFAULT_BOOK_ID
                  ? `204 halaman · id · Klik nomor bab untuk langsung membuka materi Bunpou`
                  : `${activeBook.totalPages} halaman · ${activeBook.languageLabel} · Klik topik Bunpou di bawah untuk belajar`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('kanji', undefined, 'kana')}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                Panduan Hiragana &amp; Katakana →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('bunpou', undefined, 'konjugasi')}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                Perubahan Kata (Konjugasi) →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kaiwa')}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                Latihan Kaiwa &amp; Jikoshoukai →
              </button>
            </div>
          </div>

          {activeBook.id === DEFAULT_BOOK_ID ? (
            <div className="grid grid-cols-5 sm:grid-cols-9 lg:grid-cols-13 gap-2">
              {ALL_CHAPTERS.map((ch) => {
                const done = progress.completedChapters.includes(ch.chapter);
                const count = getVocabCountByChapter(ch.chapter);
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    onClick={() => onNavigate('bunpou', ch.chapter, 'bab')}
                    title={`Bab ${ch.chapter}: ${ch.title} (${count} Kata)`}
                    className={`py-2 px-1 rounded-lg border text-center transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                  >
                    <span className="block text-xs font-mono-num font-medium">
                      Bab {ch.chapter}
                    </span>
                    <span className="block text-[10px] font-mono-num text-slate-500 dark:text-slate-400 mt-0.5">
                      {count} kata
                    </span>
                  </button>
                );
              })}
            </div>
          ) : activeBook.id === '005' ? (
            <div className="grid grid-cols-5 sm:grid-cols-9 lg:grid-cols-13 gap-2">
              {curatedUnits.map((unit) => {
                const done = activeBookProg.completedChapters.includes(unit.unitNumber);
                return (
                  <button
                    key={unit.unitNumber}
                    type="button"
                    onClick={() => onNavigate('bunpou', unit.unitNumber, 'bab')}
                    title={`${unit.codeLabel}: ${unit.title}`}
                    className={`py-2 px-1 rounded-lg border text-center transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                  >
                    <span className="block text-xs font-mono-num font-medium">
                      {unit.codeLabel}
                    </span>
                    <span className="block text-[10px] font-mono-num text-slate-500 dark:text-slate-400 mt-0.5">
                      {unit.grammar.length} pola
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {curatedUnits.map((unit) => {
                const done = activeBookProg.completedChapters.includes(unit.unitNumber);
                return (
                  <button
                    key={unit.unitNumber}
                    type="button"
                    onClick={() => onNavigate('bunpou', unit.unitNumber, 'bab')}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num text-blue-600 dark:text-blue-400">
                      <span>{unit.codeLabel} · Hal. ~{unit.pageHint}</span>
                      <span>{unit.grammar.length} pola</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {unit.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {unit.topic}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {activeBook.id === DEFAULT_BOOK_ID
                ? `Bab selesai ditandai warna hijau (${totalCompletedChapters} dari 25 bab)`
                : `Topik selesai ditandai warna hijau (${activeBookProg.completedChapters.length} dari ${curatedUnits.length} topik ${activeBook.shortLabel})`}
            </span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Progres
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-red-600 dark:text-red-400 font-medium">
                  Hapus semua progres?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 rounded text-xs font-medium bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
