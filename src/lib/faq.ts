export interface Faq {
  question: string
  answer: string
}

/**
 * Preguntas frecuentes. Se usan para renderizar la sección y para generar
 * el JSON-LD de FAQPage en el build (misma fuente, sin duplicar copy).
 */
export const FAQS: Faq[] = [
  {
    question: '¿Cuánto cuesta un proyecto?',
    answer:
      'El diagnóstico inicial de 30 minutos no tiene costo. Después de eso recibes un alcance cerrado con precio fijo antes de empezar: no cobro por hora ni por reuniones. Si el proyecto es grande, se puede dividir en etapas para que pagues contra entregables.',
  },
  {
    question: '¿Cuánto tarda?',
    answer:
      'El informe del diagnóstico sale en 72 horas hábiles. Un proyecto de digitalización típico toma entre 4 y 12 semanas según el alcance, con entregas cada dos semanas para que veas avances reales y no una presentación al final.',
  },
  {
    question: '¿Trabajas de forma remota?',
    answer:
      'Sí. Trabajo en remoto con empresas de Colombia y Latinoamérica: las reuniones son por videollamada y todo se documenta en línea. Si tu operación necesita presencia en planta para el diagnóstico, se coordina una visita.',
  },
  {
    question: '¿Necesito tener todo definido antes de empezar?',
    answer:
      'No. Justamente el diagnóstico sirve para eso: entender el proceso, los datos y las herramientas antes de decidir qué construir. Puedes llegar solo con el problema —«todo vive en Excel y se nos pierden los pedidos»— y de ahí salimos.',
  },
  {
    question: '¿Puedo contratar solo el diagnóstico o solo el software?',
    answer:
      'Sí. Los servicios son independientes: puedes quedarte con el informe y ejecutarlo con tu equipo, o contratar el desarrollo si ya tienes el diagnóstico hecho. No hay paquete obligatorio.',
  },
  {
    question: '¿Firmamos contrato? ¿Quién queda con el código?',
    answer:
      'Sí: antes de empezar firmamos un acuerdo con alcance, entregables, cronograma y forma de pago, y firmo confidencialidad si la necesitas. El código, los datos y la documentación quedan a tu nombre, así que no dependes de mí para operar el sistema.',
  },
]
