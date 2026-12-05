# Herramienta de reseñas QR/NFC de Movida 360: traspaso de sesión

Estado a 5 de diciembre de 2026. Rama de trabajo: `claude/awesome-fermat-rkj29q` (repo `mvd360media/movida360`).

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

## Preguntas del usuario que la nueva sesión debe responder

- Un código inexistente, ¿debe llevar a movida360.eu o a la página de la herramienta?
- Modo mostrador: ¿qué pasa si varias personas escanean a la vez?
- ¿Puede el dueño elegir recibir los avisos por email o por WhatsApp?
- En la bandeja, ¿qué significa «Invitar a Google»?
- 3 propuestas de nombre para el producto.
- Cuota mensual sugerida, qué incluye la implantación, si se cobra la implantación (coste de las tarjetas NFC pequeñas y de las pegatinas) y la forma más económica de imprimir pegatinas.

## Avisos ya identificados (decírselos al usuario con claridad)

- **El modo estricto es lo que Google llama *review gating*:** sus normas prohíben pedir reseñas solo a clientes satisfechos. El usuario lo ha decidido; se implementa. Propuesta: en el alta, el dueño confirma que conoce el riesgo, y queda registrado.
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
