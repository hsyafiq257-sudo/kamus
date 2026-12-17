import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Eye,
  PenTool,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  DAKUTEN_ROWS,
  GOJUUON_ROWS,
  KANA_SPECIAL_RULES,
  KanaCharacterItem,
  KanaRow,
  YOUON_ROWS,
} from '@/src/data/kanaData';
import {
  LOOKALIKE_GROUPS,
  LOOKALIKE_QUIZ_ITEMS,
  getKanaStrokeSteps,
} from '@/src/data/kanaStrokes';
import { SpeechSpeed, speakJapanese, stopSpeech } from '@/src/utils/speech';
import { SpeedControl } from './SpeedControl';

interface KanaGuidePanelProps {
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
}

type KanaScript = 'hiragana' | 'katakana';
type KanaCategory = 'gojuuon' | 'dakuten' | 'youon' | 'special' | 'lookalike';
type WritingTab = 'guide' | 'practice';

const CATEGORY_TABS: { id: KanaCategory; label: string }[] = [
  { id: 'gojuuon', label: '50 Suara (Gojuuon)' },
  { id: 'dakuten', label: 'Dakuten & Handakuten' },
  { id: 'youon', label: 'Bunyi Gabungan (Youon)' },
  { id: 'special', label: 'Vokal Panjang & Sokuon' },
  { id: 'lookalike', label: 'Huruf Mirip & Latihan' },
];

function getPathStartPoint(d: string): { x: number; y: number } | null {
  const m = d.match(/M\s*(-?[0-9.]+)\s+(-?[0-9.]+)/i);
  if (!m) return null;
  return { x: Number(m[1]), y: Number(m[2]) };
}

function findCharByGlyph(
  glyph: string
): { item: KanaCharacterItem; script: KanaScript; category: KanaCategory } | null {
  const collections: { rows: KanaRow[]; category: KanaCategory }[] = [
    { rows: GOJUUON_ROWS, category: 'gojuuon' },
    { rows: DAKUTEN_ROWS, category: 'dakuten' },
    { rows: YOUON_ROWS, category: 'youon' },
  ];
  for (const col of collections) {
    for (const row of col.rows) {
      for (const cell of row.cells) {
        if (!cell) continue;
        if (cell.hiragana === glyph) {
          return { item: cell, script: 'hiragana', category: col.category };
        }
        if (cell.katakana === glyph) {
          return { item: cell, script: 'katakana', category: col.category };
        }
      }
    }
  }
  return null;
}

export const KanaGuidePanel: React.FC<KanaGuidePanelProps> = ({
  speechSpeed,
  onChangeSpeechSpeed,
}) => {
  const [script, setScript] = useState<KanaScript>('hiragana');
  const [category, setCategory] = useState<KanaCategory>('gojuuon');
  const [selectedChar, setSelectedChar] = useState<KanaCharacterItem>(
    GOJUUON_ROWS[0].cells[0] as KanaCharacterItem
  );
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Cara Menulis (Kakijun) & Tracing Canvas State
  const [writingTab, setWritingTab] = useState<WritingTab>('guide');
  const [strokeStep, setStrokeStep] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);

  // Lookalike Quick Quiz State
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizAnsweredCount, setQuizAnsweredCount] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const activeGlyph =
    script === 'hiragana' ? selectedChar.hiragana : selectedChar.katakana;
  const counterpartGlyph =
    script === 'hiragana' ? selectedChar.katakana : selectedChar.hiragana;
  const activeExample =
    script === 'hiragana'
      ? selectedChar.hiraganaExample
      : selectedChar.katakanaExample;

  const strokeSteps = useMemo(
    () => getKanaStrokeSteps(activeGlyph, script),
    [activeGlyph, script]
  );

  // Reset stroke stepper and tracing pad when switching character or script
  useEffect(() => {
    setStrokeStep(0);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasDrawn(false);
  }, [activeGlyph, script]);

  const safeStep = Math.min(strokeStep, Math.max(0, strokeSteps.length - 1));
  const currentStroke = strokeSteps[safeStep];
  const startPt = currentStroke ? getPathStartPoint(currentStroke.path) : null;

  const matchingLookalikeGroup = useMemo(
    () =>
      LOOKALIKE_GROUPS.find((grp) =>
        grp.items.some((it) => it.glyph === activeGlyph)
      ),
    [activeGlyph]
  );

  const handlePlay = (key: string, text: string) => {
    if (!text.trim()) return;
    setPlayingKey(key);
    speakJapanese(text, speechSpeed, () => {
      setPlayingKey((prev) => (prev === key ? null : prev));
    });
  };

  const handleSelectCharacter = (item: KanaCharacterItem) => {
    setSelectedChar(item);
    const glyph = script === 'hiragana' ? item.hiragana : item.katakana;
    handlePlay(`char-${item.id}`, glyph);
  };

  const handleCategoryChange = (next: KanaCategory) => {
    setCategory(next);
    if (next === 'gojuuon') {
      setSelectedChar(GOJUUON_ROWS[0].cells[0] as KanaCharacterItem);
    } else if (next === 'dakuten') {
      setSelectedChar(DAKUTEN_ROWS[0].cells[0] as KanaCharacterItem);
    } else if (next === 'youon') {
      setSelectedChar(YOUON_ROWS[0].cells[0] as KanaCharacterItem);
    }
  };

  const handleJumpToWriting = (glyph: string) => {
    const found = findCharByGlyph(glyph);
    if (!found) return;
    setScript(found.script);
    setCategory(found.category);
    setSelectedChar(found.item);
    setWritingTab('guide');
    setStrokeStep(0);
    handlePlay(`jump-${glyph}`, glyph);
  };

  // Canvas Tracing Helpers
  const getCanvasCoords = (
    e: React.PointerEvent<HTMLCanvasElement>
  ): { x: number; y: number } => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const isDark = document.documentElement.classList.contains('dark');
    const pt = getCanvasCoords(e);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 10;
    ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    isDrawingRef.current = true;
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasCoords(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas?.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  // Lookalike Quiz Handlers
  const currentQuiz = LOOKALIKE_QUIZ_ITEMS[quizIdx];

  const handleAnswerQuiz = (optionId: string) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optionId);
    setQuizAnsweredCount((prev) => prev + 1);
    if (optionId === currentQuiz.correctId) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx >= LOOKALIKE_QUIZ_ITEMS.length - 1) {
      setQuizCompleted(true);
    } else {
      setQuizIdx((prev) => prev + 1);
      setSelectedOptionId(null);
    }
  };

  const handleResetQuiz = () => {
    setQuizIdx(0);
    setSelectedOptionId(null);
    setQuizScore(0);
    setQuizAnsweredCount(0);
    setQuizCompleted(false);
  };

  const activeRows: KanaRow[] =
    category === 'gojuuon'
      ? GOJUUON_ROWS
      : category === 'dakuten'
      ? DAKUTEN_ROWS
      : category === 'youon'
      ? YOUON_ROWS
      : [];

  const columnHeaders =
    category === 'youon'
      ? ['-ya', '-yu', '-yo']
      : ['a', 'i', 'u', 'e', 'o'];

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Mode Tanpa Kanji · Pelafalan &amp; Cara Menulis Kana
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Panduan Hiragana &amp; Katakana
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Klik huruf apa saja untuk mendengar pelafalan ja-JP, mempelajari
              urutan guratan langkah demi langkah, serta berlatih membedakan
              huruf mirip tanpa Kanji.
            </p>
          </div>

          <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
        </div>

        {/* Script Switcher + Category Sub-tabs */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pt-1">
          <div
            role="group"
            aria-label="Pilih jenis huruf"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start"
          >
            <button
              type="button"
              onClick={() => setScript('hiragana')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                script === 'hiragana'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Hiragana (ひらがな)
            </button>
            <button
              type="button"
              onClick={() => setScript('katakana')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                script === 'katakana'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Katakana (カタカナ)
            </button>
          </div>

          <div
            role="group"
            aria-label="Kategori bunyi Kana"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-x-auto max-w-full"
          >
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === tab.id
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category 1–3: Interactive Chart + Detail Spotlight with Cara Menulis */}
      {category !== 'special' && category !== 'lookalike' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Character Matrix */}
          <div className="lg:col-span-7 p-5 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {CATEGORY_TABS.find((t) => t.id === category)?.label} ·{' '}
                {script === 'hiragana' ? 'Hiragana' : 'Katakana'}
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Klik huruf untuk audio &amp; cara menulis
              </span>
            </div>

            {/* Column Headers */}
            <div
              className={`grid gap-2 items-center ${
                category === 'youon' ? 'grid-cols-4' : 'grid-cols-6'
              }`}
            >
              <div className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                Baris
              </div>
              {columnHeaders.map((col) => (
                <div
                  key={col}
                  className="text-center text-xs font-mono-num font-semibold text-slate-500 dark:text-slate-400 uppercase"
                >
                  {col}
                </div>
              ))}
            </div>

            {/* Rows */}
            <div className="space-y-2">
              {activeRows.map((row) => (
                <div
                  key={row.rowLabel}
                  className={`grid gap-2 items-center ${
                    category === 'youon' ? 'grid-cols-4' : 'grid-cols-6'
                  }`}
                >
                  <div className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 truncate pr-1">
                    {row.rowLabel}
                  </div>

                  {row.cells.map((cell, idx) => {
                    if (!cell) {
                      return (
                        <div
                          key={`empty-${row.rowLabel}-${idx}`}
                          className="h-16 sm:h-[70px] rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border border-dashed border-slate-200/70 dark:border-slate-800"
                          aria-hidden="true"
                        />
                      );
                    }

                    const glyph =
                      script === 'hiragana' ? cell.hiragana : cell.katakana;
                    const pairGlyph =
                      script === 'hiragana' ? cell.katakana : cell.hiragana;
                    const isSelected = selectedChar.id === cell.id;
                    const isPlaying = playingKey === `char-${cell.id}`;

                    return (
                      <button
                        key={cell.id}
                        type="button"
                        onClick={() => handleSelectCharacter(cell)}
                        aria-label={`${glyph} (${cell.romaji})`}
                        className={`h-16 sm:h-[70px] rounded-xl border flex flex-col items-center justify-center transition-colors cursor-pointer relative ${
                          isPlaying || isSelected
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:border-blue-400 dark:hover:border-blue-500'
                        }`}
                      >
                        <span className="text-xl sm:text-2xl font-jp font-semibold leading-none">
                          {glyph}
                        </span>
                        <span
                          className={`mt-1 text-[11px] font-mono-num ${
                            isPlaying || isSelected
                              ? 'text-blue-100'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {cell.romaji} · {pairGlyph}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Selected Character Spotlight + Cara Menulis + Contoh Kata */}
          <aside className="lg:col-span-5 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            {/* Character Header + Audio */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                  <span className="text-4xl sm:text-5xl font-jp font-semibold text-slate-900 dark:text-white">
                    {activeGlyph}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {script === 'hiragana' ? 'Hiragana' : 'Katakana'} · Romaji{' '}
                    <span className="font-mono-num font-semibold">
                      &ldquo;{selectedChar.romaji}&rdquo;
                    </span>
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-jp">
                    Pasangan {script === 'hiragana' ? 'Katakana' : 'Hiragana'}:{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {counterpartGlyph}
                    </span>
                  </p>
                  {strokeSteps.length > 0 && (
                    <p className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                      Jumlah guratan: {strokeSteps.length} guratan
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  handlePlay(`char-${selectedChar.id}`, activeGlyph)
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  playingKey === `char-${selectedChar.id}`
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                Putar Huruf
              </button>
            </div>

            {/* Pronunciation Tip */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Panduan Pelafalan
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedChar.tip}
              </p>
            </div>

            {/* Cara Menulis (Urutan Guratan / Kakijun) */}
            {strokeSteps.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PenTool
                      className="w-4 h-4 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      Cara Menulis &ldquo;{activeGlyph}&rdquo; (
                      {strokeSteps.length} Guratan)
                    </h3>
                  </div>

                  <div
                    role="group"
                    aria-label="Mode cara menulis"
                    className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <button
                      type="button"
                      onClick={() => setWritingTab('guide')}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                        writingTab === 'guide'
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Urutan Guratan
                    </button>
                    <button
                      type="button"
                      onClick={() => setWritingTab('practice')}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                        writingTab === 'practice'
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Papan Latihan
                    </button>
                  </div>
                </div>

                {writingTab === 'guide' ? (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                      {/* Interactive Genkouyoushi Stroke Order Diagram */}
                      <div className="flex flex-col items-center shrink-0">
                        <div className="w-36 h-36 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-2 relative">
                          <svg
                            viewBox="0 0 100 100"
                            className="w-full h-full"
                            role="img"
                            aria-label={`Diagram urutan guratan langkah ${safeStep + 1} untuk ${activeGlyph}`}
                          >
                            {/* 2x2 Genkouyoushi guide lines */}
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

                            {/* Faint upcoming strokes */}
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

                            {/* Active stroke highlighted in blue */}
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

                            {/* Start-point marker dot */}
                            {startPt && (
                              <circle
                                cx={startPt.x}
                                cy={startPt.y}
                                r="4.5"
                                className="fill-blue-600 dark:fill-blue-400 stroke-white dark:stroke-slate-900"
                                strokeWidth="1.5"
                              />
                            )}
                          </svg>
                        </div>
                        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono-num">
                          Titik biru = awal tarikan
                        </p>
                      </div>

                      {/* Step Description + Stepper */}
                      <div className="flex-1 w-full space-y-3">
                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 font-mono-num">
                              Guratan {safeStep + 1} dari {strokeSteps.length}
                            </span>
                            <button
                              type="button"
                              onClick={() => setStrokeStep(0)}
                              disabled={safeStep === 0}
                              className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" aria-hidden="true" />
                              Ulangi
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
                            {currentStroke?.direction}
                          </p>
                        </div>

                        {/* Step Buttons */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {strokeSteps.map((_, idx) => {
                            const isCurrent = idx === safeStep;
                            const isPassed = idx < safeStep;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setStrokeStep(idx)}
                                aria-label={`Guratan ${idx + 1}`}
                                className={`px-2.5 py-1 rounded-lg text-xs font-mono-num font-medium border transition-colors cursor-pointer ${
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

                        {/* Prev / Next Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={safeStep <= 0}
                            onClick={() =>
                              setStrokeStep((prev) => Math.max(0, prev - 1))
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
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
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            Berikutnya
                            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Interactive Tracing Practice Pad */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Ikuti bayangan huruf di bawah untuk berlatih menulis
                      </p>
                      <button
                        type="button"
                        onClick={handleClearCanvas}
                        disabled={!hasDrawn}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-blue-400 transition-colors cursor-pointer"
                      >
                        <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                        Hapus Coretan
                      </button>
                    </div>

                    <div className="flex justify-center">
                      <div className="relative w-52 h-52 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 overflow-hidden select-none">
                        {/* Grid & Watermark */}
                        <div
                          className="absolute inset-0 pointer-events-none flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-slate-200 dark:border-slate-700" />
                          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-200 dark:border-slate-700" />
                          <span className="text-[116px] leading-none font-jp font-semibold text-slate-200/80 dark:text-slate-700/70">
                            {activeGlyph}
                          </span>
                        </div>

                        <canvas
                          ref={canvasRef}
                          width={208}
                          height={208}
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerCancel={handlePointerUp}
                          aria-label={`Papan latihan menulis huruf ${activeGlyph}`}
                          className="relative z-10 w-full h-full touch-none cursor-crosshair"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Contextual Lookalike Distinction Callout */}
            {matchingLookalikeGroup && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    Tips Pembeda · {matchingLookalikeGroup.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setCategory('lookalike')}
                    className="text-[11px] font-medium text-amber-800 dark:text-amber-300 underline whitespace-nowrap cursor-pointer"
                  >
                    Bandingkan &amp; Latihan →
                  </button>
                </div>
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                  {matchingLookalikeGroup.keyTip}
                </p>
              </div>
            )}

            {/* Active Script Word Example */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Contoh Kata ({script === 'hiragana' ? 'Hiragana' : 'Katakana'} ·
                Tanpa Kanji)
              </p>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xl font-jp font-semibold text-slate-900 dark:text-white">
                    {activeExample.word}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num mt-0.5">
                    {activeExample.romaji} · {activeExample.meaning}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handlePlay(
                      `word-active-${selectedChar.id}`,
                      activeExample.word
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playingKey === `word-active-${selectedChar.id}`
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Putar Kata
                </button>
              </div>

              {/* Counterpart script example */}
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Contoh{' '}
                    {script === 'hiragana' ? 'Katakana' : 'Hiragana'} Terkait
                  </p>
                  <p className="text-base font-jp font-semibold text-slate-900 dark:text-white mt-0.5">
                    {script === 'hiragana'
                      ? selectedChar.katakanaExample.word
                      : selectedChar.hiraganaExample.word}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                    {script === 'hiragana'
                      ? `${selectedChar.katakanaExample.romaji} · ${selectedChar.katakanaExample.meaning}`
                      : `${selectedChar.hiraganaExample.romaji} · ${selectedChar.hiraganaExample.meaning}`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handlePlay(
                      `word-pair-${selectedChar.id}`,
                      script === 'hiragana'
                        ? selectedChar.katakanaExample.word
                        : selectedChar.hiraganaExample.word
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playingKey === `word-pair-${selectedChar.id}`
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Putar
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Category 4: Chouon (Vokal Panjang) & Sokuon (っ / ッ) */}
      {category === 'special' && (
        <div className="space-y-6">
          {KANA_SPECIAL_RULES.map((rule) => (
            <section
              key={rule.id}
              className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {rule.patternLabel}
                </div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  {rule.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {rule.explanation}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rule.examples.map((ex) => {
                  const key = `special-${rule.id}-${ex.romaji}`;
                  const isPlaying = playingKey === key;
                  return (
                    <div
                      key={key}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-2xl font-jp font-semibold text-slate-900 dark:text-white">
                            {ex.jpKana}
                          </p>
                          <p className="text-xs font-mono-num text-blue-600 dark:text-blue-400 mt-0.5">
                            {ex.romaji} · {ex.meaning}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handlePlay(key, ex.jpKana)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isPlaying
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {isPlaying ? 'Memutar...' : 'Putar'}
                        </button>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                        {ex.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Category 5: Tips Pembeda Huruf Mirip & Latihan Singkat */}
      {category === 'lookalike' && (
        <div className="space-y-8">
          {/* Interactive Quick Quiz */}
          <section className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  Latihan Singkat · Pembeda Huruf Mirip
                </p>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
                  Uji Ketelitian Arah Tarikan &amp; Ekor Huruf
                </h2>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono-num text-slate-600 dark:text-slate-300">
                <span>
                  Skor: {quizScore} / {quizAnsweredCount}
                </span>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-blue-400 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Ulangi
                </button>
              </div>
            </div>

            {quizCompleted ? (
              <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-3">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  Latihan Selesai! Skor Anda: {quizScore} dari{' '}
                  {LOOKALIKE_QUIZ_ITEMS.length}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Pelajari kembali perbandingan arah tarikan di bawah untuk
                  memperkuat ingatan huruf yang masih tertukar.
                </p>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Mulai Latihan Lagi
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono-num font-semibold text-blue-600 dark:text-blue-400">
                      Soal {quizIdx + 1} dari {LOOKALIKE_QUIZ_ITEMS.length}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        handlePlay(
                          `quiz-audio-${currentQuiz.id}`,
                          currentQuiz.audioText
                        )
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        playingKey === `quiz-audio-${currentQuiz.id}`
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Putar Audio Soal
                    </button>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                    {currentQuiz.questionText}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Petunjuk: {currentQuiz.hintText}
                  </p>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {currentQuiz.options.map((opt) => {
                    const isAnswered = selectedOptionId !== null;
                    const isChosen = selectedOptionId === opt.id;
                    const isCorrect = opt.id === currentQuiz.correctId;

                    let cardClass =
                      'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:border-blue-400';
                    if (isAnswered) {
                      if (isCorrect) {
                        cardClass =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                      } else if (isChosen) {
                        cardClass =
                          'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                      } else {
                        cardClass =
                          'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerQuiz(opt.id)}
                        className={`p-4 rounded-xl border text-center transition-colors cursor-pointer disabled:cursor-default ${cardClass}`}
                      >
                        <span className="block text-3xl font-jp font-semibold">
                          {opt.label}
                        </span>
                        <span className="block text-[11px] mt-1 opacity-80">
                          {opt.subLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback + Next Button */}
                {selectedOptionId !== null && (
                  <div
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      selectedOptionId === currentQuiz.correctId
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                        : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {selectedOptionId === currentQuiz.correctId ? (
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {selectedOptionId === currentQuiz.correctId
                            ? 'Jawaban Tepat!'
                            : 'Belum Tepat'}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {currentQuiz.explanation}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextQuiz}
                      className="px-4 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {quizIdx >= LOOKALIKE_QUIZ_ITEMS.length - 1
                        ? 'Lihat Skor Akhir'
                        : 'Soal Berikutnya →'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Side-by-side Lookalike Comparison Guides */}
          <div className="space-y-5">
            {LOOKALIKE_GROUPS.map((grp) => (
              <section
                key={grp.id}
                className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    Perbandingan Huruf Mirip
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {grp.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {grp.summary}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 rounded-lg px-3.5 py-2.5">
                    Tips Cepat: {grp.keyTip}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-4 ${
                    grp.items.length === 2
                      ? 'md:grid-cols-2'
                      : grp.items.length === 3
                      ? 'md:grid-cols-3'
                      : 'md:grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  {grp.items.map((item) => {
                    const itemScript: KanaScript =
                      item.scriptLabel === 'Hiragana' ? 'hiragana' : 'katakana';
                    const itemStrokes = getKanaStrokeSteps(
                      item.glyph,
                      itemScript
                    );
                    const audioKey = `lookalike-${grp.id}-${item.glyph}`;
                    const isPlaying = playingKey === audioKey;

                    return (
                      <div
                        key={`${grp.id}-${item.glyph}`}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-14 h-14 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                                <span className="text-3xl font-jp font-semibold text-slate-900 dark:text-white">
                                  {item.glyph}
                                </span>
                              </div>
                              <div>
                                <p className="text-base font-mono-num font-semibold text-slate-900 dark:text-white">
                                  {item.romaji}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {item.scriptLabel} · {itemStrokes.length}{' '}
                                  guratan
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                handlePlay(audioKey, item.exampleWord)
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isPlaying
                                  ? 'bg-blue-600 border-blue-600 text-white'
                                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Putar
                            </button>
                          </div>

                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item.focusCue}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-jp font-semibold text-slate-900 dark:text-white truncate">
                              {item.exampleWord}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono-num truncate">
                              {item.exampleRomaji} · {item.exampleMeaning}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleJumpToWriting(item.glyph)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 hover:border-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <PenTool className="w-3 h-3" aria-hidden="true" />
                            Cara Menulis
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
