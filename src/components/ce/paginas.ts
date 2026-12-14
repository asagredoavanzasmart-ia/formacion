import type { Pagina, Tarjeta } from '../influencia/tipos';

/* «Correo en frío B2B»: qué separa al vendedor promedio del diez por ciento superior, con cifras de Gong (85 millones de
   correos), SmartReach.io (El estado del correo en frío 2026) y el experimento de Morris Le Plaisir (160 contactos).
   Cada página declara sus anclas { nombre: frase del guion } en el orden en que suenan (datos puros: el generador de
   tiempos los lee con esbuild). Los ejemplos de empresas son ilustrativos. */

export type PaginaCE = Pagina & { anclas: Record<string, string> };

const pag = (p: Omit<PaginaCE, 'frases' | 'els' | 'tarjetas'> & { tarjetas: Tarjeta[] }): PaginaCE => ({ ...p, frases: Object.values(p.anclas), els: [] });

export const ORDEN: PaginaCE[] = [
  pag({
    id: 'ce-portada', titulo: 'Correo en frío', destaque: 'B2B',
    bajada: 'Mismo mercado, misma bandeja: ocho veces más reuniones.',
    inicio: 'el correo en frío no está muerto',
    anclas: {
      muerto: 'no está muerto', ocho: 'ocho veces más reuniones', mensaje: 'es el mensaje que envías', b2b: 'en ventas b2b', gong: 'gong la plataforma',
      millones: 'más de 85 millones', promedio: 'el vendedor promedio consigue 3 reuniones', top: 'consigue 23', brecha: 'la diferencia es de 8,1 veces',
      canal: 'casi nunca es el canal', volumen: 'juegan al volumen', investigan: 'pasan horas investigando', extremos: 'ninguno de los dos extremos',
      decisiones: 'decisiones concretas y medibles', lista: 'el asunto el largo',
    },
    tarjetas: [
      { rotulo: 'Gong · 85 millones de correos', texto: 'El vendedor promedio consigue 3 reuniones; el 10 % superior, 23.', frase: 'gong la plataforma' },
      { rotulo: 'La brecha', texto: '8,1 veces más reuniones con el mismo canal: el problema es cómo se opera.', frase: 'la diferencia es de 8,1 veces', destacada: true },
      { rotulo: 'Ni volumen ni investigación eterna', texto: 'Ganan decisiones medibles: asunto, largo, personalización, oferta, seguimiento e infraestructura.', frase: 'ninguno de los dos extremos' },
    ],
    pregunta: { frase: 'en cuál de esos dos extremos', texto: '¿Tu equipo juega al volumen o a la investigación eterna?' },
  }),
  pag({
    id: 'ce-fuentes', titulo: 'Tres fuentes,', destaque: 'tres pesos',
    bajada: 'Antes de usar una cifra: muestra y definición.',
    inicio: 'antes de usar cualquier cifra',
    anclas: {
      tres: 'esta clase cruza tres fuentes', gong: 'la más grande es el informe de gong', smart: 'de smartreach io', cuarenta: 'más de 40 millones de',
      agencias: 'separa a las agencias', plaisir: 'morris le plaisir', escala: 'la escala lo dice todo', referencia: 'sirven como referencia de mercado',
      filtro: 'hay un segundo filtro', cuenta: 'cuenta una respuesta como', positiva: 'una respuesta positiva en cambio', nointeresa: 'un no me interesa',
      quince: 'una tasa de respuesta del 15', opinion: 'una opinión con gráfico',
    },
    tarjetas: [
      { rotulo: 'Gong + 30MPC + Jason Bay', texto: 'Más de 85 millones de correos en frío: qué funcionó en 2025.', frase: 'la más grande es el informe de gong' },
      { rotulo: 'SmartReach.io · 2026', texto: '40 millones de correos, 5.000 campañas, 100 agencias, enero a junio de 2026.', frase: 'de smartreach io' },
      { rotulo: 'Le Plaisir · 160 contactos', texto: 'Un experimento de cuatro correos: caso para pensar, no regla.', frase: 'morris le plaisir' },
      { rotulo: 'Qué contó como respuesta', texto: 'Un «no me interesa» y un «hablemos el martes» suman igual como respuesta.', frase: 'un no me interesa', destacada: true },
    ],
    pregunta: { frase: 'qué definición de respuesta', texto: '¿Qué cuenta como respuesta cuando tu equipo reporta?' },
  }),
  pag({
    id: 'ce-brecha', titulo: 'El promedio', destaque: 'frente a los mejores',
    bajada: 'La brecha crece a medida que bajas por el embudo.',
    inicio: 'con esa base el punto de partida',
    anclas: {
      grupos: 'gong separa a los vendedores', mil: 'por cada mil correos', prom: 'el vendedor promedio logra 273', top25: 'superior logra 465',
      top10: 'superior llega a 579', apertura: 'la apertura va de 27', resp: 'la respuesta va de 2', reunion: 'y la reunión agendada va de',
      crece: 'la brecha crece', convierten: 'convierten mejor cada respuesta', mercado: 'smartreach agrega el contexto', ia: 'la explicación principal es la inteligencia artificial',
      techo: 'pero el techo no bajó', exigencia: 'subió la exigencia',
    },
    tarjetas: [
      { rotulo: 'Por cada mil correos', texto: 'Promedio: 273 aperturas, 19 respuestas, 3 reuniones. Top 10 %: 579, 79 y 23.', frase: 'por cada mil correos' },
      { rotulo: 'Respuesta a reunión', texto: 'Los mejores convierten 29,6 % de sus respuestas; el promedio, 15,3 %.', frase: 'convierten mejor cada respuesta', destacada: true },
      { rotulo: 'El mercado · SmartReach', texto: 'La respuesta media cayó de 8,5 % (2019) a 3–5 %; las agencias siguen cerca del 10 %.', frase: 'smartreach agrega el contexto' },
    ],
    pregunta: { frase: 'contra quién comparas', texto: '¿Te comparas con el promedio o con el 10 % superior?' },
  }),
  pag({
    id: 'ce-embudo', titulo: 'Mide el embudo,', destaque: 'no la cima',
    bajada: 'Respuesta positiva y reunión valen más que la apertura.',
    inicio: 'para saber si una campaña funciona',
    anclas: {
      cien: 'de cada cien prospectos', responden: '10 responden', interes: 'responden con interés', reunion: 'agendan una reunión', oport: 'se convierten en una oportunidad',
      quinta: 'una de cada cinco respuestas', ejemplo: 'una empresa de mantenimiento industrial', mil: 'contacta a 1.000 jefes de planta', cienr: 'recibe 100 respuestas',
      celebra: 'si el equipo celebra', lideres: 'los líderes pidan', borrar: 'derechamente conviene borrar', inflada: 'pero está inflada', apple: 'apple mail',
      filtros: 'los filtros de seguridad', ruido: 'decidiendo sobre ruido', agencias: 'dejaron de reportarla',
    },
    tarjetas: [
      { rotulo: 'Agencias · por cada 100', texto: '10 responden, 2,2 con interés, 1,2 agendan y 0,6 llegan a oportunidad.', frase: 'de cada cien prospectos' },
      { rotulo: 'Ejemplo ilustrativo', texto: '1.000 jefes de planta: 100 respuestas, pero solo 22 de interés, 12 reuniones y 6 oportunidades.', frase: 'una empresa de mantenimiento industrial', destacada: true },
      { rotulo: 'La apertura engaña', texto: 'Ronda el 28 %, pero Apple Mail y los filtros la inflan: un correo «abierto» puede no haberse leído.', frase: 'derechamente conviene borrar' },
    ],
    pregunta: { frase: 'cuántas de las respuestas', texto: '¿Cuántas respuestas del último mes eran de verdad positivas?' },
  }),
  pag({
    id: 'ce-entrega', titulo: 'Llegar', destaque: 'a la bandeja',
    bajada: 'La entregabilidad es una operación permanente.',
    inicio: 'nada de lo anterior importa',
    anclas: {
      bandeja: 'aterrizar en la bandeja', spam: 'cerca del 17', google: 'google y yahoo', autentic: 'la autenticación del dominio', spf: 'spf sender policy framework',
      dkim: 'dkim domainkeys', dmarc: 'y dmarc domain based', veces: 'veces más probabilidad', colocacion: 'entre 85 y 95', solo: 'sin embargo solo el',
      microsoft: 'microsoft rechaza', antiguedad: 'la segunda palanca es la antigüedad', volumen: 'la tercera es el volumen por buzón', agencias: 'con unos 5 buzones',
      estricto: 'microsoft es más estricto',
    },
    tarjetas: [
      { rotulo: 'Lo que no llega', texto: 'Cerca del 17 % de los correos en frío nunca toca la bandeja de entrada.', frase: 'cerca del 17' },
      { rotulo: 'SPF · DKIM · DMARC', texto: 'Con los tres y DMARC aplicado: 2,7 veces más llegada y 85–95 % de colocación. Solo el 7,6 % lo aplica.', frase: 'la autenticación del dominio', destacada: true },
      { rotulo: 'Antigüedad y volumen', texto: 'Calentar 6–12 meses: hasta +30 puntos. Dominio nuevo: 15–25 envíos diarios por buzón.', frase: 'la segunda palanca es la antigüedad' },
    ],
    pregunta: { frase: 'sabes hoy qué porcentaje', texto: '¿Qué porcentaje de tus correos llega a la bandeja de Outlook?' },
  }),
  pag({
    id: 'ce-lista', titulo: 'La lista', destaque: 'y el momento',
    bajada: 'Verificar, depurar y llegar cuando el problema está sobre la mesa.',
    inicio: 'el siguiente factor que puede hundir',
    anclas: {
      degradan: 'se degradan', mes: 'al mes entre', cambian: 'las personas cambian de cargo', exactitud: 'de exactitud', mejores: 'frente al 97',
      rebote: 'una tasa de rebote sana', reputacion: 'daña la reputación', oportunidad: 'la oportunidad también importa', senales: 'listas por señales de compra',
      veces: 'entre 3 y 5 veces', ciclos: 'ciclos de venta', fria: 'una lista fría sin calificar', ajustada: 'una lista ajustada por señales',
      ejemplo: 'una empresa de seguridad', aviso: 'publicaron un aviso', advierte: 'smartreach advierte', regla: 'la regla práctica es verificar',
    },
    tarjetas: [
      { rotulo: 'Datos que se degradan', texto: '2,1 % al mes; entre 22 y 30 % de la lista en un año. Proveedores con 50 % de exactitud frente a 97 %.', frase: 'se degradan' },
      { rotulo: 'Rebote y reputación', texto: 'De bajo 2 % a más de 5 %: cada punto daña el dominio y la llegada de todos tus correos.', frase: 'una tasa de rebote sana' },
      { rotulo: 'Listas por señales', texto: 'Respuesta 3 a 5 veces más alta. Lista fría: 1–5 %; ajustada por señales: 15–25 %.', frase: 'listas por señales de compra', destacada: true },
    ],
    pregunta: { frase: 'qué señal de tu mercado', texto: '¿Qué señal indica que una empresa necesita lo tuyo justo ahora?' },
  }),
  pag({
    id: 'ce-asunto', titulo: 'El asunto,', destaque: 'corto y en minúsculas',
    bajada: 'Lo que más se abre no es lo que más se responde.',
    inicio: 'ahora entramos al correo mismo',
    anclas: {
      cae: 'la tasa de respuesta cae a medida', cuatro: 'menos de cuatro palabras', interno: 'parezca un correo interno', demoras: 'demoras en el piloto',
      forma: 'la forma de escribirlo', mayus: 'cada palabra en mayúscula', minus: 'todo en minúsculas', contenido: 'el contenido del asunto',
      prioridades: 'hablar de prioridades del cliente', preguntas: 'las preguntas la bajan', ia: 'la palabra ia inteligencia artificial', vacio: 'el asunto vacío',
      curiosidad: 'se abre por curiosidad', plaisir: 'un contraste con el experimento', evidencia: 'el peso de la evidencia',
    },
    tarjetas: [
      { rotulo: 'Menos de cuatro palabras', texto: 'Como un correo interno: «demoras en el piloto», «contratación de operaciones».', frase: 'menos de cuatro palabras' },
      { rotulo: 'En minúsculas', texto: 'Cada palabra en mayúscula: +6 % de apertura. Todo en minúsculas: +11 %, hasta 36,4 %.', frase: 'todo en minúsculas' },
      { rotulo: 'Qué dice el asunto', texto: 'Prioridades del cliente +17 %. Preguntas −3 %, prueba social −4 %, moda −7 %, números −9 %, «IA» −18 %.', frase: 'el contenido del asunto', destacada: true },
      { rotulo: 'El asunto vacío', texto: '+30 % de apertura, pero −12 % de respuesta: se lee como señuelo.', frase: 'el asunto vacío' },
    ],
    pregunta: { frase: 'qué prioridad concreta', texto: '¿Qué prioridad de tu cliente cabe en tres palabras?' },
  }),
  pag({
    id: 'ce-largo', titulo: 'Menos de cien palabras,', destaque: 'cuatro oraciones',
    bajada: 'Si hay que desplazarse en el teléfono, sobra.',
    inicio: 'una vez abierto el largo',
    anclas: {
      palabras: 'según la cantidad de palabras', b50: 'bajo 50 palabras', b100: 'entre 51 y 100', b150: 'entre 101 y 150', b200: 'entre 151 y 200',
      optimo: 'el punto óptimo', diferencia: 'la diferencia entre 51', telefono: 'no debería requerir desplazarse', oraciones: 'por oraciones el patrón',
      zona: 'entre tres y cuatro oraciones está', orden: 'sigan un orden', plaisir: 'le plaisir coincide', ejemplo: 'software de mantenimiento a plantas',
      ref: 'una referencia a algo concreto', problema: 'el problema típico', solucion: 'la solución en una frase', simple: 'una pregunta simple',
      ochenta: 'menos de ochenta palabras', linea: 'el correo de una sola línea',
    },
    tarjetas: [
      { rotulo: 'Respuesta por palabras', texto: '<50: 2,3 % · 51–100: 2,6 % · 101–150: 2,0 % · 151–200: 1,6 %.', frase: 'según la cantidad de palabras' },
      { rotulo: 'Respuesta por oraciones', texto: 'Tres oraciones: 2,9 %; cuatro: 2,7 %. Una: 1,9 %; cinco o seis: 2,3 %.', frase: 'por oraciones el patrón', destacada: true },
      { rotulo: 'El orden de Gong', texto: 'Personalización, problema, solución y llamado a la acción.', frase: 'sigan un orden' },
    ],
    pregunta: { frase: 'cuántas oraciones tiene hoy', texto: '¿Cuántas oraciones tiene tu correo y cuál sobra?' },
  }),
  pag({
    id: 'ce-personal', titulo: 'Personalizar', destaque: 'por actividad',
    bajada: 'Lo que la empresa acaba de hacer, no la universidad del gerente.',
    inicio: 'la personalización es lo que hace',
    anclas: {
      reuniones: 'gong comparó la tasa de reuniones', sin: 'sin personalizar logran 2', diez: 'logran 10', tipos: 'luego ordenó cinco tipos',
      actividad: 'la personalización por actividad', empresa: 'la personalización por empresa logra', individual: 'la personalización individual',
      base: 'y sin personalización la base', lectura: 'la lectura táctica', universidad: 'la universidad donde estudió', plaisir: 'le plaisir aporta un método',
      campo: 'un campo llamado', ejemplo: 'reparación de equipos médicos', imagen: 'abrió su nueva unidad', salud: 'vi que trabajas en salud',
      diezmil: 'diez mil personas', filtros: 'reduce el riesgo',
    },
    tarjetas: [
      { rotulo: 'Reuniones agendadas', texto: 'Sin personalizar, 2 %; personalizado de forma individual, 10 %: cinco veces más.', frase: 'gong comparó la tasa de reuniones' },
      { rotulo: 'Respuesta por tipo', texto: 'Actividad 24 % · empresa 9 % · individual 6 % · industria 6 % · sin personalizar 2 %.', frase: 'luego ordenó cinco tipos', destacada: true },
      { rotulo: 'Método de Le Plaisir', texto: 'Un reconocimiento público y un campo «personalización» con una frase distinta por contacto.', frase: 'le plaisir aporta un método' },
    ],
    pregunta: { frase: 'qué actividad reciente', texto: '¿Qué actividad reciente de tus diez mejores prospectos podrías nombrar?' },
  }),
  pag({
    id: 'ce-palabras', titulo: 'Las palabras', destaque: 'que restan y suman',
    bajada: 'Habla del cliente, en segunda persona.',
    inicio: 'después de captar la atención',
    anclas: {
      impacto: 'el impacto de las palabras de venta', moda: 'los términos de moda la bajan', ia: 'la palabra ia la baja', plataforma: 'la palabra plataforma',
      roi: 'retorno de la inversión la bajan', prio: 'las prioridades del cliente la sube', social: 'la prueba social es decir', matiz: 'un matiz que vale oro',
      psico: 'desde la psicología social', pronombre: 'el segundo hallazgo es el pronombre', veintinueve: 'un 29 % más', nosotros: 'el lenguaje en nosotros',
      ejemplo: 'climatización industrial', debil: 'versión débil', fuerte: 'versión fuerte', caracteristica: 'no menciona ni una característica',
    },
    tarjetas: [
      { rotulo: 'Restan respuesta', texto: 'Términos de moda −57 %, «IA» −36 %, «plataforma» −26 %, retorno de la inversión −17 %.', frase: 'el impacto de las palabras de venta' },
      { rotulo: 'Suman respuesta', texto: 'Prioridades del cliente +20 %. Prueba social +41 % en el cuerpo, pero −4 % en el asunto.', frase: 'las prioridades del cliente la sube', destacada: true },
      { rotulo: 'El pronombre', texto: 'Los mejores escriben «tú», «tu» y «tu equipo» un 29 % más que el promedio.', frase: 'el segundo hallazgo es el pronombre' },
    ],
    pregunta: { frase: 'cuántas veces aparece', texto: '¿Cuántas veces dice «nosotros» tu último correo?' },
  }),
  pag({
    id: 'ce-cierre', titulo: 'Ofrece,', destaque: 'no pidas una reunión',
    bajada: 'La oferta hace más trabajo que la redacción.',
    inicio: 'el final del correo',
    anclas: {
      tipos: 'cuatro tipos de cierre', reunion: 'pedir una reunión la baja', problema: 'preguntar directamente por el problema', interes: 'preguntar por interés',
      oferta: 'y hacer una oferta la sube', puntos: 'puntos porcentuales de impacto', tiempo: 'pide tiempo escaso', recibe: 'algo que el cliente recibe',
      smart: 'smartreach llega a la misma conclusión', cincuenta: 'sube la respuesta hasta 50', unico: 'un solo llamado a la acción', semana: 'la primera semana',
      friccion: 'tres tácticas para bajar la fricción', video: 'un video de hasta 15', clave: 'una palabra clave', garantia: 'una garantía sobre', dolares: '10 dólares',
      gruas: 'grúas horquilla',
    },
    tarjetas: [
      { rotulo: 'Impacto del cierre', texto: 'Pedir reunión −44 % · preguntar por el problema −29 % · por interés +7 % · hacer una oferta +28 %.', frase: 'cuatro tipos de cierre', destacada: true },
      { rotulo: 'SmartReach coincide', texto: 'Una oferta específica: hasta +50 %. Un solo llamado a la acción supera a varios por 35–42 %.', frase: 'smartreach llega a la misma conclusión' },
      { rotulo: 'Bajar la fricción', texto: 'Un primer paso pequeño, responder con una palabra clave y una garantía sobre la propia respuesta.', frase: 'tres tácticas para bajar la fricción' },
    ],
    pregunta: { frase: 'qué podría recibir tu cliente', texto: '¿Qué podría recibir tu cliente aunque nunca te compre?' },
  }),
  pag({
    id: 'ce-cuantos', titulo: '¿Cuántos', destaque: 'correos enviar?',
    bajada: 'Tres fuentes que no dicen lo mismo.',
    inicio: 'llegamos a la pregunta que más discusión',
    anclas: {
      tres: 'las tres fuentes no dicen lo mismo', gong: 'según el número de correo', primero: 'el primero ronda el 2', sexto: 'después del sexto',
      seis: 'unos 6 correos', smart: 'smartreach coincide', primer58: 'solo el 58', segundo: 'el segundo aporta', reclamar: 'deja sin reclamar',
      agresivas: 'las secuencias agresivas', plaisir: 'le plaisir es el más restrictivo', env1: 'el primer envío logró', env2: 'el segundo a 155', env3: 'el tercero a 147',
      env4: 'el cuarto a solo 67', dos: 'el máximo es dos correos', pesar: 'hay que pesar la evidencia', sintesis: 'la síntesis práctica es esta',
    },
    tarjetas: [
      { rotulo: 'Gong', texto: 'Del 2 % en el primer correo a menos de 0,5 % tras el sexto. Unos 6 correos en 14 a 28 días.', frase: 'según el número de correo' },
      { rotulo: 'SmartReach', texto: 'El primero trae 58 % de las respuestas; el segundo 24 %, el tercero 12 %, el resto 6 %.', frase: 'smartreach coincide' },
      { rotulo: 'Le Plaisir · 160 contactos', texto: 'Máximo dos correos. Muestra pequeña, mide aperturas y envía cada dos días.', frase: 'le plaisir es el más restrictivo' },
      { rotulo: 'Síntesis práctica', texto: 'El segundo es obligatorio; tercero y cuarto con espacio; detente donde la curva se vuelve negativa.', frase: 'la síntesis práctica es esta', destacada: true },
    ],
    pregunta: { frase: 'en qué número de correo', texto: '¿En qué correo de tu secuencia deja de responder la gente?' },
  }),
  pag({
    id: 'ce-empujon', titulo: 'El empujón,', destaque: 'no otra venta',
    bajada: 'El seguimiento es un recordatorio breve.',
    inicio: 'si vas a hacer seguimiento',
    anclas: {
      bump: 'el bump el empujón', una: 'con una oración la respuesta', cinco: 'con cinco oraciones', doble: 'obtienen el doble', estilos: 'cinco estilos de',
      caso: 'agregar un caso de estudio', llamada: 'pedir una llamada rápida', opinas: 'qué opinas', reform: 'reformular el llamado', despedida: 'el lenguaje de despedida',
      recordatorio: 'es un recordatorio breve', paradoja: 'hay una paradoja', olvido: 'que llama olvido', ejemplos: 'tres ejemplos ilustrativos',
      emp: 'empujón alcanzaste', reformulacion: 'reformulación tiene sentido', desp: 'despedida asumo', control: 'le devuelve el control',
    },
    tarjetas: [
      { rotulo: 'Largo del empujón', texto: 'Una oración: cerca de 2 % de respuesta. Cinco oraciones: cerca de 1 %.', frase: 'con una oración la respuesta' },
      { rotulo: 'Estilos de seguimiento', texto: 'Caso de estudio −47 % · llamada rápida −2 % · «¿qué opinas?» +9 % · reformular +27 % · despedida +89 %.', frase: 'cinco estilos de', destacada: true },
      { rotulo: 'La despedida', texto: 'Quita la presión y le devuelve el control al prospecto.', frase: 'despedida asumo' },
    ],
    pregunta: { frase: 'cómo se ve hoy tu último correo', texto: '¿Tu último correo es una despedida o una venta más?' },
  }),
  pag({
    id: 'ce-multicanal', titulo: 'El correo', destaque: 'no va solo',
    bajada: 'Cada contacto prepara el siguiente.',
    inicio: 'el correo funciona mejor cuando',
    anclas: {
      llamadas: 'combinar correo con llamadas', triplica: 'la triplica', empuja: 'lo empuja', guion: 'un guion de mensaje de voz', hola: 'hola jason',
      novende: 'el mensaje no vende nada', smart: 'smartreach confirma', ocho: 'solo con correo 8', catorce: 'con correo y linkedin 14', veintiuno: 'linkedin y llamadas 21',
      gartner: 'según gartner', prepara: 'el correo prepara', advertencia: 'una advertencia honesta', ejemplo: 'sistemas hidráulicos', lunes: 'el lunes',
      martes: 'el martes', jueves: 'el jueves', siguiente: 'la semana siguiente',
    },
    tarjetas: [
      { rotulo: 'Gong', texto: 'Correo + llamadas duplica la respuesta del correo; con mensajes de voz, la triplica.', frase: 'combinar correo con llamadas' },
      { rotulo: 'Reuniones por 1.000 prospectos', texto: 'Solo correo 8 · con LinkedIn 14 · con LinkedIn y llamadas 21.', frase: 'smartreach confirma', destacada: true },
      { rotulo: 'Gartner, citado por SmartReach', texto: 'El comprador B2B completa entre 60 y 90 % de su decisión antes de contactar a un proveedor.', frase: 'según gartner' },
    ],
    pregunta: { frase: 'qué canal sumarías', texto: '¿Qué canal sumarías primero a tu secuencia?' },
  }),
  pag({
    id: 'ce-agencias', titulo: 'Agencias', destaque: 'frente a equipos internos',
    bajada: 'La diferencia es de operación, no de talento.',
    inicio: 'la comparación entre agencias',
    anclas: {
      tabla: 'una tabla por industria', profesionales: 'en servicios profesionales', salud: 'en salud', financieros: 'en servicios financieros', software: 'en software y tecnología',
      comercio: 'en comercio electrónico', doble: 'cerca del doble', amar: 'amar g', maquina: 'una máquina rota', seis: 'seis disciplinas', d1: 'una manejan la infraestructura',
      d2: 'dos verifican', d3: 'tres arreglan la oferta', d4: 'cuatro miden hasta la reunión', d5: 'cinco hacen seguimiento', d6: 'y seis coordinan',
      truco: 'ninguna de las seis', lider: 'para un líder comercial',
    },
    tarjetas: [
      { rotulo: 'Respuesta por industria', texto: 'Servicios profesionales 6,0 % frente a 10,5 %. En todas, las agencias responden cerca del doble.', frase: 'una tabla por industria' },
      { rotulo: 'Amar G · Media Matrix', texto: '«No escribimos mejor que nadie, operamos mejor».', frase: 'amar g' },
      { rotulo: 'Seis disciplinas', texto: 'Infraestructura, datos a tiempo, oferta, medir hasta la reunión, detenerse a propósito y canales coordinados.', frase: 'seis disciplinas', destacada: true },
    ],
    pregunta: { frase: 'cuál de las seis disciplinas', texto: '¿Cuál de las seis disciplinas está más débil en tu operación?' },
  }),
  pag({
    id: 'ce-semaforo', titulo: 'El semáforo', destaque: 'del correo en frío',
    bajada: 'De problema de redacción a problema de sistema.',
    inicio: 'todo lo anterior se puede ordenar',
    anclas: {
      semaforo: 'como un semáforo', rojo: 'en rojo están', dominio: 'un dominio sin spf', lista: 'una lista vieja', asunto: 'un asunto largo', palabras: 'palabras de venta que restan',
      cierre: 'un cierre que pide', amarillo: 'en amarillo está', cien: 'menos de cien palabras', actividad: 'personalización por actividad que rinde', tu: 'y lenguaje en tú',
      verde: 'y en verde están', positiva: 'la tasa de respuesta positiva', conversion: 'la conversión de respuesta a reunión', reuniones: 'las reuniones por cada mil',
      apertura: 'la apertura no tiene color', sistema: 'un problema de sistema', mismo: 'escriben en el mismo idioma', ocho: 'esa diferencia vale',
    },
    tarjetas: [
      { rotulo: 'Rojo · hunden la estrategia', texto: 'Dominio sin autenticar, lista vieja, asunto largo o con «IA», palabras de venta y pedir reunión.', frase: 'en rojo están' },
      { rotulo: 'Amarillo · ejecución', texto: 'Menos de cien palabras, tres o cuatro oraciones, actividad reciente y lenguaje en «tú».', frase: 'en amarillo está' },
      { rotulo: 'Verde · predicen resultados', texto: 'Respuesta positiva, conversión a reunión (29,6 %) y reuniones por mil prospectos (8 a 21).', frase: 'y en verde están', destacada: true },
    ],
    pregunta: { frase: 'cuál es la primera decisión', texto: '¿Qué decisión de tu sistema vas a medir esta semana?' },
  }),
];

export const PAGINAS: Record<string, PaginaCE> = Object.fromEntries(ORDEN.map((p) => [p.id, p]));
