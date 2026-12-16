import * as XLSX from 'xlsx';
import { StudyProgressState } from '@/src/types/learning';
import { VOCABULARY_LIST } from '@/src/data/vocabulary';
import { KANJI_LIST } from '@/src/data/kanji';
import { calculateStudyStreak, getTodayDateKey } from './storage';

function buildExportRows(state: StudyProgressState) {
  const masteredVocabSet = new Set(state.masteredVocabIds);
  const masteredKanjiSet = new Set(state.masteredKanjiIds);

  const vocabRows = VOCABULARY_LIST.filter((v) => masteredVocabSet.has(v.id)).map((v, i) => ({
    No: i + 1,
    Bab: `Bab ${v.chapter}`,
    'Hiragana / Katakana': v.kana,
    Kanji: v.kanji || '-',
    'Arti (Indonesia)': v.meaning,
    'Jenis Kata': v.partOfSpeech,
    'Contoh Kalimat': v.exampleKana,
    'Terjemahan Contoh': v.exampleMeaning,
    'Tanggal Hafal': state.vocabMasteredAt[v.id] || '-',
  }));

  const kanjiRows = KANJI_LIST.filter((k) => masteredKanjiSet.has(k.id)).map((k, i) => ({
    No: i + 1,
    Kanji: k.character,
    Arti: k.meaning,
    Onyomi: k.onyomi,
    Kunyomi: k.kunyomi,
    'Jumlah Coretan': k.strokes,
    Bab: `Bab ${k.chapter}`,
    'Contoh Kosakata': k.compounds.map((c) => `${c.word} (${c.reading}: ${c.meaning})`).join('; '),
    'Tanggal Hafal': state.kanjiMasteredAt[k.id] || '-',
  }));

  return { vocabRows, kanjiRows };
}

export function exportToExcelXlsx(state: StudyProgressState): void {
  const { vocabRows, kanjiRows } = buildExportRows(state);
  const wb = XLSX.utils.book_new();

  const summaryRows = [
    { Metrik: 'Tanggal Export', Nilai: getTodayDateKey() },
    { Metrik: 'Streak Belajar (Hari)', Nilai: calculateStudyStreak(state) },
    { Metrik: 'Total Kosakata Dihafal', Nilai: `${vocabRows.length} / ${VOCABULARY_LIST.length}` },
    { Metrik: 'Total Kanji Dihafal', Nilai: `${kanjiRows.length} / ${KANJI_LIST.length}` },
    { Metrik: 'Bab Bunpou Dipelajari', Nilai: `${state.completedChapters.length} / 25` },
  ];

  const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
  wsSummary['!cols'] = [{ wch: 28 }, { wch: 24 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Ringkasan');

  const wsVocab = XLSX.utils.json_to_sheet(
    vocabRows.length > 0
      ? vocabRows
      : [{ Info: 'Belum ada kosakata yang ditandai Sudah Hafal.' }]
  );
  wsVocab['!cols'] = [
    { wch: 5 },
    { wch: 8 },
    { wch: 22 },
    { wch: 14 },
    { wch: 26 },
    { wch: 18 },
    { wch: 36 },
    { wch: 36 },
    { wch: 14 },
  ];
  XLSX.utils.book_append_sheet(wb, wsVocab, 'Kosakata Dihafal');

  const wsKanji = XLSX.utils.json_to_sheet(
    kanjiRows.length > 0
      ? kanjiRows
      : [{ Info: 'Belum ada Kanji yang ditandai Sudah Hafal.' }]
  );
  wsKanji['!cols'] = [
    { wch: 5 },
    { wch: 10 },
    { wch: 22 },
    { wch: 18 },
    { wch: 22 },
    { wch: 16 },
    { wch: 8 },
    { wch: 48 },
    { wch: 14 },
  ];
  XLSX.utils.book_append_sheet(wb, wsKanji, 'Kanji Dihafal');

  XLSX.writeFile(wb, `Nihongo-Note-Rekap-${getTodayDateKey()}.xlsx`);
}

export function exportToCsv(state: StudyProgressState): void {
  const { vocabRows, kanjiRows } = buildExportRows(state);

  const escapeCsv = (val: string | number) => {
    const str = String(val ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines: string[] = [];
  lines.push('REKAP KOSAKATA DIHAFAL');
  lines.push('No,Bab,Hiragana/Katakana,Kanji,Arti,Jenis Kata,Contoh Kalimat,Terjemahan,Tanggal Hafal');
  if (vocabRows.length === 0) {
    lines.push('Belum ada kosakata yang dihafal');
  } else {
    for (const r of vocabRows) {
      lines.push(
        [
          r.No,
          r.Bab,
          r['Hiragana / Katakana'],
          r.Kanji,
          r['Arti (Indonesia)'],
          r['Jenis Kata'],
          r['Contoh Kalimat'],
          r['Terjemahan Contoh'],
          r['Tanggal Hafal'],
        ]
          .map(escapeCsv)
          .join(',')
      );
    }
  }

  lines.push('');
  lines.push('REKAP KANJI DIHAFAL');
  lines.push('No,Kanji,Arti,Onyomi,Kunyomi,Jumlah Coretan,Bab,Contoh Kosakata,Tanggal Hafal');
  if (kanjiRows.length === 0) {
    lines.push('Belum ada Kanji yang dihafal');
  } else {
    for (const r of kanjiRows) {
      lines.push(
        [
          r.No,
          r.Kanji,
          r.Arti,
          r.Onyomi,
          r.Kunyomi,
          r['Jumlah Coretan'],
          r.Bab,
          r['Contoh Kosakata'],
          r['Tanggal Hafal'],
        ]
          .map(escapeCsv)
          .join(',')
      );
    }
  }

  const bom = '\uFEFF';
  const blob = new Blob([bom + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Nihongo-Note-Rekap-${getTodayDateKey()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
