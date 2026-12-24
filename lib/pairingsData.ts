export type PairingCategory = 'Cooling Beverage' | 'Digestive Broth' | 'Sweet Finish';

export interface CulinaryPairing {
  id: string;
  name: string;
  tamilName: string;
  category: PairingCategory;
  servesWith: string;
  sensoryHarmony: string;
  temperature: string;
}

export const CULINARY_PAIRINGS: CulinaryPairing[] = [
  {
    id: 'nannari',
    name: 'Madurai Nannari Root Sarbath',
    tamilName: 'நன்னாரி எலுமிச்சை சர்பத்',
    category: 'Cooling Beverage',
    servesWith: 'Best alongside hot Mutton Biryani',
    sensoryHarmony: 'Sarsaparilla root essence instantly calms the palate, neutralizing Tellicherry black pepper heat.',
    temperature: 'Chilled with soaked Sabja seeds'
  },
  {
    id: 'sulaimani',
    name: 'Spiced Golden Sulaimani Tea',
    tamilName: 'ஏலக்காய் சுலைமானி தேநீர்',
    category: 'Digestive Broth',
    servesWith: 'Sipped 15 minutes after a heavy feast',
    sensoryHarmony: 'Infused with crushed green cardamom, Ceylon cinnamon, and fresh mint to kickstart enzymatic digestion.',
    temperature: 'Steaming hot with country jaggery'
  },
  {
    id: 'elaneer',
    name: 'Tender Coconut Elaneer Payasam',
    tamilName: 'இளநீர் பாயாசம்',
    category: 'Sweet Finish',
    servesWith: 'The ultimate royal dessert',
    sensoryHarmony: 'Pure coconut water and delicate tender pulp simmered with cashew milk for a light, non-cloying finale.',
    temperature: 'Lightly chilled'
  },
  {
    id: 'rasam',
    name: 'Cracked Pepper Kollu Rasam',
    tamilName: 'மிளகு கொள்ளு ரசம்',
    category: 'Digestive Broth',
    servesWith: 'Post-biryani digestive sip',
    sensoryHarmony: 'Horsegram broth with toasted cumin and dry ginger — ancient Tamil medicine for robust digestion.',
    temperature: 'Piping hot'
  }
];

export function filterPairingsByCategory(
  category: 'All' | PairingCategory = 'All'
): CulinaryPairing[] {
  if (category === 'All') return CULINARY_PAIRINGS;
  return CULINARY_PAIRINGS.filter((p) => p.category === category);
}
