import { CHAPTERS_1_TO_13 } from './chapters1to13';
import { CHAPTERS_14_TO_25 } from './chapters14to25';
import { ChapterData } from '@/src/types/learning';

export const ALL_CHAPTERS: ChapterData[] = [
  ...CHAPTERS_1_TO_13,
  ...CHAPTERS_14_TO_25,
];
