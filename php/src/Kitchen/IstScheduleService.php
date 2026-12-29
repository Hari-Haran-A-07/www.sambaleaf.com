<?php

declare(strict_types=1);

namespace Sambaleaf\Kitchen;

use DateTimeImmutable;
use DateTimeZone;

final class IstScheduleService
{
    private const LUNCH_START = 11.5;
    private const LUNCH_END = 15.5;
    private const EVENING_START = 18.5;
    private const EVENING_END = 22.5;

    /**
     * @return array{isOpen:bool,currentPhase:string,activeBatch:int,badgeText:string,badgeSubtext:string,nextBatchEstimate:string,istTimestamp:string}
     */
    public static function getStatus(?DateTimeImmutable $reference = null): array
    {
        $istTz = new DateTimeZone('Asia/Kolkata');
        $istNow = ($reference ?? new DateTimeImmutable('now', new DateTimeZone('UTC')))->setTimezone($istTz);

        $hours = (int) $istNow->format('G');
        $minutes = (int) $istNow->format('i');
        $decimal = $hours + ($minutes / 60.0);
        $timestamp = $istNow->format('c');

        if ($decimal >= self::LUNCH_START && $decimal <= self::LUNCH_END) {
            return [
                'isOpen' => true,
                'currentPhase' => 'Lunch Dum',
                'activeBatch' => 2,
                'badgeText' => 'LUNCH DUM ACTIVE',
                'badgeSubtext' => 'Fresh handis unsealed',
                'nextBatchEstimate' => 'Current Batch Active',
                'istTimestamp' => $timestamp,
            ];
        }

        if ($decimal >= self::EVENING_START && $decimal <= self::EVENING_END) {
            return [
                'isOpen' => true,
                'currentPhase' => 'Evening Dum',
                'activeBatch' => 5,
                'badgeText' => 'EVENING DUM ACTIVE',
                'badgeSubtext' => 'Hot dispatch across Karur',
                'nextBatchEstimate' => 'Current Batch Active',
                'istTimestamp' => $timestamp,
            ];
        }

        $nextBatch = match (true) {
            $decimal < self::LUNCH_START => 'Next Batch: 11:30 AM Today',
            $decimal < self::EVENING_START => 'Next Batch: 6:30 PM Today',
            default => 'Next Batch: 11:30 AM Tomorrow',
        };

        $subtext = match (true) {
            $decimal < self::LUNCH_START => 'Next batch: 11:30 AM',
            $decimal < self::EVENING_START => 'Next batch: 6:30 PM',
            default => 'Next batch: 11:30 AM',
        };

        return [
            'isOpen' => false,
            'currentPhase' => 'Resting / Pre-order',
            'activeBatch' => 1,
            'badgeText' => 'PRE-ORDERS ACCEPTED',
            'badgeSubtext' => $subtext,
            'nextBatchEstimate' => $nextBatch,
            'istTimestamp' => $timestamp,
        ];
    }
}
