<?php
// Kapcsolati űrlap feldolgozása a Nethely tárhelyen (PHP mail()).
// A feladónak LÉTEZŐ nethelyes postafióknak vagy aliasnak kell lennie, különben a Nethely eldobja a levelet:
// https://www.nethely.hu/tudasbazis/php-mail
declare(strict_types=1);

const CIMZETT = 'info@annuslaszlo-web.hu';
const FELADO  = CIMZETT;

function vissza(string $hova): never {
    header('Location: ' . $hova, true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    vissza('/#kapcsolat');
}

// Robotcsapda: ezt a mezőt ember nem látja és nem tölti ki.
if (!empty($_POST['weboldal'])) {
    vissza('/koszonjuk/');
}

$tisztit = static fn(string $kulcs, int $max): string =>
    trim(mb_substr(str_replace(["\r", "\0"], '', (string)($_POST[$kulcs] ?? '')), 0, $max));

$nev      = str_replace("\n", ' ', $tisztit('nev', 100));
$email    = str_replace("\n", '', $tisztit('email', 150));
$telefon  = str_replace("\n", ' ', $tisztit('telefon', 30));
$uzenet   = $tisztit('uzenet', 3000);

// Az ajánlatkérő oldal (/ajanlatkeres) plusz mezői. A kapcsolati űrlapnál ezek hiányoznak.
$lista = static function (string $kulcs, int $db): array {
    $ertekek = is_array($_POST[$kulcs] ?? null) ? array_filter($_POST[$kulcs], 'is_string') : [];
    return array_map(static fn(string $e): string => trim(mb_substr(str_replace(["\r", "\n", "\0"], ' ', $e), 0, 160)), array_slice($ertekek, 0, $db));
};
$egysoros = static fn(string $kulcs, int $max): string => str_replace("\n", ' ', $tisztit($kulcs, $max));
$tipus    = $egysoros('tipus', 100);
$ajanlat  = $tipus !== '';
$hibaCim  = $ajanlat ? '/ajanlatkeres/?hiba=1' : '/kapcsolat/?hiba=1';

$elfogadta = ($_POST['adatkezeles'] ?? '') === '1';

if ($nev === '' || $uzenet === '' || !$elfogadta || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    vissza($hibaCim);
}

$targy = '=?UTF-8?B?' . base64_encode('Új ajánlatkérés: ' . $nev) . '?=';
$torzs = "Név: {$nev}\nEmail: {$email}\nTelefon: " . ($telefon ?: '-') . "\n\nÜzenet:\n{$uzenet}\n\n"
       . 'Küldve: ' . date('Y-m-d H:i') . "\n";
if ($ajanlat) {
    $funkciok = $lista('funkciok', 60);
    $torzs .= "\n--- Összeállítás ---\nTípus: {$tipus}\nMéret: " . ($egysoros('csomag', 120) ?: '-')
        . "\nFunkciók:\n" . ($funkciok ? '- ' . implode("\n- ", $funkciok) : '- nincs külön kérés')
        . "\nKiinduló ár (az oldal számolta): " . ($egysoros('osszeg', 40) ?: '-')
        . "\n\nHol található meg most: " . ($egysoros('mostani', 500) ?: '-')
        . "\nMegvan: " . (implode(', ', $lista('megvan', 10)) ?: '-')
        . "\nElképzelése az oldalról: " . ($tisztit('elkepzeles', 3000) ?: '-')
        . "\nMikorra: " . ($egysoros('hatarido', 60) ?: '-')
        . "\nIngyenes látványterv: " . (isset($_POST['latvanyterv']) ? 'kéri' : 'nem kéri')
        . "\nElképzelése a kinézetről: " . ($tisztit('latvany_leiras', 3000) ?: '-')
        . "\nKarbantartás: " . (isset($_POST['karbantartas']) ? 'érdekli' : 'nem jelölte') . "\n";
}
$fejlecek = implode("\r\n", [
    'From: annuslaszlo-web <' . FELADO . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$ok = mail(CIMZETT, $targy, $torzs, $fejlecek, '-f' . FELADO);
vissza($ok ? '/koszonjuk/' : $hibaCim);
