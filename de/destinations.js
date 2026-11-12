// ============================================
// FUNNY EXCURSIONS — Destinationsdaten (Deutsche Version)
// ============================================

const WP_BASE = "https://funny-excursions.com/wp-content/uploads";

const destData = {
  "essaouira": {
    "image": "images/essaouira-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2017/01/Full-Day-Trip-From-Marrakech-To-Essaouira-800x768.webp",
    "title": "Tagestour nach Essaouira (Mogador)",
    "tag": "1 Tag · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 60,
        "per": "trip"
      },
      "group": {
        "amount": 15,
        "per": "person"
      }
    },
    "duration": "8–9 Stunden",
    "distance": "175 km ab Marrakesch",
    "description": "Entfliehen Sie der Hitze von Marrakesch und genießen Sie die frische Atlantikbrise in Essaouira. Diese charmante Küstenstadt – früher bekannt als Mogador – verbindet portugiesische, französische und berberische Architektur zu einem der reizvollsten Ziele Marokkos. Schlendern Sie durch die blau-weißen Gassen der UNESCO-geschützten Medina, beobachten Sie das bunte Treiben der Fischer im Hafen und genießen Sie die klare Meeresluft.",
    "highlights": [
      "Spaziergang entlang der historischen Festungsmauern und der UNESCO-Medina",
      "Erkundung des lebendigen Fischerhafens mit fangfrischem Fischessen",
      "Besuch der historischen Festung Skala de la Ville mit weitem Meerblick",
      "Freie Zeit zum Stöbern in den traditionellen Kunsthandwerker-Souks",
      "Fahrt durch die berühmten Arganbaum-Wälder mit kletternden Ziegen"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Professioneller, mehrsprachiger Fahrer-Guide",
      "Abholung und Rücktransfer zu Ihrem Hotel/Riad in Marrakesch",
      "Freizeit zur Erkundung im eigenen Tempo"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Persönliche Ausgaben und Souvenirs",
      "Trinkgelder (freiwillig)"
    ]
  },
  "ourika": {
    "image": "images/ourika-valley-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/07/Full-Day-Trip-From-Marrakech-To-Ourika-Valley-800x768.webp",
    "title": "Tagestour ins Ourika-Tal und zu den Wasserfällen",
    "tag": "1 Tag · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 40,
        "per": "trip"
      },
      "group": {
        "amount": 12,
        "per": "person"
      }
    },
    "duration": "7–8 Stunden",
    "distance": "65 km ab Marrakesch",
    "description": "Nur eine Autostunde von Marrakesch entfernt bietet das Ourika-Tal eine erfrischende Auszeit in der Natur. Wandern Sie zu den Wasserfällen von Setti Fatma, besichtigen Sie ein traditionelles Berberhaus und genießen Sie ein köstliches landestypisches Mittagessen direkt am Gebirgsfluss mit Blick auf die Gipfel des Hohen Atlas.",
    "highlights": [
      "Wanderung zu den malerischen Wasserfällen von Setti Fatma",
      "Besuch eines authentischen traditionellen Berber-Hauses",
      "Mittagessen direkt am Flussufer mit Blick auf das Atlasgebirge",
      "Spaziergang durch grüne Obstgärten und Terrassenfelder",
      "Überquerung traditioneller Holz- und Hängebrücken"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Geführte Wanderung zu den Wasserfällen"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Persönliche Ausgaben",
      "Trinkgelder (freiwillig)"
    ]
  },
  "troisvallees": {
    "image": "images/3-valleys-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/07/asnii-Copier-800x768.jpg",
    "title": "Tagestour zu den 3 Tälern und Berberdörfern",
    "tag": "1 Tag · Täglich · Privattour",
    "pricing": {
      "private": {
        "amount": 45,
        "per": "trip"
      },
      "group": null
    },
    "duration": "8 Stunden",
    "distance": "80 km ab Marrakesch",
    "description": "Reisen Sie ins Herz des Hohen Atlas durch drei spektakuläre Gebirgstäler: Asni, Imlil und Ouirgane. Entdecken Sie authentische, an steilen Hängen thronende Berberdörfer, lernen Sie einheimische Kunsthandwerker kennen und genießen Sie atemberaubende Gebirgspanoramen.",
    "highlights": [
      "Besuch von drei abwechslungsreichen Tälern: Asni, Imlil und Ouirgane",
      "Erkundung traditioneller Berberdörfer und Begegnung mit Einheimischen",
      "Spektakuläre Panoramablicke auf den Hohen Atlas",
      "Spaziergang durch Rosengärten und Walnussbaumhaine",
      "Optionale kurze Maultierwanderung in Imlil"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Geführte Spaziergänge in den Dörfern"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Maultierritt (optional, ca. 10 $)",
      "Persönliche Ausgaben",
      "Trinkgelder (freiwillig)"
    ]
  },
  "imlil": {
    "image": "images/imlil-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/07/04-Copier-800x768.jpg",
    "title": "Tagestour ins Imlil-Tal und Kasbah du Toubkal",
    "tag": "1 Tag · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 40,
        "per": "trip"
      },
      "group": {
        "amount": 12,
        "per": "person"
      }
    },
    "duration": "8 Stunden",
    "distance": "90 km ab Marrakesch",
    "description": "Imlil ist das Tor zum Berg Toubkal, dem höchsten Gipfel Nordafrikas. Dieser Ausflug führt Sie durch spektakuläre Gebirgslandschaften bis zum Bergdorf Imlil, wo Sie die historische Kasbah besichtigen und ein traditionelles Berber-Mittagessen mit Blick auf die schneebedeckten Gipfel genießen können.",
    "highlights": [
      "Besuch des Bergdorfs Imlil am Fuße des Djebel Toubkal",
      "Wanderung oder Maultierritt zur berühmten Kasbah du Toubkal",
      "Traditionelles Berber-Mittagessen mit Blick auf das Tal",
      "Erkundung des Dorfes Aroumd und der umliegenden Obstgärten",
      "Fahrt über atemberaubende Bergpässe des Hohen Atlas"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Geführte Bergwanderung"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Maultierritt (optional)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "aitbenhaddou": {
    "image": "images/ait-ben-haddou-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/kasbah-800x768.jpg",
    "title": "Tagestour zur Kasbah Aït Ben Haddou & Telouet",
    "tag": "1 Tag · Täglich · Privattour",
    "pricing": {
      "private": {
        "amount": 60,
        "per": "trip"
      },
      "group": {
        "amount": 20,
        "per": "person"
      }
    },
    "duration": "10–11 Stunden",
    "distance": "190 km ab Marrakesch",
    "description": "Überqueren Sie den majestätischen Tizi n'Tichka-Pass (2.260 m) zur befestigten Ksar-Siedlung Aït Ben Haddou, UNESCO-Weltkulturerbe und Drehort berühmter Meisterwerke wie Gladiator, Lawrence von Arabien und Game of Thrones. Besuchen Sie auch die geschichtsträchtige Kasbah Glaoui in Telouet.",
    "highlights": [
      "Fahrt über den spektakulären Tizi n'Tichka-Gebirgspass (2.260 m)",
      "Geführte Tour durch die UNESCO-Weltkulturerbestätte Aït Ben Haddou",
      "Besichtigung der historischen Palastresidenz Kasbah Telouet",
      "Film-Drehorte berühmter Hollywood-Klassiker vor Ort erleben",
      "Malerische Fotostopps im Ounila-Tal"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Fotostopps an den schönsten Aussichtspunkten"
    ],
    "notIncluded": [
      "Lokaler Guide in Aït Ben Haddou (ca. 3–5 $)",
      "Eintrittsgelder Kasbah Telouet (ca. 2 $)",
      "Mittagessen und Getränke",
      "Trinkgelder (freiwillig)"
    ]
  },
  "ouzoud": {
    "image": "images/ouzoud-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Ouzoud-Waterfalls-region-1024x768-800x768.jpg",
    "title": "Tagestour zu den Ouzoud-Wasserfällen",
    "tag": "1 Tag · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 60,
        "per": "trip"
      },
      "group": {
        "amount": 20,
        "per": "person"
      }
    },
    "duration": "9–10 Stunden",
    "distance": "160 km ab Marrakesch",
    "description": "Bewundern Sie die höchsten Wasserfälle Marokkos, die aus über 110 Metern Höhe in eine üppig grüne Schlucht stürzen. Beobachten Sie wilde Berberaffen in den Olivenhainen, unternehmen Sie eine Bootsfahrt am Fuße der Kaskaden und genießen Sie ein traditionelles Essen am Flussufer.",
    "highlights": [
      "Erleben der spektakulären 110 Meter hohen Ouzoud-Wasserfälle",
      "Begegnung mit frei lebenden Berberaffen (Makaken)",
      "Wanderung entlang des Flusses und durch schattige Olivenhaine",
      "Optionale kleine Bootsfahrt direkt am Fuß des Wasserfalls",
      "Mittagessen mit traumhaftem Blick auf die herabstürzenden Kaskaden"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Freie Zeit zum Wandern und Entspannen"
    ],
    "notIncluded": [
      "Lokaler Wanderführer (optional, ca. 3–5 $)",
      "Kleine Bootsfahrt (ca. 2 $)",
      "Mittagessen und Getränke",
      "Trinkgelder (freiwillig)"
    ]
  },
  "agadir": {
    "image": "images/agadir-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Full-1-Day-Trip-From-Marrakech-To-Agadir-City-800x768.webp",
    "title": "Tagestour nach Agadir & Kasbah Oufella",
    "tag": "1 Tag · Täglich · Privattour",
    "pricing": {
      "private": {
        "amount": 75,
        "per": "trip"
      },
      "group": null
    },
    "duration": "10–11 Stunden",
    "distance": "250 km ab Marrakesch",
    "description": "Verbringen Sie einen herrlichen Tag an Marokkos bekanntestem Badeort. Genießen Sie den kilometerlangen feinen Sandstrand, besuchen Sie die historische Kasbah Agadir Oufella mit Weitblick über die Bucht, bummeln Sie durch die moderne Marina und erkunden Sie den riesigen Souk El Had.",
    "highlights": [
      "Panoramablick über die gesamte Bucht von der historischen Kasbah Oufella",
      "Entspannung am weiten Sandstrand und der Strandpromenade von Agadir",
      "Spaziergang entlang der modernen Marina mit Cafés und Geschäften",
      "Besuch des lebhaften Souk El Had mit lokalem Kunsthandwerk und Gewürzen",
      "Fangfrisches Fischessen direkt am Hafen"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Freie Zeit am Strand und in der Stadt"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Wassersportaktivitäten",
      "Persönliche Ausgaben",
      "Trinkgelder (freiwillig)"
    ]
  },
  "safran": {
    "image": "images/safran-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Day-Trip-From-Marrakech-To-Safran-Paradise-Anima-Garden-800x768.webp",
    "title": "Safranparadies & Anima-Garten von André Heller",
    "tag": "1 Tag · Täglich · Privattour",
    "pricing": {
      "private": {
        "amount": 40,
        "per": "trip"
      },
      "group": null
    },
    "duration": "6–7 Stunden",
    "distance": "35 km ab Marrakesch",
    "description": "Kombinieren Sie Kunst, Natur und marokkanische Kultur bei diesem Ausflug ins Vorgebirge des Ourika-Tals. Erkunden Sie den zauberhaften Anima-Garten des österreichischen Künstlers André Heller und besuchen Sie eine ökologische Safranfarm, wo Sie alles über das kostbare Gewürz erfahren.",
    "highlights": [
      "Spaziergang durch die magische Pflanzen- und Skulpturenwelt des Anima-Gartens",
      "Führung durch die biologische Safranfarm 'Paradis du Safran'",
      "Safrantee-Verkostung und Kräuter-Sinnespfad",
      "Entspanntes Mittagessen mit frischen Produkten aus dem Garten",
      "Kombination aus zeitgenössischer Kunst und ländlicher Ruhe"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Besuch beider Gartenanlagen"
    ],
    "notIncluded": [
      "Eintritt Anima-Garten (ca. 14 $)",
      "Eintritt & Führung Safranfarm (ca. 10 $)",
      "Mittagessen und Getränke",
      "Trinkgelder (freiwillig)"
    ]
  },
  "agafay": {
    "image": "images/agafay-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Full-Day-Trip-Activities-From-Marrakech-To-Agafay-800x768.webp",
    "title": "Tagestour in die Agafay-Steinwüste mit Pool & Abendessen",
    "tag": "1 Tag · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 85,
        "per": "trip"
      },
      "group": {
        "amount": 30,
        "per": "person"
      }
    },
    "duration": "6–7 Stunden",
    "distance": "40 km ab Marrakesch",
    "description": "Erleben Sie die Weite der Wüste, ohne viele Stunden im Auto zu verbringen. Die Agafay-Steinwüste mit ihren sanften Hügeln liegt direkt vor den Toren von Marrakesch. Entspannen Sie in einem stilvollen Wüstencamp, schwimmen Sie im Pool mit Atlasblick und genießen Sie ein festliches Abendessen unter dem funkelnden Sternenhimmel.",
    "highlights": [
      "Mondähnliche Wüstenlandschaft mit schneebedecktem Atlas-Panorama",
      "Aufenthalt in einem eleganten Wüstencamp",
      "Poolnutzung mitten in der Wüste mit atemberaubendem Weitblick",
      "Spektakulärer Sonnenuntergang über den sanften Dünen",
      "Traditionelles marokkanisches Abendessen mit Musik am Lagerfeuer"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Erfahrener Fahrer-Guide",
      "Abholung und Rücktransfer zu Hotel/Riad",
      "Marokkanisches Abendessen im Wüstencamp",
      "Camp-Zugang und Lagerfeuer-Atmosphäre"
    ],
    "notIncluded": [
      "Zusätzliche Aktivitäten (Quad, Kamelritt optional zubuchbar)",
      "Getränke außerhalb des Menüs",
      "Trinkgelder (freiwillig)"
    ]
  },
  "ouarzazate2": {
    "image": "images/ouarzazate-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/2-Days-Tour-From-Marrakech-To-Ouarzazate-Skoura-Oasis-1-600x768.webp",
    "title": "2 Tage · Ouarzazate, Kasbahs & Oase Skoura",
    "tag": "2 Tage · 1 Nacht · Täglich · Privattour",
    "pricing": {
      "private": {
        "amount": 250,
        "per": "trip"
      },
      "group": null
    },
    "duration": "2 Tage / 1 Nacht",
    "distance": "200 km ab Marrakesch",
    "description": "Reisen Sie über das Atlasgebirge zum Tor der Sahara. Erkunden Sie die berühmte Kasbah Aït Ben Haddou, die legendären Atlas Filmstudios in Ouarzazate und die üppige Palmenoase von Skoura mit der prächtigen Kasbah Amridil. Übernachtung in einem charmanten Wüsten-Riad.",
    "highlights": [
      "Überquerung des Tizi n'Tichka-Passes mit fantastischen Gebirgsblicken",
      "Ausführliche Besichtigung von Aït Ben Haddou und Kasbah Taourirt",
      "Besuch der berühmten Filmstudios von Ouarzazate ('Hollywood Afrikas')",
      "Erkundung der Palmenoase Skoura und der historischen Kasbah Amridil",
      "Übernachtung in einem traditionellen Riad mit Halbpension"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug mit Fahrer für 2 Tage",
      "1 Übernachtung im ausgewählten Riad mit Abendessen und Frühstück",
      "Abholung und Rücktransfer zu Hotel/Riad in Marrakesch",
      "Sämtliche Treibstoff- und Mautkosten"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Eintritte in Filmstudios und Museen",
      "Persönliche Ausgaben und Trinkgelder"
    ]
  },
  "zagora2": {
    "image": "images/zagora-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/2-Days-Tour-From-Marrakech-To-Zagora-Desert-600x768.webp",
    "title": "2 Tage · Wüstentour nach Zagora & Draa-Tal",
    "tag": "2 Tage · 1 Nacht · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 300,
        "per": "trip"
      },
      "group": {
        "amount": 55,
        "per": "person"
      }
    },
    "duration": "2 Tage / 1 Nacht",
    "distance": "360 km ab Marrakesch",
    "description": "Die beliebteste Kurztour in die Sahara. Durchqueren Sie den Hohen Atlas und das endlose Palmenmeer des Draa-Tals bis zu den Dünen von Zagora. Reiten Sie auf Dromedaren in den Sonnenuntergang und übernachten Sie in einem traditionellen Berbercamp unter dem funkelnden Sternenhimmel.",
    "highlights": [
      "Fahrt über den Tizi n'Tichka-Pass und durch das fruchtbare Draa-Tal",
      "Besuch der weltberühmten Kasbah Aït Ben Haddou",
      "Sonnenuntergangs-Kamelritt in die Dünen von Zagora",
      "Übernachtung im Berber-Wüstencamp mit Abendessen und Musik am Feuer",
      "Aufwachen zum Sonnenaufgang über den Wüstenhügeln"
    ],
    "includes": [
      "Klimatisierter Transport hin und zurück",
      "Erfahrener Fahrer-Guide",
      "Kamelritt bei Sonnenuntergang und Sonnenaufgang",
      "1 Übernachtung im Berber-Wüstencamp inkl. Abendessen und Frühstück",
      "Abholung und Rücktransfer an Ihrem Riad/Hotel in Marrakesch"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Persönliche Ausgaben",
      "Trinkgelder (freiwillig)"
    ]
  },
  "merzouga3": {
    "image": "images/merzouga-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/3-Days-Morocco-Tour-From-Marrakech-To-Merzouga-Desert-1-600x768.webp",
    "title": "3 Tage · Merzouga Wüstentour & Erg Chebbi Dünen",
    "tag": "3 Tage · 2 Nächte · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 450,
        "per": "trip"
      },
      "group": {
        "amount": 65,
        "per": "person"
      }
    },
    "duration": "3 Tage / 2 Nächte",
    "distance": "560 km ab Marrakesch",
    "description": "Das ultimative Sahara-Abenteuer Marokkos! Reisen Sie durch die spektakuläre Dades- und Todraschlucht zu den gigantischen goldenen Sanddünen des Erg Chebbi in Merzouga (bis zu 150 m hoch). Reiten Sie auf Kamelen ins Wüstencamp, lauschen Sie Berber-Trommeln am Lagerfeuer und erleben Sie einen unvergesslichen Sternenhimmel.",
    "highlights": [
      "Die gigantischen goldenen Sanddünen des Erg Chebbi in Merzouga",
      "Kamelritt durch das Sandmeer zum Sonnenuntergang und Sonnenaufgang",
      "Wanderung durch die monumentale Todraschlucht mit 300 m hohen Steilwänden",
      "Übernachtung in den Dades-Schluchten und im Sahara-Wüstencamp",
      "Traditionelle Trommelmusik der Nomaden am abendlichen Lagerfeuer"
    ],
    "includes": [
      "Klimatisierter Transport für 3 Tage mit professionellem Fahrer",
      "1 Übernachtung im Hotel in den Dades-Schluchten (inkl. Abendessen & Frühstück)",
      "1 Übernachtung im Wüstencamp in Merzouga (inkl. Abendessen & Frühstück)",
      "Kamelritte in die Wüste und zurück",
      "Abholung und Rückbringung zum Hotel/Riad in Marrakesch"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Eintrittsgelder (optional)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "fes4": {
    "image": "images/fes-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/4-Days-Tour-From-Marrakech-To-Fes-600x768.webp",
    "title": "4 Tage · Von Marrakesch nach Fès über Merzouga",
    "tag": "4 Tage · 3 Nächte · Täglich · Privattour & Gruppe",
    "pricing": {
      "private": {
        "amount": 500,
        "per": "trip"
      },
      "group": {
        "amount": 80,
        "per": "person"
      }
    },
    "duration": "4 Tage / 3 Nächte",
    "distance": "Marrakesch → Fès (Einweg-Tour)",
    "description": "Verbinden Sie die beiden berühmtesten Königsstädte Marokkos mit einer unvergesslichen Saharadurchquerung. Von Marrakesch über Aït Ben Haddou, die Dades- und Todraschlucht zu den Dünen von Merzouga und weiter durch das Ziz-Tal und die Zedernwälder des Mittleren Atlas mit Berberaffen bis nach Fès.",
    "highlights": [
      "Perfekte Reiseroute von Marrakesch nach Fès ohne Rückweg",
      "Sonnenuntergangs-Kamelritt und Nacht im Wüstencamp in Erg Chebbi",
      "Faszinierende Todraschlucht und das fruchtbare Ziz-Tal",
      "Fahrt durch die Zedernwälder von Azrou mit wild lebenden Berberaffen",
      "Halt im charmanten Städtchen Ifrane, der 'Schweiz Marokkos'"
    ],
    "includes": [
      "Privater oder Gruppentransport für 4 Tage von Marrakesch bis Fès",
      "2 Nächte in Hotels/Riads + 1 Nacht im Wüstencamp",
      "Abendessen und Frühstück an allen Tagen",
      "Kamelritt in die Dünen von Merzouga",
      "Gepäcktransport und Abholung/Absetzen an Ihrer Unterkunft"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Lokale Stadtführer",
      "Trinkgelder (freiwillig)"
    ]
  },
  "citytour": {
    "image": "images/city-sightseeing-700x500.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/City-Sightseeing-Marrakech-Horse-drawn-carriages-on-the-street-jemaa-el-fna_11zon-700x500.webp",
    "title": "Ganztägige geführte Stadtbesichtigung Marrakesch mit Gärten",
    "tag": "7 Stunden · Täglich · Privattour",
    "pricing": {
      "person": 75,
      "transport": {
        "type": "free"
      }
    },
    "duration": "7 Stunden",
    "distance": "Stadtgebiet Marrakesch",
    "description": "Entdecken Sie alle Facetten von Marrakesch an einem einzigen Tag. Gemeinsam mit einem lizenzierten Stadtführer erkunden Sie die historische Medina, den Bahia-Palast, die Koutoubia-Moschee, die Saadier-Gräber und den berühmten Jardin Majorelle mit dem Yves Saint Laurent Museum.",
    "highlights": [
      "Besichtigung des weltberühmten Jardin Majorelle & YSL-Gartens",
      "Führung durch die prunkvollen Gemächer des Bahia-Palastes",
      "Die Koutoubia-Moschee und die historischen Saadier-Gräber",
      "Spaziergang durch die bunten Handwerkerviertel der Souks",
      "Erleben des bunten Treibens auf dem Hauptplatz Djemaa el Fna"
    ],
    "includes": [
      "Offizieller, lizenzierter Stadtführer (deutsch/englisch/französisch)",
      "Klimatisierter Transport zwischen den Sehenswürdigkeiten",
      "Abholung und Rücktransfer an Ihrem Hotel/Riad"
    ],
    "notIncluded": [
      "Eintrittsgelder (Jardin Majorelle, Bahia-Palast, Saadier-Gräber)",
      "Mittagessen und Getränke",
      "Trinkgelder (freiwillig)"
    ]
  },
  "historictour": {
    "image": "images/historic-tour-700x500.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Metal-Souk-Addadine-Medina-Marrakech-700x500.webp",
    "title": "Halbtägige historische Stadtführung durch Marrakesch",
    "tag": "4 Stunden · Täglich · Privattour",
    "pricing": {
      "person": 50,
      "transport": {
        "type": "free"
      }
    },
    "duration": "4 Stunden",
    "distance": "Stadtzentrum Marrakesch",
    "description": "Ein kompakter und intensiver Spaziergang durch die tausendjährige Geschichte der Oasenmetropole. Ihr einheimischer Reiseleiter führt Sie durch verwinkelte Gassen zu den bedeutendsten Palästen, Koranschulen und verborgenen Schätzen der UNESCO-geschützten Medina.",
    "highlights": [
      "Der Bahia-Palast mit seinen kunstvollen Zedernholzdecken und Innenhöfen",
      "Die Koutoubia-Moschee als Wahrzeichen der Stadt",
      "Die kunstvoll gefliesten Saadier-Gräber aus dem 16. Jahrhundert",
      "Orientierung und Einkaufstipps in den labyrinthartigen Souks",
      "Abschluss am pulsierenden Platz Djemaa el Fna"
    ],
    "includes": [
      "Offiziell lizenzierter Reiseleiter",
      "Geführter Rundgang durch die Medina",
      "Treffpunkt oder Abholung an zentralem Riad"
    ],
    "notIncluded": [
      "Eintrittsgelder zu den Monumenten (ca. 7 $ pro Stätte)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "fantasia": {
    "image": "images/fantasia-700x500.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Dinner-Show-Fantasia-At-Chez-Ali-Restaurant-Marrakech-700x500.webp",
    "title": "Fantasia-Abendessen & Pferdeshow bei Chez Ali",
    "tag": "4 Stunden · Täglich · Abenderlebnis",
    "pricing": {
      "person": 45,
      "transport": {
        "type": "none"
      }
    },
    "duration": "4 Stunden (Abend)",
    "distance": "Stadtrand von Marrakesch",
    "description": "Ein legendärer marokkanischer Abend voller Zauber und Tradition. Im Palastkomplex Chez Ali erwartet Sie ein festliches Mahl in traditionellen Nomadenzelten, begleitet von Folkloregruppen aus allen Regionen Marokkos, gefolgt von der spektakulären Reitershow 'Fantasia' in der Freiluftarena.",
    "highlights": [
      "Traditionelles marokkanisches Festmahl (Méchoi-Lamm, Couscous, Gebäck)",
      "Musiker und Tänzerinnen aus allen Regionen des Landes",
      "Spektakuläre Reitkünste der Berber-Reiter in der Freiluftarena",
      "Pulverdampf und Akrobatik bei der traditionellen 'Tbourida'",
      "Märchenhafte Palastkulisse wie aus 1001 Nacht"
    ],
    "includes": [
      "Vollständiges traditionelles Abendmenü mit marokkanischem Tee",
      "Zugang zum gesamten Show- und Folkloreprogramm",
      "Sitzplatz im traditionellen Kaid-Zelt"
    ],
    "notIncluded": [
      "Transfer (optional zubuchbar oder per Taxi)",
      "Zusätzliche Getränke",
      "Trinkgelder (freiwillig)"
    ]
  },
  "camelride": {
    "image": "images/camel-ride-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Sunset-Camel-Ride-Tour-In-Marrakech-Palm-600x600.webp",
    "title": "Kamelritt bei Sonnenuntergang im Palmenhain von Marrakesch",
    "tag": "2 Stunden · Täglich · Privaterlebnis",
    "pricing": {
      "person": 30,
      "transport": {
        "type": "options",
        "private": {
          "amount": 25,
          "per": "trip"
        },
        "group": {
          "amount": 10,
          "per": "person"
        }
      }
    },
    "duration": "2 Stunden",
    "distance": "15 km vom Zentrum Marrakeschs",
    "description": "Schlüpfen Sie in ein traditionelles Nomadengewand (Djellaba & Cheich) und reiten Sie im sanften Wiegeschritt auf einem Dromedar durch die jahrhundertealten Palmenhaine der Palmeraie. Genießen Sie den Sonnenuntergang über den Palmenkronen und anschließend frischen Minztee in einem Berberzelt.",
    "highlights": [
      "Ritt auf gut versorgten Kamelen durch die historische Palmeraie",
      "Einkleidung in traditionelle Berberkleidung und Kopftuch",
      "Malerischer Sonnenuntergang mit Blick auf das Atlasgebirge",
      "Gemütliche Teepause mit frischem Minztee und Gebäck",
      "Perfekte Fotomotive für bleibende Urlaubserinnerungen"
    ],
    "includes": [
      "1-stündiger geführter Kamelritt",
      "Traditionelles Kostüm für Fotos",
      "Frischer Pfefferminztee und Erfrischung",
      "Betreuung durch erfahrene Kameltreiber"
    ],
    "notIncluded": [
      "Transfer (zubuchbar als Gruppe oder Privat)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "quad": {
    "image": "images/quad-biking-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Half-Day-Quad-Biking-Tour-At-Marrakech-Palm-600x600.webp",
    "title": "Halbtägige Quad-Tour durch den Palmenhain & Wüstenpfade",
    "tag": "1 Stunde · Täglich · Privaterlebnis",
    "pricing": {
      "person": 20,
      "transport": {
        "type": "options",
        "private": {
          "amount": 25,
          "per": "trip",
          "from": true
        },
        "group": {
          "amount": 10,
          "per": "person"
        }
      }
    },
    "duration": "1 Stunde Fahrzeit (gesamt ca. 2,5 h)",
    "distance": "15 km vom Zentrum Marrakeschs",
    "description": "Geben Sie Gas und erleben Sie Fahrspaß auf staubigen Wüstenpisten, Steinplateaus und durch traditionelle Berberdörfer im Palmenhain von Marrakesch. Nach einer gründlichen Sicherheitseinweisung steuern Sie Ihr eigenes modernes Quad durch abwechslungsreiches Terrain.",
    "highlights": [
      "Fahrspaß auf modernen, sicheren Quads",
      "Abwechslungsreiche Pisten: Wüstenboden, Felsformationen und Oasen",
      "Professionelle Sicherheitseinweisung und Schutzkleidung inklusive",
      "Teepause in einem authentischen Berberdorf",
      "Kein Führerschein erforderlich – ideal für Anfänger und Geübte"
    ],
    "includes": [
      "Quad-Miete mit Treibstoff",
      "Helm, Schutzbrille und Handschuhe",
      "Erfahrener Tourguide auf separatem Führungsfahrzeug",
      "Minztee-Pause im Dorf"
    ],
    "notIncluded": [
      "Transfer (zubuchbar als Gruppe oder Privat)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "buggy": {
    "image": "images/buggy-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Exhilarating-Outdoor-Excursion-Half-day-Adventure-Buggy-Tour-in-Marrakeach-600x600.webp",
    "title": "Buggy-Abenteuertour im Palmenhain & Agafay",
    "tag": "3 Stunden · Täglich · Privaterlebnis",
    "pricing": {
      "person": 40,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "3 Stunden",
    "distance": "20 km vom Zentrum Marrakeschs",
    "description": "Steigen Sie in einen wendigen, überrollgesicherten Buggy und genießen Sie maximale Fahrstabilität auf anspruchsvollen Offroad-Tracks. Erkunden Sie trockene Flussbetten, sanfte Hügel und das Hinterland von Marrakesch mit reichlich Fahrvergnügen.",
    "highlights": [
      "Fahrt in modernen Buggys mit Überrollkäfig und Schalensitzen",
      "Dynamische Offroad-Strecken mit Steigungen und Kurven",
      "Panoramablicke auf die Weiten rund um Marrakesch",
      "Gastfreundliche Teepause bei einer Berberfamilie",
      "Hervorragende Sicherheitsausstattung und Begleitguide"
    ],
    "includes": [
      "Buggy für 2 Personen mit Treibstoff",
      "Vollständige Sicherheitsausrüstung (Helm, Brille)",
      "Professionelle Einweisung und Tourbegleitung",
      "Traditionelle Teepause"
    ],
    "notIncluded": [
      "Transport zum Startpunkt (auf Anfrage organisierbar)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "agafaycombo": {
    "image": "images/agafay-combo-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Sunset-Camel-Ride-With-Dinner-At-Agafay-Desert-600x600.webp",
    "title": "Kombi: Quad & Kamelritt zum Sonnenuntergang mit Dinner in Agafay",
    "tag": "5 Stunden · Täglich · Privaterlebnis",
    "pricing": {
      "person": 30,
      "transport": {
        "type": "options",
        "private": {
          "amount": 50,
          "per": "trip",
          "from": true
        },
        "group": {
          "amount": 10,
          "per": "person"
        }
      }
    },
    "duration": "5 Stunden",
    "distance": "40 km ab Marrakesch",
    "description": "Das perfekte Wüstenerlebnis am späten Nachmittag: Rauschende Quad-Fahrt über die Hügel der Agafay-Steinwüste, gefolgt von einem stimmungsvollen Kamelritt in den Sonnenuntergang. Krönen Sie den Abend mit einem köstlichen marokkanischen Festessen im Kerzenschein und am Lagerfeuer.",
    "highlights": [
      "Kombination aus sportlicher Quad-Action und beschaulichem Kamelritt",
      "Goldener Sonnenuntergang über den Weiten der Agafay-Wüste",
      "Gemütliches Wüstencamp mit stimmungsvoller Beleuchtung",
      "Mehrgängiges traditionelles marokkanisches Abendessen",
      "Lagerfeuer mit traditioneller Musik unter dem Sternenhimmel"
    ],
    "includes": [
      "1 Stunde Quad-Tour inklusive Schutzausrüstung",
      "1 Stunde Kamelritt im traditionellen Nomadengewand",
      "Festliches Abendessen im Wüstencamp",
      "Lagerfeuer-Atmosphäre und musikalische Untermalung"
    ],
    "notIncluded": [
      "Transfer (zubuchbar als Gruppe oder Privat)",
      "Zusätzliche Getränke",
      "Trinkgelder (freiwillig)"
    ]
  },
  "agafaylunch": {
    "image": "images/agafay-lunch-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Quad-Or-Buggy-Tour-In-Agafay-Desert-With-Lunch-600x600.webp",
    "title": "Kamelritt & Quad in Agafay mit Pool & Mittagessen",
    "tag": "7 Stunden · Täglich · Privaterlebnis",
    "pricing": {
      "person": 35,
      "transport": {
        "type": "options",
        "private": {
          "amount": 50,
          "per": "trip",
          "from": true
        },
        "group": {
          "amount": 10,
          "per": "person"
        }
      }
    },
    "duration": "7 Stunden",
    "distance": "40 km ab Marrakesch",
    "description": "Ein ganzer Tag Entspannung und Abenteuer in der Agafay-Wüste. Starten Sie mit einer aufregenden Quad-Fahrt, genießen Sie anschließend einen Ritt auf dem Dromedar und kühlen Sie sich im Pool eines exklusiven Wüsten-Camps ab. Ein reichhaltiges marokkanisches Mittagessen rundet Ihren Tag ab.",
    "highlights": [
      "Kombiniertes Aktivprogramm: Quad-Fahrt und Kamelritt",
      "Zugang zu einem exklusiven Wüstenresort mit Swimmingpool",
      "Köstliches marokkanisches Mittagessen mit Panoramablick",
      "Entspannung auf Sonnenliegen mit Blick auf die schneebedeckten Berge",
      "Auszeit vom Trubel der Stadt in friedlicher Wüstenstille"
    ],
    "includes": [
      "Quad-Tour und Kamelritt mit kompletter Ausrüstung",
      "Poolzugang im Wüstencamp",
      "Marokkanisches Mittagessen",
      "Betreuung durch professionelle Guides"
    ],
    "notIncluded": [
      "Transfer (zubuchbar als Gruppe oder Privat)",
      "Handtücher für den Pool",
      "Getränke außerhalb des Menüs",
      "Trinkgelder (freiwillig)"
    ]
  },
  "balloon": {
    "image": "images/hot-air-balloon-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Marrakech-Haff-Day-Hot-Air-Balloon-Flight-600x600.webp",
    "title": "Heißluftballonfahrt zum Sonnenaufgang über Marrakesch",
    "tag": "5 Stunden · Täglich · Privaterlebnis",
    "pricing": {
      "person": 70,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "5 Stunden (Flugzeit ca. 1 h)",
    "distance": "Abholung an Ihrem Hotel/Riad",
    "description": "Schweben Sie lautlos in den marokkanischen Morgenhimmel, während die ersten Sonnenstrahlen die Spitzen des Hohen Atlas in goldenes Licht tauchen. Nach der sanften Landung erwartet Sie ein frisch zubereitetes Berber-Frühstück in einem traditionellen Zelt sowie Ihr persönliches Flugzertifikat.",
    "highlights": [
      "Ca. 1-stündiger Panoramazugflug im Heißluftballon",
      "Unvergleichlicher 360-Grad-Blick auf Marrakesch, Oasen und Atlasberge",
      "Sonnenaufgang aus der Vogelperspektive erleben",
      "Üppiges Berber-Frühstück nach der sicheren Landung",
      "Persönliches Flugzertifikat als Souvenir"
    ],
    "includes": [
      "Abholung früh morgens und Rücktransfer zu Ihrem Hotel/Riad",
      "Begrüßungstee und Kaffee vor dem Start",
      "Ca. 60 Minuten Flug mit zertifiziertem Berufspiloten",
      "Traditionelles Frühstückszelt mit warmen marokkanischen Spezialitäten",
      "Flugurkunde mit Ihrem Namen"
    ],
    "notIncluded": [
      "Persönliche Ausgaben und Fotosouvenirs",
      "Trinkgelder (freiwillig)"
    ]
  },
  "horseback": {
    "image": "images/horseback-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Half-Day-Horseback-Riding-Tour-In-Marrakech-600x600.webp",
    "title": "Reitausflug durch den Palmenhain & Berberpfade",
    "tag": "4 Stunden · Täglich · Privaterlebnis",
    "pricing": {
      "person": 45,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "4 Stunden",
    "distance": "15 km vom Zentrum Marrakeschs",
    "description": "Ob erfahrener Reiter oder Einsteiger: Erkunden Sie die malerischen Palmenhaine und Berberdörfer auf dem Rücken edler, trittsicherer Araber- und Berberpferde. Ein friedliches Naturerlebnis fernab von Lärm und Hektik.",
    "highlights": [
      "Reiten auf gepflegten, gut ausgebildeten Araber-Berber-Pferden",
      "Angepasst an Ihr Reitniveau (Schritt, Trab oder Galopp)",
      "Idyllische Wege durch Palmenhaine, Olivenplantagen und Lehmdörfer",
      "Begleitung durch erfahrene Reitlehrer",
      "Minztee-Pause im Reiterhof"
    ],
    "includes": [
      "Reitausrüstung (Reithelm und Schutz)",
      "Erfahrener Reitbegleiter",
      "Ca. 2 Stunden Ausritt",
      "Marokkanischer Pfefferminztee"
    ],
    "notIncluded": [
      "Transfer (auf Wunsch einfach organisierbar)",
      "Trinkgelder (freiwillig)"
    ]
  },
  "parachute": {
    "image": "images/parachute-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Free-Fall-Parachute-Jump-Over-Marrakech-Atlas-Mountains-600x600.webp",
    "title": "Tandem-Fallschirmsprung über Marrakesch und dem Atlas",
    "tag": "Halbtags · Täglich · Privaterlebnis",
    "pricing": {
      "person": 65,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "Halbtags (Sprung ca. 20–30 min)",
    "distance": "Abholung an Ihrem Hotel/Riad",
    "description": "Der ultimative Nervenkitzel in Marokko! Springen Sie im Tandem mit einem erfahrenen Profi-Fallschirmspringer aus fast 4.000 Metern Höhe. Erleben Sie fast 60 Sekunden freien Fall bei 200 km/h mit spektakulärem Blick auf das Atlasgebirge und die weite Ebene von Marrakesch.",
    "highlights": [
      "Tandemsprung aus bis zu 4.000 m Höhe mit staatlich zertifiziertem Instruktor",
      "Fast 60 Sekunden atemberaubender freier Fall",
      "Ca. 5–7 Minuten sanfter Schirmflug mit Panorama über Marokko",
      "Modernste Sicherheitsfallschirme und Vorab-Briefing",
      "Optionales professionelles Video- und Fotopaket in 4K"
    ],
    "includes": [
      "Ausführliche Sicherheitseinweisung",
      "Tandemsprung mit lizenziertem Fluglehrer",
      "Gesamte Leihausrüstung (Sprunganzug, Brille, Helm)",
      "Sprungurkunde"
    ],
    "notIncluded": [
      "Video- und Fotopaket (vor Ort buchbar)",
      "Transfer zum Flugplatz (auf Anfrage zubuchbar)",
      "Trinkgelder (freiwillig)"
    ]
  }
};

window.destData = destData;
