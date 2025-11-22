export interface BrailleDots {
  value: number[]; // Array of numbers 1-6 representing dots
}

export interface BrailleChar {
  hanzi: string;
  pinyin: string;
  initial: string;
  final: string;
  tone: number;
  currentScheme: BrailleDots[]; // Usually 1-3 cells (Initial + Final + Tone)
  doubleScheme: BrailleDots[]; // Strictly 2 cells
}

export enum SchemeType {
  CURRENT = 'CURRENT',
  DOUBLE = 'DOUBLE'
}

export interface PinyinPart {
  text: string;
  dots: number[];
}

export type BrailleTableData = Record<string, number[]>;