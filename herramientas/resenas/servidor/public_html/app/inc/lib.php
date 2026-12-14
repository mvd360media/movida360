<?php
// EscudoReseñas · funciones comunes (no accesible desde la web: ver .htaccess)
declare(strict_types=1);

const ER_VERSION = '0.1.0';
date_default_timezone_set('Europe/Madrid');
mb_internal_encoding('UTF-8');

/* ------------------------------------------------------------ configuración */
function cfg(?string $k = null)
{
    static $c = null;
    if ($c === null) {
        $dir = __DIR__;
        for ($i = 0; $i < 6; $i++) {
            $dir = dirname($dir);
            if (is_file($dir . '/resenas-config.php')) { $c = require $dir . '/resenas-config.php'; break; }
        }
        if (!is_array($c)) { http_response_code(500); exit('Falta resenas-config.php'); }
    }
    return $k === null ? $c : ($c[$k] ?? null);
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo) return $pdo;
    $d = cfg('db');
    $pdo = new PDO(
        'mysql:host=' . $d['host'] . ';dbname=' . $d['nombre'] . ';charset=' . ($d['charset'] ?? 'utf8mb4'),
        $d['usuario'], $d['clave'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]
    );
    $pdo->exec("SET time_zone = '+00:00'");
    migrar($pdo);
    return $pdo;
}

function q(string $sql, array $p = []): PDOStatement { $s = db()->prepare($sql); $s->execute($p); return $s; }
function fila(string $sql, array $p = []): ?array { $r = q($sql, $p)->fetch(); return $r ?: null; }
function filas(string $sql, array $p = []): array { return q($sql, $p)->fetchAll(); }
function valor(string $sql, array $p = []) { $r = q($sql, $p)->fetchColumn(); return $r === false ? null : $r; }

/* Cambios de esquema posteriores a schema.sql: idempotentes */
function migrar(PDO $pdo): void
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS gratuitos (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(190) NOT NULL UNIQUE,
        negocio VARCHAR(120) NULL,
        verificado DATETIME NULL,
        token_hash CHAR(64) NULL,
        avisos_hoy SMALLINT UNSIGNED NOT NULL DEFAULT 0,
        avisos_dia DATE NULL,
        creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $pdo->exec("INSERT IGNORE INTO ajustes (clave, valor) VALUES ('cuota_basico_anual','190'),('cuota_pro_anual','290')");
    $pdo->exec("DELETE FROM ajustes WHERE clave = 'cuota_anual_mes'");
}

function ajuste(string $k, ?string $def = null): ?string
{
    $v = valor('SELECT valor FROM ajustes WHERE clave = ?', [$k]);
    return $v === null ? $def : (string)$v;
}

/* Secreto para firmas: se genera la primera vez y se guarda en la base de datos */
function secreto(): string
{
    $s = ajuste('secreto');
    if (!$s) { $s = bin2hex(random_bytes(32)); q('INSERT IGNORE INTO ajustes (clave, valor) VALUES (?, ?)', ['secreto', $s]); $s = ajuste('secreto'); }
    return $s;
}
function firma(string $txt): string { return substr(hash_hmac('sha256', $txt, secreto()), 0, 24); }

/* ------------------------------------------------------------ utilidades */
function e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function url(string $path = ''): string { return rtrim((string)cfg('url_base'), '/') . '/' . ltrim($path, '/'); }
function redirigir(string $to): void { header('Location: ' . $to, true, 303); exit; }
function json_out($data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}
function entrada_json(): array { $d = json_decode((string)file_get_contents('php://input'), true); return is_array($d) ? $d : []; }
function ip(): string { return substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45); }
function limpiar(?string $s, int $max = 200): string { return mb_substr(trim(preg_replace('/\s+/u', ' ', (string)$s)), 0, $max); }
function email_ok(?string $s): ?string { $s = trim((string)$s); return filter_var($s, FILTER_VALIDATE_EMAIL) && mb_strlen($s) <= 190 ? mb_strtolower($s) : null; }
function tel_ok(?string $s): ?string { $d = preg_replace('/\D+/', '', (string)$s); if (strlen($d) === 9) $d = '34' . $d; return strlen($d) >= 9 && strlen($d) <= 15 ? $d : null; }
function google_ok(?string $u): ?string
{
    $u = trim((string)$u);
    if (!preg_match('#^https://#i', $u)) return null;
    $h = strtolower((string)parse_url($u, PHP_URL_HOST));
    foreach (['g.page', 'google.com', 'google.es', 'maps.app.goo.gl', 'goo.gl', 'g.co'] as $ok) {
        if ($h === $ok || str_ends_with($h, '.' . $ok)) return mb_substr($u, 0, 500);
    }
    return null;
}
function codigo_nuevo(): string
{
    $abc = 'abcdefghjkmnpqrstuvwxyz23456789';
    do {
        $c = '';
        for ($i = 0; $i < 5; $i++) $c .= $abc[random_int(0, strlen($abc) - 1)];
    } while (valor('SELECT 1 FROM puntos WHERE codigo = ?', [$c]));
    return $c;
}
function slug(string $s): string
{
    $s = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $s) ?: $s;
    $s = trim(preg_replace('/[^a-z0-9]+/', '-', strtolower($s)), '-');
    return substr($s ?: 'negocio', 0, 50);
}
function estrellas(int $n): string { return str_repeat('★', $n) . str_repeat('☆', 5 - $n); }
function fecha(?string $utc): string
{
    if (!$utc) return '';
    $d = new DateTime($utc, new DateTimeZone('UTC'));
    $d->setTimezone(new DateTimeZone('Europe/Madrid'));
    return $d->format('d/m/Y H:i');
}
function registrar(string $accion, ?int $negocio = null, ?int $usuario = null, array $detalle = []): void
{
    q('INSERT INTO registro (negocio_id, usuario_id, accion, detalle) VALUES (?, ?, ?, ?)', [$negocio, $usuario, $accion, $detalle ? json_encode($detalle, JSON_UNESCAPED_UNICODE) : null]);
}

/* ------------------------------------------------------------ email */
function enviar_email(string $para, string $asunto, string $html): bool
{
    $desde = cfg('email_desde') ?: 'no-responder@movida360.eu';
    $cab = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: =?UTF-8?B?' . base64_encode('EscudoReseñas') . '?= <' . $desde . '>',
        'Reply-To: ' . $desde,
        'X-Mailer: EscudoResenas/' . ER_VERSION,
    ];
    $ok = @mail($para, '=?UTF-8?B?' . base64_encode($asunto) . '?=', plantilla_email($asunto, $html), implode("\r\n", $cab), '-f' . $desde);
    if (!$ok) registrar('email_fallido', null, null, ['para' => $para, 'asunto' => $asunto]);
    return $ok;
}
function plantilla_email(string $titulo, string $cuerpo): string
{
    return '<!doctype html><html><body style="margin:0;background:#f6f7f9;font-family:Arial,Helvetica,sans-serif;color:#18202c">'
        . '<div style="max-width:560px;margin:0 auto;padding:24px">'
        . '<p style="font-weight:800;font-size:18px;margin:0 0 16px">Escudo<span style="color:#c3317d">Reseñas</span></p>'
        . '<div style="background:#fff;border:1px solid #dfe3e9;border-radius:14px;padding:22px">'
        . '<h1 style="font-size:20px;margin:0 0 12px">' . e($titulo) . '</h1>' . $cuerpo . '</div>'
        . '<p style="font-size:12px;color:#5b6676;margin-top:16px">EscudoReseñas es un servicio de Movida 360 · movida360.eu</p>'
        . '</div></body></html>';
}
function boton_email(string $href, string $txt): string
{
    return '<p style="margin:20px 0"><a href="' . e($href) . '" style="background:#c3317d;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px;display:inline-block">' . e($txt) . '</a></p>';
}

/* ------------------------------------------------------------ sesión y acceso */
function sesion(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    session_name('er_sesion');
    session_set_cookie_params(['lifetime' => 60 * 60 * 24 * 30, 'path' => '/app/', 'secure' => !empty($_SERVER['HTTPS']), 'httponly' => true, 'samesite' => 'Lax']);
    session_start();
}
function csrf(): string { sesion(); if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16)); return $_SESSION['csrf']; }
function csrf_campo(): string { return '<input type="hidden" name="csrf" value="' . e(csrf()) . '">'; }
function csrf_ok(): void { sesion(); if (!hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? ''))) { http_response_code(400); exit('Formulario caducado. Vuelve atrás y recarga la página.'); } }

function usuario(): ?array
{
    sesion();
    if (empty($_SESSION['uid'])) return null;
    static $u = false;
    if ($u === false) $u = fila('SELECT * FROM usuarios WHERE id = ? AND activo = 1', [$_SESSION['uid']]);
    return $u ?: null;
}
function exigir_admin(): array
{
    $u = usuario();
    if (!$u || $u['rol'] !== 'admin') redirigir('/app/?entrar=admin');
    return $u;
}
function exigir_negocio(): array
{
    $u = usuario();
    if (!$u) redirigir('/app/');
    if ($u['rol'] === 'admin') {
        $nid = (int)($_SESSION['como_negocio'] ?? 0);
        if (!$nid) redirigir('/app/admin/');
        $u['negocio_id'] = $nid; $u['soporte'] = true;
    }
    return $u;
}

/* El email de administración del config se convierte en usuario admin la primera vez */
function asegurar_admin(): void
{
    $em = email_ok(cfg('email_admin'));
    if ($em && !valor("SELECT 1 FROM usuarios WHERE email = ? AND rol = 'admin'", [$em])) {
        q("INSERT INTO usuarios (negocio_id, email, nombre, rol) VALUES (NULL, ?, 'Administración', 'admin')", [$em]);
    }
}

function enviar_acceso(array $u): bool
{
    $t = bin2hex(random_bytes(24));
    q('INSERT INTO accesos (usuario_id, token_hash, caduca) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 30 MINUTE))', [$u['id'], hash('sha256', $t)]);
    $link = url('app/entrar.php?t=' . $t);
    $nombre = $u['negocio_id'] ? (string)valor('SELECT nombre FROM negocios WHERE id = ?', [$u['negocio_id']]) : 'Administración';
    return enviar_email($u['email'], 'Tu enlace para entrar en EscudoReseñas',
        '<p>Hola' . ($u['nombre'] ? ' ' . e($u['nombre']) : '') . ', pulsa el botón para entrar en el panel de <b>' . e($nombre) . '</b>.</p>'
        . boton_email($link, 'Entrar en mi panel')
        . '<p style="font-size:13px;color:#5b6676">El enlace caduca en 30 minutos y solo funciona una vez. Si no lo has pedido tú, ignora este email.</p>');
}
