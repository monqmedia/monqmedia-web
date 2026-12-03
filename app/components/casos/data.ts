// Testimonios compartidos por las landings /estudio y /entrevista.

export type VideoCase = {
  company: string;
  person: string;
  src: string;
  cover: string;
  stat: string;
  statRest: string;
  quote: string;
};

export type Review = {
  stat: string;
  statLabel: string;
  text: string;
  quoted: boolean;
  initials: string;
  name: string;
  role: string;
};

export const VIRA_CASE: VideoCase = {
  company: "Vira Energy",
  person: "Toni, de Vira Energy",
  src: "/videos/vira.mp4",
  cover: "/vira-video-v5.webp",
  stat: "40%",
  statRest: "de sus instalaciones vienen de Monq Media",
  quote:
    "Han sabido entender nuestro negocio y adaptar la estrategia de captación a nuestras necesidades. Nos ha permitido seguir creciendo y mejorar año tras año los resultados.",
};

export const VIDEO_CASES: VideoCase[] = [
  {
    company: "Vadesol Insular",
    person: "Sergio, CEO de Vadesolinsular.es",
    src: "/videos/vadesol.mp4",
    cover: "/cover-natural-vadesol.webp",
    stat: "+60%",
    statRest: "en instalaciones",
    quote:
      "Antes tenía mucha incertidumbre porque me llegaban pocos clientes. Ahora sé que todos los meses voy a tener bastantes clientes potenciales y he crecido en las instalaciones un 60%.",
  },
  {
    company: "Solar Clic",
    person: "Antonio, CEO de Solarclic.es",
    src: "/videos/solarclic.mp4",
    cover: "/cover-natural-solarclic.webp",
    stat: "10-12",
    statRest: "instalaciones al mes",
    quote:
      "Hemos pasado de 6-8 instalaciones mensuales a una media de 10-12 de manera constante. Recomendamos sus servicios.",
  },
  {
    company: "Subvenziona",
    person: "Noel, CEO de Subvenziona.es",
    src: "/videos/subvenziona.mp4",
    cover: "/cover-natural-subvenziona.webp",
    stat: "Más leads",
    statRest: "gastando mucho menos",
    quote:
      "Antes hacíamos nuestras propias campañas y no teníamos los resultados esperados. Ahora gastamos muchísimo menos y obtenemos muchos más leads, que luego convertimos en clientes finales.",
  },
];

export const REVIEWS: Review[] = [
  {
    stat: "x3",
    statLabel: "instalaciones · +30.000 € de beneficio neto al mes",
    text: "Eco Max Energía ha triplicado sus instalaciones trabajando con Monq Media, sumando más de 30.000 € de beneficio neto cada mes.",
    quoted: false,
    initials: "EM",
    name: "Eco Max Energía",
    role: "Instaladora de placas solares",
  },
  {
    stat: "+28%",
    statLabel: "de aumento en sus ventas",
    text: "Desde que trabajamos con Monq Media hemos aumentado nuestras ventas en un 28%. Destacamos su trato cercano, resolutivo y proactivo: su implicación marca realmente la diferencia.",
    quoted: true,
    initials: "DB",
    name: "Daniel Ballester",
    role: "CEO de Hegosun.com y Pulsosolar.es",
  },
];
