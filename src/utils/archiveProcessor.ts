import {
  ArchiveBookSource,
  ArchiveGrammarExample,
  ArchiveGrammarPoint,
  ArchivePageNote,
} from '@/src/types/learning';
import { BOOK_SAMPLE_TEMPLATES } from '@/src/data/books';
import {
  annotateJapaneseParticles,
  getParticleExplanations,
} from '@/src/utils/particles';

const KANJI_REGEX = /[\u4E00-\u9FAF\u3400-\u4DBF]/;
const JAPANESE_LINE_REGEX = /[\u3040-\u309F\u30A0-\u30FF]/;

export function containsKanji(text: string): boolean {
  return KANJI_REGEX.test(text);
}

/**
 * Normalizes a pasted Japanese line to preserve Hiragana/Katakana and mark particles in **...**.
 * If pasted raw text already contains no Kanji, keeps its Hiragana/Katakana cleanly.
 */
function formatKanaLineWithParticles(rawLine: string): {
  jpKana: string;
  hadKanjiStripped: boolean;
} {
  const cleaned = rawLine
    .replace(/^[0-9.\-•・\s]+/, '')
    .replace(/[()（）]/g, ' ')
    .trim();

  const hadKanji = containsKanji(cleaned);
  // If user pasted kana reading beside kanji or plain kana, extract kana or keep clean text
  const annotated = cleaned.includes('**')
    ? cleaned
    : annotateJapaneseParticles(cleaned);

  return {
    jpKana: annotated,
    hadKanjiStripped: hadKanji,
  };
}

/**
 * Deterministic offline / template-ready Bunpou formatter for Renren Archive page texts.
 * Focuses strictly on grammar patterns, bold particles, and zero-Kanji sample mode.
 */
export function processArchivePageLocally(
  book: ArchiveBookSource,
  pageNumber: number,
  rawText: string
): ArchivePageNote {
  const trimmed = rawText.trim();
  const sample = BOOK_SAMPLE_TEMPLATES[book.id];

  // If raw text matches or strongly overlaps the curated sample template for this book, use its clean zero-Kanji Bunpou breakdown
  if (
    sample &&
    (!trimmed ||
      trimmed === sample.rawText.trim() ||
      (trimmed.slice(0, 40) === sample.rawText.trim().slice(0, 40) &&
        pageNumber === sample.pageNumber))
  ) {
    return {
      id: `note-${book.id}-p${pageNumber}-${Date.now()}`,
      bookId: book.id,
      pageNumber,
      topicTitle: sample.topicTitle,
      summaryId: sample.summaryId,
      rawExcerpt: trimmed || sample.rawText,
      modeUsed: 'local-template',
      grammarPoints: sample.grammarPoints.map((gp) => ({
        ...gp,
        examples: gp.examples.map((ex) => ({
          ...ex,
          particleNotes: [...ex.particleNotes],
        })),
      })),
      updatedAt: new Date().toISOString(),
    };
  }

  // Parse pasted raw text line by line
  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const headingCandidate =
    lines.find((l) => !JAPANESE_LINE_REGEX.test(l) && l.length <= 90) ||
    `Catatan Bunpou Halaman ${pageNumber}`;

  const patternLines: string[] = [];
  const jpExamples: { jpKana: string; meaningId: string }[] = [];
  const explanationLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Pattern markers such as ～, 〜, ->, KB1, N1, Vて, etc.
    if (
      /[～〜]|(KB\d|N\d|V(?:て|ない|た|る)|A[い|な])/.test(line) &&
      !line.startsWith('Artinya') &&
      !line.startsWith('Meaning')
    ) {
      patternLines.push(annotateJapaneseParticles(line));
      continue;
    }

    // Meaning / explanation line paired after a Japanese line
    if (/^(Artinya|Arti|Meaning|Terjemahan)\s*[:：]/i.test(line)) {
      const meaningClean = line.replace(
        /^(Artinya|Arti|Meaning|Terjemahan)\s*[:：]\s*/i,
        ''
      );
      if (jpExamples.length > 0 && !jpExamples[jpExamples.length - 1].meaningId) {
        jpExamples[jpExamples.length - 1].meaningId = meaningClean;
      } else {
        explanationLines.push(meaningClean);
      }
      continue;
    }

    // Japanese sentence line
    if (JAPANESE_LINE_REGEX.test(line)) {
      const formatted = formatKanaLineWithParticles(line);
      // Look ahead for translation on the immediate next line if it has no Japanese
      let nextMeaning = '';
      const nextLine = lines[i + 1];
      if (nextLine && !JAPANESE_LINE_REGEX.test(nextLine)) {
        nextMeaning = nextLine.replace(
          /^(Artinya|Arti|Meaning|Terjemahan)\s*[:：]\s*/i,
          ''
        );
        i += 1;
      }
      jpExamples.push({
        jpKana: formatted.jpKana,
        meaningId:
          nextMeaning ||
          `Contoh kalimat halaman ${pageNumber} (${book.languageLabel}).`,
      });
      continue;
    }

    if (line !== headingCandidate) {
      explanationLines.push(line);
    }
  }

  const examples: ArchiveGrammarExample[] =
    jpExamples.length > 0
      ? jpExamples.slice(0, 6).map((ex) => {
          const safeKana = containsKanji(ex.jpKana)
            ? ex.jpKana.replace(/[\u4E00-\u9FAF\u3400-\u4DBF]/g, '□')
            : ex.jpKana;
          const annotated = safeKana.includes('**')
            ? safeKana
            : annotateJapaneseParticles(safeKana);
          return {
            jpKana: annotated,
            meaningId: ex.meaningId,
            particleNotes: getParticleExplanations(annotated),
          };
        })
      : [
          {
            jpKana: 'ここ **に** ほん **が** あります。',
            meaningId:
              'Contoh placeholder — sunting kalimat di atas memakai Hiragana & Katakana (tanpa Kanji).',
            particleNotes: getParticleExplanations(
              'ここ **に** ほん **が** あります。'
            ),
          },
        ];

  const primaryPattern =
    patternLines.length > 0
      ? patternLines[0]
      : `Pola Bunpou · ${book.title} (Hal. ${pageNumber})`;

  const grammarPoints: ArchiveGrammarPoint[] = [
    {
      pattern: primaryPattern,
      explanationId:
        explanationLines.length > 0
          ? explanationLines.slice(0, 3).join(' ')
          : `Ringkasan tata bahasa dari ${book.title} halaman ${pageNumber}. Partikel ditandai tebal untuk memudahkan analisis pola kalimat.`,
      examples,
    },
  ];

  // Add secondary pattern card if multiple pattern lines detected
  if (patternLines.length > 1) {
    grammarPoints.push({
      pattern: patternLines[1],
      explanationId:
        explanationLines.slice(3, 5).join(' ') ||
        'Pola kalimat tambahan yang terdeteksi pada halaman ini.',
      examples: examples.slice(1, 3),
    });
  }

  const kanjiDetectedWarning = jpExamples.some((ex) => containsKanji(ex.jpKana));

  return {
    id: `note-${book.id}-p${pageNumber}-${Date.now()}`,
    bookId: book.id,
    pageNumber,
    topicTitle: headingCandidate,
    summaryId: kanjiDetectedWarning
      ? `Catatan Bunpou halaman ${pageNumber} (${book.title}). Karakter Kanji pada input otomatis diganti tanda □ — gunakan mode AI atau sunting bacaan Hiragana/Katakana agar bebas Kanji.`
      : `Catatan Bunpou halaman ${pageNumber} (${book.title}) dengan penandaan partikel tebal dan contoh Hiragana/Katakana.`,
    rawExcerpt: trimmed,
    modeUsed: 'local-template',
    grammarPoints,
    updatedAt: new Date().toISOString(),
  };
}

export async function processArchivePageViaAi(
  book: ArchiveBookSource,
  pageNumber: number,
  rawText: string
): Promise<ArchivePageNote> {
  const response = await fetch('/api/archive/process-page', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      bookId: book.id,
      bookTitle: book.title,
      language: book.language,
      pageNumber,
      rawText,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
    result?: {
      topicTitle?: string;
      summaryId?: string;
      grammarPoints?: ArchiveGrammarPoint[];
    };
  };

  if (!response.ok || !payload.ok || !payload.result) {
    throw new Error(
      payload.error ||
        'Gagal memproses teks halaman lewat AI. Periksa koneksi atau gunakan "Proses Cepat Lokal (Template)".'
    );
  }

  const normalizedPoints: ArchiveGrammarPoint[] = Array.isArray(
    payload.result.grammarPoints
  )
    ? payload.result.grammarPoints.map((gp) => ({
        pattern: gp.pattern || 'Pola Bunpou',
        explanationId: gp.explanationId || '',
        examples: Array.isArray(gp.examples)
          ? gp.examples.map((ex) => {
              const annotated = ex.jpKana?.includes('**')
                ? ex.jpKana
                : annotateJapaneseParticles(ex.jpKana || '');
              return {
                jpKana: annotated,
                meaningId: ex.meaningId || '',
                particleNotes:
                  Array.isArray(ex.particleNotes) && ex.particleNotes.length > 0
                    ? ex.particleNotes
                    : getParticleExplanations(annotated),
              };
            })
          : [],
      }))
    : [];

  return {
    id: `note-${book.id}-p${pageNumber}-${Date.now()}`,
    bookId: book.id,
    pageNumber,
    topicTitle:
      payload.result.topicTitle || `Bunpou Halaman ${pageNumber} (${book.title})`,
    summaryId:
      payload.result.summaryId ||
      `Ringkasan tata bahasa halaman ${pageNumber} dari ${book.title}.`,
    rawExcerpt: rawText.trim(),
    modeUsed: 'ai',
    grammarPoints: normalizedPoints,
    updatedAt: new Date().toISOString(),
  };
}
