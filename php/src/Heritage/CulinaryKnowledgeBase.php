<?php

declare(strict_types=1);

namespace Sambaleaf\Heritage;

final class CulinaryKnowledgeBase
{
    /** @var array<int, array{term:string,tamilTerm:string,phonetic:string,definition:string,culturalNote:string}> */
    private const GLOSSARY = [
        [
            'term' => 'Dum',
            'tamilTerm' => 'தம்',
            'phonetic' => 'Dhum',
            'definition' => 'The art of slow cooking by sealing the vessel lid with whole-wheat dough and placing burning embers both beneath and above the rim.',
            'culturalNote' => 'Traps the volatile essential oils of spices so none escape into the air.',
        ],
        [
            'term' => 'Seeraga Samba',
            'tamilTerm' => 'சீரக சம்பா',
            'phonetic' => 'See-ra-ga Saam-baa',
            'definition' => 'The indigenous aromatic short grain of Tamil Nadu, celebrated for centuries in ancient Sangam literature.',
            'culturalNote' => 'Absorbs up to 2.8 times its weight in rich meat juices without bursting.',
        ],
        [
            'term' => 'Dega / Handi',
            'tamilTerm' => 'தேகா / அண்டி',
            'phonetic' => 'Dhay-gaa',
            'definition' => 'Traditional heavy-bottom copper cooking pot with a narrow neck, lined with pure food-grade tin (Kalai).',
            'culturalNote' => 'Copper diffuses heat uniformly across the base, preventing scorching.',
        ],
        [
            'term' => 'Thalcha',
            'tamilTerm' => 'தால்ச்சா',
            'phonetic' => 'Thaal-chaa',
            'definition' => 'A slow-cooked sour and spicy gravy crafted with chana dal, country brinjals, bottle gourd, and tamarind.',
            'culturalNote' => 'The indispensable companion to Dindigul biryani — cuts through rich fats.',
        ],
        [
            'term' => 'Ustad',
            'tamilTerm' => 'உஸ்தாத்',
            'phonetic' => 'Oos-thaadh',
            'definition' => 'Master biryani culinary artisan who oversees the hearth and knows the exact second the handi is done by the sound of the steam simmer.',
            'culturalNote' => 'Decades of apprenticeships pass down secret masala proportions.',
        ],
        [
            'term' => 'Kaima',
            'tamilTerm' => 'கைமா அரிசி',
            'phonetic' => 'Kai-maa',
            'definition' => 'Historical regional Tamil name for tiny fragrant Samba rice varieties cultivated in South India.',
            'culturalNote' => 'Prized over all other grains for weddings and royal banquets.',
        ],
    ];

    /** @var array<int, array{id:string,q:string,a:string,category:string}> */
    private const FAQS = [
        [
            'id' => 'four-dishes-focus',
            'q' => 'Why does SAMBALEAF only offer four dishes?',
            'a' => 'We believe culinary mastery comes from uncompromising focus. Rather than preparing dozens of mediocre dishes, we devote all our culinary devotion to mastering authentic Dindigul Chicken Biryani, Mutton Biryani, fresh Onion Raitha, and traditional Thalcha.',
            'category' => 'craft',
        ],
        [
            'id' => 'seeraga-samba-grain',
            'q' => 'What makes Seeraga Samba rice superior for Dindigul biryani?',
            'a' => 'Seeraga Samba is an indigenous small-grain rice from the Cauvery basin of Tamil Nadu. Its high-amylose starch structure drinks in the spiced meat jus and ghee into the core of each grain without breaking, unlike basmati which only coats the exterior.',
            'category' => 'craft',
        ],
        [
            'id' => 'halal-certification',
            'q' => 'Is all meat 100% Halal certified?',
            'a' => 'Yes, without exception. All poultry and mutton are strictly 100% Halal, hand-slaughtered by practicing Muslim butchers in verified regional abattoirs. Our kitchen is 100% alcohol-free.',
            'category' => 'halal',
        ],
        [
            'id' => 'karur-delivery',
            'q' => 'How does delivery work across Karur?',
            'a' => 'Orders are prepared in timed dum batches and dispatched in insulated thermal packaging to keep the biryani piping hot upon arrival at your doorstep anywhere within Karur city limits and outer rings.',
            'category' => 'ordering',
        ],
        [
            'id' => 'wedding-catering',
            'q' => 'Do you cater for weddings and family gatherings?',
            'a' => 'Yes! We cater from 15 to 500 guests with sealed copper degas, fresh banana leaves, and complimentary accompaniments. You can get an instant estimate on our Catering page.',
            'category' => 'ordering',
        ],
        [
            'id' => 'zero-artificial-additives',
            'q' => 'Do you use any artificial food coloring or MSG?',
            'a' => 'Never. The deep rich golden-amber tone comes exclusively from slow-caramelized shallots, Ramnad Mundu red chillies, and natural turmeric. Zero artificial additives.',
            'category' => 'craft',
        ],
    ];

    /** @var array<int, array{step:int,title:string,tamilTitle:string}> */
    private const RITUAL_STEPS = [
        ['step' => 1, 'title' => 'Orientation of the Leaf', 'tamilTitle' => 'இலையின் சரியான திசை'],
        ['step' => 2, 'title' => 'The Water Sprinkle Ritual', 'tamilTitle' => 'நீர்தெளித்து தூய்மை செய்தல்'],
        ['step' => 3, 'title' => 'Salt, Pickle & Cool Raitha', 'tamilTitle' => 'உப்பு, ஊறுகாய் மற்றும் பச்சடி'],
        ['step' => 4, 'title' => 'The Seeraga Samba Mound & Thalcha', 'tamilTitle' => 'சீரக சம்பா சாதம் & தால்ச்சா'],
        ['step' => 5, 'title' => 'The Inward Leaf Fold of Honor', 'tamilTitle' => 'மரியாதையுடன் இலையை மடித்தல்'],
    ];

    /**
     * @return array<int, array<string, string>>
     */
    public static function searchGlossary(string $query = ''): array
    {
        $needle = mb_strtolower(trim($query));
        if ($needle === '') {
            return self::GLOSSARY;
        }

        return array_values(array_filter(
            self::GLOSSARY,
            static fn (array $entry): bool => str_contains(mb_strtolower($entry['term']), $needle)
                || str_contains(mb_strtolower($entry['tamilTerm']), $needle)
                || str_contains(mb_strtolower($entry['phonetic']), $needle)
                || str_contains(mb_strtolower($entry['definition']), $needle)
        ));
    }

    /**
     * @return array<int, array<string, string>>
     */
    public static function searchFaqs(string $query = '', string $category = 'all'): array
    {
        $needle = mb_strtolower(trim($query));
        return array_values(array_filter(
            self::FAQS,
            static function (array $faq) use ($needle, $category): bool {
                if ($category !== 'all' && $faq['category'] !== $category) {
                    return false;
                }
                if ($needle === '') {
                    return true;
                }
                return str_contains(mb_strtolower($faq['q']), $needle)
                    || str_contains(mb_strtolower($faq['a']), $needle);
            }
        ));
    }

    /**
     * @return array<int, array{step:int,title:string,tamilTitle:string}>
     */
    public static function ritualSteps(): array
    {
        return self::RITUAL_STEPS;
    }

    public static function wrapRitualIndex(int $currentIndex, int $delta): int
    {
        $total = count(self::RITUAL_STEPS);
        return (($currentIndex + $delta) % $total + $total) % $total;
    }
}
