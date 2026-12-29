<?php

declare(strict_types=1);

namespace Sambaleaf\Logistics;

final class DeliveryZoneCalculator
{
    /** @var array<string, array{pincode:string,area:string,timeEstimate:string,deliveryFee:int,freeDeliveryThreshold:int,hub:string}> */
    private const KARUR_ZONES = [
        '639001' => [
            'pincode' => '639001',
            'area' => 'Jawahar Bazaar, Old Bus Stand, Light House, Karur Town',
            'timeEstimate' => '15–20 Mins',
            'deliveryFee' => 0,
            'freeDeliveryThreshold' => 280,
            'hub' => 'Central Express Counter',
        ],
        '639002' => [
            'pincode' => '639002',
            'area' => 'Kovai Road, Sengunthapuram, Gandhigramam',
            'timeEstimate' => '15–25 Mins',
            'deliveryFee' => 0,
            'freeDeliveryThreshold' => 280,
            'hub' => 'Kovai Road Woodfire Hearth',
        ],
        '639004' => [
            'pincode' => '639004',
            'area' => 'Vengamedu, Pasupathipalem, Ramakrishnapuram',
            'timeEstimate' => '20–30 Mins',
            'deliveryFee' => 25,
            'freeDeliveryThreshold' => 500,
            'hub' => 'Northern Express Fleet',
        ],
        '639005' => [
            'pincode' => '639005',
            'area' => 'Thanthonimalai, Govt Arts College Road, Chettipalayam',
            'timeEstimate' => '25–35 Mins',
            'deliveryFee' => 30,
            'freeDeliveryThreshold' => 600,
            'hub' => 'Thanthonimalai Southern Cloud Hub',
        ],
        '639006' => [
            'pincode' => '639006',
            'area' => 'Sanapiratti, Rayanur, Athur bypass',
            'timeEstimate' => '30–40 Mins',
            'deliveryFee' => 40,
            'freeDeliveryThreshold' => 700,
            'hub' => 'Suburban Dispatch Partner',
        ],
    ];

    /**
     * @return array{pincode:string,area:string,timeEstimate:string,deliveryFee:int,freeDeliveryThreshold:int,hub:string}|null
     */
    public static function getZone(string $pincode): ?array
    {
        return self::KARUR_ZONES[trim($pincode)] ?? null;
    }

    public static function isCovered(string $pincode): bool
    {
        return self::getZone($pincode) !== null;
    }

    /**
     * @return array<int, array{pincode:string,area:string,timeEstimate:string,deliveryFee:int,freeDeliveryThreshold:int,hub:string}>
     */
    public static function listZones(): array
    {
        return array_values(self::KARUR_ZONES);
    }

    /**
     * @return array{pincode:string,area:string,timeEstimate:string,deliveryFee:int,freeDeliveryThreshold:int,hub:string}|null
     */
    public static function searchZone(string $query): ?array
    {
        $clean = mb_strtolower(trim($query));
        if ($clean === '') {
            return null;
        }

        $exact = self::getZone($clean);
        if ($exact !== null) {
            return $exact;
        }

        foreach (self::KARUR_ZONES as $zone) {
            $areaLower = mb_strtolower($zone['area']);
            $firstLocality = explode(',', $areaLower)[0];
            if (
                str_contains($areaLower, $clean)
                || str_contains(mb_strtolower($zone['hub']), $clean)
                || str_contains($clean, trim($firstLocality))
            ) {
                return $zone;
            }
        }

        return null;
    }

    /**
     * @return array{fee:int,isFree:bool,remainingForFree:int,zone:array{pincode:string,area:string,timeEstimate:string,deliveryFee:int,freeDeliveryThreshold:int,hub:string}|null}
     */
    public static function calculateFee(string $pincode, int|float $orderTotal): array
    {
        $zone = self::getZone($pincode);
        if ($zone === null) {
            return ['fee' => 0, 'isFree' => false, 'remainingForFree' => 0, 'zone' => null];
        }

        if ($orderTotal >= $zone['freeDeliveryThreshold']) {
            return ['fee' => 0, 'isFree' => true, 'remainingForFree' => 0, 'zone' => $zone];
        }

        return [
            'fee' => $zone['deliveryFee'],
            'isFree' => $zone['deliveryFee'] === 0,
            'remainingForFree' => (int) max(0, $zone['freeDeliveryThreshold'] - $orderTotal),
            'zone' => $zone,
        ];
    }
}
