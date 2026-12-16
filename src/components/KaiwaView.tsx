import React, { useState, useEffect } from 'react';
import {
  Check,
  Edit3,
  FileEdit,
  Play,
  Plus,
  RotateCcw,
  Square,
  Trash2,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { ALL_CHAPTERS } from '@/src/data/chapters';
import {
  CustomJikoshoukaiLine,
  CustomQuestionItem,
  StudyProgressState,
} from '@/src/types/learning';
import {
  SpeechSpeed,
  playJapaneseSequence,
  speakJapanese,
  stopSpeech,
} from '@/src/utils/speech';
import { renderBoldParticles } from '@/src/utils/text';
import {
  latinToKatakana,
  translateHobbyToKana,
  translateOccupationToKana,
  translatePlaceToKana,
} from '@/src/utils/katakana';
import { SpeedControl } from './SpeedControl';
import { QuestionBankPanel } from './QuestionBankPanel';

interface KaiwaViewProps {
  selectedChapter: number;
  onSelectChapter: (chapter: number) => void;
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
  profile: StudyProgressState['jikoshoukaiProfile'];
  onUpdateProfile: (profile: StudyProgressState['jikoshoukaiProfile']) => void;
  jikoshoukaiMode: 'auto' | 'manual';
  onChangeJikoshoukaiMode: (mode: 'auto' | 'manual') => void;
  customJikoshoukaiLines: CustomJikoshoukaiLine[];
  onUpdateCustomJikoshoukaiLines: (lines: CustomJikoshoukaiLine[]) => void;
  onResetJikoshoukaiTemplate: () => void;
  customQuestions: CustomQuestionItem[];
  onUpdateCustomQuestions: (questions: CustomQuestionItem[]) => void;
}

const STANDARD_JIKOSHOUKAI = [
  {
    step: '1. Salam Pembuka',
    jpKana: 'はじめまして。',
    meaning: 'Salam kenal / Perkenalkan.',
  },
  {
    step: '2. Menyebutkan Nama',
    jpKana: 'わたし **は** [Nama] **です**。',
    meaning: 'Saya adalah [Nama].',
  },
  {
    step: '3. Menyebutkan Asal',
    jpKana: 'インドネシア **から** き**ました**。',
    meaning: 'Saya datang dari Indonesia.',
  },
  {
    step: '4. Menyebutkan Pekerjaan / Status',
    jpKana: 'かいしゃいん **です**。',
    meaning: 'Saya seorang karyawan perusahaan.',
  },
  {
    step: '5. Salam Penutup',
    jpKana: 'どうぞ よろしく おねがいします。',
    meaning: 'Senang berkenalan dengan Anda / Mohon kerja samanya.',
  },
];

export const KaiwaView: React.FC<KaiwaViewProps> = ({
  selectedChapter,
  onSelectChapter,
  speechSpeed,
  onChangeSpeechSpeed,
  profile,
  onUpdateProfile,
  jikoshoukaiMode,
  onChangeJikoshoukaiMode,
  customJikoshoukaiLines,
  onUpdateCustomJikoshoukaiLines,
  onResetJikoshoukaiTemplate,
  customQuestions,
  onUpdateCustomQuestions,
}) => {
  const [activeTab, setActiveTab] = useState<
    'kaiwa' | 'jikoshoukai' | 'pertanyaan'
  >('kaiwa');
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);

  // Manual & Edit state for Jikoshoukai
  const [editingLineId, setEditingLineId] = useState<string | null>(null);
  const [lineDraft, setLineDraft] = useState<CustomJikoshoukaiLine | null>(null);
  const [isEditingAll, setIsEditingAll] = useState(false);
  const [bulkDraft, setBulkDraft] = useState<CustomJikoshoukaiLine[]>([]);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const chapterData =
    ALL_CHAPTERS.find((c) => c.chapter === selectedChapter) || ALL_CHAPTERS[0];

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (!statusNotice) return;
    const timer = window.setTimeout(() => setStatusNotice(null), 3000);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  const handleStop = () => {
    stopSpeech();
    setIsPlayingAll(false);
    setPlayingLineIdx(null);
  };

  const handlePlaySingle = (idx: number, text: string) => {
    if (!text.trim()) return;
    setIsPlayingAll(false);
    setPlayingLineIdx(idx);
    speakJapanese(text, speechSpeed, () => {
      setPlayingLineIdx((prev) => (prev === idx ? null : prev));
    });
  };

  const handlePlayAll = (lines: string[]) => {
    const playable = lines.map((l) => l.trim()).filter(Boolean);
    if (playable.length === 0) return;
    if (isPlayingAll) {
      handleStop();
      return;
    }
    setIsPlayingAll(true);
    playJapaneseSequence(
      playable,
      speechSpeed,
      (idx) => setPlayingLineIdx(idx),
      () => {
        setIsPlayingAll(false);
        setPlayingLineIdx(null);
      }
    );
  };

  // Build auto-generated Jikoshoukai lines
  const nameKana = profile.name.trim() ? latinToKatakana(profile.name) : 'ブディ';
  const nameDisplay = profile.name.trim() || 'Budi';
  const originKana = translatePlaceToKana(profile.origin);
  const originDisplay = profile.origin.trim() || 'Indonesia';
  const occKana = translateOccupationToKana(profile.occupation);
  const occDisplay = profile.occupation.trim() || 'Karyawan';
  const hobbyKana = translateHobbyToKana(profile.hobby);
  const hobbyDisplay = profile.hobby.trim() || 'Belajar bahasa Jepang';

  const generatedJikoLines: CustomJikoshoukaiLine[] = [
    {
      id: 'jiko-1',
      label: 'Salam Pembuka',
      jpText: 'はじめまして。',
      jpKana: 'はじめまして。',
      meaning: 'Salam kenal.',
    },
    {
      id: 'jiko-2',
      label: 'Nama',
      jpText: `わたし **は** ${nameKana} **です**。`,
      jpKana: `わたし **は** ${nameKana} **です**。`,
      meaning: `Saya adalah ${nameDisplay}.`,
    },
    {
      id: 'jiko-3',
      label: 'Asal',
      jpText: `${originKana} **から** き**ました**。`,
      jpKana: `${originKana} **から** き**ました**。`,
      meaning: `Saya berasal dari ${originDisplay}.`,
    },
    {
      id: 'jiko-4',
      label: 'Pekerjaan',
      jpText: `${occKana} **です**。`,
      jpKana: `${occKana} **です**。`,
      meaning: `Pekerjaan saya adalah ${occDisplay}.`,
    },
    {
      id: 'jiko-5',
      label: 'Hobi / Minat',
      jpText: `しゅみ **は** ${hobbyKana} **です**。`,
      jpKana: `しゅみ **は** ${hobbyKana} **です**。`,
      meaning: `Hobi saya adalah ${hobbyDisplay}.`,
    },
    {
      id: 'jiko-6',
      label: 'Penutup',
      jpText: 'どうぞ よろしく おねがいします。',
      jpKana: 'どうぞ よろしく おねがいします。',
      meaning: 'Mohon bantuannya / Senang berkenalan dengan Anda.',
    },
  ];

  const activeJikoLines =
    jikoshoukaiMode === 'manual' ? customJikoshoukaiLines : generatedJikoLines;

  const getSpeechText = (line: CustomJikoshoukaiLine): string =>
    line.jpKana.trim() || line.jpText.trim();

  const handleSwitchMode = (mode: 'auto' | 'manual') => {
    handleStop();
    setEditingLineId(null);
    setLineDraft(null);
    setIsEditingAll(false);
    setConfirmReset(false);
    onChangeJikoshoukaiMode(mode);
  };

  const handleCopyAutoToManual = () => {
    handleStop();
    const cloned = generatedJikoLines.map((line) => ({ ...line }));
    onUpdateCustomJikoshoukaiLines(cloned);
    onChangeJikoshoukaiMode('manual');
    setEditingLineId(null);
    setLineDraft(null);
    setIsEditingAll(false);
    setStatusNotice('Hasil generator disalin ke Mode Manual untuk diedit.');
  };

  const handleStartLineEdit = (line: CustomJikoshoukaiLine) => {
    handleStop();
    setIsEditingAll(false);
    setConfirmReset(false);

    if (jikoshoukaiMode === 'auto') {
      const cloned = generatedJikoLines.map((item) => ({ ...item }));
      onUpdateCustomJikoshoukaiLines(cloned);
      onChangeJikoshoukaiMode('manual');
      const target = cloned.find((item) => item.id === line.id) || line;
      setEditingLineId(target.id);
      setLineDraft({ ...target });
      return;
    }

    setEditingLineId(line.id);
    setLineDraft({ ...line });
  };

  const handleSaveLineEdit = () => {
    if (!lineDraft) return;
    const cleaned: CustomJikoshoukaiLine = {
      ...lineDraft,
      label: lineDraft.label.trim() || 'Bagian Kustom',
      jpText: lineDraft.jpText.trim() || lineDraft.jpKana.trim(),
      jpKana: lineDraft.jpKana.trim() || lineDraft.jpText.trim(),
      meaning: lineDraft.meaning.trim(),
    };

    const nextLines = customJikoshoukaiLines.map((item) =>
      item.id === cleaned.id ? cleaned : item
    );
    onUpdateCustomJikoshoukaiLines(nextLines);
    setEditingLineId(null);
    setLineDraft(null);
    setStatusNotice('Perubahan baris disimpan ke browser.');
  };

  const handleCancelLineEdit = () => {
    setEditingLineId(null);
    setLineDraft(null);
  };

  const handleDeleteLine = (id: string) => {
    if (customJikoshoukaiLines.length <= 1) return;
    handleStop();
    const nextLines = customJikoshoukaiLines.filter((item) => item.id !== id);
    onUpdateCustomJikoshoukaiLines(nextLines);
    if (editingLineId === id) {
      setEditingLineId(null);
      setLineDraft(null);
    }
    setStatusNotice('Baris dihapus.');
  };

  const handleAddLine = () => {
    handleStop();
    const newLine: CustomJikoshoukaiLine = {
      id: `jiko-custom-${Date.now()}`,
      label: `Bagian ${
        (jikoshoukaiMode === 'manual'
          ? customJikoshoukaiLines.length
          : generatedJikoLines.length) + 1
      }`,
      jpText: '',
      jpKana: '',
      meaning: '',
    };

    if (isEditingAll) {
      setBulkDraft((prev) => [...prev, newLine]);
      return;
    }

    const baseLines =
      jikoshoukaiMode === 'manual'
        ? customJikoshoukaiLines
        : generatedJikoLines.map((l) => ({ ...l }));
    const nextLines = [...baseLines, newLine];
    onUpdateCustomJikoshoukaiLines(nextLines);
    onChangeJikoshoukaiMode('manual');
    setEditingLineId(newLine.id);
    setLineDraft({ ...newLine });
  };

  const handleStartBulkEdit = () => {
    handleStop();
    setEditingLineId(null);
    setLineDraft(null);
    setConfirmReset(false);

    if (jikoshoukaiMode === 'auto') {
      const cloned = generatedJikoLines.map((item) => ({ ...item }));
      onUpdateCustomJikoshoukaiLines(cloned);
      onChangeJikoshoukaiMode('manual');
      setBulkDraft(cloned);
    } else {
      setBulkDraft(customJikoshoukaiLines.map((item) => ({ ...item })));
    }
    setIsEditingAll(true);
  };

  const handleSaveBulkEdit = () => {
    handleStop();
    const cleaned = bulkDraft
      .filter(
        (item) =>
          item.jpText.trim() ||
          item.jpKana.trim() ||
          item.meaning.trim() ||
          item.label.trim()
      )
      .map((item, index) => ({
        ...item,
        label: item.label.trim() || `Bagian ${index + 1}`,
        jpText: item.jpText.trim() || item.jpKana.trim(),
        jpKana: item.jpKana.trim() || item.jpText.trim(),
        meaning: item.meaning.trim(),
      }));

    if (cleaned.length === 0) return;

    onUpdateCustomJikoshoukaiLines(cleaned);
    setIsEditingAll(false);
    setStatusNotice('Seluruh naskah Jikoshoukai disimpan.');
  };

  const handleConfirmResetTemplate = () => {
    handleStop();
    onResetJikoshoukaiTemplate();
    onChangeJikoshoukaiMode('manual');
    setEditingLineId(null);
    setLineDraft(null);
    setIsEditingAll(false);
    setConfirmReset(false);
    setStatusNotice('Naskah dikembalikan ke template awal.');
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar: Sub-tabs + Global Audio Speed */}
      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Mode latihan bicara"
          className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start overflow-x-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'kaiwa'}
            onClick={() => {
              handleStop();
              setActiveTab('kaiwa');
            }}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'kaiwa'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Kaiwa (Percakapan Bab 1–25)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'jikoshoukai'}
            onClick={() => {
              handleStop();
              setActiveTab('jikoshoukai');
            }}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'jikoshoukai'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Jikoshoukai & Generator
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pertanyaan'}
            onClick={() => {
              handleStop();
              setActiveTab('pertanyaan');
            }}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'pertanyaan'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Pertanyaan Latihan
          </button>
        </div>

        <SpeedControl speed={speechSpeed} onChange={onChangeSpeechSpeed} />
      </div>

      {activeTab === 'kaiwa' && (
        <div className="space-y-6">
          {/* Chapter Selector & Play All Header */}
          <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Kaiwa · Bab {chapterData.chapter} — {chapterData.title}
              </p>
              <h1 className="text-xl sm:text-2xl font-jp font-semibold text-slate-900 dark:text-white">
                {chapterData.kaiwaTitle}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <label htmlFor="kaiwa-bab-select" className="sr-only">
                Pilih Bab Kaiwa
              </label>
              <select
                id="kaiwa-bab-select"
                value={chapterData.chapter}
                onChange={(e) => {
                  handleStop();
                  onSelectChapter(Number(e.target.value));
                }}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white"
              >
                {ALL_CHAPTERS.map((ch) => (
                  <option key={ch.chapter} value={ch.chapter}>
                    Bab {ch.chapter}: {ch.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() =>
                  handlePlayAll(chapterData.kaiwaLines.map((l) => l.jpKana))
                }
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPlayingAll
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isPlayingAll ? (
                  <>
                    <Square className="w-4 h-4" aria-hidden="true" />
                    Hentikan Dialog
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    Putar Semua (Dialog)
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Dialog Lines */}
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            {chapterData.kaiwaLines.map((line, idx) => {
              const isCurrent = playingLineIdx === idx;
              return (
                <div
                  key={idx}
                  className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors ${
                    isCurrent ? 'bg-blue-50/70 dark:bg-blue-950/30' : ''
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {line.speaker}
                    </p>
                    <p className="text-lg font-jp text-slate-900 dark:text-slate-100 leading-relaxed">
                      {renderBoldParticles(line.jpKana)}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {line.meaning}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlaySingle(idx, line.jpKana)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer ${
                      isCurrent
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {isCurrent ? 'Memutar...' : 'Putar Kalimat'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'jikoshoukai' && (
        /* Jikoshoukai & Custom Generator / Manual Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Mode Selector + Auto Form OR Manual Guide */}
          <div className="lg:col-span-5 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Mode penyusunan Jikoshoukai"
              className="grid grid-cols-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <button
                type="button"
                role="tab"
                aria-selected={jikoshoukaiMode === 'auto'}
                onClick={() => handleSwitchMode('auto')}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  jikoshoukaiMode === 'auto'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Generator Otomatis
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={jikoshoukaiMode === 'manual'}
                onClick={() => handleSwitchMode('manual')}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  jikoshoukaiMode === 'manual'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Mode Manual
              </button>
            </div>

            {jikoshoukaiMode === 'auto' ? (
              <>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <User className="w-3.5 h-3.5" aria-hidden="true" />
                    Generator Jikoshoukai Kustom
                  </div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    Susun Perkenalan Diri Anda
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Isi data di bawah ini untuk merangkai teks perkenalan diri
                    bahasa Jepang yang sopan dan natural secara otomatis.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="jiko-name"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Nama Anda
                    </label>
                    <input
                      id="jiko-name"
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        onUpdateProfile({ ...profile, name: e.target.value })
                      }
                      placeholder="Contoh: Budi Santoso"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="jiko-origin"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Asal (Negara / Kota)
                    </label>
                    <input
                      id="jiko-origin"
                      type="text"
                      value={profile.origin}
                      onChange={(e) =>
                        onUpdateProfile({ ...profile, origin: e.target.value })
                      }
                      placeholder="Contoh: Indonesia / Jakarta / Bandung"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="jiko-occupation"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Pekerjaan / Perusahaan / Status
                    </label>
                    <input
                      id="jiko-occupation"
                      type="text"
                      value={profile.occupation}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...profile,
                          occupation: e.target.value,
                        })
                      }
                      placeholder="Contoh: Karyawan / Mahasiswa / Insinyur / Guru"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="jiko-hobby"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Hobi / Minat
                    </label>
                    <input
                      id="jiko-hobby"
                      type="text"
                      value={profile.hobby}
                      onChange={(e) =>
                        onUpdateProfile({ ...profile, hobby: e.target.value })
                      }
                      placeholder="Contoh: Belajar bahasa Jepang / Musik / Membaca"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleCopyAutoToManual}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" aria-hidden="true" />
                    Salin &amp; Edit di Mode Manual
                  </button>
                </div>
              </>
            ) : (
              /* Left Panel in Mode Manual */
              <>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <FileEdit className="w-3.5 h-3.5" aria-hidden="true" />
                    Mode Manual Jikoshoukai
                  </div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    Tulis &amp; Edit Naskah Sendiri
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Ubah teks bahasa Jepang, bacaan Hiragana/Katakana, dan
                    terjemahan bahasa Indonesia per baris atau sekaligus untuk
                    seluruh naskah. Semua perubahan tersimpan otomatis.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    Panduan Penulisan &amp; Audio
                  </p>
                  <p>
                    1. Bungkus partikel dengan tanda bintang ganda agar dicetak
                    tebal, misalnya:{' '}
                    <span className="font-jp text-slate-900 dark:text-white">
                      わたし <strong>は</strong> ブディ <strong>です</strong>。
                    </span>
                  </p>
                  <p>
                    2. Isi kolom{' '}
                    <span className="font-medium text-slate-800 dark:text-slate-100">
                      Bacaan Hiragana/Katakana
                    </span>{' '}
                    agar pelafalan audio <span className="font-mono-num">ja-JP</span>{' '}
                    selalu akurat saat diputar.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleAddLine}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    Tambah Baris Baru
                  </button>

                  {!isEditingAll && (
                    <button
                      type="button"
                      onClick={handleStartBulkEdit}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer"
                    >
                      <FileEdit className="w-4 h-4" aria-hidden="true" />
                      Edit Semua Naskah
                    </button>
                  )}

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-700 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Reset ke Template
                    </button>
                  ) : (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 space-y-2">
                      <p className="text-xs text-red-700 dark:text-red-300">
                        Kembalikan semua baris manual ke susunan template awal?
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleConfirmResetTemplate}
                          className="flex-1 px-3 py-1.5 rounded-md text-xs font-medium bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                        >
                          Ya, Reset Template
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right: Output / Inline & Bulk Editors + Audio + Standard Template */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {jikoshoukaiMode === 'manual'
                      ? 'Naskah Manual · Tersimpan di Browser'
                      : 'Hasil Rangkaian Otomatis'}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Teks Jikoshoukai Anda
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!isEditingAll && (
                    <button
                      type="button"
                      onClick={handleStartBulkEdit}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileEdit className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit Semua Naskah
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      handlePlayAll(
                        (isEditingAll ? bulkDraft : activeJikoLines).map((l) =>
                          getSpeechText(l)
                        )
                      )
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isPlayingAll
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {isPlayingAll ? (
                      <>
                        <Square className="w-4 h-4" aria-hidden="true" />
                        Berhenti
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
                        Putar Semua
                      </>
                    )}
                  </button>
                </div>
              </div>

              {statusNotice && (
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-lg px-3.5 py-2">
                  {statusNotice}
                </p>
              )}

              {isEditingAll ? (
                /* Bulk Full-Script Editor */
                <div className="space-y-4">
                  {bulkDraft.map((item, idx) => {
                    const isCurrent = playingLineIdx === idx;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-lg border space-y-3 ${
                          isCurrent
                            ? 'border-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono-num">
                            Baris {idx + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handlePlaySingle(idx, getSpeechText(item))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 cursor-pointer"
                            >
                              <Volume2 className="w-3 h-3" aria-hidden="true" />
                              Putar
                            </button>
                            {bulkDraft.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setBulkDraft((prev) =>
                                    prev.filter((r) => r.id !== item.id)
                                  )
                                }
                                aria-label={`Hapus baris ${idx + 1}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 hover:border-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" aria-hidden="true" />
                                Hapus
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                              Bagian / Label
                            </label>
                            <input
                              type="text"
                              value={item.label}
                              onChange={(e) =>
                                setBulkDraft((prev) =>
                                  prev.map((r) =>
                                    r.id === item.id
                                      ? { ...r, label: e.target.value }
                                      : r
                                  )
                                )
                              }
                              placeholder="Contoh: Salam Pembuka"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                              Terjemahan Bahasa Indonesia
                            </label>
                            <input
                              type="text"
                              value={item.meaning}
                              onChange={(e) =>
                                setBulkDraft((prev) =>
                                  prev.map((r) =>
                                    r.id === item.id
                                      ? { ...r, meaning: e.target.value }
                                      : r
                                  )
                                )
                              }
                              placeholder="Contoh: Saya adalah Budi."
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                            Teks Bahasa Jepang (boleh Kanji / Kana &amp; **partikel**)
                          </label>
                          <input
                            type="text"
                            value={item.jpText}
                            onChange={(e) =>
                              setBulkDraft((prev) =>
                                prev.map((r) =>
                                  r.id === item.id
                                    ? { ...r, jpText: e.target.value }
                                    : r
                                )
                              )
                            }
                            placeholder="Contoh: 私 **は** ブディ **です**。"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                            Bacaan Hiragana / Katakana (untuk belajar &amp; audio)
                          </label>
                          <input
                            type="text"
                            value={item.jpKana}
                            onChange={(e) =>
                              setBulkDraft((prev) =>
                                prev.map((r) =>
                                  r.id === item.id
                                    ? { ...r, jpKana: e.target.value }
                                    : r
                                )
                              )
                            }
                            placeholder="Contoh: わたし **は** ブディ **です**。"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    );
                  })}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleAddLine}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Tambah Baris
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleConfirmResetTemplate}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Reset ke Template
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditingAll(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveBulkEdit}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Simpan Semua
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Per-Line Display & Inline Edit Mode */
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeJikoLines.map((item, idx) => {
                    const isCurrent = playingLineIdx === idx;
                    const isEditingThis =
                      jikoshoukaiMode === 'manual' &&
                      editingLineId === item.id &&
                      lineDraft !== null;
                    const speechText = getSpeechText(item);
                    const hasSeparateKana =
                      item.jpKana.trim() !== '' &&
                      item.jpKana.trim() !== item.jpText.trim();

                    if (isEditingThis && lineDraft) {
                      return (
                        <div
                          key={item.id}
                          className="py-4 px-4 -mx-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-blue-200 dark:border-blue-800 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                                Bagian / Label
                              </label>
                              <input
                                type="text"
                                value={lineDraft.label}
                                onChange={(e) =>
                                  setLineDraft({
                                    ...lineDraft,
                                    label: e.target.value,
                                  })
                                }
                                placeholder="Contoh: Nama"
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                                Terjemahan Bahasa Indonesia
                              </label>
                              <input
                                type="text"
                                value={lineDraft.meaning}
                                onChange={(e) =>
                                  setLineDraft({
                                    ...lineDraft,
                                    meaning: e.target.value,
                                  })
                                }
                                placeholder="Contoh: Saya adalah Budi."
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                              Teks Bahasa Jepang (boleh Kanji / Kana &amp; **partikel**)
                            </label>
                            <input
                              type="text"
                              value={lineDraft.jpText}
                              onChange={(e) =>
                                setLineDraft({
                                  ...lineDraft,
                                  jpText: e.target.value,
                                })
                              }
                              placeholder="Contoh: 私 **は** ブディ **です**。"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                              Bacaan Hiragana / Katakana (untuk audio &amp; belajar)
                            </label>
                            <input
                              type="text"
                              value={lineDraft.jpKana}
                              onChange={(e) =>
                                setLineDraft({
                                  ...lineDraft,
                                  jpKana: e.target.value,
                                })
                              }
                              placeholder="Contoh: わたし **は** ブディ **です**。"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handlePlaySingle(
                                    idx,
                                    getSpeechText(lineDraft)
                                  )
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 cursor-pointer"
                              >
                                <Volume2
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                Putar Pratinjau
                              </button>
                              {activeJikoLines.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteLine(item.id)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 hover:border-red-400 cursor-pointer"
                                >
                                  <Trash2
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  Hapus
                                </button>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={handleCancelLineEdit}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                                Batal
                              </button>
                              <button
                                type="button"
                                onClick={handleSaveLineEdit}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                              >
                                <Check
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                Simpan
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={item.id}
                        className={`py-3.5 px-2 -mx-2 rounded-lg flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors ${
                          isCurrent ? 'bg-blue-50/70 dark:bg-blue-950/30' : ''
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {item.label}
                          </p>
                          <p className="text-lg font-jp text-slate-900 dark:text-white leading-relaxed">
                            {renderBoldParticles(
                              item.jpText || item.jpKana || '—'
                            )}
                          </p>
                          {hasSeparateKana && (
                            <p className="text-sm font-jp text-slate-600 dark:text-slate-300 leading-relaxed">
                              {renderBoldParticles(item.jpKana)}
                            </p>
                          )}
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {item.meaning || 'Belum ada terjemahan.'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-start">
                          <button
                            type="button"
                            onClick={() => handleStartLineEdit(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handlePlaySingle(idx, speechText)}
                            disabled={!speechText}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                              isCurrent
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                            }`}
                          >
                            <Volume2
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            {isCurrent ? 'Memutar...' : 'Putar'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Standard Reference */}
            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Struktur Standar Jikoshoukai (Minna no Nihongo)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Urutan etika perkenalan diri formal dalam bahasa Jepang
                </p>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {STANDARD_JIKOSHOUKAI.map((row, idx) => (
                  <div
                    key={idx}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {row.step}
                      </p>
                      <p className="text-base font-jp text-slate-900 dark:text-slate-100 mt-0.5">
                        {renderBoldParticles(row.jpKana)}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {row.meaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pertanyaan' && (
        <QuestionBankPanel
          questions={customQuestions}
          onUpdateQuestions={onUpdateCustomQuestions}
          speechSpeed={speechSpeed}
        />
      )}
    </div>
  );
};

