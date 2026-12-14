<?php
// EscudoReseñas · administración: alta y ficha de un negocio
declare(strict_types=1);
require dirname(__DIR__) . '/inc/lib.php';
require dirname(__DIR__) . '/inc/layout.php';

$u = exigir_admin();
$id = (int)($_GET['id'] ?? 0);
$neg = $id ? fila('SELECT * FROM negocios WHERE id = ?', [$id]) : null;
if ($id && !$neg) redirigir('/app/admin/');

const SECTORES = ['restauracion' => 'Restaurante o bar', 'clinica' => 'Clínica', 'peluqueria' => 'Peluquería', 'estetica' => 'Centro de estética', 'hotel' => 'Hotel', 'comercio' => 'Comercio', 'gimnasio' => 'Gimnasio', 'taller' => 'Taller', 'otro' => 'Otro'];
const AVISO_ESTRICTO_V = '1';
const AVISO_ESTRICTO = 'He sido informado de que, en el modo de configuración elegido, las valoraciones por debajo del umbral no muestran el enlace a Google. Las normas de Google prohíben pedir reseñas de forma selectiva a clientes satisfechos y Google puede retirar reseñas o limitar la ficha si lo detecta. Asumo ese riesgo como titular del negocio.';
const AVISO_ENCARGO_V = '1';
const AVISO_ENCARGO = 'El negocio es responsable del tratamiento de los datos de sus clientes recogidos con EscudoReseñas y encarga a Movida 360 su tratamiento por cuenta suya, conforme al artículo 28 del RGPD, según el contrato de encargo firmado.';

$err = []; $ok = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_ok();
    $acc = (string)($_POST['accion'] ?? '');

    if ($acc === 'guardar') {
        $d = [
            'nombre' => limpiar($_POST['nombre'] ?? '', 120),
            'sector' => array_key_exists($_POST['sector'] ?? '', SECTORES) ? $_POST['sector'] : 'otro',
            'poblacion' => limpiar($_POST['poblacion'] ?? '', 80) ?: null,
            'google_url' => google_ok($_POST['google_url'] ?? ''),
            'umbral' => ($_POST['umbral'] ?? '5') === '4' ? 4 : 5,
            'modo' => ($_POST['modo'] ?? '') === 'estricto' ? 'estricto' : 'flexible',
            'promos_activas' => !empty($_POST['promos_activas']) ? 1 : 0,
            'color' => preg_match('/^#[0-9a-fA-F]{6}$/', (string)($_POST['color'] ?? '')) ? $_POST['color'] : '#c3317d',
            'logo_url' => ($l = trim((string)($_POST['logo_url'] ?? ''))) && preg_match('#^https://#', $l) ? mb_substr($l, 0, 255) : null,
            'plan' => ($_POST['plan'] ?? '') === 'pro' ? 'pro' : 'basico',
            'periodicidad' => ($_POST['periodicidad'] ?? '') === 'anual' ? 'anual' : 'mensual',
            'estado' => in_array($_POST['estado'] ?? '', ['prueba', 'activo', 'impago', 'suspendido', 'baja'], true) ? $_POST['estado'] : 'prueba',
            'proximo_cobro' => preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)($_POST['proximo_cobro'] ?? '')) ? $_POST['proximo_cobro'] : null,
            'notas_admin' => mb_substr(trim((string)($_POST['notas_admin'] ?? '')), 0, 4000) ?: null,
        ];
        $cuota = str_replace(',', '.', (string)($_POST['cuota'] ?? ''));
        $d['cuota'] = is_numeric($cuota) ? round((float)$cuota, 2) : (float)ajuste($d['plan'] === 'pro' ? ($d['periodicidad'] === 'anual' ? 'cuota_pro_anual' : 'cuota_pro_mensual') : ($d['periodicidad'] === 'anual' ? 'cuota_basico_anual' : 'cuota_basico_mensual'), '0');
        $bt = [];
        foreach (['carta' => 'Carta', 'reservar' => 'Reservar', 'cita' => 'Pedir cita', 'tour' => 'Tour 360°', 'instagram' => 'Instagram', 'web' => 'Web'] as $k => $l) {
            $v = trim((string)($_POST['b_' . $k] ?? ''));
            if ($v && preg_match('#^https://#', $v)) $bt[] = ['t' => $l, 'u' => mb_substr($v, 0, 300)];
        }
        $wifi = limpiar($_POST['b_wifi'] ?? '', 80);
        $d['botones'] = json_encode(['enlaces' => $bt, 'wifi' => $wifi], JSON_UNESCAPED_UNICODE);
        if (!$d['nombre']) $err[] = 'Falta el nombre del negocio.';
        if (!$d['google_url']) $err[] = 'El enlace de reseñas tiene que ser de Google y empezar por https://';
        $estricto_nuevo = $d['modo'] === 'estricto' && (!$neg || $neg['modo'] !== 'estricto');
        if ($estricto_nuevo && empty($_POST['acepta_estricto'])) $err[] = 'Para el modo estricto, el dueño tiene que aceptar el aviso.';
        $promo_nueva = $d['promos_activas'] && (!$neg || !$neg['promos_activas']);
        if ($promo_nueva && empty($_POST['acepta_encargo'])) $err[] = 'Para activar promociones hace falta el contrato de encargo del tratamiento.';
        if (!$err) {
            if ($neg) {
                $sets = implode(', ', array_map(fn($k) => "$k = ?", array_keys($d)));
                q("UPDATE negocios SET $sets, impago_desde = IF(? = 'impago', COALESCE(impago_desde, CURDATE()), NULL), baja_fecha = IF(? = 'baja', COALESCE(baja_fecha, UTC_TIMESTAMP()), NULL) WHERE id = ?", array_merge(array_values($d), [$d['estado'], $d['estado'], $id]));
                registrar('negocio_editado', $id, (int)$u['id'], ['estado' => $d['estado'], 'modo' => $d['modo']]);
            } else {
                $base = slug($d['nombre']); $sl = $base; $i = 2;
                while (valor('SELECT 1 FROM negocios WHERE slug = ?', [$sl])) $sl = $base . '-' . $i++;
                $d['slug'] = $sl;
                q('INSERT INTO negocios (' . implode(', ', array_keys($d)) . ') VALUES (' . implode(', ', array_fill(0, count($d), '?')) . ')', array_values($d));
                $id = (int)db()->lastInsertId();
                registrar('negocio_alta', $id, (int)$u['id']);
            }
            if ($estricto_nuevo) q('INSERT INTO aceptaciones (negocio_id, usuario_id, documento, version, texto, ip) VALUES (?, ?, ?, ?, ?, ?)', [$id, $u['id'], 'aviso_estricto', AVISO_ESTRICTO_V, AVISO_ESTRICTO . ' Aceptado por: ' . limpiar($_POST['acepta_quien'] ?? '', 120), ip()]);
            if ($promo_nueva) q('INSERT INTO aceptaciones (negocio_id, usuario_id, documento, version, texto, ip) VALUES (?, ?, ?, ?, ?, ?)', [$id, $u['id'], 'encargo_tratamiento', AVISO_ENCARGO_V, AVISO_ENCARGO, ip()]);
            redirigir('/app/admin/negocio.php?id=' . $id . '&ok=guardado');
        }
    }

    if ($neg && $acc === 'puntos') {
        $tipo = in_array($_POST['tipo'] ?? '', ['pegatina_codigo', 'pegatina_mesa', 'tarjeta_nfc', 'soporte_cliente', 'otro'], true) ? $_POST['tipo'] : 'otro';
        $nombres = array_filter(array_map(fn($x) => limpiar($x, 80), preg_split('/\R/', (string)($_POST['nombres'] ?? ''))));
        foreach (array_slice($nombres, 0, 100) as $nm) q("INSERT INTO puntos (codigo, negocio_id, nombre, tipo, estado, asignado) VALUES (?, ?, ?, ?, 'activo', UTC_TIMESTAMP())", [codigo_nuevo(), $id, $nm, $tipo]);
        redirigir('/app/admin/negocio.php?id=' . $id . '&ok=puntos#puntos');
    }
    if ($neg && $acc === 'asignar') {
        $cod = strtolower(limpiar($_POST['codigo'] ?? '', 12));
        $n = q("UPDATE puntos SET negocio_id = ?, nombre = ?, estado = 'activo', asignado = UTC_TIMESTAMP() WHERE codigo = ? AND estado = 'stock'", [$id, limpiar($_POST['nombre'] ?? '', 80) ?: null, $cod])->rowCount();
        redirigir('/app/admin/negocio.php?id=' . $id . '&ok=' . ($n ? 'asignado' : 'noasignado') . '#puntos');
    }
    if ($neg && $acc === 'punto_estado') {
        $est = in_array($_POST['estado'] ?? '', ['activo', 'pausado', 'retirado'], true) ? $_POST['estado'] : 'activo';
        q('UPDATE puntos SET estado = ? WHERE id = ? AND negocio_id = ?', [$est, (int)$_POST['p'], $id]);
        redirigir('/app/admin/negocio.php?id=' . $id . '#puntos');
    }
    if ($neg && $acc === 'usuario') {
        $em = email_ok($_POST['email'] ?? '');
        $rol = ($_POST['rol'] ?? '') === 'encargado' ? 'encargado' : 'dueno';
        if ($em) {
            q('INSERT INTO usuarios (negocio_id, email, nombre, rol) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE activo = 1, rol = VALUES(rol), nombre = VALUES(nombre)', [$id, $em, limpiar($_POST['nombre'] ?? '', 80) ?: null, $rol]);
            $nu = fila('SELECT * FROM usuarios WHERE email = ? AND negocio_id = ?', [$em, $id]);
            $env = !empty($_POST['enviar']) && $nu ? enviar_acceso($nu) : false;
            redirigir('/app/admin/negocio.php?id=' . $id . '&ok=' . ($env ? 'usuario_enviado' : 'usuario') . '#usuarios');
        }
        redirigir('/app/admin/negocio.php?id=' . $id . '&ok=email_mal#usuarios');
    }
    if ($neg && $acc === 'reenviar') {
        $nu = fila('SELECT * FROM usuarios WHERE id = ? AND negocio_id = ?', [(int)$_POST['uid'], $id]);
        $env = $nu ? enviar_acceso($nu) : false;
        redirigir('/app/admin/negocio.php?id=' . $id . '&ok=' . ($env ? 'usuario_enviado' : 'email_fallo') . '#usuarios');
    }
    if ($neg && $acc === 'quitar_usuario') {
        q('UPDATE usuarios SET activo = 0 WHERE id = ? AND negocio_id = ?', [(int)$_POST['uid'], $id]);
        redirigir('/app/admin/negocio.php?id=' . $id . '#usuarios');
    }
    if ($neg && $acc === 'pago') {
        $imp = str_replace(',', '.', (string)($_POST['importe'] ?? ''));
        if (is_numeric($imp)) {
            q("INSERT INTO pagos (negocio_id, concepto, periodo, importe, estado, pagado, nota) VALUES (?, ?, ?, ?, 'pagado', UTC_TIMESTAMP(), ?)", [$id, in_array($_POST['concepto'] ?? '', ['cuota', 'implantacion', 'material'], true) ? $_POST['concepto'] : 'cuota', preg_match('/^\d{4}-\d{2}$/', (string)($_POST['periodo'] ?? '')) ? $_POST['periodo'] : null, round((float)$imp, 2), limpiar($_POST['nota'] ?? '', 200) ?: null]);
            if (in_array($neg['estado'], ['impago', 'suspendido', 'prueba'], true) && ($_POST['concepto'] ?? '') === 'cuota') q("UPDATE negocios SET estado = 'activo', impago_desde = NULL WHERE id = ?", [$id]);
        }
        redirigir('/app/admin/negocio.php?id=' . $id . '&ok=pago#pagos');
    }
}

$okmsg = ['guardado' => 'Datos guardados.', 'puntos' => 'Puntos creados.', 'asignado' => 'Código asignado.', 'noasignado' => 'Ese código no está en stock.', 'usuario' => 'Usuario guardado.', 'usuario_enviado' => 'Usuario guardado y enlace de acceso enviado.', 'email_mal' => 'Revisa el email.', 'email_fallo' => 'No se pudo enviar el email.', 'pago' => 'Pago registrado.'][$_GET['ok'] ?? ''] ?? '';

$n = $neg ?: ['nombre' => '', 'sector' => 'otro', 'poblacion' => '', 'google_url' => '', 'umbral' => 5, 'modo' => 'flexible', 'promos_activas' => 0, 'color' => '#c3317d', 'logo_url' => '', 'plan' => 'basico', 'periodicidad' => 'mensual', 'cuota' => '', 'estado' => 'prueba', 'proximo_cobro' => '', 'notas_admin' => '', 'botones' => null];
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $err) $n = array_merge($n, array_intersect_key($_POST, $n));
$bot = json_decode((string)($n['botones'] ?? ''), true) ?: ['enlaces' => [], 'wifi' => ''];
$bv = []; foreach ($bot['enlaces'] ?? [] as $b) $bv[$b['t']] = $b['u'];

cabecera($neg ? $neg['nombre'] : 'Alta de negocio', 'admin', $u);
echo '<a href="/app/admin/" class="text-sm text-mute">← Negocios</a><h1 class="mt-1 text-2xl font-extrabold">' . ($neg ? e($neg['nombre']) : 'Alta de negocio') . '</h1>';
if ($neg) echo '<p class="mt-1 text-sm"><a class="text-m font-bold" href="/app/admin/?como=' . $id . '">Ver su panel →</a></p>';
if ($okmsg) echo '<div class="mt-3">' . aviso(e($okmsg), str_starts_with((string)($_GET['ok'] ?? ''), 'no') || str_contains((string)($_GET['ok'] ?? ''), 'mal') || str_contains((string)($_GET['ok'] ?? ''), 'fallo') ? 'error' : 'ok') . '</div>';
if ($err) echo '<div class="mt-3">' . aviso(implode('<br>', array_map('e', $err)), 'error') . '</div>';

$sel = fn($name, $opts, $cur) => '<select name="' . $name . '" class="' . INP . '">' . implode('', array_map(fn($k) => '<option value="' . e($k) . '"' . ((string)$cur === (string)$k ? ' selected' : '') . '>' . e($opts[$k]) . '</option>', array_keys($opts))) . '</select>';
$inp = fn($name, $lab, $val, $extra = '') => '<label class="' . LBL . '">' . $lab . '<input name="' . $name . '" value="' . e($val) . '" class="' . INP . '" ' . $extra . '></label>';

echo '<form method="post" class="mt-5 grid gap-5">' . csrf_campo() . '<input type="hidden" name="accion" value="guardar">'
    . '<section class="bg-white border border-slate-200 rounded-2xl p-5 grid sm:grid-cols-2 gap-4"><h2 class="sm:col-span-2 font-extrabold">1. Negocio</h2>'
    . $inp('nombre', 'Nombre *', $n['nombre'], 'required maxlength="120"')
    . '<label class="' . LBL . '">Sector' . $sel('sector', SECTORES, $n['sector']) . '</label>'
    . $inp('poblacion', 'Población', $n['poblacion'])
    . $inp('google_url', 'Enlace de reseñas de Google *', $n['google_url'], 'required placeholder="https://g.page/r/…/review"')
    . $inp('logo_url', 'URL del logo (https, opcional)', $n['logo_url'])
    . '<label class="' . LBL . '">Color<input type="color" name="color" value="' . e($n['color']) . '" class="mt-1 h-11 w-24 rounded-xl border border-slate-300"></label></section>'

    . '<section class="bg-white border border-slate-200 rounded-2xl p-5 grid sm:grid-cols-2 gap-4"><h2 class="sm:col-span-2 font-extrabold">2. Valoraciones</h2>'
    . '<label class="' . LBL . '">A Google directo con' . $sel('umbral', ['5' => 'Solo 5 ★', '4' => '4 y 5 ★'], $n['umbral']) . '</label>'
    . '<label class="' . LBL . '">Modo con notas bajas' . $sel('modo', ['flexible' => 'Flexible: pide contacto y deja un enlace discreto a Google', 'estricto' => 'Estricto: pide contacto, sin enlace a Google'], $n['modo']) . '</label>'
    . (($neg && $neg['modo'] === 'estricto') ? '' : '<div class="sm:col-span-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm"><b>Si eliges modo estricto</b>, el dueño debe leer y aceptar esto:<p class="mt-1 italic">' . e(AVISO_ESTRICTO) . '</p>'
        . '<label class="mt-2 flex gap-2 items-center"><input type="checkbox" name="acepta_estricto" value="1" class="w-5 h-5"> El dueño lo ha leído y lo acepta</label>'
        . '<label class="mt-2 block">Nombre de quien acepta<input name="acepta_quien" class="' . INP . '"></label></div>')
    . '<label class="sm:col-span-2 flex gap-2 items-center font-bold"><input type="checkbox" name="promos_activas" value="1" class="w-5 h-5"' . ($n['promos_activas'] ? ' checked' : '') . '> Promociones activadas (pide permiso al cliente para enviarle promos)</label>'
    . (($neg && $neg['promos_activas']) ? '' : '<label class="sm:col-span-2 flex gap-2 items-center text-sm"><input type="checkbox" name="acepta_encargo" value="1" class="w-5 h-5"> Contrato de encargo del tratamiento firmado (obligatorio para activar promociones)</label>')
    . '</section>'

    . '<section class="bg-white border border-slate-200 rounded-2xl p-5 grid sm:grid-cols-3 gap-4"><h2 class="sm:col-span-3 font-extrabold">3. Botones de su página (opcional)</h2>';
foreach (['carta' => 'Carta', 'reservar' => 'Reservar', 'cita' => 'Pedir cita', 'tour' => 'Tour 360°', 'instagram' => 'Instagram', 'web' => 'Web'] as $k => $l) echo $inp('b_' . $k, $l . ' (https://…)', $bv[$l] ?? '');
echo $inp('b_wifi', 'Contraseña WiFi', $bot['wifi'] ?? '') . '</section>'

    . '<section class="bg-white border border-slate-200 rounded-2xl p-5 grid sm:grid-cols-3 gap-4"><h2 class="sm:col-span-3 font-extrabold">4. Plan y estado</h2>'
    . '<label class="' . LBL . '">Plan' . $sel('plan', ['basico' => 'Básico', 'pro' => 'Pro'], $n['plan']) . '</label>'
    . '<label class="' . LBL . '">Pago' . $sel('periodicidad', ['mensual' => 'Mensual', 'anual' => 'Anual'], $n['periodicidad']) . '</label>'
    . $inp('cuota', 'Cuota sin IVA (vacío = tarifa)', $n['cuota'] === '' ? '' : str_replace('.', ',', (string)$n['cuota']), 'inputmode="decimal"')
    . '<label class="' . LBL . '">Estado' . $sel('estado', ['prueba' => 'Prueba', 'activo' => 'Activo', 'impago' => 'Impago', 'suspendido' => 'Suspendido', 'baja' => 'Baja'], $n['estado']) . '</label>'
    . $inp('proximo_cobro', 'Próximo cobro', $n['proximo_cobro'] ?? '', 'type="date"')
    . '<label class="' . LBL . ' sm:col-span-3">Notas internas<textarea name="notas_admin" rows="2" class="' . INP . '">' . e($n['notas_admin']) . '</textarea></label></section>'
    . '<div><button class="' . BTN . '">' . ($neg ? 'Guardar cambios' : 'Dar de alta') . '</button></div></form>';

if ($neg) {
    /* Puntos */
    $ps = filas('SELECT p.*, (SELECT COUNT(*) FROM visitas v WHERE v.punto_id = p.id) AS esc FROM puntos p WHERE p.negocio_id = ? ORDER BY p.id', [$id]);
    $lista = implode('|', array_map(fn($p) => $p['codigo'] . ';' . ($p['nombre'] ?? ''), array_filter($ps, fn($p) => $p['estado'] !== 'retirado')));
    echo '<section id="puntos" class="mt-8 bg-white border border-slate-200 rounded-2xl p-5"><div class="flex flex-wrap justify-between gap-3"><h2 class="font-extrabold text-lg">Puntos (pegatinas y tarjetas)</h2>'
        . ($ps ? '<span class="flex flex-wrap gap-2"><a class="' . BTN2 . ' text-sm" target="_blank" href="/app/admin/pegatinas.html?tipo=mesa&neg=' . rawurlencode($neg['nombre']) . '&acc=' . rawurlencode($neg['color']) . '&codes=' . rawurlencode($lista) . '">Imprimir pegatinas de mesa</a>'
            . '<a class="' . BTN2 . ' text-sm" target="_blank" href="/app/admin/pegatinas.html?tipo=cod&codes=' . rawurlencode($lista) . '">Imprimir solo código</a></span>' : '') . '</div>'
        . '<div class="mt-3 overflow-x-auto"><table class="w-full text-sm"><thead class="text-left text-mute"><tr><th class="py-2">Punto</th><th>Enlace (grabar en el NFC)</th><th>Tipo</th><th class="text-right">Escaneos</th><th></th></tr></thead><tbody>';
    foreach ($ps as $p) {
        $link = url('r/' . $p['codigo']);
        echo '<tr class="border-t border-slate-100"><td class="py-2 font-bold">' . e($p['nombre'] ?: '—') . '</td><td><a class="text-m" target="_blank" href="' . e($link) . '">' . e(preg_replace('#^https?://#', '', $link)) . '</a></td><td>' . e(str_replace('_', ' ', $p['tipo'])) . '</td><td class="text-right">' . (int)$p['esc'] . '</td>'
            . '<td class="text-right"><form method="post" class="inline">' . csrf_campo() . '<input type="hidden" name="accion" value="punto_estado"><input type="hidden" name="p" value="' . (int)$p['id'] . '">'
            . '<select name="estado" onchange="this.form.submit()" class="rounded-lg border border-slate-300 px-2 py-1 text-xs">' . implode('', array_map(fn($s) => '<option' . ($p['estado'] === $s ? ' selected' : '') . '>' . $s . '</option>', ['activo', 'pausado', 'retirado'])) . '</select></form></td></tr>';
    }
    if (!$ps) echo '<tr><td colspan="5" class="py-4 text-mute">Sin puntos todavía.</td></tr>';
    echo '</tbody></table></div>'
        . '<div class="mt-5 grid md:grid-cols-2 gap-5"><form method="post" class="space-y-3">' . csrf_campo() . '<input type="hidden" name="accion" value="puntos"><b>Crear puntos nuevos</b>'
        . '<label class="' . LBL . '">Nombres, uno por línea<textarea name="nombres" rows="4" class="' . INP . '" placeholder="Mesa 1&#10;Mesa 2&#10;Recepción&#10;Laura"></textarea></label>'
        . '<label class="' . LBL . '">Tipo' . $sel('tipo', ['pegatina_mesa' => 'Pegatina de diseño', 'pegatina_codigo' => 'Pegatina solo código (sobre su placa)', 'tarjeta_nfc' => 'Tarjeta NFC', 'soporte_cliente' => 'Su placa (chip regrabado)', 'otro' => 'Otro'], 'pegatina_mesa') . '</label>'
        . '<button class="' . BTN . '">Crear</button></form>'
        . '<form method="post" class="space-y-3">' . csrf_campo() . '<input type="hidden" name="accion" value="asignar"><b>Asignar un código del stock</b>'
        . $inp('codigo', 'Código (lo que va después de /r/)', '') . $inp('nombre', 'Nombre del punto', '') . '<button class="' . BTN2 . '">Asignar</button></form></div></section>';

    /* Usuarios */
    $us = filas('SELECT * FROM usuarios WHERE negocio_id = ? AND activo = 1 ORDER BY rol, email', [$id]);
    echo '<section id="usuarios" class="mt-6 bg-white border border-slate-200 rounded-2xl p-5"><h2 class="font-extrabold text-lg">Usuarios con acceso</h2><div class="mt-2 divide-y">';
    foreach ($us as $x) {
        echo '<div class="py-2 flex flex-wrap justify-between gap-2 text-sm"><span><b>' . e($x['email']) . '</b> · ' . ($x['rol'] === 'dueno' ? 'dueño' : 'encargado') . ($x['ultimo_acceso'] ? ' · entró el ' . e(fecha($x['ultimo_acceso'])) : ' · aún no ha entrado') . '</span><span class="flex gap-2">'
            . '<form method="post">' . csrf_campo() . '<input type="hidden" name="accion" value="reenviar"><input type="hidden" name="uid" value="' . (int)$x['id'] . '"><button class="text-m font-bold">Enviar acceso</button></form>'
            . '<form method="post" onsubmit="return confirm(\'¿Quitar el acceso?\')">' . csrf_campo() . '<input type="hidden" name="accion" value="quitar_usuario"><input type="hidden" name="uid" value="' . (int)$x['id'] . '"><button class="text-mute">Quitar</button></form></span></div>';
    }
    if (!$us) echo '<p class="py-2 text-sm text-mute">Sin usuarios: añade al dueño para que reciba los avisos y pueda entrar.</p>';
    echo '</div><form method="post" class="mt-3 grid sm:grid-cols-4 gap-3 items-end">' . csrf_campo() . '<input type="hidden" name="accion" value="usuario">'
        . $inp('email', 'Email', '', 'type="email" required') . $inp('nombre', 'Nombre', '')
        . '<label class="' . LBL . '">Rol' . $sel('rol', ['dueno' => 'Dueño', 'encargado' => 'Encargado'], 'dueno') . '</label>'
        . '<label class="flex gap-2 items-center text-sm"><input type="checkbox" name="enviar" value="1" checked class="w-5 h-5"> Enviarle el acceso</label>'
        . '<div><button class="' . BTN . '">Añadir</button></div></form></section>';

    /* Pagos */
    $pg = filas('SELECT * FROM pagos WHERE negocio_id = ? ORDER BY id DESC LIMIT 24', [$id]);
    echo '<section id="pagos" class="mt-6 bg-white border border-slate-200 rounded-2xl p-5"><h2 class="font-extrabold text-lg">Pagos</h2><div class="mt-2 divide-y text-sm">';
    foreach ($pg as $x) echo '<div class="py-2 flex justify-between gap-2"><span>' . e($x['concepto']) . ($x['periodo'] ? ' · ' . e($x['periodo']) : '') . ($x['nota'] ? ' · ' . e($x['nota']) : '') . '</span><span class="whitespace-nowrap">' . e(number_format((float)$x['importe'], 2, ',', '.')) . ' € · ' . e(fecha($x['pagado'])) . '</span></div>';
    if (!$pg) echo '<p class="py-2 text-mute">Sin pagos registrados.</p>';
    echo '</div><form method="post" class="mt-3 grid sm:grid-cols-5 gap-3 items-end">' . csrf_campo() . '<input type="hidden" name="accion" value="pago">'
        . '<label class="' . LBL . '">Concepto' . $sel('concepto', ['cuota' => 'Cuota', 'implantacion' => 'Implantación', 'material' => 'Material'], 'cuota') . '</label>'
        . $inp('periodo', 'Periodo (AAAA-MM)', gmdate('Y-m')) . $inp('importe', 'Importe sin IVA', '', 'inputmode="decimal" required') . $inp('nota', 'Nota', '')
        . '<div><button class="' . BTN . '">Marcar pagado</button></div></form></section>';
}
pie();
