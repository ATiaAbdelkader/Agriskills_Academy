import type { CourseModule } from "./schema";

export type ExtraCourse = {
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse36: ExtraCourse = {
  title: "Drone Technology in Agriculture",
  description:
    "Learn to use agricultural drones for crop monitoring, precision spraying, field mapping, and yield estimation. From flight planning to data analysis, master the tools that are transforming modern farming.",
  category: "AgTech & AI",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 6900,
  durationMinutes: 30,
  order: 36,
  instructor: "Capt. David Okonkwo",
  instructorTitle: "UAV Operations & Precision Agriculture",
  modules: [
    {
      title: "Introduction to Agricultural Drones",
      objectives: [
        "Remember — list the main uses of drones in farming.",
        "Understand — explain what drones add over ground scouting and satellite imagery.",
        "Apply — match a drone task to the right sensor and flight.",
        "Evaluate — judge when drones are worth their cost on a farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agricultural drones (UAVs) are unmanned aerial vehicles designed for farm operations. They range from small multi-rotor drones for scouting to large fixed-wing platforms for mapping hundreds of hectares in a single flight. Drones bridge the gap between satellite imagery and ground-level observation.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ubANrz13Ysg",
          caption: "Top five benefits of drones in agriculture.",
          summary: "An overview of five benefits of drones in agriculture. It shows how drones support scouting, mapping, and spraying on a farm.",
        },
        {
          type: "paragraph",
          text: "Key applications include: crop health monitoring via NDVI (Normalized Difference Vegetation Index), precision spraying of pesticides and fertilizers, field boundary mapping, irrigation management, livestock monitoring, and post-harvest damage assessment.",
        },
        {
          type: "paragraph",
          text: "The agricultural drone market is growing at 30% annually because drones reduce input costs by 20-30%, improve crop yields by 5-15%, and provide data that was previously only available from expensive manned aircraft flights.",
        },
        {
          type: "paragraph",
          text: "The Economics of Drone Adoption: A single multispectral drone costs $3,000-$15,000 (DJI Matrice 350 RTK at ~$11,000, senseFly eBee at ~$20,000). For a 200-hectare farm, that investment pays back in 1-2 seasons through input savings alone: $30-$50/hectare in reduced pesticide waste, $15-$25/hectare in optimized fertilizer, and $20-$40/hectare in early stress detection preventing yield loss.",
        },
        {
          type: "paragraph",
          text: "Drones vs Alternatives: Satellite imagery costs $2-$10/hectare per pass but is cloud-dependent and 3-5 day latency. Manned aircraft surveys cost $8-$15/hectare and require scheduling weeks ahead. Drones cost $2-$5/hectare (amortized over ownership life), fly on-demand within 24 hours, and deliver 5-10 cm/pixel resolution versus satellite's 10-30 m/pixel.",
        },
        {
          type: "code",
          text: "=== PLATFORM COMPARISON ===\n                    Multi-rotor    Fixed-wing    Hybrid VTOL\nCoverage/flight:    10-50 ha      100-400 ha    50-200 ha\nFlight time:        20-40 min     45-90 min     30-60 min\nPayload:            2-20 kg       0.5-2 kg      2-10 kg\nHover capability:   Yes           No            Yes\nSpray capability:   Yes           No            Yes\nCost (camera):      $3k-$15k      $15k-$50k     $20k-$40k\nBest for:           Scouting,     Mapping,      Versatile\n                    spraying      NDVI surveys  operations\n\n=== MARKET GROWTH ===\n2020: $1.2B global ag drone market\n2025: $5.7B projected (30% CAGR)\n2030: $18.2B projected\n\n=== ROI FOR 200-HECTARE FARM (Annual) ===\nPesticide savings:    $6,000-$10,000\nFertilizer savings:   $3,000-$5,000\nEarly stress detection: $4,000-$8,000\nYield improvement:    $8,000-$15,000\nTotal annual benefit: $21,000-$38,000\nDrone investment:     $10,000-$15,000\nPayback period:       6-12 months",
        },
        {
          type: "note",
          tone: "info",
          text: "The Resolution Advantage — Drone multispectral cameras capture 5-10 cm/pixel resolution, revealing individual plant stress. Satellite imagery at 10-30 m/pixel can only detect field-level patterns. For precision agriculture, drone resolution is essential.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Iowa State Crop News - Legally Operating a Drone in Agriculture",
            url: "https://crops.extension.iastate.edu/cropnews/2020/03/legally-operating-drone-agriculture-industry",
            note: "What drones actually do on farms plus the rules that apply the day you start flying.",
          },
          {
            label: "University of Arizona - Drone Safety on Farms and Ranches",
            url: "https://extension.arizona.edu/publication/drone-safety-farms-and-ranches",
            note: "Scouting, imaging and spraying use cases with certification and safety fundamentals.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Drone Fundamentals",
          passPercent: 60,
          questions: [
            {
              question: "What does NDVI measure in agriculture?",
              options: [
                "Crop health and vigor using light reflection",
                "Soil moisture content",
                "Air temperature",
                "Wind speed",
              ],
              answerIndex: 0,
            },
            {
              question: "How much can drones reduce input costs on a 200-hectare farm?",
              options: [
                "Drones increase costs",
                "20-30%, or $21,000-$38,000 annually when combining all savings",
                "Less than 1%",
                "50-60%",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the key advantage of drones over satellite imagery?",
              options: [
                "Satellites cannot see farms",
                "Drones fly higher",
                "On-demand availability and 5-10 cm/pixel resolution vs satellite's 10-30 m/pixel",
                "Drones are always cheaper",
              ],
              answerIndex: 2,
            },
            {
              question: "Which drone type covers the most area per flight?",
              options: [
                "Multi-rotor drones (10-50 hectares)",
                "Toy drones",
                "All types cover the same area",
                "Fixed-wing drones (100-400 hectares)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Drone Types & Selection",
      objectives: [
        "Remember — compare multirotor and fixed-wing drone designs.",
        "Understand — explain how payload, flight time, and coverage trade off.",
        "Apply — select a drone for mapping, spraying, or both.",
        "Evaluate — choose between buying, hiring, or sharing drone services.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Multi-rotor drones (quadcopters, hexacopters) are ideal for precision spraying and targeted scouting. They hover in place, fly slowly, and carry spray payloads. Fixed-wing drones cover large areas quickly — up to 400 hectares per flight — making them perfect for field mapping and NDVI surveys.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=SI8FN3ur-9g",
          caption: "Choosing the right drone for your farm.",
          summary: "A guide to choosing the right drone for your farm. It covers drone types, sensors, and what to consider for farm work.",
        },
        {
          type: "paragraph",
          text: "Key specifications to compare: flight time (20-60 minutes), payload capacity (2-20 kg), camera resolution (multispectral is essential for crop health), GPS accuracy (RTK centimeter-level accuracy for precision agriculture), and spray width (for spraying drones).",
        },
        {
          type: "paragraph",
          text: "Consider your specific needs: small farms under 50 hectares benefit from multi-rotor versatility. Large operations over 200 hectares need fixed-wing efficiency. Hybrid VTOL (Vertical Take-Off and Landing) drones combine both capabilities but at higher cost.",
        },
        {
          type: "paragraph",
          text: "Platform Deep Dive: DJI Agras T40 carries 40 kg spray payload, covers 20 hectares/hour, and costs ~$15,000. The DJI Mavic 3 Multispectral ($8,000) is the most popular scouting drone — 4 spectral bands plus RGB, 43-minute flight time, weighs under 2 kg (simpler regulations). For mapping, the senseFly eBee X covers 500 ha/day with RTK accuracy of 2 cm.",
        },
        {
          type: "paragraph",
          text: "The Camera Decision: Standard RGB cameras ($200-$500) show visual problems but miss hidden stress. Multispectral cameras ($3,000-$15,000) capture 4-5 spectral bands for NDVI, NDRE, and other vegetation indices. Hyperspectral cameras ($20,000+) are research-grade and rarely justified for farming. For most operations, multispectral is the sweet spot.",
        },
        {
          type: "code",
          text: "=== SELECTION BY FARM SIZE ===\nFarm Size      Recommended Platform         Budget\n<25 ha:        DJI Mavic 3 Multispectral    $8,000\n25-100 ha:     DJI Matrice 350 RTK + P4     $15,000-$20,000\n100-500 ha:    Fixed-wing (senseFly eBee)   $20,000-$35,000\n>500 ha:       Fixed-wing + spray drone      $35,000-$60,000\n\n=== KEY SPECS COMPARISON ===\nModel               Weight   Flight   Payload  Camera\n                    (kg)    (min)    (kg)     Type\nDJI Mavic 3M:       0.95    43       0        Multi\nDJI Matrice 350:    6.3     55       2.7      External\nDJI Agras T40:     39.9     20      40        RGB+Spray\nsenseFly eBee X:    0.8     90       0.8      Multi\nWingtraOne:         5.0     59       0.8      Multi\n\n=== SPRAY DRONE SPECS (DJI Agras T40) ===\nSpray tank:       40 liters\nSpray width:      4-7 meters\nApplication rate: 1.5-3 L/hectare\nCoverage:         20 hectares/hour\nDroplet size:     100-300 microns (adjustable)\nNozzle type:      Centrifugal (uniform droplets)",
        },
        {
          type: "note",
          tone: "info",
          text: "RTK GPS Matters — Standard GPS gives 2-5 meter accuracy. RTK (Real-Time Kinematic) GPS gives 1-2 cm accuracy. For precision spraying and mapping, RTK is essential — it ensures the drone follows exact flight paths and that NDVI maps align with previous flights for time-series comparison.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "University of Arizona - Drone Safety on Farms and Ranches",
            url: "https://extension.arizona.edu/publication/drone-safety-farms-and-ranches",
            note: "Fixed-wing vs multirotor trade-offs, sensor payloads and choosing by farm job.",
          },
          {
            label: "FAA - Dispensing Chemicals and Agricultural Products",
            url: "https://www.faa.gov/uas/advanced_operations/dispensing_chemicals",
            note: "FAA overview of agricultural aircraft classes - including which drone category fits spraying.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Drone Selection",
          passPercent: 60,
          questions: [
            {
              question: "Which drone type is best for covering large fields quickly?",
              options: [
                "Fixed-wing drones (up to 400 ha per flight)",
                "Quadcopter drones (10-50 ha per flight)",
                "Toy drones",
                "Helicopter drones only",
              ],
              answerIndex: 0,
            },
            {
              question: "What camera capability is essential for crop health monitoring?",
              options: [
                "Infrared only",
                "Multispectral imaging (4-5 spectral bands)",
                "Selfie camera",
                "4K video only",
              ],
              answerIndex: 1,
            },
            {
              question: "What budget is realistic for a first agricultural drone on a 30-hectare farm?",
              options: [
                "$100,000 for a manned aircraft",
                "$100 for a basic camera drone",
                "$8,000-$15,000 for a multispectral multi-rotor",
                "$500 for a toy drone",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is RTK GPS important for precision agriculture drones?",
              options: [
                "It makes the drone fly faster",
                "It is only needed for video recording",
                "It reduces battery consumption",
                "It provides 1-2 cm accuracy for consistent flight paths and map alignment",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Flight Planning & Regulations",
      objectives: [
        "Remember — state the basic legal requirements for flying a drone.",
        "Understand — explain why flight plans must respect airspace and weather.",
        "Apply — plan a safe survey flight with altitude, overlap, and battery margin.",
        "Analyze — respond to a no-fly zone or weather warning during a mission.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Safe drone operations require flight planning software that maps field boundaries, calculates optimal flight paths, sets altitude and overlap parameters, and accounts for airspace restrictions. Popular apps include DJI Ground Station, Pix4Dcapture, and DroneDeploy.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BF1gMs8X7KU",
          caption: "Drone flight planning step by step — safety, airspace and weather.",
          summary: "A step-by-step video on drone flight planning. It covers safety checks, airspace rules, and weather before a flight.",
        },
        {
          type: "paragraph",
          text: "Agricultural drone regulations vary by country but generally require: pilot certification, drone registration, operational limits (visual line of sight, maximum altitude), insurance, and sometimes agricultural spraying permits. Always check local aviation authority rules before flying.",
        },
        {
          type: "paragraph",
          text: "Safety essentials: pre-flight checklist (battery, propellers, GPS lock, wind speed), maintaining safe distances from people and structures, no-fly zones near airports, weather minimums (wind under 15 km/h, no rain), and emergency procedures for signal loss or mechanical failure.",
        },
        {
          type: "paragraph",
          text: "Flight Planning Parameters for NDVI Mapping: Forward overlap 70-80% (images overlap in the direction of flight), side overlap 60-70% (adjacent flight lines overlap), altitude 30-60 m (lower = higher resolution but more images), ground sampling distance (GSD) target of 3-5 cm/pixel for crop-level detail.",
        },
        {
          type: "paragraph",
          text: "The Time-of-Day Factor: Fly between 10:00 AM and 2:00 PM for NDVI — the sun angle is highest, shadows are minimal, and light conditions are most consistent. Morning dew can distort readings. Cloudy days create uneven lighting that corrupts spectral data. Always fly under consistent light conditions.",
        },
        {
          type: "code",
          text: "=== NDVI MAPPING FLIGHT PLAN ===\nField: 100 hectares rectangular\nAltitude: 40 m AGL\nGSD (Ground Sampling Distance): 3.5 cm/pixel\nForward overlap: 75%\nSide overlap: 65%\nSpeed: 5 m/s\nCamera trigger interval: 2.1 seconds\nImages per flight: ~2,800\nFlight lines: 28 parallel lines\nTotal flight time: ~55 minutes\n\n=== PRE-FLIGHT CHECKLIST ===\n[x] Battery charged >80% (10.5V per cell for 6S)\n[x] Propellers undamaged, tight, balanced\n[x] GPS lock: 12+ satellites, HDOP < 2.0\n[x] Wind speed: < 15 km/h (check at flight altitude)\n[x] No precipitation or fog\n[x] Flight area clear of people/animals\n[x] Airspace check: no NOTAM restrictions\n[x] Camera/lens clean, settings correct\n[x] Memory card formatted, sufficient space\n[x] Emergency procedures reviewed\n\n=== REGULATION SUMMARY (FAA Part 107) ===\nMax altitude: 122 m (400 ft) AGL\nMax speed: 160 km/h (100 mph)\nVisual line of sight: Required\nNight operations: Anti-collision lights required\nOver people: Category-dependent restrictions\nRemote ID: Required for all commercial operations\nPart 107 certificate: Required for commercial use\nMedical: Self-certification (no flight physical)",
        },
        {
          type: "note",
          tone: "warn",
          text: "Always Check Local Regulations — Drone laws vary significantly by country and region. Many countries require specific pilot licenses for agricultural spraying, restrict flights near airports and populated areas, and mandate insurance. Violating regulations can result in heavy fines or criminal charges.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Ohio State Farm Office - Part 107 (drone rules blog)",
            url: "https://farmoffice.osu.edu/blog-tags/part-107",
            note: "Legal analysis of the Part 107 small-UAS rule written for farm operators.",
          },
          {
            label: "FAA - Unmanned Aircraft Systems",
            url: "https://www.faa.gov/uas",
            note: "The official hub: registration, remote pilot certificate and airspace rules.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Flight Planning",
          passPercent: 60,
          questions: [
            {
              question: "What is the maximum recommended wind speed for safe drone flight?",
              options: [
                "Under 15 km/h",
                "Under 50 km/h",
                "Wind does not matter",
                "Only in calm weather",
              ],
              answerIndex: 0,
            },
            {
              question: "What forward overlap percentage is recommended for NDVI mapping?",
              options: [
                "Overlap does not matter",
                "70-80%",
                "10-20%",
                "50% is sufficient",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should NDVI flights be conducted between 10 AM and 2 PM?",
              options: [
                "Wind is strongest",
                "Drones fly faster at midday",
                "Highest sun angle, minimal shadows, consistent light conditions",
                "Temperature is lowest",
              ],
              answerIndex: 2,
            },
            {
              question: "What does GSD (Ground Sampling Distance) measure?",
              options: [
                "The drone's flight speed",
                "The battery consumption rate",
                "The number of images captured",
                "The pixel resolution on the ground — lower GSD means finer detail",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Crop Health Monitoring & NDVI",
      objectives: [
        "Remember — explain what the NDVI index measures.",
        "Understand — explain how vegetation indices reveal stress before the eye can see it.",
        "Apply — process a drone image into an NDVI map.",
        "Analyze — interpret patterns on an NDVI map and ground-check them.",
      ],
      content: [
        {
          type: "paragraph",
          text: "NDVI (Normalized Difference Vegetation Index) is the most widely used remote sensing metric for crop health. It measures the difference between near-infrared (which healthy vegetation reflects strongly) and red light (which healthy vegetation absorbs). NDVI values range from -1 to +1, with healthy crops typically above 0.6.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zz5s74Lcduw",
          caption: "Multispectral drone analysis — agricultural mapping with NDVI.",
          summary: "A video on multispectral drone analysis and NDVI mapping for agriculture. It shows how to turn drone images into maps of crop health.",
        },
        {
          type: "paragraph",
          text: "Multispectral cameras capture light in specific wavelengths: Red, Green, Blue, Red Edge, and Near-Infrared. Each wavelength reveals different plant information. Red Edge is particularly sensitive to chlorophyll content and nitrogen status, making it invaluable for fertilizer management.",
        },
        {
          type: "paragraph",
          text: "NDVI maps reveal patterns invisible to the naked eye: early pest infestations, nutrient deficiencies, water stress zones, and drainage problems. These maps become actionable when combined with GPS-guided variable-rate application equipment for targeted input placement.",
        },
        {
          type: "paragraph",
          text: "Beyond NDVI: NDRE (Normalized Difference Red Edge) is more sensitive in high-biomass crops like mature corn and wheat where NDVI saturates. SAVI (Soil Adjusted Vegetation Index) corrects for soil background in sparse crops like early-season soybeans. EVI (Enhanced Vegetation Index) handles atmospheric haze better. Choose the right index for your crop stage.",
        },
        {
          type: "paragraph",
          text: "Temporal Analysis: The real power comes from comparing NDVI over time. A healthy crop shows steadily increasing NDVI through vegetative stages. Sudden drops indicate stress events. By flying the same field every 7-14 days during the growing season, you build a health timeline that reveals when and where problems started.",
        },
        {
          type: "code",
          text: "=== NDVI VALUE INTERPRETATION ===\nValue Range        Meaning\n-1.0 to -0.1:      Water, bare soil, rock\n-0.1 to 0.1:       Bare soil, pavement\n0.1 to 0.2:        Sparse vegetation, stressed crops\n0.2 to 0.4:        Moderate vegetation, early growth\n0.4 to 0.6:        Good vegetation cover\n0.6 to 0.8:        Healthy, dense vegetation\n0.8 to 1.0:        Very dense, very healthy (forest canopy)\n\n=== VEGETATION INDEX COMPARISON ===\nNDVI = (NIR - Red) / (NIR + Red)\n  Best for: General crop health, early-mid season\n  Limitation: Saturates in dense canopy (>0.8)\n\nNDRE = (NIR - RedEdge) / (NIR + RedEdge)\n  Best for: Late-season crops, nitrogen management\n  Advantage: Does not saturate in high-biomass crops\n\nSAVI = ((NIR - Red) / (NIR + Red + L)) x (1 + L)\n  L = 0.5 (soil brightness correction factor)\n  Best for: Sparse crops, early growth, bare soil visible\n\nEVI = 2.5 x ((NIR - Red) / (NIR + 6xRed - 7.5xBlue + 1))\n  Best for: Hazy conditions, dense vegetation\n  Advantage: Atmospheric correction built in\n\n=== CROP STAGE INDEX RECOMMENDATIONS ===\nCrop Stage          Best Index    Why\nPre-emergence:      Bare soil     No vegetation to measure\nEmergence-V3:       SAVI          Soil background visible\nV6-Tasseling:       NDVI          Peak sensitivity range\nSilk-R1:            NDRE          NDVI saturating\nMaturity:           NDRE/NDVI     Track senescence pattern",
        },
        {
          type: "note",
          tone: "info",
          text: "NDVI Saturates in Dense Crops — When corn reaches tasseling stage, NDVI values cluster around 0.8-0.9 regardless of health differences. Switch to NDRE for meaningful discrimination between healthy and stressed plants in mature, dense canopies.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "NASA Earth Observatory - Measuring Vegetation (NDVI & EVI)",
            url: "https://science.nasa.gov/earth/earth-observatory/measuring-vegetation-ndvi-evi/",
            note: "What NDVI measures and how to read greenness maps - the theory behind the index.",
          },
          {
            label: "NASA Earthdata - Normalized Difference Vegetation Index",
            url: "https://www.earthdata.nasa.gov/topics/land-surface/normalized-difference-vegetation-index-ndvi",
            note: "Data products and definitions for computing NDVI from imagery, drone or satellite.",
          },
          ],
        },
        {
          type: "quiz",
          title: "NDVI & Crop Health",
          passPercent: 60,
          questions: [
            {
              question: "What does NDVI measure?",
              options: [
                "Difference between near-infrared and red light reflection",
                "Soil temperature",
                "Wind direction",
                "Humidity levels",
              ],
              answerIndex: 0,
            },
            {
              question: "When should you switch from NDVI to NDRE for crop monitoring?",
              options: [
                "When crops reach high biomass and NDVI values saturate above 0.8",
                "Never — NDVI works in all conditions",
                "Only during winter",
                "When the drone battery is low",
              ],
              answerIndex: 0,
            },
            {
              question: "What does SAVI correct for that NDVI does not?",
              options: [
                "GPS accuracy errors",
                "Soil background interference in sparse crops",
                "Atmospheric haze",
                "Drone altitude variations",
              ],
              answerIndex: 1,
            },
            {
              question: "What NDVI value typically indicates healthy crops?",
              options: [
                "Above 0.6",
                "Below 0.2",
                "Exactly 0",
                "Below -0.5",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Precision Spraying & Application",
      objectives: [
        "Remember — state the requirements for legal drone spraying.",
        "Understand — explain how drift and coverage differ from ground rigs.",
        "Apply — plan a spray mission with correct rates and weather limits.",
        "Evaluate — judge when drone spraying beats ground application.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agricultural spray drones can reduce pesticide use by 30-50% compared to blanket application. They target only affected areas identified by scouting or NDVI maps, apply precise doses, and operate at heights that ensure uniform coverage with minimal drift.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Dn7Q4oIrP3I",
          caption: "DJI Agras T16 — an agricultural spraying drone.",
          summary: "A look at the DJI Agras T16 agricultural spraying drone. It shows the aircraft and how it is used to spray crops.",
        },
        {
          type: "paragraph",
          text: "Key spray parameters: flight speed (4-8 km/h for fine droplets), height above canopy (2-3 meters), nozzle type (deflector or fan), droplet size (150-300 microns), and swath width (3-8 meters depending on rotor configuration).",
        },
        {
          type: "paragraph",
          text: "Variable-rate spraying uses prescription maps generated from NDVI data. High-NDVI areas receive lower doses (healthy crop, less pest pressure), while low-NDVI zones receive targeted higher doses. This precision saves chemicals, reduces environmental impact, and improves efficacy.",
        },
        {
          type: "paragraph",
          text: "Drone Spraying Economics: Blanket spraying costs $15-$25/hectare (chemical + labor + equipment). Drone spot-spraying costs $8-$15/hectare but covers only 20-40% of the field. Net savings: $5-$12/hectare. Over 200 hectares and 4 spray events per season, that's $4,000-$9,600 in annual savings — plus reduced chemical exposure and environmental impact.",
        },
        {
          type: "paragraph",
          text: "Drift Management: Wind speed is the primary drift risk. Fly below 10 km/h wind. Use coarser droplets (200-300 microns) in windy conditions. Apply in early morning or late afternoon when wind is typically lowest and thermal updrafts are minimal. Avoid spraying near water bodies, organic farms, or residential areas.",
        },
        {
          type: "code",
          text: "=== SPRAY PARAMETER GUIDELINES ===\nParameter          Target Value       Notes\nFlight speed:      4-8 km/h           Slower = finer droplets\nHeight:            2-3 m above canopy Lower for fine spray\nDroplet size:      150-300 microns    Adjust for wind\nSwath width:       3-8 m              Depends on rotors\nApplication rate:  1-5 L/hectare      Crop/chemical dependent\n\n=== CHEMICAL-SPECIFIC SETTINGS ===\nHerbicide:         200-300 microns    Coarse = less drift\nInsecticide:       150-200 microns    Fine = better coverage\nFungicide:         200-250 microns    Medium = balanced\nFoliar fertilizer: 150-200 microns    Fine = leaf absorption\n\n=== VARIABLE-RATE SPRAYING LOGIC ===\nNDVI > 0.6 (healthy):   Apply 50% of standard rate\nNDVI 0.4-0.6 (moderate): Apply 100% of standard rate\nNDVI < 0.4 (stressed):   Apply 150% of standard rate\nNDVI < 0.2 (bare/severe): Skip or investigate first\n\n=== DRIFT RISK MANAGEMENT ===\nWind 0-5 km/h:    Low risk, fine droplets OK\nWind 5-10 km/h:  Moderate risk, increase droplet size\nWind 10-15 km/h: High risk, coarse droplets only\nWind >15 km/h:   DO NOT SPRAY — unacceptable drift risk\n\nTemperature >30C: Increase droplet size (evaporation)\nHumidity <40%:    Increase droplet size (evaporation)\nThermal updrafts: Fly lower, coarser droplets",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never Spray in High Wind — Drift from aerial application can carry chemicals 500+ meters in moderate wind, contaminating neighboring crops, water sources, and communities. Always verify wind conditions at flight altitude (not just ground level) before starting spray operations.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "FAA - Dispensing Chemicals and Agricultural Products (Part 137)",
            url: "https://www.faa.gov/uas/advanced_operations/dispensing_chemicals",
            note: "The certification and operating rules for drones that spray or dispense products.",
          },
          {
            label: "Sprayers 101",
            url: "https://sprayers101.com/",
            note: "Practical application science - nozzle choice, drift and coverage that apply to aerial work.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Precision Spraying",
          passPercent: 60,
          questions: [
            {
              question: "How much can spray drones reduce pesticide use compared to blanket application?",
              options: [
                "They use more pesticides",
                "No reduction possible",
                "30-50% by targeting only affected areas",
                "Less than 5%",
              ],
              answerIndex: 2,
            },
            {
              question: "What droplet size should you use for herbicide application?",
              options: [
                "50-100 microns (ultrafine) for maximum coverage",
                "Droplet size does not matter",
                "Always use the finest droplets available",
                "200-300 microns (coarse) to minimize drift",
              ],
              answerIndex: 3,
            },
            {
              question: "What NDVI value range triggers a 150% application rate in variable-rate spraying?",
              options: [
                "NDVI below 0.4 (stressed vegetation)",
                "NDVI above 0.6 (healthy vegetation)",
                "NDVI between 0.4 and 0.6",
                "All zones receive the same rate",
              ],
              answerIndex: 0,
            },
            {
              question: "At what wind speed should you stop spray operations entirely?",
              options: [
                "Above 15 km/h",
                "Above 50 km/h",
                "Wind does not affect spraying",
                "Only in thunderstorms",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Data Processing & Actionable Insights",
      objectives: [
        "Remember — list the steps from raw images to a field map.",
        "Understand — explain how maps become zone-specific recommendations.",
        "Apply — produce a treatment map for a variable-rate controller.",
        "Create — design a season workflow: fly, process, act, and verify.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Raw drone data is useless without processing. Orthomosaic stitching combines hundreds of images into seamless field maps. Point cloud generation creates 3D terrain models. Plant counting algorithms estimate stand counts and detect gaps.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=n3af0I_QYxA",
          caption: "How to process RGB and multispectral drone imagery in Pix4D.",
          summary: "A tutorial on processing RGB and multispectral drone imagery in Pix4D. It shows the steps to turn drone photos into maps and measurements.",
        },
        {
          type: "paragraph",
          text: "Processing software (Pix4D, DroneDeploy, OpenDroneMap) generates georeferenced outputs: NDVI maps, elevation models, orthomosaics, and prescription maps. These outputs integrate with farm management software and GPS-guided equipment for seamless precision agriculture workflows.",
        },
        {
          type: "paragraph",
          text: "The key workflow: Fly → Process → Analyze → Act. After processing, analyze maps for problem zones, export prescription maps, and load them into variable-rate applicators. Track changes over time by comparing sequential flights to measure crop response to interventions.",
        },
        {
          type: "paragraph",
          text: "Processing Pipeline Details: Image alignment (matching features across overlapping images), bundle adjustment (calculating camera positions), point cloud generation (3D structure from stereo pairs), digital surface model (DSM) creation, orthorectification (removing terrain distortion), and vegetation index calculation. This pipeline takes 2-6 hours for 100 hectares depending on hardware.",
        },
        {
          type: "paragraph",
          text: "Open-Source vs Commercial: OpenDroneMap (free, self-hosted) produces results comparable to commercial tools but requires technical setup. Pix4D ($200-$400/month) and DroneDeploy ($100-$500/month) offer cloud processing — upload images, get results. For most farm operations, commercial cloud processing is worth the subscription cost for convenience and support.",
        },
        {
          type: "code",
          text: "=== PROCESSING PIPELINE ===\nStep 1: Image Upload & Organization\n  - Sort by flight date/field\n  - Verify image quality (blur, exposure)\n  - Check GPS metadata embedded\n\nStep 2: Image Alignment & Stitching\n  - Feature matching across 70-80% overlap\n  - Bundle adjustment for camera positions\n  - Output: Aligned image block\n\nStep 3: Point Cloud & DSM Generation\n  - Dense multi-view stereo matching\n  - 3D point cloud → Digital Surface Model\n  - Resolution: 5-10 cm/pixel\n\nStep 4: Orthomosaic Creation\n  - Terrain correction (orthorectification)\n  - Seamless tile stitching\n  - Output: GeoTIFF map (5-50 GB for 100 ha)\n\nStep 5: Vegetation Index Calculation\n  - Band math: (NIR-Red)/(NIR+Red) = NDVI\n  - Color mapping: Red (stressed) → Green (healthy)\n  - Output: GeoTIFF index map\n\nStep 6: Prescription Map Export\n  - Classify zones by index value\n  - Assign application rates per zone\n  - Export as Shapefile/GeoJSON for VRT equipment\n\n=== SOFTWARE COMPARISON ===\nTool           Cost        Cloud   Offline   Support\nPix4D:         $200-400/mo Yes     Yes       Premium\nDroneDeploy:   $100-500/mo Yes     Limited   Standard\nOpenDroneMap:  Free        Self    Yes       Community\nQGIS+Plugin:   Free        Self    Yes       Community\nAgisoft:       $3,500 one  Yes     Yes       Standard\n\n=== PROCESSING TIME ESTIMATES ===\n100 ha, 2,800 images, 5-band multispectral:\n  Pix4D cloud:     1-2 hours\n  DroneDeploy:     2-3 hours\n  OpenDroneMap:    4-8 hours (local PC)\n  Agisoft:         3-6 hours (local PC)\n\n=== ACTIONABLE OUTPUTS ===\n1. NDVI Stress Map → Identify problem zones\n2. DSM/Elevation Map → Drainage management\n3. Orthomosaic → Crop stand counting\n4. Prescription Map → Variable-rate application\n5. Time-Series Comparison → Measure intervention ROI",
        },
        {
          type: "note",
          tone: "info",
          text: "Track Results Over Time — The most valuable drone data comes from repeated flights over the same field. A single flight shows current status. Multiple flights reveal trends — is the crop recovering after treatment? Are stress zones expanding? This temporal comparison is what turns drone data into farming intelligence.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OpenDroneMap - ODM (GitHub)",
            url: "https://github.com/opendronemap/ODM",
            note: "Turn overlapping drone photos into orthomosaics and NDVI-ready maps - free and open source.",
          },
          {
            label: "QGIS - free open-source GIS",
            url: "https://qgis.org/",
            note: "The standard tool for overlaying drone maps, drawing zones and extracting field insights.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Data Processing",
          passPercent: 60,
          questions: [
            {
              question: "What does orthomosaic stitching do?",
              options: [
                "Combines hundreds of images into seamless georeferenced field maps",
                "Deletes unnecessary photos",
                "Increases drone speed",
                "Reduces image resolution",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the correct processing pipeline order?",
              options: [
                "Download → Delete → Repeat",
                "Image Alignment → Point Cloud → Orthomosaic → Vegetation Index → Prescription Map",
                "Prescription Map → Orthomosaic → Image Alignment",
                "Vegetation Index → Point Cloud → Image Alignment",
              ],
              answerIndex: 1,
            },
            {
              question: "How long does cloud-based processing typically take for 100 hectares?",
              options: [
                "24-48 hours",
                "Processing is instant",
                "1-3 hours for commercial tools (Pix4D, DroneDeploy)",
                "5-10 minutes",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is time-series drone analysis valuable?",
              options: [
                "It saves battery life",
                "It reduces image quality",
                "It is only useful for real estate",
                "It reveals trends — whether stress zones are expanding or recovering after treatment",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
