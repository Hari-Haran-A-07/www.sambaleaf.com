<?php

declare(strict_types=1);

namespace Sambaleaf\Http;

final class JsonResponse
{
    /**
     * Encodes payload as JSON and sends response headers when running under SAPI.
     *
     * @param array<string, mixed> $payload
     * @param array<string, string> $headers
     */
    public static function send(array $payload, int $statusCode = 200, array $headers = []): string
    {
        if (!headers_sent()) {
            http_response_code($statusCode);
            header('Content-Type: application/json; charset=utf-8');
            foreach ($headers as $name => $value) {
                header($name . ': ' . $value);
            }
        }

        return (string) json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }

    /**
     * Parses a raw JSON request body safely into an associative array.
     *
     * @return array<string, mixed>|null
     */
    public static function parseBody(string $rawBody): ?array
    {
        if (trim($rawBody) === '') {
            return null;
        }

        $decoded = json_decode($rawBody, true);
        return is_array($decoded) ? $decoded : null;
    }
}
