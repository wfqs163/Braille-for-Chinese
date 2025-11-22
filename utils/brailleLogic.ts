import { BrailleDots } from '../types';
import { currentInitials, currentFinals, currentTones, doubleInitials, doubleFinals } from './brailleData';

// Helper to clean pinyin for matching keys
const normalizeKey = (key: string): string => {
  return key.toLowerCase().replace('v', 'ü');
};

export const getBraille = (initial: string, final: string, tone: number): { current: BrailleDots[], double: BrailleDots[] } => {
  const i = normalizeKey(initial);
  const f = normalizeKey(final);
  const t = tone.toString();

  // --- Current Scheme Logic ---
  const currentDots: BrailleDots[] = [];
  
  // 1. Initial
  if (currentInitials[i]) {
    currentDots.push({ value: currentInitials[i] });
  } else if (i === '') {
     // Current scheme doesn't strictly require a "zero initial" marker unless confusing, but we omit it for simplicity
  }

  // 2. Final
  // Special handling for combination logic in standard Braille (simplified here)
  // e.g., iang, iong, etc. often have their own single cell or combined representation
  if (currentFinals[f]) {
    currentDots.push({ value: currentFinals[f] });
  } else {
    // Fallback: try to construct final if compound (simple approximation)
    // Real braille has specific rules for 'ian', 'uang' etc. mapped in our data file.
    // If missing, we might push a "question mark" pattern [2,3,6]
    currentDots.push({ value: [2, 3, 6] }); 
  }

  // 3. Tone
  // In "Current Scheme", tone is added. 
  if (currentTones[t]) {
    currentDots.push({ value: currentTones[t] });
  }


  // --- Double Scheme Logic ---
  // Strictly 2 cells: [Initial Cell] [Final+Tone Cell]
  const doubleDots: BrailleDots[] = [];

  // Cell 1: Initial
  if (doubleInitials[i]) {
    doubleDots.push({ value: doubleInitials[i] });
  } else {
    // Zero initial marker for Double Scheme
    doubleDots.push({ value: doubleInitials[''] || [6] });
  }

  // Cell 2: Final (Simplified: In real double braille, the final cell changes based on tone)
  // For this educational app, we will show the Base Final. 
  // NOTE: Developing a full tone-shifting Double Braille engine is complex. 
  // We will display the Base Final and visually indicate the Tone in the UI text, 
  // or just use the base final for the "Double" representation to show the difference in structure.
  if (doubleFinals[f]) {
    doubleDots.push({ value: doubleFinals[f] });
  } else if (currentFinals[f]) {
     // Fallback to current final if double specific is missing
     doubleDots.push({ value: currentFinals[f] });
  } else {
     doubleDots.push({ value: [2, 3, 6] });
  }

  return {
    current: currentDots,
    double: doubleDots
  };
};
