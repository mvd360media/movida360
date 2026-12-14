# Herramienta de reseñas QR/NFC de Movida 360: traspaso de sesión

Estado a 5 de diciembre de 2026 (tercera sesión: nombre, soportes, calculadora, pegatinas, esquema de base de datos y UX v3). Rama de trabajo: `claude/awesome-fermat-rkj29q` (repo `mvd360media/movida360`).

## Qué existe ya

| Archivo | Qué es |
|---|---|
| `herramientas/resenas/index.html` | Versión 1 gratuita, un solo archivo (Tailwind y qrcodejs desde CDN, localStorage). Configuración, cartel QR en PNG, enlace NFC, vista del cliente, bandeja local, sección Movida 360 y FAQ. Probada con Playwright: QR legible, flujos alto y bajo, enlaces que no son de Google rechazados. **Aún no subida a Hostinger.** |
| `herramientas/resenas/ux/estructura-ux.html` | Estructura UX de cliente final, negocio y administrador. Publicada como artifact privado: https://claude.ai/artifact/MzATAdb4aPVFKYJyFrZfej |

**Arquitectura acordada:** PHP y MySQL en el propio hosting de Hostinger, sin Supabase ni Firebase.
- Enlaces cortos por punto: `movida360.eu/r/{codigo}`.
- Panel del negocio: `/app/`.
- Panel de administración: `/app/admin/`.
- Página gratuita de captación: `/herramientas/resenas/`.

El negocio entra con su email, sin contraseña. Al principio el cobro es manual (marcar «pagado») y Stripe llega más adelante.

**Base de datos:** pendiente. El usuario la creará en hPanel (nombre y usuario `resenas`, que llevarán el prefijo `u…_`). La contraseña **nunca** se pega en el chat: se entrega un `config.php` con los huecos vacíos y el usuario la escribe en el Administrador de archivos.

Tablas previstas: negocios, usuarios, puntos, visitas, valoraciones, pagos, registro. A esto se añade ahora lo de promociones (ver abajo).

## Decisiones del usuario (5 dic 2026)

1. **Modo por negocio, que elige el dueño en el alta:**
   - **Flexible:** como la v1. Con nota baja se piden datos de contacto y queda un enlace discreto a Google.
   - **Estricto:** con nota baja **no** aparece ningún enlace a Google. Se pide WhatsApp y/o email (lo que el cliente quiera dejar), con un texto amable y persuasivo que explique que el negocio quiere contactarle para solucionar lo que le ha pasado. La valoración va al panel y sale la pantalla final «hemos recibido tu reseña» con el agradecimiento.
   - **Umbral:** en ambos modos se configura «solo 5 ★» o «4 y 5 ★» para ir directo a Google.
2. **Días de gracia por impago:** 5.
3. **Contactos de valoraciones:** se guardan 12 meses. La base de clientes que **aceptaron promociones** se mantiene para campañas, hasta que retiren el permiso.
4. **Varios usuarios por negocio:** sí.
5. **Promociones (fidelización), opcional por negocio:**
   - Se activa en la configuración del negocio tras hablarlo con el dueño.
   - Se pide al cliente final permiso para enviarle una promoción para su próxima visita, sea cual sea su nota.
   - Se envía por el medio que eligió el cliente.
   - Desde el panel: botón «Enviar promo», con imagen o texto, y plantillas guardadas para enviar con un clic.
   - Objetivo: que el dueño use el panel a menudo.

## Preguntas respondidas (5 dic 2026, segunda sesión)

- **Código inexistente:** página propia «Este enlace no está activo» (HTTP 404), con botón a `/herramientas/resenas/`, no a la portada. El código queda en una alerta del admin. Lo mismo para soportes de stock sin asignar.
- **Varias personas a la vez:** cada móvil es una sesión independiente; no hay conflicto. La tableta de mostrador se descarta. No limitar las valoraciones por IP, porque el WiFi del local comparte IP.
- **Avisos al dueño:** cada usuario elige email, notificación push del panel instalado (PWA, gratis) o resumen diario. WhatsApp automático solo con la API de pago de Meta: extra futuro.
- **«Invitar a Google»:** botón de la bandeja que abre un mensaje pidiendo reseña en Google tras resolver una queja. Renombrado a «Pedir reseña» y solo visible en estado «resuelta». Nunca ligado a una promo.
- **Nombres propuestos:** Opina360, Toca y Valora, Fideliza360. El usuario eligió ReseñasMVD360.
- **Cuota e implantación:** propuesta orientativa sin estudio de competencia (ver respuesta del chat). Materiales por local < 10 € (NTAG213 desde ~0,07 €/u en packs de 100; vinilo 5×5 cm ~0,33 €/u en 100 u). Lo caro es el tiempo de la visita.
- **Pegatinas baratas:** diseño genérico impreso en tirada + QR únicos impresos en casa en hoja A4 adhesiva, con chip NFC detrás. Requiere «stock de soportes»: códigos pregenerados sin asignar que se vinculan en el alta (añadido a la UX como A6). Bloquear los chips tras grabarlos.

## Estructura UX v2

`ux/estructura-ux.html`, republicada en el mismo artifact. Añade: pantallas C2c (estricto), C4 (permiso de promo), C5 (tableta), C6 (baja), N3 (promociones), roles dueño/encargado, avisos por usuario, A6 (stock de soportes), ciclo con 5 días de gracia, tabla de plazos de conservación, tablas nuevas (`contactos_promo`, `plantillas`, `envios`, `aceptaciones`) y sección de riesgos.

## Decisiones de la tercera sesión (5 dic 2026)

- **Nombre:** ReseñasMVD360. En URLs, archivos y correo, sin eñe: `resenasmvd360`.
- **Sin tableta de mostrador.** Se reutilizan los soportes QR que ya tiene el negocio, tapando su QR con una **pegatina solo código**. Además se entregan **pegatinas de diseño** para mesas (5 estrellas, texto corto, QR y NFC detrás) y **tarjetas NFC pequeñas** para el personal.
- **Implantación:** depende de la cantidad de pegatinas y tarjetas, más la hora de trabajo del usuario. Se calcula con `admin/calculadora-implantacion.html`, publicada como artifact privado: https://claude.ai/artifact/J7Adz1caGGYY8aXr3QHarN
- **Para cualquier sector:** clínicas, peluquerías, estética, hoteles, comercio, etc. El campo `negocios.sector` carga textos y botones de partida.
- **Cuotas (sin IVA):** Básico 19 €/mes, Pro 29 €/mes, anual 12 €/mes. **Pendiente:** si el anual vale solo para Básico, y si los precios se publican en la web.
- **Modo estricto:** no se menciona en la web pública. Se explica en persona y el dueño asume el riesgo (queda en `aceptaciones`).

## Hecho en la tercera sesión

- `app/sql/schema.sql`: 15 tablas, probado en MariaDB 10.11; se puede importar dos veces sin error.
- `app/config.example.php`: va fuera de `public_html` como `domains/movida360.eu/resenas-config.php`.
- `app/GUIA-BASE-DE-DATOS.md`: pasos en hPanel.
- `admin/pegatinas.html`: generador de hojas A4.
  - Solo código: 3, 4 o 5 cm.
  - Diseño: 6,2×9 cm (9 por hoja), 8×8 o 9×13 cm, con nombre del negocio, color, texto, nombre del punto y líneas de corte.
  - QR en SVG nítido; muestras en `admin/muestras/`, QR verificados con un lector.
  - Sin el logo de Google, solo el texto.
- `ux/estructura-ux.html` v3, republicada.

## Propuesta de valor (siguiente paso: rehacer `index.html`)

Referencia: review-360.org (hero → 4 pilares → todo lo que incluye → cómo funciona → planes → FAQ → cierre).

**Ojo:** esa web vende justo lo contrario del modo estricto: «sin filtros por puntuación», «sin ocultar opiniones en Google». No hay que copiar esa afirmación.

La v1 de `index.html` dice «Por qué no ocultamos Google a nadie» y tiene una FAQ que lo repite. Hay que quitarlas o neutralizarlas antes de vender el modo estricto, porque contradicen lo que se ofrece en persona.

Estructura propuesta:
1. **Hero:** «Más reseñas en Google con un toque». Subtítulo: pegatinas y tarjetas NFC/QR, y las quejas llegan a ti en privado.
2. **4 pilares:** consigue (reseñas), entérate (avisos de notas bajas), recupera (bandeja y respuesta), fideliza (promociones).
3. **Soportes:** pegatina de mesa, tarjeta NFC y tus soportes de siempre.
4. **Sectores:** restaurantes, clínicas, peluquerías, estética, hoteles.
5. **Cómo funciona:** 3 pasos.
6. **Herramienta gratuita** (la v1) como gancho.
7. **Planes:** solo si el usuario decide publicar precios.
8. **FAQ.**
9. **Cierre:** WhatsApp.

## Cuarta sesión (5 dic 2026)

- **Base de datos creada:** las 15 tablas están importadas y `resenas-config.php` está en `domains/movida360.eu/`, junto a `public_html`. Falta comprobar con el primer PHP que el hosting deja leer fuera de `public_html`.
- **Anual:** 12 €/mes solo para el Básico. Para el Pro anual se propone **19 €/mes (228 €/año)**, pendiente de confirmar.
- **Precios publicados en la página.** La implantación aparece como «según la cantidad de pegatinas y tarjetas».
- **`index.html` rehecho**, siguiendo la estructura de review-360.org.
  - Orden: hero con ilustración → 4 pilares (Consigue, Protege, Fideliza, Mide) → **Escudo ante quejas** → soportes → sectores → 3 pasos → precios con selector mensual/anual → generador gratuito (la v1, intacta) → FAQ → contacto por WhatsApp → Movida 360.
  - Se quitaron «Por qué no ocultamos Google» y la FAQ de las negativas; en su lugar va «¿Qué pasa cuando un cliente no ha quedado contento?». El modo estricto no se nombra.
  - El modo cliente (`?g=`) sigue funcionando.
  - Borrador privado: https://claude.ai/artifact/V2wdXMkp1vKPtC6hJAoj8C
  - **Aún no subida a Hostinger.**
- **Nombre en inglés (ReviewMVD360):** desaconsejado porque se parece demasiado a «Review 360», el competidor. Se mantiene ReseñasMVD360 hasta que el usuario decida.

## Quinta sesión (14 dic 2026): precio, nombre y placas existentes

- **Coste de las promociones** (precios de terceros, sin confirmar en sus páginas oficiales):
  - **Email:** el PHP `mail()` de Hostinger solo permite 100 al día, y un buzón Business entre 1.000 y 3.000 al día. Para envíos masivos conviene Amazon SES (0,10 $ por cada 1.000 emails) o Brevo (gratis hasta 300 al día; de pago desde 9 $/mes). Coste por cliente Pro: céntimos al mes.
  - **WhatsApp automático (API de Meta):** unos 0,0585 € por mensaje de marketing en España, más alta y verificación de cada negocio en Meta. Con 200 contactos y 2 promos al mes salen unos 23 €/mes por cliente: más que la cuota Pro. **No puede ir incluido;** solo como bono de pago aparte. El WhatsApp de uno en uno (`wa.me`) sigue siendo gratis.
- **Nombre «Solo5Estrellas»:** desaconsejado.
  - Traduce Just5Stars, marca registrada de una empresa de Valencia que vende placas al mismo cliente.
  - Ya existe un competidor llamado Tus5Estrellas.
  - «Solo 5 estrellas» suena a filtrar reseñas, que es lo que prohíbe Google.
  - Se propusieron alternativas en el chat.
- **Just5Stars:** expositor de 10,5×14,5 cm y placa, ambos con NFC y QR, 19,90–24,90 € en Amazon, «pago único, sin suscripciones». No consta cómo se configura su chip, así que hay que comprobarlo en el local.
- **Landing:** nueva sección «¿Ya tienes una placa de reseñas?» (`#tu-placa`), con ilustración propia antes/después y 3 ventajas, y FAQ actualizada. Sin fotos de banco: la búsqueda automática quedó bloqueada o limitada, y las fotos de esas placas suelen llevar marcas de terceros. Lo ideal es usar una foto real del primer cliente.
- **Generador de pegatinas:** nuevo tamaño «a medida de la placa del cliente» en mm.

## Decisiones del 14 dic 2026

- **Nombre: EscudoReseñas.** Sin eñe en direcciones y archivos: `escudoresenas`. Ya aplicado en la landing, la UX, los archivos de administración y el SQL.
- **Cuotas:** Básico 19 €/mes o 190 €/año; Pro 29 €/mes o 290 €/año (2 meses gratis). Sin IVA. El WhatsApp masivo va como bono aparte.
  - Si la tabla `ajustes` ya estaba importada con `cuota_anual_mes`, actualizarla desde el panel de administración cuando exista, o con un UPDATE.
- **Pegatina solo código:** tamaños estándar de 2,5 · 3 · 3,5 · 4 · 4,5 · 5 · 6 cm, más uno a medida. El QR de 2,5 cm se lee bien (verificado con un lector).
- **Publicación:** la API de WordPress no puede subir HTML. El usuario sube `index.html` a `public_html/herramientas/resenas/` con el Administrador de archivos; antes, esa ruta daba 404.

## Sexta sesión (14 dic 2026): servidor PHP (MVP premium) y prueba gratis por email

Código en `servidor/public_html/` (refleja `public_html/` del hosting) y zip `servidor/escudoresenas-servidor.zip`. Instrucciones de subida: `servidor/SUBIR.md`.

- `app/inc/lib.php`: config (busca `resenas-config.php` hacia arriba), PDO, `migrar()` (tabla `gratuitos`, ajustes 190/290), email con `mail()`, sesión, CSRF, acceso por enlace mágico (30 min, un uso).
- `app/index.php`: entrada por email + panel del negocio (bandeja, estados, notas, promos CSV). `app/entrar.php`, `app/salir.php`.
- `app/admin/index.php`: KPIs, alertas, lista de negocios, «Ver su panel» (modo soporte).
- `app/admin/negocio.php`: alta/edición (sector, Google, umbral, modo; estricto exige aceptación registrada en `aceptaciones`; promos exigen encargo del tratamiento), botones, plan/estado, puntos (crear N códigos, asignar de stock, pausar/retirar), usuarios (enviar acceso), pagos.
- `app/admin/pegatinas.html`: acepta `?tipo=&codes=cod;nombre|…&neg=&acc=`.
- `r/index.php`: página del cliente. Código inexistente → 404 y registro; stock → «sin activar»; pausado/suspendido/baja → redirige a Google. Alta → copia comentario y va a Google (registra `fue_a_google`). Baja → comentario + contacto opcional + casilla de promos (separada, sin marcar) → email a los usuarios del negocio. Flexible deja enlace discreto a Google; estricto no.
- `r/baja.php?t=`: baja de promociones.
- `app/api/gratis.php`: prueba gratis. El dueño confirma su email (lead en `gratuitos`); el enlace lleva `e` + `k` (HMAC). Las valoraciones bajas se reenvían por email desde el servidor (no se guardan). Límites: 6 verificaciones/h e 8 envíos/h por IP, 30 avisos/día por email.
- `index.html`: el QR solo se genera con email confirmado; vista previa como `<img>` y refresco robusto (autorrelleno); eliminado WhatsApp como canal de quejas; oculto el modo mostrador.
- Probado en local (PHP 8.3 + MariaDB + Playwright): login admin, alta, puntos, usuario, valoración baja con aviso, alta a Google, 404, bandeja en modo soporte, confirmación y envío de la prueba gratis.

Pendiente: subir el zip; crear buzón `email_desde`; probar en real; avisos `diario`/push; envío de promos (Pro); cron de impagos (gracia 5 días) y borrado a 12 meses; contrato de encargo del tratamiento.

## Pendiente del usuario

- Dar el visto bueno a la página para subirla a `public_html/herramientas/resenas/`.
- Contrato de encargo del tratamiento (revisión legal recomendada).

## Avisos ya identificados (decírselos al usuario con claridad)

- **El modo estricto es lo que Google llama *review gating*:** sus normas prohíben pedir reseñas solo a clientes satisfechos. El usuario lo ha decidido; se implementa. En el alta (o al cambiar de modo), el dueño acepta el aviso y queda registrado en `aceptaciones`.
- **Texto final del modo estricto:** usar «opinión», no «reseña», para no hacer creer al cliente que publicó algo público.
- **Promociones nunca a cambio de reseña:** las reseñas incentivadas están prohibidas por Google.
- **WhatsApp «con un clic» desde el panel:** sin la API de pago de WhatsApp Business (Meta, plantillas aprobadas, coste por conversación) solo se puede abrir el chat de un cliente con el texto ya escrito (`wa.me`). La imagen no se adjunta sola y no hay envío masivo. El email con imagen sí es viable desde el hosting, con límites diarios de envío. Lo mismo vale para los avisos automáticos al dueño por WhatsApp.
- **Permiso para promociones (RGPD/LSSI):**
  - Casilla aparte y sin marcar.
  - Guardar la prueba del consentimiento: fecha, texto aceptado y medio.
  - Opción de darse de baja en cada envío.
  - El negocio es el responsable de esos datos y Movida 360 los trata por encargo, así que hace falta un contrato de encargo del tratamiento.

## Reglas del proyecto (también en la memoria del repo)

- Sin precios publicados en la web hasta que el usuario decida.
- No inventar datos, casos ni cifras.
- No pisar ediciones manuales del usuario en WordPress.
- Confirmar antes de cambios destructivos.
- Nunca pedir contraseñas ni secretos en el chat.
- Push solo a la rama de trabajo. Sin PR salvo que lo pida.
- El usuario quiere un asesor directo: primero la verdad incómoda, etiquetas [Seguro]/[Probable]/[Especulando], sin elogios.
