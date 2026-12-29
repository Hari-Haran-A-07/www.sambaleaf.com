<?php

declare(strict_types=1);

namespace Sambaleaf\Support;

final class Validator
{
    public static function isValidPhone(string $phone): bool
    {
        $digits = preg_replace('/\D+/', '', $phone) ?? '';
        $len = strlen($digits);
        return $len >= 10 && $len <= 13;
    }

    /**
     * Normalizes an Indian mobile number to 12-digit 91XXXXXXXXXX format or null.
     */
    public static function normalizeIndianPhone(string $phone): ?string
    {
        $digits = preg_replace('/\D+/', '', $phone) ?? '';

        if (strlen($digits) === 10 && preg_match('/^[6-9]\d{9}$/', $digits) === 1) {
            return '91' . $digits;
        }
        if (strlen($digits) === 11 && str_starts_with($digits, '0') && preg_match('/^[6-9]\d{9}$/', substr($digits, 1)) === 1) {
            return '91' . substr($digits, 1);
        }
        if (strlen($digits) === 12 && str_starts_with($digits, '91') && preg_match('/^[6-9]\d{9}$/', substr($digits, 2)) === 1) {
            return $digits;
        }

        return null;
    }

    public static function isValidAddress(string $address): bool
    {
        return mb_strlen(trim($address)) >= 5;
    }

    public static function isValidPincode(string $pincode): bool
    {
        return preg_match('/^[1-9]\d{5}$/', trim($pincode)) === 1;
    }

    public static function isValidName(string $name): bool
    {
        $length = mb_strlen(trim($name));
        return $length >= 2 && $length <= 80;
    }

    public static function sanitizeText(string $input, int $maxLength = 500): string
    {
        $stripped = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $input) ?? '';
        $collapsed = preg_replace('/\s+/u', ' ', trim($stripped)) ?? '';
        return mb_substr($collapsed, 0, $maxLength);
    }
}
