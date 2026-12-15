export interface AllergenProfile {
  dishId: string;
  dishName: string;
  isHalal: boolean;
  isGlutenFree: boolean;
  isNutFree: boolean;
  dairyPresent: boolean;
  containsEgg: boolean;
  spiceIntensity: 'Mild' | 'Medium' | 'Rich Warmth';
  keyAllergens: string[];
  kitchenSafetyNotes: string;
}

export const ALLERGEN_PROFILES: AllergenProfile[] = [
  {
    dishId: 'chicken-biryani',
    dishName: 'Chicken Biryani',
    isHalal: true,
    isGlutenFree: true,
    isNutFree: true,
    dairyPresent: true,
    containsEgg: false,
    spiceIntensity: 'Medium',
    keyAllergens: ['A2 Cow Ghee', 'Cultured Buffalo Curd (Marinade)'],
    kitchenSafetyNotes: 'Cooked with pure Seeraga Samba grain. 100% naturally gluten-free with zero wheat flour or thickeners.'
  },
  {
    dishId: 'mutton-biryani',
    dishName: 'Mutton Biryani',
    isHalal: true,
    isGlutenFree: true,
    isNutFree: true,
    dairyPresent: true,
    containsEgg: false,
    spiceIntensity: 'Rich Warmth',
    keyAllergens: ['A2 Cow Ghee', 'Cultured Buffalo Curd (Marinade)'],
    kitchenSafetyNotes: 'Prepared with bone-in tender goat cuts. Slow woodfire dum prevents oil oxidation.'
  },
  {
    dishId: 'onion-raitha',
    dishName: 'Onion Raitha',
    isHalal: true,
    isGlutenFree: true,
    isNutFree: true,
    dairyPresent: true,
    containsEgg: false,
    spiceIntensity: 'Mild',
    keyAllergens: ['Dairy (Fresh Curd)', 'Raw Shallots', 'Green Chillies'],
    kitchenSafetyNotes: 'Prepared in small refrigerated batches right before delivery. Probiotic rich.'
  },
  {
    dishId: 'thalcha',
    dishName: 'Dindigul Thalcha',
    isHalal: true,
    isGlutenFree: true,
    isNutFree: true,
    dairyPresent: false,
    containsEgg: false,
    spiceIntensity: 'Medium',
    keyAllergens: ['Legumes (Chana & Toor Dal)', 'Brinjal / Eggplant'],
    kitchenSafetyNotes: 'Slow-simmered with natural tamarind extract and country herbs.'
  }
];

const ALLERGEN_ALIASES: Record<string, string> = {
  'dindigul-thalcha': 'thalcha',
  'brinjal-thalcha': 'thalcha'
};

/**
 * Looks up allergen safety profile by menu dishId or known alias.
 */
export function getAllergenProfile(dishId: string): AllergenProfile | undefined {
  const canonicalId = ALLERGEN_ALIASES[dishId] || dishId;
  return ALLERGEN_PROFILES.find((profile) => profile.dishId === canonicalId);
}

/**
 * Filters menu allergen profiles according to customer dietary constraints.
 */
export function filterDishesByDietary(filters: {
  dairyFree?: boolean;
  nutFree?: boolean;
  glutenFree?: boolean;
  spiceIntensity?: AllergenProfile['spiceIntensity'];
}): AllergenProfile[] {
  return ALLERGEN_PROFILES.filter((profile) => {
    if (filters.dairyFree && profile.dairyPresent) return false;
    if (filters.nutFree && !profile.isNutFree) return false;
    if (filters.glutenFree && !profile.isGlutenFree) return false;
    if (filters.spiceIntensity && profile.spiceIntensity !== filters.spiceIntensity) return false;
    return true;
  });
}
