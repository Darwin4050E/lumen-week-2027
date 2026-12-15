export const steps = [
  { title: "Regístrate", text: "Completa el formulario con tu universidad y tu carrera." },
  { title: "Asiste de martes a jueves", text: "Es requisito para el hackathon. Check-in de 9:00 a 10:00 en Ecotec." },
  { title: "Forma tu equipo", text: "Durante la semana se arman equipos mixtos de 4 a 5 personas." },
  { title: "Compite el sábado", text: "Hackathon en la UCSG: pitch de 5 minutos y premiación." },
] as const;

export const notes = [
  {
    eyebrow: "ENTREGA DE KITS",
    text: "Los kits reservados en preventa se entregan en el check-in del martes 23, de 9:00 a 10:00, en el ingreso al auditorio de Ecotec.",
  },
  {
    eyebrow: "COHORTE",
    text: "Alrededor de 40 participantes organizados en 8 equipos. La cohorte se selecciona del 1 al 20 de febrero de 2027.",
  },
] as const;

export const fields = [
  { id: "nombre", label: "NOMBRE COMPLETO", type: "text", placeholder: "Tu nombre y apellido", autocomplete: "name" },
  { id: "correo", label: "CORREO ELECTRÓNICO", type: "email", placeholder: "nombre@universidad.edu.ec", autocomplete: "email" },
  { id: "universidad", label: "UNIVERSIDAD", type: "text", placeholder: "ESPOL, Ecotec, UCSG u otra", autocomplete: "organization" },
  { id: "carrera", label: "CARRERA", type: "text", placeholder: "Tu carrera", autocomplete: "off" },
] as const;
