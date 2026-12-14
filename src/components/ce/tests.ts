import type { QuizQ } from '../slideKit';

/* Tests de «Correo en frío B2B» (no se narran). La respuesta correcta se escribe en la posición 1 y `repartir` la
   mueve con una secuencia fija. Las opciones tienen largos parecidos, la correcta nunca es la más larga y los
   distractores cambian una palabra clave (la trampa). Todas las cifras salen de Gong, SmartReach y Le Plaisir. */

const CE_BASICO_BASE: QuizQ[] = [
  {
    q: 'Según Gong, ¿cuántas reuniones más consigue el 10 % superior que el vendedor promedio?',
    options: ['4,2 veces más reuniones', '8,1 veces más reuniones', '2,1 veces más reuniones', '8,1 veces más respuestas'],
    answer: 1,
    why: 'El promedio agenda 3 reuniones por cada mil correos y el 10 % superior 23: 8,1 veces más. 2,1 es la brecha en apertura y 4,2 en respuesta.',
  },
  {
    q: '¿Qué métrica conviene dejar de usar para decidir, según SmartReach?',
    options: ['La tasa de respuesta positiva', 'La tasa de apertura', 'La tasa de reunión agendada', 'La tasa de respuesta directa'],
    answer: 1,
    why: 'La apertura (cerca del 28 %) está inflada: Apple Mail descarga las imágenes y los filtros de seguridad hacen clic antes que la persona.',
  },
  {
    q: '¿Qué tres registros autentican un dominio de envío?',
    options: ['SPF, DKIM y CRM', 'SPF, DKIM y DMARC', 'SPF, DMARC y SMTP', 'DKIM, DMARC y el SEO'],
    answer: 1,
    why: 'SPF dice quién puede enviar, DKIM firma cada correo y DMARC indica qué hacer si falla. Con los tres aplicados, la llegada es 2,7 veces más probable.',
  },
  {
    q: '¿Cuántas palabras recomienda Gong para el asunto?',
    options: ['Más de cuatro palabras', 'Menos de cuatro palabras', 'Menos de ocho palabras', 'Exactamente seis palabras'],
    answer: 1,
    why: 'Los asuntos de una a cuatro palabras rinden más; desde cinco palabras la respuesta cae con fuerza. Mejor si parecen un correo interno.',
  },
  {
    q: '¿Cuál es la zona de mayor respuesta según el número de oraciones del correo?',
    options: ['Una o dos oraciones', 'Tres o cuatro oraciones', 'Cinco o seis oraciones', 'Cuatro o cinco párrafos breves'],
    answer: 1,
    why: 'Tres oraciones logran 2,9 % y cuatro 2,7 %; una sola, 1,9 %. Gong propone personalización, problema, solución y llamado a la acción.',
  },
  {
    q: '¿Qué tipo de personalización logra la mayor tasa de respuesta en Gong?',
    options: ['La personalización por la industria', 'La personalización por actividad', 'La personalización por empresa', 'La personalización individual'],
    answer: 1,
    why: 'Referirse a algo que la persona o su empresa acaba de hacer logra 24 %, frente a 9 % por empresa y 6 % por industria o datos personales.',
  },
  {
    q: '¿Qué cierre del correo sube más la tasa de respuesta?',
    options: ['Pedir una reunión muy breve', 'Hacer una oferta concreta', 'Preguntar por el problema', 'Preguntar si hay interés'],
    answer: 1,
    why: 'Hacer una oferta sube la respuesta 28 %; preguntar por interés, 7 %. Pedir una reunión la baja 44 % y preguntar por el problema, 29 %.',
  },
  {
    q: 'Según SmartReach, ¿qué parte de las respuestas llega con el primer correo?',
    options: ['El 24 % de las respuestas', 'El 58 % de las respuestas', 'El 42 % de las respuestas', 'El 85 % de todas las respuestas'],
    answer: 1,
    why: 'El primero trae 58 %, el segundo 24 %, el tercero 12 % y el resto 6 %. Quien envía un solo correo deja 42 % sin reclamar.',
  },
  {
    q: '¿Qué estilo de seguimiento subió más la respuesta en Gong?',
    options: ['Agregar un caso de estudio', 'El lenguaje de despedida', 'Pedir una llamada rápida', 'El lenguaje de insistencia'],
    answer: 1,
    why: 'La despedida sube la respuesta 89 % porque quita la presión. El caso de estudio en el seguimiento la baja 47 %.',
  },
  {
    q: 'En las campañas de agencias de SmartReach, ¿cuántas reuniones por cada 1.000 prospectos logra la secuencia de correo, LinkedIn y llamadas?',
    options: ['8 reuniones', '21 reuniones', '14 reuniones', 'Unas 12 reuniones'],
    answer: 1,
    why: 'Solo correo: 8; con LinkedIn: 14; con LinkedIn y llamadas: 21. Sumar los tres canales casi triplica las reuniones.',
  },
];

const CE_AVANZADO_BASE: QuizQ[] = [
  {
    q: 'Un equipo celebra 100 respuestas de 1.000 jefes de planta. Con las tasas de agencias de SmartReach, ¿cuántas serían de interés?',
    options: ['Cerca de 12 respuestas', 'Cerca de 22 respuestas', 'Cerca de las 78 respuestas', 'Cerca de 6 respuestas'],
    answer: 1,
    why: 'Una de cada cinco respuestas es positiva: 22 de interés, 12 reuniones y 6 oportunidades. Las otras 78 son negativas o mal dirigidas.',
  },
  {
    q: 'La prueba social resta 4 % en el asunto. ¿Qué pasa con ella dentro del cuerpo del correo?',
    options: ['Resta 41 % de respuesta', 'Suma 41 % de respuesta', 'Suma 4 % de respuesta', 'Resta 17 % de respuesta'],
    answer: 1,
    why: 'El mismo recurso funciona según dónde se ponga: en el asunto parece propaganda; en el cuerpo, después del problema, es evidencia (+41 %).',
  },
  {
    q: 'El asunto vacío sube la apertura 30 %. ¿Qué efecto tiene sobre la respuesta?',
    options: ['La sube un 12 %', 'La baja un 12 %', 'La baja un 30 %', 'No la cambia nada'],
    answer: 1,
    why: 'Se abre por curiosidad y se lee como señuelo: −12 % de respuesta. Por eso la apertura engaña como indicador.',
  },
  {
    q: '¿Por qué el experimento de Le Plaisir sirve como caso y no como regla sobre cuántos correos enviar?',
    options: ['Usa 160 contactos y mide respuestas', 'Usa 160 contactos y mide aperturas', 'Usa 85 millones y mide aperturas', 'Usa 160 contactos y mide reuniones'],
    answer: 1,
    why: 'Su muestra es pequeña, mide aperturas (hoy poco confiables) y envía cada dos días, mucho más rápido que los 14 a 28 días de Gong.',
  },
  {
    q: 'Un dominio nuevo empieza a prospectar. ¿Qué volumen diario por buzón es seguro según SmartReach?',
    options: ['Entre 40 y 50 envíos', 'Entre 15 y 25 envíos', 'Entre 85 y 95 envíos diarios', 'Entre 5 y 10 envíos'],
    answer: 1,
    why: 'En un dominio nuevo, 15 a 25 envíos diarios por buzón. Las agencias sostienen 40 a 50 en buzones con antigüedad.',
  },
  {
    q: 'Una lista fría sin calificar responde entre 1 y 5 %. ¿Cuánto responde una lista ajustada por señales en SmartReach?',
    options: ['Entre 3 y 5 %', 'Entre 15 y 25 %', 'Entre el 30 y 50 %', 'Entre 22 y 30 %'],
    answer: 1,
    why: 'La lista por señales responde 15 a 25 %. El 3–5 es el multiplicador de respuesta y 30–50 % el acortamiento del ciclo de venta.',
  },
  {
    q: '¿Cuál es la conversión de respuesta a reunión del 10 % superior en Gong?',
    options: ['15,3 % de sus respuestas', '29,6 % de sus respuestas', '29,6 % de sus aperturas', '2,3 % de todas sus respuestas'],
    answer: 1,
    why: 'Los mejores convierten 29,6 % de sus respuestas en reunión; el promedio, 15,3 %. Casi el doble en el último paso.',
  },
  {
    q: 'Entre pedir una reunión (−44 %) y hacer una oferta (+28 %), ¿cuál es la diferencia de impacto?',
    options: ['Solo 16 puntos porcentuales', '72 puntos porcentuales', '28 puntos porcentuales', '44 puntos porcentuales'],
    answer: 1,
    why: 'De −44 a +28 hay 72 puntos. La reunión pide tiempo escaso; la oferta entrega algo aunque el cliente no compre.',
  },
  {
    q: 'Según la tabla de SmartReach, ¿qué responden los equipos internos de servicios profesionales frente a las agencias?',
    options: ['6,0 % frente a 7,0 %', '6,0 % frente a 10,5 %', '4,0 % frente a un 10,5 %', '10,5 % frente a 6,0 %'],
    answer: 1,
    why: 'Internos 6,0 %, agencias 10,5 %: 75 % más. En todas las industrias, las agencias responden cerca del doble por operar mejor.',
  },
  {
    q: 'SmartReach advierte que parte de la mejora multicanal no viene del multicanal. ¿Por qué?',
    options: ['Quienes llaman tienen menos recursos', 'Quienes llaman tienen más recursos', 'Quienes llaman envían menos correos', 'Quienes llaman usan menos LinkedIn'],
    answer: 1,
    why: 'Los equipos que suman llamadas suelen tener más recursos, así que parte del efecto se explica por quién hace multicanal. Aun así, la secuencia coordinada agenda más.',
  },
];

const POS = [2, 0, 3, 1, 1, 3, 0, 2, 3, 0];
const repartir = (qs: QuizQ[]): QuizQ[] => qs.map((q, k) => {
  const destino = POS[k % POS.length] % q.options.length;
  const correcta = q.options[q.answer];
  const resto = q.options.filter((_, j) => j !== q.answer);
  const options = [...resto.slice(0, destino), correcta, ...resto.slice(destino)];
  return { ...q, options, answer: destino };
});
export const CE_BASICO = repartir(CE_BASICO_BASE);
export const CE_AVANZADO = repartir(CE_AVANZADO_BASE);
