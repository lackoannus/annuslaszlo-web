<?php
// Kapcsolati űrlap feldolgozása a Nethely tárhelyen (PHP mail()).
// A címzett itt állítható. Feladónak a saját domain címét kell használni, különben a levél spambe kerülhet.
declare(strict_types=1);

const CIMZETT = 'hello@annuslaszlo-web.hu'; // KITÖLTENDŐ: a valós postafiók
const FELADO  = 'urlap@annuslaszlo-web.hu';

function vissza(string $hova): never {
    header('Location: ' . $hova, true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    vissza('/#kapcsolat');
}

// Robotcsapda: ezt a mezőt ember nem látja és nem tölti ki.
if (!empty($_POST['weboldal'])) {
    vissza('/koszonjuk');
}

$tisztit = static fn(string $kulcs, int $max): string =>
    trim(mb_substr(str_replace(["\r", "\0"], '', (string)($_POST[$kulcs] ?? '')), 0, $max));

$nev      = str_replace("\n", ' ', $tisztit('nev', 100));
$email    = str_replace("\n", '', $tisztit('email', 150));
$telefon  = str_replace("\n", ' ', $tisztit('telefon', 30));
$uzenet   = $tisztit('uzenet', 3000);
$elfogadta = ($_POST['adatkezeles'] ?? '') === '1';

if ($nev === '' || $uzenet === '' || !$elfogadta || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    vissza('/#kapcsolat');
}

$targy = '=?UTF-8?B?' . base64_encode('Új ajánlatkérés: ' . $nev) . '?=';
$torzs = "Név: {$nev}\nEmail: {$email}\nTelefon: " . ($telefon ?: '-') . "\n\nÜzenet:\n{$uzenet}\n\n"
       . 'Küldve: ' . date('Y-m-d H:i') . "\n";
$fejlecek = implode("\r\n", [
    'From: annuslaszlo-web <' . FELADO . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$ok = mail(CIMZETT, $targy, $torzs, $fejlecek, '-f' . FELADO);
vissza($ok ? '/koszonjuk' : '/#kapcsolat');
