// ============================================
// FUNNY EXCURSIONS — Destinationsdaten (Deutsche Version)
// ============================================

const WP_BASE = "https://funny-excursions.com/wp-content/uploads";

const destData = {
  "essaouira": {
    "image": "images/essaouira-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2017/01/Full-Day-Trip-From-Marrakech-To-Essaouira-800x768.webp",
    "title": "Tagestour nach Essaouira (Mogador)",
    "tag": "1 Tag · Täglich · Privat & Gruppe",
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
    "description": "Entfliehen Sie der Wärme Marrakeschs und genießen Sie die frische Atlantikbrise in Essaouira. Die Küstenstadt – früher Mogador genannt – verbindet portugiesische, französische und berberische Einflüsse zu einem beliebten Ausflugsziel. Schlendern Sie durch die weiß-blauen Gassen der Altstadt, beobachten Sie das Treiben am Hafen und atmen Sie die klare Meeresluft.",
    "highlights": [
      "Spaziergang entlang der historischen Stadtmauern und durch die Medina",
      "Besuch des lebendigen Fischerhafens mit frischem Fisch und Meeresfrüchten",
      "Blick über den Atlantik von der historischen Bastion Skala de la Ville",
      "Freizeit in den Souks mit Kunsthandwerk und Thujaholz-Arbeiten",
      "Fahrt durch Arganbaum-Haine mit kletternden Ziegen entlang der Route"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Ihrem Hotel oder Riad in Marrakesch",
      "Freizeit zur Erkundung vor Ort"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Persönliche Ausgaben und Souvenirs",
      "Trinkgelder"
    ]
  },
  "ourika": {
    "image": "images/ourika-valley-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/07/Full-Day-Trip-From-Marrakech-To-Ourika-Valley-800x768.webp",
    "title": "Tagestour ins Ourika-Tal und zu den Wasserfällen",
    "tag": "1 Tag · Täglich · Privat & Gruppe",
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
    "description": "Nur rund eine Autostunde von Marrakesch entfernt bietet das Ourika-Tal eine grüne Auszeit in den Ausläufern des Hohen Atlas. Unternehmen Sie einen Spaziergang zu den Wasserfällen von Setti Fatma, lernen Sie das traditionelle Leben in den Bergdörfern kennen und essen Sie entspannt direkt am Flussufer.",
    "highlights": [
      "Spaziergang bzw. Aufstieg zu den Wasserfällen von Setti Fatma",
      "Einblick in ein traditionelles Berberhaus und den Alltag im Tal",
      "Mittagessen direkt am Fluss mit Blick auf die Berge",
      "Grüne Terrassenfelder und Obstgärten entlang des Tals",
      "Frische Bergluft unweit von Marrakesch"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Begleitung vor Ort zu den Wasserfällen"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Persönliche Ausgaben",
      "Trinkgelder"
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
    "description": "Entdecken Sie auf dieser Tagestour drei abwechslungsreiche Täler im Hohen Atlas: Asni, Imlil und Ouirgane. Unterwegs passieren Sie traditionelle Lehmdörfer, Obstgärten und weite Bergpanoramen abseits der Hauptrouten.",
    "highlights": [
      "Route durch drei Täler: Asni, Imlil und Ouirgane",
      "Traditionelle Berberdörfer und Einblicke in die lokale Lebensweise",
      "Weite Ausblicke auf Täler, Terrassen und Gipfel des Hohen Atlas",
      "Spaziergänge durch Walnuss- und Obsthaine",
      "Optionale kurze Maultierwanderung vor Ort in Imlil"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Geführte Spaziergänge in den Dörfern"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Maultierritt (optional, ca. 10 $)",
      "Persönliche Ausgaben",
      "Trinkgelder"
    ]
  },
  "imlil": {
    "image": "images/imlil-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/07/04-Copier-800x768.jpg",
    "title": "Tagestour ins Imlil-Tal und zum Toubkal-Gebiet",
    "tag": "1 Tag · Täglich · Privat & Gruppe",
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
    "description": "Imlil liegt am Fuße des Jbel Toubkal, des höchsten Gipfels Nordafrikas, und ist ein beliebter Ausgangspunkt für Wanderungen im Hohen Atlas. Erkunden Sie die Berglandschaft, besuchen Sie ein lokales Dorf und genießen Sie ein traditionelles Essen mit Bergblick.",
    "highlights": [
      "Aufenthalt im Bergdorf Imlil am Fuße des Toubkal",
      "Geführter Spaziergang oder optionale Maultierwanderung in der Umgebung",
      "Traditionelles Mittagessen mit Blick auf das Tal und die Berge",
      "Walnusshaine, Terrassenfelder und authentische Bergdörfer",
      "Abwechslungsreiche Anfahrt durch das Atlasgebirge"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Geführte Wanderung bzw. Spaziergang im Tal"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Maultierritt (optional)",
      "Trinkgelder"
    ]
  },
  "aitbenhaddou": {
    "image": "images/ait-ben-haddou-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/kasbah-800x768.jpg",
    "title": "Tagestour zum Ksar Aït Ben Haddou & Telouet",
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
    "description": "Die Fahrt führt über den Tizi n'Tichka-Pass (2.260 m) nach Aït Ben Haddou, einer historischen Lehmsiedlung (Ksar) und UNESCO-Welterbestätte, die als Kulisse für zahlreiche internationale Film- und Serienproduktionen diente. Auf der Strecke liegt zudem die Kasbah von Telouet.",
    "highlights": [
      "Fahrt über den Tizi n'Tichka-Pass (2.260 m) im Hohen Atlas",
      "Besichtigung des historischen Ksar Aït Ben Haddou (UNESCO-Welterbe)",
      "Besuch der Kasbah Telouet entlang der historischen Karawanenroute",
      "Bekannte Film- und Serienorte aus der Nähe erleben",
      "Fotostopps in den Bergen und Tälern auf dem Weg"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Fotostopps an ausgewählten Aussichtspunkten"
    ],
    "notIncluded": [
      "Lokaler Guide vor Ort in Aït Ben Haddou (ca. 3–5 $)",
      "Eintritt Kasbah Telouet (ca. 2 $)",
      "Mittagessen und Getränke",
      "Trinkgelder"
    ]
  },
  "ouzoud": {
    "image": "images/ouzoud-800x768.jpg",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Ouzoud-Waterfalls-region-1024x768-800x768.jpg",
    "title": "Tagestour zu den Ouzoud-Wasserfällen",
    "tag": "1 Tag · Täglich · Privat & Gruppe",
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
    "description": "Die Ouzoud-Wasserfälle gehören zu den bekanntesten Natursehenswürdigkeiten Marokkos und stürzen über mehrere Stufen rund 110 Meter tief in eine grüne Schlucht. Unterwegs begegnen Ihnen in den Olivenhainen häufig Berberaffen, und am Wasser laden Restaurants zum Verweilen ein.",
    "highlights": [
      "Die rund 110 Meter hohen Ouzoud-Wasserfälle in einer grünen Schlucht",
      "Frei lebende Berberaffen in den Olivenbäumen rund um die Fälle",
      "Spazierwege auf verschiedenen Ebenen mit Blick auf die Kaskaden",
      "Optionale kurze Bootsfahrt nahe dem Wasserfallbecken",
      "Mittagessen in Sichtweite der Wasserfälle"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Freizeit zum Spazierengehen und Fotografieren"
    ],
    "notIncluded": [
      "Lokaler Wanderführer vor Ort (optional, ca. 3–5 $)",
      "Kleine Bootsfahrt (ca. 2 $)",
      "Mittagessen und Getränke",
      "Trinkgelder"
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
    "description": "Verbringen Sie einen entspannten Tag an der Atlantikküste in Agadir. Auf dem Programm stehen der Blick von der Kasbah Agadir Oufella über die Bucht, ein Spaziergang an Strand und Promenade, Zeit in der Marina sowie ein Bummel über den Souk El Had.",
    "highlights": [
      "Weitblick über die Bucht von der Kasbah Agadir Oufella",
      "Entspannung am Sandstrand und entlang der Strandpromenade",
      "Spaziergang durch die Marina und das Stadtzentrum",
      "Besuch des Souk El Had mit Gewürzen, Kleidung und Handwerk",
      "Möglichkeit zum Fischessen in Hafennähe"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Freizeit am Strand und in der Stadt"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Wassersportaktivitäten",
      "Persönliche Ausgaben",
      "Trinkgelder"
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
    "description": "Dieser Ausflug in die Umgebung südlich von Marrakesch verbindet Gartenkunst und regionale Landwirtschaft. Besuchen Sie den Skulpturen- und botanischen Garten ANIMA von André Heller sowie das Safranparadies ('Paradis du Safran'), um mehr über den Anbau von Safran und Heilpflanzen zu erfahren.",
    "highlights": [
      "Spaziergang durch den ANIMA-Garten mit Skulpturen und Pflanzen",
      "Besuch des 'Paradis du Safran' mit Einblicken in den Safrananbau",
      "Verkostung von Safrantee und Informationen zu Kräutern",
      "Ruhige Umgebung nahe dem Atlasvorland",
      "Gut geeignet für Kunst- und Naturinteressierte"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Fahrt zu beiden Zielen"
    ],
    "notIncluded": [
      "Eintritt ANIMA-Garten (ca. 14 $)",
      "Eintritt & Führung Safranparadies (ca. 10 $)",
      "Mittagessen und Getränke",
      "Trinkgelder"
    ]
  },
  "agafay": {
    "image": "images/agafay-800x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Full-Day-Trip-Activities-From-Marrakech-To-Agafay-800x768.webp",
    "title": "Tagestour in die Agafay-Steinwüste mit Pool & Abendessen",
    "tag": "1 Tag · Täglich · Privat & Gruppe",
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
    "description": "Die Agafay-Steinwüste bietet weite, karge Hügellandschaften mit Blick auf das Atlasgebirge – nur rund eine Stunde von Marrakesch entfernt. Verbringen Sie den Nachmittag in einem Wüstencamp mit Pool und genießen Sie am Abend ein traditionelles Essen.",
    "highlights": [
      "Steinwüstenlandschaft mit weitem Blick Richtung Atlasgebirge",
      "Aufenthalt in einem Wüstencamp nahe Marrakesch",
      "Poolnutzung im Camp während der warmen Stunden",
      "Sonnenuntergang über den Hügeln von Agafay",
      "Abendessen im Camp in entspannter Abendstimmung"
    ],
    "includes": [
      "Klimatisiertes Fahrzeug",
      "Ortskundiger Fahrer",
      "Abholung und Rücktransfer an Hotel oder Riad",
      "Abendessen im Wüstencamp",
      "Zugang zum Camp"
    ],
    "notIncluded": [
      "Zusätzliche Aktivitäten (z. B. Quad oder Dromedar-Ritt)",
      "Getränke außerhalb des Menüs",
      "Trinkgelder"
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
    "description": "Diese zweitägige Tour führt über den Hohen Atlas nach Ouarzazate und in die Palmenoase von Skoura. Sie sehen Aït Ben Haddou, die Filmstudios von Ouarzazate und historische Lehmbauten wie die Kasbah Amridil bei einer Übernachtung vor Ort.",
    "highlights": [
      "Überquerung des Tizi n'Tichka-Passes über den Hohen Atlas",
      "Besuch von Aït Ben Haddou und Ouarzazate",
      "Einblick in die Palmenoase Skoura und traditionelle Kasbahs",
      "1 Übernachtung inklusive Abendessen und Frühstück",
      "Entspanntes Reisetempo auf zwei Tage verteilt"
    ],
    "includes": [
      "Klimatisiertes Privatfahrzeug mit Fahrer für 2 Tage",
      "1 Übernachtung mit Abendessen und Frühstück",
      "Abholung und Rücktransfer an Hotel oder Riad in Marrakesch",
      "Treibstoffkosten"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Eintritte (Filmstudios, Kasbahs, Museen)",
      "Persönliche Ausgaben und Trinkgelder"
    ]
  },
  "zagora2": {
    "image": "images/zagora-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/2-Days-Tour-From-Marrakech-To-Zagora-Desert-600x768.webp",
    "title": "2 Tage · Wüstentour nach Zagora & Draa-Tal",
    "tag": "2 Tage · 1 Nacht · Täglich · Privat & Gruppe",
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
    "description": "In zwei Tagen reisen Sie über den Tizi n'Tichka-Pass und durch das Draa-Tal nach Zagora. Dort unternehmen Sie einen Dromedar-Ritt am späten Nachmittag und übernachten in einem Wüstencamp unter dem Sternenhimmel.",
    "highlights": [
      "Fahrt über den Hohen Atlas und durch das Draa-Tal",
      "Zwischenstopp bei Aït Ben Haddou",
      "Dromedar-Ritt bei Sonnenuntergang bei Zagora",
      "1 Übernachtung im Wüstencamp inklusive Abendessen und Frühstück",
      "Rückfahrt nach Marrakesch am zweiten Tag"
    ],
    "includes": [
      "Klimatisierter Transport hin und zurück",
      "Ortskundiger Fahrer",
      "Dromedar-Ritt zum Camp und zurück",
      "1 Übernachtung im Wüstencamp (Abendessen & Frühstück)",
      "Abholung und Rücktransfer an Hotel oder Riad in Marrakesch"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Persönliche Ausgaben",
      "Trinkgelder"
    ]
  },
  "merzouga3": {
    "image": "images/merzouga-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/3-Days-Morocco-Tour-From-Marrakech-To-Merzouga-Desert-1-600x768.webp",
    "title": "3 Tage · Merzouga Wüstentour & Erg Chebbi Dünen",
    "tag": "3 Tage · 2 Nächte · Täglich · Privat & Gruppe",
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
    "description": "Diese dreitägige Rundtour führt ab Marrakesch über die Dades- und Todraschlucht zu den hohen Sanddünen des Erg Chebbi bei Merzouga. Sie übernachten einmal im Hotel/Gästehaus und einmal im Wüstencamp mit Dromedar-Ritt in den Dünen.",
    "highlights": [
      "Die Sanddünen des Erg Chebbi bei Merzouga",
      "Dromedar-Ritt in die Dünen zu Sonnenuntergang und Sonnenaufgang",
      "Fahrt durch die Dades- und Todraschlucht",
      "1 Übernachtung im Hotel/Gästehaus + 1 Übernachtung im Wüstencamp",
      "Abendessen und Frühstück an beiden Tagen"
    ],
    "includes": [
      "Klimatisierter Transport für 3 Tage mit Fahrer",
      "1 Übernachtung im Hotel/Gästehaus (Abendessen & Frühstück)",
      "1 Übernachtung im Wüstencamp in Merzouga (Abendessen & Frühstück)",
      "Dromedar-Ritte in der Wüste",
      "Abholung und Rücktransfer an Hotel oder Riad in Marrakesch"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Optionale Eintritte",
      "Trinkgelder"
    ]
  },
  "fes4": {
    "image": "images/fes-600x768.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/4-Days-Tour-From-Marrakech-To-Fes-600x768.webp",
    "title": "4 Tage · Von Marrakesch nach Fès über Merzouga",
    "tag": "4 Tage · 3 Nächte · Täglich · Privat & Gruppe",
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
    "distance": "Marrakesch → Fès (Streckenfahrt)",
    "description": "Diese viertägige Streckenreise verbindet Marrakesch und Fès über den Hohen Atlas, Aït Ben Haddou, die Schluchten, die Dünen von Merzouga und den Mittleren Atlas – ideal, wenn Sie Ihre Marokko-Route ohne Rückfahrt nach Marrakesch fortsetzen möchten.",
    "highlights": [
      "Direkte Streckenfahrt von Marrakesch nach Fès",
      "Dromedar-Ritt und Übernachtung im Wüstencamp bei Erg Chebbi",
      "Dades- und Todraschlucht sowie das Ziz-Tal",
      "Route durch den Mittleren Atlas mit Zedernwäldern und Ifrane",
      "3 Übernachtungen inklusive Abendessen und Frühstück"
    ],
    "includes": [
      "Transport für 4 Tage von Marrakesch nach Fès",
      "2 Übernachtungen in Hotels/Riads + 1 Übernachtung im Wüstencamp",
      "Abendessen und Frühstück",
      "Dromedar-Ritt in den Dünen von Merzouga",
      "Abholung in Marrakesch und Transfer zur Unterkunft in Fès"
    ],
    "notIncluded": [
      "Mittagessen und Getränke",
      "Lokale Stadtführer",
      "Trinkgelder"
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
    "description": "Lernen Sie an einem Tag die wichtigsten Sehenswürdigkeiten von Marrakesch kennen: die Medina, den Bahia-Palast, die Umgebung der Koutoubia-Moschee, die Saadier-Gräber, die Souks, den Djemaa el Fna sowie den Jardin Majorelle.",
    "highlights": [
      "Besuch des Jardin Majorelle",
      "Bahia-Palast, Koutoubia-Moschee (außen) und Saadier-Gräber",
      "Spaziergang durch die Souks der Medina",
      "Der Platz Djemaa el Fna",
      "Begleitung durch einen offiziellen Stadtführer"
    ],
    "includes": [
      "Offizieller Stadtführer",
      "Klimatisierter Transport zwischen den Stationen",
      "Abholung und Rücktransfer an Hotel oder Riad"
    ],
    "notIncluded": [
      "Eintrittsgelder (z. B. Jardin Majorelle, Bahia-Palast, Saadier-Gräber)",
      "Mittagessen und Getränke",
      "Trinkgelder"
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
    "description": "Bei diesem halbtägigen Rundgang durch die Altstadt von Marrakesch erhalten Sie einen kompakten Überblick über historische Bauwerke, die Gassen der Medina, die Souks und das Geschehen rund um den Djemaa el Fna.",
    "highlights": [
      "Bahia-Palast und Saadier-Gräber",
      "Blick auf die Koutoubia-Moschee",
      "Rundgang durch die Souks und die Medina",
      "Abschluss nahe dem Djemaa el Fna",
      "Geführt von einem lizenzierten Guide"
    ],
    "includes": [
      "Offizieller Stadtführer",
      "Geführter Rundgang durch die Medina",
      "Treffpunkt oder Abholung an einem zentral gelegenen Riad"
    ],
    "notIncluded": [
      "Eintrittsgelder zu Sehenswürdigkeiten",
      "Trinkgelder"
    ]
  },
  "fantasia": {
    "image": "images/fantasia-700x500.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Dinner-Show-Fantasia-At-Chez-Ali-Restaurant-Marrakech-700x500.webp",
    "title": "Fantasia-Abendessen & Reitershow bei Chez Ali",
    "tag": "4 Stunden · Täglich · Abendprogramm",
    "pricing": {
      "person": 45,
      "transport": {
        "type": "none"
      }
    },
    "duration": "4 Stunden (Abend)",
    "distance": "Stadtrand von Marrakesch",
    "description": "Erleben Sie einen Abend mit traditionellem marokkanischem Essen, Musik- und Tanzdarbietungen sowie einer Reitershow im Stil der Fantasia im Komplex Chez Ali am Stadtrand von Marrakesch.",
    "highlights": [
      "Traditionelles Abendmenü mit marokkanischen Spezialitäten und Tee",
      "Folklore-, Musik- und Tanzgruppen",
      "Reitershow (Fantasia / Tbourida) in der Arena",
      "Abendveranstaltung im Zeltambiente"
    ],
    "includes": [
      "Abendmenü mit marokkanischem Tee",
      "Eintritt zum Show- und Abendprogramm",
      "Platz im Zelt"
    ],
    "notIncluded": [
      "Transfer zum Veranstaltungsort (auf Wunsch anfragbar oder per Taxi)",
      "Zusätzliche Getränke",
      "Trinkgelder"
    ]
  },
  "camelride": {
    "image": "images/camel-ride-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Sunset-Camel-Ride-Tour-In-Marrakech-Palm-600x600.webp",
    "title": "Dromedar-Ritt bei Sonnenuntergang in der Palmeraie von Marrakesch",
    "tag": "2 Stunden · Täglich · Privat",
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
    "distance": "Ca. 15 km ab Zentrum Marrakesch",
    "description": "Unternehmen Sie am späten Nachmittag einen geführten Dromedar-Ritt durch den Palmenhain (Palmeraie) von Marrakesch. Auf Wunsch mit traditionellem Tuch/Überwurf für Fotos sowie einer Pause mit Minztee.",
    "highlights": [
      "Geführter Dromedar-Ritt durch die Palmeraie",
      "Traditionelles Tuch/Gewand auf Wunsch für Fotos",
      "Ruhige Atmosphäre am späten Nachmittag / Sonnenuntergang",
      "Pause mit Minztee"
    ],
    "includes": [
      "Geführter Dromedar-Ritt (ca. 1 Stunde)",
      "Traditionelles Tuch/Gewand leihweise",
      "Minztee",
      "Begleitung vor Ort"
    ],
    "notIncluded": [
      "Transfer (als Gruppen- oder Privattransfer zubuchbar)",
      "Trinkgelder"
    ]
  },
  "quad": {
    "image": "images/quad-biking-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Half-Day-Quad-Biking-Tour-At-Marrakech-Palm-600x600.webp",
    "title": "Quad-Tour durch den Palmenhain & Pisten bei Marrakesch",
    "tag": "1 Stunde · Täglich · Privat",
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
    "duration": "Ca. 1 Stunde Fahrzeit",
    "distance": "Ca. 15 km ab Zentrum Marrakesch",
    "description": "Fahren Sie mit dem Quad über Feld- und Schotterpisten rund um den Palmenhain von Marrakesch. Nach einer kurzen Einweisung und mit Schutzausrüstung unterwegs, inklusive einer Pause mit Minztee.",
    "highlights": [
      "Quad-Fahrt über Schotter- und Naturpisten",
      "Einweisung und Schutzausrüstung inklusive",
      "Pause mit Minztee",
      "Für Einsteiger und Fortgeschrittene geeignet"
    ],
    "includes": [
      "Quad inklusive Kraftstoff",
      "Helm und Schutzbrille",
      "Begleitguide",
      "Pause mit Minztee"
    ],
    "notIncluded": [
      "Transfer (als Gruppen- oder Privattransfer zubuchbar)",
      "Trinkgelder"
    ]
  },
  "buggy": {
    "image": "images/buggy-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Exhilarating-Outdoor-Excursion-Half-day-Adventure-Buggy-Tour-in-Marrakeach-600x600.webp",
    "title": "Buggy-Tour in der Umgebung von Marrakesch",
    "tag": "3 Stunden · Täglich · Privat",
    "pricing": {
      "person": 40,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "3 Stunden",
    "distance": "Ca. 20 km ab Zentrum Marrakesch",
    "description": "Erkunden Sie Schotterpisten und trockene Flussläufe rund um Marrakesch mit dem Buggy. Mit Einweisung, Sicherheitsausrüstung, Begleitung durch einen Guide und einer Teepause unterwegs.",
    "highlights": [
      "Buggy-Fahrt auf abwechslungsreichen Natur- und Schotterwegen",
      "Einweisung und Sicherheitsausrüstung vor Ort",
      "Begleitung durch einen Guide",
      "Teepause während der Tour"
    ],
    "includes": [
      "Buggy inklusive Kraftstoff",
      "Helm und Schutzbrille",
      "Einweisung und Begleitguide",
      "Teepause"
    ],
    "notIncluded": [
      "Transfer zum Startpunkt (auf Anfrage organisierbar)",
      "Trinkgelder"
    ]
  },
  "agafaycombo": {
    "image": "images/agafay-combo-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Sunset-Camel-Ride-With-Dinner-At-Agafay-Desert-600x600.webp",
    "title": "Kombi Agafay: Quad, Dromedar-Ritt & Abendessen",
    "tag": "5 Stunden · Täglich · Privat",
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
    "description": "Kombinieren Sie am Nachmittag und Abend eine Quad-Fahrt sowie einen Dromedar-Ritt in der Agafay-Steinwüste mit einem Abendessen im Camp und Blick auf den Sonnenuntergang.",
    "highlights": [
      "Quad-Fahrt und Dromedar-Ritt in Agafay",
      "Sonnenuntergang in der Steinwüste",
      "Abendessen im Camp",
      "Entspannter Ausklang am Abend"
    ],
    "includes": [
      "Quad-Tour inklusive Ausrüstung",
      "Dromedar-Ritt",
      "Abendessen im Camp",
      "Betreuung vor Ort"
    ],
    "notIncluded": [
      "Transfer (als Gruppen- oder Privattransfer zubuchbar)",
      "Zusätzliche Getränke",
      "Trinkgelder"
    ]
  },
  "agafaylunch": {
    "image": "images/agafay-lunch-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Quad-Or-Buggy-Tour-In-Agafay-Desert-With-Lunch-600x600.webp",
    "title": "Agafay: Quad, Dromedar-Ritt, Pool & Mittagessen",
    "tag": "7 Stunden · Täglich · Privat",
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
    "description": "Verbringen Sie den Tag in der Agafay-Steinwüste mit Quad-Fahrt und Dromedar-Ritt sowie Zeit am Pool eines Camps und einem Mittagessen vor Ort.",
    "highlights": [
      "Quad-Fahrt und Dromedar-Ritt in Agafay",
      "Mittagessen im Camp",
      "Poolnutzung im Camp",
      "Abwechslungsreicher Tagesablauf nahe Marrakesch"
    ],
    "includes": [
      "Quad-Tour und Dromedar-Ritt inklusive Ausrüstung",
      "Mittagessen",
      "Poolzugang im Camp",
      "Begleitung vor Ort"
    ],
    "notIncluded": [
      "Transfer (als Gruppen- oder Privattransfer zubuchbar)",
      "Getränke außerhalb des Menüs",
      "Trinkgelder"
    ]
  },
  "balloon": {
    "image": "images/hot-air-balloon-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Marrakech-Haff-Day-Hot-Air-Balloon-Flight-600x600.webp",
    "title": "Heißluftballonfahrt zum Sonnenaufgang bei Marrakesch",
    "tag": "5 Stunden · Täglich · Privat",
    "pricing": {
      "person": 70,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "Ca. 5 Stunden insgesamt (Fahrt ca. 1 Stunde)",
    "distance": "Abholung ab Hotel oder Riad",
    "description": "Starten Sie am frühen Morgen zu einer Heißluftballonfahrt über die Umgebung von Marrakesch bei Sonnenaufgang. Nach der Landung erwartet Sie ein Frühstück und eine Teilnahmebestätigung.",
    "highlights": [
      "Heißluftballonfahrt am Morgen (ca. 1 Stunde)",
      "Blick über die Landschaft und Richtung Atlasgebirge",
      "Frühstück nach der Landung",
      "Teilnahmebestätigung"
    ],
    "includes": [
      "Abholung und Rücktransfer ab Hotel oder Riad",
      "Heißluftballonfahrt mit lizenziertem Team",
      "Frühstück nach der Landung",
      "Teilnahmebestätigung"
    ],
    "notIncluded": [
      "Fotos oder persönliche Extras",
      "Trinkgelder"
    ]
  },
  "horseback": {
    "image": "images/horseback-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Half-Day-Horseback-Riding-Tour-In-Marrakech-600x600.webp",
    "title": "Ausritt bei Marrakesch",
    "tag": "4 Stunden · Täglich · Privat",
    "pricing": {
      "person": 45,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "4 Stunden",
    "distance": "Ca. 15 km ab Zentrum Marrakesch",
    "description": "Unternehmen Sie einen geführten Ausritt in ruhiger Umgebung außerhalb des Stadtzentrums von Marrakesch, angepasst an Ihre Vorkenntnisse und inklusive einer Pause mit Minztee.",
    "highlights": [
      "Geführter Ausritt außerhalb der Stadt",
      "Passend für Einsteiger und erfahrene Reiter",
      "Pause mit Minztee",
      "Begleitung durch erfahrenes Personal"
    ],
    "includes": [
      "Ausritt mit Begleitung",
      "Sicherheitsausrüstung (Helm)",
      "Minztee"
    ],
    "notIncluded": [
      "Transfer zum Reitstall (auf Anfrage organisierbar)",
      "Trinkgelder"
    ]
  },
  "parachute": {
    "image": "images/parachute-600x600.webp",
    "wpFallback": "https://funny-excursions.com/wp-content/uploads/2019/08/Free-Fall-Parachute-Jump-Over-Marrakech-Atlas-Mountains-600x600.webp",
    "title": "Tandem-Fallschirmsprung bei Marrakesch",
    "tag": "Halbtags · Täglich · Privat",
    "pricing": {
      "person": 65,
      "transport": {
        "type": "contact"
      }
    },
    "duration": "Halbtags",
    "distance": "Abholung ab Hotel oder Riad",
    "description": "Erleben Sie einen Tandem-Fallschirmsprung in der Region Marrakesch gemeinsam mit einem erfahrenen Instruktor, inklusive Einweisung und Ausrüstung.",
    "highlights": [
      "Tandemsprung mit erfahrenem Instruktor",
      "Einweisung und Ausrüstung vor Ort",
      "Blick über die Region Marrakesch",
      "Optionales Foto-/Videopaket vor Ort"
    ],
    "includes": [
      "Einweisung vor dem Sprung",
      "Tandemsprung mit Instruktor",
      "Leihausrüstung",
      "Urkunde / Bestätigung"
    ],
    "notIncluded": [
      "Foto- und Videopaket (vor Ort zubuchbar)",
      "Transfer zum Sprungplatz (auf Anfrage zubuchbar)",
      "Trinkgelder"
    ]
  }
};

window.destData = destData;