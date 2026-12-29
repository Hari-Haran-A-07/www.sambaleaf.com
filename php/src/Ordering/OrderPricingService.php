<?php

declare(strict_types=1);

namespace Sambaleaf\Ordering;

use Sambaleaf\Catalog\MenuRepository;
use Sambaleaf\Logistics\DeliveryZoneCalculator;
use Sambaleaf\Loyalty\RoyalClubRewards;
use Sambaleaf\Promotions\CouponEngine;

final class OrderPricingService
{
    /**
     * @param array<int, array{dishId?:string,menuItemId?:string,quantity?:int}> $items
     * @return array<string, mixed>
     */
    public static function calculate(
        array $items,
        string $couponCode = '',
        string $pincode = ''
    ): array {
        if ($items === []) {
            return ['ok' => false, 'error' => 'Order must contain at least one menu item'];
        }

        $subtotal = 0;
        foreach ($items as $item) {
            $targetId = (string) ($item['dishId'] ?? $item['menuItemId'] ?? '');
            $menuItem = MenuRepository::findById($targetId);

            if ($menuItem === null || !$menuItem->availability) {
                return [
                    'ok' => false,
                    'error' => 'Unknown or unavailable menu item: ' . ($targetId !== '' ? $targetId : 'unspecified'),
                ];
            }

            $quantity = (int) ($item['quantity'] ?? 1);
            if ($quantity < 1 || $quantity > 200) {
                return [
                    'ok' => false,
                    'error' => 'Invalid quantity for ' . $menuItem->name,
                ];
            }

            $subtotal += $menuItem->priceNumeric * $quantity;
        }

        $discount = 0;
        $appliedCoupon = null;
        $trimmedCoupon = trim($couponCode);
        if ($trimmedCoupon !== '') {
            $check = CouponEngine::validate($trimmedCoupon, $subtotal);
            if ($check['valid']) {
                $discount = $check['discount'];
                $appliedCoupon = strtoupper($trimmedCoupon);
            }
        }

        $discountedSubtotal = max(0, $subtotal - $discount);
        $trimmedPincode = trim($pincode);
        $deliveryCalc = $trimmedPincode !== ''
            ? DeliveryZoneCalculator::calculateFee($trimmedPincode, $discountedSubtotal)
            : null;

        $deliveryFee = $deliveryCalc['fee'] ?? 0;
        $estimatedDeliveryTime = $deliveryCalc['zone']['timeEstimate'] ?? '25–35 Mins';
        $total = $discountedSubtotal + $deliveryFee;
        $loyaltyPointsEarned = RoyalClubRewards::calculatePointsEarned($total);

        return [
            'ok' => true,
            'subtotal' => $subtotal,
            'discount' => $discount,
            'appliedCoupon' => $appliedCoupon,
            'deliveryFee' => $deliveryFee,
            'total' => $total,
            'estimatedDeliveryTime' => $estimatedDeliveryTime,
            'loyaltyPointsEarned' => $loyaltyPointsEarned,
        ];
    }
}
