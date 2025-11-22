import { BrailleTableData } from '../types';

// --- 1. 现行盲文 (Current Scheme) ---
// Based on Standard Chinese Braille (1952/1990)

export const currentInitials: BrailleTableData = {
  'b': [1, 2], 'p': [1, 2, 3, 4], 'm': [1, 3, 4], 'f': [1, 4, 5],
  'd': [1, 4, 5], 't': [1, 2, 3, 5], 'n': [1, 3, 4, 5], 'l': [1, 2, 3],
  'g': [1, 2, 4, 5], 'k': [1, 3], 'h': [1, 2, 5],
  'j': [1, 2, 4, 5], 'q': [1, 3], 'x': [1, 2, 5], // g/k/h share with j/q/x
  'zh': [3, 4, 5, 6], 'ch': [1, 2, 3, 4, 5], 'sh': [1, 5, 6], 'r': [2, 4, 5],
  'z': [1, 3, 5, 6], 'c': [1, 2, 3, 4, 6], 's': [2, 3, 4],
  'y': [1, 2, 4, 5, 6], 'w': [1, 2, 3, 4, 5, 6],
  '': [] // Null initial
};

export const currentFinals: BrailleTableData = {
  'a': [4], 'o': [1, 3, 5], 'e': [1, 5],
  'i': [2, 4], 'u': [1, 3, 6], 'ü': [3, 4, 6],
  'ai': [2, 4, 6], 'ei': [2, 3, 4, 6], 'ui': [2, 4, 5, 6],
  'ao': [2, 3, 5], 'ou': [1, 2, 3, 5, 6], 'iu': [1, 2, 5, 6],
  'ie': [1, 5, 6], 'üe': [3, 4, 5, 6], 'er': [1, 2, 3, 5, 6],
  'an': [1, 2, 3, 6], 'en': [5, 6], 'in': [1, 2, 6], 'un': [1, 6], 'ün': [2, 6],
  'ang': [2, 3, 4, 5, 6], 'eng': [2, 5, 6], 'ing': [2, 3, 5, 6], 'ong': [2, 3, 5, 6],
  // Special mappings often used in simplified context or combinations
  'ia': [1, 2, 4, 6], 'ian': [1, 2, 3, 4, 6], 'iang': [2, 3, 4, 6], 'iao': [3, 4], 'iong': [1, 4, 6],
  'ua': [1, 2, 3, 4, 5, 6], 'uai': [2, 3, 4, 5, 6], 'uan': [1, 2, 3, 5, 6], 'uang': [2, 3, 4, 5, 6], 'uo': [1, 3, 5],
  'üan': [2, 3, 4, 5, 6],
};

export const currentTones: BrailleTableData = {
  '1': [1], // Sometimes omitted
  '2': [2],
  '3': [3],
  '4': [4],
  '0': [],  // Neutral
};


// --- 2. 双拼盲文 (Two-Cell / Double Scheme) ---
// This is a simplified representation of the "Two-Cell" system where every char is strictly 2 cells.
// Mapping is illustrative of the structure: Initial Cell + Final Cell.
// Real-world usage varies; using a standard subset for demonstration.

export const doubleInitials: BrailleTableData = {
  'b': [1, 2], 'p': [1, 2, 3, 4], 'm': [1, 3, 4], 'f': [1, 4, 5],
  'd': [1, 4, 5], 't': [1, 2, 3, 5], 'n': [1, 3, 4, 5], 'l': [1, 2, 3],
  'g': [1, 2, 4, 5], 'k': [1, 3], 'h': [1, 2, 5],
  'j': [1, 2, 4, 5], 'q': [1, 3], 'x': [1, 2, 5],
  'zh': [3, 4, 5, 6], 'ch': [1, 2, 3, 4, 5], 'sh': [1, 5, 6], 'r': [2, 4, 5],
  'z': [1, 3, 5, 6], 'c': [1, 2, 3, 4, 6], 's': [2, 3, 4],
  'y': [1, 2, 4, 5, 6], 'w': [2, 4, 5, 6], // Note: W often different in Double
  '': [6] // Zero initial often marked
};

export const doubleFinals: BrailleTableData = {
  // In Double Braille, finals often carry the tone or are mapped differently to fit into the 2nd cell.
  // This map approximates the "Base" form of the final in the 2nd cell position.
  'a': [4], 'o': [1, 3, 5], 'e': [1, 5],
  'i': [2, 4], 'u': [1, 3, 6], 'ü': [3, 4, 6],
  'ai': [2, 4, 6], 'ei': [2, 3, 4, 6], 'ui': [2, 4, 5, 6],
  'ao': [2, 3, 5], 'ou': [1, 2, 3, 5, 6], 'iu': [1, 2, 5, 6],
  'an': [1, 2, 3, 6], 'en': [5, 6], 'in': [1, 2, 6], 'un': [1, 6], 'ün': [2, 6],
  'ang': [2, 3, 4, 5, 6], 'eng': [2, 5, 6], 'ing': [2, 3, 5, 6], 'ong': [2, 3, 5, 6],
  'ia': [1, 4], 'ian': [1, 2, 3], 'iang': [2, 5], 'iao': [3, 4], 'ie': [1, 5, 6], 'iong': [1, 2, 6],
  'ua': [3, 5], 'uai': [2, 3, 4, 5], 'uan': [2, 3, 5], 'uang': [2, 3, 5, 6], 'uo': [1, 3, 5],
  'üe': [3, 4, 5, 6], 'üan': [2, 3, 4, 5, 6]
};
