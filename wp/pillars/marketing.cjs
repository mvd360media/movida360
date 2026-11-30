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

/* ------------------------------------------------------------ DISEÑO WEB */
const FAQ_WEB = [
	['¿Cuánto cuesta una página web en Valencia?', 'Depende del tipo de web (sencilla, corporativa o tienda online), del número de páginas y de las funcionalidades. Te preparamos un presupuesto cerrado y sin compromiso tras conocer tu proyecto.'],
	['¿Cuánto se tarda en hacer una página web?', 'Depende del alcance y de lo rápido que tengamos textos y fotos. Al empezar te damos un calendario con cada fase para que sepas cuándo estará lista.'],
	['¿Con qué tecnología hacéis las webs?', 'Trabajamos con WordPress, la plataforma más usada del mundo, y con WooCommerce para tiendas online. Son estables, rápidas si se optimizan bien y fáciles de editar.'],
	['¿Podré editar mi web yo mismo?', 'Sí. Te entregamos la web lista para que puedas cambiar textos, fotos o productos, y te enseñamos a hacerlo.'],
	['¿La web incluye SEO?', 'Sí. Todas nuestras webs salen con estructura SEO, títulos y descripciones optimizados, velocidad cuidada y conexión con Google Search Console y tu Perfil de Empresa de Google.'],
	['¿Qué necesito para tener una tienda online?', 'Tus productos con fotos y descripciones, la forma de envío y los métodos de pago que quieras ofrecer. Nosotros configuramos el catálogo, el carrito, los pagos y los correos de pedido.'],
	['¿Podéis rediseñar mi web actual?', 'Sí. Analizamos tu web, conservamos lo que ya posiciona en Google y lo redirigimos correctamente para no perder visitas.'],
	['¿Hacéis también las fotos y los textos?', 'Sí. Podemos encargarnos de la fotografía de producto, de espacios o de equipo, de los textos y de un tour virtual 360° para integrarlo en la web.'],
];
const proj = (k, name, sector, url) => card([
	mock(`web-${k}.webp`, `Web de ${name} diseñada por Movida 360, vista en ordenador y móvil`),
	h(3, name, A3),
	muted(sector),
	p(`<a href="${url}" target="_blank" rel="noopener"><strong>Visitar la web →</strong></a>`),
]);
const sectorHead = (t, d) => [h(3, t, { style: { typography: { fontSize: '1.6rem' } } }), muted(d), B('core/spacer', { height: '12px' })];
FAQ_WEB.splice(1, 0, ['¿Qué tipo de webs habéis hecho?', 'Hemos diseñado webs para restaurantes, clínicas médicas y estéticas, hoteles, alojamientos y gimnasios, como Clínicas Belice, Instituto Médico Ricart, La Torreta 1888, El Tarantín Chiflado o Atalanta Sport Club & Spa. Puedes verlas en esta página.']);
const disenoWeb = {
	slug: 'diseno-web-valencia', title: 'Diseño Web en Valencia', parent: 1592,
	seo: { title: 'Diseño Web en Valencia | Restaurantes, Clínicas y Hoteles', desc: 'Diseño de páginas web en Valencia: mira las webs que hemos hecho para restaurantes, clínicas, hoteles y gimnasios. WordPress, tiendas online y SEO desde el inicio.', kw: 'diseño web Valencia' },
	featured: m('diseno-web-valencia-portfolio-movida360.webp').id,
	faq: FAQ_WEB,
	blocks: [
		hero({
			imgId: m('diseno-web-valencia-portfolio-movida360.webp').id, imgUrl: m('diseno-web-valencia-portfolio-movida360.webp').url,
			eyebrowText: 'Marketing digital · Diseño web en Valencia',
			h1: 'Webs que ya trabajan para restaurantes, clínicas y hoteles',
			intro: 'Diseñamos webs a medida que transmiten lo que vale tu negocio y convierten visitas en reservas, citas y ventas. Mira nuestro trabajo y hablemos del tuyo.',
			ctas: [['Ver nuestras webs', '#portfolio'], ['Pedir presupuesto', CONTACT, true]],
		}),
		section(C.dark2, [
			...sectionHead('Portfolio', 'Algunas webs que hemos hecho', 'Proyectos reales publicados. Haz clic para visitarlos.'),
			...sectorHead('Restaurantes y hostelería', 'Webs con carta, reservas y mucha personalidad.'),
			...grid([
				proj('torreta', 'La Torreta 1888', 'Restaurante · Valencia', 'https://latorreta1888.com/'),
				proj('tarantin', 'El Tarantín Chiflado', 'Hamburguesería premiada · Valencia', 'https://eltarantinchiflado.es/'),
				proj('limbo', 'Limbo Restaurante', 'Cocina mediterránea y café de especialidad', 'https://limborestaurante.com/'),
				proj('insieme', 'Insieme', 'Restaurante mexicano · Valencia', 'https://restaurantemexicano-insieme.es/'),
			], 2),
			B('core/spacer', { height: '40px' }),
			...sectorHead('Clínicas, salud y estética', 'Webs que generan confianza y facilitan pedir cita.'),
			...grid([
				proj('belice', 'Clínicas Belice', 'Medicina estética · Valencia y Palma', 'https://clinicasbelice.com/'),
				proj('ricart', 'Instituto Médico Ricart', 'Dermatología, medicina capilar y estética', 'https://institutomedicoricart.com/'),
				proj('virina', 'Dra. Virina González', 'Cirugía plástica y estética', 'https://dravirinagonzalez.com/'),
			], 3),
			B('core/spacer', { height: '40px' }),
			...sectorHead('Hoteles, alojamientos y deporte', 'Webs pensadas para reservar y apuntarse en pocos clics.'),
			...grid([
				proj('citygarden', 'City Garden B&B', 'Alojamiento · Valencia', 'https://citygardenbnb.com/home/'),
				proj('reydonjaime', 'Exe Rey Don Jaime', 'Hotel · Valencia', 'https://www.eurostarshotels.com/exe-rey-don-jaime.html'),
				proj('atalanta', 'Atalanta Sport Club & Spa', 'Club deportivo · 3 centros', 'https://atalantaclub.com/'),
				proj('urbansix', 'Urban Six Fitness', 'Gimnasio · Valencia', 'https://urbansix.es/'),
			], 2),
		], { anchor: 'portfolio' }),
		section(C.dark, [
			...sectionHead('Tipos de web', '¿Qué web necesita tu negocio?'),
			columns([
				[h(3, 'Web sencilla', A3), muted('Una página para autónomos, hostelería y comercios: quién eres, qué ofreces, dónde estás y cómo contactarte por WhatsApp o teléfono.')],
				[h(3, 'Web corporativa', A3), muted('Varias páginas, una por servicio, con formularios de cita o presupuesto y blog para posicionar en Google por cada servicio y zona.')],
				[h(3, 'Tienda online', A3), muted('Catálogo, carrito, pagos y envíos para vender tus productos 24/7, con una gestión sencilla de pedidos y stock.')],
			], '40px'),
		]),
		section(C.dark2, [
			columns([
				[
					L.eyebrow('Incluido en todas', 'left'),
					h(2, 'Lo que tienen todas nuestras webs'),
					muted('No entregamos solo un diseño bonito: entregamos una herramienta para conseguir clientes.'),
				],
				[list(['Diseño a medida, pensado primero para el móvil', 'Velocidad de carga optimizada', 'Estructura SEO: encabezados, títulos, descripciones y URLs', 'Botones de llamada y WhatsApp, formularios y mapa', 'Conexión con Google Search Console, analítica y tu ficha de Google', 'WordPress fácil de editar, con formación incluida'])],
			], '40px'),
		]),
		section(C.dark, [
			columns([
				[img(1134, M.id1134.large, 'Tour virtual 360 interactivo integrado en una web', '16/10')],
				[
					L.eyebrow('Nuestro valor diferencial', 'left'),
					h(2, 'Tu web, tu ficha de Google y tu tour 360°, en un solo equipo'),
					muted('Somos fotógrafos Google Street View Trusted: podemos integrar en tu web un tour virtual 360° de tu negocio, optimizar tu ficha de Google y hacer la fotografía, todo coordinado.'),
					link('Ver tours virtuales 360°', '/tours-virtuales/'),
				],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Proceso', 'Cómo hacemos tu web'),
			...steps([
				['Briefing', 'Conocemos tu negocio, tus clientes y tu competencia en Google.'],
				['Diseño', 'Te presentamos el diseño y lo ajustamos contigo.'],
				['Desarrollo', 'Construimos la web, la optimizamos y cargamos los contenidos.'],
				['Lanzamiento', 'La publicamos, la conectamos con Google y te enseñamos a gestionarla.'],
			]),
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre diseño web'),
			...faq(FAQ_WEB),
		]),
		ctaBand('¿Tu negocio será el próximo?', 'Cuéntanos tu proyecto y te preparamos una propuesta sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

const pages = [disenoWeb].map((pg) => ({ ...pg, content: render(pg.blocks) + '\n\n' + faqSchema(pg.faq), blocks: undefined, faq: undefined }));
require('fs').writeFileSync(__dirname + '/marketing.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length));
