export interface GlossaryTerm {
  term: string;
  tamilTerm: string;
  phonetic: string;
  definition: string;
  culturalNote: string;
}

export const CULINARY_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'Dum',
    tamilTerm: 'தம்',
    phonetic: 'Dhum',
    definition: 'The art of slow cooking by sealing the vessel lid with whole-wheat dough and placing burning embers both beneath and above the rim.',
    culturalNote: 'Traps the volatile essential oils of spices so none escape into the air.'
  },
  {
    term: 'Seeraga Samba',
    tamilTerm: 'சீரக சம்பா',
    phonetic: 'See-ra-ga Saam-baa',
    definition: 'The indigenous aromatic short grain of Tamil Nadu, celebrated for centuries in ancient Sangam literature.',
    culturalNote: 'Absorbs up to 2.8 times its weight in rich meat juices without bursting.'
  },
  {
    term: 'Dega / Handi',
    tamilTerm: 'தேகா / அண்டி',
    phonetic: 'Dhay-gaa',
    definition: 'Traditional heavy-bottom copper cooking pot with a narrow neck, lined with pure food-grade tin (Kalai).',
    culturalNote: 'Copper diffuses heat uniformly across the base, preventing scorching.'
  },
  {
    term: 'Thalcha',
    tamilTerm: 'தால்ச்சா',
    phonetic: 'Thaal-chaa',
    definition: 'A slow-cooked sour and spicy gravy crafted with chana dal, country brinjals, bottle gourd, and tamarind.',
    culturalNote: 'The indispensable companion to Dindigul biryani — cuts through rich fats.'
  },
  {
    term: 'Ustad',
    tamilTerm: 'உஸ்தாத்',
    phonetic: 'Oos-thaadh',
    definition: 'Master biryani culinary artisan who oversees the hearth and knows the exact second the handi is done by the sound of the steam simmer.',
    culturalNote: 'Decades of apprenticeships pass down secret masala proportions.'
  },
  {
    term: 'Kaima',
    tamilTerm: 'கைமா அரிசி',
    phonetic: 'Kai-maa',
    definition: 'Historical regional Tamil name for tiny fragrant Samba rice varieties cultivated in South India.',
    culturalNote: 'Prized over all other grains for weddings and royal banquets.'
  }
];

/**
 * Filters Tamil culinary glossary entries by English, Tamil, or phonetic match.
 */
export function searchGlossaryTerms(query: string): GlossaryTerm[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return CULINARY_GLOSSARY;

  return CULINARY_GLOSSARY.filter(
    (entry) =>
      entry.term.toLowerCase().includes(normalized) ||
      entry.tamilTerm.toLowerCase().includes(normalized) ||
      entry.phonetic.toLowerCase().includes(normalized) ||
      entry.definition.toLowerCase().includes(normalized)
  );
}
