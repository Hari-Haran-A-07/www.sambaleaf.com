<?php

declare(strict_types=1);

namespace Sambaleaf\Safety;

final class AllergenMatrix
{
    /** @var array<int, array{dishId:string,dishName:string,isHalal:bool,isGlutenFree:bool,isNutFree:bool,dairyPresent:bool,containsEgg:bool,spiceIntensity:string,keyAllergens:string[],kitchenSafetyNotes:string}> */
    private const PROFILES = [
        [
            'dishId' => 'chicken-biryani',
            'dishName' => 'Chicken Biryani',
            'isHalal' => true,
            'isGlutenFree' => true,
            'isNutFree' => true,
            'dairyPresent' => true,
            'containsEgg' => false,
            'spiceIntensity' => 'Medium',
            'keyAllergens' => ['A2 Cow Ghee', 'Cultured Buffalo Curd (Marinade)'],
            'kitchenSafetyNotes' => 'Cooked with pure Seeraga Samba grain. 100% naturally gluten-free with zero wheat flour or thickeners.',
        ],
        [
            'dishId' => 'mutton-biryani',
            'dishName' => 'Mutton Biryani',
            'isHalal' => true,
            'isGlutenFree' => true,
            'isNutFree' => true,
            'dairyPresent' => true,
            'containsEgg' => false,
            'spiceIntensity' => 'Rich Warmth',
            'keyAllergens' => ['A2 Cow Ghee', 'Cultured Buffalo Curd (Marinade)'],
            'kitchenSafetyNotes' => 'Prepared with bone-in tender goat cuts. Slow woodfire dum prevents oil oxidation.',
        ],
        [
            'dishId' => 'onion-raitha',
            'dishName' => 'Onion Raitha',
            'isHalal' => true,
            'isGlutenFree' => true,
            'isNutFree' => true,
            'dairyPresent' => true,
            'containsEgg' => false,
            'spiceIntensity' => 'Mild',
            'keyAllergens' => ['Dairy (Fresh Curd)', 'Raw Shallots', 'Green Chillies'],
            'kitchenSafetyNotes' => 'Prepared in small refrigerated batches right before delivery. Probiotic rich.',
        ],
        [
            'dishId' => 'thalcha',
            'dishName' => 'Dindigul Thalcha',
            'isHalal' => true,
            'isGlutenFree' => true,
            'isNutFree' => true,
            'dairyPresent' => false,
            'containsEgg' => false,
            'spiceIntensity' => 'Medium',
            'keyAllergens' => ['Legumes (Chana & Toor Dal)', 'Brinjal / Eggplant'],
            'kitchenSafetyNotes' => 'Slow-simmered with natural tamarind extract and country herbs.',
        ],
    ];

    /** @var array<string, string> */
    private const ALIASES = [
        'dindigul-thalcha' => 'thalcha',
        'brinjal-thalcha' => 'thalcha',
    ];

    /**
     * @return array<string, mixed>|null
     */
    public static function forDish(string $dishId): ?array
    {
        $canonical = self::ALIASES[$dishId] ?? $dishId;
        foreach (self::PROFILES as $profile) {
            if ($profile['dishId'] === $canonical) {
                return $profile;
            }
        }
        return null;
    }

    /**
     * @param array{dairyFree?:bool,nutFree?:bool,glutenFree?:bool,spiceIntensity?:string} $filters
     * @return array<int, array<string, mixed>>
     */
    public static function filterByDietary(array $filters): array
    {
        return array_values(array_filter(
            self::PROFILES,
            static function (array $profile) use ($filters): bool {
                if (!empty($filters['dairyFree']) && $profile['dairyPresent']) {
                    return false;
                }
                if (!empty($filters['nutFree']) && !$profile['isNutFree']) {
                    return false;
                }
                if (!empty($filters['glutenFree']) && !$profile['isGlutenFree']) {
                    return false;
                }
                if (isset($filters['spiceIntensity']) && $profile['spiceIntensity'] !== $filters['spiceIntensity']) {
                    return false;
                }
                return true;
            }
        ));
    }
}
