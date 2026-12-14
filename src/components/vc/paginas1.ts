import type { Pagina, Tarjeta } from '../influencia/tipos';

/* «Ventas complejas» (copia guiada de «Ventas B2B»), secciones 1 a 13 del guion. Cada página declara sus
   anclas como { nombre: frase del audio } en el orden en que suenan (datos puros, sin React). */

export type PaginaVC = Pagina & { anclas: Record<string, string> };

export const pag = (p: Omit<PaginaVC, 'frases' | 'els' | 'tarjetas'> & { tarjetas: Tarjeta[] }): PaginaVC => ({ ...p, frases: Object.values(p.anclas), els: [] });

export const portada = pag({
  id: 'vc-portada', titulo: 'Formación estratégica:', destaque: 'Ventas complejas',
  bajada: 'En una venta compleja le vendes a un grupo que decide.',
  inicio: 'en una venta compleja no le vendes',
  anclas: {
    grupo: 'un grupo que decide', cuenta: 'gana la cuenta', influyen: 'quiénes influyen en la compra', empresas: 'a qué empresas dedicar', oferta: 'con qué oferta llegar',
    peligro: 'las señales de peligro', cambio: 'disposición de cada persona al cambio', proceso: 'ordenar tu proceso comercial', experiencia: 'si ya tienes experiencia', familiar: 'te va a parecer familiar', viaje: 'un viaje con muchas paradas',
    parada: 'en cada parada hay alguien', gana: 'qué gana esa persona', momento: 'en qué momento hablarle', metodo: 'ganar por metodología', estrategia: 'metodología y estrategia',
  },
  tarjetas: [
    { rotulo: 'Un grupo que decide', texto: 'Quien entiende al grupo que decide gana la cuenta.', frase: 'un grupo que decide', destacada: true },
    { rotulo: 'El recorrido', texto: 'Roles, ICP y oferta, banderas rojas, modos de respuesta y proceso comercial.', frase: 'quiénes influyen en la compra' },
    { rotulo: 'Un viaje con paradas', texto: 'En cada parada hay alguien que puede decir que no.', frase: 'un viaje con muchas paradas' },
  ],
  pregunta: { frase: 'cuántas personas crees', texto: '¿Cuántas personas crees que participaron en la última compra importante que te hicieron, incluyendo las que nunca llegaste a conocer?' },
});

export const evolucion = pag({
  id: 'vc-evolucion', titulo: 'Comparativa:', destaque: 'Evolución de la venta',
  bajada: 'De una decisión en una cabeza a una propuesta que pasa por muchas manos.',
  inicio: 'evolución de la venta en una venta simple',
  anclas: {
    simple: 'en una venta simple', cabeza: 'una sola cabeza', escucha: 'un comprador escucha', decide: 'evalúa y decide', dos: 'dos compradores',
    pareja: 'una pareja que compra una casa', conversan: 'conversan se ponen de acuerdo', firma: 'aunque solo uno firme', mesa: 'en la misma mesa',
    ejemplos: 'veamos en algunos ejemplos', personas: 'pasa por diferentes personas',
    condominio: 'un ejemplo de un condominio', mayordomo: 'es el mayordomo', administrador: 'a veces con el administrador', vecino: 'el primer contacto es un vecino',
    varia: 'va variando caso a caso', poder: 'más poder de decisión', mano: 'pasa de mano en mano', alMayordomo: 'del vecino al mayordomo',
    alAdmin: 'del mayordomo al administrador', preguntas: 'vuelve al mayordomo con preguntas', comite: 'llega al comité', sinConocer: 'sin haber conocido al vendedor',
    aliados: 'decisores que están a favor', coach: 'los llamados coach', aliadosT: 'serán tus aliados', motivo: 'algún motivo que debes averiguar', interes: 'tienen un interés',
    ayudarte: 'dispuestos a ayudarte', riesgo: 'el mayor riesgo', cualquiera: 'cualquiera que recibe la propuesta', detractor: 'transformarse en un detractor',
    contra: 'en contra de que tú ganes', veto: 'tiene poder de veto', basta: 'solo basta que él diga que no', fuera: 'tu propuesta quede fuera',
    conocer: 'ni siquiera llegues a conocer', detC: 'el detractor podría ser el mayordomo', presupuesto: 'se sale de presupuesto', unmes: 'toma un mes',
    mediana: 'una empresa mediana', mantenimiento: 'un jefe de mantenimiento', contableM: 'viaja al área contable', devuelve: 'la devuelve a mantenimiento',
    dudas: 'dudas sobre los requerimientos', legalM: 'la reenvía al asesor legal', socios: 'dos socios decisores', comercial: 'en la gerencia comercial',
    operaciones: 'la gerencia de operaciones', delivery: 'afectar el delivery', clientes: 'a sus clientes', todos: 'todos conversan con todos', vuelve: 'va y vuelve',
    detM: 'el detractor podría ser el de mantenimiento', proveedor: 'confianza en otro proveedor', tresM: 'el viaje toma tres meses',
    grande: 'una empresa de mayor tamaño', analista: 'un analista de compras', tecnico: 'el jefe técnico', finanzas: 'luego por finanzas', rrhh: 'después por recursos humanos',
    legal: 'el área legal', seguridad: 'y por seguridad', observaciones: 'con observaciones', meses: 'siguen pasando los meses', gerencia: 'llega a gerencia general',
    malFormulados: 'mal formulados', presupuestos: 'los aumentos de los presupuestos', escalando: 'termina escalando a dirección', decisor: 'termina siendo el decisor',
    detG: 'el detractor es seguridad', prevencionista: 'un prevencionista', nadie: 'a quien nadie consideró', dolor: 'dolor de cabeza', validar: 'validar la propuesta', perseguir: 'perseguir y esperar documentos', reglamento: 'el reglamento interno', irl: 'actualizados y ajustados', punto: 'punto por punto', seis: 'tarda seis meses',
    todosCasos: 'en todos los casos', conversacion: 'en una conversación', recorrido: 'cada parada del recorrido',
  },
  tarjetas: [
    { rotulo: 'Venta simple', texto: 'Uno o dos compradores en la misma mesa, como una pareja que compra una casa.', frase: 'en una venta simple' },
    { rotulo: 'Venta compleja', texto: 'La propuesta pasa por diferentes personas y va y vuelve: condominio (1 mes), empresa mediana (3 meses), empresa grande (6 meses).', frase: 'veamos en algunos ejemplos', destacada: true },
    { rotulo: 'Aliados y detractores', texto: 'El coach o champion te ayuda desde dentro; un detractor con poder de veto puede dejarte fuera sin que lo conozcas.', frase: 'decisores que están a favor' },
  ],
  pregunta: { frase: 'cómo podrías entonces abordar', texto: '¿Cómo podrías entonces abordar ahora las ventas B2B con esta nueva perspectiva?' },
});

export const intro = pag({
  id: 'vc-intro', titulo: 'Introducción a la', destaque: 'venta compleja',
  bajada: 'Varias aprobaciones, una estructura que cambia y roles en vez de títulos.',
  inicio: 'introducción a la venta compleja',
  anclas: {
    varias: 'varias personas deben dar', firmas: 'cuántas firmas', cambia: 'cambia constantemente', ascensos: 'hay ascensos', relacion: 'una sola persona ya no es suficiente',
    titulos: 'dejar de buscar títulos', roles: 'los roles de compra clave', titulo: 'un título dice', rol: 'un rol dice', libera: 'si libera el dinero',
    bloquearla: 'si puede bloquearla', guiarte: 'guiarte desde adentro', gerente: 'el mismo gerente',
  },
  tarjetas: [
    { rotulo: 'Definición', texto: 'Una venta compleja es aquella donde varias personas deben aprobar antes de que la compra se concrete.', frase: 'varias personas deben dar' },
    { rotulo: 'El desafío', texto: 'La estructura cambia constantemente: una buena relación con una sola persona ya no basta.', frase: 'cambia constantemente' },
    { rotulo: 'La solución', texto: 'Dejar de buscar títulos en el organigrama e identificar los roles de compra clave.', frase: 'dejar de buscar títulos', destacada: true },
  ],
  pregunta: { frase: 'conoces el rol de cada persona', texto: '¿Conoces el rol de cada persona con la que hablas, o solo su cargo?' },
});

export const estrategia = pag({
  id: 'vc-estrategia', titulo: 'Estrategia frente a', destaque: 'táctica',
  bajada: 'Un buen plan táctico es tan bueno como la estrategia que lo precedió.',
  inicio: 'estrategia frente a táctica',
  anclas: {
    plan: 'un buen plan táctico', tactica: 'la táctica son las habilidades', presentaciones: 'presentaciones y demostraciones', objeciones: 'manejo de objeciones',
    visible: 'la parte visible', inmediato: 'su resultado es inmediato', estrategia: 'la estrategia es todo', antes: 'antes de llegar a esa reunión', global: 'el plan global',
    influencias: 'analizar las influencias', improvisar: 'no puedes improvisar', encanto: 'tu encanto', partido: 'piensa en un partido', cancha: 'la jugada en la cancha', decide: 'la estrategia decide',
  },
  tarjetas: [
    { rotulo: 'Táctica', texto: 'El qué: presentaciones, objeciones y cierres frente al cliente. Resultado inmediato.', frase: 'la táctica son las habilidades' },
    { rotulo: 'Estrategia', texto: 'El cómo: preparación antes del contacto y análisis de las influencias de compra.', frase: 'la estrategia es todo', destacada: true },
    { rotulo: 'Sin improvisar', texto: 'Sin tarea previa, el encanto y el cierre se gastan con la persona equivocada.', frase: 'no puedes improvisar' },
  ],
  pregunta: { frase: 'cuánto tiempo dedicas', texto: '¿Cuánto tiempo dedicas a preparar una reunión frente al que pasas dentro de ella?' },
});

export const vendedores = pag({
  id: 'vc-vendedores', titulo: 'Tradicional', destaque: 'vs estratégico',
  bajada: 'Dos maneras de abordar las grandes cuentas.',
  inicio: 'ventas complejas el vendedor tradicional',
  anclas: {
    tradicional: 'el enfoque del vendedor tradicional', pez: 'el pez gordo', mapeo: 'hace un mapeo', premisa: 'la premisa del primero', aprueba: 'quién aprueba realmente',
    glamorosa: 'es glamorosa', cena: 'una cena', dirigida: 'es dirigida', coach: 'sobre el coach', politica: 'la política interna', ciego: 'el punto ciego',
    delega: 'delega la decisión técnica', pierde: 'pierde una venta segura', gana: 'gana la cuenta',
  },
  tarjetas: [
    { rotulo: 'Vendedor tradicional', texto: 'Relaciones personales con el pez gordo y una cena brillante; pierde una venta «segura».', frase: 'el enfoque del vendedor tradicional' },
    { rotulo: 'Vendedor con estrategia', texto: 'Mapea influencias, busca un coach y gana la cuenta con un resultado planificado.', frase: 'hace un mapeo', destacada: true },
    { rotulo: 'El punto ciego', texto: 'Ignorar al gerente de división y a los técnicos: el gerente general delega la decisión técnica.', frase: 'el punto ciego' },
  ],
  pregunta: { frase: 'en cuál de los dos perfiles', texto: '¿En cuál de los dos perfiles te reconoces cuando una cuenta grande se pone difícil?' },
});

export const pilares = pag({
  id: 'vc-pilares', titulo: 'Los 4 pilares de la', destaque: 'estrategia',
  bajada: 'Roles, ICP y oferta, banderas rojas y proceso comercial.',
  inicio: 'los cuatro pilares de la estrategia',
  anclas: {
    roles: 'el primero son los roles', economico: 'el comprador económico', usuarios: 'los compradores usuarios', tecnicos: 'los compradores técnicos', coach: 'y el coach',
    icp: 'el segundo pilar', oferta: 'propuesta de valor irresistible', banderas: 'el tercer pilar', alerta: 'alerta temprana', proceso: 'el cuarto es el proceso', tiempo: 'gestionar tu tiempo',
  },
  tarjetas: [
    { rotulo: 'Roles de influencia', texto: 'Comprador económico, usuarios, técnicos y coach: todos los que aprueban o vetan.', frase: 'el primero son los roles', destacada: true },
    { rotulo: 'ICP + oferta y banderas rojas', texto: 'A qué empresas dedicar esfuerzo con qué oferta, y un sistema de alerta temprana.', frase: 'el segundo pilar' },
    { rotulo: 'Proceso comercial', texto: 'Gestionar tiempo y recursos durante todo el ciclo de la oportunidad.', frase: 'el cuarto es el proceso' },
  ],
  pregunta: { frase: 'cuál de estos cuatro pilares', texto: '¿Cuál de estos cuatro pilares está hoy más débil en tu forma de vender?' },
});

export const roles = pag({
  id: 'vc-roles', titulo: 'Los 5 roles de la', destaque: 'venta compleja',
  bajada: 'Identifica a cada actor clave.',
  inicio: 'los roles de influencia empiezan',
  anclas: {
    economico: 'el comprador económico es', presupuesto: 'guardián del presupuesto', roi: 'el roi', uno: 'solo hay uno', veto: 'veto unilateral', diferencia: 'a diferencia del comprador usuario',
    demostrar: 'le debes demostrar', impacto: 'impacto en los resultados', experiencias: 'experiencias previas', ajusta: 'se ajusta al presupuesto',
    precio: 'solo busca precio', ganancia: 'sin perjudicar tu ganancia', sal: 'o sal de una vez',
    usuario: 'el comprador usuario es', vive: 'vive con la solución', afectado: 'su trabajo se vea afectado', operatividad: 'la operatividad', sabotaje: 'sabotee tu solución', fracasar: 'termine por fracasar',
    tecnico: 'el comprador técnico es', puerta: 'guardián de la puerta', abogados: 'abogados contadores', mantenimiento: 'jefes de mantenimiento', descartar: 'su objetivo es descartar', poder: 'la diferencia de poder', sacarte: 'decir que no y sacarte', sifinal: 'dar el sí final',
    coach: 'el coach es tu', brujula: 'tu brújula', orientacion: 'se le pide orientación', jugadas: 'tú corres las jugadas',
    detractor: 'por último el detractor', nogane: 'tu propuesta no gane', desconfianza: 'siente desconfianza', amenazado: 'se siente amenazado', incentivo: 'algún incentivo',
    amistad: 'por amistad', otro: 'coach de otro proveedor', mision: 'es tu misión', contrarrestar: 'para contrarrestarlos',
  },
  tarjetas: [
    { rotulo: 'Comprador económico', texto: 'Guardián del presupuesto: uno por objetivo de venta, con veto unilateral.', frase: 'el comprador económico es', destacada: true },
    { rotulo: 'Usuario y técnico', texto: 'El usuario vive con la solución; el técnico filtra. Ambos pueden decir que no; solo el económico da el sí final.', frase: 'el comprador usuario es' },
    { rotulo: 'Coach y detractor', texto: 'El coach te orienta desde adentro; el detractor quiere que pierdas: averigua sus motivos.', frase: 'el coach es tu' },
  ],
  pregunta: { frase: 'quién cumple hoy el rol de coach', texto: '¿Quién cumple hoy el rol de coach y detractor en tu cuenta más importante?' },
});

export const economico = pag({
  id: 'vc-economico', titulo: 'Identificando al', destaque: 'comprador económico',
  bajada: 'Tiene la autoridad final para liberar fondos.',
  inicio: 'identificar al comprador económico',
  anclas: {
    autoridad: 'la autoridad final', estatico: 'no es estático', cambia: 'cambia según el objetivo de venta', sube: 'sube o baja', flotar: 'lo hacen flotar',
    presupuesto: 'el presupuesto a más dinero', tamano: 'el tamaño de la empresa', condiciones: 'las condiciones del negocio', dificiles: 'en tiempos difíciles',
    directivos: 'pasa a los directivos', experiencia: 'la experiencia previa', primera: 'la primera vez que te compran', impacto: 'el impacto organizacional',
    crecimiento: 'su crecimiento o su estabilidad', preguntas: 'hazte dos preguntas', nivel: 'en qué nivel de tu propia empresa', ajustando: 'la diferencia de tamaño',
    riesgo: 'considerando el riesgo', arriba: 'más arriba o más abajo', oro: 'la regla de oro', encima: 'un nivel por encima', indirectas: 'preguntas indirectas',
    saldran: 'de qué presupuesto saldrán', final: 'cómo funciona la decisión final', mienten: 'fingen tener el poder', coach: 'mejor aún con tu coach',
  },
  tarjetas: [
    { rotulo: 'Factor de flotación', texto: 'Presupuesto, condiciones, experiencia previa e impacto suben o bajan el nivel de quien decide.', frase: 'lo hacen flotar', destacada: true },
    { rotulo: 'Preguntas de ubicación', texto: '¿En qué nivel de tu empresa se decidiría esto? ¿Más arriba o más abajo según el riesgo?', frase: 'hazte dos preguntas' },
    { rotulo: 'Confirmación', texto: 'Preguntas indirectas sobre el presupuesto y la decisión final, o tu coach.', frase: 'preguntas indirectas' },
  ],
  pregunta: { frase: 'qué pasaría con tu venta', texto: '¿Qué pasaría con tu venta si la persona que crees que decide no fuera quien libera el dinero?' },
});

export const tecnico = pag({
  id: 'vc-tecnico', titulo: 'Comprador', destaque: 'técnico',
  bajada: 'El portero evalúa lo medible y puede bloquear.',
  inicio: 'el comprador técnico es el portero',
  anclas: {
    portero: 'es el portero', medible: 'evalúa lo medible', bloqueo: 'capacidad de bloqueo técnico',
    kahneman: 'daniel kahneman', prospect: 'prospect theory', econometrica: 'econometrica en 1979', perdida: 'el dolor de una pérdida', ganancia: 'una ganancia equivalente',
    aversion: 'esta aversión a la pérdida', ganarMas: 'ganar más', equivocarse: 'sino no equivocarse', reputacion: 'recae sobre su reputación',
    perfiles: 'algunos perfiles de ejemplo',
    operacion: 'el técnico de la operación', ingenieros: 'ingenieros jefes de planta', terreno: 'funcionen en el terreno', viabilidad: 'la viabilidad real',
    compatibilidad: 'compatibilidad con sistemas', confiabilidad: 'confiabilidad y soporte', humo: 'cero humo comercial', especificaciones: 'especificaciones medibles',
    equipos: 'el manejo de sus equipos', pruebas: 'pruebas de rendimiento', garantias: 'garantías de soporte', reconocido: 'ser reconocido como el experto', emergencias: 'emergencias operativas',
    documentacion: 'el técnico de documentación', areas: 'áreas internas de legal', auditan: 'auditan que el contrato', formal: 'el riesgo formal', trazabilidad: 'la trazabilidad',
    habilitacion: 'la habilitación del comprador', gartner: 'desarrollada por gartner', recorrido: 'recorrido de compra b2b de 2019', premisa: 'su premisa central',
    persuadir: 'solo persuadir al cliente', herramientas: 'herramientas concretas', atascarse: 'sin atascarse', lista: 'la documentación lista para auditar',
    matrices: 'matrices de cumplimiento', contratos: 'contratos claros', certificaciones: 'certificaciones y supuestos', blindaje: 'blindaje profesional',
    protocolo: 'al pie de la letra', responsabilidad: 'podría tener responsabilidad',
    externo: 'el asesor externo', contadores: 'contadores externos consultores', agencia: 'el problema de agencia', jensen: 'michael jensen', journal: 'journal of financial economics',
    coinciden: 'no siempre coinciden', filtros: 'bajo dos filtros', solida: 'que sea sólida', honorarios: 'sus propios honorarios', validador: 'intégralo como validador',
    directorio: 'ante el directorio', complementa: 'complementa no reemplaza',
    cualquiera: 'cualquiera de estos tres perfiles', defensiva: 'desconfianza defensiva', samuelson: 'william samuelson', statu: 'denominaron sesgo de statu quo',
    actual: 'mantener la situación actual', mejor: 'objetivamente mejor', pierden: 'pierden control', error: 'un error frecuente', etiquetar: 'etiquetar cualquier resistencia',
    racional: 'completamente racional', fallidas: 'implementaciones fallidas', restricciones: 'restricciones internas', legitima: 'una objeción técnica legítima',
    destruye: 'destruye tu credibilidad', regla: 'la regla es la misma', motivos: 'valida sus motivos reales', control: 'mantienen el control', valida: 'valida con tu coach antes',
  },
  tarjetas: [
    { rotulo: 'El técnico de la operación', texto: 'Responde por que todo funcione: especificaciones medibles, pruebas y soporte, cero humo comercial.', frase: 'el técnico de la operación' },
    { rotulo: 'Documentación y cumplimiento', texto: 'Audita contrato, costos y normativa: entrégale la documentación lista para auditar.', frase: 'el técnico de documentación', destacada: true },
    { rotulo: 'El asesor externo', texto: 'Sus incentivos no coinciden del todo con los del cliente: intégralo como validador.', frase: 'el asesor externo' },
  ],
  pregunta: { frase: 'cuál de estos tres porteros', texto: '¿Cuál de estos tres porteros te ha cerrado una puerta alguna vez?' },
});

export const perfiles = pag({
  id: 'vc-perfiles', titulo: 'Resultados y ganancias', destaque: 'por perfil',
  bajada: 'Las empresas obtienen resultados; solo las personas obtienen ganancias.',
  inicio: 'resultados y ganancias por perfil',
  anclas: {
    resultados: 'las empresas obtienen resultados', ganancias: 'obtienen ganancias', miller: 'robert miller', mismo: 'un mismo resultado',
    economico: 'el comprador económico evalúa', costo: 'bajo costo de propiedad', flujo: 'un flujo de caja', visionario: 'un líder visionario', bono: 'asegurar su bono',
    usuario: 'el comprador usuario evalúa', productividad: 'eficiencia y productividad', facil: 'trabajar más fácil', familia: 'estar con su familia',
    tecnico: 'el comprador técnico evalúa', puntuales: 'entregas puntuales', precio: 'un buen precio', reputacion: 'mejorar su reputación', salvo: 'sentirse a salvo',
    recuerda: 'recuerda los roles de influencia', tres: 'los tres roles de compra', postura: 'sino una postura', cualquiera: 'cualquiera de los tres puede', capa: 'una segunda capa',
    coach: 'el coach prefiere tu propuesta', area: 'algo en su área', meta: 'contribuye a una meta', cierres: 'que tú cierres con éxito', reconocimiento: 'el reconocimiento por haber traído',
    detractor: 'el detractor funciona igual', avance: 'tu propuesta no avance', control: 'no perder control', forma: 'la forma de trabajo actual', otra: 'coach de otra propuesta',
    repiten: 'se repiten por perfil', unicas: 'únicas para cada persona',
  },
  tarjetas: [
    { rotulo: 'Resultados', texto: 'Tangibles y corporativos: costo de propiedad, ROI, productividad, especificaciones.', frase: 'las empresas obtienen resultados' },
    { rotulo: 'Ganancias', texto: 'Subjetivas y personales: verse visionario, menos estrés, mejor reputación.', frase: 'obtienen ganancias', destacada: true },
    { rotulo: 'Coach y detractor', texto: 'Una postura, no un cargo: el coach gana si avanzas; el detractor, si te frenan.', frase: 'sino una postura' },
  ],
  pregunta: { frase: 'qué gana personalmente quien decide', texto: '¿Qué gana personalmente quien decide tu próxima venta, y qué perdería quien hoy la frena?' },
});

export const preguntas = pag({
  id: 'vc-preguntas', titulo: 'Descubriendo', destaque: 'resultados y ganancias',
  bajada: 'Preguntas en capas: de resultados, de actitud, internas y para tu coach.',
  inicio: 'descubriendo resultados y ganancias',
  anclas: {
    rara: 'rara vez se dicen', temprano: 'quiere salir temprano', teme: 'teme perder el control', capas: 'las preguntas van en capas',
    objetivas: 'las preguntas de resultados', kpi: 'los kpi', impacto: 'qué impacto necesitan', actitud: 'las preguntas de actitud', conceptual: 'en conceptual selling', opina: 'qué opina y cómo',
    internas: 'las preguntas internas', gana: 'qué gana personalmente esta persona', coach: 'las preguntas para tu coach', mesa: 'nadie dice en la mesa',
    caso: 'veamos un caso', distribuidora: 'una distribuidora evalúa', gerente: 'con el gerente de operaciones', fallan: 'cuántas entregas fallan', indicador: 'con qué indicador van',
    datos: 'te responde con datos', horas: 'reclamos y horas extra', pasas: 'luego pasas a la actitud', sientes: 'cómo te sientes con la forma', preocupa: 'qué te preocupa de cambiar',
    aparece: 'ahí aparece la ganancia', noche: 'lo llamen de noche', une: 'une las dos capas', bajan: 'si bajan las entregas', hora: 'salir a su hora', ganres: 'esa es la ganancia',
    jefe: 'pero el jefe de', cortas: 'con frases cortas', garantias: 'más garantías', detractor: 'puede ser un detractor', preguntasCoach: 'le preguntas a tu coach',
    realmente: 'qué le preocupa realmente', mantiene: 'que mantiene el control', datosTI: 'el control de los datos', manos: 'la administración en manos', ganar: 'algo que ganar', cargo: 'venderle a un cargo',
  },
  tarjetas: [
    { rotulo: 'Resultados y actitud', texto: 'Las de resultados descubren hechos; las de actitud, qué opina y cómo se siente la persona.', frase: 'las preguntas de resultados' },
    { rotulo: 'Internas', texto: 'Si entrego este resultado, ¿qué gana personalmente esta persona?', frase: 'las preguntas internas', destacada: true },
    { rotulo: 'Para tu coach', texto: 'Lo que nadie dice en la mesa: qué le preocupa realmente a cada persona.', frase: 'las preguntas para tu coach' },
  ],
  pregunta: { frase: 'qué pregunta de actitud', texto: '¿Qué pregunta de actitud podrías hacer en tu próxima reunión?' },
});

export const aterrizaje = pag({
  id: 'vc-aterrizaje', titulo: 'Aterrizaje y', destaque: 'expansión',
  bajada: 'Entrar chico y validado: la Oferta Troya abre la cuenta grande y financia la espera.',
  inicio: 'el perfil del cliente ideal y la oferta comienzan',
  anclas: {
    entrada: 'una estrategia de entrada', contrario: 'hacen lo contrario', grande: 'todo al proyecto grande', negocian: 'negocian tres', sueldos: 'los sueldos y los proveedores',
    pago: 'el pago llega a noventa', rojo: 'la caja se va a rojo', credito: 'aparece el crédito', troya: 'con la oferta troya', servicio: 'un servicio de entrada',
    puente: 'un segmento puente', presupuesto: 'de cinco a cincuenta millones', cierre: 'un cierre de treinta', propositos: 'cumple tres propósitos', validacion: 'la validación técnica',
    posicion: 'el posicionamiento porque', excel: 'la fila más barata del excel', expansion: 'y la expansión porque', lanza: 'punta de lanza', caldera: 'certificar una caldera',
    siete: 'se cierra en siete', contrato: 'un contrato anual', decide: 'la clave está en quién decide', opex: 'el opex', personas: 'una o dos personas',
    capex: 'el capex y pasa', comites: 'por comités y directorios', mesa: 'sentado en la mesa', financian: 'las entradas cortas financian', fracasan: 'muchas ventas complejas fracasan',
    primerdia: 'el primer día',
  },
  tarjetas: [
    { rotulo: 'Oferta Troya', texto: 'Servicio de entrada acotado y de bajo riesgo: segmento puente de 5 a 50 millones, cierre en 30 a 45 días.', frase: 'con la oferta troya', destacada: true },
    { rotulo: 'Tres propósitos', texto: 'Validación técnica, posicionamiento por criterio y expansión como punta de lanza.', frase: 'cumple tres propósitos' },
    { rotulo: 'El OPEX abre el CAPEX', texto: 'Deciden 1 o 2 personas, rápido; validado, te sientas donde se decide el proyecto grande.', frase: 'la clave está en quién decide' },
  ],
  pregunta: { frase: 'cuál sería la oferta troya', texto: '¿Cuál sería la Oferta Troya más pequeña que podrías ofrecer a tu cliente soñado?' },
});

export const icp = pag({
  id: 'vc-icp', titulo: 'Perfil del cliente', destaque: 'ideal (ICP)',
  bajada: 'Mientras más específico, más respuestas y más ventas.',
  inicio: 'el perfil del cliente ideal el icp',
  anclas: {
    error: 'el error número uno', especifico: 'mientras más específico', capas: 'tres capas', empresa: 'la empresa una industria', disparadores: 'los disparadores',
    personas: 'y las personas', siete: 'siete preguntas', demos: 'demostraciones infinitas', anti: 'tu anti icp', matriz: 'la matriz de dolores', cosmetico: 'lo cosmético',
    zona: 'la zona de impacto estratégico', riesgo: 'pone en riesgo',
  },
  tarjetas: [
    { rotulo: 'Las 3 capas', texto: 'La empresa, los disparadores de compra y las personas que sufren, pagan y deciden.', frase: 'tres capas' },
    { rotulo: 'Las 7 preguntas', texto: 'Tus mejores clientes, quién no pidió demos infinitas y tu anti-ICP.', frase: 'siete preguntas' },
    { rotulo: 'Zona de impacto estratégico', texto: 'Donde el problema pone en riesgo el crecimiento o la supervivencia.', frase: 'la zona de impacto estratégico', destacada: true },
  ],
  pregunta: { frase: 'tu cliente ideal está hoy', texto: '¿Tu cliente ideal está hoy en la zona de impacto estratégico o en la cosmética?' },
});

export const ORDEN1 = [portada, evolucion, intro, estrategia, vendedores, pilares, roles, economico, tecnico, perfiles, preguntas, aterrizaje, icp];
