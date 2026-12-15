export type FaqCategory = 'craft' | 'halal' | 'ordering';

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  category: FaqCategory;
}

export const CULINARY_FAQS: FaqItem[] = [
  {
    id: 'four-dishes-focus',
    q: 'Why does SAMBALEAF only offer four dishes?',
    a: 'We believe culinary mastery comes from uncompromising focus. Rather than preparing dozens of mediocre dishes, we devote all our culinary devotion to mastering authentic Dindigul Chicken Biryani, Mutton Biryani, fresh Onion Raitha, and traditional Thalcha.',
    category: 'craft'
  },
  {
    id: 'seeraga-samba-grain',
    q: 'What makes Seeraga Samba rice superior for Dindigul biryani?',
    a: 'Seeraga Samba is an indigenous small-grain rice from the Cauvery basin of Tamil Nadu. Its high-amylose starch structure drinks in the spiced meat jus and ghee into the core of each grain without breaking, unlike basmati which only coats the exterior.',
    category: 'craft'
  },
  {
    id: 'halal-certification',
    q: 'Is all meat 100% Halal certified?',
    a: 'Yes, without exception. All poultry and mutton are strictly 100% Halal, hand-slaughtered by practicing Muslim butchers in verified regional abattoirs. Our kitchen is 100% alcohol-free.',
    category: 'halal'
  },
  {
    id: 'karur-delivery',
    q: 'How does delivery work across Karur?',
    a: 'Orders are prepared in timed dum batches and dispatched in insulated thermal packaging to keep the biryani piping hot upon arrival at your doorstep anywhere within Karur city limits and outer rings.',
    category: 'ordering'
  },
  {
    id: 'wedding-catering',
    q: 'Do you cater for weddings and family gatherings?',
    a: 'Yes! We cater from 15 to 500 guests with sealed copper degas, fresh banana leaves, and complimentary accompaniments. You can get an instant estimate on our Catering page.',
    category: 'ordering'
  },
  {
    id: 'zero-artificial-additives',
    q: 'Do you use any artificial food coloring or MSG?',
    a: 'Never. The deep rich golden-amber tone comes exclusively from slow-caramelized shallots, Ramnad Mundu red chillies, and natural turmeric. Zero artificial additives.',
    category: 'craft'
  }
];

/**
 * Filters culinary FAQs by optional category and case-insensitive search query.
 */
export function searchFaqs(
  query: string,
  category: 'all' | FaqCategory = 'all'
): FaqItem[] {
  const normalized = query.trim().toLowerCase();
  return CULINARY_FAQS.filter((faq) => {
    const matchCategory = category === 'all' || faq.category === category;
    if (!matchCategory) return false;
    if (!normalized) return true;
    return (
      faq.q.toLowerCase().includes(normalized) ||
      faq.a.toLowerCase().includes(normalized)
    );
  });
}
