# Informe de la web movida360.eu para revisión de textos de venta

Preparado el 29/12/2026 a partir de la conversación de trabajo y de la web publicada. Donde un dato no aparece en la conversación pone «NO CONSTA».

## 1. DATOS TÉCNICOS

- **URL pública:** https://movida360.eu/
- **URL temporal:** NO CONSTA. No hay entorno temporal ni de pruebas. Los borradores se crearon dentro del mismo WordPress.
- **Plataforma:**
  - WordPress en hosting Hostinger (servidor LiteSpeed con su CDN), tema Astra.
  - Plugins activos: Yoast SEO, Spectra (bloques; lo usan las páginas antiguas), TranslatePress, WPForms Lite, WPCode, honeypot-antispam, Hostinger, LiteSpeed Cache y Complianz (banner de cookies, instalado y pendiente de configurar).
  - Las páginas nuevas se generaron con bloques nativos de WordPress (Gutenberg) desde código del repositorio `wp/pillars/` y se subieron por la API REST.
- **¿Está publicada y funcionando?** Sí.
  - Las 35 URL del sitemap responden 200, con canonical propio y sin noindex.
  - Search Console mostraba 36 páginas indexadas y 20 sin indexar. Las no indexadas son, en su mayoría, URL antiguas redirigidas, feeds y rutas internas de WordPress.
- **¿Errores de publicación?** Sí, los hubo durante el trabajo:
  - Fallos de autenticación de la API (401), resueltos con fragmentos de WPCode y reglas en .htaccess.
  - Una actualización por API borró cambios manuales del usuario en /tours-virtuales/. Se recuperaron del historial de revisiones y desde entonces hay un bloqueo para no pisar sus ediciones.
  - Vídeos y tiras de fotos salían recortados o con poca calidad; se corrigieron.
  - El menú desplegable salía en blanco sobre blanco; se corrigió con CSS.
  - Un widget del pie se creó como inactivo y se movió a su zona.
  - Pendiente de revisión: dos URL de Search Console («Error de redirección» y «Descubierta: actualmente sin indexar»). El usuario no las ha facilitado todavía.
- **Lista de páginas** (en el apartado 3 van en este orden):
  1. / (portada)
  2. /marketing-digital/ (pilar)
  3. /marketing-digital/diseno-web-valencia/
  4. /marketing-digital/diseno-web-valencia/paginas-web-restaurantes/
  5. /marketing-digital/diseno-web-valencia/paginas-web-clinicas/
  6. /marketing-digital/diseno-web-valencia/paginas-web-hoteles/
  7. /marketing-digital/diseno-web-valencia/paginas-web-gimnasios/
  8. /marketing-digital/diseno-web-valencia/tienda-online/
  9. /marketing-digital/diseno-web-valencia/paginas-web-autonomos-pymes/
  10. /marketing-digital/diseno-web-valencia/diseno-web-torrent/
  11. /marketing-digital/diseno-web-valencia/diseno-web-horta-nord/
  12. /marketing-digital/seo-local-valencia/
  13. /marketing-digital/fotografia-producto-valencia/
  14. /marketing-digital/redes-sociales-valencia/
  15. /tours-virtuales/ (pilar)
  16. /tours-virtuales/google-street-view/
  17. /tours-virtuales/tour-virtual-restaurantes/
  18. /tours-virtuales/tour-virtual-hoteles/
  19. /tours-virtuales/tour-virtual-clinicas/
  20. /tours-virtuales/tour-virtual-inmobiliarias/
  21. /tours-virtuales/tour-virtual-gimnasios/
  22. /tours-virtuales/tour-virtual-comercios/
  23. /eventos/ (pilar)
  24. /eventos/fotomatones-valencia/ (página antigua, la de más impresiones; se conserva sin tocar su contenido)
  25. /eventos/videomaton-360-valencia/
  26. /eventos/espejo-magico-valencia/
  27. /eventos/fotomaton-ibiza-valencia/
  28. /eventos/fotomaton-low-cost-valencia/
  29. /eventos/pack-espejo-magico-videomaton-360/
  30. /eventos/fotomosaico-valencia/
  31. /contacto/ (página antigua; solo se cambiaron su título SEO y su meta descripción)
  32. /aviso-legal/
  33. /politica-privacidad/
  34. /accesibilidad/ (página antigua, no tocada)
  35. /movida-360-grados-experiencias-inmersivas/ (entrada de blog antigua, no tocada)
  - Fuera de la web pública: /herramientas/resenas/, la herramienta de reseñas QR/NFC. Está hecha como archivo HTML y **no está subida** al hosting.

## 2. NEGOCIO

- **Nombre:**
  - Comercial: Movida 360 (movida360.eu).
  - Titular según el aviso legal: Anneglimar Roa, NIE Z0793912A, Camí de la Calderona, 150, 46500 Sagunto (Valencia).
  - Dirección comercial en la web: Carrer del Camp de Morvedre, 22, 46900 Torrent (Valencia).
  - Contacto: teléfono 603 603 668, info@movida360.eu.
- **Qué vende.** Tres líneas de negocio con el mismo peso:
  1. **Marketing digital:**
     - diseño web: webs para cualquier tipo de negocio, más páginas por sector (restaurantes, clínicas, hoteles, gimnasios, autónomos y pymes) y tienda online;
     - SEO local y ficha de Google;
     - gestión de redes sociales / community manager;
     - fotografía de producto y gastronómica;
     - campañas de anuncios en Facebook e Instagram.
  2. **Tours virtuales 360°:**
     - tours de Google Street View publicados en Google Maps;
     - ficha de Google optimizada, código HTML para insertar el tour en la web, eliminación de fichas duplicadas, kit de reseñas NFC y revisión a los 30 días;
     - páginas por sector: restaurantes, hoteles, clínicas, inmobiliarias, gimnasios, comercios y ocio.
  3. **Eventos y experiencias 360°:** alquiler de fotomatones y experiencias con asistente durante todo el evento:
     - videomatón 360°;
     - espejo mágico (espejo con marco dorado);
     - fotomatón Ibiza (columna blanca con marco LED);
     - fotomatón low cost (columna con cámara redonda);
     - pack espejo mágico + videomatón;
     - fotomosaico.
- **Precios:** NO CONSTA. El usuario decidió no publicar precios en ningún servicio: «no coloques precios en ningun servicio».
- **Condiciones comerciales que sí constan:**
  - *Diseño web.* El cliente paga cuando ve su web publicada. El dominio se regala con el diseño y solo se paga el hosting. La fotografía y el vídeo de las webs los hace normalmente Movida 360.
  - *Tours.* Pago único al publicar.
  - *Eventos.* Hay opciones de 2 y 3 horas, con número orientativo de invitados, sin precio.
- **A quién vende:**
  - Cliente ideal:
    - negocios locales: restaurantes y cafeterías, clínicas y centros de estética, hoteles y alojamientos, gimnasios, comercios, peluquerías y ocio, inmobiliarias y alquiler vacacional;
    - autónomos y pymes, y tiendas online;
    - para eventos: parejas que se casan, familias (comuniones, bautizos, cumpleaños) y empresas (eventos corporativos, lanzamientos de marca).
  - Edad: NO CONSTA.
  - Situación: el usuario dijo que los clientes «quieren aparecer primeros» en Google. El resto NO CONSTA.
  - Para quién compra (si compra para sí o para otra persona): NO CONSTA.
- **Ocasiones o motivos de compra:**
  - Eventos: bodas, comuniones, bautizos, cumpleaños, eventos de empresa, lanzamientos de marca, fiestas, fallas (estas tres últimas aparecen en textos o imágenes de la web).
  - Negocios: aparecer en Google y Google Maps, conseguir clientes, mostrar el local antes de la visita. Otros motivos: NO CONSTA.
- **Zona y envíos:**
  - Valencia y provincia. El usuario se mueve sobre todo por l'Horta Nord y Valencia ciudad, aunque la dirección física está en Torrent.
  - Eventos: provincia de Valencia y resto de España bajo consulta.
  - Web y tours: la web cita España, México, Argentina y Costa Rica («4 países»).
  - Envíos: no aplica, son servicios.
- **Diferenciación** (lo que el usuario confirmó y está en la web):
  - Fotógrafos Google Street View Trusted desde noviembre de 2020.
  - Meta Certified Community Manager.
  - +7 años en eventos y +10 máquinas.
  - Uno o dos asistentes operando las máquinas en el evento (confirmado como real por el usuario).
  - Pago al ver la web publicada, dominio regalado, foto y vídeo propios.
  - Tours con pago único al publicar y revisión a los 30 días.
  - Casos con permiso del cliente:
    - WAVEPOL: +30,6 % de llamadas;
    - Cafetería Sa Calma: +40,4 % de interacciones;
    - Clinic Sur, Murcia: +46 % de interacciones;
    - Villa The Rock: sin cifras; el usuario sugirió poner aumentos similares y no se hizo para no inventar.
  - Web financiada con Kit Digital: la banda es obligatoria y se mantiene.
- **Competidores mencionados:**
  - Para la web y los servicios: NO CONSTA. Solo se dijo que varias fotos antiguas de eventos parecían de webs de competidores y no se usaron; no se nombró a ninguno.
  - Para la herramienta de reseñas: Portalic (https://portalic.app/), que el usuario puso como ejemplo de cuota mensual, y los vendedores de tarjetas NFC de reseñas en Alibaba.

## 4. VOZ DEL CLIENTE

NO CONSTA. En la conversación no se pegó ninguna frase literal de clientes: ni reseñas, ni mensajes, ni quejas.
- Los casos de éxito de la web son métricas de su ficha de Google, no citas.
- La web enlaza a las reseñas reales del perfil de Google de Movida 360 (maps.app.goo.gl/KTytr5zKppbqfeEM7), pero no se copiaron en la conversación.

## 5. DECISIONES TOMADAS

- **Estilo visual:**
  - Paleta oscura del tema Astra: fondos #18202c y #1c2735, texto blanco, magenta #c3317d para botones y acentos. En fondo oscuro, los enlaces van en rosa claro #f07cb4 para que haya contraste suficiente.
  - Por qué: era la identidad que ya tenía la web.
- **Cabeceras de diseño web y sectores:**
  - Estilo «A»: texto a la izquierda sobre fondo liso y, a la derecha, vídeo en un portátil o mockup.
  - Por qué: al usuario no le gustó el texto sobre vídeo de fondo («no me gustan las cabeceras así…»).
- **Tono:** directo y comercial, orientado a resultados en Google, con FAQ en cada página para SEO. El usuario pidió «mejora el SEO de todas los borradores en las preguntas frecuentes».
  - En los titulares prefiere «Valencia» o «Valencia y toda España» en lugar de «Torrent».
  - Cada página responde a una intención de búsqueda clara (petición del usuario para Horta Nord: «deben responder a una intención de busqueda clara»).
- **Qué se incluye:**
  - Pago al ver la web.
  - Asistente en el evento («lo de asistente en el evento es real»).
  - Insignias Street View Trusted y Meta CM.
  - Casos de éxito con permiso.
  - Portfolio real de webs:
    - La Torreta 1888, El Tarantín Chiflado, Limbo, Insieme;
    - Clínicas Belice, Instituto Médico Ricart, Dra. Virina González;
    - City Garden B&B, Sleep'n Valencia, Atalanta Sport Club, Urban Six.
  - Proyectos de Behance embebidos (máximo dos por página).
  - Capturas autorizadas de Instagram: Dra. Angélica Bouret, Clínica Oral Dental, Delorean, Duboh, Plumero Show.
  - Tours reales de Google Maps embebidos.
  - Banda de Kit Digital.
- **Qué NO se incluye:**
  - Precios.
  - Cifras o casos inventados.
  - Fechas de los casos (el usuario pidió no especificarlas).
  - Nombres de negocios en los textos de los tours, porque no se identificaban bien.
  - El PDF del certificado de Street View, porque contiene un email personal.
  - Capturas de la revista Asínomás.
  - Fotos de eventos que parecían de competidores.
  - Exe Rey Don Jaime en el portfolio, retirado a petición del usuario.
  - Hotel Medium en el portfolio: lo sustituye Sleep'n Valencia porque Medium bloquea las capturas.
- **Pendientes:**
  - Configurar el asistente de Complianz (banner de cookies) y, después, añadir el enlace «Política de cookies» al pie.
  - Añadir la casilla de RGPD al formulario de contacto de WPForms.
  - Poner en noindex la categoría /category/blog/ en Yoast.
  - Facilitar las dos URL pendientes de Search Console.
  - Opcionales:
    - arreglar el enlace en la «H» de «¡Hola!» del pie y el orden de encabezados H5;
    - retrasar la carga de Google Tag Manager en LiteSpeed (rendimiento móvil de 71–74 en páginas interiores);
    - revisar el duplicado de Street View en 4–6 semanas.
  - Enlace «Diseño web: Movida 360» en el pie de las webs de clientes.
  - Herramienta de reseñas: base de datos, nombre, cuota e implantación sin decidir en esta conversación.
- **Formulario, lead magnet, newsletter y WhatsApp:**
  - Formulario: WPForms en /contacto/ y en /eventos/fotomatones-valencia/. Campos: Nombre, Teléfono, Email, Describe tu solicitud y ¿Qué servicio deseas cotizar? (Tour virtual 360 | Manejo de redes sociales | Fotomaton | Videomaton 360). Sin casilla de RGPD por ahora.
  - Botones de llamada: «Llamar: 603 603 668».
  - Botones de WhatsApp (wa.link) en la página antigua de fotomatones.
  - Lead magnet: NO CONSTA. Como captación gratuita se planteó la herramienta de reseñas, sin publicar.
  - Newsletter: NO CONSTA.
- **Reseñas y testimonios:**
  - No hay testimonios en texto en la web.
  - Hay casos de éxito reales con permiso, en forma de capturas de las métricas de Google.
  - Hay un enlace a las reseñas reales de Google.
  - No hay reseñas de ejemplo en la web.
  - Las demos con valoraciones de 4★ y 3★ solo están en la herramienta de reseñas no publicada, marcadas como demostración.

## 3. TEXTO COMPLETO DE LA WEB

Texto extraído de la web en vivo el 29/12/2026, tal cual aparece (sin corregir erratas ni mayúsculas). Convenciones: `H1:`…`H6:` = encabezado y su nivel; `- ` = elemento de lista; `P:`/`R:` = pregunta y respuesta de FAQ desplegable; `[BOTÓN] texto → destino`; `[Imagen: texto alternativo]`; `[Vídeo]`; `[Elemento insertado: …]` = iframe (tour de Google Maps, proyecto de Behance). Las líneas sueltas cortas encima de un H2 (p. ej. «Nuestros servicios») son las antetítulos pequeños de sección. Las etiquetas entre corchetes de cada sección son mías, solo para orientarse; no aparecen en la web. Cabecera (menú) y pie son comunes a todas las páginas y van una sola vez al principio.

### [CABECERA / MENÚ — común a todas las páginas]

Logo Movida 360 (imagen) + menú:

- Movida 360 ° → https://movida360.eu/
- Marketing digital → https://movida360.eu/marketing-digital/
  - Diseño web → https://movida360.eu/marketing-digital/diseno-web-valencia/
  - SEO local → https://movida360.eu/marketing-digital/seo-local-valencia/
  - Fotografía de producto → https://movida360.eu/marketing-digital/fotografia-producto-valencia/
  - Redes sociales en Valencia → https://movida360.eu/marketing-digital/redes-sociales-valencia/
- Tours virtuales → https://movida360.eu/tours-virtuales/
  - Google Street View → https://movida360.eu/tours-virtuales/google-street-view/
  - Restaurantes → https://movida360.eu/tours-virtuales/tour-virtual-restaurantes/
  - Hoteles → https://movida360.eu/tours-virtuales/tour-virtual-hoteles/
  - Clínicas → https://movida360.eu/tours-virtuales/tour-virtual-clinicas/
  - Inmobiliarias → https://movida360.eu/tours-virtuales/tour-virtual-inmobiliarias/
  - Gimnasios → https://movida360.eu/tours-virtuales/tour-virtual-gimnasios/
  - Comercios y ocio → https://movida360.eu/tours-virtuales/tour-virtual-comercios/
- Eventos → https://movida360.eu/eventos/
  - Fotomatones en Valencia → https://movida360.eu/eventos/fotomatones-valencia/
  - Videomatón 360° → https://movida360.eu/eventos/videomaton-360-valencia/
  - Espejo mágico → https://movida360.eu/eventos/espejo-magico-valencia/
  - Fotomatón Ibiza → https://movida360.eu/eventos/fotomaton-ibiza-valencia/
  - Fotomatón low cost → https://movida360.eu/eventos/fotomaton-low-cost-valencia/
  - Pack espejo mágico + videomatón → https://movida360.eu/eventos/pack-espejo-magico-videomaton-360/
  - Fotomosaico → https://movida360.eu/eventos/fotomosaico-valencia/
- Contacto → https://movida360.eu/contacto/

### [FOOTER — común a todas las páginas]

H5: Contacto
H2: Hola!
Telf: 603 603 668 e-mail: info@movida360.eu Dirección: Carrer del Camp de Morvedre, 22, 46900 Torrent. Valencia
Aviso legal · Política de privacidad · Accesibilidad
Proveedores de experiencias en 360°
Copyright © 2026 movida360.eu
Powered by movida360.eu


---

### 3.1 https://movida360.eu/

- Título SEO (pestaña / Google): Movida 360 | Marketing, Tours Virtuales y Eventos en Valencia
- Meta descripción (Google): Agencia en Valencia: marketing digital, tours virtuales 360° como fotógrafos Google Street View Trusted y experiencias 360° para bodas y eventos. Servicio en toda España.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Estamos en Valencia · Damos servicio en toda España  
H1: Marketing digital, tours virtuales 360° y eventos que dejan huella  
En Movida 360 ayudamos a que te encuentren en Google, a que te elijan antes de entrar y a que tus eventos se recuerden. Tres servicios, un mismo equipo.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN: ¿Qué necesitas hoy?]**

Nuestros servicios  
H2: ¿Qué necesitas hoy?  
[Imagen: Collage de fotografía gastronómica para redes sociales]  
H3: Marketing digital  
SEO local, diseño web, gestión de redes sociales, fotografía de producto y campañas de captación de clientes.  
Ver marketing digital →  
[Imagen: Tour virtual 360 interactivo con flechas de navegación de Google Street View]  
H3: Tours virtuales 360°  
Fotógrafos Google Street View Trusted: recorridos interactivos en Google Maps, ficha optimizada y pago al publicar.  
Ver tours virtuales →  
[Imagen: Collage de experiencias para eventos: videomatón 360, espejo mágico, fotomosaico y fotomatón]  
H3: Eventos y experiencias 360°  
Videomatón 360°, espejo mágico, fotomatones y fotomosaico para bodas, festivales y eventos de empresa.  
Ver experiencias para eventos →  

**[SECCIÓN]**

Desde 2020  
Fotógrafos Google Street View Trusted  
+7 años  
Animando bodas y eventos  
+10  
Máquinas para eventos  
4 países  
España, México, Argentina y Costa Rica  

**[SECCIÓN: Certificados y acreditados]**

Confianza  
H2: Certificados y acreditados  
Trabajamos con las plataformas en las que tus clientes te buscan.  
[Imagen: Insignia oficial Google Street View Trusted Photographer]  
H3: Google Street View Trusted  
Fotógrafos de confianza de Google desde 2020: publicamos tours 360° directamente en Google Maps.  
[Imagen: Insignia Meta Certified Community Manager]  
H3: Meta Certified Community Manager  
Certificación oficial de Meta en gestión de comunidades; además creamos campañas de anuncios en Facebook e Instagram.  
H3: Nuestro perfil en Google  
Lo que hacemos por nuestros clientes también lo hacemos por nosotros: consulta nuestra ficha y las opiniones de quienes ya han trabajado con nosotros.  
Ver reseñas en Google Maps →  

**[SECCIÓN: Marcas y negocios que confían en nosotros]**

Clientes  
H2: Marcas y negocios que confían en nosotros  
Hemos trabajado con restaurantes, clínicas, alojamientos, empresas, festivales e instituciones.  
[Imagen: Logo de Nou Dent Clínicas Dentales]  
[Imagen: Logo de Vitestetic]  
[Imagen: Logo de La Torreta]  
[Imagen: Logo de Napule Pizzeria Trattoria]  
[Imagen: Logo de Sabbia]  
[Imagen: Logo de El Tarantín Chiflado]  
También: TransGlory, Mahou, Shop in Andorra Festival, Ayuntamiento de Mislata, MediterranIA, WAVEPOL, Cafetería Sa Calma, Clinic Sur, Villa The Rock, Delorean Lounge, Vandal Lounge y Duboh Lashes & Beauty.  

**[SECCIÓN: Negocios que ya crecen con nosotros en Google]**

Resultados  
H2: Negocios que ya crecen con nosotros en Google  
Datos reales de los Perfiles de Empresa de nuestros clientes, comparados con el mismo mes del año anterior.  
+30,6 %  
llamadas desde Google · WAVEPOL, alquiler de barcos  
+40,4 %  
interacciones con el perfil · Cafetería Sa Calma  
+46 %  
interacciones con el perfil · Clinic Sur, Murcia  
Ver los casos completos →  

**[SECCIÓN: Contenido que hace apetecer tu negocio]**

[Imagen: Fotografía para redes sociales de Delorean Lounge en Valencia]  
Redes sociales y fotografía  
H2: Contenido que hace apetecer tu negocio  
Gestionamos las redes de negocios de hostelería y belleza: estrategia, fotografía de producto, vídeo y publicación.  
Algunas cuentas que llevamos: Delorean Lounge, Vandal Lounge y Duboh Lashes & Beauty.  
Ver nuestro portafolio de fotografía y diseño en Behance →  
Ver gestión de redes sociales →  

**[SECCIÓN: Bodas, festivales y eventos de empresa]**

Eventos  
H2: Bodas, festivales y eventos de empresa  
Montamos, personalizamos y atendemos cada experiencia con nuestro equipo para que tú solo disfrutes.  
[Imagen: Fotomosaico gigante en el Shop in Andorra Festival]  
[Imagen: Espejo mágico con alfombra roja en un evento en Valencia]  
[Imagen: Fotomatón Ibiza personalizado para Mahou]  
[Imagen: Invitada bailando en el videomatón 360 en una boda]  
[Imagen: Invitados completando el fotomosaico de un evento de empresa]  
[Imagen: Fotomatón Ibiza en una boda en Valencia]  
Ver todas las experiencias para eventos →  

**[SECCIÓN: Un equipo, tres especialidades]**

Quiénes somos  
H2: Un equipo, tres especialidades  
Empezamos en 2020 publicando tours virtuales para Google en Ecuador. Hoy tenemos presencia en Argentina, Costa Rica, México y España, y desde Valencia damos servicio a negocios y eventos de todo el país.  
Unimos lo que sabemos de Google, del contenido visual y de los eventos para que tu marca se vea, se elija y se recuerde.  
Ver nuestras reseñas en Google →  
[Imagen: Equipo de Movida 360 con chaquetas de Google Street View Trusted]  
Nuestro equipo en la revista Asínomás (Ecuador).  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas habituales sobre Movida 360  
P: ¿Qué es Movida 360?  
R: Movida 360 es una agencia con base en Valencia especializada en tres áreas: marketing digital para negocios locales, tours virtuales 360° para Google Maps y experiencias 360° para bodas y eventos, con servicio en toda España.  
P: ¿Qué servicios de marketing digital ofrecéis en Valencia?  
R: SEO local y optimización del Perfil de Empresa de Google, diseño web (pagas al ver tu web publicada y el dominio va de regalo), gestión de redes sociales, fotografía de producto y campañas de captación de clientes en Google y en Meta (Facebook e Instagram).  
P: ¿Qué es un tour virtual 360° y para qué sirve?  
R: Es un recorrido interactivo por tu negocio que tus clientes pueden hacer desde Google Maps, tu web o tus redes. Genera confianza antes de la visita y mejora tu visibilidad en las búsquedas locales.  
P: ¿Qué significa ser fotógrafo Google Street View Trusted?  
R: Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares de calidad para publicar imágenes 360° en Google Maps. Formamos parte de él desde 2020.  
P: ¿Cómo puedo aparecer en los primeros resultados de Google Maps?  
R: Con una ficha de empresa completa y optimizada, reseñas, fotos y contenido 360° de calidad, y sin fichas duplicadas que dividan tus búsquedas. Es justo lo que trabajamos en nuestro servicio de tours virtuales y SEO local.  
P: ¿Qué experiencias alquiláis para bodas y eventos?  
R: Videomatón 360°, espejo mágico, fotomatón Ibiza, fotomatón low cost, el pack espejo mágico + videomatón y fotomosaico. Todas son personalizables y siempre van con asistentes de nuestro equipo.  
P: ¿Trabajáis fuera de Valencia?  
R: Sí. Estamos en Valencia y damos servicio en toda España; también hemos trabajado en Andorra.  
P: ¿Puedo contratar varios servicios a la vez?  
R: Sí. Muchos clientes combinan tour virtual, ficha de Google y redes sociales, o varias experiencias en un mismo evento.  
P: ¿Cómo pido presupuesto?  
R: Llámanos al 603 603 668, escríbenos a info@movida360.eu o usa la página de contacto. Te respondemos con una propuesta a medida y sin compromiso.  

**[SECCIÓN: ¿Empezamos?]**

H2: ¿Empezamos?  
Cuéntanos qué necesitas y te preparamos una propuesta sin compromiso.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  

**[SECCIÓN]**

[Imagen: Financiado por la Unión Europea NextGenerationEU, Gobierno de España, Red.es y Kit Digital]  


---

### 3.2 https://movida360.eu/marketing-digital/

- Título SEO (pestaña / Google): Marketing Digital en Valencia | SEO Local, Web y Redes
- Meta descripción (Google): Agencia de marketing digital en Torrent (Valencia): SEO local, diseño web, redes sociales y captación de clientes. Pide presupuesto sin compromiso.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Agencia de marketing digital · Valencia y toda España  
H1: Marketing digital en Valencia que convierte visitas en clientes  
SEO local, diseño web, redes sociales y captación de leads para negocios que quieren aparecer primero en Google y llenar su agenda, no solo sumar likes.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN]**

Local  
Equipo en Valencia  
360°  
Estrategia, contenido y medición  
Google  
Maps, Business Profile y Street View  
A medida  
Planes según tu negocio  

**[SECCIÓN: Servicios de marketing digital para negocios locales]**

Servicios  
H2: Servicios de marketing digital para negocios locales  
Todo lo que necesitas para que te encuentren, confíen en ti y te contacten. Puedes contratar un servicio suelto o un plan integral.  
H3: SEO local y Google Business Profile  
Optimizamos tu ficha de Google, tu web y tus reseñas para que aparezcas en el mapa cuando alguien busca lo que vendes en tu zona.  
Ver SEO local →  
H3: Diseño web en Valencia  
Webs a medida para todo tipo de negocios, con SEO, fotografía propia y dominio de regalo. Pagas cuando ves tu web publicada.  
Ver diseño web →  
H3: Gestión de redes sociales  
Community manager en Valencia: calendario editorial, contenido propio, gestión de la comunidad e informes de resultados.  
Ver gestión de redes sociales →  
H3: Captación de leads  
Landing pages, formularios y campañas orientadas a conseguir contactos reales y medibles, no solo tráfico.  
H3: Fotografía de producto  
Fotografía profesional de producto, gastronomía, espacios y equipo para tu web, tu ficha de Google y tus redes.  
Ver fotografía de producto →  
H3: Tour virtual 360° en Google  
El complemento perfecto para tu SEO local: deja que tus clientes entren en tu negocio desde Google Maps.  
Ver tours virtuales →  

**[SECCIÓN: Marketing con los pies en tu barrio]**

Por qué Movida 360  
H2: Marketing con los pies en tu barrio  
H3: Conocemos el mercado local  
Trabajamos desde Torrent para negocios de Valencia y su área metropolitana. Sabemos cómo busca tu cliente y qué competencia tienes cerca.  
H3: Todo bajo un mismo equipo  
Web, Google, redes, fotografía y tours 360°: sin coordinar a cinco proveedores distintos ni perder el hilo de la estrategia.  
H3: Resultados que se miden  
Definimos objetivos claros —llamadas, formularios, reservas— y te enseñamos cada mes qué está funcionando y qué ajustamos.  

**[SECCIÓN: Cómo trabajamos]**

Método  
H2: Cómo trabajamos  
01  
H3: Auditoría  
Analizamos tu web, tu ficha de Google, tus redes y a tu competencia local.  
02  
H3: Estrategia  
Priorizamos las acciones con más impacto para tu negocio y tu presupuesto.  
03  
H3: Ejecución  
Ponemos en marcha la web, el SEO, el contenido y las campañas.  
04  
H3: Medición  
Informes claros y mejora continua según los datos.  

**[SECCIÓN: Campañas y producción audiovisual]**

Campañas  
H2: Campañas y producción audiovisual  
Además del día a día, dirigimos campañas completas: estrategia, identidad visual, producción y contenido.  
H3: Campaña audiovisual ECOGUÍA  
[Elemento insertado: about:blank]  
Campaña “Pide lo que quieras”: concepto, piezas audiovisuales y gráficas para redes.  
H3: Dirección de marketing y producción  
[Elemento insertado: about:blank]  
Dirección de marketing, producción ejecutiva y material audiovisual de campaña.  
[Imagen: Propuesta de diseño para Instagram de la campaña de ECOGUÍA]  
ECOGUÍA: propuesta de diseño para Instagram.  
[Imagen: Paleta de colores por servicio de la marca ECOGUÍA]  
ECOGUÍA: paleta de colores por servicio.  
Ver más proyectos en nuestro Behance →  

**[SECCIÓN: ¿Buscas algo más que marketing?]**

Movida 360  
H2: ¿Buscas algo más que marketing?  
Tres líneas de negocio, un mismo objetivo: que más clientes te encuentren, te elijan y te recuerden.  
H3: Tours virtuales 360°  
Fotógrafos certificados Google Street View Trusted. Muestra tu local en Google Maps y genera confianza antes de la visita.  
Ver tours virtuales →  
H3: Eventos y experiencias 360°  
Videomatón 360°, espejo mágico, fotomatón y fotomosaico para bodas y eventos de empresa en Valencia.  
Ver experiencias para eventos →  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas habituales sobre marketing digital  
P: ¿Cuánto tarda en notarse el SEO local?  
R: Las mejoras en la ficha de Google suelen notarse en pocas semanas; el posicionamiento orgánico de la web es un trabajo de meses. Te mostramos la evolución desde el primer informe.  
P: ¿Trabajáis solo con negocios de Valencia?  
R: Nuestra especialidad es el negocio local de Valencia y alrededores (Torrent, Paterna, Aldaia, Picassent…), pero también trabajamos en remoto con empresas de toda España.  
P: ¿Puedo contratar solo la gestión de redes o solo la web?  
R: Sí. Puedes empezar por un servicio concreto y ampliarlo cuando lo necesites.  
P: ¿Hay permanencia?  
R: Te lo explicamos con detalle en el presupuesto, adaptado a los servicios que elijas. Pregúntanos sin compromiso.  

**[CTA FINAL]**

H2: ¿Hablamos de tu proyecto?  
Cuéntanos qué necesitas y te preparamos una propuesta sin compromiso.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.3 https://movida360.eu/marketing-digital/diseno-web-valencia/

- Título SEO (pestaña / Google): Diseño Web en Valencia | Pagas al Ver tu Web Publicada
- Meta descripción (Google): Empresa de diseño web en Valencia para todo tipo de negocios: webs y tiendas online con SEO, fotografía propia y dominio gratis. Pagas al verla publicada.

**[HERO / CABECERA]**

Marketing digital · Empresa de diseño web  
H1: Diseño web en Valencia para todo tipo de negocios  
Creamos webs a medida que convierten visitas en reservas, citas y ventas. Hacemos nosotros las fotos, te regalamos el dominio y solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Ver nuestras webs → #portfolio  
[Vídeo]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Algunas de las webs que hemos hecho]**

Portfolio  
H2: Algunas de las webs que hemos hecho  
Restaurantes, clínicas, hoteles, gimnasios… Estos son solo algunos ejemplos de proyectos reales publicados.  
[Imagen: Web de La Torreta 1888 diseñada por Movida 360, vista en ordenador y móvil]  
H3: La Torreta 1888  
Restaurante · Valencia  
Visitar la web →  
[Imagen: Web de Clínicas Belice diseñada por Movida 360, vista en ordenador y móvil]  
H3: Clínicas Belice  
Medicina estética · Valencia y Palma  
Visitar la web →  
[Imagen: Web de El Tarantín Chiflado diseñada por Movida 360, vista en ordenador y móvil]  
H3: El Tarantín Chiflado  
Hamburguesería premiada · Valencia  
Visitar la web →  
[Imagen: Web de Instituto Médico Ricart diseñada por Movida 360, vista en ordenador y móvil]  
H3: Instituto Médico Ricart  
Dermatología, medicina capilar y estética  
Visitar la web →  
[Imagen: Web de Limbo Restaurante diseñada por Movida 360, vista en ordenador y móvil]  
H3: Limbo Restaurante  
Cocina mediterránea y café de especialidad  
Visitar la web →  
[Imagen: Web de Dra. Virina González diseñada por Movida 360, vista en ordenador y móvil]  
H3: Dra. Virina González  
Cirugía plástica y estética  
Visitar la web →  
[Imagen: Web de Atalanta Sport Club & Spa diseñada por Movida 360, vista en ordenador y móvil]  
H3: Atalanta Sport Club & Spa  
Club deportivo · 3 centros  
Visitar la web →  
[Imagen: Web de Sleep'n Valencia diseñada por Movida 360, vista en ordenador y móvil]  
H3: Sleep’n Valencia  
Hotel · Valencia  
Visitar la web →  
[Imagen: Web de City Garden B&B diseñada por Movida 360, vista en ordenador y móvil]  
H3: City Garden B&B  
Alojamiento · Valencia  
Visitar la web →  
[Imagen: Web de Urban Six Fitness diseñada por Movida 360, vista en ordenador y móvil]  
H3: Urban Six Fitness  
Gimnasio · Valencia  
Visitar la web →  
[Imagen: Web de Insieme diseñada por Movida 360, vista en ordenador y móvil]  
H3: Insieme  
Restaurante mexicano · Valencia  
Visitar la web →  
Y muchos más proyectos para comercios, profesionales y empresas de todo tipo.  

**[SECCIÓN: ¿Qué web necesita tu negocio?]**

Tipos de web  
H2: ¿Qué web necesita tu negocio?  
H3: Web sencilla  
Una página para autónomos, hostelería y comercios: quién eres, qué ofreces, dónde estás y cómo contactarte por WhatsApp o teléfono.  
Webs para autónomos y pymes →  
H3: Web corporativa  
Varias páginas, una por servicio, con formularios de cita o presupuesto y blog para posicionar en Google por cada servicio y zona.  
Webs para clínicas →  
H3: Tienda online  
Catálogo, carrito, pagos y envíos para vender tus productos 24/7, con una gestión sencilla de pedidos y stock.  
Diseño de tiendas online →  

**[SECCIÓN: Lo que tienen todas nuestras webs]**

Incluido en todas  
H2: Lo que tienen todas nuestras webs  
No entregamos solo un diseño bonito: entregamos una herramienta para conseguir clientes.  
- Diseño a medida, pensado primero para el móvil  
- Velocidad de carga optimizada  
- Estructura SEO: encabezados, títulos, descripciones y URLs  
- Botones de llamada y WhatsApp, formularios y mapa  
- Conexión con Google Search Console, analítica y tu ficha de Google  
- WordPress fácil de editar, con formación incluida  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[SECCIÓN: Tu web, tu ficha de Google y tu tour 360°, en un solo equipo]**

[Imagen: Tour virtual 360 interactivo integrado en una web]  
Nuestro valor diferencial  
H2: Tu web, tu ficha de Google y tu tour 360°, en un solo equipo  
Somos fotógrafos Google Street View Trusted: integramos en tu web un tour virtual 360° de tu negocio, optimizamos tu ficha de Google y hacemos la fotografía, todo coordinado.  
Ver tours virtuales 360° →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre diseño web en Valencia  
P: ¿Cuánto cuesta una página web en Valencia?  
R: Depende del tipo de web (sencilla, corporativa o tienda online), del número de páginas y de las funcionalidades. Te preparamos un presupuesto cerrado y sin compromiso, y solo pagas cuando ves tu web publicada.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  
P: ¿Qué tipo de negocios pueden tener una web con vosotros?  
R: Cualquiera: hemos hecho webs para restaurantes, clínicas, hoteles, gimnasios, profesionales y comercios, y adaptamos cada proyecto a lo que necesita tu sector.  
P: ¿Cuánto se tarda en hacer una página web?  
R: Depende del alcance y de la sesión de fotos. Al empezar te damos un calendario con cada fase para que sepas cuándo estará lista.  
P: ¿Con qué tecnología hacéis las webs?  
R: Trabajamos con WordPress y, para tiendas online, con WooCommerce: plataformas estables, rápidas si se optimizan bien y fáciles de editar.  
P: ¿Podré editar mi web yo mismo?  
R: Sí. Te entregamos la web lista para que puedas cambiar textos, fotos o productos, y te enseñamos a hacerlo.  
P: ¿La web incluye SEO?  
R: Sí. Todas nuestras webs salen con estructura SEO, títulos y descripciones optimizados, velocidad cuidada y conexión con Google Search Console y tu Perfil de Empresa de Google.  
P: ¿Podéis rediseñar mi web actual?  
R: Sí. Analizamos tu web, conservamos lo que ya posiciona en Google y lo redirigimos correctamente para no perder visitas.  

**[CTA FINAL]**

H2: ¿Tu negocio será el próximo?  
Cuéntanos tu proyecto: te preparamos una propuesta sin compromiso y solo pagas al ver tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.4 https://movida360.eu/marketing-digital/diseno-web-valencia/paginas-web-restaurantes/

- Título SEO (pestaña / Google): Diseño Web para Restaurantes en Valencia | Movida 360
- Meta descripción (Google): Páginas web para restaurantes, bares y cafeterías en Valencia: carta, reservas, fotos de tus platos y SEO local. Pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Restaurantes y hostelería  
H1: Diseño web para restaurantes que llena mesas  
Webs para restaurantes, bares y cafeterías con tu carta siempre actualizada, reservas en un clic y fotos que abren el apetito, hechas por nuestro equipo.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de La Torreta 1888 diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Tus clientes deciden dónde comer en segundos]**

El reto  
H2: Tus clientes deciden dónde comer en segundos  
Antes de reservar, miran tus fotos, tu carta y tus reseñas en el móvil. Si tu web tarda en cargar o la carta es un PDF ilegible, se van al restaurante de al lado.  
Diseñamos webs de restaurante pensadas para el móvil, con la carta en texto (que Google sí lee), reservas directas sin comisiones y fotografía gastronómica propia.  
Qué incluye  
H3: Lo que lleva tu web  
- Carta y menús editables por ti  
- Botón de reserva, llamada y WhatsApp  
- Fotografía gastronómica y del local  
- Mapa, horarios y reseñas de Google  
- SEO local para búsquedas como “restaurante cerca de mí”  
- Integración con tu tour virtual 360°  

**[SECCIÓN: Webs de restaurantes que hemos hecho]**

Portfolio  
H2: Webs de restaurantes que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de La Torreta 1888 diseñada por Movida 360, vista en ordenador y móvil]  
H3: La Torreta 1888  
Restaurante · Valencia  
Visitar la web →  
[Imagen: Web de El Tarantín Chiflado diseñada por Movida 360, vista en ordenador y móvil]  
H3: El Tarantín Chiflado  
Hamburguesería premiada · Valencia  
Visitar la web →  
[Imagen: Web de Limbo Restaurante diseñada por Movida 360, vista en ordenador y móvil]  
H3: Limbo Restaurante  
Cocina mediterránea y café de especialidad  
Visitar la web →  
[Imagen: Web de Insieme diseñada por Movida 360, vista en ordenador y móvil]  
H3: Insieme  
Restaurante mexicano · Valencia  
Visitar la web →  

**[SECCIÓN: Fotos que abren el apetito]**

Fotografía gastronómica  
H2: Fotos que abren el apetito  
La fotografía es lo primero que mira un cliente antes de reservar. Hacemos nosotros las fotos de tus platos, tu local y tu equipo para tu web, tu carta y tus redes.  
Ver fotografía de producto y gastronómica →  
[Elemento insertado: about:blank]  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre webs para restaurantes  
P: ¿Puedo actualizar la carta yo mismo?  
R: Sí, la carta y los menús se editan desde WordPress en minutos, sin depender de nadie.  
P: ¿Se pueden recibir reservas desde la web?  
R: Sí, con un botón de reserva, un formulario o integrando la plataforma de reservas que ya uses.  
P: ¿Hacéis las fotos de los platos?  
R: Sí, hacemos fotografía gastronómica y del local para que tu web transmita tu cocina.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Quieres más reservas desde tu web?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.5 https://movida360.eu/marketing-digital/diseno-web-valencia/paginas-web-clinicas/

- Título SEO (pestaña / Google): Diseño Web para Clínicas y Médicos en Valencia | Movida 360
- Meta descripción (Google): Páginas web para clínicas dentales, estéticas y centros médicos en Valencia: confianza, cita online y SEO por tratamiento. Pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Clínicas y centros médicos  
H1: Diseño web para clínicas y centros médicos  
Webs para clínicas dentales, estéticas, dermatológicas y médicos que transmiten confianza y facilitan pedir cita, con una página optimizada para cada tratamiento.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de Clínicas Belice diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Un paciente elige a quien le transmite confianza]**

El reto  
H2: Un paciente elige a quien le transmite confianza  
Antes de pedir cita, el paciente investiga: quién es el equipo, qué tratamientos ofreces, cómo es tu clínica y qué opinan otros pacientes.  
Diseñamos webs médicas con una página por tratamiento para posicionar en Google, fotos reales de tu equipo e instalaciones y formularios de cita sencillos.  
Qué incluye  
H3: Lo que lleva tu web  
- Una página optimizada por tratamiento  
- Formulario de cita y botón de WhatsApp  
- Presentación del equipo médico  
- Fotografía de instalaciones y equipo  
- Reseñas y casos de pacientes  
- Textos legales y de privacidad preparados  

**[SECCIÓN: Webs de clínicas que hemos hecho]**

Portfolio  
H2: Webs de clínicas que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de Clínicas Belice diseñada por Movida 360, vista en ordenador y móvil]  
H3: Clínicas Belice  
Medicina estética · Valencia y Palma  
Visitar la web →  
[Imagen: Web de Instituto Médico Ricart diseñada por Movida 360, vista en ordenador y móvil]  
H3: Instituto Médico Ricart  
Dermatología, medicina capilar y estética  
Visitar la web →  
[Imagen: Web de Dra. Virina González diseñada por Movida 360, vista en ordenador y móvil]  
H3: Dra. Virina González  
Cirugía plástica y estética  
Visitar la web →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre webs para clínicas  
P: ¿Podéis crear una página para cada tratamiento?  
R: Sí, es clave para posicionar: cada tratamiento tiene su propia página optimizada para lo que buscan tus pacientes.  
P: ¿La web permite pedir cita online?  
R: Sí, con formulario de cita, botón de WhatsApp o integración con tu sistema de citas.  
P: ¿Trabajáis con clínicas de fuera de Valencia?  
R: Sí, trabajamos con clínicas de toda España, como Clínicas Belice, con centros en Valencia y Palma.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Quieres más pacientes desde Google?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.6 https://movida360.eu/marketing-digital/diseno-web-valencia/paginas-web-hoteles/

- Título SEO (pestaña / Google): Diseño Web para Hoteles y Alojamientos | Movida 360
- Meta descripción (Google): Páginas web para hoteles, B&B y apartamentos turísticos: reservas directas, fotografía, tour virtual 360° y SEO. Pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Hoteles y alojamientos  
H1: Diseño web para hoteles que consigue reservas directas  
Webs para hoteles, B&B y apartamentos turísticos que enamoran desde la primera foto y llevan al huésped a reservar contigo, sin comisiones.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de Sleep'n Valencia diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Cada reserva directa es margen que no pagas a las plataformas]**

El reto  
H2: Cada reserva directa es margen que no pagas a las plataformas  
El huésped compara en Booking, Google y tu web. Si tu web transmite más confianza y le pone fácil reservar, la reserva es tuya y sin comisiones.  
Diseñamos webs de alojamiento con motor de reservas, fotografía profesional de habitaciones y un tour virtual 360° para que el huésped se vea allí.  
Qué incluye  
H3: Lo que lleva tu web  
- Integración con tu motor de reservas  
- Fotografía de habitaciones y zonas comunes  
- Tour virtual 360° del alojamiento  
- Web en varios idiomas  
- SEO para búsquedas turísticas  
- Ficha de Google optimizada  

**[SECCIÓN: Webs de alojamientos que hemos hecho]**

Portfolio  
H2: Webs de alojamientos que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de Sleep'n Valencia diseñada por Movida 360, vista en ordenador y móvil]  
H3: Sleep’n Valencia  
Hotel · Valencia  
Visitar la web →  
[Imagen: Web de City Garden B&B diseñada por Movida 360, vista en ordenador y móvil]  
H3: City Garden B&B  
Alojamiento · Valencia  
Visitar la web →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre webs para hoteles  
P: ¿Se puede integrar mi motor de reservas?  
R: Sí, integramos el motor de reservas que ya uses para que el huésped reserve sin salir de tu web.  
P: ¿Hacéis la web en varios idiomas?  
R: Sí, preparamos la web en los idiomas que necesiten tus huéspedes.  
P: ¿Incluye tour virtual 360°?  
R: Podemos hacerlo: somos fotógrafos Google Street View Trusted y lo integramos en tu web y en Google Maps.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Quieres más reservas directas?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.7 https://movida360.eu/marketing-digital/diseno-web-valencia/paginas-web-gimnasios/

- Título SEO (pestaña / Google): Diseño Web para Gimnasios y Centros Deportivos | Movida 360
- Meta descripción (Google): Páginas web para gimnasios, boxes y centros deportivos: actividades, horarios, alta online y fotos de tus instalaciones. Pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Gimnasios y centros deportivos  
H1: Diseño web para gimnasios y centros deportivos  
Webs para gimnasios, boxes, estudios y clubes deportivos que muestran tus instalaciones, tus actividades y facilitan el alta online.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de Atalanta Sport Club & Spa diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: El futuro socio quiere verse entrenando en tu centro]**

El reto  
H2: El futuro socio quiere verse entrenando en tu centro  
Antes de apuntarse, compara instalaciones, horarios, actividades y cuotas. Si no encuentra la información rápido, se va a otro gimnasio.  
Diseñamos webs deportivas con fotos y vídeos de tus salas, horarios claros, páginas por actividad y botones de alta y prueba gratuita.  
Qué incluye  
H3: Lo que lleva tu web  
- Páginas por actividad y servicio  
- Horarios y calendario de clases  
- Botón de alta online o prueba gratuita  
- Fotos, vídeos y tour 360° de las instalaciones  
- Varios centros en una misma web  
- SEO local por zona  

**[SECCIÓN: Webs de gimnasios y clubes que hemos hecho]**

Portfolio  
H2: Webs de gimnasios y clubes que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de Atalanta Sport Club & Spa diseñada por Movida 360, vista en ordenador y móvil]  
H3: Atalanta Sport Club & Spa  
Club deportivo · 3 centros  
Visitar la web →  
[Imagen: Web de Urban Six Fitness diseñada por Movida 360, vista en ordenador y móvil]  
H3: Urban Six Fitness  
Gimnasio · Valencia  
Visitar la web →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre webs para gimnasios  
P: ¿Se puede integrar el alta online?  
R: Sí, conectamos la web con tu sistema de altas o creamos formularios de alta y prueba gratuita.  
P: ¿Podemos mostrar varios centros?  
R: Sí, como en la web de Atalanta, con sus 3 centros, actividades y servicios.  
P: ¿Hacéis vídeos de las instalaciones?  
R: Sí, y también tours virtuales 360° para que el futuro socio recorra tu centro desde el móvil.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Quieres más socios desde tu web?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.8 https://movida360.eu/marketing-digital/diseno-web-valencia/tienda-online/

- Título SEO (pestaña / Google): Diseño de Tiendas Online en Valencia | Movida 360
- Meta descripción (Google): Creamos tu tienda online en Valencia con WooCommerce: catálogo, pagos, envíos, fotografía de producto y SEO. Pagas al ver tu tienda publicada.

**[HERO / CABECERA]**

Diseño web · Tiendas online  
H1: Diseño de tiendas online en Valencia  
Tiendas online rápidas, seguras y fáciles de gestionar para vender tus productos 24/7, con fotografía de producto hecha por nuestro equipo.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de Atalanta Sport Club & Spa diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Vender online es mucho más que subir productos]**

El reto  
H2: Vender online es mucho más que subir productos  
Un cliente compra cuando confía: buenas fotos, descripciones claras, envíos transparentes y un pago sin fricciones.  
Creamos tiendas con WooCommerce optimizadas para móvil y para Google, con fotografía de producto profesional y todo listo para empezar a vender.  
Qué incluye  
H3: Lo que lleva tu web  
- Catálogo, fichas de producto y carrito  
- Pagos con tarjeta y otros métodos  
- Gestión de envíos, stock y pedidos  
- Fotografía de producto profesional  
- SEO para categorías y productos  
- Correos automáticos de pedido  

**[SECCIÓN: Algunas webs que hemos hecho]**

Portfolio  
H2: Algunas webs que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de Atalanta Sport Club & Spa diseñada por Movida 360, vista en ordenador y móvil]  
H3: Atalanta Sport Club & Spa  
Club deportivo · 3 centros  
Visitar la web →  
[Imagen: Web de El Tarantín Chiflado diseñada por Movida 360, vista en ordenador y móvil]  
H3: El Tarantín Chiflado  
Hamburguesería premiada · Valencia  
Visitar la web →  
[Imagen: Web de Clínicas Belice diseñada por Movida 360, vista en ordenador y móvil]  
H3: Clínicas Belice  
Medicina estética · Valencia y Palma  
Visitar la web →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tiendas online  
P: ¿Con qué plataforma hacéis las tiendas online?  
R: Con WooCommerce sobre WordPress: sin comisiones por venta de la plataforma y fácil de gestionar.  
P: ¿Puedo gestionar los productos yo?  
R: Sí, te enseñamos a añadir productos, cambiar precios y gestionar pedidos.  
P: ¿Hacéis las fotos de los productos?  
R: Sí, la fotografía de producto es una de nuestras especialidades.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Empezamos a vender online?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.9 https://movida360.eu/marketing-digital/diseno-web-valencia/paginas-web-autonomos-pymes/

- Título SEO (pestaña / Google): Páginas Web para Autónomos y Pymes en Valencia | Movida 360
- Meta descripción (Google): Páginas web para autónomos y pequeñas empresas en Valencia: profesionales, rápidas y con SEO. Dominio gratis y pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Autónomos y pymes  
H1: Páginas web para autónomos y pymes  
Una web profesional para que te encuentren, confíen en ti y te contacten. Sin complicaciones: nosotros nos encargamos de todo y tú pagas cuando la ves publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de Dra. Virina González diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Sin web, tus clientes encuentran a tu competencia]**

El reto  
H2: Sin web, tus clientes encuentran a tu competencia  
Hoy casi todos buscan en Google antes de contratar a un profesional. Una web clara, rápida y con tus datos de contacto a mano marca la diferencia.  
Diseñamos webs para fontaneros, abogados, peluquerías, academias, tiendas de barrio y cualquier negocio que quiera más clientes, con SEO local para tu zona.  
Qué incluye  
H3: Lo que lleva tu web  
- Diseño profesional a medida  
- Botones de llamada y WhatsApp  
- Servicios, precios orientativos y zona de trabajo  
- Ficha de Google conectada  
- SEO local para tu ciudad  
- Dominio de regalo  

**[SECCIÓN: Algunas webs que hemos hecho]**

Portfolio  
H2: Algunas webs que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de Dra. Virina González diseñada por Movida 360, vista en ordenador y móvil]  
H3: Dra. Virina González  
Cirugía plástica y estética  
Visitar la web →  
[Imagen: Web de El Tarantín Chiflado diseñada por Movida 360, vista en ordenador y móvil]  
H3: El Tarantín Chiflado  
Hamburguesería premiada · Valencia  
Visitar la web →  
[Imagen: Web de Urban Six Fitness diseñada por Movida 360, vista en ordenador y móvil]  
H3: Urban Six Fitness  
Gimnasio · Valencia  
Visitar la web →  
[Imagen: Web de Insieme diseñada por Movida 360, vista en ordenador y móvil]  
H3: Insieme  
Restaurante mexicano · Valencia  
Visitar la web →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre webs para autónomos  
P: ¿Necesito una web si ya tengo redes sociales?  
R: Sí: la web es tuya, aparece en Google y transmite más confianza. Las redes ayudan, pero no sustituyen a tu web.  
P: ¿Qué necesito para empezar?  
R: Una llamada para conocer tu negocio. Nosotros nos encargamos de los textos, las fotos y la publicación.  
P: ¿Podéis hacer la web de cualquier tipo de negocio?  
R: Sí, adaptamos el diseño y el contenido a tu sector, sea cual sea.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Lista tu web profesional?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.10 https://movida360.eu/marketing-digital/diseno-web-valencia/diseno-web-torrent/

- Título SEO (pestaña / Google): Diseño Web en Torrent | Páginas Web para Negocios Locales
- Meta descripción (Google): Empresa de diseño web en Torrent (Valencia): webs para negocios locales con SEO, fotografía propia y dominio gratis. Pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Torrent, Valencia  
H1: Diseño web en Torrent para negocios locales  
Somos de Torrent: diseñamos webs para los negocios de nuestra ciudad y de l’Horta Sud, con trato cercano, fotografía propia y SEO local para que te encuentren tus vecinos.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de La Torreta 1888 diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Un equipo de diseño web a la vuelta de la esquina]**

El reto  
H2: Un equipo de diseño web a la vuelta de la esquina  
Estamos en Carrer del Camp de Morvedre, 22, en Torrent. Podemos reunirnos contigo, conocer tu negocio y hacer las fotos en persona.  
Trabajamos con comercios, restaurantes, clínicas y profesionales de Torrent, Picanya, Paiporta, Alaquàs, Aldaia y el resto de l’Horta Sud.  
Qué incluye  
H3: Lo que lleva tu web  
- Reunión presencial en Torrent  
- Fotografía de tu negocio en persona  
- SEO local para Torrent y alrededores  
- Ficha de Google optimizada  
- Botones de llamada y WhatsApp  
- Dominio de regalo  

**[SECCIÓN: Algunas webs que hemos hecho]**

Portfolio  
H2: Algunas webs que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de La Torreta 1888 diseñada por Movida 360, vista en ordenador y móvil]  
H3: La Torreta 1888  
Restaurante · Valencia  
Visitar la web →  
[Imagen: Web de Clínicas Belice diseñada por Movida 360, vista en ordenador y móvil]  
H3: Clínicas Belice  
Medicina estética · Valencia y Palma  
Visitar la web →  
[Imagen: Web de El Tarantín Chiflado diseñada por Movida 360, vista en ordenador y móvil]  
H3: El Tarantín Chiflado  
Hamburguesería premiada · Valencia  
Visitar la web →  
[Imagen: Web de Atalanta Sport Club & Spa diseñada por Movida 360, vista en ordenador y móvil]  
H3: Atalanta Sport Club & Spa  
Club deportivo · 3 centros  
Visitar la web →  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre diseño web en Torrent  
P: ¿Dónde estáis en Torrent?  
R: En Carrer del Camp de Morvedre, 22, 46900 Torrent (Valencia).  
P: ¿Trabajáis con negocios de pueblos cercanos?  
R: Sí, en toda l’Horta Sud y el área metropolitana de Valencia, y también en el resto de España.  
P: ¿Podemos reunirnos en persona?  
R: Sí, nos reunimos contigo en tu negocio o en nuestra oficina.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Tienes un negocio en Torrent?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.11 https://movida360.eu/marketing-digital/diseno-web-valencia/diseno-web-horta-nord/

- Título SEO (pestaña / Google): Diseño Web en l’Horta Nord | Alboraya, Burjassot, Moncada…
- Meta descripción (Google): Páginas web para negocios de l’Horta Nord: Alboraya, Burjassot, Godella, Moncada, Meliana, Puçol… Visita en persona y pagas al ver tu web publicada.

**[HERO / CABECERA]**

Diseño web · Horta Nord, Valencia  
H1: Diseño web en l’Horta Nord para negocios de la comarca  
Trabajamos cada semana en l’Horta Nord: nos acercamos a tu negocio, hacemos las fotos en persona y creamos una web pensada para que te encuentren los vecinos de tu municipio.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Web de Limbo Restaurante diseñada por Movida 360, vista en ordenador y móvil]  

**[SECCIÓN]**

H3: Pagas al ver tu web publicada  
Primero la diseñamos y la publicamos. Después pagas.  
H3: Dominio de regalo  
Tu dominio va incluido con el diseño. Solo pagas el hosting.  
H3: Fotografía y vídeo propios  
Normalmente hacemos nosotros las fotos y los vídeos de tu web.  

**[SECCIÓN: Tus clientes buscan en Google “cerca de mí”]**

El reto  
H2: Tus clientes buscan en Google “cerca de mí”  
Cuando alguien de Alboraya, Burjassot o Moncada busca un restaurante, una clínica o un taller, Google le muestra los negocios de su zona que tienen una web clara y una ficha bien trabajada. Si no apareces, ese cliente se va a otro.  
Es la zona donde más clientes tenemos: conocemos sus municipios y nos movemos por ellos a diario, así que podemos reunirnos contigo en tu negocio, hacer la sesión de fotos allí mismo y trabajar el SEO local de tu municipio.  
Qué incluye  
H3: Lo que lleva tu web  
- Visita y sesión de fotos en tu negocio  
- SEO local para tu municipio y la comarca  
- Ficha de Google optimizada  
- Botones de llamada, WhatsApp y cómo llegar  
- Web adaptada a móvil y rápida  
- Dominio de regalo y pago al ver tu web publicada  

**[SECCIÓN: Algunas webs que hemos hecho]**

Portfolio  
H2: Algunas webs que hemos hecho  
Proyectos reales que hemos diseñado.  
[Imagen: Web de Limbo Restaurante diseñada por Movida 360, vista en ordenador y móvil]  
H3: Limbo Restaurante  
Cocina mediterránea y café de especialidad  
Visitar la web →  
[Imagen: Web de Clínicas Belice diseñada por Movida 360, vista en ordenador y móvil]  
H3: Clínicas Belice  
Medicina estética · Valencia y Palma  
Visitar la web →  
[Imagen: Web de El Tarantín Chiflado diseñada por Movida 360, vista en ordenador y móvil]  
H3: El Tarantín Chiflado  
Hamburguesería premiada · Valencia  
Visitar la web →  
[Imagen: Web de Urban Six Fitness diseñada por Movida 360, vista en ordenador y móvil]  
H3: Urban Six Fitness  
Gimnasio · Valencia  
Visitar la web →  

**[SECCIÓN: Municipios de l’Horta Nord donde trabajamos]**

Zona de trabajo  
H2: Municipios de l’Horta Nord donde trabajamos  
Y también en Valencia ciudad y el resto del área metropolitana.  
Alboraya · Almàssera · Albalat dels Sorells · Alfara del Patriarca · Bonrepòs i Mirambell · Burjassot · Emperador · Foios · Godella · Massalfassar · Massamagrell · Meliana · Moncada · Museros · El Puig · La Pobla de Farnals · Puçol · Rafelbunyol · Rocafort · Tavernes Blanques · Vinalesa  

**[SECCIÓN: Cómo hacemos tu web]**

Proceso  
H2: Cómo hacemos tu web  
01  
H3: Briefing  
Conocemos tu negocio, tus clientes y a tu competencia en Google.  
02  
H3: Fotos y diseño  
Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.  
03  
H3: Publicación  
Construimos, optimizamos y publicamos tu web con tu dominio.  
04  
H3: Pago y formación  
Pagas cuando la ves publicada y te enseñamos a gestionarla.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre diseño web en l’Horta Nord  
P: ¿Venís a mi negocio en l’Horta Nord?  
R: Sí. Nos movemos a diario por la comarca: nos reunimos contigo en tu negocio y hacemos allí la sesión de fotos.  
P: ¿Podéis posicionar mi web en mi municipio?  
R: Sí, trabajamos el SEO local para que aparezcas cuando buscan tu servicio en tu municipio y alrededores, junto con tu ficha de Google.  
P: ¿Trabajáis también en Valencia ciudad?  
R: Sí, en Valencia ciudad, l’Horta Nord, l’Horta Sud y el resto de España.  
P: ¿Cuándo se paga la web?  
R: Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.  
P: ¿El dominio está incluido?  
R: Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.  

**[SECCIÓN: Webs para todo tipo de negocios]**

Por sector  
H2: Webs para todo tipo de negocios  
Conocemos lo que necesita cada sector para captar clientes en internet.  
H3: Restaurantes y hostelería  
Ver webs para restaurantes y hostelería →  
H3: Clínicas y centros médicos  
Ver webs para clínicas y centros médicos →  
H3: Hoteles y alojamientos  
Ver webs para hoteles y alojamientos →  
H3: Gimnasios y centros deportivos  
Ver webs para gimnasios y centros deportivos →  
H3: Tiendas online  
Ver webs para tiendas online →  
H3: Autónomos y pymes  
Ver webs para autónomos y pymes →  
Ver todo nuestro servicio de diseño web en Valencia →  
Diseño web en l’Horta Nord → · Diseño web en Torrent y l’Horta Sud →  

**[CTA FINAL]**

H2: ¿Tienes un negocio en l’Horta Nord?  
Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.12 https://movida360.eu/marketing-digital/seo-local-valencia/

- Título SEO (pestaña / Google): SEO Local en Valencia | Aparece en Google Maps
- Meta descripción (Google): SEO local en Valencia y l’Horta: optimizamos tu Perfil de Empresa de Google para aparecer en Google Maps. Resultados reales y revisión a 30 días.

**[HERO / CABECERA]**

Marketing digital · SEO local  
H1: SEO local en Valencia para que te encuentren en Google Maps  
Cuando alguien busca lo que ofreces cerca de él, Google le enseña tres negocios en el mapa. Trabajamos tu ficha de Google para que uno de ellos seas tú, y te lo demostramos con tus propias estadísticas.  
[BOTÓN] Revisar mi ficha de Google → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Estadísticas reales del Perfil de Empresa de Google de clientes de Movida 360]  

**[SECCIÓN: Lo que Google tiene en cuenta]**

Cómo funciona  
H2: Lo que Google tiene en cuenta  
Google decide qué negocios mostrar en el mapa por tres factores. La distancia no se puede cambiar; los otros dos, sí.  
- Relevancia: que tu ficha, tus categorías, tus servicios y tu web respondan exactamente a lo que buscan tus clientes.  
- Distancia: lo cerca que estás de quien busca. Por eso una ficha bien trabajada gana en su zona.  
- Prominencia: reseñas, fotos, actividad y menciones que demuestran que tu negocio es conocido y fiable.  

**[SECCIÓN: Todo lo que trabajamos en tu SEO local]**

Qué hacemos  
H2: Todo lo que trabajamos en tu SEO local  
H3: Perfil de Empresa optimizado  
Categorías, servicios, descripción, horarios, atributos y productos configurados a fondo.  
H3: Fotos y tour virtual 360°  
Fotografía profesional y tour 360° publicado como fotógrafos Google Street View Trusted.  
H3: Reseñas reales  
Estrategia y tarjetas NFC para que tus clientes te valoren en segundos.  
H3: Fichas duplicadas y PIN  
Eliminamos fichas que dividen tus búsquedas y corregimos la ubicación del negocio.  
H3: Web preparada para tu zona  
Páginas por servicio y por zona que refuerzan tu relevancia local.  
H3: Medición a los 30 días  
Comparamos tus estadísticas con el punto de partida y ajustamos.  

**[SECCIÓN: Así crecen las fichas de nuestros clientes]**

Resultados reales  
H2: Así crecen las fichas de nuestros clientes  
Capturas de sus Perfiles de Empresa de Google, comparadas con el mismo mes del año anterior. Publicadas con su permiso.  
[Imagen: Llamadas desde el Perfil de Empresa de Google de WAVEPOL: 94 en julio, +30,6 %]  
H3: WAVEPOL · +30,6 % llamadas  
Alquiler de barcos en la Marina de Valencia.  
[Imagen: Interacciones del Perfil de Empresa de Google de Cafetería Sa Calma: +40,4 %]  
H3: Sa Calma · +40,4 % interacciones  
Cafetería en Valencia, con una ficha duplicada eliminada.  
[Imagen: Interacciones del Perfil de Empresa de Google de Clinic Sur: +46 %]  
H3: Clinic Sur · +46 % interacciones  
Clínica dental en Murcia.  
Ver los casos completos →  

**[SECCIÓN: Cómo trabajamos tu SEO local]**

Proceso  
H2: Cómo trabajamos tu SEO local  
01  
H3: Auditoría  
Revisamos tu ficha, tu web, tus reseñas y a tus competidores en el mapa.  
02  
H3: Captura inicial  
Guardamos tus estadísticas actuales como punto de partida.  
03  
H3: Optimización  
Ficha, fotos, tour 360°, fichas duplicadas, PIN y web.  
04  
H3: Revisión a 30 días  
Medimos juntos el avance y ajustamos lo necesario.  

**[SECCIÓN: Valencia, l’Horta Nord y l’Horta Sud]**

Zona de trabajo  
H2: Valencia, l’Horta Nord y l’Horta Sud  
Nos movemos a diario por Valencia y l’Horta Nord, y tenemos oficina en Torrent. Conocemos cómo buscan los clientes de cada municipio y quién es tu competencia en el mapa.  
Webs y SEO en l’Horta Nord →  
Webs y SEO en Torrent y l’Horta Sud →  
[Imagen: Tour virtual 360 en Google Maps de un negocio local]  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre SEO local  
P: ¿Qué es el SEO local?  
R: Es el trabajo para que tu negocio aparezca en Google y Google Maps cuando alguien busca lo que ofreces cerca de donde está: “dentista en Alboraya”, “restaurante cerca de mí”, “gimnasio en Valencia”. Se apoya sobre todo en tu Perfil de Empresa de Google, tu web y tus reseñas.  
P: ¿Cómo decide Google qué negocios mostrar en el mapa?  
R: Google explica que se basa en tres factores: relevancia (si tu ficha encaja con lo que se busca), distancia (lo cerca que estás de quien busca) y prominencia (lo conocido que es tu negocio: reseñas, enlaces, menciones). Nosotros trabajamos la relevancia y la prominencia, que son las que se pueden mejorar.  
P: ¿Cuánto tarda en notarse el SEO local?  
R: Las mejoras en la ficha suelen empezar a notarse en pocas semanas. Por eso guardamos una captura de tus estadísticas antes de empezar y las revisamos contigo entre 20 y 30 días después.  
P: ¿Cuánto cuesta el SEO local en Valencia?  
R: Depende del estado de tu ficha, de tu competencia y de lo que haya que trabajar (fotos, tour 360°, web, fichas duplicadas). Te preparamos una propuesta a medida tras revisar tu perfil, sin compromiso.  
P: ¿Necesito una página web para aparecer en Google Maps?  
R: No es obligatorio, pero ayuda mucho: una web con tu información, tus servicios y tu zona refuerza tu relevancia y la confianza de quien te encuentra.  
P: Tengo fichas duplicadas o el PIN de mi negocio mal ubicado, ¿podéis solucionarlo?  
R: Sí. Gestionamos la eliminación de fichas duplicadas o falsas que dividen tus búsquedas y corregimos la ubicación del PIN y las indicaciones para que los clientes lleguen sin perderse.  
P: ¿Compráis reseñas?  
R: No. Las reseñas falsas van contra las normas de Google y pueden hacer que suspendan tu ficha. Te ayudamos a conseguir reseñas reales, por ejemplo con nuestras tarjetas NFC de reseñas.  
P: ¿En qué zonas trabajáis?  
R: En Valencia ciudad, l’Horta Nord, l’Horta Sud y el resto de España.  

**[SECCIÓN: Refuerza tu presencia local]**

Servicios relacionados  
H2: Refuerza tu presencia local  
H3: Tours virtuales 360°  
El contenido que más diferencia tu ficha de Google.  
Ver tours virtuales →  
H3: Diseño web  
Una web que confirma a Google y a tus clientes que eres la mejor opción.  
Ver diseño web →  
H3: Fotografía de producto  
Fotos que hacen que tu ficha destaque entre la competencia.  
Ver fotografía →  

**[CTA FINAL]**

H2: ¿Revisamos tu ficha de Google?  
Te decimos qué está frenando tu negocio en Google Maps y cómo mejorarlo, sin compromiso.  
[BOTÓN] Revisar mi ficha → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.13 https://movida360.eu/marketing-digital/fotografia-producto-valencia/

- Título SEO (pestaña / Google): Fotografía de Producto y Gastronómica en Valencia
- Meta descripción (Google): Fotografía de producto, gastronómica y de bebidas en Valencia para tu web, tienda online, carta y redes. Sesiones sencillas o producciones elaboradas.

**[HERO / CABECERA]**

Marketing digital · Fotografía  
H1: Fotografía de producto y gastronómica en Valencia  
Fotos que hacen que tus productos y tus platos se vendan solos: para tu web, tu tienda online, tu carta y tus redes. Nos desplazamos a tu negocio con todo el equipo.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Fotografía gastronómica de platos realizada por Movida 360]  

**[SECCIÓN: Una sesión a la medida de tu objetivo]**

Dos niveles  
H2: Una sesión a la medida de tu objetivo  
No todos los negocios necesitan lo mismo: adaptamos la producción a lo que quieres conseguir.  
H3: Sesión sencilla  
Fotos limpias, bien iluminadas y homogéneas, perfectas para tu tienda online, tu catálogo, tu carta o el día a día en redes.  
[Elemento insertado: about:blank]  
Ejemplo: fotografía de producto de bebidas.  
H3: Producción elaborada  
Estilismo, ambientación y dirección de arte para campañas, lanzamientos y marcas que quieren una imagen premium.  
[Elemento insertado: about:blank]  
Ejemplo: proyecto de fotografía gastronómica FOOD.  

**[SECCIÓN: Fotografía para cada necesidad]**

Qué fotografiamos  
H2: Fotografía para cada necesidad  
H3: Producto para tienda online  
Fichas de producto que transmiten calidad y reducen dudas antes de comprar.  
H3: Gastronomía y bebidas  
Platos, cócteles y bebidas para cartas, webs de restaurante y delivery.  
H3: Espacios y equipo  
Tu local y las personas que hay detrás, para generar confianza.  

**[SECCIÓN: De la sesión a tus redes sociales]**

[Imagen: Fotografía para redes sociales de Delorean Lounge en Valencia]  
Contenido para redes  
H2: De la sesión a tus redes sociales  
Las fotos y vídeos de cada sesión alimentan tus redes durante semanas. Si lo necesitas, también nos encargamos de la gestión.  
Ver gestión de redes sociales →  

**[SECCIÓN: Cómo trabajamos]**

Proceso  
H2: Cómo trabajamos  
01  
H3: Briefing  
Definimos qué fotos necesitas, para qué canales y con qué estilo.  
02  
H3: Preproducción  
Preparamos estilismo, ambientación y lista de tomas.  
03  
H3: Sesión  
Nos desplazamos a tu negocio con el equipo de iluminación.  
04  
H3: Edición y entrega  
Retocamos y te entregamos las fotos optimizadas para cada uso.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre fotografía de producto  
P: ¿Cuánto cuesta una sesión de fotografía de producto en Valencia?  
R: Depende del número de productos o platos, del nivel de producción (sencillo o elaborado) y de dónde se haga la sesión. Te preparamos un presupuesto a medida y sin compromiso.  
P: ¿Dónde se hace la sesión?  
R: Normalmente en tu negocio: nos desplazamos con el equipo de iluminación por Valencia, l’Horta Nord, l’Horta Sud y alrededores.  
P: ¿Qué diferencia hay entre una sesión sencilla y una elaborada?  
R: La sencilla busca fotos limpias y homogéneas para tu tienda online, tu carta o tus redes. La elaborada incluye estilismo, ambientación y dirección de arte para campañas, lanzamientos o una imagen de marca premium.  
P: ¿Para qué puedo usar las fotos?  
R: Te las entregamos editadas y optimizadas para tu web, tu tienda online, tus redes sociales, tu ficha de Google y las plataformas de delivery.  
P: ¿Hacéis también vídeo?  
R: Sí, grabamos vídeos cortos de producto y de tus platos para redes sociales y para tu web.  
P: ¿Hacéis fotos para restaurantes y cartas?  
R: Sí, la fotografía gastronómica es una de nuestras especialidades: platos, bebidas, local y equipo.  

**[SECCIÓN: Saca el máximo partido a tus fotos]**

Más servicios  
H2: Saca el máximo partido a tus fotos  
H3: Diseño web para restaurantes  
Tu carta y tus platos en una web que llena mesas.  
Ver webs para restaurantes →  
H3: Tiendas online  
Tus productos, bien fotografiados, vendiendo 24/7.  
Ver tiendas online →  
H3: Redes sociales  
Contenido constante y de calidad para tu marca.  
Ver redes sociales →  
Ver más proyectos en nuestro Behance →  

**[CTA FINAL]**

H2: ¿Hacemos tu próxima sesión?  
Cuéntanos qué necesitas fotografiar y te preparamos una propuesta.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.14 https://movida360.eu/marketing-digital/redes-sociales-valencia/

- Título SEO (pestaña / Google): Gestión de Redes Sociales y Community Manager en Valencia
- Meta descripción (Google): Community manager en Valencia: estrategia, fotografía y vídeo propios, publicación, gestión de la comunidad y campañas en Meta para restaurantes, clínicas y negocios.

**[HERO / CABECERA]**

Marketing digital · Redes sociales  
H1: Gestión de redes sociales en Valencia con contenido propio  
Nos encargamos de tus redes de principio a fin: estrategia, fotos y vídeos hechos por nuestro equipo, publicación, comunidad y publicidad. Tú te dedicas a tu negocio.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Cuentas de Instagram gestionadas por Movida 360]  

**[SECCIÓN]**

H3: Contenido propio  
Fotografía y vídeo hechos en tu negocio, no imágenes de banco.  
H3: Certificación de Meta  
Community manager con certificación oficial de Meta.  
H3: Resultados medidos  
Revisamos las métricas y ajustamos la estrategia.  

**[SECCIÓN: Todo lo que hacemos por tus redes]**

Qué incluye  
H2: Todo lo que hacemos por tus redes  
Un community manager que conoce tu negocio y una producción audiovisual propia trabajando juntos.  
- Auditoría de tus redes y de tu competencia  
- Estrategia y línea gráfica de tu marca  
- Calendario editorial de publicaciones  
- Sesiones de fotografía y vídeo, incluidos reels  
- Publicación y gestión de la comunidad  
- Campañas de publicidad en Instagram y Facebook  
- Análisis de métricas y mejora continua  

**[SECCIÓN: Algunas de las redes que llevamos]**

Cuentas que gestionamos  
H2: Algunas de las redes que llevamos  
Clínicas, estética, hostelería y ocio. Capturas publicadas con autorización de cada cliente.  
[Imagen: Perfil de Instagram de la Dra. Angélica Bouret gestionado por Movida 360]  
H3: Dra. Angélica Bouret  
@dra.angelicabouret →  
[Imagen: Perfil de Instagram de Clínica Oral Dental gestionado por Movida 360]  
H3: Clínica Oral Dental  
@clinicaoraldental →  
[Imagen: Perfil de Instagram de Delorean Lounge gestionado por Movida 360]  
H3: Delorean Lounge  
@deloreanlounge →  
[Imagen: Perfil de Instagram de Duboh Lashes & Beauty gestionado por Movida 360]  
H3: Duboh Lashes & Beauty  
@duboh_lashesbeauty →  
[Imagen: Perfil de Instagram de Plumero Show gestionado por Movida 360]  
H3: Plumero Show  
@plumeroshow →  
[Imagen: Contenido en vídeo para Instagram creado por Movida 360]  
H3: Contenido en vídeo  
@dra.angelicabouret →  

**[SECCIÓN: Fotos y vídeos que paran el scroll]**

[Imagen: Fotografía para redes sociales de Delorean Lounge en Valencia]  
Producción propia  
H2: Fotos y vídeos que paran el scroll  
La diferencia entre unas redes que funcionan y otras que no está en el contenido. Por eso hacemos nosotros las sesiones de fotografía y vídeo en tu negocio: platos, productos, tratamientos, equipo y ambiente.  
Ver fotografía de producto y gastronómica →  
Ver nuestro portafolio en Behance →  

**[SECCIÓN: Redes sociales para cada tipo de negocio]**

Para quién  
H2: Redes sociales para cada tipo de negocio  
H3: Restaurantes y bares  
Platos, ambiente y eventos que llenan mesas y reservas.  
H3: Clínicas y estética  
Contenido que explica tratamientos y genera confianza.  
H3: Belleza y bienestar  
Resultados, antes y después y un día a día que engancha.  
H3: Ocio y eventos  
Planes, fiestas y experiencias que la gente quiere compartir.  

**[SECCIÓN: Cómo trabajamos tus redes]**

Proceso  
H2: Cómo trabajamos tus redes  
01  
H3: Auditoría  
Analizamos tus redes, tu público y a tu competencia.  
02  
H3: Estrategia  
Definimos objetivos, tono, línea gráfica y calendario.  
03  
H3: Contenido  
Hacemos las fotos y los vídeos y preparamos cada publicación.  
04  
H3: Medición  
Revisamos los resultados y ajustamos la estrategia.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre la gestión de redes sociales  
P: ¿Qué hace un community manager?  
R: Define la estrategia de tus redes, planifica el calendario, crea y publica el contenido, responde a tu comunidad y mide los resultados para mejorar cada mes.  
P: ¿Cuánto cuesta la gestión de redes sociales en Valencia?  
R: Depende de cuántas redes gestionemos, de la frecuencia de publicación y de si incluye sesiones de fotografía y vídeo o campañas de publicidad. Te preparamos una propuesta a medida y sin compromiso.  
P: ¿En qué redes sociales trabajáis?  
R: Principalmente en Instagram y Facebook, y en las redes donde esté tu público, como TikTok o LinkedIn.  
P: ¿Hacéis vosotros las fotos y los vídeos?  
R: Sí. Hacemos sesiones de fotografía y vídeo en tu negocio para que tus redes tengan contenido propio y de calidad, no imágenes de banco.  
P: ¿Gestionáis también campañas de publicidad en Instagram y Facebook?  
R: Sí, creamos y optimizamos campañas en Meta para conseguir más alcance, mensajes y clientes.  
P: ¿Cuándo se notan los resultados en redes sociales?  
R: Las redes son un trabajo constante: en los primeros meses se ve la mejora en contenido y alcance, y los resultados en clientes llegan con la continuidad y, si se necesita, con publicidad.  
P: ¿Trabajáis con negocios fuera de Valencia?  
R: Sí. Estamos en Valencia y trabajamos con negocios de l’Horta Nord, l’Horta Sud y el resto de España.  

**[SECCIÓN: Completa tu presencia online]**

Más servicios  
H2: Completa tu presencia online  
H3: Diseño web  
Una web a la que llevar todo el tráfico de tus redes.  
Ver diseño web →  
H3: SEO local  
Que también te encuentren en Google Maps.  
Ver SEO local →  
H3: Fotografía de producto  
Sesiones sencillas o producciones elaboradas.  
Ver fotografía →  

**[CTA FINAL]**

H2: ¿Hablamos de tus redes?  
Te proponemos una estrategia a medida para tu negocio, sin compromiso.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.15 https://movida360.eu/tours-virtuales/

- Título SEO (pestaña / Google): Tours Virtuales 360° en Valencia | Google Street View
- Meta descripción (Google): Fotógrafos Google Street View Trusted en Valencia. Tour 360°, ficha de Google optimizada y revisión a 30 días. Pago único al publicar.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Google Street View Trusted · Valencia y toda España  
H1: Tours virtuales 360° en Valencia para que te elijan antes de entrar  
Tour 360°, actualización de Street View y optimización de tu ficha de Google en un solo servicio. Pago único, sin cuotas, y no pagas nada hasta que tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN]**

Desde 2020  
Fotógrafos Google Street View Trusted  
Al publicar  
Pagas cuando tu tour está online  
Pago único  
Sin cuotas mensuales  
30 días  
Revisión de resultados incluida  

**[SECCIÓN: Un tour virtual para cada tipo de negocio]**

Sectores  
H2: Un tour virtual para cada tipo de negocio  
Cada espacio se fotografía de forma distinta. Adaptamos el recorrido a lo que tu cliente quiere ver antes de decidirse.  
[Imagen: Tour virtual 360 de la terraza de un restaurante en Valencia]  
H3: Restaurantes y bares  
Que tus comensales vean el ambiente, las mesas y la terraza antes de reservar.  
Tours para restaurantes →  
[Imagen: Tour virtual 360 de una habitación de hotel]  
H3: Hoteles y alojamientos  
Habitaciones, zonas comunes e instalaciones: menos dudas y más reservas directas.  
Tours para hoteles →  
[Imagen: Recorrido virtual 360 de una vivienda para inmobiliaria]  
H3: Inmobiliarias  
Visitas virtuales que filtran curiosos y traen compradores e inquilinos realmente interesados.  
Tours para inmobiliarias →  
[Imagen: Tour virtual 360 de un centro de estética]  
H3: Clínicas, tiendas y comercios  
Transmite profesionalidad y confianza enseñando tus instalaciones tal y como son.  
Tours para clínicas →  
Tours para comercios y ocio →  
[Imagen: Tour virtual 360 de la sala de musculación de un gimnasio en Valencia]  
H3: Gimnasios y centros deportivos  
Salas, maquinaria y zonas de entrenamiento: que el futuro socio se vea entrenando ahí antes de apuntarse.  
Tours para gimnasios →  
[Imagen: Fachada de un gimnasio en Valencia fotografiada en 360 para Google Street View]  
H3: Fachadas y exteriores  
Tu entrada y tu calle en Street View para que te reconozcan al llegar y nadie se pierda.  

**[SECCIÓN: Fotógrafos Google Street View Trusted]**

[Imagen: Equipo de Movida 360 con chaquetas de Google Street View Trusted en la revista Asínomás (Guaranda, Ecuador)]  
Nuestro equipo en la revista Asínomás (Guaranda, Ecuador).  
Certificados por Google  
H2: Fotógrafos Google Street View Trusted  
Desde 2020 formamos parte del programa de fotógrafos de confianza de Google Street View: cumplimos sus estándares de calidad para capturar y publicar imágenes 360° directamente en tu ficha de Google Maps.  
Empezamos en Ecuador, donde la revista Asínomás contó nuestro proyecto para actualizar Street View en Guaranda, y expandimos nuestra presencia en todo el país. Luego ampliamos nuestro recorrido y hoy tenemos presencia en Argentina, Costa Rica, México y España. Nuestro objetivo es claro: ayudar a los negocios locales a destacar en Google Maps.  
Tu negocio destaca en las búsquedas locales y tus clientes pueden recorrerlo desde el móvil antes de visitarte.  
Ver tour virtual para Google Street View →  

**[SECCIÓN: Pruébalo: tours publicados en Google Maps]**

Ejemplos reales  
H2: Pruébalo: tours publicados en Google Maps  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte. Así lo verán tus clientes desde Google.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Mucho más que fotos 360°: un servicio completo para Google]**

Qué incluye  
H2: Mucho más que fotos 360°: un servicio completo para Google  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
H3: Tour 360° y actualización de Street View  
Sesión fotográfica profesional bajo los estándares de Google Street View Trusted, con el espacio despejado para que luzca impecable.  
H3: Ficha de Google optimizada  
Configuramos a fondo tu perfil de empresa en Google y trabajamos el SEO local para que aparezcas más y conviertas visitas en clientes.  
H3: Código para tu web  
Te entregamos el código HTML del recorrido publicado para insertarlo en tu web, o que lo haga tu agencia en minutos.  
H3: Fichas duplicadas o falsas  
Si detectamos perfiles duplicados que dividen tus búsquedas, gestionamos su eliminación para que toda la fuerza vaya a tu ficha oficial.  
H3: Fotos para redes, web y OTAs  
Material fotográfico en alta calidad listo para tus redes sociales, promociones y plataformas de reservas.  
H3: Kit de reseñas NFC  
Tarjeta NFC para que tus clientes te dejen una reseña en Google acercando el móvil, sin buscar ni escribir enlaces.  
H3: Garantía y revisión a los 30 días  
Antes de empezar guardamos una captura de tu perfil de Google. Entre 20 y 30 días después de publicar, revisamos juntos las estadísticas, medimos el impacto real y hacemos los ajustes necesarios.  

**[SECCIÓN: Resultados medidos en Google]**

Casos reales  
H2: Resultados medidos en Google  
Un tour 360° y una ficha bien configurada siguen trabajando para el negocio mes tras mes. Estos son datos reales de los Perfiles de Empresa de nuestros clientes, comparados con el mismo mes del año anterior.  
H3: WAVEPOL  
Alquiler de barcos · Marina de Valencia  
+30,6 %  
llamadas desde Google en julio 2026 frente a julio 2025 (en junio: +2 %)  
−17 % → +17 %  
interacciones con el perfil frente al año anterior, de junio a julio  
20.418  
personas vieron su perfil en julio (+32,9 %)  
Ver su perfil en Google Maps →  
H3: Cafetería Sa Calma  
Cafetería · Valencia  
+40,4 %  
interacciones con el perfil en agosto 2026 frente a agosto 2025  
+40,5 %  
solicitudes de cómo llegar (104 en el mes)  
+20 %  
llamadas desde Google  
1 ficha duplicada  
eliminada: su perfil oficial pasó a concentrar todas las búsquedas  
Ver su perfil en Google Maps →  
H3: Clinic Sur  
Clínica dental · Murcia  
+46 %  
interacciones con el perfil en junio 2026 frente a junio 2025  
+41,3 %  
solicitudes de cómo llegar (65 en el mes)  
+5,9 %  
llamadas desde Google  
Ver su perfil en Google Maps →  
Trabajamos en toda España: también confían en nosotros alojamientos, gimnasios, restaurantes y comercios de todo tipo. Pregúntanos y te mostramos resultados según tu nicho de negocio.  
Fuente: Perfil de Empresa de Google de cada cliente.  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour en Google Maps, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[SECCIÓN: Completa tu presencia online]**

Movida 360  
H2: Completa tu presencia online  
Tres líneas de negocio, un mismo objetivo: que más clientes te encuentren, te elijan y te recuerden.  
H3: Marketing digital  
SEO local, diseño web y redes sociales para convertir esas visitas de Google en clientes.  
Ver marketing digital →  
H3: Eventos y experiencias 360°  
Videomatón 360°, espejo mágico y fotomatón para bodas y eventos de empresa.  
Ver experiencias para eventos →  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre los tours virtuales 360°  
P: ¿Qué es Google Street View Trusted?  
R: Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿El tour se puede insertar en mi web?  
R: Sí. Además de publicarlo en Google Maps, te facilitamos el enlace o el código para integrarlo en tu web y compartirlo en redes sociales.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Cuánto cuesta un tour virtual?  
R: Depende del tamaño del espacio y de lo que incluya el servicio. Tras la visita te enviamos una propuesta cerrada, sin sorpresas.  
P: ¿Tengo que cerrar el negocio durante la sesión?  
R: Recomendamos hacerla con el espacio despejado para que luzca impecable. La programamos en el momento que menos afecte a tu actividad.  
P: ¿Trabajáis fuera de Valencia?  
R: Sí. Estamos en Valencia, pero realizamos tours virtuales 360° en toda España.  
P: Tengo fichas duplicadas en Google Maps o problemas con el PIN de ubicación, ¿podéis ayudarme?  
R: Sí. Las fichas duplicadas o falsas dividen tus búsquedas y reseñas. Gestionamos su eliminación y te damos soporte para evitar que vuelvan a aparecer, así como los movimientos necesarios del PIN o la corrección de indicaciones para que las personas lleguen a tu negocio sin perderse.  

**[CTA FINAL]**

H2: Haz que tus clientes entren en tu negocio desde Google  
Pide tu presupuesto de tour virtual 360° sin compromiso.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.16 https://movida360.eu/tours-virtuales/google-street-view/

- Título SEO (pestaña / Google): Actualizar Google Street View de tu Negocio | Movida 360
- Meta descripción (Google): Cómo actualizar el Street View de tu negocio y mostrar tu interior en Google Maps con un tour 360° profesional. Fotógrafos Google Street View Trusted desde 2020.

**[HERO / CABECERA]**

Tours virtuales · Google Street View  
H1: Cómo actualizar Google Street View de tu negocio  
Si al buscar tu negocio en Google Maps aparecen imágenes antiguas, oscuras o ninguna, puedes cambiarlo: te explicamos cómo funciona Street View para empresas y cómo publicamos tu interior en 360°.  
[BOTÓN] Actualizar mi Street View → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Fachada de un negocio fotografiada en 360 para Google Street View]  

**[SECCIÓN: Street View también puede entrar en tu negocio]**

Qué es  
H2: Street View también puede entrar en tu negocio  
Además de las calles, Google Maps permite mostrar el interior de los negocios con imágenes 360° conectadas: el cliente entra desde la calle, recorre tu local y decide si visitarte. Antes este programa se llamaba Google Business View.  
Aparece en tu ficha de Google, en Google Maps y en Street View, y puedes insertarlo en tu web.  
H3: Fotos de usuarios o tour profesional  
- Fotos de usuarios: sueltas, a menudo antiguas, mal iluminadas o que no muestran lo mejor de tu local.  
- Tour profesional: recorrido completo y conectado, con buena luz y nitidez, que muestra tu negocio como quieres que lo vean.  

**[SECCIÓN: Así publicamos tu negocio en Street View]**

Cómo se hace  
H2: Así publicamos tu negocio en Street View  
01  
H3: Revisión de tu ficha  
Comprobamos qué imágenes tiene hoy tu negocio y el estado de tu perfil.  
02  
H3: Captura 360°  
Fotografiamos interior, entrada y fachada con equipo profesional y el espacio despejado.  
03  
H3: Conexión y publicación  
Unimos los puntos de vista y los publicamos en tu ficha con las herramientas oficiales de Google.  
04  
H3: Medición  
Revisamos tus estadísticas a los 30 días frente al punto de partida.  

**[SECCIÓN: Fotógrafos de confianza de Google desde 2020]**

Por qué un fotógrafo Trusted  
H2: Fotógrafos de confianza de Google desde 2020  
Google reconoce como Trusted a los fotógrafos que cumplen sus estándares de calidad para publicar en Street View. Formamos parte del programa desde 2020 y hemos publicado tours en España, Latinoamérica y Europa.  
Ver nuestro portfolio internacional →  
H3: Errores que evitamos  
- Imágenes 360° de baja calidad hechas con el móvil  
- Recorridos mal conectados en los que el cliente se pierde  
- Fichas duplicadas que dividen tus visitas  
- El PIN del negocio en una ubicación incorrecta  

**[SECCIÓN: Tours publicados en Google Street View]**

Ejemplos  
H2: Tours publicados en Google Street View  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Resultados que ves en tu propio perfil]**

Cómo se mide  
H2: Resultados que ves en tu propio perfil  
En tu Perfil de Empresa de Google puedes ver las personas que han visto tu ficha, las búsquedas, las llamadas y las solicitudes de cómo llegar. Comparamos esas cifras con el mismo mes del año anterior para descontar la temporada.  
Ver casos reales →  
[Imagen: Llamadas desde el Perfil de Empresa de Google de un cliente: +30,6 %]  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre Google Street View para empresas  
P: ¿Qué es Google Street View para empresas?  
R: Es la posibilidad de mostrar el interior de tu negocio en Google Maps con imágenes 360° navegables, conectadas al mapa, igual que las calles de Street View. Antes se conocía como Google Business View.  
P: ¿Cómo actualizo el Street View de mi negocio?  
R: Un fotógrafo profesional captura tu local en 360°, conecta los puntos de vista y los publica con las herramientas oficiales de Google en tu ficha. Así sustituyes imágenes antiguas o de baja calidad por un recorrido actual.  
P: ¿Cuánto tarda en aparecer el tour en Google Maps?  
R: Tras la publicación, Google procesa las imágenes y suelen aparecer en tu ficha en poco tiempo, aunque a veces tarda algunos días.  
P: Ya hay fotos 360° subidas por clientes, ¿sirve de algo hacer un tour profesional?  
R: Sí. Las fotos de usuarios suelen ser sueltas, antiguas o de baja calidad. Un tour profesional, completo y conectado muestra tu negocio como tú quieres que lo vean.  
P: ¿Qué significa ser fotógrafo Google Street View Trusted?  
R: Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares de calidad para publicar en Street View. Formamos parte de él desde 2020.  
P: ¿Se puede fotografiar también la fachada y la calle?  
R: Sí. Incluimos la entrada y el exterior para que tus clientes reconozcan el local y lleguen sin perderse.  
P: ¿Cómo se paga?  
R: Con un pago único, sin cuotas mensuales, cuando el tour ya está publicado en tu ficha de Google.  

**[SECCIÓN: Ejemplos por tipo de negocio]**

Por sector  
H2: Ejemplos por tipo de negocio  
H3: Restaurantes y cafeterías  
Ver tours para restaurantes y cafeterías →  
H3: Hoteles y alojamientos  
Ver tours para hoteles y alojamientos →  
H3: Clínicas y centros de estética  
Ver tours para clínicas y centros de estética →  
H3: Inmobiliarias y alquiler vacacional  
Ver tours para inmobiliarias y alquiler vacacional →  
H3: Gimnasios y centros deportivos  
Ver tours para gimnasios y centros deportivos →  
H3: Comercios, belleza y ocio  
Ver tours para comercios, belleza y ocio →  
Ver todo sobre tours virtuales 360° →  
Ver SEO local para Google Maps →  

**[CTA FINAL]**

H2: ¿Actualizamos el Street View de tu negocio?  
Pago único cuando tu tour está publicado. Pide tu presupuesto sin compromiso.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.17 https://movida360.eu/tours-virtuales/tour-virtual-restaurantes/

- Título SEO (pestaña / Google): Tour Virtual 360 para Restaurantes y Cafeterías | Movida 360
- Meta descripción (Google): Tour virtual 360° en Google Maps para restaurantes, bares y cafeterías: que vean tu local antes de reservar. Street View Trusted. Pagas al publicar.

**[HERO / CABECERA]**

Tours virtuales 360° · Restaurantes y cafeterías  
H1: Tour virtual 360° para restaurantes y cafeterías  
Tus clientes eligen dónde comer mirando fotos en Google Maps. Con un tour 360° recorren tu sala y tu terraza desde el móvil y reservan contigo con más confianza.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Tour virtual 360 del interior de Sib Café]  

**[SECCIÓN]**

H3: Pagas al publicar  
Pago único, sin cuotas, cuando el tour ya está en Google.  
H3: Street View Trusted  
Fotógrafos de confianza de Google desde 2020.  
H3: Revisión a 30 días  
Comparamos tus estadísticas con el punto de partida.  

**[SECCIÓN: El ambiente vende tanto como la carta]**

Por qué  
H2: El ambiente vende tanto como la carta  
Antes de reservar, la gente quiere saber cómo es tu local: si hay terraza, si es tranquilo, si cabe un grupo, si es ideal para una cita. Con unas pocas fotos no se lo cuentas.  
Un tour 360° publicado en Google Maps responde a todas esas dudas en segundos y hace que tu ficha destaque frente a los restaurantes de tu zona.  
H3: Lo que gana tu negocio  
- Más clics y llamadas desde Google Maps  
- Más confianza para reservar grupos y celebraciones  
- Tu terraza y tu sala, tal y como son  
- Contenido para tu web y tus redes  

**[SECCIÓN: Restaurantes y cafeterías que hemos fotografiado]**

Galería  
H2: Restaurantes y cafeterías que hemos fotografiado  
Panorámicas reales de tours que hemos publicado.  
[Imagen: Tour virtual 360 de la decoración floral de Sib Café]  
[Imagen: Tour virtual 360 de la terraza de un restaurante en Valencia]  
[Imagen: Tour virtual 360 del comedor de un restaurante]  
[Imagen: Tour virtual 360 de la barra de una cafetería]  
[Imagen: Tour virtual 360 de un restaurante mexicano]  
[Imagen: Tour virtual 360 de la terraza de un restaurante]  

**[SECCIÓN: Tours publicados en Google Maps]**

Pruébalo  
H2: Tours publicados en Google Maps  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Cafetería Sa Calma: +40,4 % de interacciones]**

Caso real  
H2: Cafetería Sa Calma: +40,4 % de interacciones  
Tras publicar su tour y optimizar su ficha, y eliminar una ficha duplicada que dividía sus búsquedas, su perfil oficial pasó a concentrar todas las visitas. En agosto de 2026 creció un 40,4 % en interacciones y un 40,5 % en solicitudes de cómo llegar frente al año anterior.  
Ver más casos reales →  
[Imagen: Interacciones del Perfil de Empresa de Google de Cafetería Sa Calma: +40,4 %]  

**[SECCIÓN: Mucho más que fotos 360°]**

Qué incluye  
H2: Mucho más que fotos 360°  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
- Sesión 360° y actualización de Street View  
- Perfil de Empresa de Google optimizado  
- Código HTML para insertar el tour en tu web  
- Eliminación de fichas duplicadas y corrección del PIN  
- Fotos para redes, web y plataformas  
- Kit de reseñas NFC  
- Revisión de resultados a los 30 días  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tours virtuales para restaurantes  
P: ¿Tengo que cerrar el restaurante durante la sesión?  
R: Recomendamos hacerla con el local vacío para que luzca impecable, normalmente antes de abrir o en tu día de descanso.  
P: ¿Se puede fotografiar también la terraza y la fachada?  
R: Sí. Incluimos los espacios que más venden: entrada, sala, barra y terraza, para que el cliente reconozca tu local al llegar.  
P: ¿Sirve para recibir más reservas de grupos?  
R: Sí. Ver el espacio real da confianza para reservar celebraciones, comidas de empresa y grupos.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Qué significa que seáis Google Street View Trusted?  
R: Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿Puedo poner el tour en mi web y en mis redes?  
R: Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.  

**[SECCIÓN: Tours virtuales para cada tipo de negocio]**

Por sector  
H2: Tours virtuales para cada tipo de negocio  
H3: Hoteles y alojamientos  
Ver tours para hoteles y alojamientos →  
H3: Clínicas y centros de estética  
Ver tours para clínicas y centros de estética →  
H3: Inmobiliarias y alquiler vacacional  
Ver tours para inmobiliarias y alquiler vacacional →  
H3: Gimnasios y centros deportivos  
Ver tours para gimnasios y centros deportivos →  
H3: Comercios, belleza y ocio  
Ver tours para comercios, belleza y ocio →  
Ver todo sobre tours virtuales 360° →  
Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →  

**[CTA FINAL]**

H2: ¿Que vean tu restaurante antes de reservar?  
Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.18 https://movida360.eu/tours-virtuales/tour-virtual-hoteles/

- Título SEO (pestaña / Google): Tour Virtual 360 para Hoteles y Alojamientos | Movida 360
- Meta descripción (Google): Tour virtual 360° para hoteles, B&B y apartamentos: habitaciones y zonas comunes en Google Maps y en tu web para conseguir más reservas directas.

**[HERO / CABECERA]**

Tours virtuales 360° · Hoteles y alojamientos  
H1: Tour virtual 360° para hoteles y alojamientos  
Que el huésped recorra tus habitaciones y zonas comunes antes de reservar, desde Google Maps o desde tu web, y reserve directamente contigo.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Tour virtual 360 de una habitación de hotel]  

**[SECCIÓN]**

H3: Pagas al publicar  
Pago único, sin cuotas, cuando el tour ya está en Google.  
H3: Street View Trusted  
Fotógrafos de confianza de Google desde 2020.  
H3: Revisión a 30 días  
Comparamos tus estadísticas con el punto de partida.  

**[SECCIÓN: El huésped quiere verse allí antes de reservar]**

Por qué  
H2: El huésped quiere verse allí antes de reservar  
Al comparar alojamientos, el huésped busca certezas: el tamaño real de la habitación, las vistas, la recepción, la piscina o el desayuno. Las dudas hacen que acabe reservando en otro sitio.  
Un tour 360° en tu ficha de Google y en tu web muestra el alojamiento tal y como es, transmite confianza y empuja la reserva directa, sin comisiones.  
H3: Lo que gana tu negocio  
- Más reservas directas desde Google y tu web  
- Menos dudas y menos cancelaciones  
- Habitaciones y zonas comunes tal y como son  
- Fotos para tu web y plataformas de reservas  

**[SECCIÓN: Alojamientos que hemos fotografiado]**

Galería  
H2: Alojamientos que hemos fotografiado  
Panorámicas reales de tours que hemos publicado.  
[Imagen: Tour virtual 360 de una habitación de hotel]  
[Imagen: Tour virtual 360 de una habitación de alojamiento]  
[Imagen: Tour virtual 360 del restaurante de un alojamiento]  

**[SECCIÓN: Tours publicados en Google Maps]**

Pruébalo  
H2: Tours publicados en Google Maps  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Mucho más que fotos 360°]**

Qué incluye  
H2: Mucho más que fotos 360°  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
- Sesión 360° y actualización de Street View  
- Perfil de Empresa de Google optimizado  
- Código HTML para insertar el tour en tu web  
- Eliminación de fichas duplicadas y corrección del PIN  
- Fotos para redes, web y plataformas  
- Kit de reseñas NFC  
- Revisión de resultados a los 30 días  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tours virtuales para hoteles  
P: ¿Qué espacios del hotel conviene incluir?  
R: Fachada, recepción, los tipos de habitación, baños, zonas comunes, restaurante, piscina o terraza: todo lo que el huésped quiere ver antes de decidir.  
P: ¿Se puede poner el tour en Booking u otras plataformas?  
R: Te entregamos fotos de alta calidad para tus plataformas, y el tour para tu ficha de Google y tu web, donde consigues la reserva directa.  
P: ¿Hacéis también tours de casas rurales y apartamentos turísticos?  
R: Sí. Para viviendas, casas rurales y alquiler vacacional tenemos una página específica de tours para inmobiliarias y alojamientos turísticos.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Qué significa que seáis Google Street View Trusted?  
R: Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿Puedo poner el tour en mi web y en mis redes?  
R: Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.  

**[SECCIÓN: Tours virtuales para cada tipo de negocio]**

Por sector  
H2: Tours virtuales para cada tipo de negocio  
H3: Restaurantes y cafeterías  
Ver tours para restaurantes y cafeterías →  
H3: Clínicas y centros de estética  
Ver tours para clínicas y centros de estética →  
H3: Inmobiliarias y alquiler vacacional  
Ver tours para inmobiliarias y alquiler vacacional →  
H3: Gimnasios y centros deportivos  
Ver tours para gimnasios y centros deportivos →  
H3: Comercios, belleza y ocio  
Ver tours para comercios, belleza y ocio →  
Ver todo sobre tours virtuales 360° →  
Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →  

**[CTA FINAL]**

H2: ¿Más reservas directas para tu alojamiento?  
Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.19 https://movida360.eu/tours-virtuales/tour-virtual-clinicas/

- Título SEO (pestaña / Google): Tour Virtual 360 para Clínicas y Centros de Estética
- Meta descripción (Google): Tour virtual 360° para clínicas dentales, médicas y centros de estética: que el paciente conozca tus instalaciones en Google Maps antes de pedir cita.

**[HERO / CABECERA]**

Tours virtuales 360° · Clínicas y centros de estética  
H1: Tour virtual 360° para clínicas y centros de estética  
Un paciente pide cita donde siente confianza. Con un tour 360° conoce tu recepción, tus salas y tu equipo desde Google Maps antes de llamarte.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Tour virtual 360 de la recepción de una clínica]  

**[SECCIÓN]**

H3: Pagas al publicar  
Pago único, sin cuotas, cuando el tour ya está en Google.  
H3: Street View Trusted  
Fotógrafos de confianza de Google desde 2020.  
H3: Revisión a 30 días  
Comparamos tus estadísticas con el punto de partida.  

**[SECCIÓN: La confianza empieza antes de la primera visita]**

Por qué  
H2: La confianza empieza antes de la primera visita  
En salud y estética, el paciente investiga mucho antes de decidir: quiere ver unas instalaciones cuidadas, modernas y limpias, y saber dónde va a estar.  
Un tour 360° publicado en tu ficha de Google transmite profesionalidad, reduce la incertidumbre de la primera visita y hace que tu clínica destaque frente a las de tu zona.  
H3: Lo que gana tu negocio  
- Más confianza para pedir la primera cita  
- Instalaciones y equipamiento a la vista  
- Más llamadas y solicitudes desde Google Maps  
- Contenido para tu web y tus redes  

**[SECCIÓN: Clínicas que hemos fotografiado]**

Galería  
H2: Clínicas que hemos fotografiado  
Panorámicas reales de tours que hemos publicado.  
[Imagen: Tour virtual 360 de la recepción de una clínica]  
[Imagen: Tour virtual 360 de una cabina de un centro de estética]  

**[SECCIÓN: Tours publicados en Google Maps]**

Pruébalo  
H2: Tours publicados en Google Maps  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Clinic Sur: +46 % de interacciones]**

Caso real  
H2: Clinic Sur: +46 % de interacciones  
Clínica dental en Murcia: en junio de 2026 su Perfil de Empresa de Google creció un 46 % en interacciones y un 41,3 % en solicitudes de cómo llegar frente al mismo mes del año anterior.  
Ver más casos reales →  
[Imagen: Interacciones del Perfil de Empresa de Google de Clinic Sur: +46 %]  

**[SECCIÓN: Mucho más que fotos 360°]**

Qué incluye  
H2: Mucho más que fotos 360°  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
- Sesión 360° y actualización de Street View  
- Perfil de Empresa de Google optimizado  
- Código HTML para insertar el tour en tu web  
- Eliminación de fichas duplicadas y corrección del PIN  
- Fotos para redes, web y plataformas  
- Kit de reseñas NFC  
- Revisión de resultados a los 30 días  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tours virtuales para clínicas  
P: ¿Se respeta la privacidad de los pacientes?  
R: Sí. Hacemos la sesión con la clínica vacía, sin pacientes, y fotografiamos solo los espacios que tú decidas mostrar.  
P: ¿Qué espacios de la clínica conviene mostrar?  
R: Fachada, recepción, sala de espera y una o varias salas de tratamiento o gabinetes, para que el paciente sepa a dónde va.  
P: ¿Trabajáis con clínicas dentales y de medicina estética?  
R: Sí, trabajamos con clínicas dentales, consultas médicas y centros de medicina estética en Valencia, Murcia y el resto de España.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Qué significa que seáis Google Street View Trusted?  
R: Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿Puedo poner el tour en mi web y en mis redes?  
R: Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.  

**[SECCIÓN: Tours virtuales para cada tipo de negocio]**

Por sector  
H2: Tours virtuales para cada tipo de negocio  
H3: Restaurantes y cafeterías  
Ver tours para restaurantes y cafeterías →  
H3: Hoteles y alojamientos  
Ver tours para hoteles y alojamientos →  
H3: Inmobiliarias y alquiler vacacional  
Ver tours para inmobiliarias y alquiler vacacional →  
H3: Gimnasios y centros deportivos  
Ver tours para gimnasios y centros deportivos →  
H3: Comercios, belleza y ocio  
Ver tours para comercios, belleza y ocio →  
Ver todo sobre tours virtuales 360° →  
Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →  

**[CTA FINAL]**

H2: ¿Que tus pacientes conozcan tu clínica antes de venir?  
Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.20 https://movida360.eu/tours-virtuales/tour-virtual-inmobiliarias/

- Título SEO (pestaña / Google): Tour Virtual 360 para Inmobiliarias y Alquiler Vacacional
- Meta descripción (Google): Tour virtual 360° para inmobiliarias, viviendas en venta o alquiler, casas rurales y apartamentos turísticos: visitas virtuales que filtran curiosos.

**[HERO / CABECERA]**

Tours virtuales 360° · Inmobiliarias y alquiler vacacional  
H1: Tour virtual 360° para inmobiliarias y alquiler vacacional  
Visitas virtuales para viviendas en venta o alquiler, casas rurales y apartamentos turísticos. El interesado recorre cada estancia desde el móvil y solo visita en persona si de verdad le encaja.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Tour virtual 360 de un dormitorio]  

**[SECCIÓN]**

H3: Pagas al publicar  
Pago único, sin cuotas, cuando el tour ya está en Google.  
H3: Street View Trusted  
Fotógrafos de confianza de Google desde 2020.  
H3: Revisión a 30 días  
Comparamos tus estadísticas con el punto de partida.  

**[SECCIÓN: Menos visitas perdidas, más operaciones cerradas]**

Por qué  
H2: Menos visitas perdidas, más operaciones cerradas  
Cada visita presencial a una vivienda que no encaja con el cliente es tiempo perdido para la agencia y para el propietario. Un tour 360° deja que el interesado vea la distribución real, la luz y los acabados antes de llamar.  
En alquiler vacacional y casas rurales, el huésped quiere saber exactamente cómo es el alojamiento. Un recorrido 360° genera confianza y empuja la reserva.  
H3: Lo que gana tu negocio  
- Filtra a los curiosos antes de la visita presencial  
- Distribución, luz y acabados tal y como son  
- Enlace para tu web, tus anuncios y tus redes  
- Más confianza para reservar alojamientos turísticos  

**[SECCIÓN: Espacios que hemos fotografiado en 360°]**

Galería  
H2: Espacios que hemos fotografiado en 360°  
Panorámicas reales de tours que hemos publicado.  
[Imagen: Tour virtual 360 de un dormitorio]  
[Imagen: Tour virtual 360 de un dormitorio con salón]  
[Imagen: Fotografía 360 de una fachada y su calle]  

**[SECCIÓN: Tours publicados en Google Maps]**

Pruébalo  
H2: Tours publicados en Google Maps  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Mucho más que fotos 360°]**

Qué incluye  
H2: Mucho más que fotos 360°  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
- Sesión 360° y actualización de Street View  
- Perfil de Empresa de Google optimizado  
- Código HTML para insertar el tour en tu web  
- Eliminación de fichas duplicadas y corrección del PIN  
- Fotos para redes, web y plataformas  
- Kit de reseñas NFC  
- Revisión de resultados a los 30 días  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tours virtuales para inmobiliarias  
P: ¿Puedo poner el tour en mis anuncios y en mi web?  
R: Sí. Te entregamos el enlace y el código del tour para tu web, tus anuncios y tus redes sociales.  
P: ¿Se publican las viviendas particulares en Google Maps?  
R: Las viviendas particulares en venta o alquiler se comparten mediante enlace, en tu web y en tus anuncios. Los alojamientos turísticos, casas rurales y oficinas de la inmobiliaria sí pueden publicarse en Google Maps.  
P: ¿Trabajáis con agencias que tienen muchas viviendas?  
R: Sí, organizamos las sesiones para fotografiar varias viviendas y te entregamos cada tour listo para publicar.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Qué significa que seáis Google Street View Trusted?  
R: Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿Puedo poner el tour en mi web y en mis redes?  
R: Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.  

**[SECCIÓN: Tours virtuales para cada tipo de negocio]**

Por sector  
H2: Tours virtuales para cada tipo de negocio  
H3: Restaurantes y cafeterías  
Ver tours para restaurantes y cafeterías →  
H3: Hoteles y alojamientos  
Ver tours para hoteles y alojamientos →  
H3: Clínicas y centros de estética  
Ver tours para clínicas y centros de estética →  
H3: Gimnasios y centros deportivos  
Ver tours para gimnasios y centros deportivos →  
H3: Comercios, belleza y ocio  
Ver tours para comercios, belleza y ocio →  
Ver todo sobre tours virtuales 360° →  
Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →  

**[CTA FINAL]**

H2: ¿Vendes o alquilas viviendas?  
Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.21 https://movida360.eu/tours-virtuales/tour-virtual-gimnasios/

- Título SEO (pestaña / Google): Tour Virtual 360 para Gimnasios y Centros Deportivos
- Meta descripción (Google): Tour virtual 360° para gimnasios, boxes y centros deportivos: salas, maquinaria y vestuarios en Google Maps para conseguir más socios. Pagas al publicar.

**[HERO / CABECERA]**

Tours virtuales 360° · Gimnasios y centros deportivos  
H1: Tour virtual 360° para gimnasios y centros deportivos  
El futuro socio quiere ver tus salas, tus máquinas y tus zonas de entrenamiento antes de apuntarse. Con un tour 360° las recorre desde Google Maps.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN]**

H3: Pagas al publicar  
Pago único, sin cuotas, cuando el tour ya está en Google.  
H3: Street View Trusted  
Fotógrafos de confianza de Google desde 2020.  
H3: Revisión a 30 días  
Comparamos tus estadísticas con el punto de partida.  

**[SECCIÓN: Nadie se apunta a un gimnasio sin verlo]**

Por qué  
H2: Nadie se apunta a un gimnasio sin verlo  
Antes de elegir gimnasio, la gente compara instalaciones, espacio, maquinaria y ambiente. Si solo enseñas un par de fotos, te comparan con quien enseña más.  
Un tour 360° muestra todo tu centro, sala a sala, y convierte tu ficha de Google en una visita guiada abierta las 24 horas.  
H3: Lo que gana tu negocio  
- Más visitas y altas desde Google Maps  
- Tus instalaciones, sala a sala  
- Diferenciación frente a otros gimnasios de la zona  
- Contenido para tu web y redes  

**[SECCIÓN: Gimnasios que hemos fotografiado]**

Galería  
H2: Gimnasios que hemos fotografiado  
Panorámicas reales de tours que hemos publicado.  

**[SECCIÓN: Mucho más que fotos 360°]**

Qué incluye  
H2: Mucho más que fotos 360°  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
- Sesión 360° y actualización de Street View  
- Perfil de Empresa de Google optimizado  
- Código HTML para insertar el tour en tu web  
- Eliminación de fichas duplicadas y corrección del PIN  
- Fotos para redes, web y plataformas  
- Kit de reseñas NFC  
- Revisión de resultados a los 30 días  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tours virtuales para gimnasios  
P: ¿Cuándo se hace la sesión en un gimnasio?  
R: En la franja con menos socios, normalmente a primera hora o al cierre, para que las salas se vean despejadas.  
P: ¿Podemos mostrar varias salas y actividades?  
R: Sí: musculación, peso libre, funcional, boxeo, piscina o vestuarios, conectados en un mismo recorrido.  
P: ¿Sirve para centros con varias sedes?  
R: Sí, hacemos un tour para cada sede y optimizamos la ficha de Google de cada una.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Qué significa que seáis Google Street View Trusted?  
R: Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿Puedo poner el tour en mi web y en mis redes?  
R: Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.  

**[SECCIÓN: Tours virtuales para cada tipo de negocio]**

Por sector  
H2: Tours virtuales para cada tipo de negocio  
H3: Restaurantes y cafeterías  
Ver tours para restaurantes y cafeterías →  
H3: Hoteles y alojamientos  
Ver tours para hoteles y alojamientos →  
H3: Clínicas y centros de estética  
Ver tours para clínicas y centros de estética →  
H3: Inmobiliarias y alquiler vacacional  
Ver tours para inmobiliarias y alquiler vacacional →  
H3: Comercios, belleza y ocio  
Ver tours para comercios, belleza y ocio →  
Ver todo sobre tours virtuales 360° →  
Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →  

**[CTA FINAL]**

H2: ¿Más socios desde Google Maps?  
Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.22 https://movida360.eu/tours-virtuales/tour-virtual-comercios/

- Título SEO (pestaña / Google): Tour Virtual 360 para Comercios, Peluquerías y Ocio
- Meta descripción (Google): Tour virtual 360° para tiendas, peluquerías, centros de estética, galerías y negocios de ocio: tu local en Google Maps para atraer más clientes.

**[HERO / CABECERA]**

Tours virtuales 360° · Comercios, belleza y ocio  
H1: Tour virtual 360° para comercios, belleza y ocio  
Peluquerías, centros de estética, tiendas, galerías y negocios de ocio: deja que tus clientes entren en tu local desde Google Maps antes de venir.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  
[Imagen: Tour virtual 360 del interior de una peluquería]  

**[SECCIÓN]**

H3: Pagas al publicar  
Pago único, sin cuotas, cuando el tour ya está en Google.  
H3: Street View Trusted  
Fotógrafos de confianza de Google desde 2020.  
H3: Revisión a 30 días  
Comparamos tus estadísticas con el punto de partida.  

**[SECCIÓN: Un cliente que ya ha visto tu local llega con confianza]**

Por qué  
H2: Un cliente que ya ha visto tu local llega con confianza  
Cuando alguien busca una peluquería, una tienda o un plan de ocio cerca, Google le muestra varios negocios. El que enseña su espacio real gana la comparación.  
Un tour 360° transmite profesionalidad, ayuda a reconocer la entrada al llegar y hace que tu ficha destaque frente a la competencia de tu zona.  
H3: Lo que gana tu negocio  
- Tu ficha destaca en las búsquedas de tu zona  
- Más confianza antes de la primera visita  
- Clientes que reconocen tu local al llegar  
- Contenido para tu web y tus redes  

**[SECCIÓN: Comercios y espacios que hemos fotografiado]**

Galería  
H2: Comercios y espacios que hemos fotografiado  
Panorámicas reales de tours que hemos publicado.  
[Imagen: Tour virtual 360 de la zona de espera de una peluquería]  
[Imagen: Tour virtual 360 de la fachada de una peluquería]  
[Imagen: Tour virtual 360 de un centro comercial con galería de arte]  
[Imagen: Tour virtual 360 del patio de una galería de arte]  
[Imagen: Tour virtual 360 del restaurante de un centro comercial]  
[Imagen: Tour virtual 360 de un centro de estética]  

**[SECCIÓN: Tours publicados en Google Maps]**

Pruébalo  
H2: Tours publicados en Google Maps  
Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.  
[Elemento insertado: about:blank]  
[Elemento insertado: about:blank]  

**[SECCIÓN: Mucho más que fotos 360°]**

Qué incluye  
H2: Mucho más que fotos 360°  
Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.  
- Sesión 360° y actualización de Street View  
- Perfil de Empresa de Google optimizado  
- Código HTML para insertar el tour en tu web  
- Eliminación de fichas duplicadas y corrección del PIN  
- Fotos para redes, web y plataformas  
- Kit de reseñas NFC  
- Revisión de resultados a los 30 días  

**[SECCIÓN: Así es el proceso]**

Proceso  
H2: Así es el proceso  
01  
H3: Visita y propuesta  
Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.  
02  
H3: Sesión 360°  
Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.  
03  
H3: Publicación  
Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.  
04  
H3: Revisión a 30 días  
Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre tours virtuales para comercios  
P: ¿Funciona para negocios pequeños?  
R: Sí. En una peluquería o una tienda pequeña el tour es rápido de hacer y marca mucho la diferencia frente a la competencia del barrio.  
P: ¿Se incluye la fachada?  
R: Sí, la entrada y la calle ayudan a que el cliente reconozca tu local al llegar.  
P: ¿Sirve para espacios grandes como galerías o centros comerciales?  
R: Sí, conectamos todas las zonas en un único recorrido navegable.  
P: ¿Tengo que pagar por adelantado?  
R: No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.  
P: ¿Qué significa que seáis Google Street View Trusted?  
R: Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.  
P: ¿Puedo poner el tour en mi web y en mis redes?  
R: Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.  

**[SECCIÓN: Tours virtuales para cada tipo de negocio]**

Por sector  
H2: Tours virtuales para cada tipo de negocio  
H3: Restaurantes y cafeterías  
Ver tours para restaurantes y cafeterías →  
H3: Hoteles y alojamientos  
Ver tours para hoteles y alojamientos →  
H3: Clínicas y centros de estética  
Ver tours para clínicas y centros de estética →  
H3: Inmobiliarias y alquiler vacacional  
Ver tours para inmobiliarias y alquiler vacacional →  
H3: Gimnasios y centros deportivos  
Ver tours para gimnasios y centros deportivos →  
Ver todo sobre tours virtuales 360° →  
Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →  

**[CTA FINAL]**

H2: ¿Que tus clientes entren en tu local desde Google?  
Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.23 https://movida360.eu/eventos/

- Título SEO (pestaña / Google): Alquiler para Eventos y Bodas en Valencia | Experiencias 360
- Meta descripción (Google): Experiencias para bodas, comuniones y eventos de empresa en Valencia: videomatón 360°, espejo mágico, fotomosaico y fotomatones con asistente durante el evento.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Bodas · Comuniones · Eventos de empresa  
H1: Experiencias 360° para bodas y eventos en Valencia  
Videomatón 360°, espejo mágico, fotomatón y fotomosaico personalizados con tu estilo o tu marca. Diversión garantizada para tus invitados y recuerdos que se llevan a casa.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN]**

+10  
Máquinas disponibles  
+7 años  
De experiencia en eventos  
Ilimitadas  
Fotos durante el servicio  
100%  
Personalizable con tu marca  

**[SECCIÓN: Elige la experiencia para tu evento]**

Nuestras experiencias  
H2: Elige la experiencia para tu evento  
Todas se personalizan con el diseño de tu boda, tu evento o el logo de tu empresa.  
H3: Videomatón 360°  
Plataforma giratoria que graba vídeos en cámara lenta 360° listos para compartir en redes al momento con un QR. La sensación de cualquier fiesta.  
Ver videomatón 360° →  
H3: Espejo mágico  
Espejo de cuerpo entero con marco dorado: animaciones en pantalla, diseño personalizado e impresión instantánea con un acabado elegante.  
Ver espejo mágico →  
H3: Fotomatón Ibiza  
Columna con pantalla grande y marco LED: fotos ilimitadas en 10×15 o tira 15×5, con atrezo y alfombra roja.  
Ver fotomatón Ibiza →  
H3: Fotomatón low cost  
Nuestro fotomatón más compacto: fotos impresas sin límite, fotos digitales al instante y vídeos entrevista 4K.  
Ver fotomatón low cost →  
H3: Pack espejo mágico + videomatón  
Las dos experiencias más pedidas en el mismo evento, con asistentes para las dos máquinas.  
Ver el pack →  
H3: Fotomosaico  
Las fotos de tus invitados forman, pieza a pieza, una gran imagen final que os lleváis de recuerdo.  
Ver fotomosaico →  
Ver todos nuestros fotomatones en Valencia →  

**[SECCIÓN: Para cualquier celebración]**

Tipos de evento  
H2: Para cualquier celebración  
H3: Bodas  
El rincón favorito de los invitados y un recuerdo único para los novios.  
H3: Comuniones y cumpleaños  
Diversión para pequeños y mayores, con diseños a juego con la fiesta.  
H3: Eventos de empresa  
Lanzamientos, ferias y cenas corporativas con tu marca en cada foto y vídeo.  
H3: Fallas y fiestas  
Anima casales, fiestas patronales y eventos populares de Valencia.  

**[SECCIÓN: Reservar es muy sencillo]**

Cómo funciona  
H2: Reservar es muy sencillo  
01  
H3: Consulta  
Dinos la fecha, el lugar y el tipo de evento.  
02  
H3: Personalización  
Diseñamos plantillas y marcos a tu medida.  
03  
H3: Montaje  
Llevamos e instalamos el equipo en tu evento.  
04  
H3: Recuerdos  
Tus invitados se llevan sus fotos y vídeos al momento.  

**[SECCIÓN: Además de eventos]**

Movida 360  
H2: Además de eventos  
Tres líneas de negocio, un mismo objetivo: que más clientes te encuentren, te elijan y te recuerden.  
H3: Tours virtuales 360°  
Muestra tu salón de celebraciones, restaurante u hotel en Google Maps con un recorrido 360°.  
Ver tours virtuales →  
H3: Marketing digital  
SEO local, web y redes sociales para que más clientes encuentren tu negocio.  
Ver marketing digital →  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre nuestras experiencias para eventos  
P: ¿Con cuánta antelación debo reservar?  
R: Cuanto antes mejor, sobre todo para bodas en temporada alta. Consulta disponibilidad para tu fecha sin compromiso.  
P: ¿Dónde dais servicio?  
R: En Valencia capital y toda la provincia, y también en otros puntos de España bajo consulta.  
P: ¿Se puede personalizar con nuestro diseño o logo?  
R: Sí. Personalizamos plantillas, marcos y pantallas con los colores, nombres o el logo de tu evento.  
P: ¿Qué necesitáis en el lugar del evento?  
R: Un espacio para la instalación y una toma de corriente. Te indicamos las medidas exactas según la experiencia que elijas.  

**[CTA FINAL]**

H2: ¿Tienes fecha? Consulta disponibilidad  
Cuéntanos tu evento y te enviamos presupuesto sin compromiso.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.24 https://movida360.eu/eventos/fotomatones-valencia/

- Título SEO (pestaña / Google): Fotomatones en Valencia (Videomaton-Espejomágico-Fotomosaico
- Meta descripción (Google): Descubre Nuestros Fotomatones en Valencia y Captura Momentos Únicos. Variedad de Servicios para Bodas, Eventos Corporativos y Celebraciones.

**[HERO / CABECERA]**

H1: Fotomatones en Valencia  

**[SECCIÓN: Fotomatones]**

H6: 01  
H2: Fotomatones  
H2: ¡Captura Momentos Inolvidables con Nuestros Fotomatones en Valencia!  

**[SECCIÓN: ¿Por Qué Elegir Nuestros Fotomatones en Valencia?]**

En Movida 360, elevamos la experiencia de tus eventos con nuestros Fotomatones en Valencia, convirtiéndolos en momentos inolvidables de diversión y alegría. ¿Quieres que tu evento destaque? Aquí te presentamos la mejor manera.  
H2: ¿Por Qué Elegir Nuestros Fotomatones en Valencia?  
[Imagen: alquiler-fotomaton]  
- Personalización a Tu Estilo:Personalizamos los Fotomatones en Valencia en color y con el logo de tu marca, empresa o el motivo de tu evento, asegurando que cada foto sea una extensión única de tu identidad.  
- Álbum de Fotos Incluido:Al igual que el espejo mágico, nuestro Fotomatón viene con un álbum de fotos que documenta cada risa y momento especial, creando un recuerdo tangible que atesorarás para siempre.  
- Fotos Ilimitadas en Dos Formatos:La diversidad es clave. Ofrecemos fotos ilimitadas en dos formatos, 10X15 y 15X5, para adaptarnos a tus preferencias y garantizar que cada invitado se lleve a casa un recuerdo único.  
Perfecto para Todo Tipo de Eventos:  
- Eventos Empresariales:Ideal para lanzamientos de marcas, eventos corporativos y cualquier ocasión que desee dejar una impresión duradera.  
- Celebraciones Personales:Desde comuniones y bautizos hasta cumpleaños y bodas, nuestro Fotomatón agrega diversión y alegría a cualquier celebración.  

**[SECCIÓN]**

[BOTÓN] Cotizar → https://movida360.eu/contacto/  

**[SECCIÓN]**

[Imagen: Fotomaton para bodas]  
[Imagen: Fotomaton para fallas]  
[Imagen: Fotomaton para fiestas]  

**[SECCIÓN]**

H3: Experiencia y Beneficios de nuestros fotomatones  

**[SECCIÓN]**

[Imagen sin texto alternativo]  
[Imagen: fotomaton para eventos]  
[Imagen sin texto alternativo]  
- Más de 10 Máquinas:Contamos con una flota de más de 10 máquinas para garantizar la disponibilidad en tus eventos.  
- 7 Años de Experiencia Nacional:Con más de 7 años de experiencia en eventos corporativos y bodas a nivel nacional, somos tu mejor elección para un servicio de Fotomatón confiable y profesional en Valencia y sus alrededores  
- Interacción Garantizada:Los Fotomatones crean un punto focal interactivo, fomentando la participación y la conexión entre los asistentes.  
- Accesibilidad y Buen Precio:Ofrecemos opciones accesibles sin comprometer la calidad. Garantizamos la mejor relación calidad-precio en Valencia.  

**[SECCIÓN]**

H3: ¿Cómo funciona nuestro fotomatón?  

**[SECCIÓN]**

[Vídeo]  
¡Vive la experiencia de un evento inolvidable para ti y tus invitados!  

**[SECCIÓN]**

[BOTÓN] Cotizar fotomatón → https://movida360.eu/contacto/  

**[SECCIÓN: Fotomatón 360°]**

H6: 02  
H5: Videomatones  
H2: Fotomatón 360°  
[Vídeo]  
Videomaton 360  
Si buscas una experiencia de vídeo única para tu próximo evento en Valencia, ¡has llegado al lugar indicado! Presentamos el fotomatón 360, la primera plataforma de vídeo en 360 grados en Valencia.  
Características Exclusivas del Fotomatón 360:  
- Videos en 360 Grados:Ofrecemos la oportunidad de capturar momentos únicos y especiales con videos en 360 grados. Tus invitados disfrutarán de una experiencia visual envolvente e inolvidable.  
- Compartir en Redes Sociales:Los videos y boomerangs pueden descargarse fácilmente a través de código QR, permitiendo a los invitados compartir sus momentos destacados en las redes sociales y ser tendencia.  
- Versatilidad de Efectos:Desde cámara lenta hasta cámara rápida, el fotomatón 360 ofrece una variedad de efectos para personalizar los videos. Además, tus invitados pueden agregar la música que prefieran.  

**[SECCIÓN]**

[Imagen: fotomatones en Valencia]  
[Imagen: Videomaton 360]  
[Imagen: Alquiler de videomaton]  
[Imagen: Videomatones valencia]  

**[SECCIÓN]**

[BOTÓN] Cotizar → https://wa.link/gos3ar  

**[SECCIÓN]**

H3: ¿Cómo Funciona el fotomatón 360?  

**[SECCIÓN]**

- Subida a la Plataforma 360:Tus invitados se suben a la plataforma 360 grados, donde un brazo giratorio crea videos increíbles con diferentes efectos.  
- Descarga Rápida y Sencilla:Al bajarse de la plataforma, los invitados obtienen su video en menos de un minuto. Pueden elegir enviarlo por WhatsApp, AirDrop, QR o correo, ¡todo de manera fácil y rápida!  
- Servicios incluidos  
2 o 3 horas de Servicio con azafatas profesionales asistiendo y animando a los participantes, atrezos increíbles y divertidos, música en los videos, descarga de videos al momento con tecnología QR, transporte y un vídeo final editado con los mejores momentos en el videomatón 360.  
[Imagen sin texto alternativo]  
Videomatón 360  

**[SECCIÓN]**

[BOTÓN] Cotizar Videomatón 360 → https://wa.link/gos3ar  

**[SECCIÓN: Alquiler de Fotomatón Espejo mágico en Valencia]**

H2: Alquiler de Fotomatón Espejo mágico en Valencia  

**[SECCIÓN]**

- ¿Qué es un espejo mágico?  
- Lo que ofrece un espejo mágico  
- ¿Cómo funciona el espejo mágico?  
El Espejo Mágico, también conocido como «Magic Mirror» en inglés, es una versión moderna y divertida del tradicional fotomatón. A diferencia de los fotomatones convencionales, el Espejo Mágico se presenta como un espejo de cuerpo completo con funciones interactivas y capacidades táctiles. Sumérgete en una experiencia única con nuestro Fotomatón Espejo Mágico en Valencia. Con nosotros, cada evento se transforma en momentos llenos de diversión y risas, capturados para toda la vida. ¡Descubre cómo esta experiencia innovadora puede hacer que tus recuerdos sean aún más especiales!  
- Diversión y Risas Ilimitadas:Con nuestros divertidos accesorios, cada foto se convierte en una obra maestra de risas y momentos espontáneos.  
- Impresiones Instantáneas:Imprime tus fotos al instante y llévalas contigo, creando recuerdos tangibles que perdurarán mucho después del evento.  
- Experiencia Única en Valencia:El Fotomatón Espejo Mágico ofrece una experiencia de pantalla táctil de 95 pulgadas, permitiendo a los invitados verse a cuerpo completo, firmar la foto desde la pantalla, colocar emojis y interactuar en tiempo real con sus fotos divertidas.  
- Interacción en Tiempo Real:Los invitados pueden firmar, agregar emojis y interactuar con sus fotos mientras se capturan.  
- Pantalla Táctil de 95 Pulgadas:La pantalla táctil de gran tamaño agrega un elemento llamativo, permitiendo a los invitados verse a cuerpo completo y disfrutar de una experiencia interactiva.  
- Variedad de Servicios y Packs:Adaptamos nuestros servicios a tus necesidades, ofreciendo packs ideales para eventos corporativos, bodas, comuniones, bautizos, fallas y fiestas.  

**[SECCIÓN]**

[Imagen: photo-espejo]  
H3: Fotomatón Espejo mágico  
[Imagen: fotomaton_espejo_]  
H3: Fotomatón Espejo  
[Imagen: fotomaton-espejo-valencia]  
H3: Espejo mágico  

**[SECCIÓN]**

[BOTÓN] Cotizar Espejo Mágico → https://wa.link/8q2hwd  

**[SECCIÓN: FotoMosaico en Valencia]**

H6: 03  
H5: FotoMosaico  
H2: FotoMosaico en Valencia  
[Vídeo]  
Enriquece tu evento corporativo, boda o celebración con nuestro innovador servicio de Fotomosaico en Valencia. Transformamos momentos en arte interactivo, permitiendo que los participantes contribuyan a la creación de un mosaico físico en tiempo real. Descubre cómo esta experiencia única puede realzar la interacción y dejar una impresión duradera en tu evento.  
- Mural en Tiempo Real:Generamos un mural en tiempo real utilizando fotos tomadas en el evento, recopiladas automáticamente desde redes sociales como Instagram, Twitter y fotomatones en el lugar.  
- Interacción Activa:Invitamos a los participantes a formar parte del evento pegando fotos en el Muro del Mosaico. Esto crea una experiencia participativa y única que destaca la interacción entre los asistentes.  
- Creación del Logotipo o Imagen del Evento:Una vez finalizado el evento corporativo, el mosaico revela el logotipo de tu marca o la imagen del evento. Cada foto contribuye a la formación de una obra de arte colectiva.  
[Imagen sin texto alternativo]  
[Imagen sin texto alternativo]  
[Imagen sin texto alternativo]  
[Imagen sin texto alternativo]  
[Imagen sin texto alternativo]  
[Imagen sin texto alternativo]  
[BOTÓN] Cotizar FotoMosaico → https://wa.link/8fnlkk  
H2: ¿Cómo funciona el FotoMosaico?  
- Captura Automática de Fotos:Las fotos se obtienen automáticamente de Instagram, Twitter y fotomatones en el lugar del evento, capturando momentos espontáneos y auténticos.  
- Participación Activa:Los participantes tienen la oportunidad de pegar sus fotos en el Muro del Mosaico, creando una conexión visual y emocional con el evento.  
- Revelación del Arte Colectivo:Al finalizar el evento, el mosaico revela la imagen planificada, formada por la diversidad de fotos de los asistentes.  
- El FotoMosaico es Ideal para Eventos Corporativos  
- Branding Exclusivo:Destaca tu marca de una manera única al revelar tu logotipo a través de la participación activa de los asistentes.  
- Conexión Emocional:Crea una conexión emocional entre los participantes y la marca al ser parte de la creación de una obra de arte colectiva.  
- ¡Transforma tu Evento en una Obra Maestra Colaborativa!  
- Nuestro servicio de Fotomosaico en Valencia ofrece más que un simple mural; es una experiencia visual que resalta la participación y la creatividad de los asistentes. ¡Contacta con nosotros y descubre cómo podemos convertir tu evento corporativo en un momento artístico e interactivo inolvidable!  

**[SECCIÓN]**

[BOTÓN] Lo quiero para mi evento → https://wa.link/8fnlkk  

**[SECCIÓN]**

Nombre *  
Número de teléfono  
cotizar? tu teléfono  
Email *  
Describe tu solicitud *  
¿Qué servicio deseas cotizar? *  
(opciones: Tour virtual 360 | Manejo de redes sociales | Fotomaton | Videomaton 360)  
ENVIAR  
[Imagen: Cargando]  

**[SECCIÓN]**

- Accesibilidad  
- Aviso legal  
- Contacto  
- Experiencias 360° para Bodas y Eventos en ValenciaEspejo Mágico en ValenciaEventosFotomatón Ibiza en ValenciaFotomatón Low Cost en ValenciaFotomosaico para Eventos en ValenciaPack Espejo Mágico + Videomatón 360Videomatón 360 en Valencia  
- Marketing Digital en ValenciaDiseño Web en ValenciaDiseño de Tiendas Online en ValenciaDiseño Web en l’Horta NordDiseño Web en TorrentDiseño Web para ClínicasDiseño Web para GimnasiosDiseño Web para HotelesDiseño Web para RestaurantesPáginas Web para Autónomos y PymesFotografía de Producto y Gastronómica en ValenciaGestión de Redes Sociales en ValenciaSEO Local en Valencia  
- Movida 360: Marketing, Tours Virtuales y Eventos en Valencia  
- Política de privacidad  
- Tours Virtuales 360° en ValenciaGoogle Street View para EmpresasTour Virtual 360 para ClínicasTour Virtual 360 para Comercios y NegociosTour Virtual 360 para GimnasiosTour Virtual 360 para HotelesTour Virtual 360 para InmobiliariasTour Virtual 360 para Restaurantes  

**[SECCIÓN: Todos nuestros fotomatones y experiencias en Valencia]**

Conoce cada servicio  
H2: Todos nuestros fotomatones y experiencias en Valencia  
Descubre en detalle cada experiencia para tu boda, comunión o evento de empresa.  
H3: Videomatón 360°  
Vídeos 360° en cámara lenta, con música y QR para descargarlos al momento.  
Ver videomatón 360° →  
H3: Espejo mágico  
Espejo de cuerpo entero con marco dorado y fotos impresas sin límite.  
Ver espejo mágico →  
H3: Fotomatón Ibiza  
Columna con pantalla grande y marco LED, personalizable con tu marca.  
Ver fotomatón ibiza →  
H3: Fotomatón low cost  
Compacto y sencillo, con fotos impresas y digitales al instante.  
Ver fotomatón low cost →  
H3: Pack espejo mágico + videomatón  
Las dos experiencias más pedidas en el mismo evento.  
Ver pack espejo mágico + videomatón →  
H3: Fotomosaico  
Las fotos de tus invitados forman tu logo o una gran imagen.  
Ver fotomosaico →  


---

### 3.25 https://movida360.eu/eventos/videomaton-360-valencia/

- Título SEO (pestaña / Google): Alquiler de Videomatón 360 en Valencia | Movida 360
- Meta descripción (Google): Alquiler de videomatón 360° en Valencia para bodas, comuniones y eventos de empresa: vídeos en cámara lenta, música y diseño personalizado. Pide presupuesto.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Eventos · Videomatón 360°  
H1: Alquiler de videomatón 360° en Valencia  
La plataforma giratoria que convierte a tus invitados en protagonistas: vídeos 360° en cámara lenta, con música y tu diseño, listos para compartir en redes en segundos.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN: Sube, gira y comparte]**

[Vídeo]  
Cómo funciona  
H2: Sube, gira y comparte  
Tus invitados se suben a la plataforma, la cámara gira a su alrededor y en segundos tienen su vídeo con efectos, música y la plantilla de tu evento.  
- Plataforma de 80 cm para 2 a 4 personas  
- Vídeos ilimitados durante todo el servicio  
- Cámara lenta, cámara rápida y boomerang  
- La música que tú elijas  
- Superposiciones con vuestros nombres, fecha o logo  
- Escanean el QR y descargan su vídeo al momento para compartirlo en redes  
- Montaje, recogida y asistente durante todo el evento  

**[SECCIÓN: Así es el videomatón 360° de Movida 360]**

Nuestro videomatón  
H2: Así es el videomatón 360° de Movida 360  
[Imagen: Videomatón 360 de Movida 360 para bodas y eventos]  
[Imagen: Videomatón 360 para eventos: vídeos ilimitados, atrezo, azafatas y tecnología QR]  
[Imagen: Videomatón 360 de Movida 360: plataforma de 80 cm para 2 a 4 personas]  
[Imagen: Invitada bailando en el videomatón 360 de Movida 360 en una boda]  
[Imagen: Invitados grabando un vídeo en el videomatón 360 con aro de luz]  
[Imagen: Pareja en la plataforma del videomatón 360 en un evento en Valencia]  

**[SECCIÓN: Elige tu videomatón 360°]**

Opciones  
H2: Elige tu videomatón 360°  
H3: 2 horas  
Ideal para 20–80 invitados  
- Plataforma 360°  
- Música y plantilla personalizadas  
- Instalación y recogida  
- Asistente durante todo el servicio  
H3: 3 horas  
Ideal para 80–120 invitados  
- Plataforma 360°  
- Música y plantilla personalizadas  
- Instalación y recogida  
- Asistente durante todo el servicio  
H3: Pack Dúplex  
Videomatón 360° + espejo mágico  
- Las dos experiencias más pedidas  
- Perfecto para bodas y eventos grandes  
- Asistentes para operar las dos máquinas  
Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.  

**[SECCIÓN: Perfecto para cualquier celebración]**

Para quién  
H2: Perfecto para cualquier celebración  
H3: Bodas  
El momento más viral de la noche, con vuestros nombres y la fecha en cada vídeo.  
H3: Comuniones y cumpleaños  
Diversión asegurada para pequeños y mayores.  
H3: Eventos de empresa  
Tu logo en cada vídeo: contenido de marca que tus invitados comparten.  
H3: Fallas y fiestas  
La atracción que llena la pista en casales y fiestas populares.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre el videomatón 360°  
P: ¿Qué es un videomatón 360° y cómo funciona?  
R: Es una plataforma giratoria con un brazo que hace girar la cámara alrededor de los invitados. Graba vídeos en cámara lenta, cámara rápida o boomerang, con música y una plantilla personalizada, listos para compartir.  
P: ¿Cuánto cuesta alquilar un videomatón 360° en Valencia?  
R: Depende de las horas de servicio, el número de invitados y la ubicación del evento. Pídenos presupuesto y te lo preparamos a medida y sin compromiso.  
P: ¿Cuántas personas caben en la plataforma del videomatón?  
R: Nuestra plataforma tiene 80 cm de pisada y admite entre 2 y 4 personas a la vez.  
P: ¿Cómo reciben los invitados sus vídeos 360°?  
R: Escanean un código QR y descargan su vídeo al momento en el móvil, listo para publicar en Instagram, TikTok o WhatsApp.  
P: ¿Los vídeos son ilimitados?  
R: Sí, durante todo el servicio los invitados pueden grabar todos los vídeos que quieran.  
P: ¿Se puede personalizar el videomatón para una boda o una empresa?  
R: Sí: elegimos contigo la música y diseñamos la plantilla con los nombres de los novios, la fecha o el logo de tu empresa.  
P: ¿El servicio incluye asistente?  
R: Sí. Siempre va personal de nuestro equipo para montar, operar la plataforma, ayudar a los invitados y recoger al terminar.  
P: ¿Cuánto espacio necesita un videomatón 360°?  
R: Te indicamos el espacio exacto al reservar; además solo hace falta una toma de corriente cercana.  
P: ¿Dais servicio de videomatón fuera de Valencia?  
R: Sí, en toda la Comunitat Valenciana y en el resto de España bajo consulta.  

**[SECCIÓN: Combínalo con otras experiencias]**

Más experiencias  
H2: Combínalo con otras experiencias  
H3: Espejo mágico  
Fotos impresas al momento con un acabado elegante.  
Ver espejo mágico →  
H3: Fotomatón Ibiza  
Fotos ilimitadas, atrezo y tiras personalizadas.  
Ver fotomatón ibiza →  
H3: Fotomatón low cost  
La opción más sencilla, con fotos impresas sin límite.  
Ver fotomatón low cost →  
Ver todos nuestros fotomatones en Valencia →  

**[CTA FINAL]**

H2: ¿Tienes fecha?  
Consulta disponibilidad para tu evento sin compromiso.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.26 https://movida360.eu/eventos/espejo-magico-valencia/

- Título SEO (pestaña / Google): Alquiler de Espejo Mágico en Valencia | Movida 360
- Meta descripción (Google): Alquiler de espejo mágico para bodas y eventos en Valencia: fotos impresas al momento sin límite, atrezo, alfombra roja y álbum. Pide presupuesto.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Eventos · Espejo mágico  
H1: Alquiler de espejo mágico para bodas y eventos en Valencia  
Un espejo interactivo de cuerpo entero que anima a tus invitados a posar y les entrega sus fotos impresas al instante. Elegancia y diversión en el mismo rincón.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN: Posa, sonríe y llévate tu foto]**

[Vídeo]  
La experiencia  
H2: Posa, sonríe y llévate tu foto  
El espejo guía a tus invitados con animaciones en pantalla y les imprime la foto en segundos, con la plantilla de tu evento.  
Plantillas desde 10×15 para fotos más formales hasta tiras de 15×5 con 3 poses diferentes, que además generan un GIF animado que te enviamos después del evento.  
Si no tienes logo, te diseñamos la plantilla gratis con los nombres de los novios o del homenajeado.  

**[SECCIÓN: Nuestro espejo mágico en eventos reales]**

Galería  
H2: Nuestro espejo mágico en eventos reales  
[Imagen: Espejo mágico con marco dorado, alfombra roja y postes en un evento en Valencia]  
[Imagen: Espejo mágico de marco dorado preparado con alfombra roja]  
H3: Tiras de fotos de nuestros eventos  
[Imagen: Tira de fotos completa con el diseño de una boda]  
[Imagen: Tira de fotos de una pareja en una boda navideña]  
[Imagen: Tira de fotos completa con el logo de un evento de empresa]  

**[SECCIÓN: Packs de espejo mágico]**

Opciones  
H2: Packs de espejo mágico  
H3: Pack Pro  
Hasta 2 horas  
- 2 horas de servicio  
- Fotos impresas al momento y sin límite  
- Atrezo: gorros, gafas y disfraces  
- Dos asistentes en el evento  
- Alfombra roja y postes VIP  
- Enlace de descarga de las fotos  
- Álbum de fotos  
- Transporte gratis a menos de 20 km de Torrent  
H3: Pack Premium  
Hasta 3 horas  
- 3 horas de servicio  
- Fotos impresas al momento y sin límite  
- Atrezo: gorros, gafas y disfraces  
- Dos asistentes en el evento  
- Photocall de fondo  
- Alfombra roja y postes VIP  
- Enlace de descarga y álbum de fotos  
- Transporte gratis, sin importar la distancia  
Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre el espejo mágico  
P: ¿Qué es un espejo mágico para bodas y eventos?  
R: Es un fotomatón con forma de espejo de cuerpo entero y marco dorado. Guía a los invitados con animaciones en pantalla y les imprime la foto en segundos.  
P: ¿Qué diferencia hay entre un espejo mágico y un fotomatón?  
R: El espejo mágico es de cuerpo entero y tiene un acabado más elegante, ideal para bodas; el fotomatón Ibiza es una columna con pantalla y marco LED, perfecta para fiestas y eventos de marca.  
P: ¿Las fotos del espejo mágico son ilimitadas?  
R: Sí, las impresiones son ilimitadas durante todo el servicio.  
P: ¿Qué formatos de foto imprime?  
R: Desde 10×15 para fotos más formales hasta tiras de 15×5 con 3 poses diferentes, que además generan un GIF animado que te enviamos después del evento.  
P: ¿Puedo personalizar la plantilla de las fotos?  
R: Sí, con tu logo o, si no tienes, te la diseñamos gratis con los nombres de los novios o del homenajeado y la fecha.  
P: ¿Los invitados reciben también las fotos en digital?  
R: Sí, te entregamos un enlace de descarga con todas las fotos del evento.  
P: ¿Cuántas personas de vuestro equipo van al evento?  
R: Van dos asistentes para operar el espejo, ayudar con el atrezo y cuidar la alfombra roja.  
P: ¿Se puede combinar el espejo mágico con el videomatón 360°?  
R: Sí, con nuestro pack espejo mágico + videomatón 360° tienes las dos experiencias en el mismo evento.  

**[SECCIÓN: Combínalo con otras experiencias]**

Más experiencias  
H2: Combínalo con otras experiencias  
H3: Videomatón 360°  
Vídeos 360° en cámara lenta listos para compartir.  
Ver videomatón 360° →  
H3: Fotomatón Ibiza  
Fotos ilimitadas, atrezo y tiras personalizadas.  
Ver fotomatón ibiza →  
H3: Fotomatón low cost  
La opción más sencilla, con fotos impresas sin límite.  
Ver fotomatón low cost →  
Ver todos nuestros fotomatones en Valencia →  

**[CTA FINAL]**

H2: Reserva tu espejo mágico  
Consulta disponibilidad para tu fecha sin compromiso.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.27 https://movida360.eu/eventos/fotomaton-ibiza-valencia/

- Título SEO (pestaña / Google): Fotomatón Ibiza para Bodas y Eventos en Valencia | Movida 360
- Meta descripción (Google): Alquiler de fotomatón Ibiza con marco LED en Valencia: fotos impresas al momento y sin límite, atrezo, alfombra roja, asistente y diseño personalizado.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Eventos · Fotomatón Ibiza  
H1: Fotomatón Ibiza para bodas y eventos en Valencia  
Nuestro fotomatón de columna con marco LED: pantalla táctil, fotos impresas al momento y sin límite, y un diseño a juego con tu evento o tu marca.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN: Fotos impresas al momento, sin límite]**

[Vídeo]  
La experiencia  
H2: Fotos impresas al momento, sin límite  
Tus invitados eligen formato, posan con el atrezo y se llevan su foto impresa en segundos.  
Plantillas desde 10×15 para fotos más formales hasta tiras de 15×5 con 3 poses diferentes, que además generan un GIF animado que te enviamos después del evento.  
Si no tienes logo, te diseñamos la plantilla gratis con los nombres de los novios o del homenajeado.  

**[SECCIÓN: El fotomatón Ibiza en eventos reales]**

Galería  
H2: El fotomatón Ibiza en eventos reales  
[Imagen: Invitados usando el fotomatón Ibiza en una boda]  
[Imagen: Fotomatón Ibiza personalizado para un evento de Mahou]  
[Imagen: Montaje del fotomatón Ibiza con atrezo y alfombra iluminada]  
También lo personalizamos para marcas: vinilo de la columna, pantallas de bienvenida y plantillas con tu logo.  

**[SECCIÓN: Todo listo para que solo disfrutes]**

Qué incluye  
H2: Todo listo para que solo disfrutes  
H3: Fotomatón Ibiza  
Hasta 3 horas  
- Fotos impresas al momento y sin límite  
- Atrezo: gorros, gafas y disfraces  
- Alfombra roja y postes VIP  
- Asistente durante todo el evento  
- Enlace de descarga de las fotos  
- Álbum de fotos gestionado por los invitados  
- Transporte gratis a menos de 20 km de Torrent  
Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.  

**[SECCIÓN: Tiras de fotos personalizadas]**

Recuerdos  
H2: Tiras de fotos personalizadas  
[Imagen: Tira de fotos de fotomatón con el logo de una empresa]  
[Imagen: Tira de fotos de fotomatón con diseño de boda]  
[Imagen: Tira de fotos de fotomatón personalizada para una boda]  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre el fotomatón Ibiza  
P: ¿Qué es el fotomatón Ibiza?  
R: Es nuestro fotomatón de columna con pantalla táctil grande y marco LED: los invitados posan, eligen formato y reciben la foto impresa al momento.  
P: ¿Cuánto cuesta alquilar un fotomatón en Valencia?  
R: Depende de las horas, el tipo de evento y la ubicación. Pídenos presupuesto sin compromiso y te lo preparamos a medida.  
P: ¿Las fotos del fotomatón son ilimitadas?  
R: Sí, las impresiones son ilimitadas durante todo el servicio.  
P: ¿Qué formatos de foto imprime el fotomatón Ibiza?  
R: Fotos 10×15 y tiras de 15×5 con 3 poses que, además, generan un GIF animado que te enviamos después del evento.  
P: ¿Se puede personalizar para una empresa o marca?  
R: Sí: plantillas, pantallas de bienvenida e incluso la propia columna con la imagen de tu marca, como hemos hecho para eventos de Mahou.  
P: ¿Incluye atrezo y alfombra roja?  
R: Sí: gorros, gafas y disfraces, además de alfombra roja y postes VIP.  
P: ¿Hay alguien de vuestro equipo durante el evento?  
R: Sí, siempre va un asistente para operar la máquina y ayudar a los invitados.  
P: ¿Qué diferencia hay con el fotomatón low cost?  
R: El Ibiza tiene pantalla grande con marco LED y columna personalizable; el low cost es más compacto y sencillo.  

**[SECCIÓN: Combínalo con otras experiencias]**

Más experiencias  
H2: Combínalo con otras experiencias  
H3: Videomatón 360°  
Vídeos 360° en cámara lenta listos para compartir.  
Ver videomatón 360° →  
H3: Espejo mágico  
Fotos impresas al momento con un acabado elegante.  
Ver espejo mágico →  
H3: Fotomatón low cost  
La opción más sencilla, con fotos impresas sin límite.  
Ver fotomatón low cost →  
Ver todos nuestros fotomatones en Valencia →  

**[CTA FINAL]**

H2: Reserva tu fotomatón Ibiza  
Consulta disponibilidad para tu fecha sin compromiso.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.28 https://movida360.eu/eventos/fotomaton-low-cost-valencia/

- Título SEO (pestaña / Google): Fotomatón Low Cost en Valencia | Movida 360
- Meta descripción (Google): Fotomatón low cost para cumpleaños, comuniones y fiestas en Valencia: fotos impresas sin límite, fotos digitales al instante, vídeos entrevista 4K y asistente.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Eventos · Fotomatón low cost  
H1: Fotomatón low cost en Valencia  
La forma más sencilla de tener fotomatón en tu fiesta: compacto, fácil de usar y con fotos impresas sin límite. Perfecto para cumpleaños, comuniones y celebraciones.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN: Sencillo, pero completo]**

Qué incluye  
H2: Sencillo, pero completo  
H3: Fotomatón low cost  
Hasta 3 horas  
- Fotos impresas al momento y sin límite  
- Envío de fotos digitales al instante  
- Vídeos entrevista en 4K  
- Atrezo: gorros y gafas  
- Asistente durante todo el evento  
- Enlace de descarga de las fotos  
- Álbum de fotos gestionado por los invitados  
- Transporte gratis a menos de 20 km de Torrent  
Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.  

**[SECCIÓN: Nuestro fotomatón low cost en una fiesta real]**

En acción  
H2: Nuestro fotomatón low cost en una fiesta real  
[Imagen: Fotomatón low cost con alfombra roja y postes en un cumpleaños en Valencia]  
[Imagen: Nuevo fotomatón low cost montado en una fiesta de 18 cumpleaños]  

**[SECCIÓN: Tiras de fotos con tu diseño]**

Recuerdos  
H2: Tiras de fotos con tu diseño  
[Imagen: Tira de fotos de una boda con atrezo]  
[Imagen: Tira de fotos de un evento de empresa con cartel VIP]  
[Imagen: Tira de fotos de un grupo con sombreros en una boda]  

**[SECCIÓN: ¿Cuándo elegir el fotomatón low cost?]**

Ideal para  
H2: ¿Cuándo elegir el fotomatón low cost?  
H3: Cumpleaños  
Diversión para todas las edades sin complicaciones.  
H3: Comuniones y bautizos  
Un recuerdo impreso para cada familia invitada.  
H3: Fiestas y celebraciones  
Cuando quieres fotomatón con un formato más compacto.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre el fotomatón low cost  
P: ¿Qué es un fotomatón low cost?  
R: Es nuestro fotomatón más compacto y sencillo, con fotos impresas al momento y sin límite. La opción ideal para fiestas y celebraciones familiares.  
P: ¿Qué incluye el fotomatón low cost?  
R: Fotos impresas sin límite, envío de fotos digitales al instante, vídeos entrevista en 4K, atrezo, enlace de descarga, álbum de fotos y un asistente durante todo el evento.  
P: ¿Es una buena opción para cumpleaños y comuniones?  
R: Sí, es perfecto para cumpleaños, comuniones, bautizos y fiestas privadas.  
P: ¿Los invitados reciben las fotos en el móvil?  
R: Sí, además de impresas, las fotos digitales se envían al instante.  
P: ¿Qué son los vídeos entrevista en 4K?  
R: Pequeños vídeos en los que los invitados dejan un mensaje a los anfitriones, grabados en calidad 4K.  
P: ¿Va alguien a operar la máquina?  
R: Sí, siempre va un asistente de nuestro equipo.  
P: ¿Cuánto cuesta alquilar un fotomatón low cost en Valencia?  
R: Depende de las horas y de la ubicación. Pídenos presupuesto sin compromiso.  
P: ¿Qué diferencia hay con el fotomatón Ibiza?  
R: El low cost es más compacto y sencillo; el Ibiza tiene pantalla grande con marco LED y una columna que podemos personalizar con tu marca.  

**[SECCIÓN: Combínalo con otras experiencias]**

Más experiencias  
H2: Combínalo con otras experiencias  
H3: Videomatón 360°  
Vídeos 360° en cámara lenta listos para compartir.  
Ver videomatón 360° →  
H3: Espejo mágico  
Fotos impresas al momento con un acabado elegante.  
Ver espejo mágico →  
H3: Fotomatón Ibiza  
Fotos ilimitadas, atrezo y tiras personalizadas.  
Ver fotomatón ibiza →  
Ver todos nuestros fotomatones en Valencia →  

**[CTA FINAL]**

H2: ¿Quieres un fotomatón en tu fiesta?  
Pídenos presupuesto sin compromiso.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.29 https://movida360.eu/eventos/pack-espejo-magico-videomaton-360/

- Título SEO (pestaña / Google): Pack Espejo Mágico + Videomatón 360 en Valencia | Movida 360
- Meta descripción (Google): Pack Dúplex para bodas y eventos en Valencia: espejo mágico con fotos impresas y videomatón 360° en cámara lenta, con asistentes para las dos máquinas.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Eventos · Pack Dúplex  
H1: Pack espejo mágico + videomatón 360° en Valencia  
Las dos experiencias más pedidas en el mismo evento: fotos impresas al instante en el espejo mágico y vídeos 360° en cámara lenta para compartir en redes.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN]**

[Vídeo]  
H3: Espejo mágico  
Fotos impresas al momento y sin límite, con atrezo, alfombra roja y tu diseño.  
Ver espejo mágico →  
[Vídeo]  
H3: Videomatón 360°  
Vídeos en cámara lenta con música y plantilla, descargables al momento con un QR.  
Ver videomatón 360° →  

**[SECCIÓN: El doble de diversión, una sola reserva]**

Por qué el pack  
H2: El doble de diversión, una sola reserva  
H3: Recuerdo impreso y vídeo viral  
Tus invitados se llevan la foto en papel y el vídeo en el móvil.  
H3: Sin colas  
Dos experiencias repartidas en el espacio: más invitados disfrutando a la vez.  
H3: Asistentes para las dos máquinas  
Nuestro equipo opera cada experiencia durante todo el evento.  
Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre el Pack Dúplex  
P: ¿Qué incluye el pack espejo mágico + videomatón 360°?  
R: Las dos experiencias en el mismo evento: fotos impresas al instante en el espejo mágico y vídeos 360° en cámara lenta descargables con un QR, con asistentes para las dos máquinas.  
P: ¿Para qué eventos recomendáis el pack?  
R: Para bodas y eventos con muchos invitados, donde una sola experiencia generaría colas.  
P: ¿Se personalizan las dos experiencias con el mismo diseño?  
R: Sí: nombres, fecha o logo de tu empresa, a juego en las fotos y en los vídeos.  
P: ¿Cuántas personas de vuestro equipo van?  
R: Van asistentes para operar las dos máquinas durante todo el servicio.  
P: ¿Puedo contratar las experiencias por separado?  
R: Sí, puedes reservar solo el espejo mágico o solo el videomatón 360°.  
P: ¿Cuánto cuesta el pack?  
R: Depende de las horas, el número de invitados y la ubicación. Pídenos presupuesto sin compromiso.  

**[SECCIÓN: Combínalo con otras experiencias]**

Más experiencias  
H2: Combínalo con otras experiencias  
H3: Videomatón 360°  
Vídeos 360° en cámara lenta listos para compartir.  
Ver videomatón 360° →  
H3: Espejo mágico  
Fotos impresas al momento con un acabado elegante.  
Ver espejo mágico →  
H3: Fotomatón Ibiza  
Fotos ilimitadas, atrezo y tiras personalizadas.  
Ver fotomatón ibiza →  
Ver todos nuestros fotomatones en Valencia →  

**[CTA FINAL]**

H2: Reserva el Pack Dúplex  
Consulta disponibilidad para tu fecha sin compromiso.  
[BOTÓN] Consultar disponibilidad → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.30 https://movida360.eu/eventos/fotomosaico-valencia/

- Título SEO (pestaña / Google): Fotomosaico para Eventos y Empresas en Valencia | Movida 360
- Meta descripción (Google): Fotomosaico gigante para eventos de empresa, festivales y bodas: las fotos de tus invitados forman tu logo o una gran imagen. Valencia, toda España y Andorra.

**[HERO / CABECERA]**

[Imagen sin texto alternativo]  
Eventos · Fotomosaico  
H1: Fotomosaico gigante para eventos y empresas  
Cada invitado se hace una foto, la recibe impresa y la coloca en su casilla. Al final del evento, todas juntas revelan tu logo o la imagen que elijas.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] Llamar: 603 603 668 → tel:+34603603668  

**[SECCIÓN: Una obra colectiva en directo]**

Cómo funciona  
H2: Una obra colectiva en directo  
01  
H3: Diseño  
Elegimos contigo la imagen final: tu logo, un lema o una foto.  
02  
H3: Fotos  
Los invitados se fotografían y reciben su pieza impresa con una coordenada.  
03  
H3: Montaje  
Cada uno coloca su foto en el panel numerado, casilla a casilla.  
04  
H3: Revelación  
La imagen final aparece ante todos: un recuerdo único del evento.  

**[SECCIÓN: Fotomosaicos que hemos montado]**

Proyectos reales  
H2: Fotomosaicos que hemos montado  
[Imagen: Fotomosaico gigante terminado en el Shop in Andorra Festival]  
H3: Shop in Andorra Festival  
Fotomosaico gigante terminado, con la imagen de la campaña del festival.  
[Imagen: Invitados colocando sus fotos en el fotomosaico de un evento de empresa]  
H3: Evento de empresa · TransGlory  
Los asistentes completan el logo de la empresa durante la celebración.  
[Imagen: Fotomosaico gigante para un evento del Ayuntamiento de Mislata]  
H3: Ayuntamiento de Mislata  
Panel gigante para una jornada municipal al aire libre.  
[Imagen: Fotomosaico de un evento de empresa por la noche]  
[Imagen: Invitados colocando sus fotos en el fotomosaico]  
[Imagen: Panel de fotomosaico preparado para un evento de empresa]  

**[SECCIÓN: ¿Por qué un fotomosaico?]**

Ideal para  
H2: ¿Por qué un fotomosaico?  
H3: Marca en el centro  
Tu logo se construye con las caras de tus clientes o empleados: imposible de olvidar.  
H3: Participación total  
Todos los invitados forman parte de la obra final.  
H3: Recuerdo para siempre  
El panel terminado puede quedarse en tu oficina, tienda o casa.  

**[FAQ]**

Preguntas frecuentes  
H2: Dudas sobre el fotomosaico  
P: ¿Qué es un fotomosaico para eventos?  
R: Es un gran panel en el que las fotos de los invitados, impresas durante el evento, se colocan casilla a casilla hasta formar una imagen final: tu logo, un lema o una foto.  
P: ¿Cómo funciona un fotomosaico en directo?  
R: Los invitados se hacen una foto, la reciben impresa con una coordenada y la pegan en su casilla del panel numerado. Al final, todas juntas revelan la imagen.  
P: ¿Qué imagen se puede usar en el fotomosaico?  
R: La que quieras: el logo de tu empresa, la imagen de una campaña o una foto de los novios.  
P: ¿Cuántas fotos necesita un fotomosaico?  
R: Depende del tamaño del panel; lo dimensionamos contigo según el número de invitados y la duración del evento.  
P: ¿Es buena idea para eventos de empresa?  
R: Sí: tu marca se construye con las caras de tus clientes o empleados, una acción muy participativa que hemos montado para empresas, festivales e instituciones.  
P: ¿Podemos quedarnos el panel al terminar?  
R: Sí, el panel terminado puede quedarse en tu oficina, tienda o casa como recuerdo.  
P: ¿Trabajáis fuera de Valencia?  
R: Sí, en toda España y también en Andorra.  

**[SECCIÓN: Combínalo con otras experiencias]**

Más experiencias  
H2: Combínalo con otras experiencias  
H3: Videomatón 360°  
Vídeos 360° en cámara lenta listos para compartir.  
Ver videomatón 360° →  
H3: Espejo mágico  
Fotos impresas al momento con un acabado elegante.  
Ver espejo mágico →  
H3: Fotomatón Ibiza  
Fotos ilimitadas, atrezo y tiras personalizadas.  
Ver fotomatón ibiza →  
Ver todos nuestros fotomatones en Valencia →  

**[CTA FINAL]**

H2: ¿Quieres un fotomosaico en tu evento?  
Cuéntanos tu idea y te preparamos una propuesta.  
[BOTÓN] Pedir presupuesto → /contacto/  
[BOTÓN] 603 603 668 → tel:+34603603668  


---

### 3.31 https://movida360.eu/contacto/

- Título SEO (pestaña / Google): Contacto | Movida 360: Marketing, Tours 360° y Eventos en Valencia
- Meta descripción (Google): Habla con Movida 360 en Torrent (Valencia): diseño web, SEO local, tours virtuales 360° y fotomatones para eventos. Llámanos al 603 603 668 o escribe a info@movida360.eu.

**[HERO / CABECERA]**

H6: Your Attractive Heading  
H1: Contacto  

**[SECCIÓN: Envíanos un mensaje]**

H6: 01  
H5: Contáctanos  
H2: Envíanos un mensaje  

**[SECCIÓN]**

Nombre *  
Número de teléfono  
Email *  
deseas Nombre Número  
Describe tu solicitud *  
¿Qué servicio deseas cotizar? *  
(opciones: Tour virtual 360 | Manejo de redes sociales | Fotomaton | Videomaton 360)  
ENVIAR  
[Imagen: Cargando]  
H5: Cotiza cualquiera de nuestros servicios, describe tu solicitud y nos pondremos en contacto  


---

### 3.32 https://movida360.eu/aviso-legal/

- Título SEO (pestaña / Google): Aviso legal | Movida 360
- Meta descripción (Google): Aviso legal de movida360.eu: datos del titular, condiciones de uso, propiedad intelectual y legislación aplicable.

**[HERO / CABECERA]**

Información legal  

**[SECCIÓN]**

H1: Aviso legal  

**[SECCIÓN]**

En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI), te informamos de los datos del titular de este sitio web.  

**[SECCIÓN: Titular del sitio web]**

H2: Titular del sitio web  

**[SECCIÓN]**

- Titular: Anneglimar Roa  
- NIE: Z0793912A  
- Domicilio: Camí de la Calderona, 150, 46500 Sagunto (Valencia)  
- Nombre comercial: Movida 360  
- Email: info@movida360.eu  
- Teléfono: 603 603 668  
- Sitio web: https://movida360.eu  

**[SECCIÓN: Objeto]**

H2: Objeto  

**[SECCIÓN]**

Este sitio web informa sobre los servicios de Movida 360: marketing digital, tours virtuales 360° y experiencias para eventos. El acceso y uso del sitio atribuye la condición de usuario e implica la aceptación de este aviso legal.  

**[SECCIÓN: Condiciones de uso]**

H2: Condiciones de uso  

**[SECCIÓN]**

El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas, contrarias a la buena fe o que puedan dañar el sitio web, sus sistemas o a terceros.  

**[SECCIÓN: Propiedad intelectual e industrial]**

H2: Propiedad intelectual e industrial  

**[SECCIÓN]**

Los textos, fotografías, vídeos, tours virtuales, diseños y demás contenidos de este sitio son propiedad de Anneglimar Roa o se usan con autorización de sus titulares, y están protegidos por la normativa de propiedad intelectual e industrial. No se permite su reproducción, distribución, comunicación pública o transformación sin autorización expresa.  

**[SECCIÓN]**

Las marcas, nombres y logotipos de terceros que aparecen en el sitio (por ejemplo, Google, Google Maps, Street View, Meta o Behance) pertenecen a sus respectivos titulares. Los trabajos mostrados de clientes se publican con su autorización.  

**[SECCIÓN: Enlaces y contenidos de terceros]**

H2: Enlaces y contenidos de terceros  

**[SECCIÓN]**

Este sitio incluye enlaces y contenidos insertados de servicios de terceros, como Google Maps, Street View, Behance, Instagram o WhatsApp. No controlamos esos servicios ni respondemos de sus contenidos o de sus políticas, que puedes consultar en sus propios sitios.  

**[SECCIÓN: Responsabilidad]**

H2: Responsabilidad  

**[SECCIÓN]**

Trabajamos para que la información del sitio sea correcta y esté actualizada, pero no garantizamos la ausencia de errores ni la disponibilidad continua del sitio. No respondemos de los daños derivados de un uso indebido del sitio ni de interrupciones ajenas a nuestra voluntad.  

**[SECCIÓN: Protección de datos y cookies]**

H2: Protección de datos y cookies  

**[SECCIÓN]**

El tratamiento de tus datos personales se explica en la política de privacidad. El uso de cookies se explica en la política de cookies, a la que puedes acceder desde el pie de página y desde el aviso de cookies.  

**[SECCIÓN: Legislación aplicable]**

H2: Legislación aplicable  

**[SECCIÓN]**

Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a la normativa aplicable, incluida la de protección de los consumidores.  

**[SECCIÓN]**

Última actualización: 14 de diciembre de 2026.  


---

### 3.33 https://movida360.eu/politica-privacidad/

- Título SEO (pestaña / Google): Política de privacidad | Movida 360
- Meta descripción (Google): Cómo trata Movida 360 tus datos personales: responsable, finalidades, base legal, conservación, destinatarios y tus derechos.

**[HERO / CABECERA]**

Información legal  

**[SECCIÓN]**

H1: Política de privacidad  

**[SECCIÓN]**

En Movida 360 tratamos tus datos personales conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD). Aquí te explicamos qué datos tratamos, para qué y cuáles son tus derechos.  

**[SECCIÓN: Responsable del tratamiento]**

H2: Responsable del tratamiento  

**[SECCIÓN]**

- Responsable: Anneglimar Roa (Movida 360)  
- NIE: Z0793912A  
- Domicilio: Camí de la Calderona, 150, 46500 Sagunto (Valencia)  
- Email: info@movida360.eu  
- Teléfono: 603 603 668  

**[SECCIÓN: Qué datos tratamos]**

H2: Qué datos tratamos  

**[SECCIÓN]**

- Datos que nos das al contactar por el formulario, por email, por teléfono o por WhatsApp: nombre, teléfono, email y el contenido de tu solicitud.  
- Datos de clientes necesarios para prestar el servicio y facturarlo: datos de contacto, fiscales y del encargo.  
- Datos de navegación obtenidos mediante cookies, solo cuando las aceptas en el aviso de cookies.  
- Imágenes de eventos captadas por nuestros fotomatones, videomatones y demás servicios durante un evento.  

**[SECCIÓN: Para qué los usamos y con qué base legal]**

H2: Para qué los usamos y con qué base legal  

**[SECCIÓN]**

- Responder a tus consultas y prepararte un presupuesto. Base legal: la aplicación de medidas precontractuales a petición tuya y tu consentimiento al contactarnos.  
- Prestar los servicios contratados, gestionarlos y facturarlos. Base legal: la ejecución del contrato y el cumplimiento de obligaciones legales, como las fiscales y contables.  
- Medir el uso del sitio y mostrar publicidad relevante a través de servicios como Google Ads. Base legal: tu consentimiento, que das o rechazas en el aviso de cookies y puedes retirar en cualquier momento.  
- Enviarte información comercial solo si nos das tu consentimiento expreso para ello.  

**[SECCIÓN: Imágenes captadas en eventos]**

H2: Imágenes captadas en eventos  

**[SECCIÓN]**

Las fotografías y vídeos que realizan nuestros equipos durante un evento se tratan por cuenta del cliente que organiza el evento, para entregárselos. Solo publicamos imágenes en nuestra web o redes sociales con la autorización correspondiente.  

**[SECCIÓN: Cuánto tiempo conservamos los datos]**

H2: Cuánto tiempo conservamos los datos  

**[SECCIÓN]**

Conservamos tus datos mientras sean necesarios para la finalidad para la que se recogieron. Después los mantenemos bloqueados durante los plazos en los que puedan derivarse responsabilidades legales, por ejemplo los plazos que exige la normativa fiscal y mercantil para los datos de facturación, y finalmente los suprimimos.  

**[SECCIÓN: A quién comunicamos los datos]**

H2: A quién comunicamos los datos  

**[SECCIÓN]**

No cedemos tus datos a terceros salvo obligación legal. Para prestar nuestros servicios usamos proveedores que tratan datos por nuestra cuenta con las garantías exigidas por el RGPD:  

**[SECCIÓN]**

- Hostinger, alojamiento del sitio web y del correo.  
- Google, publicidad y medición (Google Ads, Google Tag Manager) cuando aceptas las cookies correspondientes, así como los servicios de Google Maps y Street View insertados en el sitio.  
- Meta (WhatsApp, Instagram), cuando eliges contactarnos por esos canales.  

**[SECCIÓN]**

Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por la Comisión Europea.  

**[SECCIÓN: Tus derechos]**

H2: Tus derechos  

**[SECCIÓN]**

Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento en cualquier momento, escribiendo a info@movida360.eu e indicando qué derecho quieres ejercer.  

**[SECCIÓN]**

Si consideras que no hemos atendido correctamente tus derechos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).  

**[SECCIÓN: Menores de edad]**

H2: Menores de edad  

**[SECCIÓN]**

Este sitio no está dirigido a menores de 14 años. Si eres menor de esa edad, no nos facilites datos personales sin el consentimiento de tus padres o tutores.  

**[SECCIÓN: Seguridad]**

H2: Seguridad  

**[SECCIÓN]**

Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a pérdidas, accesos no autorizados o usos indebidos.  

**[SECCIÓN: Cookies]**

H2: Cookies  

**[SECCIÓN]**

La información sobre las cookies que usa este sitio y cómo gestionarlas está en la política de cookies, accesible desde el pie de página y desde el aviso de cookies.  

**[SECCIÓN: Cambios en esta política]**

H2: Cambios en esta política  

**[SECCIÓN]**

Podemos actualizar esta política para adaptarla a cambios legales o en nuestros servicios. Publicaremos siempre la versión vigente en esta página.  

**[SECCIÓN]**

Última actualización: 14 de diciembre de 2026.  


---

### 3.34 https://movida360.eu/accesibilidad/

- Título SEO (pestaña / Google): Accesibilidad - movida360.eu
- Meta descripción (Google): NO CONSTA (sin meta descripción)
- Título de página mostrado por la plantilla: Accesibilidad

**[HERO / CABECERA]**

H2: Accesibilidad  

**[SECCIÓN]**

Declaración de accesibilidad. El propietario del sitio web se ha comprometido en hacer accesible su sitio web de conformidad con el Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público (en adelante, Real Decreto 1112/2018, de 7 de septiembre), por el que se traspone la Directiva (UE) 2016/2102 del Parlamento Europeo y del Consejo, de 26 de octubre de 2016. La presente declaración aplica a este sitio web. Situación de cumplimiento Este sitio web es parcialmente conforme con el Real Decreto 1112/2018, de 7 de septiembre a causa de las excepciones y la falta de conformidad de los aspectos que se indican a continuación. Contenido no accesible El contenido que es recoge a continuación no es accesible por los siguientes motivos: Falta de conformidad con el Real Decreto 1112/2018, de 7 de septiembre: 1. Algunas imágenes no están etiquetadas o tienen una alternativa textual genérica [requisito número 9.1.1.1 de la norma UNE-EN 301549:2019 Contenido no textual] 2. Algunos vídeos grabados pueden no contener subtítulos [requisito número 9.1.2.2 de la norma UNE-EN 301549:2019 subtítulos (grabados)] 3. Algunos videos pregrabados en el sitio web no disponen de audio descripción o medios alternativos [requisitos número 9.1.2.5 y 9.1.2.3 de la norma UNE-EN 301549:2019 Audio descripción o medios alternativos (grabado)] 4. En algunas páginas la información, estructura y relaciones no están determinadas por software o no tienen alternativa como texto. [requisito número 9.1.3.1 de la UNE-EN 301549:2019 de información y relaciones. 5. En algunas páginas se ha utilizado el color como único medio visual para transmitir información, indicar una acción, provocar una respuesta o distinguir un elemento visual [requisito número 9.1.4.1 de la norma UNE-EN 301549:2019 uso del color] 6. En algunas páginas puede haber atributos e identificadores duplicados [requisito número 9.4.1.1 de la norma UNE-EN 301549:2019 procesamiento] 7. En algunas páginas los componentes de interfaz de usuario como elementos de formulario, enlaces y componentes generados por script no siguen la estructura recomendada por las pautas de accesibilidad [requisito número 9.4.1.2 de la norma UNE-EN 301549:2019 Nombre, función, valor] 8. En algunos formularios el campo de entrada que recopila información sobre el usuario no tiene identificado el propósito [requisito número 9.1.3.5 de la norma UNE-EN 301549:2019 identificación del propósito de entrada] 9. En algunas páginas la relación de contraste en texto o imágenes podría no ser de al menos 4.5:1 [requisito número 9.1.4.3 de la norma UNE-EN 301549:2019 contraste mínimo] 10.En algunas páginas el contraste de los componentes de interfaz de usuario y de objetos gráficos podría no llegar al 3:1 con los colores adyacentes [requisito número 9.1.4.11 de la norma UNE-EN 301549:2019 contraste no textual]  

**[SECCIÓN]**

11. De manera puntual podría existir algún error de entrada en algún campo/formulario del que no se notificase al usuario la sugerencia para solucionarlo [requisito número 9.3.3.3 de la norma UNE-EN 301549:2019 Sugerencia ante errores] 12.En algunas páginas los mensajes de estado podrían no estar determinados mediante programación a través de funciones o propiedades [requisito número 9.4.1.3 de la norma UNE-EN 301549:2019 mensajes de estado] Carga desproporcionada No aplica El contenido no entra dentro del ámbito de la legislación aplicable 1. Podrían existir archivos ofimáticos en PDF o otros formatos publicados antes del 20 de septiembre de 2018 que no cumplen íntegramente todos los requisitos de accesibilidad. Observaciones y datos de contacto Se pueden realizar comunicaciones sobre requisitos de accesibilidad (artículo 10.2.a del Real Decreto 1112/2018, de 7 de septiembre), a través del formulario de contacto, por ejemplo: ● Informar sobre cualquier posible incumplimiento por parte de este sitio web ● Transmitir otras dificultades de acceso al contenido ● Formular cualquier otra consulta o sugerencia de mejora relativa a la accesibilidad del sitio web. Las comunicaciones serán recibidas y tratadas por la Unidad Responsable de Accesibilidad.  


---

### 3.35 https://movida360.eu/movida-360-grados-experiencias-inmersivas/

- Título SEO (pestaña / Google): Movida 360 Grados: experiencias inmersivas y narradores visuales en Valencia - movida360.eu
- Meta descripción (Google): NO CONSTA (sin meta descripción)
- Título de página mostrado por la plantilla: Movida 360 Grados: experiencias inmersivas y narradores visuales en Valencia

**[HERO / CABECERA]**

Bienvenidos a Movida 360 Grados, expertos en experiencias inmersivas y narradores visuales. Desde Valencia ayudamos a negocios de toda España a que sus clientes los encuentren en Google, los elijan antes de entrar y los recuerden después de cada evento.  

**[SECCIÓN: Fotógrafos Google Street View Trusted desde 2020]**

H2: Fotógrafos Google Street View Trusted desde 2020  

**[SECCIÓN]**

Formamos parte del programa de fotógrafos de confianza de Google Street View desde 2020. Eso significa que cumplimos los estándares de calidad de Google para capturar y publicar imágenes 360° directamente en Google Maps.  

**[SECCIÓN]**

Un tour virtual 360° es una experiencia inmersiva que permite explorar un lugar como si estuvieras allí: capturamos imágenes en todas las direcciones y las unimos en un recorrido que tus clientes pueden hacer desde el móvil. Es ideal para:  

**[SECCIÓN]**

- Restaurantes y bares que quieren mostrar su ambiente y su terraza.  
- Hoteles y alojamientos que quieren más reservas directas.  
- Inmobiliarias que quieren filtrar visitas y atraer compradores reales.  
- Clínicas, gimnasios y comercios que quieren transmitir confianza.  

**[SECCIÓN]**

Además del tour, optimizamos tu ficha de Google, eliminamos fichas duplicadas y revisamos los resultados a los 30 días. Puedes ver casos reales en nuestra página de tours para Google Street View.  

**[SECCIÓN: Marketing digital y redes sociales con contenido propio]**

H2: Marketing digital y redes sociales con contenido propio  

**[SECCIÓN]**

Sabemos que una imagen vale más que mil palabras. Por eso nuestra gestión de redes sociales se apoya en fotografía y vídeo de calidad que cuentan la historia de tu marca. También diseñamos webs y estrategias de SEO local para que tu negocio aparezca cuando te buscan.  

**[SECCIÓN: Eventos sociales inolvidables]**

H2: Eventos sociales inolvidables  

**[SECCIÓN]**

Para bodas, cumpleaños, comuniones y eventos de empresa ofrecemos experiencias que tus invitados no olvidan, siempre con asistentes de nuestro equipo:  

**[SECCIÓN]**

- Videomatón 360°: vídeos en cámara lenta listos para compartir.  
- Espejo mágico: fotos impresas al instante con un acabado elegante.  
- Fotomatón Ibiza y fotomatón low cost: fotos ilimitadas con atrezo.  
- Fotomosaico: las fotos de tus invitados forman una gran imagen.  
- Fotografía de eventos y Glambot.  

**[SECCIÓN: Historias contadas en todas las direcciones]**

H2: Historias contadas en todas las direcciones  

**[SECCIÓN]**

Nuestra misión es llevar a tus clientes a tu negocio a través de recorridos virtuales 360°, contenido visual cuidado y experiencias que se recuerdan. Si buscas una forma innovadora de mostrar tu negocio, gestionar tus redes sociales o crear un evento inolvidable, escríbenos o llámanos al 603 603 668.  

**[SECCIÓN]**

Movida 360 Grados: donde las historias se cuentan en todas las direcciones. Ir a la home  

## 6. CÓDIGO

La web movida360.eu **no** es HTML hecho a mano: es WordPress, con bloques generados desde `wp/pillars/*.cjs` y subidos por la API.

El único HTML hecho a mano es la herramienta de reseñas QR/NFC, que **no está publicada**. Sus archivos son:
- `herramientas/resenas/index.html`: la herramienta completa, en un solo archivo. Va íntegro a continuación.
- `herramientas/resenas/ux/estructura-ux.html`: documento de estructura UX, no forma parte de la web.
- `herramientas/resenas/HANDOFF.md`: notas de traspaso.

### herramientas/resenas/index.html

````html
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Generador de QR y NFC para reseñas de Google | Movida 360</title>
<meta name="description" content="Crea gratis un QR y un enlace NFC para pedir reseñas de Google a tus clientes, atiende en privado a quien no quedó contento y gestiona las valoraciones desde una bandeja.">
<meta name="robots" content="index,follow" id="robots">
<link rel="canonical" href="https://movida360.eu/herramientas/resenas/">
<meta property="og:type" content="website">
<meta property="og:title" content="Generador de QR y NFC para reseñas de Google">
<meta property="og:description" content="QR descargable, enlace para tarjetas NFC y bandeja de valoraciones para negocios locales. Herramienta de Movida 360.">
<meta property="og:url" content="https://movida360.eu/herramientas/resenas/">
<meta name="theme-color" content="#18202c">
<script>
  // Modo cliente (llega desde el QR o la tarjeta NFC): se decide antes de pintar para evitar parpadeos
  if (/[?&]g=/.test(location.search)) document.documentElement.classList.add('is-client');
</script>
<script src="https://cdn.tailwindcss.com/3.4.17"></script>
<script>
  tailwind.config = { theme: { extend: { colors: { m: '#c3317d', m2: '#a8286a', ink: '#18202c', ink2: '#1c2735', card: '#243244', line: '#2f3e52', soft: '#c9d2de', star: '#f5b301' } } } };
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" defer></script>
<style>
  .is-client .owner { display: none !important; }
  html:not(.is-client) .client-only { display: none !important; }
  .star-btn svg { transition: transform .12s ease; }
  .star-btn:hover svg, .star-btn:focus-visible svg { transform: scale(1.12); }
  .star-btn:focus-visible { outline: 3px solid #c3317d; outline-offset: 3px; border-radius: 10px; }
  details summary::-webkit-details-marker { display: none; }
  details[open] summary .chev { transform: rotate(180deg); }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebApplication","name":"Generador de QR y NFC para reseñas de Google","url":"https://movida360.eu/herramientas/resenas/","applicationCategory":"BusinessApplication","operatingSystem":"Cualquiera con navegador","offers":{"@type":"Offer","price":"0","priceCurrency":"EUR"},"provider":{"@type":"LocalBusiness","name":"Movida 360","url":"https://movida360.eu/","telephone":"+34603603668"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
{"@type":"Question","name":"¿Cómo consigo el enlace para que me dejen reseñas en Google?","acceptedAnswer":{"@type":"Answer","text":"Entra en tu Perfil de Empresa de Google con tu cuenta, pulsa «Pedir reseñas» o «Compartir formulario de reseñas» y copia el enlace. Suele empezar por g.page/r/ o por search.google.com/local/writereview."}},
{"@type":"Question","name":"¿Puedo evitar que las opiniones negativas lleguen a Google?","acceptedAnswer":{"@type":"Answer","text":"No, y no conviene intentarlo: las normas de Google prohíben pedir reseñas solo a clientes satisfechos o desanimar las negativas, y puede retirar reseñas. Esta herramienta invita a todos a Google y, además, da a quien no ha quedado contento un canal directo para que puedas solucionarlo."}},
{"@type":"Question","name":"¿Dónde se guardan las valoraciones?","acceptedAnswer":{"@type":"Answer","text":"En esta versión no se suben a ningún servidor. En el modo mostrador se guardan en la tablet o el ordenador del local, y cuando el cliente valora desde su móvil la valoración te llega por WhatsApp o por email."}},
{"@type":"Question","name":"¿Cómo grabo el enlace en una tarjeta NFC?","acceptedAnswer":{"@type":"Answer","text":"Desde un móvil Android con Chrome puedes grabarla directamente con el botón «Grabar tarjeta NFC». En cualquier otro móvil usa una app gratuita de grabación NFC, elige escribir un registro de tipo URL y pega el enlace."}},
{"@type":"Question","name":"¿Funciona con iPhone?","acceptedAnswer":{"@type":"Answer","text":"Sí. El QR se escanea con la cámara y las tarjetas NFC se leen acercándolas a cualquier iPhone reciente. Para grabar tarjetas desde la propia web hace falta Android con Chrome."}},
{"@type":"Question","name":"¿Tiene algún coste la herramienta?","acceptedAnswer":{"@type":"Answer","text":"Es gratuita. Si prefieres que lo dejemos todo instalado con tarjetas o expositores NFC para tu negocio, Movida 360 se encarga de la implantación."}}
]}
</script>
</head>
<body class="bg-ink text-white antialiased">

<!-- ====================================================== MODO CLIENTE (QR / NFC) -->
<main id="client" class="client-only min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-gradient-to-b from-ink2 to-ink">
  <div id="clientWidget" class="w-full max-w-md"></div>
  <p class="mt-8 text-xs text-soft/70">Herramienta de <a class="underline hover:text-white" href="https://movida360.eu/" rel="noopener">Movida 360</a></p>
</main>

<!-- ====================================================== MODO DUEÑO -->
<header class="owner border-b border-line/70 bg-ink/95 sticky top-0 z-20 backdrop-blur">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
    <a href="https://movida360.eu/" class="font-extrabold tracking-tight text-lg">Movida <span class="text-m">360</span></a>
    <nav class="hidden sm:flex items-center gap-6 text-sm text-soft">
      <a href="#herramienta" class="hover:text-white">Herramienta</a>
      <a href="#bandeja" class="hover:text-white">Bandeja</a>
      <a href="#movida" class="hover:text-white">Implantación</a>
      <a href="#faq" class="hover:text-white">Preguntas</a>
    </nav>
    <a href="https://movida360.eu/contacto/" class="text-sm font-semibold bg-m hover:bg-m2 px-4 py-2 rounded-full">Contactar</a>
  </div>
</header>

<main class="owner">
  <!-- Cabecera corta: la herramienta tiene que verse sin desplazarse -->
  <section id="herramienta" class="max-w-6xl mx-auto px-4 pt-8 pb-12">
    <p class="text-m text-xs font-bold tracking-[.2em] uppercase">Herramienta gratuita · Negocios locales</p>
    <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold leading-tight">Generador de QR y NFC para conseguir reseñas en Google</h1>
    <p class="mt-3 text-soft max-w-3xl">Rellena los datos de tu negocio, descarga tu QR o graba tu tarjeta NFC. Los clientes contentos van directos a Google y los que no lo están te escriben a ti para que puedas solucionarlo.</p>

    <div class="mt-7 grid lg:grid-cols-[1.05fr_1fr] gap-6">
      <!-- Configuración -->
      <form id="cfgForm" class="bg-card border border-line rounded-2xl p-5 sm:p-6 space-y-5" novalidate>
        <div class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-m grid place-items-center text-sm font-bold">1</span><h2 class="text-lg font-bold">Datos de tu negocio</h2></div>

        <label class="block">
          <span class="text-sm font-semibold">Nombre del negocio *</span>
          <input id="fName" maxlength="80" required class="mt-1 w-full rounded-xl bg-ink2 border border-line px-3 py-2.5 focus:border-m focus:outline-none" placeholder="Ej.: Restaurante La Plaza">
        </label>

        <label class="block">
          <span class="text-sm font-semibold">Enlace para dejar reseñas en Google *</span>
          <input id="fGoogle" type="url" inputmode="url" required class="mt-1 w-full rounded-xl bg-ink2 border border-line px-3 py-2.5 focus:border-m focus:outline-none" placeholder="https://g.page/r/.../review">
          <span id="gHelp" class="block mt-1 text-xs text-soft">Lo encuentras en tu Perfil de Empresa de Google → «Pedir reseñas». <a href="#faq" class="underline">¿Cómo?</a></span>
        </label>

        <fieldset>
          <legend class="text-sm font-semibold">¿A partir de qué nota destacamos Google?</legend>
          <div class="mt-2 grid sm:grid-cols-2 gap-2">
            <label class="flex gap-3 items-start rounded-xl border border-line bg-ink2 p-3 cursor-pointer has-[:checked]:border-m">
              <input type="radio" name="thr" value="5" class="mt-1 accent-[#c3317d]" checked>
              <span><b>Solo 5 ★</b><span class="block text-xs text-soft">De 1 a 4 ★ se prioriza el contacto contigo.</span></span>
            </label>
            <label class="flex gap-3 items-start rounded-xl border border-line bg-ink2 p-3 cursor-pointer has-[:checked]:border-m">
              <input type="radio" name="thr" value="4" class="mt-1 accent-[#c3317d]">
              <span><b>4 y 5 ★</b><span class="block text-xs text-soft">De 1 a 3 ★ se prioriza el contacto contigo.</span></span>
            </label>
          </div>
        </fieldset>

        <div class="grid sm:grid-cols-2 gap-4">
          <label class="block">
            <span class="text-sm font-semibold">Tu WhatsApp</span>
            <input id="fWa" inputmode="tel" class="mt-1 w-full rounded-xl bg-ink2 border border-line px-3 py-2.5 focus:border-m focus:outline-none" placeholder="34 600 000 000">
          </label>
          <label class="block">
            <span class="text-sm font-semibold">Tu email</span>
            <input id="fEmail" type="email" inputmode="email" class="mt-1 w-full rounded-xl bg-ink2 border border-line px-3 py-2.5 focus:border-m focus:outline-none" placeholder="hola@tunegocio.es">
          </label>
        </div>
        <p class="-mt-2 text-xs text-soft">Aquí te llegan las valoraciones bajas que los clientes hacen desde su móvil. Pon al menos uno.</p>

        <div>
          <span class="text-sm font-semibold">Logo (opcional)</span>
          <div class="mt-1 flex items-center gap-3">
            <img id="logoPrev" alt="" class="hidden w-14 h-14 rounded-xl object-contain bg-white p-1">
            <label class="cursor-pointer text-sm font-semibold border border-line rounded-full px-4 py-2 hover:border-m">Elegir imagen<input id="fLogo" type="file" accept="image/*" class="sr-only"></label>
            <button type="button" id="logoDel" class="hidden text-sm text-soft underline">Quitar</button>
          </div>
          <p class="mt-1 text-xs text-soft">Se guarda solo en este navegador. Aparece en el QR y en el modo mostrador.</p>
        </div>

        <p id="cfgMsg" class="text-sm min-h-[1.25rem]" role="status" aria-live="polite"></p>
      </form>

      <!-- QR y NFC -->
      <div class="bg-card border border-line rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
        <div class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-m grid place-items-center text-sm font-bold">2</span><h2 class="text-lg font-bold">Tu QR y tu tarjeta NFC</h2></div>
        <div class="rounded-xl bg-ink2 border border-line p-4 grid place-items-center min-h-[260px]">
          <canvas id="qrCard" class="hidden w-full max-w-[300px] h-auto rounded-lg shadow-lg" aria-label="Vista previa del QR para imprimir"></canvas>
          <p id="qrEmpty" class="text-soft text-sm text-center px-4">Rellena el nombre y el enlace de Google para ver tu QR.</p>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button id="dlCard" type="button" disabled class="bg-m hover:bg-m2 disabled:opacity-40 disabled:cursor-not-allowed font-semibold rounded-full px-4 py-2.5 text-sm">Descargar cartel (PNG)</button>
          <button id="dlQr" type="button" disabled class="border border-line hover:border-m disabled:opacity-40 disabled:cursor-not-allowed font-semibold rounded-full px-4 py-2.5 text-sm">Solo el código (PNG)</button>
        </div>

        <div>
          <span class="text-sm font-semibold">Enlace para el QR y las tarjetas NFC</span>
          <div class="mt-1 flex gap-2">
            <input id="linkOut" readonly class="min-w-0 flex-1 rounded-xl bg-ink2 border border-line px-3 py-2 text-xs text-soft" value="">
            <button id="copyLink" type="button" disabled class="shrink-0 border border-line hover:border-m disabled:opacity-40 rounded-xl px-3 text-sm font-semibold">Copiar</button>
          </div>
          <div class="mt-2 flex flex-wrap gap-2">
            <button id="nfcWrite" type="button" disabled class="hidden border border-line hover:border-m disabled:opacity-40 rounded-full px-4 py-2 text-sm font-semibold">Grabar tarjeta NFC</button>
            <a id="kioskLink" href="#" target="_blank" rel="noopener" class="pointer-events-none opacity-40 border border-line hover:border-m rounded-full px-4 py-2 text-sm font-semibold">Abrir modo mostrador ↗</a>
          </div>
          <p id="nfcMsg" class="mt-2 text-xs text-soft" role="status" aria-live="polite">Para grabar tarjetas NFC usa una app gratuita de grabación NFC: escribe un registro de tipo URL y pega este enlace.</p>
          <p class="mt-1 text-xs text-soft">El <b>modo mostrador</b> es para una tablet en tu local: las valoraciones se guardan en ese dispositivo y aparecen en tu bandeja.</p>
        </div>
      </div>
    </div>

    <!-- Vista del cliente -->
    <div class="mt-6 bg-card border border-line rounded-2xl p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-m grid place-items-center text-sm font-bold">3</span><h2 class="text-lg font-bold">Así lo verá tu cliente</h2></div>
        <button id="resetPreview" type="button" class="text-sm text-soft underline">Reiniciar prueba</button>
      </div>
      <p class="mt-1 text-sm text-soft">Pruébalo: las valoraciones de prueba bajas se guardan en tu bandeja para que veas cómo funciona.</p>
      <div class="mt-4 rounded-2xl bg-ink2 border border-line p-4 sm:p-8 grid place-items-center">
        <div id="previewWidget" class="w-full max-w-md"></div>
      </div>
    </div>
  </section>

  <!-- Bandeja -->
  <section id="bandeja" class="bg-ink2 border-y border-line/70">
    <div class="max-w-6xl mx-auto px-4 py-12">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-m text-xs font-bold tracking-[.2em] uppercase">Panel del dueño</p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold">Bandeja de valoraciones</h2>
          <p class="mt-1 text-sm text-soft">Las valoraciones del modo mostrador y de tus pruebas. Se guardan solo en este navegador.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button id="loadDemo" type="button" class="border border-line hover:border-m rounded-full px-4 py-2 text-sm font-semibold">Cargar ejemplos (4 ★ y 3 ★)</button>
          <button id="exportCsv" type="button" class="border border-line hover:border-m rounded-full px-4 py-2 text-sm font-semibold">Exportar CSV</button>
        </div>
      </div>

      <div class="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3" id="stats"></div>

      <div class="mt-6 flex flex-wrap gap-2" role="tablist" id="filters">
        <button data-f="pendiente" class="filter px-4 py-1.5 rounded-full text-sm font-semibold border border-line">Pendientes</button>
        <button data-f="invitada" class="filter px-4 py-1.5 rounded-full text-sm font-semibold border border-line">Invitadas a Google</button>
        <button data-f="archivada" class="filter px-4 py-1.5 rounded-full text-sm font-semibold border border-line">Archivadas</button>
        <button data-f="todas" class="filter px-4 py-1.5 rounded-full text-sm font-semibold border border-line">Todas</button>
      </div>
      <div id="inbox" class="mt-4 grid md:grid-cols-2 gap-4"></div>
    </div>
  </section>

  <!-- Cómo funciona -->
  <section class="max-w-6xl mx-auto px-4 py-14">
    <h2 class="text-2xl sm:text-3xl font-extrabold text-center">Cómo funciona</h2>
    <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-card border border-line rounded-2xl p-5"><p class="text-m text-3xl font-extrabold">01</p><h3 class="mt-2 font-bold">El cliente escanea</h3><p class="mt-1 text-sm text-soft">Con el QR del cartel o acercando el móvil a la tarjeta NFC, sin instalar nada.</p></div>
      <div class="bg-card border border-line rounded-2xl p-5"><p class="text-m text-3xl font-extrabold">02</p><h3 class="mt-2 font-bold">Valora de 1 a 5 ★</h3><p class="mt-1 text-sm text-soft">Y si quiere, escribe un comentario. Le lleva segundos.</p></div>
      <div class="bg-card border border-line rounded-2xl p-5"><p class="text-m text-3xl font-extrabold">03</p><h3 class="mt-2 font-bold">Nota alta: a Google</h3><p class="mt-1 text-sm text-soft">Copiamos su comentario para que solo tenga que pegarlo en tu ficha.</p></div>
      <div class="bg-card border border-line rounded-2xl p-5"><p class="text-m text-3xl font-extrabold">04</p><h3 class="mt-2 font-bold">Nota baja: a ti primero</h3><p class="mt-1 text-sm text-soft">Te deja su contacto para que puedas solucionarlo. Google sigue disponible para todos.</p></div>
    </div>
    <div class="mt-8 rounded-2xl border border-m/50 bg-m/10 p-5 text-sm text-soft">
      <b class="text-white">Por qué no ocultamos Google a nadie:</b> las normas de Google prohíben pedir reseñas solo a clientes satisfechos o desanimar las negativas, y puede retirar reseñas de tu ficha. Esta herramienta prioriza que hables con quien no quedó contento, sin quitarle la opción de opinar en público.
    </div>
  </section>

  <!-- Movida 360 -->
  <section id="movida" class="bg-ink2 border-y border-line/70">
    <div class="max-w-6xl mx-auto px-4 py-14">
      <p class="text-m text-xs font-bold tracking-[.2em] uppercase text-center">Movida 360 · Valencia</p>
      <h2 class="mt-2 text-2xl sm:text-3xl font-extrabold text-center">¿Prefieres que te lo dejemos todo funcionando?</h2>
      <p class="mt-2 text-soft text-center max-w-2xl mx-auto">Somos una agencia de Valencia especializada en que los negocios locales se vean y se elijan en Google.</p>
      <div class="mt-8 grid md:grid-cols-3 gap-4">
        <div class="bg-card border border-line rounded-2xl p-6 flex flex-col gap-3">
          <h3 class="text-lg font-bold">Implantación con tarjetas NFC</h3>
          <p class="text-sm text-soft flex-1">Configuramos tu enlace de reseñas, diseñamos tu cartel con QR y grabamos tus tarjetas o expositores NFC para el mostrador, las mesas o el equipo.</p>
          <a href="https://movida360.eu/contacto/" class="font-semibold text-m hover:underline">Pedir implantación →</a>
        </div>
        <div class="bg-card border border-line rounded-2xl p-6 flex flex-col gap-3">
          <h3 class="text-lg font-bold">Tours virtuales 360°</h3>
          <p class="text-sm text-soft flex-1">Muestra tu local por dentro en Google Maps y Street View. Somos fotógrafos Google Street View Trusted desde 2020.</p>
          <a href="https://movida360.eu/tours-virtuales/" class="font-semibold text-m hover:underline">Ver tours virtuales →</a>
        </div>
        <div class="bg-card border border-line rounded-2xl p-6 flex flex-col gap-3">
          <h3 class="text-lg font-bold">Marketing digital</h3>
          <p class="text-sm text-soft flex-1">Diseño web, SEO local para aparecer en Google Maps, redes sociales y fotografía para tu negocio.</p>
          <a href="https://movida360.eu/marketing-digital/" class="font-semibold text-m hover:underline">Ver marketing digital →</a>
        </div>
      </div>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="https://movida360.eu/contacto/" class="bg-m hover:bg-m2 font-semibold rounded-full px-6 py-3">Pedir presupuesto</a>
        <a href="tel:+34603603668" class="border border-white/70 hover:border-m font-semibold rounded-full px-6 py-3">Llamar: 603 603 668</a>
      </div>
      <p class="mt-4 text-center text-sm"><a href="https://movida360.eu/marketing-digital/seo-local-valencia/" class="text-soft underline hover:text-white">Cómo influyen las reseñas en el SEO local →</a></p>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" class="max-w-3xl mx-auto px-4 py-14">
    <h2 class="text-2xl sm:text-3xl font-extrabold text-center">Preguntas frecuentes</h2>
    <div class="mt-8 space-y-3">
      <details class="bg-card border border-line rounded-2xl p-5"><summary class="cursor-pointer font-semibold flex justify-between gap-4">¿Cómo consigo el enlace para que me dejen reseñas en Google?<span class="chev transition">⌄</span></summary><p class="mt-3 text-sm text-soft">Entra en tu Perfil de Empresa de Google con tu cuenta (búscalo en Google o en Maps), pulsa «Pedir reseñas» o «Compartir formulario de reseñas» y copia el enlace. Suele empezar por <code>g.page/r/</code> o por <code>search.google.com/local/writereview</code>.</p></details>
      <details class="bg-card border border-line rounded-2xl p-5"><summary class="cursor-pointer font-semibold flex justify-between gap-4">¿Puedo evitar que las opiniones negativas lleguen a Google?<span class="chev transition">⌄</span></summary><p class="mt-3 text-sm text-soft">No, y no conviene intentarlo: las normas de Google prohíben pedir reseñas solo a clientes satisfechos o desanimar las negativas, y puede retirar reseñas. Esta herramienta invita a todos a Google y, además, da a quien no ha quedado contento un canal directo para que puedas solucionarlo.</p></details>
      <details class="bg-card border border-line rounded-2xl p-5"><summary class="cursor-pointer font-semibold flex justify-between gap-4">¿Dónde se guardan las valoraciones?<span class="chev transition">⌄</span></summary><p class="mt-3 text-sm text-soft">En esta versión no se suben a ningún servidor. En el modo mostrador se guardan en la tablet o el ordenador del local, y cuando el cliente valora desde su móvil la valoración te llega por WhatsApp o por email.</p></details>
      <details class="bg-card border border-line rounded-2xl p-5"><summary class="cursor-pointer font-semibold flex justify-between gap-4">¿Cómo grabo el enlace en una tarjeta NFC?<span class="chev transition">⌄</span></summary><p class="mt-3 text-sm text-soft">Desde un móvil Android con Chrome puedes grabarla directamente con el botón «Grabar tarjeta NFC». En cualquier otro móvil usa una app gratuita de grabación NFC, elige escribir un registro de tipo URL y pega el enlace.</p></details>
      <details class="bg-card border border-line rounded-2xl p-5"><summary class="cursor-pointer font-semibold flex justify-between gap-4">¿Funciona con iPhone?<span class="chev transition">⌄</span></summary><p class="mt-3 text-sm text-soft">Sí. El QR se escanea con la cámara y las tarjetas NFC se leen acercándolas a cualquier iPhone reciente. Para grabar tarjetas desde la propia web hace falta Android con Chrome.</p></details>
      <details class="bg-card border border-line rounded-2xl p-5"><summary class="cursor-pointer font-semibold flex justify-between gap-4">¿Tiene algún coste la herramienta?<span class="chev transition">⌄</span></summary><p class="mt-3 text-sm text-soft">Es gratuita. Si prefieres que lo dejemos todo instalado con tarjetas o expositores NFC para tu negocio, <a class="underline" href="https://movida360.eu/contacto/">Movida 360 se encarga de la implantación</a>.</p></details>
    </div>
  </section>

  <footer class="border-t border-line/70">
    <div class="max-w-6xl mx-auto px-4 py-8 text-sm text-soft flex flex-wrap justify-between gap-3">
      <span>© Movida 360 · Torrent (Valencia) · <a href="mailto:info@movida360.eu" class="hover:text-white">info@movida360.eu</a></span>
      <span class="flex gap-4"><a href="https://movida360.eu/" class="hover:text-white">Inicio</a><a href="https://movida360.eu/tours-virtuales/" class="hover:text-white">Tours 360°</a><a href="https://movida360.eu/marketing-digital/" class="hover:text-white">Marketing</a></span>
    </div>
  </footer>
</main>

<div id="toast" class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 hidden bg-white text-ink text-sm font-semibold rounded-full px-5 py-2.5 shadow-xl" role="status" aria-live="polite"></div>

<script>
(function () {
  'use strict';
  var safe = function (fn) { try { return fn(); } catch (e) { console.error(e); } };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var BASE_URL = 'https://movida360.eu/herramientas/resenas/';

  /* ================================================================ CAPA DE DATOS
     Hoy: localStorage. Mañana: Supabase o Firebase con la MISMA interfaz
     (list, add, update, remove), así el resto del código no cambia.

     Ejemplo para Supabase (tabla "resenas" con columnas id, business, rating,
     comment, contact, status, source, created_at; política de inserción pública
     y de lectura solo para el dueño autenticado):

       const sb = supabase.createClient(URL_PROYECTO, CLAVE_PUBLICA_ANON);
       const SupabaseStore = {
         async list(business) { const { data } = await sb.from('resenas').select('*').eq('business', business).order('created_at', { ascending: false }); return data || []; },
         async add(r)         { await sb.from('resenas').insert(r); return r; },
         async update(id, p)  { await sb.from('resenas').update(p).eq('id', id); },
         async remove(id)     { await sb.from('resenas').delete().eq('id', id); }
       };

     Con eso, las valoraciones hechas desde el móvil del cliente también
     llegarían a la bandeja (hoy llegan por WhatsApp o email). */
  var LocalStore = {
    key: 'm360_resenas_v1',
    read: function () { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { return []; } },
    write: function (a) { try { localStorage.setItem(this.key, JSON.stringify(a)); return true; } catch (e) { return false; } },
    list: function (business) { var a = this.read(); return Promise.resolve(business ? a.filter(function (r) { return r.business === business; }) : a); },
    add: function (r) { var a = this.read(); a.unshift(r); return Promise.resolve(this.write(a) ? r : null); },
    update: function (id, patch) { var a = this.read().map(function (r) { return r.id === id ? Object.assign({}, r, patch) : r; }); return Promise.resolve(this.write(a)); },
    remove: function (id) { return Promise.resolve(this.write(this.read().filter(function (r) { return r.id !== id; }))); }
  };
  var Store = LocalStore;

  var CfgStore = {
    key: 'm360_resenas_cfg_v1',
    get: function () { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { return {}; } },
    set: function (c) { try { localStorage.setItem(this.key, JSON.stringify(c)); return true; } catch (e) { return false; } }
  };

  /* ================================================================ VALIDACIÓN */
  // Solo se aceptan enlaces de Google: evita que alguien use esta página para redirigir a webs falsas
  function safeGoogle(u) {
    try {
      var x = new URL(String(u).trim());
      if (x.protocol !== 'https:') return null;
      var h = x.hostname.toLowerCase();
      if (/(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h) || h === 'g.page' || h === 'maps.app.goo.gl' || h === 'goo.gl' || h === 'g.co') return x.href;
    } catch (e) {}
    return null;
  }
  var cleanWa = function (v) { var d = String(v || '').replace(/\D/g, ''); if (/^[6789]\d{8}$/.test(d)) d = '34' + d; return /^\d{8,15}$/.test(d) ? d : ''; };
  var cleanEmail = function (v) { v = String(v || '').trim(); return /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(v) ? v : ''; };
  var cleanName = function (v) { return String(v || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 80); };
  var uid = function () { return (Date.now().toString(36) + Math.random().toString(36).slice(2, 8)); };

  /* ================================================================ UTILIDADES */
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.add('hidden'); }, 2600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); return ok;
  }
  function contactKind(c) {
    c = String(c || '').trim();
    if (cleanEmail(c)) return { type: 'email', value: cleanEmail(c) };
    var w = cleanWa(c); if (w) return { type: 'wa', value: w };
    return null;
  }
  var waUrl = function (num, text) { return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text); };
  var mailUrl = function (to, subject, body) { return 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); };
  var starsTxt = function (n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); };
  var STAR_SVG = '<svg viewBox="0 0 24 24" class="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';

  /* ================================================================ WIDGET DEL CLIENTE
     cfg: { id, n, g, t, w, e, logo }   opts: { save: bool, source: 'mostrador'|'prueba' } */
  function mountWidget(root, cfg, opts) {
    var state = { rating: 0, comment: '' };
    var card = function (inner) { return '<div class="bg-white text-ink rounded-3xl shadow-2xl p-6 sm:p-8 text-center">' + inner + '</div>'; };
    var head = function () {
      return (cfg.logo ? '<img src="' + esc(cfg.logo) + '" alt="' + esc(cfg.n) + '" class="mx-auto mb-3 h-16 max-w-[180px] object-contain">' : '') +
        '<p class="text-xs font-bold tracking-[.18em] uppercase text-m">' + esc(cfg.n || 'Tu negocio') + '</p>';
    };
    var btnMain = 'inline-flex items-center justify-center w-full rounded-full bg-m hover:bg-m2 text-white font-bold px-6 py-3.5 disabled:opacity-40 disabled:cursor-not-allowed';
    var btnAlt = 'inline-flex items-center justify-center w-full rounded-full border-2 border-ink/15 hover:border-m text-ink font-bold px-6 py-3';

    function step1() {
      root.innerHTML = card(head() +
        '<h2 class="mt-2 text-2xl font-extrabold leading-snug">¿Qué tal ha sido tu experiencia?</h2>' +
        '<div class="mt-5 flex justify-center gap-1" role="radiogroup" aria-label="Valoración de 1 a 5 estrellas">' +
        [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" role="radio" aria-checked="false" aria-label="' + i + (i === 1 ? ' estrella' : ' estrellas') + '" data-s="' + i + '" class="star-btn text-slate-300 p-0.5">' + STAR_SVG + '</button>'; }).join('') +
        '</div><p class="js-label mt-2 h-5 text-sm text-slate-500"></p>' +
        '<label class="block mt-4 text-left"><span class="text-sm font-semibold">Cuéntanos más <span class="font-normal text-slate-500">(opcional)</span></span>' +
        '<textarea class="js-comment mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 text-base focus:border-m focus:outline-none" rows="3" maxlength="1000" placeholder="¿Qué es lo que más te ha gustado?"></textarea></label>' +
        '<button type="button" class="js-send mt-4 ' + btnMain + '" disabled>Enviar valoración</button>');
      var labels = ['', 'Muy mal', 'Mejorable', 'Normal', 'Muy bien', '¡Excelente!'];
      var btns = root.querySelectorAll('.star-btn');
      var paint = function (n) { btns.forEach(function (b) { var on = +b.dataset.s <= n; b.classList.toggle('text-star', on); b.classList.toggle('text-slate-300', !on); }); };
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          state.rating = +b.dataset.s; paint(state.rating);
          btns.forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
          root.querySelector('.js-label').textContent = labels[state.rating];
          root.querySelector('.js-send').disabled = false;
          root.querySelector('.js-comment').placeholder = state.rating >= cfg.t ? '¿Qué es lo que más te ha gustado?' : '¿Qué podemos mejorar?';
        });
        b.addEventListener('mouseenter', function () { paint(+b.dataset.s); });
        b.addEventListener('mouseleave', function () { paint(state.rating); });
        b.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = Math.min(5, Math.max(1, (state.rating || 0) + (e.key === 'ArrowRight' ? 1 : -1))); btns[n - 1].click(); btns[n - 1].focus(); }
        });
      });
      root.querySelector('.js-send').addEventListener('click', function () {
        state.comment = root.querySelector('.js-comment').value.trim().slice(0, 1000);
        if (state.rating >= cfg.t) high(); else low();
      });
    }

    function high() {
      var hasC = !!state.comment;
      if (opts.save) Store.add({ id: uid(), business: cfg.id, rating: state.rating, comment: state.comment, contact: '', status: 'google', source: opts.source, createdAt: new Date().toISOString() });
      var go = function () { if (hasC) copyText(state.comment); };
      root.innerHTML = card(head() +
        '<div class="mt-3 text-5xl" aria-hidden="true">🎉</div>' +
        '<h2 class="mt-2 text-2xl font-extrabold">¡Muchas gracias!</h2>' +
        '<p class="mt-2 text-slate-600">' + (hasC ? 'Hemos copiado tu comentario. En Google solo tienes que <b>pegarlo</b> y elegir las estrellas: te llevará un minuto.' : '¿Nos ayudas contándolo en Google? Te llevará un minuto y a nosotros nos ayuda muchísimo.') + '</p>' +
        '<a href="' + esc(cfg.g) + '" target="_blank" rel="noopener" class="js-google mt-5 ' + btnMain + '">Publicar mi reseña en Google</a>' +
        (hasC ? '<button type="button" class="js-copy mt-2 text-sm text-slate-500 underline">Copiar otra vez mi comentario</button>' : ''));
      go();
      root.querySelector('.js-google').addEventListener('click', go);
      var c = root.querySelector('.js-copy'); if (c) c.addEventListener('click', function () { go(); toast('Comentario copiado'); });
    }

    function low() {
      var sendable = opts.save || cfg.w || cfg.e;
      root.innerHTML = card(head() +
        '<h2 class="mt-2 text-2xl font-extrabold">Gracias por contárnoslo</h2>' +
        '<p class="mt-2 text-slate-600">Sentimos que no haya sido perfecto. Déjanos un teléfono o un email y te contactaremos para solucionarlo.</p>' +
        '<label class="block mt-4 text-left"><span class="text-sm font-semibold">Teléfono, WhatsApp o email</span>' +
        '<input class="js-contact mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 text-base focus:border-m focus:outline-none" autocomplete="tel" placeholder="600 000 000 o tu@email.com"></label>' +
        '<p class="js-err mt-1 h-5 text-left text-sm text-red-600" role="alert"></p>' +
        (opts.save ? '<button type="button" class="js-save mt-2 ' + btnMain + '">Enviar</button>' : '') +
        (!opts.save && cfg.w ? '<button type="button" class="js-wa mt-2 ' + btnMain + '">Enviar por WhatsApp</button>' : '') +
        (!opts.save && cfg.e ? '<button type="button" class="js-mail mt-2 ' + (cfg.w ? btnAlt : btnMain) + '">Enviar por email</button>' : '') +
        (!sendable ? '<p class="mt-3 text-sm text-slate-600">Puedes comentarlo directamente con el equipo de ' + esc(cfg.n) + '.</p>' : '') +
        '<p class="mt-3 text-xs text-slate-500">Usaremos tu contacto solo para responder a tu valoración. Responsable: ' + esc(cfg.n) + '.</p>' +
        '<p class="mt-4 text-sm text-slate-500">¿Prefieres dejar tu opinión en público? <a href="' + esc(cfg.g) + '" target="_blank" rel="noopener" class="underline">Escríbela en Google</a></p>');
      var read = function () {
        var raw = root.querySelector('.js-contact').value.trim();
        var k = contactKind(raw);
        root.querySelector('.js-err').textContent = k ? '' : 'Escribe un teléfono o un email válido.';
        return k ? raw : null;
      };
      var msg = function (contact) {
        return 'Nueva valoración para ' + cfg.n + '\n' + starsTxt(state.rating) + ' (' + state.rating + '/5)\n' +
          (state.comment ? 'Comentario: ' + state.comment + '\n' : '') + 'Contacto: ' + contact;
      };
      var done = function () {
        root.innerHTML = card(head() + '<div class="mt-3 text-5xl" aria-hidden="true">🤝</div><h2 class="mt-2 text-2xl font-extrabold">¡Recibido!</h2><p class="mt-2 text-slate-600">Gracias por ayudarnos a mejorar. Te contactaremos lo antes posible.</p>' +
          (opts.save ? '<button type="button" class="js-again mt-5 ' + btnAlt + '">Nueva valoración</button>' : ''));
        var a = root.querySelector('.js-again'); if (a) a.addEventListener('click', function () { state = { rating: 0, comment: '' }; step1(); });
      };
      var s = root.querySelector('.js-save');
      if (s) s.addEventListener('click', function () {
        var c = read(); if (!c) return;
        Store.add({ id: uid(), business: cfg.id, rating: state.rating, comment: state.comment, contact: c, status: 'pendiente', source: opts.source, createdAt: new Date().toISOString() })
          .then(function (ok) { if (!ok) toast('No se ha podido guardar en este navegador'); done(); if (opts.onSaved) opts.onSaved(); });
      });
      var w = root.querySelector('.js-wa');
      if (w) w.addEventListener('click', function () { var c = read(); if (!c) return; window.open(waUrl(cfg.w, msg(c)), '_blank', 'noopener'); done(); });
      var m = root.querySelector('.js-mail');
      if (m) m.addEventListener('click', function () { var c = read(); if (!c) return; location.href = mailUrl(cfg.e, 'Valoración de ' + state.rating + '/5 para ' + cfg.n, msg(c)); done(); });
    }

    if (opts.save && cfg.n && opts.source === 'mostrador') {
      // En el mostrador, tras dar las gracias vuelve solo al inicio para el siguiente cliente
      root.addEventListener('click', function (e) {
        if (e.target.closest('.js-google')) setTimeout(function () { state = { rating: 0, comment: '' }; step1(); }, 15000);
      });
    }
    step1();
    return { reset: function () { state = { rating: 0, comment: '' }; step1(); } };
  }

  /* ================================================================ ENLACES */
  function buildLink(cfg, kiosk) {
    var base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : BASE_URL;
    var q = new URLSearchParams();
    q.set('n', cfg.n); q.set('g', cfg.g); q.set('t', String(cfg.t));
    if (cfg.w) q.set('w', cfg.w);
    if (cfg.e) q.set('e', cfg.e);
    q.set('b', cfg.id);
    if (kiosk) q.set('k', '1');
    return base + '?' + q.toString();
  }

  /* ================================================================ MODO CLIENTE */
  function startClient() {
    var robots = $('robots'); if (robots) robots.setAttribute('content', 'noindex,follow');
    var q = new URLSearchParams(location.search);
    var g = safeGoogle(q.get('g'));
    var root = $('clientWidget');
    if (!g) {
      root.innerHTML = '<div class="bg-white text-ink rounded-3xl p-8 text-center"><h1 class="text-xl font-extrabold">Este enlace no es válido</h1><p class="mt-2 text-slate-600">Pide al negocio que revise su código QR o su tarjeta.</p></div>';
      return;
    }
    var kiosk = q.get('k') === '1';
    var saved = CfgStore.get();
    var cfg = { id: String(q.get('b') || '').slice(0, 40), n: cleanName(q.get('n')) || 'nuestro negocio', g: g, t: q.get('t') === '4' ? 4 : 5, w: cleanWa(q.get('w')), e: cleanEmail(q.get('e')) };
    if (kiosk && saved.id && saved.id === cfg.id && saved.logo) cfg.logo = saved.logo;
    document.title = 'Valora tu experiencia en ' + cfg.n;
    mountWidget(root, cfg, { save: kiosk, source: 'mostrador' });
  }

  /* ================================================================ MODO DUEÑO */
  function startOwner() {
    var cfg = Object.assign({ id: uid(), n: '', g: '', t: 5, w: '', e: '', logo: '' }, CfgStore.get());
    if (!cfg.id) cfg.id = uid();
    var preview = null, qrReady = false, lastLink = '';

    // Rellenar formulario
    $('fName').value = cfg.n; $('fGoogle').value = cfg.g; $('fWa').value = cfg.w; $('fEmail').value = cfg.e;
    document.querySelectorAll('input[name=thr]').forEach(function (r) { r.checked = +r.value === +cfg.t; });
    showLogo();

    function valid() { return !!(cleanName(cfg.n) && safeGoogle(cfg.g)); }

    function readForm() {
      cfg.n = cleanName($('fName').value);
      cfg.g = $('fGoogle').value.trim();
      cfg.t = +(document.querySelector('input[name=thr]:checked') || { value: 5 }).value;
      cfg.w = cleanWa($('fWa').value);
      cfg.e = cleanEmail($('fEmail').value);
      CfgStore.set(cfg);
      var msg = $('cfgMsg'), gOk = safeGoogle(cfg.g);
      $('fGoogle').classList.toggle('border-red-500', !!cfg.g && !gOk);
      if (cfg.g && !gOk) { msg.className = 'text-sm min-h-[1.25rem] text-red-300'; msg.textContent = 'El enlace tiene que ser de Google (g.page, google.com, maps.app.goo.gl…).'; }
      else if ($('fWa').value.trim() && !cfg.w) { msg.className = 'text-sm min-h-[1.25rem] text-red-300'; msg.textContent = 'Revisa el WhatsApp: escribe el número con su prefijo, por ejemplo 34 600 000 000.'; }
      else if ($('fEmail').value.trim() && !cfg.e) { msg.className = 'text-sm min-h-[1.25rem] text-red-300'; msg.textContent = 'Revisa el email.'; }
      else if (valid() && !cfg.w && !cfg.e) { msg.className = 'text-sm min-h-[1.25rem] text-amber-300'; msg.textContent = 'Sin WhatsApp ni email, las valoraciones bajas desde el móvil del cliente no te llegarán.'; }
      else if (valid()) { msg.className = 'text-sm min-h-[1.25rem] text-emerald-300'; msg.textContent = '✓ Guardado en este navegador.'; }
      else msg.textContent = '';
    }

    var timer;
    function refresh() { clearTimeout(timer); timer = setTimeout(function () { safe(readForm); safe(updateOutputs); }, 180); }
    $('cfgForm').addEventListener('input', refresh);
    $('cfgForm').addEventListener('change', refresh);
    $('cfgForm').addEventListener('submit', function (e) { e.preventDefault(); });

    // Logo: se reduce a 256 px para que quepa en el navegador
    $('fLogo').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      if (!/^image\//.test(f.type)) { toast('Elige una imagen'); return; }
      var rd = new FileReader();
      rd.onload = function () {
        var im = new Image();
        im.onload = function () {
          var s = Math.min(1, 256 / Math.max(im.width, im.height));
          var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s));
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          cfg.logo = c.toDataURL('image/png');
          if (!CfgStore.set(cfg)) toast('El logo es demasiado grande para guardarlo');
          showLogo(); updateOutputs();
        };
        im.onerror = function () { toast('No se ha podido leer la imagen'); };
        im.src = rd.result;
      };
      rd.readAsDataURL(f);
      this.value = '';
    });
    $('logoDel').addEventListener('click', function () { cfg.logo = ''; CfgStore.set(cfg); showLogo(); updateOutputs(); });
    function showLogo() {
      $('logoPrev').classList.toggle('hidden', !cfg.logo); $('logoDel').classList.toggle('hidden', !cfg.logo);
      if (cfg.logo) $('logoPrev').src = cfg.logo; else $('logoPrev').removeAttribute('src');
    }

    // QR
    function makeQr(text, size) {
      return new Promise(function (resolve, reject) {
        if (!window.QRCode) return reject(new Error('qr'));
        var holder = document.createElement('div');
        new window.QRCode(holder, { text: text, width: size, height: size, colorDark: '#18202c', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.H });
        var cv = holder.querySelector('canvas');
        if (cv) return resolve(cv);
        var img = holder.querySelector('img');
        if (img) { img.onload = function () { var c = document.createElement('canvas'); c.width = c.height = size; c.getContext('2d').drawImage(img, 0, 0, size, size); resolve(c); }; return; }
        reject(new Error('qr'));
      });
    }
    function loadImg(src) { return new Promise(function (res) { if (!src) return res(null); var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }
    function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    function fitFont(ctx, text, weight, max, min, width) { var s = max; do { ctx.font = weight + ' ' + s + 'px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'; s -= 2; } while (ctx.measureText(text).width > width && s > min); }

    function drawLogoOnQr(ctx, logo, x, y, qrSize) {
      if (!logo) return;
      var box = qrSize * 0.22, pad = box * 0.12;
      var bx = x + (qrSize - box) / 2, by = y + (qrSize - box) / 2;
      ctx.fillStyle = '#ffffff'; roundRect(ctx, bx, by, box, box, box * 0.18); ctx.fill();
      var s = Math.min((box - pad * 2) / logo.width, (box - pad * 2) / logo.height);
      var w = logo.width * s, h = logo.height * s;
      ctx.drawImage(logo, bx + (box - w) / 2, by + (box - h) / 2, w, h);
    }

    function renderCard(link) {
      return Promise.all([makeQr(link, 1000), loadImg(cfg.logo)]).then(function (r) {
        var qr = r[0], logo = r[1];
        var W = 1240, H = 1754; // A5/A4 en vertical
        var c = $('qrCard'); c.width = W; c.height = H;
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#18202c'; ctx.fillRect(0, 0, W, 330);
        ctx.fillStyle = '#c3317d'; ctx.fillRect(0, 330, W, 14);
        ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff';
        fitFont(ctx, cfg.n, '800', 88, 40, W - 140); ctx.fillText(cfg.n, W / 2, 160);
        ctx.fillStyle = '#f5b301'; ctx.font = '64px system-ui, sans-serif'; ctx.fillText('★★★★★', W / 2, 262);
        ctx.fillStyle = '#18202c'; fitFont(ctx, '¿Qué tal tu experiencia?', '800', 72, 40, W - 140); ctx.fillText('¿Qué tal tu experiencia?', W / 2, 470);
        ctx.fillStyle = '#4a5568'; ctx.font = '500 44px system-ui, sans-serif'; ctx.fillText('Escanea el código con la cámara del móvil', W / 2, 545);
        var qs = 860, qx = (W - qs) / 2, qy = 600;
        ctx.imageSmoothingEnabled = false; ctx.drawImage(qr, qx, qy, qs, qs); ctx.imageSmoothingEnabled = true;
        drawLogoOnQr(ctx, logo, qx, qy, qs);
        ctx.fillStyle = '#18202c'; ctx.font = '700 46px system-ui, sans-serif'; ctx.fillText('Tu opinión nos ayuda a mejorar', W / 2, 1570);
        ctx.fillStyle = '#94a3b8'; ctx.font = '500 26px system-ui, sans-serif'; ctx.fillText('QR creado con movida360.eu', W / 2, 1690);
        return { qr: qr, logo: logo };
      });
    }

    var parts = null;
    function updateOutputs() {
      var ok = valid();
      $('qrEmpty').classList.toggle('hidden', ok); $('qrCard').classList.toggle('hidden', !ok);
      ['dlCard', 'dlQr', 'copyLink', 'nfcWrite'].forEach(function (id) { $(id).disabled = !ok; });
      var k = $('kioskLink'); k.classList.toggle('pointer-events-none', !ok); k.classList.toggle('opacity-40', !ok);
      var pcfg = Object.assign({}, cfg, { g: safeGoogle(cfg.g) || 'https://www.google.com/' });
      if (preview) preview.update(pcfg);
      if (!ok) { $('linkOut').value = ''; qrReady = false; return; }
      lastLink = buildLink(cfg, false);
      $('linkOut').value = lastLink;
      k.href = buildLink(cfg, true);
      renderCard(lastLink).then(function (p) { parts = p; qrReady = true; }, function () {
        $('qrEmpty').textContent = 'No se ha podido cargar el generador de QR. Revisa tu conexión y recarga la página.';
        $('qrEmpty').classList.remove('hidden'); $('qrCard').classList.add('hidden');
      });
    }

    function slug(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'negocio'; }
    function download(canvas, name) {
      var a = document.createElement('a'); a.download = name; a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a); a.click(); a.remove();
    }
    $('dlCard').addEventListener('click', function () { if (qrReady) { download($('qrCard'), 'cartel-resenas-' + slug(cfg.n) + '.png'); toast('Cartel descargado ✓'); } });
    $('dlQr').addEventListener('click', function () {
      if (!qrReady || !parts) return;
      var s = 1000, m = 80, c = document.createElement('canvas'); c.width = c.height = s + m * 2;
      var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(parts.qr, m, m, s, s); ctx.imageSmoothingEnabled = true;
      drawLogoOnQr(ctx, parts.logo, m, m, s);
      download(c, 'qr-resenas-' + slug(cfg.n) + '.png'); toast('Código QR descargado ✓');
    });
    $('copyLink').addEventListener('click', function () { copyText(lastLink).then(function (ok) { toast(ok ? 'Enlace copiado ✓' : 'Cópialo manualmente'); }); });

    // NFC: grabación directa solo en Android con Chrome; en el resto, instrucciones
    if ('NDEFReader' in window) {
      $('nfcWrite').classList.remove('hidden');
      $('nfcMsg').textContent = 'Pulsa «Grabar tarjeta NFC» y acerca la tarjeta a la parte trasera del móvil.';
      $('nfcWrite').addEventListener('click', function () {
        safe(function () {
          var nd = new window.NDEFReader();
          $('nfcMsg').textContent = 'Acerca la tarjeta NFC al móvil…';
          nd.write({ records: [{ recordType: 'url', data: lastLink }] })
            .then(function () { $('nfcMsg').textContent = '✓ Tarjeta grabada. Pruébala acercándola a otro móvil.'; toast('Tarjeta NFC grabada ✓'); })
            .catch(function (e) { $('nfcMsg').textContent = e && e.name === 'NotAllowedError' ? 'Necesitamos permiso para usar el NFC del móvil.' : 'No se ha podido grabar. Comprueba que el NFC está activado y vuelve a intentarlo.'; });
        });
      });
    }

    // Vista previa (guarda las valoraciones de prueba en la bandeja)
    var pRoot = $('previewWidget');
    preview = {
      w: null,
      sig: '',
      update: function (c) {
        // Solo se reinicia la prueba si cambia algo que el cliente ve
        var sig = JSON.stringify([c.n, c.g, c.t, c.w, c.e, c.logo]);
        if (this.w && sig === this.sig) return;
        this.sig = sig; this.w = mountWidget(pRoot, c, { save: true, source: 'prueba', onSaved: renderInbox });
      }
    };
    $('resetPreview').addEventListener('click', function () { if (preview.w) preview.w.reset(); });

    /* ---------------------------------------------- Bandeja */
    var filter = 'pendiente';
    var LABEL = { pendiente: ['Pendiente', 'bg-amber-400/15 text-amber-300'], invitada: ['Invitada a Google', 'bg-sky-400/15 text-sky-300'], archivada: ['Archivada', 'bg-slate-400/15 text-slate-300'], google: ['Enviada a Google', 'bg-emerald-400/15 text-emerald-300'] };
    document.querySelectorAll('.filter').forEach(function (b) { b.addEventListener('click', function () { filter = b.dataset.f; renderInbox(); }); });

    function renderInbox() {
      Store.list().then(function (all) {
        var retained = all.filter(function (r) { return r.status !== 'google'; });
        var stats = [
          ['Valoraciones', all.length],
          ['Enviadas a Google', all.filter(function (r) { return r.status === 'google'; }).length],
          ['Pendientes', all.filter(function (r) { return r.status === 'pendiente'; }).length],
          ['Nota media', all.length ? (all.reduce(function (s, r) { return s + r.rating; }, 0) / all.length).toFixed(1) + ' ★' : '—']
        ];
        $('stats').innerHTML = stats.map(function (s) { return '<div class="bg-card border border-line rounded-2xl p-4"><p class="text-2xl font-extrabold">' + s[1] + '</p><p class="text-xs text-soft">' + s[0] + '</p></div>'; }).join('');
        document.querySelectorAll('.filter').forEach(function (b) { var on = b.dataset.f === filter; b.classList.toggle('bg-m', on); b.classList.toggle('border-m', on); });
        var list = filter === 'todas' ? all : retained.filter(function (r) { return r.status === filter; });
        if (!list.length) {
          $('inbox').innerHTML = '<div class="md:col-span-2 rounded-2xl border border-dashed border-line p-8 text-center text-soft text-sm">' +
            (all.length ? 'No hay valoraciones en esta vista.' : 'Aún no hay valoraciones. Prueba la vista del cliente con una nota baja o carga los ejemplos.') + '</div>';
          return;
        }
        $('inbox').innerHTML = list.map(function (r) {
          var k = contactKind(r.contact), lb = LABEL[r.status] || LABEL.pendiente;
          var d = new Date(r.createdAt);
          var canAct = r.status !== 'google';
          return '<article class="bg-card border border-line rounded-2xl p-5 flex flex-col gap-3" data-id="' + esc(r.id) + '">' +
            '<div class="flex items-start justify-between gap-3"><div><p class="text-star text-xl tracking-wider" aria-label="' + r.rating + ' de 5 estrellas">' + starsTxt(r.rating) + '</p>' +
            '<p class="text-xs text-soft">' + esc(d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })) + ' · ' + esc(d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })) + ' · ' + esc(r.source || '') + '</p></div>' +
            '<span class="shrink-0 text-xs font-semibold rounded-full px-2.5 py-1 ' + lb[1] + '">' + lb[0] + '</span></div>' +
            '<p class="text-sm ' + (r.comment ? '' : 'text-soft italic') + '">' + (r.comment ? '«' + esc(r.comment) + '»' : 'Sin comentario') + '</p>' +
            (r.contact ? '<p class="text-sm text-soft">Contacto: <b class="text-white">' + esc(r.contact) + '</b></p>' : '') +
            (canAct ? '<div class="flex flex-wrap gap-2 pt-1">' +
              (k ? '<button data-a="contact" class="act bg-m hover:bg-m2 rounded-full px-3.5 py-1.5 text-xs font-bold">' + (k.type === 'wa' ? 'Contactar por WhatsApp' : 'Contactar por email') + '</button>' : '') +
              (k ? '<button data-a="invite" class="act border border-line hover:border-m rounded-full px-3.5 py-1.5 text-xs font-bold">Invitar a Google</button>' : '') +
              (r.status === 'archivada' ? '<button data-a="restore" class="act border border-line hover:border-m rounded-full px-3.5 py-1.5 text-xs font-bold">Recuperar</button>'
                : '<button data-a="archive" class="act border border-line hover:border-m rounded-full px-3.5 py-1.5 text-xs font-bold">Archivar</button>') +
              '<button data-a="delete" class="act text-soft hover:text-white underline px-1 text-xs">Eliminar</button></div>' : '') +
            '</article>';
        }).join('');
      });
    }

    $('inbox').addEventListener('click', function (e) {
      var b = e.target.closest('.act'); if (!b) return;
      var id = b.closest('article').dataset.id;
      Store.list().then(function (all) {
        var r = all.find(function (x) { return x.id === id; }); if (!r) return;
        var k = contactKind(r.contact), a = b.dataset.a, g = safeGoogle(cfg.g);
        var name = cfg.n || 'nuestro negocio';
        if (a === 'contact' && k) {
          var t = 'Hola, te escribimos de ' + name + '. Gracias por tu valoración. Sentimos que tu experiencia no fuera la que esperabas y nos gustaría saber qué pasó para solucionarlo. ¿Podemos hablar?';
          if (k.type === 'wa') window.open(waUrl(k.value, t), '_blank', 'noopener'); else location.href = mailUrl(k.value, 'Tu valoración de ' + name, t);
        } else if (a === 'invite' && k) {
          if (!g) { toast('Primero añade tu enlace de reseñas de Google arriba'); return; }
          var t2 = 'Hola, te escribimos de ' + name + '. Gracias de nuevo por tu opinión y por darnos la oportunidad de mejorar. Si te apetece, puedes compartir tu experiencia en Google aquí: ' + g;
          if (k.type === 'wa') window.open(waUrl(k.value, t2), '_blank', 'noopener'); else location.href = mailUrl(k.value, 'Tu opinión sobre ' + name, t2);
          Store.update(id, { status: 'invitada' }).then(renderInbox);
        } else if (a === 'archive') Store.update(id, { status: 'archivada' }).then(renderInbox);
        else if (a === 'restore') Store.update(id, { status: 'pendiente' }).then(renderInbox);
        else if (a === 'delete') { if (confirm('¿Eliminar esta valoración? No se puede deshacer.')) Store.remove(id).then(renderInbox); }
      });
    });

    $('loadDemo').addEventListener('click', function () {
      var now = Date.now();
      Promise.all([
        Store.add({ id: uid(), business: cfg.id, rating: 4, comment: 'Todo muy rico y el trato genial, pero tardaron un poco en traer los postres.', contact: '600 123 456', status: 'pendiente', source: 'ejemplo', createdAt: new Date(now - 3600e3).toISOString() }),
        Store.add({ id: uid(), business: cfg.id, rating: 3, comment: 'El servicio fue correcto, aunque la música estaba demasiado alta para hablar.', contact: 'cliente.ejemplo@email.com', status: 'pendiente', source: 'ejemplo', createdAt: new Date(now - 7200e3).toISOString() })
      ]).then(function () { filter = 'pendiente'; renderInbox(); toast('Ejemplos cargados'); });
    });

    $('exportCsv').addEventListener('click', function () {
      Store.list().then(function (all) {
        if (!all.length) { toast('No hay valoraciones que exportar'); return; }
        var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
        var rows = [['fecha', 'estrellas', 'comentario', 'contacto', 'estado', 'origen']].concat(all.map(function (r) { return [r.createdAt, r.rating, r.comment, r.contact, r.status, r.source]; }));
        var blob = new Blob(['﻿' + rows.map(function (r) { return r.map(q).join(';'); }).join('\n')], { type: 'text/csv;charset=utf-8' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'valoraciones-' + slug(cfg.n || 'negocio') + '.csv';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      });
    });

    window.addEventListener('storage', function (e) { if (e.key === LocalStore.key) renderInbox(); }); // el modo mostrador abierto en otra pestaña

    readForm(); renderInbox();
    // El generador de QR se carga con "defer": esperamos a que esté listo
    var tries = 0;
    (function waitQr() { if (window.QRCode || tries++ > 50) updateOutputs(); else setTimeout(waitQr, 100); })();
  }

  var start = function () { safe(document.documentElement.classList.contains('is-client') ? startClient : startOwner); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
</script>
</body>
</html>

````
