<?php

declare(strict_types=1);

namespace Sambaleaf\Catering;

final class FeastEstimator
{
    private const CHICKEN_PRICE = 280;
    private const MUTTON_PRICE = 360;

    /** @var array<int, array{id:string,name:string,pricePerPerson:int,minGuests:int,items:string[],popular?:bool}> */
    private const PACKAGES = [
        [
            'id' => 'silver',
            'name' => 'Silver Handi Feast',
            'pricePerPerson' => 320,
            'minGuests' => 15,
            'items' => [
                'Seeraga Samba Chicken Biryani (2 succulent pieces)',
                'Rich Dindigul Brinjal Thalcha',
                'Shallot & Curd Onion Raitha',
                'Masala Braised Country Egg',
                'Sanitized Whole Plantain Leaf & Cutlery',
            ],
        ],
        [
            'id' => 'gold',
            'name' => 'Royal Ustad Dega Feast',
            'pricePerPerson' => 420,
            'minGuests' => 25,
            'popular' => true,
            'items' => [
                'Choice of Mutton or Chicken Seeraga Samba Biryani',
                'Crispy Boneless Chicken 65',
                'Authentic Dindigul Thalcha & Onion Raitha',
                'Masala Braised Egg',
                'Tender Coconut Elaneer Payasam',
                'Eco-Friendly Banana Leaf Setup & Warm Thermal Delivery',
            ],
        ],
        [
            'id' => 'grand',
            'name' => 'Grand Kalyana Virundhu',
            'pricePerPerson' => 580,
            'minGuests' => 50,
            'items' => [
                'Slow Woodfire Mutton Biryani (Bone-in tender goat)',
                'Karur Pepper Mutton Chukka',
                'Crispy Chicken 65',
                'Dindigul Thalcha + Onion Raitha + Lemon Pickle',
                'Tender Coconut Elaneer Payasam + Nannari Herb Sarbath',
                'Full On-Site Live Dum Carving & Service Staff (Optional)',
            ],
        ],
    ];

    public static function bulkDiscountPercent(int $guests): int
    {
        if ($guests >= 100) {
            return 15;
        }
        if ($guests >= 50) {
            return 10;
        }
        if ($guests >= 25) {
            return 5;
        }
        return 0;
    }

    /**
     * @return array<string, int|float|string>
     */
    public static function estimateFeast(int $guests, string $meatPreference = 'mixed'): array
    {
        $safeGuests = max(1, $guests);
        $preference = in_array($meatPreference, ['mixed', 'mutton', 'chicken'], true)
            ? $meatPreference
            : 'mixed';

        $chickenPortions = match ($preference) {
            'chicken' => $safeGuests,
            'mixed' => (int) ceil($safeGuests * 0.6),
            default => 0,
        };

        $muttonPortions = match ($preference) {
            'mutton' => $safeGuests,
            'mixed' => (int) floor($safeGuests * 0.4),
            default => 0,
        };

        $rawRiceKg = round($safeGuests * 0.12, 1);
        $raithaLitres = round($safeGuests * 0.08, 1);
        $thalchaLitres = round($safeGuests * 0.10, 1);
        $bananaLeaves = $safeGuests + (int) ceil($safeGuests * 0.1);

        $baseCost = ($chickenPortions * self::CHICKEN_PRICE) + ($muttonPortions * self::MUTTON_PRICE);
        $discountPercent = self::bulkDiscountPercent($safeGuests);
        $discountedCost = (int) round($baseCost * (1 - ($discountPercent / 100)));

        return [
            'guests' => $safeGuests,
            'meatPreference' => $preference,
            'chickenPortions' => $chickenPortions,
            'muttonPortions' => $muttonPortions,
            'rawRiceKg' => $rawRiceKg,
            'raithaLitres' => $raithaLitres,
            'thalchaLitres' => $thalchaLitres,
            'bananaLeaves' => $bananaLeaves,
            'baseCost' => $baseCost,
            'discountPercent' => $discountPercent,
            'discountedCost' => $discountedCost,
            'savingsAmount' => $baseCost - $discountedCost,
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public static function packages(): array
    {
        return self::PACKAGES;
    }

    /**
     * @return array{package:array<string,mixed>,effectiveGuests:int,totalEstimate:int}|null
     */
    public static function estimatePackage(string $packageId, int $guests): ?array
    {
        foreach (self::PACKAGES as $pkg) {
            if ($pkg['id'] === $packageId) {
                $effectiveGuests = max($pkg['minGuests'], $guests);
                return [
                    'package' => $pkg,
                    'effectiveGuests' => $effectiveGuests,
                    'totalEstimate' => $pkg['pricePerPerson'] * $effectiveGuests,
                ];
            }
        }
        return null;
    }
}
