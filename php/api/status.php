<?php

declare(strict_types=1);

require_once __DIR__ . '/../autoload.php';

use Sambaleaf\Http\JsonResponse;
use Sambaleaf\Kitchen\IstScheduleService;

$schedule = IstScheduleService::getStatus();

echo JsonResponse::send([
    'success' => true,
    'isOpen' => $schedule['isOpen'],
    'currentPhase' => $schedule['currentPhase'],
    'activeBatch' => $schedule['activeBatch'],
    'location' => 'Karur, Tamil Nadu',
    'halalCertified' => true,
    'woodfireSource' => 'Tamarind & Mango Wood Charcoal',
    'nextBatchEstimate' => $schedule['nextBatchEstimate'],
    'timestamp' => $schedule['istTimestamp'],
]);
