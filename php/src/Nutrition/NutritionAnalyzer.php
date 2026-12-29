<?php

declare(strict_types=1);

namespace Sambaleaf\Nutrition;

final class NutritionAnalyzer
{
    /** @var array<string, array{name:string,servingGrams:int,calories:int,proteinGrams:float,carbsGrams:float,fatsGrams:float,fiberGrams:float,sodiumMg:int,glycemicIndex:int,digestibilityRating:string}> */
    private const PROFILES = [
        'chicken-biryani' => [
            'name' => 'Seeraga Samba Chicken Dum Biryani',
            'servingGrams' => 450,
            'calories' => 680,
            'proteinGrams' => 36.0,
            'carbsGrams' => 78.0,
            'fatsGrams' => 24.0,
            'fiberGrams' => 4.5,
            'sodiumMg' => 790,
            'glycemicIndex' => 54,
            'digestibilityRating' => 'Very High',
        ],
        'mutton-biryani' => [
            'name' => 'Seeraga Samba Mutton Dum Biryani',
            'servingGrams' => 450,
            'calories' => 780,
            'proteinGrams' => 38.0,
            'carbsGrams' => 76.0,
            'fatsGrams' => 34.0,
            'fiberGrams' => 4.2,
            'sodiumMg' => 820,
            'glycemicIndex' => 53,
            'digestibilityRating' => 'High',
        ],
        'onion-raitha' => [
            'name' => 'Fresh Cow Curd Onion Raitha',
            'servingGrams' => 120,
            'calories' => 75,
            'proteinGrams' => 4.2,
            'carbsGrams' => 6.5,
            'fatsGrams' => 3.8,
            'fiberGrams' => 0.8,
            'sodiumMg' => 140,
            'glycemicIndex' => 25,
            'digestibilityRating' => 'Very High',
        ],
        'thalcha' => [
            'name' => 'Dindigul Dal Brinjal Thalcha',
            'servingGrams' => 150,
            'calories' => 120,
            'proteinGrams' => 4.5,
            'carbsGrams' => 14.0,
            'fatsGrams' => 5.2,
            'fiberGrams' => 3.5,
            'sodiumMg' => 310,
            'glycemicIndex' => 35,
            'digestibilityRating' => 'Very High',
        ],
    ];

    /** @var array<string, string> */
    private const ALIASES = [
        'brinjal-thalcha' => 'thalcha',
        'dindigul-thalcha' => 'thalcha',
    ];

    /**
     * @return array<string, mixed>|null
     */
    public static function forDish(string $dishId): ?array
    {
        $canonical = self::ALIASES[$dishId] ?? $dishId;
        return self::PROFILES[$canonical] ?? null;
    }

    /**
     * @return array<string, array<string, mixed>>
     */
    public static function all(): array
    {
        return self::PROFILES;
    }

    /**
     * @param array<int, array{dishId:string,quantity:int}> $items
     * @return array{totalCalories:int,totalProtein:float,totalCarbs:float,totalFats:float,totalFiber:float}
     */
    public static function summarizeMeal(array $items): array
    {
        $calories = 0;
        $protein = 0.0;
        $carbs = 0.0;
        $fats = 0.0;
        $fiber = 0.0;

        foreach ($items as $item) {
            $qty = (int) ($item['quantity'] ?? 0);
            if ($qty <= 0) {
                continue;
            }
            $profile = self::forDish((string) ($item['dishId'] ?? ''));
            if ($profile === null) {
                continue;
            }

            $calories += $profile['calories'] * $qty;
            $protein += $profile['proteinGrams'] * $qty;
            $carbs += $profile['carbsGrams'] * $qty;
            $fats += $profile['fatsGrams'] * $qty;
            $fiber += $profile['fiberGrams'] * $qty;
        }

        return [
            'totalCalories' => $calories,
            'totalProtein' => round($protein, 1),
            'totalCarbs' => round($carbs, 1),
            'totalFats' => round($fats, 1),
            'totalFiber' => round($fiber, 1),
        ];
    }
}
