<?php
// EscudoReseñas · administración: resumen y lista de negocios
declare(strict_types=1);
require dirname(__DIR__) . '/inc/lib.php';
require dirname(__DIR__) . '/inc/layout.php';

$u = exigir_admin();

/* Entrar como un negocio (soporte) */
if (isset($_GET['como'])) {
    $nid = (int)$_GET['como'];
    if (valor('SELECT 1 FROM negocios WHERE id = ?', [$nid])) {
        $_SESSION['como_negocio'] = $nid;
        registrar('soporte_entrar', $nid, (int)$u['id']);
        redirigir('/app/');
    }
}
unset($_SESSION['como_negocio']);

cabecera('Administración', 'admin', $u);

$c = [
    'activo' => (int)valor("SELECT COUNT(*) FROM negocios WHERE estado = 'activo'"),
    'prueba' => (int)valor("SELECT COUNT(*) FROM negocios WHERE estado = 'prueba'"),
    'impago' => (int)valor("SELECT COUNT(*) FROM negocios WHERE estado = 'impago'"),
    'stock' => (int)valor("SELECT COUNT(*) FROM puntos WHERE estado = 'stock'"),
];
$mrr = (float)valor("SELECT COALESCE(SUM(CASE WHEN periodicidad = 'anual' THEN cuota / 12 ELSE cuota END), 0) FROM negocios WHERE estado IN ('activo','impago')");
echo '<div class="flex flex-wrap items-end justify-between gap-3"><h1 class="text-2xl font-extrabold">Negocios</h1><a href="/app/admin/negocio.php" class="' . BTN . '">+ Alta de negocio</a></div>'
    . '<div class="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">';
foreach ([[$c['activo'], 'Activos'], [$c['prueba'], 'En prueba'], [$c['impago'], 'Impago'], [number_format($mrr, 2, ',', '.') . ' €', 'Cuotas al mes'], [$c['stock'], 'Códigos en stock']] as [$v, $l]) {
    echo '<div class="bg-white border border-slate-200 rounded-2xl p-3"><b class="block text-2xl">' . e($v) . '</b><span class="text-xs text-mute">' . $l . '</span></div>';
}
echo '</div>';

/* Alertas */
$alertas = [];
foreach (filas("SELECT n.id, n.nombre, COUNT(v.id) AS n FROM negocios n JOIN valoraciones v ON v.negocio_id = n.id AND v.estado IN ('nueva','pendiente') AND v.estrellas < n.umbral AND v.fecha < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 2 DAY) WHERE n.estado IN ('activo','prueba','impago') GROUP BY n.id HAVING n > 0") as $r)
    $alertas[] = e($r['nombre']) . ': ' . (int)$r['n'] . ' valoraciones bajas sin atender desde hace más de 2 días';
foreach (filas("SELECT n.id, n.nombre FROM negocios n WHERE n.estado IN ('activo','prueba') AND n.creado < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 14 DAY) AND NOT EXISTS (SELECT 1 FROM visitas x WHERE x.negocio_id = n.id AND x.fecha > DATE_SUB(UTC_TIMESTAMP(), INTERVAL 14 DAY))") as $r)
    $alertas[] = e($r['nombre']) . ': sin escaneos en 14 días';
foreach (filas("SELECT JSON_UNQUOTE(JSON_EXTRACT(detalle,'$.codigo')) AS c, COUNT(*) AS n FROM registro WHERE accion = 'codigo_inexistente' AND fecha > DATE_SUB(UTC_TIMESTAMP(), INTERVAL 7 DAY) GROUP BY c ORDER BY n DESC LIMIT 5") as $r)
    $alertas[] = 'Código /r/' . e($r['c']) . ' escaneado y no existe (' . (int)$r['n'] . ' veces esta semana)';
foreach (filas("SELECT detalle, fecha FROM registro WHERE accion = 'email_fallido' AND fecha > DATE_SUB(UTC_TIMESTAMP(), INTERVAL 2 DAY) ORDER BY fecha DESC LIMIT 3") as $r)
    $alertas[] = 'Email no enviado: ' . e($r['detalle']);
if ($alertas) echo '<div class="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm"><b>Alertas</b><ul class="mt-1 list-disc pl-5 space-y-0.5">' . implode('', array_map(fn($a) => '<li>' . $a . '</li>', $alertas)) . '</ul></div>';

/* Lista */
$b = limpiar($_GET['b'] ?? '', 80);
$ns = filas("SELECT n.*, (SELECT COUNT(*) FROM puntos p WHERE p.negocio_id = n.id) AS puntos,
    (SELECT COUNT(*) FROM valoraciones v WHERE v.negocio_id = n.id AND v.fecha > DATE_SUB(UTC_TIMESTAMP(), INTERVAL 30 DAY)) AS val30
    FROM negocios n WHERE n.nombre LIKE ? ORDER BY FIELD(n.estado,'impago','prueba','activo','suspendido','baja'), n.nombre", ['%' . $b . '%']);
$chip = ['prueba' => 'bg-blue-100 text-blue-800', 'activo' => 'bg-emerald-100 text-emerald-800', 'impago' => 'bg-amber-100 text-amber-800', 'suspendido' => 'bg-red-100 text-red-800', 'baja' => 'bg-slate-100 text-slate-600'];
echo '<form class="mt-6"><input name="b" value="' . e($b) . '" placeholder="Buscar negocio…" class="' . INP . ' max-w-sm"></form>'
    . '<div class="mt-3 bg-white border border-slate-200 rounded-2xl overflow-x-auto"><table class="w-full text-sm"><thead class="text-left text-mute"><tr>'
    . '<th class="p-3">Negocio</th><th class="p-3">Estado</th><th class="p-3">Plan</th><th class="p-3 text-right">Puntos</th><th class="p-3 text-right">Valoraciones 30 d</th><th class="p-3"></th></tr></thead><tbody>';
foreach ($ns as $n) {
    echo '<tr class="border-t border-slate-100"><td class="p-3"><a class="font-bold hover:text-m" href="/app/admin/negocio.php?id=' . (int)$n['id'] . '">' . e($n['nombre']) . '</a><div class="text-xs text-mute">' . e($n['sector']) . ($n['poblacion'] ? ' · ' . e($n['poblacion']) : '') . ' · modo ' . e($n['modo']) . '</div></td>'
        . '<td class="p-3"><span class="text-xs font-bold rounded-full px-2 py-0.5 ' . $chip[$n['estado']] . '">' . e($n['estado']) . '</span></td>'
        . '<td class="p-3 whitespace-nowrap">' . e(ucfirst($n['plan'])) . ' · ' . e(number_format((float)$n['cuota'], 2, ',', '.')) . ' € ' . ($n['periodicidad'] === 'anual' ? '/año' : '/mes') . '</td>'
        . '<td class="p-3 text-right">' . (int)$n['puntos'] . '</td><td class="p-3 text-right">' . (int)$n['val30'] . '</td>'
        . '<td class="p-3 text-right whitespace-nowrap"><a class="text-m font-bold" href="/app/admin/?como=' . (int)$n['id'] . '">Ver su panel →</a></td></tr>';
}
if (!$ns) echo '<tr><td colspan="6" class="p-6 text-mute">Todavía no hay negocios. Empieza con «Alta de negocio».</td></tr>';
echo '</tbody></table></div>';
pie();
