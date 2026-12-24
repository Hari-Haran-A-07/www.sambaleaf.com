export type IngredientCategory = 'Grains' | 'Spices' | 'Fats' | 'Aromatics' | 'Dairy';

export interface IngredientProvenance {
  id: string;
  name: string;
  tamilName: string;
  origin: string;
  category: IngredientCategory;
  character: string;
  whyItMatters: string;
}

export const SPICE_PROVENANCE: IngredientProvenance[] = [
  {
    id: 'samba-rice',
    name: 'Aged Seeraga Samba Rice',
    tamilName: 'பழைய சீரக சம்பா அரிசி',
    origin: 'Cauvery River Delta, Tamil Nadu',
    category: 'Grains',
    character: 'Small, aromatic grains resembling cumin seeds (Seeragam). Absorbs meat juices effortlessly.',
    whyItMatters: 'Unlike Basmati which elongates, Seeraga Samba expands in volume, locking flavours deep in the starch.'
  },
  {
    id: 'mundu-chilli',
    name: 'Ramnad Mundu Chillies',
    tamilName: 'ராமநாதபுரம் குண்டு மிளகாய்',
    origin: 'Ramanathapuram, Tamil Nadu',
    category: 'Spices',
    character: 'Spherical dry red chillies offering deep terracotta colour and fruity warmth with moderate pungency.',
    whyItMatters: 'Provides authentic Dindigul warmth without that sharp burning sensation in the throat.'
  },
  {
    id: 'kangeyam-ghee',
    name: 'Pure Kangeyam Grass-fed Ghee',
    tamilName: 'காங்கேயம் நாட்டு மாட்டு நெய்',
    origin: 'Kangeyam Country Cattle Farms',
    category: 'Fats',
    character: 'Golden, nutty, and clarified over wood embers to preserve delicate butyric acids.',
    whyItMatters: 'Coats each grain of rice with a silk sheen and prevents the biryani from turning sticky.'
  },
  {
    id: 'malabar-pepper',
    name: 'Tellicherry Black Pepper',
    tamilName: 'தென்காசி நல்ல மிளகு',
    origin: 'Western Ghats Border',
    category: 'Spices',
    character: 'Bold, robust peppercorns sun-dried on bamboo mats, freshly cracked into the handi.',
    whyItMatters: 'The backbone of authentic Tamil dum cooking — aids digestion and balances rich meat collagen.'
  },
  {
    id: 'shalott-garlic',
    name: 'Freshly Ground Small Shallots & Garlic',
    tamilName: 'நாட்டு சின்ன வெங்காயம் & பூண்டு',
    origin: 'Dindigul Regional Farmers',
    category: 'Aromatics',
    character: 'Hand-pounded daily at dawn in traditional stone pestles with zero preservatives.',
    whyItMatters: 'Creates the signature golden-brown masala fond at the base of the copper handi.'
  },
  {
    id: 'fresh-curd',
    name: 'Farm-Fresh Slow-Set Buffalo Curd',
    tamilName: 'பண்ணை பசும் தயிர்',
    origin: 'Karur Local Dairies',
    category: 'Dairy',
    character: 'Thick, creamy, naturally acidic curd used both in the marinade and freshly whipped raitha.',
    whyItMatters: 'Natural lactic acid gently tenderizes meat fibres during the 3-hour pre-dum resting phase.'
  }
];

export function filterIngredientsByCategory(
  category: 'All' | IngredientCategory = 'All'
): IngredientProvenance[] {
  if (category === 'All') return SPICE_PROVENANCE;
  return SPICE_PROVENANCE.filter((item) => item.category === category);
}
