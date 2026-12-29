<?php

declare(strict_types=1);

namespace Sambaleaf\Gifting;

use DateTimeImmutable;
use Sambaleaf\Support\Validator;

final class GiftVoucherService
{
    /** @var array<int, array{amount:int,label:string,sublabel:string}> */
    private const DENOMINATIONS = [
        ['amount' => 500, 'label' => 'Biryani for Two', 'sublabel' => '2x Chicken Biryani + Sides'],
        ['amount' => 1000, 'label' => 'Family Feast Handi', 'sublabel' => 'Serves 4–5 with Raitha & Thalcha'],
        ['amount' => 2500, 'label' => 'Grand Royal Dum Feast', 'sublabel' => 'Bulk party feast with Mutton Sukka'],
        ['amount' => 5000, 'label' => 'Celebration Catering Pass', 'sublabel' => 'For weddings & special occasions'],
    ];

    private const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    /**
     * @return array<int, array{amount:int,label:string,sublabel:string}>
     */
    public static function denominations(): array
    {
        return self::DENOMINATIONS;
    }

    public static function generateCode(int $amount): string
    {
        $maxIndex = strlen(self::CODE_CHARS) - 1;
        $rand = '';
        for ($i = 0; $i < 6; $i++) {
            $rand .= self::CODE_CHARS[random_int(0, $maxIndex)];
        }
        return 'SAMBA-' . $amount . '-' . $rand;
    }

    public static function isValidCode(string $code): bool
    {
        return preg_match('/^SAMBA-\d{3,5}-[A-Z0-9]{6}$/', strtoupper(trim($code))) === 1;
    }

    /**
     * @return array{id:string,code:string,amount:int,title:string,recipientName:string,senderName:string,occasion:string,personalNote:string,validUntil:string}
     */
    public static function create(
        int $amount,
        string $recipientName,
        string $senderName,
        string $occasion = 'Celebration Feast',
        string $personalNote = ''
    ): array {
        $title = 'SAMBALEAF Feast Voucher';
        foreach (self::DENOMINATIONS as $denomination) {
            if ($denomination['amount'] === $amount) {
                $title = $denomination['label'];
                break;
            }
        }

        $expiresAt = (new DateTimeImmutable('now'))->modify('+1 year')->format('Y-m-d');

        return [
            'id' => 'gc-' . (string) (int) (microtime(true) * 1000),
            'code' => self::generateCode($amount),
            'amount' => $amount,
            'title' => $title,
            'recipientName' => Validator::sanitizeText($recipientName, 80),
            'senderName' => Validator::sanitizeText($senderName, 80),
            'occasion' => Validator::sanitizeText($occasion, 80) ?: 'Celebration Feast',
            'personalNote' => Validator::sanitizeText($personalNote, 240),
            'validUntil' => $expiresAt,
        ];
    }
}
