import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles, Volume2 } from 'lucide-react';
import {
  DAKUTEN_ROWS,
  GOJUUON_ROWS,
  KANA_SPECIAL_RULES,
  KanaCharacterItem,
  KanaRow,
  YOUON_ROWS,
} from '@/src/data/kanaData';
import { SpeechSpeed, speakJapanese, stopSpeech } from '@/src/utils/speech';
import { SpeedControl } from './SpeedControl';

interface KanaGuidePanelProps {
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
}

type KanaScript = 'hiragana' | 'katakana';
type KanaCategory = 'gojuuon' | 'dakuten' | 'youon' | 'special';

const CATEGORY_TABS: { id: KanaCategory; label: string }[] = [
  { id: 'gojuuon', label: '50 Suara (Gojuuon)' },
  { id: 'dakuten', label: 'Dakuten & Handakuten' },
  { id: 'youon', label: 'Bunyi Gabungan (Youon)' },
  { id: 'special', label: 'Vokal Panjang & Konsonan Rangkap' },
];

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

  useEffect(() => {
    return () => stopSpeech();
  }, []);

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

  const activeGlyph =
    script === 'hiragana' ? selectedChar.hiragana : selectedChar.katakana;
  const counterpartGlyph =
    script === 'hiragana' ? selectedChar.katakana : selectedChar.hiragana;
  const activeExample =
    script === 'hiragana'
      ? selectedChar.hiraganaExample
      : selectedChar.katakanaExample;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Mode Tanpa Kanji · Panduan Huruf Dasar Jepang
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Panduan Hiragana &amp; Katakana
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Klik huruf apa saja untuk mendengar pelafalan ja-JP dan melihat
              contoh kata sederhana dalam Hiragana atau Katakana tanpa Kanji.
            </p>
          </div>

          <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
        </div>

        {/* Script Switcher + Category Sub-tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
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

      {/* Category 1–3: Interactive Chart + Detail Spotlight */}
      {category !== 'special' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Character Matrix */}
          <div className="lg:col-span-7 xl:col-span-8 p-5 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {CATEGORY_TABS.find((t) => t.id === category)?.label} ·{' '}
                {script === 'hiragana' ? 'Hiragana' : 'Katakana'}
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Klik huruf untuk putar audio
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

          {/* Right: Selected Character Spotlight */}
          <aside className="lg:col-span-5 xl:col-span-4 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                  <span className="text-5xl font-jp font-semibold text-slate-900 dark:text-white">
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

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Panduan Pelafalan
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedChar.tip}
              </p>
            </div>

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

              {/* Counterpart script example for cross-practice */}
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
      ) : (
        /* Category 4: Chouon (Vokal Panjang) & Sokuon (っ / ッ) */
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
    </div>
  );
};
