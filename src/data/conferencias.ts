export interface DaySummary {
  when: string;
  title: string;
  description: string;
}

export interface ScheduleItem {
  time: string;
  duration: string;
  title: string;
  location: string;
  tag: string;
  featured?: boolean | undefined;
}

export interface ScheduleDay {
  label: string;
  items: ScheduleItem[];
}

export const days: DaySummary[] = [
  {
    when: "MAR 23 · ECOTEC",
    title: "La luz que ves y que conecta",
    description: "IEEE Photonics y IEEE ComSoc ESPOL",
  },
  {
    when: "MIÉ 24 · ECOTEC",
    title: "La luz que mueve y se mide",
    description: "IEEE PES, IEEE IAS e IEEE Computer Society ESPOL",
  },
  {
    when: "JUE 25 · ECOTEC",
    title: "La luz que explora",
    description: "IEEE AESS, AIAA ESPOL y Astrociencias Ecuador",
  },
  {
    when: "VIE 26 · UCSG",
    title: "Feria de capítulos y paneles",
    description: "Todos los capítulos, clubes aliados, IEEE WIE y Astrociencias Ecuador",
  },
  {
    when: "SÁB 27 · UCSG",
    title: "Hackathon",
    description: "Equipos de la cohorte, mentores y jurado",
  },
];

export const schedule: ScheduleDay[] = [
  {
    label: "MARTES 23 · AUDITORIO, UNIVERSIDAD ECOTEC",
    items: [
      {
        time: "10:00",
        duration: "30 MIN",
        title: "Inauguración oficial de LUMEN Week y de la Rama Estudiantil IEEE Ecotec",
        location: "Auditorio · Ecotec",
        tag: "Hito",
        featured: true,
      },
      {
        time: "10:30",
        duration: "45 MIN",
        title: "Charla IEEE Photonics: qué es la fotónica y dónde está en la vida diaria · Erick Lamilla Rubio",
        location: "Auditorio · Ecotec",
        tag: "Charla",
      },
      {
        time: "13:30",
        duration: "45 MIN",
        title: "Charla IEEE ComSoc: Internet hecho de luz, cómo la fotónica sostiene las telecomunicaciones · Alcíbar Yánez",
        location: "Auditorio · Ecotec",
        tag: "Charla",
      },
    ],
  },
  {
    label: "MIÉRCOLES 24 · AUDITORIO, UNIVERSIDAD ECOTEC",
    items: [
      {
        time: "10:00",
        duration: "45 MIN",
        title: "Charla IEEE PES: energía que nace de la luz, celdas solares y la red eléctrica del Ecuador",
        location: "Auditorio · Ecotec · ponente por confirmar",
        tag: "Charla",
      },
      {
        time: "11:15",
        duration: "45 MIN",
        title: "Charla IEEE IAS: sensores ópticos en la industria y la automatización",
        location: "Auditorio · Ecotec",
        tag: "Charla",
      },
      {
        time: "12:00",
        duration: "45 MIN",
        title: "Charla IEEE Computer Society: inteligencia artificial en la práctica, del dato al modelo",
        location: "Auditorio · Ecotec · ponente por confirmar",
        tag: "Charla",
      },
    ],
  },
  {
    label: "JUEVES 25 · AUDITORIO, UNIVERSIDAD ECOTEC",
    items: [
      {
        time: "10:00",
        duration: "45 MIN",
        title: "Charla IEEE AESS: LiDAR, el radar de luz en drones y naves espaciales",
        location: "Auditorio · Ecotec",
        tag: "Charla",
      },
      {
        time: "12:45",
        duration: "45 MIN",
        title: "Charla AIAA ESPOL: ver la Tierra desde un satélite · Sheyla Cevallos Misco",
        location: "Auditorio · Ecotec",
        tag: "Charla",
      },
      {
        time: "14:30",
        duration: "45 MIN",
        title: "Charla magistral de fotónica (por confirmar)",
        location: "Auditorio · Ecotec",
        tag: "Por confirmar",
      },
    ],
  },
  {
    label: "VIERNES 26 · ESCENARIO DE LA FERIA, UCSG",
    items: [
      {
        time: "10:15",
        duration: "45 MIN",
        title: "Panel 1: fibra óptica, la red de luz que conecta al Ecuador",
        location: "Escenario de la feria · UCSG",
        tag: "Panel",
      },
      {
        time: "11:30",
        duration: "45 MIN",
        title: "Panel 2 · IEEE WIE: mujeres en la fotónica",
        location: "Escenario de la feria · UCSG",
        tag: "Panel",
      },
      {
        time: "13:15",
        duration: "45 MIN",
        title: "Panel 3 · Astrociencias Ecuador: leer la luz del universo (tema provisional)",
        location: "Escenario de la feria · UCSG",
        tag: "Por confirmar",
      },
    ],
  },
];
