<?php

declare(strict_types=1);

/**
 * SAMBA LEAF PSR-4 style autoloader for the Sambaleaf\ namespace.
 */
spl_autoload_register(static function (string $className): void {
    $prefix = 'Sambaleaf\\';
    $baseDir = __DIR__ . '/src/';

    if (!str_starts_with($className, $prefix)) {
        return;
    }

    $relativeClass = substr($className, strlen($prefix));
    $filePath = $baseDir . str_replace('\\', '/', $relativeClass) . '.php';

    if (is_file($filePath)) {
        require_once $filePath;
    }
});
