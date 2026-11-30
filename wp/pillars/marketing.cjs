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
	p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-torrent/"><strong>Diseño web en Torrent →</strong></a>', { align: 'center' }),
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
		L.heroVideo({
			videoId: m('diseno-web-valencia-portfolio-movida360.mp4').id, videoUrl: m('diseno-web-valencia-portfolio-movida360.mp4').url,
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
		hero({ imgId: m(`web-${o.projects[0]}.webp`).id, imgUrl: m(`web-${o.projects[0]}.webp`).url, eyebrowText: 'Diseño web · ' + o.eyebrow, h1: o.h1, intro: o.intro,
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]] }),
		usp(),
		section(C.dark2, [
			columns([
				[L.eyebrow('El reto', 'left'), h(2, o.needsTitle), ...o.needs.map((t) => muted(t))],
				[L.eyebrow('Qué incluye', 'left'), h(3, 'Lo que lleva tu web', A3), list(o.features)],
			], '40px'),
		]),
		section(C.dark, [...sectionHead('Portfolio', o.portfolioTitle, 'Proyectos reales que hemos diseñado.'), ...projGrid(o.projects)]),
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

const PAGES = [disenoWeb, restaurantes, clinicas, hoteles, gimnasios, tienda, autonomos, torrent];
const pages = PAGES.map((pg) => ({ ...pg, content: render(pg.blocks) + '\n\n' + faqSchema(pg.faq) + '\n\n' + serviceSchema(pg.schema[0], pg.schema[1], pg.slug === 'diseno-web-valencia' ? BASE : BASE + pg.slug + '/'), blocks: undefined, faq: undefined, schema: undefined }));
require('fs').writeFileSync(__dirname + '/marketing.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, pg.seo.title.length, pg.seo.desc.length));
