// Páginas de tours virtuales por sector (hijas de /tours-virtuales/)
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, sectionHead, card, img, columns, grid, link, steps, faq, ctaBand, render } = L;
const M = require('./media_eventos.json');
const EMB = require('./tours_embeds.json');

const TEL = 'tel:+34603603668';
const CONTACT = '/contacto/';
const BASE = '/tours-virtuales/';
const GOTHRU = 'https://gothru.co/port/7WE1LlzQ9s';
const A3 = { style: { typography: { fontSize: '1.35rem' } } };
const U24 = 'https://movida360.eu/wp-content/uploads/2024/11/';
const pano = (k, alt) => {
	const m = M[k] || null;
	return m ? img(m.id, m.large, alt, '2/1') : img(k.id, k.url, alt, '2/1');
};
const own = (id, file, alt) => img(id, U24 + file + '-1024x512.jpg', alt, '2/1');
const list = (items) => B('core/list', {}, items.map((t) => B('core/list-item', { content: t })));
const maps = (n) => p('%%MAPS:' + n + '%%');
const fillMaps = (html) => html.replace(/<!-- wp:paragraph -->\n<p>%%MAPS:(\d+)%%<\/p>\n<!-- \/wp:paragraph -->/g, (_, n) =>
	'<!-- wp:html -->\n<iframe src="' + EMB[n] + '" title="Tour virtual 360 en Google Maps realizado por Movida 360" style="border:0;width:100%;aspect-ratio:4/3;border-radius:12px" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>\n<!-- /wp:html -->');
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) + '</script>\n<!-- /wp:html -->';
const serviceSchema = (name, desc, url) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({
	'@context': 'https://schema.org', '@type': 'Service', name, description: desc, serviceType: 'Tour virtual 360 para Google Street View', url: 'https://movida360.eu' + url,
	areaServed: [{ '@type': 'City', name: 'Valencia' }, { '@type': 'Country', name: 'España' }],
	provider: { '@type': 'LocalBusiness', name: 'Movida 360', url: 'https://movida360.eu/', telephone: '+34603603668', email: 'info@movida360.eu',
		address: { '@type': 'PostalAddress', streetAddress: 'Carrer del Camp de Morvedre, 22', postalCode: '46900', addressLocality: 'Torrent', addressRegion: 'Valencia', addressCountry: 'ES' } },
}) + '</script>\n<!-- /wp:html -->';

const COMMON = [
	['¿Tengo que pagar por adelantado?', 'No. El pago es único, sin cuotas mensuales, y se realiza cuando el tour ya está creado y publicado en tu perfil de Google.'],
	['¿Qué significa que seáis Google Street View Trusted?', 'Que desde 2020 formamos parte del programa de fotógrafos de confianza de Google: cumplimos sus estándares de calidad para publicar imágenes 360° en Google Maps.'],
	['¿Puedo poner el tour en mi web y en mis redes?', 'Sí. Además de publicarlo en Google Maps, te entregamos el código HTML para insertarlo en tu web y el enlace para compartirlo en redes.'],
];
const strip = () => section(C.magenta, [
	columns([
		[h(3, 'Pagas al publicar', { textAlign: 'center' }), p('Pago único, sin cuotas, cuando el tour ya está en Google.', { align: 'center' })],
		[h(3, 'Street View Trusted', { textAlign: 'center' }), p('Fotógrafos de confianza de Google desde 2020.', { align: 'center' })],
		[h(3, 'Revisión a 30 días', { textAlign: 'center' }), p('Comparamos tus estadísticas con el punto de partida.', { align: 'center' })],
	], '24px'),
], { pad: '50px' });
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
		['Sesión 360°', 'Fotografiamos con el espacio despejado, en el día y la hora que mejor te vengan.'],
		['Publicación', 'Publicamos el tour, optimizamos tu ficha y te damos el código para tu web. Solo entonces pagas.'],
		['Revisión a 30 días', 'Comparamos las estadísticas con el punto de partida y ajustamos lo necesario.'],
	]),
]);
const SECTORS = [
	['Restaurantes y cafeterías', 'tour-virtual-restaurantes'], ['Hoteles y alojamientos', 'tour-virtual-hoteles'],
	['Clínicas y centros de estética', 'tour-virtual-clinicas'], ['Inmobiliarias y alquiler vacacional', 'tour-virtual-inmobiliarias'], ['Gimnasios y centros deportivos', 'tour-virtual-gimnasios'], ['Comercios, belleza y ocio', 'tour-virtual-comercios'],
];
const sectorLinks = (exclude) => section(C.dark2, [
	...sectionHead('Por sector', 'Tours virtuales para cada tipo de negocio'),
	...grid(SECTORS.filter(([, s]) => s !== exclude).map(([t, s]) => card([h(3, t, A3), link('Ver tours para ' + t.toLowerCase(), BASE + s + '/')])), 3),
	p(`<a href="${BASE}"><strong>Ver todo sobre tours virtuales 360° →</strong></a>`, { align: 'center' }),
	p(`<a href="${GOTHRU}" target="_blank" rel="noopener"><strong>Ver nuestro portfolio internacional de tours (Latinoamérica y Europa) →</strong></a>`, { align: 'center' }),
]);

const sector = (o) => ({
	slug: o.slug, title: o.title, parent: 1593, faq: [...o.faq, ...COMMON], schema: [o.title, o.desc],
	seo: { title: o.seoTitle, desc: o.desc, kw: o.kw }, featured: o.featured,
	blocks: [
		L.splitHero({ media: o.heroMedia, eyebrowText: 'Tours virtuales 360° · ' + o.eyebrow, h1: o.h1, intro: o.intro,
			ctas: [['Pedir presupuesto', CONTACT], ['Llamar: 603 603 668', TEL, true]] }),
		strip(),
		section(C.dark, [
			columns([
				[L.eyebrow('Por qué', 'left'), h(2, o.whyTitle), ...o.why.map((t) => muted(t))],
				[h(3, 'Lo que gana tu negocio', A3), list(o.benefits)],
			], '40px'),
		]),
		section(C.dark2, [
			...sectionHead('Galería', o.galleryTitle, 'Panorámicas reales de tours que hemos publicado.'),
			...grid(o.gallery, 3),
		]),
		...(o.embeds && o.embeds.length ? [section(C.dark, [
			...sectionHead('Pruébalo', 'Tours publicados en Google Maps', 'Arrastra la imagen para mirar alrededor y usa las flechas para moverte, como lo harán tus clientes.'),
			columns(o.embeds.map((n) => [maps(n)]), '24px'),
		])] : []),
		...(o.extra || []),
		included(),
		processSec(),
		section(C.dark2, [...sectionHead('Preguntas frecuentes', o.faqTitle), ...faq([...o.faq, ...COMMON])]),
		sectorLinks(o.slug),
		ctaBand(o.ctaTitle, 'Pide tu presupuesto sin compromiso. Solo pagas cuando tu tour está publicado.', [['Pedir presupuesto', CONTACT], ['603 603 668', TEL]]),
	],
});

const restaurantes = sector({
	slug: 'tour-virtual-restaurantes', title: 'Tour Virtual 360 para Restaurantes', eyebrow: 'Restaurantes y cafeterías', kw: 'tour virtual restaurante',
	seoTitle: 'Tour Virtual 360 para Restaurantes y Cafeterías | Movida 360', desc: 'Tour virtual 360° en Google Maps para restaurantes, bares y cafeterías: que vean tu local antes de reservar. Street View Trusted. Pagas al publicar.',
	featured: M['tour-virtual-360-sib-cafe-interior.webp'].id,
	heroMedia: pano('tour-virtual-360-sib-cafe-interior.webp', 'Tour virtual 360 del interior de Sib Café'),
	h1: 'Tour virtual 360° para restaurantes y cafeterías', intro: 'Tus clientes eligen dónde comer mirando fotos en Google Maps. Con un tour 360° recorren tu sala y tu terraza desde el móvil y reservan contigo con más confianza.',
	whyTitle: 'El ambiente vende tanto como la carta',
	why: ['Antes de reservar, la gente quiere saber cómo es tu local: si hay terraza, si es tranquilo, si cabe un grupo, si es ideal para una cita. Con unas pocas fotos no se lo cuentas.', 'Un tour 360° publicado en Google Maps responde a todas esas dudas en segundos y hace que tu ficha destaque frente a los restaurantes de tu zona.'],
	benefits: ['Más clics y llamadas desde Google Maps', 'Más confianza para reservar grupos y celebraciones', 'Tu terraza y tu sala, tal y como son', 'Contenido para tu web y tus redes'],
	galleryTitle: 'Restaurantes y cafeterías que hemos fotografiado',
	gallery: [
		pano('tour-virtual-360-sib-cafe-decoracion.webp', 'Tour virtual 360 de la decoración floral de Sib Café'),
		pano('tour-virtual-360-terraza-restaurante-valencia.webp', 'Tour virtual 360 de la terraza de un restaurante en Valencia'),
		pano('tour-virtual-360-restaurante-comedor-valencia.webp', 'Tour virtual 360 del comedor de un restaurante'),
		pano('tour-virtual-360-cafeteria-barra-valencia.webp', 'Tour virtual 360 de la barra de una cafetería'),
		own(1561, 'R0010314_20241115122220', 'Tour virtual 360 de un restaurante mexicano'),
		own(1552, 'R0010152_20240929110116', 'Tour virtual 360 de la terraza de un restaurante'),
	],
	embeds: ['2', '8'],
	extra: [section(C.dark2, [
		columns([
			[L.eyebrow('Caso real', 'left'), h(2, 'Cafetería Sa Calma: +40,4 % de interacciones'), muted('Tras publicar su tour y optimizar su ficha, y eliminar una ficha duplicada que dividía sus búsquedas, su perfil oficial pasó a concentrar todas las visitas. En agosto de 2026 creció un 40,4 % en interacciones y un 40,5 % en solicitudes de cómo llegar frente al año anterior.'), link('Ver más casos reales', BASE + '#casos')],
			[B('core/image', { id: M['seo-local-sa-calma-interacciones-google.webp'].id, url: M['seo-local-sa-calma-interacciones-google.webp'].large, alt: 'Interacciones del Perfil de Empresa de Google de Cafetería Sa Calma: +40,4 %', sizeSlug: 'large', linkDestination: 'none' })],
		], '40px'),
	])],
	faqTitle: 'Dudas sobre tours virtuales para restaurantes', ctaTitle: '¿Que vean tu restaurante antes de reservar?',
	faq: [['¿Tengo que cerrar el restaurante durante la sesión?', 'Recomendamos hacerla con el local vacío para que luzca impecable, normalmente antes de abrir o en tu día de descanso.'], ['¿Se puede fotografiar también la terraza y la fachada?', 'Sí. Incluimos los espacios que más venden: entrada, sala, barra y terraza, para que el cliente reconozca tu local al llegar.'], ['¿Sirve para recibir más reservas de grupos?', 'Sí. Ver el espacio real da confianza para reservar celebraciones, comidas de empresa y grupos.']],
});

const hoteles = sector({
	slug: 'tour-virtual-hoteles', title: 'Tour Virtual 360 para Hoteles', eyebrow: 'Hoteles y alojamientos', kw: 'tour virtual hotel',
	seoTitle: 'Tour Virtual 360 para Hoteles y Alojamientos | Movida 360', desc: 'Tour virtual 360° para hoteles, B&B y apartamentos: habitaciones y zonas comunes en Google Maps y en tu web para conseguir más reservas directas.',
	featured: 1564, heroMedia: own(1564, 'R0011942_20240215075035', 'Tour virtual 360 de una habitación de hotel'),
	h1: 'Tour virtual 360° para hoteles y alojamientos', intro: 'Que el huésped recorra tus habitaciones y zonas comunes antes de reservar, desde Google Maps o desde tu web, y reserve directamente contigo.',
	whyTitle: 'El huésped quiere verse allí antes de reservar',
	why: ['Al comparar alojamientos, el huésped busca certezas: el tamaño real de la habitación, las vistas, la recepción, la piscina o el desayuno. Las dudas hacen que acabe reservando en otro sitio.', 'Un tour 360° en tu ficha de Google y en tu web muestra el alojamiento tal y como es, transmite confianza y empuja la reserva directa, sin comisiones.'],
	benefits: ['Más reservas directas desde Google y tu web', 'Menos dudas y menos cancelaciones', 'Habitaciones y zonas comunes tal y como son', 'Fotos para tu web y plataformas de reservas'],
	galleryTitle: 'Alojamientos que hemos fotografiado',
	gallery: [own(1564, 'R0011942_20240215075035', 'Tour virtual 360 de una habitación de hotel'), own(1563, 'R0011917_20240213175421', 'Tour virtual 360 de una habitación de alojamiento'), own(1558, 'R0010300_20241101204923', 'Tour virtual 360 del restaurante de un alojamiento')],
	embeds: ['11', '14'],
	faqTitle: 'Dudas sobre tours virtuales para hoteles', ctaTitle: '¿Más reservas directas para tu alojamiento?',
	faq: [['¿Qué espacios del hotel conviene incluir?', 'Fachada, recepción, los tipos de habitación, baños, zonas comunes, restaurante, piscina o terraza: todo lo que el huésped quiere ver antes de decidir.'], ['¿Se puede poner el tour en Booking u otras plataformas?', 'Te entregamos fotos de alta calidad para tus plataformas, y el tour para tu ficha de Google y tu web, donde consigues la reserva directa.'], ['¿Hacéis también tours de casas rurales y apartamentos turísticos?', 'Sí. Para viviendas, casas rurales y alquiler vacacional tenemos una página específica de tours para inmobiliarias y alojamientos turísticos.']],
});

const gimnasios = sector({
	slug: 'tour-virtual-gimnasios', title: 'Tour Virtual 360 para Gimnasios', eyebrow: 'Gimnasios y centros deportivos', kw: 'tour virtual gimnasio',
	seoTitle: 'Tour Virtual 360 para Gimnasios y Centros Deportivos', desc: 'Tour virtual 360° para gimnasios, boxes y centros deportivos: salas, maquinaria y vestuarios en Google Maps para conseguir más socios. Pagas al publicar.',
	featured: 1601, heroMedia: pano('tour-virtual-360-gimnasio-sala-musculacion-valencia.webp', 'Tour virtual 360 de la sala de musculación de un gimnasio en Valencia'),
	h1: 'Tour virtual 360° para gimnasios y centros deportivos', intro: 'El futuro socio quiere ver tus salas, tus máquinas y tus zonas de entrenamiento antes de apuntarse. Con un tour 360° las recorre desde Google Maps.',
	whyTitle: 'Nadie se apunta a un gimnasio sin verlo',
	why: ['Antes de elegir gimnasio, la gente compara instalaciones, espacio, maquinaria y ambiente. Si solo enseñas un par de fotos, te comparan con quien enseña más.', 'Un tour 360° muestra todo tu centro, sala a sala, y convierte tu ficha de Google en una visita guiada abierta las 24 horas.'],
	benefits: ['Más visitas y altas desde Google Maps', 'Tus instalaciones, sala a sala', 'Diferenciación frente a otros gimnasios de la zona', 'Contenido para tu web y redes'],
	galleryTitle: 'Gimnasios que hemos fotografiado',
	gallery: [
		pano('tour-virtual-360-gimnasio-zona-hyrox-valencia.webp', 'Tour virtual 360 de la zona de entrenamiento funcional de un gimnasio en Valencia'),
		pano('tour-virtual-360-gimnasio-sala-peso-libre-valencia.webp', 'Tour virtual 360 de la sala de peso libre de un gimnasio en Valencia'),
		pano('tour-virtual-360-gimnasio-ring-boxeo-valencia.webp', 'Tour virtual 360 de la zona de boxeo y artes marciales de un gimnasio en Valencia'),
		pano('tour-virtual-360-fachada-gimnasio-street-view-valencia.jpg', 'Fachada de un gimnasio en Valencia fotografiada en 360 para Google Street View'),
	],
	embeds: [],
	faqTitle: 'Dudas sobre tours virtuales para gimnasios', ctaTitle: '¿Más socios desde Google Maps?',
	faq: [['¿Cuándo se hace la sesión en un gimnasio?', 'En la franja con menos socios, normalmente a primera hora o al cierre, para que las salas se vean despejadas.'], ['¿Podemos mostrar varias salas y actividades?', 'Sí: musculación, peso libre, funcional, boxeo, piscina o vestuarios, conectados en un mismo recorrido.'], ['¿Sirve para centros con varias sedes?', 'Sí, hacemos un tour para cada sede y optimizamos la ficha de Google de cada una.']],
});

const comercios = sector({
	slug: 'tour-virtual-comercios', title: 'Tour Virtual 360 para Comercios y Negocios', eyebrow: 'Comercios, belleza y ocio', kw: 'tour virtual 360 negocios',
	seoTitle: 'Tour Virtual 360 para Comercios, Peluquerías y Ocio', desc: 'Tour virtual 360° para tiendas, peluquerías, centros de estética, galerías y negocios de ocio: tu local en Google Maps para atraer más clientes.',
	featured: M['tour-virtual-360-peluqueria-interior.webp'].id, heroMedia: pano('tour-virtual-360-peluqueria-interior.webp', 'Tour virtual 360 del interior de una peluquería'),
	h1: 'Tour virtual 360° para comercios, belleza y ocio', intro: 'Peluquerías, centros de estética, tiendas, galerías y negocios de ocio: deja que tus clientes entren en tu local desde Google Maps antes de venir.',
	whyTitle: 'Un cliente que ya ha visto tu local llega con confianza',
	why: ['Cuando alguien busca una peluquería, una tienda o un plan de ocio cerca, Google le muestra varios negocios. El que enseña su espacio real gana la comparación.', 'Un tour 360° transmite profesionalidad, ayuda a reconocer la entrada al llegar y hace que tu ficha destaque frente a la competencia de tu zona.'],
	benefits: ['Tu ficha destaca en las búsquedas de tu zona', 'Más confianza antes de la primera visita', 'Clientes que reconocen tu local al llegar', 'Contenido para tu web y tus redes'],
	galleryTitle: 'Comercios y espacios que hemos fotografiado',
	gallery: [
		pano('tour-virtual-360-peluqueria-zona-espera.webp', 'Tour virtual 360 de la zona de espera de una peluquería'),
		pano('tour-virtual-360-peluqueria-fachada.webp', 'Tour virtual 360 de la fachada de una peluquería'),
		pano('tour-virtual-360-centro-comercial-galeria-arte.webp', 'Tour virtual 360 de un centro comercial con galería de arte'),
		pano('tour-virtual-360-galeria-arte-patio.webp', 'Tour virtual 360 del patio de una galería de arte'),
		pano('tour-virtual-360-centro-comercial-restaurante.webp', 'Tour virtual 360 del restaurante de un centro comercial'),
		own(1565, 'R0011955_20240215094036', 'Tour virtual 360 de un centro de estética'),
	],
	embeds: ['4', '10'],
	faqTitle: 'Dudas sobre tours virtuales para comercios', ctaTitle: '¿Que tus clientes entren en tu local desde Google?',
	faq: [['¿Funciona para negocios pequeños?', 'Sí. En una peluquería o una tienda pequeña el tour es rápido de hacer y marca mucho la diferencia frente a la competencia del barrio.'], ['¿Se incluye la fachada?', 'Sí, la entrada y la calle ayudan a que el cliente reconozca tu local al llegar.'], ['¿Sirve para espacios grandes como galerías o centros comerciales?', 'Sí, conectamos todas las zonas en un único recorrido navegable.']],
});


const clinicas = sector({
	slug: 'tour-virtual-clinicas', title: 'Tour Virtual 360 para Clínicas', eyebrow: 'Clínicas y centros de estética', kw: 'tour virtual clínica',
	seoTitle: 'Tour Virtual 360 para Clínicas y Centros de Estética', desc: 'Tour virtual 360° para clínicas dentales, médicas y centros de estética: que el paciente conozca tus instalaciones en Google Maps antes de pedir cita.',
	featured: 1566, heroMedia: own(1566, 'R0011962_20240215104038', 'Tour virtual 360 de la recepción de una clínica'),
	h1: 'Tour virtual 360° para clínicas y centros de estética', intro: 'Un paciente pide cita donde siente confianza. Con un tour 360° conoce tu recepción, tus salas y tu equipo desde Google Maps antes de llamarte.',
	whyTitle: 'La confianza empieza antes de la primera visita',
	why: ['En salud y estética, el paciente investiga mucho antes de decidir: quiere ver unas instalaciones cuidadas, modernas y limpias, y saber dónde va a estar.', 'Un tour 360° publicado en tu ficha de Google transmite profesionalidad, reduce la incertidumbre de la primera visita y hace que tu clínica destaque frente a las de tu zona.'],
	benefits: ['Más confianza para pedir la primera cita', 'Instalaciones y equipamiento a la vista', 'Más llamadas y solicitudes desde Google Maps', 'Contenido para tu web y tus redes'],
	galleryTitle: 'Clínicas que hemos fotografiado',
	gallery: [own(1566, 'R0011962_20240215104038', 'Tour virtual 360 de la recepción de una clínica'), own(1565, 'R0011955_20240215094036', 'Tour virtual 360 de una cabina de un centro de estética')],
	embeds: ['1', '12', '6'],
	extra: [section(C.dark2, [
		columns([
			[L.eyebrow('Caso real', 'left'), h(2, 'Clinic Sur: +46 % de interacciones'), muted('Clínica dental en Murcia: en junio de 2026 su Perfil de Empresa de Google creció un 46 % en interacciones y un 41,3 % en solicitudes de cómo llegar frente al mismo mes del año anterior.'), link('Ver más casos reales', BASE + '#casos')],
			[B('core/image', { id: M['seo-local-clinic-sur-interacciones-google.webp'].id, url: M['seo-local-clinic-sur-interacciones-google.webp'].large, alt: 'Interacciones del Perfil de Empresa de Google de Clinic Sur: +46 %', sizeSlug: 'large', linkDestination: 'none' })],
		], '40px'),
	])],
	faqTitle: 'Dudas sobre tours virtuales para clínicas', ctaTitle: '¿Que tus pacientes conozcan tu clínica antes de venir?',
	faq: [['¿Se respeta la privacidad de los pacientes?', 'Sí. Hacemos la sesión con la clínica vacía, sin pacientes, y fotografiamos solo los espacios que tú decidas mostrar.'], ['¿Qué espacios de la clínica conviene mostrar?', 'Fachada, recepción, sala de espera y una o varias salas de tratamiento o gabinetes, para que el paciente sepa a dónde va.'], ['¿Trabajáis con clínicas dentales y de medicina estética?', 'Sí, trabajamos con clínicas dentales, consultas médicas y centros de medicina estética en Valencia, Murcia y el resto de España.']],
});


const inmobiliarias = sector({
	slug: 'tour-virtual-inmobiliarias', title: 'Tour Virtual 360 para Inmobiliarias', eyebrow: 'Inmobiliarias y alquiler vacacional', kw: 'tour virtual inmobiliaria',
	seoTitle: 'Tour Virtual 360 para Inmobiliarias y Alquiler Vacacional', desc: 'Tour virtual 360° para inmobiliarias, viviendas en venta o alquiler, casas rurales y apartamentos turísticos: visitas virtuales que filtran curiosos.',
	featured: 1563, heroMedia: own(1563, 'R0011917_20240213175421', 'Tour virtual 360 de un dormitorio'),
	h1: 'Tour virtual 360° para inmobiliarias y alquiler vacacional', intro: 'Visitas virtuales para viviendas en venta o alquiler, casas rurales y apartamentos turísticos. El interesado recorre cada estancia desde el móvil y solo visita en persona si de verdad le encaja.',
	whyTitle: 'Menos visitas perdidas, más operaciones cerradas',
	why: ['Cada visita presencial a una vivienda que no encaja con el cliente es tiempo perdido para la agencia y para el propietario. Un tour 360° deja que el interesado vea la distribución real, la luz y los acabados antes de llamar.', 'En alquiler vacacional y casas rurales, el huésped quiere saber exactamente cómo es el alojamiento. Un recorrido 360° genera confianza y empuja la reserva.'],
	benefits: ['Filtra a los curiosos antes de la visita presencial', 'Distribución, luz y acabados tal y como son', 'Enlace para tu web, tus anuncios y tus redes', 'Más confianza para reservar alojamientos turísticos'],
	galleryTitle: 'Espacios que hemos fotografiado en 360°',
	gallery: [own(1563, 'R0011917_20240213175421', 'Tour virtual 360 de un dormitorio'), own(1564, 'R0011942_20240215075035', 'Tour virtual 360 de un dormitorio con salón'), own(1559, 'R0010309_20241115121402', 'Fotografía 360 de una fachada y su calle')],
	embeds: ['13', '9'],
	faqTitle: 'Dudas sobre tours virtuales para inmobiliarias', ctaTitle: '¿Vendes o alquilas viviendas?',
	faq: [['¿Puedo poner el tour en mis anuncios y en mi web?', 'Sí. Te entregamos el enlace y el código del tour para tu web, tus anuncios y tus redes sociales.'], ['¿Se publican las viviendas particulares en Google Maps?', 'Las viviendas particulares en venta o alquiler se comparten mediante enlace, en tu web y en tus anuncios. Los alojamientos turísticos, casas rurales y oficinas de la inmobiliaria sí pueden publicarse en Google Maps.'], ['¿Trabajáis con agencias que tienen muchas viviendas?', 'Sí, organizamos las sesiones para fotografiar varias viviendas y te entregamos cada tour listo para publicar.']],
});

const PAGES = [restaurantes, hoteles, clinicas, inmobiliarias, gimnasios, comercios];
const pages = PAGES.map((pg) => ({ ...pg, content: fillMaps(render(pg.blocks)) + '\n\n' + faqSchema(pg.faq) + '\n\n' + serviceSchema(pg.schema[0], pg.schema[1], BASE + pg.slug + '/'), blocks: undefined, faq: undefined, schema: undefined }));
require('fs').writeFileSync(__dirname + '/tours.json', JSON.stringify(pages, null, 1));
pages.forEach((pg) => console.log(pg.slug, pg.content.length, pg.seo.title.length, pg.seo.desc.length, (pg.content.match(/google\.com\/maps\/embed/g) || []).length));
