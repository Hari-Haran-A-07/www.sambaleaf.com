export type RitualIconKey = 'leaf' | 'droplets' | 'sparkles' | 'utensils' | 'heart';

export interface RitualStep {
  step: number;
  title: string;
  tamilTitle: string;
  desc: string;
  iconKey: RitualIconKey;
  tip: string;
}

export const DINING_RITUAL_STEPS: RitualStep[] = [
  {
    step: 1,
    title: 'Orientation of the Leaf',
    tamilTitle: 'இலையின் சரியான திசை',
    desc: 'Always place the banana leaf with its narrower, pointed tip facing your left, and the broader base to your right. This traditional orientation ensures adequate room for the main rice mound on the right.',
    iconKey: 'leaf',
    tip: 'Tradition dictates that natural leaf veins align with hospitality flow.'
  },
  {
    step: 2,
    title: 'The Water Sprinkle Ritual',
    tamilTitle: 'நீர்தெளித்து தூய்மை செய்தல்',
    desc: 'Sprinkle fresh droplets of clean water across the leaf surface and wipe it gently with your fingers from left to right. This purifies the natural polyphenols before hot biryani is served.',
    iconKey: 'droplets',
    tip: 'The heat of fresh biryani activates antimicrobial polyphenol oils in the leaf.'
  },
  {
    step: 3,
    title: 'Salt, Pickle & Cool Raitha',
    tamilTitle: 'உப்பு, ஊறுகாய் மற்றும் பச்சடி',
    desc: 'Place rock salt, spicy lemon pickle, and a crisp dollop of onion raitha on the top-left edge of the leaf. This keeps savories separated from the main course.',
    iconKey: 'sparkles',
    tip: 'Shallot raitha helps neutralize warm black pepper spices between bites.'
  },
  {
    step: 4,
    title: 'The Seeraga Samba Mound & Thalcha',
    tamilTitle: 'சீரக சம்பா சாதம் & தால்ச்சா',
    desc: 'Gently mound steaming Seeraga Samba biryani on the lower-center portion. Make a small well at the top to receive hot, slow-simmered brinjal-lentil thalcha.',
    iconKey: 'utensils',
    tip: 'Mix small portions at a time so the rice retains its aromatic warmth.'
  },
  {
    step: 5,
    title: 'The Inward Leaf Fold of Honor',
    tamilTitle: 'மரியாதையுடன் இலையை மடித்தல்',
    desc: 'When finished, fold the top half of the leaf down towards yourself (inward). In Tamil culture, folding towards you signifies you were deeply satisfied and honored by the feast!',
    iconKey: 'heart',
    tip: 'Never fold outward at a celebratory feast — inward fold is pure gratitude.'
  }
];

export function getWrappedRitualIndex(currentIndex: number, delta: number): number {
  const total = DINING_RITUAL_STEPS.length;
  return (((currentIndex + delta) % total) + total) % total;
}
