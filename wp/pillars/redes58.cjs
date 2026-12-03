const L = require('./lib.cjs');
const { B, C, h, muted, p, card, link, section, sectionHead, columns, render } = L;
const M = require('./media_eventos.json');
const ig = (k, alt, handle, name) => card([
	B('core/image', { id: M[k].id, url: M[k].large, alt, sizeSlug: 'large', linkDestination: 'none' }),
	h(3, name, { style: { typography: { fontSize: '1.2rem' } } }),
	p(`<a href="https://www.instagram.com/${handle}/" target="_blank" rel="noopener"><strong>@${handle} →</strong></a>`),
]);
const html = render([section(C.dark2, [
	...sectionHead('Cuentas que gestionamos', 'Algunas de las redes que llevamos', 'Estrategia, fotografía, vídeo y publicación para clínicas, estética, hostelería y ocio. Capturas publicadas con autorización de cada cliente.'),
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
	B('core/spacer', { height: '20px' }),
	p('<a href="/marketing-digital/fotografia-producto-valencia/"><strong>Ver nuestra fotografía de producto y gastronómica →</strong></a>', { align: 'center' }),
	p('<a href="/marketing-digital/diseno-web-valencia/"><strong>Ver diseño web en Valencia →</strong></a>', { align: 'center' }),
])]);
require('fs').writeFileSync(__dirname + '/redes58.html', html);
