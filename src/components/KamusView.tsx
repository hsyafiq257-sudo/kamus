import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  BookMarked,
  ChevronDown,
  ChevronUp,
  Globe,
  Loader2,
  Search,
  Shuffle,
  Volume2,
  X,
} from 'lucide-react';
import {
  DICTIONARY_ENTRIES,
  DictionaryPosFilter,
  searchDictionary,
} from '@/src/data/dictionary';
import { OnlineDictionaryEntry } from '@/src/types/learning';
import { searchJishoOnline } from '@/src/services/jishoApi';
import { SpeechSpeed, speakJapanese, stopSpeech } from '@/src/utils/speech';
import { renderHighlightedParticles } from '@/src/utils/particles';
import { SpeedControl } from './SpeedControl';

interface KamusViewProps {
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
}

const POS_FILTERS: { id: DictionaryPosFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'noun', label: 'Kata Benda' },
  { id: 'verb', label: 'Kata Kerja' },
  { id: 'adj', label: 'Kata Sifat' },
  { id: 'other', label: 'Lainnya' },
];

const QUICK_SUGGESTIONS = [
  'rumah',
  'uchi',
  'ie',
  'makan',
  'kupu-kupu',
  'pantang menyerah',
  'butterfly',
];

const PAGE_SIZE = 24;

export const KamusView: React.FC<KamusViewProps> = ({
  speechSpeed,
  onChangeSpeechSpeed,
}) => {
  const [query, setQuery] = useState('');
  const [posFilter, setPosFilter] = useState<DictionaryPosFilter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [exampleIndexByEntry, setExampleIndexByEntry] = useState<
    Record<string, number>
  >({});
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Hybrid Online Jisho API State
  const [onlineEntries, setOnlineEntries] = useState<OnlineDictionaryEntry[]>([]);
  const [onlineQueryUsed, setOnlineQueryUsed] = useState<string>('');
  const [onlineTranslatedFrom, setOnlineTranslatedFrom] = useState<
    string | undefined
  >(undefined);
  const [onlineLoading, setOnlineLoading] = useState(false);
  const [onlineError, setOnlineError] = useState<string | null>(null);
  const [hasSearchedOnlineForQuery, setHasSearchedOnlineForQuery] =
    useState<string>('');
  const [expandedOnlineExamples, setExpandedOnlineExamples] = useState<
    Record<string, boolean>
  >({});
  const [prioritizeEveryday, setPrioritizeEveryday] = useState<boolean>(true);
  const [onlyEverydayJlpt, setOnlyEverydayJlpt] = useState<boolean>(false);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      stopSpeech();
      abortRef.current?.abort();
    };
  }, []);

  const localResults = useMemo(
    () => searchDictionary(query, posFilter),
    [query, posFilter]
  );

  const displayedLocalResults = useMemo(
    () => localResults.slice(0, visibleCount),
    [localResults, visibleCount]
  );

  const displayedOnlineEntries = useMemo(() => {
    const filtered = onlyEverydayJlpt
      ? onlineEntries.filter((item) => item.isJlptBasic || item.isCommon)
      : onlineEntries;

    return [...filtered].sort((a, b) => {
      if (prioritizeEveryday) {
        return (b.everydayScore ?? 0) - (a.everydayScore ?? 0);
      }
      return (a.originalIndex ?? 0) - (b.originalIndex ?? 0);
    });
  }, [onlineEntries, prioritizeEveryday, onlyEverydayJlpt]);

  const runOnlineSearch = useCallback(async (targetQuery: string) => {
    const clean = targetQuery.trim();
    if (!clean) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setOnlineLoading(true);
    setOnlineError(null);

    try {
      const res = await searchJishoOnline(clean, controller.signal);
      if (controller.signal.aborted) return;
      setOnlineEntries(res.entries);
      setOnlineQueryUsed(clean);
      setOnlineTranslatedFrom(res.translatedQuery);
      setHasSearchedOnlineForQuery(clean);
      setExpandedOnlineExamples({});
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'OFFLINE') {
        setOnlineError(
          'Perangkat sedang offline. Pencarian online Jisho.org tidak dapat diakses, namun database lokal (672 kosakata) tetap berjalan normal.'
        );
      } else if (msg === 'RATE_LIMIT') {
        setOnlineError(
          'Batas permintaan ke Jisho.org sedang penuh. Coba beberapa saat lagi atau gunakan hasil database lokal.'
        );
      } else {
        setOnlineError(
          'Koneksi ke Jisho.org API sedang bermasalah atau terputus. Database lokal tetap siap digunakan.'
        );
      }
      setOnlineEntries([]);
      setHasSearchedOnlineForQuery(clean);
    } finally {
      if (!controller.signal.aborted) {
        setOnlineLoading(false);
      }
    }
  }, []);

  // Auto-trigger online search when query >= 2 chars and local database has 0 matches
  useEffect(() => {
    const clean = query.trim();
    if (!clean) {
      abortRef.current?.abort();
      setOnlineEntries([]);
      setOnlineError(null);
      setOnlineLoading(false);
      setHasSearchedOnlineForQuery('');
      setOnlineTranslatedFrom(undefined);
      return;
    }

    if (
      clean.length >= 2 &&
      localResults.length === 0 &&
      posFilter === 'all' &&
      hasSearchedOnlineForQuery !== clean
    ) {
      const timer = window.setTimeout(() => {
        runOnlineSearch(clean);
      }, 500);
      return () => window.clearTimeout(timer);
    }
  }, [
    query,
    localResults.length,
    posFilter,
    hasSearchedOnlineForQuery,
    runOnlineSearch,
  ]);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
    if (value.trim() !== hasSearchedOnlineForQuery) {
      setOnlineError(null);
    }
  };

  const handlePosFilterChange = (next: DictionaryPosFilter) => {
    setPosFilter(next);
    setVisibleCount(PAGE_SIZE);
  };

  const handlePlayAudio = (key: string, text: string) => {
    if (!text.trim()) return;
    if (playingKey === key) {
      stopSpeech();
      setPlayingKey(null);
      return;
    }
    setPlayingKey(key);
    speakJapanese(text, speechSpeed, () => {
      setPlayingKey((prev) => (prev === key ? null : prev));
    });
  };

  const handleShuffleExample = (entryId: string, totalExamples: number) => {
    if (totalExamples <= 1) return;
    setExampleIndexByEntry((prev) => {
      const current = prev[entryId] ?? 0;
      const offset = 1 + Math.floor(Math.random() * (totalExamples - 1));
      const next = (current + offset) % totalExamples;
      return {
        ...prev,
        [entryId]: next,
      };
    });
  };

  const toggleOnlineExample = (entryId: string) => {
    setExpandedOnlineExamples((prev) => ({
      ...prev,
      [entryId]: !prev[entryId],
    }));
  };

  const cleanQuery = query.trim();
  const hasKanjiInKana = (text: string) => /[\u4e00-\u9faf]/.test(text);

  return (
    <div className="space-y-6">
      {/* Header & Search Controls */}
      <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
              <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
              Kamus Hybrid · Lokal N5 + Jisho.org API
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Cari Kosakata Indonesia ↔ Jepang
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pencarian instan di {DICTIONARY_ENTRIES.length} kosakata lokal,
              serta pencarian online ke Jisho.org untuk puluhan ribu kosakata
              tambahan.
            </p>
          </div>

          <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
        </div>

        {/* Search Input + Online Search Trigger */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="kamus-search-input" className="sr-only">
              Cari kosakata bahasa Indonesia, Inggris, atau Jepang
            </label>
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="kamus-search-input"
              type="text"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && cleanQuery) {
                  runOnlineSearch(cleanQuery);
                }
              }}
              placeholder="Ketik kata Indonesia (rumah, kupu-kupu), Inggris (butterfly), atau Jepang/Romaji (uchi, ie)..."
              className="w-full pl-10 pr-10 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Hapus kata pencarian"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => cleanQuery && runOnlineSearch(cleanQuery)}
            disabled={!cleanQuery || onlineLoading}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {onlineLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Mencari Online...
              </>
            ) : (
              <>
                <Globe className="w-4 h-4" aria-hidden="true" />
                Cari lebih luas (Online API)
              </>
            )}
          </button>
        </div>

        {/* Filters & Quick Suggestions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter jenis kata lokal"
              className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-x-auto max-w-full"
            >
              {POS_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handlePosFilterChange(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    posFilter === tab.id
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
              {localResults.length} hasil lokal · Total{' '}
              {DICTIONARY_ENTRIES.length} kosakata
            </span>

            <button
              type="button"
              onClick={() => setPrioritizeEveryday((prev) => !prev)}
              aria-pressed={prioritizeEveryday}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                prioritizeEveryday
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-400'
              }`}
            >
              <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
              {prioritizeEveryday
                ? 'Prioritas N5–N3: Aktif'
                : 'Prioritas N5–N3: Nonaktif'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 mr-1">
              Contoh cepat:
            </span>
            {QUICK_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleSearchChange(term)}
                className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500 transition-colors whitespace-nowrap cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section 1: Local Dictionary Results */}
      {localResults.length > 0 ? (
        <section className="space-y-4">
          {cleanQuery && (
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Hasil Database Lokal ({localResults.length} kata ditemukan)
              </h2>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {displayedLocalResults.map((entry) => {
              const exIdx =
                (exampleIndexByEntry[entry.id] ?? 0) % entry.examples.length;
              const currentExample = entry.examples[exIdx];
              const wordAudioKey = `dict-word-${entry.id}`;
              const exampleAudioKey = `dict-ex-${entry.id}`;
              const isPlayingWord = playingKey === wordAudioKey;
              const isPlayingExample = playingKey === exampleAudioKey;

              return (
                <article
                  key={entry.id}
                  className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
                >
                  {/* Word Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h3 className="text-2xl font-jp font-semibold text-slate-900 dark:text-white">
                          {entry.kana}
                        </h3>
                        {entry.kanji && (
                          <span className="text-lg font-jp text-slate-500 dark:text-slate-400">
                            {entry.kanji}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {entry.partOfSpeech} · {entry.sourceLabel}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlayAudio(wordAudioKey, entry.kana)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isPlayingWord
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {isPlayingWord ? 'Memutar...' : 'Putar Audio'}
                    </button>
                  </div>

                  {/* Indonesian Meaning */}
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Arti Bahasa Indonesia
                    </p>
                    <p className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                      {entry.meaning}
                    </p>
                  </div>

                  {/* Contextual Example Sentence + Shuffle */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono-num">
                        Contoh Kalimat · Variasi {exIdx + 1} dari{' '}
                        {entry.examples.length}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        {entry.examples.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              handleShuffleExample(
                                entry.id,
                                entry.examples.length
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Shuffle
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            Acak Contoh Kalimat
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            handlePlayAudio(
                              exampleAudioKey,
                              currentExample.jpKana
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isPlayingExample
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                          }`}
                        >
                          <Volume2
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                          {isPlayingExample ? 'Memutar...' : 'Putar Kalimat'}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-base sm:text-lg font-jp text-slate-900 dark:text-slate-100 leading-loose">
                        {renderHighlightedParticles(currentExample.jpKana)}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {currentExample.meaning}
                      </p>
                    </div>

                    {/* Particle Explanation Breakdown */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Penjelasan Partikel
                      </p>

                      {currentExample.particles.length > 0 ? (
                        <ul className="space-y-1.5">
                          {currentExample.particles.map((note) => (
                            <li
                              key={note.particle}
                              className="flex items-start gap-2.5 text-xs"
                            >
                              <span className="font-jp font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 px-1.5 py-0.5 rounded-xs shrink-0">
                                {note.particle}
                              </span>
                              <span className="text-slate-600 dark:text-slate-300 leading-relaxed pt-0.5">
                                {note.role}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Kalimat ungkapan utuh tanpa partikel tambahan.
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleCount < localResults.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-5 py-2.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer"
              >
                Tampilkan Lebih Banyak (
                {Math.min(PAGE_SIZE, localResults.length - visibleCount)} lagi
                dari {localResults.length - visibleCount} tersisa)
              </button>
            </div>
          )}
        </section>
      ) : (
        /* No local matches */
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Kata "{cleanQuery}" belum ada di database lokal (672 kata N5).
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {onlineLoading
                ? 'Sedang mencarikan hasil secara otomatis melalui Jisho.org API...'
                : 'Klik tombol Cari lebih luas (Online API) untuk mencari di kamus publik Jisho.org.'}
            </p>
          </div>
          {!onlineLoading && cleanQuery && (
            <button
              type="button"
              onClick={() => runOnlineSearch(cleanQuery)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              Cari di Jisho.org
            </button>
          )}
        </div>
      )}

      {/* Section 2: Online API Results (Jisho.org) */}
      {(onlineLoading ||
        onlineError ||
        (cleanQuery && hasSearchedOnlineForQuery === cleanQuery)) && (
        <section className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Globe
                  className="w-4 h-4 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                Hasil Pencarian Online · Jisho.org
              </h2>
              {onlineTranslatedFrom && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Kata kunci diterjemahkan untuk pencarian Jisho: "{onlineQueryUsed}" → "{onlineTranslatedFrom}"
                </p>
              )}
            </div>

            {!onlineLoading && !onlineError && onlineEntries.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPrioritizeEveryday((prev) => !prev)}
                  aria-pressed={prioritizeEveryday}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    prioritizeEveryday
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                  }`}
                >
                  <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                  {prioritizeEveryday
                    ? 'Prioritas N5–N3 di Atas'
                    : 'Urutan Asli Jisho'}
                </button>

                <button
                  type="button"
                  onClick={() => setOnlyEverydayJlpt((prev) => !prev)}
                  aria-pressed={onlyEverydayJlpt}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    onlyEverydayJlpt
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                  }`}
                >
                  {onlyEverydayJlpt
                    ? 'Filter: Khusus N5–N3 / Umum'
                    : 'Semua Level'}
                </button>

                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                  {displayedOnlineEntries.length} hasil online
                </span>
              </div>
            )}
          </div>

          {onlineLoading && (
            <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Loader2
                className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              Mengambil data kosakata dari Jisho.org API...
            </div>
          )}

          {!onlineLoading && onlineError && (
            <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
                    Pencarian Online Tidak Tersedia
                  </p>
                  <p className="text-xs text-amber-800 dark:text-amber-300">
                    {onlineError}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => runOnlineSearch(cleanQuery)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 hover:bg-amber-100/60 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {!onlineLoading &&
            !onlineError &&
            hasSearchedOnlineForQuery === cleanQuery &&
            onlineEntries.length === 0 && (
              <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Tidak ada hasil dari Jisho.org untuk "{cleanQuery}".
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Coba gunakan kata dasar bahasa Inggris, Hiragana, atau Romaji.
                </p>
              </div>
            )}

          {!onlineLoading &&
            !onlineError &&
            onlineEntries.length > 0 &&
            displayedOnlineEntries.length === 0 && (
              <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Tidak ada hasil berkategori JLPT N5–N3 / umum untuk kata kunci ini.
                </p>
                <button
                  type="button"
                  onClick={() => setOnlyEverydayJlpt(false)}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Tampilkan Semua Level
                </button>
              </div>
            )}

          {!onlineLoading && !onlineError && displayedOnlineEntries.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {displayedOnlineEntries.map((entry) => {
                const isExpanded = Boolean(expandedOnlineExamples[entry.id]);
                const exIdx =
                  (exampleIndexByEntry[entry.id] ?? 0) % entry.examples.length;
                const currentExample = entry.examples[exIdx];
                const wordAudioKey = `online-word-${entry.id}`;
                const exampleAudioKey = `online-ex-${entry.id}`;
                const isPlayingWord = playingKey === wordAudioKey;
                const isPlayingExample = playingKey === exampleAudioKey;
                const kanaIsSafeForNoKanjiExample = !hasKanjiInKana(entry.kana);

                return (
                  <article
                    key={entry.id}
                    className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="text-2xl font-jp font-semibold text-slate-900 dark:text-white">
                            {entry.kana}
                          </h3>
                          {entry.kanji && (
                            <span className="text-lg font-jp text-slate-500 dark:text-slate-400">
                              {entry.kanji}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-blue-600 dark:text-blue-400">
                            Hasil Online
                          </span>{' '}
                          · {entry.partOfSpeech}
                          {entry.jlptLevel ? ` · ${entry.jlptLevel}` : ''}
                          {(entry.isJlptBasic || entry.isCommon) && (
                            <>
                              {' · '}
                              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                Kosakata Sehari-hari
                              </span>
                            </>
                          )}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handlePlayAudio(wordAudioKey, entry.kana)
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isPlayingWord
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {isPlayingWord ? 'Memutar...' : 'Putar Audio'}
                      </button>
                    </div>

                    {/* Meaning (Indonesian summary + Original English) */}
                    <div className="space-y-1.5">
                      {entry.indonesianMeaning && (
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Terjemahan Ringkas (Indonesia)
                          </p>
                          <p className="text-base font-semibold text-slate-900 dark:text-white">
                            {entry.indonesianMeaning}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Arti Asli (Inggris · Jisho.org)
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300">
                          {entry.englishMeaning}
                        </p>
                      </div>
                    </div>

                    {/* Expandable Simple Zero-Kanji Example & Particle Breakdown */}
                    {kanaIsSafeForNoKanjiExample && (
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                        <button
                          type="button"
                          onClick={() => toggleOnlineExample(entry.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors cursor-pointer"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              Sembunyikan Contoh Kalimat
                            </>
                          ) : (
                            <>
                              <ChevronDown
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              Tampilkan Contoh Kalimat
                            </>
                          )}
                        </button>

                        {isExpanded && (
                          <div className="space-y-3 pt-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono-num">
                                Contoh Kalimat · Variasi {exIdx + 1} dari{' '}
                                {entry.examples.length}
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                {entry.examples.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleShuffleExample(
                                        entry.id,
                                        entry.examples.length
                                      )
                                    }
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    <Shuffle
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    Acak Contoh Kalimat
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePlayAudio(
                                      exampleAudioKey,
                                      currentExample.jpKana
                                    )
                                  }
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                    isPlayingExample
                                      ? 'bg-blue-600 border-blue-600 text-white'
                                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                                  }`}
                                >
                                  <Volume2
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  {isPlayingExample
                                    ? 'Memutar...'
                                    : 'Putar Kalimat'}
                                </button>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <p className="text-base sm:text-lg font-jp text-slate-900 dark:text-slate-100 leading-loose">
                                {renderHighlightedParticles(
                                  currentExample.jpKana
                                )}
                              </p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {currentExample.meaning}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Penjelasan Partikel
                              </p>
                              <ul className="space-y-1.5">
                                {currentExample.particles.map((note) => (
                                  <li
                                    key={note.particle}
                                    className="flex items-start gap-2.5 text-xs"
                                  >
                                    <span className="font-jp font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 px-1.5 py-0.5 rounded-xs shrink-0">
                                      {note.particle}
                                    </span>
                                    <span className="text-slate-600 dark:text-slate-300 leading-relaxed pt-0.5">
                                      {note.role}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
