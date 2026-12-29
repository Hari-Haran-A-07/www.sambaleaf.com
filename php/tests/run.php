<?php

declare(strict_types=1);

require_once __DIR__ . '/../autoload.php';
require_once __DIR__ . '/Assertions.php';

use DateTimeImmutable;
use DateTimeZone;
use Sambaleaf\Catalog\MenuRepository;
use Sambaleaf\Catering\FeastEstimator;
use Sambaleaf\Finance\CurrencyConverter;
use Sambaleaf\Gifting\GiftVoucherService;
use Sambaleaf\Heritage\CulinaryKnowledgeBase;
use Sambaleaf\Http\JsonResponse;
use Sambaleaf\Kitchen\IstScheduleService;
use Sambaleaf\Logistics\DeliveryZoneCalculator;
use Sambaleaf\Logistics\PickupHubDirectory;
use Sambaleaf\Loyalty\RoyalClubRewards;
use Sambaleaf\Messaging\WhatsAppLinkBuilder;
use Sambaleaf\Nutrition\NutritionAnalyzer;
use Sambaleaf\Ordering\OrderPricingService;
use Sambaleaf\Promotions\CouponEngine;
use Sambaleaf\Safety\AllergenMatrix;
use Sambaleaf\Support\Formatter;
use Sambaleaf\Support\Validator;
use Sambaleaf\Tests\Assertions;
use Sambaleaf\Tracking\OrderTrackerService;

$runner = new Assertions();

$runner->suite('Formatters & Validators', static function (Assertions $a): void {
    $a->test('formats INR values with en-IN grouping', static function () use ($a): void {
        $a->assertSame('₹280', Formatter::formatINR(280));
        $a->assertSame('₹1,080', Formatter::formatINR(1080));
        $a->assertSame('1h 30m', Formatter::formatDurationMinutes(90));
        $a->assertSame(200, Formatter::clampQuantity(999));
    });

    $a->test('validates Indian phone numbers, pincodes, and sanitizes text', static function () use ($a): void {
        $a->assertSame('919876543210', Validator::normalizeIndianPhone('09876543210'));
        $a->assertTrue(Validator::isValidPincode('639002'));
        $a->assertTrue(!Validator::isValidPincode('039002'));
        $a->assertSame('Karur Dum', Validator::sanitizeText("  Karur\t\nDum  "));
    });
});

$runner->suite('Catalog, Coupons & Order Pricing', static function (Assertions $a): void {
    $a->test('finds 4 signature items and searches English/Tamil keywords', static function () use ($a): void {
        $a->assertSame(4, count(MenuRepository::all()));
        $a->assertSame(1, count(MenuRepository::search('சிக்கன்', 'biryani')));
        $a->assertSame(50, MenuRepository::findById('thalcha')?->priceNumeric);
    });

    $a->test('validates coupons and selects highest-savings promo', static function () use ($a): void {
        $best = CouponEngine::recommendBest(600);
        $a->assertTrue($best !== null);
        $a->assertSame('SAMBAFIRST', $best['coupon']['code']);
        $a->assertSame(90, $best['discount']);
    });

    $a->test('calculates authoritative order pricing with zone fees and points', static function () use ($a): void {
        $res = OrderPricingService::calculate(
            [['dishId' => 'chicken-biryani', 'quantity' => 2]],
            'SAMBAFIRST',
            '639004'
        );
        $a->assertTrue((bool) $res['ok']);
        $a->assertSame(560, $res['subtotal']);
        $a->assertSame(84, $res['discount']);
        $a->assertSame(25, $res['deliveryFee']);
        $a->assertSame(501, $res['total']);
        $a->assertSame(50, $res['loyaltyPointsEarned']);
    });
});

$runner->suite('Karur Logistics, Hubs & Schedule', static function (Assertions $a): void {
    $a->test('resolves Karur delivery zones and nearest pickup hubs', static function () use ($a): void {
        $zone = DeliveryZoneCalculator::searchZone('Thanthonimalai');
        $a->assertTrue($zone !== null);
        $a->assertSame('639005', $zone['pincode']);
        $hub = PickupHubDirectory::findByPincode('639004');
        $a->assertSame('kovai-road', $hub['id'] ?? null);
    });

    $a->test('evaluates IST lunch, evening, and resting dum windows', static function () use ($a): void {
        $utc = new DateTimeZone('UTC');
        $lunch = IstScheduleService::getStatus(new DateTimeImmutable('2026-12-29 07:00:00', $utc));
        $dinner = IstScheduleService::getStatus(new DateTimeImmutable('2026-12-29 14:30:00', $utc));
        $night = IstScheduleService::getStatus(new DateTimeImmutable('2026-12-29 17:30:00', $utc));
        $a->assertTrue($lunch['isOpen']);
        $a->assertSame('Evening Dum', $dinner['currentPhase']);
        $a->assertTrue(!$night['isOpen']);
    });
});

$runner->suite('Loyalty, Currency, Nutrition, Safety & Catering', static function (Assertions $a): void {
    $a->test('computes loyalty tier progress and NRI currency conversion', static function () use ($a): void {
        $progress = RoyalClubRewards::getTierProgress(100);
        $a->assertSame('bronze', $progress['currentTier']['id']);
        $a->assertSame(50, $progress['progressPercent']);
        $usd = CurrencyConverter::convertFromINR(845, 'USD');
        $a->assertSame(10.0, $usd['raw']);
    });

    $a->test('calculates meal nutrition, dietary filters, and feast estimates', static function () use ($a): void {
        $meal = NutritionAnalyzer::summarizeMeal([
            ['dishId' => 'chicken-biryani', 'quantity' => 2],
            ['dishId' => 'brinjal-thalcha', 'quantity' => 1],
        ]);
        $a->assertSame(1480, $meal['totalCalories']);
        $dairyFree = AllergenMatrix::filterByDietary(['dairyFree' => true]);
        $a->assertSame('thalcha', $dairyFree[0]['dishId'] ?? null);
        $feast = FeastEstimator::estimateFeast(100, 'chicken');
        $a->assertSame(23800, $feast['discountedCost']);
    });
});

$runner->suite('Messaging, Gifting, Tracking, Heritage & JSON', static function (Assertions $a): void {
    $a->test('builds encoded WhatsApp URLs, vouchers, and deterministic tracking', static function () use ($a): void {
        $voucher = GiftVoucherService::create(1000, 'Arun & Priya', 'Karthik', 'Anniversary');
        $a->assertTrue(GiftVoucherService::isValidCode($voucher['code']));
        $waShare = WhatsAppLinkBuilder::buildGiftVoucherShareUrl($voucher);
        $a->assertContains(rawurlencode($voucher['code']), $waShare);

        $first = OrderTrackerService::lookup('SB-9042');
        $second = OrderTrackerService::lookup('SB-9042');
        $a->assertSame($first['currentStep'] ?? null, $second['currentStep'] ?? null);
    });

    $a->test('searches glossary/FAQs and serializes JSON responses', static function () use ($a): void {
        $a->assertSame(1, count(CulinaryKnowledgeBase::searchGlossary('ustad')));
        $a->assertSame(1, count(CulinaryKnowledgeBase::searchFaqs('', 'halal')));
        $a->assertSame(4, CulinaryKnowledgeBase::wrapRitualIndex(0, -1));
        $json = JsonResponse::send(['ok' => true]);
        $a->assertSame(['ok' => true], JsonResponse::parseBody($json));
    });
});

exit($runner->summaryExitCode());
