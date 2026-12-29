<?php

declare(strict_types=1);

namespace Sambaleaf\Loyalty;

final class RoyalClubRewards
{
    /** @var array<int, array{id:string,name:string,tamilName:string,minPoints:int,perks:string[],discountRate:int}> */
    private const TIERS = [
        [
            'id' => 'bronze',
            'name' => 'Samba Bronze',
            'tamilName' => 'சம்பா வெண்கலம்',
            'minPoints' => 0,
            'perks' => ['Free accompaniments upgrade', 'Standard WhatsApp order priority'],
            'discountRate' => 0,
        ],
        [
            'id' => 'silver',
            'name' => 'Silver Dum Circle',
            'tamilName' => 'வெள்ளி தம் வட்டம்',
            'minPoints' => 200,
            'perks' => ['5% off on all weekend orders', '15-min early batch notification', 'Complimentary extra boiled egg'],
            'discountRate' => 5,
        ],
        [
            'id' => 'gold',
            'name' => 'Gold Ustad Guild',
            'tamilName' => 'தங்க உஸ்தாத் கழகம்',
            'minPoints' => 500,
            'perks' => ['10% off all orders', 'Guaranteed Sunday Handi allocation', 'Exclusive invitation to Ramadan Sehri feasts', 'Free Elaneer Payasam with every order'],
            'discountRate' => 10,
        ],
    ];

    /**
     * @return array<int, array<string, mixed>>
     */
    public static function tiers(): array
    {
        return self::TIERS;
    }

    public static function calculatePointsEarned(int|float $totalSpentINR): int
    {
        if (!is_finite((float) $totalSpentINR) || $totalSpentINR <= 0) {
            return 0;
        }
        return (int) floor($totalSpentINR / 10);
    }

    /**
     * @return array{id:string,name:string,tamilName:string,minPoints:int,perks:string[],discountRate:int}
     */
    public static function getUserTier(int $points): array
    {
        if ($points >= 500) {
            return self::TIERS[2];
        }
        if ($points >= 200) {
            return self::TIERS[1];
        }
        return self::TIERS[0];
    }

    /**
     * @return array{currentTier:array<string,mixed>,nextTier:array<string,mixed>|null,pointsToNext:int,progressPercent:int}
     */
    public static function getTierProgress(int $points): array
    {
        $safePoints = max(0, $points);
        $current = self::getUserTier($safePoints);

        $next = null;
        foreach (self::TIERS as $index => $tier) {
            if ($tier['id'] === $current['id'] && isset(self::TIERS[$index + 1])) {
                $next = self::TIERS[$index + 1];
                break;
            }
        }

        if ($next === null) {
            return [
                'currentTier' => $current,
                'nextTier' => null,
                'pointsToNext' => 0,
                'progressPercent' => 100,
            ];
        }

        $span = $next['minPoints'] - $current['minPoints'];
        $gained = $safePoints - $current['minPoints'];
        $percent = (int) min(100, max(0, round(($gained / $span) * 100)));

        return [
            'currentTier' => $current,
            'nextTier' => $next,
            'pointsToNext' => max(0, $next['minPoints'] - $safePoints),
            'progressPercent' => $percent,
        ];
    }

    /**
     * @return array{discountRate:int,discountAmount:int,finalTotal:int}
     */
    public static function calculateDiscount(int|float $subtotalINR, int $points): array
    {
        $safeSubtotal = max(0.0, (float) $subtotalINR);
        $tier = self::getUserTier($points);
        $discountAmount = (int) round(($safeSubtotal * $tier['discountRate']) / 100);

        return [
            'discountRate' => $tier['discountRate'],
            'discountAmount' => $discountAmount,
            'finalTotal' => (int) max(0, round($safeSubtotal) - $discountAmount),
        ];
    }
}
