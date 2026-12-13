export const profile = {
  "name": "Mohamed Rabii Simou",
  "role": "Doctoral researcher in Geography and Geomatics",
  "affiliations": [
    "Nantes Université (LETG)",
    "Hassan II University of Casablanca (GEOPEN)"
  ],
  "email": "simourabii19@gmail.com",
  "orcid": "https://orcid.org/0009-0009-4789-3620",
  "orcidId": "0009-0009-4789-3620",
  "portrait": "assets/mohamed-rabii-simou.jpg",
  "hero": "assets/les-sables-urban-chronology.jpg",
  "summary": "My doctoral research examines how coastal urban areas change over time. I use historical aerial photographs and satellite imagery to map the development of Les Sables-d’Olonne in France and Greater Agadir in Morocco. I combine image colourisation and segmentation with spatial analysis to measure the direction and timing of urban growth.",
  "additionalSummary": "My other work includes land-cover mapping from grayscale archives, satellite monitoring of forest degradation, greenhouse detection and GIS-based site selection. I also develop PRISCEO, a WebGIS prototype for searching and processing historical aerial photographs."
};

export const projects = [
  {
    "id": "archives",
    "title": "Mapping land cover from historical imagery",
    "subtitle": "A Landsat experiment with applications to two declassified archives",
    "question": "Does colour reconstruction improve urban land-cover segmentation from grayscale imagery?",
    "contribution": "Prepared paired Landsat grayscale and RGB data at 30 m. Compared four colourisation models, then evaluated U-Net++ with grayscale and attention-enhanced Pix2Pix inputs.",
    "finding": "On paired Landsat validation data, colourisation raised U-Net++ mIoU from 0.6094 to 0.9695 in Agadir and from 0.8956 to 0.9542 in Vendée. I applied the selected workflow to the historical images shown here.",
    "resultLabel": "Finding",
    "caption": "Prepared grayscale image, colour reconstruction, then predicted built-up areas.",
    "image": "assets/archive-colour-reconstruction.jpg",
    "link": "https://doi.org/10.3390/technologies13040158",
    "linkLabel": "First author, Technologies (2025)",
    "gallery": [
      {
        "image": "assets/archive-colour-reconstruction.jpg",
        "caption": "Les Sables-d’Olonne, Hexagon imagery (1975)"
      },
      {
        "image": "assets/archive-corona-agadir.jpg",
        "caption": "Agadir, Corona imagery (1967)"
      }
    ]
  },
  {
    "id": "sables",
    "title": "A century of urban growth in Les Sables-d’Olonne",
    "subtitle": "France, 1920–2024",
    "question": "How did the distribution of buildings change between the historic coastal core and inland neighbourhoods?",
    "contribution": "Harmonised five dates on a 1 m grid. Combined CIELAB colour reconstruction with few-shot adaptation for four historical dates, then converted the segmentation masks to roof polygons.",
    "finding": "Mapped roof area rose from 74.61 to 540.05 ha. The four coastal neighbourhoods’ share fell from 87.0% to 38.6% as inland neighbourhoods grew.",
    "resultLabel": "Finding",
    "caption": "The map groups buildings by the first date they appear in the available imagery.",
    "image": "assets/les-sables-urban-chronology.jpg",
    "link": "https://doi.org/10.3390/rs18101517",
    "linkLabel": "First author, Remote Sensing (2026)"
  },
  {
    "id": "agadir",
    "title": "Six decades of urban growth in Greater Agadir",
    "subtitle": "Morocco, 1967–2025",
    "question": "Where did Greater Agadir expand after reconstruction, and when did it grow fastest?",
    "contribution": "Harmonised the 1967 Corona scene and modern images from 2003, 2014 and 2025 on a 1.8 m grid. Adapted U-Net++ to 50 annotated historic tiles and measured mapped area by commune.",
    "finding": "Mapped built-up area grew from 196.42 to 3,040.68 ha, mainly southeastward. Of the three mapped intervals, 2014–2025 saw the fastest growth at 71.84 ha/year.",
    "resultLabel": "Finding",
    "caption": "The map groups buildings by the first date they appear in the available imagery.",
    "image": "assets/greater-agadir-urban-chronology.jpg",
    "link": "https://doi.org/10.2139/ssrn.6565979",
    "linkLabel": "First-author preprint and GeoAdvances 2026 presentation"
  },
  {
    "id": "prisceo",
    "title": "PRISCEO",
    "subtitle": "WebGIS prototype for historical aerial photography",
    "question": "Bring archive discovery, image alignment and review into one map workspace.",
    "contribution": "Built the FastAPI and Leaflet prototype. Users can search aerial survey missions by area and year, then align photographs to reference orthophotos and assemble mosaics.",
    "finding": "The workspace lets users compare dates, inspect pixel values and export georeferenced GeoTIFFs. It also prototypes colour reconstruction and land-cover segmentation.",
    "resultLabel": "Output",
    "caption": "PRISCEO workspace displaying a georeferenced aerial mosaic from 1923.",
    "image": "assets/prisceo-map-workspace.jpg",
    "link": "",
    "linkLabel": ""
  },
  {
    "id": "forest",
    "title": "Forest-cover change in Bouskoura",
    "subtitle": "Morocco, 1991–2021",
    "question": "How much forest cover did Bouskoura lose, and where did the losses occur?",
    "contribution": "Combined Landsat 5 TM and Sentinel-2B images with vegetation, water and built-up indices. Compared Random Forest, support vector machines and k-nearest neighbours.",
    "finding": "Used Random Forest to map the four dates. Mapped forest cover declined from 20.41 to 18.96 km², a net loss of 1.45 km².",
    "resultLabel": "Finding",
    "caption": "Forest-cover change between 1991, 2001, 2011 and 2021.",
    "image": "assets/bouskoura-forest-cover.jpg",
    "link": "https://doi.org/10.5194/isprs-archives-XLVIII-4-W9-2024-337-2024",
    "linkLabel": "First author, ISPRS Archives (2024)"
  },
  {
    "id": "greenhouses",
    "title": "Detecting plastic greenhouses in Morocco",
    "subtitle": "Satellite imagery and object detection",
    "question": "Can satellite imagery support an automated inventory of plastic greenhouses?",
    "contribution": "Assembled 426 satellite-image examples with manual greenhouse annotations. Trained and evaluated YOLOv5 using separate training, validation and test sets.",
    "finding": "Produced mapped locations and bounding boxes for greenhouse structures. Presented the work at the FSAC colloquium and online at Geoinformation Week in 2022.",
    "resultLabel": "Output",
    "caption": "Detection examples from the study. Red outlines mark detections. Yellow highlights an error.",
    "image": "assets/greenhouse-detection.jpg",
    "link": "https://doi.org/10.5194/isprs-archives-XLVIII-4-W6-2022-351-2023",
    "linkLabel": "First author, ISPRS Archives (2023)"
  },
  {
    "id": "mohammedia",
    "title": "GIS decision support in Mohammedia",
    "subtitle": "Spatial multicriteria analysis for infrastructure and tourism",
    "question": "How can spatial data guide the location of public facilities and a tourism route?",
    "contribution": "Combined multispectral imagery, elevation models, land-use data and GPS field observations. Used spatial multicriteria analysis to identify suitable sites for a wastewater treatment plant and a school.",
    "finding": "Produced two site suitability maps and proposed a 27 km route linking tourism sites.",
    "resultLabel": "Output",
    "caption": "Published suitability and route maps from the Mohammedia study.",
    "image": "assets/mohammedia-spatial-analysis.jpg",
    "link": "https://doi.org/10.5194/isprs-archives-XLVI-4-W3-2021-323-2022",
    "linkLabel": "First author, ISPRS Archives (2022)"
  }
];

export const publications = [
  {
    "title": "Reconstructing a Century of Urban Growth Through Deep Learning-Based Colorization and Segmentation of Historical Aerial and Satellite Imagery: Les Sables-d’Olonne, France (1920-2024)",
    "authors": "Simou, M. R., Maanan, M., Hammadi, A., Benayad, M., Rhinane, H., Maanan, M.",
    "venue": "Remote Sensing, 18(10), 1517",
    "year": 2026,
    "kind": "journal",
    "doi": "10.3390/rs18101517",
    "doiScope": "article",
    "url": "https://doi.org/10.3390/rs18101517",
    "ranking": "Q1 in JCR 2025 · Geosciences, Multidisciplinary",
    "firstAuthor": true
  },
  {
    "title": "New Approach for Mapping Land Cover from Archive Grayscale Satellite Imagery",
    "authors": "Simou, M. R., Maanan, M., Loulad, S., Maanan, M., Rhinane, H.",
    "venue": "Technologies, 13(4), 158",
    "year": 2025,
    "kind": "journal",
    "doi": "10.3390/technologies13040158",
    "doiScope": "article",
    "url": "https://doi.org/10.3390/technologies13040158",
    "ranking": "Q1 in JCR 2025 · Engineering, Multidisciplinary",
    "firstAuthor": true
  },
  {
    "title": "Using deep learning to create an enhanced basemap from RGB satellite images for urban planning",
    "authors": "Benayad, M., Simou, M. R., Rochd, A., Houran, N., Maanan, M., Rhinane, H.",
    "venue": "Natural Hazards Research, 6(2), 409-420",
    "year": 2026,
    "kind": "journal",
    "doi": "10.1016/j.nhres.2025.09.006",
    "doiScope": "article",
    "url": "https://doi.org/10.1016/j.nhres.2025.09.006",
    "ranking": "Q1 in Scopus CiteScore 2025 · Earth and Planetary Sciences (miscellaneous)",
    "firstAuthor": false
  },
  {
    "title": "Optimizing electric vehicle charging infrastructure powered by photovoltaics: A geospatial and multi-criteria analysis for sustainable urban mobility",
    "authors": "Benayad, M., Rochd, A., Elhamaoui, S., Babour, N., Benayad, F., Houran, N., Simou, M. R., Maanan, M., Rhinane, H.",
    "venue": "Results in Engineering, 27, 106456",
    "year": 2025,
    "kind": "journal",
    "doi": "10.1016/j.rineng.2025.106456",
    "doiScope": "article",
    "url": "https://doi.org/10.1016/j.rineng.2025.106456",
    "ranking": "Q1 in JCR 2025 · Engineering, Multidisciplinary",
    "firstAuthor": false
  },
  {
    "title": "Monitoring rural-urban transformation in the coastal region of Rabat-Sale-Kenitra, Morocco",
    "authors": "Loulad, S., Nguyen, T. T., Simou, M. R., Rhinane, H., Buerkert, A.",
    "venue": "PLOS ONE, 18(8), e0290829",
    "year": 2023,
    "kind": "journal",
    "doi": "10.1371/journal.pone.0290829",
    "doiScope": "article",
    "url": "https://doi.org/10.1371/journal.pone.0290829",
    "ranking": "Q1 in JCR 2023 · Multidisciplinary Sciences",
    "firstAuthor": false
  },
  {
    "title": "Monitoring Forest Degradation over Four Decades Using Remote Sensing and Machine Learning Classification Algorithms in Bouskoura, Morocco",
    "authors": "Simou, M. R., Houran, N., Benayad, M., Maanan, M., Loulad, S., Rhinane, H.",
    "venue": "ISPRS Archives, XLVIII-4/W9-2024, p. 337-342 (2024)",
    "year": 2024,
    "kind": "proceedings",
    "doi": "10.5194/isprs-archives-XLVIII-4-W9-2024-337-2024",
    "doiScope": "article",
    "url": "https://doi.org/10.5194/isprs-archives-XLVIII-4-W9-2024-337-2024",
    "ranking": "",
    "firstAuthor": true
  },
  {
    "title": "From Classical Analysis to AI: Tracing Methodological Evolution in Spatial Rural-Urban Transformation Studies",
    "authors": "Simou, M. R., Loulad, S., El Faraj, Z., Benayad, M., Maanan, M., Rhinane, H.",
    "venue": "WUST Publishing House, ISAG 2024 proceedings, p. 18–22",
    "year": 2024,
    "kind": "proceedings",
    "doi": "10.37190/ISAG2024",
    "doiScope": "volume",
    "url": "https://doi.org/10.37190/ISAG2024",
    "ranking": "",
    "firstAuthor": true
  },
  {
    "title": "Using YOLOv5 to Detect Plastic Greenhouses in Morocco",
    "authors": "Simou, M. R., Loulad, S., Aamir, Z., Maanan, M., Rhinane, H.",
    "venue": "ISPRS Archives, XLVIII-4/W6-2022, p. 351-354 (2023)",
    "year": 2023,
    "kind": "proceedings",
    "doi": "10.5194/isprs-archives-XLVIII-4-W6-2022-351-2023",
    "doiScope": "article",
    "url": "https://doi.org/10.5194/isprs-archives-XLVIII-4-W6-2022-351-2023",
    "ranking": "",
    "firstAuthor": true
  },
  {
    "title": "The Role of GIS in Addressing Environmental, Social and Touristic Challenges in Mohammedia City, Morocco",
    "authors": "Simou, M. R., Rhinane, H., Maanan, M.",
    "venue": "ISPRS Archives, XLVI-4/W3-2021, 323-327",
    "year": 2022,
    "kind": "proceedings",
    "doi": "10.5194/isprs-archives-XLVI-4-W3-2021-323-2022",
    "doiScope": "article",
    "url": "https://doi.org/10.5194/isprs-archives-XLVI-4-W3-2021-323-2022",
    "ranking": "",
    "firstAuthor": true
  },
  {
    "title": "Geospatial Analysis of Electric Vehicle Charging Infrastructure Deployment: Evaluation of Technical Factors via Artificial Intelligence",
    "authors": "Benayad, M., Rochd, A., Houran, N., Simou, M. R., Maanan, M., Rhinane, H.",
    "venue": "Advances in Geoinformation Sciences, LNGC, Springer, 2025, p. 53-68",
    "year": 2025,
    "kind": "proceedings",
    "doi": "10.1007/978-3-031-86654-8_5",
    "doiScope": "article",
    "url": "https://doi.org/10.1007/978-3-031-86654-8_5",
    "ranking": "",
    "firstAuthor": false
  },
  {
    "title": "Deep Learning Semantic Segmentation for Gully Erosion Detection in Northern Morocco Using Segformer Model",
    "authors": "El Kihel, M., Ouallali, A., Simou, M. R., Aafir, S., Saafadi, L.",
    "venue": "Proceedings of the 4th International Conference on Advances in Communication Technology and Computer Engineering (ICACTCE’24), vol. 2, LNNS 1313, Springer, 2025, p. 621-630",
    "year": 2025,
    "kind": "proceedings",
    "doi": "10.1007/978-3-031-94623-3_53",
    "doiScope": "article",
    "url": "https://doi.org/10.1007/978-3-031-94623-3_53",
    "ranking": "",
    "firstAuthor": false
  },
  {
    "title": "Integration of Deep Learning Models for Vehicle Counting: Towards Optimized Planning of Urban Charging Infrastructures",
    "authors": "Benayad, M., Rochd, A., Houran, N., Simou, M. R., Maanan, M., Rhinane, H.",
    "venue": "ISPRS Archives, XLVIII-4/W9-2024, p. 77-82 (2024)",
    "year": 2024,
    "kind": "proceedings",
    "doi": "10.5194/isprs-archives-XLVIII-4-W9-2024-77-2024",
    "doiScope": "article",
    "url": "https://doi.org/10.5194/isprs-archives-XLVIII-4-W9-2024-77-2024",
    "ranking": "",
    "firstAuthor": false
  },
  {
    "title": "Semantic Segmentation Using SegFormer for Precise Building Damage Identification: Case Study Marrakech Earthquake, Morocco",
    "authors": "Zair, H., Zouhri, S., Loulad, S., Simou, M. R., Boutarouine, H., Maanan, M., Rhinane, H.",
    "venue": "WUST Publishing House, ISAG 2024 proceedings, p. 68–73",
    "year": 2024,
    "kind": "proceedings",
    "doi": "10.37190/ISAG2024",
    "doiScope": "volume",
    "url": "https://doi.org/10.37190/ISAG2024",
    "ranking": "",
    "firstAuthor": false
  },
  {
    "title": "Temperature Forecasting in Morocco Using Machine Learning: Optimization for Solar Energy Applications",
    "authors": "Benayad, M., Rochd, A., Houran, N., Simou, M. R., Rhinane, H.",
    "venue": "Digital Technologies and Applications, LNNS 1101, Springer, 2024, p. 369-383",
    "year": 2024,
    "kind": "proceedings",
    "doi": "10.1007/978-3-031-68675-7_36",
    "doiScope": "article",
    "url": "https://doi.org/10.1007/978-3-031-68675-7_36",
    "ranking": "",
    "firstAuthor": false
  },
  {
    "title": "Using GIS Data and Machine Learning for Mineral Mapping. Study Case, Bou Skour Eastern Anti-Atlas, Morocco",
    "authors": "Houran, N., Ait Raoui, H., Maanan, M., Aabi, A., Simou, M. R., Rhinane, H.",
    "venue": "ISPRS Archives, XLVIII-4/W6-2022, p. 423-430 (2023)",
    "year": 2023,
    "kind": "proceedings",
    "doi": "10.5194/isprs-archives-XLVIII-4-W6-2022-423-2023",
    "doiScope": "article",
    "url": "https://doi.org/10.5194/isprs-archives-XLVIII-4-W6-2022-423-2023",
    "ranking": "",
    "firstAuthor": false
  }
];

export const teaching = [
  {
    "institution": "Nantes Université",
    "group": "Nantes",
    "title": "Field survey and data processing",
    "subtitle": "Master 1 GAED, IGARUN",
    "description": "In the Pen Bron practical, students filtered GPS field observations in QGIS, built a 50 cm terrain model and extracted a profile across the dune."
  },
  {
    "institution": "Nantes Université",
    "group": "Nantes",
    "title": "Python for GIS",
    "subtitle": "Master 2 GER, IGARUN",
    "description": "Students used GeoPandas to reproject data, build buffers and join points to polygons before exporting a map."
  },
  {
    "institution": "Nantes Université",
    "group": "Nantes",
    "title": "GIS and cartography",
    "subtitle": "Master 1 Sport Management, UFR STAPS",
    "description": "Introductory QGIS practicals on organising spatial data, using map layers and preparing a map layout."
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Undergraduate",
    "title": "Digital cartography and spatial analysis",
    "subtitle": "BG, semester 5, 22 h of practicals, 2026–2027",
    "description": ""
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Undergraduate",
    "title": "Geomatics and geostatistics",
    "subtitle": "BG, semester 4, 30 h of tutorials and practicals, 2025–2026",
    "description": ""
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Undergraduate",
    "title": "Geo-informatics",
    "subtitle": "STU, semester 4, 15 h each spring in 2023–2024 and 2024–2025",
    "description": "Practicals on georeferencing scanned maps, digitising features and laying out maps."
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Undergraduate",
    "title": "Remote sensing and digital cartography",
    "subtitle": "STU, semester 6, 30 h each spring in 2023–2024 and 2024–2025",
    "description": "Practicals in satellite image processing and digital mapping."
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Specialised",
    "title": "Google Earth Engine and AI",
    "subtitle": "Master SIGGT, 20 h of practicals in English, 2024–2025",
    "description": "Students classified land cover in Google Earth Engine and used accuracy measures to review their maps."
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Specialised",
    "title": "Remote sensing and image processing in QGIS",
    "subtitle": "Professional degree in Geoinformatics and Territorial Management, 30 h, 2024–2025",
    "description": ""
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Specialised",
    "title": "Introduction to GIS and remote sensing",
    "subtitle": "Master SIGGT, 20 h in English, 2023–2024",
    "description": ""
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Specialised",
    "title": "Digital Skills",
    "subtitle": "MIP, 15 h of online practicals, 2023–2024",
    "description": "The practicals covered document formatting in Word and analysis in Excel. The course materials include an exercise on generative AI."
  },
  {
    "institution": "Hassan II University of Casablanca",
    "group": "Supervision",
    "title": "Lithological mapping of the Sidi Ifni inlier",
    "subtitle": "STU Quarries and Mines, 36 h of co-supervision, spring 2024",
    "description": "Co-supervised the undergraduate final-year project, presented on 20 June 2024. The project used JavaScript and Random Forest to classify Sentinel-2A multispectral imagery. The student compared the resulting map with a reference geological map."
  }
];

export const events = [
  {
    "id": "ifrane-keynote",
    "title": "AI Summer School · Invited keynote",
    "subtitle": "Al Akhawayn University, Ifrane · July 2026",
    "talk": "GeoAI for Smart Cities: Deep Learning from Historical Imagery to Predictive Digital Twins",
    "image": "assets/ifrane-keynote.jpg",
    "alt": "Group photo at the AI Summer School in Ifrane"
  },
  {
    "id": "nantes-risk-conference",
    "title": "Integrated Approaches for Risk Management",
    "subtitle": "Nantes · December 2025",
    "talk": "AI-Driven Analysis of Coastal Rural–Urban Dynamics and Risk Exposure",
    "image": "assets/nantes-risk-conference.jpg",
    "alt": "Audience and speaker at the risk management conference in Nantes"
  },
  {
    "id": "medgu-barcelona",
    "title": "Mediterranean Geosciences Union",
    "subtitle": "Barcelona · November 2024",
    "talk": "Land-cover mapping from grayscale satellite archives using Pix2Pix conditional GANs",
    "image": "assets/medgu-barcelona.jpg",
    "alt": "Participants at the Mediterranean Geosciences Union in Barcelona"
  },
  {
    "id": "geoadvances-marrakech",
    "title": "GeoAdvances 2025",
    "subtitle": "Marrakech · May 2025",
    "talk": "An improved Pix2Pix approach for colourising historical grayscale satellite imagery",
    "image": "assets/geoadvances-marrakech.jpg",
    "alt": "Participants at GeoAdvances 2025 in Marrakech"
  },
  {
    "id": "isag-wroclaw",
    "title": "International Symposium on Applied Geoinformatics",
    "subtitle": "Wrocław · May 2024",
    "talk": "From classical analysis to AI in studies of rural–urban transformation",
    "image": "assets/isag-wroclaw.jpg",
    "alt": "Presenting at the International Symposium on Applied Geoinformatics in Wrocław"
  },
  {
    "id": "geoadvances-istanbul",
    "title": "GeoAdvances 2024",
    "subtitle": "Istanbul · January 2024",
    "talk": "Monitoring forest degradation in Bouskoura with satellite imagery and machine learning",
    "image": "assets/geoadvances-istanbul.jpg",
    "alt": "Presenting at GeoAdvances 2024 in Istanbul"
  },
  {
    "id": "fsac-geoinformation-colloquium",
    "title": "Geoinformation Scientific Colloquium",
    "subtitle": "FSAC, Casablanca · June 2022",
    "talk": "Land-cover mapping with GANs and detecting plastic greenhouses with YOLOv5",
    "image": "assets/fsac-geoinformation-colloquium.jpg",
    "alt": "Group photo at the Geoinformation Scientific Colloquium in Casablanca"
  },
  {
    "id": "ictp-applied-machine-learning",
    "title": "Applied Machine Learning",
    "subtitle": "ICTP, Trieste · 2024",
    "talk": "Poster presentation",
    "image": "assets/ictp-applied-machine-learning.jpg",
    "alt": "Standing beside the research poster at ICTP in Trieste"
  },
  {
    "id": "ieee-climate-hackathon",
    "title": "IEEE WIE ILS Climate Change Hackathon",
    "subtitle": "Al Akhawayn University, Ifrane · November 2023",
    "talk": "Smart Region Management team project",
    "image": "assets/ieee-climate-hackathon.jpg",
    "alt": "At the IEEE WIE Climate Change Hackathon in Ifrane"
  },
  {
    "id": "ictp-foundation-models",
    "title": "Foundation Models for Scientific Discovery",
    "subtitle": "ICTP, Trieste · July 2025",
    "talk": "Scientific training",
    "image": "assets/ictp-foundation-models.jpg",
    "alt": "Group photo at the ICTP training programme on foundation models"
  },
  {
    "id": "generative-ai-winter-school",
    "title": "Generative AI Winter School",
    "subtitle": "École Centrale Casablanca · 2024",
    "talk": "Scientific training",
    "image": "assets/generative-ai-winter-school.jpg",
    "alt": "At the Generative AI Winter School at École Centrale Casablanca"
  },
  {
    "id": "ictp-scientific-computing",
    "title": "The Future of Scientific Computing",
    "subtitle": "ICTP, Trieste · 2024",
    "talk": "Scientific training",
    "image": "assets/ictp-scientific-computing.jpg",
    "alt": "Scientific computing lecture at ICTP in Trieste"
  },
  {
    "id": "moroccoai-summer-school",
    "title": "AI Summer School",
    "subtitle": "MoroccoAI and Al Akhawayn University · 2023",
    "talk": "Scientific training",
    "image": "assets/moroccoai-summer-school.jpg",
    "alt": "Lecture at the AI Summer School"
  },
  {
    "id": "geoadvances-organising",
    "title": "GeoAdvances organising committee",
    "subtitle": "Marrakech · May 2025",
    "talk": "Conference organisation",
    "image": "assets/geoadvances-organising.jpg",
    "alt": "Conference reception during GeoAdvances in Marrakech"
  }
];

export const mobility = [
  {
    "title": "Nantes Université, LETG",
    "subtitle": "9 September to 13 December 2024",
    "description": "First doctoral research stay. Worked on historical remote sensing and prepared the MedGU 2024 presentation in Barcelona."
  },
  {
    "title": "Nantes Université, LETG",
    "subtitle": "2025",
    "description": "Second research stay under the joint doctorate, supported by French research mobility funding."
  },
  {
    "title": "University of Kassel",
    "subtitle": "October 2022 to March 2023",
    "description": "Erasmus+ exchange in Sustainable International Agriculture. Coursework included GIS and remote sensing for agriculture."
  }
];

export const distinctions = [
  {
    "title": "Third place · IEEE WIE Climate Change Hackathon",
    "subtitle": "Team project Smart Region Management · 2023",
    "description": ""
  },
  {
    "title": "CNRST PASS Doctoral Scholarship",
    "subtitle": "Doctoral monitor scholarship · 2024–2027",
    "description": ""
  },
  {
    "title": "Master’s Excellence Scholarship",
    "subtitle": "Faculty of Sciences Aïn Chock · 2020",
    "description": ""
  }
];

export const technicalSkills = [
  {
    "title": "Computer vision",
    "subtitle": "Python, PyTorch, TensorFlow and scikit-learn",
    "description": "Trained and evaluated Pix2Pix for colourisation, U-Net++ for semantic segmentation and YOLOv5 for object detection. Adapted models to old imagery with few labelled examples."
  },
  {
    "title": "Image processing and Earth observation",
    "subtitle": "QGIS, ArcGIS Pro and Google Earth Engine",
    "description": "Georeferenced and mosaicked historical images. Derived spectral indices and compared land cover across dates from Landsat and Sentinel imagery."
  },
  {
    "title": "Spatial analysis and data processing",
    "subtitle": "GDAL, Rasterio and GeoPandas",
    "description": "Processed raster and vector datasets, converted segmentation masks to building polygons and measured change by neighbourhood or commune. Used multicriteria analysis for site selection."
  },
  {
    "title": "Web mapping and software development",
    "subtitle": "FastAPI, JavaScript and Leaflet",
    "description": "Built PRISCEO’s archive search, georeferencing and map comparison tools. The prototype exports georeferenced mosaics as GeoTIFFs."
  }
];

export const education = [
  {
    "title": "Joint PhD in Geography and Geomatics",
    "subtitle": "Nantes Université and UH2C, in progress since 2022",
    "description": "Doctoral work with LETG and GEOPEN on coastal urban growth in France and Morocco. Supervised by Mohamed Maanan and Mehdi Maanan."
  },
  {
    "title": "Master’s in GIS and Territorial Management",
    "subtitle": "Hassan II University of Casablanca, 2020–2022",
    "description": "Final-year research at the Faculty of Sciences Aïn Chock on land-cover mapping from grayscale imagery with Pix2Pix."
  },
  {
    "title": "Professional Bachelor’s in Building and Public Works",
    "subtitle": "Hassan II University of Casablanca, 2017–2020",
    "description": ""
  }
];

export const teachingSamples = [
  {
    "title": "GeoPandas worksheet for the Master in Environment and Risk Management",
    "image": "assets/teaching-geopandas.jpg"
  },
  {
    "title": "QGIS practical for the Master in Sport Management",
    "image": "assets/teaching-qgis-sport-management.jpg"
  },
  {
    "title": "STU S4 practical on map layout",
    "image": "assets/teaching-map-layout.jpg"
  }
];
