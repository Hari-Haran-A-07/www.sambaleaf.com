<?php

declare(strict_types=1);

require_once __DIR__ . '/../autoload.php';

use Sambaleaf\Http\JsonResponse;

/** @var array<string, mixed> $siteConfig */
$siteConfig = require __DIR__ . '/../config/site.php';

$payload = [
    'status' => 'healthy',
    'service' => 'sambaleaf-php-api',
    'version' => $siteConfig['version'],
    'timestamp' => gmdate('c'),
    'phpVersion' => PHP_VERSION,
    'memory' => [
        'usedMb' => round(memory_get_usage(true) / 1024 / 1024, 2),
        'peakMb' => round(memory_get_peak_usage(true) / 1024 / 1024, 2),
    ],
    'services' => [
        'woodfireDumHearth' => 'operational',
        'whatsappOrderGateway' => 'operational',
        'menuCatalog' => 'operational',
        'loyaltyEngine' => 'operational',
    ],
];

echo JsonResponse::send($payload, 200, ['Cache-Control' => 'no-store, max-age=0']);
