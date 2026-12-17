<?php
// Contact form handler. Returns JSON to the page script, or a plain page if JavaScript is off.

const EMAIL_TO = 'mel@mel-doo.com';
const MAX_PER_HOUR = 5;
const SENT = 'Vaša poruka je uspješno poslana';
const FAILED = 'Došlo je do pogreške prilikom slanja vaše poruke, pokušajte ponovno';

function respond(int $status, array $data): void
{
    http_response_code($status);
    header('Cache-Control: no-store');
    header('Vary: Accept');

    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE);
        exit;
    }

    header('Content-Type: text/html; charset=utf-8');
    $lines = $data['errors'] ?? [$data['message']];
    echo '<!doctype html><html lang="hr"><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width"><title>MEL d.o.o.</title>'
        . '<body style="font:1.1rem/1.7 sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem"><p>'
        . implode('<br>', array_map('escape', $lines))
        . '</p><p><a href="/#kontakt">MEL d.o.o.</a></p></body></html>';
    exit;
}

function escape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

function field(string $name, int $maxLength): string
{
    $value = $_POST[$name] ?? '';
    // Four bytes is the longest a UTF-8 character can be.
    return is_string($value) ? trim(substr($value, 0, $maxLength * 4)) : '';
}

/** Counts this message against the sender's address; false once the hourly limit is reached. */
function withinLimit(): bool
{
    $key = hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
    $handle = @fopen(sys_get_temp_dir() . "/mel-form-$key", 'c+');
    if (!$handle) {
        return true; // Never lose a real message because the temp folder is not writable.
    }
    flock($handle, LOCK_EX);
    $times = array_filter(
        array_map('intval', explode(',', (string) stream_get_contents($handle))),
        fn ($time) => $time > time() - 3600
    );
    $allowed = count($times) < MAX_PER_HOUR;
    if ($allowed) {
        $times[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode(',', $times));
    fclose($handle);
    return $allowed;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /#kontakt', true, 303);
    exit;
}

// Spam bots fill in the hidden field. Pretend it worked so they do not retry.
if (field('website', 200) !== '') {
    respond(200, ['success' => true, 'message' => SENT]);
}

$name = field('name', 200);
$email = field('email', 254);
$phone = field('phone', 50);
$message = field('message', 5000);

$errors = [];
if ($name === '') {
    $errors['name'] = 'Molimo unesite svoje ime';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Molimo unesite svoju email adresu';
}
if ($message === '') {
    $errors['message'] = 'Molimo unesite poruku';
}
if ($errors) {
    respond(400, ['success' => false, 'errors' => $errors]);
}

if (!withinLimit()) {
    respond(429, ['success' => false, 'message' => FAILED]);
}

$body = '<strong>Ime: </strong>' . escape($name) . "<br />\r\n"
    . '<strong>Email: </strong>' . escape($email) . "<br />\r\n"
    . '<strong>Telefon: </strong>' . escape($phone) . "<br />\r\n"
    . '<strong>Poruka: </strong>' . nl2br(escape($message)) . "<br />\r\n";

$sent = mail(EMAIL_TO, 'Upit putem web stranice', chunk_split(base64_encode($body)), [
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/html; charset=utf-8',
    'Content-Transfer-Encoding' => 'base64',
    'From' => 'MEL d.o.o. <' . EMAIL_TO . '>',
    'Reply-To' => $email,
]);

if ($sent) {
    respond(200, ['success' => true, 'message' => SENT]);
}
respond(500, ['success' => false, 'message' => FAILED]);
