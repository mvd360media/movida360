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
const video = (f, poster) => B('core/video', { id: m(f).id, src: m(f).url, poster: m(poster).url, controls: true, preload: 'none', playsInline: true });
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
		['Fotomatón', 'Fotos ilimitadas, atrezo y tiras personalizadas.', '/eventos/fotomatones-valencia/'],
		['Fotomosaico', 'Las fotos de tus invitados forman una gran imagen.', '/eventos/fotomosaico-valencia/'],
	].filter(([, , u]) => u !== exclude).map(([t, d, u]) => card([h(3, t, A3), muted(d), link('Ver ' + t.toLowerCase(), u)]))),
]);
const PRICE_NOTE = p('Cada evento es distinto: pídenos presupuesto y te lo preparamos a medida. Transporte gratuito a menos de 20 km de Torrent.', { align: 'center', style: { typography: { fontSize: '13px' }, color: { text: '#9aa6b5' } } });

/* ------------------------------------------------------------ HOME */
const home = {
	slug: 'inicio-movida-360', title: 'Movida 360: Marketing, Tours Virtuales y Eventos en Valencia', parent: 0,
	seo: { title: 'Movida 360 | Marketing, Tours Virtuales y Eventos en Valencia', desc: 'Agencia en Torrent (Valencia): marketing digital, tours virtuales 360° para Google Street View y experiencias 360° para bodas y eventos. Trabajamos en toda España.', kw: 'Movida 360 Valencia' },
	featured: 1558,
	blocks: [
		hero({
			imgId: 1558, imgUrl: U + 'R0010300_20241101204923-scaled.jpg',
			eyebrowText: 'Torrent, Valencia · Trabajamos en toda España',
			h1: 'Marketing digital, tours virtuales 360° y eventos que dejan huella',
			intro: 'En Movida 360 ayudamos a que te encuentren en Google, a que te elijan antes de entrar y a que tus eventos se recuerden. Tres servicios, un mismo equipo.',
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			...sectionHead('Nuestros servicios', '¿Qué necesitas hoy?'),
			columns([
				card([img(1529, U + 'tirando-foto-1024x683.webp', 'Fotografía de producto para redes sociales', '16/10'), h(3, 'Marketing digital', { style: { typography: { fontSize: '1.6rem' } } }), muted('SEO local, diseño web, redes sociales y captación de clientes para negocios que quieren crecer.'), link('Ver marketing digital', '/marketing-digital/')]),
				card([img(1561, U + 'R0010314_20241115122220-1024x512.jpg', 'Tour virtual 360 de un restaurante en Google Maps', '16/10'), h(3, 'Tours virtuales 360°', { style: { typography: { fontSize: '1.6rem' } } }), muted('Fotógrafos Google Street View Trusted: tu negocio en Google Maps, ficha optimizada y pago al publicar.'), link('Ver tours virtuales', '/tours-virtuales/')]),
				card([photo('videomaton-360-valencia-boda-poster.webp', 'Videomatón 360 en una boda en Valencia', '16/10'), h(3, 'Eventos y experiencias 360°', { style: { typography: { fontSize: '1.6rem' } } }), muted('Videomatón 360°, espejo mágico, fotomatón y fotomosaico para bodas y eventos de empresa.'), link('Ver experiencias para eventos', '/eventos/')]),
			], '24px'),
		]),
		stats([['Desde 2020', 'Fotógrafos Google Street View Trusted'], ['+7 años', 'Animando bodas y eventos'], ['+10', 'Máquinas para eventos'], ['Toda España', 'Y también Andorra']]),
		section(C.dark, [
			...sectionHead('Resultados', 'Clientes que ya crecen con nosotros', 'Datos reales de los Perfiles de Empresa de Google de nuestros clientes, comparados con el mismo mes del año anterior.'),
			columns([
				card([p('+30,6 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('llamadas desde Google · WAVEPOL, alquiler de barcos', { align: 'center' })]),
				card([p('+40,4 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('interacciones con el perfil · Cafetería Sa Calma', { align: 'center' })]),
				card([p('+46 %', { align: 'center', textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800' } } }), muted('interacciones con el perfil · Clinic Sur, Murcia', { align: 'center' })]),
			]),
			p('<a href="/tours-virtuales/#casos"><strong>Ver los casos completos →</strong></a>', { align: 'center' }),
		]),
		section(C.dark2, [
			...sectionHead('Eventos', 'Experiencias que tus invitados no olvidan'),
			columns([
				[photo('fotomosaico-shop-in-andorra-festival.webp', 'Fotomosaico gigante terminado en el Shop in Andorra Festival', '4/5')],
				[
					L.eyebrow('Han confiado en nosotros', 'left'),
					h(2, 'Bodas, festivales y eventos de empresa'),
					muted('Del Shop in Andorra Festival a eventos corporativos y municipales: montamos, personalizamos y atendemos cada experiencia para que tú solo disfrutes.'),
					muted('Videomatón 360°, espejo mágico, fotomatón y fotomosaico, con tu diseño o el logo de tu marca.'),
					link('Ver todas las experiencias', '/eventos/'),
				],
			], '40px'),
		]),
		section(C.dark, [
			columns([
				[
					L.eyebrow('Quiénes somos', 'left'),
					h(2, 'Un equipo, tres especialidades'),
					muted('Empezamos en 2020 publicando tours virtuales para Google en Ecuador y hoy trabajamos desde Torrent (Valencia) para negocios y eventos de toda España.'),
					muted('Unimos lo que sabemos de Google, del contenido visual y de los eventos para que tu marca se vea, se elija y se recuerde.'),
					p(`<a href="${GMAPS}" target="_blank" rel="noreferrer noopener"><strong>Ver nuestras reseñas en Google →</strong></a>`),
				],
				[B('core/image', { id: 1613, url: 'https://movida360.eu/wp-content/uploads/2026/11/revista-asinomas-movida-360-street-view-trusted-880x1024.webp', alt: 'Equipo de Movida 360 con chaquetas de Google Street View Trusted', caption: 'Nuestro equipo en la revista Asínomás (Ecuador).', sizeSlug: 'large', linkDestination: 'none', style: { border: { radius: '12px' } } })],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas habituales'),
			...faq([
				['¿Dónde está Movida 360?', 'Estamos en Carrer del Camp de Morvedre, 22, 46900 Torrent (Valencia), y trabajamos en toda España.'],
				['¿Puedo contratar varios servicios a la vez?', 'Sí. Muchos clientes combinan tour virtual, ficha de Google y redes sociales, o varias experiencias en un mismo evento.'],
				['¿Cómo pido presupuesto?', 'Llámanos al 603 603 668 o escríbenos desde la página de contacto y te respondemos con una propuesta a medida.'],
			]),
		]),
		ctaBand('¿Empezamos?', 'Cuéntanos qué necesitas y te preparamos una propuesta sin compromiso.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

/* ------------------------------------------------------------ VIDEOMATÓN */
const videomaton = {
	slug: 'videomaton-360-valencia', title: 'Videomatón 360 en Valencia', parent: 1594,
	seo: { title: 'Alquiler de Videomatón 360 en Valencia | Movida 360', desc: 'Alquiler de videomatón 360° en Valencia para bodas, comuniones y eventos de empresa: vídeos en cámara lenta, música y diseño personalizado. Pide presupuesto.', kw: 'videomatón 360 Valencia' },
	featured: m('videomaton-360-valencia-boda-poster.webp').id,
	blocks: [
		hero({
			imgId: m('videomaton-360-valencia-boda-poster.webp').id, imgUrl: m('videomaton-360-valencia-boda-poster.webp').url,
			eyebrowText: 'Eventos · Videomatón 360°',
			h1: 'Alquiler de videomatón 360° en Valencia',
			intro: 'La plataforma giratoria que convierte a tus invitados en protagonistas: vídeos 360° en cámara lenta, con música y tu diseño, listos para compartir en redes en segundos.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			columns([
				[video('videomaton-360-valencia-boda.mp4', 'videomaton-360-valencia-boda-poster.webp')],
				[
					L.eyebrow('Cómo funciona', 'left'),
					h(2, 'Sube, gira y comparte'),
					muted('Tus invitados se suben a la plataforma, la cámara gira a su alrededor y en segundos tienen su vídeo con efectos, música y la plantilla de tu evento.'),
					B('core/list', {}, ['Cámara lenta, cámara rápida y boomerang', 'La música que tú elijas', 'Superposiciones con vuestros nombres, fecha o logo', 'Envío inmediato al móvil para compartir en redes', 'Montaje, recogida y asistente durante todo el evento'].map((t) => B('core/list-item', { content: t }))),
				],
			], '40px'),
		]),
		section(C.dark, [
			...sectionHead('Opciones', 'Elige tu videomatón 360°'),
			columns([
				price('2 horas', 'Ideal para 20–80 invitados', ['Plataforma 360°', 'Música y plantilla personalizadas', 'Instalación y recogida', 'Asistente durante todo el servicio'], null),
				price('3 horas', 'Ideal para 80–120 invitados', ['Plataforma 360°', 'Música y plantilla personalizadas', 'Instalación y recogida', 'Asistente durante todo el servicio'], null),
				price('Pack Dúplex', 'Videomatón 360° + espejo mágico', ['Las dos experiencias más pedidas', 'Perfecto para bodas y eventos grandes', 'Asistentes para operar las dos máquinas'], null),
			]),
			PRICE_NOTE,
		]),
		section(C.dark2, [
			...sectionHead('Para quién', 'Perfecto para cualquier celebración'),
			...grid([
				card([h(3, 'Bodas', A3), muted('El momento más viral de la noche, con vuestros nombres y la fecha en cada vídeo.')]),
				card([h(3, 'Comuniones y cumpleaños', A3), muted('Diversión asegurada para pequeños y mayores.')]),
				card([h(3, 'Eventos de empresa', A3), muted('Tu logo en cada vídeo: contenido de marca que tus invitados comparten.')]),
				card([h(3, 'Fallas y fiestas', A3), muted('La atracción que llena la pista en casales y fiestas populares.')]),
			], 4),
		]),
		section(C.dark, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el videomatón 360°'),
			...faq([
				['¿Cuánto espacio necesita?', 'Te indicamos el espacio exacto según la plataforma que elijas; además, solo hace falta una toma de corriente cercana.'],
				['¿Cuántas personas caben en la plataforma?', 'Depende del modelo: te recomendamos la plataforma adecuada según el número de invitados.'],
				['¿Cómo reciben los invitados sus vídeos?', 'Al momento, en su móvil, listos para publicar en redes sociales.'],
				['¿Se puede personalizar?', 'Sí: música, plantilla con nombres, fecha o logo de tu empresa.'],
			]),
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
			imgId: m('espejo-magico-valencia-photocall-poster.webp').id, imgUrl: m('espejo-magico-valencia-photocall-poster.webp').url,
			eyebrowText: 'Eventos · Espejo mágico',
			h1: 'Alquiler de espejo mágico para bodas y eventos en Valencia',
			intro: 'Un espejo interactivo de cuerpo entero que anima a tus invitados a posar y les entrega sus fotos impresas al instante. Elegancia y diversión en el mismo rincón.',
			ctas: [['Consultar disponibilidad', CONTACT], ['Llamar: 603 603 668', TEL, true]],
		}),
		section(C.dark2, [
			columns([
				[video('espejo-magico-valencia-photocall.mp4', 'espejo-magico-valencia-photocall-poster.webp')],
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
			...sectionHead('Opciones', 'Packs de espejo mágico'),
			columns([
				price('Pack Pro', 'Hasta 2 horas', ['2 horas de servicio', 'Fotos impresas al momento y sin límite', 'Atrezo: gorros, gafas y disfraces', 'Dos asistentes en el evento', 'Alfombra roja y postes VIP', 'Enlace de descarga de las fotos', 'Álbum de fotos', 'Transporte gratis a menos de 20 km de Torrent'], null),
				price('Pack Premium', 'Hasta 3 horas', ['3 horas de servicio', 'Fotos impresas al momento y sin límite', 'Atrezo: gorros, gafas y disfraces', 'Dos asistentes en el evento', 'Photocall de fondo', 'Alfombra roja y postes VIP', 'Enlace de descarga y álbum de fotos', 'Transporte gratis, sin importar la distancia'], null),
			]),
			PRICE_NOTE,
		]),
		section(C.dark2, [
			...sectionHead('Preguntas frecuentes', 'Dudas sobre el espejo mágico'),
			...faq([
				['¿Las fotos tienen límite?', 'No: en todos los packs las impresiones son ilimitadas durante el servicio.'],
				['¿Podemos personalizar la plantilla?', 'Sí, con tu logo o, si no tienes, te la diseñamos gratis con vuestros nombres y la fecha.'],
				['¿Qué necesitáis en el lugar?', 'Un espacio para la instalación y una toma de corriente; te confirmamos las medidas al reservar.'],
				['¿Se puede combinar con el videomatón 360°?', 'Sí, con el Pack Dúplex: espejo mágico y videomatón 360° en el mismo evento.'],
			]),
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
			...faq([
				['¿Cuántas fotos necesita un fotomosaico?', 'Depende del tamaño del panel; lo dimensionamos según el número de invitados de tu evento.'],
				['¿Cómo se calcula el tamaño del panel?', 'Lo dimensionamos contigo según el número de invitados y la duración del evento.'],
				['¿Trabajáis fuera de Valencia?', 'Sí, en toda España y también en Andorra.'],
			]),
		]),
		crossEventos('/eventos/fotomosaico-valencia/'),
		ctaBand('¿Quieres un fotomosaico en tu evento?', 'Cuéntanos tu idea y te preparamos una propuesta.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
};

const pages = [home, videomaton, espejo, fotomosaico].map((pg) => ({ ...pg, content: render(pg.blocks), blocks: undefined }));
require('fs').writeFileSync(__dirname + '/subpages.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length));
