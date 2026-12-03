const L = require('./lib.cjs');
const { B, C, h, muted, p, card, link, section, sectionHead, grid, render } = L;
const items = [['Restaurantes y cafeterías','tour-virtual-restaurantes'],['Hoteles y alojamientos','tour-virtual-hoteles'],['Clínicas y centros de estética','tour-virtual-clinicas'],['Inmobiliarias y alquiler vacacional','tour-virtual-inmobiliarias'],['Gimnasios y centros deportivos','tour-virtual-gimnasios'],['Comercios, belleza y ocio','tour-virtual-comercios']];
const html = render([section(C.dark2, [
	...sectionHead('Por sector', 'Tours virtuales 360° para cada tipo de negocio', 'Mira ejemplos reales publicados en Google Maps para tu sector.'),
	...grid(items.map(([t, s]) => card([h(3, t, { style: { typography: { fontSize: '1.35rem' } } }), link('Ver tours para ' + t.toLowerCase(), '/tours-virtuales/' + s + '/')])), 3),
	p('<a href="https://gothru.co/port/7WE1LlzQ9s" target="_blank" rel="noopener"><strong>Ver nuestro portfolio internacional de tours →</strong></a>', { align: 'center' }),
])]);
require('fs').writeFileSync(__dirname + '/links59.html', html);
