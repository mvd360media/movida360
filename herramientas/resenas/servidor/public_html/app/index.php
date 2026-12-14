<?php
// EscudoReseñas · panel del negocio (y pantalla de entrada para todos)
declare(strict_types=1);
require __DIR__ . '/inc/lib.php';
require __DIR__ . '/inc/layout.php';

sesion();
$u = usuario();

/* ---------------- entrada por email ---------------- */
if (!$u) {
    $msg = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        csrf_ok();
        asegurar_admin();
        $em = email_ok($_POST['email'] ?? '');
        if ($em) {
            foreach (filas('SELECT * FROM usuarios WHERE email = ? AND activo = 1', [$em]) as $x) {
                $rec = (int)valor('SELECT COUNT(*) FROM accesos WHERE usuario_id = ? AND caduca > DATE_SUB(UTC_TIMESTAMP(), INTERVAL 30 MINUTE)', [$x['id']]);
                if ($rec < 5) enviar_acceso($x);
                break; // un enlace por petición
            }
        }
        $msg = aviso('Si ese email tiene acceso, te acabamos de enviar un enlace para entrar. Revisa también la carpeta de spam.');
    }
    cabecera('Entrar');
    echo '<div class="max-w-md mx-auto mt-10 bg-white border border-slate-200 rounded-3xl p-7">'
        . '<h1 class="text-2xl font-extrabold">Entra en tu panel</h1>'
        . '<p class="mt-1 text-mute">Sin contraseñas: escribe tu email y te enviamos un enlace de acceso.</p>' . $msg
        . '<form method="post" class="mt-5 space-y-4">' . csrf_campo()
        . '<label class="' . LBL . '">Tu email<input name="email" type="email" required autocomplete="email" class="' . INP . '"></label>'
        . '<button class="' . BTN . ' w-full">Enviarme el enlace</button></form></div>';
    pie();
    exit;
}
if ($u['rol'] === 'admin' && empty($_SESSION['como_negocio'])) redirigir('/app/admin/');
$u = exigir_negocio();
$nid = (int)$u['negocio_id'];
$neg = fila('SELECT * FROM negocios WHERE id = ?', [$nid]);
if (!$neg) { unset($_SESSION['como_negocio']); redirigir('/app/'); }

/* ---------------- acciones ---------------- */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_ok();
    $vid = (int)($_POST['v'] ?? 0);
    $est = (string)($_POST['estado'] ?? '');
    if ($vid && in_array($est, ['pendiente', 'contactada', 'resuelta', 'archivada'], true)) {
        q('UPDATE valoraciones SET estado = ?, atendida_por = ? WHERE id = ? AND negocio_id = ?', [$est, $u['id'], $vid, $nid]);
    }
    if ($vid && isset($_POST['nota'])) {
        q('UPDATE valoraciones SET nota_interna = ?, atendida_por = ? WHERE id = ? AND negocio_id = ?', [mb_substr(trim((string)$_POST['nota']), 0, 2000), $u['id'], $vid, $nid]);
    }
    redirigir('/app/?' . http_build_query(['f' => $_GET['f'] ?? 'pendientes']) . '#v' . $vid);
}

/* ---------------- exportar promos ---------------- */
if (($_GET['ver'] ?? '') === 'promos' && isset($_GET['csv'])) {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="promociones-' . slug($neg['nombre']) . '.csv"');
    $o = fopen('php://output', 'w');
    fwrite($o, "\xEF\xBB\xBF");
    fputcsv($o, ['medio', 'contacto', 'alta'], ';');
    foreach (filas('SELECT medio, contacto, alta FROM contactos_promo WHERE negocio_id = ? AND baja IS NULL ORDER BY alta DESC', [$nid]) as $r) fputcsv($o, [$r['medio'], $r['contacto'], fecha($r['alta'])], ';');
    exit;
}

cabecera($neg['nombre'], 'negocio', $u);

if (!empty($u['soporte'])) echo aviso('Estás viendo el panel de <b>' . e($neg['nombre']) . '</b> como soporte. Queda registrado.', 'info');
if ($neg['estado'] === 'impago') echo aviso('Tienes un pago pendiente. Tu servicio sigue activo unos días; ponte en contacto con Movida 360.', 'info');

/* KPIs del mes */
$desde = gmdate('Y-m-01 00:00:00');
$k = [
    'escaneos' => (int)valor('SELECT COUNT(*) FROM visitas WHERE negocio_id = ? AND fecha >= ?', [$nid, $desde]),
    'valoraciones' => (int)valor('SELECT COUNT(*) FROM valoraciones WHERE negocio_id = ? AND fecha >= ?', [$nid, $desde]),
    'media' => valor('SELECT ROUND(AVG(estrellas),1) FROM valoraciones WHERE negocio_id = ? AND fecha >= ?', [$nid, $desde]),
    'google' => (int)valor('SELECT COUNT(*) FROM valoraciones WHERE negocio_id = ? AND fecha >= ? AND fue_a_google = 1', [$nid, $desde]),
    'pendientes' => (int)valor("SELECT COUNT(*) FROM valoraciones WHERE negocio_id = ? AND estado IN ('nueva','pendiente') AND estrellas < ?", [$nid, $neg['umbral']]),
];
echo '<h1 class="text-2xl font-extrabold">' . e($neg['nombre']) . '</h1><p class="text-mute text-sm">Este mes</p>'
    . '<div class="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-3">';
foreach ([['escaneos', 'Escaneos'], ['valoraciones', 'Valoraciones'], ['media', 'Nota media'], ['google', 'Fueron a Google'], ['pendientes', 'Pendientes']] as [$key, $lab]) {
    $val = $key === 'media' ? ($k['media'] !== null ? str_replace('.', ',', (string)$k['media']) . ' ★' : '—') : $k[$key];
    echo '<div class="bg-white border border-slate-200 rounded-2xl p-3"><b class="block text-2xl">' . e($val) . '</b><span class="text-xs text-mute">' . $lab . '</span></div>';
}
echo '</div>';

/* ---------------- promociones ---------------- */
if (($_GET['ver'] ?? '') === 'promos') {
    $cs = filas('SELECT * FROM contactos_promo WHERE negocio_id = ? AND baja IS NULL ORDER BY alta DESC LIMIT 500', [$nid]);
    echo '<section class="mt-8"><div class="flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-xl font-extrabold">Clientes que aceptan promociones</h2>'
        . '<p class="text-sm text-mute">' . count($cs) . ' contactos con permiso. ' . ($neg['promos_activas'] ? '' : 'Las promociones no están activadas en tu plan.') . '</p></div>'
        . ($cs ? '<a class="' . BTN2 . '" href="/app/?ver=promos&csv=1">Descargar CSV</a>' : '') . '</div>'
        . '<p class="mt-2 text-sm text-mute">El envío de promociones con plantillas llega en la próxima versión del panel.</p>'
        . '<div class="mt-4 bg-white border border-slate-200 rounded-2xl divide-y">';
    foreach ($cs as $c) echo '<div class="px-4 py-2.5 flex justify-between gap-3 text-sm"><span>' . ($c['medio'] === 'whatsapp' ? 'WhatsApp' : 'Email') . ' · <b>' . e($c['contacto']) . '</b></span><span class="text-mute">' . e(fecha($c['alta'])) . '</span></div>';
    if (!$cs) echo '<p class="px-4 py-6 text-sm text-mute">Todavía no hay contactos.</p>';
    echo '</div></section>';
    pie();
    exit;
}

/* ---------------- bandeja ---------------- */
$f = (string)($_GET['f'] ?? 'pendientes');
$filtros = ['pendientes' => 'Pendientes', 'contactada' => 'Contactadas', 'resuelta' => 'Resueltas', 'todas' => 'Todas'];
if (!isset($filtros[$f])) $f = 'pendientes';
$w = ['v.negocio_id = ?']; $p = [$nid];
if ($f === 'pendientes') { $w[] = "v.estado IN ('nueva','pendiente') AND v.estrellas < ?"; $p[] = $neg['umbral']; }
elseif ($f !== 'todas') { $w[] = 'v.estado = ?'; $p[] = $f; }
$vs = filas('SELECT v.*, pt.nombre AS punto FROM valoraciones v LEFT JOIN puntos pt ON pt.id = v.punto_id WHERE ' . implode(' AND ', $w) . ' ORDER BY v.fecha DESC LIMIT 200', $p);

echo '<section class="mt-8"><div class="flex flex-wrap gap-2">';
foreach ($filtros as $key => $lab) echo '<a href="/app/?f=' . $key . '" class="px-4 py-1.5 rounded-full text-sm font-bold border ' . ($f === $key ? 'bg-ink text-white border-ink' : 'bg-white border-slate-300') . '">' . $lab . '</a>';
echo '</div><div class="mt-4 grid md:grid-cols-2 gap-4">';
if (!$vs) echo '<p class="text-mute text-sm">' . ($f === 'pendientes' ? 'Todo al día: no hay valoraciones pendientes.' : 'No hay valoraciones en esta vista.') . '</p>';
foreach ($vs as $v) {
    $contacto = '';
    $txt = 'Hola, somos ' . $neg['nombre'] . '. Gracias por tu valoración. Sentimos que tu experiencia no fuera perfecta y nos gustaría solucionarlo. ¿Nos cuentas un poco más?';
    if ($v['whatsapp']) $contacto .= '<a class="' . BTN . ' !py-2 text-sm" target="_blank" rel="noopener" href="https://wa.me/' . e($v['whatsapp']) . '?text=' . rawurlencode($txt) . '">WhatsApp</a>';
    if ($v['email']) $contacto .= '<a class="' . BTN2 . ' text-sm" href="mailto:' . e($v['email']) . '?subject=' . rawurlencode('Tu valoración de ' . $neg['nombre']) . '&body=' . rawurlencode($txt) . '">Email</a>';
    $pedir = '';
    if ($v['estado'] === 'resuelta' && ($v['whatsapp'] || $v['email'])) {
        $t2 = 'Gracias de nuevo por darnos la oportunidad de mejorar. Si te apetece contar tu experiencia, nos ayudaría mucho tu opinión en Google: ' . $neg['google_url'];
        $pedir = $v['whatsapp'] ? '<a class="' . BTN2 . ' text-sm" target="_blank" rel="noopener" href="https://wa.me/' . e($v['whatsapp']) . '?text=' . rawurlencode($t2) . '">Pedir reseña</a>'
            : '<a class="' . BTN2 . ' text-sm" href="mailto:' . e($v['email']) . '?subject=' . rawurlencode('Gracias de parte de ' . $neg['nombre']) . '&body=' . rawurlencode($t2) . '">Pedir reseña</a>';
    }
    $chip = ['nueva' => 'bg-amber-100 text-amber-800', 'pendiente' => 'bg-amber-100 text-amber-800', 'contactada' => 'bg-blue-100 text-blue-800', 'resuelta' => 'bg-emerald-100 text-emerald-800', 'archivada' => 'bg-slate-100 text-slate-600'][$v['estado']];
    echo '<article id="v' . (int)$v['id'] . '" class="bg-white border border-slate-200 rounded-2xl p-4">'
        . '<div class="flex justify-between gap-3"><b class="text-star text-lg">' . estrellas((int)$v['estrellas']) . '</b><span class="text-xs font-bold rounded-full px-2 py-0.5 h-fit ' . $chip . '">' . e($v['estado']) . '</span></div>'
        . '<p class="text-xs text-mute">' . e(fecha($v['fecha'])) . ($v['punto'] ? ' · ' . e($v['punto']) : '') . ($v['fue_a_google'] ? ' · fue a Google' : '') . '</p>'
        . ($v['comentario'] ? '<p class="mt-2">«' . e($v['comentario']) . '»</p>' : '<p class="mt-2 text-sm text-mute">Sin comentario</p>')
        . (($v['whatsapp'] || $v['email']) ? '<p class="mt-2 text-sm"><b>Contacto:</b> ' . e(trim(($v['whatsapp'] ? '+' . $v['whatsapp'] : '') . ' ' . ($v['email'] ?? ''))) . '</p>' : '')
        . '<div class="mt-3 flex flex-wrap gap-2">' . $contacto . $pedir . '</div>'
        . '<form method="post" action="/app/?f=' . e($f) . '" class="mt-3 flex flex-wrap gap-2">' . csrf_campo() . '<input type="hidden" name="v" value="' . (int)$v['id'] . '">';
    foreach (['contactada' => 'Contactada', 'resuelta' => 'Resuelta', 'archivada' => 'Archivar'] as $es => $l) {
        if ($v['estado'] !== $es) echo '<button name="estado" value="' . $es . '" class="text-sm font-bold rounded-full border border-slate-300 px-3 py-1.5 hover:border-ink">' . $l . '</button>';
    }
    echo '</form><form method="post" action="/app/?f=' . e($f) . '" class="mt-2 flex gap-2">' . csrf_campo() . '<input type="hidden" name="v" value="' . (int)$v['id'] . '">'
        . '<input name="nota" value="' . e($v['nota_interna']) . '" placeholder="Nota interna" class="flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-sm"><button class="text-sm font-bold text-m">Guardar</button></form></article>';
}
echo '</div></section>';
pie();
