// Tanda 1 de la reescritura de textos de venta: portada y pilar de tours.
// Genera tanda1.json. No publica: se sube como borrador nuevo para revisión.
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, hero, stats, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');
const EMBEDS = require('./streetview_embeds.json');

const U = 'https://movida360.eu/wp-content/uploads/2024/11/';
const U26 = 'https://movida360.eu/wp-content/uploads/2026/11/';
const T = (n) => U + n + '-1024x512.jpg';
const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const GMAPS = 'https://maps.app.goo.gl/KTytr5zKppbqfeEM7';
const A3 = { style: { typography: { fontSize: '1.4rem' } } };
const mm = (k) => M[k];
const photo = (f, alt, ratio = '4/3') => img(M[f].id, M[f].large, alt, ratio);

/* Reseñas reales de Google: texto literal, sin corregir, nombre tal como aparece */
const R = {
	dulce: ['Dulce y Cafetería', 'Hicieron los recorridos virtuales en cada una de nuestras sucursales las cuales pudimos colocar en nuestra página web. A nivel de posicionamiento hemos mejorado. Estamos muy contentos con el resultado.'],
	tonys: ["Tony's Beer Tavern", 'Muy profesionales en la elaboración del recorrido virtual de mi empresa. Coordinamos las tomas fotográficas y todo quedó excelente. Muy buena calidad y súper amable la fotógrafa al momento de resolver mis inquietudes.'],
	isamar: ['Isamar Alegría', 'Excelente servicio, posicionaron mi negocio en Google y realizaron un tour virtual 360 dentro de las instalaciones que luego coloqué en mi página web. Me encantó el resultado.'],
	jose: ['Jose', 'Hicieron la página web de mi empresa y quedó bellísima y funcional. Siempre atentos en todo'],
	arelis: ['Arelis Álvarez', 'Me han ayudado con mi presencia digital, desde Google hasta las redes sociales.'],
	paco: ['Paco Paco', 'Han creado un agente para mi negocio que mide la rentabilidad de mis productos en la carta de mi restaurante. Espectacular'],
	antonio: ['Antonio Vicente Sánchez Grau', 'Me activaron una inteligencia artificial para ver la rentabilidad de mi restaurante en tiempo real'],
};
const review = (k) => {
	const [name, text] = R[k];
	return card([
		p('★★★★★', { textColor: C.magenta, style: { typography: { fontSize: '20px', letterSpacing: '3px' } } }),
		p('«' + text + '»', { style: { typography: { fontSize: '1.05rem', lineHeight: '1.6' } } }),
		p('<strong>' + name + '</strong>', { style: { spacing: { margin: { top: '12px' } } } }),
		muted(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener">Reseña en Google</a>`, { style: { typography: { fontSize: '13px' } } }),
	]);
};
const reviewInner = (k) => { const [name, text] = R[k]; return [
	p('★★★★★', { textColor: C.magenta, style: { typography: { fontSize: '20px', letterSpacing: '3px' } } }),
	p('«' + text + '»', { style: { typography: { fontSize: '1.05rem', lineHeight: '1.6' } } }),
	p('<strong>' + name + '</strong> · <a href="' + GMAPS + '" target="_blank" rel="noreferrer noopener">Reseña en Google</a>'),
]; };
const reviewPair = (a, b) => card([...reviewInner(a), B('core/separator', { style: { color: { background: '#2f3e52' } } }), ...reviewInner(b)]);
const reviewsLink = p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Leer todas las reseñas en Google →</strong></a>`, { align: 'center' });

const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }) + '</script>\n<!-- /wp:html -->';

const bigLine = (text, sub) => section(C.magenta, [
	p(text, { align: 'center', textColor: C.white, style: { typography: { fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: '800', lineHeight: '1.25' } } }),
	p(sub, { align: 'center', textColor: C.white }),
], { pad: '36px' });

/* ================================================================ PORTADA */
const HOME_FAQ = [
	['¿Qué es Movida 360?', 'Una agencia de Valencia que ayuda a negocios locales a que les encuentren y les elijan en Google: tours virtuales 360° y Street View, ficha de Google, diseño web, redes sociales e inteligencia artificial para restaurantes. También alquilamos fotomatones y experiencias 360° para bodas y eventos, con servicio en toda España.'],
	['¿Qué servicios de marketing digital ofrecéis en Valencia?', 'SEO local y Perfil de Empresa de Google, diseño web (pagas cuando ves tu web publicada y el dominio va de regalo), gestión de redes sociales, fotografía de producto y campañas en Google y en Meta (Facebook e Instagram). Puedes empezar por uno solo.'],
	['¿Qué es un tour virtual 360° y para qué sirve?', 'Es un recorrido por dentro de tu negocio que tus clientes hacen desde Google Maps, tu web o tus redes. ¿Cuántas veces has mirado las fotos de un sitio antes de decidir si ibas? Tus clientes hacen lo mismo contigo.'],
	['¿Qué significa ser fotógrafo Google Street View Trusted?', 'Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares para publicar imágenes 360° en Google Maps. Formamos parte de él desde 2020.'],
	['¿Cómo puedo aparecer en los primeros resultados de Google Maps?', 'Nadie te puede garantizar el primer puesto: Google decide según lo que encaja tu ficha con la búsqueda, lo cerca que estás de quien busca y lo conocido que es tu negocio. Lo que sí depende de ti: ficha completa, fotos y 360° actuales, reseñas reales y ninguna ficha duplicada. ¿Cuántas de esas cuatro cumples hoy?'],
	['¿Tenéis algún proyecto de muestra para ver el resultado final?', 'Sí. Puedes recorrer <a href="/tours-virtuales/#tours-reales">tours reales publicados en Google Maps</a> y ver <a href="/marketing-digital/diseno-web-valencia/">webs que hemos hecho</a> para restaurantes, clínicas y hoteles. ¿Prefieres verlo en tu propio local? Te hacemos una prueba 360° allí mismo.'],
	['Ahora mismo no tengo tiempo, ¿lo dejamos para más adelante?', '¿Cuándo va a ser un buen mes de verdad? Mientras tanto, la gente que te busca sigue viendo lo que hay hoy en Google. Buscamos juntos el hueco que menos te moleste.'],
	['¿Con las fotos normales no basta?', 'Las fotos enseñan el rincón que tú eliges. ¿Qué es lo que tu cliente quiere ver y no le estás enseñando? Con un tour 360° se mueve por tu local a su aire antes de venir.'],
	['¿Qué es la IA para restaurantes de Movida 360?', 'Es EscandAI PRO, una herramienta de inteligencia artificial que estamos desarrollando para medir en tiempo real la rentabilidad de cada plato de la carta. Ya la prueban restaurantes en fase de prueba. Si quieres saber cuándo se lanza, <a href="/contacto/">escríbenos</a>.'],
	['¿Qué experiencias alquiláis para bodas y eventos?', 'Videomatón 360°, espejo mágico, fotomatón Ibiza, fotomatón low cost, el pack espejo mágico + videomatón y fotomosaico. Todas se personalizan con vuestro diseño y siempre van con asistentes de nuestro equipo.'],
	['¿Trabajáis fuera de Valencia?', 'Sí. Estamos en Valencia y damos servicio en toda España; también hemos trabajado en Andorra.'],
	['¿Puedo contratar varios servicios a la vez?', 'Sí. Muchos clientes combinan tour virtual, ficha de Google y redes sociales. Otros empiezan por uno y añaden el resto cuando ven resultados.'],
	['¿Cómo pido presupuesto?', 'Llámanos al 603 603 668, escríbenos a info@movida360.eu o usa la página de contacto. Cuéntanos qué te está pasando y te decimos por dónde empezaríamos.'],
];

const situation = (media, title, text, cta, url) => card([media, h(3, title, A3), muted(text), link(cta, url)]);

const home = {
	slug: 'borrador-portada-v2', title: 'BORRADOR v2 · Portada (no publicar)', target: 1649,
	seo: {
		title: 'Movida 360 Valencia | Agencia de Marketing, Tours 360° y Web',
		desc: 'Movida 360 Valencia: agencia de marketing, tours virtuales 360°, ficha de Google y diseño web. Pagas tu web o tu tour cuando ya está publicado.',
		kw: 'Movida 360 Valencia',
	},
	blocks: [
		hero({
			imgId: 1558, imgUrl: U + 'R0010300_20241101204923-scaled.jpg',
			eyebrowText: 'Movida 360 · Agencia en Valencia · Servicio en toda España',
			h1: 'Tus clientes buscan en Google Maps. ¿Te encuentran a ti o a la competencia?',
			intro: 'Alguien pasa por tu calle, saca el móvil y busca dónde comer, qué clínica le pilla cerca o dónde dormir esta noche. Decide en segundos, por lo que ve en Google: tus fotos, tu ficha, tu web. Nos encargamos de que lo que vea seas tú, y bien enseñado.',
			ctas: [['Pedir presupuesto', CONTACT], ['Revisar mi ficha de Google', CONTACT, true]],
		}),
		bigLine('No pagas hasta que ves tu web o tu tour publicados.', 'En diseño web y tours 360°, primero lo ves funcionando y después pagas.'),
		section(C.dark2, [
			...sectionHead('¿Qué te está pasando?', 'Empieza por tu situación', 'Elige la que más se parece a la tuya.'),
			...grid([
				situation(img(1552, T('R0010152_20240929110116'), 'Tour virtual 360 de la terraza de un restaurante en Valencia', '16/10'), 'Abres o reformas tu local', 'Has invertido en obra, muebles y luz. Pero en Google sigue la foto de antes, o la persiana bajada del negocio anterior. Es el mejor momento para enseñarlo por dentro.', 'Ver tours virtuales 360°', '/tours-virtuales/'),
				situation(img(mm('id1134').id, mm('id1134').large, 'Tour virtual 360 con las flechas de navegación de Google Street View', '16/10'), 'Te buscan y no apareces en Google Maps', 'Buscan «restaurante cerca de mí» desde tu misma calle y salen otros. A veces es la ficha a medio rellenar; otras, el pin mal puesto o una ficha duplicada que se queda con tus búsquedas.', 'Ver SEO local', '/marketing-digital/seo-local-valencia/'),
				situation(photo('diseno-web-valencia-portfolio-movida360.webp', 'Webs diseñadas por Movida 360 para negocios de Valencia', '16/10'), 'Tu web no te trae clientes', 'La tienes, pero nadie te llama por ella. Tarda en cargar en el móvil, la carta es un PDF que no se lee o no sale cuando te buscan.', 'Ver diseño web', '/marketing-digital/diseno-web-valencia/'),
				situation(img(mm('id1133').id, mm('id1133').large, 'Platos de un restaurante fotografiados para su carta', '16/10'), 'Quieres saber qué plato te deja dinero', 'Tu plato estrella vuela, pero ¿te deja margen? Estamos probando con restaurantes una inteligencia artificial que te lo dice en tiempo real, plato a plato.', 'Ver IA para restaurantes', '#ia-restaurantes'),
			], 2),
		]),
		stats([['Desde 2020', 'Fotógrafos Google Street View Trusted'], ['5,0', 'estrellas en Google'], ['Al publicar', 'Pagas tu web o tu tour cuando ya está online'], ['4 países', 'España, México, Argentina y Costa Rica']]),
		section(C.dark, [
			...sectionHead('Lo que dicen en Google', '5,0 estrellas en Google', 'Copiadas tal cual de nuestra ficha de Google.'),
			...grid([review('isamar'), review('dulce'), review('jose'), review('arelis')], 2),
			reviewsLink,
		]),
		section(C.dark2, [
			...sectionHead('Resultados', 'Lo que cambia cuando tu ficha de Google está bien hecha', 'Datos reales de los Perfiles de Empresa de nuestros clientes, comparados con el mismo mes del año anterior.'),
			columns([
				card([p('+30,6 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('llamadas desde Google · WAVEPOL, alquiler de barcos', { align: 'center' })]),
				card([p('+40,4 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('interacciones con el perfil · Cafetería Sa Calma', { align: 'center' })]),
				card([p('+46 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('interacciones con el perfil · Clinic Sur, Murcia', { align: 'center' })]),
			]),
			p('<a href="/tours-virtuales/#casos"><strong>Ver los casos completos →</strong></a>', { align: 'center' }),
		]),
		section(C.dark, [
			columns([
				[
					L.eyebrow('IA para restaurantes · En desarrollo', 'left'),
					h(2, '¿Sabes qué plato de tu carta te deja dinero?'),
					muted('Sube el aceite, el proveedor cambia la tarifa o el plato que más vendes lleva más trabajo del que parece. Y el margen se va sin que lo veas en la caja.'),
					muted('Estamos desarrollando EscandAI PRO, una herramienta de inteligencia artificial que mide en tiempo real la rentabilidad de cada plato de tu carta. Ya la usan restaurantes en fase de prueba.'),
					L.buttons([['Quiero saber cuándo se lanza', CONTACT]]),
				],
				[reviewPair('paco', 'antonio')],
			], '40px'),
		], { anchor: 'ia-restaurantes' }),
		section(C.dark2, [
			...sectionHead('Confianza', 'Certificados por las plataformas donde te buscan'),
			columns([
				card([B('core/image', { id: mm('id1118').id, url: mm('id1118').large, alt: 'Insignia oficial Google Street View Trusted Photographer', sizeSlug: 'large', linkDestination: 'none', width: '120px', align: 'center' }), h(3, 'Google Street View Trusted', { textAlign: 'center', style: { typography: { fontSize: '1.2rem' } } }), muted('Fotógrafos de confianza de Google desde 2020: publicamos tours 360° directamente en Google Maps.', { align: 'center' })]),
				card([B('core/image', { id: mm('id1221').id, url: mm('id1221').large, alt: 'Insignia Meta Certified Community Manager', sizeSlug: 'large', linkDestination: 'none', width: '120px', align: 'center' }), h(3, 'Meta Certified Community Manager', { textAlign: 'center', style: { typography: { fontSize: '1.2rem' } } }), muted('Certificación oficial de Meta en gestión de comunidades. También llevamos campañas de anuncios en Facebook e Instagram.', { align: 'center' })]),
				card([h(3, 'Nuestra ficha de Google', { textAlign: 'center', style: { typography: { fontSize: '1.2rem' } } }), muted('Lo que hacemos por tu negocio lo hacemos primero por el nuestro. Míralo antes de llamarnos.', { align: 'center' }), p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Ver nuestra ficha en Google Maps →</strong></a>`, { align: 'center' })]),
			], '24px'),
		]),
		section(C.dark, [
			...sectionHead('Clientes', 'Negocios que ya trabajan con nosotros', 'Restaurantes, clínicas, alojamientos, empresas e instituciones.'),
			B('core/group', { layout: { type: 'constrained', contentSize: '620px' } }, [[['id1189', 'Logo de Nou Dent Clínicas Dentales'], ['id1195', 'Logo de Vitestetic'], ['id1206', 'Logo de La Torreta']],
				[['id1190', 'Logo de Napule Pizzeria Trattoria'], ['id1188', 'Logo de Sabbia'], ['id1197', 'Logo de El Tarantín Chiflado']]].map((row) =>
				B('core/columns', { isStackedOnMobile: false, style: { spacing: { blockGap: { top: '16px', left: '16px' } } } }, row.map(([k, alt]) => B('core/column', {}, [
					B('core/group', { style: { color: { background: '#ffffff' }, border: { radius: '14px' }, spacing: { padding: { top: '14px', bottom: '14px', left: '14px', right: '14px' } } }, layout: { type: 'constrained' } }, [
						B('core/image', { id: mm(k).id, url: mm(k).large, alt, sizeSlug: 'large', linkDestination: 'none', aspectRatio: '1', scale: 'contain' }),
					]),
				]))))),
			B('core/spacer', { height: '20px' }),
			muted('También: TransGlory, Mahou, Shop in Andorra Festival, Ayuntamiento de Mislata, MediterranIA, WAVEPOL, Cafetería Sa Calma, Clinic Sur, Villa The Rock, Delorean Lounge, Vandal Lounge y Duboh Lashes & Beauty.', { align: 'center' }),
		]),
		section(C.dark2, [
			columns([
				[photo('redes-sociales-fotografia-delorean-lounge-valencia.webp', 'Fotografía para redes sociales de Delorean Lounge en Valencia', '3/2')],
				[
					L.eyebrow('Redes sociales y fotografía', 'left'),
					h(2, 'Tu negocio es mejor de lo que parece en Instagram'),
					muted('Si las fotos las haces con el móvil entre servicio y servicio, se nota. Nos encargamos de la estrategia, las fotos, los vídeos y la publicación de negocios de hostelería y belleza.'),
					p('Algunas cuentas que llevamos: <a href="https://www.instagram.com/deloreanlounge/" target="_blank" rel="noreferrer noopener">Delorean Lounge</a>, <a href="https://www.instagram.com/vandal.lounge/" target="_blank" rel="noreferrer noopener">Vandal Lounge</a> y <a href="https://www.instagram.com/duboh_lashesbeauty/" target="_blank" rel="noreferrer noopener">Duboh Lashes &amp; Beauty</a>.', { style: { color: { text: '#c9d2de' } } }),
					p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noreferrer noopener"><strong>Ver nuestro portafolio de fotografía y diseño en Behance →</strong></a>'),
					link('Ver gestión de redes sociales', '/marketing-digital/redes-sociales-valencia/'),
				],
			], '40px'),
		]),
		section(C.dark, [
			columns([
				[
					L.eyebrow('Quiénes somos', 'left'),
					h(2, 'Llevamos desde 2020 trabajando dentro de Google Maps'),
					muted('Empezamos publicando tours virtuales para Google en Ecuador. Hoy tenemos presencia en Argentina, Costa Rica, México y España, y desde Valencia trabajamos con negocios de todo el país.'),
					muted('Por eso sabemos cómo te ve un cliente que te busca con el móvil: qué mira primero, qué le hace dudar y qué le hace venir.'),
					p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Ver nuestras reseñas en Google →</strong></a>`),
				],
				[B('core/image', { id: 1613, url: U26 + 'revista-asinomas-movida-360-street-view-trusted-880x1024.webp', alt: 'Equipo de Movida 360 con chaquetas de Google Street View Trusted', caption: 'Nuestro equipo en la revista Asínomás (Ecuador).', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
			], '40px'),
		]),
		section(C.dark2, [
			columns([
				[photo('eventos-360-valencia-collage.webp', 'Videomatón 360, espejo mágico, fotomosaico y fotomatón para eventos', '16/10')],
				[
					L.eyebrow('También en eventos', 'left'),
					h(3, 'Fotomatones y experiencias 360° para bodas y empresas', A3),
					muted('Videomatón 360°, espejo mágico, fotomatones y fotomosaico, siempre con asistentes de nuestro equipo durante el evento.'),
					link('Ver experiencias para eventos', '/eventos/'),
				],
			], '32px'),
		], { pad: '50px' }),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas habituales sobre Movida 360'),
			...faq(HOME_FAQ),
		]),
		ctaBand('¿Vemos juntos cómo te encuentra hoy un cliente en Google?', 'Llámanos o escríbenos y te decimos qué arreglaríamos primero. Sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
		section(C.dark, [
			B('core/image', { id: mm('id1477').id, url: mm('id1477').url, alt: 'Financiado por la Unión Europea NextGenerationEU, Gobierno de España, Red.es y Kit Digital', sizeSlug: 'full', linkDestination: 'none', align: 'center' }),
		], { pad: '24px' }),
	],
	faqItems: HOME_FAQ,
};

/* ================================================================ TOURS (pilar) */
const embed = (src, title) => B('core/html', { content: `<iframe src="${src}" title="${title}"></iframe>` });
const caseCard = (name, sector, rows, mapsUrl) => card([
	h(3, name, { style: { typography: { fontSize: '1.6rem' } } }),
	p(sector, { textColor: C.magenta, style: { typography: { fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' } } }),
	...rows.flatMap(([n, l]) => [
		p(n, { style: { typography: { fontSize: '2rem', fontWeight: '800', lineHeight: '1.1' }, spacing: { margin: { top: '14px' } } } }),
		muted(l),
	]),
	p(`<a href="${mapsUrl}" target="_blank" rel="noreferrer noopener"><strong>Ver su perfil en Google Maps →</strong></a>`),
]);
const SECTORS = [
	['restaurantes y cafeterías', '/tours-virtuales/tour-virtual-restaurantes/'],
	['hoteles y alojamientos', '/tours-virtuales/tour-virtual-hoteles/'],
	['clínicas y centros de estética', '/tours-virtuales/tour-virtual-clinicas/'],
	['inmobiliarias', '/tours-virtuales/tour-virtual-inmobiliarias/'],
	['gimnasios', '/tours-virtuales/tour-virtual-gimnasios/'],
	['comercios, peluquerías y ocio', '/tours-virtuales/tour-virtual-comercios/'],
];
const TOURS_FAQ = [
	['¿Qué es Google Street View Trusted?', 'Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares para publicar imágenes 360° en Google Maps. Estamos dentro desde 2020.'],
	['¿Tenéis ejemplos de mi sector?', 'Sí. Más arriba tienes <a href="#tours-reales">tours reales publicados en Google Maps</a>, y en cada página de sector hay más: ' + SECTORS.map(([t, u]) => `<a href="${u}">${t}</a>`).join(', ') + '. ¿No ves el tuyo? Pregúntanos y te enseñamos el más parecido.'],
	['¿El tour se puede insertar en mi web?', 'Sí. Además de publicarlo en Google Maps, te damos el enlace y el código para ponerlo en tu web y compartirlo en redes.'],
	['¿Tengo que pagar por adelantado?', 'No. Es un pago único, sin cuotas mensuales, y lo haces cuando el tour ya está publicado en tu perfil de Google. ¿Qué arriesgas viéndolo antes de pagar?'],
	['¿Cuánto cuesta un tour virtual?', 'Desde 200 €, pago único. El precio final depende de lo grande que sea tu local y de lo que incluya; tras la visita te enviamos una propuesta cerrada. Y no pagas nada hasta que está publicado.'],
	['¿Tengo que cerrar el negocio durante la sesión?', 'No. ¿Qué día entra menos gente o cuál es tu día de cierre? Ese suele ser el bueno: grabamos antes de abrir o con el local vacío, para que se vea despejado.'],
	['Con las fotos normales ya me basta, ¿no?', '¿Tus fotos enseñan cómo es el local de punta a punta, o solo el rincón más bonito? Tu cliente quiere ver lo que no le enseñas. Con el tour se mueve por dentro a su aire, y las fotos normales también te las damos.'],
	['¿Trabajáis fuera de Valencia?', 'Sí. Estamos en Valencia, pero hacemos tours virtuales 360° en toda España.'],
	['Tengo fichas duplicadas en Google Maps o problemas con el PIN de ubicación, ¿podéis ayudarme?', 'Sí. Las fichas duplicadas o falsas dividen tus búsquedas y tus reseñas. Gestionamos su eliminación y te damos soporte para que no vuelvan a aparecer, además de mover el PIN o corregir las indicaciones para que la gente llegue a tu puerta sin perderse.'],
];
const tours = {
	slug: 'borrador-tours-virtuales-v2', title: 'BORRADOR v2 · Tours virtuales (no publicar)', target: 1593,
	seo: {
		title: 'Tours Virtuales 360° en Valencia | Google Street View',
		desc: '¿Tu Street View es antiguo o el pin está mal? Tour virtual 360 en Valencia publicado en Google Maps por fotógrafos Trusted. Pagas cuando ya está online.',
		kw: 'tour virtual 360 Valencia',
	},
	blocks: [
		hero({
			imgId: 1558, imgUrl: U + 'R0010300_20241101204923-scaled.jpg',
			eyebrowText: 'Google Street View Trusted · Valencia y toda España',
			h1: 'Tours virtuales 360° en Valencia: que te vean por dentro antes de venir',
			intro: 'Tienes la terraza más bonita de la calle y en Google Maps sales con una foto oscura de hace cinco años. Lo arreglamos: tour 360° en Google Maps, Street View al día y tu ficha bien hecha. Pago único, y no pagas nada hasta que está publicado.',
			ctas: [['Ver un tour real', '#tours-reales'], ['Pedir presupuesto', CONTACT, true]],
		}),
		section(C.dark2, [
			...sectionHead('Tours reales', 'Pruébalo: así te verán en Google Maps', 'Arrastra la imagen para mirar alrededor y usa las flechas para moverte. Son tours publicados de negocios reales.'),
			columns(EMBEDS.map((src, i) => [embed(src, `Ejemplo de tour virtual 360 en Google Maps ${i + 1}`)])),
			p('¿Quieres ver uno de tu sector? ' + SECTORS.map(([t, u]) => `<a href="${u}">${t}</a>`).join(' · '), { align: 'center' }),
		], { anchor: 'tours-reales' }),
		stats([['Desde 2020', 'Fotógrafos Google Street View Trusted'], ['Al publicar', 'Pagas cuando tu tour está online'], ['Desde 200 €', 'Pago único, sin cuotas mensuales'], ['30 días', 'Revisión de resultados incluida']]),
		section(C.dark, [
			...sectionHead('Cuándo tiene sentido', 'Normalmente nos llamas en uno de estos momentos'),
			...grid([
				card([h(3, 'Abres o reformas el local', A3), muted('Acabas de pintar, cambiar la barra o abrir un segundo local. Es justo cuando más te interesa que se vea, y Google todavía enseña lo de antes.')]),
				card([h(3, 'El pin está mal o el Street View es antiguo', A3), muted('Google manda a tus clientes a la calle de atrás, o en Street View aún sale la persiana del negocio anterior. Cada persona que se pierde es una visita que no llega.')]),
				card([h(3, 'Te buscan y salen otros', A3), muted('Al lado de tu ficha con tres fotos aparecen otras llenas de imágenes y con recorrido 360°. Ante la duda, la gente va donde ya ha «estado».')]),
			], 3),
		]),
		section(C.dark2, [
			columns([
				[
					L.eyebrow('Te dirán que con las fotos normales basta', 'left'),
					h(2, 'Una foto enseña el rincón que tú eliges'),
					muted('El problema es que tu cliente quiere saber lo que no le enseñas: si las mesas están pegadas, si hay sitio para el carrito, cómo es la habitación de verdad, por dónde se entra.'),
					muted('Nosotros le metemos dentro: se mueve por tu local a su aire, desde Google Maps, antes de venir. Y las fotos normales para tu web y tus redes también te las damos.'),
				],
				[img(1552, T('R0010152_20240929110116'), 'Tour virtual 360 de la terraza de un restaurante en Valencia', '4/3')],
			], '40px'),
		]),
		section(C.dark, [
			columns([
				[
					L.eyebrow('¿Ahora no es buen momento?', 'left'),
					h(2, 'Casi nunca lo es. Por eso nos adaptamos a ti'),
					muted('Elegimos contigo el día más tranquilo, grabamos antes de abrir o el día de cierre, y si el local no está listo lo movemos sin coste.'),
					L.buttons([['Buscar un día para la sesión', CONTACT]]),
				],
				[review('tonys')],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Qué incluye', 'Mucho más que fotos 360°', 'Cada proyecto se adapta a tu negocio, pero estas son las piezas con las que trabajamos.'),
			...grid([
				card([h(3, 'Tour 360° y Street View al día', A3), muted('Sesión con el estándar de Google Street View Trusted, con el espacio despejado y bien iluminado para que se vea tal como es.')]),
				card([h(3, 'Ficha de Google optimizada', A3), muted('Revisamos categorías, horarios, servicios, fotos y descripción para que, cuando alguien te encuentre, tenga motivos para venir.')]),
				card([h(3, 'Código para tu web', A3), muted('Te damos el código HTML del recorrido publicado para ponerlo en tu web, o que lo haga tu agencia en minutos.')]),
				card([h(3, 'Fichas duplicadas o falsas', A3), muted('Si hay perfiles duplicados que se reparten tus búsquedas, gestionamos su eliminación para que todo vaya a tu ficha oficial.')]),
				card([h(3, 'Fotos para redes, web y OTAs', A3), muted('Fotos en alta resolución listas para tus redes, tus promociones y las plataformas de reservas.')]),
				card([h(3, 'Kit de reseñas NFC', A3), muted('Una tarjeta NFC para que tus clientes te dejen una reseña en Google acercando el móvil, sin buscar ni escribir enlaces.')]),
			], 3),
			B('core/spacer', { height: '20px' }),
			card([
				h(3, 'Garantía y revisión a los 30 días', { textAlign: 'center' }),
				muted('Antes de empezar guardamos una captura de tu perfil de Google. Entre 20 y 30 días después de publicar, revisamos juntos las estadísticas, medimos el impacto real y hacemos los ajustes necesarios.', { align: 'center' }),
			]),
		]),
		section(C.dark, [
			...sectionHead('Lo que dicen en Google', 'Negocios que ya tienen su tour publicado'),
			columns([[review('dulce')], [review('isamar')]], '24px'),
			reviewsLink,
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
			p('Trabajamos en toda España: también confían en nosotros alojamientos, gimnasios, restaurantes y comercios de todo tipo. Pregúntanos y te enseñamos resultados de tu sector.', { align: 'center' }),
			p('Fuente: Perfil de Empresa de Google de cada cliente.', { align: 'center', style: { typography: { fontSize: '13px' }, color: { text: '#9aa6b5' } } }),
		], { anchor: 'casos' }),
		section(C.dark, [
			...sectionHead('Sectores', 'Cada negocio se enseña de una forma', 'Lo que tu cliente necesita ver antes de decidirse cambia según el sector.'),
			...grid([
				card([img(1552, T('R0010152_20240929110116'), 'Tour virtual 360 de la terraza de un restaurante en Valencia', '2/1'), h(3, 'Restaurantes y bares', A3), muted('Antes de reservar quieren ver si la mesa está junto a la ventana o al lado del baño.'), link('Tours para restaurantes', '/tours-virtuales/tour-virtual-restaurantes/')]),
				card([img(1564, T('R0011942_20240215075035'), 'Tour virtual 360 de una habitación de hotel', '2/1'), h(3, 'Hoteles y alojamientos', A3), muted('Si ven la habitación entera desde tu ficha, tienen un motivo menos para reservar en otra web.'), link('Tours para hoteles', '/tours-virtuales/tour-virtual-hoteles/')]),
				card([img(1563, T('R0011917_20240213175421'), 'Recorrido virtual 360 de una vivienda para inmobiliaria', '2/1'), h(3, 'Inmobiliarias', A3), muted('Quien pide visita después de recorrer el piso en 360° ya sabe lo que va a ver.'), link('Tours para inmobiliarias', '/tours-virtuales/tour-virtual-inmobiliarias/')]),
				card([img(1565, T('R0011955_20240215094036'), 'Tour virtual 360 de un centro de estética', '2/1'), h(3, 'Clínicas, tiendas y comercios', A3), muted('Un paciente nervioso llega más tranquilo si ya ha visto la sala de espera y la consulta.'), link('Tours para clínicas', '/tours-virtuales/tour-virtual-clinicas/'), link('Tours para comercios y ocio', '/tours-virtuales/tour-virtual-comercios/')]),
				card([img(1601, U26 + 'tour-virtual-360-gimnasio-sala-musculacion-valencia-1024x512.webp', 'Tour virtual 360 de la sala de musculación de un gimnasio en Valencia', '2/1'), h(3, 'Gimnasios y centros deportivos', A3), muted('Que el futuro socio se vea entrenando ahí antes de apuntarse.'), link('Tours para gimnasios', '/tours-virtuales/tour-virtual-gimnasios/')]),
				card([img(1605, U26 + 'tour-virtual-360-fachada-gimnasio-street-view-valencia-1024x512.jpg', 'Fachada de un gimnasio en Valencia fotografiada en 360 para Google Street View', '2/1'), h(3, 'Fachadas y exteriores', A3), muted('Tu entrada y tu calle en Street View, para que te reconozcan al llegar y nadie pase de largo.'), link('Actualizar Google Street View', '/tours-virtuales/google-street-view/')]),
			], 3),
		]),
		section(C.dark2, [
			columns([
				[B('core/image', { id: 1613, url: U26 + 'revista-asinomas-movida-360-street-view-trusted-880x1024.webp', alt: 'Equipo de Movida 360 con chaquetas de Google Street View Trusted en la revista Asínomás (Guaranda, Ecuador)', caption: 'Nuestro equipo en la revista Asínomás (Guaranda, Ecuador).', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
				[
					L.eyebrow('Certificados por Google', 'left'),
					h(2, 'Fotógrafos Google Street View Trusted'),
					muted('Desde 2020 formamos parte del programa de fotógrafos de confianza de Google Street View: cumplimos sus estándares para capturar y publicar imágenes 360° directamente en tu ficha de Google Maps.'),
					muted('Empezamos en Ecuador, donde la revista Asínomás contó nuestro proyecto para actualizar Street View en Guaranda, y expandimos nuestra presencia en todo el país. Luego ampliamos nuestro recorrido y hoy tenemos presencia en Argentina, Costa Rica, México y España. Nuestro objetivo es claro: ayudar a los negocios locales a destacar en Google Maps.'),
					link('Ver tour virtual para Google Street View', '/tours-virtuales/google-street-view/'),
				],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Proceso', 'Así es el proceso'),
			...steps([
				['Visita y propuesta', 'Conocemos tu negocio, revisamos tu ficha de Google y te enviamos una propuesta cerrada.'],
				['Sesión 360°', 'Fotografiamos con el espacio despejado, el día y a la hora que mejor te vengan.'],
				['Publicación', 'Publicamos el tour en Google Maps, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.'],
				['Revisión a 30 días', 'Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.'],
			]),
		]),
		section(C.dark2, [
			...sectionHead('Movida 360', 'Y cuando te encuentren, que te elijan'),
			columns([
				card([h(3, 'Ficha de Google y SEO local', A3), muted('Que aparezcas cuando te buscan cerca, con la ficha completa y sin duplicados.'), link('Ver SEO local', '/marketing-digital/seo-local-valencia/')]),
				card([h(3, 'Diseño web', A3), muted('Una web que carga rápido en el móvil y hace que te llamen. La pagas cuando la ves publicada.'), link('Ver diseño web', '/marketing-digital/diseno-web-valencia/')]),
			]),
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre los tours virtuales 360°'),
			...faq(TOURS_FAQ),
		]),
		ctaBand('¿Cómo te ve hoy un cliente en Google Maps?', 'Lo miramos contigo y te decimos qué arreglaríamos primero. Sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
	faqItems: TOURS_FAQ,
};

const fillHtml = (html) => { let i = 0; return html.replace(/<!-- wp:html \/-->/g, () => {
	const src = EMBEDS[i]; i++;
	return `<!-- wp:html -->\n<iframe src="${src}" title="Ejemplo de tour virtual 360 en Google Maps ${i}" style="border:0;width:100%;aspect-ratio:4/3;border-radius:12px" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>\n<!-- /wp:html -->`;
}); };
const pages = [home, tours].map((pg) => ({ slug: pg.slug, title: pg.title, target: pg.target, seo: pg.seo, content: fillHtml(render(pg.blocks)) + '\n\n' + faqSchema(pg.faqItems) }));
require('fs').writeFileSync(__dirname + '/tanda1.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, 'bytes'));
