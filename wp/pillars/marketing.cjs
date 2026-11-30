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
const disenoWeb = {
	slug: 'diseno-web-valencia', title: 'Diseño Web en Valencia', parent: 1592,
	seo: { title: 'Diseño Web en Valencia | Webs WordPress y Tiendas Online', desc: 'Diseño de páginas web en Valencia: webs sencillas, corporativas y tiendas online en WordPress, rápidas, adaptadas a móvil y preparadas para SEO. Pide presupuesto.', kw: 'diseño web Valencia' },
	featured: m('diseno-web-muestra-web-corporativa-clinica.webp').id,
	faq: FAQ_WEB,
	blocks: [
		hero({
			imgId: m('diseno-web-muestra-web-corporativa-clinica.webp').id, imgUrl: m('diseno-web-muestra-web-corporativa-clinica.webp').url,
			eyebrowText: 'Marketing digital · Diseño web',
			h1: 'Diseño web en Valencia para negocios que quieren más clientes',
			intro: 'Webs WordPress rápidas, adaptadas a móvil y preparadas para aparecer en Google desde el primer día. Desde una web sencilla hasta una tienda online completa.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		stats([['Móvil primero', 'Diseñadas para el teléfono'], ['SEO', 'Estructura optimizada desde el inicio'], ['WordPress', 'Fácil de editar por ti'], ['Google', 'Conectada a tu ficha y Search Console']]),
		section(C.dark2, [
			...sectionHead('Tipos de web', '¿Qué web necesita tu negocio?', 'Tres formatos según tu momento y tus objetivos. Todas se diseñan a medida.'),
			columns([
				card([h(3, 'Web sencilla', A3), p('Una página · Ideal para empezar', { textColor: C.magenta, style: { typography: { fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' } } }), muted('Perfecta para autónomos, hostelería y comercios que necesitan presencia profesional y que los contacten rápido.'),
					list(['Diseño a medida en una página', 'Botón de WhatsApp y llamada', 'Mapa, horario y reseñas', 'Formulario de contacto', 'SEO básico y ficha de Google conectada'])]),
				card([h(3, 'Web corporativa', A3), p('Varias páginas · Para crecer', { textColor: C.magenta, style: { typography: { fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' } } }), muted('Para empresas y clínicas que quieren posicionar cada servicio en Google y captar clientes de forma constante.'),
					list(['Una página por servicio', 'Formularios de cita o presupuesto', 'Blog para posicionar contenidos', 'SEO por servicio y por zona', 'Analítica y medición de contactos'])]),
				card([h(3, 'Tienda online', A3), p('E-commerce · Vende 24/7', { textColor: C.magenta, style: { typography: { fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' } } }), muted('Para vender tus productos en internet con una tienda rápida, segura y fácil de gestionar.'),
					list(['Catálogo, carrito y fichas de producto', 'Pagos con tarjeta y otros métodos', 'Gestión de stock y envíos', 'Correos automáticos de pedido', 'SEO para categorías y productos'])]),
			], '24px'),
		]),
		section(C.dark, [
			...sectionHead('Diseños de muestra', 'Así trabajamos', 'Tres diseños creados por nuestro equipo para negocios ficticios, para que veas el estilo y la calidad de nuestras webs.'),
			mock('diseno-web-muestra-web-sencilla-cafeteria.webp', 'Diseño de muestra de web sencilla para una cafetería, en ordenador y móvil', 'Web sencilla · Cafetería (diseño de muestra, negocio ficticio)'),
			B('core/spacer', { height: '24px' }),
			columns([
				[mock('diseno-web-muestra-web-corporativa-clinica.webp', 'Diseño de muestra de web corporativa para una clínica dental, en ordenador y móvil', 'Web corporativa · Clínica (diseño de muestra, negocio ficticio)')],
				[mock('diseno-web-muestra-tienda-online.webp', 'Diseño de muestra de tienda online de cerámica artesanal, en ordenador y móvil', 'Tienda online · Cerámica (diseño de muestra, negocio ficticio)')],
			], '24px'),
		]),
		section(C.dark2, [
			...sectionHead('Incluido', 'Lo que tienen todas nuestras webs'),
			...grid([
				card([h(3, 'Adaptada a móvil', A3), muted('La mayoría de tus clientes te buscará desde el teléfono: diseñamos primero para ellos.')]),
				card([h(3, 'Velocidad', A3), muted('Imágenes optimizadas y código ligero para que cargue rápido, algo que Google tiene en cuenta.')]),
				card([h(3, 'SEO desde el inicio', A3), muted('Estructura de encabezados, títulos, descripciones y URLs pensadas para posicionar.')]),
				card([h(3, 'Contacto sin fricción', A3), muted('Botones de llamada y WhatsApp, formularios y mapa siempre a mano.')]),
				card([h(3, 'Conectada a Google', A3), muted('Search Console, analítica y tu Perfil de Empresa de Google enlazados con la web.')]),
				card([h(3, 'Fácil de editar', A3), muted('WordPress con formación incluida para que puedas actualizarla cuando quieras.')]),
			], 3),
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
		section(C.dark2, [
			...sectionHead('Marketing digital', 'Completa tu web con'),
			columns([
				card([h(3, 'Gestión de redes sociales', A3), muted('Contenido y community manager para atraer tráfico a tu web.'), link('Ver redes sociales', '/marketing-digital/redes-sociales-valencia/')]),
				card([h(3, 'Tours virtuales 360°', A3), muted('Muestra tu local en Google Maps y en tu web.'), link('Ver tours virtuales', '/tours-virtuales/')]),
				card([h(3, 'Marketing digital', A3), muted('SEO local, captación de clientes y fotografía.'), link('Ver marketing digital', '/marketing-digital/')]),
			]),
		]),
		ctaBand('¿Hablamos de tu nueva web?', 'Cuéntanos tu proyecto y te preparamos una propuesta sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

const pages = [disenoWeb].map((pg) => ({ ...pg, content: render(pg.blocks) + '\n\n' + faqSchema(pg.faq), blocks: undefined, faq: undefined }));
require('fs').writeFileSync(__dirname + '/marketing.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length));
