// ============================================
// FUNNY EXCURSIONS — Destination Modal Data
// ============================================
// Images now use local paths (images/ folder). If an image fails to load,
// it falls back to the WordPress CDN URL.

const WP_BASE = "https://funny-excursions.com/wp-content/uploads";

const destData = {
  // ═══════════════════════════════════════════
  // DAY TRIPS / EXCURSIONS (excursions.html)
  // ═══════════════════════════════════════════

  essaouira: {
    image: "images/essaouira-800x768.webp",
    wpFallback: WP_BASE + "/2017/01/Full-Day-Trip-From-Marrakech-To-Essaouira-800x768.webp",
    title: "Full Day Trip To Essaouira Mogador",
    tag: "1 Day · Every day · Private Tour",
    price: "$59",
    oldPrice: "$69",
    duration: "8–9 hours",
    distance: "175 km from Marrakech",
    description:
      "Escape the heat of Marrakech for the cool Atlantic breeze of Essaouira. This laid-back coastal town — once known as Mogador — blends Portuguese, French, and Berber architecture into one of Morocco most charming destinations. Stroll the blue-shuttered streets, watch fishermen haul in the daily catch, and breathe in the fresh ocean air.",
    highlights: [
      "Walk the UNESCO-listed medina walls & ramparts",
      "Explore the fishing harbor & enjoy fresh seafood lunch",
      "Visit the historic Skala de la Ville with ocean views",
      "Free time to shop in the artisan souks",
      "Drive through argan tree forests with goat sightings",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Hotel/riad pickup & drop-off in Marrakech",
      "Free time to explore at your own pace",
    ],
    notIncluded: [
      "Lunch & drinks",
      "Personal expenses & souvenirs",
      "Tips (optional)",
    ],
  },

  ourika: {
    image: "images/ourika-valley-800x768.webp",
    wpFallback: WP_BASE + "/2019/07/Full-Day-Trip-From-Marrakech-To-Ourika-Valley-800x768.webp",
    title: "Full Day Trip To Ourika Valley Waterfalls",
    tag: "1 Day · Every day · Private Tour",
    price: "$40",
    oldPrice: "$50",
    duration: "7–8 hours",
    distance: "65 km from Marrakech",
    description:
      "Just an hour from Marrakech, the Ourika Valley offers a refreshing mountain escape. Trek to the Setti Fatma waterfalls, visit a traditional Berber house, and enjoy lunch with panoramic views of the Atlas Mountains. Perfect for nature lovers seeking greenery and fresh air.",
    highlights: [
      "Trek to the stunning Setti Fatma waterfalls",
      "Visit an authentic Berber family home",
      "Lunch with panoramic Atlas Mountain views",
      "Walk through lush green valleys & terraced fields",
      "Cross traditional stone bridges over the river",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Guided trek to the waterfalls",
    ],
    notIncluded: ["Lunch & drinks", "Personal expenses", "Tips (optional)"],
  },

  troisvallees: {
    image: "images/3-valleys-800x768.jpg",
    wpFallback: WP_BASE + "/2019/07/asnii-Copier-800x768.jpg",
    title: "Full Day Trip To 3 Valleys & Berber Villages",
    tag: "1 Day · Every day · Private Tour",
    price: "$45",
    oldPrice: "$55",
    duration: "8 hours",
    distance: "80 km from Marrakech",
    description:
      "Journey deep into the Atlas Mountains through three spectacular valleys — Asni, Imlil, and Ouirgane. Discover authentic Berber villages perched on hillsides, meet local artisans, and enjoy breathtaking mountain panoramas at every turn.",
    highlights: [
      "Visit 3 distinct valleys: Asni, Imlil & Ouirgane",
      "Explore traditional Berber villages & meet locals",
      "Spectacular panoramic views of the High Atlas",
      "Walk through walnut groves & terraced fields",
      "Optional short mule ride in Imlil",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Guided village walks",
    ],
    notIncluded: [
      "Lunch & drinks",
      "Mule ride (optional, ~$10)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  imlil: {
    image: "images/imlil-800x768.jpg",
    wpFallback: WP_BASE + "/2019/07/04-Copier-800x768.jpg",
    title: "Full Day Trip To Imlil Valley & Toubkal Kasbah",
    tag: "1 Day · Every day · Private Tour",
    price: "$50",
    oldPrice: "$60",
    duration: "8 hours",
    distance: "90 km from Marrakech",
    description:
      "Imlil is the gateway to Mount Toubkal, North Africas highest peak. This day trip takes you through dramatic mountain scenery to the village of Imlil, where you can visit the historic Toubkal Kasbah and enjoy a traditional Berber lunch with stunning summit views.",
    highlights: [
      "Gateway village to Mount Toubkal (4,167m)",
      "Visit the historic Toubkal Kasbah",
      "Traditional Berber lunch with mountain views",
      "Walk through walnut & cherry orchards",
      "Meet local mountain guides & muleteers",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Guided walk in Imlil village",
    ],
    notIncluded: ["Lunch & drinks", "Personal expenses", "Tips (optional)"],
  },

  aitbenhaddou: {
    image: "images/ait-ben-haddou-800x768.jpg",
    wpFallback: WP_BASE + "/2019/08/kasbah-800x768.jpg",
    title: "Full Day Trip To Ait Ben Haddou Kasbah",
    tag: "1 Day · Every day · Private Tour",
    price: "$60",
    oldPrice: "$74",
    duration: "10–11 hours",
    distance: "190 km from Marrakech",
    description:
      "Cross the dramatic Tizi nTichka mountain pass to reach Ait Ben Haddou, Moroccos most famous kasbah and a UNESCO World Heritage site. This ancient fortified village has starred in countless films including Gladiator, Game of Thrones, and Lawrence of Arabia.",
    highlights: [
      "Cross Tizi nTichka pass (2,260m) in the High Atlas",
      "Explore Ait Ben Haddou UNESCO kasbah on foot",
      "Walk across the ancient stone bridge",
      "Visit a traditional argan oil cooperative",
      "Panoramic views of the Ounila Valley",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Guided walk through the kasbah",
    ],
    notIncluded: [
      "Lunch & drinks",
      "Entrance fees (if any)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  ouzoud: {
    image: "images/ouzoud-800x768.jpg",
    wpFallback: WP_BASE + "/2019/08/Ouzoud-Waterfalls-region-1024x768-800x768.jpg",
    title: "Full Day Trip To Ouzoud Waterfalls",
    tag: "1 Day · Every day · Private Tour",
    price: "$65",
    oldPrice: "$75",
    duration: "9–10 hours",
    distance: "160 km from Marrakech",
    description:
      "The Ouzoud Waterfalls are Moroccos highest and most spectacular cascades, plunging 110 meters into the El-Abid River gorge. Walk down winding paths to the base of the falls, spot Barbary macaques in the wild, and enjoy a riverside lunch surrounded by olive groves.",
    highlights: [
      "Moroccos highest waterfalls — 110m drop",
      "Walk to the base of the falls via scenic trails",
      "Spot wild Barbary macaques (monkeys)",
      "Lunch at a riverside restaurant with falls view",
      "Walk through ancient olive groves",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Guided walk to the waterfalls",
    ],
    notIncluded: [
      "Lunch & drinks",
      "Boat ride at base of falls (optional, ~$5)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  agadir: {
    image: "images/agadir-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Full-1-Day-Trip-From-Marrakech-To-Agadir-City-800x768.webp",
    title: "Full Day Trip To Agadir City",
    tag: "1 Day · Every day · Private Tour",
    price: "$75",
    oldPrice: "$85",
    duration: "10–11 hours",
    distance: "250 km from Marrakech",
    description:
      "Discover Agadir, Moroccos premier beach resort city. Rebuilt after the 1960 earthquake, Agadir offers a modern marina, a vast sandy beach, the historic Kasbah with panoramic views, and a bustling souk. Perfect for those wanting a relaxed coastal day with a mix of beach and culture.",
    highlights: [
      "Relax on Agadirs 10km sandy beach",
      "Visit the historic Agadir Kasbah for city views",
      "Explore the vibrant Souk El Had market",
      "Stroll along the modern marina & promenade",
      "See the Argan House museum (optional)",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Free time to explore the beach & souk",
    ],
    notIncluded: ["Lunch & drinks", "Personal expenses", "Tips (optional)"],
  },

  safran: {
    image: "images/safran-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Day-Trip-From-Marrakech-To-Safran-Paradise-Anima-Garden-800x768.webp",
    title: "Safran Paradise & Anima Garden",
    tag: "1 Day · Every day · Private Tour",
    price: "$40",
    oldPrice: "$50",
    duration: "6–7 hours",
    distance: "35 km from Marrakech",
    description:
      "A peaceful day surrounded by nature and art. Visit the stunning Anima Garden, designed by artist André Heller, featuring exotic plants, sculptures, and water features. Then explore Safran Paradise to learn about saffron cultivation and enjoy a tasting of this precious spice.",
    highlights: [
      "Explore Anima Garden — an artistic botanical paradise",
      "See exotic plants, sculptures & water installations",
      "Learn about saffron cultivation at Safran Paradise",
      "Taste authentic Moroccan saffron tea",
      "Stroll through aromatic herb gardens",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Garden entrance fees",
    ],
    notIncluded: [
      "Lunch & drinks",
      "Saffron purchases",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  agafay: {
    image: "images/agafay-800x768.webp",
    wpFallback: WP_BASE + "/2019/08/Full-Day-Trip-Activities-From-Marrakech-To-Agafay-800x768.webp",
    title: "Agafay Desert Activities",
    tag: "1 Day · Every day · Private Tour",
    price: "$90",
    oldPrice: "$105",
    duration: "6–7 hours",
    distance: "40 km from Marrakech",
    description:
      "Experience the magic of the Agafay Desert, a stunning stone desert just outside Marrakech. This adventure-packed day includes camel riding, quad biking, a traditional Berber lunch in a luxury camp, and breathtaking views of the Atlas Mountains as your backdrop.",
    highlights: [
      "Camel ride through the Agafay stone desert",
      "Thrilling quad biking session on desert trails",
      "Traditional Berber lunch in a luxury desert camp",
      "Panoramic Atlas Mountain views",
      "Sunset over the desert dunes",
    ],
    includes: [
      "Private air-conditioned vehicle",
      "English-speaking driver/guide",
      "Hotel/riad pickup & drop-off",
      "Camel ride (45 min)",
      "Quad biking (1 hour)",
      "Berber lunch in desert camp",
    ],
    notIncluded: [
      "Drinks during lunch",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  // ═══════════════════════════════════════════
  // DESERT TOURS (desert-tours.html)
  // ═══════════════════════════════════════════

  ouarzazate2: {
    image: "images/ouarzazate-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/2-Days-Tour-From-Marrakech-To-Ouarzazate-Skoura-Oasis-1-600x768.webp",
    title: "2 Days · Ouarzazate & Skoura Oasis",
    tag: "2 Days · 1 Night · Every day · Private Tour",
    price: "$160",
    oldPrice: "$169",
    duration: "2 Days / 1 Night",
    distance: "200 km from Marrakech",
    description:
      'Journey through the High Atlas to the "Door of the Desert." Visit the famous Ait Ben Haddou kasbah, explore the film studios of Ouarzazate, and spend the night in the lush Skoura palm oasis surrounded by ancient kasbahs and thousands of palm trees.',
    highlights: [
      "Cross Tizi nTichka mountain pass (2,260m)",
      "Explore Ait Ben Haddou UNESCO kasbah",
      "Visit Ouarzazate film studios",
      "Overnight in Skoura palm oasis",
      "Walk through the Valley of a Thousand Kasbahs",
    ],
    includes: [
      "Private 4x4 vehicle with driver-guide",
      "1 night accommodation in Skoura (hotel/riad)",
      "Dinner & breakfast at accommodation",
      "Hotel/riad pickup & drop-off in Marrakech",
    ],
    notIncluded: [
      "Lunches (day 1 & day 2)",
      "Drinks",
      "Entrance fees to studios & kasbahs",
      "Tips (optional)",
    ],
  },

  zagora2: {
    image: "images/zagora-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/2-Days-Tour-From-Marrakech-To-Zagora-Desert-600x768.webp",
    title: "2 Days · Zagora Desert & Kasbahs",
    tag: "2 Days · 1 Night · Every day · Private Tour",
    price: "$50",
    oldPrice: "$80",
    duration: "2 Days / 1 Night",
    distance: "360 km from Marrakech",
    description:
      "A perfect introduction to the Sahara. Cross the Atlas Mountains, visit Ait Ben Haddou, and continue to Zagora for an overnight camel trek into the desert. Sleep in a traditional Berber tent under a blanket of stars and wake to a spectacular sunrise.",
    highlights: [
      "Cross the High Atlas via Tizi nTichka",
      "Visit Ait Ben Haddou kasbah",
      "Drive through the Draa Valley palm groves",
      "Camel trek into Zagora desert at sunset",
      "Overnight in a Berber desert camp",
      "Sunrise over the desert dunes",
    ],
    includes: [
      "Private 4x4 vehicle with driver-guide",
      "1 night in Berber desert camp (Zagora)",
      "Camel trek (1 hour each way)",
      "Dinner & breakfast at the camp",
      "Hotel/riad pickup & drop-off in Marrakech",
    ],
    notIncluded: [
      "Lunches (day 1 & day 2)",
      "Drinks",
      "Entrance fees to monuments",
      "Tips (optional)",
    ],
  },

  merzouga3: {
    image: "images/merzouga-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/3-Days-Morocco-Tour-From-Marrakech-To-Merzouga-Desert-1-600x768.webp",
    title: "3 Days · Merzouga Desert",
    tag: "3 Days · 2 Nights · Every day · Private Tour",
    price: "$67",
    oldPrice: "$100",
    duration: "3 Days / 2 Nights",
    distance: "560 km from Marrakech",
    description:
      "The ultimate Sahara experience. Over three days youll cross mountain passes, visit ancient kasbahs, and ride a camel into the golden dunes of Erg Chebbi. Sleep under a million stars in a luxury Berber camp and wake to the most spectacular sunrise of your life.",
    highlights: [
      "Cross Tizi nTichka pass (2,260m)",
      "Visit Ait Ben Haddou UNESCO kasbah",
      "Explore Todra Gorge canyon walls",
      "Sunset camel trek into Erg Chebbi dunes",
      "Overnight in a luxury Berber desert camp",
      "Sunrise over the Sahara from the dunes",
      "Drive through Dades Valley",
    ],
    includes: [
      "Private 4x4 vehicle with driver-guide",
      "2 nights accommodation (1 hotel + 1 desert camp)",
      "Camel trek (1 hour each way)",
      "Dinner & breakfast at the camp",
      "Hotel/riad pickup & drop-off in Marrakech",
    ],
    notIncluded: [
      "Lunches (days 1, 2 & 3)",
      "Drinks",
      "Entrance fees to monuments",
      "Tips (optional)",
    ],
  },

  fes4: {
    image: "images/fes-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/4-Days-Tour-From-Marrakech-To-Fes-600x768.webp",
    title: "4 Days · Fes Via Merzouga Desert",
    tag: "4 Days · 3 Nights · Every day · Private Tour",
    price: "$87",
    oldPrice: "$110",
    duration: "4 Days / 3 Nights",
    distance: "Marrakech → Fes (one-way tour)",
    description:
      "An epic journey from Marrakech to Fes through the Sahara. Cross the Atlas, sleep in the desert, explore ancient kasbahs, visit the Barbary macaques of the Middle Atlas cedar forests, and finish in the imperial city of Fes — Moroccos cultural capital.",
    highlights: [
      "Cross Tizi nTichka & visit Ait Ben Haddou",
      "Sleep in Erg Chebbi desert camp (Merzouga)",
      "Explore Todra Gorge & Dades Valley",
      "Visit the Barbary macaques in Azrou cedar forest",
      "Arrive in Fes — Moroccos oldest imperial city",
      "Panoramic drive through the Ziz Valley",
    ],
    includes: [
      "Private 4x4 vehicle with driver-guide",
      "3 nights accommodation (2 hotels + 1 desert camp)",
      "Camel trek in Merzouga (1 hour each way)",
      "Dinners & breakfasts as per itinerary",
      "Hotel pickup in Marrakech & drop-off in Fes",
    ],
    notIncluded: [
      "Lunches (all days)",
      "Drinks",
      "Entrance fees to monuments",
      "Tips (optional)",
    ],
  },

  chegaga5: {
    image: "images/chegaga-600x768.webp",
    wpFallback: WP_BASE + "/2019/08/5-Days-Tour-From-Marrakech-To-Zagora-Erg-Chegaga-Desert-600x768.webp",
    title: "5 Days · Zagora Erg Chegaga Desert",
    tag: "5 Days · 4 Nights · Every day · Private Tour",
    price: "$550",
    oldPrice: "$620",
    duration: "5 Days / 4 Nights",
    distance: "Marrakech → Erg Chegaga → Marrakech",
    description:
      "The most immersive Sahara adventure. Venture deep into the wild Erg Chegaga dunes — larger and more remote than Merzouga. Cross dry lake beds, visit nomad camps, sleep under the stars in a luxury camp, and experience the true silence of the desert.",
    highlights: [
      "Cross Tizi nTichka & visit Ait Ben Haddou",
      "Explore the Draa Valley — Moroccos longest river valley",
      "Venture into wild Erg Chegaga dunes (300m high)",
      "Visit a nomad family camp in the desert",
      "Sleep in a luxury desert camp with private tents",
      "Sunrise & sunset over the vast dune sea",
      "Drive across the dry Iriki lake bed",
    ],
    includes: [
      "Private 4x4 vehicle with driver-guide",
      "4 nights accommodation (2 hotels + 2 desert camps)",
      "Camel trek in Erg Chegaga",
      "All dinners & breakfasts as per itinerary",
      "Hotel/riad pickup & drop-off in Marrakech",
    ],
    notIncluded: [
      "Lunches (all days)",
      "Drinks",
      "Entrance fees to monuments",
      "Tips (optional)",
    ],
  },

  // ═══════════════════════════════════════════
  // ACTIVITIES — CITY (activities.html)
  // ═══════════════════════════════════════════

  citytour: {
    image: "images/city-sightseeing-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/City-Sightseeing-Marrakech-Horse-drawn-carriages-on-the-street-jemaa-el-fna_11zon-700x500.webp",
    title: "Full Day Guided City Sightseeing Tour With Gardens",
    tag: "7 Hours · Every day · Private Tour",
    price: "$90",
    oldPrice: null,
    duration: "7 hours",
    distance: "Marrakech city center",
    description:
      "Discover the best of Marrakech in one day. Your expert local guide will lead you through the UNESCO-listed medina, the vibrant Jemaa el-Fna square, the stunning Majorelle Garden, the serene Menara Garden, and the opulent Bahia Palace. A perfect introduction to the Red City.",
    highlights: [
      "Guided walk through the UNESCO medina & souks",
      "Visit the iconic Jemaa el-Fna square",
      "Explore the stunning Majorelle Garden (Yves Saint Laurent)",
      "Admire the opulent Bahia Palace",
      "Relax at the historic Menara Garden",
      "See the Koutoubia Mosque (exterior)",
    ],
    includes: [
      "Professional English-speaking local guide",
      "Hotel/riad pickup & drop-off",
      "Entrance fees to Majorelle Garden & Bahia Palace",
    ],
    notIncluded: [
      "Lunch & drinks",
      "Personal expenses & souvenirs",
      "Tips (optional)",
    ],
  },

  historictour: {
    image: "images/historic-tour-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/Metal-Souk-Addadine-Medina-Marrakech-700x500.webp",
    title: "Marrakech Guided Historical Half Day City Tour",
    tag: "4 Hours · Every day · Private Tour",
    price: "$90",
    oldPrice: null,
    duration: "4 hours",
    distance: "Marrakech city center",
    description:
      "A focused half-day tour of Marrakechs most important historical sites. Visit the 19th-century Bahia Palace, the ancient Saadian Tombs, the Koutoubia Mosque, and wander through the labyrinthine medina souks with your knowledgeable local guide.",
    highlights: [
      "Visit the stunning Bahia Palace",
      "Explore the ancient Saadian Tombs",
      "Admire the Koutoubia Mosque (exterior)",
      "Walk through the historic medina souks",
      "Learn about Marrakechs 1,000-year history",
    ],
    includes: [
      "Professional English-speaking local guide",
      "Hotel/riad pickup & drop-off",
      "Entrance fees to Bahia Palace & Saadian Tombs",
    ],
    notIncluded: ["Lunch & drinks", "Personal expenses", "Tips (optional)"],
  },

  biking: {
    image: "images/biking-tour-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/biking-tour-in-marrakech-with-funny-excursions-700x500.webp",
    title: "Explore Marrakech Highlights By Guided Biking Tour",
    tag: "3 Hours · Every day · Private Tour",
    price: "$40",
    oldPrice: null,
    duration: "3 hours",
    distance: "Marrakech city & surroundings",
    description:
      "See Marrakech from a different perspective — on two wheels! This guided bike tour takes you through the medinas narrow alleys, along the ancient city walls, through the lush palm groves, and past hidden gardens that most tourists never see.",
    highlights: [
      "Bike through the medinas narrow alleys",
      "Ride along the ancient 12th-century city walls",
      "Explore the lush Marrakech palm groves",
      "Visit hidden gardens & secret courtyards",
      "Stop for fresh orange juice in a local café",
    ],
    includes: [
      "Quality city bike & helmet",
      "Professional English-speaking guide",
      "Hotel/riad pickup & drop-off",
      "Bottle of water",
    ],
    notIncluded: ["Snacks & drinks", "Personal expenses", "Tips (optional)"],
  },

  fantasia: {
    image: "images/fantasia-700x500.webp",
    wpFallback: WP_BASE + "/2019/08/Dinner-Show-Fantasia-At-Chez-Ali-Restaurant-Marrakech-700x500.webp",
    title: "Dinner Show Fantasia At Chez Ali Restaurant",
    tag: "4 Hours · Every day · Evening Experience",
    price: "$60",
    oldPrice: null,
    duration: "4 hours (evening)",
    distance: "Marrakech outskirts",
    description:
      "An unforgettable evening of Moroccan culture and entertainment. Enjoy a traditional Moroccan feast under a Berber tent while watching the spectacular Fantasia show — featuring horseback riders, belly dancers, fire performers, and traditional musicians in a grand equestrian display.",
    highlights: [
      "Traditional Moroccan feast (tagine, couscous, pastries)",
      "Spectacular Fantasia equestrian show",
      "Belly dancing & fire performances",
      "Traditional Gnawa & Berber music",
      "Atmospheric setting in a Berber-style camp",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Full Moroccan dinner (multiple courses)",
      "All entertainment shows",
      "Mint tea & Moroccan pastries",
    ],
    notIncluded: [
      "Alcoholic drinks (available for purchase)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  // ═══════════════════════════════════════════
  // ACTIVITIES — OUTDOORS (activities.html)
  // ═══════════════════════════════════════════

  camelride: {
    image: "images/camel-ride-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Sunset-Camel-Ride-Tour-In-Marrakech-Palm-600x600.webp",
    title: "Sunset Camel Ride Tour In Marrakech Palm Groves",
    tag: "3 Hours · Every day · Private Experience",
    price: "$58",
    oldPrice: null,
    duration: "3 hours",
    distance: "15 km from Marrakech center",
    description:
      "Ride a camel through the serene palm groves of Marrakech as the sun sets behind the Atlas Mountains. Dressed in traditional blue Tuareg robes, youll experience an authentic camel trek followed by mint tea and Moroccan pastries in a Berber tent.",
    highlights: [
      "1-hour camel ride through palm groves",
      "Spectacular sunset over the Atlas Mountains",
      "Dress in traditional Tuareg robes for photos",
      "Mint tea & Moroccan pastries in a Berber tent",
      "Panoramic views of the Palmeraie",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Camel & experienced handler",
      "Traditional Tuareg robes for the ride",
      "Mint tea & pastries",
    ],
    notIncluded: ["Personal expenses", "Tips (optional)"],
  },

  quad: {
    image: "images/quad-biking-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Half-Day-Quad-Biking-Tour-At-Marrakech-Palm-600x600.webp",
    title: "Half-Day Quad Biking Tour At Marrakech Palm Grove",
    tag: "3 Hours · Every day · Private Experience",
    price: "$70",
    oldPrice: null,
    duration: "3 hours",
    distance: "15 km from Marrakech center",
    description:
      "Get your adrenaline pumping with a thrilling quad bike adventure through the Marrakech palm groves. Race across desert trails, splash through dry riverbeds, and discover hidden Berber villages while enjoying stunning views of the Atlas Mountains.",
    highlights: [
      "2-hour quad biking on desert trails",
      "Drive through palm groves & dry riverbeds",
      "Visit a hidden Berber village",
      "Stunning Atlas Mountain backdrop",
      "Safety briefing & all equipment provided",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Quad bike (automatic, easy to drive)",
      "Helmet, goggles & gloves",
      "Professional guide",
      "Safety briefing",
    ],
    notIncluded: ["Drinks & snacks", "Personal expenses", "Tips (optional)"],
  },

  buggy: {
    image: "images/buggy-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Exhilarating-Outdoor-Excursion-Half-day-Adventure-Buggy-Tour-in-Marrakeach-600x600.webp",
    title: "Half-Day Adventure Buggy Tour In Marrakech Outdoor",
    tag: "3 Hours · Every day · Private Experience",
    price: "$150",
    oldPrice: null,
    duration: "3 hours",
    distance: "20 km from Marrakech center",
    description:
      "Take the wheel of a powerful 4x4 buggy and conquer the rugged terrain around Marrakech. This off-road adventure takes you through palm groves, rocky desert trails, and traditional Berber villages with the Atlas Mountains as your constant companion.",
    highlights: [
      "Drive a powerful 4x4 dune buggy",
      "Off-road through palm groves & rocky trails",
      "Visit authentic Berber villages",
      "Stunning Atlas Mountain views throughout",
      "Adrenaline-packed adventure for all skill levels",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "4x4 dune buggy (2-seater)",
      "Helmet, goggles & gloves",
      "Professional guide",
      "Safety briefing & instruction",
    ],
    notIncluded: ["Drinks & snacks", "Personal expenses", "Tips (optional)"],
  },

  agafaycombo: {
    image: "images/agafay-combo-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Sunset-Camel-Ride-With-Dinner-At-Agafay-Desert-600x600.webp",
    title: "Quad Biking & Sunset Camel Ride With Dinner At Agafay Desert",
    tag: "5 Hours · Every day · Private Experience",
    price: "$96",
    oldPrice: null,
    duration: "5 hours",
    distance: "40 km from Marrakech",
    description:
      "The ultimate Agafay Desert combo! Start with an adrenaline-fueled quad bike session across the stone desert, then switch gears for a peaceful sunset camel ride. Finish with a traditional Berber dinner under the stars in a luxury desert camp with Atlas Mountain views.",
    highlights: [
      "1.5-hour quad biking on desert trails",
      "45-minute sunset camel ride",
      "Traditional Berber dinner in luxury camp",
      "Live Berber music around the campfire",
      "Stargazing in the desert silence",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Quad bike & camel ride",
      "All safety equipment",
      "Berber dinner with multiple courses",
      "Professional guides",
    ],
    notIncluded: [
      "Drinks (other than water & mint tea)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  agafaylunch: {
    image: "images/agafay-lunch-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Quad-Or-Buggy-Tour-In-Agafay-Desert-With-Lunch-600x600.webp",
    title: "Camel Ride & Quad Or Buggy Tour In Agafay Desert With Lunch",
    tag: "7 Hours · Every day · Private Experience",
    price: "$90",
    oldPrice: null,
    duration: "7 hours",
    distance: "40 km from Marrakech",
    description:
      "A full day of desert adventure! Choose between quad biking or buggy driving, enjoy a scenic camel ride through the Agafay stone desert, and savor a delicious Berber lunch in a luxury camp. The perfect combination of adventure, culture, and relaxation.",
    highlights: [
      "Choose: quad bike OR dune buggy",
      "Scenic camel ride through the desert",
      "Delicious Berber lunch in luxury camp",
      "Free time to relax & enjoy desert views",
      "Optional swimming pool at the camp",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Quad bike OR buggy (your choice)",
      "Camel ride",
      "Berber lunch",
      "All safety equipment & guides",
    ],
    notIncluded: [
      "Drinks (other than water)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },

  balloon: {
    image: "images/hot-air-balloon-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Marrakech-Haff-Day-Hot-Air-Balloon-Flight-600x600.webp",
    title: "Marrakech Half-Day Hot Air Balloon Flight",
    tag: "5 Hours · Every day · Private Experience",
    price: "$135",
    oldPrice: null,
    duration: "5 hours (flight ~1 hour)",
    distance: "Pickup from your hotel/riad",
    description:
      "Rise with the sun and float silently above the red city and the snow-capped Atlas Mountains. This once-in-a-lifetime experience offers breathtaking views of ancient kasbahs, palm oases, and Berber villages from 1,000 feet in the air.",
    highlights: [
      "Sunrise balloon flight over Marrakech & Atlas Mountains",
      "Panoramic views of Berber villages & palm groves",
      "Traditional Berber breakfast after landing",
      "Flight certificate souvenir",
      "4x4 transfer from Marrakech included",
    ],
    includes: [
      "Hotel/riad pickup & drop-off (early morning)",
      "1-hour hot air balloon flight",
      "Professional pilot (English/French)",
      "Traditional Berber breakfast",
      "Flight certificate",
    ],
    notIncluded: ["Personal expenses", "Tips (optional)"],
  },

  jetski: {
    image: "images/jetski-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Jet-Sking-In-Lalla-Takerkoust-Lake-Near-Marrakech-600x600.webp",
    title: "Jet Skiing In Lalla Takerkoust Lake Near Marrakech",
    tag: "3 Hours · Every day · Private Experience",
    price: "$50",
    oldPrice: null,
    duration: "3 hours",
    distance: "35 km from Marrakech",
    description:
      "Feel the rush of speed on the sparkling waters of Lalla Takerkoust Lake, nestled at the foot of the Atlas Mountains. This man-made reservoir offers the perfect setting for jet skiing with stunning mountain reflections and fresh mountain air.",
    highlights: [
      "Jet ski on Lalla Takerkoust Lake",
      "Stunning Atlas Mountain backdrop",
      "Crystal clear mountain water",
      "Safety briefing & life jacket provided",
      "Free time to swim & relax by the lake",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Jet ski rental (latest models)",
      "Life jacket & safety equipment",
      "Professional instructor",
      "Safety briefing",
    ],
    notIncluded: ["Drinks & snacks", "Personal expenses", "Tips (optional)"],
  },

  horseback: {
    image: "images/horseback-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Half-Day-Horseback-Riding-Tour-In-Marrakech-600x600.webp",
    title: "Half-Day Horseback Riding Tour In Marrakech Outdoor",
    tag: "4 Hours · Every day · Private Experience",
    price: "$50",
    oldPrice: null,
    duration: "4 hours",
    distance: "15 km from Marrakech center",
    description:
      "Gallop through the Marrakech countryside on a beautiful Arabian horse. This guided horseback riding tour takes you through palm groves, along ancient irrigation canals, and past traditional Berber farms with the Atlas Mountains framing every view.",
    highlights: [
      "Ride an Arabian horse through palm groves",
      "Gallop along ancient irrigation canals",
      "Pass traditional Berber farms & villages",
      "Stunning Atlas Mountain views",
      "Suitable for beginners & experienced riders",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Well-trained Arabian horse",
      "Helmet & riding equipment",
      "Professional riding guide",
      "Safety briefing",
    ],
    notIncluded: ["Drinks & snacks", "Personal expenses", "Tips (optional)"],
  },

  parachute: {
    image: "images/parachute-600x600.webp",
    wpFallback: WP_BASE + "/2019/08/Free-Fall-Parachute-Jump-Over-Marrakech-Atlas-Mountains-600x600.webp",
    title: "Free Fall Parachute Jump Over Marrakech Atlas Mountains",
    tag: "Half-Day · Every day · Private Experience",
    price: "$110",
    oldPrice: null,
    duration: "Half day (flight + jump)",
    distance: "Pickup from your hotel/riad",
    description:
      "The ultimate adrenaline rush! Experience a tandem parachute jump from 4,000 meters with breathtaking views of the Atlas Mountains, the Palmeraie, and the red city of Marrakech below. Freefall for 60 seconds before your instructor opens the parachute for a gentle landing.",
    highlights: [
      "Tandem jump from 4,000 meters altitude",
      "60 seconds of thrilling freefall",
      "Panoramic views of Atlas Mountains & Marrakech",
      "Professional certified instructor (tandem)",
      "Video & photos of your jump available",
    ],
    includes: [
      "Hotel/riad pickup & drop-off",
      "Tandem jump with certified instructor",
      "All parachute equipment",
      "Safety briefing & training",
      "Jump certificate",
    ],
    notIncluded: [
      "Video & photos package (optional, ~$50)",
      "Personal expenses",
      "Tips (optional)",
    ],
  },
};

// ============================================
// MODAL FUNCTIONS
// ============================================

function openDestModal(id) {
  const d = destData[id];
  if (!d) {
    console.warn("Destination not found:", id);
    return;
  }

  const body = document.getElementById("modalBody");
  if (!body) {
    console.error(
      "Modal body element not found. Make sure you added the modal HTML to your page.",
    );
    return;
  }

  const oldPriceHtml = d.oldPrice
    ? `<del style="color:#bbb;font-size:18px;font-weight:400;margin-right:8px;">${d.oldPrice}</del>`
    : "";

  // Use local image with WordPress fallback on error
  const imgHtml = `<img src="${d.image}" alt="${d.title}" onerror="this.onerror=null;this.src='${d.wpFallback || d.image}';" style="width:100%;height:280px;object-fit:cover;display:block;border-radius:28px 28px 0 0;">`;

  body.innerHTML = `
    ${imgHtml}
    <div class="modal-body" style="padding:32px;">
      <span class="modal-tag" style="font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:#8A79DF;font-weight:600;">${d.tag}</span>
      <h2 class="modal-title" style="font-family:'Volkhov',serif;font-size:28px;color:#14183E;margin:10px 0 16px;line-height:1.2;">${d.title}</h2>

      <div class="modal-meta" style="display:flex;gap:24px;flex-wrap:wrap;margin-bottom:20px;">
        <span style="display:flex;align-items:center;gap:6px;font-size:14px;color:#5E6282;font-weight:500;">⏱️ ${d.duration}</span>
        <span style="display:flex;align-items:center;gap:6px;font-size:14px;color:#5E6282;font-weight:500;">📍 ${d.distance}</span>
      </div>

      <p class="modal-desc" style="font-size:15px;line-height:1.7;color:#5E6282;margin-bottom:24px;">${d.description}</p>

      <div class="modal-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px;">
        <div>
          <h4 style="font-size:14px;color:#14183E;margin-bottom:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">✨ Highlights</h4>
          <ul style="list-style:none;padding:0;margin:0;">
            ${d.highlights.map((h) => `<li style="font-size:13px;color:#5E6282;margin-bottom:6px;padding-left:16px;position:relative;"><span style="position:absolute;left:0;color:#F1A501;">★</span>${h}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4 style="font-size:14px;color:#14183E;margin-bottom:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">✅ What's Included</h4>
          <ul style="list-style:none;padding:0;margin:0;">
            ${d.includes.map((i) => `<li style="font-size:13px;color:#5E6282;margin-bottom:6px;padding-left:16px;position:relative;"><span style="position:absolute;left:0;color:#22c55e;">✓</span>${i}</li>`).join("")}
          </ul>
          <h4 style="font-size:14px;color:#14183E;margin:14px 0 10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">❌ Not Included</h4>
          <ul style="list-style:none;padding:0;margin:0;">
            ${d.notIncluded.map((n) => `<li style="font-size:13px;color:#84829A;margin-bottom:6px;padding-left:16px;position:relative;"><span style="position:absolute;left:0;color:#ef4444;">−</span>${n}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="modal-price-box" style="display:flex;align-items:center;justify-content:space-between;padding:20px 24px;background:linear-gradient(135deg,#FFF1DA 0%,#fff 100%);border-radius:16px;border:1px solid #ECEAF6;">
        <div>
          <span style="font-size:13px;color:#84829A;">Price per person</span>
          <div style="font-size:28px;font-weight:700;color:#E11A22;font-family:'Volkhov',serif;">${oldPriceHtml}${d.price}</div>
        </div>
        <a href="contact.html" class="btn btn-purple" style="background:linear-gradient(180deg,#7C6EF0,#6246E5);color:#fff;padding:14px 32px;border-radius:10px;font-weight:600;font-size:15px;text-decoration:none;box-shadow:0 10px 30px rgba(98,70,229,.3);transition:transform .2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">Book Now →</a>
      </div>
    </div>
  `;

  const overlay = document.getElementById("destModal");
  if (overlay) {
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeDestModal(e) {
  if (e.target.id === "destModal") {
    closeDestModalDirect();
  }
}

function closeDestModalDirect() {
  const overlay = document.getElementById("destModal");
  if (overlay) {
    overlay.classList.remove("active");
  }
  document.body.style.overflow = "";
}

// Close on Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeDestModalDirect();
});
