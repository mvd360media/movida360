const L = require('./lib.cjs');
const { B, C, h, muted, card, link, section, sectionHead, grid, render } = L;
const items = [
	['Videomatón 360°', 'Vídeos 360° en cámara lenta, con música y QR para descargarlos al momento.', '/eventos/videomaton-360-valencia/'],
	['Espejo mágico', 'Espejo de cuerpo entero con marco dorado y fotos impresas sin límite.', '/eventos/espejo-magico-valencia/'],
	['Fotomatón Ibiza', 'Columna con pantalla grande y marco LED, personalizable con tu marca.', '/eventos/fotomaton-ibiza-valencia/'],
	['Fotomatón low cost', 'Compacto y sencillo, con fotos impresas y digitales al instante.', '/eventos/fotomaton-low-cost-valencia/'],
	['Pack espejo mágico + videomatón', 'Las dos experiencias más pedidas en el mismo evento.', '/eventos/pack-espejo-magico-videomaton-360/'],
	['Fotomosaico', 'Las fotos de tus invitados forman tu logo o una gran imagen.', '/eventos/fotomosaico-valencia/'],
];
const html = render([section(C.dark2, [
	...sectionHead('Conoce cada servicio', 'Todos nuestros fotomatones y experiencias en Valencia', 'Descubre en detalle cada experiencia para tu boda, comunión o evento de empresa.'),
	...grid(items.map(([t, d, u]) => card([h(3, t, { style: { typography: { fontSize: '1.35rem' } } }), muted(d), link('Ver ' + t.toLowerCase(), u)])), 3),
])]);
require('fs').writeFileSync(__dirname + '/links60.html', html);
