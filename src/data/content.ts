export const site = {
  name: "Andrea Solís — Acuerdo Local",
  candidate: "Andrea Solís",
  party: "Acuerdo Local",
  office: "Presidencia municipal de Santa Aurora",
  slogan: "Cada reporte merece una respuesta clara.",
  election: "Jornada electoral · 6 de junio · Santa Aurora",
};

export const social = {
  instagram: "https://www.instagram.com/andreasolisal/",
  facebook: "https://www.facebook.com/profile.php?id=61597851541867",
};

export const bio = {
  heading: "Escuchar, informar y responder",
  paragraphs: [
    "Andrea Solís es candidata por el partido Acuerdo Local a la presidencia municipal de Santa Aurora. Su propuesta se centra en mejorar la comunicación entre el gobierno y la ciudadanía mediante tres compromisos: información verificable sobre el servicio de agua, seguimiento de reportes de recolección de residuos y mayor claridad en los trámites municipales.",
    "Más que prometer grandes obras o soluciones inmediatas, Andrea busca que exista una mejor comunicación entre las autoridades y los habitantes: que las personas puedan reportar un problema, recibir información y conocer qué seguimiento se le está dando.",
  ],
};

export type Proposal = {
  id: string;
  emoji: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

export const proposals: Proposal[] = [
  {
    id: "agua",
    emoji: "💧",
    title: "Agua",
    summary: "Que la gente sepa cuándo tendrá servicio.",
    description:
      "Informar con anticipación sobre los horarios del servicio de agua, los cambios y las posibles afectaciones. Si ocurre algún problema, comunicarlo oportunamente para que las familias puedan organizarse.",
    image: "/media/images/propuesta-agua.jpg",
    imageAlt: "Infografía: Agua, calendario verificable con tres estados: programado, en ejecución, concluido con evidencia",
    imageWidth: 864,
    imageHeight: 1152,
  },
  {
    id: "residuos",
    emoji: "♻️",
    title: "Recolección de basura",
    summary: "Que los reportes no se queden olvidados.",
    description:
      "Dar seguimiento a los reportes de basura, informar quién se encarga de atenderlos y comunicar cuándo se resolvió el problema. La intención es que las personas puedan saber qué pasó con su solicitud.",
    image: "/media/images/propuesta-residuos.jpg",
    imageAlt: "Infografía: Residuos, folio y evidencia con cinco pasos desde recibido hasta cerrado con evidencia",
    imageWidth: 864,
    imageHeight: 1152,
  },
  {
    id: "tramites",
    emoji: "📋",
    title: "Trámites municipales",
    summary: "Hacer las cosas más fáciles.",
    description:
      "Ofrecer información sencilla sobre los documentos necesarios, los costos, los lugares a donde deben acudir y los pasos que deben seguir para realizar un trámite, evitando vueltas y confusiones.",
    image: "/media/images/propuesta-tramites.jpg",
    imageAlt: "Infografía: Trámites, fichas claras y vigentes con requisitos, costos, canal de seguimiento y fases de implementación",
    imageWidth: 864,
    imageHeight: 1152,
  },
];

export const colorMeaning = [
  {
    name: "Azul marino",
    hex: "#0f2142",
    meaning: "Formalidad, estabilidad y responsabilidad. Color principal para transmitir una imagen institucional.",
  },
  {
    name: "Amarillo",
    hex: "#e6ac2c",
    meaning: "Claridad, energía y participación. Funciona como acento visual para destacar mensajes importantes.",
  },
  {
    name: "Blanco",
    hex: "#ffffff",
    meaning: "Transparencia, apertura y comunicación clara. Da equilibrio y legibilidad al resto de los colores.",
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export const gallery: GalleryImage[] = [
  {
    src: "/media/images/hero-retrato-horizontal.jpg",
    alt: "Andrea Solís sonriendo frente al palacio municipal de Santa Aurora",
    width: 1312,
    height: 1199,
    caption: "Andrea Solís · Acuerdo Local",
  },
  {
    src: "/media/images/carrusel-mercado-1.png",
    alt: "Andrea Solís saludando a una familia en el mercado local",
    width: 1344,
    height: 756,
    caption: "Recorrido por el mercado de Santa Aurora",
  },
  {
    src: "/media/images/carrusel-mercado-2.png",
    alt: "Andrea Solís conversando con vecinos entre puestos de frutas y verduras",
    width: 1344,
    height: 756,
    caption: "Escuchando a la comunidad, de puesto en puesto",
  },
  {
    src: "/media/images/carrusel-discurso-cierre.jpg",
    alt: "Andrea Solís dando un discurso de cierre de campaña rodeada de simpatizantes con banderas de Acuerdo Local",
    width: 864,
    height: 1152,
    caption: "Cierre de campaña: «El orden y la claridad comienzan hoy»",
  },
  {
    src: "/media/images/carrusel-gracias-santa-aurora.jpg",
    alt: "Cartel de agradecimiento a Santa Aurora con Andrea Solís en el centro histórico",
    width: 864,
    height: 1152,
    caption: "Gracias por hacer escuchar tu voz",
  },
  {
    src: "/media/images/carrusel-video-destacado.jpg",
    alt: "Video de campaña «Compromisos Verificables Santa Aurora 2027» reproduciéndose en una tablet",
    width: 1344,
    height: 756,
    caption: "Compromisos verificables Santa Aurora 2027",
  },
];

export type CampaignVideo = {
  id: string;
  title: string;
  description: string;
  src: string;
  poster: string;
};

export const videos: CampaignVideo[] = [
  {
    id: "mensaje-candidata",
    title: "Mensaje de Andrea Solís",
    description: "Andrea presenta, en primera persona, los tres compromisos verificables de su campaña para Santa Aurora.",
    src: "/media/videos/mensaje-candidata.mp4",
    poster: "/media/images/mensaje-candidata-poster.jpg",
  },
  {
    id: "app-calendario-agua",
    title: "Prototipo: calendario de suministro de agua",
    description: "Vista previa del prototipo que permitirá consultar, por sector, los horarios programados del servicio de agua.",
    src: "/media/videos/app-calendario-agua.mp4",
    poster: "/media/images/app-calendario-agua-poster.jpg",
  },
];

export type ElectionInfo = {
  image: string;
  heading: string;
  items: string[];
};

export const electionDay: ElectionInfo[] = [
  {
    image: "/media/images/jornada-electoral-apertura.jpg",
    heading: "Participación libre e informada",
    items: ["6 de junio", "Santa Aurora"],
  },
  {
    image: "/media/images/jornada-electoral-info.jpg",
    heading: "¿Dónde y cómo consultar?",
    items: [
      "Ubica tu casilla asignada según sección",
      "Horario de votación: 8:00 a 18:00 horas",
      "Presenta tu identificación vigente",
      "Sigue los reportes de participación oficial",
    ],
  },
  {
    image: "/media/images/jornada-electoral-cierre.jpg",
    heading: "Cierre de casillas",
    items: [
      "Cierre oficial de votación: 18:00 horas",
      "Permanecerán abiertas solo para personas en fila",
      "Inicio del cómputo y actas de escrutinio",
      "Consulta los resultados oficiales del caso",
    ],
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqCover = "/media/images/faq-portada.jpg";

export const faqs: Faq[] = [
  {
    question: "¿Por qué la candidatura no promete pavimentación o redes nuevas de agua?",
    answer:
      "Porque la propuesta se concentra en aspectos administrativos que pueden organizarse y supervisarse: información, coordinación y seguimiento de los servicios existentes.",
  },
  {
    question: "¿Cómo funciona el folio de recolección?",
    answer:
      "Cuando se registra un reporte, se genera un código único que permite consultar si está programado, en atención o cerrado con evidencia.",
  },
  {
    question: "¿Qué sucede si el calendario de agua no se cumple por una avería?",
    answer:
      "La propuesta contempla comunicar la contingencia en menos de dos horas, indicando la causa, el horario estimado de restablecimiento y las alternativas de apoyo disponibles.",
  },
  {
    question: "¿Los trámites tendrán costos adicionales?",
    answer:
      "No. Las fichas informativas mostrarán los costos legalmente autorizados en la Ley de Ingresos, además de los requisitos correspondientes.",
  },
  {
    question: "¿Dónde puedo consultar los tres compromisos?",
    answer:
      "Aquí mismo, en la sección de Propuestas de este sitio, donde se concentra la información sobre agua, residuos y trámites.",
  },
  {
    question: "¿Cómo puedo enviar una consulta?",
    answer:
      "A través de las redes sociales oficiales de la campaña, Instagram y Facebook, enlazadas al final de esta página.",
  },
];

export const academicDisclaimer =
  "Simulación académica: Andrea Solís, Acuerdo Local y las propuestas presentadas son ficticias y forman parte de un ejercicio educativo sin fines electorales reales.";
