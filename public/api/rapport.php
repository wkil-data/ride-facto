<?php
/**
 * Ride Factory — envoi du rapport quotidien (statistiques du site et des publicités) au gérant.
 *
 * Appelé par scripts/rapport-quotidien.mjs (GitHub Actions, chaque matin), POST JSON {token, to, subject, html}.
 * Sécurité : seule l'empreinte SHA-256 de la clé est ici (la clé est le secret GitHub RAPPORT_TOKEN) ;
 * sans la bonne clé, rien n'est envoyé : ce script ne peut pas servir de relais de spam.
 * Changer de clé : nouvelle clé dans le secret RAPPORT_TOKEN, son empreinte SHA-256 ci-dessous.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

const RAPPORT_HASH = 'd809e4e30e2a227131af0e800ab7e6ee8bcef970c67240dbb76196a67fe95aed';
const RAPPORT_FROM = 'site@ride-factory.be';

function fin(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['ok' => $code === 200, 'message' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { fin(405, 'POST uniquement'); }

$data = json_decode((string) file_get_contents('php://input', false, null, 0, 300000), true);
if (!is_array($data)) { fin(400, 'JSON invalide'); }

$token = (string) ($data['token'] ?? '');
if ($token === '' || !hash_equals(RAPPORT_HASH, hash('sha256', $token))) { fin(403, 'Clé refusée'); }

$to = (string) ($data['to'] ?? '');
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n,;]/', $to)) { fin(400, 'Destinataire invalide'); }

$subject = trim(preg_replace('/[\r\n]+/', ' ', (string) ($data['subject'] ?? 'Rapport Ride Factory')));
$html = (string) ($data['html'] ?? '');
if ($html === '') { fin(400, 'Rapport vide'); }

// shortcut: mail() du serveur, sans DKIM (peut arriver en spam) ; passer par le SMTP de lead.php quand la boîte site@ existe.
$headers = [
    'From: Ride Factory <' . RAPPORT_FROM . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
$ok = @mail($to, '=?UTF-8?B?' . base64_encode(mb_substr($subject, 0, 150)) . '?=', chunk_split(base64_encode($html)),
    implode("\r\n", $headers), '-f' . RAPPORT_FROM);

$ok ? fin(200, 'Envoyé') : fin(500, 'Échec de l’envoi');
