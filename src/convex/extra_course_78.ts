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

export const extraCourse78: ExtraCourse = {
  title: "AI for Agricultural Drone Fleet Management",
  description: "Deploy and manage drone fleets for precision agriculture — crop scouting, spraying, mapping, and data analysis using AI-powered flight planning and image processing.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 38,
  instructor: "Capt. David Santos",
  instructorTitle: "Agricultural Drone Operations Specialist",
  order: 78,
  modules: [
    {
      title: "Drone Types & Sensors for Agriculture",
      objectives: [
        "Remember — list the main drone types and sensor payloads for agriculture.",
        "Understand — how RGB, multispectral, and thermal sensors differ in use.",
        "Apply — match a sensor to a farm application (scouting, spraying, mapping).",
        "Evaluate — choose the right drone platform for a given acreage and budget.",
      ],
      content: [
        { type: "paragraph", text: "Agricultural drones fall into two fundamental architectures: multi-rotor systems (quadcopters, hexacopters, octocopters) that hover precisely and handle heavy spray payloads but fly only 15-30 minutes, and fixed-wing systems that cruise efficiently for 45-90 minutes covering 200-800 acres per flight but cannot hover or carry heavy spray tanks. VTOL (Vertical Take-Off and Landing) hybrids are emerging — lifting off like a multi-rotor then transitioning to wing-borne flight for best of both worlds. The choice depends entirely on mission profile: spraying = multi-rotor, mapping = fixed-wing, detailed scouting = multi-rotor with gimbaled camera." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NQ0oVGGM6iA",
          caption: "Multispectral mapping with the DJI Mavic 3 Multispectral — an agriculture workflow walkthrough.",
          summary: "An agriculture workflow walkthrough for multispectral mapping with the DJI Mavic 3 Multispectral. It shows how the drone maps a farm field.",
        },
        { type: "code", text: "AGRICULTURAL DRONE PLATFORM COMPARISON\n=======================================\n\nPlatform Type   | Endurance | Coverage  | Payload  | Cost      | Best For\n----------------|-----------|-----------|----------|-----------|----------------\nMulti-rotor     | 15-30 min | 10-30 ac  | 5-50 kg  | $3K-50K   | Spot spraying,\n(quad/hexa)     |           | per flight|          |           | detailed scout\n\nFixed-wing     | 45-90 min | 200-800   | 1-5 kg   | $5K-25K   | Large-area\n(fixed wing)    |           | acres     |          |           | mapping\n\nVTOL hybrid    | 30-60 min | 100-400   | 2-10 kg  | $15K-80K  | Versatile\n                |           | acres     |          |           | operations\n\nSpray-specific | 10-20 min | 10-40 ac  | 10-50 L  | $15K-100K | Precision\n(multi-rotor)   |           | per hour  | spray    |           | spraying\n\nPopular Agricultural Models:\n  DJI Agras T40:  40L tank, 20 ac/hr, $14,999\n  DJI Agras T20:  20L tank, 15 ac/hr, $8,999\n  DJI M350+MS:    Mapping, multispectral, $12,000\n  SenseFly eBee:  Fixed-wing, 500 ac/flight, $20,000\n  WingtraOne:     VTOL, 400 ac/flight, $35,000\n  XAG V40:        20L spray, autonomous, $12,000" },
        { type: "paragraph", text: "Sensor selection determines what the drone can actually tell you about your crops. RGB cameras (standard visible light) cost $200-2,000 and provide crop health visualization, stand counts, and weed mapping. Multispectral cameras (5-10 spectral bands including near-infrared) cost $5,000-15,000 and enable NDVI, NDRE, and chlorophyll mapping for nutrient and stress detection. Thermal cameras ($3,000-10,000) detect water stress through canopy temperature. LiDAR sensors ($10,000-30,000) create 3D terrain and canopy models for plant height and biomass estimation. Hyperspectral sensors ($20,000-100,000) identify specific nutrient deficiencies and early disease — research-grade precision." },
        { type: "code", text: "SENSOR SELECTION GUIDE\n=======================\n\nSensor Type   | Bands | Resolution | Key Indices     | Cost    | Use Case\n--------------|-------|------------|-----------------|---------|------------------\nRGB Camera    | 3     | 12-45 MP   | Visual only     | $200-2K | Stand counts,\n              |       |            |                 |         | weed mapping,\n              |       |            |                 |         | general scouting\n\nMultispectral | 4-10  | 1-5 MP/band| NDVI, NDRE,     | $5-15K  | Nutrient status,\n              |       |            | SAVI, GNDVI,    |         | stress detection,\n              |       |            | chlorophyll     |         | crop vigor\n\nThermal (LWIR)| 1     | 640x512    | Canopy temp,    | $3-10K  | Water stress,\n              |       |            | CWSI            |         | irrigation issues,\n              |       |            |                 |         | frost detection\n\nLiDAR         | 1     | 100K+ pts  | CHM, canopy     | $10-30K | Plant height,\n              |       | per second | volume, terrain |         | biomass, drainage\n\nHyperspectral | 100-  | 1-5 MP     | Narrow-band     | $20-100K| Disease ID,\n              | 300   |            | analysis,       |         | nutrient specific,\n              |       |            | biochemical     |         | research\n\nRecommendation for most farms:\n  Start: RGB ($500) -> DroneDeploy/PIX4D analysis\n  Add: Multispectral ($8K) -> NDVI/NDRE stress maps\n  Later: Thermal ($5K) -> Irrigation optimization\n  Research: Hyperspectral only if scale justifies" },
        { type: "paragraph", text: "Spraying drones are agriculture's fastest-growing drone application. The DJI Agras T40 carries 40 liters of liquid, sprays with GPS-RTK precision to 2-3 cm accuracy, and covers 10-40 acres per hour depending on crop and application rate. AI-guided spraying uses computer vision to identify individual weeds and apply herbicide only where needed — reducing pesticide use 30-80% compared to blanket broadcast application. This precision saves $15-40 per acre in chemical costs while reducing environmental impact and resistance development." },
        { type: "note", tone: "info", text: "Open-Source Tools: OpenDroneMap (free photogrammetry for orthomosaics), QGIS (free GIS analysis), Raster Vision (deep learning for aerial imagery), and GRASS GIS (advanced spatial analysis) provide a complete open-source drone data analysis pipeline at zero software cost." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UAV Coach — Multispectral Drones: Cameras, Uses & Top Models",
              url: "https://uavcoach.com/multispectral-drone/",
              note: "How to choose drone + camera for agriculture, mapping and monitoring.",
            },
            {
              label: "DroneFly — RGB vs Multispectral vs LiDAR for Farming Drones",
              url: "https://www.dronefly.com/blogs/tech-breakdown/rgb-multispectral-and-lidar-for-farming-drones",
              note: "Side-by-side comparison of the three main agricultural sensor payloads.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which drone type is best for mapping large agricultural areas of 500+ acres?", options: ["Toy-grade hobby drone", "Helicopter with manual pilot control", "Multi-rotor quadcopter (15-30 min flight time)", "Fixed-wing drone (45-90 min, covers 200-800 acres per flight)"], answerIndex: 3 },
          { question: "How much can AI-guided selective drone spraying reduce pesticide use compared to blanket application?", options: ["30-80% — transformative reduction in chemical costs", "No reduction possible with drone technology", "1-5% savings — negligible impact", "10-15% — modest improvement"], answerIndex: 0 },
          { question: "Which sensor type is most cost-effective for detecting water stress in crops?", options: ["Multispectral camera (NDVI mapping)", "Thermal camera (canopy temperature reveals stomatal closure)", "LiDAR sensor (3D terrain modeling)", "RGB camera (visible light only)"], answerIndex: 1 },
          { question: "What is the recommended sensor progression for a farm starting drone operations?", options: ["Rent all sensors from a third-party provider", "Buy hyperspectral immediately for maximum data", "Start with RGB camera ($500), add multispectral ($8K) for NDVI, then thermal ($5K) as operations mature", "Only use satellite imagery — drones are unnecessary"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Flight Planning & Autonomous Operations",
      objectives: [
        "Understand — the elements of a safe and legal flight plan.",
        "Apply — plan a mapping mission with correct altitude, overlap, and timing.",
        "Analyze — read mission logs to fix coverage gaps and errors.",
        "Create — a season-long flight schedule for a farm.",
      ],
      content: [
        { type: "paragraph", text: "Flight planning transforms a drone from a gadget into a systematic data collection tool. Professional flight planning software (DJI GS Pro, Pix4Dcapture, DroneDeploy, Agisoft Metashape) automates route generation: define the field boundary, set altitude (60-120m), specify overlap requirements (70-80% front, 60-70% side for mapping), and the software generates an optimal lawnmower-pattern flight path that minimizes flight time while ensuring complete coverage. One well-planned flight replaces days of ground scouting." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=MNyBaM2pgns",
          caption: "Beginner's tutorial — autonomous flight with Mission Planner.",
          summary: "A beginner's tutorial on autonomous flight with Mission Planner and a Pixhawk drone. It shows how to plan and fly a mission.",
        },
        { type: "code", text: "FLIGHT PLANNING PARAMETERS\n===========================\n\nMapping Missions:\n  Altitude:        60-120m AGL (Above Ground Level)\n    60m = ~1.5 cm/pixel (high detail, fewer acres)\n    80m = ~2.5 cm/pixel (good balance)\n    120m = ~4 cm/pixel (large area, less detail)\n  \n  Overlap:\n    Front: 70-80% (same direction as flight path)\n    Side: 60-70% (between adjacent flight lines)\n    Higher overlap = better stitch quality but\n    more images, longer processing time\n  \n  Speed: 5-10 m/s\n    Slower = sharper images, more overlap\n    Faster = less image blur risk, shorter flights\n\nSpraying Missions:\n  Altitude: 2-5m above crop canopy\n  Speed: 3-8 m/s (slower for finer droplet control)\n  Swath width: 4-8m (depends on nozzle type)\n  Application rate: 1-5 L/acre (target-specific)\n  Turn spacing: Minimal — maximize productive flight\n\nGround Sample Distance (GSD) Formula:\n  GSD = (altitude x pixel_size) / focal_length\n\n  Example: DJI Mavic 3 Multispectral\n    Altitude: 80m\n    Pixel size: 0.003mm (3 um)\n    Focal length: 6mm\n    GSD = (80,000 x 0.003) / 6 = 40mm = 4cm/pixel\n\nCoverage Calculation:\n  Fixed-wing at 80m, 80m swath width:\n  1 hour flight @ 10 m/s = 36,000m path\n  = 36,000 x 80m = 2,880,000 m2 = 712 acres\n  (accounting for turns: ~500-600 effective acres)" },
        { type: "paragraph", text: "Autonomous missions execute without pilot input — the drone follows pre-programmed GPS waypoints, maintains altitude via barometric and GPS sensors, captures images at calculated intervals, and returns home when complete or if battery reaches minimum threshold. This eliminates pilot skill as a variable and ensures consistent data quality across flights. A single operator can manage 2-4 autonomous drones in sequence using a tablet controller, launching each while the previous one lands and charges." },
        { type: "paragraph", text: "Fleet management software (Kittyhawk, DroneUp Enterprise, Pix4Dfields) is essential once you operate 3+ drones. These platforms centralize: flight log recording for regulatory compliance, battery cycle tracking and health monitoring, maintenance scheduling with automatic alerts, airspace restriction checking (LAANC authorization near airports takes minutes via app), insurance verification, and pilot currency tracking. The software transforms fleet operations from ad-hoc flying into a managed, auditable, and scalable business." },
        { type: "code", text: "MISSION PLANNING WORKFLOW\n==========================\n\nPre-Flight (Day Before):\n  1. Check weather forecast (wind <25 km/h, no rain)\n  2. Verify airspace (LAANC or manual authorization)\n  3. Load flight plan into controller/tablet\n  4. Charge all batteries to 100%\n  5. Download recent satellite basemap for context\n\nFlight Day:\n  6. Arrive at launch point 30 min before target window\n  7. Run pre-flight checklist (propellers, sensors, GPS)\n  8. Calibrate compass and IMU if needed\n  9. Launch autonomous mission\n  10. Monitor telemetry — abort if anomalies detected\n  11. Swap batteries and relaunch as needed\n  12. Download raw data to laptop in field\n\nPost-Flight:\n  13. Transfer images to processing workstation\n  14. Process orthomosaic (OpenDroneMap or Pix4D)\n  15. Generate vegetation index maps (NDVI, NDRE)\n  16. Compare to previous flight (time-series)\n  17. Flag anomalies for ground-truth scouting\n  18. Export prescription maps for VRA equipment\n\nTarget turnaround: 24-48 hours from flight to\nactionable maps delivered to agronomist." },
        { type: "note", tone: "warn", text: "Never fly fleet-wide firmware updates on mission days. Stage updates to one aircraft first, verify stability for 2-3 flights, then roll out to remaining fleet. A firmware bug that grounds your entire fleet during spraying season can cost $10,000-50,000 in lost application windows." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Unmanned Systems Technology — Drone Fleet Management Software",
              url: "https://www.unmannedsystemstechnology.com/expo/drone-fleet-management/",
              note: "Platforms that coordinate aircraft, batteries, missions, maintenance and compliance.",
            },
            {
              label: "Dronecloud — BVLOS Drone Operations Platform (UTM)",
              url: "https://dronecloud.io/",
              note: "UTM and flight management for scaling beyond visual line of sight operations.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What image overlap percentage is recommended for high-quality drone mapping orthomosaics?", options: ["20-30% — minimal overlap saves time", "50-60% — moderate overlap", "70-80% front, 60-70% side — ensures reliable stitch quality", "100% — maximum overlap always needed"], answerIndex: 2 },
          { question: "What does BVLOS (Beyond Visual Line of Sight) require in most countries?", options: ["Just a smartphone app notification", "Only favorable weather conditions", "No special authorization anywhere", "Special waivers from aviation authorities, Remote ID broadcast, and enhanced safety protocols"], answerIndex: 3 },
          { question: "How many autonomous drones can a single trained operator typically manage in sequence?", options: ["2-4 drones by launching each while the previous lands and charges", "10-20 drones simultaneously", "Unlimited drones with no training", "Only one drone ever"], answerIndex: 0 },
          { question: "Why should fleet-wide firmware updates never be deployed on mission days?", options: ["Firmware updates take too long to install", "A firmware bug can ground the entire fleet during critical spraying season, costing $10,000-50,000 in lost application windows", "Updates are not possible in the field", "Firmware updates void drone warranties"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "AI Image Processing & Decision Support",
      objectives: [
        "Understand — how AI models turn drone imagery into crop insights.",
        "Apply — interpret weed, disease, and stress maps for field action.",
        "Analyze — validate model outputs against ground truth.",
        "Evaluate — decide when AI analysis justifies its cost per acre.",
      ],
      content: [
        { type: "paragraph", text: "Drone image processing transforms thousands of individual photos into actionable agricultural intelligence through a three-stage pipeline: (1) photogrammetric stitching into georeferenced orthomosaics, (2) spectral index calculation for vegetation health mapping, and (3) AI-powered analysis for crop counting, weed detection, disease identification, and yield estimation. The entire pipeline can process 500 acres of drone imagery into actionable maps within 2-4 hours using modern software and hardware." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=7PuT_wzg0HM",
          caption: "Drone image analysis for pest detection — how AI is changing farming.",
          summary: "A video on drone image analysis for pest detection. It shows how AI finds pests in drone images.",
        },
        { type: "code", text: "DRONE DATA PROCESSING PIPELINE\n================================\n\nStage 1: ORTHOMOSAIC GENERATION\n  Input: 500-5,000 geotagged aerial images\n  Software: OpenDroneMap (free) or Pix4D ($300/yr)\n  Process: Feature matching -> bundle adjustment\n           -> point cloud -> mesh -> orthomosaic\n  Output: Single georeferenced map (1-3 cm/pixel)\n  Time: 2-6 hours on modern workstation\n  Storage: 50-200 GB per 100 acres\n\nStage 2: VEGETATION INDEX CALCULATION\n  Input: Multispectral orthomosaic (4+ bands)\n  Software: QGIS + Raster Calculator (free)\n           or PIX4Dfields ($500/yr)\n  Indices:\n    NDVI = (NIR - Red) / (NIR + Red)\n    NDRE = (NIR - RedEdge) / (NIR + RedEdge)\n    GNDVI = (NIR - Green) / (NIR + Green)\n    SAVI = ((NIR - Red) / (NIR + Red + 0.5)) x 1.5\n  Output: GeoTIFF index maps with value 0-1\n  Time: 15-60 minutes\n\nStage 3: AI ANALYSIS\n  Input: Orthomosaic + index maps\n  Software: Custom models (TensorFlow/PyTorch)\n           or platforms (Taranis, Ceres Imaging)\n  Capabilities:\n    - Plant counting: 95-99% accuracy\n    - Weed vs crop classification: 85-95%\n    - Disease lesion detection: 80-92%\n    - Yield estimation: R2 = 0.85-0.95\n    - Growth stage classification: 90-97%\n  Output: GeoJSON shapefiles + field reports\n  Time: 30-120 minutes\n\nStage 4: PRESCRIPTION MAP GENERATION\n  Input: AI analysis results + agronomic rules\n  Software: AgLeader SMS, John Deere Ops Center\n  Output: VRA files (.shp, ISO-XML) for equipment\n  Transfer: USB, cloud, or direct machine integration" },
        { type: "paragraph", text: "AI analysis of drone imagery has reached commercial maturity for several agricultural applications. Plant counting algorithms identify individual seedlings with 95-99% accuracy, enabling automated stand counts that replace hours of manual counting. Weed detection models differentiate crop from weed species at 85-95% accuracy, generating spot-spray prescription maps that reduce herbicide use 30-70%. Disease detection identifies specific pathogen symptoms (late blight,Septoria, rust) from aerial imagery at 80-92% accuracy, enabling targeted fungicide application before visual symptoms spread across the field." },
        { type: "paragraph", text: "Prescription maps are the tangible output that directly affects farm economics. AI-generated maps tell variable-rate application (VRA) equipment exactly what to do at every GPS location: spray more herbicide where weeds are dense, reduce nitrogen where satellite imagery shows adequate levels, increase seeding rate in high-potential soil zones, or apply fungicide only in detected disease hotspots. Integration with John Deere Operations Center, CNH PLM, AGCO Fuse, and Climate FieldView enables direct machine-to-machine prescription transfer." },
        { type: "note", tone: "info", text: "Time-series analysis multiplies the value of every drone flight. Flying the same fields weekly during the growing season creates historical baselines that improve AI accuracy each year. After 3-5 seasons, your AI models know your specific field patterns — distinguishing normal low spots from emerging problems with far greater precision than year-one models." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Bouguettaya et al. 2022 — Deep Learning Crop Classification from UAV Images (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8898032/",
              note: "430-citation review of DL models for crop classification and monitoring.",
            },
            {
              label: "Ramalingam et al. 2024 — YOLO Object Detection in UAV Crop Images",
              url: "https://www.agroengineering.org/jae/article/view/1641",
              note: "YOLOv4 bean-plant counting at 84.8% AP — a concrete AI crop-scouting example.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What resolution can drone orthomosaics achieve compared to satellite imagery?", options: ["Resolution depends only on the software used", "1-3 meters per pixel — similar to satellite", "1-3 centimeters per pixel — 10-100x more detailed than satellite", "1-3 millimeters per pixel — microscopic detail"], answerIndex: 2 },
          { question: "What are prescription maps and how do they create value?", options: ["Weather maps for flight planning", "Marketing maps for selling produce", "Maps showing property boundaries for legal purposes", "AI-generated variable-rate application maps that tell sprayers/planters exactly what to do at every GPS location in the field"], answerIndex: 3 },
          { question: "What accuracy can modern plant counting algorithms achieve from drone imagery?", options: ["100% — perfect accuracy in all conditions", "95-99% — replacing hours of manual field counting", "80-85% — useful for rough estimates", "60-70% — too unreliable for practical use"], answerIndex: 1 },
          { question: "Why does time-series drone analysis improve AI accuracy over multiple seasons?", options: ["The AI learns from more data each year, building field-specific baselines that distinguish normal patterns from emerging problems", "Drone cameras get better each year automatically", "Historical data is required by regulation", "Time-series analysis is only useful for weather tracking"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Multispectral Imaging & NDVI Workflows",
      objectives: [
        "Remember — describe the NDVI formula and what it measures.",
        "Understand — why vegetation indices saturate and vary by crop stage.",
        "Apply — run a multispectral workflow from flight to index map.",
        "Analyze — translate index zones into variable-rate prescriptions.",
      ],
      content: [
        { type: "paragraph", text: "NDVI (Normalized Difference Vegetation Index) is the most widely used remote sensing metric in agriculture. Healthy plants absorb red light (630-690nm) for photosynthesis and strongly reflect near-infrared (760-900nm) from leaf cellular structure. NDVI = (NIR - Red) / (NIR + Red) produces values from -1 to +1: bare soil ~0.1-0.2, stressed vegetation ~0.3-0.5, healthy dense canopy ~0.7-0.9. This simple ratio has enabled precision agriculture to scale from research curiosity to commercial practice." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=wzA2lb5odAk",
          caption: "Visualise multispectral drone mapping data and create an NDVI layer in QGIS.",
          summary: "A QGIS tutorial on visualizing multispectral drone data and creating an NDVI layer. It shows how to turn drone images into an NDVI map.",
        },
        { type: "code", text: "VEGETATION INDEX REFERENCE GUIDE\n=================================\n\nNDVI (Normalized Difference Vegetation Index)\n  Formula: (NIR - Red) / (NIR + Red)\n  Range: -1 to +1\n  Bare soil: 0.1-0.2\n  Sparse/stressed: 0.3-0.5\n  Healthy moderate: 0.5-0.7\n  Dense healthy canopy: 0.7-0.9\n  Best for: Early-mid season vigor, general health\n  Limitation: Saturates in dense canopy (late season)\n\nNDRE (Normalized Difference Red Edge)\n  Formula: (NIR - RedEdge) / (NIR + RedEdge)\n  Range: -1 to +1\n  Better penetration of dense canopy\n  Best for: Late-season nitrogen status, dense crops\n  Advantage over NDVI: Does not saturate as quickly\n\nGNDVI (Green NDVI)\n  Formula: (NIR - Green) / (NIR + Green)\n  More sensitive to chlorophyll concentration\n  Best for: Chlorophyll mapping, nitrogen status\n\nSAVI (Soil Adjusted Vegetation Index)\n  Formula: ((NIR - Red) / (NIR + Red + L)) x (1 + L)\n  Where L = 0.5 (soil brightness correction factor)\n  Best for: Sparse vegetation, early season\n  Advantage: Reduces soil background influence\n\nCWSI (Crop Water Stress Index)\n  Formula: (Tcanopy - Tmin) / (Tmax - Tmin)\n  Range: 0 (no stress) to 1 (severe stress)\n  Best for: Irrigation scheduling\n  Requires: Thermal camera + weather data\n\nInterpretation by Growth Stage:\n  Vegetative: NDVI 0.3-0.6 = normal growth\n  Flowering:  NDVI 0.6-0.8 = good canopy\n  Maturity:   NDVI 0.5-0.7 = normal senescence\n              NDVI <0.4 = premature senescence (stress)" },
        { type: "paragraph", text: "Beyond NDVI, a suite of specialized indices answers specific agronomic questions. NDRE (Normalized Difference Red Edge) uses the 710-740nm red-edge band that penetrates dense canopy better than red light — making it superior for late-season nitrogen assessment in corn, wheat, and other crops where NDVI saturates at high biomass. Thermal imagery maps crop water stress through canopy temperature — plants under water stress close stomata, their canopy temperature rises 2-5C above well-watered neighbors, and the Crop Water Stress Index (CWSI) quantifies this into irrigation scheduling decisions." },
        { type: "paragraph", text: "A production-grade multispectral workflow requires consistency: fly at the same time of day (10 AM-2 PM for consistent illumination), use ground control points (GCPs) for georeferencing accuracy, calibrate with a reflectance panel before each flight, and maintain consistent altitude and overlap settings. Processing with OpenDroneMap (free) or Pix4D ($300/year) generates georeferenced index maps. Ground-truth 5-10% of flagged anomalies by physical scouting to validate AI detections. Export prescription maps as shapefiles for VRA equipment integration." },
        { type: "code", text: "FIELD SCOUTING PRIORITY MAP\n============================\n\nAfter processing NDVI/NDRE maps, prioritize scouting:\n\nPriority 1 (URGENT — scout within 24 hours):\n  NDVI drops >0.2 below field average\n  = Possible disease outbreak, severe pest damage,\n    or acute water stress\n  Action: Scout, diagnose, treat immediately\n\nPriority 2 (HIGH — scout within 3-5 days):\n  NDVI 0.1-0.2 below field average in patches\n  = Developing stress, nutrient deficiency,\n    or emerging weed pressure\n  Action: Scout, determine cause, plan treatment\n\nPriority 3 (MODERATE — monitor at next flight):\n  NDVI 0.05-0.1 below average\n  = Mild stress, early indicator\n  Action: Note location, monitor progression\n\nPriority 4 (INFORMATIONAL — record for trends):\n  Consistent low-NDVI zones across multiple flights\n  = Persistent soil issue, compaction, drainage problem\n  Action: Long-term soil management plan\n\nGround-truth verification:\n  Always scout flagged areas in person before treatment.\n  False positives from drones: 5-15% (shadows, terrain,\n  soil color, different crop varieties, wet spots).\n  Ground truth prevents wasting money treating non-issues." },
        { type: "note", tone: "info", text: "NDVI interpretation must account for growth stage — an NDVI of 0.5 is excellent for early vegetative corn but indicates stress at peak vegetative stage. Always compare current readings to the same growth stage in previous years, not to arbitrary fixed thresholds. Build field-specific baselines after 2-3 seasons for reliable interpretation." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NASA Earth Observatory — Measuring Vegetation (NDVI)",
              url: "https://science.nasa.gov/earth/earth-observatory/measuring-vegetation-ndvi-evi/",
              note: "How NDVI works and what it measures (shared with Course 36).",
            },
            {
              label: "PIX4Dfields — How to Generate a Vegetation Index",
              url: "https://support.pix4d.com/hc/en-us/articles/360000891623",
              note: "Practical workflow for computing NDVI and custom indices from multispectral flights.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does an NDVI value near 0.9 indicate about crop condition?", options: ["Bare soil with no vegetation present", "Dense, healthy, actively photosynthesizing canopy", "Dead or severely stressed vegetation", "Standing water in the field"], answerIndex: 1 },
          { question: "Why is NDRE preferred over NDVI for late-season nitrogen assessment in dense crops like corn?", options: ["NDRE requires no multispectral camera", "NDRE is cheaper to calculate than NDVI", "The red-edge band penetrates dense canopy better and does not saturate like NDVI does at high biomass levels", "NDRE works only at night when NDVI does not"], answerIndex: 2 },
          { question: "What consistency requirement is critical for reliable time-series NDVI comparison across multiple flights?", options: ["No consistency needed — NDVI is always comparable", "Fly only on cloudy days for diffused light", "Use different drones each time for variety", "Fly at the same time of day, same altitude, and same overlap to ensure consistent illumination and geometry"], answerIndex: 3 },
          { question: "Why should farmers ground-truth 5-10% of AI-flagged anomalies before applying treatments?", options: ["False positives from drones occur 5-15% of the time due to shadows, terrain, soil color, and other non-stress factors", "Drone analysis is always accurate so ground truthing is optional", "Ground truthing takes less time than treating the field", "Ground truthing is required by law for all drone applications"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fleet Maintenance, Batteries & Safety Programs",
      objectives: [
        "Remember — the battery and component checks that keep drones reliable.",
        "Apply — build a maintenance schedule and battery rotation program.",
        "Analyze — diagnose flight-performance decline from logs.",
        "Create — a written safety program for a drone operation.",
      ],
      content: [
        { type: "paragraph", text: "Fleet operations live or die on battery discipline. Lithium polymer (LiPo) batteries are the most failure-prone component in agricultural drone fleets — they degrade from heat, age from calendar time, and become fire hazards when mishandled. A structured battery management program tracks charge cycles, monitors capacity degradation, enforces proper storage protocols, and retires packs before they become safety risks. Battery costs represent 15-25% of total fleet operating expense, making lifecycle optimization directly profitable." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BO_k4xhaQjU",
          caption: "Five drone battery safety tips.",
          summary: "Five drone battery safety tips. It covers how to handle, charge, and store drone batteries safely.",
        },
        { type: "code", text: "BATTERY MANAGEMENT PROTOCOL\n=============================\n\nStorage:\n  Ideal: 50-60% charge (storage voltage 3.8-3.85V/cell)\n  Temperature: 20-25C (not in direct sun)\n  NEVER store fully charged (accelerates degradation)\n  NEVER store fully drained (cell damage, can not recover)\n  Fireproof storage bag or metal cabinet\n\nCycle Tracking:\n  Log every charge/discharge cycle per battery\n  Track: date, cycle count, starting voltage,\n         ending voltage, flight time, temperature\n  \n  Capacity degradation curve:\n  New:       100% capacity, ~25 min flight\n  100 cycles: 95% capacity, ~24 min flight\n  200 cycles: 88% capacity, ~22 min flight\n  300 cycles: 80% capacity, ~20 min flight\n  400 cycles: 72% capacity, ~18 min flight\n  RETIRE at: <80% capacity or 300-500 cycles\n\nCharging:\n  Use manufacturer-approved chargers only\n  Charge at 1C rate (e.g., 5000mAh = 5A charge rate)\n  Never charge unattended\n  Charge in fireproof bag on non-flammable surface\n  Stop if battery swells, gets excessively hot,\n  or emits any unusual odor\n\nCost Analysis (DJI Agras T40 battery):\n  Purchase price: $200-300 per battery\n  Useful life: 300-400 cycles\n  Cost per cycle: $0.60-1.00\n  Cost per acre sprayed: $0.15-0.25 (battery only)\n  Fleet need: 6-10 batteries for full-day operation" },
        { type: "paragraph", text: "Maintenance follows manufacturer hour-based schedules with additional agricultural-specific checks. Pre-flight: visual propeller inspection for chips, cracks, or bends (replace if any damage — a broken propeller causes crash and $2,000+ damage). Weekly: gimbal calibration and camera lens cleaning (agricultural dust is abrasive). Monthly: motor bearing inspection (listen for grinding), arm joint tightness check, GPS module verification. Quarterly: full airframe inspection including screws, wiring harness, and antenna connections. Annually: professional service center inspection." },
        { type: "code", text: "FLEET MAINTENANCE SCHEDULE\n===========================\n\nEVERY FLIGHT:\n  [ ] Propeller inspection (chips, cracks, balance)\n  [ ] Battery voltage check (cells within 0.1V)\n  [ ] GPS satellite lock (12+ satellites minimum)\n  [ ] Compass calibration check (if moved location)\n  [ ] Camera/sensor lens cleaning\n  [ ] Pre-flight checklist completion log\n\nWEEKLY (during active season):\n  [ ] Gimbal calibration\n  [ ] Firmware check (do NOT update mid-season)\n  [ ] Battery capacity test (full charge/discharge)\n  [ ] Storage battery condition check\n  [ ] Flight log review for anomalies\n\nMONTHLY:\n  [ ] Motor bearing inspection\n  [ ] Arm joint tightness\n  [ ] Wiring harness visual inspection\n  [ ] Antenna condition\n  [ ] Controller battery health\n  [ ] Calibration panel reflectance check\n\nQUARTERLY:\n  [ ] Full airframe inspection\n  [ ] Software platform updates\n  [ ] Pilot proficiency check\n  [ ] Safety equipment audit\n  [ ] Insurance verification\n\nANNUALLY:\n  [ ] Professional service center inspection\n  [ ] Propeller replacement (preventive)\n  [ ] Battery fleet retirement assessment\n  [ ] Regulatory certificate renewal\n  [ ] Training update for new regulations" },
        { type: "paragraph", text: "Safety programs are regulatory requirements in most jurisdictions and non-negotiable for commercial operations. Required elements include: written Standard Operating Procedures (SOPs) manual, pre-flight risk assessment checklist (weather, airspace, terrain, proximity to people/livestock), incident and accident reporting procedures, pilot training records with currency verification, insurance coverage verified for each operation type, and emergency response plan (crash response, fire protocol, first aid). Agricultural drones operating near livestock require additional animal welfare distance rules — typically 50-100m minimum altitude over animals, with no spraying directly over animals or water sources." },
        { type: "note", tone: "warn", text: "LiPo battery fires are the #1 safety risk in drone fleet operations. A punctured, overcharged, or damaged LiPo can undergo thermal runaway — burning at 600C+ with toxic fumes. Always charge in fireproof bags, never leave charging unattended, retire damaged batteries immediately, and keep a Class D fire extinguisher or sand bucket in the charging area. One battery fire can destroy an entire fleet and hangar." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAA — Lithium Battery Resources",
              url: "https://www.faa.gov/hazmat/resources/lithium_batteries",
              note: "Regulatory and safety guidance for transporting, storing and charging drone batteries.",
            },
            {
              label: "AMA Flight School — LiPo Battery Basics",
              url: "https://www.amaflightschool.org/getstarted/lipo-battery-basics",
              note: "Safe charging, storage and handling rules for lithium-polymer packs.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How should LiPo drone batteries be stored long-term between missions?", options: ["Fully charged at 100% to maintain peak capacity", "At 50-60% charge in cool, fireproof storage conditions", "Fully drained to prevent any electrical risk", "In direct sunlight to keep them warm and ready"], answerIndex: 1 },
          { question: "When should fleet firmware updates be deployed during the active agricultural season?", options: ["Only during active flights to test in real conditions", "All drones simultaneously on the morning of mission day", "Staged gradually to one aircraft first, verified stable, then rolled out — never on critical flight days", "Never update firmware — it voids warranties"], answerIndex: 2 },
          { question: "At what capacity threshold should LiPo batteries be retired from the fleet?", options: ["Never — batteries last indefinitely with proper care", "When they physically break in half", "When they reach 50% of original capacity", "When capacity drops below 80% or after 300-500 charge cycles"], answerIndex: 3 },
          { question: "What is the #1 safety risk in agricultural drone fleet operations?", options: ["LiPo battery fires from damaged, overcharged, or improperly stored batteries", "GPS signal loss in remote fields", "Propeller noise disturbing neighbors", "Software crashes during missions"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Regulations & Flight Operations Management",
      objectives: [
        "Understand — the regulatory framework (licensing, airspace, privacy) for farm drones.",
        "Apply — keep operations compliant with current rules.",
        "Analyze — structure operations for scalability as rules evolve.",
        "Create — an operations management system covering crews, sites, and records.",
      ],
      content: [
        { type: "paragraph", text: "Drone regulations are evolving rapidly and vary dramatically by country — but universally trend toward requiring more documentation, pilot competency verification, and airspace management as drone operations scale. The regulatory framework clusters by weight: sub-250g craft face minimal requirements almost everywhere (no registration in many countries), 250g-25kg (most agricultural drones) require pilot certification, registration, and operational rules, and 25kg+ require special airworthiness certification. Understanding your jurisdiction's specific rules is the operator's legal responsibility." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=PxEmg8OHNYg",
          caption: "Drone safety rules and standard operating conditions.",
          summary: "A video on drone safety rules and standard operating conditions. It covers the rules for safe drone flights.",
        },
        { type: "code", text: "GLOBAL DRONE REGULATION COMPARISON\n====================================\n\nRegulation Area    | United States   | European Union | Australia\n-------------------|-----------------|----------------|---------------\nPilot License      | Part 107        | EASA A1/A2/A3  | RePL\n                   | (FAA)           | (EU-wide)      | (CASA)\n\nRegistration       | Required >250g  | Required >250g | Required >2kg\n                   | FAA N-number    | National auth  | CASA\n\nAirspace           | LAANC (automated| U-space (being | airspace\nAuthorization      | near airports)  | implemented)   | notification\n                   | or manual waiver|                |\n\nBVLOS              | Waiver required | Specific Ops   | BVLOS ready\n                   | (107.31)        | Authorization  | with safety\n                   |                 | (SOA) required | case\n\nSpraying (Ag)     | State pesticide regs  | National plant | APVMA\n                   | + Part 107      | protection law | approval +\n                   |                 | + EASA         | RePL\n\nMax Altitude       | 400ft (122m)    | 120m (400ft)   | 120m AGL\nabove ground       | AGL             | AGL            |\n\nRemote ID          | Required from   | Required from  | Being\n                   | 2024            | 2024           | implemented\n\nInsurance          | Recommended     | Required for   | Required\n                   | (not mandated)  | commercial     | (commercial)\n\nMin Age            | 16 (Part 107)   | 16 (A2/A3)     | 18 (RePL)\n\nKey differences in agricultural spraying:\n  USA: Federal pesticide law (FIFRA) + state regulations\n       Each state has different application rules\n  EU:  Plant Protection Product Regulation (EU 1107/2009)\n       + national implementation varies by member state\n  AUS: APVMA approves products + CASA approves operations" },
        { type: "paragraph", text: "Operations management software transforms regulatory compliance from a paperwork burden into automated routine. Platforms like DroneDeploy, AirData, and KittyHawk automatically record flight logs (date, duration, location, altitude, pilot), track airspace authorizations (LAANC near US airports), monitor maintenance intervals against manufacturer schedules, verify pilot currency and certification status, and generate audit trails that regulators increasingly request during inspections. For fleet operations, this software becomes as essential as the drones themselves — manual record-keeping at fleet scale is impractical." },
        { type: "paragraph", text: "Scaling from one drone to a fleet changes the job fundamentally. Standard Operating Procedures (SOPs) must be written so any certified pilot can execute missions consistently — the operation cannot depend on one expert. Standardize hardware within fleets to simplify spare parts inventory and cross-pilot training. Schedule missions around weather windows systematically using 10-day forecast planning rather than opportunistic flying. Centralize data processing so imagery is comparable across pilots, dates, and fields. And establish clear chain-of-command for go/no-go decisions when conditions are marginal." },
        { type: "code", text: "FLEET OPERATIONS SCALING FRAMEWORK\n====================================\n\n1-2 DRONES (Startup Phase):\n  Owner-operator manages everything\n  1 pilot, 1 tablet controller\n  Manual flight log spreadsheet\n  Standard consumer/business insurance\n  Annual revenue potential: $15,000-40,000\n  Break-even: 100-200 flight hours/year\n\n3-5 DRONES (Growth Phase):\n  2-3 certified pilots needed\n  Fleet management software essential\n  Written SOPs for all mission types\n  Dedicated maintenance schedule\n  Commercial liability insurance required\n  Annual revenue: $50,000-150,000\n  Key hire: operations manager\n\n6-10 DRONES (Scale Phase):\n  4-6 pilots with shift scheduling\n  Enterprise fleet management platform\n  In-house maintenance technician\n  Quality management system (ISO-like)\n  Dedicated data processing team\n  Annual revenue: $200,000-500,000\n  Geographic service radius: 100+ miles\n\n10+ DRONES (Enterprise Phase):\n  Regional operation with multiple bases\n  Dispatch and logistics coordination\n  Regulatory affairs specialist\n  R&D for new applications\n  Training academy for new pilots\n  Annual revenue: $500,000-2,000,000+\n\nFinancial model (5-drone fleet, spraying service):\n  Revenue: 5 drones x 30 ac/day x 120 days x $12/ac\n         = $216,000/year\n  Costs:\n    Drones (depreciation): $25,000/yr\n    Batteries (consumable): $12,000/yr\n    Chemicals (pass-through): included in price\n    Pilot labor (2 x $45K): $90,000/yr\n    Insurance + training:   $15,000/yr\n    Software + admin:       $8,000/yr\n  TOTAL COSTS:             $150,000/yr\n  NET PROFIT:              $66,000/yr\n  ROI on equipment:        ~90%" },
        { type: "note", tone: "info", text: "The most valuable regulatory investment for agricultural drone operators is obtaining the spraying/chemical application certification specific to your state or country. This certification unlocks the highest-value service — precision chemical application at $10-20/acre — versus basic mapping/scouting at $3-8/acre. The additional training typically takes 1-2 weeks and pays for itself within the first spraying season." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAA — Small UAS Regulations (Part 107)",
              url: "https://www.faa.gov/newsroom/small-unmanned-aircraft-systems-uas-regulations-part-107",
              note: "The core rulebook for commercial drone operations, including agriculture.",
            },
            {
              label: "Univ. of Maryland Extension — Guide to FAA Part 107 Certification",
              url: "https://extension.umd.edu/resource/guide-faa-part-107-certification-and-drone-registration-fs-2026-0803",
              note: "Practical walkthrough of remote pilot certification and registration for ag operators.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What extra approval does beyond-visual-line-of-sight (BVLOS) flying require in most countries?", options: ["No special approval anywhere in the world", "Special waivers or Specific Operations Authorization from aviation authorities, plus Remote ID broadcast", "Just a smartphone app notification to air traffic control", "Only good weather and no other aircraft nearby"], answerIndex: 1 },
          { question: "Why is it important to standardize hardware across a drone fleet?", options: ["Older drone models become illegal to operate", "Variety in equipment looks more professional to clients", "Standardization simplifies spare parts management, pilot training, and ensures consistent data collection quality", "It is legally mandated in all countries"], answerIndex: 2 },
          { question: "What is the approximate annual net profit potential for a 5-drone spraying fleet service?", options: ["$5,000-10,000 — barely covers costs", "$20,000-30,000 — modest income", "$60,000-70,000 with ~90% ROI on equipment", "$200,000+ with no operating costs"], answerIndex: 2 },
          { question: "Why is the spraying/chemical application certification the most valuable investment for agricultural drone operators?", options: ["It is legally required for all drone operations", "It eliminates the need for pilot licensing", "It is the easiest certification to obtain", "It unlocks precision chemical application at $10-20/acre versus basic mapping at $3-8/acre"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    }
  ]
};
