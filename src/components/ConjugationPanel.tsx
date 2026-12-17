import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Layers, Search, Volume2 } from 'lucide-react';
import {
  ADJECTIVE_CONJUGATIONS,
  VERB_CONJUGATIONS,
  VERB_GROUP_RULES,
  VerbGroup,
} from '@/src/data/conjugationData';
import { SpeechSpeed, speakJapanese, stopSpeech } from '@/src/utils/speech';
import { renderBoldParticles } from '@/src/utils/text';
import { SpeedControl } from './SpeedControl';

interface ConjugationPanelProps {
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
}

type ConjMode = 'verbs' | 'adjectives' | 'rules';

function cleanSpeechText(kanaLabel: string): string {
  // Convert display hints like "おおきい (です)" or "きれい じゃない (です)" or "きれい (だ / です)" to natural spoken Japanese
  return kanaLabel
    .replace(/\(だ\s*\/\s*です\)/g, 'です')
    .replace(/\(([^)]+)\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export const ConjugationPanel: React.FC<ConjugationPanelProps> = ({
  speechSpeed,
  onChangeSpeechSpeed,
}) => {
  const [mode, setMode] = useState<ConjMode>('verbs');
  const [verbGroupFilter, setVerbGroupFilter] = useState<'all' | VerbGroup>(
    'all'
  );
  const [adjTypeFilter, setAdjTypeFilter] = useState<
    'all' | 'i-adj' | 'na-adj'
  >('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVerbId, setSelectedVerbId] = useState<string>(
    VERB_CONJUGATIONS[0].id
  );
  const [selectedAdjId, setSelectedAdjId] = useState<string>(
    ADJECTIVE_CONJUGATIONS[0].id
  );
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const handlePlay = (key: string, text: string) => {
    const spoken = cleanSpeechText(text);
    if (!spoken) return;
    setPlayingKey(key);
    speakJapanese(spoken, speechSpeed, () => {
      setPlayingKey((prev) => (prev === key ? null : prev));
    });
  };

  const filteredVerbs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return VERB_CONJUGATIONS.filter((v) => {
      if (verbGroupFilter !== 'all' && v.group !== verbGroupFilter) {
        return false;
      }
      if (!q) return true;
      return (
        v.baseMasu.includes(q) ||
        v.baseJishokei.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
      );
    });
  }, [verbGroupFilter, searchTerm]);

  const filteredAdjectives = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ADJECTIVE_CONJUGATIONS.filter((a) => {
      if (adjTypeFilter !== 'all' && a.adjType !== adjTypeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        a.baseKana.includes(q) ||
        a.romaji.toLowerCase().includes(q) ||
        a.meaning.toLowerCase().includes(q)
      );
    });
  }, [adjTypeFilter, searchTerm]);

  const activeVerb =
    filteredVerbs.find((v) => v.id === selectedVerbId) ||
    filteredVerbs[0] ||
    VERB_CONJUGATIONS[0];

  const activeAdj =
    filteredAdjectives.find((a) => a.id === selectedAdjId) ||
    filteredAdjectives[0] ||
    ADJECTIVE_CONJUGATIONS[0];

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Tata Bahasa · Mode Tanpa Kanji (Hiragana, Katakana &amp; Romaji)
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Perubahan Kata (Konjugasi &amp; Infleksi)
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pelajari perubahan bentuk Kata Kerja (Kelompok 1, 2, 3) dan Kata
              Sifat (-i &amp; -na) lengkap dengan audio ja-JP dan contoh kalimat
              berpartikel tebal.
            </p>
          </div>

          <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div
            role="group"
            aria-label="Pilih kategori perubahan kata"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-x-auto max-w-full"
          >
            <button
              type="button"
              onClick={() => setMode('verbs')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'verbs'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Kata Kerja (Doushi)
            </button>
            <button
              type="button"
              onClick={() => setMode('adjectives')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'adjectives'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Kata Sifat (Keiyoushi)
            </button>
            <button
              type="button"
              onClick={() => setMode('rules')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'rules'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Ringkasan Pola
            </button>
          </div>

          {mode !== 'rules' && (
            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari kata (makan, taberu, ookii)..."
                aria-label="Cari kata untuk konjugasi"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
        </div>
      </div>

      {/* Mode 1: Kata Kerja (Doushi) */}
      {mode === 'verbs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Word Picker */}
          <aside className="lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="space-y-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Filter Kelompok Kata Kerja
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all' as const, label: 'Semua' },
                  { id: 1 as const, label: 'Kel. 1 (Godan)' },
                  { id: 2 as const, label: 'Kel. 2 (Ichidan)' },
                  { id: 3 as const, label: 'Kel. 3 (Irregular)' },
                ].map((opt) => (
                  <button
                    key={String(opt.id)}
                    type="button"
                    onClick={() => setVerbGroupFilter(opt.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      verbGroupFilter === opt.id
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 max-h-[62vh] overflow-y-auto pr-1">
              {filteredVerbs.length > 0 ? (
                filteredVerbs.map((verb) => {
                  const active = verb.id === activeVerb.id;
                  return (
                    <button
                      key={verb.id}
                      type="button"
                      onClick={() => setSelectedVerbId(verb.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-200'
                          : 'bg-white dark:bg-slate-900 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-jp font-semibold text-base">
                          {verb.baseMasu}
                        </span>
                        <span className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                          Kel. {verb.group}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {verb.romaji} · {verb.meaning}
                      </p>
                    </button>
                  );
                })
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                  Tidak ada kata kerja yang cocok.
                </p>
              )}
            </div>
          </aside>

          {/* Right Conjugation Matrix + Examples */}
          <main className="lg:col-span-8 space-y-6">
            <section className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {activeVerb.groupLabel} · {activeVerb.subGroupTag} · Bab{' '}
                    {activeVerb.chapter}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="text-2xl sm:text-3xl font-jp font-semibold text-slate-900 dark:text-white">
                      {activeVerb.baseMasu}
                    </h2>
                    <span className="text-base font-jp text-slate-500 dark:text-slate-400">
                      (Kamus: {activeVerb.baseJishokei})
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-mono-num font-medium">
                      {activeVerb.romaji}
                    </span>{' '}
                    — {activeVerb.meaning}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handlePlay(`verb-head-${activeVerb.id}`, activeVerb.baseMasu)
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playingKey === `verb-head-${activeVerb.id}`
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Putar Kata Dasar
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Catatan Pola Perubahan
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {activeVerb.ruleNote}
                </p>
              </div>

              {/* All 8 Conjugated Forms */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Tabel Perubahan Kata Kerja (Tanpa Kanji)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeVerb.forms.map((f) => {
                    const key = `vform-${activeVerb.id}-${f.id}`;
                    const isPlaying = playingKey === key;
                    return (
                      <div
                        key={f.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400">
                            {f.label} · {f.shortDesc}
                          </p>
                          <p className="text-lg font-jp font-semibold text-slate-900 dark:text-white">
                            {f.kana}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                            {f.romaji} · {f.meaning}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handlePlay(key, f.kana)}
                          aria-label={`Putar ${f.kana}`}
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
                    );
                  })}
                </div>
              </div>

              {/* Short Example Sentences with Bold Particles */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Contoh Kalimat Pendek (Partikel Dicetak Tebal · Tanpa Kanji)
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeVerb.examples.map((ex, idx) => {
                    const key = `vex-${activeVerb.id}-${idx}`;
                    const isPlaying = playingKey === key;
                    return (
                      <div
                        key={key}
                        className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {ex.formLabel}
                          </p>
                          <p className="text-base sm:text-lg font-jp text-slate-900 dark:text-slate-100 leading-relaxed">
                            {renderBoldParticles(ex.jpKana)}
                          </p>
                          <p className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                            {ex.romaji}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {ex.meaning}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handlePlay(key, ex.jpKana.replace(/\*\*/g, ''))
                          }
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
            </section>
          </main>
        </div>
      )}

      {/* Mode 2: Kata Sifat (Keiyoushi) */}
      {mode === 'adjectives' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Adjective Picker */}
          <aside className="lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="space-y-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Jenis Kata Sifat
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all' as const, label: 'Semua' },
                  { id: 'i-adj' as const, label: 'Kata Sifat -i' },
                  { id: 'na-adj' as const, label: 'Kata Sifat -na' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAdjTypeFilter(opt.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      adjTypeFilter === opt.id
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 max-h-[62vh] overflow-y-auto pr-1">
              {filteredAdjectives.length > 0 ? (
                filteredAdjectives.map((adj) => {
                  const active = adj.id === activeAdj.id;
                  return (
                    <button
                      key={adj.id}
                      type="button"
                      onClick={() => setSelectedAdjId(adj.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-200'
                          : 'bg-white dark:bg-slate-900 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-jp font-semibold text-base">
                          {adj.baseKana}
                        </span>
                        <span className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                          {adj.adjType === 'i-adj' ? '-i' : '-na'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {adj.romaji} · {adj.meaning}
                      </p>
                    </button>
                  );
                })
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                  Tidak ada kata sifat yang cocok.
                </p>
              )}
            </div>
          </aside>

          {/* Right Adjective Inflection Matrix */}
          <main className="lg:col-span-8 space-y-6">
            <section className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {activeAdj.typeLabel} · Bab {activeAdj.chapter}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-jp font-semibold text-slate-900 dark:text-white">
                    {activeAdj.baseKana}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-mono-num font-medium">
                      {activeAdj.romaji}
                    </span>{' '}
                    — {activeAdj.meaning}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handlePlay(
                      `adj-head-${activeAdj.id}`,
                      activeAdj.baseKana.split('/')[0].trim()
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playingKey === `adj-head-${activeAdj.id}`
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Putar Kata Dasar
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Catatan Pola Perubahan
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {activeAdj.ruleNote}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Tabel Perubahan Kata Sifat (Positif, Negatif, Lampau &amp;
                  Penghubung)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeAdj.forms.map((f) => {
                    const key = `aform-${activeAdj.id}-${f.id}`;
                    const isPlaying = playingKey === key;
                    return (
                      <div
                        key={f.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400">
                            {f.label} · {f.shortDesc}
                          </p>
                          <p className="text-lg font-jp font-semibold text-slate-900 dark:text-white">
                            {f.kana}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                            {f.romaji} · {f.meaning}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handlePlay(key, f.kana)}
                          aria-label={`Putar ${f.kana}`}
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
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Contoh Kalimat Pendek (Partikel Dicetak Tebal · Tanpa Kanji)
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeAdj.examples.map((ex, idx) => {
                    const key = `aex-${activeAdj.id}-${idx}`;
                    const isPlaying = playingKey === key;
                    return (
                      <div
                        key={key}
                        className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {ex.formLabel}
                          </p>
                          <p className="text-base sm:text-lg font-jp text-slate-900 dark:text-slate-100 leading-relaxed">
                            {renderBoldParticles(ex.jpKana)}
                          </p>
                          <p className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                            {ex.romaji}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {ex.meaning}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handlePlay(key, ex.jpKana.replace(/\*\*/g, ''))
                          }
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
            </section>
          </main>
        </div>
      )}

      {/* Mode 3: Ringkasan Pola Perubahan */}
      {mode === 'rules' && (
        <div className="space-y-6">
          {VERB_GROUP_RULES.map((grp) => (
            <section
              key={grp.group}
              className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                  <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
                  Rumus Perubahan Kata Kerja
                </div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {grp.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {grp.description}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 pr-4 font-semibold">Akhiran</th>
                      <th className="py-2.5 px-3 font-semibold">Bentuk Masu</th>
                      <th className="py-2.5 px-3 font-semibold">Bentuk Kamus</th>
                      <th className="py-2.5 px-3 font-semibold">Bentuk Nai</th>
                      <th className="py-2.5 px-3 font-semibold">Bentuk Te</th>
                      <th className="py-2.5 pl-3 font-semibold">Bentuk Ta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {grp.patternRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 pr-4 font-jp font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                          {row.ending}
                        </td>
                        <td className="py-2.5 px-3 font-jp text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {row.masu}
                        </td>
                        <td className="py-2.5 px-3 font-jp text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {row.jishokei}
                        </td>
                        <td className="py-2.5 px-3 font-jp text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {row.nai}
                        </td>
                        <td className="py-2.5 px-3 font-jp font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                          {row.te}
                        </td>
                        <td className="py-2.5 pl-3 font-jp text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {row.ta}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          {/* Adjective Rules Summary */}
          <section className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
                Rumus Perubahan Kata Sifat
              </div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Perbandingan Pola Kata Sifat -i dan Kata Sifat -na
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4 font-semibold">Jenis</th>
                    <th className="py-2.5 px-3 font-semibold">Kini Positif</th>
                    <th className="py-2.5 px-3 font-semibold">Kini Negatif</th>
                    <th className="py-2.5 px-3 font-semibold">Lampau Positif</th>
                    <th className="py-2.5 px-3 font-semibold">Lampau Negatif</th>
                    <th className="py-2.5 pl-3 font-semibold">Penghubung</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                      Kata Sifat -i
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜い (です)
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜くない (です)
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜かった (です)
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜くなかった (です)
                    </td>
                    <td className="py-2.5 pl-3 font-jp font-semibold whitespace-nowrap">
                      〜くて
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      Kata Sifat -na
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜だ / です
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜じゃない (です)
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜だった / でした
                    </td>
                    <td className="py-2.5 px-3 font-jp whitespace-nowrap">
                      〜じゃなかった (です)
                    </td>
                    <td className="py-2.5 pl-3 font-jp font-semibold whitespace-nowrap">
                      〜で
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
