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

export const extraCourse57: ExtraCourse = {
  title: "AI-Powered Crop Monitoring",
  description: "Master the use of drones, satellite imagery, and computer vision to monitor crop health, detect stress early, and optimize field management using artificial intelligence.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 45,
  instructor: "Dr. Priya Sharma",
  instructorTitle: "Remote Sensing & AI Specialist",
  order: 57,
  modules: [
    {
      title: "Introduction to Crop Monitoring Technologies",
      objectives: [
        "Remember — list the technologies used to monitor crops at scale.",
        "Understand — explain what each technology measures and its limits.",
        "Apply — match a monitoring tool to a farm question.",
        "Evaluate — judge which monitoring investments pay back first.",
      ],
      content: [
        {
          type: "paragraph",
          text: `The Evolution of Crop Monitoring\nCrop monitoring has undergone a radical transformation over the past century, evolving from farmer intuition to AI-powered real-time analysis:\n\nTimeline of Monitoring Technologies:\n- Pre-1950s: Visual inspection — farmer walks fields, judges crop by eye and touch\n- 1950s-1970s: Aerial photography — manned aircraft capture field-scale images\n- 1980s-1990s: GPS mapping — field boundaries and yield monitors on combines\n- 2000s: Remote sensing — satellite NDVI becomes accessible to farmers\n- 2010s: Drones — ultra-high-resolution imagery at farm scale\n- 2020s: AI integration — automated analysis, real-time alerts, predictive models\n\nThe Data Explosion:\n- A single satellite pass over a 500-acre farm generates 500MB+ of spectral data\n- A drone flight at 50m altitude captures 1cm/pixel resolution — enough to see individual leaves\n- IoT sensors produce 288 data points per sensor per day (5-minute intervals)\n- A modern farm generates 500,000+ data points per day across all sources\n- No human can analyze this volume — AI is not optional, it's essential\n\nWhy AI Changes Everything:\n- Speed: AI analyzes millions of pixels in seconds (human scouts take weeks)\n- Consistency: No fatigue, no subjective judgment, no bad days\n- Early detection: AI finds stress patterns invisible to the human eye\n- Scale: Same AI system monitors 100 acres or 100,000 acres\n- Pattern recognition: AI discovers correlations humans miss\n\nKey Technologies in the Modern Monitoring Stack:\n1. Satellite multispectral imaging (Sentinel-2, Landsat, Planet Labs)\n2. UAV/drone-based RGB, multispectral, hyperspectral, and thermal cameras\n3. Ground-based IoT sensor networks (soil moisture, weather, leaf wetness)\n4. AI/ML processing pipelines (CNNs, LSTMs, Transformers)\n5. Decision support systems (DSS) with variable rate application maps\n6. Mobile apps for field alerts and scouting integration\n\nData Flow Architecture:\nSensors collect raw data → Edge processing filters noise and compresses → Cloud AI analyzes patterns and detects anomalies → Alerts and recommendations generated → Farmer receives actionable insights via mobile app → Variable rate prescriptions sent to equipment`,
        },
        {
          type: "video",
          caption: "AI in Agriculture: How Artificial Intelligence is Feeding the Future — precision agriculture, autonomous machinery and crop monitoring.",
          summary: "A video on how AI is changing agriculture. It covers precision agriculture, autonomous machinery, and crop monitoring.",
          url: "https://www.youtube.com/watch?v=qBZG3leMZMY",
        },
        {
          type: "paragraph",
          text: `Economic Impact & ROI\nThe business case for AI crop monitoring is compelling:\n\nCost Savings:\n- Input reduction: 15-25% less fertilizer, pesticide, and water through precision application\n- Early stress detection: Saves $50-100/hectare in prevented crop losses\n- Labor reduction: One drone flight replaces 2 weeks of manual scouting\n- Reduced chemical exposure: Fewer blanket applications, targeted spraying only\n\nYield Improvement:\n- 10-20% yield increase through optimized management\n- Better harvest timing based on maturity prediction\n- Reduced crop losses from early pest/disease detection\n- Optimized irrigation scheduling saves water while maintaining yield\n\nSystem ROI (500-acre operation):\n- Annual system cost: $5,000-20,000 (software, drone service, sensor data)\n- Input savings: $10,000-20,000/year (15-25% reduction)\n- Yield improvement: $15,000-30,000/year (10-20% increase)\n- Labor savings: $3,000-8,000/year\n- Total annual benefit: $28,000-58,000\n- Net ROI: 150-400% in year one\n- Payback period: First growing season\n\nReal-World Results:\n- US corn farmers: $25-40/acre savings from variable rate nitrogen\n- Brazilian soybean: 12-day early disease detection saved $35/hectare\n- Indian rice: AI irrigation scheduling reduced water use 30% with no yield loss\n- European wheat: Yield prediction accuracy within 5% at mid-season`,
        },
        {
          type: "note",
          tone: "info",
          text: "Start with free satellite data (Sentinel-2) and open-source tools (QGIS, Google Earth Engine) before investing in drones or commercial platforms. This lets you learn the fundamentals at zero cost and build a business case for further investment based on actual results.",
        },
        {
          type: "code",
          text: `AI CROP MONITORING TECHNOLOGY STACK
=====================================

Satellite Platforms Comparison:
┌──────────────┬────────┬──────────┬────────┬──────────┐\n│ Platform     │Resolut.│Revisit   │ Cost   │ Best For │\n├──────────────┼────────┼──────────┼────────┼──────────┤\n│ Sentinel-2   │ 10m    │ 5 days   │ Free   │ Regional │\n│ Landsat 8/9  │ 30m    │ 16 days  │ Free   │ National │\n│ Planet Labs  │ 3m     │ Daily    │ $$     │ Farm     │\n│ MODIS        │ 250m   │ Daily    │ Free   │ Continen.│\n│ WorldView    │ 0.3m   │ 1-3 days │ $$$    │ Precision│\n└──────────────┴────────┴──────────┴────────┴──────────┘

Drone System Comparison:
┌──────────────┬──────────┬──────────┬──────────┬──────────┐\n│ Type         │ Range    │ Endurance│ Payload  │ Cost     │\n├──────────────┼──────────┼──────────┼──────────┼──────────┤\n│ Multirotor   │ 2-5 km   │ 20-40min │ 0.5-2 kg │ $1-5K    │\n│ Fixed-wing   │ 10-50 km │ 45-90min │ 1-5 kg   │ $5-20K   │\n│ VTOL hybrid  │ 10-30 km │ 30-60min │ 1-3 kg   │ $8-25K   │\n│ Nano drone   │ <1 km    │ 10-15min │ <0.5 kg  │ $200-1K  │\n└──────────────┴──────────┴──────────┴──────────┴──────────┘

Sensor Types & Applications:
  RGB Camera:          Visual inspection, plant counting, canopy cover
  Multispectral (5-10): NDVI, NDRE, crop health classification
  Hyperspectral (100+): Specific stress identification, nutrient analysis
  Thermal:             Water stress, disease fever, frost detection
  LiDAR:               3D canopy structure, terrain mapping, biomass

ROI Calculator (500 acres):
  System annual cost:              $8,000-15,000
  Input savings (20% reduction):  $15,000-25,000
  Yield improvement (15% increase): $20,000-35,000
  Labor savings:                    $4,000-8,000
  ────────────────────────────────────────────
  Total annual benefit:            $39,000-68,000
  Net annual ROI:                  $24,000-53,000
  Payback period:                  First season`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Karmakar 2024 - Crop monitoring by multimodal remote sensing",
              url: "https://www.sciencedirect.com/science/article/pii/S2352938523001751",
              note: "197-citation review: optical and radar fusion for cropland monitoring.",
            },
            {
              label: "NASA Earth Observatory - Measuring Vegetation (NDVI & EVI)",
              url: "https://science.nasa.gov/earth/earth-observatory/measuring-vegetation-ndvi-evi/",
              note: "Foundational vegetation indices used in satellite crop monitoring.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the primary advantage of AI crop monitoring over traditional field scouting?",
              options: [
                "It works perfectly in all weather conditions",
                "It costs less than manual scouting",
                "It analyzes millions of data points simultaneously and detects stress invisible to the human eye",
                "It requires no equipment or internet connection",
              ],
              answerIndex: 2,
            },
            {
              question: "How far ahead can AI detect nutrient deficiencies compared to visible symptoms?",
              options: ["1 month", "1-2 days", "1-2 weeks", "2-3 weeks before visible symptoms appear"],
              answerIndex: 3,
            },
            {
              question: "What is the typical payback period for an AI crop monitoring system on a 500-acre farm?",
              options: ["5+ years", "3-5 years", "First growing season", "It never pays for itself"],
              answerIndex: 2,
            },
            {
              question: "Why is AI considered essential rather than optional for modern farm data?",
              options: [
                "Modern farms generate 500,000+ data points per day — no human can analyze this volume",
                "AI eliminates the need for sensors",
                "AI is cheaper than hiring agronomists",
                "AI is required by law",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Satellite Imagery & Remote Sensing",
      objectives: [
        "Remember — explain the resolution trade-offs of satellite imagery.",
        "Understand — describe how vegetation indices are computed and used.",
        "Apply — obtain and interpret a vegetation index map for a field.",
        "Analyze — spot cloud, shadow, and calibration artefacts in imagery.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Satellite Remote Sensing Fundamentals\nSatellite remote sensing provides large-scale, recurring views of agricultural land — the foundation of precision agriculture at regional and global scales.\n\nElectromagnetic Spectrum & What Each Band Reveals:\n- Visible Red (620-690nm): Absorbed by chlorophyll — healthy plants absorb red, stressed plants reflect it\n- Green (530-570nm): Reflected by healthy vegetation — gives plants their green color\n- Blue (450-495nm): Absorbed by chlorophyll, scattered by atmosphere — less useful for crop analysis\n- Near-Infrared (NIR, 780-1400nm): Strongly reflected by leaf cell structure — key band for vegetation indices\n- Short-Wave Infrared (SWIR, 1400-3000nm): Sensitive to water content in leaves — detects drought stress\n- Thermal Infrared (8-14μm): Measures surface temperature — reveals water stress, disease fever\n- Red Edge (690-740nm): Transition zone between red absorption and NIR reflection — sensitive to chlorophyll concentration\n\nKey Vegetation Indices:\n- NDVI (Normalized Difference Vegetation Index): (NIR - Red) / (NIR + Red)\n  - Most widely used, ranges from -1 to +1\n  - Healthy crops: 0.6-0.9, Stressed: 0.2-0.5, Bare soil: 0.1-0.2\n  - Limitation: Saturates at high canopy density\n\n- EVI (Enhanced Vegetation Index): Corrects for atmospheric effects and soil background\n  - Better than NDVI for dense canopies (high-biomass crops)\n  - Formula: 2.5 × (NIR - Red) / (NIR + 6×Red - 7.5×Blue + 1)\n\n- SAVI (Soil-Adjusting Vegetation Index): Minimizes soil background noise\n  - Essential for early-season monitoring when soil is visible\n  - Uses soil brightness correction factor L = 0.5\n\n- NDRE (Red Edge NDVI): Uses Red Edge band instead of Red\n  - More sensitive to chlorophyll changes than NDVI\n  - Better for mid-to-late season monitoring in dense canopies\n  - Detects nitrogen deficiency before NDVI shows changes\n\n- NDWI (Normalized Difference Water Index): Uses NIR and SWIR\n  - Measures leaf water content — detects drought stress\n  - Positive values = adequate water, Negative = water stress\n\nSatellite Platform Selection:\n- Sentinel-2: Free, 10m resolution, 5-day revisit — BEST starting point\n  - 13 spectral bands including 3 Red Edge bands\n  - ESA Copernicus program — no cost for data access\n  - Limitation: Cloud cover can delay observations\n- Landsat 8/9: Free, 30m resolution, 16-day revisit\n  - 50+ year historical record — ideal for long-term trend analysis\n  - Thermal band included (surface temperature)\n- Planet Labs: Commercial, 3m resolution, daily revisit\n  - Best for commercial farms needing frequent, high-res data\n  - Cost: $3,000-50,000+/year depending on area and resolution\n- MODIS: Free, 250m-1km, daily — continental scale monitoring\n  - Not suitable for field-level analysis, but excellent for regional trends`,
        },
        {
          type: "video",
          caption: "NDVI — the Normalized Difference Vegetation Index explained.",
          summary: "An explainer on NDVI, the Normalized Difference Vegetation Index. It shows how NDVI is calculated and how it indicates plant health.",
          url: "https://www.youtube.com/watch?v=rxOMhQwApMc",
        },
        {
          type: "paragraph",
          text: `Cloud Detection & Image Processing\nCloud cover is the #1 challenge in satellite crop monitoring — it can obscure fields for days or weeks during critical growth stages.\n\nCloud Detection Methods:\n- s2cloudless: ML-based cloud probability for Sentinel-2, per-pixel classification\n- Sen2Cor: ESA's atmospheric correction processor, includes cloud/shadow detection\n- Fmask: Function of mask algorithm for Landsat and Sentinel\n- Temporal compositing: Stack multiple observations, take cloud-free pixels from different dates\n\nAI-Enhanced Processing Pipeline:\n1. Raw imagery download (Sentinel-2 from Copernicus Open Access Hub)\n2. Atmospheric correction (Sen2Cor or ACOLITE for coastal/aquatic areas)\n3. Cloud and shadow masking (s2cloudless or Fmask)\n4. Vegetation index calculation (NDVI, EVI, NDRE, NDWI)\n5. Time-series construction (chronological stack per pixel)\n6. Smoothing and gap-filling (Savitzky-Golay or Whittaker filter)\n7. Anomaly detection (compare current vs historical baseline)\n8. Classification and mapping (crop type, health zones, stress areas)\n9. Alert generation and dashboard visualization\n\nTemporal Compositing:\n- Median composite: Take the median value per pixel across all cloud-free observations in a time window (e.g., 30 days)\n- Maximum value composite: Take maximum NDVI — reduces cloud/shadow artifacts\n- Best pixel composite: Select pixel with highest quality score\n\nGoogle Earth Engine:\n- Free cloud computing platform for satellite data analysis\n- Access to full Sentinel-2, Landsat, MODIS archives\n- JavaScript and Python APIs\n- Handles petabytes of data without local storage\n- Essential tool for learning and prototyping satellite-based monitoring`,
        },
        {
          type: "note",
          tone: "info",
          text: "Google Earth Engine is the single most important tool for learning satellite-based crop monitoring — it's free for research and education, provides access to decades of satellite data, and handles all the heavy computing in the cloud. Start there before investing in commercial platforms.",
        },
        {
          type: "code",
          text: `SATELLITE REMOTE SENSING REFERENCE
====================================

Vegetation Index Guide:
┌────────┬──────────────────────┬──────────┬──────────────┐\n│ Index  │ Formula              │ Range    │ Best For     │\n├────────┼──────────────────────┼──────────┼──────────────┤\n│ NDVI   │ (NIR-Red)/(NIR+Red) │ -1 to +1 │ General health│\n│ EVI    │ 2.5(NIR-Red)/       │ -1 to +1 │ Dense canopy │\n│        │ (NIR+6Red-7.5Blue+1)│          │              │\n│ SAVI   │ (NIR-Red)(1+L)/     │ -1 to +1 │ Early season │\n│        │ (NIR+Red+L) L=0.5   │          │ sparse cover │\n│ NDRE   │ (NIR-RedEdge)/      │ -1 to +1 │ N deficiency │\n│        │ (NIR+RedEdge)       │          │ late season  │\n│ NDWI   │ (NIR-SWIR)/(NIR+    │ -1 to +1 │ Water stress │\n│        │ SWIR)               │          │              │\n└────────┴──────────────────────┴──────────┴──────────────┘

NDVI Interpretation:
  -0.1 to 0.0:  Water body
   0.0 to 0.1:  Bare soil, rock, sand
   0.1 to 0.2:  Sparse vegetation, early growth
   0.2 to 0.4:  Moderate vegetation, stressed crops
   0.4 to 0.6:  Good vegetation cover
   0.6 to 0.8:  Dense, healthy vegetation
   0.8 to 1.0:  Very dense, peak health

Sentinel-2 Band Reference:
  Band 1:  Coastal aerosol (443nm)  — 60m resolution
  Band 2:  Blue (490nm)             — 10m
  Band 3:  Green (560nm)            — 10m
  Band 4:  Red (665nm)              — 10m
  Band 5:  Red Edge (705nm)         — 20m ← NDRE
  Band 6:  Red Edge (740nm)         — 20m
  Band 7:  Red Edge (783nm)         — 20m
  Band 8:  NIR (842nm)              — 10m ← NDVI
  Band 8A: NIR narrow (865nm)       — 20m
  Band 9:  Water vapour (945nm)     — 60m
  Band 10: Cirrus (1375nm)          — 60m
  Band 11: SWIR (1610nm)            — 20m ← NDWI
  Band 12: SWIR (2190nm)            — 20m

Google Earth Engine Getting Started:
  1. Sign up at earthengine.google.com (free for research/education)
  2. Access Code Editor (JavaScript API)
  3. Load Sentinel-2 collection: ee.ImageCollection('COPERNICUS/S2_SR')
  4. Filter by date, location, cloud cover
  5. Calculate NDVI, create composites, visualize
  6. Export results to Google Drive or Cloud Storage`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Kanjir 2018 - Sentinel-2 temporal detection of agricultural land",
              url: "https://www.mdpi.com/2220-9964/7/10/405",
              note: "BFAST method for break detection in satellite time series.",
            },
            {
              label: "Planet - Using Satellite Data Time Series for Agriculture",
              url: "https://www.planet.com/pulse/seeing-signal-through-the-noise-using-satellite-data-time-series-for-agriculture/",
              note: "Consistent high-frequency observations over the same location.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which satellite platform is the best starting point for learning crop monitoring?",
              options: [
                "MODIS (too coarse for field-level analysis)",
                "Sentinel-2 (free, 10m resolution, 5-day revisit)",
                "WorldView (commercial, highest resolution)",
                "Planet Labs (commercial, expensive)",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is NDRE more sensitive to nitrogen deficiency than NDVI in dense canopies?",
              options: [
                "NDRE uses thermal data",
                "NDRE has lower resolution",
                "NDRE uses the Red Edge band, which saturates less than the Red band used by NDVI in dense vegetation",
                "NDRE is measured at night",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the biggest challenge in satellite-based crop monitoring?",
              options: [
                "Satellites orbit too slowly",
                "Spectral bands are insufficient",
                "Data is too expensive",
                "Cloud cover can obscure fields for days or weeks during critical growth stages",
              ],
              answerIndex: 3,
            },
            {
              question: "What does temporal compositing accomplish in satellite data processing?",
              options: [
                "Takes cloud-free pixels from multiple observations to create gap-free composites",
                "Reduces the number of spectral bands",
                "Converts RGB images to thermal",
                "Increases the spatial resolution of images",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Drone-Based Monitoring Systems",
      objectives: [
        "Remember — list the drone sensors used for crop monitoring.",
        "Understand — explain how flight planning affects image quality and coverage.",
        "Apply — plan and fly a monitoring mission and process its data.",
        "Evaluate — compare drone versus satellite monitoring for cost and detail.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Unmanned Aerial Vehicles (UAVs) in Agriculture\nDrones fill the resolution gap between satellite imagery (10-30m) and ground observation (leaf-level). At 1-5cm/pixel resolution, drones can detect individual plant stress, count plants, measure canopy height, and identify weeds between crop rows.\n\nDrone Types for Agricultural Monitoring:\n1. Multirotor (Quadcopter/Hexacopter/Octocopter)\n   - Range: 2-5 km from controller\n   - Endurance: 20-40 minutes\n   - Payload: 0.5-2 kg (camera + gimbal)\n   - Best for: Small to medium fields (<200 acres), detailed inspection\n   - Cost: $1,000-5,000 (consumer) to $10,000-30,000 (agricultural grade)\n   - Advantages: Hover capability, precise positioning, easy to fly\n   - Disadvantages: Short flight time, limited range\n\n2. Fixed-Wing\n   - Range: 10-50 km\n   - Endurance: 45-90 minutes\n   - Payload: 1-5 kg (larger sensors)\n   - Best for: Large fields (>200 acres), corridor mapping\n   - Cost: $5,000-20,000\n   - Advantages: Long range, large area coverage, fuel efficient\n   - Disadvantages: Cannot hover, needs runway or launch system\n\n3. VTOL Hybrid (Vertical Take-Off and Landing)\n   - Range: 10-30 km\n   - Endurance: 30-60 minutes\n   - Payload: 1-3 kg\n   - Best for: Medium to large fields, combines hover + range\n   - Cost: $8,000-25,000\n   - Advantages: Best of both worlds — hover like multirotor, fly like fixed-wing\n   - Disadvantages: More complex, higher maintenance\n\nSensor Payloads:\n- RGB Camera: Standard visual imagery, plant counting, canopy cover\n  - Resolution: 1-5 cm/pixel at 50m altitude\n  - Cost: $200-2,000 (included with most drones)\n- Multispectral Camera: 5-10 spectral bands (MicaSense RedEdge, Sentera 6X)\n  - Resolution: 2-8 cm/pixel\n  - Cost: $5,000-15,000\n  - Essential for: NDVI, NDRE, crop health classification\n- Hyperspectral Camera: 100+ narrow spectral bands\n  - Resolution: 5-20 cm/pixel\n  - Cost: $20,000-80,000\n  - Essential for: Specific stress identification, mineral mapping\n- Thermal Camera: Surface temperature mapping\n  - Resolution: 5-20 cm/pixel\n  - Cost: $2,000-10,000\n  - Essential for: Water stress, disease detection (fever), frost mapping\n- LiDAR: 3D terrain and canopy structure\n  - Resolution: Point cloud, 10-50 points/m²\n  - Cost: $15,000-50,000\n  - Essential for: Canopy height, biomass estimation, drainage analysis`,
        },
        {
          type: "video",
          caption: "Mapping a field with a multispectral drone — DJI Mavic 3M in the field.",
          summary: "A field demonstration of mapping with a DJI Mavic 3M multispectral drone. It shows how a drone survey creates a field map.",
          url: "https://www.youtube.com/watch?v=J1rnlL0C6wA",
        },
        {
          type: "paragraph",
          text: `Flight Planning & Image Acquisition\nFlight Planning Parameters:\n- Overlap: 70-80% frontal, 60-70% side overlap — critical for photogrammetry\n  - Too little overlap: Gaps in orthomosaic, distorted 3D models\n  - Too much overlap: Longer flight time, larger file sizes, diminishing returns\n- Altitude: 30-120m Above Ground Level (AGL)\n  - Lower altitude = higher resolution but fewer acres per flight\n  - Higher altitude = lower resolution but larger area coverage\n  - Typical: 50-80m for multispectral, 30-50m for detailed RGB\n- Ground Sampling Distance (GSD): Physical size of one pixel on the ground\n  - GSD = (altitude × sensor pixel size) / focal length\n  - Target: 2-5 cm/pixel for crop monitoring\n  - At 50m altitude with typical sensor: ~3 cm/pixel\n- Flight patterns: Grid (standard), double-grid (for 3D), circular (orchards)\n\nFlight Planning Software:\n- Pix4Dfields: Professional agricultural mapping, auto-generates NDVI maps\n- DroneDeploy: User-friendly, cloud processing, mobile app control\n- OpenDroneMap: Free, open-source photogrammetry processing\n- DJI Pilot/GSC Pro: Free for DJI drones, reliable mission planning\n- Mission Planner (ArduPilot): Free, supports custom sensor triggers\n\nImage Processing Pipeline:\n1. Raw images geotagged with GPS coordinates from drone\n2. Software matches overlapping images using feature points (SIFT/ORB)\n3. Structure from Motion (SfM) creates 3D point cloud\n4. Orthomosaic generated — geometrically corrected composite image\n5. Digital Surface Model (DSM) and Digital Terrain Model (DTM) created\n6. Vegetation index maps calculated from multispectral bands\n7. AI analysis applied to orthomosaic and index maps\n8. Results exported as GeoTIFF, Shapefile, or dashboard visualization\n\nProcessing Time & Hardware:\n- 100 acres at 5cm GSD: 2-4 hours processing (standard laptop)\n- 500 acres: 6-12 hours (workstation with GPU)\n- Cloud processing: 1-3 hours regardless of size (Pix4D Cloud, DroneDeploy)\n- Storage: ~1GB per 10 acres at standard settings`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Always check local drone regulations before flying. Most countries require registration, pilot certification, and may restrict flights near airports, over people, or above certain altitudes. In the US, Part 107 certification is required for commercial agricultural drone operations.",
        },
        {
          type: "code",
          text: `DRONE MONITORING REFERENCE
============================

Flight Planning Calculator:
  Field size:        200 acres (80 hectares)
  Altitude:          60m AGL
  GSD:               ~3.5 cm/pixel
  Front overlap:     75%
  Side overlap:      65%
  Camera interval:   2.5 seconds
  Flight speed:      5 m/s
  ─────────────────────────────
  Flight time:       ~45 minutes (fixed-wing)
  Images captured:   ~1,200 photos
  Data volume:       ~15 GB
  Processing time:   3-4 hours (laptop)
  Processing time:   1-2 hours (cloud)

Cost Comparison (200 acres):
  Manual scouting:   16-20 hours × $25/hr = $400-500
  Drone survey:      1 hr flight + 3 hr process = $150-300
  Satellite imagery: Free (Sentinel-2) to $50 (Planet)
  ─────────────────────────────
  Drone saves:       $100-200 per flight + 12-17 hours

Sensor Selection Guide:
  Crop health/NDVI → Multispectral camera ($5-15K)
  Water stress     → Thermal camera ($2-10K)
  Plant counting   → RGB camera (included)
  Weed detection   → RGB or multispectral
  Canopy structure → LiDAR ($15-50K)
  Disease ID       → Hyperspectral ($20-80K)
  General purpose  → RGB + multispectral combo ($8-20K)

Regulatory Checklist (US — Part 107):
  □ FAA registration (every 3 years, $5)
  □ Part 107 Remote Pilot Certificate
  □ TRUST completion (recreational)
  □ Airspace authorization (LAANC for controlled airspace)
  □ No flights over people (without waiver)
  □ Visual line of sight at all times
  □ Max altitude: 400ft AGL (120m)
  □ No flights near emergency response`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Gano 2024 - Drone-based imaging for plant phenotyping (188 citations)",
              url: "https://acsess.onlinelibrary.wiley.com/doi/full/10.1002/ppj2.20100",
              note: "Comprehensive review of UAV imaging sensors, techniques and applications.",
            },
            {
              label: "Zhang 2025 - UAV multispectral remote sensing in precision agriculture",
              url: "https://www.sciencedirect.com/science/article/pii/S2772375525006379",
              note: "Scoping review of advances in UAV multispectral for agriculture.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What front and side overlap is typically recommended for agricultural drone photogrammetry?",
              options: [
                "30-40% front, 20-30% side",
                "50-60% front, 40-50% side",
                "70-80% front, 60-70% side",
                "90-100% front, 80-90% side",
              ],
              answerIndex: 2,
            },
            {
              question: "Which sensor type is essential for mapping water stress through canopy temperature?",
              options: ["Multispectral camera", "Thermal camera", "LiDAR", "RGB camera"],
              answerIndex: 1,
            },
            {
              question: "Why are fixed-wing drones preferred over multirotors for large-area crop surveys?",
              options: [
                "Fixed-wing drones can hover",
                "Fixed-wing cameras are higher quality",
                "Fixed-wing drones fly 45-90 minutes covering 10-50km, vs 20-40 minutes for multirotors",
                "Fixed-wing drones are cheaper",
              ],
              answerIndex: 2,
            },
            {
              question: "What is Ground Sampling Distance (GSD) and why does it matter?",
              options: [
                "The speed of the drone — faster is always better",
                "The physical size of one pixel on the ground — lower GSD means finer detail for detecting individual plant stress",
                "The height above ground — higher is always better",
                "The number of images captured per flight",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Computer Vision for Crop Health Analysis",
      objectives: [
        "Remember — define the computer vision tasks used on crop images.",
        "Understand — explain how models detect stress, disease, and weeds.",
        "Apply — run a trained model on field images and interpret its outputs.",
        "Analyze — diagnose false positives and negatives in detection results.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Computer Vision in Agriculture — Turning Pixels into Decisions\nComputer vision enables automated analysis of crop imagery at scale, transforming millions of pixels into actionable maps and alerts. AI models can analyze drone or satellite imagery faster and more consistently than any human scout.\n\nImage Classification (Whole Image Level):\n- Goal: Categorize an image into health classes (healthy, nutrient deficient, pest damaged, water stressed, diseased)\n- Architecture: Convolutional Neural Networks (CNNs) — ResNet, EfficientNet, MobileNet\n- Training data: 1,000+ labeled images per class minimum (5,000+ ideal)\n- Transfer learning: Start with ImageNet-pretrained model, fine-tune on crop data\n  - Reduces data needs by 80% (only 500-1,000 images needed)\n  - Training time: Hours instead of days\n- Accuracy: 90-98% on well-defined classes\n- Application: Automated field-level health scoring, scout prioritization\n\nObject Detection (Individual Plant Level):\n- Goal: Identify, locate, and count individual plants, weeds, fruit, or disease spots\n- Architectures: YOLO (v8/v9), Faster R-CNN, EfficientDet\n- Capabilities: Real-time detection at 30+ FPS on edge devices\n- Applications:\n  - Plant counting: Accurate stand count within 2% of manual\n  - Weed detection: Identify weeds among crops for spot spraying\n  - Fruit counting: Yield estimation by counting developing fruit\n  - Disease lesion detection: Count and locate individual infection spots\n- Training: Requires bounding box annotations (more expensive than classification)\n\nSemantic Segmentation (Pixel-Level Classification):\n- Goal: Classify every pixel in an image into categories (crop, soil, weed, shadow, water)\n- Architectures: U-Net, DeepLab v3+, SegFormer\n- Accuracy: 90-95% for field-level segmentation\n- Applications:\n  - Precise weed maps for spot spraying (reduce herbicide 60-80%)\n  - Canopy cover measurement for growth tracking\n  - Soil exposure detection for erosion risk\n  - Drainage mapping from standing water detection\n\nHyperspectral Analysis:\n- Goal: Detect specific stresses using hundreds of narrow spectral bands\n- Architecture: 1D-CNN (per-pixel spectral signature) or 3D-CNN (spatial + spectral)\n- Capabilities: Identify specific nutrient deficiencies, fungal infections, waterlogging\n- Accuracy: 85-95% for specific stress identification\n- Advantage over multispectral: Can distinguish similar-looking stresses\n- Challenge: High data volume (GB per flight), expensive sensors`,
        },
        {
          type: "video",
          caption: "Counting plants with a drone, AI and computer vision — does it really work?",
          summary: "A test of counting plants with a drone, AI, and computer vision. It shows how the method works and whether the count is accurate.",
          url: "https://www.youtube.com/watch?v=jTgc87HeAcw",
        },
        {
          type: "paragraph",
          text: `Edge Deployment — AI in the Field\nDeploying AI models directly on drones or field devices enables real-time analysis without internet connectivity — critical for remote farms.\n\nEdge Device Options:\n- NVIDIA Jetson Nano/Xavier: $150-500, runs real-time object detection\n- Raspberry Pi + Coral TPU: $100-200, lightweight classification\n- Qualcomm Snapdragon: Mobile-optimized inference\n- Custom FPGA boards: Ultra-low latency, specific model optimization\n\nModel Optimization Techniques:\n- Quantization: Convert 32-bit floats to 8-bit integers (4× smaller, 2-4× faster)\n  - Typically loses only 1-3% accuracy\n- Pruning: Remove neurons with low importance (20-50% model reduction)\n- Knowledge Distillation: Train a small "student" model from a large "teacher" model\n- ONNX Runtime: Cross-platform optimized inference engine\n\nData Augmentation Strategies:\n- Geometric: Rotations (0°, 90°, 180°, 270°), horizontal/vertical flips\n- Color: Brightness, contrast, saturation, hue jittering (±20%)\n- Spatial: Cutout (random patches), Random Erasing, Mixup (blend two images)\n- Domain-specific: Simulated cloud shadows, varying soil colors, growth stage variation\n- Combined: Typical training pipeline uses 5-10 augmentation types simultaneously\n- Impact: Augmentation with 500 images can match performance of 2,000+ unaugmented images\n\nBuilding a Crop Disease Detector — Step by Step:\n1. Collect labeled dataset (1,000+ images per disease class)\n2. Split: 70% train, 15% validation, 15% test\n3. Choose architecture (EfficientNet-B0 for mobile, ResNet-50 for server)\n4. Apply transfer learning (ImageNet pretrained weights)\n5. Train with data augmentation, early stopping, learning rate scheduling\n6. Evaluate: Accuracy, precision, recall, F1-score per class\n7. Optimize: Quantize to INT8, prune unnecessary layers\n8. Deploy: Export to ONNX or TensorRT for edge device\n9. Monitor: Track prediction confidence, retrain quarterly with new data`,
        },
        {
          type: "note",
          tone: "info",
          text: "Transfer learning is the key to practical crop disease detection. Training a CNN from scratch requires 10,000+ images per class. Using a pretrained model (ImageNet) and fine-tuning on your crop images achieves comparable results with only 500-1,000 images per class — making it accessible for small farms.",
        },
        {
          type: "code",
          text: `COMPUTER VISION FOR CROPS — REFERENCE
=======================================

Model Architecture Selection:
┌────────────────┬───────────┬────────────┬──────────────┐\n│ Task           │ Model     │ Accuracy   │ Device       │\n├────────────┼───────────┼────────────┼──────────────┤\n│ Classification │EfficientNet│ 95-98%    │ Edge (Jetson)│\n│ Classification │ResNet-50  │ 93-96%    │ Server       │\n│ Object Detect  │YOLOv8     │ 90-95%    │ Edge (30fps) │\n│ Object Detect  │Faster R-CNN│ 92-96%   │ Server       │\n│ Segmentation  │U-Net       │ 90-95%    │ Edge/Server  │\n│ Segmentation  │DeepLab v3+ │ 91-96%    │ Server       │\n│ Hyperspectral │3D-CNN      │ 85-95%    │ Server       │\n└────────────────┴───────────┴────────────┴──────────────┘

Data Requirements by Task:
  Image Classification: 1,000+ images/class (500 with transfer learning)
  Object Detection:      500+ annotated images (bounding boxes)
  Semantic Segmentation: 200+ annotated images (pixel masks)
  Hyperspectral:         300+ labeled spectra per stress type

Model Optimization Results:
  Original (FP32):      100% size, 100% accuracy, 1x speed
  Quantized (INT8):      25% size, 97-99% accuracy, 3-4x speed
  Pruned (50%):          50% size, 96-98% accuracy, 1.5-2x speed
  Distilled:             10-30% size, 95-97% accuracy, 2-4x speed
  Quantized + Pruned:    12-25% size, 95-98% accuracy, 4-6x speed

Edge Deployment Latency:
  Jetson Nano:     50-100ms per image (classification)
  Jetson Xavier:   10-30ms per image
  Raspberry Pi 4:  200-500ms per image
  Coral TPU:       10-20ms per image (limited model support)

Augmentation Impact:
  100 images + augmentation:     82% accuracy
  500 images + augmentation:     91% accuracy
  1,000 images + augmentation:   94% accuracy
  500 images + no augmentation:  78% accuracy
  → Augmentation = 2-3× effective dataset size`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Deep learning & computer vision in plant disease detection (2025 review)",
              url: "https://link.springer.com/article/10.1007/s10462-024-11100-x",
              note: "Techniques, models and trends in precision agriculture.",
            },
            {
              label: "GitHub Topics: crop-disease-detection",
              url: "https://github.com/topics/crop-disease-detection",
              note: "Open-source repos: AgriGuard (38+ diseases, 95% accuracy) and more.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which architecture is best suited for pixel-level crop and weed segmentation?",
              options: [
                "Random Forest",
                "K-Means clustering",
                "Linear Regression",
                "U-Net or DeepLab v3+",
              ],
              answerIndex: 3,
            },
            {
              question: "How does transfer learning reduce data requirements for crop disease detection?",
              options: [
                "By leveraging features learned from large general image datasets, reducing needed images from 10,000+ to 500-1,000",
                "By reducing image resolution to save storage",
                "By eliminating the need for labeled data entirely",
                "By using randomly initialized weights",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the primary benefit of quantizing a CNN model from FP32 to INT8?",
              options: [
                "It improves accuracy by 10%",
                "It reduces model size by 75% and speeds up inference 3-4× with only 1-3% accuracy loss",
                "It changes the model architecture",
                "It requires more training data",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is semantic segmentation preferred over object detection for weed mapping in row crops?",
              options: [
                "It works without GPS coordinates",
                "It's faster to train",
                "It classifies every pixel, enabling precise spray maps that reduce herbicide use 60-80%",
                "It requires less training data",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Time-Series Analytics & Anomaly Detection",
      objectives: [
        "Remember — describe how time series reveal field trends.",
        "Understand — explain how anomaly detection flags unexpected changes.",
        "Apply — read a vegetation time series and identify an anomaly.",
        "Evaluate — judge when an anomaly warrants a field visit.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Crop Health as a Time Series — Dynamic Monitoring\nA single satellite image shows crop health at one moment. Time-series analysis reveals how health is changing — whether crops are on track, falling behind, or recovering from stress. This temporal dimension is where the most valuable insights emerge.\n\nTime-Series Data Construction:\n- Stack satellite observations chronologically for each field or pixel\n- Sentinel-2 provides ~70 clear observations per year (5-day revisit, ~50% cloud-free)\n- Each observation = one data point in the time series\n- Build NDVI profile: A graph showing how vegetation index changes over the growing season\n\nBaseline Establishment:\n- Use 3-5 years of historical data to establish "normal" growth curves\n- Calculate mean and standard deviation of NDVI at each time step\n- Define healthy corridor: mean ± 1 standard deviation\n- Crop above corridor: thriving (may need management)\n- Crop below corridor: stressed (needs attention)\n\nSmoothing Techniques:\n- Raw NDVI time series is noisy due to cloud artifacts, atmospheric effects\n- Savitzky-Golay filter: Fits polynomial to moving window, preserves peaks\n- Whittaker smoother: Balances fidelity to data with smoothness\n- Median filter: Robust to outliers (cloud remnants)\n- Gaussian process regression: Probabilistic approach with uncertainty estimates\n\nAnomaly Detection Methods:\n1. Threshold-based: Flag when NDVI < mean - 2σ (simple, interpretable)\n2. Z-score analysis: Calculate how many standard deviations current value deviates from historical mean\n3. Isolation Forest: ML algorithm for multivariate anomalies across multiple indices\n4. LSTM Autoencoder: Deep learning model that learns normal temporal patterns and flags high reconstruction error\n5. Change point detection: Statistically identify sudden shifts in trajectory (Bai-Perron, PELT)\n\nChange Detection Applications:\n- Before/after disaster: Quantify crop damage from hail, flood, frost, or pest outbreaks\n- Insurance claims: Objective damage maps for rapid claim processing\n- Season comparison: Track yield trajectory against previous seasons\n- Management evaluation: Compare treated vs untreated field zones`,
        },
        {
          type: "video",
          caption: "Drone-Based Crop Monitoring and Counting — a YOLO tutorial for precision agriculture.",
          summary: "A YOLO tutorial for drone-based crop monitoring and counting. It shows how to train a model to detect and count plants in drone images.",
          url: "https://www.youtube.com/watch?v=6NX7k5H2Ong",
        },
        {
          type: "paragraph",
          text: `Predictive Modeling — Forecasting Crop Health\nTime-series models can predict future NDVI trajectories, enabling proactive management decisions weeks before problems become visible.\n\nPredictive Models:\n- LSTM (Long Short-Term Memory): Learns sequential patterns in NDVI time series\n  - Input: Last 10-20 observations + weather forecast\n  - Output: Predicted NDVI for next 2-4 weeks\n  - Accuracy: Typically within 5-10% of actual NDVI\n- Transformer Models: Attention-based architecture capturing long-range temporal dependencies\n  - Better than LSTM for capturing seasonal patterns\n  - More data-hungry but higher accuracy with sufficient training data\n- Prophet (Facebook/Meta): Time-series forecasting with trend and seasonality decomposition\n  - Good baseline model, easy to implement\n  - Handles missing data and outliers gracefully\n\nPredictive Applications:\n- Yield forecasting: Predict final yield 4-6 weeks before harvest\n- Harvest timing: Optimize harvest date for maximum quality and yield\n- Input planning: Predict nutrient needs for next 2-3 weeks\n- Risk assessment: Identify fields likely to underperform\n\nReal-World Results:\n- Brazilian soybean: Time-series NDVI detected Asian rust 12 days before visual symptoms\n  - Targeted fungicide saved $35/hectare vs blanket spraying\n- US corn: LSTM model predicted yield within 5% at mid-season\n  - Enabled early marketing decisions, improving revenue 8-12%\n- Indian rice: Anomaly detection identified waterlogged fields 3 days before visible damage\n  - Allowed drain management to save 15-20% of affected crop\n- European wheat: Change detection quantified hail damage for insurance\n  - Automated claims processing reduced settlement time from 6 weeks to 2 weeks`,
        },
        {
          type: "note",
          tone: "info",
          text: "The LSTM autoencoder approach is particularly powerful for anomaly detection because it learns what 'normal' growth looks like without needing labeled anomaly examples. Any reconstruction error above a threshold indicates something unusual — whether it's disease, drought, or management intervention.",
        },
        {
          type: "code",
          text: `TIME-SERIES ANALYTICS REFERENCE
==================================

NDVI Growth Curve Template (Corn):
  Emergence (VE):    NDVI 0.1-0.2   (Week 1-2)
  V6 (6-leaf):       NDVI 0.3-0.5   (Week 5-6)
  V12 (12-leaf):     NDVI 0.6-0.8   (Week 8-9)
  VT (tassel):       NDVI 0.7-0.9   (Week 10-11) ← PEAK
  R1 (silking):      NDVI 0.7-0.9   (Week 11-12)
  R3 (milk):         NDVI 0.6-0.8   (Week 14-15)
  R5 (dent):         NDVI 0.4-0.6   (Week 17-18)
  Maturity:          NDVI 0.2-0.4   (Week 20-22)

Anomaly Detection Thresholds:
  Healthy:     NDVI > mean - 1σ  (within normal range)
  Caution:     NDVI = mean - 1σ to mean - 2σ (monitor closely)
  Alert:       NDVI < mean - 2σ (investigate immediately)
  Critical:    NDVI < mean - 3σ (severe stress, take action)

LSTM Autoencoder Architecture:
  Input: 20 time steps × 4 features (NDVI, EVI, NDWI, temperature)
  Encoder: LSTM(128) → LSTM(64) → Dense(32) (bottleneck)
  Decoder: Dense(64) → LSTM(64) → LSTM(128) → Dense(4)
  Training: Minimize reconstruction error on normal data
  Inference: High reconstruction error = anomaly

Yield Prediction Timeline (Corn):
  4 weeks after planting:  60-70% accuracy (too early)
  8 weeks after planting:  75-85% accuracy (useful)
  Pre-tassel:              85-90% accuracy (actionable)
  Post-silking:            90-95% accuracy (reliable)
  4 weeks before harvest:  93-97% accuracy (very reliable)

Time Investment by Method:
  Threshold-based:   1 hour setup, automated thereafter
  Z-score analysis:  2 hours setup, automated thereafter
  Isolation Forest:  1 day setup + training, automated
  LSTM Autoencoder:  3-5 days setup + training, automated
  Transformer:       1-2 weeks setup + training, automated`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Wei 2025 - Deep learning anomaly detection for precision field monitoring",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12116526/",
              note: "Drone/satellite imagery and IoT sensors for visual and temporal anomalies.",
            },
            {
              label: "Cheng 2022 - Anomaly Detection for IoT Time Series in Agriculture",
              url: "https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2022.890563/full",
              note: "Stream data from smart agriculture IoT sensors: methods and benchmarks.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why is time-series analysis important for crop monitoring?",
              options: [
                "It eliminates the need for satellite imagery",
                "It only works for a single crop type",
                "It reduces data storage requirements",
                "It reveals how vegetation health changes over time, enabling early anomaly detection",
              ],
              answerIndex: 3,
            },
            {
              question: "Which deep learning model learns normal temporal patterns and flags anomalies through high reconstruction error?",
              options: [
                "LSTM Autoencoder",
                "K-Nearest Neighbors",
                "Linear regression",
                "Decision tree",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the typical accuracy of yield prediction models at pre-tassel stage for corn?",
              options: [
                "99-100%",
                "85-90% — actionable for management decisions",
                "50-60%",
                "30-40%",
              ],
              answerIndex: 1,
            },
            {
              question: "Why are Savitzky-Golay filters used on NDVI time series?",
              options: [
                "To increase spatial resolution",
                "To smooth noisy observations while preserving true growth peaks and patterns",
                "To convert RGB to multispectral data",
                "To detect clouds in images",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Decision Support Systems & Field Deployment",
      objectives: [
        "Remember — list the components of a crop monitoring decision system.",
        "Understand — explain how alerts and maps become field actions.",
        "Apply — design an alert workflow from satellite to scout.",
        "Create — build a season monitoring plan that ends in verified action.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Decision Support Systems — From Data to Action\nThe most sophisticated AI analysis is worthless if it doesn't translate into better farming decisions. A Decision Support System (DSS) bridges the gap between raw data insights and practical field operations.\n\nDSS Architecture Components:\n1. Data Ingestion Layer: Satellite feeds, drone imagery, IoT sensors, weather APIs, soil data\n2. AI Processing Engine: Classification, anomaly detection, prediction models\n3. Knowledge Base: Crop-specific agronomy rules, growth stage models, threshold tables\n4. User Interface: Web dashboard, mobile app, field maps\n5. Recommendation Engine: Translates AI findings into specific, actionable advice\n6. Integration Layer: Connects to farm equipment, FMIS, and third-party platforms\n\nThe Uncertainty Challenge:\n- AI predictions are probabilistic, not certain\n- DSS must communicate confidence scores (e.g., "85% confident this is nitrogen deficiency")\n- Explainability: Show WHY the AI recommends an action, not just WHAT\n- False positive management: Field verification before expensive interventions\n- Historical accuracy tracking: Build trust through transparent performance metrics\n\nVariable Rate Application (VRA):\n- AI-generated health maps → Prescription maps for farm equipment\n- Zones: Group pixels into manageable management zones (5-20 zones per field)\n- Formats: Shapefile, GeoJSON, ISOXML, Shapefile → John Deere Operations Center\n- Equipment: Variable rate fertilizer spreaders, sprayers, seeders\n- Benefit: Apply inputs only where needed — save 15-25% while maintaining yield\n\nAlert System Design:\n- Immediate alerts (real-time): Frost warning, disease outbreak, equipment malfunction\n- Daily alerts: Irrigation needs, scouting priority areas, weather-based recommendations\n- Weekly alerts: Growth trajectory, input planning, harvest window prediction\n- Seasonal alerts: Yield forecast, market timing, rotation planning\n- Alert fatigue prevention: Only escalate actionable items, group related alerts\n\nFarm Management Integration:\n- Export to: John Deere Operations Center, Climate FieldView, Trimble Ag, AGCO Fuse\n- Formats: Shapefile (standard), GeoJSON (web), ISOXML (ISOBUS), API connections\n- Bi-directional: Import yield maps, soil data, and as-applied data for model improvement\n- Mobile access: Field scouts can view AI recommendations on phones/tablets in real-time`,
        },
        {
          type: "video",
          caption: "Crop Yield Prediction Using Machine Learning — a Remote Sensing & GIS tutorial.",
          summary: "A remote sensing and GIS tutorial on crop yield prediction with machine learning. It walks through the steps to build a yield map.",
          url: "https://www.youtube.com/watch?v=BHofwN6lrFM",
        },
        {
          type: "paragraph",
          text: `Cost-Benefit Framework — Building the Business Case\nSystem Costs (Annual, 500-acre operation):\n- Software subscriptions: $3,000-10,000/year (Planet, Farmers Edge, Taranis)\n- Drone service or equipment: $2,000-8,000/year\n- IoT sensor network: $1,000-3,000/year (maintenance + data)\n- Integration and setup: $1,000-3,000/year\n- Total system cost: $7,000-24,000/year\n\nQuantified Benefits:\n- Input reduction (15-25% less fertilizer/pesticide): $15,000-30,000/year\n- Yield improvement (10-20% increase): $20,000-40,000/year\n- Water savings (20-30% reduction through precision irrigation): $3,000-8,000/year\n- Labor reduction (scouting automation): $4,000-10,000/year\n- Risk reduction (early loss prevention): $5,000-15,000/year\n- Total annual benefit: $47,000-103,000/year\n\nROI Calculation:\n- Net annual benefit: $23,000-79,000\n- ROI: 200-500% in year one\n- Payback period: First growing season\n- Break-even acreage: ~100 acres (varies by crop value)\n\nFuture Trends:\n- Federated learning: Train models across farms without sharing raw data (privacy-preserving)\n- Foundation models for agriculture: Large pre-trained models fine-tuned for specific crops\n- Real-time satellite processing: Next-gen satellites (Sentinel-2B, WorldView Legion) enable hourly monitoring\n- Autonomous drones: AI-directed drones that adapt flight paths based on real-time findings\n- Digital twins: Virtual farm models that simulate management scenarios before implementation\n- Swarm robotics: Multiple coordinated drones for large-area monitoring and treatment`,
        },
        {
          type: "note",
          tone: "info",
          text: "The biggest implementation mistake is buying technology without a clear use case. Start with your most expensive problem (usually fertilizer waste or pest losses), deploy AI monitoring specifically for that, prove the ROI, then expand. Technology-first approaches without clear problems to solve often fail to demonstrate value.",
        },
        {
          type: "code",
          text: `DECISION SUPPORT SYSTEM REFERENCE
====================================

DSS Alert Types & Response Times:
┌──────────────┬────────────────┬────────────┬────────────┐\n│ Alert Type   │ Trigger        │ Response   │ Cost if    │\n│              │                │ Time       │ Ignored    │\n├──────────────┼────────────────┼────────────┼────────────┤\n│ Frost        │ Temp <2°C      │ Hours      │ $50-200/ac │\n│ Disease      │ NDVI anomaly + │ 1-3 days   │ $30-80/ac  │\n│              │ leaf wetness   │            │            │\n│ Irrigation   │ NDWI <0 + ET   │ 1-2 days   │ $20-50/ac  │\n│              │ deficit        │            │            │\n│ Nutrient     │ NDRE decline   │ 1-2 weeks  │ $15-40/ac  │\n│ Weed         │ Segmentation   │ 1 week     │ $10-25/ac  │\n│              │ map shows gaps │            │            │\n│ Harvest      │ Maturity model │ 2-4 weeks  │ $10-30/ac  │\n│ timing       │ prediction     │            │ quality loss│\n└──────────────┴────────────────┴────────────┴────────────┘

VRA Prescription Map Workflow:
  1. AI analyzes multispectral drone imagery
  2. Generates NDVI/NDRE health zones (5-20 zones)
  3. Applies agronomy rules: Low NDVI → more N fertilizer
  4. Creates prescription map with rate per zone
  5. Exports as Shapefile or ISOXML
  6. Upload to John Deere/Trimble/AGCO controller
  7. Variable rate spreader applies precisely per zone
  8. As-applied map recorded for next season's model

Integration Formats:
  Shapefile:     Universal GIS format, most equipment compatible
  GeoJSON:       Web-friendly, easy to visualize
  ISOXML:        ISOBUS standard, direct to tractor terminal
  CSV:           Simple zone + rate tables
  API:           Real-time data exchange with FMIS platforms

Business Case Calculator (500 acres, corn @ $5/bushel):
  System cost:                         $12,000/year
  N fertilizer savings (20%):         $18,000/year
  Yield improvement (15% = +25 bu/ac): $62,500/year
  Water savings (25%):                 $5,000/year
  Labor savings:                       $6,000/year
  ────────────────────────────────────────────
  Total benefit:                       $91,500/year
  Net annual ROI:                      $79,500
  ROI percentage:                      663%
  Payback period:                      < 1 season`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "DSSAT - Decision Support System for Agrotechnology Transfer",
              url: "https://dssat.net/",
              note: "Windows-based crop growth simulation models: soil, weather and management.",
            },
            {
              label: "APSIM - Agricultural Production Systems Simulator",
              url: "https://www.apsim.info/",
              note: "Research platform for crop production, climate risk and water management.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the typical payback period for an AI crop monitoring system on a 500-acre operation?",
              options: [
                "5+ years",
                "3-5 years",
                "First growing season",
                "It never achieves positive ROI",
              ],
              answerIndex: 2,
            },
            {
              question: "What standardized formats are used to export AI prescription maps to farm equipment?",
              options: [
                "DOCX and XLSX",
                "PDF and JPEG",
                "Shapefile, GeoJSON, and ISOXML",
                "MP3 and WAV",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is 'alert fatigue prevention' important in a crop monitoring DSS?",
              options: [
                "It makes the AI run faster",
                "It's required by regulations",
                "It reduces software costs",
                "Too many alerts cause farmers to ignore them — only escalating truly actionable items maintains trust and response rates",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the most common implementation mistake with AI crop monitoring technology?",
              options: [
                "Buying technology without a clear use case — start with your most expensive problem, prove ROI, then expand",
                "Training models on too much data",
                "Using drones instead of satellites",
                "Using free satellite data instead of commercial",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
