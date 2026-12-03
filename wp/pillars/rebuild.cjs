// Reconstrucción de dos páginas antiguas manteniendo su URL:
// 58 /marketing-digital/redes-sociales-valencia/ y 59 /tours-virtuales/google-street-view/
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');
const OLD = require('./streetview_embeds.json');
M['tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg'] = { id: 1605, url: 'https://movida360.eu/wp-content/uploads/2026/11/tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg', large: 'https://movida360.eu/wp-content/uploads/2026/11/tour-virtual-360-fachada-gimnasio-street-view-valencia-1024x512.jpg' };

const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const A3 = { style: { typography: { fontSize: '1.35rem' } } };
const list = (items) => B('core/list', {}, items.map((t) => B('core/list-item', { content: t })));
const im = (k, alt) => B('core/image', { id: M[k].id, url: M[k].large, alt, sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } });
const maps = (n) => p('%%MAPS:' + n + '%%');
const fillMaps = (html) => html.replace(/<!-- wp:paragraph -->\n<p>%%MAPS:(\d+)%%<\/p>\n<!-- \/wp:paragraph -->/g, (_, n) =>
	'<!-- wp:html -->\n<iframe src="' + OLD[Number(n)] + '" title="Tour virtual 360 en Google Street View realizado por Movida 360" style="border:0;width:100%;aspect-ratio:4/3;border-radius:12px" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>\n<!-- /wp:html -->');
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) + '</script>\n<!-- /wp:html -->';
const serviceSchema = (name, desc, url, type) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({
	'@context': 'https://schema.org', '@type': 'Service', name, description: desc, serviceType: type, url: 'https://movida360.eu' + url,
	areaServed: [{ '@type': 'City', name: 'Valencia' }, { '@type': 'Country', name: 'España' }],
	provider: { '@type': 'LocalBusiness', name: 'Movida 360', url: 'https://movida360.eu/', telephone: '+34603603668', email: 'info@movida360.eu',
		address: { '@type': 'PostalAddress', streetAddress: 'Carrer del Camp de Morvedre, 22', postalCode: '46900', addressLocality: 'Torrent', addressRegion: 'Valencia', addressCountry: 'ES' } },
}) + '</script>\n<!-- /wp:html -->';
const ig = (k, alt, handle, name) => card([
	B('core/image', { id: M[k].id, url: M[k].large, alt, sizeSlug: 'large', linkDestination: 'none' }),
	h(3, name, { style: { typography: { fontSize: '1.2rem' } } }),
	p(`<a href="https://www.instagram.com/${handle}/" target="_blank" rel="noopener"><strong>@${handle} →</strong></a>`),
]);

/* ------------------------------------------------------------ REDES SOCIALES */
const FAQ_REDES = [
	['¿Qué hace un community manager?', 'Define la estrategia de tus redes, planifica el calendario, crea y publica el contenido, responde a tu comunidad y mide los resultados para mejorar cada mes.'],
	['¿Cuánto cuesta la gestión de redes sociales en Valencia?', 'Depende de cuántas redes gestionemos, de la frecuencia de publicación y de si incluye sesiones de fotografía y vídeo o campañas de publicidad. Te preparamos una propuesta a medida y sin compromiso.'],
	['¿En qué redes sociales trabajáis?', 'Principalmente en Instagram y Facebook, y en las redes donde esté tu público, como TikTok o LinkedIn.'],
	['¿Hacéis vosotros las fotos y los vídeos?', 'Sí. Hacemos sesiones de fotografía y vídeo en tu negocio para que tus redes tengan contenido propio y de calidad, no imágenes de banco.'],
	['¿Gestionáis también campañas de publicidad en Instagram y Facebook?', 'Sí, creamos y optimizamos campañas en Meta para conseguir más alcance, mensajes y clientes.'],
	['¿Cuándo se notan los resultados en redes sociales?', 'Las redes son un trabajo constante: en los primeros meses se ve la mejora en contenido y alcance, y los resultados en clientes llegan con la continuidad y, si se necesita, con publicidad.'],
	['¿Trabajáis con negocios fuera de Valencia?', 'Sí. Estamos en Valencia y trabajamos con negocios de l’Horta Nord, l’Horta Sud y el resto de España.'],
];
const redes = {
	targetId: 58, tmpSlug: 'redes-sociales-valencia-borrador', title: 'Gestión de Redes Sociales en Valencia', parent: 1592, url: '/marketing-digital/redes-sociales-valencia/',
	seo: { title: 'Gestión de Redes Sociales y Community Manager en Valencia', desc: 'Community manager en Valencia: estrategia, fotografía y vídeo propios, publicación, gestión de la comunidad y campañas en Meta para restaurantes, clínicas y negocios.', kw: 'gestión de redes sociales Valencia' },
	featured: M['gestion-redes-sociales-valencia-cuentas-instagram.webp'].id, faq: FAQ_REDES,
	schema: ['Gestión de redes sociales en Valencia', 'Community manager, creación de contenido, fotografía y vídeo, y campañas en Meta para negocios de Valencia.', 'Gestión de redes sociales'],
	blocks: [
		L.splitHero({
			media: im('gestion-redes-sociales-valencia-cuentas-instagram.webp', 'Cuentas de Instagram gestionadas por Movida 360'),
			eyebrowText: 'Marketing digital · Redes sociales',
			h1: 'Gestión de redes sociales en Valencia con contenido propio',
			intro: 'Nos encargamos de tus redes de principio a fin: estrategia, fotos y vídeos hechos por nuestro equipo, publicación, comunidad y publicidad. Tú te dedicas a tu negocio.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.magenta, [
			columns([
				[h(3, 'Contenido propio', { textAlign: 'center' }), p('Fotografía y vídeo hechos en tu negocio, no imágenes de banco.', { align: 'center' })],
				[h(3, 'Certificación de Meta', { textAlign: 'center' }), p('Community manager con certificación oficial de Meta.', { align: 'center' })],
				[h(3, 'Resultados medidos', { textAlign: 'center' }), p('Revisamos las métricas y ajustamos la estrategia.', { align: 'center' })],
			], '24px'),
		], { pad: '50px' }),
		section(C.dark, [
			columns([
				[L.eyebrow('Qué incluye', 'left'), h(2, 'Todo lo que hacemos por tus redes'), muted('Un community manager que conoce tu negocio y una producción audiovisual propia trabajando juntos.')],
				[list(['Auditoría de tus redes y de tu competencia', 'Estrategia y línea gráfica de tu marca', 'Calendario editorial de publicaciones', 'Sesiones de fotografía y vídeo, incluidos reels', 'Publicación y gestión de la comunidad', 'Campañas de publicidad en Instagram y Facebook', 'Análisis de métricas y mejora continua'])],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Cuentas que gestionamos', 'Algunas de las redes que llevamos', 'Clínicas, estética, hostelería y ocio. Capturas publicadas con autorización de cada cliente.'),
			columns([
				[ig('redes-sociales-dra-angelica-bouret-instagram.webp', 'Perfil de Instagram de la Dra. Angélica Bouret gestionado por Movida 360', 'dra.angelicabouret', 'Dra. Angélica Bouret')],
				[ig('redes-sociales-clinica-oral-dental-instagram.webp', 'Perfil de Instagram de Clínica Oral Dental gestionado por Movida 360', 'clinicaoraldental', 'Clínica Oral Dental')],
				[ig('redes-sociales-delorean-lounge-instagram.webp', 'Perfil de Instagram de Delorean Lounge gestionado por Movida 360', 'deloreanlounge', 'Delorean Lounge')],
			], '20px'),
			B('core/spacer', { height: '20px' }),
			columns([
				[ig('redes-sociales-duboh-lashes-beauty-instagram.webp', 'Perfil de Instagram de Duboh Lashes & Beauty gestionado por Movida 360', 'duboh_lashesbeauty', 'Duboh Lashes & Beauty')],
				[ig('redes-sociales-plumero-show-instagram.webp', 'Perfil de Instagram de Plumero Show gestionado por Movida 360', 'plumeroshow', 'Plumero Show')],
				[ig('redes-sociales-dra-angelica-bouret-contenido.webp', 'Contenido en vídeo para Instagram creado por Movida 360', 'dra.angelicabouret', 'Contenido en vídeo')],
			], '20px'),
		]),
		section(C.dark, [
			columns([
				[im('redes-sociales-fotografia-delorean-lounge-valencia.webp', 'Fotografía para redes sociales de Delorean Lounge en Valencia')],
				[L.eyebrow('Producción propia', 'left'), h(2, 'Fotos y vídeos que paran el scroll'), muted('La diferencia entre unas redes que funcionan y otras que no está en el contenido. Por eso hacemos nosotros las sesiones de fotografía y vídeo en tu negocio: platos, productos, tratamientos, equipo y ambiente.'),
					link('Ver fotografía de producto y gastronómica', '/marketing-digital/fotografia-producto-valencia/'),
					p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noopener"><strong>Ver nuestro portafolio en Behance →</strong></a>')],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Para quién', 'Redes sociales para cada tipo de negocio'),
			...grid([
				card([h(3, 'Restaurantes y bares', A3), muted('Platos, ambiente y eventos que llenan mesas y reservas.')]),
				card([h(3, 'Clínicas y estética', A3), muted('Contenido que explica tratamientos y genera confianza.')]),
				card([h(3, 'Belleza y bienestar', A3), muted('Resultados, antes y después y un día a día que engancha.')]),
				card([h(3, 'Ocio y eventos', A3), muted('Planes, fiestas y experiencias que la gente quiere compartir.')]),
			], 2),
		]),
		section(C.dark, [
			...sectionHead('Proceso', 'Cómo trabajamos tus redes'),
			...steps([
				['Auditoría', 'Analizamos tus redes, tu público y a tu competencia.'],
				['Estrategia', 'Definimos objetivos, tono, línea gráfica y calendario.'],
				['Contenido', 'Hacemos las fotos y los vídeos y preparamos cada publicación.'],
				['Medición', 'Revisamos los resultados y ajustamos la estrategia.'],
			]),
		]),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre la gestión de redes sociales'), ...faq(FAQ_REDES)]),
		section(C.dark, [
			...sectionHead('Más servicios', 'Completa tu presencia online'),
			columns([
				card([h(3, 'Diseño web', A3), muted('Una web a la que llevar todo el tráfico de tus redes.'), link('Ver diseño web', '/marketing-digital/diseno-web-valencia/')]),
				card([h(3, 'SEO local', A3), muted('Que también te encuentren en Google Maps.'), link('Ver SEO local', '/marketing-digital/seo-local-valencia/')]),
				card([h(3, 'Fotografía de producto', A3), muted('Sesiones sencillas o producciones elaboradas.'), link('Ver fotografía', '/marketing-digital/fotografia-producto-valencia/')]),
			]),
		]),
		ctaBand('¿Hablamos de tus redes?', 'Te proponemos una estrategia a medida para tu negocio, sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ GOOGLE STREET VIEW */
const FAQ_SV = [
	['¿Qué es Google Street View para empresas?', 'Es la posibilidad de mostrar el interior de tu negocio en Google Maps con imágenes 360° navegables, conectadas al mapa, igual que las calles de Street View. Antes se conocía como Google Business View.'],
	['¿Cómo actualizo el Street View de mi negocio?', 'Un fotógrafo profesional captura tu local en 360°, conecta los puntos de vista y los publica con las herramientas oficiales de Google en tu ficha. Así sustituyes imágenes antiguas o de baja calidad por un recorrido actual.'],
	['¿Cuánto tarda en aparecer el tour en Google Maps?', 'Tras la publicación, Google procesa las imágenes y suelen aparecer en tu ficha en poco tiempo, aunque a veces tarda algunos días.'],
	['Ya hay fotos 360° subidas por clientes, ¿sirve de algo hacer un tour profesional?', 'Sí. Las fotos de usuarios suelen ser sueltas, antiguas o de baja calidad. Un tour profesional, completo y conectado muestra tu negocio como tú quieres que lo vean.'],
	['¿Qué significa ser fotógrafo Google Street View Trusted?', 'Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares de calidad para publicar en Street View. Formamos parte de él desde 2020.'],
	['¿Se puede fotografiar también la fachada y la calle?', 'Sí. Incluimos la entrada y el exterior para que tus clientes reconozcan el local y lleguen sin perderse.'],
	['¿Cómo se paga?', 'Con un pago único, sin cuotas mensuales, cuando el tour ya está publicado en tu ficha de Google.'],
];
const streetview = {
	targetId: 59, tmpSlug: 'google-street-view-borrador', title: 'Google Street View para Empresas', parent: 1593, url: '/tours-virtuales/google-street-view/',
	seo: { title: 'Actualizar Google Street View de tu Negocio | Movida 360', desc: 'Cómo actualizar el Street View de tu negocio y mostrar tu interior en Google Maps con un tour 360° profesional. Fotógrafos Google Street View Trusted desde 2020.', kw: 'actualizar Google Street View negocio' },
	featured: M['tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg'].id, faq: FAQ_SV,
	schema: ['Google Street View para empresas', 'Captura y publicación de tours 360° en Google Street View para el interior y exterior de negocios.', 'Fotografía para Google Street View'],
	blocks: [
		L.splitHero({
			media: im('tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg', 'Fachada de un negocio fotografiada en 360 para Google Street View'),
			eyebrowText: 'Tours virtuales · Google Street View',
			h1: 'Cómo actualizar Google Street View de tu negocio',
			intro: 'Si al buscar tu negocio en Google Maps aparecen imágenes antiguas, oscuras o ninguna, puedes cambiarlo: te explicamos cómo funciona Street View para empresas y cómo publicamos tu interior en 360°.',
			ctas: [['Actualizar mi Street View', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark, [
			columns([
				[L.eyebrow('Qué es', 'left'), h(2, 'Street View también puede entrar en tu negocio'), muted('Además de las calles, Google Maps permite mostrar el interior de los negocios con imágenes 360° conectadas: el cliente entra desde la calle, recorre tu local y decide si visitarte. Antes este programa se llamaba Google Business View.'), muted('Aparece en tu ficha de Google, en Google Maps y en Street View, y puedes insertarlo en tu web.')],
				[h(3, 'Fotos de usuarios o tour profesional', A3), list(['<strong>Fotos de usuarios:</strong> sueltas, a menudo antiguas, mal iluminadas o que no muestran lo mejor de tu local.', '<strong>Tour profesional:</strong> recorrido completo y conectado, con buena luz y nitidez, que muestra tu negocio como quieres que lo vean.'])],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Cómo se hace', 'Así publicamos tu negocio en Street View'),
			...steps([
				['Revisión de tu ficha', 'Comprobamos qué imágenes tiene hoy tu negocio y el estado de tu perfil.'],
				['Captura 360°', 'Fotografiamos interior, entrada y fachada con equipo profesional y el espacio despejado.'],
				['Conexión y publicación', 'Unimos los puntos de vista y los publicamos en tu ficha con las herramientas oficiales de Google.'],
				['Medición', 'Revisamos tus estadísticas a los 30 días frente al punto de partida.'],
			]),
		]),
		section(C.dark, [
			columns([
				[L.eyebrow('Por qué un fotógrafo Trusted', 'left'), h(2, 'Fotógrafos de confianza de Google desde 2020'), muted('Google reconoce como Trusted a los fotógrafos que cumplen sus estándares de calidad para publicar en Street View. Formamos parte del programa desde 2020 y hemos publicado tours en España, Latinoamérica y Europa.'),
					p('<a href="https://gothru.co/port/7WE1LlzQ9s" target="_blank" rel="noopener"><strong>Ver nuestro portfolio internacional →</strong></a>')],
				[h(3, 'Errores que evitamos', A3), list(['Imágenes 360° de baja calidad hechas con el móvil', 'Recorridos mal conectados en los que el cliente se pierde', 'Fichas duplicadas que dividen tus visitas', 'El PIN del negocio en una ubicación incorrecta'])],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Ejemplos', 'Tours publicados en Google Street View', 'Arrastra la imagen para mirar alrededor y usa las flechas para moverte.'),
			columns([[maps(0)], [maps(1)], [maps(2)]], '24px'),
		]),
		section(C.dark, [
			columns([
				[L.eyebrow('Cómo se mide', 'left'), h(2, 'Resultados que ves en tu propio perfil'), muted('En tu Perfil de Empresa de Google puedes ver las personas que han visto tu ficha, las búsquedas, las llamadas y las solicitudes de cómo llegar. Comparamos esas cifras con el mismo mes del año anterior para descontar la temporada.'), link('Ver casos reales', '/tours-virtuales/#casos')],
				[im('seo-local-wavepol-llamadas-google.webp', 'Llamadas desde el Perfil de Empresa de Google de un cliente: +30,6 %')],
			], '40px'),
		]),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre Google Street View para empresas'), ...faq(FAQ_SV)]),
		section(C.dark, [
			...sectionHead('Por sector', 'Ejemplos por tipo de negocio'),
			...grid([['Restaurantes y cafeterías', 'tour-virtual-restaurantes'], ['Hoteles y alojamientos', 'tour-virtual-hoteles'], ['Clínicas y centros de estética', 'tour-virtual-clinicas'], ['Inmobiliarias y alquiler vacacional', 'tour-virtual-inmobiliarias'], ['Gimnasios y centros deportivos', 'tour-virtual-gimnasios'], ['Comercios, belleza y ocio', 'tour-virtual-comercios']]
				.map(([t, s]) => card([h(3, t, A3), link('Ver tours para ' + t.toLowerCase(), '/tours-virtuales/' + s + '/')])), 3),
			p('<a href="/tours-virtuales/"><strong>Ver todo sobre tours virtuales 360° →</strong></a>', { align: 'center' }),
			p('<a href="/marketing-digital/seo-local-valencia/"><strong>Ver SEO local para Google Maps →</strong></a>', { align: 'center' }),
		]),
		ctaBand('¿Actualizamos el Street View de tu negocio?', 'Pago único cuando tu tour está publicado. Pide tu presupuesto sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

const pages = [redes, streetview].map((pg) => ({ ...pg, content: fillMaps(render(pg.blocks)) + '\n\n' + faqSchema(pg.faq) + '\n\n' + serviceSchema(pg.schema[0], pg.schema[1], pg.url, pg.schema[2]), blocks: undefined, faq: undefined, schema: undefined }));
require('fs').writeFileSync(__dirname + '/rebuild.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.tmpSlug, pg.content.length, pg.seo.title.length, pg.seo.desc.length, (pg.content.match(/maps\/embed/g) || []).length));
