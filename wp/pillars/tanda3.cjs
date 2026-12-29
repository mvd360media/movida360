// Tanda 3 de la reescritura de textos de venta: pilar de marketing y sus subpáginas.
// Genera tanda3.json. No publica: se sube como borrador nuevo para revisión.
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, hero, stats, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');

const U = 'https://movida360.eu/wp-content/uploads/2024/11/';
const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const GMAPS = 'https://maps.app.goo.gl/KTytr5zKppbqfeEM7';
const A3 = { style: { typography: { fontSize: '1.35rem' } } };
const FICHA = ['Revisar mi ficha de Google', CONTACT, true];
const m = (k) => M[k];
const mock = (k, alt, caption) => B('core/image', { id: m(k).id, url: m(k).large, alt, caption, sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '14px' } } });
const im = (k, alt) => B('core/image', { id: M[k].id, url: M[k].large, alt, sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } });
const list = (items) => B('core/list', {}, items.map((t) => B('core/list-item', { content: t })));
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }) + '</script>\n<!-- /wp:html -->';
const serviceSchema = (name, desc, url, type = 'Diseño de páginas web') => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({
	'@context': 'https://schema.org', '@type': 'Service', name, description: desc, serviceType: type, url: 'https://movida360.eu' + url,
	areaServed: [{ '@type': 'City', name: 'Valencia' }, { '@type': 'Country', name: 'España' }],
	provider: { '@type': 'LocalBusiness', name: 'Movida 360', url: 'https://movida360.eu/', telephone: '+34603603668', email: 'info@movida360.eu',
		address: { '@type': 'PostalAddress', streetAddress: 'Carrer del Camp de Morvedre, 22', postalCode: '46900', addressLocality: 'Torrent', addressRegion: 'Valencia', addressCountry: 'ES' } },
}) + '</script>\n<!-- /wp:html -->';

/* Reseñas reales de Google: texto literal, sin corregir, nombre tal como aparece */
const R = {
	jose: ['Jose', 'Hicieron la página web de mi empresa y quedó bellísima y funcional. Siempre atentos en todo'],
	arelis: ['Arelis Álvarez', 'Me han ayudado con mi presencia digital, desde Google hasta las redes sociales.'],
	juan: ['Juan Antonio Melgar Jara', 'Gracias por vuestra profesionalidad. Recomendados 100% para manejo de redes sociales'],
	isamar: ['Isamar Alegría', 'Excelente servicio, posicionaron mi negocio en Google y realizaron un tour virtual 360 dentro de las instalaciones que luego coloqué en mi página web. Me encantó el resultado.'],
	paco: ['Paco Paco', 'Han creado un agente para mi negocio que mide la rentabilidad de mis productos en la carta de mi restaurante. Espectacular'],
};
const review = (k) => { const [name, text] = R[k]; return card([
	p('★★★★★', { textColor: C.magenta, style: { typography: { fontSize: '20px', letterSpacing: '3px' } } }),
	p('«' + text + '»', { style: { typography: { fontSize: '1.05rem', lineHeight: '1.6' } } }),
	p('<strong>' + name + '</strong> · <a href="' + GMAPS + '" target="_blank" rel="noreferrer noopener">Reseña en Google</a>'),
]); };
const reviewsLink = () => p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Leer todas las reseñas en Google →</strong></a>`, { align: 'center' });
const testimonials = (keys, title, bg = C.dark) => section(bg, [
	...sectionHead('Lo que dicen en Google', title, '5,0 estrellas en Google.'),
	...grid(keys.map(review), keys.length >= 3 ? 3 : 2),
	reviewsLink(),
]);
const testimonial1 = (k, title, text, bg = C.dark) => section(bg, [
	columns([
		[L.eyebrow('Lo que dicen en Google', 'left'), h(2, title), muted(text), p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Leer todas las reseñas en Google →</strong></a>`)],
		[review(k)],
	], '40px'),
]);
const contrast = ([eb, title, problem, us], media, bg = C.dark) => section(bg, [
	columns([
		[L.eyebrow(eb, 'left'), h(2, title), muted(problem), muted(us)],
		[media],
	], '40px'),
]);
const moments = (items, bg = C.dark2) => section(bg, [
	...sectionHead('Cuándo tiene sentido', 'Normalmente nos llamas en uno de estos momentos'),
	...grid(items.map(([t, d]) => card([h(3, t, A3), muted(d)])), 3),
]);

/* ------------------------------------------------------------ DISEÑO WEB: comunes */
const BASE = '/marketing-digital/diseno-web-valencia/';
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
		[h(3, 'No pagas hasta que la ves publicada', { textAlign: 'center' }), p('Primero la diseñamos y la publicamos con tu dominio. Después pagas. Sin señal ni anticipo.', { align: 'center' })],
		[h(3, 'Dominio de regalo', { textAlign: 'center' }), p('Tu dominio va incluido con el diseño. Solo pagas el hosting.', { align: 'center' })],
		[h(3, 'Fotos hechas en tu negocio', { textAlign: 'center' }), p('Normalmente hacemos nosotros las fotos y los vídeos de tu web, no imágenes de banco.', { align: 'center' })],
	], '24px'),
], { pad: '50px' });
const included = () => section(C.dark2, [
	columns([
		[L.eyebrow('Incluido en todas', 'left'), h(2, 'Lo que tienen todas nuestras webs'), muted('Pensadas para lo que hace tu cliente: entrar desde el móvil, encontrar lo que busca y llamarte, reservar o pedir cita sin dar vueltas.')],
		[list(['Diseño hecho para tu negocio, no una plantilla, y pensado primero para el móvil', 'Carga rápida', 'Estructura SEO: encabezados, títulos, descripciones y URLs', 'Botones de llamada y WhatsApp, formularios y mapa', 'Conexión con Google Search Console, analítica y tu ficha de Google', 'WordPress fácil de editar, con formación incluida'])],
	], '40px'),
]);
const processSec = () => section(C.dark, [
	...sectionHead('Proceso', 'Cómo hacemos tu web'),
	...steps([
		['Briefing', 'Conocemos tu negocio, tus clientes y a tu competencia en Google.'],
		['Fotos y diseño', 'Hacemos las fotos en tu negocio y te enseñamos el diseño para ajustarlo contigo.'],
		['Publicación', 'Construimos, optimizamos y publicamos tu web con tu dominio.'],
		['Pago y formación', 'Pagas cuando la ves publicada y te enseñamos a cambiar textos y fotos tú.'],
	]),
]);
const NICHES = [
	['Restaurantes y hostelería', 'paginas-web-restaurantes'], ['Clínicas y centros médicos', 'paginas-web-clinicas'], ['Hoteles y alojamientos', 'paginas-web-hoteles'],
	['Gimnasios y centros deportivos', 'paginas-web-gimnasios'], ['Tiendas online', 'tienda-online'], ['Autónomos y pymes', 'paginas-web-autonomos-pymes'],
];
const nicheLinks = (exclude) => section(C.dark2, [
	...sectionHead('Por sector', 'Webs para cada tipo de negocio', 'Un restaurante necesita la carta y las reservas a mano; una clínica, que se vea al equipo. Así lo resolvemos en cada sector.'),
	...grid(NICHES.filter(([, s]) => s !== exclude).map(([t, s]) => card([h(3, t, A3), link('Ver webs para ' + t.toLowerCase(), BASE + s + '/')])), 3),
	p(`<a href="${BASE}"><strong>Ver todo nuestro servicio de diseño web en Valencia →</strong></a>`, { align: 'center' }),
	p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-horta-nord/"><strong>Diseño web en l’Horta Nord →</strong></a> · <a href="/marketing-digital/diseno-web-valencia/diseno-web-torrent/"><strong>Diseño web en Torrent y l’Horta Sud →</strong></a>', { align: 'center' }),
]);
const COMMON_FAQ = [
	['¿Cuándo se paga la web?', 'Cuando ya está publicada y la has visto funcionando. Sin señal ni anticipo: ¿por qué ibas a pagar algo que todavía no has visto?'],
	['¿El dominio está incluido?', 'Sí, te regalamos el dominio con el diseño de tu web. Solo pagas el hosting.'],
	['¿Hacéis vosotros las fotos y los vídeos?', 'Sí, normalmente la fotografía y el vídeo de las webs los hacemos nosotros en tu negocio, salvo que prefieras usar tu propio material.'],
	['No tengo tiempo para preparar textos ni fotos, ¿es un problema?', '¿Y quién ha dicho que los tengas que preparar tú? Con una conversación sobre tu negocio nos basta: escribimos los textos, hacemos las fotos en tu negocio el día que mejor te venga y te enseñamos la web antes de publicarla.'],
];
const webReview = () => testimonial1('jose', 'Lo que dicen de nuestras webs', '5,0 estrellas en Google. Esta es la reseña de un cliente al que le hicimos la web de su empresa.');

/* ------------------------------------------------------------ DISEÑO WEB VALENCIA (principal) */
const FAQ_WEB = [
	['¿Cuánto cuesta una página web en Valencia?', 'Depende del tipo de web (sencilla, corporativa o tienda online), del número de páginas y de las funcionalidades. Te preparamos un presupuesto cerrado y sin compromiso, y solo pagas cuando ves tu web publicada.'],
	...COMMON_FAQ,
	['¿Tenéis webs de muestra para ver el resultado?', 'Sí: en <a href="#portfolio">nuestro portfolio</a> puedes entrar en webs reales de restaurantes, clínicas, hoteles y gimnasios que hemos hecho. ¿Hay alguna de tu sector que te guste? Dínoslo y partimos de ahí.'],
	['¿Qué tipo de negocios pueden tener una web con vosotros?', 'Cualquiera: hemos hecho webs para restaurantes, clínicas, hoteles, gimnasios, profesionales y comercios, y adaptamos cada proyecto a lo que necesita tu sector.'],
	['¿Cuánto se tarda en hacer una página web?', 'Depende del alcance y de la sesión de fotos. Al empezar te damos un calendario con cada fase para que sepas cuándo estará lista.'],
	['¿Con qué tecnología hacéis las webs?', 'Trabajamos con WordPress y, para tiendas online, con WooCommerce: plataformas estables, rápidas si se optimizan bien y fáciles de editar.'],
	['¿Podré editar mi web yo mismo?', 'Sí. Te entregamos la web lista para que puedas cambiar textos, fotos o productos, y te enseñamos a hacerlo.'],
	['¿La web incluye SEO?', 'Sí. Todas nuestras webs salen con estructura SEO, títulos y descripciones optimizados, velocidad cuidada y conexión con Google Search Console y tu Perfil de Empresa de Google.'],
	['¿Podéis rediseñar mi web actual?', 'Sí. Analizamos tu web, conservamos lo que ya posiciona en Google y lo redirigimos correctamente para no perder visitas.'],
];
const disenoWeb = {
	slug: 'diseno-web-valencia', target: 1751, url: BASE,
	seo: { title: 'Diseño Web en Valencia | Pagas al Ver tu Web Publicada', desc: '¿Tu web no se ve bien en el móvil o ya ni la enseñas? Diseño web en Valencia con fotos hechas en tu negocio y dominio de regalo. Pagas al verla publicada.', kw: 'diseño web Valencia' },
	faq: FAQ_WEB, schema: ['Diseño web en Valencia', 'Diseño de páginas web y tiendas online para todo tipo de negocios en Valencia.'],
	blocks: [
		L.splitHero({
			media: B('core/video', { id: m('diseno-web-valencia-portfolio-portatil.mp4').id, src: m('diseno-web-valencia-portfolio-portatil.mp4').url, poster: m('diseno-web-valencia-portfolio-portatil-poster.webp').url, autoplay: true, loop: true, muted: true, playsInline: true, controls: false, preload: 'auto' }),
			eyebrowText: 'Marketing digital · Empresa de diseño web',
			h1: 'Diseño web en Valencia para que quien te busca en el móvil te elija a ti',
			intro: 'Un cliente te encuentra en Google, entra en tu web desde el móvil y ve una página lenta, con fotos de hace años y un teléfono que no se puede pulsar. Se va al siguiente. Hacemos tu web con fotos tomadas en tu negocio, te regalamos el dominio y no pagas hasta que la ves publicada.',
			ctas: [['Pedir presupuesto', CONTACT], FICHA],
		}),
		usp(),
		section(C.dark2, [
			...sectionHead('Portfolio', 'Webs que hemos hecho', 'Restaurantes, clínicas, hoteles, gimnasios… Entra en cualquiera: son proyectos reales publicados.'),
			...projGrid(['torreta', 'belice', 'tarantin', 'ricart']),
			B('core/spacer', { height: '24px' }),
			...projGrid(['limbo', 'virina', 'atalanta']),
			B('core/spacer', { height: '24px' }),
			...projGrid(['sleepn', 'citygarden', 'urbansix', 'insieme']),
			muted('Y más proyectos para comercios, profesionales y empresas de todo tipo.', { align: 'center' }),
		], { anchor: 'portfolio' }),
		moments([
			['Abres o reformas tu negocio', 'Tienes local nuevo, carta nueva o servicios nuevos, y la web sigue contando lo de antes (o no existe).'],
			['Te da apuro dar la dirección de tu web', 'No se ve bien en el móvil, tarda en cargar o no la puedes cambiar sin llamar a alguien.'],
			['Tu competencia sale en Google y tú no', 'Buscas tu servicio en tu zona y aparecen otros con web y ficha trabajadas.'],
		]),
		contrast(['Te dirán que con Instagram ya no hace falta web', 'Instagram es de Meta. Tu web es tuya', 'El problema es que cuando alguien busca en Google «restaurante en Torrent» o «clínica dental en Valencia», casi nunca le sale un perfil de Instagram: le salen webs y fichas de Google. Y si Meta cambia las reglas o te cierra la cuenta, pierdes el escaparate.', 'Nosotros te hacemos una web que Google lee, con tu dominio y que puedes editar tú, y la conectamos con tus redes y tu ficha para que todo sume.'],
		img(1134, M.id1134.large, 'Web con tour virtual 360 integrado hecha por Movida 360', '16/10')),
		section(C.dark2, [
			...sectionHead('Tipos de web', '¿Qué web necesita tu negocio?'),
			columns([
				[h(3, 'Web sencilla', A3), muted('Una página para autónomos, hostelería y comercios: quién eres, qué ofreces, dónde estás y cómo contactarte por WhatsApp o teléfono.'), link('Webs para autónomos y pymes', BASE + 'paginas-web-autonomos-pymes/')],
				[h(3, 'Web corporativa', A3), muted('Varias páginas, una por servicio, con formularios de cita o presupuesto y blog para posicionar en Google por cada servicio y zona.'), link('Webs para clínicas', BASE + 'paginas-web-clinicas/')],
				[h(3, 'Tienda online', A3), muted('Catálogo, carrito, pagos y envíos para vender también cuando tu tienda está cerrada, con una gestión sencilla de pedidos y stock.'), link('Diseño de tiendas online', BASE + 'tienda-online/')],
			], '40px'),
		]),
		included(),
		webReview(),
		nicheLinks(''),
		section(C.dark2, [
			columns([
				[img(1134, M.id1134.large, 'Tour virtual 360 interactivo integrado en una web', '16/10')],
				[L.eyebrow('Todo en el mismo sitio', 'left'), h(2, 'Tu web, tu ficha de Google y tu tour 360°, en un solo equipo'),
					muted('Sin coordinar a tres proveedores: somos fotógrafos Google Street View Trusted, integramos en tu web un tour virtual 360° de tu negocio, optimizamos tu ficha de Google y hacemos las fotos.'),
					link('Ver tours virtuales 360°', '/tours-virtuales/'), link('Ver SEO local', '/marketing-digital/seo-local-valencia/')],
			], '40px'),
		]),
		processSec(),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre diseño web en Valencia'), ...faq(FAQ_WEB)]),
		ctaBand('¿Tu negocio será el próximo?', 'Cuéntanos tu proyecto: te preparamos una propuesta sin compromiso y solo pagas al ver tu web publicada.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ PÁGINAS POR SECTOR */
const niche = (o) => ({
	slug: o.slug, target: o.target, url: BASE + o.slug + '/', faq: [...o.faq, ...COMMON_FAQ], schema: [o.title, o.desc],
	seo: { title: o.seoTitle, desc: o.desc, kw: o.kw },
	blocks: [
		L.splitHero({ media: mock(`web-${o.projects[0]}.webp`, `Web de ${PROJ[o.projects[0]][0]} diseñada por Movida 360, vista en ordenador y móvil`), eyebrowText: 'Diseño web · ' + o.eyebrow, h1: o.h1, intro: o.intro,
			ctas: [['Pedir presupuesto', CONTACT], FICHA] }),
		usp(),
		section(C.dark2, [
			columns([
				[L.eyebrow('Lo que pasa hoy', 'left'), h(2, o.needsTitle), ...o.needs.map((t) => muted(t))],
				[L.eyebrow('Qué incluye', 'left'), h(3, 'Lo que lleva tu web', A3), list(o.features)],
			], '40px'),
		]),
		section(C.dark, [...sectionHead('Portfolio', o.portfolioTitle, 'Proyectos reales que hemos diseñado. Entra y pruébalos desde el móvil.'), ...projGrid(o.projects)]),
		...(o.extra || []),
		webReview(),
		processSec(),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', o.faqTitle), ...faq([...o.faq, ...COMMON_FAQ])]),
		nicheLinks(o.slug),
		ctaBand(o.ctaTitle, 'Te preparamos una propuesta sin compromiso. Solo pagas cuando ves tu web publicada.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
});
const restaurantes = niche({
	slug: 'paginas-web-restaurantes', target: 1769, title: 'Diseño Web para Restaurantes', eyebrow: 'Restaurantes y hostelería', kw: 'diseño web para restaurantes',
	seoTitle: 'Diseño Web para Restaurantes en Valencia | Movida 360', desc: 'Diseño web para restaurantes en Valencia: la carta legible en el móvil, reservas sin comisiones y fotos de tus platos. Pagas al ver tu web publicada.',
	h1: 'Diseño web para restaurantes: la carta legible en el móvil y la reserva a un clic',
	intro: 'Viernes, nueve de la noche. Alguien busca dónde cenar, entra en tu web y le sale la carta en un PDF que tiene que ampliar con dos dedos. Se cansa y reserva en otro sitio. Hacemos webs de restaurante con la carta en texto, el botón de reservar a la vista y fotos de tus platos hechas por nosotros.',
	needsTitle: 'Tus clientes deciden dónde comer en segundos',
	needs: ['Antes de reservar, miran tus fotos, tu carta y tus reseñas en el móvil. Si tu web tarda en cargar o la carta es un PDF ilegible, se van al restaurante de al lado.', 'Diseñamos webs de restaurante pensadas para el móvil, con la carta en texto (que Google sí lee), reservas directas sin comisiones y fotos de tus platos hechas en tu cocina.'],
	features: ['Carta y menús que cambias tú', 'Botón de reserva, llamada y WhatsApp', 'Fotos de tus platos y del local', 'Mapa, horarios y reseñas de Google', 'SEO local para búsquedas como “restaurante cerca de mí”', 'Integración con tu tour virtual 360°'],
	extra: [section(C.dark2, [
		columns([
			[L.eyebrow('Fotografía gastronómica', 'left'), h(2, 'Fotos que hacen que el plato se pida'), muted('La foto es lo primero que mira un cliente antes de reservar. Hacemos nosotros las fotos de tus platos, tu local y tu equipo para tu web, tu carta y tus redes.'), link('Ver fotografía de producto y gastronómica', '/marketing-digital/fotografia-producto-valencia/')],
			[L.behance('186714821')],
		], '40px'),
	]), section(C.dark, [
		columns([
			[L.eyebrow('Inteligencia artificial para restaurantes', 'left'), h(2, '¿Sabes qué platos de tu carta te dejan dinero y cuáles no?'), muted('Estamos preparando EscandAI PRO, una inteligencia artificial que mide la rentabilidad de tu carta. Ya la usan algunos restaurantes clientes.'), link('Ver qué es EscandAI PRO', '/#ia-restaurantes')],
			[review('paco')],
		], '40px'),
	])],
	portfolioTitle: 'Webs de restaurantes que hemos hecho', projects: ['torreta', 'tarantin', 'limbo', 'insieme'], faqTitle: 'Dudas sobre webs para restaurantes', ctaTitle: '¿Quieres más reservas desde tu web?',
	faq: [['¿Puedo actualizar la carta yo mismo?', 'Sí, la carta y los menús se editan desde WordPress en minutos. ¿Para qué esperar a que otro te cambie un precio?'], ['¿Se pueden recibir reservas desde la web?', 'Sí, con un botón de reserva, un formulario o integrando la plataforma de reservas que ya uses.'], ['¿Hacéis las fotos de los platos?', 'Sí, hacemos fotografía gastronómica y del local en tu restaurante, para que en la web se vea tu cocina y no fotos de banco.']],
});
const clinicas = niche({
	slug: 'paginas-web-clinicas', target: 1770, title: 'Diseño Web para Clínicas', eyebrow: 'Clínicas y centros médicos', kw: 'diseño web para clínicas',
	seoTitle: 'Diseño Web para Clínicas y Médicos en Valencia | Movida 360', desc: 'Diseño web para clínicas dentales, estéticas y médicas en Valencia: tu equipo a la vista, cita online y una página por tratamiento. Pagas al verla.',
	h1: 'Diseño web para clínicas: que el paciente sepa quién le va a atender antes de pedir cita',
	intro: 'Un paciente busca un tratamiento en Valencia, encuentra tu clínica y entra en la web. No ve las caras del equipo ni cómo es la clínica, y el formulario de cita no funciona en el móvil. Llama a la siguiente. Hacemos webs de clínica con tu equipo y tus instalaciones a la vista y pedir cita en dos toques.',
	needsTitle: 'Un paciente elige a quien ya conoce un poco',
	needs: ['Antes de pedir cita, el paciente investiga: quién es el equipo, qué tratamientos ofreces, cómo es tu clínica y qué opinan otros pacientes.', 'Diseñamos webs médicas con una página por tratamiento para posicionar en Google, fotos reales de tu equipo e instalaciones y formularios de cita sencillos.'],
	features: ['Una página optimizada por tratamiento', 'Formulario de cita y botón de WhatsApp', 'Presentación del equipo médico', 'Fotos de instalaciones y equipo', 'Reseñas y casos de pacientes', 'Textos legales y de privacidad preparados'],
	portfolioTitle: 'Webs de clínicas que hemos hecho', projects: ['belice', 'ricart', 'virina'], faqTitle: 'Dudas sobre webs para clínicas', ctaTitle: '¿Quieres más pacientes desde Google?',
	faq: [['¿Podéis crear una página para cada tratamiento?', 'Sí, es clave para posicionar: cada tratamiento tiene su propia página optimizada para lo que buscan tus pacientes.'], ['¿La web permite pedir cita online?', 'Sí, con formulario de cita, botón de WhatsApp o integración con tu sistema de citas.'], ['¿Trabajáis con clínicas de fuera de Valencia?', 'Sí, trabajamos con clínicas de toda España, como Clínicas Belice, con centros en Valencia y Palma.']],
});
const hoteles = niche({
	slug: 'paginas-web-hoteles', target: 1771, title: 'Diseño Web para Hoteles', eyebrow: 'Hoteles y alojamientos', kw: 'diseño web para hoteles',
	seoTitle: 'Diseño Web para Hoteles y Alojamientos | Movida 360', desc: 'Diseño web para hoteles, B&B y apartamentos: que el huésped reserve en tu web y no en Booking, con fotos y tour 360°. Pagas al ver tu web publicada.',
	h1: 'Diseño web para hoteles: que el huésped reserve en tu web y no en Booking',
	intro: 'El huésped te encuentra en Booking, busca tu nombre en Google para ver más y llega a una web que no deja reservar o que enseña tres fotos oscuras. Vuelve a Booking, y la comisión la pagas tú. Hacemos webs de alojamiento con motor de reservas, fotos de tus habitaciones y un tour 360° para que reserve ahí mismo.',
	needsTitle: 'Cada reserva directa es una comisión que no pagas',
	needs: ['El huésped compara en Booking, Google y tu web. Si tu web le da más información y le pone fácil reservar, la reserva es tuya y sin comisiones.', 'Diseñamos webs de alojamiento con motor de reservas, fotos de habitaciones hechas por nosotros y un tour virtual 360° para que el huésped se vea allí.'],
	features: ['Integración con tu motor de reservas', 'Fotos de habitaciones y zonas comunes', 'Tour virtual 360° del alojamiento', 'Web en varios idiomas', 'SEO para búsquedas turísticas', 'Ficha de Google optimizada'],
	portfolioTitle: 'Webs de alojamientos que hemos hecho', projects: ['sleepn', 'citygarden'], faqTitle: 'Dudas sobre webs para hoteles', ctaTitle: '¿Quieres más reservas directas?',
	faq: [['¿Se puede integrar mi motor de reservas?', 'Sí, integramos el motor de reservas que ya uses para que el huésped reserve sin salir de tu web.'], ['¿Hacéis la web en varios idiomas?', 'Sí, preparamos la web en los idiomas que necesiten tus huéspedes.'], ['¿Incluye tour virtual 360°?', 'Podemos hacerlo: somos fotógrafos Google Street View Trusted y lo integramos en tu web y en Google Maps. <a href="/tours-virtuales/tour-virtual-hoteles/">Ver tours para hoteles</a>.']],
});
const gimnasios = niche({
	slug: 'paginas-web-gimnasios', target: 1772, title: 'Diseño Web para Gimnasios', eyebrow: 'Gimnasios y centros deportivos', kw: 'diseño web para gimnasios',
	seoTitle: 'Diseño Web para Gimnasios y Centros Deportivos | Movida 360', desc: 'Diseño web para gimnasios, boxes y centros deportivos: horarios claros, alta online y fotos de tus salas para que se apunten. Pagas al ver tu web publicada.',
	h1: 'Diseño web para gimnasios y centros deportivos: horarios claros y alta en un clic',
	intro: 'Alguien quiere apuntarse, entra en tu web y no encuentra el horario de las clases ni cómo darse de alta. Pregunta por Instagram, la respuesta llega al día siguiente y ya se ha apuntado en otro. Hacemos webs de gimnasio con tus salas a la vista, horarios claros y el alta a un clic.',
	needsTitle: 'El futuro socio quiere verse entrenando en tu centro',
	needs: ['Antes de apuntarse, compara instalaciones, horarios, actividades y cuotas. Si no encuentra la información rápido, se va a otro gimnasio.', 'Diseñamos webs deportivas con fotos y vídeos de tus salas, horarios claros, páginas por actividad y botones de alta y prueba gratuita.'],
	features: ['Páginas por actividad y servicio', 'Horarios y calendario de clases', 'Botón de alta online o prueba gratuita', 'Fotos, vídeos y tour 360° de las instalaciones', 'Varios centros en una misma web', 'SEO local por zona'],
	portfolioTitle: 'Webs de gimnasios y clubes que hemos hecho', projects: ['atalanta', 'urbansix'], faqTitle: 'Dudas sobre webs para gimnasios', ctaTitle: '¿Quieres más socios desde tu web?',
	faq: [['¿Se puede integrar el alta online?', 'Sí, conectamos la web con tu sistema de altas o creamos formularios de alta y prueba gratuita.'], ['¿Podemos mostrar varios centros?', 'Sí, como en la web de Atalanta, con sus 3 centros, actividades y servicios.'], ['¿Hacéis vídeos de las instalaciones?', 'Sí, y también tours virtuales 360° para que el futuro socio recorra tu centro desde el móvil. <a href="/tours-virtuales/tour-virtual-gimnasios/">Ver tours para gimnasios</a>.']],
});
const tienda = niche({
	slug: 'tienda-online', target: 1773, title: 'Diseño de Tiendas Online en Valencia', eyebrow: 'Tiendas online', kw: 'diseño tienda online Valencia',
	seoTitle: 'Diseño de Tiendas Online en Valencia | Movida 360', desc: 'Diseño de tienda online en Valencia con WooCommerce: catálogo, pagos, envíos y fotos de producto hechas por nosotros. Pagas al ver tu tienda publicada.',
	h1: 'Diseño de tiendas online en Valencia: que te compren también cuando la tienda está cerrada',
	intro: 'Un cliente quiere comprarte un domingo por la noche. Si no tienes tienda online, o la tienes con fotos oscuras y un pago que se queda colgado, compra en otra parte. Hacemos tiendas online rápidas y fáciles de gestionar, con fotos de producto hechas por nosotros.',
	needsTitle: 'Vender online es mucho más que subir productos',
	needs: ['Un cliente compra cuando no le quedan dudas: buenas fotos, descripciones claras, envíos sin sorpresas y un pago sin fricciones.', 'Creamos tiendas con WooCommerce optimizadas para móvil y para Google, con fotos de producto hechas por nosotros y todo listo para empezar a vender.'],
	features: ['Catálogo, fichas de producto y carrito', 'Pagos con tarjeta y otros métodos', 'Gestión de envíos, stock y pedidos', 'Fotografía de producto', 'SEO para categorías y productos', 'Correos automáticos de pedido'],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['atalanta', 'tarantin', 'belice'], faqTitle: 'Dudas sobre tiendas online', ctaTitle: '¿Empezamos a vender online?',
	faq: [['¿Con qué plataforma hacéis las tiendas online?', 'Con WooCommerce sobre WordPress: sin comisiones por venta de la plataforma y fácil de gestionar.'], ['¿Puedo gestionar los productos yo?', 'Sí, te enseñamos a añadir productos, cambiar precios y gestionar pedidos.'], ['¿Hacéis las fotos de los productos?', 'Sí, la fotografía de producto es una de nuestras especialidades. <a href="/marketing-digital/fotografia-producto-valencia/">Ver fotografía de producto</a>.']],
});
const autonomos = niche({
	slug: 'paginas-web-autonomos-pymes', target: 1774, title: 'Páginas Web para Autónomos y Pymes', eyebrow: 'Autónomos y pymes', kw: 'página web para autónomos',
	seoTitle: 'Páginas Web para Autónomos y Pymes en Valencia | Movida 360', desc: 'Página web para autónomos y pymes en Valencia: que quien te busca en Google te llame en un clic. Dominio de regalo y pagas al ver tu web publicada.',
	h1: 'Páginas web para autónomos y pymes: que quien te busca en Google te llame en un clic',
	intro: 'Un vecino necesita un fontanero, un abogado o una peluquería. Te busca en Google, no encuentra tu web y llama al primero que tiene un teléfono a la vista. Te hacemos una web clara, con tus servicios y tu teléfono a un clic. Nosotros nos encargamos de todo y tú pagas cuando la ves publicada.',
	needsTitle: 'Sin web, tus clientes encuentran a tu competencia',
	needs: ['Hoy casi todos buscan en Google antes de contratar a alguien. Una web clara, rápida y con tus datos de contacto a mano marca la diferencia.', 'Diseñamos webs para fontaneros, abogados, peluquerías, academias, tiendas de barrio y cualquier negocio que quiera más clientes, con SEO local para tu zona.'],
	features: ['Diseño hecho para tu negocio, no una plantilla', 'Botones de llamada y WhatsApp', 'Servicios, precios orientativos y zona de trabajo', 'Ficha de Google conectada', 'SEO local para tu ciudad', 'Dominio de regalo'],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['virina', 'tarantin', 'urbansix', 'insieme'], faqTitle: 'Dudas sobre webs para autónomos', ctaTitle: '¿Lista tu web?',
	faq: [['¿Necesito una web si ya tengo redes sociales?', '¿Qué pasa si mañana te cierran la cuenta? La web es tuya, aparece en Google cuando buscan tu servicio y da más seguridad a quien no te conoce. Las redes ayudan, pero no sustituyen a tu web.'], ['¿Qué necesito para empezar?', 'Una llamada para conocer tu negocio. Nosotros nos encargamos de los textos, las fotos y la publicación.'], ['¿Podéis hacer la web de cualquier tipo de negocio?', 'Sí, adaptamos el diseño y el contenido a tu sector, sea cual sea.']],
});
const torrent = niche({
	slug: 'diseno-web-torrent', target: 1775, title: 'Diseño Web en Torrent', eyebrow: 'Torrent, Valencia', kw: 'diseño web Torrent',
	seoTitle: 'Diseño Web en Torrent | Páginas Web para Negocios Locales', desc: 'Diseño web en Torrent (Valencia) para negocios locales: nos vemos en tu negocio, hacemos las fotos allí y te regalamos el dominio. Pagas al verla publicada.',
	h1: 'Diseño web en Torrent para negocios locales: nos sentamos contigo en tu negocio',
	intro: 'Somos de Torrent. Antes de diseñar nada, vamos a tu negocio, vemos cómo trabajas y hacemos allí las fotos. Diseñamos webs para los negocios de nuestra ciudad y de l’Horta Sud, con SEO local para que te encuentren tus vecinos.',
	needsTitle: 'Un equipo de diseño web a la vuelta de la esquina',
	needs: ['Estamos en Carrer del Camp de Morvedre, 22, en Torrent. Podemos reunirnos contigo, conocer tu negocio y hacer las fotos en persona.', 'Trabajamos con comercios, restaurantes, clínicas y profesionales de Torrent, Picanya, Paiporta, Alaquàs, Aldaia y el resto de l’Horta Sud.'],
	features: ['Reunión presencial en Torrent', 'Fotos de tu negocio hechas en persona', 'SEO local para Torrent y alrededores', 'Ficha de Google optimizada', 'Botones de llamada y WhatsApp', 'Dominio de regalo'],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['torreta', 'belice', 'tarantin', 'atalanta'], faqTitle: 'Dudas sobre diseño web en Torrent', ctaTitle: '¿Tienes un negocio en Torrent?',
	faq: [['¿Dónde estáis en Torrent?', 'En Carrer del Camp de Morvedre, 22, 46900 Torrent (Valencia).'], ['¿Trabajáis con negocios de pueblos cercanos?', 'Sí, en toda l’Horta Sud y el área metropolitana de Valencia, y también en el resto de España.'], ['¿Podemos reunirnos en persona?', 'Sí, nos reunimos contigo en tu negocio o en nuestra oficina.']],
});
const hortaNord = niche({
	slug: 'diseno-web-horta-nord', target: 1802, title: 'Diseño Web en l’Horta Nord', eyebrow: 'Horta Nord, Valencia', kw: 'diseño web Horta Nord',
	seoTitle: 'Diseño Web en l’Horta Nord | Alboraya, Burjassot, Moncada…', desc: 'Diseño web en l’Horta Nord para negocios de Alboraya, Burjassot, Godella, Moncada, Meliana, Puçol… Vamos a tu negocio y pagas al ver tu web publicada.',
	h1: 'Diseño web en l’Horta Nord para negocios de la comarca: vamos a tu negocio',
	intro: 'Un vecino de Alboraya o de Moncada busca en Google lo que ofreces y le salen tres negocios del pueblo de al lado. Trabajamos cada semana en l’Horta Nord: vamos a tu negocio, hacemos allí las fotos y creamos una web pensada para que te encuentren en tu municipio.',
	needsTitle: 'Tus clientes buscan en Google “cerca de mí”',
	needs: ['Cuando alguien de Alboraya, Burjassot o Moncada busca un restaurante, una clínica o un taller, Google le muestra los negocios de su zona que tienen una web clara y una ficha bien trabajada. Si no apareces, ese cliente se va a otro.', 'Es la zona donde más clientes tenemos: conocemos sus municipios y nos movemos por ellos a diario, así que podemos reunirnos contigo en tu negocio, hacer la sesión de fotos allí mismo y trabajar el SEO local de tu municipio.'],
	features: ['Visita y sesión de fotos en tu negocio', 'SEO local para tu municipio y la comarca', 'Ficha de Google optimizada', 'Botones de llamada, WhatsApp y cómo llegar', 'Web adaptada a móvil y rápida', 'Dominio de regalo y pago al ver tu web publicada'],
	extra: [section(C.dark2, [
		...sectionHead('Zona de trabajo', 'Municipios de l’Horta Nord donde trabajamos', 'Y también en Valencia ciudad y el resto del área metropolitana.'),
		p('Alboraya · Almàssera · Albalat dels Sorells · Alfara del Patriarca · Bonrepòs i Mirambell · Burjassot · Emperador · Foios · Godella · Massalfassar · Massamagrell · Meliana · Moncada · Museros · El Puig · La Pobla de Farnals · Puçol · Rafelbunyol · Rocafort · Tavernes Blanques · Vinalesa', { align: 'center', style: { typography: { fontSize: '1.1rem', lineHeight: '1.9' }, color: { text: '#e6ebf2' } } }),
	])],
	portfolioTitle: 'Algunas webs que hemos hecho', projects: ['limbo', 'belice', 'tarantin', 'urbansix'], faqTitle: 'Dudas sobre diseño web en l’Horta Nord', ctaTitle: '¿Tienes un negocio en l’Horta Nord?',
	faq: [['¿Venís a mi negocio en l’Horta Nord?', 'Sí. Nos movemos a diario por la comarca: nos reunimos contigo en tu negocio y hacemos allí la sesión de fotos.'], ['¿Podéis posicionar mi web en mi municipio?', 'Trabajamos el SEO local para que aparezcas cuando buscan tu servicio en tu municipio y alrededores, junto con tu ficha de Google. Nadie puede garantizarte un puesto concreto: Google decide. Lo que sí hacemos es medir contigo cómo cambia.'], ['¿Trabajáis también en Valencia ciudad?', 'Sí, en Valencia ciudad, l’Horta Nord, l’Horta Sud y el resto de España.']],
});

/* ------------------------------------------------------------ FOTOGRAFÍA DE PRODUCTO */
const FAQ_FOTO = [
	['¿Cuánto cuesta una sesión de fotografía de producto en Valencia?', 'Depende del número de productos o platos, del nivel de producción (sencillo o elaborado) y de dónde se haga la sesión. Te preparamos un presupuesto cerrado y sin compromiso.'],
	['¿Dónde se hace la sesión?', 'Normalmente en tu negocio: nos desplazamos con el equipo de iluminación por Valencia, l’Horta Nord, l’Horta Sud y alrededores.'],
	['¿Qué diferencia hay entre una sesión sencilla y una elaborada?', 'La sencilla busca fotos limpias y homogéneas para tu tienda online, tu carta o tus redes. La elaborada incluye estilismo, ambientación y dirección de arte para campañas, lanzamientos o una imagen de marca premium.'],
	['¿Para qué puedo usar las fotos?', 'Te las entregamos editadas y optimizadas para tu web, tu tienda online, tus redes sociales, tu ficha de Google y las plataformas de delivery.'],
	['¿Hacéis también vídeo?', 'Sí, grabamos vídeos cortos de producto y de tus platos para redes sociales y para tu web.'],
	['¿Hacéis fotos para restaurantes y cartas?', 'Sí, la fotografía gastronómica es una de nuestras especialidades: platos, bebidas, local y equipo.'],
	['¿No me vale con hacerlas yo con el móvil?', '¿Las harías con la misma luz y el mismo fondo en todos los productos? Para el día a día en redes, el móvil sirve. Para la carta, la web o la tienda, la diferencia está en la luz y en que todas las fotos vayan a juego.'],
];
const fotografia = {
	slug: 'fotografia-producto-valencia', target: 1803, url: '/marketing-digital/fotografia-producto-valencia/',
	seo: { title: 'Fotografía de Producto y Gastronómica en Valencia', desc: 'Fotografía de producto y gastronómica en Valencia para tu web, tienda online, carta y redes. Vamos a tu negocio con la iluminación.', kw: 'fotografía de producto Valencia' },
	faq: FAQ_FOTO, schema: ['Fotografía de producto y gastronómica en Valencia', 'Fotografía de producto, gastronómica y de bebidas para webs, tiendas online, cartas y redes sociales.', 'Fotografía de producto'],
	blocks: [
		L.splitHero({
			media: B('core/image', { id: 1133, url: M.id1133.large, alt: 'Fotografía gastronómica de platos realizada por Movida 360', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '14px' } } }),
			eyebrowText: 'Marketing digital · Fotografía',
			h1: 'Fotografía de producto y gastronómica en Valencia: fotos que hacen que se pida',
			intro: 'Subes a la carta o a la tienda la foto de un plato o un producto hecha con el móvil, bajo la luz del techo, y nadie lo pide. No es el producto: es la foto. Vamos a tu negocio con la iluminación y hacemos fotos para tu web, tu tienda online, tu carta y tus redes.',
			ctas: [['Pedir presupuesto', CONTACT], ['Ver ejemplos', '#ejemplos', true]],
		}),
		section(C.dark, [
			...sectionHead('Proyectos reales', 'Fotografía de producto que hemos hecho', 'Dos niveles de sesión según lo que quieres conseguir. Abre cada proyecto para ver todas las fotos.'),
			columns([
				card([h(3, 'Sesión sencilla', A3), muted('Fotos limpias, bien iluminadas y homogéneas para tu tienda online, tu catálogo, tu carta o el día a día en redes.'), L.behance('172905463'), muted('Ejemplo: fotografía de producto de bebidas.')]),
				card([h(3, 'Producción elaborada', A3), muted('Estilismo, ambientación y dirección de arte para campañas, lanzamientos y marcas que quieren una imagen premium.'), L.behance('94218387'), muted('Ejemplo: proyecto de fotografía gastronómica FOOD.')]),
			], '24px'),
	
			p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noopener"><strong>Ver todos nuestros proyectos de fotografía en Behance →</strong></a>', { align: 'center' }),
		], { anchor: 'ejemplos' }),
		contrast(['Te dirán que con el móvil de hoy basta', 'El problema no es la cámara, es la luz', 'Con el móvil, cada foto sale con una luz distinta, sombras duras y fondos que no pegan entre sí. En una carta o una tienda online eso se nota: parece que cada producto es de un sitio.', 'Nosotros llevamos la iluminación a tu negocio y hacemos todas las fotos con el mismo estilo, para que tu carta, tu web y tus redes vayan a juego.'],
		im('redes-sociales-fotografia-delorean-lounge-valencia.webp', 'Fotografía para redes sociales de Delorean Lounge en Valencia'), C.dark2),
		section(C.dark, [
			...sectionHead('Qué fotografiamos', 'Fotografía para cada necesidad'),
			...grid([
				card([h(3, 'Producto para tienda online', A3), muted('Fichas de producto con fotos que resuelven dudas antes de comprar: tamaño, textura, detalle.')]),
				card([h(3, 'Gastronomía y bebidas', A3), muted('Platos, cócteles y bebidas para cartas, webs de restaurante y delivery.')]),
				card([h(3, 'Espacios y equipo', A3), muted('Tu local y las personas que hay detrás, para que el cliente sepa a dónde va y quién le atiende.')]),
			], 3),
		]),
		section(C.dark2, [
			columns([
				[img(M['redes-sociales-fotografia-delorean-lounge-valencia.webp'].id, M['redes-sociales-fotografia-delorean-lounge-valencia.webp'].large, 'Fotografía para redes sociales de Delorean Lounge en Valencia', '3/2')],
				[L.eyebrow('Contenido para redes', 'left'), h(2, 'De la sesión a tus redes sociales'), muted('Las fotos y vídeos de cada sesión te dan contenido para semanas. Si lo necesitas, también nos encargamos de la gestión.'), link('Ver gestión de redes sociales', '/marketing-digital/redes-sociales-valencia/')],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Proceso', 'Cómo trabajamos'),
			...steps([
				['Briefing', 'Definimos qué fotos necesitas, para qué canales y con qué estilo.'],
				['Preproducción', 'Preparamos estilismo, ambientación y lista de tomas.'],
				['Sesión', 'Vamos a tu negocio con el equipo de iluminación, el día que menos te moleste.'],
				['Edición y entrega', 'Retocamos y te entregamos las fotos optimizadas para cada uso.'],
			]),
		]),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre fotografía de producto'), ...faq(FAQ_FOTO)]),
		section(C.dark, [
			...sectionHead('Más servicios', 'Saca el máximo partido a tus fotos'),
			columns([
				card([h(3, 'Diseño web para restaurantes', A3), muted('Tu carta y tus platos en una web que se lee bien en el móvil.'), link('Ver webs para restaurantes', BASE + 'paginas-web-restaurantes/')]),
				card([h(3, 'Tiendas online', A3), muted('Tus productos, bien fotografiados, vendiendo también de noche.'), link('Ver tiendas online', BASE + 'tienda-online/')]),
				card([h(3, 'Redes sociales', A3), muted('Contenido propio cada semana, sin tener que pensar qué subir.'), link('Ver redes sociales', '/marketing-digital/redes-sociales-valencia/')]),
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
	['¿Me garantizáis salir el primero en Google Maps?', 'No, y desconfía de quien te lo garantice: el orden lo decide Google. ¿Qué sí podemos hacer? Dejar tu ficha completa y sin errores, con fotos y reseñas reales, y enseñarte tus estadísticas antes y 30 días después.'],
	['¿Cuánto tarda en notarse el SEO local?', 'Las mejoras en la ficha suelen empezar a notarse en pocas semanas. Por eso guardamos una captura de tus estadísticas antes de empezar y las revisamos contigo entre 20 y 30 días después.'],
	['¿Cuánto cuesta el SEO local en Valencia?', 'Depende del estado de tu ficha, de tu competencia y de lo que haya que trabajar (fotos, tour 360°, web, fichas duplicadas). Te preparamos una propuesta cerrada tras revisar tu perfil, sin compromiso.'],
	['¿Necesito una página web para aparecer en Google Maps?', 'No es obligatorio, pero ayuda mucho: una web con tu información, tus servicios y tu zona refuerza tu relevancia y da más seguridad a quien te encuentra.'],
	['Tengo fichas duplicadas o el PIN de mi negocio mal ubicado, ¿podéis solucionarlo?', 'Sí. Gestionamos la eliminación de fichas duplicadas o falsas que dividen tus búsquedas y corregimos la ubicación del PIN y las indicaciones para que los clientes lleguen sin perderse.'],
	['¿Compráis reseñas?', 'No. Las reseñas falsas van contra las normas de Google y pueden hacer que suspendan tu ficha. Te ayudamos a conseguir reseñas reales, por ejemplo con nuestras tarjetas NFC de reseñas.'],
	['¿En qué zonas trabajáis?', 'En Valencia ciudad, l’Horta Nord, l’Horta Sud y el resto de España.'],
];
const seoLocal = {
	slug: 'seo-local-valencia', target: 1821, url: '/marketing-digital/seo-local-valencia/',
	seo: { title: 'SEO Local en Valencia | Aparece en Google Maps', desc: '¿El pin de tu negocio está mal, tienes fichas duplicadas o fotos viejas? SEO local en Valencia para aparecer en Google Maps, con revisión a 30 días.', kw: 'SEO local Valencia' },
	faq: FAQ_SEO, schema: ['SEO local en Valencia', 'Optimización del Perfil de Empresa de Google y posicionamiento local en Google Maps para negocios de Valencia.', 'SEO local'],
	blocks: [
		L.splitHero({
			media: B('core/image', { id: m('seo-local-valencia-resultados-google-maps.webp').id, url: m('seo-local-valencia-resultados-google-maps.webp').large, alt: 'Estadísticas reales del Perfil de Empresa de Google de clientes de Movida 360', sizeSlug: 'large', linkDestination: 'none' }),
			eyebrowText: 'Marketing digital · SEO local',
			h1: 'SEO local en Valencia para que te encuentren en Google Maps, y no al de al lado',
			intro: 'Cuando alguien busca lo que ofreces cerca de él, Google le enseña tres negocios en el mapa. Si tu pin está mal, tienes una ficha duplicada o las fotos son de hace años, no eres uno de ellos. Trabajamos tu ficha de Google y te lo demostramos con tus propias estadísticas.',
			ctas: [['Revisar mi ficha de Google', CONTACT], ['Pedir presupuesto', CONTACT, true]],
		}),
		moments([
			['El pin te manda a la calle de atrás', 'Los clientes llaman para preguntar cómo llegar, o directamente no llegan.'],
			['Tienes dos fichas de tu negocio', 'Una antigua, otra nueva, y las reseñas y las visitas se reparten entre las dos.'],
			['Te buscas y sale la competencia', 'Pones tu servicio y tu zona en Google y aparecen otros tres antes que tú.'],
		], C.dark),
		section(C.dark2, [
			columns([
				[L.eyebrow('Cómo funciona', 'left'), h(2, 'Lo que Google tiene en cuenta'), muted('Google decide qué negocios mostrar en el mapa por tres factores. La distancia no se puede cambiar; los otros dos, sí.')],
				[list(['<strong>Relevancia:</strong> que tu ficha, tus categorías, tus servicios y tu web respondan exactamente a lo que buscan tus clientes.', '<strong>Distancia:</strong> lo cerca que estás de quien busca. Por eso una ficha bien trabajada gana en su zona.', '<strong>Prominencia:</strong> reseñas, fotos, actividad y menciones que demuestran que tu negocio es conocido y fiable.'])],
			], '40px'),
		]),
		contrast(['Te dirán que te ponen el primero en Google', 'Nadie puede garantizarte el primer puesto', 'El problema es que el orden lo decide Google, y quien te promete el primer puesto suele cobrarte por algo que no controla.', 'Nosotros trabajamos lo que sí depende de ti: ficha completa, pin bien puesto, fotos y tour 360° actuales, reseñas reales y ninguna ficha duplicada. Y te enseñamos tus estadísticas antes y 30 días después.'],
		B('core/image', { id: m('seo-local-sa-calma-interacciones-google.webp').id, url: m('seo-local-sa-calma-interacciones-google.webp').large, alt: 'Interacciones del Perfil de Empresa de Google de Cafetería Sa Calma: +40,4 %', sizeSlug: 'large', linkDestination: 'none' })),
		section(C.dark2, [
			...sectionHead('Qué hacemos', 'Todo lo que trabajamos en tu SEO local'),
			...grid([
				card([h(3, 'Perfil de Empresa optimizado', A3), muted('Categorías, servicios, descripción, horarios, atributos y productos configurados a fondo.')]),
				card([h(3, 'Fotos y tour virtual 360°', A3), muted('Fotos actuales de tu negocio y tour 360° publicado como fotógrafos Google Street View Trusted.')]),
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
		testimonials(['isamar', 'arelis'], 'Negocios que ya trabajan su ficha con nosotros', C.dark2),
		section(C.dark, [
			...sectionHead('Proceso', 'Cómo trabajamos tu SEO local'),
			...steps([
				['Auditoría', 'Revisamos tu ficha, tu web, tus reseñas y a tus competidores en el mapa.'],
				['Captura inicial', 'Guardamos tus estadísticas actuales como punto de partida.'],
				['Optimización', 'Ficha, fotos, tour 360°, fichas duplicadas, PIN y web.'],
				['Revisión a 30 días', 'Medimos juntos el avance y ajustamos lo necesario.'],
			]),
		]),
		section(C.dark2, [
			columns([
				[L.eyebrow('Zona de trabajo', 'left'), h(2, 'Valencia, l’Horta Nord y l’Horta Sud'), muted('Nos movemos a diario por Valencia y l’Horta Nord, y tenemos oficina en Torrent. Conocemos cómo buscan los clientes de cada municipio y quién es tu competencia en el mapa.'),
					p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-horta-nord/"><strong>Webs y SEO en l’Horta Nord →</strong></a>'), p('<a href="/marketing-digital/diseno-web-valencia/diseno-web-torrent/"><strong>Webs y SEO en Torrent y l’Horta Sud →</strong></a>')],
				[img(1134, M.id1134.large, 'Tour virtual 360 en Google Maps de un negocio local', '16/10')],
			], '40px'),
		]),
		section(C.dark, [...sectionHead('Preguntas frecuentes', 'Dudas sobre SEO local'), ...faq(FAQ_SEO)]),
		section(C.dark2, [
			...sectionHead('Servicios relacionados', 'Refuerza tu presencia local'),
			columns([
				card([h(3, 'Tours virtuales 360°', A3), muted('Que te vean por dentro desde tu ficha de Google. Desde 200 €, pago único.'), link('Ver tours virtuales', '/tours-virtuales/')]),
				card([h(3, 'Diseño web', A3), muted('Una web que confirma a Google y a tus clientes lo que dice tu ficha.'), link('Ver diseño web', BASE)]),
				card([h(3, 'Fotografía de producto', A3), muted('Fotos actuales que hacen que tu ficha no parezca abandonada.'), link('Ver fotografía', '/marketing-digital/fotografia-producto-valencia/')]),
			]),
		]),
		ctaBand('¿Revisamos tu ficha de Google?', 'Te decimos qué está frenando tu negocio en Google Maps y cómo mejorarlo, sin compromiso.', [['Revisar mi ficha', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ REDES SOCIALES */
const ig = (k, alt, handle, name) => card([
	B('core/image', { id: M[k].id, url: M[k].large, alt, sizeSlug: 'large', linkDestination: 'none' }),
	h(3, name, { style: { typography: { fontSize: '1.2rem' } } }),
	p(`<a href="https://www.instagram.com/${handle}/" target="_blank" rel="noopener"><strong>@${handle} →</strong></a>`),
]);
const FAQ_REDES = [
	['¿Qué hace un community manager?', 'Define la estrategia de tus redes, planifica el calendario, crea y publica el contenido, responde a tu comunidad y mide los resultados para mejorar cada mes.'],
	['¿Cuánto cuesta la gestión de redes sociales en Valencia?', 'Depende de cuántas redes gestionemos, de la frecuencia de publicación y de si incluye sesiones de fotografía y vídeo o campañas de publicidad. Te preparamos una propuesta cerrada y sin compromiso.'],
	['¿En qué redes sociales trabajáis?', 'Principalmente en Instagram y Facebook, y en las redes donde esté tu público, como TikTok o LinkedIn.'],
	['¿Hacéis vosotros las fotos y los vídeos?', 'Sí. Hacemos sesiones de fotografía y vídeo en tu negocio para que tus redes tengan contenido propio, no imágenes de banco.'],
	['¿Gestionáis también campañas de publicidad en Instagram y Facebook?', 'Sí, creamos y optimizamos campañas en Meta para conseguir más alcance, mensajes y clientes.'],
	['¿Cuándo se notan los resultados en redes sociales?', 'Las redes son un trabajo constante: en los primeros meses se ve la mejora en contenido y alcance, y los resultados en clientes llegan con la continuidad y, si se necesita, con publicidad.'],
	['Ya publico yo, ¿para qué necesito a alguien?', '¿Cuántas semanas seguidas has conseguido publicar sin saltarte ninguna? Si te sale bien, sigue. Si publicas cuando te acuerdas, nosotros te quitamos eso de encima: hacemos el contenido en tu negocio en una sesión y lo repartimos en el mes.'],
	['¿Cómo funciona el reel gratis?', 'Nos escribes, pensamos contigo la idea, venimos a tu negocio a grabarlo con cámara, lo editamos y lo publicamos en tu cuenta. Si te gusta cómo trabajamos, te preparamos una propuesta personalizada con estrategia de contenido. ¿Y si no te convence? No te comprometes a nada y el reel se queda publicado en tu perfil. Es uno por negocio, para negocios de Valencia y alrededores.'],
	['¿Por qué no publicáis las métricas de vuestros clientes?', 'Porque son suyas. ¿Te gustaría que una agencia enseñara tus números a cualquiera? Lo que sí hacemos es enviarte resultados de cuentas de tu sector cuando nos los pides.'],
	['¿Hacéis apertura de perfiles como servicio suelto?', 'Sí. Creamos y configuramos los perfiles de tu negocio en Instagram, Facebook, TikTok o LinkedIn, con las primeras publicaciones y las historias destacadas, para que empieces con todo bien puesto aunque después los gestiones tú.'],
	['¿Trabajáis en marca blanca para otras agencias?', 'Sí. Hacemos la gestión y el contenido de los clientes de tu agencia con tu marca, sin contacto directo con ellos salvo que tú lo quieras.'],
	['¿Trabajáis con negocios fuera de Valencia?', 'Sí. Estamos en Valencia y trabajamos con negocios de l’Horta Nord, l’Horta Sud y el resto de España.'],
];
const redes = {
	slug: 'redes-sociales-valencia', target: 58, url: '/marketing-digital/redes-sociales-valencia/',
	seo: { title: 'Gestión de Redes Sociales en Valencia | Agencia Social Media', desc: '¿Publicas cuando te acuerdas? Gestión de redes sociales en Valencia: community manager certificado por Meta y un reel gratis para ver cómo trabajamos.', kw: 'gestión de redes sociales Valencia' },
	faq: FAQ_REDES, schema: ['Gestión de redes sociales en Valencia', 'Community manager, creación de contenido, fotografía y vídeo, y campañas en Meta para negocios de Valencia.', 'Gestión de redes sociales'],
	blocks: [
		L.splitHero({
			media: im('gestion-redes-sociales-valencia-cuentas-instagram.webp', 'Cuentas de Instagram gestionadas por Movida 360'),
			eyebrowText: 'Agencia de redes sociales · Community manager en Valencia',
			h1: 'Gestión de redes sociales en Valencia: que tus redes no dependan de cuándo tienes un rato',
			intro: 'Once de la noche. Cierras, te acuerdas de que llevas dos semanas sin publicar y subes la primera foto que tienes en el móvil. Nosotros hacemos las fotos y los vídeos en tu negocio, planificamos el mes, publicamos y respondemos por ti. ¿Quieres verlo antes de hablar de precios? Te grabamos un reel gratis.',
			ctas: [['Quiero mi reel gratis', '#reel-gratis'], FICHA],
		}),
		section(C.magenta, [
			columns([
				[h(3, 'Contenido propio', { textAlign: 'center' }), p('Fotos y vídeos hechos en tu negocio, no imágenes de banco.', { align: 'center' })],
				[h(3, 'Certificación de Meta', { textAlign: 'center' }), p('Community manager con certificación oficial de Meta.', { align: 'center' })],
				[h(3, 'Resultados medidos', { textAlign: 'center' }), p('Revisamos las métricas contigo y ajustamos la estrategia.', { align: 'center' })],
			], '24px'),
		], { pad: '50px' }),
		section(C.dark, [
			columns([
				[L.eyebrow('Prueba antes de contratar', 'left'), h(2, 'Te grabamos un reel gratis, antes de hablar de precios'),
					muted('Es la forma más rápida de que veas cómo trabajamos sin firmar nada. Pensamos la idea contigo, venimos a tu negocio a grabarlo con cámara (no con un móvil), lo editamos y lo publicamos en tu cuenta.'),
					muted('Si te gusta, te preparamos una propuesta personalizada con estrategia de contenido para tus redes. Si no, no pasa nada: el reel ya está publicado en tu perfil.'),
					muted('Un reel gratis por negocio, para negocios de Valencia y alrededores.', { style: { typography: { fontSize: '14px' } } }),
					L.buttons([['Quiero mi reel gratis', CONTACT]])],
				[h(3, 'Qué incluye el reel gratis', A3), list(['La idea del reel, pensada para tu negocio', 'Grabación en tu local con cámara y luz', 'Edición con música, ritmo y textos', 'Publicación en tu cuenta de Instagram', 'Una propuesta de estrategia si quieres seguir', 'Uno por negocio, en Valencia y alrededores'])],
			], '40px'),
		], { anchor: 'reel-gratis' }),
		moments([
			['Publicas cuando te acuerdas', 'Hay semanas con tres publicaciones y meses sin ninguna, y se nota.'],
			['Siempre subes las mismas fotos', 'El mismo plato, el mismo ángulo, la misma luz. Nadie se para a mirarlas.'],
			['Abres, reformas o lanzas algo', 'Local nuevo, carta nueva, un servicio nuevo: es el momento de que se entere todo el mundo.'],
		], C.dark),
		section(C.dark2, [
			columns([
				[L.eyebrow('Agencia de redes sociales en Valencia', 'left'), h(2, 'Todo lo que hacemos por tus redes'), muted('Somos una agencia de social media pequeña: un community manager en Valencia que conoce tu negocio y una producción de fotos y vídeo propia, trabajando juntos. Sin intermediarios ni cuentas que pasan de mano en mano.')],
				[list(['Auditoría de tus redes y de tu competencia', 'Estrategia y línea gráfica de tu marca', 'Calendario editorial de publicaciones', 'Sesiones de fotografía y vídeo, incluidos reels', 'Publicación y gestión de la comunidad', 'Campañas de publicidad en Instagram y Facebook', 'Análisis de métricas y mejora continua'])],
			], '40px'),
		]),
		section(C.dark, [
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
		testimonials(['juan', 'arelis'], 'Negocios que ya nos dejan sus redes', C.dark2),
		section(C.magenta, [
			p('¿Quieres ver resultados de un negocio como el tuyo?', { align: 'center', textColor: C.white, style: { typography: { fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: '800', lineHeight: '1.25' } } }),
			p('Las métricas de nuestros clientes son suyas, por eso no las publicamos aquí. Pero tú sí puedes verlas: dinos a qué te dedicas y te enviamos resultados reales de cuentas de tu sector que gestionamos, antes de que decidas nada.', { align: 'center', textColor: C.white }),
			L.buttons([['Pedir resultados de mi sector', CONTACT]]),
		], { pad: '50px' }),
		section(C.dark, [
			...sectionHead('Servicios sueltos', 'No hace falta contratarlo todo', 'Si solo necesitas una parte, también la hacemos por separado.'),
			...grid([
				card([h(3, 'Apertura de perfiles en redes sociales', A3), muted('¿Todavía no tienes Instagram, Facebook o TikTok de tu negocio, o los tienes a medias? Te creamos y configuramos los perfiles (nombre, biografía, foto, enlaces, categoría y contacto) y te dejamos hechas las primeras publicaciones y las historias destacadas.'), link('Qué hay que configurar al abrir un perfil', '/apertura-perfiles-redes-sociales-negocio/')]),
				card([h(3, 'Community manager en marca blanca', A3), muted('¿Eres una agencia y te falta manos o producción? Trabajamos para tus clientes con tu marca: tu cliente habla contigo y nosotros hacemos el contenido y la gestión.'), link('Cómo trabajamos en marca blanca', '/community-manager-marca-blanca/')]),
				card([h(3, 'Publicidad en redes sociales', A3), muted('Campañas en Instagram y Facebook para conseguir mensajes, reservas o visitas a tu web, revisadas contigo.')]),
				card([h(3, 'Contenido suelto: reels y fotos', A3), muted('Una sesión en tu negocio para tener reels y fotos de tu marca y publicarlos tú.'), link('Ver fotografía de producto', '/marketing-digital/fotografia-producto-valencia/')]),
			], 2),
		]),
		contrast(['Te dirán que basta con publicar todos los días', 'Publicar más no es lo mismo que vender más', 'El problema es que publicar por publicar no trae clientes: si las fotos son las de siempre, nadie se para a mirarlas.', 'Nosotros hacemos en tu negocio fotos y vídeos que paran el scroll (platos, productos, tratamientos, equipo y ambiente), los repartimos en el mes y revisamos contigo qué publicaciones traen mensajes y reservas.'],
		im('redes-sociales-fotografia-delorean-lounge-valencia.webp', 'Fotografía para redes sociales de Delorean Lounge en Valencia')),
		section(C.dark2, [
			...sectionHead('Para quién', 'Redes sociales para cada tipo de negocio'),
			...grid([
				card([h(3, 'Restaurantes y bares', A3), muted('Platos, ambiente y eventos que dan ganas de reservar.')]),
				card([h(3, 'Clínicas y estética', A3), muted('Contenido que explica tratamientos y presenta al equipo antes de la primera cita.')]),
				card([h(3, 'Belleza y bienestar', A3), muted('Resultados, antes y después y un día a día que engancha.')]),
				card([h(3, 'Ocio y eventos', A3), muted('Planes, fiestas y experiencias que la gente quiere compartir.')]),
			], 2),
			p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noopener"><strong>Ver nuestro portafolio en Behance →</strong></a>', { align: 'center' }),
		]),
		section(C.dark, [
			...sectionHead('Proceso', 'Cómo trabajamos tus redes'),
			...steps([
				['Auditoría', 'Analizamos tus redes, tu público y a tu competencia.'],
				['Estrategia', 'Definimos objetivos, tono, línea gráfica y calendario.'],
				['Contenido', 'Hacemos las fotos y los vídeos en tu negocio y preparamos cada publicación.'],
				['Medición', 'Revisamos los resultados contigo y ajustamos la estrategia.'],
			]),
		]),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', 'Dudas sobre la gestión de redes sociales'), ...faq(FAQ_REDES)]),
		section(C.dark, [
			...sectionHead('Guías', 'Antes de contratar, lee esto', 'Respuestas a lo que más nos preguntan los negocios de Valencia sobre sus redes.'),
			...grid([
				card([h(3, '¿Cuánto cuesta un community manager en Valencia?', A3), link('Leer la guía', '/cuanto-cuesta-community-manager-valencia/')]),
				card([h(3, 'Cómo elegir agencia de redes sociales en Valencia', A3), link('Leer la guía', '/como-elegir-agencia-redes-sociales-valencia/')]),
				card([h(3, '¿Community manager freelance o agencia?', A3), link('Leer la guía', '/community-manager-freelance-o-agencia/')]),
			], 3),
			p('<a href="/blog/"><strong>Ver todas las guías del blog →</strong></a>', { align: 'center' }),
		]),
		section(C.dark, [
			...sectionHead('Más servicios', 'Completa tu presencia online'),
			columns([
				card([h(3, 'Diseño web', A3), muted('Una web a la que llevar a quien te descubre en redes.'), link('Ver diseño web', '/marketing-digital/diseno-web-valencia/')]),
				card([h(3, 'SEO local', A3), muted('Que también te encuentren en Google Maps.'), link('Ver SEO local', '/marketing-digital/seo-local-valencia/')]),
				card([h(3, 'Fotografía de producto', A3), muted('Sesiones sencillas o producciones elaboradas.'), link('Ver fotografía', '/marketing-digital/fotografia-producto-valencia/')]),
			]),
		]),
		ctaBand('¿Hablamos de tus redes?', 'Te proponemos una estrategia para tu negocio, sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ PILAR MARKETING DIGITAL */
const FAQ_MKT = [
	['¿Cuánto tarda en notarse el SEO local?', 'Las mejoras en la ficha de Google suelen notarse en pocas semanas; el posicionamiento orgánico de la web es un trabajo de meses. Guardamos tus estadísticas al empezar y te enseñamos la evolución desde el primer informe.'],
	['¿Trabajáis solo con negocios de Valencia?', 'Nuestra especialidad es el negocio local de Valencia y alrededores (Torrent, Paterna, Aldaia, Picassent, l’Horta Nord…), pero también trabajamos en remoto con empresas de toda España.'],
	['¿Puedo contratar solo la gestión de redes o solo la web?', 'Sí. Puedes empezar por un servicio concreto y ampliarlo cuando lo necesites. ¿Por dónde empezar? Normalmente por la ficha de Google: es lo primero que ve quien te busca.'],
	['¿Hay permanencia?', 'Te lo explicamos con detalle en el presupuesto, adaptado a los servicios que elijas. Pregúntanos sin compromiso.'],
	['¿Me garantizáis aparecer el primero en Google?', 'No. Nadie puede garantizarlo, porque el orden lo decide Google. Lo que sí hacemos es trabajar lo que depende de ti (ficha, fotos, reseñas, web) y enseñarte con tus propios datos cómo cambia.'],
	['¿Tenéis ejemplos de trabajos reales?', 'Sí: <a href="/marketing-digital/diseno-web-valencia/#portfolio">webs que hemos hecho</a>, <a href="/marketing-digital/redes-sociales-valencia/">redes que gestionamos</a> y <a href="/marketing-digital/seo-local-valencia/">resultados de fichas de Google</a> publicados con permiso de cada cliente.'],
];
const SVC = (t, d, cta, u) => card([h(3, t, A3), muted(d), ...(u ? [link(cta, u)] : [])]);
const marketing = {
	slug: 'marketing-digital', target: 1592, url: '/marketing-digital/',
	seo: { title: 'Marketing Digital en Valencia | SEO Local, Web y Redes', desc: '¿Tu ficha de Google tiene el pin mal o fotos de hace años? Marketing digital en Valencia: SEO local, web y redes para tu negocio. Pagas tu web al verla.', kw: 'marketing digital Valencia' },
	faq: FAQ_MKT, schema: ['Marketing digital en Valencia', 'SEO local, diseño web, redes sociales y fotografía para negocios locales de Valencia.', 'Marketing digital'],
	blocks: [
		hero({
			imgId: 1529, imgUrl: U + 'tirando-foto.webp',
			eyebrowText: 'Agencia de marketing digital · Valencia y toda España',
			h1: 'Marketing digital en Valencia para que quien te busca te encuentre a ti',
			intro: 'Tu cliente te busca en Google, mira tu ficha, entra en tu web y cotillea tus redes antes de llamarte. Si en alguno de esos pasos ve fotos viejas, un horario mal o una web que no carga, se va. Trabajamos los cuatro para que llegue hasta ti.',
			ctas: [['Pedir presupuesto', CONTACT], FICHA],
		}),
		stats([['5,0', 'estrellas en Google'], ['Desde 2020', 'Fotógrafos Street View Trusted'], ['Meta', 'Community manager certificado'], ['Al publicar', 'Pagas tu web cuando la ves']]),
		section(C.dark2, [
			...sectionHead('¿Qué te pasa hoy?', 'Empieza por lo que más te frena', 'Puedes contratar un servicio suelto o varios a la vez. Te decimos por dónde empezar.'),
			...grid([
				SVC('Tu ficha de Google tiene el pin mal o fotos viejas', 'SEO local: dejamos tu Perfil de Empresa completo y sin errores para que aparezcas en el mapa cuando buscan lo que vendes en tu zona.', 'Ver SEO local', '/marketing-digital/seo-local-valencia/'),
				SVC('Tu web no se ve bien en el móvil, o no tienes', 'Diseño web con fotos hechas en tu negocio y dominio de regalo. No pagas hasta que la ves publicada.', 'Ver diseño web', '/marketing-digital/diseno-web-valencia/'),
				SVC('Publicas en redes cuando te acuerdas', 'Gestión de redes con contenido propio: hacemos las fotos y los vídeos, publicamos y respondemos por ti.', 'Ver gestión de redes sociales', '/marketing-digital/redes-sociales-valencia/'),
				SVC('Haces campañas y no sabes qué te traen', 'Captación de leads: landing pages, formularios y campañas en Google y Meta que se miden en llamadas y contactos, no en «me gusta».'),
				SVC('Tus fotos no hacen justicia a lo que vendes', 'Fotografía de producto, gastronomía, espacios y equipo para tu web, tu ficha y tus redes.', 'Ver fotografía de producto', '/marketing-digital/fotografia-producto-valencia/'),
				SVC('Nadie sabe cómo es tu local por dentro', 'Tour virtual 360° en Google Maps. Desde 200 €, pago único cuando está publicado.', 'Ver tours virtuales', '/tours-virtuales/'),
			], 3),
		]),
		section(C.dark, [
			...sectionHead('Resultados reales', 'Lo que ha pasado en las fichas de algunos clientes', 'Datos de sus Perfiles de Empresa de Google, comparados con el mismo mes del año anterior. Publicados con su permiso.'),
			...grid([
				card([h(3, 'WAVEPOL · +30,6 % llamadas', A3), muted('Alquiler de barcos en la Marina de Valencia.')]),
				card([h(3, 'Sa Calma · +40,4 % interacciones', A3), muted('Cafetería en Valencia, con una ficha duplicada eliminada.')]),
				card([h(3, 'Clinic Sur · +46 % interacciones', A3), muted('Clínica dental en Murcia.')]),
			], 3),
			p('<a href="/tours-virtuales/#casos"><strong>Ver los casos completos →</strong></a>', { align: 'center' }),
		]),
		section(C.dark2, [
			...sectionHead('Por qué Movida 360', 'Marketing con los pies en tu barrio'),
			columns([
				[h(3, 'Conocemos el mercado local', A3), muted('Trabajamos desde Torrent para negocios de Valencia y su área metropolitana. Sabemos cómo busca tu cliente y qué competencia tienes cerca.')],
				[h(3, 'Un solo equipo, un solo teléfono', A3), muted('Web, Google, redes, fotografía y tours 360°: sin coordinar a cinco proveedores distintos ni repetir lo mismo a cada uno.')],
				[h(3, 'Resultados que se miden', A3), muted('Definimos objetivos claros (llamadas, formularios, reservas) y te enseñamos qué está funcionando y qué ajustamos.')],
			]),
		]),
		testimonials(['jose', 'arelis', 'juan'], 'Lo que dicen los negocios con los que trabajamos'),
		section(C.dark2, [
			...sectionHead('Método', 'Cómo trabajamos'),
			...steps([
				['Auditoría', 'Analizamos tu web, tu ficha de Google, tus redes y a tu competencia local.'],
				['Estrategia', 'Priorizamos las acciones con más impacto para tu negocio y tu presupuesto.'],
				['Ejecución', 'Ponemos en marcha la web, el SEO, el contenido y las campañas.'],
				['Medición', 'Informes claros y ajustes según los datos.'],
			]),
		]),
		section(C.dark, [
			...sectionHead('Campañas', 'Campañas y producción audiovisual', 'Además del día a día, dirigimos campañas completas: estrategia, identidad visual, producción y contenido.'),
			columns([
				card([h(3, 'Campaña audiovisual ECOGUÍA', A3), L.behance('110395865'), muted('Campaña “Pide lo que quieras”: concepto, piezas audiovisuales y gráficas para redes.')]),
				card([h(3, 'Dirección de marketing y producción', A3), L.behance('172908579'), muted('Dirección de marketing, producción ejecutiva y material audiovisual de campaña.')]),
			], '24px'),
			B('core/spacer', { height: '24px' }),
			columns([
				[B('core/image', { id: 1798, url: 'https://movida360.eu/wp-content/uploads/2026/12/campana-ecoguia-propuesta-diseno-instagram.webp', alt: 'Propuesta de diseño para Instagram de la campaña de ECOGUÍA', caption: 'ECOGUÍA: propuesta de diseño para Instagram.', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
				[B('core/image', { id: 1799, url: 'https://movida360.eu/wp-content/uploads/2026/12/campana-ecoguia-paleta-colores-marca.webp', alt: 'Paleta de colores por servicio de la marca ECOGUÍA', caption: 'ECOGUÍA: paleta de colores por servicio.', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
			], '24px'),
			p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noopener"><strong>Ver más proyectos en nuestro Behance →</strong></a>', { align: 'center' }),
		]),
		section(C.dark2, [
			columns([
				[L.eyebrow('Inteligencia artificial para restaurantes', 'left'), h(2, '¿Tienes un restaurante?'), muted('Estamos preparando EscandAI PRO, una inteligencia artificial que mide la rentabilidad de cada plato de tu carta.'), link('Ver qué es EscandAI PRO', '/#ia-restaurantes')],
				[h(3, 'También hacemos eventos', A3), muted('Videomatón 360°, espejo mágico, fotomatón y fotomosaico para bodas y eventos de empresa, siempre con uno o dos asistentes.'), link('Ver experiencias para eventos', '/eventos/')],
			], '40px'),
		]),
		section(C.dark, [...sectionHead('Preguntas frecuentes', 'Dudas habituales sobre marketing digital'), ...faq(FAQ_MKT)]),
		ctaBand('¿Hablamos de tu proyecto?', 'Cuéntanos qué te está frenando y te preparamos una propuesta sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

const PAGES = [marketing, disenoWeb, restaurantes, clinicas, hoteles, gimnasios, tienda, autonomos, torrent, hortaNord, fotografia, seoLocal, redes];
const pages = PAGES.map((pg) => ({
	slug: pg.slug, target: pg.target, seo: pg.seo,
	content: L.fillBehance(render(pg.blocks)) + '\n\n' + faqSchema(pg.faq) + '\n\n' + serviceSchema(pg.schema[0], pg.schema[1], pg.url, pg.schema[2]),
}));
require('fs').writeFileSync(__dirname + '/tanda3.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, pg.seo.title.length, pg.seo.desc.length, (pg.content.match(/%%/g) || []).length));
