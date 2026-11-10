// ============================================
// FUNNY EXCURSIONS — Données des Destinations (Version française)
// ============================================

const WP_BASE = "https://funny-excursions.com/wp-content/uploads";

const destData = {
  // ═══════════════════════════════════════════
  // EXCURSIONS D'UNE JOURNÉE (excursions.html)
  // ═══════════════════════════════════════════

  essaouira: {
    image: "images/essaouira-800x768.webp",
    wpFallback: WP_BASE + "/2017/01/Full-Day-Trip-From-Marrakech-To-Essaouira-800x768.webp",
    title: "Excursion d'une journée à Essaouira (Mogador)",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 60, per: 'trajet' },
      group: { amount: 15, per: 'personne' },
    },
    duration: "8–9 heures",
    distance: "175 km de Marrakech",
    description:
      "Échappez à la chaleur de Marrakech pour la brise fraîche de l'Atlantique à Essaouira. Cette ville côtière décontractée — jadis connue sous le nom de Mogador — mêle architecture portugaise, française et berbère pour offrir l'une des destinations les plus charmantes du Maroc. Flânez dans les rues aux volets bleus, observez les pêcheurs ramener leur prise quotidienne et respirez l'air pur de l'océan.",
    highlights: [
      "Marchez le long des remparts et de la médina classée par l'UNESCO",
      "Explorez le port de pêche et savourez un déjeuner de fruits de mer frais",
      "Visitez la Skala de la Ville historique avec vue sur l'océan",
      "Temps libre pour faire du shopping dans les souks artisanaux",
      "Traversée des forêts d'arganiers avec observation potentielle de chèvres",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur professionnel parlant anglais/français",
      "Prise en charge et retour à l'hôtel/riad à Marrakech",
      "Temps libre pour explorer à votre rythme",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: [
      "Déjeuner et boissons",
      "Dépenses personnelles et souvenirs",
      "Pourboires (facultatifs)",
    ],
  },

  ourika: {
    image: "images/ourika-valley-800x768.webp",
    wpFallback: WP_BASE + "/2019/07/Full-Day-Trip-From-Marrakech-To-Ourika-Valley-800x768.webp",
    title: "Excursion d'une journée dans la vallée de l'Ourika et ses cascades",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 40, per: 'trajet' },
      group: { amount: 12, per: 'personne' },
    },
    duration: "7–8 heures",
    distance: "65 km de Marrakech",
    description:
      "À seulement une heure de Marrakech, la vallée de l'Ourika offre une escapade montagnarde rafraîchissante. Partez en randonnée vers les cascades de Setti Fatma, visitez une maison berbère traditionnelle et savourez un déjeuner avec vue panoramique sur les montagnes de l'Atlas. Idéal pour les amoureux de la nature.",
    highlights: [
      "Randonnée vers les superbes cascades de Setti Fatma",
      "Visite d'une maison de famille berbère authentique",
      "Déjeuner avec vue panoramique sur le Haut Atlas",
      "Marche à travers des vallées verdoyantes et des champs en terrasses",
      "Traversée de ponts de pierre traditionnels au-dessus de la rivière",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Randonnée guidée vers les cascades",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: ["Déjeuner et boissons", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  troisvallees: {
    image: "images/3-vallees-800x768.jpg",
    wpFallback: WP_BASE + "/2019/07/asnii-Copier-800x768.jpg",
    title: "Excursion d'une journée aux 3 vallées et villages berbères",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 45, per: 'trajet'},
      group: null,
    },
    duration: "8 heures",
    distance: "80 km de Marrakech",
    description:
      "Voyagez au cœur du Haut Atlas à travers trois vallées spectaculaires : Asni, Imlil et Ouirgane. Découvrez des villages berbères authentiques accrochés à flanc de montagne, rencontrez des artisans locaux et profitez de panoramas montagneux époustouflants.",
    highlights: [
      "Visite de 3 vallées distinctes : Asni, Imlil et Ouirgane",
      "Exploration de villages berbères traditionnels et rencontre avec les habitants",
      "Vues panoramiques spectaculaires sur le Haut Atlas",
      "Promenade à travers des roseraies et vergers de noyers",
      "Courte randonnée à dos de mule en option à Imlil",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Promenades guidées dans les villages",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: [
      "Déjeuner et boissons",
      "Balade à mule (en option, ~10$)",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  imlil: {
    image: "images/imlil-800x768.jpg",
    wpFallback: WP_BASE + "/2019/07/04-Copier-800x768.jpg",
    title: "Excursion d'une journée dans la vallée d'Imlil et Kasbah du Toubkal",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 40, per: 'trajet' },
      group: { amount: 12, per: 'personne' },
    },
    duration: "8 heures",
    distance: "90 km de Marrakech",
    description:
      "Imlil est la porte d'entrée du Mont Toubkal, le plus haut sommet d'Afrique du Nord. Cette excursion vous emmène à travers des paysages montagneux spectaculaires jusqu'au village d'Imlil, où vous pourrez visiter la kasbah historique et savourer un déjeuner berbère traditionnel avec vue sur les sommets.",
    highlights: [
      "Village porte d'entrée du Mont Toubkal (4 167 m)",
      "Visite de la kasbah historique du Toubkal",
      "Déjeuner berbère traditionnel avec vue sur la montagne",
      "Marche à travers les vergers de noyers et de cerisiers",
      "Rencontre avec les guides de montagne et muletiers locaux",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Marche guidée dans le village d'Imlil",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: ["Déjeuner et boissons", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  aitbenhaddou: {
    image: "images/ait-ben-haddou-800x768.jpg",
    wpFallback: WP_BASE + "/2019/08/kasbah-800x768.jpg",
    title: "Excursion d'une journée à la Kasbah d'Aït Ben Haddou",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 60, per: 'trajet'},
      group: { amount: 20, per: 'personne'},
    },
    duration: "10–11 heures",
    distance: "190 km de Marrakech",
    description:
      "Franchissez le col spectaculaire du Tizi n'Tichka pour rejoindre Aït Ben Haddou, la kasbah la plus célèbre du Maroc et site classé au patrimoine mondial de l'UNESCO. Ce village fortifié antique a servi de décor à d'innombrables films tels que Gladiator, Game of Thrones et Lawrence d'Arabie.",
    highlights: [
      "Traversée du col du Tizi n'Tichka (2 260 m) dans le Haut Atlas",
      "Exploration à pied de la kasbah de l'UNESCO d'Aït Ben Haddou",
      "Traversée de l'ancien pont de pierre",
      "Visite d'une coopérative traditionnelle d'huile d'argan",
      "Vues panoramiques sur la vallée de l'Ounila",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Visite guidée de la kasbah",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: [
      "Déjeuner et boissons",
      "Frais d'entrée (le cas échéant)",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  ouzoud: {
    image: "images/ouzoud-800x768.jpg",
    wpFallback: WP_BASE + "/2019/08/Ouzoud-Waterfalls-region-1024x768-800x768.jpg",
    title: "Excursion d'une journée aux cascades d'Ouzoud",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 60, per: 'trajet' },
      group: { amount: 20, per: 'personne' },
    },
    duration: "9–10 heures",
    distance: "160 km de Marrakech",
    description:
      "Les cascades d'Ouzoud sont les chutes d'eau les plus hautes et spectaculaires du Maroc, plongeant de 110 mètres dans les gorges de l'oued El-Abid. Descendez les sentiers sinueux jusqu'au pied des chutes, observez les singes magots sauvages et profitez d'un déjeuner au bord de l'eau.",
    highlights: [
      "Les plus hautes cascades du Maroc — chute de 110m",
      "Marche jusqu'au pied des chutes par des sentiers pittoresques",
      "Observation des macaques berbères sauvages (singes)",
      "Déjeuner dans un restaurant au bord de l'eau avec vue sur les chutes",
      "Promenade à travers d'anciennes oliveraies",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Marche guidée vers les cascades",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: [
      "Déjeuner et boissons",
      "Balade en bateau au pied des cascades (en option, ~5$)",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  agadir: {
    image: "images/agadir-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Full-1-Day-Trip-From-Marrakech-To-Agadir-City-800x768.webp",
    title: "Excursion d'une journée à Agadir",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 75, per: 'trajet' },
      group: null,
    },
    duration: "10–11 heures",
    distance: "250 km de Marrakech",
    description:
      "Découvrez Agadir, la première station balnéaire du Maroc. Reconstruite après le tremblement de terre de 1960, Agadir offre une marina moderne, une vaste plage de sable fin, la kasbah historique offrant des vues panoramiques et un souk animé.",
    highlights: [
      "Détente sur la plage de sable de 10 km d'Agadir",
      "Visite de la kasbah historique d'Agadir pour admirer la vue",
      "Exploration du marché animé du Souk El Had",
      "Promenade le long de la marina moderne",
      "Visite du musée de la Maison de l'Argan (en option)",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Temps libre pour profiter de la plage et du souk",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: ["Déjeuner et boissons", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  safran: {
    image: "images/safran-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Day-Trip-From-Marrakech-To-Safran-Paradise-Anima-Garden-800x768.webp",
    title: "Paradis du Safran et Jardin Anima",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 40, per: 'trajet' },
      group: null,
    },
    duration: "6–7 heures",
    distance: "35 km de Marrakech",
    description:
      "Une journée paisible entre art et nature. Visitez le superbe Jardin Anima, conçu par l'artiste André Heller, mêlant plantes exotiques, sculptures et bassins. Découvrez ensuite le Paradis du Safran pour tout savoir sur la culture de cette épice précieuse.",
    highlights: [
      "Exploration du Jardin Anima — un paradis botanique artistique",
      "Découverte de plantes exotiques, sculptures et installations d'eau",
      "Initiation à la culture du safran au Paradis du Safran",
      "Dégustation d'un authentique thé au safran marocain",
      "Promenade dans les jardins d'herbes aromatiques",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Frais d'entrée aux jardins",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: [
      "Déjeuner et boissons",
      "Achats de safran",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  agafay: {
    image: "images/agafay-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Full-Day-Trip-Activities-From-Marrakech-To-Agafay-800x768.webp",
    title: "Activités dans le désert d'Agafay",
    tag: "1 Jour · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 85, per: 'trajet' },
      group: { amount: 30, per: 'personne' },
    },
    duration: "6–7 heures",
    distance: "40 km de Marrakech",
    description:
      "Vivez la magie du désert d'Agafay, un superbe désert de pierres aux portes de Marrakech. Cette journée riche en aventures comprend une balade à dromadaire, une excursion en quad, un déjeuner berbère traditionnel dans un camp de luxe avec en toile de fond les montagnes de l'Atlas.",
    highlights: [
      "Balade à dromadaire à travers le désert de pierres d'Agafay",
      "Session palpitante de quad sur les pistes du désert",
      "Déjeuner berbère traditionnel dans un campement de luxe",
      "Vues panoramiques sur l'Atlas",
      "Coucher de soleil sur les dunes du désert",
    ],
    includes: [
      "Véhicule privé climatisé",
      "Chauffeur/guide",
      "Prise en charge et retour à l'hôtel/riad",
      "Balade à dromadaire (45 min)",
      "Location de quad (1 heure)",
      "Déjeuner berbère au campement",
      "Guide local en option : 30 € en privé, ou 35 € par personne en groupe",
    ],
    notIncluded: [
      "Boissons pendant le déjeuner",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  // ═══════════════════════════════════════════
  // CIRCUITS DANS LE DÉSERT (desert-tours.html)
  // ═══════════════════════════════════════════

  ouarzazate2: {
    image: "images/ouarzazate-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/2-Days-Tour-From-Marrakech-To-Ouarzazate-Skoura-Oasis-1-600x768.webp",
    title: "2 Jours · Ouarzazate et Oasis de Skoura",
    tag: "2 Jours · 1 Nuit · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 250, per: 'trajet' },
      group: null,
    },
    duration: "2 Jours / 1 Nuit",
    distance: "200 km de Marrakech",
    description:
      "Traversez le Haut Atlas vers la « Porte du Désert ». Visitez la célèbre kasbah d'Aït Ben Haddou, explorez les studios de cinéma de Ouarzazate et passez la nuit dans la luxuriante oasis de palmiers de Skoura.",
    highlights: [
      "Traversée du col du Haut Atlas Tizi n'Tichka (2 260 m)",
      "Exploration de la kasbah de l'UNESCO Aït Ben Haddou",
      "Visite des studios de cinéma de Ouarzazate",
      "Nuit dans l'oasis de palmiers de Skoura",
      "Balade à travers la Vallée des Mille Kasbahs",
    ],
    includes: [
      "Véhicule 4x4 privé avec chauffeur-guide",
      "1 nuit d'hébergement à Skoura (hôtel/riad)",
      "Dîner et petit-déjeuner",
      "Prise en charge et retour à l'hôtel/riad à Marrakech",
    ],
    notIncluded: [
      "Déjeuners (jours 1 et 2)",
      "Boissons",
      "Frais d'entrée aux studios et kasbahs",
      "Pourboires (facultatifs)",
    ],
  },

  zagora2: {
    image: "images/zagora-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/2-Days-Tour-From-Marrakech-To-Zagora-Desert-600x768.webp",
    title: "2 Jours · Désert de Zagora et Kasbahs",
    tag: "2 Jours · 1 Nuit · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 300, per: 'trajet' },
      group: { amount: 55, per: 'personne' },
    },
    duration: "2 Jours / 1 Nuit",
    distance: "360 km de Marrakech",
    description:
      "Une introduction idéale au Sahara. Traversez l'Atlas, visitez Aït Ben Haddou et continuez vers Zagora pour une randonnée à dromadaire d'une nuit dans le désert. Dormez sous un ciel étoilé dans une tentes berbère traditionnelle.",
    highlights: [
      "Traversée du Haut Atlas via le Tizi n'Tichka",
      "Visite de la kasbah d'Aït Ben Haddou",
      "Route à travers les palmeraies de la vallée du Drâa",
      "Randonnée à dromadaire dans le désert de Zagora au coucher du soleil",
      "Nuit dans un campement berbère",
      "Lever de soleil sur les dunes du désert",
    ],
    includes: [
      "Véhicule 4x4 privé avec chauffeur-guide",
      "1 nuit en campement berbère dans le désert (Zagora)",
      "Randonnée à dromadaire (1h aller-retour)",
      "Dîner et petit-déjeuner au camp",
      "Prise en charge et retour à l'hôtel/riad à Marrakech",
    ],
    notIncluded: [
      "Déjeuners (jours 1 et 2)",
      "Boissons",
      "Frais d'entrée aux monuments",
      "Pourboires (facultatifs)",
    ],
  },

  merzouga3: {
    image: "images/merzouga-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/3-Days-Morocco-Tour-From-Marrakech-To-Merzouga-Desert-1-600x768.webp",
    title: "3 Jours · Désert de Merzouga",
    tag: "3 Jours · 2 Nuits · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 450, per: 'trajet' },
      group: { amount: 65, per: 'personne' },
    },
    duration: "3 Jours / 2 Nuits",
    distance: "560 km de Marrakech",
    description:
      "L'expérience ultime du Sahara. En trois jours, traversez des cols de montagne, visitez d'antiques kasbahs et montez à dromadaire dans les dunes dorées de l'Erg Chebbi. Dormez sous un million d'étoiles dans un camp berbère de luxe.",
    highlights: [
      "Traversée du col du Tizi n'Tichka (2 260 m)",
      "Visite de la kasbah d'Aït Ben Haddou",
      "Exploration des parois des gorges du Todra",
      "Randonnée à dromadaire au coucher du soleil dans l'Erg Chebbi",
      "Nuit dans un campement berbère de luxe",
      "Lever de soleil sur le Sahara",
      "Traversée de la vallée du Dadès",
    ],
    includes: [
      "Véhicule 4x4 privé avec chauffeur-guide",
      "2 nuits d'hébergement (1 hôtel + 1 campement)",
      "Randonnée à dromadaire (1h aller-retour)",
      "Dîners et petits-déjeuners",
      "Prise en charge et retour à l'hôtel/riad à Marrakech",
    ],
    notIncluded: [
      "Déjeuners (jours 1, 2 et 3)",
      "Boissons",
      "Frais d'entrée",
      "Pourboires (facultatifs)",
    ],
  },

  fes4: {
    image: "images/fes-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/4-Days-Tour-From-Marrakech-To-Fes-600x768.webp",
    title: "4 Jours · Fès via le désert de Merzouga",
    tag: "4 Jours · 3 Nuits · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 500, per: 'trajet' },
      group: { amount: 80, per: 'personne' },
    },
    duration: "4 Jours / 3 Nuits",
    distance: "Marrakech → Fès (circuit aller simple)",
    description:
      "Un voyage épique de Marrakech à Fès à travers le Sahara. Traversez l'Atlas, dormez dans le désert, explorez les anciennes kasbahs, visitez les singes magots des forêts de cèdres du Moyen Atlas et terminez dans la cité impériale de Fès.",
    highlights: [
      "Traversée du Tizi n'Tichka et visite d'Aït Ben Haddou",
      "Nuit dans le campement de l'Erg Chebbi (Merzouga)",
      "Exploration des gorges du Todra et de la vallée du Dadès",
      "Visite des macaques de Barbarie dans la forêt de cèdres d'Azrou",
      "Arrivée à Fès — la plus ancienne ville impériale du Maroc",
      "Route panoramique à travers la vallée du Ziz",
    ],
    includes: [
      "Véhicule 4x4 privé avec chauffeur-guide",
      "3 nuits d'hébergement (2 hôtels + 1 campement)",
      "Randonnée à dromadaire à Merzouga",
      "Dîners et petits-déjeuners selon l'itinéraire",
      "Prise en charge à Marrakech et dépôt à Fès",
    ],
    notIncluded: [
      "Déjeuners",
      "Boissons",
      "Frais d'entrée",
      "Pourboires (facultatifs)",
    ],
  },

  chegaga5: {
    image: "images/chegaga-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/5-Days-Tour-From-Marrakech-To-Zagora-Erg-Chegaga-Desert-600x768.webp",
    title: "5 Jours · Désert de Zagora et Erg Chegaga",
    tag: "5 Jours · 4 Nuits · Tous les jours · Visite privée",
    pricing: {
      private: { amount: 300, per: 'trajet' },
      group: { amount: 45, per: 'personne' },
    },
    duration: "5 Jours / 4 Nuits",
    distance: "Marrakech → Erg Chegaga → Marrakech",
    description:
      "L'aventure saharienne la plus immersive. Aventurez-vous au cœur des dunes sauvages de l'Erg Chegaga, plus hautes et plus isolées que celles de Merzouga. Traversez des lacs asséchés, visitez des familles nomades et goûtez au véritable silence du désert.",
    highlights: [
      "Traversée du Tizi n'Tichka et visite d'Aït Ben Haddou",
      "Exploration de la vallée du Drâa",
      "Immersion dans les dunes sauvages de l'Erg Chegaga (300m de haut)",
      "Visite d'un campement de nomades dans le désert",
      "Nuit dans un camp de luxe avec tentes privatives",
      "Lever et coucher du soleil sur la mer de dunes",
      "Traversée du lit asséché du lac Iriki",
    ],
    includes: [
      "Véhicule 4x4 privé avec chauffeur-guide",
      "4 nuits d'hébergement (2 hôtels + 2 campements)",
      "Randonnée à dromadaire à l'Erg Chegaga",
      "Dîners et petits-déjeuners",
      "Prise en charge et retour à l'hôtel/riad à Marrakech",
    ],
    notIncluded: [
      "Déjeuners",
      "Boissons",
      "Frais d'entrée",
      "Pourboires (facultatifs)",
    ],
  },

  // ═══════════════════════════════════════════
  // ACTIVITÉS — VILLE (activities.html)
  // ═══════════════════════════════════════════

  citytour: {
    image: "images/city-sightseeing-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/City-Sightseeing-Marrakech-Horse-drawn-carriages-on-the-street-jemaa-el-fna_11zon-700x500.webp",
    title: "Visite guidée d'une journée complète de la ville avec jardins",
    tag: "7 Heures · Tous les jours · Visite privée",
    pricing: {
      person: 75,
      transport: { type: 'free' },
    },
    duration: "7 heures",
    distance: "Centre-ville de Marrakech",
    description:
      "Découvrez le meilleur de Marrakech en une journée. Votre guide local expert vous conduira à travers la médina classée par l'UNESCO, la place animée Jemaa el-Fna, le superbe Jardin Majorelle, le paisible Jardin de la Ménara et l'opulent Palais de la Bahia.",
    highlights: [
      "Promenade guidée dans la médina et les souks de l'UNESCO",
      "Visite de l'emblématique place Jemaa el-Fna",
      "Exploration du Jardin Majorelle (Yves Saint Laurent)",
      "Admiration de l'opulent Palais de la Bahia",
      "Détente au jardin historique de la Ménara",
    ],
    includes: [
      "Guide local professionnel parlant anglais/français",
      "Prise en charge et retour à l'hôtel/riad",
      "Frais d'entrée au Jardin Majorelle et au Palais de la Bahia",
    ],
    notIncluded: [
      "Déjeuner et boissons",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  historictour: {
    image: "images/historic-tour-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/Metal-Souk-Addadine-Medina-Marrakech-700x500.webp",
    title: "Visite historique guidée d'une demi-journée à Marrakech",
    tag: "4 Heures · Tous les jours · Visite privée",
    pricing: {
      person: 50,
      transport: { type: 'free' },
    },
    duration: "4 heures",
    distance: "Centre-ville de Marrakech",
    description:
      "Une visite axée sur les sites historiques incontournables de Marrakech. Visitez le Palais de la Bahia du XIXe siècle, les antiques Tombeaux Saadiens, la Mosquée Koutoubia et flânez dans les souks de la médina.",
    highlights: [
      "Visite du superbe Palais de la Bahia",
      "Exploration des antiques Tombeaux Saadiens",
      "Admiration de la Mosquée Koutoubia (extérieur)",
      "Promenade à travers les souks historiques",
    ],
    includes: [
      "Guide local professionnel",
      "Prise en charge et retour à l'hôtel/riad",
      "Frais d'entrée au Palais de la Bahia et Tombeaux Saadiens",
    ],
    notIncluded: ["Déjeuner et boissons", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  fantasia: {
    image: "images/fantasia-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/Dinner-Show-Fantasia-At-Chez-Ali-Restaurant-Marrakech-700x500.webp",
    title: "Dîner-spectacle Fantasia au restaurant Chez Ali",
    tag: "4 Heures · Tous les jours · Expérience en soirée",
    pricing: {
      person: 45,
      transport: { type: 'none' },
    },
    duration: "4 heures (soirée)",
    distance: "Périphérie de Marrakech",
    description:
      "Une soirée mémorable de culture et de divertissement marocains. Savourez un festin traditionnel sous une tentes berbère tout en assistant au spectacle spectaculaire de la Fantasia avec cavaliers, danseuses du ventre et musiciens.",
    highlights: [
      "Festin marocain traditionnel (tajine, couscous, pâtisseries)",
      "Spectacle équestre spectaculaire de la Fantasia",
      "Danse du ventre et cracheurs de feu",
      "Musique traditionnelle Gnaoua et berbère",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Dîner marocain complet (plusieurs plats)",
      "Tous les spectacles",
      "Thé à la menthe et pâtisseries marocaines",
    ],
    notIncluded: [
      "Boissons alcoolisées",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  // ═══════════════════════════════════════════
  // ACTIVITÉS — PLEIN AIR (activities.html)
  // ═══════════════════════════════════════════

  camelride: {
    image: "images/camel-ride-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Sunset-Camel-Ride-Tour-In-Marrakech-Palm-600x600.webp",
    title: "Balade à dromadaire au coucher du soleil dans la Palmeraie",
    tag: "2 Heures · Tous les jours · Expérience privée",
    pricing: {
      person: 30,
      transport: { type: 'options', private: { amount: 25, per: 'trajet' }, group: { amount: 10, per: 'personne' } },
    },
    duration: "2 heures",
    distance: "15 km du centre de Marrakech",
    description:
      "Montez un dromadaire à travers la sereine Palmeraie de Marrakech alors que le soleil se couche derrière les montagnes de l'Atlas. Vêtu de chéchias traditionnelles bleues, vivez une randonnée authentique suivie de thé à la menthe.",
    highlights: [
      "Balade d'1 heure à dromadaire dans la palmeraie",
      "Coucher de soleil spectaculaire sur l'Atlas",
      "Tenue traditionnelle touareg fournie pour les photos",
      "Thé à la menthe et pâtisseries sous tente berbère",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Dromadaire et guide expérimenté",
      "Chéchia traditionnelle",
      "Thé à la menthe et pâtisseries",
    ],
    notIncluded: ["Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  quad: {
    image: "images/quad-biking-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Half-Day-Quad-Biking-Tour-At-Marrakech-Palm-600x600.webp",
    title: "Excursion en quad d'une demi-journée dans la Palmeraie",
    tag: "1 Heure · Tous les jours · Expérience privée",
    pricing: {
      person: 20,
      transport: { type: 'options', private: { amount: 25, per: 'trajet', from: true }, group: { amount: 10, per: 'personne' } },
    },
    duration: "1 heure",
    distance: "15 km du centre de Marrakech",
    description:
      "Faites le plein d'adrénaline avec une aventure en quad à travers la palmeraie de Marrakech. Filez sur les pistes du désert, traversez des rivières à sec et découvrez des villages berbères cachés.",
    highlights: [
      "2 heures de quad sur les pistes du désert",
      "Traversée de palmeraies et lits de rivières",
      "Visite d'un village berbère caché",
      "Cadre somptueux de l'Atlas",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Quad automatique facile à conduire",
      "Casque, lunettes et gants",
      "Guide professionnel",
    ],
    notIncluded: ["Boissons et en-cas", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  buggy: {
    image: "images/buggy-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Exhilarating-Outdoor-Excursion-Half-day-Adventure-Buggy-Tour-in-Marrakeach-600x600.webp",
    title: "Excursion en buggy d'aventure d'une demi-journée",
    tag: "3 Heures · Tous les jours · Expérience privée",
    pricing: {
      person: 40,
      transport: { type: 'contact' },
    },
    duration: "3 heures",
    distance: "20 km du centre de Marrakech",
    description:
      "Prenez le volant d'un puissant buggy 4x4 et domptez les terrains accidentés autour de Marrakech. Cette aventure tout-terrain vous emmène à travers palmeraies et pistes rocailleuses.",
    highlights: [
      "Conduite d'un puissant buggy 4x4",
      "Parcours tout-terrain dans les palmeraies",
      "Visite de villages berbères authentiques",
      "Vues imprenables sur l'Atlas",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Buggy 4x4 biplace",
      "Équipement de sécurité complet",
      "Guide professionnel",
    ],
    notIncluded: ["Boissons et en-cas", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  agafaycombo: {
    image: "images/agafay-combo-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Sunset-Camel-Ride-With-Dinner-At-Agafay-Desert-600x600.webp",
    title: "Quad et balade à dromadaire au coucher du soleil avec dîner à Agafay",
    tag: "5 Heures · Tous les jours · Expérience privée",
    pricing: {
      person: 30,
      transport: { type: 'options', private: { amount: 50, per: 'trajet', from: true }, group: { amount: 10, per: 'personne' } },
    },
    duration: "5 heures",
    distance: "40 km de Marrakech",
    description:
      "Le combo ultime dans le désert d'Agafay ! Commencez par une session de quad dynamique, puis profitez d'une paisible balade à dromadaire au coucher du soleil. Terminez par un dîner berbère sous les étoiles.",
    highlights: [
      "1h30 de quad sur les pistes du désert",
      "45 minutes de balade à dromadaire au coucher du soleil",
      "Dîner berbère traditionnel en campement de luxe",
      "Musique berbère autour du feu de camp",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Quad et dromadaire",
      "Équipement de sécurité",
      "Dîner berbère multi-plats",
    ],
    notIncluded: [
      "Boissons (hors eau et thé)",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  agafaylunch: {
    image: "images/agafay-lunch-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Quad-Or-Buggy-Tour-In-Agafay-Desert-With-Lunch-600x600.webp",
    title: "Balade à dromadaire et quad/buggy dans le désert d'Agafay avec déjeuner",
    tag: "7 Heures · Tous les jours · Expérience privée",
    pricing: {
      person: 35,
      transport: { type: 'options', private: { amount: 50, per: 'trajet', from: true }, group: { amount: 10, per: 'personne' } },
    },
    duration: "7 heures",
    distance: "40 km de Marrakech",
    description:
      "Une journée complète d'aventure dans le désert ! Choisissez entre quad ou buggy, profitez d'une balade à dromadaire et savourez un délicieux déjeuner berbère dans un camp de luxe.",
    highlights: [
      "Au choix : quad OU buggy",
      "Balade panoramique à dromadaire",
      "Délicieux déjeuner berbère en camp de luxe",
      "Temps libre de détente",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Quad OU buggy (au choix)",
      "Balade à dromadaire",
      "Déjeuner berbère",
    ],
    notIncluded: [
      "Boissons (hors eau)",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },

  balloon: {
    image: "images/hot-air-balloon-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Marrakech-Haff-Day-Hot-Air-Balloon-Flight-600x600.webp",
    title: "Vol en montgolfière d'une demi-journée à Marrakech",
    tag: "5 Heures · Tous les jours · Expérience privée",
    pricing: {
      person: 70,
      transport: { type: 'contact' },
    },
    duration: "5 heures (vol ~1h)",
    distance: "Prise en charge à votre hôtel/riad",
    description:
      "Envolez-vous au lever du soleil et contemplez silencieusement la ville rouge et les sommets enneigés de l'Atlas.",
    highlights: [
      "Vol en montgolfière au lever du soleil au-dessus de Marrakech",
      "Vues panoramiques sur les villages berbères et palmeraies",
      "Petit-déjeuner berbère traditionnel après l'atterrissage",
      "Certificat de vol souvenir",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad (tôt le matin)",
      "Vol d'1 heure en montgolfière",
      "Pilote professionnel",
      "Petit-déjeuner berbère",
    ],
    notIncluded: ["Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  horseback: {
    image: "images/horseback-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Half-Day-Horseback-Riding-Tour-In-Marrakech-600x600.webp",
    title: "Randonnée équestre d'une demi-journée à Marrakech",
    tag: "4 Heures · Tous les jours · Expérience privée",
    pricing: {
      person: 45,
      transport: { type: 'contact' },
    },
    duration: "4 heures",
    distance: "15 km du centre de Marrakech",
    description:
      "Galopez à travers la campagne marocaine à cheval pur-sang arabe, en découvrant palmeraies et fermes berbères.",
    highlights: [
      "Balade à cheval à travers les palmeraies",
      "Galop le long des canaux d'irrigation ancestraux",
      "Vues imprenables sur l'Atlas",
      "Adapté aux débutants et cavaliers confirmés",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Cheval bien dressé",
      "Casque et équipement",
      "Guide équestre professionnel",
    ],
    notIncluded: ["Boissons et en-cas", "Dépenses personnelles", "Pourboires (facultatifs)"],
  },

  parachute: {
    image: "images/parachute-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Free-Fall-Parachute-Jump-Over-Marrakech-Atlas-Mountains-600x600.webp",
    title: "Saut en parachute en chute libre au-dessus de l'Atlas",
    tag: "Demi-journée · Tous les jours · Expérience privée",
    pricing: {
      person: 65,
      transport: { type: 'contact' },
    },
    duration: "Demi-journée",
    distance: "Prise en charge à votre hôtel/riad",
    description:
      "Le summum de l'adrénaline ! Vivez un saut en tandem depuis 4 000 mètres d'altitude avec une vue imprenable sur l'Atlas et Marrakech.",
    highlights: [
      "Saut en tandem à 4 000 mètres d'altitude",
      "60 secondes de chute libre",
      "Vues panoramiques de l'Atlas et de Marrakech",
      "Instructeur certifié professionnel",
    ],
    includes: [
      "Prise en charge et retour à l'hôtel/riad",
      "Saut en tandem avec instructeur",
      "Équipement complet",
      "Certificat de saut",
    ],
    notIncluded: [
      "Forfait vidéo et photos (en option, ~50$)",
      "Dépenses personnelles",
      "Pourboires (facultatifs)",
    ],
  },
};

window.destData = destData;