<?php

declare(strict_types=1);

namespace Sambaleaf\Tests;

use RuntimeException;

final class Assertions
{
    private int $passed = 0;
    private int $failed = 0;

    public function suite(string $name, callable $callback): void
    {
        echo "\n[Suite] {$name}\n";
        try {
            $callback($this);
        } catch (\Throwable $e) {
            $this->failed++;
            echo "  FAIL: Suite crashed - {$e->getMessage()}\n";
        }
    }

    public function test(string $description, callable $callback): void
    {
        try {
            $callback();
            $this->passed++;
            echo "  PASS: {$description}\n";
        } catch (\Throwable $e) {
            $this->failed++;
            echo "  FAIL: {$description} ({$e->getMessage()})\n";
        }
    }

    public function assertSame(mixed $expected, mixed $actual, string $label = ''): void
    {
        if ($expected !== $actual) {
            $prefix = $label !== '' ? "{$label}: " : '';
            throw new RuntimeException($prefix . 'Expected ' . var_export($expected, true) . ', got ' . var_export($actual, true));
        }
    }

    public function assertTrue(bool $condition, string $label = 'Expected true'): void
    {
        if (!$condition) {
            throw new RuntimeException($label);
        }
    }

    public function assertContains(string $needle, string $haystack, string $label = ''): void
    {
        if (!str_contains($haystack, $needle)) {
            $prefix = $label !== '' ? "{$label}: " : '';
            throw new RuntimeException($prefix . "Expected '{$haystack}' to contain '{$needle}'");
        }
    }

    public function summaryExitCode(): int
    {
        $total = $this->passed + $this->failed;
        echo "\n-----------------------------------------------------\n";
        echo "PHP Test Results: {$this->passed}/{$total} Passed ({$this->failed} Failed)\n";
        return $this->failed > 0 ? 1 : 0;
    }
}
