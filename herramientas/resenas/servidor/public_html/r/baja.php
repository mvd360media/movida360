<?php
// EscudoReseñas · darse de baja de las promociones de un negocio
declare(strict_types=1);
require dirname(__DIR__) . '/app/inc/lib.php';
header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex');
$t = preg_replace('/[^a-f0-9]/', '', (string)($_GET['t'] ?? ''));
$c = strlen($t) === 32 ? fila('SELECT c.*, n.nombre FROM contactos_promo c JOIN negocios n ON n.id = c.negocio_id WHERE c.baja_token = ?', [$t]) : null;
$hecho = false;
if ($c && $_SERVER['REQUEST_METHOD'] === 'POST') {
    q('UPDATE contactos_promo SET baja = COALESCE(baja, UTC_TIMESTAMP()) WHERE id = ?', [$c['id']]);
    registrar('promo_baja', (int)$c['negocio_id']);
    $hecho = true;
}
$txt = !$c ? '<h1>Enlace no válido</h1><p>Puede que ya no exista. Si sigues recibiendo promociones, responde al mensaje y pide la baja.</p>'
    : ($hecho || $c['baja'] ? '<h1>Baja hecha</h1><p>No recibirás más promociones de <b>' . e($c['nombre']) . '</b>.</p>'
    : '<h1>¿Dejar de recibir promociones?</h1><p>De <b>' . e($c['nombre']) . '</b> en ' . e($c['contacto']) . '.</p><form method="post"><button>Darme de baja</button></form>');
echo '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Promociones</title>'
    . '<style>body{margin:0;font-family:system-ui,sans-serif;background:#f6f7f9;color:#18202c;display:grid;place-items:center;min-height:100vh;padding:24px;box-sizing:border-box}div{max-width:420px;background:#fff;border:1px solid #dfe3e9;border-radius:22px;padding:28px;text-align:center}p{color:#5b6676}button{border:0;border-radius:999px;background:#18202c;color:#fff;font:inherit;font-weight:700;padding:13px 24px;cursor:pointer}</style>'
    . '</head><body><div>' . $txt . '</div></body></html>';
