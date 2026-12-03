// Subpáginas de Marketing digital
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, hero, stats, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');

const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const A3 = { style: { typography: { fontSize: '1.35rem' } } };
const m = (k) => M[k];
const mock = (k, alt, caption) => B('core/image', { id: m(k).id, url: m(k).large, alt, caption, sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '14px' } } });
const list = (items) => B('core/list', {}, items.map((t) => B('core/list-item', { content: t })));
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) + '</script>\n<!-- /wp:html -->';

/* ------------------------------------------------------------ DISEÑO WEB: comunes */
const BASE = '/marketing-digital/diseno-web-valencia/';
const serviceSchema = (name, desc, url) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({
	'@context': 'https://schema.org', '@type': 'Service', name, description: desc, serviceType: 'Diseño de páginas web', url: 'https://movida360.eu' + url,
	areaServed: [{ '@type': 'City', name: 'Valencia' }, { '@type': 'Country', name: 'España' }],
	provider: { '@type': 'LocalBusiness', name: 'Movida 360', url: 'https://movida360.eu/', telephone: '+34603603668', email: 'info@movida360.eu',
		address: { '@type': 'PostalAddress', streetAddress: 'Carrer del Camp de Morvedre, 22', postalCode: '46900', addressLocality: 'Torrent', addressRegion: 'Valencia', addressCountry: 'ES' } },
}) + '</script>\n<!-- /wp:html -->';
const PROJ = {
	torreta: ['La Torreta 1888', 'Restaurante · Valencia', 'https://latorreta1888.com/'],
	tarantin: ['El Tarantín Chiflado', 'Hamburguesería premiada · Valencia', 'https://eltarantinchiflado.es/'],
	limbo: ['Limbo Restaurante', 'Cocina mediterránea y café de especialidad', 'https://limborestaurante.com/'],
	insieme: ['Insieme', 'Restaurante mexicano · Valencia', 'https://restaurantemexicano-insieme.es/'],
	belice: ['Clínicas Belice', 'Medicina estética · Valencia y Palma', 'https://clinicasbelice.com/'],
	ricart: ['Instituto Médico Ricart', 'Dermatología, medicina capilar y estética', 'https://institutomedicoricart.com/'],
	virina: ['Dra. Virina González', 'Cirugía plástica y estética', 'https://dravirinagonzalez.com/'],
	sleepn: ["Sleep'n Valencia", 'Hotel · Valencia', 'https://sleepnvalencia.com/es/'],
	citygarden: ['City Garden B&B', 'Alojamiento · Valencia', 'https://citygardenbnb.com/home/'],
	atalanta: ['Atalanta Sport Club & Spa', 'Club deportivo · 3 centros', 'https://atalantaclub.com/'],
	urbansix: ['Urban Six Fitness', 'Gimnasio · Valencia', 'https://urbansix.es/'],
};
const proj = (k) => { const [name, sector, url] = PROJ[k]; return card([
	mock(`web-${k}.webp`, `Web de ${name} diseñada por Movida 360, vista en ordenador y móvil`),
	h(3, name, A3), muted(sector),
	p(`<a href="${url}" target="_blank" rel="noopener"><strong>Visitar la web →</strong></a>`),
]); };
const projGrid = (keys) => grid(keys.map(proj), keys.length === 3 ? 3 : 2);
const usp = () => section(C.magenta, [
	columns([
		[h(3, 'Pagas al ver tu web publicada', { textAlign: 'center' }), p('Primero la diseñamos y la publicamos. Después pagas.', { align: 'center' })],
		[h(3, 'Dominio de regalo', { textAlign: 'center' }), p('Tu dominio va incluido con el diseño. Solo pagas el hosting.', { align: 'center' })],
		[h(3, 'Fotografía y vídeo propios', { textAlign: 'center' }), p('Normalmente hacemos nosotros las fotos y los vídeos de tu web.', { align: 'center' })],
	], '24px'),
], { pad: '50px' });
const included = () => section(C.dark2, [
	columns([
		[L.eyebrow('Incluido en todas', 'left'), h(2, 'Lo que tienen todas nuestras webs'), muted('No entregamos solo un diseño bonito: entregamos una herramienta para conseguir clientes.')],
		[list(['Diseño a medida, pensado primero para el móvil', 'Velocidad de carga optimizada', 'Estructura SEO: encabezados, títulos, descripciones y URLs', 'Botones de llamada y WhatsApp, formularios y mapa', 'Conexión con Google Search Console, analítica y tu ficha de Google', 'WordPress fácil de editar, con formación incluida'])],
	], '40px'),
]);
const processSec = () => section(C.dark, [
	...sectionHead('Proceso', 'Cómo hacemos tu web'),
	...steps([
		['Briefing', 'Conocemos tu negocio, tus clientes y a tu competencia en Google.'],
		['Fotos y diseño', 'Hacemos la fotografía y te presentamos el diseño para ajustarlo contigo.'],
		['Publicación', 'Construimos, optimizamos y publicamos tu web con tu dominio.'],
		['Pago y formación', 'Pagas cuando la ves publicada y te enseñamos a gestionarla.'],
	]),
]);
const NICHES = [
	['Restaurantes y hostelería', 'paginas-web-restaurantes'], ['Clínicas y centros médicos', 'paginas-web-clinicas'], ['Hoteles y alojamientos', 'paginas-web-hoteles'],
	['Gimnasios y centros deportivos', 'paginas-web-gimnasios'], ['Tiendas online', 'tienda-online'], ['Autónomos y pymes', 'paginas-web-autonomos-pymes'],
];
const nicheLinks = (exclude) => section(C.dark2, [
	...sectionHead('Por sector', 'Webs para todo tipo de negocios', 'Conocemos lo que necesita cada sector para captar clientes en internet.'),
	...grid(NICHES.filter(([, s]) => s !== exclude).map(([t, s]) => card([h(3, t, A3), link('Ver webs para ' + t.toLowerCase(), BASE + s + '/')])), 3),
	p(`<a href="${BASE}"><strong>Ver todo nuestro servicio de diseño web en Valencia →</strong></a>`, { align: 'center' }),
	p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-horta-nord/"><strong>Diseño web en l’Horta Nord →</strong></a> · <a href="/marketing-digital/diseno-web-valencia/diseno-web-torrent/"><strong>Diseño web en Torrent y l’Horta Sud →</strong></a>', { align: 'center' }),
]);
const COMMON_FAQ = [
	['¿Cuándo se paga la web?', 'Cuando ya está publicada y la has visto funcionando. Así trabajas con total tranquilidad.'],
	['¿El dominio está incluido?', 'Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.'],
	['¿Hacéis vosotros las fotos y los vídeos?', 'Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros, salvo que prefieras usar tu propio material.'],
];

/* ------------------------------------------------------------ DISEÑO WEB VALENCIA (principal) */
const FAQ_WEB = [
	['¿Cuánto cuesta una página web en Valencia?', 'Depende del tipo de web (sencilla, corporativa o tienda online), del número de páginas y de las funcionalidades. Te preparamos un presupuesto cerrado y sin compromiso, y solo pagas cuando ves tu web publicada.'],
	...COMMON_FAQ,
	['¿Qué tipo de negocios pueden tener una web con vosotros?', 'Cualquiera: hemos hecho webs para restaurantes, clínicas, hoteles, gimnasios, profesionales y comercios, y adaptamos cada proyecto a lo que necesita tu sector.'],
	['¿Cuánto se tarda en hacer una página web?', 'Depende del alcance y de la sesión de fotos. Al empezar te damos un calendario con cada fase para que sepas cuándo estará lista.'],
	['¿Con qué tecnología hacéis las webs?', 'Trabajamos con WordPress y, para tiendas online, con WooCommerce: plataformas estables, rápidas si se optimizan bien y fáciles de editar.'],
	['¿Podré editar mi web yo mismo?', 'Sí. Te entregamos la web lista para que puedas cambiar textos, fotos o productos, y te enseñamos a hacerlo.'],
	['¿La web incluye SEO?', 'Sí. Todas nuestras webs salen con estructura SEO, títulos y descripciones optimizados, velocidad cuidada y conexión con Google Search Console y tu Perfil de Empresa de Google.'],
	['¿Podéis rediseñar mi web actual?', 'Sí. Analizamos tu web, conservamos lo que ya posiciona en Google y lo redirigimos correctamente para no perder visitas.'],
];
const disenoWeb = {
	slug: 'diseno-web-valencia', title: 'Diseño Web en Valencia', parent: 1592,
	seo: { title: 'Diseño Web en Valencia | Pagas al Ver tu Web Publicada', desc: 'Empresa de diseño web en Valencia para todo tipo de negocios: webs y tiendas online con SEO, fotografía propia y dominio gratis. Pagas al verla publicada.', kw: 'diseño web Valencia' },
	featured: m('diseno-web-valencia-portfolio-movida360.webp').id,
	faq: FAQ_WEB, schema: ['Diseño web en Valencia', 'Diseño de páginas web y tiendas online para todo tipo de negocios en Valencia.'],
	blocks: [
		L.splitHero({
			media: B('core/video', { id: m('diseno-web-valencia-portfolio-portatil.mp4').id, src: m('diseno-web-valencia-portfolio-portatil.mp4').url, poster: m('diseno-web-valencia-portfolio-portatil-poster.webp').url, autoplay: true, loop: true, muted: true, playsInline: true, controls: false, preload: 'auto' }),
			eyebrowText: 'Marketing digital · Empresa de diseño web',
			h1: 'Diseño web en Valencia para todo tipo de negocios',
			intro: 'Creamos webs a medida que convierten visitas en reservas, citas y ventas. Hacemos nosotros las fotos, te regalamos el dominio y solo pagas cuando ves tu web publicada.',
			ctas: [['Pedir presupuesto', CONTACT], ['Ver nuestras webs', '#portfolio', true]],
		}),
		usp(),
		section(C.dark2, [
			...sectionHead('Portfolio', 'Algunas de las webs que hemos hecho', 'Restaurantes, clínicas, hoteles, gimnasios… Estos son solo algunos ejemplos de proyectos reales publicados.'),
			...projGrid(['torreta', 'belice', 'tarantin', 'ricart']),
			B('core/spacer', { height: '24px' }),
			...projGrid(['limbo', 'virina', 'atalanta']),
			B('core/spacer', { height: '24px' }),
			...projGrid(['sleepn', 'citygarden', 'urbansix', 'insieme']),
			muted('Y muchos más proyectos para comercios, profesionales y empresas de todo tipo.', { align: 'center' }),
		], { anchor: 'portfolio' }),
		section(C.dark, [
			...sectionHead('Tipos de web', '¿Qué web necesita tu negocio?'),
			columns([
				[h(3, 'Web sencilla', A3), muted('Una página para autónomos, hostelería y comercios: quién eres, qué ofreces, dónde estás y cómo contactarte por WhatsApp o teléfono.'), link('Webs para autónomos y pymes', BASE + 'paginas-web-autonomos-pymes/')],
				[h(3, 'Web corporativa', A3), muted('Varias páginas, una por servicio, con formularios de cita o presupuesto y blog para posicionar en Google por cada servicio y zona.'), link('Webs para clínicas', BASE + 'paginas-web-clinicas/')],
				[h(3, 'Tienda online', A3), muted('Catálogo, carrito, pagos y envíos para vender tus productos 24/7, con una gestión sencilla de pedidos y stock.'), link('Diseño de tiendas online', BASE + 'tienda-online/')],
			], '40px'),
		]),
		included(),
		nicheLinks(''),
		section(C.dark, [
			columns([
				[img(1134, M.id1134.large, 'Tour virtual 360 interactivo integrado en una web', '16/10')],
				[L.eyebrow('Nuestro valor diferencial', 'left'), h(2, 'Tu web, tu ficha de Google y tu tour 360°, en un solo equipo'),
					muted('Somos fotógrafos Google Street View Trusted: integramos en tu web un tour virtual 360° de tu negocio, optimizamos tu ficha de Google y hacemos la fotografía, todo coordinado.'),
					link('Ver tours virtuales 360°', '/tours-virtuales/')],
			], '40px'),
		]),
		processSec(),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre diseño web en Valencia'), ...faq(FAQ_WEB)]),
		ctaBand('¿Tu negocio será el próximo?', 'Cuéntanos tu proyecto: te preparamos una propuesta sin compromiso y solo pagas al ver tu web publicada.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ PÁGINAS POR SECTOR */
const niche = (o) => ({
	slug: o.slug, title: o.title, parent: 'PARENT_DISENO', faq: [...o.faq, ...COMMON_FAQ], schema: [o.title, o.desc],
	seo: { title: o.seoTitle, desc: o.desc, kw: o.kw }, featured: m(`web-${o.projects[0]}.webp`).id,
	blocks: [
		L.splitHero({ media: mock(`web-${o.projects[0]}.webp`, `Web de ${PROJ[o.projects[0]][0]} diseñada por Movida 360, vista en ordenador y móvil`), eyebrowText: 'Diseño web · ' + o.eyebrow, h1: o.h1, intro: o.intro,
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]] }),
		usp(),
		section(C.dark2, [
			columns([
				[L.eyebrow('El reto', 'left'), h(2, o.needsTitle), ...o.needs.map((t) => muted(t))],
				[L.eyebrow('Qué incluye', 'left'), h(3, 'Lo que lleva tu web', A3), list(o.features)],
			], '40px'),
		]),
		section(C.dark, [...sectionHead('Portfolio', o.portfolioTitle, 'Proyectos reales que hemos diseñado.'), ...projGrid(o.projects)]),
		...(o.extra || []),
		processSec(),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', o.faqTitle), ...faq([...o.faq, ...COMMON_FAQ])]),
		nicheLinks(o.slug),
		ctaBand(o.ctaTitle, 'Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
});
const restaurantes = niche({
	slug: 'paginas-web-restaurantes', title: 'Diseño Web para Restaurantes', eyebrow: 'Restaurantes y hostelería', kw: 'diseño web para restaurantes',
	seoTitle: 'Diseño Web para Restaurantes en Valencia | Movida 360', desc: 'Páginas web para restaurantes, bares y cafeterías en Valencia: carta, reservas, fotos de tus platos y SEO local. Pagas al ver tu web publicada.',
	h1: 'Diseño web para restaurantes que llena mesas', intro: 'Webs para restaurantes, bares y cafeterías con tu carta siempre actualizada, reservas en un clic y fotos que abren el apetito, hechas por nuestro equipo.',
	needsTitle: 'Tus clientes deciden dónde comer en segundos',
	needs: ['Antes de reservar, miran tus fotos, tu carta y tus reseñas en el móvil. Si tu web tarda en cargar o la carta es un PDF ilegible, se van al restaurante de al lado.', 'Diseñamos webs de restaurante pensadas para el móvil, con la carta en texto (que Google sí lee), reservas directas sin comisiones y fotografía gastronómica propia.'],
	features: ['Carta y menús editables por ti', 'Botón de reserva, llamada y WhatsApp', 'Fotografía gastronómica y del local', 'Mapa, horarios y reseñas de Google', 'SEO local para búsquedas como “restaurante cerca de mí”', 'Integración con tu tour virtual 360°'],
	extra: [section(C.dark2, [
		columns([
			[L.eyebrow('Fotografía gastronómica', 'left'), h(2, 'Fotos que abren el apetito'), muted('La fotografía es lo primero que mira un cliente antes de reservar. Hacemos nosotros las fotos de tus platos, tu local y tu equipo para tu web, tu carta y tus redes.'), link('Ver fotografía de producto y gastronómica', '/marketing-digital/fotografia-producto-valencia/')],
			[L.behance('186714821')],
		], '40px'),
	])],
	portfolioTitle: 'Webs de restaurantes que hemos hecho', projects: ['torreta', 'tarantin', 'limbo', 'insieme'], faqTitle: 'Dudas sobre webs para restaurantes', ctaTitle: '¿Quieres más reservas desde tu web?',
	faq: [['¿Puedo actualizar la carta yo mismo?', 'Sí, la carta y los menús se editan desde WordPress en minutos, sin depender de nadie.'], ['¿Se pueden recibir reservas desde la web?', 'Sí, con un botón de reserva, un formulario o integrando la plataforma de reservas que ya uses.'], ['¿Hacéis las fotos de los platos?', 'Sí, hacemos fotografía gastronómica y del local para que tu web transmita tu cocina.']],
});
const clinicas = niche({
	slug: 'paginas-web-clinicas', title: 'Diseño Web para Clínicas', eyebrow: 'Clínicas y centros médicos', kw: 'diseño web para clínicas',
	seoTitle: 'Diseño Web para Clínicas y Médicos en Valencia | Movida 360', desc: 'Páginas web para clínicas dentales, estéticas y centros médicos en Valencia: confianza, cita online y SEO por tratamiento. Pagas al ver tu web publicada.',
	h1: 'Diseño web para clínicas y centros médicos', intro: 'Webs para clínicas dentales, estéticas, dermatológicas y médicos que transmiten confianza y facilitan pedir cita, con una página optimizada para cada tratamiento.',
	needsTitle: 'Un paciente elige a quien le transmite confianza',
	needs: ['Antes de pedir cita, el paciente investiga: quién es el equipo, qué tratamientos ofreces, cómo es tu clínica y qué opinan otros pacientes.', 'Diseñamos webs médicas con una página por tratamiento para posicionar en Google, fotos reales de tu equipo e instalaciones y formularios de cita sencillos.'],
	features: ['Una página optimizada por tratamiento', 'Formulario de cita y botón de WhatsApp', 'Presentación del equipo médico', 'Fotografía de instalaciones y equipo', 'Reseñas y casos de pacientes', 'Textos legales y de privacidad preparados'],
	portfolioTitle: 'Webs de clínicas que hemos hecho', projects: ['belice', 'ricart', 'virina'], faqTitle: 'Dudas sobre webs para clínicas', ctaTitle: '¿Quieres más pacientes desde Google?',
	faq: [['¿Podéis crear una página para cada tratamiento?', 'Sí, es clave para posicionar: cada tratamiento tiene su propia página optimizada para lo que buscan tus pacientes.'], ['¿La web permite pedir cita online?', 'Sí, con formulario de cita, botón de WhatsApp o integración con tu sistema de citas.'], ['¿Trabajáis con clínicas de fuera de Valencia?', 'Sí, trabajamos con clínicas de toda España, como Clínicas Belice, con centros en Valencia y Palma.']],
});
const hoteles = niche({
	slug: 'paginas-web-hoteles', title: 'Diseño Web para Hoteles', eyebrow: 'Hoteles y alojamientos', kw: 'diseño web para hoteles',
	seoTitle: 'Diseño Web para Hoteles y Alojamientos | Movida 360', desc: 'Páginas web para hoteles, B&B y apartamentos turísticos: reservas directas, fotografía, tour virtual 360° y SEO. Pagas al ver tu web publicada.',
	h1: 'Diseño web para hoteles que consigue reservas directas', intro: 'Webs para hoteles, B&B y apartamentos turísticos que enamoran desde la primera foto y llevan al huésped a reservar contigo, sin comisiones.',
	needsTitle: 'Cada reserva directa es margen que no pagas a las plataformas',
	needs: ['El huésped compara en Booking, Google y tu web. Si tu web transmite más confianza y le pone fácil reservar, la reserva es tuya y sin comisiones.', 'Diseñamos webs de alojamiento con motor de reservas, fotografía profesional de habitaciones y un tour virtual 360° para que el huésped se vea allí.'],
	features: ['Integración con tu motor de reservas', 'Fotografía de habitaciones y zonas comunes', 'Tour virtual 360° del alojamiento', 'Web en varios idiomas', 'SEO para búsquedas turísticas', 'Ficha de Google optimizada'],
	portfolioTitle: 'Webs de alojamientos que hemos hecho', projects: ['sleepn', 'citygarden'], faqTitle: 'Dudas sobre webs para hoteles', ctaTitle: '¿Quieres más reservas directas?',
	faq: [['¿Se puede integrar mi motor de reservas?', 'Sí, integramos el motor de reservas que ya uses para que el huésped reserve sin salir de tu web.'], ['¿Hacéis la web en varios idiomas?', 'Sí, preparamos la web en los idiomas que necesiten tus huéspedes.'], ['¿Incluye tour virtual 360°?', 'Podemos hacerlo: somos fotógrafos Google Street View Trusted y lo integramos en tu web y en Google Maps.']],
});
const gimnasios = niche({
	slug: 'paginas-web-gimnasios', title: 'Diseño Web para Gimnasios', eyebrow: 'Gimnasios y centros deportivos', kw: 'diseño web para gimnasios',
	seoTitle: 'Diseño Web para Gimnasios y Centros Deportivos | Movida 360', desc: 'Páginas web para gimnasios, boxes y centros deportivos: actividades, horarios, alta online y fotos de tus instalaciones. Pagas al ver tu web publicada.',
	h1: 'Diseño web para gimnasios y centros deportivos', intro: 'Webs para gimnasios, boxes, estudios y clubes deportivos que muestran tus instalaciones, tus actividades y facilitan el alta online.',
	needsTitle: 'El futuro socio quiere verse entrenando en tu centro',
	needs: ['Antes de apuntarse, compara instalaciones, horarios, actividades y cuotas. Si no encuentra la información rápido, se va a otro gimnasio.', 'Diseñamos webs deportivas con fotos y vídeos de tus salas, horarios claros, páginas por actividad y botones de alta y prueba gratuita.'],
	features: ['Páginas por actividad y servicio', 'Horarios y calendario de clases', 'Botón de alta online o prueba gratuita', 'Fotos, vídeos y tour 360° de las instalaciones', 'Varios centros en una misma web', 'SEO local por zona'],
	portfolioTitle: 'Webs de gimnasios y clubes que hemos hecho', projects: ['atalanta', 'urbansix'], faqTitle: 'Dudas sobre webs para gimnasios', ctaTitle: '¿Quieres más socios desde tu web?',
	faq: [['¿Se puede integrar el alta online?', 'Sí, conectamos la web con tu sistema de altas o creamos formularios de alta y prueba gratuita.'], ['¿Podemos mostrar varios centros?', 'Sí, como en la web de Atalanta, con sus 3 centros, actividades y servicios.'], ['¿Hacéis vídeos de las instalaciones?', 'Sí, y también tours virtuales 360° para que el futuro socio recorra tu centro desde el móvil.']],
});
const tienda = niche({
	slug: 'tienda-online', title: 'Diseño de Tiendas Online en Valencia', eyebrow: 'Tiendas online', kw: 'diseño tienda online Valencia',
	seoTitle: 'Diseño de Tiendas Online en Valencia | Movida 360', desc: 'Creamos tu tienda online en Valencia con WooCommerce: catálogo, pagos, envíos, fotografía de producto y SEO. Pagas al ver tu tienda publicada.',
	h1: 'Diseño de tiendas online en Valencia', intro: 'Tiendas online rápidas, seguras y fáciles de gestionar para vender tus productos 24/7, con fotografía de producto hecha por nuestro equipo.',
	needsTitle: 'Vender online es mucho más que subir productos',
	needs: ['Un cliente compra cuando confía: buenas fotos, descripciones claras, envíos transparentes y un pago sin fricciones.', 'Creamos tiendas con WooCommerce optimizadas para móvil y para Google, con fotografía de producto profesional y todo listo para empezar a vender.'],
	features: ['Catálogo, fichas de producto y carrito', 'Pagos con tarjeta y otros métodos', 'Gestión de envíos, stock y pedidos', 'Fotografía de producto profesional', 'SEO para categorías y productos', 'Correos automáticos de pedido'],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['atalanta', 'tarantin', 'belice'], faqTitle: 'Dudas sobre tiendas online', ctaTitle: '¿Empezamos a vender online?',
	faq: [['¿Con qué plataforma hacéis las tiendas online?', 'Con WooCommerce sobre WordPress: sin comisiones por venta de la plataforma y fácil de gestionar.'], ['¿Puedo gestionar los productos yo?', 'Sí, te enseñamos a añadir productos, cambiar precios y gestionar pedidos.'], ['¿Hacéis las fotos de los productos?', 'Sí, la fotografía de producto es una de nuestras especialidades.']],
});
const autonomos = niche({
	slug: 'paginas-web-autonomos-pymes', title: 'Páginas Web para Autónomos y Pymes', eyebrow: 'Autónomos y pymes', kw: 'página web para autónomos',
	seoTitle: 'Páginas Web para Autónomos y Pymes en Valencia | Movida 360', desc: 'Páginas web para autónomos y pequeñas empresas en Valencia: profesionales, rápidas y con SEO. Dominio gratis y pagas al ver tu web publicada.',
	h1: 'Páginas web para autónomos y pymes', intro: 'Una web profesional para que te encuentren, confíen en ti y te contacten. Sin complicaciones: nosotros nos encargamos de todo y tú pagas cuando la ves publicada.',
	needsTitle: 'Sin web, tus clientes encuentran a tu competencia',
	needs: ['Hoy casi todos buscan en Google antes de contratar a un profesional. Una web clara, rápida y con tus datos de contacto a mano marca la diferencia.', 'Diseñamos webs para fontaneros, abogados, peluquerías, academias, tiendas de barrio y cualquier negocio que quiera más clientes, con SEO local para tu zona.'],
	features: ['Diseño profesional a medida', 'Botones de llamada y WhatsApp', 'Servicios, precios orientativos y zona de trabajo', 'Ficha de Google conectada', 'SEO local para tu ciudad', 'Dominio de regalo'],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['virina', 'tarantin', 'urbansix', 'insieme'], faqTitle: 'Dudas sobre webs para autónomos', ctaTitle: '¿Lista tu web profesional?',
	faq: [['¿Necesito una web si ya tengo redes sociales?', 'Sí: la web es tuya, aparece en Google y transmite más confianza. Las redes ayudan, pero no sustituyen a tu web.'], ['¿Qué necesito para empezar?', 'Una llamada para conocer tu negocio. Nosotros nos encargamos de los textos, las fotos y la publicación.'], ['¿Podéis hacer la web de cualquier tipo de negocio?', 'Sí, adaptamos el diseño y el contenido a tu sector, sea cual sea.']],
});
const torrent = niche({
	slug: 'diseno-web-torrent', title: 'Diseño Web en Torrent', eyebrow: 'Torrent, Valencia', kw: 'diseño web Torrent',
	seoTitle: 'Diseño Web en Torrent | Páginas Web para Negocios Locales', desc: 'Empresa de diseño web en Torrent (Valencia): webs para negocios locales con SEO, fotografía propia y dominio gratis. Pagas al ver tu web publicada.',
	h1: 'Diseño web en Torrent para negocios locales', intro: 'Somos de Torrent: diseñamos webs para los negocios de nuestra ciudad y de l’Horta Sud, con trato cercano, fotografía propia y SEO local para que te encuentren tus vecinos.',
	needsTitle: 'Un equipo de diseño web a la vuelta de la esquina',
	needs: ['Estamos en Carrer del Camp de Morvedre, 22, en Torrent. Podemos reunirnos contigo, conocer tu negocio y hacer las fotos en persona.', 'Trabajamos con comercios, restaurantes, clínicas y profesionales de Torrent, Picanya, Paiporta, Alaquàs, Aldaia y el resto de l’Horta Sud.'],
	features: ['Reunión presencial en Torrent', 'Fotografía de tu negocio en persona', 'SEO local para Torrent y alrededores', 'Ficha de Google optimizada', 'Botones de llamada y WhatsApp', 'Dominio de regalo'],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['torreta', 'belice', 'tarantin', 'atalanta'], faqTitle: 'Dudas sobre diseño web en Torrent', ctaTitle: '¿Tienes un negocio en Torrent?',
	faq: [['¿Dónde estáis en Torrent?', 'En Carrer del Camp de Morvedre, 22, 46900 Torrent (Valencia).'], ['¿Trabajáis con negocios de pueblos cercanos?', 'Sí, en toda l’Horta Sud y el área metropolitana de Valencia, y también en el resto de España.'], ['¿Podemos reunirnos en persona?', 'Sí, nos reunimos contigo en tu negocio o en nuestra oficina.']],
});


const hortaNord = niche({
	slug: 'diseno-web-horta-nord', title: 'Diseño Web en l’Horta Nord', eyebrow: 'Horta Nord, Valencia', kw: 'diseño web Horta Nord',
	seoTitle: 'Diseño Web en l’Horta Nord | Alboraya, Burjassot, Moncada…', desc: 'Páginas web para negocios de l’Horta Nord: Alboraya, Burjassot, Godella, Moncada, Meliana, Puçol… Visita en persona y pagas al ver tu web publicada.',
	h1: 'Diseño web en l’Horta Nord para negocios de la comarca', intro: 'Trabajamos cada semana en l’Horta Nord: nos acercamos a tu negocio, hacemos las fotos en persona y creamos una web pensada para que te encuentren los vecinos de tu municipio.',
	needsTitle: 'Tus clientes buscan en Google “cerca de mí”',
	needs: ['Cuando alguien de Alboraya, Burjassot o Moncada busca un restaurante, una clínica o un taller, Google le muestra los negocios de su zona que tienen una web clara y una ficha bien trabajada. Si no apareces, ese cliente se va a otro.', 'Es la zona donde más clientes tenemos: conocemos sus municipios y nos movemos por ellos a diario, así que podemos reunirnos contigo en tu negocio, hacer la sesión de fotos allí mismo y trabajar el SEO local de tu municipio.'],
	features: ['Visita y sesión de fotos en tu negocio', 'SEO local para tu municipio y la comarca', 'Ficha de Google optimizada', 'Botones de llamada, WhatsApp y cómo llegar', 'Web adaptada a móvil y rápida', 'Dominio de regalo y pago al ver tu web publicada'],
	extra: [section(C.dark2, [
		...sectionHead('Zona de trabajo', 'Municipios de l’Horta Nord donde trabajamos', 'Y también en Valencia ciudad y el resto del área metropolitana.'),
		p('Alboraya · Almàssera · Albalat dels Sorells · Alfara del Patriarca · Bonrepòs i Mirambell · Burjassot · Emperador · Foios · Godella · Massalfassar · Massamagrell · Meliana · Moncada · Museros · El Puig · La Pobla de Farnals · Puçol · Rafelbunyol · Rocafort · Tavernes Blanques · Vinalesa', { align: 'center', style: { typography: { fontSize: '1.1rem', lineHeight: '1.9' }, color: { text: '#e6ebf2' } } }),
	])],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['limbo', 'belice', 'tarantin', 'urbansix'], faqTitle: 'Dudas sobre diseño web en l’Horta Nord', ctaTitle: '¿Tienes un negocio en l’Horta Nord?',
	faq: [['¿Venís a mi negocio en l’Horta Nord?', 'Sí. Nos movemos a diario por la comarca: nos reunimos contigo en tu negocio y hacemos allí la sesión de fotos.'], ['¿Podéis posicionar mi web en mi municipio?', 'Sí, trabajamos el SEO local para que aparezcas cuando buscan tu servicio en tu municipio y alrededores, junto con tu ficha de Google.'], ['¿Trabajáis también en Valencia ciudad?', 'Sí, en Valencia ciudad, l’Horta Nord, l’Horta Sud y el resto de España.']],
});

/* ------------------------------------------------------------ FOTOGRAFÍA DE PRODUCTO */
const FAQ_FOTO = [
	['¿Cuánto cuesta una sesión de fotografía de producto en Valencia?', 'Depende del número de productos o platos, del nivel de producción (sencillo o elaborado) y de dónde se haga la sesión. Te preparamos un presupuesto a medida y sin compromiso.'],
	['¿Dónde se hace la sesión?', 'Normalmente en tu negocio: nos desplazamos con el equipo de iluminación por Valencia, l’Horta Nord, l’Horta Sud y alrededores.'],
	['¿Qué diferencia hay entre una sesión sencilla y una elaborada?', 'La sencilla busca fotos limpias y homogéneas para tu tienda online, tu carta o tus redes. La elaborada incluye estilismo, ambientación y dirección de arte para campañas, lanzamientos o una imagen de marca premium.'],
	['¿Para qué puedo usar las fotos?', 'Te las entregamos editadas y optimizadas para tu web, tu tienda online, tus redes sociales, tu ficha de Google y las plataformas de delivery.'],
	['¿Hacéis también vídeo?', 'Sí, grabamos vídeos cortos de producto y de tus platos para redes sociales y para tu web.'],
	['¿Hacéis fotos para restaurantes y cartas?', 'Sí, la fotografía gastronómica es una de nuestras especialidades: platos, bebidas, local y equipo.'],
];
const fotografia = {
	slug: 'fotografia-producto-valencia', title: 'Fotografía de Producto y Gastronómica en Valencia', parent: 1592,
	seo: { title: 'Fotografía de Producto y Gastronómica en Valencia', desc: 'Fotografía de producto, gastronómica y de bebidas en Valencia para tu web, tienda online, carta y redes. Sesiones sencillas o producciones elaboradas.', kw: 'fotografía de producto Valencia' },
	featured: 1133, faq: FAQ_FOTO, schema: ['Fotografía de producto y gastronómica en Valencia', 'Fotografía de producto, gastronómica y de bebidas para webs, tiendas online, cartas y redes sociales.'],
	blocks: [
		L.splitHero({
			media: B('core/image', { id: 1133, url: M.id1133.large, alt: 'Fotografía gastronómica de platos realizada por Movida 360', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '14px' } } }),
			eyebrowText: 'Marketing digital · Fotografía',
			h1: 'Fotografía de producto y gastronómica en Valencia',
			intro: 'Fotos que hacen que tus productos y tus platos se vendan solos: para tu web, tu tienda online, tu carta y tus redes. Nos desplazamos a tu negocio con todo el equipo.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark, [
			...sectionHead('Dos niveles', 'Una sesión a la medida de tu objetivo', 'No todos los negocios necesitan lo mismo: adaptamos la producción a lo que quieres conseguir.'),
			columns([
				card([h(3, 'Sesión sencilla', A3), muted('Fotos limpias, bien iluminadas y homogéneas, perfectas para tu tienda online, tu catálogo, tu carta o el día a día en redes.'), L.behance('172905463'), muted('Ejemplo: fotografía de producto de bebidas.')]),
				card([h(3, 'Producción elaborada', A3), muted('Estilismo, ambientación y dirección de arte para campañas, lanzamientos y marcas que quieren una imagen premium.'), L.behance('94218387'), muted('Ejemplo: proyecto de fotografía gastronómica FOOD.')]),
			], '24px'),
		]),
		section(C.dark2, [
			...sectionHead('Qué fotografiamos', 'Fotografía para cada necesidad'),
			...grid([
				card([h(3, 'Producto para tienda online', A3), muted('Fichas de producto que transmiten calidad y reducen dudas antes de comprar.')]),
				card([h(3, 'Gastronomía y bebidas', A3), muted('Platos, cócteles y bebidas para cartas, webs de restaurante y delivery.')]),
				card([h(3, 'Espacios y equipo', A3), muted('Tu local y las personas que hay detrás, para generar confianza.')]),
			], 3),
		]),
		section(C.dark, [
			columns([
				[img(M['redes-sociales-fotografia-delorean-lounge-valencia.webp'].id, M['redes-sociales-fotografia-delorean-lounge-valencia.webp'].large, 'Fotografía para redes sociales de Delorean Lounge en Valencia', '3/2')],
				[L.eyebrow('Contenido para redes', 'left'), h(2, 'De la sesión a tus redes sociales'), muted('Las fotos y vídeos de cada sesión alimentan tus redes durante semanas. Si lo necesitas, también nos encargamos de la gestión.'), link('Ver gestión de redes sociales', '/marketing-digital/redes-sociales-valencia/')],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Proceso', 'Cómo trabajamos'),
			...steps([
				['Briefing', 'Definimos qué fotos necesitas, para qué canales y con qué estilo.'],
				['Preproducción', 'Preparamos estilismo, ambientación y lista de tomas.'],
				['Sesión', 'Nos desplazamos a tu negocio con el equipo de iluminación.'],
				['Edición y entrega', 'Retocamos y te entregamos las fotos optimizadas para cada uso.'],
			]),
		]),
		section(C.dark, [...sectionHead('Preguntas frecuentes', 'Dudas sobre fotografía de producto'), ...faq(FAQ_FOTO)]),
		section(C.dark2, [
			...sectionHead('Más servicios', 'Saca el máximo partido a tus fotos'),
			columns([
				card([h(3, 'Diseño web para restaurantes', A3), muted('Tu carta y tus platos en una web que llena mesas.'), link('Ver webs para restaurantes', BASE + 'paginas-web-restaurantes/')]),
				card([h(3, 'Tiendas online', A3), muted('Tus productos, bien fotografiados, vendiendo 24/7.'), link('Ver tiendas online', BASE + 'tienda-online/')]),
				card([h(3, 'Redes sociales', A3), muted('Contenido constante y de calidad para tu marca.'), link('Ver redes sociales', '/marketing-digital/redes-sociales-valencia/')]),
			]),
			p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noopener"><strong>Ver más proyectos en nuestro Behance →</strong></a>', { align: 'center' }),
		]),
		ctaBand('¿Hacemos tu próxima sesión?', 'Cuéntanos qué necesitas fotografiar y te preparamos una propuesta.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ SEO LOCAL */
const FAQ_SEO = [
	['¿Qué es el SEO local?', 'Es el trabajo para que tu negocio aparezca en Google y Google Maps cuando alguien busca lo que ofreces cerca de donde está: “dentista en Alboraya”, “restaurante cerca de mí”, “gimnasio en Valencia”. Se apoya sobre todo en tu Perfil de Empresa de Google, tu web y tus reseñas.'],
	['¿Cómo decide Google qué negocios mostrar en el mapa?', 'Google explica que se basa en tres factores: relevancia (si tu ficha encaja con lo que se busca), distancia (lo cerca que estás de quien busca) y prominencia (lo conocido que es tu negocio: reseñas, enlaces, menciones). Nosotros trabajamos la relevancia y la prominencia, que son las que se pueden mejorar.'],
	['¿Cuánto tarda en notarse el SEO local?', 'Las mejoras en la ficha suelen empezar a notarse en pocas semanas. Por eso guardamos una captura de tus estadísticas antes de empezar y las revisamos contigo entre 20 y 30 días después.'],
	['¿Cuánto cuesta el SEO local en Valencia?', 'Depende del estado de tu ficha, de tu competencia y de lo que haya que trabajar (fotos, tour 360°, web, fichas duplicadas). Te preparamos una propuesta a medida tras revisar tu perfil, sin compromiso.'],
	['¿Necesito una página web para aparecer en Google Maps?', 'No es obligatorio, pero ayuda mucho: una web con tu información, tus servicios y tu zona refuerza tu relevancia y la confianza de quien te encuentra.'],
	['Tengo fichas duplicadas o el PIN de mi negocio mal ubicado, ¿podéis solucionarlo?', 'Sí. Gestionamos la eliminación de fichas duplicadas o falsas que dividen tus búsquedas y corregimos la ubicación del PIN y las indicaciones para que los clientes lleguen sin perderse.'],
	['¿Compráis reseñas?', 'No. Las reseñas falsas van contra las normas de Google y pueden hacer que suspendan tu ficha. Te ayudamos a conseguir reseñas reales, por ejemplo con nuestras tarjetas NFC de reseñas.'],
	['¿En qué zonas trabajáis?', 'En Valencia ciudad, l’Horta Nord, l’Horta Sud y el resto de España.'],
];
const seoLocal = {
	slug: 'seo-local-valencia', title: 'SEO Local en Valencia', parent: 1592,
	seo: { title: 'SEO Local en Valencia | Aparece en Google Maps', desc: 'SEO local en Valencia y l’Horta: optimizamos tu Perfil de Empresa de Google para aparecer en Google Maps. Resultados reales y revisión a 30 días.', kw: 'SEO local Valencia' },
	featured: m('seo-local-valencia-resultados-google-maps.webp').id, faq: FAQ_SEO,
	schema: ['SEO local en Valencia', 'Optimización del Perfil de Empresa de Google y posicionamiento local en Google Maps para negocios de Valencia.'],
	blocks: [
		L.splitHero({
			media: B('core/image', { id: m('seo-local-valencia-resultados-google-maps.webp').id, url: m('seo-local-valencia-resultados-google-maps.webp').large, alt: 'Estadísticas reales del Perfil de Empresa de Google de clientes de Movida 360', sizeSlug: 'large', linkDestination: 'none' }),
			eyebrowText: 'Marketing digital · SEO local',
			h1: 'SEO local en Valencia para que te encuentren en Google Maps',
			intro: 'Cuando alguien busca lo que ofreces cerca de él, Google le enseña tres negocios en el mapa. Trabajamos tu ficha de Google para que uno de ellos seas tú, y te lo demostramos con tus propias estadísticas.',
			ctas: [['Revisar mi ficha de Google', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark, [
			columns([
				[L.eyebrow('Cómo funciona', 'left'), h(2, 'Lo que Google tiene en cuenta'), muted('Google decide qué negocios mostrar en el mapa por tres factores. La distancia no se puede cambiar; los otros dos, sí.')],
				[list(['<strong>Relevancia:</strong> que tu ficha, tus categorías, tus servicios y tu web respondan exactamente a lo que buscan tus clientes.', '<strong>Distancia:</strong> lo cerca que estás de quien busca. Por eso una ficha bien trabajada gana en su zona.', '<strong>Prominencia:</strong> reseñas, fotos, actividad y menciones que demuestran que tu negocio es conocido y fiable.'])],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Qué hacemos', 'Todo lo que trabajamos en tu SEO local'),
			...grid([
				card([h(3, 'Perfil de Empresa optimizado', A3), muted('Categorías, servicios, descripción, horarios, atributos y productos configurados a fondo.')]),
				card([h(3, 'Fotos y tour virtual 360°', A3), muted('Fotografía profesional y tour 360° publicado como fotógrafos Google Street View Trusted.')]),
				card([h(3, 'Reseñas reales', A3), muted('Estrategia y tarjetas NFC para que tus clientes te valoren en segundos.')]),
				card([h(3, 'Fichas duplicadas y PIN', A3), muted('Eliminamos fichas que dividen tus búsquedas y corregimos la ubicación del negocio.')]),
				card([h(3, 'Web preparada para tu zona', A3), muted('Páginas por servicio y por zona que refuerzan tu relevancia local.')]),
				card([h(3, 'Medición a los 30 días', A3), muted('Comparamos tus estadísticas con el punto de partida y ajustamos.')]),
			], 3),
		]),
		section(C.dark, [
			...sectionHead('Resultados reales', 'Así crecen las fichas de nuestros clientes', 'Capturas de sus Perfiles de Empresa de Google, comparadas con el mismo mes del año anterior. Publicadas con su permiso.'),
			columns([
				card([B('core/image', { id: m('seo-local-wavepol-llamadas-google.webp').id, url: m('seo-local-wavepol-llamadas-google.webp').large, alt: 'Llamadas desde el Perfil de Empresa de Google de WAVEPOL: 94 en julio, +30,6 %', sizeSlug: 'large', linkDestination: 'none' }), h(3, 'WAVEPOL · +30,6 % llamadas', A3), muted('Alquiler de barcos en la Marina de Valencia.')]),
				card([B('core/image', { id: m('seo-local-sa-calma-interacciones-google.webp').id, url: m('seo-local-sa-calma-interacciones-google.webp').large, alt: 'Interacciones del Perfil de Empresa de Google de Cafetería Sa Calma: +40,4 %', sizeSlug: 'large', linkDestination: 'none' }), h(3, 'Sa Calma · +40,4 % interacciones', A3), muted('Cafetería en Valencia, con una ficha duplicada eliminada.')]),
				card([B('core/image', { id: m('seo-local-clinic-sur-interacciones-google.webp').id, url: m('seo-local-clinic-sur-interacciones-google.webp').large, alt: 'Interacciones del Perfil de Empresa de Google de Clinic Sur: +46 %', sizeSlug: 'large', linkDestination: 'none' }), h(3, 'Clinic Sur · +46 % interacciones', A3), muted('Clínica dental en Murcia.')]),
			], '24px'),
			p('<a href="/tours-virtuales/#casos"><strong>Ver los casos completos →</strong></a>', { align: 'center' }),
		]),
		section(C.dark2, [
			...sectionHead('Proceso', 'Cómo trabajamos tu SEO local'),
			...steps([
				['Auditoría', 'Revisamos tu ficha, tu web, tus reseñas y a tus competidores en el mapa.'],
				['Captura inicial', 'Guardamos tus estadísticas actuales como punto de partida.'],
				['Optimización', 'Ficha, fotos, tour 360°, fichas duplicadas, PIN y web.'],
				['Revisión a 30 días', 'Medimos juntos el avance y ajustamos lo necesario.'],
			]),
		]),
		section(C.dark, [
			columns([
				[L.eyebrow('Zona de trabajo', 'left'), h(2, 'Valencia, l’Horta Nord y l’Horta Sud'), muted('Nos movemos a diario por Valencia y l’Horta Nord, y tenemos oficina en Torrent. Conocemos cómo buscan los clientes de cada municipio y quién es tu competencia en el mapa.'),
					p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-horta-nord/"><strong>Webs y SEO en l’Horta Nord →</strong></a>'), p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-torrent/"><strong>Webs y SEO en Torrent y l’Horta Sud →</strong></a>')],
				[img(1134, M.id1134.large, 'Tour virtual 360 en Google Maps de un negocio local', '16/10')],
			], '40px'),
		]),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre SEO local'), ...faq(FAQ_SEO)]),
		section(C.dark, [
			...sectionHead('Servicios relacionados', 'Refuerza tu presencia local'),
			columns([
				card([h(3, 'Tours virtuales 360°', A3), muted('El contenido que más diferencia tu ficha de Google.'), link('Ver tours virtuales', '/tours-virtuales/')]),
				card([h(3, 'Diseño web', A3), muted('Una web que confirma a Google y a tus clientes que eres la mejor opción.'), link('Ver diseño web', BASE)]),
				card([h(3, 'Fotografía de producto', A3), muted('Fotos que hacen que tu ficha destaque entre la competencia.'), link('Ver fotografía', '/marketing-digital/fotografia-producto-valencia/')]),
			]),
		]),
		ctaBand('¿Revisamos tu ficha de Google?', 'Te decimos qué está frenando tu negocio en Google Maps y cómo mejorarlo, sin compromiso.', [['Revisar mi ficha', CONTACT], ['603 603 668', TEL]]),
	],
};

const PAGES = [disenoWeb, restaurantes, clinicas, hoteles, gimnasios, tienda, autonomos, torrent, hortaNord, fotografia, seoLocal];
const pages = PAGES.map((pg) => ({ ...pg, content: L.fillBehance(render(pg.blocks)) + '\n\n' + faqSchema(pg.faq) + '\n\n' + serviceSchema(pg.schema[0], pg.schema[1], pg.slug === 'diseno-web-valencia' ? BASE : pg.slug === 'fotografia-producto-valencia' ? '/marketing-digital/fotografia-producto-valencia/' : pg.slug === 'seo-local-valencia' ? '/marketing-digital/seo-local-valencia/' : BASE + pg.slug + '/'), blocks: undefined, faq: undefined, schema: undefined }));
require('fs').writeFileSync(__dirname + '/marketing.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, pg.seo.title.length, pg.seo.desc.length));
