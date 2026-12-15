export const hackathonInfo = [
  { eyebrow: "PARTICIPANTES", text: "Equipos de 4 a 5 personas con estudiantes de distintas universidades y carreras." },
  { eyebrow: "ENTREGABLE", text: "Un prototipo, una simulación o una propuesta técnica, presentada en un pitch de 5 minutos." },
  { eyebrow: "MENTORES", text: "AWS User Group Ecuador, Google Developer Group Guayaquil y miembros de capítulos y clubes aliados." },
  { eyebrow: "JURADO", text: "Telconet, AWS User Group Ecuador, Google Developer Group Guayaquil e IEEE Sección Ecuador." },
] as const;

export const criteria = ["Funcionamiento", "Pertinencia frente al problema", "Creatividad", "Claridad del pitch"] as const;

export const timeline = [
  { time: "9:00", text: "Check-in de equipos" },
  { time: "10:00", text: "Bienvenida, reglas y repaso del reto con Telconet" },
  { time: "10:15", text: "Inicio del desarrollo" },
  { time: "11:30", text: "Cómo presentar una idea en 5 minutos" },
  { time: "12:00", text: "Desarrollo con ronda de mentoría" },
  { time: "13:15", text: "Entrega de proyectos" },
  { time: "13:30", text: "Pitch de 5 minutos por equipo" },
  { time: "14:30", text: "Deliberación del jurado" },
  { time: "14:45", text: "Premiación y clausura" },
] as const;
