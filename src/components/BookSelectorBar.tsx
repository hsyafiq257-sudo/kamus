import React from 'react';
import { ArrowRight, BookMarked, ExternalLink } from 'lucide-react';
import {
  ARCHIVE_BOOKS,
  BOOK_CURATED_UNITS,
  DEFAULT_BOOK_ID,
  RENREN_ARCHIVE_URL,
  getBookById,
} from '@/src/data/books';
import { StudyProgressState } from '@/src/types/learning';
import { getBookProgressRecord } from '@/src/utils/storage';

interface BookSelectorBarProps {
  progress: StudyProgressState;
  onSelectBook: (bookId: string) => void;
  onOpenActiveMaterial?: () => void;
}

export const BookSelectorBar: React.FC<BookSelectorBarProps> = ({
  progress,
  onSelectBook,
  onOpenActiveMaterial,
}) => {
  const activeBook = getBookById(progress.activeBookId);
  const bookProg = getBookProgressRecord(progress, activeBook.id);
  const unitsCount =
    activeBook.id === DEFAULT_BOOK_ID
      ? 25
      : (BOOK_CURATED_UNITS[activeBook.id] || []).length;
  const completedUnitsCount =
    activeBook.id === DEFAULT_BOOK_ID
      ? progress.completedChapters.length
      : bookProg.completedChapters.length;

  const unitPct =
    unitsCount > 0
      ? Math.min(100, Math.round((completedUnitsCount / unitsCount) * 100))
      : 0;

  return (
    <section
      aria-label="Pemilih Buku Materi Renren Archive"
      className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
            <BookMarked className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Sumber Materi Aktif · Buku {activeBook.id} ·{' '}
              {activeBook.languageLabel} · {activeBook.totalPages} halaman
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {activeBook.levelHint} — {activeBook.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
          <label htmlFor="renren-book-dropdown" className="sr-only">
            Pilih Buku Materi dari Renren Archive
          </label>
          <select
            id="renren-book-dropdown"
            value={activeBook.id}
            onChange={(e) => onSelectBook(e.target.value)}
            className="w-full sm:w-auto sm:min-w-[330px] max-w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {ARCHIVE_BOOKS.map((book) => (
              <option key={book.id} value={book.id}>
                {book.id} — {book.title} ({book.totalPages} hal., {book.language})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={RENREN_ARCHIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              Renren Archive
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {onOpenActiveMaterial && (
              <button
                type="button"
                onClick={onOpenActiveMaterial}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Buka Materi
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Per-Book Topic Progress Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex-1 min-w-[160px] h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
            style={{ width: `${unitPct}%` }}
          />
        </div>
        <span className="font-mono-num shrink-0">
          Buku {activeBook.id} · {completedUnitsCount}/{unitsCount} topik Bunpou
          selesai ({unitPct}%) · {activeBook.totalPages} halaman (
          {activeBook.language})
        </span>
      </div>
    </section>
  );
};
