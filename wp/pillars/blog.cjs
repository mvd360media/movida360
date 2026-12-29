// Blog de búsquedas locales: entradas que responden a lo que se busca en Google
// sobre redes sociales, Google Maps y contenido. Genera blog.json. No publica.
const L = require('./lib.cjs');
const { B, p, h, render } = L;
const M = require('./media_eventos.json');

const REDES = '/marketing-digital/redes-sociales-valencia/';
const REEL = REDES + '#reel-gratis';
const SEO = '/marketing-digital/seo-local-valencia/';
const P = (t) => p(t);
const H2 = (t) => h(2, t);
const H3 = (t) => h(3, t);
const list = (items, ordered) => B('core/list', ordered ? { ordered: true } : {}, items.map((t) => B('core/list-item', { content: t })));
const cta = (title, text, label = 'Quiero mi reel gratis', url = REEL) => [
	B('core/separator', {}),
	h(2, title),
	P(text),
	L.buttons([[label, url], ['Escribirnos', '/contacto/', true]]),
];
const faqSchema = (items) => '<!-- wp:html -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }) + '</script>\n<!-- /wp:html -->';
const faqBlocks = (items) => [H2('Preguntas frecuentes'), ...items.flatMap(([q, a]) => [H3(q), P(a)])];
const REEL_TXT = '¿Quieres ver cómo trabajamos antes de hablar de dinero? Te grabamos un reel gratis: pensamos la idea, lo grabamos en tu negocio con cámara, lo editamos y lo publicamos en tu cuenta. Si te gusta, te preparamos una propuesta con estrategia de contenido. Uno por negocio, para negocios de Valencia y alrededores.';

const POSTS = [];

/* 1 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'cuanto-cuesta-community-manager-valencia',
	title: '¿Cuánto cuesta un community manager en Valencia? Qué entra en el precio',
	seo: { title: '¿Cuánto Cuesta un Community Manager en Valencia?', desc: 'Qué hace que el precio de un community manager en Valencia suba o baje: redes, publicaciones, fotos y vídeo, publicidad y mensajes. Guía para comparar.', kw: 'cuánto cuesta un community manager en Valencia' },
	featured: M['gestion-redes-sociales-valencia-cuentas-instagram.webp'].id,
	excerpt: 'Antes de comparar presupuestos de community manager, mira qué incluye cada uno: no es lo mismo publicar fotos que te pasan que venir a tu negocio a grabar.',
	faq: [
		['¿Por qué dos presupuestos de community manager son tan distintos?', 'Porque casi nunca incluyen lo mismo. Uno puede limitarse a publicar el material que tú le mandas y otro venir a tu negocio a grabar, editar, publicar, responder y hacer campañas.'],
		['¿Es mejor pagar por publicación o una cuota mensual?', 'Depende de lo que necesites. Por publicación tienes control del gasto; con una cuota mensual hay una estrategia detrás y alguien pendiente de tus redes todo el mes.'],
		['¿La publicidad en Instagram va incluida?', 'Normalmente no: una cosa es la gestión de la campaña y otra el dinero que se paga a Meta por los anuncios. Pregunta siempre si el presupuesto incluye las dos cosas o solo la gestión.'],
	],
	blocks: () => [
		P('Si estás buscando cuánto cuesta un community manager en Valencia, ya habrás visto que los presupuestos no se parecen en nada. No es que unos engañen y otros no: es que casi nunca están presupuestando lo mismo. En esta guía te contamos qué hace que el precio suba o baje, para que puedas comparar con criterio.'),
		P('En Movida 360 no publicamos tarifas cerradas porque dependen de las piezas que te contamos aquí. Lo que sí hacemos es preparar un presupuesto cerrado y, antes, grabarte un reel gratis para que veas cómo trabajamos.'),
		H2('Lo que más cambia el precio'),
		H3('1. Cuántas redes y cuántas publicaciones'),
		P('No es lo mismo llevar solo Instagram que Instagram, Facebook y TikTok. Tampoco es lo mismo publicar dos veces por semana que todos los días con historias. Antes de pedir precio, decide en qué redes está de verdad tu cliente.'),
		H3('2. Quién hace las fotos y los vídeos'),
		P('Es la diferencia más grande, y la que menos se ve en un presupuesto. Hay community managers que solo publican lo que tú les envías desde el móvil. Otros vienen a tu negocio, graban, editan y te dan contenido para todo el mes. Si tú no tienes tiempo de hacer fotos, el primero te saldrá barato, pero tus redes seguirán igual.'),
		H3('3. Si responde mensajes y comentarios'),
		P('Contestar a quien pregunta por precios, horarios o reservas por Instagram es trabajo diario. Pregunta si está incluido y en qué horario.'),
		H3('4. Si hay publicidad'),
		P('Las campañas en Instagram y Facebook se presupuestan aparte: por un lado la gestión de la campaña y, por otro, lo que se paga a Meta por los anuncios. Asegúrate de saber qué parte está incluida.'),
		H3('5. Estrategia y medición'),
		P('Un calendario pensado para tu negocio, con fechas clave (temporada, Fallas, Navidad, apertura de terraza…) y una revisión de qué publicaciones traen mensajes o reservas, vale más que publicar mucho sin rumbo.'),
		H2('Cómo comparar dos presupuestos de community manager'),
		P('Pide que cada presupuesto te diga por escrito:'),
		list(['En qué redes publica y cuántas veces por semana.', 'Si hace fotos y vídeos en tu negocio, y cuántas sesiones al mes.', 'Si responde mensajes y comentarios.', 'Si incluye publicidad y si el dinero de los anuncios va aparte.', 'Cada cuánto te enseña resultados y cuáles.', 'Si hay permanencia.']),
		P('Con esa lista delante, dos presupuestos que parecían muy distintos se pueden comparar en cinco minutos.'),
		H2('¿Freelance o agencia?'),
		P('Un freelance suele ser más barato y cercano; una agencia suele tener producción de foto y vídeo y alguien que te cubre si una persona falta. Lo explicamos con más detalle en <a href="/community-manager-freelance-o-agencia/">community manager freelance o agencia: qué te conviene</a>.'),
		...faqBlocks([
			['¿Por qué dos presupuestos de community manager son tan distintos?', 'Porque casi nunca incluyen lo mismo. Uno puede limitarse a publicar el material que tú le mandas y otro venir a tu negocio a grabar, editar, publicar, responder y hacer campañas.'],
			['¿Es mejor pagar por publicación o una cuota mensual?', 'Depende de lo que necesites. Por publicación tienes control del gasto; con una cuota mensual hay una estrategia detrás y alguien pendiente de tus redes todo el mes.'],
			['¿La publicidad en Instagram va incluida?', 'Normalmente no: una cosa es la gestión de la campaña y otra el dinero que se paga a Meta por los anuncios. Pregunta siempre si el presupuesto incluye las dos cosas o solo la gestión.'],
		]),
		...cta('Pide tu presupuesto con un reel de prueba', REEL_TXT + ' Más información en <a href="' + REDES + '">gestión de redes sociales en Valencia</a>.'),
	],
});

/* 2 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'como-elegir-agencia-redes-sociales-valencia',
	title: 'Cómo elegir agencia de redes sociales en Valencia: 7 preguntas antes de firmar',
	seo: { title: 'Cómo Elegir Agencia de Redes Sociales en Valencia', desc: '7 preguntas para una agencia de redes sociales en Valencia antes de firmar: contenido, resultados, permanencia y quién lleva tu cuenta.', kw: 'agencia de redes sociales Valencia' },
	featured: M['redes-sociales-delorean-lounge-instagram.webp'].id,
	excerpt: 'Siete preguntas para hacer a cualquier agencia de social media en Valencia antes de dejarle tus redes, y qué respuestas deberían hacerte dudar.',
	faq: [
		['¿Qué debo pedir a una agencia de redes sociales antes de contratarla?', 'Ejemplos de cuentas que gestiona, quién va a llevar tu cuenta, quién hace las fotos y los vídeos, cómo te enseña resultados, si hay permanencia y qué pasa con tus perfiles si lo dejas.'],
		['¿Una agencia puede garantizarme seguidores?', 'Desconfía si lo hace. Los seguidores se pueden comprar, pero no compran nada en tu negocio. Lo que importa son mensajes, reservas y visitas.'],
	],
	blocks: () => [
		P('Buscar «agencia de redes sociales en Valencia» o «agencia social media Valencia» devuelve decenas de opciones. Casi todas prometen lo mismo: contenido, estrategia y crecimiento. Para distinguirlas, lo mejor es preguntar. Estas son las siete preguntas que haríamos nosotros si estuviéramos al otro lado.'),
		H2('1. ¿Puedo ver cuentas que gestionáis ahora mismo?'),
		P('No vale un PDF con capturas bonitas. Pide perfiles reales, activos, que puedas abrir desde el móvil. En nuestra página de <a href="' + REDES + '">gestión de redes sociales</a> tienes enlazadas cuentas que llevamos, publicadas con permiso de cada cliente.'),
		H2('2. ¿Quién va a llevar mi cuenta?'),
		P('En algunas agencias la persona que te vende no es la que te gestiona, y la que te gestiona cambia cada pocos meses. Pregunta con quién vas a hablar el día a día.'),
		H2('3. ¿Quién hace las fotos y los vídeos?'),
		P('Si la respuesta es «nos los mandas tú», la agencia solo va a publicar. Si tú no tienes tiempo de grabar, tus redes no van a cambiar. Pregunta si vienen a tu negocio y cada cuánto.'),
		H2('4. ¿Cómo me vais a enseñar los resultados?'),
		P('Los «me gusta» no pagan facturas. Pide que te enseñen mensajes, reservas, llamadas o visitas a tu web que vienen de redes, y cada cuánto lo revisáis juntos.'),
		H2('5. ¿Me podéis enseñar resultados de mi sector?'),
		P('Una agencia seria no publica las métricas de sus clientes, porque son suyas. Pero sí debería poder enseñarte, en privado, cómo han ido cuentas parecidas a la tuya. Nosotros lo hacemos: nos dices tu sector y te enviamos resultados reales.'),
		H2('6. ¿Hay permanencia?'),
		P('No es malo que la haya, pero tienes que saberlo antes. Pregunta también qué pasa si quieres dejarlo antes de tiempo.'),
		H2('7. Si lo dejo, ¿las cuentas son mías?'),
		P('Los perfiles, las contraseñas y el contenido deben ser tuyos desde el primer día. Si la agencia abre las cuentas a su nombre, pide que las pongan a nombre de tu negocio.'),
		H2('Una forma rápida de salir de dudas'),
		P('Hablar está bien, pero ver el trabajo es mejor. Por eso, antes de hacerte una propuesta, te grabamos un reel gratis en tu negocio: así sabes exactamente qué vas a recibir.'),
		...faqBlocks([
			['¿Qué debo pedir a una agencia de redes sociales antes de contratarla?', 'Ejemplos de cuentas que gestiona, quién va a llevar tu cuenta, quién hace las fotos y los vídeos, cómo te enseña resultados, si hay permanencia y qué pasa con tus perfiles si lo dejas.'],
			['¿Una agencia puede garantizarme seguidores?', 'Desconfía si lo hace. Los seguidores se pueden comprar, pero no compran nada en tu negocio. Lo que importa son mensajes, reservas y visitas.'],
		]),
		...cta('Pruébanos con un reel gratis', REEL_TXT),
	],
});

/* 3 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'community-manager-freelance-o-agencia',
	title: '¿Community manager freelance o agencia de redes sociales? Qué le conviene a tu negocio',
	seo: { title: 'Community Manager Freelance o Agencia: Qué te Conviene', desc: '¿Contratar un community manager freelance o una agencia de redes sociales? Ventajas, inconvenientes y qué preguntar según el tamaño y el tipo de tu negocio.', kw: 'community manager o agencia' },
	featured: M['redes-sociales-dra-angelica-bouret-contenido.webp'].id,
	excerpt: 'Un freelance, una agencia o hacerlo tú: lo que gana y lo que pierde tu negocio con cada opción, sin rodeos.',
	faq: [
		['¿Qué es más barato, un freelance o una agencia?', 'Normalmente un freelance, porque tiene menos estructura. Pero compara lo que incluye cada uno: si el freelance no hace fotos ni vídeo, tendrás que pagarlos aparte o hacerlos tú.'],
		['¿Puedo llevar yo mis redes?', 'Sí, si tienes tiempo y constancia. Si publicas cuando te acuerdas, se nota en el alcance y en los mensajes que te llegan.'],
	],
	blocks: () => [
		P('Cuando un negocio decide que sus redes no pueden seguir dependiendo del rato libre del dueño, aparece la duda: ¿contrato a un community manager freelance o a una agencia? Las dos opciones funcionan. Lo que cambia es qué necesitas tú.'),
		H2('Opción 1: hacerlo tú'),
		P('Es lo más barato y nadie conoce tu negocio mejor que tú. El problema es el tiempo: publicar bien lleva pensar la idea, grabar, editar, escribir y responder. Si tus redes tienen semanas con tres publicaciones y meses sin ninguna, el problema no son las ganas, es la agenda.'),
		H2('Opción 2: un community manager freelance'),
		P('Ventajas: trato directo, cercanía y, normalmente, un precio más bajo.'),
		P('Lo que tienes que preguntar: si viene a tu negocio a grabar o solo publica lo que le mandas, qué pasa cuando se va de vacaciones o se pone enfermo y cuántas cuentas lleva a la vez.'),
		H2('Opción 3: una agencia de redes sociales'),
		P('Ventajas: suele haber producción propia de fotos y vídeo, alguien que te cubre si una persona falta y servicios que se suman (web, ficha de Google, publicidad) sin coordinar a varios proveedores.'),
		P('Lo que tienes que preguntar: quién va a llevar tu cuenta de verdad y si va a cambiar cada pocos meses. Te dejamos <a href="/como-elegir-agencia-redes-sociales-valencia/">7 preguntas para elegir agencia de redes sociales en Valencia</a>.'),
		H2('Cómo decidir en dos minutos'),
		list(['Si tienes fotos y vídeos y solo te falta tiempo para publicar: un freelance puede bastarte.', 'Si no tienes contenido y no tienes tiempo de grabar: busca quien venga a tu negocio a hacerlo, sea freelance o agencia.', 'Si además quieres publicidad, web o mejorar tu ficha de Google: una agencia te ahorra coordinar a varios.']),
		H2('Cómo lo hacemos en Movida 360'),
		P('Somos una agencia pequeña de Valencia: hablas siempre con la misma persona y la producción de fotos y vídeo es nuestra. Antes de proponerte nada, te grabamos un reel gratis en tu negocio.'),
		...faqBlocks([
			['¿Qué es más barato, un freelance o una agencia?', 'Normalmente un freelance, porque tiene menos estructura. Pero compara lo que incluye cada uno: si el freelance no hace fotos ni vídeo, tendrás que pagarlos aparte o hacerlos tú.'],
			['¿Puedo llevar yo mis redes?', 'Sí, si tienes tiempo y constancia. Si publicas cuando te acuerdas, se nota en el alcance y en los mensajes que te llegan.'],
		]),
		...cta('¿Lo vemos con un reel de tu negocio?', REEL_TXT),
	],
});

/* 4 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'apertura-perfiles-redes-sociales-negocio',
	title: 'Apertura de perfiles en redes sociales para tu negocio: qué hay que configurar',
	seo: { title: 'Apertura de Perfiles en Redes Sociales para Negocios', desc: 'Qué configurar al abrir el Instagram, Facebook o TikTok de tu negocio: tipo de cuenta, nombre, biografía, enlaces y contacto. Lista paso a paso.', kw: 'apertura de perfiles en redes sociales' },
	featured: M['redes-sociales-duboh-lashes-beauty-instagram.webp'].id,
	excerpt: 'Abrir el Instagram de tu negocio lleva cinco minutos. Dejarlo bien configurado para que te encuentren y te escriban, un poco más. Esta es la lista.',
	faq: [
		['¿Tengo que abrir el perfil de mi negocio en todas las redes?', 'No. Abre solo las redes donde está tu cliente y que puedas mantener. Un perfil abandonado da peor imagen que no tenerlo.'],
		['¿Hacéis la apertura de perfiles como servicio suelto?', 'Sí. Creamos y configuramos los perfiles de tu negocio, con las primeras publicaciones y las historias destacadas, aunque después los gestiones tú.'],
	],
	blocks: () => [
		P('Abrir el Instagram de tu negocio lleva cinco minutos. Dejarlo bien configurado, para que te encuentren, entiendan qué haces y te escriban, lleva algo más. Esta es la lista que seguimos cuando hacemos una apertura de perfiles en redes sociales para un negocio de Valencia.'),
		H2('Antes de abrir nada'),
		list(['Decide en qué redes está tu cliente: un restaurante vive en Instagram; una empresa que vende a otras empresas, en LinkedIn.', 'Usa el mismo nombre en todas las redes y, si se puede, el mismo que en tu ficha de Google y tu web.', 'Prepara logo, una foto de portada y tres o cuatro publicaciones para que el perfil no se vea vacío el primer día.', 'Abre las cuentas con un correo de tu negocio, no con el personal de quien te ayuda.']),
		H2('Instagram'),
		list(['Pásala a cuenta profesional (de empresa) para ver estadísticas y tener botones de contacto.', 'Elige bien la categoría: es lo que aparece debajo de tu nombre.', 'Escribe la biografía pensando en quien te descubre: qué haces, dónde estás y qué tiene que hacer (reservar, escribir, pedir cita).', 'Añade el enlace a tu web o a tu sistema de reservas, y el botón de WhatsApp o de llamada.', 'Crea historias destacadas con lo que más te preguntan: carta, precios, cómo llegar, opiniones.']),
		H2('Facebook'),
		list(['Crea una página de empresa, no un perfil personal con el nombre del negocio.', 'Rellena horario, dirección, teléfono y web: Facebook también aparece en Google.', 'Conéctala con Instagram desde Meta Business Suite para publicar en las dos y responder los mensajes en un solo sitio.']),
		H2('TikTok'),
		list(['Pásala a cuenta de empresa.', 'Pon el enlace a tu web y una biografía corta.', 'Ábrela solo si vas a publicar vídeo de forma constante.']),
		H2('No te olvides de Google'),
		P('Tu ficha de Google es, muchas veces, lo primero que ve un cliente, antes que tus redes. Asegúrate de que el nombre, el horario y las fotos coinciden con lo que pones en Instagram. Si tienes dudas con la ficha, mira nuestra guía para <a href="/aparecer-google-maps-negocio-valencia/">aparecer en Google Maps con tu negocio en Valencia</a>.'),
		H2('Si prefieres que lo hagamos nosotros'),
		P('Hacemos la apertura de perfiles en redes sociales como servicio suelto: creamos y configuramos tus perfiles, te dejamos hechas las primeras publicaciones y las historias destacadas, y te los entregamos listos aunque después los gestiones tú. Y si quieres ver cómo quedaría tu contenido, te grabamos un reel gratis.'),
		...faqBlocks([
			['¿Tengo que abrir el perfil de mi negocio en todas las redes?', 'No. Abre solo las redes donde está tu cliente y que puedas mantener. Un perfil abandonado da peor imagen que no tenerlo.'],
			['¿Hacéis la apertura de perfiles como servicio suelto?', 'Sí. Creamos y configuramos los perfiles de tu negocio, con las primeras publicaciones y las historias destacadas, aunque después los gestiones tú.'],
		]),
		...cta('¿Te abrimos y configuramos los perfiles?', 'Cuéntanos qué redes quieres y te lo dejamos listo. ' + REEL_TXT, 'Pedir apertura de perfiles', '/contacto/'),
	],
});

/* 5 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'community-manager-marca-blanca',
	title: 'Community manager en marca blanca para agencias: cómo trabajamos',
	seo: { title: 'Community Manager en Marca Blanca para Agencias', desc: 'Community manager y social media en marca blanca para agencias: gestionamos y producimos contenido para tus clientes con tu marca, desde Valencia.', kw: 'community manager marca blanca' },
	featured: 1948,
	excerpt: 'Si tu agencia tiene más clientes que manos, o le falta producción de foto y vídeo, podemos trabajar para tus clientes con tu marca.',
	faq: [
		['¿Vuestro nombre aparece ante mi cliente?', 'No, salvo que tú lo quieras. Trabajamos con tu marca y tú mantienes la relación con tu cliente.'],
		['¿Podéis grabar contenido para clientes de mi agencia?', 'Sí, en Valencia y alrededores vamos al negocio de tu cliente a grabar fotos y vídeos para sus redes.'],
	],
	blocks: () => [
		P('Hay agencias que venden bien y se quedan cortas de manos. Otras tienen buenos estrategas pero nadie que vaya a grabar al negocio del cliente. Para las dos, existe el community manager en marca blanca: alguien que hace el trabajo para tus clientes, con tu marca, sin que tu cliente lo note.'),
		H2('Qué hacemos en marca blanca'),
		list(['Gestión de redes sociales de tus clientes: calendario, publicación y respuesta a comentarios y mensajes.', 'Producción de contenido: sesiones de fotos y vídeo y reels en el negocio de tu cliente, en Valencia y alrededores.', 'Edición de vídeo y diseño de piezas para redes.', 'Campañas en Instagram y Facebook.', 'Apertura y configuración de perfiles.']),
		H2('Cómo trabajamos con tu agencia'),
		list(['Tú hablas con tu cliente; nosotros hablamos contigo.', 'Trabajamos con tu marca, tus plantillas de informe y tus herramientas, si las tienes.', 'Acordamos contigo plazos de entrega y cómo apruebas el contenido antes de publicarlo.', 'No contactamos con tus clientes salvo que tú nos lo pidas.'], true),
		H2('Para qué agencias tiene sentido'),
		list(['Agencias de diseño web o SEO que quieren ofrecer redes sin contratar a nadie.', 'Agencias de marketing que necesitan producción de foto y vídeo en Valencia.', 'Consultores y freelances que tienen más clientes de los que pueden llevar.']),
		H2('Por qué con nosotros'),
		P('Tenemos producción propia de foto y vídeo, community manager certificado por Meta y gestionamos cuentas de clínicas, estética, hostelería y ocio. Si quieres, grabamos un reel gratis para uno de tus clientes y así ves cómo trabajamos.'),
		...faqBlocks([
			['¿Vuestro nombre aparece ante mi cliente?', 'No, salvo que tú lo quieras. Trabajamos con tu marca y tú mantienes la relación con tu cliente.'],
			['¿Podéis grabar contenido para clientes de mi agencia?', 'Sí, en Valencia y alrededores vamos al negocio de tu cliente a grabar fotos y vídeos para sus redes.'],
		]),
		...cta('¿Hablamos de tu agencia?', 'Cuéntanos cuántos clientes llevas y qué te falta, y te proponemos cómo encajar. Más sobre nuestro servicio en <a href="' + REDES + '">gestión de redes sociales en Valencia</a>.', 'Hablar de mi agencia', '/contacto/'),
	],
});

/* 6 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'ideas-reels-restaurantes-bares',
	title: '12 ideas de reels para restaurantes y bares (y cómo grabarlos sin parar el servicio)',
	seo: { title: '12 Ideas de Reels para Restaurantes y Bares', desc: 'Ideas de reels para restaurantes, bares y cafeterías: el plato estrella, la cocina, el equipo, la terraza… y cómo grabarlos sin parar el servicio.', kw: 'ideas de reels para restaurantes' },
	featured: M['redes-sociales-fotografia-delorean-lounge-valencia.webp'].id,
	excerpt: 'Doce ideas de reels que cualquier restaurante o bar puede grabar en su local, y cómo organizarlas para no parar el servicio.',
	faq: [
		['¿Cuánto debe durar un reel de restaurante?', 'Lo justo para enseñar lo que quieres sin que la gente pase al siguiente. Los primeros segundos son los que deciden si alguien se queda.'],
		['¿Puedo grabar los reels con el móvil?', 'Sí, para el día a día. Para el contenido principal de tu marca, la luz y la estabilidad marcan la diferencia.'],
	],
	blocks: () => [
		P('El problema de casi todos los restaurantes con Instagram no es la falta de ideas, es la falta de tiempo. Aquí tienes doce ideas de reels que se pueden grabar en tu local, y al final te contamos cómo organizarlas en una sola sesión para no parar el servicio.'),
		H2('Ideas centradas en la comida'),
		list(['<strong>El plato estrella de cerca</strong>: el momento en que se corta, se sirve o se rompe la yema.', '<strong>De la cocina a la mesa</strong>: un plano siguiendo al camarero desde el pase hasta el cliente.', '<strong>El menú del día en 10 segundos</strong>: los platos pasando uno detrás de otro.', '<strong>El cóctel o el café que se prepara</strong>: barra, manos y el resultado final.']),
		H2('Ideas centradas en el sitio'),
		list(['<strong>Un recorrido por el local</strong>: de la puerta a la mejor mesa, como si entrara el cliente.', '<strong>La terraza al atardecer</strong>: la hora en que más apetece reservar.', '<strong>Antes y después de abrir</strong>: el local vacío y el local lleno.', '<strong>La mesa para grupos</strong>: para quien organiza una cena de empresa o un cumpleaños.']),
		H2('Ideas centradas en las personas'),
		list(['<strong>Presenta al equipo</strong>: quién cocina, quién atiende, cuánto tiempo llevan.', '<strong>El dueño cuenta un plato</strong>: de dónde sale la receta, en menos de 30 segundos.', '<strong>Lo que más os piden</strong>: el equipo nombrando sus platos favoritos.', '<strong>Una reseña real en pantalla</strong>: la opinión de un cliente sobre el plato que se está viendo.']),
		H2('Cómo grabarlos sin parar el servicio'),
		list(['Agrupa las ideas por zona (cocina, barra, sala, terraza) y grábalas en una sola sesión.', 'Elige la hora tranquila: antes de abrir o el día de cierre.', 'Graba los platos con luz natural cerca de una ventana o con una luz preparada, nunca solo con la del techo.', 'Graba más de lo que necesitas: de una sesión salen reels para semanas.'], true),
		P('Si además quieres que la gente que te descubre en Instagram vea tu local antes de venir, un <a href="/tours-virtuales/tour-virtual-restaurantes/">tour virtual 360° para restaurantes</a> en tu ficha de Google hace el resto.'),
		...faqBlocks([
			['¿Cuánto debe durar un reel de restaurante?', 'Lo justo para enseñar lo que quieres sin que la gente pase al siguiente. Los primeros segundos son los que deciden si alguien se queda.'],
			['¿Puedo grabar los reels con el móvil?', 'Sí, para el día a día. Para el contenido principal de tu marca, la luz y la estabilidad marcan la diferencia.'],
		]),
		...cta('¿Te grabamos el primero gratis?', REEL_TXT),
	],
});

/* 7 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'aparecer-google-maps-negocio-valencia',
	title: 'Cómo aparecer en Google Maps con tu negocio en Valencia: lo que depende de ti',
	seo: { title: 'Cómo Aparecer en Google Maps con tu Negocio en Valencia', desc: 'Qué revisar para aparecer en Google Maps con tu negocio en Valencia: categoría, pin, fichas duplicadas, fotos, reseñas reales y web. Sin promesas.', kw: 'aparecer en Google Maps' },
	featured: M['seo-local-valencia-resultados-google-maps.webp'].id,
	excerpt: 'Nadie puede garantizarte el primer puesto en Google Maps, pero hay cosas que sí dependen de ti. Esta es la lista para revisarlas en tu ficha.',
	faq: [
		['¿Me pueden garantizar salir el primero en Google Maps?', 'No. El orden lo decide Google según la relevancia, la distancia y la prominencia de tu negocio. Desconfía de quien te lo garantice.'],
		['¿Cuánto tarda en notarse una mejora en la ficha?', 'Las mejoras en la ficha suelen empezar a notarse en pocas semanas. Compara siempre con el mismo mes del año anterior para descontar la temporada.'],
	],
	blocks: () => [
		P('Cuando alguien en Valencia busca «restaurante cerca de mí» o «clínica dental en Torrent», Google le enseña tres negocios en el mapa. Nadie puede garantizarte ser uno de ellos, porque el orden lo decide Google. Pero sí hay cosas que dependen de ti, y casi siempre hay alguna mal.'),
		H2('Cómo decide Google'),
		P('Google explica que se basa en tres factores: <strong>relevancia</strong> (si tu ficha encaja con lo que se busca), <strong>distancia</strong> (lo cerca que estás de quien busca) y <strong>prominencia</strong> (lo conocido que es tu negocio: reseñas, enlaces, menciones). La distancia no se puede cambiar; las otras dos, sí.'),
		H2('La lista para revisar tu ficha de Google'),
		list(['<strong>Categoría principal</strong>: la que mejor describe lo que vendes, no la más genérica.', '<strong>El pin en su sitio</strong>: si manda a la calle de atrás, pierdes clientes que no llegan.', '<strong>Sin fichas duplicadas</strong>: una ficha antigua y otra nueva reparten tus reseñas y tus visitas.', '<strong>Horario real</strong>, también en festivos y en agosto.', '<strong>Fotos actuales</strong>: si las últimas son de hace años o del negocio anterior, el cliente duda.', '<strong>Tour 360° o Street View del interior</strong>: que vean el local por dentro antes de venir.', '<strong>Reseñas reales</strong> y respuestas a todas, también a las malas.', '<strong>Una web</strong> que confirme lo que dice la ficha: servicios, zona y contacto.'], true),
		H2('Lo que no deberías hacer'),
		list(['Comprar reseñas: van contra las normas de Google y pueden hacer que suspendan tu ficha.', 'Meter palabras clave en el nombre del negocio («Bar Pepe mejor paella Valencia»): también va contra las normas.', 'Abrir una ficha nueva cuando cambias de local en lugar de actualizar la que tienes.']),
		H2('Cómo saber si ha funcionado'),
		P('En tu Perfil de Empresa puedes ver cuántas personas han visto tu ficha, las llamadas y las solicitudes de cómo llegar. Guarda una captura antes de cambiar nada y compárala con el mismo mes del año anterior. Así lo hacemos en nuestros <a href="' + SEO + '">trabajos de SEO local en Valencia</a>.'),
		...faqBlocks([
			['¿Me pueden garantizar salir el primero en Google Maps?', 'No. El orden lo decide Google según la relevancia, la distancia y la prominencia de tu negocio. Desconfía de quien te lo garantice.'],
			['¿Cuánto tarda en notarse una mejora en la ficha?', 'Las mejoras en la ficha suelen empezar a notarse en pocas semanas. Compara siempre con el mismo mes del año anterior para descontar la temporada.'],
		]),
		...cta('¿Revisamos tu ficha de Google?', 'Te decimos qué está frenando tu negocio en Google Maps y cómo mejorarlo, sin compromiso.', 'Revisar mi ficha de Google', '/contacto/'),
	],
});

/* 8 ------------------------------------------------------------------ */
POSTS.push({
	slug: 'que-publicar-instagram-clinica-estetica',
	title: 'Qué publicar en Instagram si tienes una clínica o un centro de estética',
	seo: { title: 'Qué Publicar en Instagram: Clínicas y Centros de Estética', desc: 'Ideas para el Instagram de una clínica dental, estética o de belleza: equipo, instalaciones, tratamientos explicados y preguntas frecuentes.', kw: 'Instagram para clínicas' },
	featured: M['redes-sociales-clinica-oral-dental-instagram.webp'].id,
	excerpt: 'Un paciente quiere saber quién le va a atender y cómo es la clínica antes de pedir cita. Esto es lo que funciona publicar, y lo que conviene evitar.',
	faq: [
		['¿Puedo publicar fotos de antes y después de mis pacientes?', 'Solo con su consentimiento expreso por escrito, y revisando la normativa de publicidad sanitaria que aplique a tu tratamiento. Ante la duda, consulta a tu colegio profesional.'],
		['¿Cada cuánto debería publicar una clínica?', 'Con la frecuencia que puedas mantener. Es mejor publicar dos veces por semana todo el año que todos los días un mes y luego desaparecer.'],
	],
	blocks: () => [
		P('Antes de pedir cita, un paciente quiere saber dos cosas: quién le va a atender y cómo es el sitio. El Instagram de una clínica o de un centro de estética es, muchas veces, donde lo comprueba. Estas son las publicaciones que mejor responden a esas preguntas.'),
		H2('1. Presenta al equipo'),
		P('Cara, nombre y qué hace cada persona. Un vídeo corto del profesional explicando a qué se dedica quita mucho miedo antes de la primera visita.'),
		H2('2. Enseña las instalaciones'),
		P('La recepción, la sala de espera, el gabinete o la cabina. Si además quieres que lo vean desde Google, un <a href="/tours-virtuales/tour-virtual-clinicas/">tour virtual 360° para clínicas</a> permite recorrerla entera.'),
		H2('3. Explica un tratamiento en 30 segundos'),
		P('Para quién es, cuánto dura, si duele y qué hay que hacer después. Son las preguntas que te hacen en la consulta: respóndelas antes.'),
		H2('4. Resuelve las preguntas frecuentes'),
		P('Guarda las dudas que te llegan por WhatsApp o en recepción y conviértelas en publicaciones o historias destacadas.'),
		H2('5. Cuenta el día a día'),
		P('La llegada de un equipo nuevo, una formación del equipo, la preparación de la clínica por la mañana. Hace la cuenta cercana.'),
		H2('6. Opiniones reales'),
		P('Comparte reseñas de Google de pacientes (sin datos personales). Funciona mejor que decir tú lo bien que trabajas.'),
		H2('Lo que conviene evitar'),
		list(['Fotos de antes y después sin consentimiento por escrito del paciente.', 'Promesas de resultados: cada paciente es distinto.', 'Imágenes de banco que no son tu clínica: el paciente lo nota al llegar.']),
		H2('Ejemplos de cuentas que gestionamos'),
		P('Llevamos las redes de clínicas y centros de estética en Valencia, como Clínica Oral Dental, la Dra. Angélica Bouret o Duboh Lashes & Beauty. Puedes verlas enlazadas en nuestra página de <a href="' + REDES + '">gestión de redes sociales</a>.'),
		...faqBlocks([
			['¿Puedo publicar fotos de antes y después de mis pacientes?', 'Solo con su consentimiento expreso por escrito, y revisando la normativa de publicidad sanitaria que aplique a tu tratamiento. Ante la duda, consulta a tu colegio profesional.'],
			['¿Cada cuánto debería publicar una clínica?', 'Con la frecuencia que puedas mantener. Es mejor publicar dos veces por semana todo el año que todos los días un mes y luego desaparecer.'],
		]),
		...cta('¿Te grabamos un reel de tu clínica?', REEL_TXT),
	],
});

const { C } = L;
const BYID = {}; Object.values(M).forEach((v) => { if (v && v.id) BYID[v.id] = v.large || v.url; });
BYID[1948] = 'https://movida360.eu/wp-content/uploads/2026/12/community-manager-marca-blanca-agencias-valencia.webp';
const IMGS = require('./blog_images.json');
Object.values(IMGS).forEach(([id, url]) => { BYID[id] = url; });
POSTS.forEach((pt) => { if (IMGS[pt.slug]) pt.featured = IMGS[pt.slug][0]; });
const narrow = (bg, inner, top, bottom) => B('core/group', { align: 'full', backgroundColor: bg, layout: { type: 'constrained', contentSize: '820px' },
	style: { spacing: { padding: { top, bottom, left: '20px', right: '20px' } } } }, inner);
const wrap = (pt) => [
	narrow(C.dark2, [
		L.eyebrow('Blog · Guía para negocios de Valencia', 'left'),
		h(1, pt.title, { style: { typography: { fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', lineHeight: '1.15' } } }),
		p(pt.excerpt, { style: { typography: { fontSize: '1.15rem' }, color: { text: '#e6ebf2' } } }),
		p('<a href="/blog/">← Todas las guías</a>', { style: { typography: { fontSize: '14px' } } }),
	], '150px', '40px'),
	narrow(C.dark, [L.img(pt.featured, BYID[pt.featured], pt.title, '16/9'), ...pt.blocks()], '50px', '80px'),
];
const out = POSTS.map((pt) => ({
	slug: pt.slug, title: pt.title, seo: pt.seo, featured: pt.featured, excerpt: pt.excerpt,
	content: render(wrap(pt)) + '\n\n' + faqSchema(pt.faq),
}));
const blogPage = render([
	narrow(C.dark2, [
		L.eyebrow('Blog', 'left'),
		h(1, 'Guías de marketing local para negocios de Valencia', { style: { typography: { fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: '1.15' } } }),
		p('Redes sociales, Google Maps y contenido: qué hacer, qué preguntar y qué evitar antes de contratar a nadie.', { style: { typography: { fontSize: '1.15rem' }, color: { text: '#e6ebf2' } } }),
	], '150px', '40px'),
	L.section(C.dark, [
		...L.grid(POSTS.map((pt) => L.card([
			L.img(pt.featured, BYID[pt.featured], pt.title, '16/10'),
			h(3, '<a href="/' + pt.slug + '/">' + pt.title + '</a>', { style: { typography: { fontSize: '1.25rem' } } }),
			L.muted(pt.excerpt),
			L.link('Leer la guía', '/' + pt.slug + '/'),
		])), 2),
	], { pad: '50px' }),
	L.ctaBand('¿Prefieres que lo hagamos nosotros?', 'Te grabamos un reel gratis en tu negocio para que veas cómo trabajamos. Uno por negocio, en Valencia y alrededores.', [['Quiero mi reel gratis', REEL], ['Revisar mi ficha de Google', '/contacto/']]),
]);
require('fs').writeFileSync(__dirname + '/blog_page.html', blogPage);
require('fs').writeFileSync(__dirname + '/blog.json', JSON.stringify(out, null, 1));
out.forEach((pt) => console.log(pt.slug, pt.content.length, pt.seo.title.length, pt.seo.desc.length));
