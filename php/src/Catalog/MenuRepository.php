<?php

declare(strict_types=1);

namespace Sambaleaf\Catalog;

final class MenuRepository
{
    /** @var MenuItem[]|null */
    private static ?array $items = null;

    /**
     * @return MenuItem[]
     */
    public static function all(): array
    {
        if (self::$items !== null) {
            return self::$items;
        }

        self::$items = [
            new MenuItem(
                id: 'chicken-biryani',
                name: 'Chicken Biryani',
                tamilName: 'சிக்கன் பிரியாணி',
                subtitle: 'THE CLASSIC',
                tagline: 'Fragrant Seeraga Samba rice layered with tender chicken and a deeply seasoned masala.',
                description: 'Fragrant Seeraga Samba rice layered with tender chicken and a deeply seasoned masala, prepared in the spirit of Dindigul-style biryani. Cooked in sealed copper handis to lock in every nuance of spice and aroma.',
                priceNumeric: 280,
                image: '/images/chicken-biryani.jpg',
                badge: 'SIGNATURE CLASSIC',
                isHalal: true,
                category: 'biryani',
                servingInfo: 'Serves 1–2 (With Raitha & Thalcha)',
                availability: true,
                details: [
                    'riceType' => 'Authentic Seeraga Samba (Small Grain)',
                    'cookingMethod' => 'Traditional Dum in Sealed Handi',
                    'spiceProfile' => 'Warm, Balanced Dindigul Masala',
                    'keyNote' => 'Tender chicken steeped in slow-cooked essence',
                ]
            ),
            new MenuItem(
                id: 'mutton-biryani',
                name: 'Mutton Biryani',
                tamilName: 'மட்டன் பிரியாணி',
                subtitle: 'THE RICHER TRADITION',
                tagline: 'Seeraga Samba rice and carefully prepared mutton in a slow, aromatic dum.',
                description: 'Seeraga Samba rice and carefully prepared mutton come together in a slow, aromatic biryani designed for deep flavour. The natural juices of the meat meld into the tiny grains, creating an unforgettable depth.',
                priceNumeric: 360,
                image: '/images/mutton-biryani.jpg',
                badge: 'TIME-HONOURED',
                isHalal: true,
                category: 'biryani',
                servingInfo: 'Serves 1–2 (With Raitha & Thalcha)',
                availability: true,
                details: [
                    'riceType' => 'Selected Seeraga Samba Grains',
                    'cookingMethod' => 'Slow Woodfire & Charcoal Dum',
                    'spiceProfile' => 'Robust, Peppery & Fragrant',
                    'keyNote' => 'Tender mutton cooked on the bone for rich jus',
                ]
            ),
            new MenuItem(
                id: 'onion-raitha',
                name: 'Onion Raitha',
                tamilName: 'வெங்காய தயிர் பச்சடி',
                subtitle: 'THE QUIET COMPANION',
                tagline: 'Cool, creamy and refreshing — the quiet companion that balances the warmth of biryani.',
                description: 'Cool, creamy and refreshing — the quiet companion that balances the warmth of biryani. Made with thick freshly set curd, finely sliced crisp shallots, gentle green chillies, and fresh coriander.',
                priceNumeric: 40,
                image: '/images/onion-raitha.jpg',
                badge: 'ESSENTIAL COMPANION',
                isHalal: true,
                category: 'accompaniment',
                servingInfo: 'Prepared Fresh with Every Dum Batch',
                availability: true,
                details: [
                    'riceType' => 'Accompaniment',
                    'cookingMethod' => 'Hand-whipped fresh curd & crisp shallots',
                    'spiceProfile' => 'Cooling, subtle tang & crisp bite',
                    'keyNote' => 'The palate-cleansing contrast to deep spice',
                ]
            ),
            new MenuItem(
                id: 'thalcha',
                name: 'Thalcha',
                tamilName: 'தால்ச்சா',
                subtitle: 'THE TRADITIONAL GRAVY',
                tagline: 'A comforting accompaniment that completes the biryani experience.',
                description: 'A comforting accompaniment that completes the biryani experience. Slow-simmered lentils infused with brinjal, subtle spices, and a gentle tangy tamarind finish that pairs seamlessly with Seeraga Samba biryani.',
                priceNumeric: 50,
                image: '/images/thalcha.jpg',
                badge: 'TRADITIONAL GRAVY',
                isHalal: true,
                category: 'accompaniment',
                servingInfo: 'Slow-simmered aromatic gravy',
                availability: true,
                details: [
                    'riceType' => 'Accompaniment',
                    'cookingMethod' => 'Slow simmered lentils & braised brinjal',
                    'spiceProfile' => 'Warm, savory with mild tamarind note',
                    'keyNote' => 'Unites the grain and meat into total harmony',
                ]
            ),
        ];

        return self::$items;
    }

    public static function findById(string $id): ?MenuItem
    {
        foreach (self::all() as $item) {
            if ($item->id === $id) {
                return $item;
            }
        }
        return null;
    }

    /**
     * @return MenuItem[]
     */
    public static function search(string $query = '', string $category = 'all'): array
    {
        $needle = mb_strtolower(trim($query));
        $normalizedCategory = in_array($category, ['biryani', 'accompaniment'], true) ? $category : 'all';

        return array_values(array_filter(
            self::all(),
            static function (MenuItem $item) use ($needle, $normalizedCategory): bool {
                if ($normalizedCategory !== 'all' && $item->category !== $normalizedCategory) {
                    return false;
                }
                if ($needle === '') {
                    return true;
                }

                return str_contains(mb_strtolower($item->name), $needle)
                    || str_contains(mb_strtolower($item->tamilName), $needle)
                    || str_contains(mb_strtolower($item->tagline), $needle)
                    || str_contains(mb_strtolower($item->description), $needle);
            }
        ));
    }
}
