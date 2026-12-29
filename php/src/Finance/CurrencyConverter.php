<?php

declare(strict_types=1);

namespace Sambaleaf\Finance;

final class CurrencyConverter
{
    /** @var array<string, array{code:string,symbol:string,name:string,exchangeRateToINR:float}> */
    private const CURRENCIES = [
        'INR' => ['code' => 'INR', 'symbol' => '₹', 'name' => 'Indian Rupee', 'exchangeRateToINR' => 1.0],
        'USD' => ['code' => 'USD', 'symbol' => '$', 'name' => 'US Dollar', 'exchangeRateToINR' => 84.5],
        'AED' => ['code' => 'AED', 'symbol' => 'AED ', 'name' => 'UAE Dirham', 'exchangeRateToINR' => 23.0],
        'SGD' => ['code' => 'SGD', 'symbol' => 'S$', 'name' => 'Singapore Dollar', 'exchangeRateToINR' => 64.0],
        'EUR' => ['code' => 'EUR', 'symbol' => '€', 'name' => 'Euro', 'exchangeRateToINR' => 91.5],
        'GBP' => ['code' => 'GBP', 'symbol' => '£', 'name' => 'British Pound', 'exchangeRateToINR' => 109.0],
        'SAR' => ['code' => 'SAR', 'symbol' => 'SAR ', 'name' => 'Saudi Riyal', 'exchangeRateToINR' => 22.5],
    ];

    public static function isSupported(string $code): bool
    {
        return isset(self::CURRENCIES[$code]);
    }

    /**
     * @return array<int, array{code:string,symbol:string,name:string,exchangeRateToINR:float}>
     */
    public static function supported(): array
    {
        return array_values(self::CURRENCIES);
    }

    /**
     * @return array{formatted:string,raw:float}
     */
    public static function convertFromINR(int|float $amountINR, string $targetCurrency): array
    {
        $safeAmount = is_finite((float) $amountINR) ? max(0.0, (float) $amountINR) : 0.0;
        $config = self::CURRENCIES[$targetCurrency] ?? self::CURRENCIES['INR'];

        if ($config['code'] === 'INR') {
            $rounded = (float) round($safeAmount, 2);
            $display = fmod($rounded, 1.0) === 0.0 ? (string) (int) $rounded : (string) $rounded;
            return ['formatted' => '₹' . $display, 'raw' => $rounded];
        }

        $converted = round($safeAmount / $config['exchangeRateToINR'], 2);
        return ['formatted' => $config['symbol'] . $converted, 'raw' => $converted];
    }
}
