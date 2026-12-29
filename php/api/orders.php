<?php

declare(strict_types=1);

require_once __DIR__ . '/../autoload.php';

use Sambaleaf\Http\JsonResponse;
use Sambaleaf\Ordering\OrderPricingService;
use Sambaleaf\Support\Validator;

$rawBody = file_get_contents('php://input');
$body = JsonResponse::parseBody($rawBody === false ? '' : $rawBody);

if ($body === null) {
    echo JsonResponse::send(['success' => false, 'error' => 'Invalid JSON order payload'], 400);
    return;
}

$customerName = isset($body['customerName']) && is_string($body['customerName'])
    ? Validator::sanitizeText($body['customerName'], 80)
    : '';
$contactPhone = isset($body['phoneNumber']) && is_string($body['phoneNumber'])
    ? $body['phoneNumber']
    : (isset($body['phone']) && is_string($body['phone']) ? $body['phone'] : '');
$address = isset($body['address']) && is_string($body['address'])
    ? Validator::sanitizeText($body['address'], 300)
    : '';
$pincode = isset($body['pincode']) && is_string($body['pincode']) ? trim($body['pincode']) : '';
$couponCode = isset($body['couponCode']) && is_string($body['couponCode']) ? trim($body['couponCode']) : '';
$items = isset($body['items']) && is_array($body['items']) ? $body['items'] : [];

if ($customerName === '' || $contactPhone === '' || $address === '' || $items === []) {
    echo JsonResponse::send(['success' => false, 'error' => 'Missing required order fields'], 400);
    return;
}

if (!Validator::isValidName($customerName)) {
    echo JsonResponse::send(['success' => false, 'error' => 'Please enter a valid patron name (2–80 characters)'], 400);
    return;
}

if (!Validator::isValidPhone($contactPhone)) {
    echo JsonResponse::send(['success' => false, 'error' => 'Please enter a valid 10-digit Indian phone number'], 400);
    return;
}

if (!Validator::isValidAddress($address)) {
    echo JsonResponse::send(['success' => false, 'error' => 'Please enter a complete Karur delivery address'], 400);
    return;
}

if ($pincode !== '' && !Validator::isValidPincode($pincode)) {
    echo JsonResponse::send(['success' => false, 'error' => 'Please enter a valid 6-digit Indian PIN code'], 400);
    return;
}

$pricing = OrderPricingService::calculate($items, $couponCode, $pincode);
if (empty($pricing['ok'])) {
    echo JsonResponse::send(['success' => false, 'error' => $pricing['error'] ?? 'Order calculation failed'], 400);
    return;
}

echo JsonResponse::send([
    'success' => true,
    'orderId' => 'SB-' . (string) (int) (microtime(true) * 1000),
    'subtotal' => $pricing['subtotal'],
    'discount' => $pricing['discount'],
    'appliedCoupon' => $pricing['appliedCoupon'],
    'deliveryFee' => $pricing['deliveryFee'],
    'total' => $pricing['total'],
    'estimatedDeliveryTime' => $pricing['estimatedDeliveryTime'],
    'loyaltyPointsEarned' => $pricing['loyaltyPointsEarned'],
    'status' => 'Handi Sealed & Cooking',
    'timestamp' => gmdate('c'),
]);
