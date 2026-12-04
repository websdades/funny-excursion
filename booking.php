<?php
/**
 * Funny Excursions: booking endpoint.
 * Receives a booking request (or a contact message) from the website as JSON and emails it to you.
 *
 * SETTINGS: never write the mail password in this file.
 * Copy booking-config.sample.php to booking-config.php and fill it in (or use environment variables).
 */
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

// ───────────── settings ─────────────
$config = [];
if (is_file(__DIR__ . '/booking-config.php')) {
    $loaded = require __DIR__ . '/booking-config.php';
    if (is_array($loaded)) { $config = $loaded; }
}
function setting(string $key, string $default = ''): string
{
    global $config;
    if (isset($config[$key]) && $config[$key] !== '') { return (string)$config[$key]; }
    $env = getenv(strtoupper($key));
    return ($env !== false && $env !== '') ? $env : $default;
}
function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}
function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function clean($v, int $max): string
{
    $s = is_scalar($v) ? (string)$v : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    $s = trim($s);
    // cut to $max characters without needing the mbstring extension (some cheap hosts lack it)
    return preg_match('/^.{0,' . $max . '}/su', $s, $m) ? $m[0] : substr($s, 0, $max);
}
function safeUrl(string $u): string
{
    return (filter_var($u, FILTER_VALIDATE_URL) && preg_match('#^https?://#i', $u)) ? $u : '';
}

// ───────────── who may call this ─────────────
// Requests from your own site need no extra setup. Another domain must be listed in
// booking-config.php under 'allowed_origins'.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = (string)parse_url($origin, PHP_URL_HOST);
    $thisHost = strtolower(explode(':', (string)($_SERVER['HTTP_HOST'] ?? ''))[0]);
    $allowed = array_merge(
        ['https://funny-excursions.com', 'https://www.funny-excursions.com'],
        isset($config['allowed_origins']) && is_array($config['allowed_origins']) ? $config['allowed_origins'] : []
    );
    if (in_array($origin, $allowed, true) || strtolower($originHost) === $thisHost) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
    } else {
        reply(403, ['status' => 'error', 'code' => 'origin', 'message' => 'Origin not allowed']);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['status' => 'error', 'code' => 'method', 'message' => 'طريقة الطلب غير مسموح بها / Method not allowed']);
}

// PHPMailer: via Composer or the PHPMailer folder
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require __DIR__ . '/vendor/autoload.php';
} elseif (file_exists(__DIR__ . '/PHPMailer/PHPMailer.php')) {
    require __DIR__ . '/PHPMailer/Exception.php';
    require __DIR__ . '/PHPMailer/PHPMailer.php';
    require __DIR__ . '/PHPMailer/SMTP.php';
}

// ───────────── read the request (JSON, or a normal form post) ─────────────
$input = [];
$rawInput = file_get_contents('php://input');
if (!empty($rawInput)) {
    $decoded = json_decode($rawInput, true);
    if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) { $input = $decoded; }
}
if (empty($input) && !empty($_POST)) { $input = $_POST; }

// Spam trap: real visitors never see or fill this field. Pretend it worked so bots move on.
if (clean($input['website'] ?? '', 200) !== '') {
    reply(200, ['status' => 'success', 'message' => 'OK', 'reference' => 'FE-000000']);
}

// Simple rate limit: at most N requests per 10 minutes from one IP
$limit = (int)setting('rate_limit', '8');
if ($limit > 0) {
    $file = sys_get_temp_dir() . '/fe_rate_' . sha1((string)($_SERVER['REMOTE_ADDR'] ?? 'x')) . '.json';
    $now = time();
    $hits = is_file($file) ? (json_decode((string)file_get_contents($file), true) ?: []) : [];
    $hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - 600));
    if (count($hits) >= $limit) {
        reply(429, ['status' => 'error', 'code' => 'rate', 'message' => 'Too many requests. Please try again in a few minutes.']);
    }
    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
}

// ───────────── fields ─────────────
$customerName   = clean($input['customer_name'] ?? '', 100);
$customerName   = trim(preg_replace('/\s+/', ' ', $customerName) ?? '');
$customerPhone  = clean($input['customer_phone'] ?? '', 40);
$customerEmail  = clean($input['customer_email'] ?? '', 120);
$tripId         = clean($input['trip_id'] ?? '', 60);
$tripDest       = clean($input['trip_destination'] ?? '', 200);
$travelStyle    = strtolower(clean($input['travel_style'] ?? '', 10));
$bookingDate    = clean($input['booking_date'] ?? '', 40);
$adultsRaw      = clean($input['adults_count'] ?? '', 3);
$adults         = $adultsRaw === '' ? 0 : (int)$adultsRaw; // 0 = the visitor did not say
$children       = (int)clean($input['children_count'] ?? '0', 3);
$pickup         = clean($input['pickup_location'] ?? '', 300);
$pickupMapLink  = safeUrl(clean($input['pickup_map_link'] ?? '', 500));
$notes          = clean($input['notes'] ?? '', 2000);
$estimatedTotal = clean($input['estimated_total'] ?? '', 120);
$currencyCode = strtoupper(clean($input['currency_code'] ?? 'EUR', 3));
if (!preg_match('/^[A-Z]{3}$/', $currencyCode)) { $currencyCode = 'EUR'; }
$transportChoice = strtolower(clean($input['transport_choice'] ?? '', 10));
if (!in_array($transportChoice, ['group', 'private', 'none'], true)) { $transportChoice = ''; }
$priceDetails   = clean($input['price_details'] ?? '', 800); // every price line, as plain text
$pageUrl        = safeUrl(clean($input['page_url'] ?? '', 300));
$startPlace     = clean($input['start_place'] ?? 'Marrakech', 100) ?: 'Marrakech';
$endPlace       = clean($input['end_place'] ?? '', 150) ?: $tripDest;
$requestType    = (($input['request_type'] ?? 'booking') === 'inquiry') ? 'inquiry' : 'booking';

if ($customerName === '' || $customerPhone === '') {
    reply(400, ['status' => 'error', 'code' => 'required', 'message' => 'يرجى ملء جميع الحقول المطلوبة / Name and phone are required']);
}
if (!preg_match('/\d{6,}/', preg_replace('/\D/', '', $customerPhone) ?? '')) {
    reply(400, ['status' => 'error', 'code' => 'phone', 'message' => 'Invalid phone number']);
}
if ($customerEmail !== '' && !filter_var($customerEmail, FILTER_VALIDATE_EMAIL)) {
    reply(400, ['status' => 'error', 'code' => 'email', 'message' => 'Invalid email address']);
}
$adults = $adults === 0 ? 0 : max(1, min(50, $adults));
$children = max(0, min(50, $children));
// Activities (priced per person) can be booked by a single adult. Keep this list in sync with the per-person items in destinations.js.
$activityIds = ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute'];
$minAdults = (in_array($tripId, $activityIds, true) || preg_match('/^ACT-\d+$/i', $tripId)) ? 1 : 2;
if ($tripId !== '' && $adults < $minAdults) { // trips and tours need at least 2 adults, activities at least 1
    reply(400, ['status' => 'error', 'code' => 'min_adults', 'message' => 'At least ' . $minAdults . ' adult(s) required for this trip']);
}
if (!in_array($travelStyle, ['private', 'group'], true)) { $travelStyle = ''; }
$totalCustomers = $adults + $children;
$bookingRef = 'FE-' . random_int(100000, 999999);

// ───────────── the email ─────────────
$mailTo = setting('mail_to', setting('smtp_username'));
$smtpUser = setting('smtp_username');
$smtpPass = setting('smtp_password');
$secureMode = strtolower(setting('smtp_secure', 'tls'));
if ($mailTo === '' || ($secureMode !== 'none' && ($smtpUser === '' || $smtpPass === ''))) {
    error_log('[booking.php] mail is not configured: create booking-config.php (see booking-config.sample.php)');
    reply(500, ['status' => 'error', 'code' => 'config', 'message' => 'فشل إرسال البريد / The mail service is not configured']);
}

$isBooking = $requestType === 'booking';
$rows = [];
$rows[] = ['Lead Traveler Name', '<strong>' . h($customerName) . '</strong>'];
$rows[] = [$isBooking ? 'Tour Name' : 'Interest', '<strong>' . h($tripDest !== '' ? $tripDest : 'Not specified') . '</strong>'];
if ($travelStyle !== '') { $rows[] = ['Travel Style', '<strong>' . ($travelStyle === 'group' ? 'Group' : 'Private') . '</strong>']; }
$rows[] = ['Travel Date', '<strong>' . h($bookingDate !== '' ? $bookingDate : 'Not specified') . '</strong>'];
$travelers = $adults > 0 ? $adults . ($adults === 1 ? ' adult' : ' adults') : '';
if ($children > 0) { $travelers .= ($travelers !== '' ? ', ' : '') . $children . ($children === 1 ? ' child' : ' children'); }
if ($travelers === '') {
    $rows[] = ['Travelers', '<strong>Not specified</strong>'];
} else {
    $rows[] = ['Travelers', '<strong>' . h($travelers) . ' (' . $totalCustomers . ' total)</strong>'];
}
if ($transportChoice !== '') {
    $transportNames = ['group' => 'Group pickup', 'private' => 'Private transport', 'none' => 'No transport needed'];
    $rows[] = ['Transport', '<strong>' . h($transportNames[$transportChoice]) . '</strong>'];
}
if ($estimatedTotal !== '') { $rows[] = ['Estimated Total', '<strong>' . h($estimatedTotal) . '</strong>']; }
if ($priceDetails !== '') { $rows[] = ['Price Details', nl2br(h($priceDetails))]; }
if ($pickup !== '' || $pickupMapLink !== '') {
    $loc = '';
    if ($pickup !== '' && safeUrl($pickup) === '') { $loc .= '<strong>' . h($pickup) . '</strong>'; }
    $link = $pickupMapLink !== '' ? $pickupMapLink : safeUrl($pickup);
    if ($link !== '') {
        $loc .= ($loc !== '' ? '<br>' : '') . '<a href="' . h($link) . '" target="_blank" style="color: #ED1C24; text-decoration: underline;">View on Google Maps</a>';
    }
    $rows[] = ['Pickup Location', $loc];
}
$rows[] = ['Phone', '<strong>' . h($customerPhone) . '</strong>'];
$rows[] = ['Email', '<strong>' . h($customerEmail !== '' ? $customerEmail : 'Not provided') . '</strong>'];
if ($pageUrl !== '') { $rows[] = ['Trip Page', '<a href="' . h($pageUrl) . '" target="_blank" style="color: #ED1C24; text-decoration: underline;">Open</a>']; }

$rowsHtml = '';
foreach ($rows as $r) {
    $rowsHtml .= '<tr><td width="45%" align="right" valign="top" style="padding: 3px 15px 3px 0; color: #585858;">' . $r[0] . ' :</td>'
               . '<td align="left" valign="top" style="padding: 3px 0; color: #000000;">' . $r[1] . '</td></tr>';
}

$title = $isBooking ? 'New Booking Request' : 'New Message';
$intro = $isBooking
    ? 'You have a new booking request for <strong>' . h($tripDest !== '' ? $tripDest : 'a trip') . '</strong><br>from ' . h($startPlace) . ' to ' . h($endPlace !== '' ? $endPlace : 'your destination') . '. Please contact the customer to confirm the details.'
    : 'You have a new message from the website. Please reply to the customer.';
$refBlock = $isBooking
    ? 'Booking Reference : <strong>' . h($bookingRef) . '</strong>'
    : 'Message Reference : <strong>' . h($bookingRef) . '</strong>';
$notesHtml = nl2br(h($notes !== '' ? $notes : 'None'));

$template = <<<'HTML'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{{TITLE}}</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f9f9f9; -webkit-text-size-adjust: 100%;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed; background-color: #f9f9f9;">
    <tr>
      <td align="center">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; padding: 30px; margin: 20px auto; border-radius: 8px; border: 1px solid #e0e0e0;">
          <tr>
            <td align="center" style="padding-bottom: 20px;">
              <img src="https://funny-excursions.com/wp-content/uploads/2024/11/FUNNY-EXCURSIONS-RESTER-CEST-EXISTER-MAIS-VOYAGER-CEST-VIVRE-1.png" alt="Funny Excursions Logo" width="150" style="display: block; width: 150px; height: auto;">
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom: 25px;">
              <h1 style="font-size: 24px; color: #000000; margin: 0; font-weight: bold;">{{TITLE}}</h1>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom: 25px;">
              <p style="font-size: 14px; color: #585858; line-height: 1.6; margin: 0; max-width: 500px;">{{INTRO}}</p>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 25px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="45%" style="border-bottom: 2px solid #ED1C24;">&nbsp;</td>
                  <td width="10%" align="center" style="padding: 0 10px; vertical-align: middle; line-height: 0;">
                    {{TICKET}}
                  </td>
                  <td width="45%" style="border-bottom: 2px solid #ED1C24;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 30px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center" style="padding-bottom: 10px;">
                    <h2 style="font-size: 18px; color: #000000; margin: 0; font-weight: bold;">Details</h2>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-bottom: 25px;">
                    <p style="font-size: 16px; color: #000000; margin: 0;">{{REF}}</p>
                  </td>
                </tr>
                <tr>
                  <td align="left" style="font-size: 15px; color: #585858; line-height: 1.6;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 460px; margin: 0 auto;">
                      {{ROWS}}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding-top: 20px; padding-bottom: 25px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="45%" style="border-bottom: 2px solid #ED1C24;">&nbsp;</td>
                  <td width="10%" align="center" style="padding: 0 10px; vertical-align: middle; line-height: 0;">
                    {{TOWER}}
                  </td>
                  <td width="45%" style="border-bottom: 2px solid #ED1C24;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center">
              <h2 style="font-size: 28px; color: #666666; margin: 0; font-weight: normal; letter-spacing: 1px;">Observation</h2>
              <p style="font-size: 14px; color: #585858; margin-top: 10px; line-height: 1.6;">{{NOTES}}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

$ticketIcon = <<<'ICON'
<img src="data:image/svg+xml;utf8,<svg width='22' height='23' viewBox='0 0 22 23' fill='none' xmlns='http://www.w3.org/2000/svg'><path fill-rule='evenodd' clip-rule='evenodd' d='M11.6634 20.9028C11.3441 21.1358 10.9607 20.9587 10.7982 20.736L5.17202 13.0258L6.28874 12.211C6.49344 12.0616 6.61049 11.8097 6.61413 11.5107C6.61413 11.2117 6.50772 10.8901 6.30817 10.6167C6.10863 10.3432 5.83594 10.1403 5.55009 10.0525C5.26424 9.9648 4.98866 9.99943 4.78396 10.1488L3.66724 10.9637L1.66974 8.22632C1.50723 8.00361 1.45551 7.58447 1.77483 7.35146L3.31407 6.22825C4.51118 6.99441 5.90055 7.04962 6.87967 6.33515C7.85878 5.62067 8.23006 4.28069 7.86564 2.90692L9.40488 1.78371C9.7242 1.5507 10.1076 1.72782 10.2701 1.95053L12.2676 4.6879L11.1509 5.50279C10.9462 5.65216 10.8291 5.90405 10.8255 6.20303C10.8218 6.50202 10.9319 6.82362 11.1314 7.09708C11.331 7.37054 11.6037 7.57346 11.8895 7.6612C12.1754 7.74894 12.4509 7.71432 12.6556 7.56494L13.7724 6.75006L19.3985 14.4602C19.561 14.6829 19.6128 15.102 19.2934 15.335L17.7621 16.4524C16.5599 15.6738 15.1584 15.613 14.174 16.3313C13.1896 17.0496 12.8199 18.4029 13.1938 19.786L11.6634 20.9028ZM14.1226 4.91439L20.5011 13.6556C21.3524 14.8222 21.1939 16.2055 20.3683 16.808L18.4648 18.197C18.2195 18.376 17.8452 18.3169 17.5468 18.0506C16.9025 17.477 15.9457 17.2958 15.2488 17.8043C14.552 18.3128 14.4327 19.2793 14.7824 20.0679C14.8612 20.2454 14.8902 20.4311 14.8648 20.5968C14.8395 20.7625 14.7612 20.8993 14.6418 20.9867L12.7382 22.3757C11.9126 22.9782 10.5469 22.7071 9.69557 21.5405L0.567135 9.03091C-0.284142 7.86431 -0.125651 6.48096 0.699982 5.87849L2.60705 4.48687C2.85139 4.30858 3.22138 4.36545 3.51981 4.62623C4.16333 5.19319 5.1115 5.3681 5.80482 4.86218C6.49814 4.35625 6.61995 3.40057 6.2781 2.61347C6.20104 2.43675 6.17351 2.25255 6.19962 2.08835C6.22573 1.92415 6.30407 1.78875 6.42296 1.70236L8.33004 0.310742C9.15567 -0.291734 10.5214 -0.0206461 11.3727 1.14595L14.1226 4.91439ZM7.13384 8.43406C6.92914 8.58343 6.81209 8.83532 6.80844 9.13431C6.8048 9.43329 6.91486 9.75489 7.1144 10.0284C7.31395 10.3018 7.58664 10.5047 7.87249 10.5925C8.15833 10.6802 8.43392 10.6456 8.63862 10.4962L10.3058 9.27968C10.5105 9.13031 10.6275 8.87842 10.6312 8.57943C10.6348 8.28045 10.5247 7.95885 10.3252 7.68539C10.1257 7.41193 9.85296 7.20901 9.56712 7.12127C9.28127 7.03353 9.00568 7.06815 8.80098 7.21752L7.13384 8.43406Z' fill='%23FF1D1D'/></svg>" alt="Ticket Icon" width="22" height="23" style="display: block;">
ICON;
$towerIcon = <<<'ICON'
<img src="data:image/svg+xml;utf8,<svg width='25' height='28' viewBox='0 0 25 28' fill='none' xmlns='http://www.w3.org/2000/svg'><path d='M22.7273 24.8889H21.5909L18.1818 17.6296V13.4815C20.4432 13.4815 20.4432 11.9259 20.4432 11.9259L21.5909 5.18518C21.5909 5.18518 21.5909 4.14815 20.4545 4.14815H18.1818C18.1818 4.14815 18.1818 3.11111 17.0455 3.11111H14.7727V2.07407C14.7727 2.07407 14.7727 0 12.5 0C10.2273 0 10.2273 2.07407 10.2273 2.07407V3.11111H7.95455C6.81818 3.11111 6.81818 4.14815 6.81818 4.14815H4.54545C3.40909 4.14815 3.40909 5.18518 3.40909 5.18518L4.55682 11.9259C4.55682 11.9259 4.55682 13.4815 6.81818 13.4815V17.6296L3.40909 24.8889H2.27273C2.27273 24.8889 0 24.8889 0 26.4444C0 28 2.27273 28 2.27273 28H22.7273C22.7273 28 25 28 25 26.4444C25 24.8889 22.7273 24.8889 22.7273 24.8889ZM18.75 6.22222L18.1818 9.33333H6.81818L6.25 6.216L18.75 6.22222ZM14.7727 13.4815V15.5556H10.2273V13.4815H14.7727ZM10.2273 18.6604H14.7727L17.0455 24.8889H7.95455L10.2273 18.6604Z' fill='%23FE2222'/></svg>" alt="Tower Icon" width="25" height="28" style="display: block;">
ICON;

$body = strtr($template, [
    '{{TITLE}}' => h($title), '{{INTRO}}' => $intro, '{{REF}}' => $refBlock, '{{ROWS}}' => $rowsHtml,
    '{{NOTES}}' => $notesHtml, '{{TICKET}}' => $ticketIcon, '{{TOWER}}' => $towerIcon,
]);

$mail = new PHPMailer(true);
try {
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host = setting('smtp_host', 'smtp.gmail.com');
    $mail->Port = (int)setting('smtp_port', '587');
    $mail->Timeout = 15;
    if ($secureMode === 'ssl') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } elseif ($secureMode === 'none') {
        $mail->SMTPSecure = '';
        $mail->SMTPAutoTLS = false;
    } else {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    }
    if ($smtpUser !== '') {
        $mail->SMTPAuth = true;
        $mail->Username = $smtpUser;
        $mail->Password = $smtpPass;
    }
    $mail->setFrom($smtpUser !== '' ? $smtpUser : $mailTo, setting('mail_from_name', 'Funny Excursions'));
    $mail->addAddress($mailTo, 'Admin');
    if ($customerEmail !== '') { $mail->addReplyTo($customerEmail, $customerName); }

    $mail->isHTML(true);
    $subjectTrip = preg_replace('/[\r\n]+/', ' ', $tripDest) ?? '';
    $mail->Subject = $isBooking
        ? 'New booking ' . $bookingRef . ($subjectTrip !== '' ? ': ' . $subjectTrip : '')
        : 'New message from ' . preg_replace('/[\r\n]+/', ' ', $customerName);
    $mail->Body = $body;
    $mail->AltBody = $title . ' ' . $bookingRef . "\n" . $customerName . ' / ' . $customerPhone . ' / ' . $customerEmail . "\n"
        . $tripDest . ' / ' . $bookingDate . ' / ' . ($travelers !== '' ? $travelers : 'travelers not specified') . "\n"
        . ($estimatedTotal !== '' ? 'Estimated total: ' . $estimatedTotal . "\n" : '') . ($priceDetails !== '' ? $priceDetails . "\n" : '') . $notes;
    $mail->send();

    // Optional dashboard copy runs only after the existing email succeeds.
    // Any integration error is logged and never changes the booking response.
    try {
        require_once __DIR__ . '/admin/core/BookingInbox.php';
        $bookingLanguage = 'en';
        $pagePath = (string)(parse_url($pageUrl, PHP_URL_PATH) ?: '');
        if (preg_match('#^/(fr|es|de)(?:/|$)#', $pagePath, $languageMatch)) $bookingLanguage = $languageMatch[1];
        \FunnyExcursions\Admin\Core\BookingInbox::record([
            'reference' => $bookingRef,
            'product_id' => $tripId,
            'product_type' => in_array($tripId, $activityIds, true) || preg_match('/^ACT-\d+$/i', $tripId) ? 'activity' : 'trip',
            'product_title' => $tripDest,
            'request_type' => $requestType,
            'trip_type' => $travelStyle,
            'transport_option' => $transportChoice,
            'date' => $bookingDate,
            'adults' => $adults,
            'children' => $children,
            'total_amount' => $estimatedTotal,
            'currency' => $currencyCode,
            'customer_name' => $customerName,
            'customer_email' => $customerEmail,
            'customer_phone' => $customerPhone,
            'language_code' => $bookingLanguage,
            'pickup_location' => $pickup . ($pickupMapLink !== '' ? ' ' . $pickupMapLink : ''),
            'special_requests' => $notes,
            'ip_address' => $_SERVER['REMOTE_ADDR'] ?? '',
            'user_agent' => substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 2000),
            'page_url' => $pageUrl,
        ]);
    } catch (Throwable $integrationError) {
        error_log('[booking.php] dashboard copy failed: ' . $integrationError->getMessage());
    }

    // Optional safety copy on disk, in case email is ever down (set 'log_file' in booking-config.php)
    $logFile = setting('log_file');
    if ($logFile !== '') {
        @file_put_contents($logFile, json_encode([
            'ref' => $bookingRef, 'time' => date('c'), 'type' => $requestType, 'name' => $customerName, 'phone' => $customerPhone,
            'email' => $customerEmail, 'trip' => $tripDest, 'style' => $travelStyle, 'date' => $bookingDate,
            'adults' => $adults, 'children' => $children, 'pickup' => $pickup, 'map' => $pickupMapLink,
            'total' => $estimatedTotal, 'transport' => $transportChoice, 'price_details' => $priceDetails, 'notes' => $notes,
        ], JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
    }

    reply(200, ['status' => 'success', 'message' => 'تم إرسال تفاصيل الحجز بنجاح / Sent', 'reference' => $bookingRef]);
} catch (Exception $e) {
    error_log('[booking.php] mail failed: ' . $mail->ErrorInfo); // details stay in the server log, not in the reply
    reply(500, ['status' => 'error', 'code' => 'mail', 'message' => 'فشل إرسال البريد / The email could not be sent']);
}
