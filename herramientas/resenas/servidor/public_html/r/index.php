<?php
// EscudoReseñas · página que ve el cliente al escanear el QR o acercar el móvil al NFC
declare(strict_types=1);
require dirname(__DIR__) . '/app/inc/lib.php';

header('Content-Type: text/html; charset=utf-8');
header('Referrer-Policy: no-referrer');
header('X-Robots-Tag: noindex, nofollow');

$cod = strtolower(preg_replace('/[^A-Za-z0-9-]/', '', (string)($_GET['c'] ?? '')));
$p = $cod ? fila('SELECT * FROM puntos WHERE codigo = ?', [$cod]) : null;
$neg = $p && $p['negocio_id'] ? fila('SELECT * FROM negocios WHERE id = ?', [$p['negocio_id']]) : null;

function pagina_simple(string $titulo, string $texto, int $code = 200): void
{
    http_response_code($code);
    echo '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>' . e($titulo) . '</title>'
        . '<style>body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f6f7f9;color:#18202c;display:grid;place-items:center;min-height:100vh;padding:24px;box-sizing:border-box}div{max-width:420px;background:#fff;border:1px solid #dfe3e9;border-radius:22px;padding:28px;text-align:center}h1{font-size:22px;margin:0 0 8px}p{color:#5b6676;line-height:1.5}</style>'
        . '</head><body><div><h1>' . e($titulo) . '</h1><p>' . $texto . '</p></div></body></html>';
    exit;
}

/* ---------------- API: guardar valoración, contacto, ir a Google ---------------- */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!$p || !$neg || $p['estado'] !== 'activo') json_out(['ok' => false], 404);
    $d = entrada_json();
    $acc = (string)($d['accion'] ?? '');

    if ($acc === 'valorar') {
        $s = (int)($d['estrellas'] ?? 0);
        if ($s < 1 || $s > 5) json_out(['ok' => false], 400);
        // Freno sencillo ante abusos: como mucho 40 valoraciones por minuto en un negocio
        if ((int)valor('SELECT COUNT(*) FROM valoraciones WHERE negocio_id = ? AND fecha > DATE_SUB(UTC_TIMESTAMP(), INTERVAL 1 MINUTE)', [$neg['id']]) > 40) json_out(['ok' => false], 429);
        q('INSERT INTO valoraciones (negocio_id, punto_id, estrellas, modo, estado, fecha) VALUES (?, ?, ?, ?, ?, UTC_TIMESTAMP())',
            [$neg['id'], $p['id'], $s, $neg['modo'], $s >= (int)$neg['umbral'] ? 'archivada' : 'nueva']);
        $id = (int)db()->lastInsertId();
        json_out(['ok' => true, 'v' => $id, 'k' => firma('v' . $id)]);
    }

    $id = (int)($d['v'] ?? 0);
    if (!$id || !hash_equals(firma('v' . $id), (string)($d['k'] ?? ''))) json_out(['ok' => false], 403);
    $v = fila('SELECT * FROM valoraciones WHERE id = ? AND negocio_id = ?', [$id, $neg['id']]);
    if (!$v) json_out(['ok' => false], 404);

    if ($acc === 'google') {
        q('UPDATE valoraciones SET fue_a_google = 1 WHERE id = ?', [$id]);
        json_out(['ok' => true]);
    }

    if ($acc === 'contacto') {
        $com = mb_substr(trim((string)($d['comentario'] ?? '')), 0, 2000);
        $nom = limpiar($d['nombre'] ?? '', 80);
        $c = trim((string)($d['contacto'] ?? ''));
        $em = email_ok($c);
        $wa = $em ? null : tel_ok($c);
        if ($c !== '' && !$em && !$wa) json_out(['ok' => false, 'error' => 'Revisa tu email o teléfono.'], 400);
        if ($v['comentario'] !== null || $v['email'] !== null || $v['whatsapp'] !== null) json_out(['ok' => true]); // ya enviado
        $bajo = (int)$v['estrellas'] < (int)$neg['umbral'];
        q('UPDATE valoraciones SET comentario = ?, email = ?, whatsapp = ?, estado = ? WHERE id = ?',
            [$com !== '' ? ($nom ? $nom . ': ' : '') . $com : ($nom ?: null), $em, $wa, $bajo ? 'nueva' : $v['estado'], $id]);

        $promo = false;
        if (!empty($d['promo']) && $neg['promos_activas'] && ($em || $wa)) {
            $texto = 'Quiero recibir promociones de ' . $neg['nombre'] . ' por ' . ($em ? 'email' : 'WhatsApp') . '. Puedo darme de baja cuando quiera.';
            q('INSERT INTO contactos_promo (negocio_id, medio, contacto, nombre, texto_aceptado, punto_id, valoracion_id, ip, baja_token) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
               ON DUPLICATE KEY UPDATE baja = NULL, texto_aceptado = VALUES(texto_aceptado), alta = UTC_TIMESTAMP()',
                [$neg['id'], $em ? 'email' : 'whatsapp', $em ?: $wa, $nom ?: null, $texto, $p['id'], $id, ip(), bin2hex(random_bytes(16))]);
            $promo = true;
        }

        if ($bajo) {
            $pan = url('app/');
            $cuerpo = '<p style="font-size:26px;color:#f5b301;margin:0">' . estrellas((int)$v['estrellas']) . '</p>'
                . '<p><b>' . e($neg['nombre']) . '</b>' . ($p['nombre'] ? ' · ' . e($p['nombre']) : '') . '</p>'
                . ($com ? '<blockquote style="margin:12px 0;padding:12px 14px;background:#f6f7f9;border-radius:10px">' . nl2br(e($com)) . '</blockquote>' : '<p style="color:#5b6676">Sin comentario.</p>')
                . ($nom ? '<p>Nombre: <b>' . e($nom) . '</b></p>' : '')
                . ($em ? '<p>Email: <a href="mailto:' . e($em) . '">' . e($em) . '</a></p>' : '')
                . ($wa ? '<p>Teléfono: <a href="https://wa.me/' . e($wa) . '">+' . e($wa) . ' (WhatsApp)</a></p>' : '')
                . (!$em && !$wa ? '<p style="color:#5b6676">No ha dejado contacto.</p>' : '<p style="color:#5b6676">Te ha dado su contacto para que le escribas sobre esta valoración.</p>')
                . boton_email($pan, 'Abrir mi bandeja');
            foreach (filas("SELECT email FROM usuarios WHERE negocio_id = ? AND activo = 1 AND avisos = 'email'", [$neg['id']]) as $x) {
                enviar_email($x['email'], 'Nueva valoración de ' . $v['estrellas'] . '/5 en ' . $neg['nombre'], $cuerpo);
            }
        }
        json_out(['ok' => true, 'promo' => $promo]);
    }
    json_out(['ok' => false], 400);
}

/* ---------------- estados del código ---------------- */
if (!$p || $p['estado'] === 'retirado') {
    if ($cod) registrar('codigo_inexistente', null, null, ['codigo' => $cod]);
    pagina_simple('Este código no existe', 'Puede que la pegatina esté mal copiada o que se haya retirado. Avisa al personal del local, por favor.', 404);
}
if ($p['estado'] === 'stock' || !$neg) pagina_simple('Código aún sin activar', 'Esta pegatina todavía no está asignada a ningún negocio.');
if ($p['estado'] === 'pausado' || in_array($neg['estado'], ['suspendido', 'baja'], true)) {
    // Si el servicio no está activo, el cliente va directo a Google: nunca se queda sin poder opinar
    header('Location: ' . $neg['google_url'], true, 302);
    exit;
}

q('INSERT INTO visitas (punto_id, negocio_id, origen) VALUES (?, ?, ?)', [$p['id'], $neg['id'], ($_GET['o'] ?? '') === 'q' ? 'qr' : (($_GET['o'] ?? '') === 'n' ? 'nfc' : 'enlace')]);

$bot = json_decode((string)($neg['botones'] ?? ''), true) ?: [];
$cfg = [
    'nombre' => $neg['nombre'],
    'logo' => $neg['logo_url'],
    'color' => $neg['color'],
    'umbral' => (int)$neg['umbral'],
    'flexible' => $neg['modo'] === 'flexible',
    'google' => $neg['google_url'],
    'promos' => (bool)$neg['promos_activas'],
    'enlaces' => $bot['enlaces'] ?? [],
    'wifi' => $bot['wifi'] ?? '',
];
$color = e($neg['color']);
?><!doctype html>
<html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title><?= e($neg['nombre']) ?> · Tu opinión</title>
<style>
:root{--m:<?= $color ?>}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#f6f7f9;color:#18202c;min-height:100vh}
main{max-width:440px;margin:0 auto;padding:22px 16px 40px}
.card{background:#fff;border:1px solid #e3e7ec;border-radius:24px;padding:26px 22px;text-align:center;box-shadow:0 10px 30px rgba(24,32,44,.06)}
.logo{max-height:64px;max-width:180px;margin:0 auto 10px;display:block}
h1{font-size:22px;margin:4px 0 6px;line-height:1.25}p{color:#5b6676;line-height:1.5;margin:6px 0}
.stars{display:flex;justify-content:center;gap:4px;margin:18px 0 6px}
.stars button{background:none;border:0;padding:2px;cursor:pointer;color:#cfd5dd;font-size:46px;line-height:1}
.stars button.on{color:#f5b301}
textarea,input[type=text]{width:100%;border:1px solid #cfd5dd;border-radius:14px;padding:12px;font:inherit;font-size:16px;margin-top:10px}
.btn{display:block;width:100%;margin-top:14px;border:0;border-radius:999px;background:var(--m);color:#fff;font:inherit;font-weight:800;padding:15px;font-size:17px;cursor:pointer;text-decoration:none}
.btn2{display:block;width:100%;margin-top:10px;border:1px solid #cfd5dd;border-radius:999px;background:#fff;color:#18202c;font:inherit;font-weight:700;padding:13px;cursor:pointer;text-decoration:none}
.chk{display:flex;gap:10px;text-align:left;align-items:flex-start;margin-top:12px;font-size:14px;color:#3a4452}.chk input{width:20px;height:20px;margin-top:1px;flex:none}
.small{font-size:13px}.link{color:#5b6676;font-size:13px;text-decoration:underline;background:none;border:0;cursor:pointer;margin-top:14px}
.extra{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}.extra a,.extra div{border:1px solid #e3e7ec;background:#fff;border-radius:14px;padding:12px;font-weight:700;color:#18202c;text-decoration:none;font-size:14px}
.err{color:#b42318;font-size:14px;min-height:1em}
footer{text-align:center;font-size:12px;color:#8a94a3;margin-top:22px}
</style></head>
<body><main><div class="card" id="app"></div><div id="extra"></div>
<footer>Tus datos solo los recibe <?= e($neg['nombre']) ?>. Servicio de EscudoReseñas · Movida 360</footer></main>
<script>
(function(){
var C=<?= json_encode($cfg, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
var app=document.getElementById('app'),st={s:0,v:0,k:''};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function api(d){return fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json()}).catch(function(){return{ok:false}})}
function head(){return (C.logo?'<img class="logo" src="'+esc(C.logo)+'" alt="">':'')}
function extras(){
  var h='';(C.enlaces||[]).forEach(function(b){h+='<a href="'+esc(b.u)+'" target="_blank" rel="noopener">'+esc(b.t)+'</a>'});
  if(C.wifi)h+='<div>WiFi: '+esc(C.wifi)+'</div>';
  document.getElementById('extra').innerHTML=h?'<div class="extra">'+h+'</div>':'';
}
function promoBox(){return C.promos?'<label class="chk"><input type="checkbox" id="promo"> <span>Quiero recibir promociones de '+esc(C.nombre)+' en el contacto que indico. Puedo darme de baja cuando quiera.</span></label>':''}
function copy(t){try{if(navigator.clipboard)return navigator.clipboard.writeText(t)}catch(e){}return Promise.resolve()}
function inicio(){
  app.innerHTML=head()+'<h1>¿Qué tal tu experiencia en '+esc(C.nombre)+'?</h1><p>Tócalo, es un segundo.</p><div class="stars" role="radiogroup">'+
  [1,2,3,4,5].map(function(i){return'<button type="button" data-s="'+i+'" aria-label="'+i+' de 5">★</button>'}).join('')+'</div>';
  var bs=app.querySelectorAll('.stars button');
  bs.forEach(function(b){b.onclick=function(){var s=+b.dataset.s;bs.forEach(function(x){x.classList.toggle('on',+x.dataset.s<=s)});st.s=s;
    api({accion:'valorar',estrellas:s}).then(function(r){if(r.ok){st.v=r.v;st.k=r.k}});
    setTimeout(function(){s>=C.umbral?alta():baja()},350)}});
}
function alta(){
  app.innerHTML=head()+'<h1>¡Gracias! Nos alegra mucho</h1><p>¿Nos ayudas contándolo en Google? A otras personas les sirve de mucho.</p>'+
  '<textarea id="com" rows="3" placeholder="Si quieres, escribe aquí tu comentario y lo copiamos para que solo tengas que pegarlo"></textarea>'+
  '<button class="btn" id="go">Publicar en Google</button>'+
  (C.promos?'<div style="margin-top:18px;text-align:left;border-top:1px solid #eef1f4;padding-top:14px"><b style="font-size:15px">¿Quieres recibir ofertas de '+esc(C.nombre)+'?</b><input type="text" id="ct" placeholder="Tu email o teléfono" autocomplete="email">'+promoBox()+'<button class="btn2" id="ok">Apuntarme</button><p class="err" id="er"></p></div>':'');
  document.getElementById('go').onclick=function(){var t=document.getElementById('com').value.trim();
    var ir=function(){if(st.v)api({accion:'google',v:st.v,k:st.k});setTimeout(function(){location.href=C.google},t?250:60)};
    t?copy(t).then(ir,ir):ir()};
  var ok=document.getElementById('ok');if(ok)ok.onclick=function(){var c=document.getElementById('ct').value.trim(),pr=document.getElementById('promo').checked,er=document.getElementById('er');
    if(!c||!pr){er.textContent='Escribe tu contacto y marca la casilla.';return}
    api({accion:'contacto',v:st.v,k:st.k,contacto:c,promo:1}).then(function(r){if(r.ok){ok.outerHTML='<p><b>✓ Apuntado.</b></p>';er.textContent=''}else er.textContent=r.error||'No se ha podido guardar.'})};
  extras();
}
function baja(){
  app.innerHTML=head()+'<h1>Sentimos que no haya sido perfecto</h1><p>Cuéntanos qué ha pasado. Lo recibe directamente el responsable de '+esc(C.nombre)+' para solucionarlo.</p>'+
  '<textarea id="com" rows="4" placeholder="¿Qué podemos mejorar?"></textarea>'+
  '<input type="text" id="nom" placeholder="Tu nombre (opcional)" autocomplete="name">'+
  '<input type="text" id="ct" placeholder="Tu email o teléfono (opcional)" autocomplete="email">'+
  '<p class="small" style="text-align:left">Si lo dejas, te escribirán solo para hablar de esta opinión.</p>'+promoBox()+
  '<p class="err" id="er"></p><button class="btn" id="env">Enviar</button>'+
  (C.flexible?'<button class="link" id="gg">Prefiero dejar una reseña en Google</button>':'');
  document.getElementById('env').onclick=function(){
    var com=document.getElementById('com').value.trim(),c=document.getElementById('ct').value.trim(),pe=document.getElementById('promo'),er=document.getElementById('er');
    if(!com&&!c){er.textContent='Escribe un comentario o déjanos tu contacto.';return}
    var b=this;b.disabled=true;b.textContent='Enviando…';
    var send=function(){api({accion:'contacto',v:st.v,k:st.k,comentario:com,nombre:document.getElementById('nom').value.trim(),contacto:c,promo:pe&&pe.checked?1:0}).then(function(r){
      if(r.ok){app.innerHTML=head()+'<h1>Gracias por tu opinión</h1><p>'+esc(C.nombre)+' ya la tiene'+(c?' y te contactará pronto':'')+'.</p>';extras()}
      else{er.textContent=r.error||'No se ha podido enviar. Inténtalo de nuevo.';b.disabled=false;b.textContent='Enviar'}})};
    st.v?send():setTimeout(send,800)};
  var g=document.getElementById('gg');if(g)g.onclick=function(){if(st.v)api({accion:'google',v:st.v,k:st.k});setTimeout(function(){location.href=C.google},80)};
}
inicio();
})();
</script>
</body></html>
