export enum IPACategory {
  MONOPHTHONG = 'Monophthongs',
  DIPHTHONG = 'Diphthongs',
  CONSONANT_PLOSIVE = 'Plosives',
  CONSONANT_FRICATIVE = 'Fricatives',
  CONSONANT_AFFRICATE = 'Affricates',
  CONSONANT_NASAL = 'Nasals',
  CONSONANT_APPROXIMANT = 'Approximants',
}

export interface IPASymbol {
  symbol: string;
  name: string;
  category: IPACategory;
  description: string;
  examples: string[]; // Words that use this sound
  isVowel: boolean;
}

export interface DictionaryEntry {
  word: string;
  ipa: string;
}

export type ViewState = 'dictionary' | 'chart';