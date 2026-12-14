<?php
// EscudoReseñas · cabecera y pie de los paneles
declare(strict_types=1);

function cabecera(string $titulo, string $zona = '', ?array $u = null): void
{
    header('Content-Type: text/html; charset=utf-8');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: same-origin');
    $nav = '';
    if ($u && $zona === 'admin') {
        $nav = '<a href="/app/admin/" class="hover:text-m">Negocios</a><a href="/app/admin/negocio.php" class="hover:text-m">+ Alta</a><a href="/app/admin/pegatinas.html" class="hover:text-m">Pegatinas</a><a href="/app/salir.php" class="hover:text-m">Salir</a>';
    } elseif ($u && $zona === 'negocio') {
        $nav = (!empty($u['soporte']) ? '<a href="/app/admin/" class="text-m font-extrabold">← Volver al admin</a>' : '')
            . '<a href="/app/" class="hover:text-m">Bandeja</a><a href="/app/?ver=promos" class="hover:text-m">Promos</a><a href="/app/salir.php" class="hover:text-m">Salir</a>';
    }
    echo '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<meta name="robots" content="noindex,nofollow"><title>' . e($titulo) . ' · EscudoReseñas</title>'
        . '<script src="https://cdn.tailwindcss.com/3.4.17"></script>'
        . '<script>tailwind.config={theme:{extend:{colors:{m:"#c3317d",m2:"#a8286a",ink:"#18202c",paper:"#f6f7f9",mute:"#5b6676",star:"#f5b301"}}}}</script>'
        . '<style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}input,select,textarea{font-size:16px}</style>'
        . '</head><body class="bg-paper text-ink min-h-screen">'
        . '<header class="bg-white border-b border-slate-200"><div class="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">'
        . '<a href="/app/" class="font-extrabold">Escudo<span class="text-m">Reseñas</span>' . ($zona === 'admin' ? ' <span class="text-xs font-bold text-mute">admin</span>' : '') . '</a>'
        . '<nav class="flex flex-wrap gap-4 text-sm font-semibold text-mute">' . $nav . '</nav></div></header>'
        . '<main class="max-w-5xl mx-auto px-4 py-6">';
}

function pie(): void
{
    echo '</main><footer class="max-w-5xl mx-auto px-4 py-8 text-xs text-mute">EscudoReseñas · Movida 360</footer></body></html>';
}

function aviso(string $txt, string $tipo = 'ok'): string
{
    $c = $tipo === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : ($tipo === 'error' ? 'bg-red-50 border-red-200 text-red-900' : 'bg-amber-50 border-amber-200 text-amber-900');
    return '<div class="mb-4 rounded-xl border px-4 py-3 text-sm ' . $c . '">' . $txt . '</div>';
}

const BTN = 'inline-flex items-center justify-center rounded-full bg-m hover:bg-m2 text-white font-bold px-5 py-2.5';
const BTN2 = 'inline-flex items-center justify-center rounded-full border border-slate-300 hover:border-ink font-bold px-4 py-2 bg-white';
const INP = 'mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white focus:border-m focus:outline-none';
const LBL = 'block text-sm font-bold text-mute';
