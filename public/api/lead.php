<?php
/**
 * Ride Factory — réception des demandes du site (rendez-vous, devis, messages).
 *
 * Objectif   : transmettre chaque demande par email à l'atelier, photos jointes.
 * Déclencheur: POST multipart depuis src/lib/leads.ts.
 * Sécurité   : champ piège anti-spam, envoi trop rapide (< 3 s) ignoré, limite de débit par IP, validation,
 *              pièces jointes images seulement.
 * Accusé     : le client reçoit un accusé de réception à texte fixe (référence seulement, aucun texte saisi
 *              n'y est repris : le formulaire ne peut pas servir de relais de spam).
 * Doublons   : une demande identique (même email + même contenu) envoyée dans les 10 minutes est ignorée.
 * Logs       : une ligne technique par demande (sans données personnelles) dans le répertoire temporaire.
 * Désactivation : créer un fichier "lead.disabled" à côté de ce script -> le site bascule sur WhatsApp.
 * Aucune donnée client n'est stockée sur le serveur.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

const LEAD_TO = 'info@ride-factory.be';
const LEAD_FROM = 'site@ride-factory.be';
const MAX_FILES = 5;
const MAX_FILE_BYTES = 8388608; // 8 Mo
const RATE_LIMIT = 6; // demandes / heure / IP

function out(int $code, array $data): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function tmpdir(): string {
    $d = rtrim(sys_get_temp_dir(), '/') . '/rf-leads';
    if (!is_dir($d)) { @mkdir($d, 0700, true); }
    return $d;
}

function logline(string $msg): void {
    @file_put_contents(tmpdir() . '/lead.log', gmdate('c') . ' ' . $msg . "\n", FILE_APPEND | LOCK_EX);
}

/**
 * Délivrabilité : la fonction mail() part du serveur web, sans signature DKIM, et finit en spam.
 * Si un fichier de configuration SMTP existe HORS du dossier publié (jamais dans le dépôt), on envoie
 * par le serveur d'e-mail Hostinger authentifié (SPF + DKIM du domaine). Sinon, repli sur mail().
 * Fichier : ../../ride-factory-smtp.php par rapport à ce script (dossier parent de public_html), contenu :
 *   <?php return ['user' => 'site@ride-factory.be', 'pass' => '...'];
 * Variables d'environnement acceptées aussi : RF_SMTP_USER, RF_SMTP_PASS, RF_SMTP_HOST.
 */
function smtp_config(): ?array {
    $pass = getenv('RF_SMTP_PASS');
    if ($pass) {
        return ['host' => getenv('RF_SMTP_HOST') ?: 'smtp.hostinger.com', 'port' => 465,
            'user' => getenv('RF_SMTP_USER') ?: LEAD_FROM, 'pass' => $pass];
    }
    $file = dirname(__DIR__, 2) . '/ride-factory-smtp.php';
    if (is_file($file) && is_readable($file)) {
        $c = include $file;
        if (is_array($c) && !empty($c['user']) && !empty($c['pass'])) {
            return $c + ['host' => 'smtp.hostinger.com', 'port' => 465];
        }
    }
    return null;
}

function smtp_send(array $cfg, string $from, string $to, string $message): bool {
    $scheme = $cfg['scheme'] ?? 'ssl';
    $fp = @stream_socket_client("$scheme://{$cfg['host']}:{$cfg['port']}", $errno, $errstr, 15);
    if (!$fp) { return false; }
    stream_set_timeout($fp, 20);
    $cmd = function (string $line, array $ok) use ($fp): bool {
        if ($line !== '') { fwrite($fp, $line . "\r\n"); }
        $resp = '';
        while (($l = fgets($fp, 1024)) !== false) {
            $resp .= $l;
            if (strlen($l) < 4 || $l[3] === ' ') { break; }
        }
        return in_array((int) substr($resp, 0, 3), $ok, true);
    };
    $ok = $cmd('', [220])
        && $cmd('EHLO ride-factory.be', [250])
        && $cmd('AUTH LOGIN', [334])
        && $cmd(base64_encode($cfg['user']), [334])
        && $cmd(base64_encode($cfg['pass']), [235])
        && $cmd("MAIL FROM:<$from>", [250])
        && $cmd("RCPT TO:<$to>", [250, 251])
        && $cmd('DATA', [354]);
    if ($ok) {
        $message = preg_replace('/^\./m', '..', $message);
        $ok = $cmd($message . "\r\n.", [250]);
    }
    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok;
}

/** Envoie un e-mail : SMTP authentifié si configuré, sinon mail(). $subject est déjà encodé. */
function send_mail(string $to, string $subject, string $body, array $headers): bool {
    $cfg = smtp_config();
    if ($cfg) {
        $from = $cfg['user'];
        $headers = array_map(
            fn ($h) => str_starts_with($h, 'From:') ? preg_replace('/<[^>]+>/', "<$from>", $h) : $h,
            $headers
        );
        $head = array_merge([
            'Date: ' . date('r'),
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@ride-factory.be>',
            "To: $to",
            "Subject: $subject",
        ], $headers);
        if (smtp_send($cfg, $from, $to, implode("\r\n", $head) . "\r\n\r\n" . $body)) {
            logline('smtp-ok');
            return true;
        }
        logline('smtp-failed');
    }
    return @mail($to, $subject, $body, implode("\r\n", $headers), '-f' . LEAD_FROM);
}

function clean(string $key, int $max = 500): string {
    $v = isset($_POST[$key]) ? (string) $_POST[$key] : '';
    $v = str_replace(["\r", "\0"], '', $v);
    $v = trim(strip_tags($v));
    return mb_substr($v, 0, $max);
}

function oneline(string $v): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $v));
}

if (file_exists(__DIR__ . '/lead.disabled')) {
    out(503, ['ok' => false, 'error' => 'Formulaire temporairement indisponible']);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    out(405, ['ok' => false, 'error' => 'Méthode non autorisée']);
}

// Anti-spam : champ piège rempli = robot. On répond "ok" sans rien envoyer.
if (clean('website') !== '') {
    logline('honeypot');
    out(200, ['ok' => true, 'reference' => 'RF-0']);
}

// Anti-spam : formulaire envoyé moins de 3 s après l'ouverture de la page = robot.
$elapsed = clean('elapsed', 12);
if ($elapsed !== '' && ctype_digit($elapsed) && (int) $elapsed < 3000) {
    logline('too-fast');
    out(200, ['ok' => true, 'reference' => 'RF-0']);
}

// Limite de débit par IP (empreinte hachée, pas d'IP en clair).
$ipHash = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . 'rf'), 0, 16);
$rateFile = tmpdir() . '/rate-' . $ipHash;
$now = time();
$hits = array_filter(
    array_map('intval', @file($rateFile, FILE_IGNORE_NEW_LINES) ?: []),
    fn($t) => $t > $now - 3600
);
if (count($hits) >= RATE_LIMIT) {
    logline("rate-limited $ipHash");
    out(429, ['ok' => false, 'error' => 'Trop de demandes, réessayez plus tard']);
}

$kind = clean('kind', 20) === 'message' ? 'message' : 'rendez-vous';
$nom = oneline(clean('nom', 80));
$prenom = oneline(clean('prenom', 80));
$email = oneline(clean('email', 120));
$tel = oneline(clean('telephone', 40));

if ($nom === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    out(422, ['ok' => false, 'error' => 'Nom et email valides requis']);
}
if ($kind === 'rendez-vous' && ($tel === '' || clean('motoMarque') === '')) {
    out(422, ['ok' => false, 'error' => 'Téléphone et marque de la moto requis']);
}

$fields = [
    'Type de demande' => $kind,
    'Nom' => trim("$prenom $nom"),
    'Téléphone' => $tel,
    'Email' => $email,
    'Sujet' => clean('sujet', 120),
    'Intervention' => clean('typeIntervention', 60),
    'Marque' => clean('motoMarque', 60),
    'Modèle' => clean('motoModele', 80),
    'Année' => clean('motoAnnee', 10),
    'Kilométrage' => clean('kilometrage', 20),
    'Heures moteur' => clean('heuresMoteur', 20),
    'Date souhaitée' => clean('dateSouhaitee', 30),
    'Page' => clean('page', 120),
    'Nous a connus' => oneline(clean('connu', 60)),
    'Origine visite' => oneline(clean('origine', 160)),
];
$description = clean('description', 4000);

// Doublons : même contenu dans les 10 dernières minutes.
$fingerprint = hash('sha256', strtolower($email) . '|' . $description . '|' . $fields['Intervention'] . '|' . $fields['Sujet']);
$dupFile = tmpdir() . '/dup-' . substr($fingerprint, 0, 24);
if (file_exists($dupFile) && filemtime($dupFile) > $now - 600) {
    logline('duplicate');
    out(200, ['ok' => true, 'reference' => trim((string) @file_get_contents($dupFile))]);
}

$reference = 'RF-' . gmdate('ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 5));

// Pièces jointes (images uniquement).
$attachments = [];
if (!empty($_FILES['photos']) && is_array($_FILES['photos']['name'])) {
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $n = min(count($_FILES['photos']['name']), MAX_FILES);
    for ($i = 0; $i < $n; $i++) {
        if (($_FILES['photos']['error'][$i] ?? 1) !== UPLOAD_ERR_OK) { continue; }
        $tmp = $_FILES['photos']['tmp_name'][$i];
        if (!is_uploaded_file($tmp) || filesize($tmp) > MAX_FILE_BYTES) { continue; }
        $mime = $finfo->file($tmp);
        if (!in_array($mime, ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'], true)) { continue; }
        $name = preg_replace('/[^A-Za-z0-9._-]/', '_', basename($_FILES['photos']['name'][$i])) ?: "photo-$i.jpg";
        $attachments[] = ['name' => $name, 'mime' => $mime, 'data' => file_get_contents($tmp)];
    }
}

// Corps de l'email.
$lines = ["Nouvelle demande depuis ride-factory.be — $reference", ''];
foreach ($fields as $k => $v) {
    if ($v !== '') { $lines[] = str_pad($k, 16) . ': ' . $v; }
}
$lines[] = '';
$lines[] = 'Message :';
$lines[] = $description !== '' ? $description : '(aucun)';
$lines[] = '';
$lines[] = count($attachments) . ' photo(s) jointe(s).';
$text = implode("\n", $lines);

$subjectLabel = $kind === 'message' ? 'Message' : 'Rendez-vous ' . ($fields['Intervention'] ?: '');
$subject = '=?UTF-8?B?' . base64_encode(trim("[Site] $subjectLabel — " . $fields['Nom'] . " ($reference)")) . '?=';

$boundary = 'rf_' . bin2hex(random_bytes(8));
$headers = [
    'From: Ride Factory Site <' . LEAD_FROM . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
];
$body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($text)) . "\r\n";
foreach ($attachments as $a) {
    $body .= "--$boundary\r\nContent-Type: {$a['mime']}; name=\"{$a['name']}\"\r\n"
        . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$a['name']}\"\r\n\r\n"
        . chunk_split(base64_encode($a['data'])) . "\r\n";
}
$body .= "--$boundary--";

$sent = send_mail(LEAD_TO, $subject, $body, $headers);

if (!$sent) {
    logline("mail-failed $reference");
    out(502, ['ok' => false, 'error' => "L'envoi a échoué"]);
}

// Accusé de réception au client (texte fixe, en vouvoiement).
$ackText = implode("\n", [
    'Bonjour,',
    '',
    "Nous avons bien reçu votre demande envoyée depuis ride-factory.be (référence $reference).",
    "L'atelier vous recontacte rapidement, par téléphone ou par e-mail, pour convenir d'un créneau.",
    '',
    'Pour toute précision, répondez simplement à cet e-mail ou contactez-nous :',
    'Téléphone et WhatsApp : 0470 55 66 96',
    'Atelier : Petite Rue des Prés 1, 7000 Mons (lundi au samedi, 9 h - 18 h)',
    '',
    "À bientôt à l'atelier,",
    'Ride Factory',
    '',
    "Vous recevez cet e-mail parce que cette adresse a été indiquée dans un formulaire de ride-factory.be. Si ce n'est pas vous, ignorez ce message.",
]);
$ackHeaders = [
    'From: Ride Factory <' . LEAD_FROM . '>',
    'Reply-To: ' . LEAD_TO,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
$ackSubject = '=?UTF-8?B?' . base64_encode("Ride Factory : demande bien reçue ($reference)") . '?=';
$ackSent = send_mail($email, $ackSubject, chunk_split(base64_encode($ackText)), $ackHeaders);
logline(($ackSent ? 'ack-sent ' : 'ack-failed ') . $reference);

$hits[] = $now;
@file_put_contents($rateFile, implode("\n", $hits), LOCK_EX);
@file_put_contents($dupFile, $reference, LOCK_EX);
logline("sent $reference kind=$kind photos=" . count($attachments));

out(200, ['ok' => true, 'reference' => $reference]);
