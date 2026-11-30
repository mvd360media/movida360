// Home paraguas + subpáginas de Eventos
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, hero, stats, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');

const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const GMAPS = 'https://maps.app.goo.gl/KTytr5zKppbqfeEM7';
const U = 'https://movida360.eu/wp-content/uploads/2024/11/';
const A3 = { style: { typography: { fontSize: '1.35rem' } } };
const m = (f) => M[f];
const photo = (f, alt, ratio = '4/3') => img(m(f).id, m(f).large, alt, ratio);
const video = (f, poster, width = '560px') => B('core/group', { layout: { type: 'constrained', contentSize: width } }, [B('core/video', { id: m(f).id, src: m(f).url, poster: m(poster).url, controls: true, preload: 'none', playsInline: true })]);
const strip = (f, alt) => B('core/image', { id: m(f).id, url: m(f).large, alt, sizeSlug: 'large', linkDestination: 'none', align: 'center', style: { border: { radius: '12px' } } });
const price = (title, amount, items, note) => card([
	h(3, title, { textAlign: 'center' }),
	p(amount, { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '1rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' } } }),
	...(note ? [muted(note, { align: 'center' })] : []),
	B('core/list', {}, items.map((t) => B('core/list-item', { content: t }))),
]);
const crossEventos = (exclude) => section(C.dark, [
	...sectionHead('Más experiencias', 'Combínalo con otras experiencias'),
	columns([
		['Videomatón 360°', 'Vídeos 360° en cámara lenta listos para compartir.', '/eventos/videomaton-360-valencia/'],
		['Espejo mágico', 'Fotos impresas al momento con un acabado elegante.', '/eventos/espejo-magico-valencia/'],
		['Fotomatón Ibiza', 'Fotos ilimitadas, atrezo y tiras personalizadas.', '/eventos/fotomaton-ibiza-valencia/'],
		['Fotomatón low cost', 'La opción más sencilla, con fotos impresas sin límite.', '/eventos/fotomaton-low-cost-valencia/'],
		['Pack espejo mágico + videomatón', 'Las dos experiencias más pedidas, juntas.', '/eventos/pack-espejo-magico-videomaton-360/'],
		['Fotomosaico', 'Las fotos de tus invitados forman una gran imagen.', '/eventos/fotomosaico-valencia/'],
	].filter(([, , u]) => u !== exclude).slice(0, 3).map(([t, d, u]) => card([h(3, t, A3), muted(d), link('Ver ' + t.toLowerCase(), u)]))),
	p('<a href="/eventos/fotomatones-valencia/"><strong>Ver todos nuestros fotomatones en Valencia →</strong></a>', { align: 'center' }),
]);
const PRICE_NOTE = p('Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.', { align: 'center', style: { typography: { fontSize: '13px' }, color: { text: '#9aa6b5' } } });


/* ------------------------------------------------------------ FAQ (SEO) */
const FAQS = {
	home: [
		['¿Qué es Movida 360?', 'Movida 360 es una agencia con base en Valencia especializada en tres áreas: marketing digital para negocios locales, tours virtuales 360° para Google Maps y experiencias 360° para bodas y eventos, con servicio en toda España.'],
		['¿Qué servicios de marketing digital ofrecéis en Valencia?', 'SEO local y optimización del Perfil de Empresa de Google, diseño web (pagas al ver tu web publicada y el dominio va de regalo), gestión de redes sociales, fotografía de producto y campañas de captación de clientes en Google y en Meta (Facebook e Instagram).'],
		['¿Qué es un tour virtual 360° y para qué sirve?', 'Es un recorrido interactivo por tu negocio que tus clientes pueden hacer desde Google Maps, tu web o tus redes. Genera confianza antes de la visita y mejora tu visibilidad en las búsquedas locales.'],
		['¿Qué significa ser fotógrafo Google Street View Trusted?', 'Es el programa de Google que reconoce a los fotógrafos que cumplen sus estándares de calidad para publicar imágenes 360° en Google Maps. Formamos parte de él desde 2020.'],
		['¿Cómo puedo aparecer en los primeros resultados de Google Maps?', 'Con una ficha de empresa completa y optimizada, reseñas, fotos y contenido 360° de calidad, y sin fichas duplicadas que dividan tus búsquedas. Es justo lo que trabajamos en nuestro servicio de tours virtuales y SEO local.'],
		['¿Qué experiencias alquiláis para bodas y eventos?', 'Videomatón 360°, espejo mágico, fotomatón Ibiza, fotomatón low cost, el pack espejo mágico + videomatón y fotomosaico. Todas son personalizables y siempre van con asistentes de nuestro equipo.'],
		['¿Trabajáis fuera de Valencia?', 'Sí. Estamos en Valencia y damos servicio en toda España; también hemos trabajado en Andorra.'],
		['¿Puedo contratar varios servicios a la vez?', 'Sí. Muchos clientes combinan tour virtual, ficha de Google y redes sociales, o varias experiencias en un mismo evento.'],
		['¿Cómo pido presupuesto?', 'Llámanos al 603 603 668, escríbenos a info@movida360.eu o usa la página de contacto. Te respondemos con una propuesta a medida y sin compromiso.'],
	],
	videomaton: [
		['¿Qué es un videomatón 360° y cómo funciona?', 'Es una plataforma giratoria con un brazo que hace girar la cámara alrededor de los invitados. Graba vídeos en cámara lenta, cámara rápida o boomerang, con música y una plantilla personalizada, listos para compartir.'],
		['¿Cuánto cuesta alquilar un videomatón 360° en Valencia?', 'Depende de las horas de servicio, el número de invitados y la ubicación del evento. Pídenos presupuesto y te lo preparamos a medida y sin compromiso.'],
		['¿Cuántas personas caben en la plataforma del videomatón?', 'Nuestra plataforma tiene 80 cm de pisada y admite entre 2 y 4 personas a la vez.'],
		['¿Cómo reciben los invitados sus vídeos 360°?', 'Escanean un código QR y descargan su vídeo al momento en el móvil, listo para publicar en Instagram, TikTok o WhatsApp.'],
		['¿Los vídeos son ilimitados?', 'Sí, durante todo el servicio los invitados pueden grabar todos los vídeos que quieran.'],
		['¿Se puede personalizar el videomatón para una boda o una empresa?', 'Sí: elegimos contigo la música y diseñamos la plantilla con los nombres de los novios, la fecha o el logo de tu empresa.'],
		['¿El servicio incluye asistente?', 'Sí. Siempre va personal de nuestro equipo para montar, operar la plataforma, ayudar a los invitados y recoger al terminar.'],
		['¿Cuánto espacio necesita un videomatón 360°?', 'Te indicamos el espacio exacto al reservar; además solo hace falta una toma de corriente cercana.'],
		['¿Dais servicio de videomatón fuera de Valencia?', 'Sí, en toda la Comunitat Valenciana y en el resto de España bajo consulta.'],
	],
	espejo: [
		['¿Qué es un espejo mágico para bodas y eventos?', 'Es un fotomatón con forma de espejo de cuerpo entero y marco dorado. Guía a los invitados con animaciones en pantalla y les imprime la foto en segundos.'],
		['¿Qué diferencia hay entre un espejo mágico y un fotomatón?', 'El espejo mágico es de cuerpo entero y tiene un acabado más elegante, ideal para bodas; el fotomatón Ibiza es una columna con pantalla y marco LED, perfecta para fiestas y eventos de marca.'],
		['¿Las fotos del espejo mágico son ilimitadas?', 'Sí, las impresiones son ilimitadas durante todo el servicio.'],
		['¿Qué formatos de foto imprime?', 'Desde 10×15 para fotos más formales hasta tiras de 15×5 con 3 poses diferentes, que además generan un GIF animado que te enviamos después del evento.'],
		['¿Puedo personalizar la plantilla de las fotos?', 'Sí, con tu logo o, si no tienes, te la diseñamos gratis con los nombres de los novios o del homenajeado y la fecha.'],
		['¿Los invitados reciben también las fotos en digital?', 'Sí, te entregamos un enlace de descarga con todas las fotos del evento.'],
		['¿Cuántas personas de vuestro equipo van al evento?', 'Van dos asistentes para operar el espejo, ayudar con el atrezo y cuidar la alfombra roja.'],
		['¿Se puede combinar el espejo mágico con el videomatón 360°?', 'Sí, con nuestro pack espejo mágico + videomatón 360° tienes las dos experiencias en el mismo evento.'],
	],
	ibiza: [
		['¿Qué es el fotomatón Ibiza?', 'Es nuestro fotomatón de columna con pantalla táctil grande y marco LED: los invitados posan, eligen formato y reciben la foto impresa al momento.'],
		['¿Cuánto cuesta alquilar un fotomatón en Valencia?', 'Depende de las horas, el tipo de evento y la ubicación. Pídenos presupuesto sin compromiso y te lo preparamos a medida.'],
		['¿Las fotos del fotomatón son ilimitadas?', 'Sí, las impresiones son ilimitadas durante todo el servicio.'],
		['¿Qué formatos de foto imprime el fotomatón Ibiza?', 'Fotos 10×15 y tiras de 15×5 con 3 poses que, además, generan un GIF animado que te enviamos después del evento.'],
		['¿Se puede personalizar para una empresa o marca?', 'Sí: plantillas, pantallas de bienvenida e incluso la propia columna con la imagen de tu marca, como hemos hecho para eventos de Mahou.'],
		['¿Incluye atrezo y alfombra roja?', 'Sí: gorros, gafas y disfraces, además de alfombra roja y postes VIP.'],
		['¿Hay alguien de vuestro equipo durante el evento?', 'Sí, siempre va un asistente para operar la máquina y ayudar a los invitados.'],
		['¿Qué diferencia hay con el fotomatón low cost?', 'El Ibiza tiene pantalla grande con marco LED y columna personalizable; el low cost es más compacto y sencillo.'],
	],
	lowcost: [
		['¿Qué es un fotomatón low cost?', 'Es nuestro fotomatón más compacto y sencillo, con fotos impresas al momento y sin límite. La opción ideal para fiestas y celebraciones familiares.'],
		['¿Qué incluye el fotomatón low cost?', 'Fotos impresas sin límite, envío de fotos digitales al instante, vídeos entrevista en 4K, atrezo, enlace de descarga, álbum de fotos y un asistente durante todo el evento.'],
		['¿Es una buena opción para cumpleaños y comuniones?', 'Sí, es perfecto para cumpleaños, comuniones, bautizos y fiestas privadas.'],
		['¿Los invitados reciben las fotos en el móvil?', 'Sí, además de impresas, las fotos digitales se envían al instante.'],
		['¿Qué son los vídeos entrevista en 4K?', 'Pequeños vídeos en los que los invitados dejan un mensaje a los anfitriones, grabados en calidad 4K.'],
		['¿Va alguien a operar la máquina?', 'Sí, siempre va un asistente de nuestro equipo.'],
		['¿Cuánto cuesta alquilar un fotomatón low cost en Valencia?', 'Depende de las horas y de la ubicación. Pídenos presupuesto sin compromiso.'],
		['¿Qué diferencia hay con el fotomatón Ibiza?', 'El low cost es más compacto y sencillo; el Ibiza tiene pantalla grande con marco LED y una columna que podemos personalizar con tu marca.'],
	],
	duplex: [
		['¿Qué incluye el pack espejo mágico + videomatón 360°?', 'Las dos experiencias en el mismo evento: fotos impresas al instante en el espejo mágico y vídeos 360° en cámara lenta descargables con un QR, con asistentes para las dos máquinas.'],
		['¿Para qué eventos recomendáis el pack?', 'Para bodas y eventos con muchos invitados, donde una sola experiencia generaría colas.'],
		['¿Se personalizan las dos experiencias con el mismo diseño?', 'Sí: nombres, fecha o logo de tu empresa, a juego en las fotos y en los vídeos.'],
		['¿Cuántas personas de vuestro equipo van?', 'Van asistentes para operar las dos máquinas durante todo el servicio.'],
		['¿Puedo contratar las experiencias por separado?', 'Sí, puedes reservar solo el espejo mágico o solo el videomatón 360°.'],
		['¿Cuánto cuesta el pack?', 'Depende de las horas, el número de invitados y la ubicación. Pídenos presupuesto sin compromiso.'],
	],
	fotomosaico: [
		['¿Qué es un fotomosaico para eventos?', 'Es un gran panel en el que las fotos de los invitados, impresas durante el evento, se colocan casilla a casilla hasta formar una imagen final: tu logo, un lema o una foto.'],
		['¿Cómo funciona un fotomosaico en directo?', 'Los invitados se hacen una foto, la reciben impresa con una coordenada y la pegan en su casilla del panel numerado. Al final, todas juntas revelan la imagen.'],
		['¿Qué imagen se puede usar en el fotomosaico?', 'La que quieras: el logo de tu empresa, la imagen de una campaña o una foto de los novios.'],
		['¿Cuántas fotos necesita un fotomosaico?', 'Depende del tamaño del panel; lo dimensionamos contigo según el número de invitados y la duración del evento.'],
		['¿Es buena idea para eventos de empresa?', 'Sí: tu marca se construye con las caras de tus clientes o empleados, una acción muy participativa que hemos montado para empresas, festivales e instituciones.'],
		['¿Podemos quedarnos el panel al terminar?', 'Sí, el panel terminado puede quedarse en tu oficina, tienda o casa como recuerdo.'],
		['¿Trabajáis fuera de Valencia?', 'Sí, en toda España y también en Andorra.'],
	],
};
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) + '</script>\n<!-- /wp:html -->';
const FAQ_BY_SLUG = { 'inicio-movida-360': 'home', 'videomaton-360-valencia': 'videomaton', 'espejo-magico-valencia': 'espejo', 'fotomosaico-valencia': 'fotomosaico', 'fotomaton-ibiza-valencia': 'ibiza', 'fotomaton-low-cost-valencia': 'lowcost', 'pack-espejo-magico-videomaton-360': 'duplex' };

/* ------------------------------------------------------------ HOME */
const mm = (k) => M[k];
const logo = (k, alt) => B('core/group', { style: { color: { background: '#ffffff' }, border: { radius: '14px' }, spacing: { padding: { top: '14px', bottom: '14px', left: '14px', right: '14px' } } }, layout: { type: 'constrained' } }, [
	B('core/image', { id: mm(k).id, url: mm(k).large, alt, sizeSlug: 'large', linkDestination: 'none', aspectRatio: '1', scale: 'contain' }),
]);
const badge = (k, alt, title, text) => card([
	B('core/image', { id: mm(k).id, url: mm(k).large, alt, sizeSlug: 'large', linkDestination: 'none', width: '120px', align: 'center' }),
	h(3, title, { textAlign: 'center', style: { typography: { fontSize: '1.2rem' } } }),
	muted(text, { align: 'center' }),
]);
const IG = (u, name) => `<a href="https://www.instagram.com/${u}/" target="_blank" rel="noreferrer noopener">${name}</a>`;
const home = {
	slug: 'inicio-movida-360', title: 'Movida 360: Marketing, Tours Virtuales y Eventos en Valencia', parent: 0,
	seo: { title: 'Movida 360 | Marketing, Tours Virtuales y Eventos en Valencia', desc: 'Agencia en Valencia: marketing digital, tours virtuales 360° como fotógrafos Google Street View Trusted y experiencias 360° para bodas y eventos. Servicio en toda España.', kw: 'Movida 360 Valencia' },
	featured: 1558,
	blocks: [
		hero({
			imgId: 1558, imgUrl: U + 'R0010300_20241101204923-scaled.jpg',
			eyebrowText: 'Estamos en Valencia · Damos servicio en toda España',
			h1: 'Marketing digital, tours virtuales 360° y eventos que dejan huella',
			intro: 'En Movida 360 ayudamos a que te encuentren en Google, a que te elijan antes de entrar y a que tus eventos se recuerden. Tres servicios, un mismo equipo.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			...sectionHead('Nuestros servicios', '¿Qué necesitas hoy?'),
			columns([
				card([img(mm('id1133').id, mm('id1133').large, 'Collage de fotografía gastronómica para redes sociales', '16/10'), h(3, 'Marketing digital', { style: { typography: { fontSize: '1.6rem' } } }), muted('SEO local, <a href="/marketing-digital/diseno-web-valencia/">diseño web</a>, gestión de redes sociales, fotografía de producto y campañas de captación de clientes.'), link('Ver marketing digital', '/marketing-digital/')]),
				card([img(mm('id1134').id, mm('id1134').large, 'Tour virtual 360 interactivo con flechas de navegación de Google Street View', '16/10'), h(3, 'Tours virtuales 360°', { style: { typography: { fontSize: '1.6rem' } } }), muted('Fotógrafos Google Street View Trusted: recorridos interactivos en Google Maps, ficha optimizada y pago al publicar.'), link('Ver tours virtuales', '/tours-virtuales/')]),
				card([photo('eventos-360-valencia-collage.webp', 'Collage de experiencias para eventos: videomatón 360, espejo mágico, fotomosaico y fotomatón', '16/10'), h(3, 'Eventos y experiencias 360°', { style: { typography: { fontSize: '1.6rem' } } }), muted('Videomatón 360°, espejo mágico, fotomatones y fotomosaico para bodas, festivales y eventos de empresa.'), link('Ver experiencias para eventos', '/eventos/')]),
			], '24px'),
		]),
		stats([['Desde 2020', 'Fotógrafos Google Street View Trusted'], ['+7 años', 'Animando bodas y eventos'], ['+10', 'Máquinas para eventos'], ['4 países', 'España, México, Argentina y Costa Rica']]),
		section(C.dark, [
			...sectionHead('Confianza', 'Certificados y acreditados', 'Trabajamos con las plataformas en las que tus clientes te buscan.'),
			columns([
				badge('id1118', 'Insignia oficial Google Street View Trusted Photographer', 'Google Street View Trusted', 'Fotógrafos de confianza de Google desde 2020: publicamos tours 360° directamente en Google Maps.'),
				badge('id1221', 'Insignia Meta Certified Community Manager', 'Meta Certified Community Manager', 'Certificación oficial de Meta en gestión de comunidades; además creamos campañas de anuncios en Facebook e Instagram.'),
				card([
					h(3, 'Nuestro perfil en Google', { textAlign: 'center', style: { typography: { fontSize: '1.2rem' } } }),
					muted('Lo que hacemos por nuestros clientes también lo hacemos por nosotros: consulta nuestra ficha y las opiniones de quienes ya han trabajado con nosotros.', { align: 'center' }),
					p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Ver reseñas en Google Maps →</strong></a>`, { align: 'center' }),
				]),
			], '24px'),
		]),
		section(C.dark2, [
			...sectionHead('Clientes', 'Marcas y negocios que confían en nosotros', 'Hemos trabajado con restaurantes, clínicas, alojamientos, empresas, festivales e instituciones.'),
			B('core/group', { layout: { type: 'constrained', contentSize: '620px' } }, [[['id1189', 'Logo de Nou Dent Clínicas Dentales'], ['id1195', 'Logo de Vitestetic'], ['id1206', 'Logo de La Torreta']],
				[['id1190', 'Logo de Napule Pizzeria Trattoria'], ['id1188', 'Logo de Sabbia'], ['id1197', 'Logo de El Tarantín Chiflado']]].map((row) =>
				B('core/columns', { isStackedOnMobile: false, style: { spacing: { blockGap: { top: '16px', left: '16px' } } } }, row.map(([k, alt]) => B('core/column', {}, [logo(k, alt)]))))),
			B('core/spacer', { height: '20px' }),
			muted('También: TransGlory, Mahou, Shop in Andorra Festival, Ayuntamiento de Mislata, MediterranIA, WAVEPOL, Cafetería Sa Calma, Clinic Sur, Villa The Rock, Delorean Lounge, Vandal Lounge y Duboh Lashes & Beauty.', { align: 'center' }),
		]),
		section(C.dark, [
			...sectionHead('Resultados', 'Negocios que ya crecen con nosotros en Google', 'Datos reales de los Perfiles de Empresa de nuestros clientes, comparados con el mismo mes del año anterior.'),
			columns([
				card([p('+30,6 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('llamadas desde Google · WAVEPOL, alquiler de barcos', { align: 'center' })]),
				card([p('+40,4 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('interacciones con el perfil · Cafetería Sa Calma', { align: 'center' })]),
				card([p('+46 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('interacciones con el perfil · Clinic Sur, Murcia', { align: 'center' })]),
			]),
			p('<a href="/tours-virtuales/#casos"><strong>Ver los casos completos →</strong></a>', { align: 'center' }),
		]),
		section(C.dark2, [
			columns([
				[photo('redes-sociales-fotografia-delorean-lounge-valencia.webp', 'Fotografía para redes sociales de Delorean Lounge en Valencia', '3/2')],
				[
					L.eyebrow('Redes sociales y fotografía', 'left'),
					h(2, 'Contenido que hace apetecer tu negocio'),
					muted('Gestionamos las redes de negocios de hostelería y belleza: estrategia, fotografía de producto, vídeo y publicación.'),
					p(`Algunas cuentas que llevamos: ${IG('deloreanlounge', 'Delorean Lounge')}, ${IG('vandal.lounge', 'Vandal Lounge')} y ${IG('duboh_lashesbeauty', 'Duboh Lashes & Beauty')}.`, { style: { color: { text: '#c9d2de' } } }),
					p('<a href="https://www.behance.net/anneglimar" target="_blank" rel="noreferrer noopener"><strong>Ver nuestro portafolio de fotografía y diseño en Behance →</strong></a>'),
					link('Ver gestión de redes sociales', '/marketing-digital/redes-sociales-valencia/'),
				],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Eventos', 'Bodas, festivales y eventos de empresa', 'Montamos, personalizamos y atendemos cada experiencia con nuestro equipo para que tú solo disfrutes.'),
			columns([
				[photo('fotomosaico-shop-in-andorra-festival.webp', 'Fotomosaico gigante en el Shop in Andorra Festival', '1')],
				[photo('espejo-magico-evento-ciudad-artes-valencia.webp', 'Espejo mágico con alfombra roja en un evento en Valencia', '1')],
				[photo('fotomaton-ibiza-personalizado-mahou.webp', 'Fotomatón Ibiza personalizado para Mahou', '1')],
			], '12px'),
			columns([
				[img(M.id1343.id, M.id1343.large, 'Invitada bailando en el videomatón 360 en una boda', '1')],
				[photo('fotomosaico-evento-empresa-transglory-invitados.webp', 'Invitados completando el fotomosaico de un evento de empresa', '1')],
				[photo('fotomaton-ibiza-boda-valencia.webp', 'Fotomatón Ibiza en una boda en Valencia', '1')],
			], '12px'),
			p('<a href="/eventos/"><strong>Ver todas las experiencias para eventos →</strong></a>', { align: 'center' }),
		]),
		section(C.dark2, [
			columns([
				[
					L.eyebrow('Quiénes somos', 'left'),
					h(2, 'Un equipo, tres especialidades'),
					muted('Empezamos en 2020 publicando tours virtuales para Google en Ecuador. Hoy tenemos presencia en Argentina, Costa Rica, México y España, y desde Valencia damos servicio a negocios y eventos de todo el país.'),
					muted('Unimos lo que sabemos de Google, del contenido visual y de los eventos para que tu marca se vea, se elija y se recuerde.'),
					p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Ver nuestras reseñas en Google →</strong></a>`),
				],
				[B('core/image', { id: 1613, url: 'https://movida360.eu/wp-content/uploads/2026/11/revista-asinomas-movida-360-street-view-trusted-880x1024.webp', alt: 'Equipo de Movida 360 con chaquetas de Google Street View Trusted', caption: 'Nuestro equipo en la revista Asínomás (Ecuador).', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas habituales sobre Movida 360'),
			...faq(FAQS.home),
		]),
		ctaBand('¿Empezamos?', 'Cuéntanos qué necesitas y te preparamos una propuesta sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
		section(C.dark, [
			B('core/image', { id: mm('id1477').id, url: mm('id1477').url, alt: 'Financiado por la Unión Europea NextGenerationEU, Gobierno de España, Red.es y Kit Digital', sizeSlug: 'full', linkDestination: 'none', align: 'center' }),
		], { pad: '24px' }),
	],
};

/* ------------------------------------------------------------ VIDEOMATÓN */
const videomaton = {
	slug: 'videomaton-360-valencia', title: 'Videomatón 360 en Valencia', parent: 1594,
	seo: { title: 'Alquiler de Videomatón 360 en Valencia | Movida 360', desc: 'Alquiler de videomatón 360° en Valencia para bodas, comuniones y eventos de empresa: vídeos en cámara lenta, música y diseño personalizado. Pide presupuesto.', kw: 'videomatón 360 Valencia' },
	featured: M.id1343.id,
	blocks: [
		hero({
			imgId: M.id1343.id, imgUrl: M.id1343.url,
			eyebrowText: 'Eventos · Videomatón 360°',
			h1: 'Alquiler de videomatón 360° en Valencia',
			intro: 'La plataforma giratoria que convierte a tus invitados en protagonistas: vídeos 360° en cámara lenta, con música y tu diseño, listos para compartir en redes en segundos.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			columns([
				[video('videomaton-360-valencia-hd.mp4', 'videomaton-360-valencia-hd-poster.webp')],
				[
					L.eyebrow('Cómo funciona', 'left'),
					h(2, 'Sube, gira y comparte'),
					muted('Tus invitados se suben a la plataforma, la cámara gira a su alrededor y en segundos tienen su vídeo con efectos, música y la plantilla de tu evento.'),
					B('core/list', {}, ['Plataforma de 80 cm para 2 a 4 personas', 'Vídeos ilimitados durante todo el servicio', 'Cámara lenta, cámara rápida y boomerang', 'La música que tú elijas', 'Superposiciones con vuestros nombres, fecha o logo', 'Escanean el QR y descargan su vídeo al momento para compartirlo en redes', 'Montaje, recogida y asistente durante todo el evento'].map((t) => B('core/list-item', { content: t }))),
				],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Nuestro videomatón', 'Así es el videomatón 360° de Movida 360'),
			columns([
				[B('core/image', { id: M.id1355.id, url: M.id1355.large, alt: 'Videomatón 360 de Movida 360 para bodas y eventos', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
				[B('core/image', { id: M.id1356.id, url: M.id1356.large, alt: 'Videomatón 360 para eventos: vídeos ilimitados, atrezo, azafatas y tecnología QR', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
				[B('core/image', { id: M.id1354.id, url: M.id1354.large, alt: 'Videomatón 360 de Movida 360: plataforma de 80 cm para 2 a 4 personas', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
			]),
			B('core/spacer', { height: '24px' }),
			columns([
				[img(M.id1343.id, M.id1343.large, 'Invitada bailando en el videomatón 360 de Movida 360 en una boda', '4/5')],
				[img(M.id1342.id, M.id1342.large, 'Invitados grabando un vídeo en el videomatón 360 con aro de luz', '4/5')],
				[img(M.id1341.id, M.id1341.large, 'Pareja en la plataforma del videomatón 360 en un evento en Valencia', '4/5')],
			]),
		]),
		section(C.dark2, [
			...sectionHead('Opciones', 'Elige tu videomatón 360°'),
			columns([
				price('2 horas', 'Ideal para 20–80 invitados', ['Plataforma 360°', 'Música y plantilla personalizadas', 'Instalación y recogida', 'Asistente durante todo el servicio'], null),
				price('3 horas', 'Ideal para 80–120 invitados', ['Plataforma 360°', 'Música y plantilla personalizadas', 'Instalación y recogida', 'Asistente durante todo el servicio'], null),
				price('Pack Dúplex', 'Videomatón 360° + espejo mágico', ['Las dos experiencias más pedidas', 'Perfecto para bodas y eventos grandes', 'Asistentes para operar las dos máquinas'], null),
			]),
			PRICE_NOTE,
		]),
		section(C.dark, [
			...sectionHead('Para quién', 'Perfecto para cualquier celebración'),
			...grid([
				card([h(3, 'Bodas', A3), muted('El momento más viral de la noche, con vuestros nombres y la fecha en cada vídeo.')]),
				card([h(3, 'Comuniones y cumpleaños', A3), muted('Diversión asegurada para pequeños y mayores.')]),
				card([h(3, 'Eventos de empresa', A3), muted('Tu logo en cada vídeo: contenido de marca que tus invitados comparten.')]),
				card([h(3, 'Fallas y fiestas', A3), muted('La atracción que llena la pista en casales y fiestas populares.')]),
			], 4),
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el videomatón 360°'),
			...faq(FAQS.videomaton),
		]),
		crossEventos('/eventos/videomaton-360-valencia/'),
		ctaBand('¿Tienes fecha?', 'Consulta disponibilidad para tu evento sin compromiso.', [['Consultar disponibilidad', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ ESPEJO */
const espejo = {
	slug: 'espejo-magico-valencia', title: 'Espejo Mágico en Valencia', parent: 1594,
	seo: { title: 'Alquiler de Espejo Mágico en Valencia | Movida 360', desc: 'Alquiler de espejo mágico para bodas y eventos en Valencia: fotos impresas al momento sin límite, atrezo, alfombra roja y álbum. Pide presupuesto.', kw: 'espejo mágico Valencia' },
	featured: m('espejo-magico-valencia-photocall-poster.webp').id,
	blocks: [
		hero({
			imgId: m('espejo-magico-evento-ciudad-artes-valencia.webp').id, imgUrl: m('espejo-magico-evento-ciudad-artes-valencia.webp').url,
			eyebrowText: 'Eventos · Espejo mágico',
			h1: 'Alquiler de espejo mágico para bodas y eventos en Valencia',
			intro: 'Un espejo interactivo de cuerpo entero que anima a tus invitados a posar y les entrega sus fotos impresas al instante. Elegancia y diversión en el mismo rincón.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			columns([
				[video('espejo-magico-valencia-hd.mp4', 'espejo-magico-valencia-hd-poster.webp', '360px')],
				[
					L.eyebrow('La experiencia', 'left'),
					h(2, 'Posa, sonríe y llévate tu foto'),
					muted('El espejo guía a tus invitados con animaciones en pantalla y les imprime la foto en segundos, con la plantilla de tu evento.'),
					muted('Plantillas desde 10×15 para fotos más formales hasta tiras de 15×5 con 3 poses diferentes, que además generan un GIF animado que te enviamos después del evento.'),
					muted('Si no tienes logo, te diseñamos la plantilla gratis con los nombres de los novios o del homenajeado.'),
				],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Galería', 'Nuestro espejo mágico en eventos reales'),
			columns([
				[photo('espejo-magico-evento-ciudad-artes-valencia.webp', 'Espejo mágico con marco dorado, alfombra roja y postes en un evento en Valencia', '3/4')],
				[photo('espejo-magico-marco-dorado-alfombra-roja.webp', 'Espejo mágico de marco dorado preparado con alfombra roja', '3/4')],
			]),
			B('core/spacer', { height: '24px' }),
			h(3, 'Tiras de fotos de nuestros eventos', { textAlign: 'center' }),
			columns([
				[strip('tira-fotos-espejo-magico-pareja-boda.webp', 'Tira de fotos completa con el diseño de una boda')],
				[strip('tira-fotos-espejo-magico-boda-navidad.webp', 'Tira de fotos de una pareja en una boda navideña')],
				[strip('tira-fotos-espejo-magico-evento-empresa-pareja.webp', 'Tira de fotos completa con el logo de un evento de empresa')],
			]),
		]),
		section(C.dark2, [
			...sectionHead('Opciones', 'Packs de espejo mágico'),
			columns([
				price('Pack Pro', 'Hasta 2 horas', ['2 horas de servicio', 'Fotos impresas al momento y sin límite', 'Atrezo: gorros, gafas y disfraces', 'Dos asistentes en el evento', 'Alfombra roja y postes VIP', 'Enlace de descarga de las fotos', 'Álbum de fotos', 'Transporte gratis a menos de 20 km de Torrent'], null),
				price('Pack Premium', 'Hasta 3 horas', ['3 horas de servicio', 'Fotos impresas al momento y sin límite', 'Atrezo: gorros, gafas y disfraces', 'Dos asistentes en el evento', 'Photocall de fondo', 'Alfombra roja y postes VIP', 'Enlace de descarga y álbum de fotos', 'Transporte gratis, sin importar la distancia'], null),
			]),
			PRICE_NOTE,
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el espejo mágico'),
			...faq(FAQS.espejo),
		]),
		crossEventos('/eventos/espejo-magico-valencia/'),
		ctaBand('Reserva tu espejo mágico', 'Consulta disponibilidad para tu fecha sin compromiso.', [['Consultar disponibilidad', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ FOTOMOSAICO */
const fotomosaico = {
	slug: 'fotomosaico-valencia', title: 'Fotomosaico para Eventos en Valencia', parent: 1594,
	seo: { title: 'Fotomosaico para Eventos y Empresas en Valencia | Movida 360', desc: 'Fotomosaico gigante para eventos de empresa, festivales y bodas: las fotos de tus invitados forman tu logo o una gran imagen. Valencia, toda España y Andorra.', kw: 'fotomosaico Valencia' },
	featured: m('fotomosaico-shop-in-andorra-festival.webp').id,
	blocks: [
		hero({
			imgId: m('fotomosaico-evento-empresa-transglory-invitados.webp').id, imgUrl: m('fotomosaico-evento-empresa-transglory-invitados.webp').url,
			eyebrowText: 'Eventos · Fotomosaico',
			h1: 'Fotomosaico gigante para eventos y empresas',
			intro: 'Cada invitado se hace una foto, la recibe impresa y la coloca en su casilla. Al final del evento, todas juntas revelan tu logo o la imagen que elijas.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			...sectionHead('Cómo funciona', 'Una obra colectiva en directo'),
			...steps([
				['Diseño', 'Elegimos contigo la imagen final: tu logo, un lema o una foto.'],
				['Fotos', 'Los invitados se fotografían y reciben su pieza impresa con una coordenada.'],
				['Montaje', 'Cada uno coloca su foto en el panel numerado, casilla a casilla.'],
				['Revelación', 'La imagen final aparece ante todos: un recuerdo único del evento.'],
			]),
		]),
		section(C.dark, [
			...sectionHead('Proyectos reales', 'Fotomosaicos que hemos montado'),
			...grid([
				card([photo('fotomosaico-shop-in-andorra-festival.webp', 'Fotomosaico gigante terminado en el Shop in Andorra Festival', '4/5'), h(3, 'Shop in Andorra Festival', A3), muted('Fotomosaico gigante terminado, con la imagen de la campaña del festival.')]),
				card([photo('fotomosaico-evento-empresa-transglory-invitados.webp', 'Invitados colocando sus fotos en el fotomosaico de un evento de empresa', '4/5'), h(3, 'Evento de empresa · TransGlory', A3), muted('Los asistentes completan el logo de la empresa durante la celebración.')]),
				card([photo('fotomosaico-gigante-ayuntamiento-mislata.webp', 'Fotomosaico gigante para un evento del Ayuntamiento de Mislata', '4/5'), h(3, 'Ayuntamiento de Mislata', A3), muted('Panel gigante para una jornada municipal al aire libre.')]),
			], 3),
			B('core/spacer', { height: '24px' }),
			columns([
				[photo('fotomosaico-evento-empresa-noche.webp', 'Fotomosaico de un evento de empresa por la noche', '3/4')],
				[photo('fotomosaico-invitados-colocando-fotos.webp', 'Invitados colocando sus fotos en el fotomosaico', '3/4')],
				[photo('fotomosaico-evento-empresa-transglory-montaje.webp', 'Panel de fotomosaico preparado para un evento de empresa', '3/4')],
			]),
		]),
		section(C.dark2, [
			...sectionHead('Ideal para', '¿Por qué un fotomosaico?'),
			...grid([
				card([h(3, 'Marca en el centro', A3), muted('Tu logo se construye con las caras de tus clientes o empleados: imposible de olvidar.')]),
				card([h(3, 'Participación total', A3), muted('Todos los invitados forman parte de la obra final.')]),
				card([h(3, 'Recuerdo para siempre', A3), muted('El panel terminado puede quedarse en tu oficina, tienda o casa.')]),
			], 3),
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el fotomosaico'),
			...faq(FAQS.fotomosaico),
		]),
		crossEventos('/eventos/fotomosaico-valencia/'),
		ctaBand('¿Quieres un fotomosaico en tu evento?', 'Cuéntanos tu idea y te preparamos una propuesta.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};


/* ------------------------------------------------------------ FOTOMATÓN IBIZA */
const strips2 = () => columns([
	[strip('tira-fotos-boda-atrezo-julia-javi.webp', 'Tira de fotos de una boda con atrezo')],
	[strip('tira-fotos-evento-empresa-vip-mediterrania.webp', 'Tira de fotos de un evento de empresa con cartel VIP')],
	[strip('tira-fotos-boda-grupo-sombreros.webp', 'Tira de fotos de un grupo con sombreros en una boda')],
]);
const strips = () => columns([
	[strip('tira-fotos-fotomaton-evento-empresa.webp', 'Tira de fotos de fotomatón con el logo de una empresa')],
	[strip('tira-fotos-fotomaton-boda.webp', 'Tira de fotos de fotomatón con diseño de boda')],
	[strip('tira-fotos-fotomaton-boda-personalizada.webp', 'Tira de fotos de fotomatón personalizada para una boda')],
]);
const ibiza = {
	slug: 'fotomaton-ibiza-valencia', title: 'Fotomatón Ibiza en Valencia', parent: 1594,
	seo: { title: 'Fotomatón Ibiza para Bodas y Eventos en Valencia | Movida 360', desc: 'Alquiler de fotomatón Ibiza con marco LED en Valencia: fotos impresas al momento y sin límite, atrezo, alfombra roja, asistente y diseño personalizado.', kw: 'fotomatón Ibiza Valencia' },
	featured: m('fotomaton-ibiza-boda-valencia.webp').id,
	blocks: [
		hero({
			imgId: m('fotomaton-ibiza-evento-noche.webp').id, imgUrl: m('fotomaton-ibiza-evento-noche.webp').url,
			eyebrowText: 'Eventos · Fotomatón Ibiza',
			h1: 'Fotomatón Ibiza para bodas y eventos en Valencia',
			intro: 'Nuestro fotomatón de columna con marco LED: pantalla táctil, fotos impresas al momento y sin límite, y un diseño a juego con tu evento o tu marca.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			columns([
				[video('fotomaton-ibiza-valencia-funcionamiento.mp4', 'fotomaton-ibiza-valencia-funcionamiento-poster.webp', '340px')],
				[
					L.eyebrow('La experiencia', 'left'),
					h(2, 'Fotos impresas al momento, sin límite'),
					muted('Tus invitados eligen formato, posan con el atrezo y se llevan su foto impresa en segundos.'),
					muted('Plantillas desde 10×15 para fotos más formales hasta tiras de 15×5 con 3 poses diferentes, que además generan un GIF animado que te enviamos después del evento.'),
					muted('Si no tienes logo, te diseñamos la plantilla gratis con los nombres de los novios o del homenajeado.'),
				],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Galería', 'El fotomatón Ibiza en eventos reales'),
			...grid([
				photo('fotomaton-ibiza-boda-valencia.webp', 'Invitados usando el fotomatón Ibiza en una boda', '3/4'),
				photo('fotomaton-ibiza-personalizado-mahou.webp', 'Fotomatón Ibiza personalizado para un evento de Mahou', '3/4'),
				photo('fotomaton-ibiza-montaje-atrezo-alfombra.webp', 'Montaje del fotomatón Ibiza con atrezo y alfombra iluminada', '3/4'),
			], 3),
			B('core/spacer', { height: '24px' }),
			muted('También lo personalizamos para marcas: vinilo de la columna, pantallas de bienvenida y plantillas con tu logo.', { align: 'center' }),
		]),
		section(C.dark2, [
			...sectionHead('Qué incluye', 'Todo listo para que solo disfrutes'),
			columns([
				price('Fotomatón Ibiza', 'Hasta 3 horas', ['Fotos impresas al momento y sin límite', 'Atrezo: gorros, gafas y disfraces', 'Alfombra roja y postes VIP', 'Asistente durante todo el evento', 'Enlace de descarga de las fotos', 'Álbum de fotos gestionado por los invitados', 'Transporte gratis a menos de 20 km de Torrent'], null),
			]),
			PRICE_NOTE,
		]),
		section(C.dark, [
			...sectionHead('Recuerdos', 'Tiras de fotos personalizadas'),
			strips(),
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el fotomatón Ibiza'),
			...faq(FAQS.ibiza),
		]),
		crossEventos('/eventos/fotomaton-ibiza-valencia/'),
		ctaBand('Reserva tu fotomatón Ibiza', 'Consulta disponibilidad para tu fecha sin compromiso.', [['Consultar disponibilidad', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ FOTOMATÓN LOW COST */
const lowcost = {
	slug: 'fotomaton-low-cost-valencia', title: 'Fotomatón Low Cost en Valencia', parent: 1594,
	seo: { title: 'Fotomatón Low Cost en Valencia | Movida 360', desc: 'Fotomatón low cost para cumpleaños, comuniones y fiestas en Valencia: fotos impresas sin límite, fotos digitales al instante, vídeos entrevista 4K y asistente.', kw: 'fotomatón low cost Valencia' },
	featured: m('fotomaton-low-cost-valencia-evento.webp').id,
	blocks: [
		hero({
			imgId: m('fotomaton-low-cost-valencia-evento.webp').id, imgUrl: m('fotomaton-low-cost-valencia-evento.webp').url,
			eyebrowText: 'Eventos · Fotomatón low cost',
			h1: 'Fotomatón low cost en Valencia',
			intro: 'La forma más sencilla de tener fotomatón en tu fiesta: compacto, fácil de usar y con fotos impresas sin límite. Perfecto para cumpleaños, comuniones y celebraciones.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			...sectionHead('Qué incluye', 'Sencillo, pero completo'),
			columns([
				price('Fotomatón low cost', 'Hasta 3 horas', ['Fotos impresas al momento y sin límite', 'Envío de fotos digitales al instante', 'Vídeos entrevista en 4K', 'Atrezo: gorros y gafas', 'Asistente durante todo el evento', 'Enlace de descarga de las fotos', 'Álbum de fotos gestionado por los invitados', 'Transporte gratis a menos de 20 km de Torrent'], null),
			]),
			PRICE_NOTE,
		]),
		section(C.dark, [
			...sectionHead('En acción', 'Nuestro fotomatón low cost en una fiesta real'),
			columns([
				[photo('fotomaton-low-cost-valencia-evento.webp', 'Fotomatón low cost con alfombra roja y postes en un cumpleaños en Valencia', '3/4')],
				[photo('fotomaton-low-cost-cumpleanos-valencia.webp', 'Nuevo fotomatón low cost montado en una fiesta de 18 cumpleaños', '3/4')],
			], '24px'),
		]),
		section(C.dark2, [
			...sectionHead('Recuerdos', 'Tiras de fotos con tu diseño'),
			strips2(),
		]),
		section(C.dark, [
			...sectionHead('Ideal para', '¿Cuándo elegir el fotomatón low cost?'),
			...grid([
				card([h(3, 'Cumpleaños', A3), muted('Diversión para todas las edades sin complicaciones.')]),
				card([h(3, 'Comuniones y bautizos', A3), muted('Un recuerdo impreso para cada familia invitada.')]),
				card([h(3, 'Fiestas y celebraciones', A3), muted('Cuando quieres fotomatón con un formato más compacto.')]),
			], 3),
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el fotomatón low cost'),
			...faq(FAQS.lowcost),
		]),
		crossEventos('/eventos/fotomaton-low-cost-valencia/'),
		ctaBand('¿Quieres un fotomatón en tu fiesta?', 'Pídenos presupuesto sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ PACK DÚPLEX */
const duplex = {
	slug: 'pack-espejo-magico-videomaton-360', title: 'Pack Espejo Mágico + Videomatón 360', parent: 1594,
	seo: { title: 'Pack Espejo Mágico + Videomatón 360 en Valencia | Movida 360', desc: 'Pack Dúplex para bodas y eventos en Valencia: espejo mágico con fotos impresas y videomatón 360° en cámara lenta, con asistentes para las dos máquinas.', kw: 'espejo mágico y videomatón 360' },
	featured: m('videomaton-360-valencia-boda-baile.webp').id,
	blocks: [
		hero({
			imgId: m('espejo-magico-evento-ciudad-artes-valencia.webp').id, imgUrl: m('espejo-magico-evento-ciudad-artes-valencia.webp').url,
			eyebrowText: 'Eventos · Pack Dúplex',
			h1: 'Pack espejo mágico + videomatón 360° en Valencia',
			intro: 'Las dos experiencias más pedidas en el mismo evento: fotos impresas al instante en el espejo mágico y vídeos 360° en cámara lenta para compartir en redes.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			columns([
				card([video('espejo-magico-valencia-cuadrado.mp4', 'espejo-magico-valencia-cuadrado-poster.webp'), h(3, 'Espejo mágico', A3), muted('Fotos impresas al momento y sin límite, con atrezo, alfombra roja y tu diseño.'), link('Ver espejo mágico', '/eventos/espejo-magico-valencia/')]),
				card([video('videomaton-360-valencia-hd.mp4', 'videomaton-360-valencia-hd-poster.webp'), h(3, 'Videomatón 360°', A3), muted('Vídeos en cámara lenta con música y plantilla, descargables al momento con un QR.'), link('Ver videomatón 360°', '/eventos/videomaton-360-valencia/')]),
			], '28px'),
		]),
		section(C.dark, [
			...sectionHead('Por qué el pack', 'El doble de diversión, una sola reserva'),
			...grid([
				card([h(3, 'Recuerdo impreso y vídeo viral', A3), muted('Tus invitados se llevan la foto en papel y el vídeo en el móvil.')]),
				card([h(3, 'Sin colas', A3), muted('Dos experiencias repartidas en el espacio: más invitados disfrutando a la vez.')]),
				card([h(3, 'Asistentes para las dos máquinas', A3), muted('Nuestro equipo opera cada experiencia durante todo el evento.')]),
			], 3),
			PRICE_NOTE,
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el Pack Dúplex'),
			...faq(FAQS.duplex),
		]),
		crossEventos('/eventos/pack-espejo-magico-videomaton-360/'),
		ctaBand('Reserva el Pack Dúplex', 'Consulta disponibilidad para tu fecha sin compromiso.', [['Consultar disponibilidad', CONTACT], ['603 603 668', TEL]]),
	],
};

const pages = [home, videomaton, espejo, fotomosaico, ibiza, lowcost, duplex].map((pg) => ({ ...pg, content: render(pg.blocks) + '\n\n' + faqSchema(FAQS[FAQ_BY_SLUG[pg.slug]]), blocks: undefined }));
require('fs').writeFileSync(__dirname + '/subpages.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length));
