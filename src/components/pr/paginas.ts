import type { Pagina, Tarjeta } from '../influencia/tipos';

/* «Productividad inteligente» para equipos de ventas y marketing (solo video: no va en el catálogo de la app).
   Base: Productividad.pptx, las técnicas de «¡Tráguese ese sapo!» de Brian Tracy. Cada página declara sus anclas
   { nombre: frase del guion } en el orden en que suenan (datos puros: el generador de tiempos los lee con esbuild).
   Los ejemplos de ventas y marketing son ilustrativos. */

export type PaginaPR = Pagina & { anclas: Record<string, string> };

const pag = (p: Omit<PaginaPR, 'frases' | 'els' | 'tarjetas'> & { tarjetas: Tarjeta[] }): PaginaPR => ({ ...p, frases: Object.values(p.anclas), els: [] });

export const ORDEN: PaginaPR[] = [
  pag({
    id: 'pr-portada', titulo: 'Productividad', destaque: 'inteligente',
    bajada: 'Mover mejor las tareas que generan resultados.',
    inicio: 'imagina terminar la semana',
    anclas: {
      semana: 'imagina terminar la semana', seguimientos: 'tus seguimientos al día', campana: 'la campaña lanzada a tiempo', propuesta: 'la propuesta enviada antes',
      inteligente: 'eso es productividad inteligente', mover: 'sino de mover mejor las tareas', tablero: 'tu trabajo vive en un tablero', estanca: 'avanza o se estanca',
      tracy: 'brian tracy en su libro', veintiuna: 'reunió veintiuna técnicas', sapo: 'el sapo es la tarea más importante', llamada: 'esa llamada difícil',
      primero: 'si te lo comes primero', facil: 'todo lo demás se vuelve más fácil', tecnicas: 'las técnicas que siguen',
    },
    tarjetas: [
      { rotulo: 'Productividad inteligente', texto: 'No es hacer más cosas: es mover mejor las tareas que generan resultados.', frase: 'eso es productividad inteligente' },
      { rotulo: 'Brian Tracy', texto: 'Veintiuna técnicas contra la postergación, en «¡Tráguese ese sapo!».', frase: 'brian tracy en su libro' },
      { rotulo: 'El sapo', texto: 'La tarea más importante e incómoda del día: cómetela primero.', frase: 'el sapo es la tarea más importante', destacada: true },
    ],
    pregunta: { frase: 'cuál es el sapo que hoy', texto: '¿Cuál es el sapo que hoy tienes esperando en tu tablero?' },
  }),
  pag({
    id: 'pr-claridad', titulo: 'Define qué quieres', destaque: 'lograr',
    bajada: 'La falta de claridad alimenta la postergación.',
    inicio: 'todo empieza por la claridad',
    anclas: {
      claridad: 'todo empieza por la claridad', define: 'define exactamente qué quieres lograr', falta: 'la falta de claridad alimenta', vaga: 'campaña de diciembre',
      clara: 'tres anuncios listos para aprobar', paso: 'el primer paso aparece solo', escribe: 'escribe tus objetivos', fecha: 'ponles una fecha y una hora límite',
      atrasado: 'si vas atrasado', lista: 'convierte cada objetivo en una lista de pasos', actua: 'actúa de inmediato', ventas: 'cerrar el trimestre',
      llamar: 'llamar a los prospectos', sigo: 'con qué sigo después',
    },
    tarjetas: [
      { rotulo: 'Escríbelo', texto: 'Bajar el objetivo a texto lo vuelve concreto.', frase: 'escribe tus objetivos' },
      { rotulo: 'Fecha y hora límite', texto: 'Si vas atrasado, te das cuenta a tiempo para apurar el ritmo.', frase: 'ponles una fecha y una hora límite' },
      { rotulo: 'Pasos en secuencia', texto: 'Ordena por prioridad, actúa de inmediato y pregúntate: ¿con qué sigo después?', frase: 'convierte cada objetivo en una lista de pasos', destacada: true },
    ],
    pregunta: { frase: 'cuál de tus tareas de hoy está escrita', texto: '¿Cuál de tus tareas de hoy está escrita de forma tan vaga que nadie sabría empezarla?' },
  }),
  pag({
    id: 'pr-plan', titulo: 'Planifica cada día', destaque: 'por adelantado',
    bajada: 'Diez minutos que ahorran horas.',
    inicio: 'el siguiente hábito es planificar',
    anclas: {
      planificar: 'planificar cada día por adelantado', diez: 'bastan diez minutos', claridad: 'esos minutos te dan claridad', horas: 'ahorra horas de duda',
      lista: 'una lista rápida de las tareas pendientes', seguimiento: 'el seguimiento que vence hoy', reporte: 'el reporte para la gerencia', contenido: 'el contenido que sale mañana',
      numero: 'define tu tarea número uno', sapo: 'ese es tu sapo', cierre: 'al cerrar el día', manana: 'deja escrita tu primera tarea de mañana', ventaja: 'ya le sacó ventaja al día',
    },
    tarjetas: [
      { rotulo: 'Diez minutos', texto: 'Al inicio o al final de la jornada: cada decisión clave queda tomada antes de empezar.', frase: 'bastan diez minutos' },
      { rotulo: 'Tu tarea número uno', texto: 'La más importante o la más difícil: ese es tu sapo.', frase: 'define tu tarea número uno', destacada: true },
      { rotulo: 'Cierra el día', texto: 'Deja escrita tu primera tarea de mañana.', frase: 'al cerrar el día' },
    ],
    pregunta: { frase: 'qué tarea vas a dejar escrita hoy', texto: '¿Qué tarea vas a dejar escrita hoy para empezar mañana sin dudar?' },
  }),
  pag({
    id: 'pr-consecuencias', titulo: 'Evalúa las', destaque: 'consecuencias',
    bajada: 'El largo plazo ordena las decisiones de hoy.',
    inicio: 'para priorizar tracy propone',
    anclas: {
      evaluar: 'evaluar las consecuencias', largo: 'el pensamiento a largo plazo', preg: 'qué pasa si hago esto', cliente: 'si no respondes a un cliente',
      carpetas: 'si no ordenas las carpetas', brujula: 'es tu brújula', impacto: 'prioriza las tareas de gran impacto', destraban: 'las que destraban otras',
      reunion: 'la reunión que confirma el presupuesto', libera: 'libera el trabajo de diseño', positivas: 'grandes consecuencias positivas', cuenta: 'la cuenta más grande del mes',
      maxima: 'dale la máxima prioridad',
    },
    tarjetas: [
      { rotulo: 'La pregunta', texto: '¿Qué pasa si hago esto, y qué pasa si no lo hago?', frase: 'qué pasa si hago esto', destacada: true },
      { rotulo: 'Tareas que destraban', texto: 'Confirmar el presupuesto libera diseño, pauta y contenido.', frase: 'las que destraban otras' },
      { rotulo: 'Máxima prioridad', texto: 'Si una tarea trae grandes consecuencias positivas, empieza de inmediato.', frase: 'grandes consecuencias positivas' },
    ],
    pregunta: { frase: 'qué tarea de tu lista tiene las consecuencias', texto: '¿Qué tarea tiene las consecuencias más grandes si la dejas para después?' },
  }),
  pag({
    id: 'pr-creativa', titulo: 'Procrastinación', destaque: 'creativa',
    bajada: 'Posterga a propósito lo que aporta poco.',
    inicio: 'todos postergamos algo',
    anclas: {
      todos: 'todos postergamos algo', bajo: 'las tareas de bajo valor', controlas: 'solo controlas tu tiempo', tres: 'tres preguntas en orden',
      automatizar: 'se puede sistematizar o automatizar', plantilla: 'puede ser una plantilla', delegar: 'se puede delegar a otra persona', alternativa: 'hay una forma alternativa',
      reporte: 'un reporte semanal que armas a mano', tablero: 'puede salir solo de un tablero', regular: 'de forma regular', acumularse: 'vuelven a acumularse',
    },
    tarjetas: [
      { rotulo: '¿Se puede automatizar?', texto: 'Un seguimiento que siempre escribes igual puede ser una plantilla o una secuencia.', frase: 'se puede sistematizar o automatizar' },
      { rotulo: '¿Se puede delegar?', texto: 'Si no se automatiza, otra persona puede hacerla.', frase: 'se puede delegar a otra persona' },
      { rotulo: '¿Hay otra forma?', texto: 'Más rápida, más barata y más eficiente: el reporte que sale solo de un tablero.', frase: 'hay una forma alternativa', destacada: true },
    ],
    pregunta: { frase: 'qué tarea repetitiva podrías automatizar', texto: '¿Qué tarea repetitiva podrías automatizar o delegar esta semana?' },
  }),
  pag({
    id: 'pr-abcde', titulo: 'El método', destaque: 'ABCDE',
    bajada: 'Una letra por tarea, y ninguna B con una A pendiente.',
    inicio: 'para decidir qué hacer primero existe',
    anclas: {
      metodo: 'existe el método abcde', enumera: 'enumera las tareas del día siguiente', a: 'la a son tareas cruciales', propuesta: 'la propuesta que el cliente está esperando',
      b: 'la b son importantes', c: 'la c son agradables', d: 'la d son delegables', e: 'y la e son eliminables', regla: 'la regla es estricta',
      numeras: 'las numeras', a1: 'partes por la a uno',
    },
    tarjetas: [
      { rotulo: 'A · crucial', texto: 'Solo tú puedes hacerla o el proceso no avanza sin ella.', frase: 'la a son tareas cruciales', destacada: true },
      { rotulo: 'B · C · D · E', texto: 'Importante, prescindible, delegable y eliminable.', frase: 'la b son importantes' },
      { rotulo: 'La regla', texto: 'Ninguna B mientras quede una A; las A se numeran y partes por la A uno.', frase: 'la regla es estricta' },
    ],
    pregunta: { frase: 'cuántas tareas a tienes hoy', texto: '¿Cuántas tareas A tienes hoy, y cuál es tu A uno?' },
  }),
  pag({
    id: 'pr-areas', titulo: 'Áreas clave', destaque: 'de resultados',
    bajada: 'Tu punto más débil es tu límite de crecimiento.',
    inicio: 'cada rol tiene entre cinco y siete',
    anclas: {
      rol: 'cada rol tiene entre cinco y siete', nadie: 'nadie hará por ti', vendedor: 'para un vendedor pueden ser', marketing: 'para alguien de marketing',
      lista: 'lista tus cinco a siete', evalua: 'evalúalas del uno al diez', habilidad: 'qué habilidad si la mejoraras', feedback: 'busca retroalimentación honesta',
      debil: 'trabaja tu punto débil', limite: 'es tu límite de crecimiento', diez: 'presenta como un diez', cuatro: 'hace seguimiento como un cuatro', sube: 'sube tu rendimiento',
    },
    tarjetas: [
      { rotulo: 'Cinco a siete áreas', texto: 'Responsabilidades esenciales que, si tú no haces, nadie hará por ti.', frase: 'cada rol tiene entre cinco y siete' },
      { rotulo: 'Del uno al diez', texto: 'Evalúalas y busca retroalimentación honesta.', frase: 'evalúalas del uno al diez' },
      { rotulo: 'Tu límite de crecimiento', texto: 'Mejorar el área más débil reduce la postergación y sube el rendimiento.', frase: 'trabaja tu punto débil', destacada: true },
    ],
    pregunta: { frase: 'cuál de tus áreas clave tendría', texto: '¿Cuál de tus áreas clave tendría hoy la nota más baja?' },
  }),
  pag({
    id: 'pr-pareto', titulo: 'La ley del', destaque: '80/20',
    bajada: 'Pocas tareas producen casi todo el avance.',
    inicio: 'la ley del ochenta veinte',
    anclas: {
      ley: 'la ley del ochenta veinte', pareto: 'vilfredo pareto', veinte: 'cerca del veinte por ciento', ochenta: 'cerca del ochenta por ciento',
      pocas: 'unas pocas producen casi todo', clientes: 'unos pocos clientes suelen concentrar', campanas: 'unas pocas campañas o canales',
      impacto: 'enfócate primero en las tareas de mayor impacto', pequeno: 'si empiezas el día por lo pequeño', energia: 'gastas tu mejor energía', habito: 'un hábito difícil de romper',
    },
    tarjetas: [
      { rotulo: 'Vilfredo Pareto', texto: 'Cerca del 20 % de tus acciones genera cerca del 80 % de tus resultados.', frase: 'vilfredo pareto', destacada: true },
      { rotulo: 'En ventas y marketing', texto: 'Pocos clientes concentran la facturación; pocas campañas traen la mayoría de los contactos.', frase: 'unos pocos clientes suelen concentrar' },
      { rotulo: 'Lo grande primero', texto: 'Empezar por lo pequeño gasta tu mejor energía.', frase: 'si empiezas el día por lo pequeño' },
    ],
    pregunta: { frase: 'cuál es el veinte por ciento', texto: '¿Cuál es el 20 % de tus tareas que mueve tus resultados?' },
  }),
  pag({
    id: 'pr-tres', titulo: 'La ley', destaque: 'del tres',
    bajada: 'Tres tareas generan la mayor parte de tu valor.',
    inicio: 'la ley del tres va un paso más allá',
    anclas: {
      ley: 'la ley del tres va', tres: 'solo tres tareas generan', analiza: 'analiza todas tus tareas', vendedor: 'en un vendedor quizás sean',
      marketing: 'en marketing generar contactos calificados', diario: 'enfócate primero en esas tres', despues: 'lo demás importa', dispara: 'tu productividad se dispara',
    },
    tarjetas: [
      { rotulo: 'Ventas', texto: 'Conseguir reuniones, presentar propuestas y cerrar.', frase: 'en un vendedor quizás sean' },
      { rotulo: 'Marketing', texto: 'Generar contactos calificados, lanzar campañas y medir lo que funciona.', frase: 'en marketing generar contactos calificados' },
      { rotulo: 'Todos los días', texto: 'Primero esas tres; lo demás importa, pero va después.', frase: 'enfócate primero en esas tres', destacada: true },
    ],
    pregunta: { frase: 'cuáles son las tres tareas', texto: '¿Cuáles son las tres tareas que más valor generan en tu trabajo?' },
  }),
  pag({
    id: 'pr-prepara', titulo: 'Prepárate a fondo', destaque: 'antes de empezar',
    bajada: 'Todo a mano antes de partir.',
    inicio: 'con las prioridades claras',
    anclas: {
      prepara: 'prepararte a fondo', ordenado: 'más ordenado esté tu espacio', limpia: 'limpia tu escritorio', una: 'trabaja una tarea a la vez',
      reune: 'reúne antes toda la información', llamada: 'antes de una llamada de venta', crm: 'el historial en el crm', campana: 'antes de armar una campaña',
      pasos: 'haz una lista con todos los pasos', uno: 'empieza por el paso uno',
    },
    tarjetas: [
      { rotulo: 'Espacio ordenado', texto: 'Escritorio limpio, el físico y el del computador, y una tarea a la vez.', frase: 'limpia tu escritorio' },
      { rotulo: 'Todo a mano', texto: 'Ficha del cliente, cotización e historial en el CRM; brief, referencias y accesos.', frase: 'reúne antes toda la información', destacada: true },
      { rotulo: 'Paso uno', texto: 'Lista todos los pasos y empieza por el primero.', frase: 'haz una lista con todos los pasos' },
    ],
    pregunta: { frase: 'qué te falta tener a mano', texto: '¿Qué te falta tener a mano cuando empiezas tu tarea más importante?' },
  }),
  pag({
    id: 'pr-paso', titulo: 'Avanza', destaque: 'paso a paso',
    bajada: 'Basta con ver el siguiente tramo.',
    inicio: 'una tarea grande puede intimidar',
    anclas: {
      intimidar: 'una tarea grande puede intimidar', avanza: 'avanza paso a paso', camino: 'no necesitas ver todo el camino', tramo: 'basta con ver el siguiente tramo',
      campana: 'cuando planificas una campaña completa', imposible: 'todo junto parece imposible', estrategia: 'terminar la estrategia', alcanzable: 'cada tramo es alcanzable',
      venta: 'en una venta compleja', reunion: 'consigues la siguiente reunión', acumulando: 'el avance se va acumulando',
    },
    tarjetas: [
      { rotulo: 'El siguiente tramo', texto: 'No necesitas ver todo el camino.', frase: 'no necesitas ver todo el camino', destacada: true },
      { rotulo: 'Una campaña', texto: 'Estrategia, luego piezas, luego pauta: cada tramo es alcanzable.', frase: 'cuando planificas una campaña completa' },
      { rotulo: 'Una venta compleja', texto: 'No cierras hoy: consigues la siguiente reunión.', frase: 'en una venta compleja' },
    ],
    pregunta: { frase: 'cuál es el siguiente paso solo el siguiente', texto: '¿Cuál es el siguiente paso, solo el siguiente, de tu proyecto más grande?' },
  }),
  pag({
    id: 'pr-habilidades', titulo: 'Mejora tus', destaque: 'habilidades clave',
    bajada: 'Lo que dominas, ya no lo postergas.',
    inicio: 'muchas veces postergas una tarea',
    anclas: {
      postergas: 'muchas veces postergas una tarea', dominas: 'no la dominas', mejorar: 'la solución es mejorar', lanzas: 'más fácil te lanzas',
      clave: 'uno de los factores clave', actualizate: 'actualízate constantemente', prospeccion: 'técnicas de prospección', muertos: 'aprovecha los tiempos muertos',
      podcast: 'escuchando pódcast', cursos: 'cuando aparezcan cursos', eficiente: 'cada nueva habilidad te hace más eficiente',
    },
    tarjetas: [
      { rotulo: 'Lo que dominas', texto: 'Mientras mejor te vuelves en una tarea, más fácil te lanzas a hacerla.', frase: 'más fácil te lanzas', destacada: true },
      { rotulo: 'Actualízate', texto: 'Prospección, manejo de objeciones, herramientas de pauta y análisis.', frase: 'actualízate constantemente' },
      { rotulo: 'Tiempos muertos', texto: 'Pódcast y audiolibros en los traslados; cursos cuando aparezcan.', frase: 'aprovecha los tiempos muertos' },
    ],
    pregunta: { frase: 'qué habilidad si la dominaras', texto: '¿Qué habilidad, si la dominaras, te haría dejar de postergar?' },
  }),
  pag({
    id: 'pr-limitacion', titulo: 'Identifica tu', destaque: 'limitación principal',
    bajada: 'Un solo cuello de botella frena todo.',
    inicio: 'siempre existe un factor que limita',
    anclas: {
      factor: 'siempre existe un factor', cuello: 'un cuello de botella', habilidad: 'una habilidad que te falta', decision: 'una decisión que esperas',
      recurso: 'un recurso que no tienes', proceso: 'una parte del proceso que no funciona', ventas: 'en ventas el cuello de botella', marketing: 'en marketing en las aprobaciones',
      clave: 'la clave es identificar', preguntas: 'hazte estas preguntas', una: 'si pudiera resolver una sola cosa', rinde: 'resolver esa única restricción',
    },
    tarjetas: [
      { rotulo: 'El cuello de botella', texto: 'Una habilidad, una decisión, un recurso o una parte del proceso.', frase: 'un cuello de botella' },
      { rotulo: 'Dónde suele estar', texto: 'En ventas, conseguir reuniones; en marketing, las aprobaciones.', frase: 'en ventas el cuello de botella' },
      { rotulo: 'Una sola cosa', texto: '¿Qué, si lo resolviera, aceleraría todo lo demás?', frase: 'si pudiera resolver una sola cosa', destacada: true },
    ],
    pregunta: { frase: 'cuál es hoy tu cuello de botella', texto: '¿Cuál es hoy tu cuello de botella?' },
  }),
  pag({
    id: 'pr-presion', titulo: 'Ponte presión', destaque: 'a ti mismo',
    bajada: 'Tu propio plazo, antes que el del cliente.',
    inicio: 'la siguiente técnica es ponerte presión',
    anclas: {
      presion: 'ponerte presión a ti mismo', habito: 'el hábito de impulsarte', dificiles: 'identificar por tu cuenta', primero: 'y hacerlas primero',
      estandares: 'elevar tus estándares', jefe: 'recordatorios del jefe', fecha: 'ponte una fecha límite', viernes: 'si la propuesta vence el viernes',
      jueves: 'para el jueves', planifica: 'planifica todos los pasos', plan: 'se vuelve un plan',
    },
    tarjetas: [
      { rotulo: 'Sin esperar presión', texto: 'Identifica lo difícil y prioritario, y hazlo primero.', frase: 'identificar por tu cuenta', destacada: true },
      { rotulo: 'Tu propio plazo', texto: 'Si la propuesta vence el viernes, tu plazo es el jueves.', frase: 'si la propuesta vence el viernes' },
      { rotulo: 'Minutos por paso', texto: 'Planifica cada paso con su tiempo: el plazo se vuelve un plan.', frase: 'planifica todos los pasos' },
    ],
    pregunta: { frase: 'qué tarea terminarías antes', texto: '¿Qué tarea terminarías antes si tú mismo te pusieras el plazo?' },
  }),
  pag({
    id: 'pr-optimismo', titulo: 'Optimismo', destaque: 'práctico',
    bajada: 'Cómo te hablas define cuánto avanzas.',
    inicio: 'la forma en que te hablas',
    anclas: {
      hablas: 'la forma en que te hablas', positiva: 'una actitud positiva', energia: 'tu energía sube', rechazos: 'convives con rechazos',
      problema: 'esto va a ser un problema', avanzar: 'voy a avanzar un poco', funciona: 'enfócate en lo que sí funciona', queja: 'no te quedes en la queja',
      micropasos: 'avanza en micropasos', borrador: 'un borrador el asunto', llamada: 'después de una llamada que salió mal', siguiente: 'es la siguiente llamada',
    },
    tarjetas: [
      { rotulo: 'Cambia la frase', texto: '«Esto va a ser un problema» → «voy a avanzar un poco y ver qué sale».', frase: 'voy a avanzar un poco', destacada: true },
      { rotulo: 'Lo que sí funciona', texto: 'Si se traba, revisa qué información ya tienes y qué parte está clara.', frase: 'enfócate en lo que sí funciona' },
      { rotulo: 'Micropasos', texto: 'Un borrador, un asunto, una idea: y después de un rechazo, la siguiente llamada.', frase: 'avanza en micropasos' },
    ],
    pregunta: { frase: 'qué frase te dices', texto: '¿Qué frase te dices cuando una tarea se pone difícil?' },
  }),
  pag({
    id: 'pr-urgencia', titulo: 'Sentido de', destaque: 'urgencia',
    bajada: 'Actuar sin esperar a sentirte listo.',
    inicio: 'desarrollar un sentido de urgencia',
    anclas: {
      urgencia: 'desarrollar un sentido de urgencia', listo: 'sin esperar a sentirte listo', menos: 'postergas menos', rapidez: 'la rapidez para responder',
      miniplazos: 'asigna miniplazos internos', bloques: 'trabaja en bloques cortos', temporizador: 'pon un temporizador', micro: 'cierra las microtareas', impulso: 'crea impulso',
    },
    tarjetas: [
      { rotulo: 'Miniplazos', texto: 'Una fecha y hora tuya, antes del plazo real.', frase: 'asigna miniplazos internos' },
      { rotulo: 'Bloques cortos', texto: 'Temporizador, abre la tarea y avanza lo que puedas.', frase: 'trabaja en bloques cortos' },
      { rotulo: 'Microtareas al tiro', texto: 'Un texto, un ajuste, una respuesta: cerrarlas crea impulso.', frase: 'cierra las microtareas', destacada: true },
    ],
    pregunta: { frase: 'qué tarea pequeña podrías cerrar', texto: '¿Qué tarea pequeña podrías cerrar ahora mismo?' },
  }),
  pag({
    id: 'pr-atencion', titulo: 'Centra tu', destaque: 'atención',
    bajada: 'Una tarea a la vez, foco total.',
    inicio: 'centrar tu atención significa',
    anclas: {
      una: 'una sola tarea a la vez', rapido: 'avanzas más rápido', prioritaria: 'parte por la tarea prioritaria', desactiva: 'desactiva las interrupciones',
      silencia: 'silencia las notificaciones', profundo: 'periodo de foco profundo', fragmentada: 'una hora fragmentada', real: 'define qué significa un avance real', disperses: 'evita que te disperses',
    },
    tarjetas: [
      { rotulo: 'Una sola tarea', texto: 'Más rápido, menos errores y terminas antes.', frase: 'una sola tarea a la vez' },
      { rotulo: '20 a 30 minutos', texto: 'Sin notificaciones ni chats: rinde más que una hora fragmentada.', frase: 'desactiva las interrupciones', destacada: true },
      { rotulo: 'Avance real', texto: 'Define antes qué vas a lograr: un borrador, un anuncio, una lista depurada.', frase: 'define qué significa un avance real' },
    ],
    pregunta: { frase: 'cuánto tiempo seguido logras', texto: '¿Cuánto tiempo seguido logras trabajar sin una sola interrupción?' },
  }),
  pag({
    id: 'pr-rebana', titulo: 'Rebana', destaque: 'la tarea',
    bajada: 'Pasos de diez a veinte minutos.',
    inicio: 'rebanar la tarea significa',
    anclas: {
      rebanar: 'rebanar la tarea significa', pequenas: 'partes pequeñas manejables', resistencia: 'bajas la resistencia', convierte: 'convierte un entregable grande',
      campana: 'para una campaña escribir el titular', propuesta: 'para una propuesta revisar las notas', minutos: 'diez a veinte minutos', secuencia: 'la secuencia más fácil',
      ahora: 'hazla ahora mismo', cerebro: 'tu cerebro quiere continuar',
    },
    tarjetas: [
      { rotulo: 'Una campaña', texto: 'Titular, concepto, referencias, borrador.', frase: 'para una campaña escribir el titular' },
      { rotulo: 'Una propuesta', texto: 'Notas de la reunión, tabla de precios, resumen.', frase: 'para una propuesta revisar las notas' },
      { rotulo: '10 a 20 minutos', texto: 'Cada microacción en secuencia; empieza por una ahora mismo.', frase: 'diez a veinte minutos', destacada: true },
    ],
    pregunta: { frase: 'en qué pasos de diez minutos', texto: '¿En qué pasos de diez minutos podrías dividir tu tarea más grande?' },
  }),
  pag({
    id: 'pr-unavez', titulo: 'Maneja cada tarea', destaque: 'una sola vez',
    bajada: 'Cada vez que la abres, avanza.',
    inicio: 'manejar cada tarea una sola vez',
    anclas: {
      unavez: 'manejar cada tarea una sola vez', real: 'avanzas algo real', retrabajo: 'evita el retrabajo', completar: 'no la cierres sin completar',
      correo: 'el mismo correo de un cliente tres veces', robando: 'te está robando tiempo', decide: 'decide en el momento', opciones: 'avanzar delegar pedir información',
      agenda: 'agenda momentos para resolver', carga: 'bajan la carga mental',
    },
    tarjetas: [
      { rotulo: 'Algo real', texto: 'Un borrador, un comentario, un archivo o un detalle corregido.', frase: 'no la cierres sin completar' },
      { rotulo: 'Decide en el momento', texto: 'Avanzar, delegar, pedir información o cerrarla.', frase: 'decide en el momento', destacada: true },
      { rotulo: 'Resolver, no mirar', texto: 'Bloques para darles salida a las tareas bajan la carga mental.', frase: 'agenda momentos para resolver' },
    ],
    pregunta: { frase: 'cuántas veces abriste hoy', texto: '¿Cuántas veces abriste hoy una tarea sin avanzar nada en ella?' },
  }),
  pag({
    id: 'pr-bloques', titulo: 'Grandes periodos', destaque: 'de tiempo',
    bajada: 'Bloques largos y protegidos para lo importante.',
    inicio: 'crear grandes periodos de tiempo',
    anclas: {
      bloques: 'reservar bloques largos', profundos: 'estos bloques profundos', fragmentacion: 'evitan la fragmentación', prepara: 'prepara lo que vas a necesitar',
      foco: 'no cortas tu foco', impacto: 'dedica esos bloques a la tarea de mayor impacto', pequenas: 'no los gastes en tareas pequeñas', dificil: 'resérvalos para lo difícil',
      negociacion: 'una negociación importante', manana: 'proteger una mañana completa',
    },
    tarjetas: [
      { rotulo: 'Bloques profundos', texto: 'Más calidad, concentración y velocidad que el tiempo fragmentado.', frase: 'estos bloques profundos' },
      { rotulo: 'Prepara antes', texto: 'Briefs, referencias, archivos y contactos a mano.', frase: 'prepara lo que vas a necesitar' },
      { rotulo: 'Para lo difícil', texto: 'Estrategia, negociación o una mañana a la semana para prospectar.', frase: 'resérvalos para lo difícil', destacada: true },
    ],
    pregunta: { frase: 'qué bloque de tu semana', texto: '¿Qué bloque de tu semana podrías proteger?' },
  }),
  pag({
    id: 'pr-maestro', titulo: 'La tecnología,', destaque: 'maestro terrible',
    bajada: 'Si no la controlas, dirige tu día.',
    inicio: 'la tecnología con sus notificaciones',
    anclas: {
      notificaciones: 'con sus notificaciones chats', robarte: 'robarte el foco', dirigiendo: 'termina dirigiendo tu día', maestro: 'es un maestro terrible',
      tentacion: 'la tentación es todavía mayor', silencia: 'silencia las notificaciones mientras', reinicia: 'cada interrupción reinicia', horarios: 'define horarios para revisar',
      cada: 'cada una o dos horas', abiertas: 'mantén abiertas solo las herramientas', pestanas: 'cierra las pestañas',
    },
    tarjetas: [
      { rotulo: 'Silencio en el foco', texto: 'Cada interrupción reinicia tu concentración.', frase: 'silencia las notificaciones mientras', destacada: true },
      { rotulo: 'Horarios de revisión', texto: 'Mensajes y correo cada una o dos horas.', frase: 'define horarios para revisar' },
      { rotulo: 'Lo justo abierto', texto: 'Brief, documentos, editor o CRM; el resto, cerrado.', frase: 'mantén abiertas solo las herramientas' },
    ],
    pregunta: { frase: 'cuántas veces al día revisas', texto: '¿Cuántas veces al día revisas el teléfono sin nada urgente?' },
  }),
  pag({
    id: 'pr-sirviente', titulo: 'La tecnología,', destaque: 'sirviente maravilloso',
    bajada: 'Bien aprovechada, trabaja para ti.',
    inicio: 'pero esa misma tecnología',
    anclas: {
      sirviente: 'es un sirviente maravilloso', proposito: 'la empleas a propósito', automatiza: 'automatiza lo repetitivo', plantillas: 'plantillas respuestas guardadas',
      centraliza: 'centraliza todo en un solo lugar', ficha: 'en la ficha del cliente', funciones: 'aprovecha las funciones', etiquetas: 'etiquetas recordatorios filtros',
      memoria: 'recordarlo todo de memoria', decide: 'está en quién decide',
    },
    tarjetas: [
      { rotulo: 'Automatiza', texto: 'Plantillas, respuestas guardadas, secuencias y tableros.', frase: 'automatiza lo repetitivo' },
      { rotulo: 'Centraliza', texto: 'Todo dentro de la tarea o de la ficha del cliente en el CRM.', frase: 'centraliza todo en un solo lugar' },
      { rotulo: 'Quién decide', texto: 'Maestro o sirviente: tú o la notificación.', frase: 'está en quién decide', destacada: true },
    ],
    pregunta: { frase: 'qué tarea repetitiva de tu día', texto: '¿Qué tarea repetitiva podría hacer la tecnología por ti?' },
  }),
  pag({
    id: 'pr-sintesis', titulo: 'Pequeñas mejoras,', destaque: 'grandes resultados',
    bajada: 'Escoger mejor, enfocarse y avanzar con intención.',
    inicio: 'cuando dominamos la forma',
    anclas: {
      dominamos: 'cuando dominamos la forma', agiles: 'más ágiles más estratégicos', presionarse: 'no consiste en presionarse más', escoger: 'sino en escoger mejor',
      sapo: 'cuál es tu sapo del día', priorizar: 'priorizar lo que de verdad', ventaja: 'empezar con ventaja', impulso: 'sostener el impulso', foco: 'proteger el foco',
      tecnologia: 'hacer que la tecnología trabaje', todas: 'no necesitas aplicar todas', algunas: 'con algunas basta', mejoras: 'pequeñas mejoras diarias',
    },
    tarjetas: [
      { rotulo: 'No es presionarse más', texto: 'Es escoger mejor, enfocarse en lo esencial y avanzar con intención.', frase: 'no consiste en presionarse más' },
      { rotulo: 'El recorrido', texto: 'Claridad, prioridad, ventaja, impulso, foco y tecnología a tu favor.', frase: 'priorizar lo que de verdad' },
      { rotulo: 'Con algunas basta', texto: 'Pequeñas mejoras diarias transforman el rendimiento del equipo.', frase: 'pequeñas mejoras diarias', destacada: true },
    ],
    pregunta: { frase: 'qué técnica vas a aplicar mañana', texto: '¿Qué técnica vas a aplicar mañana a primera hora?' },
  }),
];

export const PAGINAS: Record<string, PaginaPR> = Object.fromEntries(ORDEN.map((p) => [p.id, p]));
