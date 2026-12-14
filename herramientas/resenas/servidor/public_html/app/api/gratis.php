<?php
// EscudoReseñas · herramienta gratuita: verificar el email del negocio y reenviarle las valoraciones bajas.
// No se guardan las valoraciones: solo se reenvían por email al negocio.
declare(strict_types=1);
require dirname(__DIR__) . '/inc/lib.php';

const HERRAMIENTA = '/herramientas/resenas/';

function limite_ip(string $accion, int $max, int $minutos): bool
{
    $n = (int)valor('SELECT COUNT(*) FROM registro WHERE accion = ? AND fecha > DATE_SUB(UTC_TIMESTAMP(), INTERVAL ? MINUTE) AND detalle LIKE ?',
        [$accion, $minutos, '%"ip":"' . ip() . '"%']);
    return $n >= $max;
}
function clave_gratis(string $email): string { return firma('g|' . $email); }

$acc = (string)($_GET['accion'] ?? '');

/* 1 · El dueño pide verificar su email */
if ($acc === 'verificar' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $d = entrada_json();
    $em = email_ok($d['email'] ?? '');
    $neg = limpiar($d['negocio'] ?? '', 120);
    if (!$em) json_out(['ok' => false, 'error' => 'Revisa el email.'], 400);
    if (limite_ip('gratis_verificar', 6, 60)) json_out(['ok' => false, 'error' => 'Demasiados intentos. Prueba dentro de un rato.'], 429);
    // Aunque ya esté verificado, la clave solo se entrega a través del email (quien no lo controla no la obtiene)
    $t = bin2hex(random_bytes(20));
    q('INSERT INTO gratuitos (email, negocio, token_hash) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE negocio = VALUES(negocio), token_hash = VALUES(token_hash)', [$em, $neg ?: null, hash('sha256', $t)]);
    registrar('gratis_verificar', null, null, ['ip' => ip()]);
    $ok = enviar_email($em, 'Confirma tu email para recibir valoraciones', '<p>Pulsa el botón para confirmar que este email es de <b>' . e($neg ?: 'tu negocio') . '</b>. Las valoraciones bajas que dejen tus clientes te llegarán aquí.</p>'
        . boton_email(url('app/api/gratis.php?accion=confirmar&t=' . $t), 'Confirmar mi email')
        . '<p style="font-size:13px;color:#5b6676">Si no lo has pedido tú, ignora este mensaje.</p>');
    json_out(['ok' => $ok, 'error' => $ok ? null : 'No hemos podido enviar el email. Inténtalo más tarde.']);
}

/* 2 · El dueño pulsa el enlace del email */
if ($acc === 'confirmar') {
    $t = preg_replace('/[^a-f0-9]/', '', (string)($_GET['t'] ?? ''));
    $g = strlen($t) === 40 ? fila('SELECT * FROM gratuitos WHERE token_hash = ?', [hash('sha256', $t)]) : null;
    if (!$g) { header('Location: ' . HERRAMIENTA . '?verificado=0#herramienta', true, 303); exit; }
    q('UPDATE gratuitos SET verificado = COALESCE(verificado, UTC_TIMESTAMP()), token_hash = NULL WHERE id = ?', [$g['id']]);
    header('Location: ' . HERRAMIENTA . '?' . http_build_query(['verificado' => 1, 've' => $g['email'], 'vk' => clave_gratis($g['email'])]) . '#herramienta', true, 303);
    exit;
}

/* 3 · Un cliente envía una valoración baja desde el enlace gratuito */
if ($acc === 'valoracion' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $d = entrada_json();
    $em = email_ok($d['e'] ?? '');
    if (!$em || !hash_equals(clave_gratis($em), (string)($d['k'] ?? ''))) json_out(['ok' => false, 'error' => 'Este enlace no está activo.'], 403);
    $g = fila('SELECT * FROM gratuitos WHERE email = ? AND verificado IS NOT NULL', [$em]);
    if (!$g) json_out(['ok' => false, 'error' => 'Este enlace no está activo.'], 403);
    $s = (int)($d['s'] ?? 0);
    if ($s < 1 || $s > 5) json_out(['ok' => false], 400);
    if (limite_ip('gratis_valoracion', 8, 60)) json_out(['ok' => false, 'error' => 'Demasiados envíos seguidos.'], 429);
    $hoy = gmdate('Y-m-d');
    $n = $g['avisos_dia'] === $hoy ? (int)$g['avisos_hoy'] : 0;
    if ($n >= 30) json_out(['ok' => false, 'error' => 'Hoy no se pueden enviar más valoraciones a este negocio.'], 429);
    q('UPDATE gratuitos SET avisos_hoy = ?, avisos_dia = ? WHERE id = ?', [$n + 1, $hoy, $g['id']]);
    registrar('gratis_valoracion', null, null, ['ip' => ip()]);

    $nom = limpiar($d['n'] ?? '', 120) ?: ($g['negocio'] ?: 'tu negocio');
    $com = mb_substr(trim((string)($d['c'] ?? '')), 0, 2000);
    $cn = limpiar($d['nombre'] ?? '', 80);
    $ct = trim((string)($d['contacto'] ?? ''));
    $cem = email_ok($ct); $ctel = $cem ? null : tel_ok($ct);
    $cuerpo = '<p style="font-size:26px;color:#f5b301;margin:0">' . estrellas($s) . '</p>'
        . '<p>Un cliente de <b>' . e($nom) . '</b> acaba de valorar su experiencia con ' . $s . ' de 5.</p>'
        . ($com ? '<blockquote style="margin:12px 0;padding:12px 14px;background:#f6f7f9;border-radius:10px">' . nl2br(e($com)) . '</blockquote>' : '<p style="color:#5b6676">Sin comentario.</p>')
        . ($cn ? '<p>Nombre: <b>' . e($cn) . '</b></p>' : '')
        . ($cem ? '<p>Email: <a href="mailto:' . e($cem) . '">' . e($cem) . '</a></p>' : '')
        . ($ctel ? '<p>Teléfono: <a href="https://wa.me/' . e($ctel) . '">+' . e($ctel) . ' (WhatsApp)</a></p>' : '')
        . ($cem || $ctel ? '<p style="color:#5b6676">Te ha dejado su contacto para que le escribas sobre esta valoración.</p>' : ($ct ? '<p>Contacto: ' . e($ct) . '</p>' : '<p style="color:#5b6676">No ha dejado contacto.</p>'))
        . '<hr style="border:0;border-top:1px solid #dfe3e9;margin:20px 0"><p style="font-size:13px;color:#5b6676">Lo recibes por usar el generador gratuito de EscudoReseñas. Con un plan tienes bandeja de seguimiento, varios usuarios, informes y promociones: <a href="' . e(url(ltrim(HERRAMIENTA, '/'))) . '#precios">ver planes</a>.</p>';
    $ok = enviar_email($em, 'Valoración de ' . $s . '/5 en ' . $nom, $cuerpo);
    json_out(['ok' => $ok, 'error' => $ok ? null : 'No se ha podido enviar. Inténtalo de nuevo.']);
}

json_out(['ok' => false], 404);
