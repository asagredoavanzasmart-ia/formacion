import type { Pagina, Tarjeta } from '../influencia/tipos';

/* «Crea tu oferta B2B»: guía práctica para construir una oferta en servicios B2B (mantenimiento, software,
   seguridad, reparación de equipos). Cada página declara sus anclas como { nombre: frase del guion } en el orden
   en que suenan (datos puros: el generador de tiempos los lee con esbuild). Los casos son ilustrativos. */

export type PaginaCO = Pagina & { anclas: Record<string, string> };

export const pag = (p: Omit<PaginaCO, 'frases' | 'els' | 'tarjetas'> & { tarjetas: Tarjeta[] }): PaginaCO => ({ ...p, frases: Object.values(p.anclas), els: [] });

export const portada = pag({
  id: 'co-portada', titulo: 'Crea tu oferta', destaque: 'B2B',
  bajada: 'Una oferta es el trato que pones sobre la mesa.',
  inicio: 'cuando un cliente te dice',
  anclas: {
    pensar: 'lo tengo que pensar', precio: 'casi nunca habla del precio', dudas: 'no despeja sus dudas', construir: 'vas a construir tu propia oferta',
    promocion: 'no es una promoción ni un descuento', servicio: 'tampoco es tu servicio', ofrecer: 'viene de ofrecer', mesa: 'pones sobre la mesa',
    resultado: 'la promesa de un resultado', camino: 'un camino', plazo: 'un plazo', riesgo: 'un riesgo que asumes tú',
  },
  tarjetas: [
    { rotulo: '«Lo tengo que pensar»', texto: 'Casi nunca es el precio: la oferta todavía no despeja las dudas del cliente.', frase: 'lo tengo que pensar' },
    { rotulo: 'Qué no es una oferta', texto: 'No es una promoción, ni un descuento, ni la lista de tu servicio.', frase: 'no es una promoción ni un descuento' },
    { rotulo: 'Qué es', texto: 'El trato sobre la mesa: un resultado, un camino, un plazo y un riesgo que asumes tú.', frase: 'pones sobre la mesa', destacada: true },
  ],
  pregunta: { frase: 'qué te respondió el último cliente', texto: '¿Qué te respondió el último cliente que no te compró?' },
});

export const valor = pag({
  id: 'co-valor', titulo: 'Propuesta de valor', destaque: 'frente a oferta',
  bajada: 'La propuesta es la razón; la oferta es el trato.',
  inicio: 'antes de armarla',
  anclas: {
    separar: 'conviene separar dos ideas', kaplan: 'robert kaplan y david norton', atributos: 'la combinación de atributos', precio: 'precio calidad rapidez',
    relacion: 'la relación que construyes', imagen: 'la imagen de tu marca', pocos: 'se gana en pocos', anderson: 'james anderson', enumera: 'no enumera beneficios',
    puntos: 'uno o dos puntos de diferencia', numeros: 'los demuestra con números', oferta: 'la oferta en cambio', trato: 'el trato concreto',
    clinicas: 'soporte informático para clínicas', rapidez: 'compite por rapidez', propClin: 'el soporte más rápido para clínicas', ofClin: 'respuesta en menos de una hora',
    frio: 'repara equipos de frío industrial', confiab: 'compite por confiabilidad', propFrio: 'el servicio de frío más confiable', ofFrio: 'técnico en planta en cuatro horas',
    consideran: 'te consideran', compran: 'con la oferta te compran',
  },
  tarjetas: [
    { rotulo: 'Kaplan y Norton (2004)', texto: 'Propuesta de valor: la mezcla de atributos por la que te eligen. Precio, calidad, rapidez, funcionalidad, relación e imagen.', frase: 'robert kaplan y david norton' },
    { rotulo: 'Anderson, Narus y van Rossum (2006)', texto: 'En B2B gana el foco: uno o dos puntos de diferencia que el cliente valora, demostrados con números.', frase: 'james anderson' },
    { rotulo: 'La diferencia', texto: 'Con la propuesta de valor te consideran; con la oferta te compran.', frase: 'te consideran', destacada: true },
  ],
  pregunta: { frase: 'en qué atributo quieres', texto: '¿En qué atributo quieres que tu cliente te elija?' },
});

export const dolor = pag({
  id: 'co-dolor', titulo: 'El dolor', destaque: 'real',
  bajada: 'Pregunta por qué hasta llegar a lo que de verdad cuesta.',
  inicio: 'todo parte por saber',
  anclas: {
    duele: 'qué le duele de verdad', gruas: 'grúas horquilla', preventiva: 'mantención preventiva', porque: 'preguntar por qué varias veces',
    fallen: 'para que las grúas no fallen', importa: 'y por qué importa', detenida: 'una grúa detenida', camiones: 'los camiones salen tarde', multas: 'paga multas',
    despachos: 'vendes despachos a tiempo', visitas: 'le vendieron visitas',
  },
  tarjetas: [
    { rotulo: 'Ejemplo ilustrativo', texto: 'Mantenimiento de grúas horquilla en un centro de distribución.', frase: 'grúas horquilla' },
    { rotulo: 'La cadena de porqués', texto: 'Grúa detenida → bodega frenada → camiones tarde → multas.', frase: 'preguntar por qué varias veces', destacada: true },
    { rotulo: 'Lo que vendes', texto: 'No vendes mantención: vendes despachos a tiempo. Continuidad, no visitas.', frase: 'vendes despachos a tiempo' },
  ],
  pregunta: { frase: 'cuál es el porqué más profundo', texto: '¿Cuál es el porqué más profundo detrás de lo que tu cliente pide?' },
});

export const promesa = pag({
  id: 'co-promesa', titulo: 'La promesa', destaque: 'medible',
  bajada: 'Un resultado con número y plazo, que el cliente pueda comprobar.',
  inicio: 'con el dolor claro',
  anclas: {
    promesa: 'defines la promesa', numero: 'con número y plazo', audaz: 'audaz pero alcanzable', integral: 'servicio integral de seguridad', nada: 'no dice nada',
    robos: 'cero robos en tu bodega', quince: 'menos de quince minutos', software: 'en software es igual', flota: 'gestión de flota', combustible: 'bajar el gasto en combustible',
    indicador: 'un indicador que el cliente ya controla', creerte: 'sin tener que creerte',
  },
  tarjetas: [
    { rotulo: 'La promesa', texto: 'Un resultado con número y plazo, audaz pero alcanzable.', frase: 'defines la promesa', destacada: true },
    { rotulo: 'Seguridad (ejemplo)', texto: '«Cero robos en tu bodega en 90 días, con respuesta en terreno en menos de 15 minutos».', frase: 'cero robos en tu bodega' },
    { rotulo: 'Cómo se mide', texto: 'Con un indicador que el cliente ya controla: lo comprueba sin tener que creerte.', frase: 'un indicador que el cliente ya controla' },
  ],
  pregunta: { frase: 'qué número cambiaría', texto: '¿Qué número cambiaría en la empresa de tu cliente si tu servicio funciona?' },
});

export const fallas = pag({
  id: 'co-fallas', titulo: 'Cada falla,', destaque: 'una pieza de la oferta',
  bajada: 'Resuelve dentro de la oferta cada razón por la que el cliente fallaría.',
  inicio: 'el paso que más cierra ventas',
  anclas: {
    anotar: 'anotar por qué tu cliente podría fallar', resolver: 'resolver cada razón', tres: 'tres dudas', confia: 'si confía en ti', implementar: 'si su empresa podrá implementarlo',
    metodo: 'si el método funciona', escucha: 'quien vende software de mantenimiento', cargar: 'no va a cargar los datos', nadie: 'nadie lo usó', pieza: 'una pieza de la oferta',
    historial: 'cargas el historial', capacitas: 'capacitas en la planta', clave: 'un usuario clave', formato: 'decides el formato', porti: 'lo hago por ti',
    contigo: 'lo hago contigo', ensenas: 'te enseño a hacerlo', esfuerzo: 'menos esfuerzo percibe',
  },
  tarjetas: [
    { rotulo: 'Tres dudas de fondo', texto: '¿Confío en ti? ¿Mi empresa podrá implementarlo? ¿El método funciona en mi caso?', frase: 'tres dudas' },
    { rotulo: 'Software de mantenimiento (ejemplo)', texto: 'Cargas el historial de equipos, capacitas en planta y dejas un usuario clave.', frase: 'quien vende software de mantenimiento', destacada: true },
    { rotulo: 'Tres formatos', texto: 'Lo hago por ti, lo hago contigo o te enseño a hacerlo. Más hecho por ti, menos esfuerzo.', frase: 'decides el formato' },
  ],
  pregunta: { frase: 'qué pieza de tu oferta elimina', texto: '¿Qué pieza de tu oferta elimina cada razón por la que tu cliente fallaría?' },
});

export const victoria = pag({
  id: 'co-victoria', titulo: 'Victoria rápida', destaque: 'y hoja de ruta',
  bajada: 'Hitos visibles desde la primera semana.',
  inicio: 'nadie compra un horizonte difuso',
  anclas: {
    difuso: 'un horizonte difuso', rapida: 'una victoria rápida', hoja: 'una hoja de ruta con hitos', medicos: 'equipos médicos', semana: 'en la semana uno',
    diagnostico: 'el diagnóstico de todo el parque', riesgo: 'con el riesgo de cada equipo', treinta: 'al día treinta', repuestos: 'repuestos asegurados',
    cuarto: 'al cuarto mes', disponibilidad: 'la disponibilidad medida', arranque: 'la reunión de arranque', mano: 'tiene en la mano',
  },
  tarjetas: [
    { rotulo: 'Semana 1', texto: 'Diagnóstico de todo el parque, con el riesgo de cada equipo.', frase: 'en la semana uno', destacada: true },
    { rotulo: 'Día 30', texto: 'Equipos críticos con repuestos asegurados.', frase: 'al día treinta' },
    { rotulo: 'Mes 4', texto: 'Disponibilidad medida y reportada a la dirección.', frase: 'al cuarto mes' },
  ],
  pregunta: { frase: 'qué podrías entregar', texto: '¿Qué podrías entregar en tus primeros siete días que tu cliente pueda ver?' },
});

export const garantia = pag({
  id: 'co-garantia', titulo: 'La garantía:', destaque: 'riesgo compartido',
  bajada: 'En B2B, garantizar es alinear incentivos.',
  inicio: 'la garantía es el seguro de vida',
  anclas: {
    seguro: 'el seguro de vida', riesgo: 'si tú no asumes parte del riesgo', devolver: 'devolver el dinero', incentivos: 'alinear incentivos', calderas: 'calderas industriales',
    noventa: 'noventa y ocho por ciento', descuenta: 'descuenta de la factura', creible: 'para que sea creíble', acceso: 'dar acceso a la planta', aprobar: 'aprobar a tiempo los repuestos',
  },
  tarjetas: [
    { rotulo: 'Seguro de vida', texto: 'Si tú no asumes parte del riesgo, el cliente tampoco lo hará.', frase: 'el seguro de vida' },
    { rotulo: 'Calderas (ejemplo)', texto: '98 % de disponibilidad; cada hora bajo la meta se descuenta de la factura.', frase: 'calderas industriales', destacada: true },
    { rotulo: 'Condiciones', texto: 'Creíble si el cliente cumple su parte: acceso a la planta y repuestos aprobados a tiempo.', frase: 'para que sea creíble' },
  ],
  pregunta: { frase: 'qué riesgo de tu cliente', texto: '¿Qué riesgo de tu cliente estarías dispuesto a asumir tú?' },
});

export const precio = pag({
  id: 'co-precio', titulo: 'El precio:', destaque: 'contra el valor',
  bajada: 'Se cobra por el resultado, no por tus horas.',
  inicio: 'el precio se fija contra el valor',
  anclas: {
    valor: 'el valor del resultado', horas: 'no contra tus horas', linea: 'una línea de producción detenida', fortuna: 'una fortuna por día', dos: 'evitar dos detenciones',
    tarifa: 'la tarifa del técnico', caminos: 'dos caminos', participa: 'participa más y paga menos', delega: 'lo delega todo y paga más', caja: 'su tiempo y su caja',
  },
  tarjetas: [
    { rotulo: 'Valor, no horas', texto: 'Evitar dos detenciones de una línea vale más que la tarifa del técnico de la competencia.', frase: 'el valor del resultado', destacada: true },
    { rotulo: 'Camino 1', texto: 'El cliente participa más y paga menos.', frase: 'participa más y paga menos' },
    { rotulo: 'Camino 2', texto: 'El cliente lo delega todo y paga más.', frase: 'lo delega todo y paga más' },
  ],
  pregunta: { frase: 'cuánto vale en dinero', texto: '¿Cuánto vale, en dinero, el resultado que prometes?' },
});

export const sintesis = pag({
  id: 'co-sintesis', titulo: 'Tu oferta', destaque: 'en una frase',
  bajada: 'A quién, qué resultado, en qué plazo, con cuánto esfuerzo y con qué garantía.',
  inicio: 'una oferta fuerte cabe',
  anclas: {
    frase: 'cabe en una frase', quien: 'a quién ayudas', resultado: 'qué resultado logras', plazo: 'en qué plazo', esfuerzo: 'con cuánto esfuerzo', garantia: 'con qué garantía',
    ejemplo: 'por ejemplo', centros: 'ayudamos a centros de distribución', gruas: 'de sus grúas disponibles', llevamos: 'llevamos la mantención', descontamos: 'descontamos de tu factura',
    real: 'con dolor real', desaparece: 'desaparece',
  },
  tarjetas: [
    { rotulo: 'Cinco piezas', texto: 'A quién ayudas, qué resultado, en qué plazo, con cuánto esfuerzo y con qué garantía.', frase: 'a quién ayudas', destacada: true },
    { rotulo: 'Ejemplo', texto: '«98 % de tus grúas disponibles en 90 días; llevamos mantención y repuestos, y descontamos cada hora bajo la meta».', frase: 'por ejemplo' },
    { rotulo: 'El efecto', texto: 'Dolor real, avances rápidos y riesgo compartido: el «lo tengo que pensar» desaparece.', frase: 'con dolor real' },
  ],
  pregunta: { frase: 'cómo suena hoy tu oferta', texto: '¿Cómo suena hoy tu oferta en una sola frase?' },
});

export const ORDEN: PaginaCO[] = [portada, valor, dolor, promesa, fallas, victoria, garantia, precio, sintesis];

export const PAGINAS: Record<string, PaginaCO> = Object.fromEntries(ORDEN.map((p) => [p.id, p]));
