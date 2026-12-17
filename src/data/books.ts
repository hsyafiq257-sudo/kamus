import {
  ArchiveBookSource,
  ArchiveGrammarPoint,
  BookGrammarUnit,
} from '@/src/types/learning';
import { MINNA_2_UNITS } from './booksMinna2';
import { EXTRA_BOOK_UNITS } from './booksExtra';

export const DEFAULT_BOOK_ID = '002';
export const RENREN_ARCHIVE_URL =
  'https://nemuirenren.github.io/renren-archive/index.html';

export const ARCHIVE_BOOKS: ArchiveBookSource[] = [
  {
    id: '002',
    shortLabel: 'Minna no Nihongo I',
    title: 'Minna no Nihongo I (edisi Indonesia)',
    totalPages: 204,
    language: 'id',
    languageLabel: 'Indonesia (id)',
    levelHint: 'Dasar · N5 (Bab 1–25)',
    description:
      'Buku utama tata bahasa tingkat dasar dengan 25 bab terstruktur berbahasa Indonesia.',
  },
  {
    id: '005',
    shortLabel: 'Minna no Nihongo II',
    title: 'Minna no Nihongo II (edisi Indonesia)',
    totalPages: 101,
    language: 'id',
    languageLabel: 'Indonesia (id)',
    levelHint: 'Dasar–Menengah · N4 (Bab 26–50)',
    description:
      'Lanjutan lengkap Bab 26–50 menuju JLPT N4 (potensial, pasif, kausatif, keigo).',
  },
  {
    id: '003',
    shortLabel: 'Tae Kim',
    title: "Tae Kim's Japanese Grammar Guide",
    totalPages: 353,
    language: 'en',
    languageLabel: 'Inggris (en)',
    levelHint: 'Dasar–Mahir · 8 Bagian Inti',
    description:
      'Panduan tata bahasa Jepang sistematis dari partikel dasar hingga pengandaian & ragam formal.',
  },
  {
    id: '004',
    shortLabel: 'Cure Dolly',
    title: 'Cure Dolly Complete Grammar Series Transcript',
    totalPages: 101,
    language: 'en',
    languageLabel: 'Inggris (en)',
    levelHint: 'Struktur Inti · 8 Pelajaran',
    description:
      'Transkrip materi tata bahasa berbasis logika mesin inti kalimat Jepang dan fungsi partikel.',
  },
  {
    id: '006',
    shortLabel: 'JLPT N3',
    title: 'JLPT N3 この一冊で合格する 日本語の森',
    totalPages: 441,
    language: 'ja',
    languageLabel: 'Jepang (ja)',
    levelHint: 'Menengah · 8 Pola Inti N3',
    description:
      'Buku persiapan lulus JLPT N3 seri Nihongo no Mori dengan pembahasan pola tata bahasa inti.',
  },
  {
    id: '007',
    shortLabel: 'JLPT N2',
    title: 'JLPT N2 この一冊で合格する 日本語の森',
    totalPages: 519,
    language: 'ja',
    languageLabel: 'Jepang (ja)',
    levelHint: 'Menengah Atas · 8 Pola Inti N2',
    description:
      'Buku persiapan lulus JLPT N2 seri Nihongo no Mori untuk pola bunpou tingkat lanjut.',
  },
  {
    id: '008',
    shortLabel: 'JLPT N1',
    title: 'JLPT N1 この一冊で合格する 日本語の森',
    totalPages: 520,
    language: 'ja',
    languageLabel: 'Jepang (ja)',
    levelHint: 'Mahir · 8 Pola Inti N1',
    description:
      'Buku persiapan lulus JLPT N1 seri Nihongo no Mori dengan nuansa bunpou tingkat tinggi.',
  },
  {
    id: '001',
    shortLabel: 'Sains / Rika',
    title: '改訂版 中学理科が面白いほどわかる本',
    totalPages: 285,
    language: 'ja',
    languageLabel: 'Jepang (ja)',
    levelHint: 'Bacaan IPA SMP · 6 Pola Rika',
    description:
      'Buku pelajaran IPA SMP berbahasa Jepang untuk melatih pola kalimat penjelas dan hukum alam.',
  },
];

export function getBookById(bookId: string): ArchiveBookSource {
  return ARCHIVE_BOOKS.find((b) => b.id === bookId) || ARCHIVE_BOOKS[0];
}

export interface BookSampleTemplate {
  pageNumber: number;
  rawText: string;
  topicTitle: string;
  summaryId: string;
  grammarPoints: ArchiveGrammarPoint[];
}

export const BOOK_CURATED_UNITS: Record<string, BookGrammarUnit[]> = {
  '005': MINNA_2_UNITS,
  ...EXTRA_BOOK_UNITS,
};

export const BOOK_SAMPLE_TEMPLATES: Record<string, BookSampleTemplate> = {
  '002': {
    pageNumber: 12,
    rawText: `Bab 1 — Pola Kalimat Dasar\n1. KB1 は KB2 です。\nわたし は マイク・ミラー です。`,
    topicTitle: 'Kalimat Positif & Negatif dengan です',
    summaryId:
      'Membahas pola pengenalan diri dasar menggunakan topik kalimat dan predikat sopan.',
    grammarPoints: [],
  },
};
