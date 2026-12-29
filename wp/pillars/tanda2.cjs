// Tanda 2 de la reescritura de textos de venta: 6 páginas de tours por sector + Google Street View.
// Genera tanda2.json. Se sube primero como borradores nuevos para revisión.
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');
const EMB = require('./tours_embeds.json');
const OLD = require('./streetview_embeds.json');
M['tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg'] = M['tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg'] || { id: 1605, url: 'https://movida360.eu/wp-content/uploads/2026/11/tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg', large: 'https://movida360.eu/wp-content/uploads/2026/11/tour-virtual-360-fachada-gimnasio-street-view-valencia-1024x512.jpg' };

const U26 = 'https://movida360.eu/wp-content/uploads/2026/11/';
[[1601, 'sala-musculacion'], [1604, 'sala-peso-libre'], [1603, 'ring-boxeo'], [1602, 'zona-hyrox']].forEach(([id, n]) => {
	const f = 'tour-virtual-360-gimnasio-' + n + '-valencia';
	M[f + '.webp'] = { id, url: U26 + f + '.webp', large: U26 + f + '-1024x512.webp' };
});

const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const BASE = '/tours-virtuales/';
const GOTHRU = 'https://gothru.co/port/7WE1LlzQ9s';
const GMAPS = 'https://maps.app.goo.gl/KTytr5zKppbqfeEM7';
const A3 = { style: { typography: { fontSize: '1.35rem' } } };
const U24 = 'https://movida360.eu/wp-content/uploads/2024/11/';
const pano = (k, alt) => img(M[k].id, M[k].large, alt, '2/1');
const own = (id, file, alt) => img(id, U24 + file + '-1024x512.jpg', alt, '2/1');
const list = (items) => B('core/list', {}, items.map((t) => B('core/list-item', { content: t })));
// Marcadores que se sustituyen por el iframe tras serializar (core/html sale vacío en Node)
const maps = (n) => p('%%MAPS:' + n + '%%');
const sv = (n) => p('%%SV:' + n + '%%');
const iframe = (src) => '<!-- wp:html -->\n<iframe src="' + src + '" title="Tour virtual 360 en Google Maps realizado por Movida 360" style="border:0;width:100%;aspect-ratio:4/3;border-radius:12px" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>\n<!-- /wp:html -->';
const fill = (html) => html
	.replace(/<!-- wp:paragraph -->\n<p>%%MAPS:(\d+)%%<\/p>\n<!-- \/wp:paragraph -->/g, (_, n) => iframe(EMB[n]))
	.replace(/<!-- wp:paragraph -->\n<p>%%SV:(\d+)%%<\/p>\n<!-- \/wp:paragraph -->/g, (_, n) => iframe(OLD[Number(n)]));
const strip_tags = (s) => s.replace(/<[^>]+>/g, '');
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip_tags(a) } })) }) + '</script>\n<!-- /wp:html -->';
const serviceSchema = (name, desc, url, type) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({
	'@context': 'https://schema.org', '@type': 'Service', name, description: desc, serviceType: type, url: 'https://movida360.eu' + url,
	areaServed: [{ '@type': 'City', name: 'Valencia' }, { '@type': 'Country', name: 'España' }],
	provider: { '@type': 'LocalBusiness', name: 'Movida 360', url: 'https://movida360.eu/', telephone: '+34603603668', email: 'info@movida360.eu',
		address: { '@type': 'PostalAddress', streetAddress: 'Carrer del Camp de Morvedre, 22', postalCode: '46900', addressLocality: 'Torrent', addressRegion: 'Valencia', addressCountry: 'ES' } },
}) + '</script>\n<!-- /wp:html -->';

/* Reseñas reales de Google: literales, sin corregir */
const R = {
	dulce: ['Dulce y Cafetería', 'Hicieron los recorridos virtuales en cada una de nuestras sucursales las cuales pudimos colocar en nuestra página web. A nivel de posicionamiento hemos mejorado. Estamos muy contentos con el resultado.'],
	tonys: ["Tony's Beer Tavern", 'Muy profesionales en la elaboración del recorrido virtual de mi empresa. Coordinamos las tomas fotográficas y todo quedó excelente. Muy buena calidad y súper amable la fotógrafa al momento de resolver mis inquietudes.'],
	isamar: ['Isamar Alegría', 'Excelente servicio, posicionaron mi negocio en Google y realizaron un tour virtual 360 dentro de las instalaciones que luego coloqué en mi página web. Me encantó el resultado.'],
};
const review = (k) => {
	const [name, text] = R[k];
	return card([
		p('★★★★★', { textColor: C.magenta, style: { typography: { fontSize: '20px', letterSpacing: '3px' } } }),
		p('«' + text + '»', { style: { typography: { fontSize: '1.05rem', lineHeight: '1.6' } } }),
		p('<strong>' + name + '</strong> · <a href="' + GMAPS + '" target="_blank" rel="noreferrer noopener">Reseña en Google</a>'),
	]);
};

const SECTORS = [
	['Restaurantes y cafeterías', 'tour-virtual-restaurantes'], ['Hoteles y alojamientos', 'tour-virtual-hoteles'],
	['Clínicas y centros de estética', 'tour-virtual-clinicas'], ['Inmobiliarias y alquiler vacacional', 'tour-virtual-inmobiliarias'],
	['Gimnasios y centros deportivos', 'tour-virtual-gimnasios'], ['Comercios, belleza y ocio', 'tour-virtual-comercios'],
];
const COMMON = [
	['¿Tengo que pagar por adelantado?', 'No. ¿Por qué ibas a pagar algo que todavía no has visto? Es un pago único, sin cuotas, y lo haces cuando el tour ya está publicado en tu ficha de Google.'],
	['¿Qué significa que seáis Google Street View Trusted?', 'Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares para publicar imágenes 360° en Google Maps.'],
	['¿Puedo poner el tour en mi web y en mis redes?', 'Sí. Además de publicarlo en Google Maps, te damos el código HTML para tu web y el enlace para compartirlo en redes.'],
];
const priceFaq = (what) => ['¿Cuánto cuesta un tour virtual para ' + what + '?', 'Desde 200 €, pago único. El precio final depende de lo grande que sea el espacio y de lo que incluya; tras la visita te enviamos una propuesta cerrada. Y no pagas nada hasta que está publicado.'];
const examplesFaq = (what, extra = '') => ['¿Tenéis ejemplos de mi sector?', 'Sí. Al principio de esta página tienes <a href="#tours-reales">' + what + '</a>' + extra + '. ¿Buscas uno más parecido a tu negocio? Pregúntanos y te lo enseñamos.'];

const strip = () => section(C.magenta, [
	columns([
		[h(3, 'Pagas al publicar', { textAlign: 'center' }), p('Sin adelantos: pagas cuando el tour ya está en Google.', { align: 'center' })],
		[h(3, 'Desde 200 €', { textAlign: 'center' }), p('Pago único, sin cuotas, según el tamaño del local.', { align: 'center' })],
		[h(3, 'Street View Trusted', { textAlign: 'center' }), p('Fotógrafos de confianza de Google desde 2020.', { align: 'center' })],
		[h(3, 'Revisión a 30 días', { textAlign: 'center' }), p('Comparamos tus estadísticas con el punto de partida.', { align: 'center' })],
	], '24px'),
], { pad: '50px' });
const moments = (items) => section(C.dark2, [
	...sectionHead('Cuándo tiene sentido', 'Normalmente nos llamas en uno de estos momentos'),
	...grid(items.map(([t, d]) => card([h(3, t, A3), muted(d)])), 3),
]);
const contrast = ([eb, title, problem, us], media) => section(C.dark, [
	columns([
		[L.eyebrow(eb, 'left'), h(2, title), muted(problem), muted(us)],
		[media],
	], '40px'),
]);
const agenda = (text) => section(C.dark2, [
	columns([
		[L.eyebrow('¿Ahora no es buen momento?', 'left'), h(2, 'Casi nunca lo es. Por eso nos adaptamos a ti'), muted(text), L.buttons([['Buscar un día para la sesión', CONTACT]])],
		[review('tonys')],
	], '40px'),
]);
const testimonials = () => section(C.dark, [
	...sectionHead('Lo que dicen en Google', 'Negocios que ya tienen su tour publicado', '5,0 estrellas en Google.'),
	columns([[review('dulce')], [review('isamar')]], '24px'),
	p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Leer todas las reseñas en Google →</strong></a>`, { align: 'center' }),
]);
const included = () => section(C.dark2, [
	columns([
		[L.eyebrow('Qué incluye', 'left'), h(2, 'Mucho más que fotos 360°'), muted('Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.')],
		[list(['Sesión 360° y actualización de Street View', 'Perfil de Empresa de Google optimizado', 'Código HTML para insertar el tour en tu web', 'Eliminación de fichas duplicadas y corrección del PIN', 'Fotos para redes, web y plataformas', 'Kit de reseñas NFC', 'Revisión de resultados a los 30 días'])],
	], '40px'),
]);
const processSec = () => section(C.dark, [
	...sectionHead('Proceso', 'Así es el proceso'),
	...steps([
		['Visita y propuesta', 'Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.'],
		['Sesión 360°', 'Grabamos con el espacio despejado, antes de abrir o el día de cierre, cuando mejor te venga.'],
		['Publicación', 'Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.'],
		['Revisión a 30 días', 'Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.'],
	]),
]);
const sectorLinks = (exclude) => section(C.dark2, [
	...sectionHead('Por sector', 'Tours virtuales para cada tipo de negocio'),
	...grid(SECTORS.filter(([, s]) => s !== exclude).map(([t, s]) => card([h(3, t, A3), link('Ver tours para ' + t.toLowerCase(), BASE + s + '/')])), 3),
	p(`<a href="${BASE}"><strong>Ver todo sobre tours virtuales 360° →</strong></a>`, { align: 'center' }),
	p(`<a href="${GOTHRU}" target="_blank" rel="noopener"><strong>Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →</strong></a>`, { align: 'center' }),
]);

const sector = (o) => {
	const faqItems = [...o.faq, examplesFaq(o.examples, o.examplesExtra), priceFaq(o.priceWhat), ...COMMON];
	const heroMedia = o.embeds.length ? maps(o.embeds[0]) : o.heroMedia;
	const realSection = o.embeds.length
		? section(C.dark, [
			...sectionHead('Tours reales', o.realTitle, 'Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.'),
			...(o.embeds.length > 1 ? [columns(o.embeds.slice(1).map((n) => [maps(n)]), '24px')] : []),
			...grid(o.gallery, 3),
		], { anchor: 'tours-reales' })
		: section(C.dark, [
			...sectionHead('Tours reales', o.realTitle, 'Panorámicas reales de tours que hemos hecho.'),
			...grid(o.gallery, 3),
		], { anchor: 'tours-reales' });
	return {
		slug: o.slug, target: o.target, title: o.title, url: BASE + o.slug + '/',
		seo: { title: o.seoTitle, desc: o.desc, kw: o.kw }, faqItems, schema: [o.title, o.desc, 'Tour virtual 360 para Google Street View'],
		blocks: [
			L.splitHero({ media: heroMedia, eyebrowText: 'Tours virtuales 360° · ' + o.eyebrow, h1: o.h1, intro: o.intro,
				ctas: [[o.realButton, '#tours-reales'], ['Pedir presupuesto', CONTACT, true]] }),
			strip(),
			section(C.dark2, [
				columns([
					[L.eyebrow('Por qué', 'left'), h(2, o.whyTitle), ...o.why.map((t) => muted(t))],
					[h(3, 'Lo que gana tu negocio', A3), list(o.benefits)],
				], '40px'),
			]),
			realSection,
			moments(o.moments),
			contrast(o.contrast, o.contrastMedia),
			...(o.extra || []),
			agenda(o.agenda),
			testimonials(),
			included(),
			processSec(),
			section(C.dark2, [...sectionHead('Preguntas frecuentes', o.faqTitle), ...faq(faqItems)]),
			sectorLinks(o.slug),
			ctaBand(o.ctaTitle, 'Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
		],
	};
};
const caseBlock = (title, text, mediaKey, alt) => section(C.dark2, [
	columns([
		[L.eyebrow('Caso real', 'left'), h(2, title), muted(text), link('Ver más casos reales', BASE + '#casos')],
		[B('core/image', { id: M[mediaKey].id, url: M[mediaKey].large, alt, sizeSlug: 'large', linkDestination: 'none' })],
	], '40px'),
]);

/* ------------------------------------------------------------ RESTAURANTES */
const restaurantes = sector({
	slug: 'tour-virtual-restaurantes', target: 1839, title: 'Tour Virtual 360 para Restaurantes', eyebrow: 'Restaurantes y cafeterías', kw: 'tour virtual restaurante',
	seoTitle: 'Tour Virtual 360 para Restaurantes y Cafeterías | Movida 360',
	desc: 'Tour virtual para tu restaurante en Google Maps: que vean tu sala y tu terraza antes de reservar. Desde 200 €, pago único y solo cuando está publicado.',
	h1: 'Tour virtual 360° para restaurantes y cafeterías: que vean tu sala antes de reservar',
	intro: 'Sábado, ocho de la tarde. Alguien busca dónde cenar cerca, abre tu ficha y ve tres fotos de platos y ninguna de la sala. Pasa al siguiente. Con un tour 360° recorre tu comedor y tu terraza desde el móvil, y reserva contigo.',
	realButton: 'Ver un tour real de restaurante', realTitle: 'Restaurantes y cafeterías publicados en Google Maps',
	whyTitle: 'Te eligen por el ambiente antes que por la carta',
	why: ['Antes de reservar quieren saber si hay terraza, si se puede hablar sin gritar, si cabe una mesa de diez o si es sitio para una cita. Eso no se cuenta con la foto del plato del día.', 'Un tour publicado en Google Maps responde a esas preguntas en segundos, justo cuando están decidiendo dónde ir.'],
	benefits: ['Más clics y llamadas desde Google Maps', 'Más confianza para reservar grupos y celebraciones', 'Tu terraza y tu sala, tal y como son', 'Contenido para tu web y tus redes'],
	gallery: [
		pano('tour-virtual-360-sib-cafe-decoracion.webp', 'Tour virtual 360 de la decoración floral de una cafetería'),
		pano('tour-virtual-360-terraza-restaurante-valencia.webp', 'Tour virtual 360 de la terraza de un restaurante en Valencia'),
		pano('tour-virtual-360-restaurante-comedor-valencia.webp', 'Tour virtual 360 del comedor de un restaurante'),
		pano('tour-virtual-360-cafeteria-barra-valencia.webp', 'Tour virtual 360 de la barra de una cafetería'),
		own(1561, 'R0010314_20241115122220', 'Tour virtual 360 de un restaurante mexicano'),
		own(1552, 'R0010152_20240929110116', 'Tour virtual 360 de la terraza de un restaurante'),
	],
	embeds: ['2', '8'],
	moments: [
		['Abres un segundo local o reformas la sala', 'Has cambiado la barra, la luz o has abierto otro local. Es justo cuando más te interesa que se vea, y Google todavía enseña lo de antes.'],
		['Google enseña el local de antes', 'En Street View sale la persiana del negocio anterior, o el pin manda a tus clientes a la calle de atrás.'],
		['Quieres más grupos y celebraciones', 'Comidas de empresa, cumpleaños, cenas de amigos: quien organiza quiere ver dónde se van a sentar antes de llamar.'],
	],
	contrast: ['Te dirán que con las fotos de la carta basta', 'Nadie reserva una cena de empresa por la foto de una croqueta', 'El problema es que quien organiza quiere ver dónde se van a sentar: la sala, la terraza, si hay un rincón para el grupo.', 'Nosotros le enseñamos el local entero desde Google Maps, y además te damos fotos nuevas para la carta y las redes.'],
	contrastMedia: pano('tour-virtual-360-restaurante-comedor-valencia.webp', 'Tour virtual 360 del comedor de un restaurante'),
	extra: [caseBlock('Cafetería Sa Calma: +40,4 % de interacciones', 'Tras publicar su tour y optimizar su ficha, y eliminar una ficha duplicada que dividía sus búsquedas, su perfil oficial pasó a concentrar todas las visitas. En agosto de 2026 creció un 40,4 % en interacciones y un 40,5 % en solicitudes de cómo llegar frente al año anterior.', 'seo-local-sa-calma-interacciones-google.webp', 'Interacciones del Perfil de Empresa de Google de Cafetería Sa Calma: +40,4 %')],
	agenda: 'Elegimos contigo el día más tranquilo: grabamos antes de abrir o en tu día de descanso, sin parar el servicio. Y si el local no está listo, lo movemos sin coste.',
	examples: 'tours reales de restaurantes y cafeterías publicados en Google Maps', examplesExtra: ' y una galería de locales que hemos fotografiado', priceWhat: 'mi restaurante',
	faqTitle: 'Dudas sobre tours virtuales para restaurantes', ctaTitle: '¿Que vean tu restaurante antes de reservar?',
	faq: [
		['¿Tengo que cerrar el restaurante durante la sesión?', 'No. ¿Cuál es tu día de descanso? Ese suele ser el bueno. Si no, grabamos antes de abrir, con la sala vacía, y no paras el servicio.'],
		['¿Se puede fotografiar también la terraza y la fachada?', 'Sí. Incluimos lo que más vende: entrada, sala, barra y terraza, para que el cliente reconozca tu local al llegar.'],
		['¿Sirve para recibir más reservas de grupos?', '¿Cuántas reservas de grupo se te escapan porque no saben si cabéis? Ver la sala real les responde antes de llamar.'],
	],
});

/* ------------------------------------------------------------ HOTELES */
const hoteles = sector({
	slug: 'tour-virtual-hoteles', target: 1840, title: 'Tour Virtual 360 para Hoteles', eyebrow: 'Hoteles y alojamientos', kw: 'tour virtual hotel',
	seoTitle: 'Tour Virtual 360 para Hoteles y Alojamientos | Movida 360',
	desc: 'Tour virtual para tu hotel en Google y en tu web: que vean la habitación entera y reserven directo, sin depender tanto de Booking. Desde 200 €, pago único.',
	h1: 'Tour virtual 360° para hoteles y alojamientos: que reserven contigo, no en Booking',
	intro: 'El huésped te encuentra en Google, no tiene claro cómo es la habitación y se va a Booking a mirar fotos. Reserva allí, y la comisión la pagas tú. Con un tour 360° en tu ficha y en tu web ve la habitación entera ahí mismo, y tiene un motivo menos para irse.',
	realButton: 'Ver un tour real de hotel', realTitle: 'Hoteles y alojamientos publicados en Google Maps',
	whyTitle: 'Cada reserva que se va a Booking es una comisión que pagas tú',
	why: ['Al comparar alojamientos, el huésped busca certezas: si la habitación es tan grande como parece, qué se ve por la ventana, cómo es el desayuno. Si no las encuentra en tu ficha o en tu web, las busca en una plataforma de reservas, y reserva allí.', 'Un tour 360° en Google y en tu web le da esas respuestas donde no pagas comisión. No sustituye a Booking, pero te ayuda a depender menos de él.'],
	benefits: ['Más reservas directas desde Google y tu web', 'Menos dudas antes de reservar', 'Habitaciones y zonas comunes tal y como son', 'Fotos nuevas para tu web y las plataformas de reservas'],
	gallery: [own(1564, 'R0011942_20240215075035', 'Tour virtual 360 de una habitación de hotel'), own(1563, 'R0011917_20240213175421', 'Tour virtual 360 de una habitación de alojamiento'), own(1558, 'R0010300_20241101204923', 'Tour virtual 360 del restaurante de un alojamiento')],
	embeds: ['11', '14'],
	moments: [
		['Renuevas habitaciones o abres una zona nueva', 'Acabas de reformar, has estrenado piscina o terraza. Es el momento de enseñarlo, y en Google sigue lo de antes.'],
		['En Google salen fotos de huéspedes', 'Fotos de móvil, de noche, con la maleta abierta encima de la cama. Es lo primero que ve quien te busca.'],
		['Quieres más reservas directas', 'Cada huésped que reserva desde tu web o tu ficha es una comisión menos.'],
	],
	contrast: ['Te dirán que con las fotos de Booking basta', 'Las fotos de Booking trabajan para Booking', 'El problema es que quien mira esas fotos reserva allí, y tú pagas la comisión.', 'Nosotros ponemos el recorrido completo en tu ficha de Google y en tu web, donde la reserva es tuya, y te damos fotos nuevas para las plataformas.'],
	contrastMedia: own(1563, 'R0011917_20240213175421', 'Tour virtual 360 de una habitación de alojamiento'),
	agenda: 'Elegimos contigo el día con menos ocupación y fotografiamos las habitaciones libres, sin molestar a tus huéspedes. Y si estás terminando una reforma, lo movemos sin coste.',
	examples: 'tours reales de hoteles publicados en Google Maps', examplesExtra: ' y panorámicas de habitaciones que hemos fotografiado', priceWhat: 'mi hotel',
	faqTitle: 'Dudas sobre tours virtuales para hoteles', ctaTitle: '¿Más reservas directas para tu alojamiento?',
	faq: [
		['¿Qué espacios del hotel conviene incluir?', 'Fachada, recepción, cada tipo de habitación, baños, zonas comunes, restaurante, piscina o terraza: todo lo que el huésped quiere ver antes de decidir.'],
		['¿Se puede poner el tour en Booking u otras plataformas?', 'Te damos fotos nuevas para Booking y el resto de plataformas. El tour lo ponemos donde trabaja para ti sin comisión: tu ficha de Google y tu web. ¿Dónde prefieres que reserven?'],
		['¿Hacéis también tours de casas rurales y apartamentos turísticos?', 'Sí. Para viviendas, casas rurales y alquiler vacacional tenemos una <a href="/tours-virtuales/tour-virtual-inmobiliarias/">página de tours para inmobiliarias y alojamientos turísticos</a>.'],
	],
});

/* ------------------------------------------------------------ CLÍNICAS */
const clinicas = sector({
	slug: 'tour-virtual-clinicas', target: 1847, title: 'Tour Virtual 360 para Clínicas', eyebrow: 'Clínicas y centros de estética', kw: 'tour virtual clínica',
	seoTitle: 'Tour Virtual 360 para Clínicas y Centros de Estética',
	desc: 'Tour virtual para tu clínica en Google Maps: que el paciente vea la recepción y la consulta antes de pedir cita. Desde 200 €, pago único al publicar.',
	h1: 'Tour virtual 360° para clínicas y centros de estética: que el paciente llegue sabiendo dónde entra',
	intro: 'Antes de pedir la primera cita, el paciente mira tu ficha en Google. Si va nervioso, cada duda cuenta: por dónde se entra, cómo es la sala de espera, cómo es la consulta. Con un tour 360° lo ve todo antes de llamarte.',
	realButton: 'Ver un tour real de clínica', realTitle: 'Clínicas publicadas en Google Maps',
	whyTitle: 'Un paciente que ya ha visto tu clínica llega más tranquilo',
	why: ['En salud y estética se decide despacio. El paciente compara, lee reseñas y mira fotos: quiere ver unas instalaciones limpias y cuidadas y saber dónde va a estar.', 'Un tour 360° en tu ficha de Google le enseña la recepción, la sala de espera y el gabinete tal como son, antes de la primera visita.'],
	benefits: ['Menos incertidumbre antes de la primera cita', 'Instalaciones y equipamiento a la vista', 'Más llamadas y solicitudes desde Google Maps', 'Contenido para tu web y tus redes'],
	gallery: [own(1566, 'R0011962_20240215104038', 'Tour virtual 360 de la recepción de una clínica'), own(1565, 'R0011955_20240215094036', 'Tour virtual 360 de una cabina de un centro de estética')],
	embeds: ['1', '12', '6'],
	moments: [
		['Abres consulta o renuevas el equipamiento', 'Clínica nueva, gabinete nuevo o una reforma de la recepción: es cuando más te interesa enseñarlo.'],
		['Te buscan por un tratamiento y salen otras', 'Buscan «dentista cerca» o un tratamiento concreto, y las fichas de al lado enseñan más que la tuya.'],
		['Google enseña la fachada de antes', 'En Street View sale el local anterior, o el pin está en otra calle y el paciente llega tarde y agobiado.'],
	],
	contrast: ['Te dirán que con las fotos de la web basta', 'Una foto de la recepción no le dice al paciente por dónde se entra', 'El problema es que el paciente quiere saber cómo es el recorrido: la puerta, la sala de espera, la consulta en la que se va a sentar.', 'Nosotros le enseñamos el camino completo, de la calle al gabinete, sin un solo paciente en la imagen.'],
	contrastMedia: own(1566, 'R0011962_20240215104038', 'Tour virtual 360 de la recepción de una clínica'),
	extra: [caseBlock('Clinic Sur: +46 % de interacciones', 'Clínica dental en Murcia: en junio de 2026 su Perfil de Empresa de Google creció un 46 % en interacciones y un 41,3 % en solicitudes de cómo llegar frente al mismo mes del año anterior.', 'seo-local-clinic-sur-interacciones-google.webp', 'Interacciones del Perfil de Empresa de Google de Clinic Sur: +46 %')],
	agenda: 'Grabamos con la clínica vacía, antes de la primera cita o el día que no pasáis consulta. Y si estáis terminando una obra, lo movemos sin coste.',
	examples: 'tours reales de clínicas publicados en Google Maps', examplesExtra: '', priceWhat: 'mi clínica',
	faqTitle: 'Dudas sobre tours virtuales para clínicas', ctaTitle: '¿Que tus pacientes conozcan tu clínica antes de venir?',
	faq: [
		['¿Se respeta la privacidad de los pacientes?', 'Sí. Hacemos la sesión con la clínica vacía, sin pacientes, y fotografiamos solo los espacios que tú decidas mostrar.'],
		['¿Qué espacios de la clínica conviene mostrar?', 'Fachada, recepción, sala de espera y una o varias salas de tratamiento o gabinetes. ¿Qué es lo que más te preguntan tus pacientes nuevos antes de venir? Eso es lo que hay que enseñar.'],
		['¿Trabajáis con clínicas dentales y de medicina estética?', 'Sí, trabajamos con clínicas dentales, consultas médicas y centros de medicina estética en Valencia, Murcia y el resto de España.'],
	],
});

/* ------------------------------------------------------------ INMOBILIARIAS */
const inmobiliarias = sector({
	slug: 'tour-virtual-inmobiliarias', target: 1853, title: 'Tour Virtual 360 para Inmobiliarias', eyebrow: 'Inmobiliarias y alquiler vacacional', kw: 'tour virtual inmobiliaria',
	seoTitle: 'Tour Virtual 360 para Inmobiliarias y Alquiler Vacacional',
	desc: 'Tour virtual para tu inmobiliaria: el interesado recorre la vivienda desde el móvil y solo pide visita si le encaja. Desde 200 €, pago único al publicar.',
	h1: 'Tour virtual 360° para inmobiliarias y alquiler vacacional: menos visitas para nada',
	intro: 'Quedas a las siete con un interesado, cruzas media ciudad y en dos minutos te dice que el salón es más pequeño de lo que pensaba. Con un tour 360° recorre cada estancia desde el móvil y solo pide visita si de verdad le encaja.',
	realButton: 'Ver un tour real de vivienda', realTitle: 'Viviendas y alojamientos que hemos recorrido en 360°',
	whyTitle: 'Cada visita que no encaja es una tarde perdida',
	why: ['Cada visita presencial a una vivienda que no encaja es tiempo perdido para la agencia y para el propietario. Con un tour 360° el interesado ve la distribución real, la luz y los acabados antes de llamar.', 'En alquiler vacacional y casas rurales, el huésped quiere saber exactamente dónde va a dormir. Un recorrido 360° le quita las dudas antes de reservar.'],
	benefits: ['Filtra a los curiosos antes de la visita presencial', 'Distribución, luz y acabados tal y como son', 'Enlace para tu web, tus anuncios y tus redes', 'Más confianza para reservar alojamientos turísticos'],
	gallery: [own(1563, 'R0011917_20240213175421', 'Tour virtual 360 de un dormitorio'), own(1564, 'R0011942_20240215075035', 'Tour virtual 360 de un dormitorio con salón'), own(1559, 'R0010309_20241115121402', 'Fotografía 360 de una fachada y su calle')],
	embeds: ['13', '9'],
	moments: [
		['Captas una vivienda recién reformada', 'La reforma es lo que la hace valer más. Si no se ve bien en el anuncio, se compara con pisos peores.'],
		['El propietario vive fuera o el piso está alquilado', 'Cada visita hay que coordinarla con alguien. Cuantas menos visitas para nada, mejor para todos.'],
		['Alquilas por temporadas', 'El huésped reserva desde lejos y quiere saberlo todo antes de pagar.'],
	],
	contrast: ['Te dirán que con las fotos del anuncio basta', 'El gran angular hace que todo parezca más grande', 'El problema es que la visita lo desmonta: el interesado llega con otra idea y se va en dos minutos.', 'Nosotros enseñamos la distribución real, estancia por estancia, para que quien venga ya sepa lo que va a ver.'],
	contrastMedia: own(1564, 'R0011942_20240215075035', 'Tour virtual 360 de un dormitorio con salón'),
	agenda: 'Organizamos varias viviendas en la misma jornada, cuando estén vacías o el inquilino nos deje entrar. Y si la vivienda no está lista, lo movemos sin coste.',
	examples: 'tours reales de viviendas y alojamientos', examplesExtra: '', priceWhat: 'una vivienda',
	faqTitle: 'Dudas sobre tours virtuales para inmobiliarias', ctaTitle: '¿Vendes o alquilas viviendas?',
	faq: [
		['¿Puedo poner el tour en mis anuncios y en mi web?', 'Sí. Te damos el enlace y el código del tour para tu web, tus anuncios y tus redes sociales.'],
		['¿Se publican las viviendas particulares en Google Maps?', 'Las viviendas particulares en venta o alquiler se comparten mediante enlace, en tu web y en tus anuncios. Los alojamientos turísticos, casas rurales y oficinas de la inmobiliaria sí pueden publicarse en Google Maps.'],
		['¿Trabajáis con agencias que tienen muchas viviendas?', 'Sí. Organizamos las sesiones para fotografiar varias viviendas seguidas y te damos cada tour listo para publicar.'],
	],
});

/* ------------------------------------------------------------ GIMNASIOS */
const gimnasios = sector({
	slug: 'tour-virtual-gimnasios', target: 1841, title: 'Tour Virtual 360 para Gimnasios', eyebrow: 'Gimnasios y centros deportivos', kw: 'tour virtual gimnasio',
	seoTitle: 'Tour Virtual 360 para Gimnasios y Centros Deportivos',
	desc: 'Tour virtual para tu gimnasio en Google Maps: salas, máquinas y vestuarios a la vista antes de apuntarse. Desde 200 €, pago único y solo al publicar.',
	h1: 'Tour virtual 360° para gimnasios: que se vean entrenando ahí antes de apuntarse',
	intro: 'Alguien se ha propuesto empezar el lunes. Busca gimnasio cerca, compara tres fichas y elige el que enseña más. Con un tour 360° recorre tus salas, tus máquinas y tus vestuarios desde el móvil antes de venir a preguntar.',
	heroMedia: pano('tour-virtual-360-gimnasio-sala-musculacion-valencia.webp', 'Tour virtual 360 de la sala de musculación de un gimnasio en Valencia'),
	realButton: 'Ver un tour real de gimnasio', realTitle: 'Un gimnasio publicado en Google Maps',
	whyTitle: 'Nadie se apunta a un gimnasio sin verlo',
	why: ['Antes de elegir, la gente compara espacio, maquinaria y ambiente. Quiere saber si a las siete de la tarde habrá sitio en la zona de peso libre o si el vestuario está cuidado.', 'Un tour 360° enseña todo tu centro, sala a sala, y convierte tu ficha de Google en una visita guiada abierta las 24 horas.'],
	benefits: ['Más visitas y altas desde Google Maps', 'Tus instalaciones, sala a sala', 'Diferenciación frente a otros gimnasios de la zona', 'Contenido para tu web y redes'],
	gallery: [
		pano('tour-virtual-360-gimnasio-zona-hyrox-valencia.webp', 'Tour virtual 360 de la zona de entrenamiento funcional de un gimnasio en Valencia'),
		pano('tour-virtual-360-gimnasio-sala-peso-libre-valencia.webp', 'Tour virtual 360 de la sala de peso libre de un gimnasio en Valencia'),
		pano('tour-virtual-360-gimnasio-ring-boxeo-valencia.webp', 'Tour virtual 360 de la zona de boxeo y artes marciales de un gimnasio en Valencia'),
		pano('tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg', 'Fachada de un gimnasio en Valencia fotografiada en 360 para Google Street View'),
	],
	embeds: ['15'],
	moments: [
		['Abres sede o renuevas maquinaria', 'Has invertido en la sala nueva y en Google sigue la de antes.'],
		['Llega la temporada de altas', 'Enero y septiembre: es cuando más gente compara gimnasios en el móvil.'],
		['En Google salen fotos de socios', 'Fotos de espejo, con poca luz y la sala llena. No es lo que quieres que vea alguien que aún no se ha apuntado.'],
	],
	contrast: ['Te dirán que con las fotos de Instagram basta', 'En Instagram enseñas un ejercicio, no el gimnasio', 'El problema es que el futuro socio no sabe cómo es el centro por dentro: el tamaño de las salas, la maquinaria, los vestuarios.', 'Nosotros se lo enseñamos todo, sala a sala, conectado y publicado en tu ficha de Google.'],
	contrastMedia: pano('tour-virtual-360-gimnasio-sala-peso-libre-valencia.webp', 'Tour virtual 360 de la sala de peso libre de un gimnasio en Valencia'),
	agenda: 'Grabamos a primera hora o al cierre, con las salas vacías y sin echar a nadie. Y si estás montando maquinaria nueva, lo movemos sin coste.',
	examples: 'un tour real de gimnasio publicado en Google Maps', examplesExtra: ' y panorámicas de sus salas', priceWhat: 'mi gimnasio',
	faqTitle: 'Dudas sobre tours virtuales para gimnasios', ctaTitle: '¿Más socios desde Google Maps?',
	faq: [
		['¿Cuándo se hace la sesión en un gimnasio?', 'En la franja con menos socios, normalmente a primera hora o al cierre, para que las salas se vean despejadas.'],
		['¿Podemos mostrar varias salas y actividades?', 'Sí: musculación, peso libre, funcional, boxeo, piscina o vestuarios, conectados en un mismo recorrido.'],
		['¿Sirve para centros con varias sedes?', 'Sí. Hacemos un tour para cada sede y optimizamos la ficha de Google de cada una.'],
	],
});

/* ------------------------------------------------------------ COMERCIOS */
const comercios = sector({
	slug: 'tour-virtual-comercios', target: 1842, title: 'Tour Virtual 360 para Comercios y Negocios', eyebrow: 'Comercios, belleza y ocio', kw: 'tour virtual 360 negocios',
	seoTitle: 'Tour Virtual 360 para Comercios, Peluquerías y Ocio',
	desc: 'Tour virtual 360 para negocios de belleza, tiendas y ocio: que tus clientes entren en tu local desde Google Maps. Desde 200 €, pago único al publicar.',
	h1: 'Tour virtual 360° para negocios de belleza, comercio y ocio: que entren antes de venir',
	intro: 'Buscan una peluquería cerca y Google les enseña cinco. Una tiene tres fotos de un tinte; otra deja ver el salón entero, la zona de espera y la entrada. ¿Cuál eligen? Con un tour 360° la que se ve eres tú.',
	realButton: 'Ver un tour real de comercio', realTitle: 'Comercios y espacios de ocio publicados en Google Maps',
	whyTitle: 'Un cliente que ya ha visto tu local entra sin dudar',
	why: ['Cuando alguien busca una peluquería, una tienda o un plan cerca, Google le enseña varios negocios. El que deja ver su local por dentro gana la comparación.', 'Un tour 360° ayuda además a reconocer la entrada al llegar, algo que importa mucho si estás en una galería, en un centro comercial o en una calle poco transitada.'],
	benefits: ['Tu ficha destaca en las búsquedas de tu zona', 'Menos dudas antes de la primera visita', 'Clientes que reconocen tu local al llegar', 'Contenido para tu web y tus redes'],
	gallery: [
		pano('tour-virtual-360-peluqueria-zona-espera.webp', 'Tour virtual 360 de la zona de espera de una peluquería'),
		pano('tour-virtual-360-peluqueria-fachada.webp', 'Tour virtual 360 de la fachada de una peluquería'),
		pano('tour-virtual-360-centro-comercial-galeria-arte.webp', 'Tour virtual 360 de un centro comercial con galería de arte'),
		pano('tour-virtual-360-galeria-arte-patio.webp', 'Tour virtual 360 del patio de una galería de arte'),
		pano('tour-virtual-360-centro-comercial-restaurante.webp', 'Tour virtual 360 del restaurante de un centro comercial'),
		own(1565, 'R0011955_20240215094036', 'Tour virtual 360 de un centro de estética'),
	],
	embeds: ['4', '10'],
	moments: [
		['Abres o cambias la decoración', 'Local nuevo, salón reformado o tienda renovada: es lo que quieres que vea quien te busca.'],
		['Cuesta encontrarte', 'Estás en una galería, en un centro comercial o en una calle por la que no se pasa. Si ven la entrada antes, llegan.'],
		['Te buscan «cerca de mí» y salen otros', 'Desde tu misma calle buscan lo que haces y Google enseña a la competencia.'],
	],
	contrast: ['Te dirán que con las fotos de tus trabajos basta', 'Tus trabajos enseñan el resultado, no el sitio', 'El problema es que el cliente nuevo no sabe cómo es tu local, si es acogedor o por dónde se entra.', 'Nosotros le enseñamos la entrada, la zona de espera y el salón, para que entre como si ya hubiera estado.'],
	contrastMedia: pano('tour-virtual-360-peluqueria-zona-espera.webp', 'Tour virtual 360 de la zona de espera de una peluquería'),
	agenda: 'Grabamos antes de abrir o el día que cierras, sin perder ninguna cita. Y si estás cambiando la decoración, lo movemos sin coste.',
	examples: 'tours reales de comercios y ocio publicados en Google Maps', examplesExtra: ' y una galería de peluquerías, galerías y centros comerciales que hemos fotografiado', priceWhat: 'mi negocio',
	faqTitle: 'Dudas sobre tours virtuales para comercios', ctaTitle: '¿Que tus clientes entren en tu local desde Google?',
	faq: [
		['¿Funciona para negocios pequeños?', 'Sí. ¿Cuántas peluquerías o tiendas de tu barrio dejan ver su local por dentro en Google? Precisamente en un local pequeño es donde más se nota la diferencia.'],
		['¿Se incluye la fachada?', 'Sí. La entrada y la calle ayudan a que el cliente reconozca tu local al llegar.'],
		['¿Sirve para espacios grandes como galerías o centros comerciales?', 'Sí. Conectamos todas las zonas en un único recorrido navegable.'],
	],
});

/* ------------------------------------------------------------ GOOGLE STREET VIEW (página 59) */
const im = (k, alt) => B('core/image', { id: M[k].id, url: M[k].large, alt, sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } });
const FAQ_SV = [
	['¿Qué es Google Street View para empresas?', 'Es la posibilidad de mostrar el interior de tu negocio en Google Maps con imágenes 360° navegables, conectadas al mapa, igual que las calles de Street View. Antes se conocía como Google Business View.'],
	['¿Cómo actualizo el Street View de mi negocio?', 'Un fotógrafo Trusted captura tu local en 360°, conecta los puntos de vista y los publica con las herramientas oficiales de Google en tu ficha. Así sustituyes imágenes antiguas por un recorrido actual.'],
	['¿Cuánto tarda en aparecer el tour en Google Maps?', 'Tras la publicación, Google procesa las imágenes y suelen aparecer en tu ficha en poco tiempo, aunque a veces tarda algunos días.'],
	['Ya hay fotos 360° subidas por clientes, ¿sirve de algo hacer un tour?', '¿Esas fotos enseñan tu local como quieres que lo vean, o como estaba el día que alguien pasó con el móvil? Las de usuarios suelen ser sueltas y antiguas; un tour completo y conectado enseña tu negocio de la puerta al fondo.'],
	['¿Tenéis ejemplos de mi sector?', 'Sí. Al principio de esta página tienes <a href="#tours-reales">tours reales publicados en Street View</a>, y por sector: ' + SECTORS.map(([t, s]) => `<a href="${BASE + s}/">${t.toLowerCase()}</a>`).join(', ') + '.'],
	['¿Qué significa ser fotógrafo Google Street View Trusted?', 'Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares para publicar en Street View. Formamos parte de él desde 2020.'],
	['¿Se puede fotografiar también la fachada y la calle?', 'Sí. Incluimos la entrada y el exterior para que tus clientes reconozcan el local y lleguen sin perderse.'],
	['¿Cómo se paga?', 'Desde 200 €, con un pago único y sin cuotas mensuales, cuando el tour ya está publicado en tu ficha de Google. El precio final depende de lo grande que sea tu local.'],
];
const streetview = {
	slug: 'google-street-view', target: 59, title: 'Google Street View para Empresas', url: '/tours-virtuales/google-street-view/',
	seo: { title: 'Actualizar Google Street View de tu Negocio | Movida 360', desc: '¿En Street View sale tu local de hace años o el del negocio anterior? Así se actualiza Google Street View de tu negocio. Desde 200 €, pago único al publicar.', kw: 'actualizar Google Street View negocio' },
	faqItems: FAQ_SV, schema: ['Google Street View para empresas', 'Captura y publicación de tours 360° en Google Street View para el interior y exterior de negocios.', 'Fotografía para Google Street View'],
	blocks: [
		L.splitHero({
			media: sv(0),
			eyebrowText: 'Tours virtuales · Google Street View',
			h1: 'Cómo actualizar Google Street View de tu negocio',
			intro: 'Buscas tu negocio en Google Maps y en Street View sale la persiana del negocio anterior, una foto oscura o nada. Se puede cambiar: te explicamos cómo funciona Street View para empresas y cómo publicamos tu interior en 360°.',
			ctas: [['Ver un tour real', '#tours-reales'], ['Actualizar mi Street View', CONTACT, true]],
		}),
		strip(),
		section(C.dark, [
			columns([
				[L.eyebrow('Qué es', 'left'), h(2, 'Street View también puede entrar en tu negocio'), muted('Además de las calles, Google Maps permite enseñar el interior de los negocios con imágenes 360° conectadas: el cliente entra desde la calle, recorre tu local y decide si visitarte. Antes este programa se llamaba Google Business View.'), muted('Aparece en tu ficha de Google, en Google Maps y en Street View, y puedes ponerlo en tu web.')],
				[h(3, 'Fotos de usuarios o tour completo', A3), list(['<strong>Fotos de usuarios:</strong> sueltas, a menudo antiguas, con poca luz o sin enseñar lo mejor de tu local.', '<strong>Tour completo:</strong> recorrido conectado de la puerta al fondo, con buena luz, que enseña tu negocio como quieres que lo vean.'])],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Tours reales', 'Tours publicados en Google Street View', 'Arrastra la imagen para mirar alrededor y usa las flechas para moverte.'),
			columns([[sv(1)], [sv(2)]], '24px'),
			p('Más ejemplos por sector: ' + SECTORS.map(([t, s]) => `<a href="${BASE + s}/">${t.toLowerCase()}</a>`).join(' · '), { align: 'center' }),
		], { anchor: 'tours-reales' }),
		moments([
			['Abres o reformas el local', 'Obra nueva, decoración nueva, segundo local. Y Street View sigue enseñando lo de antes.'],
			['Street View enseña el negocio anterior', 'La persiana bajada, otro rótulo, otra fachada. Quien te busca duda de si sigues abierto.'],
			['El pin está mal', 'Google manda a tus clientes a la calle de atrás. Cada uno que se pierde es una visita que no llega.'],
		]),
		contrast(['Te dirán que basta con subir fotos 360° con el móvil', 'Una foto 360° suelta no es un recorrido', 'El problema es que las fotos sueltas no se conectan entre sí, salen con poca luz y el cliente no puede moverse de la puerta al fondo del local.', 'Nosotros grabamos con el estándar de Google Street View Trusted, conectamos cada punto y lo publicamos en tu ficha con las herramientas oficiales de Google.'], im('tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg', 'Fachada de un negocio fotografiada en 360 para Google Street View')),
		section(C.dark2, [
			...sectionHead('Cómo se hace', 'Así publicamos tu negocio en Street View'),
			...steps([
				['Revisión de tu ficha', 'Comprobamos qué imágenes tiene hoy tu negocio y el estado de tu perfil.'],
				['Captura 360°', 'Fotografiamos interior, entrada y fachada con el espacio despejado, antes de abrir o el día de cierre.'],
				['Conexión y publicación', 'Unimos los puntos de vista y los publicamos en tu ficha con las herramientas oficiales de Google.'],
				['Medición', 'Revisamos tus estadísticas a los 30 días frente al punto de partida.'],
			]),
		]),
		agenda('Elegimos contigo el día más tranquilo, grabamos antes de abrir o el día de cierre, y si el local no está listo lo movemos sin coste.'),
		section(C.dark, [
			columns([
				[L.eyebrow('Por qué un fotógrafo Trusted', 'left'), h(2, 'Fotógrafos de confianza de Google desde 2020'), muted('Google reconoce como Trusted a los fotógrafos que cumplen sus estándares para publicar en Street View. Formamos parte del programa desde 2020 y hemos publicado tours en España, Latinoamérica y Europa.'),
					p(`<a href="${GOTHRU}" target="_blank" rel="noopener"><strong>Ver nuestro portfolio internacional →</strong></a>`)],
				[h(3, 'Errores que evitamos', A3), list(['Imágenes 360° de baja resolución hechas con el móvil', 'Recorridos mal conectados en los que el cliente se pierde', 'Fichas duplicadas que dividen tus visitas', 'El PIN del negocio en una ubicación incorrecta'])],
			], '40px'),
		]),
		testimonials(),
		section(C.dark2, [
			columns([
				[L.eyebrow('Cómo se mide', 'left'), h(2, 'Resultados que ves en tu propio perfil'), muted('En tu Perfil de Empresa de Google puedes ver las personas que han visto tu ficha, las búsquedas, las llamadas y las solicitudes de cómo llegar. Comparamos esas cifras con el mismo mes del año anterior para descontar la temporada.'), link('Ver casos reales', '/tours-virtuales/#casos')],
				[im('seo-local-wavepol-llamadas-google.webp', 'Llamadas desde el Perfil de Empresa de Google de un cliente: +30,6 %')],
			], '40px'),
		]),
		section(C.dark, [...sectionHead('Preguntas frecuentes', 'Dudas sobre Google Street View para empresas'), ...faq(FAQ_SV)]),
		section(C.dark2, [
			...sectionHead('Por sector', 'Ejemplos por tipo de negocio'),
			...grid(SECTORS.map(([t, s]) => card([h(3, t, A3), link('Ver tours para ' + t.toLowerCase(), BASE + s + '/')])), 3),
			p(`<a href="${BASE}"><strong>Ver todo sobre tours virtuales 360° →</strong></a>`, { align: 'center' }),
			p('<a href="/marketing-digital/seo-local-valencia/"><strong>Ver SEO local para Google Maps →</strong></a>', { align: 'center' }),
		]),
		ctaBand('¿Actualizamos el Street View de tu negocio?', 'Desde 200 €, pago único cuando tu tour está publicado. Pide tu presupuesto sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

const ALL = [restaurantes, hoteles, clinicas, inmobiliarias, gimnasios, comercios, streetview];
const pages = ALL.map((pg) => ({
	slug: pg.slug, target: pg.target, title: pg.title, seo: pg.seo,
	content: fill(render(pg.blocks)) + '\n\n' + faqSchema(pg.faqItems) + '\n\n' + serviceSchema(pg.schema[0], pg.schema[1], pg.url, pg.schema[2]),
}));
require('fs').writeFileSync(__dirname + '/tanda2.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, pg.seo.title.length, pg.seo.desc.length, (pg.content.match(/maps\/embed/g) || []).length));
