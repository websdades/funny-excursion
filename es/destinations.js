// ============================================
// FUNNY EXCURSIONS — Datos de Destinos
// ============================================

const WP_BASE = "https://funny-excursions.com/wp-content/uploads";

const destData = {
  // ═══════════════════════════════════════════
  // EXCURSIONES DE UN DÍA (excursions.html)
  // ═══════════════════════════════════════════

  essaouira: {
    image: "images/essaouira-800x768.webp",
    wpFallback: WP_BASE + "/2017/01/Full-Day-Trip-From-Marrakech-To-Essaouira-800x768.webp",
    title: "Excursión de un día a Essaouira Mogador",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 60, per: 'trip' },
      group: { amount: 15, per: 'person' },
    },
    duration: "8–9 horas",
    distance: "175 km desde Marrakech",
    description:
      "Escapa del calor de Marrakech hacia la fresca brisa atlántica de Essaouira. Esta relajada ciudad costera, antiguamente conocida como Mogador, combina arquitectura portuguesa, francesa y bereber en uno de los destinos más encantadores de Marruecos. Pasea por sus calles de contraventanas azules, observa a los pescadores y respira el aire puro del océano.",
    highlights: [
      "Camina por las murallas y baluartes de la medina declarada Patrimonio de la UNESCO",
      "Explora el puerto pesquero y disfruta de un almuerzo de pescado fresco",
      "Visita la histórica Skala de la Ville con vistas al mar",
      "Tiempo libre para comprar en los zocos artesanales",
      "Conduce a través de bosques de argán con avistamiento de cabras",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor profesional de habla hispana/inglesa",
      "Recogida y regreso en tu hotel o riad en Marrakech",
      "Tiempo libre para explorar a tu ritmo",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: [
      "Almuerzo y bebidas",
      "Gastos personales y souvenirs",
      "Propinas (opcional)",
    ],
  },

  ourika: {
    image: "images/ourika-valley-800x768.webp",
    wpFallback: WP_BASE + "/2019/07/Full-Day-Trip-From-Marrakech-To-Ourika-Valley-800x768.webp",
    title: "Excursión al Valle de Ourika y sus Cascadas",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 40, per: 'trip' },
      group: { amount: 12, per: 'person' },
    },
    duration: "7–8 horas",
    distance: "65 km desde Marrakech",
    description:
      "A solo una hora de Marrakech, el Valle de Ourika ofrece una refrescante escapada a la montaña. Haz senderismo hasta las cascadas de Setti Fatma, visita una casa bereber tradicional y disfruta de un almuerzo con vistas panorámicas al Atlas.",
    highlights: [
      "Senderismo hasta las impresionantes cascadas de Setti Fatma",
      "Visita a una auténtica casa familiar bereber",
      "Almuerzo con vistas panorámicas a las Montañas del Atlas",
      "Paseo por frondosos valles verdes y campos en terrazas",
      "Cruce de puentes tradicionales de piedra sobre el río",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Excursión guiada a las cascadas",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: ["Almuerzo y bebidas", "Gastos personales", "Propinas (opcional)"],
  },

  troisvallees: {
    image: "images/3-valleys-800x768.jpg",
    wpFallback: WP_BASE + "/2019/07/asnii-Copier-800x768.jpg",
    title: "Excursión a los 3 Valles y Pueblos Bereberes",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 45, per: 'trip' },
      group: null,
    },
    duration: "8 horas",
    distance: "80 km desde Marrakech",
    description:
      "Adéntrate en las Montañas del Atlas a través de tres valles espectaculares: Asni, Imlil y Ouirgane. Descubre auténticos pueblos bereberes encaramados en las laderas, conoce a artesanos locales y disfruta de impresionantes vistas panorámicas.",
    highlights: [
      "Visita 3 valles distintos: Asni, Imlil y Ouirgane",
      "Explora pueblos bereberes tradicionales y conoce a los locales",
      "Espectaculares vistas panorámicas del Alto Atlas",
      "Paseo por huertos de nogales y campos en terrazas",
      "Breve paseo opcional en mula en Imlil",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Paseos guiados por los pueblos",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: [
      "Almuerzo y bebidas",
      "Paseo en mula (opcional, ~$10)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  imlil: {
    image: "images/imlil-800x768.jpg",
    wpFallback: WP_BASE + "/2019/07/04-Copier-800x768.jpg",
    title: "Excursión al Valle de Imlil y Kasbah de Toubkal",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 40, per: 'trip' },
      group: { amount: 12, per: 'person' },
    },
    duration: "8 horas",
    distance: "90 km desde Marrakech",
    description:
      "Imlil es la puerta de entrada al Monte Toubkal, el pico más alto del norte de África. Esta excursión te lleva a través de un impresionante paisaje de montaña hasta el pueblo de Imlil, donde podrás visitar la histórica Kasbah de Toubkal.",
    highlights: [
      "Pueblo de entrada al Monte Toubkal (4,167m)",
      "Visita a la histórica Kasbah de Toubkal",
      "Almuerzo tradicional bereber con vistas a la montaña",
      "Paseo por huertos de nogales y cerezos",
      "Encuentro con guías locales de montaña y arrieros",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Paseo guiado por el pueblo de Imlil",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: ["Almuerzo y bebidas", "Gastos personales", "Propinas (opcional)"],
  },

  aitbenhaddou: {
    image: "images/ait-ben-haddou-800x768.jpg",
    wpFallback: WP_BASE + "/2019/08/kasbah-800x768.jpg",
    title: "Excursión a la Kasbah de Ait Ben Haddou",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 60, per: 'trip' },
      group: { amount: 20, per: 'person' },
    },
    duration: "10–11 horas",
    distance: "190 km desde Marrakech",
    description:
      "Cruza el impresionante puerto de montaña Tizi n'Tichka para llegar a Ait Ben Haddou, la kasbah más famosa de Marruecos y Patrimonio de la Humanidad por la UNESCO. Este antiguo pueblo fortificado ha protagonizado innumerables películas de Hollywood.",
    highlights: [
      "Cruza el puerto Tizi n'Tichka (2,260m) en el Alto Atlas",
      "Explora a pie la kasbah de Ait Ben Haddou (UNESCO)",
      "Cruza el antiguo puente de piedra",
      "Visita una cooperativa tradicional de aceite de argán",
      "Vistas panorámicas del Valle de Ounila",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Paseo guiado por la kasbah",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: [
      "Almuerzo y bebidas",
      "Entradas (si las hubiera)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  ouzoud: {
    image: "images/ouzoud-800x768.jpg",
    wpFallback: WP_BASE + "/2019/08/Ouzoud-Waterfalls-region-1024x768-800x768.jpg",
    title: "Excursión a las Cascadas de Ouzoud",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 60, per: 'trip' },
      group: { amount: 20, per: 'person' },
    },
    duration: "9–10 horas",
    distance: "160 km desde Marrakech",
    description:
      "Las Cascadas de Ouzoud son las más altas y espectaculares de Marruecos, con una caída de 110 metros en la garganta del río El-Abid. Baja por sinuosos senderos hasta la base, observa monos Tití (macacos de Berbería) y disfruta de un almuerzo junto al río.",
    highlights: [
      "Las cascadas más altas de Marruecos — caída de 110m",
      "Caminata hasta la base de las cataratas por senderos panorámicos",
      "Avistamiento de macacos de Berbería en libertad",
      "Almuerzo en un restaurante junto al río con vistas a las cascadas",
      "Paseo entre antiguos olivares",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Paseo guiado a las cascadas",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: [
      "Almuerzo y bebidas",
      "Paseo en barca en la base de las cascadas (opcional, ~$5)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  agadir: {
    image: "images/agadir-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Full-1-Day-Trip-From-Marrakech-To-Agadir-City-800x768.webp",
    title: "Excursión de un día a la Ciudad de Agadir",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 75, per: 'trip' },
      group: null,
    },
    duration: "10–11 horas",
    distance: "250 km desde Marrakech",
    description:
      "Descubre Agadir, la principal ciudad costera y de playa en Marruecos. Reconstruida tras el terremoto de 1960, ofrece una moderna marina, una amplia playa de arena, la histórica Kasbah con vistas panorámicas y un animado zoco.",
    highlights: [
      "Relájate en la playa de arena de 10 km de Agadir",
      "Visita la histórica Kasbah de Agadir para contemplar las vistas",
      "Explora el animado mercado zoco El Had",
      "Paseo por la moderna marina y el paseo marítimo",
      "Visita opcional al museo de la Casa del Argán",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Tiempo libre para explorar la playa y el zoco",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: ["Almuerzo y bebidas", "Gastos personales", "Propinas (opcional)"],
  },

  safran: {
    image: "images/safran-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Day-Trip-From-Marrakech-To-Safran-Paradise-Anima-Garden-800x768.webp",
    title: "Paraíso del Azafrán y Jardín Anima",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 80, per: 'trip' },
      group: null,
    },
    duration: "6–7 horas",
    distance: "35 km desde Marrakech",
    description:
      "Un día tranquilo rodeado de naturaleza y arte. Visita el impresionante Jardín Anima, diseñado por el artista André Heller, con plantas exóticas y esculturas. Luego explora Safran Paradise para conocer el cultivo del azafrán.",
    highlights: [
      "Explora el Jardín Anima, un paraíso botánico y artístico",
      "Contempla plantas exóticas, esculturas e instalaciones de agua",
      "Aprende sobre el cultivo del azafrán en Safran Paradise",
      "Prueba el auténtico té marroquí con azafrán",
      "Paseo por jardines de hierbas aromáticas",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Entradas a los jardines",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: [
      "Almuerzo y bebidas",
      "Compras de azafrán",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  agafay: {
    image: "images/agafay-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Full-Day-Trip-Activities-From-Marrakech-To-Agafay-800x768.webp",
    title: "Actividades en el Desierto de Agafay",
    tag: "1 Día · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 85, per: 'trip' },
      group: { amount: 30, per: 'person' },
    },
    duration: "6–7 horas",
    distance: "40 km desde Marrakech",
    description:
      "Experimenta la magia del desierto de piedra de Agafay, muy cerca de Marrakech. Este día lleno de aventuras incluye paseo en camello, quads, un almuerzo tradicional bereber en un campamento de lujo y vistas al Atlas.",
    highlights: [
      "Paseo en camello por el desierto de piedra de Agafay",
      "Emocionante sesión de quads por los senderos del desierto",
      "Almuerzo bereber tradicional en un campamento de lujo",
      "Vistas panorámicas de las Montañas del Atlas",
      "Atardecer sobre las dunas del desierto",
    ],
    includes: [
      "Vehículo privado con aire acondicionado",
      "Conductor-guía",
      "Recogida y regreso en el hotel o riad",
      "Paseo en camello (45 min)",
      "Ruta en quad (1 hora)",
      "Almuerzo bereber en el campamento",
      "Guía local opcional: 30 € en modalidad privada o 35 € por persona en grupo",
    ],
    notIncluded: [
      "Bebidas durante el almuerzo",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  // ═══════════════════════════════════════════
  // RUTAS POR EL DESIERTO (desert-tours.html)
  // ═══════════════════════════════════════════

  ouarzazate2: {
    image: "images/ouarzazate-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/2-Days-Tour-From-Marrakech-To-Ouarzazate-Skoura-Oasis-1-600x768.webp",
    title: "2 Días · Ouarzazate y Oasis de Skoura",
    tag: "2 Días · 1 Noche · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 250, per: 'trip' },
      group: null,
    },
    duration: "2 Días / 1 Noche",
    distance: "200 km desde Marrakech",
    description:
      'Viaja a través del Alto Atlas hasta la "Puerta del Desierto". Visita la famosa kasbah de Ait Ben Haddou, explora los estudios de cine de Ouarzazate y pasa la noche en el frondoso oasis de palmeras de Skoura.',
    highlights: [
      "Cruza el puerto de montaña Tizi n'Tichka (2,260m)",
      "Explora la kasbah de Ait Ben Haddou (UNESCO)",
      "Visita los estudios de cine de Ouarzazate",
      "Noche en el oasis de palmeras de Skoura",
      "Paseo por el Valle de las Mil Kasbahs",
    ],
    includes: [
      "Vehículo 4x4 privado con conductor-guía",
      "1 noche de alojamiento en Skoura (hotel/riad)",
      "Cena y desayuno en el alojamiento",
      "Recogida y regreso en el hotel o riad en Marrakech",
    ],
    notIncluded: [
      "Almuerzos (día 1 y día 2)",
      "Bebidas",
      "Entradas a estudios y kasbahs",
      "Propinas (opcional)",
    ],
  },

  zagora2: {
    image: "images/zagora-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/2-Days-Tour-From-Marrakech-To-Zagora-Desert-600x768.webp",
    title: "2 Días · Desierto de Zagora y Kasbahs",
    tag: "2 Días · 1 Noche · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 300, per: 'trip' },
      group: { amount: 55, per: 'person' },
    },
    duration: "2 Días / 1 Noche",
    distance: "360 km desde Marrakech",
    description:
      "Una introducción perfecta al Sáhara. Cruza las Montañas del Atlas, visita Ait Ben Haddou y continúa hacia Zagora para realizar un trekking nocturno en camello por el desierto y dormir bajo las estrellas.",
    highlights: [
      "Cruza el Alto Atlas por Tizi n'Tichka",
      "Visita la kasbah de Ait Ben Haddou",
      "Conduce a través de los palmerales del Valle del Draa",
      "Paseo en camello por el desierto de Zagora al atardecer",
      "Noche en un campamento bereber en el desierto",
      "Amanecer sobre las dunas del desierto",
    ],
    includes: [
      "Vehículo 4x4 privado con conductor-guía",
      "1 noche en campamento bereber (Zagora)",
      "Paseo en camello (1 hora cada trayecto)",
      "Cena y desayuno en el campamento",
      "Recogida y regreso en el hotel o riad en Marrakech",
    ],
    notIncluded: [
      "Almuerzos (día 1 y día 2)",
      "Bebidas",
      "Entradas a monumentos",
      "Propinas (opcional)",
    ],
  },

  merzouga3: {
    image: "images/merzouga-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/3-Days-Morocco-Tour-From-Marrakech-To-Merzouga-Desert-1-600x768.webp",
    title: "3 Días · Desierto de Merzouga",
    tag: "3 Días · 2 Noches · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 450, per: 'trip' },
      group: { amount: 65, per: 'person' },
    },
    duration: "3 Días / 2 Noches",
    distance: "560 km desde Marrakech",
    description:
      "La experiencia definitiva en el Sáhara. Durante tres días cruzarás puertos de montaña, visitarás kasbahs ancestrales y montarás en camello hacia las dunas doradas de Erg Chebbi. Duerme en un campamento bereber de lujo.",
    highlights: [
      "Cruza el puerto Tizi n'Tichka (2,260m)",
      "Visita la kasbah de Ait Ben Haddou (UNESCO)",
      "Explora los cañones de las Gargantas del Todra",
      "Paseo en camello al atardecer en las dunas de Erg Chebbi",
      "Noche en campamento bereber de lujo en el desierto",
      "Amanecer sobre el Sáhara desde las dunas",
      "Ruta a través del Valle del Dadès",
    ],
    includes: [
      "Vehículo 4x4 privado con conductor-guía",
      "2 noches de alojamiento (1 hotel + 1 campamento en el desierto)",
      "Paseo en camello (1 hora cada trayecto)",
      "Cena y desayuno en el campamento",
      "Recogida y regreso en el hotel o riad en Marrakech",
    ],
    notIncluded: [
      "Almuerzos (días 1, 2 y 3)",
      "Bebidas",
      "Entradas a monumentos",
      "Propinas (opcional)",
    ],
  },

  fes4: {
    image: "images/fes-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/4-Days-Tour-From-Marrakech-To-Fes-600x768.webp",
    title: "4 Días · De Marrakech a Fez vía Desierto de Merzouga",
    tag: "4 Días · 3 Noches · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 500, per: 'trip' },
      group: { amount: 80, per: 'person' },
    },
    duration: "4 Días / 3 Noches",
    distance: "Marrakech → Fez (tour de un solo sentido)",
    description:
      "Un viaje épico desde Marrakech hasta Fez a través del Sáhara. Cruza el Atlas, duerme en el desierto, explora kasbahs, visita los monos de Berbería en los bosques de cedros del Medio Atlas y termina en la ciudad imperial de Fez.",
    highlights: [
      "Cruza Tizi n'Tichka y visita Ait Ben Haddou",
      "Duerme en el campamento del desierto de Erg Chebbi (Merzouga)",
      "Explora la Garganta del Todra y el Valle del Dadès",
      "Visita a los macacos de Berbería en el bosque de cedros de Azrou",
      "Llegada a Fez, la ciudad imperial más antigua de Marruecos",
      "Ruta panorámica por el Valle del Ziz",
    ],
    includes: [
      "Vehículo 4x4 privado con conductor-guía",
      "3 noches de alojamiento (2 hoteles + 1 campamento)",
      "Paseo en camello en Merzouga (1 hora cada trayecto)",
      "Cenas y desayunos según el itinerario",
      "Recogida en Marrakech y regreso en Fez",
    ],
    notIncluded: [
      "Almuerzos (todos los días)",
      "Bebidas",
      "Entradas a monumentos",
      "Propinas (opcional)",
    ],
  },

  chegaga5: {
    image: "images/chegaga-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/5-Days-Tour-From-Marrakech-To-Zagora-Erg-Chegaga-Desert-600x768.webp",
    title: "5 Días · Desierto de Zagora y Erg Chegaga",
    tag: "5 Días · 4 Noches · Todos los días · Tour Privado",
    pricing: {
      private: { amount: 300, per: 'trip' },
      group: { amount: 45, per: 'person' },
    },
    duration: "5 Días / 4 Noches",
    distance: "Marrakech → Erg Chegaga → Marrakech",
    description:
      "La aventura más inmersiva en el Sáhara. Adéntrate en las salvajes dunas de Erg Chegaga, más grandes y remotas que las de Merzouga. Cruza lagos secos, visita campamentos nómadas y experimenta el verdadero silencio del desierto.",
    highlights: [
      "Cruza Tizi n'Tichka y visita Ait Ben Haddou",
      "Explora el Valle del Draa, el río más largo de Marruecos",
      "Adéntrate en las salvajes dunas de Erg Chegaga (300m de altura)",
      "Visita un campamento de una familia nómada en el desierto",
      "Duerme en un campamento de lujo con tiendas privadas",
      "Amanecer y atardecer sobre el vasto mar de dunas",
      "Conduce a través del lecho seco del lago Iriki",
    ],
    includes: [
      "Vehículo 4x4 privado con conductor-guía",
      "4 noches de alojamiento (2 hoteles + 2 campamentos)",
      "Paseo en camello en Erg Chegaga",
      "Cenas y desayunos según el itinerario",
      "Recogida y regreso en el hotel o riad en Marrakech",
    ],
    notIncluded: [
      "Almuerzos (todos los días)",
      "Bebidas",
      "Entradas a monumentos",
      "Propinas (opcional)",
    ],
  },

  // ═══════════════════════════════════════════
  // ACTIVIDADES — CIUDAD (activities.html)
  // ═══════════════════════════════════════════

  citytour: {
    image: "images/city-sightseeing-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/City-Sightseeing-Marrakech-Horse-drawn-carriages-on-the-street-jemaa-el-fna_11zon-700x500.webp",
    title: "Tour Guiado de Ciudad con Jardines",
    tag: "7 Horas · Todos los días · Tour Privado",
    pricing: {
      person: 75,
      transport: { type: 'free' },
    },
    duration: "7 horas",
    distance: "Centro de Marrakech",
    description:
      "Descubre lo mejor de Marrakech en un día. Tu guía local experto te guiará por la medina declarada por la UNESCO, la vibrante plaza Jemaa el-Fna, el impresionante Jardín Majorelle, el sereno Jardín de la Menara y el opulento Palacio de la Bahía.",
    highlights: [
      "Paseo guiado por la medina y los zocos (UNESCO)",
      "Visita a la icónica plaza Jemaa el-Fna",
      "Explora el impresionante Jardín Majorelle (Yves Saint Laurent)",
      "Admira el opulento Palacio de la Bahía",
      "Relájate en el histórico Jardín de la Menara",
      "Contempla la Mezquita Koutoubia (exterior)",
    ],
    includes: [
      "Guía local profesional de habla hispana/inglesa",
      "Recogida y regreso en el hotel o riad",
      "Entradas al Jardín Majorelle y al Palacio de la Bahía",
    ],
    notIncluded: [
      "Almuerzo y bebidas",
      "Gastos personales y souvenirs",
      "Propinas (opcional)",
    ],
  },

  historictour: {
    image: "images/historic-tour-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/Metal-Souk-Addadine-Medina-Marrakech-700x500.webp",
    title: "Tour Histórico de Medio Día por Marrakech",
    tag: "4 Horas · Todos los días · Tour Privado",
    pricing: {
      person: 50,
      transport: { type: 'free' },
    },
    duration: "4 horas",
    distance: "Centro de Marrakech",
    description:
      "Un recorrido enfocado de medio día por los sitios históricos más importantes de Marrakech. Visita el Palacio de la Bahía del siglo XIX, las antiguas Tumbas Saadíes, la Mezquita Koutoubia y los laberínticos zocos.",
    highlights: [
      "Visita el impresionante Palacio de la Bahía",
      "Explora las antiguas Tumbas Saadíes",
      "Admira la Mezquita Koutoubia (exterior)",
      "Paseo por los históricos zocos de la medina",
      "Aprende sobre los 1,000 años de historia de Marrakech",
    ],
    includes: [
      "Guía local profesional de habla hispana/inglesa",
      "Recogida y regreso en el hotel o riad",
      "Entradas al Palacio de la Bahía y las Tumbas Saadíes",
    ],
    notIncluded: ["Almuerzo y bebidas", "Gastos personales", "Propinas (opcional)"],
  },

  fantasia: {
    image: "images/fantasia-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/Dinner-Show-Fantasia-At-Chez-Ali-Restaurant-Marrakech-700x500.webp",
    title: "Cena Espectáculo Fantasía en el Restaurante Chez Ali",
    tag: "4 Horas · Todos los días · Experiencia Nocturna",
    pricing: {
      person: 45,
      transport: { type: 'none' },
    },
    duration: "4 horas (noche)",
    distance: "Afueras de Marrakech",
    description:
      "Una noche inolvidable de cultura y entretenimiento marroquí. Disfruta de un banquete tradicional bajo una jaima bereber mientras presencias el espectáculo Fantasía con jinetes, bailarinas orientales y músicos tradicionales.",
    highlights: [
      "Banquete tradicional marroquí (tagine, cuscús, pasteles)",
      "Espectacular show ecuestre Fantasía",
      "Danza del vientre y actuaciones de fuego",
      "Música tradicional Gnawa y bereber",
      "Ambiente en un campamento de estilo bereber",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Cena marroquí completa (varios platos)",
      "Espectáculos de entretenimiento",
      "Té a la menta y pasteles marroquíes",
    ],
    notIncluded: [
      "Bebidas alcohólicas (disponibles para compra)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  // ═══════════════════════════════════════════
  // ACTIVIDADES — AIRE LIBRE (activities.html)
  // ═══════════════════════════════════════════

  camelride: {
    image: "images/camel-ride-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Sunset-Camel-Ride-Tour-In-Marrakech-Palm-600x600.webp",
    title: "Paseo en Camello al Atardecer en el Palmeral",
    tag: "2 Horas · Todos los días · Experiencia Privada",
    pricing: {
      person: 30,
      transport: { type: 'options', private: { amount: 25, per: 'trip' }, group: { amount: 10, per: 'person' } },
    },
    duration: "2 horas",
    distance: "15 km del centro de Marrakech",
    description:
      "Monta en camello a través del sereno palmeral de Marrakech mientras el sol se pone tras las Montañas del Atlas. Vestido con túnicas azules tuareg tradicionales, vivirás un auténtico recorrido seguido de té a la menta.",
    highlights: [
      "Paseo en camello de 1 hora por el palmeral",
      "Espectacular atardecer sobre las Montañas del Atlas",
      "Vístete con túnicas tradicionales tuareg para tus fotos",
      "Té a la menta y pasteles marroquíes en una jaima bereber",
      "Vistas panorámicas del Palmeral",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Camello y guía experimentado",
      "Túnicas tradicionales tuareg para el recorrido",
      "Té a la menta y pasteles",
    ],
    notIncluded: ["Gastos personales", "Propinas (opcional)"],
  },

  quad: {
    image: "images/quad-biking-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Half-Day-Quad-Biking-Tour-At-Marrakech-Palm-600x600.webp",
    title: "Excursión en Quad de Medio Día en el Palmeral",
    tag: "1 Hora · Todos los días · Experiencia Privada",
    pricing: {
      person: 20,
      transport: { type: 'options', private: { amount: 25, per: 'trip', from: true }, group: { amount: 10, per: 'person' } },
    },
    duration: "1 hora",
    distance: "15 km del centro de Marrakech",
    description:
      "Sube tu adrenalina con una emocionante aventura en quad a través del palmeral de Marrakech. Compite por senderos desérticos, cruza cauces secos y descubre pueblos bereberes ocultos disfrutando de vistas al Atlas.",
    highlights: [
      "2 horas de conducción en quad por senderos del desierto",
      "Conduce a través de palmerales y cauces de ríos secos",
      "Visita un pueblo bereber escondido",
      "Impresionante telón de fondo de las Montañas del Atlas",
      "Sesión informativa de seguridad y todo el equipo incluido",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Quad (automático, fácil de conducir)",
      "Casco, gafas y guantes",
      "Guía profesional",
      "Instrucción de seguridad",
    ],
    notIncluded: ["Bebidas y snacks", "Gastos personales", "Propinas (opcional)"],
  },

  buggy: {
    image: "images/buggy-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Exhilarating-Outdoor-Excursion-Half-day-Adventure-Buggy-Tour-in-Marrakeach-600x600.webp",
    title: "Tour en Buggy de Aventura de Medio Día al Aire Libre",
    tag: "3 Horas · Todos los días · Experiencia Privada",
    pricing: {
      person: 40,
      transport: { type: 'contact' },
    },
    duration: "3 horas",
    distance: "20 km del centro de Marrakech",
    description:
      "Toma el volante de un potente buggy 4x4 y conquista el terreno accidentado alrededor de Marrakech. Esta aventura off-road te lleva a través de palmerales, senderos de piedra y pueblos bereberes tradicionales.",
    highlights: [
      "Conduce un potente buggy 4x4 de dunas",
      "Ruta off-road por palmerales y senderos rocosos",
      "Visita auténticos pueblos bereberes",
      "Impresionantes vistas al Atlas en todo momento",
      "Aventura llena de adrenalina para todos los niveles",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Buggy 4x4 de dunas (biplaza)",
      "Casco, gafas y guantes",
      "Guía profesional",
      "Instrucciones de manejo y seguridad",
    ],
    notIncluded: ["Bebidas y snacks", "Gastos personales", "Propinas (opcional)"],
  },

  agafaycombo: {
    image: "images/agafay-combo-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Sunset-Camel-Ride-With-Dinner-At-Agafay-Desert-600x600.webp",
    title: "Quad y Paseo en Camello al Atardecer con Cena en Agafay",
    tag: "5 Horas · Todos los días · Experiencia Privada",
    pricing: {
      person: 30,
      transport: { type: 'options', private: { amount: 50, per: 'trip', from: true }, group: { amount: 10, per: 'person' } },
    },
    duration: "5 horas",
    distance: "40 km desde Marrakech",
    description:
      "¡El combo definitivo en el desierto de Agafay! Comienza con una sesión de quad cargada de adrenalina y continúa con un pacífico paseo en camello al atardecer. Termina con una cena tradicional bereber bajo las estrellas.",
    highlights: [
      "1.5 horas de quad por senderos del desierto",
      "Paseo en camello de 45 minutos al atardecer",
      "Cena tradicional bereber en campamento de lujo",
      "Música bereber en directo alrededor de una hoguera",
      "Observación de estrellas en el silencio del desierto",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Quad y paseo en camello",
      "Todo el equipo de seguridad",
      "Cena bereber de varios platos",
      "Guías profesionales",
    ],
    notIncluded: [
      "Bebidas (aparte de agua y té a la menta)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  agafaylunch: {
    image: "images/agafay-lunch-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Quad-Or-Buggy-Tour-In-Agafay-Desert-With-Lunch-600x600.webp",
    title: "Paseo en Camello y Quad/Buggy en Agafay con Almuerzo",
    tag: "7 Horas · Todos los días · Experiencia Privada",
    pricing: {
      person: 35,
      transport: { type: 'options', private: { amount: 50, per: 'trip', from: true }, group: { amount: 10, per: 'person' } },
    },
    duration: "7 horas",
    distance: "40 km desde Marrakech",
    description:
      "¡Un día completo de aventura en el desierto! Elige entre quad o buggy, disfruta de un pintoresco paseo en camello por el desierto de piedra de Agafay y saborea un delicioso almuerzo bereber en un campamento de lujo.",
    highlights: [
      "Elige entre: quad o buggy de dunas",
      "Paseo panorámico en camello por el desierto",
      "Delicioso almuerzo bereber en campamento de lujo",
      "Tiempo libre para relajarse y disfrutar de las vistas",
      "Piscina opcional en el campamento",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Quad o buggy (a tu elección)",
      "Paseo en camello",
      "Almuerzo bereber",
      "Equipo de seguridad y guías",
    ],
    notIncluded: [
      "Bebidas (aparte de agua)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },

  balloon: {
    image: "images/hot-air-balloon-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Marrakech-Haff-Day-Hot-Air-Balloon-Flight-600x600.webp",
    title: "Vuelo en Globo Aerostático de Medio Día en Marrakech",
    tag: "5 Horas · Todos los días · Experiencia Privada",
    pricing: {
      person: 70,
      transport: { type: 'contact' },
    },
    duration: "5 horas (vuelo de ~1 hora)",
    distance: "Recogida en tu hotel o riad",
    description:
      "Levántate con el sol y flota silenciosamente sobre la ciudad roja y las cumbres nevadas del Atlas. Una experiencia única en la vida con impresionantes vistas de antiguas kasbahs, palmerales y pueblos bereberes.",
    highlights: [
      "Vuelo en globo al amanecer sobre Marrakech y el Atlas",
      "Vistas panorámicas de pueblos bereberes y palmerales",
      "Desayuno tradicional bereber tras el aterrizaje",
      "Certificado de vuelo de recuerdo",
      "Traslado en 4x4 desde Marrakech incluido",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad (madrugada)",
      "Vuelo en globo aerostático de 1 hora",
      "Piloto profesional (inglés/francés)",
      "Desayuno tradicional bereber",
      "Certificado de vuelo",
    ],
    notIncluded: ["Gastos personales", "Propinas (opcional)"],
  },

  horseback: {
    image: "images/horseback-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Half-Day-Horseback-Riding-Tour-In-Marrakech-600x600.webp",
    title: "Excursión de Medio Día a Caballo en Marrakech",
    tag: "4 Horas · Todos los días · Experiencia Privada",
    pricing: {
      person: 45,
      transport: { type: 'contact' },
    },
    duration: "4 horas",
    distance: "15 km del centro de Marrakech",
    description:
      "Galopa por la campiña de Marrakech a lomos de un hermoso caballo árabe. Este tour guiado a caballo te lleva a través de palmerales, antiguos canales de riego y granjas bereberes tradicionales.",
    highlights: [
      "Monta un caballo árabe a través de los palmerales",
      "Galopa junto a antiguos canales de riego",
      "Pasa por granjas y pueblos bereberes tradicionales",
      "Impresionantes vistas de las Montañas del Atlas",
      "Adecuado tanto para principiantes como jinetes experimentados",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Caballo árabe bien entrenado",
      "Casco y equipo de equitación",
      "Guía profesional de hípica",
      "Instrucción de seguridad",
    ],
    notIncluded: ["Bebidas y snacks", "Gastos personales", "Propinas (opcional)"],
  },

  parachute: {
    image: "images/parachute-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Free-Fall-Parachute-Jump-Over-Marrakech-Atlas-Mountains-600x600.webp",
    title: "Salto de Paracaídas en Caída Libre sobre el Atlas",
    tag: "Medio Día · Todos los días · Experiencia Privada",
    pricing: {
      person: 65,
      transport: { type: 'contact' },
    },
    duration: "Medio día (vuelo + salto)",
    distance: "Recogida en tu hotel o riad",
    description:
      "¡La descarga de adrenalina definitiva! Experimenta un salto en tándem en paracaídas desde 4,000 metros con vistas asombrosas a las Montañas del Atlas, el Palmeral y la ciudad roja de Marrakech.",
    highlights: [
      "Salto en tándem desde 4,000 metros de altitud",
      "60 segundos de emocionante caída libre",
      "Vistas panorámicas del Atlas y Marrakech",
      "Instructor profesional certificado (tándem)",
      "Vídeo y fotos de tu salto disponibles",
    ],
    includes: [
      "Recogida y regreso en el hotel o riad",
      "Salto en tándem con instructor certificado",
      "Todo el equipo de paracaidismo",
      "Instrucción y entrenamiento de seguridad",
      "Certificado de salto",
    ],
    notIncluded: [
      "Paquete de vídeo y fotos (opcional, ~$50)",
      "Gastos personales",
      "Propinas (opcional)",
    ],
  },
};

window.destData = destData;