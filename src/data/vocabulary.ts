import { VOCAB_1_TO_13 } from './vocab1to13';
import { VOCAB_14_TO_25 } from './vocab14to25';
import { VocabItem } from '@/src/types/learning';

export const VOCABULARY_LIST: VocabItem[] = [
  ...VOCAB_1_TO_13,
  ...VOCAB_14_TO_25,
];

export function getVocabCountByChapter(chapter: number): number {
  return VOCABULARY_LIST.filter((v) => v.chapter === chapter).length;
}
