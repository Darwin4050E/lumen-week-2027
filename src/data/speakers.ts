export interface Speaker {
  initials: string;
  name: string;
  role: string;
  when: string;
  tag: string;
  featured?: boolean;
}

export const speakers: Speaker[] = [
  {
    initials: "EL",
    name: "Erick Lamilla Rubio",
    role: "PhD · Docente investigador de Física, ESPOL",
    when: "MAR 23 · 10:30 · ECOTEC",
    tag: "Charla",
    featured: true,
  },
  {
    initials: "AY",
    name: "Alcíbar Yánez",
    role: "MSc. · Tesorero de IEEE Sección Ecuador · Senior Member de IEEE",
    when: "MAR 23 · 13:30 · ECOTEC",
    tag: "Charla",
  },
  {
    initials: "SC",
    name: "Sheyla Cevallos Misco",
    role: "Biología, ESPOL · Visiting Scholar en astrobiología",
    when: "JUE 25 · 12:45 · ECOTEC",
    tag: "Charla",
  },
  {
    initials: "LP",
    name: "Luis Pabón-Orozco",
    role: "MSc. · Profesor de Física, ESPOL · Senior Member de IEEE",
    when: "JUE 25 · 11:15 · ECOTEC",
    tag: "Taller",
  },
];
