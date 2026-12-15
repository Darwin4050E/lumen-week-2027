export interface FaqEntry {
  question: string;
  answer: string;
}

export const faq: FaqEntry[] = [
  { question: "¿Cuánto cuesta participar?", answer: "La entrada al evento es gratuita." },
  {
    question: "¿Dónde y cuándo es?",
    answer: "Del 23 al 27 de febrero de 2027 en Guayaquil: en la Universidad Ecotec del 23 al 25 y en la UCSG el 26 y el 27.",
  },
  {
    question: "¿Cuál es el horario de cada día?",
    answer: "Check-in de 9:00 a 10:00, actividades desde las 10:00 y cierre entre las 15:00 y las 15:30. Charlas y paneles de 45 minutos.",
  },
  {
    question: "¿Habrá almuerzo?",
    answer: "Hay dos coffee breaks de 30 minutos por jornada, con bocaditos de sal y dulce. El detalle del almuerzo está por confirmar.",
  },
  {
    question: "¿Quién puede participar?",
    answer: "Estudiantes de ingeniería de ESPOL, Ecotec, UCSG y otras universidades, y profesionales del sector.",
  },
  {
    question: "¿Cómo participo en el hackathon?",
    answer:
      "Asistiendo a las jornadas del martes al jueves. Durante la semana se arman equipos mixtos de 4 a 5 personas y la cohorte se selecciona del 1 al 20 de febrero de 2027.",
  },
  {
    question: "¿Es seguro el trabajo con láser?",
    answer:
      "Sí: se usa láser Clase 2 con haces siempre a la altura de la mesa, nunca del rostro, y nunca se apunta al Sol sin un filtro solar certificado.",
  },
];
