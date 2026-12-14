<?php
// EscudoReseñas · entrada con enlace por email
declare(strict_types=1);
require __DIR__ . '/inc/lib.php';
require __DIR__ . '/inc/layout.php';

$t = (string)($_GET['t'] ?? '');
$a = preg_match('/^[a-f0-9]{48}$/', $t) ? fila('SELECT * FROM accesos WHERE token_hash = ? AND usado IS NULL AND caduca > UTC_TIMESTAMP()', [hash('sha256', $t)]) : null;
if (!$a) {
    cabecera('Enlace caducado');
    echo aviso('Este enlace ya se ha usado o ha caducado. Pide uno nuevo.', 'error') . '<a class="' . BTN . '" href="/app/">Pedir otro enlace</a>';
    pie();
    exit;
}
q('UPDATE accesos SET usado = UTC_TIMESTAMP(), ip = ? WHERE id = ?', [ip(), $a['id']]);
$u = fila('SELECT * FROM usuarios WHERE id = ? AND activo = 1', [$a['usuario_id']]);
if (!$u) redirigir('/app/');
sesion();
session_regenerate_id(true);
$_SESSION['uid'] = (int)$u['id'];
unset($_SESSION['como_negocio']);
q('UPDATE usuarios SET ultimo_acceso = UTC_TIMESTAMP() WHERE id = ?', [$u['id']]);
registrar('entrada', $u['negocio_id'] ? (int)$u['negocio_id'] : null, (int)$u['id']);
redirigir($u['rol'] === 'admin' ? '/app/admin/' : '/app/');
