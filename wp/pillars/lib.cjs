// Helpers que generan bloques nativos de Gutenberg (válidos para el editor)
// usando la librería oficial @wordpress/blocks.
require('global-jsdom')();
const mm = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
window.matchMedia = window.matchMedia || mm;
global.matchMedia = window.matchMedia;
const { registerCoreBlocks } = require('@wordpress/block-library');
const { createBlock: B, serialize, parse } = require('@wordpress/blocks');
registerCoreBlocks();

// Paleta Astra del sitio
const C = {
	magenta: 'ast-global-color-0', // #c3317d
	white: 'ast-global-color-1',
	dark: 'ast-global-color-4', // #18202c
	dark2: 'ast-global-color-5', // #1c2735
};
const CARD_BG = '#243244';
const CARD_BORDER = '#2f3e52';
const MUTED = '#c9d2de';
const W = '1160px';

const p = (content, attrs = {}) => B('core/paragraph', { content, ...attrs });
const muted = (content, attrs = {}) => p(content, { style: { color: { text: MUTED } }, ...attrs });
// Color y tamaño explícitos: el tema tiene H1 oscuro y H2 gigante por defecto
const H_SIZE = { 1: 'clamp(2.1rem, 4.5vw, 3.4rem)', 2: 'clamp(1.8rem, 3.4vw, 2.6rem)', 3: '1.35rem' };
const h = (level, content, attrs = {}) => {
	const style = attrs.style || {};
	const typography = { fontSize: H_SIZE[level], lineHeight: level === 3 ? '1.3' : '1.2', ...(style.typography || {}) };
	return B('core/heading', { level, content, textColor: C.white, ...attrs, style: { ...style, typography } });
};
const eyebrow = (text, align = 'center') =>
	p(text, {
		align,
		textColor: C.magenta,
		style: { typography: { fontSize: '14px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase' } },
	});

const btn = (text, url, outline = false) =>
	B('core/button', outline
		? { text, url, className: 'is-style-outline', textColor: C.white, style: { border: { radius: '50px' } } }
		: { text, url, backgroundColor: C.magenta, textColor: C.white, style: { border: { radius: '50px' } } });
const buttons = (items, justify = 'left') =>
	B('core/buttons', { layout: { type: 'flex', justifyContent: justify } }, items.map(([t, u, o]) => btn(t, u, o)));

// Sección de ancho completo con contenido limitado
const section = (bg, inner, { pad = '90px', anchor } = {}) =>
	B('core/group', {
		align: 'full',
		...(anchor ? { anchor } : {}),
		backgroundColor: bg,
		layout: { type: 'constrained', contentSize: W },
		style: { spacing: { padding: { top: pad, bottom: pad, left: '20px', right: '20px' } } },
	}, inner);

const sectionHead = (eb, title, intro) => [
	eyebrow(eb),
	h(2, title, { textAlign: 'center' }),
	...(intro ? [muted(intro, { align: 'center' })] : []),
	B('core/spacer', { height: '30px' }),
];

const card = (inner, extra = {}) =>
	B('core/group', {
		style: {
			color: { background: CARD_BG },
			border: { radius: '18px', width: '1px', color: CARD_BORDER },
			spacing: { padding: { top: '30px', bottom: '30px', left: '28px', right: '28px' }, blockGap: '12px' },
			dimensions: { minHeight: '100%' },
		},
		layout: { type: 'flex', orientation: 'vertical', justifyContent: 'stretch' },
		...extra,
	}, inner);

const img = (id, url, alt, ratio = '16/9') =>
	B('core/image', { id, url, alt, sizeSlug: 'large', linkDestination: 'none', aspectRatio: ratio, scale: 'cover', style: { border: { radius: '12px' } } });

const columns = (cols, gap = '24px') =>
	B('core/columns', { style: { spacing: { blockGap: { top: gap, left: gap } } } },
		cols.map((inner) => B('core/column', {}, Array.isArray(inner) ? inner : [inner])));

// Rejilla de N por fila
const grid = (cards, perRow = 3) => {
	const rows = [];
	for (let i = 0; i < cards.length; i += perRow) rows.push(columns(cards.slice(i, i + perRow)));
	return rows;
};

const link = (text, url) => p(`<a href="${url}"><strong>${text} →</strong></a>`);

const hero = ({ imgId, imgUrl, eyebrowText, h1, intro, ctas, focal }) =>
	B('core/cover', {
		url: imgUrl, id: imgId, alt: '', dimRatio: 80, ...(focal ? { focalPoint: focal } : {}), customOverlayColor: '#18202c', isDark: true,
		minHeight: 620, minHeightUnit: 'px', align: 'full',
		style: { spacing: { padding: { top: '170px', bottom: '100px', left: '20px', right: '20px' } } },
	}, [
		B('core/group', { layout: { type: 'constrained', contentSize: W, justifyContent: 'left' }, style: { dimensions: { minHeight: '0' } } }, [
			eyebrow(eyebrowText, 'left'),
			h(1, h1, { style: { typography: { fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)', lineHeight: '1.15' } } }),
			p(intro, { style: { typography: { fontSize: '1.2rem' }, color: { text: '#e6ebf2' } } }),
			buttons(ctas),
		]),
	]);

const heroVideo = ({ videoId, videoUrl, eyebrowText, h1, intro, ctas }) =>
	B('core/cover', {
		url: videoUrl, id: videoId, backgroundType: 'video', dimRatio: 60, customOverlayColor: '#18202c', isDark: true,
		minHeight: 640, minHeightUnit: 'px', align: 'full',
		style: { spacing: { padding: { top: '170px', bottom: '100px', left: '20px', right: '20px' } } },
	}, [
		B('core/group', { layout: { type: 'constrained', contentSize: W, justifyContent: 'left' } }, [
			eyebrow(eyebrowText, 'left'),
			h(1, h1, { style: { typography: { fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)', lineHeight: '1.15' } } }),
			p(intro, { style: { typography: { fontSize: '1.2rem' }, color: { text: '#e6ebf2' } } }),
			buttons(ctas),
		]),
	]);

const stats = (items) =>
	section(C.magenta, [
		columns(items.map(([n, l]) => [
			p(n, { align: 'center', textColor: C.white, style: { typography: { fontSize: '2.2rem', fontWeight: '800', lineHeight: '1.1' }, spacing: { margin: { bottom: '4px' } } } }),
			p(l, { align: 'center', textColor: C.white, style: { typography: { fontSize: '15px' }, spacing: { margin: { top: '0' } } } }),
		]), '16px'),
	], { pad: '40px' });

const steps = (items) =>
	grid(items.map(([t, d], i) => card([
		p(String(i + 1).padStart(2, '0'), { textColor: C.magenta, style: { typography: { fontSize: '2.4rem', fontWeight: '800', lineHeight: '1' } } }),
		h(3, t, { style: { typography: { fontSize: '1.25rem' } } }),
		muted(d),
	])), 4);

const faq = (items) =>
	items.map(([q, a]) => card([
		B('core/details', { summary: `<strong>${q}</strong>` }, [muted(a)]),
	], { style: {
		color: { background: CARD_BG },
		border: { radius: '14px', width: '1px', color: CARD_BORDER },
		spacing: { padding: { top: '20px', bottom: '20px', left: '24px', right: '24px' }, margin: { bottom: '14px' } },
	} }));

const ctaBand = (title, text, ctas) =>
	section(C.dark2, [
		B('core/group', {
			backgroundColor: C.magenta,
			style: { border: { radius: '24px' }, spacing: { padding: { top: '56px', bottom: '56px', left: '32px', right: '32px' } } },
			layout: { type: 'constrained' },
		}, [
			h(2, title, { textAlign: 'center', textColor: C.white }),
			p(text, { align: 'center', textColor: C.white }),
			B('core/buttons', { layout: { type: 'flex', justifyContent: 'center' } }, [
				B('core/button', { text: ctas[0][0], url: ctas[0][1], backgroundColor: C.white, style: { border: { radius: '50px' }, color: { text: '#c3317d' } } }),
				B('core/button', { text: ctas[1][0], url: ctas[1][1], className: 'is-style-outline', textColor: C.white, style: { border: { radius: '50px' } } }),
			]),
		]),
	]);


// Cabecera dividida: texto sobre fondo liso a la izquierda, imagen o vídeo a la derecha
const splitHero = ({ eyebrowText, h1, intro, ctas, media }) =>
	B('core/group', {
		align: 'full', backgroundColor: C.dark2, layout: { type: 'constrained', contentSize: W },
		style: { spacing: { padding: { top: '150px', bottom: '80px', left: '20px', right: '20px' } } },
	}, [
		B('core/columns', { verticalAlignment: 'center', style: { spacing: { blockGap: { top: '32px', left: '48px' } } } }, [
			B('core/column', { verticalAlignment: 'center', width: '46%' }, [
				eyebrow(eyebrowText, 'left'),
				h(1, h1, { style: { typography: { fontSize: 'clamp(2rem, 4vw, 3.1rem)', lineHeight: '1.15' } } }),
				p(intro, { style: { typography: { fontSize: '1.15rem' }, color: { text: '#e6ebf2' } } }),
				buttons(ctas),
			]),
			B('core/column', { verticalAlignment: 'center', width: '54%' }, [media]),
		]),
	]);
// Behance: el serializador no admite HTML libre, así que se usa un marcador y se sustituye al final
const behance = (id) => p('%%BEHANCE:' + id + '%%');
const fillBehance = (html) => html.replace(/<!-- wp:paragraph -->\n<p>%%BEHANCE:(\d+)%%<\/p>\n<!-- \/wp:paragraph -->/g, (_, id) =>
	'<!-- wp:html -->\n<iframe src="https://www.behance.net/embed/project/' + id + '?ilo0=1" title="Proyecto de Movida 360 en Behance" style="border:0;width:100%;aspect-ratio:404/316;border-radius:12px" allowfullscreen loading="lazy" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe>\n<!-- /wp:html -->');

const render = (blocks) => {
	const html = serialize(blocks);
	const invalid = parse(html).filter(function walk(b) { return !b.isValid || (b.innerBlocks || []).some(walk); });
	if (invalid.length) throw new Error('Bloques no válidos: ' + invalid.map((b) => b.name).join(', '));
	return html;
};

module.exports = { B, C, p, muted, h, eyebrow, btn, buttons, section, sectionHead, card, img, columns, grid, link, hero, heroVideo, splitHero, behance, fillBehance, stats, steps, faq, ctaBand, render };
