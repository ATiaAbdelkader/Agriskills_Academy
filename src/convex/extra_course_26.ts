import type { CourseModule } from "./schema";

type ExtraCourse = {
  category: string;
  title: string;
  description: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

/**
 * Course 26: Smart Farming & Data-Driven Agriculture
 * Based on GrowNextGen curriculum
 */

export const extraCourse26: ExtraCourse = {
  title: "Smart Farming & Data-Driven Agriculture",
  description:
    "Master precision agriculture technologies including IoT sensors, GPS guidance, drone monitoring, data analytics, and decision support systems.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 37,
  order: 26,
  instructor: "Rafael Mwangi",
  instructorTitle: "Application Technology Specialist",
  modules: [
    {
      title: "Introduction to Smart Farming",
      objectives: [
        "Remember — define smart farming and name its core technologies.",
        "Understand — explain how data flows from sensor to decision.",
        "Apply — map a smart-farming stack onto a real farm operation.",
        "Evaluate — judge which farm decisions benefit most from data.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Smart farming (precision agriculture) uses technology to observe, measure, and respond to variability within and between fields. Traditional farming treats an entire field uniformly — the same seed rate, fertilizer amount, and water application everywhere. Smart farming recognizes that a single 100-acre field may contain 5-8 distinct management zones with different soil types, drainage patterns, organic matter levels, and yield potential. By managing each zone according to its specific needs, farmers reduce waste, increase yields, and lower environmental impact.",
        },
        {
          type: "paragraph",
          text: "The economics are compelling. GPS auto-steer reduces overlap waste by 5-10% on seed, fertilizer, and chemicals. Variable-rate fertilization applies nutrients only where needed, saving 10-20% on fertilizer costs while maintaining or increasing yields. Soil moisture sensors reduce water use by 20-30% by enabling precision irrigation. For a 500-acre corn farm spending $300/acre on inputs, these savings total $75,000-$150,000 per year — often paying for the technology investment within the first season.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=8Cda6QTnfbY",
          caption: "What is smart agriculture? Sensors, data, and connected farms.",
          summary: "An introduction to smart agriculture and connected farms. It explains how sensors and data support better farm decisions.",
        },
        {
          type: "paragraph",
          text: "Smart farming rests on four pillars working as an integrated pipeline. Sensing collects raw data from soil sensors, weather stations, GPS equipment, satellite imagery, and drone cameras. Computing processes this data through farm management software, GIS mapping, and statistical analysis into actionable insights — management zone maps, yield predictions, disease alerts. Acting applies variable-rate treatments using GPS-guided equipment, precision sprayers, and automated irrigation controllers. Tracking monitors results through yield monitors, post-application scouting, and seasonal comparison to refine strategies for the next cycle.",
        },
        {
          type: "code",
          text: "SMART FARMING DATA PIPELINE\n\nSENSING (collect data):\n  Soil sensors: moisture, temperature, EC, pH\n  Weather stations: temp, humidity, rainfall, wind, solar radiation\n  GPS equipment: field boundaries, as-applied maps\n  Satellite imagery: NDVI, crop health across large areas\n  Drone imagery: high-resolution crop scouting\n  Yield monitors: actual harvest data per zone\n\nCOMPUTING (process into insights):\n  QGIS / ArcGIS: spatial analysis and mapping\n  Farm management software: record-keeping and planning\n  Statistical tools: R, Python, spreadsheets\n  Machine learning: yield prediction, disease detection\n\nACTING (apply precision treatments):\n  Variable-rate seeding: match population to soil potential\n  Variable-rate fertilization: apply nutrients by zone\n  Section control: auto on/off to prevent overlap\n  Precision irrigation: water by zone based on sensor data\n\nTRACKING (monitor and refine):\n  Yield maps: compare actual vs predicted\n  Post-scouting: verify treatments worked\n  Season comparison: track improvement over years\n  ROI calculation: measure technology payback",
        },
        {
          type: "note",
          tone: "info",
          text: "Smart farming is not about replacing farmer knowledge — it is about amplifying it. The best results come from combining technology data with experienced observation. A sensor says soil moisture is 22%; the farmer knows that field has a wet corner that always floods in spring. The combination makes better decisions than either alone.",
        },
        {
          type: "list",
          items: [
            "Smart farming manages field variability zone-by-zone instead of treating entire fields uniformly.",
            "The four pillars are Sensing, Computing, Acting, and Tracking — forming an integrated data pipeline.",
            "GPS auto-steer saves 5-10% on seed, fertilizer, and chemical by reducing overlap waste.",
            "Variable-rate fertilization saves 10-20% while maintaining or increasing yields.",
            "Soil moisture sensors reduce water use by 20-30% through precision irrigation.",
            "Technology payback is typically within the first season for most precision ag investments.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "FAO - Digital Agriculture and AI",
            url: "https://www.fao.org/innovation/digital-agriculture-and-ai-innovation/en",
            note: "The UN food agency's framework tying precision farming, data and market access together.",
          },
          {
            label: "OpenTEAM - Open Technology Ecosystem for Agricultural Management",
            url: "https://openteam.community/",
            note: "The open interoperability community connecting farm data tools - a map of the smart-farm landscape.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Smart Farming Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why does smart farming manage fields in zones rather than treating the entire field uniformly?",
              options: [
                "Uniform treatment is more environmentally friendly",
                "Zones are only relevant in greenhouse farming",
                "It is easier to program uniform application rates",
                "Fields contain variable soil types, drainage, and yield potential across different areas",
              ],
              answerIndex: 3,
            },
            {
              question: "For a 500-acre corn farm spending $300/acre on inputs, how much could GPS auto-steer, VRT, and sensor irrigation save per year?",
              options: [
                "$75,000-$150,000",
                "Nothing — technology costs exceed savings",
                "$5,000-$10,000",
                "$15,000-$30,000",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the most important factor in getting good results from smart farming technology?",
              options: [
                "Buying the most expensive equipment available",
                "Combining technology data with experienced farmer observation",
                "Using only commercial (non-open-source) software",
                "Collecting as much data as possible without analyzing it",
              ],
              answerIndex: 1,
            },
            {
              question: "Which pillar of smart farming converts raw sensor data into management zone maps and yield predictions?",
              options: [
                "Tracking",
                "Sensing",
                "Computing",
                "Acting",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "IoT Sensors & Data Collection",
      objectives: [
        "Remember — list the main sensor types used on farms.",
        "Understand — explain what each sensor measures and where its accuracy limits are.",
        "Apply — place and maintain sensors to get trustworthy data.",
        "Analyze — spot bad sensor readings and decide whether to trust them.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Internet of Things (IoT) sensors are the foundation of smart farming — they provide the real-time data that drives every precision decision. The five essential farm sensor categories are: (1) Soil moisture sensors — measure volumetric water content at root depth (typically 10-30 cm), enabling irrigation scheduling that matches actual crop needs rather than calendar schedules; (2) Temperature sensors — track air and soil temperature, critical for planting date decisions, frost warnings, and disease prediction models; (3) Humidity sensors — monitor relative humidity for disease risk assessment (most fungal diseases require >85% humidity); (4) Light sensors — measure photosynthetically active radiation (PAR, 400-700 nm wavelength) to assess light interception and canopy development; (5) EC (electrical conductivity) sensors — measure soil salinity, which increases with poor irrigation management and affects salt-sensitive crops.",
        },
        {
          type: "paragraph",
          text: "Sensor connectivity determines network range, power consumption, and data bandwidth. LoRaWAN (Long Range Wide Area Network) is ideal for farm-wide deployments: it transmits small data packets up to 15 km line-of-sight with sensors running on a single battery for 3-5 years. Zigbee creates short-range mesh networks (10-100 m per hop) where sensors relay data through each other — good for greenhouse monitoring. Bluetooth Low Energy (BLE) works for close-range communication (10-30 m) — useful for handheld scanning of individual sensor nodes. Cellular (4G/5G) provides high bandwidth for camera data and real-time video but requires ongoing subscription costs and has power limitations for remote sensors.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vK6FGJnasno",
          caption: "Smart farming sensors \u2014 the types of sensors used in agriculture.",
          summary: "A guide to the types of sensors used in smart farming. It explains what each sensor measures and how it helps on a farm.",
        },
        {
          type: "paragraph",
          text: "Edge computing processes data locally at the sensor or gateway rather than sending everything to the cloud. This matters for time-sensitive decisions: a frost alarm needs to trigger an irrigation system within seconds, not wait for a cloud server to process the data and send a command back. Edge devices (Raspberry Pi, Arduino with WiFi) can run simple decision algorithms locally while sending summary data to the cloud for long-term analysis. This hybrid approach — edge for immediate action, cloud for strategic analysis — is the most efficient architecture for farm IoT networks.",
        },
        {
          type: "code",
          text: "FARM IoT SENSOR NETWORK ARCHITECTURE\n\nSENSOR LAYER (in the field):\n  Soil moisture probes: $30-200 per node (capacitance vs TDR)\n  Weather stations: $200-2,000 (personal vs commercial grade)\n  Camera traps: $50-150 (wildlife monitoring, crop scouting)\n  pH/EC probes: $50-300 (soil chemistry monitoring)\n\nCOMMUNICATION LAYER (data transport):\n  LoRaWAN: 15 km range, years of battery life, low bandwidth\n  Zigbee: 10-100 m hops, mesh relay, good for greenhouses\n  BLE: 10-30 m range, handheld scanning, very low power\n  Cellular 4G/5G: High bandwidth for cameras, subscription cost\n\nEDGE LAYER (local processing):\n  Raspberry Pi: $35-75, runs decision algorithms locally\n  Arduino: $10-25, simple threshold-based automation\n  Purpose: frost alarms, irrigation triggers, immediate alerts\n\nCLOUD LAYER (strategic analysis):\n  Data storage and long-term trend analysis\n  Machine learning model training\n  Multi-season comparison and benchmarking\n  Remote monitoring dashboard access",
        },
        {
          type: "note",
          tone: "info",
          text: "DIY sensor networks using Arduino and LoRaWAN cost under $50 per node and can monitor soil moisture, temperature, and humidity across an entire farm. The open-source Farm-Data-Relay-System project provides free firmware for building custom farm sensor nodes.",
        },
        {
          type: "list",
          items: [
            "Soil moisture sensors measure water content at root depth, enabling precision irrigation scheduling.",
            "LoRaWAN provides 15 km range with sensors running on a single battery for 3-5 years.",
            "Edge computing processes data locally for time-sensitive decisions (frost alarms, irrigation triggers).",
            "Humidity sensors above 85% trigger disease risk alerts for fungal pathogens.",
            "DIY Arduino/LoRaWAN sensor nodes cost under $50 per node for farm-wide monitoring.",
            "Hybrid architecture — edge for immediate action, cloud for strategic analysis — is most efficient.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UMN Extension - Soil Moisture Sensors for Irrigation Scheduling",
            url: "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/irrigation/soil-moisture-sensors-irrigation-scheduling",
            note: "How sensor types work, where to place them and how to turn readings into irrigation decisions.",
          },
          {
            label: "Low-Cost IoT-Enabled Agrometeorological Stations (open access)",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12526549/",
            note: "Field evaluation of affordable weather/soil stations - what cheap IoT hardware can and can't do.",
          },
          ],
        },
        {
          type: "quiz",
          title: "IoT Sensors & Data Collection",
          passPercent: 60,
          questions: [
            {
              question: "Why is edge computing important for farm IoT rather than sending all data to the cloud?",
              options: [
                "Cloud servers cannot process sensor data",
                "Edge computing uses less internet bandwidth",
                "Edge computing is always cheaper than cloud computing",
                "Time-sensitive decisions like frost alarms need responses in seconds, not the delay of cloud round-trips",
              ],
              answerIndex: 3,
            },
            {
              question: "A farmer wants to monitor soil moisture across 500 acres with battery-powered sensors lasting 3+ years. Which technology is most suitable?",
              options: [
                "LoRaWAN (15 km range, multi-year battery life)",
                "Zigbee (10-100 m per hop, mesh relay)",
                "Bluetooth Low Energy (10-30 m range)",
                "WiFi (100 m range, high power consumption)",
              ],
              answerIndex: 0,
            },
            {
              question: "At what humidity level do most fungal crop diseases become a serious risk?",
              options: [
                "Below 50% relative humidity",
                "Between 60-70% relative humidity",
                "Above 85% relative humidity",
                "Humidity does not affect fungal disease risk",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the approximate cost of a DIY Arduino/LoRaWAN soil sensor node?",
              options: [
                "Over $2,000 per node",
                "Under $50 per node",
                "$100-300 per node",
                "$500-1,000 per node",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "GPS Technology & Auto-Steer Systems",
      objectives: [
        "Remember — explain the GPS accuracy levels from recreational to RTK.",
        "Understand — explain how auto-steer reduces overlap and compaction.",
        "Apply — configure guidance for a field operation with correct passes.",
        "Evaluate — compare GPS upgrade costs against measured input savings.",
      ],
      content: [
        {
          type: "paragraph",
          text: "GPS (Global Positioning System) enables centimeter-level accuracy in field operations. Standard GPS provides 2-5 meter accuracy — sufficient for navigation but not for precision planting or controlled traffic farming. DGPS (Differential GPS) improves to 30-50 cm by using ground-based correction stations. RTK (Real-Time Kinematic) GPS achieves sub-inch (1-2 cm) accuracy by using a local base station or network correction signal to eliminate satellite positioning errors in real time. This precision enables exact planting rows, controlled traffic farming (limiting wheel tracks to permanent lanes), and variable-rate application with zone-specific accuracy.",
        },
        {
          type: "paragraph",
          text: "Auto-steer systems use RTK GPS to guide tractors along precise paths with sub-inch repeatability. The benefits are threefold: (1) Overlap reduction — automated guidance prevents double-application of seed, fertilizer, and chemicals on headlands and previously covered areas, saving 5-10% on inputs; (2) Operator fatigue reduction — the driver monitors systems instead of steering, enabling longer productive hours; (3) Controlled traffic farming — confining wheel tracks to permanent lanes reduces soil compaction across 80-90% of the field, improving root growth, water infiltration, and yields by 5-10%.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=LIWkikY6CUE",
          caption: "Autosteer and GPS \u2014 how guidance systems steer field machinery.",
          summary: "A short explainer on autosteer and GPS guidance for farm machinery. It shows how guidance systems steer equipment across a field.",
        },
        {
          type: "paragraph",
          text: "Variable-Rate Technology (VRT) applies inputs at different rates across a field based on prescription maps. The process: (1) Collect multi-year yield monitor data to identify high, medium, and low productivity zones; (2) Overlay with soil type maps, topography, and sensor data; (3) Create management zones (typically 3-8 per field); (4) Assign application rates to each zone (e.g., high-yield zones get 200 lb N/acre, low-yield zones get 120 lb N/acre); (5) Export as a shapefile loaded into VRT-equipped spreaders or planters. Section control automatically turns planter or sprayer sections on/off to prevent double-application on headlands and point rows.",
        },
        {
          type: "code",
          text: "GPS ACCURACY LEVELS FOR FARMING\n\nStandard GPS: 2-5 m accuracy\n  Use: Field boundary mapping, basic navigation\n  Cost: Included in most modern tractors\n\nDGPS (Differential GPS): 30-50 cm accuracy\n  Use: Broad-acre seeding, general guidance\n  Cost: $1,000-3,000 receiver upgrade\n\nRTK GPS: 1-2 cm (sub-inch) accuracy\n  Use: Controlled traffic, precision planting, auto-steer\n  Cost: $5,000-15,000 (base station + receiver)\n  Repeatability: Can follow same path year after year\n\nCONTROLLED TRAFFIC FARMING:\n  Confine wheels to permanent lanes (typically 30m spacing)\n  80-90% of field surface remains uncompacted\n  Benefits: Better root growth, water infiltration, 5-10% yield increase\n  Requires: RTK GPS for precise lane placement each season\n\nVARIABLE-RATE APPLICATION:\n  Input: Yield map + soil map + sensor data\n  Process: Create 3-8 management zones per field\n  Output: Shapefile loaded into VRT equipment\n  Savings: 10-20% on fertilizer, 5-10% on seed",
        },
        {
          type: "note",
          tone: "info",
          text: "Open-source auto-steer systems like AgOpenGPS make precision farming accessible to small-scale farmers. AgOpenGPS uses an RTK GPS receiver ($500-1,000) connected to an Arduino-based steering controller ($50-100) to achieve sub-inch auto-steer on any tractor — at 10-20% the cost of commercial systems.",
        },
        {
          type: "list",
          items: [
            "RTK GPS provides sub-inch (1-2 cm) accuracy — essential for controlled traffic farming and auto-steer.",
            "Auto-steer reduces overlap waste by 5-10% on seed, fertilizer, and chemical inputs.",
            "Controlled traffic farming confines wheels to permanent lanes, leaving 80-90% of soil uncompacted.",
            "Variable-rate technology applies inputs at different rates across management zones using prescription maps.",
            "Section control automatically turns equipment sections on/off to prevent double-application on headlands.",
            "AgOpenGPS provides open-source auto-steer at 10-20% the cost of commercial systems.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Nebraska Extension EC706 - Satellite-Based Auto-Guidance",
            url: "https://extensionpubs.unl.edu/publication/ec706/na/pdf/view",
            note: "How GPS auto-guidance works, accuracy levels and the components that steer the machine.",
          },
          {
            label: "Clemson Extension Precision Agriculture - Extension Guides",
            url: "https://www.clemson.edu/extension/precision-agriculture/extensionguides.html",
            note: "GPS guidance basics plus in-field tips for getting started with guidance systems.",
          },
          ],
        },
        {
          type: "quiz",
          title: "GPS & Auto-Steer",
          passPercent: 60,
          questions: [
            {
              question: "Why is standard GPS (2-5 m accuracy) insufficient for controlled traffic farming?",
              options: [
                "Standard GPS cannot connect to tractors",
                "Controlled traffic requires sub-inch repeatability year after year to keep wheel tracks in permanent lanes",
                "Standard GPS only works during daytime hours",
                "Controlled traffic farming does not use GPS at all",
              ],
              answerIndex: 1,
            },
            {
              question: "A farmer creates a prescription map that applies 200 lb N/acre in high-yield zones and 120 lb N/acre in low-yield zones. What is the primary benefit?",
              options: [
                "It ensures all zones receive exactly the same nutrients",
                "It makes the field look more uniform from the air",
                "It reduces total fertilizer use by 10-20% while maintaining or increasing overall yield",
                "It eliminates the need for soil testing",
              ],
              answerIndex: 2,
            },
            {
              question: "How does controlled traffic farming improve yields?",
              options: [
                "By using wider tires that spread weight more evenly across the entire field",
                "By reducing the number of passes needed per season",
                "By compacting more soil to support heavier equipment",
                "By confining wheels to permanent lanes, leaving 80-90% of soil uncompacted for better root growth",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the approximate cost advantage of open-source AgOpenGPS vs commercial auto-steer systems?",
              options: [
                "AgOpenGPS costs 10-20% of commercial system prices",
                "AgOpenGPS is free but requires no hardware",
                "AgOpenGPS costs the same as commercial systems",
                "AgOpenGPS costs 50% less than commercial",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Drone Technology in Agriculture",
      objectives: [
        "Remember — list the farm uses of drones: mapping, scouting, and spraying.",
        "Understand — explain how drone imagery becomes actionable maps.",
        "Apply — plan a drone survey and interpret a vegetation index map.",
        "Evaluate — judge when drones pay versus satellite imagery or ground scouting.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Drones (UAVs — Unmanned Aerial Vehicles) serve five primary farm functions: (1) Crop scouting — flying predetermined routes to photograph and assess crop health across entire fields in 15-30 minutes, compared to hours of walking; (2) Mapping — creating high-resolution orthomosaic maps (stitched from hundreds of overlapping photos) that show field conditions at centimeter-level detail; (3) NDVI imaging — using multispectral cameras to measure plant health through light reflectance, detecting stress 7-14 days before visible symptoms appear; (4) Precision spraying — applying pesticides or fertilizers to affected areas only, reducing chemical use by 30-50%; (5) Irrigation monitoring — identifying wet spots, drainage issues, and water distribution uniformity from aerial perspective.",
        },
        {
          type: "paragraph",
          text: "NDVI (Normalized Difference Vegetation Index) measures plant health by comparing near-infrared (NIR) and red light reflectance. Healthy plants absorb most visible red light for photosynthesis while reflecting near-infrared light. NDVI values range from -1 to +1: values above 0.6 indicate dense, healthy vegetation; 0.2-0.6 indicate moderate health or stress; below 0.2 indicates bare soil or dead vegetation. NDVI maps reveal nutrient deficiencies, water stress, pest/disease pressure, and growth variability across a field. The key advantage: NDVI detects stress 7-14 days before visible symptoms, enabling early intervention.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=RBAXZlvC9AQ",
          caption: "Using drones and AI for precision weed mapping and spraying.",
          summary: "A Western Australian wheat farm uses drones and AI for weed mapping and spraying. It shows how the system finds weeds and targets spray.",
        },
        {
          type: "paragraph",
          text: "Drone platform selection depends on field size and mission type. Fixed-wing drones (e.g., senseFly eBee, Pix4Dmapper) are best for large field mapping: they cover 300-500 acres per flight with 45-90 minute endurance, fly at higher altitudes (60-120 m) for broader coverage, and produce lower-resolution imagery suitable for NDVI analysis. Multi-rotor drones (quadcopters, hexacopters) excel at small-field scouting and spot spraying: they hover, fly slowly, carry heavier payloads (spray tanks up to 10-20 L), and produce higher-resolution imagery for individual plant assessment. Regulatory requirements vary by country — most require registration, pilot certification, and operational restrictions (visual line of sight, altitude limits, no-fly zones).",
        },
        {
          type: "code",
          text: "DRONE PLATFORM COMPARISON\n\nFIXED-WING (best for mapping large fields):\n  Coverage: 300-500 acres per flight\n  Endurance: 45-90 minutes\n  Altitude: 60-120 m above ground\n  Resolution: 3-5 cm/pixel (suitable for NDVI)\n  Best for: NDVI mapping, field surveys, crop inventory\n  Cost: $5,000-25,000 (airframe + multispectral camera)\n\nMULTI-ROTOR (best for scouting and spraying):\n  Coverage: 10-50 acres per flight\n  Endurance: 15-30 minutes\n  Altitude: 10-50 m above ground\n  Resolution: 1-3 cm/pixel (individual plant detail)\n  Best for: Spot spraying, detailed scouting, targeted application\n  Cost: $2,000-15,000 (airframe + camera or spray system)\n  Spray capacity: 5-20 L tank, 10-20 acres per fill\n\nNDVI INTERPRETATION:\n  > 0.6: Dense, healthy vegetation (no action needed)\n  0.4-0.6: Moderate health, possible early stress (monitor closely)\n  0.2-0.4: Significant stress — investigate cause (nutrient, water, pest)\n  < 0.2: Bare soil, dead vegetation, or severe damage\n\nREGULATORY CHECKLIST:\n  Register drone with aviation authority\n  Obtain pilot certification (varies by country)\n  Maintain visual line of sight during operations\n  Respect altitude limits (typically 120 m / 400 ft AGL)\n  Check for no-fly zones (airports, military, protected areas)",
        },
        {
          type: "note",
          tone: "warn",
          text: "Drone regulations vary significantly by country and are frequently updated. Before flying agricultural drones, check your national aviation authority's current rules (FAA in the US, EASA in Europe, KCAA in Kenya). Operating without proper registration or certification can result in substantial fines.",
        },
        {
          type: "list",
          items: [
            "Drones detect crop stress 7-14 days before visible symptoms through NDVI imaging.",
            "Fixed-wing drones cover 300-500 acres per flight — ideal for large-field NDVI mapping.",
            "Multi-rotor drones excel at spot spraying and detailed scouting with individual plant resolution.",
            "NDVI values above 0.6 indicate healthy vegetation; below 0.4 indicates significant stress.",
            "Drone spraying reduces chemical use by 30-50% by targeting affected areas only.",
            "Always check and comply with local drone regulations before flying agricultural operations.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Iowa State Crop News - Legally Operating a Drone in the Agriculture Industry",
            url: "https://crops.extension.iastate.edu/cropnews/2020/03/legally-operating-drone-agriculture-industry",
            note: "Part 107 certification, registration and flight rules for using a drone on the farm.",
          },
          {
            label: "University of Arizona - Drone Safety on Farms and Ranches",
            url: "https://extension.arizona.edu/publication/drone-safety-farms-and-ranches",
            note: "Scouting, NDVI imaging and spraying with drones - plus the safety and legal checklist.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Drone Technology",
          passPercent: 60,
          questions: [
            {
              question: "Why is NDVI imaging more valuable than standard photography for crop scouting?",
              options: [
                "NDVI images are prettier and easier to share",
                "NDVI detects crop stress 7-14 days before visible symptoms appear through light reflectance analysis",
                "NDVI works only at night when cameras cannot see",
                "NDVI replaces the need for soil testing entirely",
              ],
              answerIndex: 1,
            },
            {
              question: "A farmer needs to map a 400-acre corn field for NDVI analysis. Which drone platform is most suitable?",
              options: [
                "A helicopter drone designed for passenger transport",
                "A small quadcopter with a 15-minute flight time",
                "A fixed-wing drone that covers 300-500 acres per flight with 45-90 minute endurance",
                "A toy camera drone with 5-minute flight time",
              ],
              answerIndex: 2,
            },
            {
              question: "An NDVI map shows a section of a soybean field with values between 0.2-0.4. What does this indicate?",
              options: [
                "This zone has dense, mature vegetation ready for harvest",
                "NDVI values in this range are normal for soybeans at any growth stage",
                "The crop in this zone is exceptionally healthy",
                "This zone has significant stress — investigate for nutrient deficiency, water stress, or pest pressure",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the primary advantage of drone spraying over blanket ground application?",
              options: [
                "Drone spraying targets affected areas only, reducing chemical use by 30-50%",
                "Drone spraying covers more total area per hour than any ground equipment",
                "Drone spraying is always cheaper per acre than ground equipment",
                "Drone spraying can be done at night when ground equipment cannot operate",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Data Analytics & Decision Support",
      objectives: [
        "Remember — distinguish data, information, and decision.",
        "Understand — explain how yield, soil, and weather layers combine into advice.",
        "Apply — build a simple analysis such as a zone comparison from farm data.",
        "Create — design one data-driven decision workflow for the farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Modern farms generate data from multiple sources: soil sensors (moisture, temperature, EC, pH), weather stations (temperature, humidity, rainfall, wind), GPS equipment (as-applied maps, field boundaries), yield monitors (harvest data per zone), satellite imagery (NDVI, crop cover), drone imagery (high-resolution scouting), and financial records (input costs, revenue, profitability by field). The challenge is not collecting data — it is converting data into decisions. Farm management software bridges this gap by integrating multiple data streams into dashboards, maps, and reports that guide daily operations.",
        },
        {
          type: "paragraph",
          text: "Creating variable-rate prescription maps follows a five-step process. Step 1: Collect 2-3 years of yield monitor data to identify consistent high, medium, and low productivity zones (one year may be an anomaly — multiple years reveal true patterns). Step 2: Overlay with soil type maps (from grid soil sampling at 2.5-acre grids), topography data (elevation and slope from GPS surveys), and real-time sensor data. Step 3: Create 3-8 management zones per field using cluster analysis (statistical grouping of similar conditions). Step 4: Assign application rates to each zone based on yield potential and soil test results (e.g., high-yield zone: 200 lb N/acre, medium: 160 lb, low: 120 lb). Step 5: Export as a shapefile and load into VRT-equipped equipment.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=hCy-7L-8pis",
          caption: "Big data in agriculture — how data analytics lifts farm productivity.",
          summary: "A discussion of big data in agriculture and how data analytics can raise farm productivity. It covers the sources and uses of farm data.",
        },
        {
          type: "paragraph",
          text: "Free and open-source tools make data analytics accessible to all farm scales. QGIS (Quantum GIS) is the leading open-source Geographic Information System for mapping and spatial analysis — it handles yield maps, soil maps, management zones, and prescription files. R and Python provide statistical analysis and machine learning capabilities (random forest models for yield prediction, convolutional neural networks for disease detection from drone imagery). Google Earth Engine provides free access to satellite imagery and global datasets for large-area analysis. For simpler needs, spreadsheets remain powerful tools for tracking input costs, calculating break-even prices, and monitoring profitability by field.",
        },
        {
          type: "code",
          text: "PRESCRIPTION MAP CREATION WORKFLOW\n\nStep 1: COLLECT BASE DATA (2-3 years):\n  Yield monitor data from combine harvest\n  Soil test results (grid sampling at 2.5-acre grids)\n  Topography from GPS survey or USDA elevation data\n  Historical satellite/drone imagery\n\nStep 2: CREATE MANAGEMENT ZONES:\n  Overlay yield, soil, and topography data in QGIS\n  Use cluster analysis (k-means or ISODATA) to identify 3-8 zones\n  Validate zones against field knowledge and soil maps\n  Aim for zones large enough to be practical for equipment\n\nStep 3: ASSIGN RATES PER ZONE:\n  High-yield zones: Full nutrient rates (e.g., 200 lb N/acre)\n  Medium-yield zones: Moderate rates (e.g., 160 lb N/acre)\n  Low-yield zones: Reduced rates (e.g., 120 lb N/acre)\n  Factor in soil test results for specific deficiencies\n\nStep 4: EXPORT AND APPLY:\n  Export zones as shapefile from QGIS\n  Load shapefile into VRT spreader or planter controller\n  Verify rate accuracy with a test application\n  Monitor as-applied map during operation\n\nFREE ANALYTICS TOOLS:\n  QGIS: Spatial analysis, mapping, prescription files\n  R/Python: Statistical analysis, machine learning\n  Google Earth Engine: Satellite imagery, large-area analysis\n  Spreadsheets: Cost tracking, break-even analysis",
        },
        {
          type: "note",
          tone: "info",
          text: "Machine learning applications in agriculture include: crop yield prediction from historical data and weather forecasts, disease detection from drone and satellite imagery (PlantVillage dataset: 54,306 leaf images), automated weed detection for spot spraying, and market price prediction for optimal selling timing. These tools are increasingly accessible through open-source libraries like TensorFlow and PyTorch.",
        },
        {
          type: "list",
          items: [
            "Farm data comes from sensors, weather, GPS, yield monitors, satellite imagery, and financial records.",
            "Prescription maps require 2-3 years of yield data to identify consistent management zones.",
            "QGIS is the leading free open-source tool for farm spatial analysis and prescription mapping.",
            "Management zones typically show 3-8 distinct areas within a single field.",
            "Variable-rate fertilization based on prescription maps saves 10-20% on input costs.",
            "Machine learning enables yield prediction, disease detection, and automated weed identification.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Purdue Commercial Ag - The Value of Data & the Payoff of Precision Farming",
            url: "https://ag.purdue.edu/commercialag/home/resource/2021/02/the-value-of-data-information-and-the-payoff-of-precision-farming/",
            note: "Turning yield and sensor data into decisions - where the payoff actually shows up.",
          },
          {
            label: "awesome-agricultural-data-analytics (GitHub)",
            url: "https://github.com/brandonhimpfen/awesome-agricultural-data-analytics",
            note: "Curated list of tools, platforms and datasets for farm data analytics - a starting index.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Data Analytics",
          passPercent: 60,
          questions: [
            {
              question: "Why is multiple years of yield data recommended before creating management zones?",
              options: [
                "One year of data is always inaccurate",
                "Multiple years reveal consistent productivity patterns rather than single-year anomalies from weather or other variables",
                "Management zones can only be created from 10+ years of data",
                "Yield data from different years is always identical",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the typical number of management zones identified within a single field?",
              options: [
                "As many zones as there are rows in the field",
                "1-2 zones (the whole field is treated as one)",
                "3-8 zones (distinct areas based on soil, topography, and yield potential)",
                "50-100 zones (one per acre)",
              ],
              answerIndex: 2,
            },
            {
              question: "Which free software tool is most commonly used for spatial analysis and prescription map creation in agriculture?",
              options: [
                "AutoCAD",
                "Adobe Photoshop",
                "Microsoft Excel",
                "QGIS",
              ],
              answerIndex: 3,
            },
            {
              question: "How does a farmer verify that a VRT prescription was applied correctly?",
              options: [
                "By reviewing the as-applied map generated by the VRT equipment controller during operation",
                "By waiting until harvest to see if yields improved",
                "By asking the equipment operator to guess if rates were correct",
                "By visually inspecting every acre after application",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Sustainable Technology Implementation",
      objectives: [
        "Remember — list the practical steps to adopting farm technology.",
        "Understand — explain why people and process decide technology success.",
        "Apply — run a pilot, measure results, and scale a technology.",
        "Evaluate — judge a technology investment by its payback rather than its hype.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Implementing smart farming technology should be incremental, not revolutionary. The recommended progression: Start with a personal weather station ($200-500) and soil moisture sensors ($50-200 per node) — these provide the highest immediate return because weather and soil moisture data drive the most common daily decisions (when to irrigate, spray, plant, or harvest). Add GPS guidance next — if your tractor already has a GPS display, an RTK correction subscription ($500-1,000/year) enables auto-steer that pays for itself in one season through input savings. Then invest in yield monitoring ($2,000-5,000 for a yield sensor upgrade) to understand field variability. Finally, add drone scouting for large fields.",
        },
        {
          type: "paragraph",
          text: "The financial case for each technology tier is clear. GPS auto-steer saves 5-10% on seed, fertilizer, and chemical by eliminating overlap — on a 500-acre farm spending $300/acre on inputs, that is $7,500-$15,000 per year. Variable-rate fertilization based on prescription maps saves 10-20% on fertilizer — at $100/acre fertilizer cost, that is $5,000-$10,000 per year. Soil moisture sensors reduce water use by 20-30% — at $50/acre irrigation cost, that is $5,000-$7,500 per year. Combined, these three technologies can save $17,500-$32,500 annually on a 500-acre farm, often paying for all equipment within 1-2 seasons.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_tijHjup-gM",
          caption: "Artificial intelligence in agriculture \u2014 smart farming with IoT.",
          summary: "An overview of artificial intelligence and IoT in agriculture. It shows how smart farming tools work and what they can do on a farm.",
        },
        {
          type: "paragraph",
          text: "The open-source agriculture community provides free tools that make precision farming accessible at every scale. AgOpenGPS provides auto-steer at 10-20% of commercial system costs. OpenWeedLocator uses camera vision for automated weed detection. Farm-Data-Relay-System provides firmware for custom IoT sensor nodes. QGIS handles all spatial analysis needs. The key principle: start simple, prove the value, then expand. A farmer who builds a $200 weather station and saves $5,000 in better irrigation decisions has validated the smart farming approach before committing to larger investments.",
        },
        {
          type: "code",
          text: "SMART FARMING IMPLEMENTATION ROADMAP\n\nTIER 1 — FOUNDATION (Cost: $200-700, Payback: immediate):\n  Personal weather station ($200-500)\n  Soil moisture sensors ($50-200 per node, 3-5 nodes)\n  Smartphone weather apps for field-level forecasting\n  Impact: Better irrigation and spray timing decisions\n\nTIER 2 — GUIDANCE (Cost: $500-2,000, Payback: 1 season):\n  RTK GPS correction subscription ($500-1,000/year)\n  Auto-steer upgrade for existing tractor\n  Section control on planter and sprayer\n  Impact: 5-10% savings on seed, fertilizer, chemical\n\nTIER 3 — DATA (Cost: $2,000-7,000, Payback: 1-2 seasons):\n  Yield monitor upgrade ($2,000-5,000)\n  Grid soil sampling (2.5-acre grids, $8-15/acre)\n  QGIS software (free) for spatial analysis\n  Impact: Prescription maps for variable-rate application\n\nTIER 4 — AERIAL (Cost: $3,000-25,000, Payback: 2-3 seasons):\n  Drone for crop scouting and NDVI mapping\n  Satellite imagery subscription for large-area monitoring\n  Variable-rate equipment upgrades\n  Impact: Early stress detection, targeted management\n\nCOMBINED ANNUAL SAVINGS (500-acre farm):\n  GPS auto-steer: $7,500-$15,000\n  Variable-rate fertilization: $5,000-$10,000\n  Sensor-based irrigation: $5,000-$7,500\n  Total: $17,500-$32,500 per year",
        },
        {
          type: "note",
          tone: "info",
          text: "The most successful smart farming implementations start with a single problem. For example: 'My irrigation is wasteful — I will add soil moisture sensors to one field.' Once that problem is solved and the savings documented, expansion to other fields and technologies follows naturally based on proven value, not theoretical potential.",
        },
        {
          type: "list",
          items: [
            "Start with weather station and soil moisture sensors — highest immediate return for lowest investment.",
            "GPS auto-steer pays for itself in one season through 5-10% input savings on overlap reduction.",
            "Variable-rate fertilization saves 10-20% on fertilizer while maintaining yields.",
            "Combined smart farming technologies can save $17,500-$32,500/year on a 500-acre farm.",
            "Open-source tools (AgOpenGPS, QGIS, Farm-Data-Relay) make precision farming accessible at all scales.",
            "Start with one problem, prove the value, then expand — incremental implementation is most successful.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "US GAO - Precision Agriculture: Benefits and Challenges for Technology Adoption",
            url: "https://www.gao.gov/products/gao-24-105962",
            note: "Independent assessment of what precision tech does for profitability - and what blocks adoption.",
          },
          {
            label: "USDA ERS - Most Row Crop Acreage Managed Using Auto-Steer and Guidance Systems",
            url: "https://www.ers.usda.gov/amber-waves/2023/april/most-row-crop-acreage-managed-using-auto-steer-and-guidance-systems",
            note: "Real adoption rates and the farmer economics behind who uses smart technology and why.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Technology Implementation",
          passPercent: 60,
          questions: [
            {
              question: "What is the recommended first step when implementing smart farming technology?",
              options: [
                "Buy the most expensive drone available for immediate crop scanning",
                "Install a weather station and soil moisture sensors for the highest immediate decision-making value",
                "Replace all existing equipment with GPS-guided machinery",
                "Hire a full-time data analyst to process farm information",
              ],
              answerIndex: 1,
            },
            {
              question: "For a 500-acre farm spending $300/acre on inputs, how much could GPS auto-steer save per year?",
              options: [
                "$500-$1,000",
                "$2,500-$5,000",
                "$7,500-$15,000",
                "$50,000-$100,000",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is incremental technology implementation more successful than buying everything at once?",
              "options": [
                "Commercial equipment is always superior to open-source solutions",
                "Each tier builds on the previous one, allowing proven value to justify the next investment",
                "Incremental implementation is required by government regulations",
                "All smart farming technologies must be installed simultaneously to work",
              ],
              "answerIndex": 1,
            },
            {
              question: "What makes open-source tools like AgOpenGPS important for small-scale farmers?",
              "options": [
                "Open-source tools are always more reliable than commercial alternatives",
                "They make precision farming accessible at 10-20% the cost of commercial systems",
                "Open-source tools come with free equipment installation",
                "Small farms are legally required to use open-source technology",
              ],
              "answerIndex": 1,
            },
          ],
        },
      ],
    },
  ],
};
