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
  category: "AI in Agriculture",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Capt. David Santos",
  instructorTitle: "Agricultural Drone Operations Specialist",
  order: 78,
  modules: [
    {
      title: "Drone Types & Sensors for Agriculture",
      content: [
        { type: "paragraph", text: "Agricultural drones come in two main types: multi-rotor (hover, precise, short range — ideal for targeted spraying and detailed scouting) and fixed-wing (long range, high endurance — ideal for mapping large areas). VTOL hybrids combine both advantages." },
        { type: "paragraph", text: "Camera Types: RGB (visible light — crop health, stand counts), multispectral (5-10 bands — NDVI, crop stress detection), thermal (temperature — irrigation issues, disease detection), LiDAR (3D terrain and canopy structure), and hyperspectral (200+ bands — nutrient analysis)." },
        { type: "paragraph", text: "Spraying Drones: Agriculture's fastest-growing drone application. Carry 10-50L tanks, spray with GPS precision, and cover 10-40 acres/hour. AI-guided spraying applies chemicals only where needed — reducing pesticide use 30-80% compared to blanket application." },
        { type: "paragraph", text: "Payload Capacity vs Endurance Trade-off: Heavier payloads (spray tanks, larger cameras) reduce flight time. A DJI Agras T40 carries 40L spray but flies only 10-15 minutes. A fixed-wing mapping drone with a multispectral camera flies 45-60 minutes covering 500+ acres." },
        { type: "note", tone: "info", text: "Open-Source Tools: OpenDroneMap (opendronemap.org) is free photogrammetry software for processing drone images into orthomosaics and 3D models. QGIS (qgis.org) provides free GIS analysis for drone-derived agricultural maps." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which drone type is best for mapping large areas?", options: ["Multi-rotor", "Fixed-wing", "Toy drone", "Helicopter"], answerIndex: 1 },
          { question: "How much can AI-guided drone spraying reduce pesticide use?", options: ["1-5%", "10-15%", "30-80%", "No reduction"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Flight Planning & Autonomous Operations",
      content: [
        { type: "paragraph", text: "Flight Planning Software: DJI GS Pro, Pix4Dcapture, DroneDeploy, and Agisoft Mission Planner automate flight paths. Define the area, set altitude (30-120m), overlap (70-80% for mapping), and speed — the software generates an optimal flight path." },
        { type: "paragraph", text: "Autonomous Missions: Pre-programmed flights execute without pilot input. The drone follows GPS waypoints, maintains altitude, captures images at set intervals, and returns home when done. One operator can manage multiple drones in sequence." },
        { type: "paragraph", text: "Fleet Management: Software platforms (Kittyhawk, DroneUp, Pix4Dfields) manage multiple drones, track maintenance schedules, monitor battery health, store flight logs, and ensure regulatory compliance. Essential for operations with 5+ drones." },
        { type: "paragraph", text: "Regulations: Most countries require drone pilot certification, airspace authorization, visual line of sight rules, and weight restrictions. In the US, Part 107 covers commercial operations. Beyond visual line of sight (BVLOS) requires special waivers." },
        { type: "code", prompt: true, text: "Drone Mapping Flight Parameters\n─────────────────────────────\nAltitude: 60-120m (higher = larger area, lower = better resolution)\nSpeed: 5-10 m/s (slower = better overlap)\nOverlap: 70-80% front, 60-70% side\nCamera: RGB (basic), Multispectral (NDVI), Thermal (stress)\nGSD: Ground Sample Distance = (altitude x pixel size) / focal length\nExample: 80m altitude, 12MP camera = ~2.5 cm/pixel resolution\nCoverage: Fixed-wing at 80m covers 200-400 acres per flight" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What image overlap is recommended for drone mapping?", options: ["20-30%", "50-60%", "70-80%", "100%"], answerIndex: 2 },
          { question: "What is BVLOS?", options: ["Battery Voltage Level Operating System", "Beyond Visual Line of Sight", "Basic Vehicle Launch Operating System", "Brand Verification Labeling Standard"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "AI Image Processing & Decision Support",
      content: [
        { type: "paragraph", text: "Orthomosaic Processing: Stitch thousands of drone images into a single high-resolution map (1-3 cm/pixel). Software like Pix4D, DroneDeploy, and OpenDroneMap creates georeferenced maps you can measure, annotate, and share with agronomists." },
        { type: "paragraph", text: "AI Analysis: Machine learning models automatically detect and count plants, identify weeds vs crops, measure canopy cover, assess crop health (NDVI), detect pest/disease damage, and estimate yield — all from drone imagery." },
        { type: "paragraph", text: "Prescription Maps: AI-generated maps tell other farm equipment what to do. Variable-rate application maps guide sprayers to apply different rates across the field. Planting maps adjust seed population based on soil zones. Integration with John Deere Operations Center, Climate FieldView, and other platforms." },
        { type: "paragraph", text: "Time-Series Analysis: Fly the same fields on a regular schedule (weekly during growing season). Compare maps over time to track crop development, detect problems early, and measure the effectiveness of treatments. Historical data improves AI predictions year over year." },
        { type: "note", tone: "info", text: "AI Tools: Raster Vision (GitHub) provides deep learning for aerial/satellite imagery. Sen2Agri processes Sentinel-2 satellite images for agricultural monitoring. CropHarvest offers open datasets for crop type mapping with machine learning." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What resolution can drone orthomosaics achieve?", options: ["1-3 meters per pixel", "1-3 centimeters per pixel", "1-3 millimeters per pixel", "1-3 kilometers per pixel"], answerIndex: 1 },
          { question: "What are prescription maps used for?", options: ["Decoration", "Guiding variable-rate application of inputs by farm equipment", "Weather forecasting", "Social media posts"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
