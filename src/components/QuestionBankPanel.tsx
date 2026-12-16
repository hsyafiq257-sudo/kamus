import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  HelpCircle,
  Plus,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { CustomQuestionItem } from '@/src/types/learning';
import { SpeechSpeed, speakJapanese, stopSpeech } from '@/src/utils/speech';
import { renderBoldParticles } from '@/src/utils/text';
import { getTodayDateKey } from '@/src/utils/storage';

interface QuestionBankPanelProps {
  questions: CustomQuestionItem[];
  onUpdateQuestions: (questions: CustomQuestionItem[]) => void;
  speechSpeed: SpeechSpeed;
}

type FilterMode = 'all' | 'learning' | 'mastered';

interface QuestionFormState {
  questionJp: string;
  questionKana: string;
  meaning: string;
  answerJp: string;
  answerKana: string;
  answerNote: string;
}

const EMPTY_FORM: QuestionFormState = {
  questionJp: '',
  questionKana: '',
  meaning: '',
  answerJp: '',
  answerKana: '',
  answerNote: '',
};

export const QuestionBankPanel: React.FC<QuestionBankPanelProps> = ({
  questions,
  onUpdateQuestions,
  speechSpeed,
}) => {
  const [form, setForm] = useState<QuestionFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [hideAllDetails, setHideAllDetails] = useState(false);
  const [cardVisibilityOverrides, setCardVisibilityOverrides] = useState<
    Record<string, boolean>
  >({});

  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<QuestionFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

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

  const masteredCount = useMemo(
    () => questions.filter((q) => q.mastered).length,
    [questions]
  );
  const learningCount = questions.length - masteredCount;

  const filteredQuestions = useMemo(() => {
    if (filterMode === 'mastered') {
      return questions.filter((q) => q.mastered);
    }
    if (filterMode === 'learning') {
      return questions.filter((q) => !q.mastered);
    }
    return questions;
  }, [questions, filterMode]);

  const getQuestionSpeech = (item: Pick<CustomQuestionItem, 'questionJp' | 'questionKana'>) =>
    item.questionKana.trim() || item.questionJp.trim();

  const getAnswerSpeech = (item: Pick<CustomQuestionItem, 'answerJp' | 'answerKana'>) =>
    item.answerKana.trim() || item.answerJp.trim();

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

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const qJp = form.questionJp.trim() || form.questionKana.trim();
    const qKana = form.questionKana.trim() || form.questionJp.trim();
    const aJp = form.answerJp.trim() || form.answerKana.trim();
    const aKana = form.answerKana.trim() || form.answerJp.trim();

    if (!qJp) {
      setFormError('Isi minimal teks pertanyaan bahasa Jepang atau bacaan Hiragana/Katakana.');
      return;
    }

    const newItem: CustomQuestionItem = {
      id: `q-${Date.now()}`,
      questionJp: qJp,
      questionKana: qKana,
      meaning: form.meaning.trim(),
      answerJp: aJp,
      answerKana: aKana,
      answerNote: form.answerNote.trim(),
      mastered: false,
      createdAt: getTodayDateKey(),
    };

    onUpdateQuestions([newItem, ...questions]);
    setForm(EMPTY_FORM);
    setFormError(null);
    setFilterMode('all');
    setStatusNotice('Pertanyaan baru ditambahkan dan tersimpan.');
  };

  const handleStartEdit = (item: CustomQuestionItem) => {
    stopSpeech();
    setPlayingKey(null);
    setConfirmDeleteId(null);
    setEditingId(item.id);
    setEditDraft({
      questionJp: item.questionJp,
      questionKana: item.questionKana,
      meaning: item.meaning,
      answerJp: item.answerJp,
      answerKana: item.answerKana,
      answerNote: item.answerNote,
    });
  };

  const handleSaveEdit = (id: string) => {
    const qJp = editDraft.questionJp.trim() || editDraft.questionKana.trim();
    const qKana = editDraft.questionKana.trim() || editDraft.questionJp.trim();
    if (!qJp) return;

    const aJp = editDraft.answerJp.trim() || editDraft.answerKana.trim();
    const aKana = editDraft.answerKana.trim() || editDraft.answerJp.trim();

    const updated = questions.map((q) =>
      q.id === id
        ? {
            ...q,
            questionJp: qJp,
            questionKana: qKana,
            meaning: editDraft.meaning.trim(),
            answerJp: aJp,
            answerKana: aKana,
            answerNote: editDraft.answerNote.trim(),
          }
        : q
    );

    onUpdateQuestions(updated);
    setEditingId(null);
    setStatusNotice('Perubahan pertanyaan disimpan.');
  };

  const handleDelete = (id: string) => {
    stopSpeech();
    setPlayingKey(null);
    onUpdateQuestions(questions.filter((q) => q.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
    setConfirmDeleteId(null);
    setStatusNotice('Pertanyaan dihapus.');
  };

  const handleToggleMastered = (id: string, mastered: boolean) => {
    onUpdateQuestions(
      questions.map((q) => (q.id === id ? { ...q, mastered } : q))
    );
  };

  const handleToggleGlobalVisibility = () => {
    const nextHide = !hideAllDetails;
    setHideAllDetails(nextHide);
    setCardVisibilityOverrides({});
  };

  const isCardDetailsVisible = (id: string): boolean => {
    if (id in cardVisibilityOverrides) {
      return cardVisibilityOverrides[id];
    }
    return !hideAllDetails;
  };

  const toggleCardVisibility = (id: string) => {
    const currentlyVisible = isCardDetailsVisible(id);
    setCardVisibilityOverrides((prev) => ({
      ...prev,
      [id]: !currentlyVisible,
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Add Custom Question Form */}
      <form
        onSubmit={handleAddQuestion}
        className="lg:col-span-5 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Bank Pertanyaan Kustom
          </div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Tambah Pertanyaan Latihan
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Catat pertanyaan bahasa Jepang yang ingin Anda latih beserta bacaan,
            arti, dan contoh jawabannya.
          </p>
        </div>

        {formError && (
          <p className="text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2">
            {formError}
          </p>
        )}

        <div className="space-y-3.5">
          <div>
            <label
              htmlFor="q-jp-input"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Pertanyaan Bahasa Jepang (boleh pakai **partikel**)
            </label>
            <input
              id="q-jp-input"
              type="text"
              value={form.questionJp}
              onChange={(e) => {
                setFormError(null);
                setForm({ ...form, questionJp: e.target.value });
              }}
              placeholder="Contoh: おなまえは なんですか。"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="q-kana-input"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Bacaan Hiragana / Katakana (untuk belajar &amp; audio)
            </label>
            <input
              id="q-kana-input"
              type="text"
              value={form.questionKana}
              onChange={(e) => {
                setFormError(null);
                setForm({ ...form, questionKana: e.target.value });
              }}
              placeholder="Contoh: おなまえ **は** なん **ですか**。"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="q-meaning-input"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Arti Bahasa Indonesia
            </label>
            <input
              id="q-meaning-input"
              type="text"
              value={form.meaning}
              onChange={(e) => setForm({ ...form, meaning: e.target.value })}
              placeholder="Contoh: Siapa nama Anda?"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Contoh / Catatan Jawaban untuk Dihafalkan
            </p>

            <div>
              <label
                htmlFor="a-jp-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Jawaban Bahasa Jepang
              </label>
              <input
                id="a-jp-input"
                type="text"
                value={form.answerJp}
                onChange={(e) => setForm({ ...form, answerJp: e.target.value })}
                placeholder="Contoh: わたし **は** ブディ **です**。"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="a-kana-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Bacaan Jawaban (Hiragana / Katakana)
              </label>
              <input
                id="a-kana-input"
                type="text"
                value={form.answerKana}
                onChange={(e) =>
                  setForm({ ...form, answerKana: e.target.value })
                }
                placeholder="Contoh: わたし **は** ブディ **です**。"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="a-note-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Arti / Catatan Jawaban
              </label>
              <textarea
                id="a-note-input"
                rows={2}
                value={form.answerNote}
                onChange={(e) =>
                  setForm({ ...form, answerNote: e.target.value })
                }
                placeholder="Contoh: Saya adalah Budi. (Gunakan bentuk sopan ~desu)"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Tambah Pertanyaan
        </button>
      </form>

      {/* Right: Question List & Memorization Controls */}
      <div className="lg:col-span-7 space-y-4">
        {/* Summary & Memorization Toolbar */}
        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Daftar Pertanyaan Latihan
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num mt-0.5">
                {questions.length} pertanyaan · {masteredCount} Sudah Hafal ·{' '}
                {learningCount} Belum Hafal
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleGlobalVisibility}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer ${
                hideAllDetails
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
              }`}
            >
              {hideAllDetails ? (
                <>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Tampilkan Semua Arti &amp; Jawaban
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  Sembunyikan Arti &amp; Jawaban
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div
              role="group"
              aria-label="Filter status hafalan pertanyaan"
              className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              {(
                [
                  { id: 'all', label: `Semua (${questions.length})` },
                  { id: 'learning', label: `Belum Hafal (${learningCount})` },
                  { id: 'mastered', label: `Sudah Hafal (${masteredCount})` },
                ] as { id: FilterMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterMode === tab.id
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {statusNotice && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {statusNotice}
              </p>
            )}
          </div>
        </div>

        {/* Question Cards */}
        {filteredQuestions.length === 0 ? (
          <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {questions.length === 0
                ? 'Belum ada pertanyaan latihan.'
                : 'Tidak ada pertanyaan pada filter ini.'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {questions.length === 0
                ? 'Tambahkan pertanyaan baru melalui form di sebelah kiri untuk mulai berlatih.'
                : 'Ubah filter ke Semua atau tambahkan pertanyaan baru.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((item, idx) => {
              const qSpeech = getQuestionSpeech(item);
              const aSpeech = getAnswerSpeech(item);
              const isPlayingQ = playingKey === `q-${item.id}`;
              const isPlayingA = playingKey === `a-${item.id}`;
              const hasSeparateQKana =
                item.questionKana.trim() !== '' &&
                item.questionKana.trim() !== item.questionJp.trim();
              const hasSeparateAKana =
                item.answerKana.trim() !== '' &&
                item.answerKana.trim() !== item.answerJp.trim();
              const detailsVisible = isCardDetailsVisible(item.id);
              const hasAnswerContent = Boolean(
                item.answerJp.trim() ||
                  item.answerKana.trim() ||
                  item.answerNote.trim()
              );

              if (editingId === item.id) {
                return (
                  <div
                    key={item.id}
                    className="p-5 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-blue-300 dark:border-blue-700 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        Edit Pertanyaan #{idx + 1}
                      </p>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                      >
                        Tutup
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                            Pertanyaan Bahasa Jepang
                          </label>
                          <input
                            type="text"
                            value={editDraft.questionJp}
                            onChange={(e) =>
                              setEditDraft({
                                ...editDraft,
                                questionJp: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                            Bacaan Hiragana / Katakana
                          </label>
                          <input
                            type="text"
                            value={editDraft.questionKana}
                            onChange={(e) =>
                              setEditDraft({
                                ...editDraft,
                                questionKana: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                          Arti Bahasa Indonesia
                        </label>
                        <input
                          type="text"
                          value={editDraft.meaning}
                          onChange={(e) =>
                            setEditDraft({
                              ...editDraft,
                              meaning: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                            Jawaban Bahasa Jepang
                          </label>
                          <input
                            type="text"
                            value={editDraft.answerJp}
                            onChange={(e) =>
                              setEditDraft({
                                ...editDraft,
                                answerJp: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                            Bacaan Jawaban (Kana)
                          </label>
                          <input
                            type="text"
                            value={editDraft.answerKana}
                            onChange={(e) =>
                              setEditDraft({
                                ...editDraft,
                                answerKana: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-jp text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                          Arti / Catatan Jawaban
                        </label>
                        <textarea
                          rows={2}
                          value={editDraft.answerNote}
                          onChange={(e) =>
                            setEditDraft({
                              ...editDraft,
                              answerNote: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handlePlayAudio(
                              `preview-q-${item.id}`,
                              getQuestionSpeech(editDraft)
                            )
                          }
                          disabled={!getQuestionSpeech(editDraft)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 cursor-pointer disabled:opacity-50"
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Putar Pertanyaan
                        </button>
                        {getAnswerSpeech(editDraft) && (
                          <button
                            type="button"
                            onClick={() =>
                              handlePlayAudio(
                                `preview-a-${item.id}`,
                                getAnswerSpeech(editDraft)
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Putar Jawaban
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(item.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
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
                  className="p-5 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
                >
                  {/* Top metadata & Edit/Delete */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono-num text-slate-400 dark:text-slate-500">
                        #{idx + 1}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      {item.mastered ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Sudah Hafal
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Belum Hafal
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(item)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        Edit
                      </button>

                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-600 hover:bg-red-700 text-white whitespace-nowrap cursor-pointer"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 whitespace-nowrap cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-red-600 dark:text-red-400 hover:border-red-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Question Content */}
                  <div className="space-y-1.5">
                    <p className="text-lg sm:text-xl font-jp text-slate-900 dark:text-white leading-relaxed">
                      {renderBoldParticles(item.questionJp || item.questionKana)}
                    </p>
                    {hasSeparateQKana && (
                      <p className="text-sm font-jp text-slate-600 dark:text-slate-300 leading-relaxed">
                        {renderBoldParticles(item.questionKana)}
                      </p>
                    )}

                    {detailsVisible ? (
                      <p className="text-sm text-slate-600 dark:text-slate-400 pt-0.5">
                        {item.meaning || 'Belum ada arti bahasa Indonesia.'}
                      </p>
                    ) : (
                      <p className="text-xs italic text-slate-400 dark:text-slate-500 pt-0.5">
                        Arti dan contoh jawaban disembunyikan (Mode Hafalan).
                      </p>
                    )}
                  </div>

                  {/* Sample Answer & Note (shown when detailsVisible) */}
                  {detailsVisible && hasAnswerContent && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Contoh / Catatan Jawaban
                      </p>
                      {(item.answerJp.trim() || item.answerKana.trim()) && (
                        <p className="text-base font-jp text-slate-900 dark:text-slate-100 leading-relaxed">
                          {renderBoldParticles(
                            item.answerJp || item.answerKana
                          )}
                        </p>
                      )}
                      {hasSeparateAKana && (
                        <p className="text-sm font-jp text-slate-600 dark:text-slate-300">
                          {renderBoldParticles(item.answerKana)}
                        </p>
                      )}
                      {item.answerNote.trim() && (
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {item.answerNote}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Card Audio, Hide/Show, and Memorization Status Controls */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePlayAudio(`q-${item.id}`, qSpeech)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isPlayingQ
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {isPlayingQ ? 'Memutar...' : 'Putar Pertanyaan'}
                      </button>

                      {aSpeech && (
                        <button
                          type="button"
                          onClick={() => handlePlayAudio(`a-${item.id}`, aSpeech)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isPlayingA
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {isPlayingA ? 'Memutar...' : 'Putar Jawaban'}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleCardVisibility(item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {detailsVisible ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                            Sembunyikan Arti &amp; Jawaban
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            Tampilkan Arti &amp; Jawaban
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleMastered(item.id, false)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          !item.mastered
                            ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Belum Hafal
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleMastered(item.id, true)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          item.mastered
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Sudah Hafal
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
