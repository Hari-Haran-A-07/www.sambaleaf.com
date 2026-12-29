<?php

declare(strict_types=1);

namespace Sambaleaf\Tracking;

use Sambaleaf\Support\Validator;

final class OrderTrackerService
{
    /** @var array<int, array{step:int,title:string,desc:string}> */
    private const STEPS = [
        ['step' => 1, 'title' => 'Order Verified', 'desc' => 'Samba rice and tender meat weighed'],
        ['step' => 2, 'title' => 'Handi Sealed', 'desc' => 'Wheat dough seam applied over copper dega'],
        ['step' => 3, 'title' => 'Slow Woodfire Dum', 'desc' => 'Infusing over mango wood embers'],
        ['step' => 4, 'title' => 'Aroma Lifted & Packed', 'desc' => 'Inspected by Ustad with hot raitha & thalcha'],
        ['step' => 5, 'title' => 'Out on Karur Streets', 'desc' => 'Thermal insulated dispatch to your door'],
    ];

    /** @var array<string, array<string, mixed>> */
    private const SEEDED_ORDERS = [
        'SL-7824' => [
            'orderId' => 'SL-7824',
            'customerName' => 'Praveen K.',
            'items' => ['2x Seeraga Samba Chicken Biryani', '1x Dindigul Thalcha', '1x Onion Raitha'],
            'currentStep' => 4,
            'riderName' => 'Murugan S.',
            'riderPhone' => '+91 94421 88320',
            'estArrival' => '18 mins',
            'totalAmount' => 600,
        ],
        'SB-1001' => [
            'orderId' => 'SB-1001',
            'customerName' => 'Karthik V.',
            'items' => ['1x Seeraga Samba Mutton Biryani', '1x Onion Raitha'],
            'currentStep' => 5,
            'riderName' => 'Selva Kumar',
            'riderPhone' => '+91 98422 12904',
            'estArrival' => '8 mins',
            'totalAmount' => 360,
        ],
    ];

    /** @var array<int, array{name:string,phone:string}> */
    private const RIDERS = [
        ['name' => 'Murugan S.', 'phone' => '+91 94421 88320'],
        ['name' => 'Selva Kumar', 'phone' => '+91 98422 12904'],
        ['name' => 'Arjun P.', 'phone' => '+91 97880 44219'],
    ];

    /**
     * @return array<int, array{step:int,title:string,desc:string}>
     */
    public static function steps(): array
    {
        return self::STEPS;
    }

    public static function isValidQuery(string $query): bool
    {
        $cleaned = strtoupper(trim($query));
        if ($cleaned === '') {
            return false;
        }
        if (preg_match('/^(SL|SB)-[A-Z0-9]{4,14}$/', $cleaned) === 1) {
            return true;
        }
        if (preg_match('/^[A-Z0-9]{6,12}$/', $cleaned) === 1 && preg_match('/^\d+$/', $cleaned) !== 1) {
            return true;
        }
        return Validator::isValidPhone($cleaned);
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function lookup(string $query): ?array
    {
        $cleaned = strtoupper(trim($query));
        if (!self::isValidQuery($cleaned)) {
            return null;
        }

        if (isset(self::SEEDED_ORDERS[$cleaned])) {
            return self::SEEDED_ORDERS[$cleaned];
        }

        $hash = 0;
        $len = strlen($cleaned);
        for ($i = 0; $i < $len; $i++) {
            $hash = (($hash * 31) + ord($cleaned[$i])) & 0x7FFFFFFF;
        }

        $currentStep = ($hash % 3) + 3;
        $rider = self::RIDERS[$hash % count(self::RIDERS)];
        $etaMinutes = match ($currentStep) {
            5 => 8,
            4 => 16,
            default => 24,
        };
        $formattedId = Validator::isValidPhone($cleaned)
            ? 'SL-' . substr($cleaned, -4)
            : $cleaned;

        return [
            'orderId' => $formattedId,
            'customerName' => 'Valued Karur Patron',
            'items' => ($hash % 2 === 0)
                ? ['1x Signature Mutton Biryani', '1x Seeraga Samba Chicken Biryani']
                : ['2x Seeraga Samba Chicken Biryani', '1x Dindigul Thalcha'],
            'currentStep' => $currentStep,
            'riderName' => $rider['name'],
            'riderPhone' => $rider['phone'],
            'estArrival' => $etaMinutes . ' mins',
            'totalAmount' => ($hash % 2 === 0) ? 640 : 560,
        ];
    }
}
