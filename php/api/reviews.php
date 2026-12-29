<?php

declare(strict_types=1);

require_once __DIR__ . '/../autoload.php';

use Sambaleaf\Http\JsonResponse;
use Sambaleaf\Support\Validator;

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));

if ($method === 'GET') {
    $sampleReviews = [
        [
            'id' => 'rev-1',
            'author' => 'Karthik Subramanian',
            'location' => 'Kovai Road, Karur',
            'rating' => 5,
            'date' => 'Yesterday',
            'comment' => 'The Seeraga Samba mutton biryani is incomparable. Each tiny grain separates cleanly yet holds the rich mutton jus.',
            'orderItem' => 'Mutton Biryani + Thalcha',
            'verifiedBuyer' => true,
        ],
        [
            'id' => 'rev-2',
            'author' => 'Dr. Priya Ramachandran',
            'location' => 'Gandhigram, Karur',
            'rating' => 5,
            'date' => '3 days ago',
            'comment' => 'Authentic 100% Halal preparation and zero artificial colours or aginomoto.',
            'orderItem' => 'Chicken Biryani',
            'verifiedBuyer' => true,
        ],
    ];

    echo JsonResponse::send([
        'success' => true,
        'stats' => ['score' => 5.0, 'totalCount' => count($sampleReviews), 'satisfactionRate' => 98.4],
        'reviews' => $sampleReviews,
    ]);
    return;
}

if ($method !== 'POST') {
    echo JsonResponse::send(['success' => false, 'error' => 'Method not allowed'], 405);
    return;
}

$rawBody = file_get_contents('php://input');
$body = JsonResponse::parseBody($rawBody === false ? '' : $rawBody);
if ($body === null) {
    echo JsonResponse::send(['success' => false, 'error' => 'Invalid JSON review payload'], 400);
    return;
}

$rawAuthor = isset($body['patronName']) && is_string($body['patronName'])
    ? $body['patronName']
    : (isset($body['author']) && is_string($body['author']) ? $body['author'] : '');
$author = Validator::sanitizeText($rawAuthor, 80);
$comment = isset($body['comment']) && is_string($body['comment']) ? Validator::sanitizeText($body['comment'], 500) : '';
$location = isset($body['location']) && is_string($body['location']) && trim($body['location']) !== ''
    ? Validator::sanitizeText($body['location'], 80)
    : 'Karur';
$orderItem = isset($body['dish']) && is_string($body['dish']) && trim($body['dish']) !== ''
    ? Validator::sanitizeText($body['dish'], 80)
    : 'Custom Order';
$rating = isset($body['rating']) && is_numeric($body['rating']) ? (float) $body['rating'] : 0.0;

if ($author === '' || $comment === '' || !isset($body['rating'])) {
    echo JsonResponse::send(['success' => false, 'error' => 'Author, rating and comment are required'], 400);
    return;
}

if (!Validator::isValidName($author)) {
    echo JsonResponse::send(['success' => false, 'error' => 'Author name must be between 2 and 80 characters'], 400);
    return;
}

if ($rating < 1.0 || $rating > 5.0) {
    echo JsonResponse::send(['success' => false, 'error' => 'Rating must be between 1 and 5'], 400);
    return;
}

if (mb_strlen($comment) < 5) {
    echo JsonResponse::send(['success' => false, 'error' => 'Comment must be at least 5 characters'], 400);
    return;
}

echo JsonResponse::send([
    'success' => true,
    'message' => 'Review received and queued for verified publication.',
    'review' => [
        'id' => 'rev-' . (string) (int) (microtime(true) * 1000),
        'author' => $author,
        'location' => $location,
        'rating' => round($rating, 1),
        'date' => 'Just now',
        'comment' => $comment,
        'orderItem' => $orderItem,
        'verifiedBuyer' => true,
    ],
], 201);
