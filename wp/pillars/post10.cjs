const L = require('./lib.cjs');
const { B, p, h, render } = L;
const P = (t) => p(t);
const H2 = (t) => h(2, t);
const list = (items) => B('core/list', {}, items.map((t) => B('core/list-item', { content: t })));
const blocks = [
	P('Bienvenidos a <a href="https://movida360.eu/">Movida 360 Grados</a>, expertos en experiencias inmersivas y narradores visuales. Desde Valencia ayudamos a negocios de toda España a que sus clientes los encuentren en Google, los elijan antes de entrar y los recuerden después de cada evento.'),
	H2('Fotógrafos Google Street View Trusted desde 2020'),
	P('Formamos parte del programa de fotógrafos de confianza de Google Street View desde 2020. Eso significa que cumplimos los estándares de calidad de Google para capturar y publicar imágenes 360° directamente en Google Maps.'),
	P('Un <a href="/tours-virtuales/">tour virtual 360°</a> es una experiencia inmersiva que permite explorar un lugar como si estuvieras allí: capturamos imágenes en todas las direcciones y las unimos en un recorrido que tus clientes pueden hacer desde el móvil. Es ideal para:'),
	list(['Restaurantes y bares que quieren mostrar su ambiente y su terraza.', 'Hoteles y alojamientos que quieren más reservas directas.', 'Inmobiliarias que quieren filtrar visitas y atraer compradores reales.', 'Clínicas, gimnasios y comercios que quieren transmitir confianza.']),
	P('Además del tour, optimizamos tu ficha de Google, eliminamos fichas duplicadas y revisamos los resultados a los 30 días. Puedes ver casos reales en nuestra página de <a href="/tours-virtuales/google-street-view/">tours para Google Street View</a>.'),
	H2('Marketing digital y redes sociales con contenido propio'),
	P('Sabemos que una imagen vale más que mil palabras. Por eso nuestra <a href="/marketing-digital/redes-sociales-valencia/">gestión de redes sociales</a> se apoya en fotografía y vídeo de calidad que cuentan la historia de tu marca. También diseñamos <a href="/marketing-digital/">webs y estrategias de SEO local</a> para que tu negocio aparezca cuando te buscan.'),
	H2('Eventos sociales inolvidables'),
	P('Para bodas, cumpleaños, comuniones y eventos de empresa ofrecemos experiencias que tus invitados no olvidan, siempre con asistentes de nuestro equipo:'),
	list(['<a href="/eventos/videomaton-360-valencia/">Videomatón 360°</a>: vídeos en cámara lenta listos para compartir.', '<a href="/eventos/espejo-magico-valencia/">Espejo mágico</a>: fotos impresas al instante con un acabado elegante.', '<a href="/eventos/fotomaton-ibiza-valencia/">Fotomatón Ibiza</a> y <a href="/eventos/fotomaton-low-cost-valencia/">fotomatón low cost</a>: fotos ilimitadas con atrezo.', '<a href="/eventos/fotomosaico-valencia/">Fotomosaico</a>: las fotos de tus invitados forman una gran imagen.', 'Fotografía de eventos y Glambot.']),
	H2('Historias contadas en todas las direcciones'),
	P('Nuestra misión es llevar a tus clientes a tu negocio a través de recorridos virtuales 360°, contenido visual cuidado y experiencias que se recuerdan. Si buscas una forma innovadora de mostrar tu negocio, gestionar tus redes sociales o crear un evento inolvidable, <a href="/contacto/">escríbenos</a> o llámanos al <a href="tel:+34603603668">603 603 668</a>.'),
	P('Movida 360 Grados: donde las historias se cuentan en todas las direcciones. <a href="https://movida360.eu/">Ir a la home</a>'),
];
require('fs').writeFileSync(__dirname + '/post10.html', render(blocks));
