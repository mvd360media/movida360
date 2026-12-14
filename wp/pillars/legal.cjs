// Textos legales: aviso legal (nueva) y política de privacidad (sustituye a la plantilla de WordPress).
// La política de cookies la genera Complianz con la lista real de cookies.
const L = require('./lib.cjs');
const { B, C, p, muted, h, section, render } = L;

const T = {
	nombre: 'Anneglimar Roa', doc: 'Z0793912A', dom: 'Camí de la Calderona, 150, 46500 Sagunto (Valencia)',
	email: 'info@movida360.eu', tel: '603 603 668', marca: 'Movida 360', web: 'https://movida360.eu',
};
const FECHA = '14 de diciembre de 2026';
const H2 = (t) => h(2, t, { style: { typography: { fontSize: '1.6rem' }, spacing: { margin: { top: '2.2rem' } } } });
const H3 = (t) => h(3, t, { style: { typography: { fontSize: '1.2rem' } } });
const P = (t) => muted(t);
const UL = (items) => B('core/list', { style: { color: { text: '#c9d2de' } } }, items.map((t) => B('core/list-item', { content: t })));
const mail = `<a href="mailto:${T.email}">${T.email}</a>`;
const page = (title, intro, blocks) => render([
	section(C.dark, [
		B('core/group', { layout: { type: 'constrained', contentSize: '820px' } }, [
			L.eyebrow('Información legal', 'left'),
			h(1, title, { style: { typography: { fontSize: 'clamp(2rem, 4vw, 2.8rem)' } } }),
			P(intro),
			...blocks,
			P(`<em>Última actualización: ${FECHA}.</em>`),
		]),
	], { pad: '150px' }),
]);

const aviso = page('Aviso legal', `En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI), te informamos de los datos del titular de este sitio web.`, [
	H2('Titular del sitio web'),
	UL([
		`<strong>Titular:</strong> ${T.nombre}`,
		`<strong>NIE:</strong> ${T.doc}`,
		`<strong>Domicilio:</strong> ${T.dom}`,
		`<strong>Nombre comercial:</strong> ${T.marca}`,
		`<strong>Email:</strong> ${mail}`,
		`<strong>Teléfono:</strong> <a href="tel:+34603603668">${T.tel}</a>`,
		`<strong>Sitio web:</strong> ${T.web}`,
	]),
	H2('Objeto'),
	P(`Este sitio web informa sobre los servicios de ${T.marca}: marketing digital, tours virtuales 360° y experiencias para eventos. El acceso y uso del sitio atribuye la condición de usuario e implica la aceptación de este aviso legal.`),
	H2('Condiciones de uso'),
	P('El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas, contrarias a la buena fe o que puedan dañar el sitio web, sus sistemas o a terceros.'),
	H2('Propiedad intelectual e industrial'),
	P(`Los textos, fotografías, vídeos, tours virtuales, diseños y demás contenidos de este sitio son propiedad de ${T.nombre} o se usan con autorización de sus titulares, y están protegidos por la normativa de propiedad intelectual e industrial. No se permite su reproducción, distribución, comunicación pública o transformación sin autorización expresa.`),
	P('Las marcas, nombres y logotipos de terceros que aparecen en el sitio (por ejemplo, Google, Google Maps, Street View, Meta o Behance) pertenecen a sus respectivos titulares. Los trabajos mostrados de clientes se publican con su autorización.'),
	H2('Enlaces y contenidos de terceros'),
	P('Este sitio incluye enlaces y contenidos insertados de servicios de terceros, como Google Maps, Street View, Behance, Instagram o WhatsApp. No controlamos esos servicios ni respondemos de sus contenidos o de sus políticas, que puedes consultar en sus propios sitios.'),
	H2('Responsabilidad'),
	P('Trabajamos para que la información del sitio sea correcta y esté actualizada, pero no garantizamos la ausencia de errores ni la disponibilidad continua del sitio. No respondemos de los daños derivados de un uso indebido del sitio ni de interrupciones ajenas a nuestra voluntad.'),
	H2('Protección de datos y cookies'),
	P('El tratamiento de tus datos personales se explica en la <a href="/politica-privacidad/">política de privacidad</a>. El uso de cookies se explica en la política de cookies, a la que puedes acceder desde el pie de página y desde el aviso de cookies.'),
	H2('Legislación aplicable'),
	P('Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a la normativa aplicable, incluida la de protección de los consumidores.'),
]);

const privacidad = page('Política de privacidad', `En ${T.marca} tratamos tus datos personales conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD). Aquí te explicamos qué datos tratamos, para qué y cuáles son tus derechos.`, [
	H2('Responsable del tratamiento'),
	UL([
		`<strong>Responsable:</strong> ${T.nombre} (${T.marca})`,
		`<strong>NIE:</strong> ${T.doc}`,
		`<strong>Domicilio:</strong> ${T.dom}`,
		`<strong>Email:</strong> ${mail}`,
		`<strong>Teléfono:</strong> ${T.tel}`,
	]),
	H2('Qué datos tratamos'),
	UL([
		'<strong>Datos que nos das al contactar</strong> por el formulario, por email, por teléfono o por WhatsApp: nombre, teléfono, email y el contenido de tu solicitud.',
		'<strong>Datos de clientes</strong> necesarios para prestar el servicio y facturarlo: datos de contacto, fiscales y del encargo.',
		'<strong>Datos de navegación</strong> obtenidos mediante cookies, solo cuando las aceptas en el aviso de cookies.',
		'<strong>Imágenes de eventos</strong> captadas por nuestros fotomatones, videomatones y demás servicios durante un evento.',
	]),
	H2('Para qué los usamos y con qué base legal'),
	UL([
		'<strong>Responder a tus consultas y prepararte un presupuesto.</strong> Base legal: la aplicación de medidas precontractuales a petición tuya y tu consentimiento al contactarnos.',
		'<strong>Prestar los servicios contratados, gestionarlos y facturarlos.</strong> Base legal: la ejecución del contrato y el cumplimiento de obligaciones legales, como las fiscales y contables.',
		'<strong>Medir el uso del sitio y mostrar publicidad relevante</strong> a través de servicios como Google Ads. Base legal: tu consentimiento, que das o rechazas en el aviso de cookies y puedes retirar en cualquier momento.',
		'<strong>Enviarte información comercial</strong> solo si nos das tu consentimiento expreso para ello.',
	]),
	H2('Imágenes captadas en eventos'),
	P('Las fotografías y vídeos que realizan nuestros equipos durante un evento se tratan por cuenta del cliente que organiza el evento, para entregárselos. Solo publicamos imágenes en nuestra web o redes sociales con la autorización correspondiente.'),
	H2('Cuánto tiempo conservamos los datos'),
	P('Conservamos tus datos mientras sean necesarios para la finalidad para la que se recogieron. Después los mantenemos bloqueados durante los plazos en los que puedan derivarse responsabilidades legales, por ejemplo los plazos que exige la normativa fiscal y mercantil para los datos de facturación, y finalmente los suprimimos.'),
	H2('A quién comunicamos los datos'),
	P('No cedemos tus datos a terceros salvo obligación legal. Para prestar nuestros servicios usamos proveedores que tratan datos por nuestra cuenta con las garantías exigidas por el RGPD:'),
	UL([
		'<strong>Hostinger</strong>, alojamiento del sitio web y del correo.',
		'<strong>Google</strong>, publicidad y medición (Google Ads, Google Tag Manager) cuando aceptas las cookies correspondientes, así como los servicios de Google Maps y Street View insertados en el sitio.',
		'<strong>Meta (WhatsApp, Instagram)</strong>, cuando eliges contactarnos por esos canales.',
	]),
	P('Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por la Comisión Europea.'),
	H2('Tus derechos'),
	P(`Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento en cualquier momento, escribiendo a ${mail} e indicando qué derecho quieres ejercer.`),
	P('Si consideras que no hemos atendido correctamente tus derechos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).'),
	H2('Menores de edad'),
	P('Este sitio no está dirigido a menores de 14 años. Si eres menor de esa edad, no nos facilites datos personales sin el consentimiento de tus padres o tutores.'),
	H2('Seguridad'),
	P('Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a pérdidas, accesos no autorizados o usos indebidos.'),
	H2('Cookies'),
	P('La información sobre las cookies que usa este sitio y cómo gestionarlas está en la política de cookies, accesible desde el pie de página y desde el aviso de cookies.'),
	H2('Cambios en esta política'),
	P('Podemos actualizar esta política para adaptarla a cambios legales o en nuestros servicios. Publicaremos siempre la versión vigente en esta página.'),
]);

const out = [
	{ slug: 'aviso-legal', title: 'Aviso legal', content: aviso, seo: { title: 'Aviso legal | Movida 360', desc: 'Aviso legal de movida360.eu: datos del titular, condiciones de uso, propiedad intelectual y legislación aplicable.' } },
	{ slug: 'politica-privacidad', id: 3, title: 'Política de privacidad', content: privacidad, seo: { title: 'Política de privacidad | Movida 360', desc: 'Cómo trata Movida 360 tus datos personales: responsable, finalidades, base legal, conservación, destinatarios y tus derechos.' } },
];
require('fs').writeFileSync(__dirname + '/legal.json', JSON.stringify(out, null, 1));
out.forEach((o) => console.log(o.slug, o.content.length));
