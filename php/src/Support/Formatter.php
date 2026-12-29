<?php

declare(strict_types=1);

namespace Sambaleaf\Support;

final class Formatter
{
    /**
     * Formats an amount in Indian Rupees (en-IN grouping, zero decimal places).
     */
    public static function formatINR(int|float $amount): string
    {
        $rounded = (int) round(max(0.0, (float) $amount));
        $digits = (string) $rounded;

        if (strlen($digits) <= 3) {
            return '₹' . $digits;
        }

        $lastThree = substr($digits, -3);
        $rest = substr($digits, 0, -3);
        $groupedRest = strrev(implode(',', str_split(strrev($rest), 2)));

        return '₹' . $groupedRest . ',' . $lastThree;
    }

    public static function formatPortion(int $qty): string
    {
        return $qty === 1 ? '1 Portion' : $qty . ' Portions';
    }

    public static function clampQuantity(int|float $qty, int $min = 1, int $max = 200): int
    {
        if (!is_finite((float) $qty)) {
            return $min;
        }
        $rounded = (int) round((float) $qty);
        return min($max, max($min, $rounded));
    }

    public static function formatDurationMinutes(int|float $minutes): string
    {
        $safeMinutes = max(0, (int) round((float) $minutes));
        if ($safeMinutes < 60) {
            return $safeMinutes . ($safeMinutes === 1 ? ' min' : ' mins');
        }

        $hours = intdiv($safeMinutes, 60);
        $rem = $safeMinutes % 60;

        return $rem === 0
            ? $hours . ($hours === 1 ? ' hr' : ' hrs')
            : $hours . 'h ' . $rem . 'm';
    }
}
