<?php

declare(strict_types=1);

namespace Sambaleaf\Promotions;

final class CouponEngine
{
    /** @var array<int, array{code:string,discountType:string,discountValue:int,minOrderValue:int,description:string}> */
    private const ACTIVE_COUPONS = [
        [
            'code' => 'SAMBAFIRST',
            'discountType' => 'percentage',
            'discountValue' => 15,
            'minOrderValue' => 280,
            'description' => '15% Off Your First Authentic Dum Order',
        ],
        [
            'code' => 'KARURFEAST',
            'discountType' => 'fixed',
            'discountValue' => 100,
            'minOrderValue' => 800,
            'description' => '₹100 Flat Savings on Family & Bulk Orders',
        ],
        [
            'code' => 'DINDIGULDUM',
            'discountType' => 'fixed',
            'discountValue' => 50,
            'minOrderValue' => 500,
            'description' => '₹50 Off Pure Heritage Dum Handi',
        ],
    ];

    /**
     * @return array{code:string,discountType:string,discountValue:int,minOrderValue:int,description:string}|null
     */
    public static function findByCode(string $code): ?array
    {
        $normalized = strtoupper(trim($code));
        foreach (self::ACTIVE_COUPONS as $coupon) {
            if ($coupon['code'] === $normalized) {
                return $coupon;
            }
        }
        return null;
    }

    /**
     * @return array{valid:bool,discount:int,message:string}
     */
    public static function validate(string $code, int|float $currentTotal): array
    {
        $coupon = self::findByCode($code);
        if ($coupon === null) {
            return [
                'valid' => false,
                'discount' => 0,
                'message' => 'Invalid coupon code. Try SAMBAFIRST or KARURFEAST.',
            ];
        }

        if ($currentTotal < $coupon['minOrderValue']) {
            return [
                'valid' => false,
                'discount' => 0,
                'message' => sprintf('Code %s requires a minimum order of ₹%d', $coupon['code'], $coupon['minOrderValue']),
            ];
        }

        $discount = $coupon['discountType'] === 'percentage'
            ? (int) round(($currentTotal * $coupon['discountValue']) / 100)
            : (int) min($currentTotal, $coupon['discountValue']);

        return [
            'valid' => true,
            'discount' => $discount,
            'message' => $coupon['description'] . ' applied successfully!',
        ];
    }

    /**
     * @return array{coupon:array{code:string,discountType:string,discountValue:int,minOrderValue:int,description:string},discount:int}|null
     */
    public static function recommendBest(int|float $currentTotal): ?array
    {
        if ($currentTotal <= 0) {
            return null;
        }

        $best = null;
        foreach (self::ACTIVE_COUPONS as $coupon) {
            $result = self::validate($coupon['code'], $currentTotal);
            if ($result['valid'] && ($best === null || $result['discount'] > $best['discount'])) {
                $best = ['coupon' => $coupon, 'discount' => $result['discount']];
            }
        }

        return $best;
    }
}
