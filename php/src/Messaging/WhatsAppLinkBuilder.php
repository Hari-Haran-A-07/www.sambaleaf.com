<?php

declare(strict_types=1);

namespace Sambaleaf\Messaging;

use Sambaleaf\Support\Formatter;
use Sambaleaf\Support\Validator;

final class WhatsAppLinkBuilder
{
    /**
     * @param array{dish:string,tamilName?:string,qty:int,accompaniments:string,estimatedTotalINR?:int,name?:string,address?:string,notes?:string} $details
     */
    public static function buildOrderUrl(string $phone, array $details): string
    {
        $dishTitle = !empty($details['tamilName'])
            ? $details['dish'] . ' (' . $details['tamilName'] . ')'
            : $details['dish'];

        $cleanName = !empty($details['name']) ? Validator::sanitizeText((string) $details['name'], 80) : '';
        $cleanAddress = !empty($details['address']) ? Validator::sanitizeText((string) $details['address'], 300) : '';
        $cleanNotes = !empty($details['notes']) ? Validator::sanitizeText((string) $details['notes'], 200) : '';

        $totalLine = isset($details['estimatedTotalINR']) && $details['estimatedTotalINR'] > 0
            ? '*Estimated Total:* ' . Formatter::formatINR((int) $details['estimatedTotalINR']) . "\n"
            : '';

        $message = "*SAMBALEAF — NEW ORDER INQUIRY (KARUR)*\n\n"
            . "*Dish:* {$dishTitle}\n"
            . '*Quantity:* ' . (int) $details['qty'] . " Portion(s)\n"
            . '*Accompaniments:* ' . $details['accompaniments'] . "\n"
            . $totalLine
            . ($cleanName !== '' ? "*Customer:* {$cleanName}\n" : '')
            . ($cleanAddress !== '' ? "*Karur Delivery Location:* {$cleanAddress}\n" : '')
            . ($cleanNotes !== '' ? "*Notes:* {$cleanNotes}\n" : '')
            . "*Dietary:* 100% Halal Verified\n\n"
            . 'Please confirm order preparation time. Thank you!';

        return 'https://wa.me/' . rawurlencode($phone) . '?text=' . rawurlencode($message);
    }

    /**
     * @param array{code:string,amount:int,recipientName:string,senderName:string,occasion:string,validUntil:string} $voucher
     */
    public static function buildGiftVoucherShareUrl(array $voucher): string
    {
        $message = "🎉 *SAMBALEAF Authentic Dindigul Biryani Feast Voucher!*\n\n"
            . 'Dear *' . $voucher['recipientName'] . "*,\n"
            . $voucher['senderName'] . ' has gifted you a ' . Formatter::formatINR((int) $voucher['amount'])
            . ' Biryani Feast for your ' . $voucher['occasion'] . "!\n\n"
            . '*Voucher Code:* `' . $voucher['code'] . "`\n"
            . '*Valid Until:* ' . $voucher['validUntil'] . "\n\n"
            . "Redeem anytime on https://sambaleaf.com or via WhatsApp (+91 98765 43210).\n"
            . '_May your feast be blessed with the finest Seeraga Samba aroma!_';

        return 'https://wa.me/?text=' . rawurlencode($message);
    }
}
