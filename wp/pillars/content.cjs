// Contenido de las 3 páginas pilar de movida360.eu
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, hero, stats, steps, faq, ctaBand, render } = L;

const U = 'https://movida360.eu/wp-content/uploads/2024/11/';
const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const SUB = {
	redes: '/marketing-digital/redes-sociales-valencia/',
	streetview: '/tours-virtuales/google-street-view/',
	fotomatones: '/eventos/fotomatones-valencia/',
};

const crossSell = (title, items, bg = C.dark) => section(bg, [
	...sectionHead('Movida 360', title, 'Tres líneas de negocio, un mismo objetivo: que más clientes te encuentren, te elijan y te recuerden.'),
	columns(items.map(([t, d, u, cta]) => card([h(3, t, { style: { typography: { fontSize: '1.4rem' } } }), muted(d), link(cta, u)]))),
]);


const caseCard = (name, sector, rows, mapsUrl) => card([
	h(3, name, { style: { typography: { fontSize: '1.6rem' } } }),
	p(sector, { textColor: C.magenta, style: { typography: { fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' } } }),
	...rows.flatMap(([n, l]) => [
		p(n, { style: { typography: { fontSize: '2rem', fontWeight: '800', lineHeight: '1.1' }, spacing: { margin: { top: '14px' } } } }),
		muted(l),
	]),
	p(`<a href="${mapsUrl}" target="_blank" rel="noreferrer noopener"><strong>Ver su perfil en Google Maps →</strong></a>`),
]);

const ATTRS_HERO = { style: { typography: { fontSize: '1.4rem' } } };

/* ---------------------------------------------------------------- MARKETING */
const marketing = {
	slug: 'marketing-digital',
	title: 'Marketing Digital en Valencia',
	seo: {
		title: 'Marketing Digital en Valencia | SEO Local, Web y Redes',
		desc: 'Agencia de marketing digital en Torrent (Valencia): SEO local, diseño web, redes sociales y captación de clientes. Pide presupuesto sin compromiso.',
		kw: 'marketing digital Valencia',
	},
	featured: 1529,
	blocks: [
		hero({
			imgId: 1529, imgUrl: U + 'tirando-foto.webp',
			eyebrowText: 'Agencia de marketing digital · Valencia y toda España',
			h1: 'Marketing digital en Valencia que convierte visitas en clientes',
			intro: 'SEO local, diseño web, redes sociales y captación de leads para negocios que quieren aparecer primero en Google y llenar su agenda, no solo sumar likes.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		stats([['Local', 'Equipo en Valencia'], ['360°', 'Estrategia, contenido y medición'], ['Google', 'Maps, Business Profile y Street View'], ['A medida', 'Planes según tu negocio']]),
		section(C.dark2, [
			...sectionHead('Servicios', 'Servicios de marketing digital para negocios locales', 'Todo lo que necesitas para que te encuentren, confíen en ti y te contacten. Puedes contratar un servicio suelto o un plan integral.'),
			...grid([
				card([h(3, 'SEO local y Google Business Profile', ATTRS_HERO), muted('Optimizamos tu ficha de Google, tu web y tus reseñas para que aparezcas en el mapa cuando alguien busca lo que vendes en tu zona.'), link('Ver SEO local', '/marketing-digital/seo-local-valencia/')]),
				card([h(3, 'Diseño web en Valencia', ATTRS_HERO), muted('Webs a medida para todo tipo de negocios, con SEO, fotografía propia y dominio de regalo. Pagas cuando ves tu web publicada.'), link('Ver diseño web', '/marketing-digital/diseno-web-valencia/')]),
				card([h(3, 'Gestión de redes sociales', ATTRS_HERO), muted('Community manager en Valencia: calendario editorial, contenido propio, gestión de la comunidad e informes de resultados.'), link('Ver gestión de redes sociales', SUB.redes)]),
				card([h(3, 'Captación de leads', ATTRS_HERO), muted('Landing pages, formularios y campañas orientadas a conseguir contactos reales y medibles, no solo tráfico.')]),
				card([h(3, 'Fotografía de producto', ATTRS_HERO), muted('Fotografía profesional de producto, gastronomía, espacios y equipo para tu web, tu ficha de Google y tus redes.'), link('Ver fotografía de producto', '/marketing-digital/fotografia-producto-valencia/')]),
				card([h(3, 'Tour virtual 360° en Google', ATTRS_HERO), muted('El complemento perfecto para tu SEO local: deja que tus clientes entren en tu negocio desde Google Maps.'), link('Ver tours virtuales', '/tours-virtuales/')]),
			], 3),
		]),
		section(C.dark, [
			...sectionHead('Por qué Movida 360', 'Marketing con los pies en tu barrio'),
			columns([
				[h(3, 'Conocemos el mercado local', ATTRS_HERO), muted('Trabajamos desde Torrent para negocios de Valencia y su área metropolitana. Sabemos cómo busca tu cliente y qué competencia tienes cerca.')],
				[h(3, 'Todo bajo un mismo equipo', ATTRS_HERO), muted('Web, Google, redes, fotografía y tours 360°: sin coordinar a cinco proveedores distintos ni perder el hilo de la estrategia.')],
				[h(3, 'Resultados que se miden', ATTRS_HERO), muted('Definimos objetivos claros —llamadas, formularios, reservas— y te enseñamos cada mes qué está funcionando y qué ajustamos.')],
			]),
		]),
		section(C.dark2, [
			...sectionHead('Método', 'Cómo trabajamos'),
			...steps([
				['Auditoría', 'Analizamos tu web, tu ficha de Google, tus redes y a tu competencia local.'],
				['Estrategia', 'Priorizamos las acciones con más impacto para tu negocio y tu presupuesto.'],
				['Ejecución', 'Ponemos en marcha la web, el SEO, el contenido y las campañas.'],
				['Medición', 'Informes claros y mejora continua según los datos.'],
			]),
		]),
		section(C.dark2, [
			...sectionHead('Campañas', 'Campañas y producción audiovisual', 'Además del día a día, dirigimos campañas completas: estrategia, identidad visual, producción y contenido.'),
			columns([
				card([h(3, 'Campaña audiovisual ECOGUÍA', ATTRS_HERO), L.behance('110395865'), muted('Campaña “Pide lo que quieras”: concepto, piezas audiovisuales y gráficas para redes.')]),
				card([h(3, 'Dirección de marketing y producción', ATTRS_HERO), L.behance('172908579'), muted('Dirección de marketing, producción ejecutiva y material audiovisual de campaña.')]),
			], '24px'),
			B('core/spacer', { height: '24px' }),
			columns([
				[B('core/image', { id: 1798, url: 'https://movida360.eu/wp-content/uploads/2026/12/campana-ecoguia-propuesta-diseno-instagram.webp', alt: 'Propuesta de diseño para Instagram de la campaña de ECOGUÍA', caption: 'ECOGUÍA: propuesta de diseño para Instagram.', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
				[B('core/image', { id: 1799, url: 'https://movida360.eu/wp-content/uploads/2026/12/campana-ecoguia-paleta-colores-marca.webp', alt: 'Paleta de colores por servicio de la marca ECOGUÍA', caption: 'ECOGUÍA: paleta de colores por servicio.', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
			], '24px'),
			p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noopener"><strong>Ver más proyectos en nuestro Behance →</strong></a>', { align: 'center' }),
		]),
		crossSell('¿Buscas algo más que marketing?', [
			['Tours virtuales 360°', 'Fotógrafos certificados Google Street View Trusted. Muestra tu local en Google Maps y genera confianza antes de la visita.', '/tours-virtuales/', 'Ver tours virtuales'],
			['Eventos y experiencias 360°', 'Videomatón 360°, espejo mágico, fotomatón y fotomosaico para bodas y eventos de empresa en Valencia.', '/eventos/', 'Ver experiencias para eventos'],
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas habituales sobre marketing digital'),
			...faq([
				['¿Cuánto tarda en notarse el SEO local?', 'Las mejoras en la ficha de Google suelen notarse en pocas semanas; el posicionamiento orgánico de la web es un trabajo de meses. Te mostramos la evolución desde el primer informe.'],
				['¿Trabajáis solo con negocios de Valencia?', 'Nuestra especialidad es el negocio local de Valencia y alrededores (Torrent, Paterna, Aldaia, Picassent…), pero también trabajamos en remoto con empresas de toda España.'],
				['¿Puedo contratar solo la gestión de redes o solo la web?', 'Sí. Puedes empezar por un servicio concreto y ampliarlo cuando lo necesites.'],
				['¿Hay permanencia?', 'Te lo explicamos con detalle en el presupuesto, adaptado a los servicios que elijas. Pregúntanos sin compromiso.'],
			]),
		]),
		ctaBand('¿Hablamos de tu proyecto?', 'Cuéntanos qué necesitas y te preparamos una propuesta sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ---------------------------------------------------------------- TOURS */
const T = (n) => U + n + '-1024x512.jpg';
const U26 = 'https://movida360.eu/wp-content/uploads/2026/11/';
const EMBEDS = require('./streetview_embeds.json');
const embed = (src, title) => B('core/html', { content: `<iframe src="${src}" title="${title}" style="border:0;width:100%;aspect-ratio:4/3;border-radius:12px" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>` });
const tours = {
	slug: 'tours-virtuales',
	title: 'Tours Virtuales 360° en Valencia',
	seo: {
		title: 'Tours Virtuales 360° en Valencia | Google Street View',
		desc: 'Fotógrafos Google Street View Trusted en Valencia. Tour 360°, ficha de Google optimizada y revisión a 30 días. Pago único al publicar.',
		kw: 'tour virtual 360 Valencia',
	},
	featured: 1558,
	blocks: [
		hero({
			imgId: 1558, imgUrl: U + 'R0010300_20241101204923-scaled.jpg',
			eyebrowText: 'Google Street View Trusted · Valencia y toda España',
			h1: 'Tours virtuales 360° en Valencia para que te elijan antes de entrar',
			intro: 'Tour 360°, actualización de Street View y optimización de tu ficha de Google en un solo servicio. Pago único, sin cuotas, y no pagas nada hasta que tu tour está publicado.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		stats([['Desde 2020', 'Fotógrafos Google Street View Trusted'], ['Al publicar', 'Pagas cuando tu tour está online'], ['Pago único', 'Sin cuotas mensuales'], ['30 días', 'Revisión de resultados incluida']]),
		section(C.dark2, [
			...sectionHead('Sectores', 'Un tour virtual para cada tipo de negocio', 'Cada espacio se fotografía de forma distinta. Adaptamos el recorrido a lo que tu cliente quiere ver antes de decidirse.'),
			...grid([
				card([img(1552, T('R0010152_20240929110116'), 'Tour virtual 360 de la terraza de un restaurante en Valencia', '2/1'), h(3, 'Restaurantes y bares', ATTRS_HERO), muted('Que tus comensales vean el ambiente, las mesas y la terraza antes de reservar.'), link('Tours para restaurantes', '/tours-virtuales/tour-virtual-restaurantes/')]),
				card([img(1564, T('R0011942_20240215075035'), 'Tour virtual 360 de una habitación de hotel', '2/1'), h(3, 'Hoteles y alojamientos', ATTRS_HERO), muted('Habitaciones, zonas comunes e instalaciones: menos dudas y más reservas directas.'), link('Tours para hoteles', '/tours-virtuales/tour-virtual-hoteles/')]),
				card([img(1563, T('R0011917_20240213175421'), 'Recorrido virtual 360 de una vivienda para inmobiliaria', '2/1'), h(3, 'Inmobiliarias', ATTRS_HERO), muted('Visitas virtuales que filtran curiosos y traen compradores e inquilinos realmente interesados.'), link('Tours para inmobiliarias', '/tours-virtuales/tour-virtual-inmobiliarias/')]),
				card([img(1565, T('R0011955_20240215094036'), 'Tour virtual 360 de un centro de estética', '2/1'), h(3, 'Clínicas, tiendas y comercios', ATTRS_HERO), muted('Transmite profesionalidad y confianza enseñando tus instalaciones tal y como son.'), link('Tours para clínicas', '/tours-virtuales/tour-virtual-clinicas/'), link('Tours para comercios y ocio', '/tours-virtuales/tour-virtual-comercios/')]),
				card([img(1601, U26 + 'tour-virtual-360-gimnasio-sala-musculacion-valencia-1024x512.webp', 'Tour virtual 360 de la sala de musculación de un gimnasio en Valencia', '2/1'), h(3, 'Gimnasios y centros deportivos', ATTRS_HERO), muted('Salas, maquinaria y zonas de entrenamiento: que el futuro socio se vea entrenando ahí antes de apuntarse.'), link('Tours para gimnasios', '/tours-virtuales/tour-virtual-gimnasios/')]),
				card([img(1605, U26 + 'tour-virtual-360-fachada-gimnasio-street-view-valencia-1024x512.jpg', 'Fachada de un gimnasio en Valencia fotografiada en 360 para Google Street View', '2/1'), h(3, 'Fachadas y exteriores', ATTRS_HERO), muted('Tu entrada y tu calle en Street View para que te reconozcan al llegar y nadie se pierda.')]),
			], 3),
		]),
		section(C.dark, [
			columns([
				[B('core/image', { id: 1613, url: U26 + 'revista-asinomas-movida-360-street-view-trusted-880x1024.webp', alt: 'Equipo de Movida 360 con chaquetas de Google Street View Trusted en la revista Asínomás (Guaranda, Ecuador)', caption: 'Nuestro equipo en la revista Asínomás (Guaranda, Ecuador).', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
				[
					L.eyebrow('Certificados por Google', 'left'),
					h(2, 'Fotógrafos Google Street View Trusted'),
					muted('Desde 2020 formamos parte del programa de fotógrafos de confianza de Google Street View: cumplimos sus estándares de calidad para capturar y publicar imágenes 360° directamente en tu ficha de Google Maps.'),
					muted('Empezamos en Ecuador, donde la revista Asínomás contó nuestro proyecto para actualizar Street View en Guaranda, y expandimos nuestra presencia en todo el país. Luego ampliamos nuestro recorrido y hoy tenemos presencia en Argentina, Costa Rica, México y España. Nuestro objetivo es claro: ayudar a los negocios locales a destacar en Google Maps.'),
					muted('Tu negocio destaca en las búsquedas locales y tus clientes pueden recorrerlo desde el móvil antes de visitarte.'),
					link('Ver tour virtual para Google Street View', SUB.streetview),
				],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Ejemplos reales', 'Pruébalo: tours publicados en Google Maps', 'Arrastra la imagen para mirar alrededor y usa las flechas para moverte. Así lo verán tus clientes desde Google.'),
			columns(EMBEDS.map((src, i) => [embed(src, `Ejemplo de tour virtual 360 en Google Maps ${i + 1}`)])),
		]),
		section(C.dark, [
			...sectionHead('Qué incluye', 'Mucho más que fotos 360°: un servicio completo para Google', 'Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.'),
			...grid([
				card([h(3, 'Tour 360° y actualización de Street View', ATTRS_HERO), muted('Sesión fotográfica profesional bajo los estándares de Google Street View Trusted, con el espacio despejado para que luzca impecable.')]),
				card([h(3, 'Ficha de Google optimizada', ATTRS_HERO), muted('Configuramos a fondo tu perfil de empresa en Google y trabajamos el SEO local para que aparezcas más y conviertas visitas en clientes.')]),
				card([h(3, 'Código para tu web', ATTRS_HERO), muted('Te entregamos el código HTML del recorrido publicado para insertarlo en tu web, o que lo haga tu agencia en minutos.')]),
				card([h(3, 'Fichas duplicadas o falsas', ATTRS_HERO), muted('Si detectamos perfiles duplicados que dividen tus búsquedas, gestionamos su eliminación para que toda la fuerza vaya a tu ficha oficial.')]),
				card([h(3, 'Fotos para redes, web y OTAs', ATTRS_HERO), muted('Material fotográfico en alta calidad listo para tus redes sociales, promociones y plataformas de reservas.')]),
				card([h(3, 'Kit de reseñas NFC', ATTRS_HERO), muted('Tarjeta NFC para que tus clientes te dejen una reseña en Google acercando el móvil, sin buscar ni escribir enlaces.')]),
			], 3),
			B('core/spacer', { height: '20px' }),
			card([
				h(3, 'Garantía y revisión a los 30 días', { textAlign: 'center' }),
				muted('Antes de empezar guardamos una captura de tu perfil de Google. Entre 20 y 30 días después de publicar, revisamos juntos las estadísticas, medimos el impacto real y hacemos los ajustes necesarios.', { align: 'center' }),
			]),
		]),
		section(C.dark2, [
			...sectionHead('Casos reales', 'Resultados medidos en Google', 'Un tour 360° y una ficha bien configurada siguen trabajando para el negocio mes tras mes. Estos son datos reales de los Perfiles de Empresa de nuestros clientes, comparados con el mismo mes del año anterior.'),
			columns([
				caseCard('WAVEPOL', 'Alquiler de barcos · Marina de Valencia', [
					['+30,6 %', 'llamadas desde Google en julio 2026 frente a julio 2025 (en junio: +2 %)'],
					['−17 % → +17 %', 'interacciones con el perfil frente al año anterior, de junio a julio'],
					['20.418', 'personas vieron su perfil en julio (+32,9 %)'],
				], 'https://maps.app.goo.gl/LAebg7ym5Z5F6tFM7'),
				caseCard('Cafetería Sa Calma', 'Cafetería · Valencia', [
					['+40,4 %', 'interacciones con el perfil en agosto 2026 frente a agosto 2025'],
					['+40,5 %', 'solicitudes de cómo llegar (104 en el mes)'],
					['+20 %', 'llamadas desde Google'],
					['1 ficha duplicada', 'eliminada: su perfil oficial pasó a concentrar todas las búsquedas'],
				], 'https://maps.app.goo.gl/aRqEYm5vLaAqp3wHA'),
				caseCard('Clinic Sur', 'Clínica dental · Murcia', [
					['+46 %', 'interacciones con el perfil en junio 2026 frente a junio 2025'],
					['+41,3 %', 'solicitudes de cómo llegar (65 en el mes)'],
					['+5,9 %', 'llamadas desde Google'],
				], 'https://maps.app.goo.gl/SFFKDf8VRDmU4T639'),
			], '24px'),
			p('Trabajamos en toda España: también confían en nosotros alojamientos, gimnasios, restaurantes y comercios de todo tipo. Pregúntanos y te mostramos resultados según tu nicho de negocio.', { align: 'center' }),
			p('Fuente: Perfil de Empresa de Google de cada cliente.', { align: 'center', style: { typography: { fontSize: '13px' }, color: { text: '#9aa6b5' } } }),
		], { anchor: 'casos' }),
		section(C.dark, [
			...sectionHead('Proceso', 'Así es el proceso'),
			...steps([
				['Visita y propuesta', 'Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.'],
				['Sesión 360°', 'Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.'],
				['Publicación', 'Publicamos el tour en Google Maps, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.'],
				['Revisión a 30 días', 'Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.'],
			]),
		]),
		crossSell('Completa tu presencia online', [
			['Marketing digital', 'SEO local, diseño web y redes sociales para convertir esas visitas de Google en clientes.', '/marketing-digital/', 'Ver marketing digital'],
			['Eventos y experiencias 360°', 'Videomatón 360°, espejo mágico y fotomatón para bodas y eventos de empresa.', '/eventos/', 'Ver experiencias para eventos'],
		], C.dark2),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre los tours virtuales 360°'),
			...faq([
				['¿Qué es Google Street View Trusted?', 'Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares de calidad para publicar imágenes 360° en Google Maps.'],
				['¿El tour se puede insertar en mi web?', 'Sí. Además de publicarlo en Google Maps, te facilitamos el enlace o el código para integrarlo en tu web y compartirlo en redes sociales.'],
				['¿Tengo que pagar por adelantado?', 'No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.'],
				['¿Cuánto cuesta un tour virtual?', 'Depende del tamaño del espacio y de lo que incluya el servicio. Tras la visita te enviamos una propuesta cerrada, sin sorpresas.'],
				['¿Tengo que cerrar el negocio durante la sesión?', 'Recomendamos hacerla con el espacio despejado para que luzca impecable. La programamos en el momento que menos afecte a tu actividad.'],
				['¿Trabajáis fuera de Valencia?', 'Sí. Estamos en Valencia, pero realizamos tours virtuales 360° en toda España.'],
				['Tengo fichas duplicadas en Google Maps o problemas con el PIN de ubicación, ¿podéis ayudarme?', 'Sí. Las fichas duplicadas o falsas dividen tus búsquedas y reseñas. Gestionamos su eliminación y te damos soporte para evitar que vuelvan a aparecer, así como los movimientos necesarios del PIN o la corrección de indicaciones para que las personas lleguen a tu negocio sin perderse.'],
			]),
		]),
		ctaBand('Haz que tus clientes entren en tu negocio desde Google', 'Pide tu presupuesto de tour virtual 360° sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ---------------------------------------------------------------- EVENTOS */
const eventos = {
	slug: 'eventos',
	title: 'Experiencias 360° para Bodas y Eventos en Valencia',
	seo: {
		title: 'Videomatón 360, Espejo Mágico y Fotomatón en Valencia',
		desc: 'Alquiler de videomatón 360°, espejo mágico, fotomatón y fotomosaico para bodas, comuniones y eventos de empresa en Valencia. Más de 7 años de experiencia.',
		kw: 'videomatón 360 Valencia',
	},
	featured: 1531,
	blocks: [
		hero({
			imgId: 1531, imgUrl: U + 'Events.jpg.webp',
			eyebrowText: 'Bodas · Comuniones · Eventos de empresa',
			h1: 'Experiencias 360° para bodas y eventos en Valencia',
			intro: 'Videomatón 360°, espejo mágico, fotomatón y fotomosaico personalizados con tu estilo o tu marca. Diversión garantizada para tus invitados y recuerdos que se llevan a casa.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		stats([['+10', 'Máquinas disponibles'], ['+7 años', 'De experiencia en eventos'], ['Ilimitadas', 'Fotos durante el servicio'], ['100%', 'Personalizable con tu marca']]),
		section(C.dark2, [
			...sectionHead('Nuestras experiencias', 'Elige la experiencia para tu evento', 'Todas se personalizan con el diseño de tu boda, tu evento o el logo de tu empresa.'),
			...grid([
				card([h(3, 'Videomatón 360°', ATTRS_HERO), muted('Plataforma giratoria que graba vídeos en cámara lenta 360° listos para compartir en redes al momento con un QR. La sensación de cualquier fiesta.'), link('Ver videomatón 360°', '/eventos/videomaton-360-valencia/')]),
				card([h(3, 'Espejo mágico', ATTRS_HERO), muted('Espejo de cuerpo entero con marco dorado: animaciones en pantalla, diseño personalizado e impresión instantánea con un acabado elegante.'), link('Ver espejo mágico', '/eventos/espejo-magico-valencia/')]),
				card([h(3, 'Fotomatón Ibiza', ATTRS_HERO), muted('Columna con pantalla grande y marco LED: fotos ilimitadas en 10×15 o tira 15×5, con atrezo y alfombra roja.'), link('Ver fotomatón Ibiza', '/eventos/fotomaton-ibiza-valencia/')]),
				card([h(3, 'Fotomatón low cost', ATTRS_HERO), muted('Nuestro fotomatón más compacto: fotos impresas sin límite, fotos digitales al instante y vídeos entrevista 4K.'), link('Ver fotomatón low cost', '/eventos/fotomaton-low-cost-valencia/')]),
				card([h(3, 'Pack espejo mágico + videomatón', ATTRS_HERO), muted('Las dos experiencias más pedidas en el mismo evento, con asistentes para las dos máquinas.'), link('Ver el pack', '/eventos/pack-espejo-magico-videomaton-360/')]),
				card([h(3, 'Fotomosaico', ATTRS_HERO), muted('Las fotos de tus invitados forman, pieza a pieza, una gran imagen final que os lleváis de recuerdo.'), link('Ver fotomosaico', '/eventos/fotomosaico-valencia/')]),
			], 3),
			p('<a href="/eventos/fotomatones-valencia/"><strong>Ver todos nuestros fotomatones en Valencia →</strong></a>', { align: 'center' }),
		]),
		section(C.dark, [
			...sectionHead('Tipos de evento', 'Para cualquier celebración'),
			...grid([
				card([h(3, 'Bodas', ATTRS_HERO), muted('El rincón favorito de los invitados y un recuerdo único para los novios.')]),
				card([h(3, 'Comuniones y cumpleaños', ATTRS_HERO), muted('Diversión para pequeños y mayores, con diseños a juego con la fiesta.')]),
				card([h(3, 'Eventos de empresa', ATTRS_HERO), muted('Lanzamientos, ferias y cenas corporativas con tu marca en cada foto y vídeo.')]),
				card([h(3, 'Fallas y fiestas', ATTRS_HERO), muted('Anima casales, fiestas patronales y eventos populares de Valencia.')]),
			], 4),
		]),
		section(C.dark2, [
			...sectionHead('Cómo funciona', 'Reservar es muy sencillo'),
			...steps([
				['Consulta', 'Dinos la fecha, el lugar y el tipo de evento.'],
				['Personalización', 'Diseñamos plantillas y marcos a tu medida.'],
				['Montaje', 'Llevamos e instalamos el equipo en tu evento.'],
				['Recuerdos', 'Tus invitados se llevan sus fotos y vídeos al momento.'],
			]),
		]),
		crossSell('Además de eventos', [
			['Tours virtuales 360°', 'Muestra tu salón de celebraciones, restaurante u hotel en Google Maps con un recorrido 360°.', '/tours-virtuales/', 'Ver tours virtuales'],
			['Marketing digital', 'SEO local, web y redes sociales para que más clientes encuentren tu negocio.', '/marketing-digital/', 'Ver marketing digital'],
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre nuestras experiencias para eventos'),
			...faq([
				['¿Con cuánta antelación debo reservar?', 'Cuanto antes mejor, sobre todo para bodas en temporada alta. Consulta disponibilidad para tu fecha sin compromiso.'],
				['¿Dónde dais servicio?', 'En Valencia capital y toda la provincia, y también en otros puntos de España bajo consulta.'],
				['¿Se puede personalizar con nuestro diseño o logo?', 'Sí. Personalizamos plantillas, marcos y pantallas con los colores, nombres o el logo de tu evento.'],
				['¿Qué necesitáis en el lugar del evento?', 'Un espacio para la instalación y una toma de corriente. Te indicamos las medidas exactas según la experiencia que elijas.'],
			]),
		]),
		ctaBand('¿Tienes fecha? Consulta disponibilidad', 'Cuéntanos tu evento y te enviamos presupuesto sin compromiso.', [['Consultar disponibilidad', CONTACT], ['603 603 668', TEL]]),
	],
};

// El serializador deja vacíos los bloques core/html en Node: se rellenan aquí en orden
const fillHtml = (html) => { let i = 0; return html.replace(/<!-- wp:html \/-->/g, () => {
	const src = EMBEDS[i]; i++;
	return `<!-- wp:html -->\n<iframe src="${src}" title="Ejemplo de tour virtual 360 en Google Maps ${i}" style="border:0;width:100%;aspect-ratio:4/3;border-radius:12px" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>\n<!-- /wp:html -->`;
}); };
const pages = [marketing, tours, eventos].map((pg) => ({ ...pg, content: L.fillBehance(fillHtml(render(pg.blocks))), blocks: undefined }));
require('fs').writeFileSync(__dirname + '/pillars.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, 'bytes'));
