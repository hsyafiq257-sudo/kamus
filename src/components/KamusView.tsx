import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, Shuffle, Volume2, X } from 'lucide-react';
import {
  DICTIONARY_ENTRIES,
  DictionaryPosFilter,
  searchDictionary,
} from '@/src/data/dictionary';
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
  'air',
  'belajar',
  'gunung',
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

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const results = useMemo(
    () => searchDictionary(query, posFilter),
    [query, posFilter]
  );

  const displayedResults = useMemo(
    () => results.slice(0, visibleCount),
    [results, visibleCount]
  );

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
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

  return (
    <div className="space-y-6">
      {/* Header & Search Controls */}
      <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
              <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
              Kamus Mini &amp; Contoh Kalimat N5
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Cari Kosakata Indonesia ↔ Jepang
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Ketik arti bahasa Indonesia, Hiragana, Katakana, Kanji, atau
              Romaji. Lengkap dengan variasi contoh kalimat tanpa Kanji dan
              penjelasan fungsi partikelnya.
            </p>
          </div>

          <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
        </div>

        {/* Search Input */}
        <div className="relative">
          <label htmlFor="kamus-search-input" className="sr-only">
            Cari kosakata bahasa Indonesia atau Jepang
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
            placeholder="Ketik kata Indonesia (contoh: rumah) atau Jepang/Romaji (contoh: uchi, ie, うち, taberu)..."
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

        {/* Filters & Quick Suggestions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter jenis kata"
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
              {results.length} hasil · Total {DICTIONARY_ENTRIES.length} kosakata
            </span>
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

      {/* Empty Search Result */}
      {results.length === 0 ? (
        <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
          <p className="text-base font-medium text-slate-800 dark:text-slate-200">
            Kosakata "{query}" tidak ditemukan.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Coba kata kunci lain dalam bahasa Indonesia, Hiragana/Katakana, atau
            Romaji (misalnya: rumah, uchi, ie, makan, tabemasu).
          </p>
        </div>
      ) : (
        <>
          {/* Dictionary Result Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {displayedResults.map((entry) => {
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
                        <h2 className="text-2xl font-jp font-semibold text-slate-900 dark:text-white">
                          {entry.kana}
                        </h2>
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

          {/* Load More Pagination */}
          {visibleCount < results.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-5 py-2.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer"
              >
                Tampilkan Lebih Banyak (
                {Math.min(PAGE_SIZE, results.length - visibleCount)} lagi dari{' '}
                {results.length - visibleCount} tersisa)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
