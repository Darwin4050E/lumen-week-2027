export interface Workshop {
  tag: string;
  when: string;
  title: string;
  description: string;
  location: string;
}

export const workshops: Workshop[] = [
  {
    tag: "Photonics",
    when: "MAR 23 · 11:45 · 1 H 15 MIN",
    title: "Laberinto Láser",
    description: "Lleva un láser hasta el blanco con espejos, prismas y agua. Reflexión y refracción en la práctica.",
    location: "Laboratorio o aula · Ecotec",
  },
  {
    tag: "ComSoc",
    when: "MAR 23 · 14:15 · 1 H",
    title: "Mensajes de luz",
    description: "Un telégrafo de luz con código Morse y una fibra de agua: la luz como mensaje.",
    location: "Laboratorio o aula · Ecotec",
  },
  {
    tag: "PES · IAS · CS",
    when: "MIÉ 24 · 13:15 · 1 H 30 MIN",
    title: "Sensor óptico con Arduino",
    description: "Programa un sensor de luz y analiza sus datos. Práctica conjunta de PES, IAS y Computer Society.",
    location: "Laboratorio o aula · Ecotec",
  },
  {
    tag: "Astrociencias",
    when: "JUE 25 · 11:15 · 1 H",
    title: "Taller de telescopios",
    description: "Arma un telescopio con dos lentes y calcula su aumento. Lo dicta Astrociencias Ecuador.",
    location: "Laboratorio o aula · Ecotec",
  },
  {
    tag: "AIAA",
    when: "JUE 25 · 13:30 · 1 H",
    title: "Ver la Tierra como un satélite",
    description: "Fotografía plantas con un filtro de color y calcula su índice de vegetación (NDVI).",
    location: "Laboratorio o aula · Ecotec",
  },
];
