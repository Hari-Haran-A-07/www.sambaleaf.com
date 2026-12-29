<?php

declare(strict_types=1);

require_once __DIR__ . '/../autoload.php';

use Sambaleaf\Catalog\MenuItem;
use Sambaleaf\Catalog\MenuRepository;
use Sambaleaf\Http\JsonResponse;

$category = isset($_GET['category']) && is_string($_GET['category']) ? $_GET['category'] : 'all';
$query = isset($_GET['q']) && is_string($_GET['q']) ? $_GET['q'] : '';

$items = MenuRepository::search($query, $category);

echo JsonResponse::send([
    'success' => true,
    'total' => count($items),
    'kitchen' => 'Karur Woodfire Central Hearth',
    'data' => array_map(static fn (MenuItem $item): array => $item->toArray(), $items),
]);
