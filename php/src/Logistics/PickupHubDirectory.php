<?php

declare(strict_types=1);

namespace Sambaleaf\Logistics;

final class PickupHubDirectory
{
    /** @var array<int, array{id:string,name:string,tamilName:string,address:string,pincode:string,servedPincodes:string[],phone:string,timing:string,badge:string,hasParking:bool,coordinates:string}> */
    private const HUBS = [
        [
            'id' => 'kovai-road',
            'name' => 'Kovai Road Hearth & Central Kitchen',
            'tamilName' => 'கோவை ரோடு முதன்மை சமையலகம்',
            'address' => '42/1 Kovai Road, Near Light House Corner, Karur 639002',
            'pincode' => '639002',
            'servedPincodes' => ['639002', '639004'],
            'phone' => '+91 94421 88320',
            'timing' => '11:30 AM – 3:30 PM | 6:30 PM – 10:30 PM',
            'badge' => 'Main Woodfire Hearth',
            'hasParking' => true,
            'coordinates' => '10.9574,78.0805',
        ],
        [
            'id' => 'bus-stand',
            'name' => 'Karur Bus Stand Express Counter',
            'tamilName' => 'பேருந்து நிலையம் விரைவு விநியோகம்',
            'address' => 'Near Old Bus Stand Arch, Jawahar Bazaar, Karur 639001',
            'pincode' => '639001',
            'servedPincodes' => ['639001'],
            'phone' => '+91 98422 12904',
            'timing' => '12:00 PM – 3:30 PM | 7:00 PM – 10:30 PM',
            'badge' => 'Express Hot Dispatch',
            'hasParking' => false,
            'coordinates' => '10.9601,78.0766',
        ],
        [
            'id' => 'thanthoni',
            'name' => 'Thanthonimalai Southern Cloud Hub',
            'tamilName' => 'தாந்தோணிமலை தென் மண்டல நிலையம்',
            'address' => 'Opposite Govt Arts College Road, Thanthonimalai, Karur 639005',
            'pincode' => '639005',
            'servedPincodes' => ['639005', '639006'],
            'phone' => '+91 97880 44219',
            'timing' => '12:15 PM – 3:30 PM | 7:00 PM – 10:00 PM',
            'badge' => 'Drive-Thru Pickup',
            'hasParking' => true,
            'coordinates' => '10.9328,78.0831',
        ],
    ];

    /**
     * @return array<int, array<string, mixed>>
     */
    public static function all(): array
    {
        return self::HUBS;
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function findById(string $id): ?array
    {
        foreach (self::HUBS as $hub) {
            if ($hub['id'] === $id) {
                return $hub;
            }
        }
        return null;
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function findByPincode(string $pincode): ?array
    {
        $cleaned = trim($pincode);
        foreach (self::HUBS as $hub) {
            if ($hub['pincode'] === $cleaned || in_array($cleaned, $hub['servedPincodes'], true)) {
                return $hub;
            }
        }
        return null;
    }

    public static function googleMapsUrl(string $coordinates): string
    {
        return 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode($coordinates);
    }
}
