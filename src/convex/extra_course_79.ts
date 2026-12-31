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

export const extraCourse79: ExtraCourse = {
  title: "Smart Greenhouse Management",
  description: "Automate and optimize greenhouse operations with IoT sensors, climate control AI, and precision irrigation — maximizing yield and quality while minimizing energy and resource costs.",
  category: "Innovative & Specialty Farming",
  priceCents: 0,
  durationMinutes: 40,
  instructor: "Dr. Anna Bergström",
  instructorTitle: "Protected Agriculture Specialist",
  order: 79,
  modules: [
    {
      title: "Greenhouse Design & Climate Systems",
      objectives: [
        "Remember — name the main greenhouse climate systems (heating, vent, screen, fog).",
        "Understand — how light, temperature, and humidity interact in a greenhouse.",
        "Apply — size a climate system for a given structure and crop.",
        "Evaluate — compare greenhouse designs for energy and performance.",
      ],
      content: [
        { type: "paragraph", text: "A greenhouse is an engineered growing environment that modifies natural conditions to optimize plant production. The global greenhouse industry produces $40+ billion in annual output across 500,000+ hectares — with the Netherlands (10,000 hectares of high-tech glass) producing $12 billion in exports despite being smaller than many US states. Modern smart greenhouses integrate IoT sensors, automated climate control, and AI-driven optimization to maintain precise growing conditions 24/7, achieving 5-10x higher yields per square meter than field production." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=GNezSZNfZpI",
          caption: "Greenhouse design for hot climates — natural ventilation and cooling.",
          summary: "A video on greenhouse design for hot climates. It covers natural ventilation and cooling for tropical and hot greenhouses.",
        },
        { type: "code", text: "GREENHOUSE STRUCTURE TYPES\n===========================\n\nType              | Cost/m2  | Lifespan | Insulation | Best For\n------------------|----------|----------|------------|---------------\nLow tunnel        | $1-3     | 1-3 yr   | None       | Season ext.\nPolytunnel        | $5-15    | 5-10 yr  | Low        | Field crops\n  (single poly)   |          |          |            |\nPolytunnel        | $15-30   | 10-15 yr | Medium     | Year-round\n  (double poly)   |          |          |            |\n  w/ inflation    |          |          |            |\nGothic arch       | $15-35   | 10-20 yr | Medium     | Snow areas\n  (steel frame)   |          |          |            |\nRidge-and-furrow  | $30-60   | 15-25 yr | Medium     | Large scale\n  (connected)     |          |          |            |\nGlass greenhouse  | $80-200  | 25-50 yr | High       | Premium\n  (single glass)  |          |          |            | production\nHigh-tech glass   | $200-400 | 30-50+   | Very High  | Year-round\n  (screened,      |          | yr       |            | high-value\n   heated, CO2)   |          |          |            |\n\nDecision framework:\n  Budget <$20/m2: Polytunnel (double poly inflated)\n  Budget $50-100/m2: Gothic arch or ridge-and-furrow\n  Budget >$150/m2: Glass with climate control\n  Year-round production: Minimum double poly or glass\n  High-value crops (tomatoes, peppers, flowers): Glass" },
        { type: "paragraph", text: "The six critical climate parameters that determine greenhouse performance are temperature (with day-night differential — DIF — being as important as absolute levels), humidity (measured as vapor pressure deficit rather than simple relative humidity), carbon dioxide (the growth accelerator), light (measured as Photosynthetic Active Radiation in micromoles per square meter per second), air movement (preventing microclimates and disease), and substrate/root-zone conditions (moisture, EC, pH for soilless systems). Smart greenhouse management means monitoring and controlling all six simultaneously." },
        { type: "code", text: "OPTIMAL CLIMATE PARAMETERS BY CROP\n====================================\n\nCrop        | Day Temp | Night Temp | DIF  | RH (%)  | CO2 (ppm)\n------------|----------|------------|------|---------|----------\nTomato      | 22-26C   | 16-18C     | +6-8 | 65-80   | 800-1200\nCucumber    | 24-28C   | 18-20C     | +6-8 | 70-80   | 800-1200\nPepper      | 22-26C   | 16-18C     | +6-8 | 65-75   | 800-1200\nLettuce     | 18-22C   | 12-16C     | +4-6 | 60-75   | 800-1500\nStrawberry  | 20-25C   | 12-15C     | +8-10| 60-75   | 800-1000\nBasil       | 22-28C   | 18-20C     | +4-6 | 60-70   | 800-1200\nRose        | 20-25C   | 14-16C     | +6-8 | 65-80   | 800-1000\nChrysanthm  | 18-22C   | 14-16C     | +4-6 | 65-75   | 800-1000\n\nDIF Impact on Plant Height:\n  DIF +10C: Normal elongation (baseline)\n  DIF +5C:  Moderate stretch\n  DIF +2C:  Compact growth (desirable for ornamentals)\n  DIF 0C:   Very compact (flats and plugs)\n  DIF -5C:  Reverse DIF — evening cooling for height\n             control without chemicals (PGR replacement)\n\nCO2 Enrichment Economics:\n  Ambient: ~420 ppm (free)\n  Target: 800-1200 ppm (CO2 enrichment)\n  Growth boost: 20-40% more biomass\n  Cost: $5-15/ton CO2 (industrial source)\n  Payback: 2-4 months on high-value crops" },
        { type: "paragraph", text: "Ventilation is the greenhouse climate workhorse — removing excess heat, humidity, and replenishing CO2. Roof vents (automatic wax-cylinder or motorized) release hot air as it rises. Side vents create cross-ventilation with roof vents. Horizontal Airflow (HAF) fans (2-4 per 1,000 m2) eliminate temperature stratification and microclimates. Pad-and-fan evaporative cooling is essential in hot climates — cooling 5-15C below ambient temperature by passing air through wet cellulose pads. Modern greenhouses combine natural ventilation (free) with mechanical cooling (expensive but precise)." },
        { type: "note", tone: "info", text: "The single most cost-effective greenhouse investment in any climate is thermal/shade screening. A double-layer thermal screen deployed at night retains 30-50% of heating energy, while a shade screen deployed during peak sun reduces cooling load 20-40%. Most operations see 12-18 month payback on screen investment — faster than any other greenhouse equipment upgrade." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "e-GRO — Electronic Grower Resources Online",
              url: "https://www.e-gro.org/",
              note: "Multi-university greenhouse alerts on climate, crops and pest issues (shared with Course 11).",
            },
            {
              label: "MSU Floriculture — Greenhouse Temperature Management",
              url: "https://www.canr.msu.edu/floriculture/resources/greenhouse-temperature",
              note: "Temperature targets and DLI guidance for greenhouse crops (shared with Course 40).",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can CO2 enrichment from ambient (~420 ppm) to 800-1200 ppm boost photosynthesis and biomass production?", options: ["20-40% significant growth acceleration", "100-200% doubling of growth", "CO2 levels have no measurable effect on greenhouse crops", "5-10% marginal improvement"], answerIndex: 0 },
          { question: "What percentage of greenhouse operating costs does heating typically represent in temperate climates?", options: ["5-10% — a minor expense", "30-50% — the dominant operational cost", "80-90% — nearly all operating costs", "Heating costs are negligible in modern greenhouses"], answerIndex: 1 },
          { question: "What is DIF and why does it matter for greenhouse crop management?", options: ["Direct Irradiation from Fluorescent lighting", "Digital Irrigation Frequency — controlling water delivery timing", "Day-Night temperature difference that controls plant height and stem elongation without chemical growth regulators", "Diffusion Index for Fertilizer — measuring nutrient spread"], answerIndex: 2 },
          { question: "What is the most cost-effective equipment investment for reducing greenhouse energy costs?", options: ["Adding more ventilation fans", "Doubling the CO2 enrichment system", "Installing new natural gas boilers", "Thermal/shade screens with 12-18 month payback through 30-50% heating savings"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "IoT Sensors & Automated Control",
      objectives: [
        "Remember — list the sensors that monitor greenhouse climate and irrigation.",
        "Understand — how sensor networks feed automated control loops.",
        "Apply — install and calibrate a sensor network for a compartment.",
        "Analyze — use sensor data to spot equipment and climate faults.",
      ],
      content: [
        { type: "paragraph", text: "IoT sensor networks are the nervous system of a smart greenhouse — continuously monitoring environmental conditions at multiple points and feeding data to automated control systems that adjust climate equipment in real-time. A well-instrumented greenhouse deploys 20-50 sensors across temperature (at 3 heights: floor/canopy/roof), humidity, PAR light, CO2, substrate moisture, nutrient EC/pH, and external weather conditions. Data flows every 30-60 seconds to the climate computer, which makes control decisions faster and more consistently than any human operator." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=2YJHcGQnpAk",
          caption: "Automating a greenhouse with LoRa — sensors for temperature, humidity and soil moisture.",
          summary: "Part one of a project automating a greenhouse with LoRa. It covers sensors for temperature, humidity, and soil moisture.",
        },
        { type: "code", text: "GREENHOUSE SENSOR NETWORK DESIGN\n===================================\n\nSensor Type          | Quantity | Location        | Cost/Unit\n---------------------|----------|-----------------|----------\nTemperature (air)    | 8-15     | 3 heights,      | $15-50\n                     |          | every 200m2     |\nHumidity (RH)        | 6-10     | Canopy level,   | $20-60\n                     |          | mixed with temp  |\nPAR/PPFD light       | 2-4      | Canopy level,   | $200-800\n                     |          | end + middle     |\nCO2 (NDIR)           | 2-3      | Canopy height,  | $100-300\n                     |          | 1 per zone       |\nSubstrate moisture   | 3-6      | Root zone,      | $50-200\n  (capacitance)      |          | 1 per crop zone  |\nEC/pH (nutrient)     | 1-2      | Recirculating   | $300-800\n                     |          | water line       |\nWind speed/direction | 1        | External roof   | $200-500\nRain sensor          | 1        | External        | $50-100\nSolar radiation      | 1        | External,       | $500-1500\n  (pyranometer)      |          | south-facing    |\n\nTotal sensor investment: $2,000-8,000 for 1,000m2\nCommunication: LoRaWAN, Zigbee, or wired 4-20mA\nData logging interval: 30-60 seconds\nData storage: 3-5 years for trend analysis\n\nSensor placement rules:\n  - Never near heaters, vents, or door drafts\n  - Minimum 2m from greenhouse walls\n  - Canopy-level sensors move as plants grow\n  - External sensors in ventilated radiation shield\n  - Calibrate EC/pH probes monthly" },
        { type: "paragraph", text: "Automated control systems translate sensor data into equipment actions using rule-based logic and increasingly AI-driven optimization. Basic automation uses setpoints with dead-band: if temperature exceeds 26C, open roof vents 10% per degree above setpoint. Advanced systems use Model Predictive Control (MPC): the AI forecasts weather 6-24 hours ahead using local weather station data and cloud-based weather services, then pre-adjusts heating, ventilation, and screens to hit target conditions at minimum energy cost. Dutch greenhouse controllers (Priva, Ridder, Hoogendoorn) lead in this technology." },
        { type: "code", text: "AUTOMATION CONTROL HIERARCHY\n==============================\n\nLevel 1: BASIC (Manual + Simple Controls)\n  - Thermostat controls heater on/off\n  - Timer runs irrigation cycles\n  - Manual vent adjustment\n  Cost: $500-2,000 | Human hours: High\n\nLevel 2: PROGRAMMABLE (Climate Computer)\n  - Setpoint-based control with dead-band\n  - Day/night temperature programs\n  - Scheduled irrigation with EC/pH dosing\n  - Basic alarm notifications\n  Cost: $5,000-15,000 | Human hours: Medium\n  Energy savings: 10-20% vs manual\n\nLevel 3: INTELLIGENT (AI-Enhanced)\n  - Weather-forecast-responsive (6-24hr ahead)\n  - VPD-based humidity control (not raw RH)\n  - Dynamic CO2 dosing tied to vent position\n  - Energy price optimization (heat when cheap)\n  - Machine learning from yield response data\n  Cost: $15,000-40,000 | Human hours: Low\n  Energy savings: 20-40% vs Level 2\n\nLevel 4: PRECISION (Full Integration)\n  - Crop-model-driven climate steering\n  - Digital twin simulation\n  - Autonomous nutrient recipe adjustment\n  - Integration with market pricing for harvest timing\n  - Remote monitoring and alerts\n  Cost: $40,000-100,000+ | Human hours: Minimal\n  Energy savings: 30-50% vs Level 2\n  Yield improvement: 10-25% vs Level 2\n\nRecommended progression:\n  Start at Level 2, move to Level 3 within 2-3 years.\n  Level 4 only for >5,000m2 high-value production." },
        { type: "paragraph", text: "Energy optimization through smart control is where IoT pays for itself fastest. Thermal screens deploy automatically based on radiation levels (closing at 5 W/m2 incoming light at night saves 20-40% of heating costs). AI pre-heats the greenhouse structure before dawn so plants never experience temperature shock. Heat recovery from dehumidification condensers captures energy that would otherwise be exhausted. Thermal water tanks store excess solar heat during the day for nighttime release. The cumulative effect: 20-40% reduction in energy costs compared to basic thermostat-controlled operations." },
        { type: "note", tone: "info", text: "The leading Dutch greenhouse automation platforms (Priva, Ridder, Hoogendoorn) control 70%+ of the world's high-tech greenhouses. For smaller operations, Autogrow (New Zealand) and open-source solutions like Open Climate Control provide capable alternatives at lower cost. The platform choice matters less than implementing consistent data logging — historical data is the foundation of all AI optimization." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Pawlowski et al. 2009 — Greenhouse Climate Monitoring & Control (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3280743/",
              note: "How wireless sensor networks + event-based control automate greenhouse climate.",
            },
            {
              label: "Greenhouse Management — Environmental Control Systems",
              url: "https://www.greenhouse-management.com/greenhouse_management/greenhouse_environmental_control_systems/greenhouse_environmental_control_systems.htm",
              note: "From thermostats to computer zone controllers — how the tiers compare.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much energy cost reduction can AI-enhanced climate control (Level 3) achieve compared to basic programmable controllers?", options: ["50-70% — eliminating most energy costs", "20-40% — significant reduction through weather prediction and dynamic optimization", "5-10% — modest savings", "1-5% — marginal improvement"], answerIndex: 1 },
          { question: "What advantage does VPD-based humidity control have over simple relative humidity setpoints?", options: ["VPD directly controls plant transpiration rate — a 60% RH reading means very different things at 15C vs 30C", "VPD works only at night when RH is unreliable", "There is no practical difference", "VPD is cheaper to measure than RH"], answerIndex: 0 },
          { question: "How much does a complete IoT sensor network typically cost for a 1,000 m2 greenhouse?", options: ["$100-500 — basic consumer sensors only", "$2,000-8,000 for a professional sensor array", "$50,000-100,000 — only large operations can afford sensors", "Sensors are free with climate computer purchase"], answerIndex: 1 },
          { question: "Why is closing thermal screens at night the fastest payback energy-saving measure?", options: ["They eliminate the need for heating systems entirely", "Screens are the cheapest greenhouse component", "They retain 30-50% of heating energy with 12-18 month payback — faster than any other equipment investment", "Screens generate electricity from temperature difference"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Precision Irrigation & Nutrient Management",
      objectives: [
        "Understand — how irrigation and nutrient delivery are tuned per crop and stage.",
        "Apply — program irrigation events from substrate moisture and drain targets.",
        "Analyze — interpret drain EC and pH for feed adjustments.",
        "Create — a crop-specific irrigation and nutrition schedule.",
      ],
      content: [
        { type: "paragraph", text: "Fertigation — delivering fertilizer dissolved in irrigation water — is the universal standard in modern greenhouse production. Computer-controlled dosing systems continuously mix nutrient stock solutions (typically 2-4 concentrated tanks) to precise EC and pH targets, adjusting multiple times daily based on crop uptake, light conditions, and growth stage. A well-tuned fertigation system delivers exactly what the plant needs, when it needs it — eliminating both waste and deficiency while maintaining the precise root-zone environment that maximizes growth." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=TUMEA2BuKI8",
          caption: "The easiest way to manage nutrients in hydroponics.",
          summary: "A video on the easiest way to manage nutrients in hydroponics. It shows a simple method for keeping nutrient levels in check.",
        },
        { type: "code", text: "GREENHOUSE IRRIGATION SYSTEM COMPARISON\n=======================================\n\nMethod         | WUE (%)  | Labor | Best For        | Cost/m2\n---------------|----------|-------|-----------------|--------\nDrip (individual| 90-95   | Low   | Potted crops,   | $2-5\nemitter)       |          |       | row crops       |\n\nDrip (tape/line)| 85-92   | Low   | Bed/grow bag    | $1-3\n               |          |       | production      |\n\nEbb-and-flow   | 80-90   | Low   | Potted plants,  | $5-10\n(flood bench)  |          |       | nursery stock   |\n\nOverhead       | 60-75   | Med   | Germination,    | $3-6\n(sprinkler)    |          |       | cooling, seedbed|\n\nNFT channels   | 85-95   | Med   | Leafy greens,   | $8-15\n               |          |       | herbs (soilless)|\n\nDWC (raft)     | 90-95   | Low   | Lettuce, Asian   | $10-20\n               |          |       | greens (soilless)|\n\nWUE = Water Use Efficiency (water absorbed by plant\nvs water delivered)\n\nRecommendation:\n  Most versatile: Drip irrigation (90-95% WUE)\n  Best for lettuce: NFT or DWC\n  Best for potted nursery: Ebb-and-flow\n  Start with drip, add NFT for greens expansion" },
        { type: "paragraph", text: "Nutrient management in greenhouse fertigation revolves around two master measurements: EC (Electrical Conductivity — measuring total dissolved salt concentration, indicating overall nutrient strength) and pH (measuring acidity/alkalinity, controlling nutrient availability). The target EC depends on crop, growth stage, and light conditions: lettuce at 1.2-1.6 mS/cm, tomatoes at 2.5-5.0 mS/cm (higher EC = smaller but more flavorful fruit), herbs at 1.0-1.4 mS/cm. pH must stay in 5.5-6.5 for most greenhouse crops — below 5.5 iron toxicity risk, above 6.5 iron and manganese deficiency." },
        { type: "code", text: "NUTRIENT MANAGEMENT DECISION FRAMEWORK\n========================================\n\nEC Management:\n  Target EC by crop and stage:\n    Lettuce: 1.2-1.6 mS/cm (constant)\n    Tomato (veg): 2.0-2.5 mS/cm\n    Tomato (fruit): 3.0-5.0 mS/cm (higher = sweeter)\n    Pepper: 2.0-3.0 mS/cm\n    Basil: 1.0-1.4 mS/cm\n    Strawberry: 1.2-1.8 mS/cm\n\n  Light-dependent EC adjustment:\n    High light (>15 mol/m2/day): Use higher EC range\n    Low light (<8 mol/m2/day):  Use lower EC range\n    Reason: Plants transpire more in high light,\n    concentrating salts at roots — lower EC prevents\n    salt stress during cloudy periods\n\npH Management:\n  Target: 5.5-6.2 (most greenhouse crops)\n  pH drops naturally from: nitrification, ammonium uptake\n  pH rises naturally from: calcium uptake, CO2 depletion\n  Correction down: Nitric acid or phosphoric acid\n  Correction up: Potassium hydroxide or calcium carbonate\n\n  pH drift rate: Monitor daily, adjust weekly\n  Fast change = system instability (check EC)\n  Slow change = normal biological buffering\n\nMicronutrient Watch:\n  Iron (Fe): Yellow new leaves = add chelated iron DTPA\n  Calcium (Ca): Tip burn = improve ventilation, not more Ca\n  Magnesium (Mg): Interveinal yellow on old leaves = Epsom salt\n  Potassium (K): Leaf edge burn = increase K in feed\n\nRecirculating System Management:\n  Drain-to-waste: Simple, 30-40% water/nutrient waste\n  Recirculating: 70-80% less waste, requires UV/ozone\n    sterilization of return water to prevent disease\n  Decision: Recirculate when water cost >$3/m3 or\n    environmental regulations restrict discharge" },
        { type: "paragraph", text: "Sensor-based irrigation scheduling is the foundation of precision water management. Capacitance-based substrate moisture sensors (Sentek, Meter Group, Pessl) measure volumetric water content at the root zone in real-time. The control strategy: set an upper threshold (container capacity — typically 60-80% volumetric water content) and a lower threshold (management allowable depletion — typically 20-40% below container capacity). Irrigation triggers when the lower threshold is reached, and stops when the upper threshold is met. This eliminates over-irrigation (wasting water and leaching nutrients) and under-irrigation (causing plant stress)." },
        { type: "note", tone: "info", text: "The most common mistake in greenhouse fertigation is treating EC and pH as independent variables — they are not. When you increase EC (add more nutrients), pH tends to drop. When you correct pH with acid, you add nitrogen that may push EC up. Always adjust one parameter, wait 24 hours for stabilization, then check the other. Chasing both simultaneously creates an oscillating system that never reaches target." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMass Extension — Fertilizer Injectors for Greenhouses",
              url: "https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/fertilizer-injectors-for-greenhouses",
              note: "How injectors apply water-soluble fertilizer at precise rates.",
            },
            {
              label: "UGA B1237 — Fertilizer Injectors: Selection, Maintenance & Calibration",
              url: "https://fieldreport.caes.uga.edu/publications/B1237/fertilizer-injectors-selection-maintenance-and-calibration/",
              note: "Calibration math and maintenance for EC/pH-controlled fertigation.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the water use efficiency (WUE) of drip irrigation in greenhouse production?", options: ["50-60% — significant water waste", "70-80% — moderate efficiency", "90-95% — near-optimal delivery to plant root zone", "100% — every drop is absorbed"], answerIndex: 2 },
          { question: "What does EC (Electrical Conductivity) measure in greenhouse fertigation systems?", options: ["Soil moisture content at the root zone", "Atmospheric CO2 concentration", "Water temperature and flow rate", "Total dissolved salt concentration indicating overall nutrient strength"], answerIndex: 3 },
          { question: "Why should tomato EC be increased from 2.0-2.5 mS/cm during vegetative growth to 3.0-5.0 mS/cm during fruiting?", options: ["Higher EC concentrates sugars and flavor compounds in fruit — smaller but sweeter tomatoes command premium prices", "Higher EC prevents disease during fruiting", "EC levels do not affect tomato quality", "Tomatoes need less nutrients during fruiting"], answerIndex: 0 },
          { question: "Why should you never adjust EC and pH simultaneously in a recirculating fertigation system?", options: ["The equipment cannot handle simultaneous adjustments", "EC and pH are interdependent — increasing EC tends to drop pH, and correcting pH affects EC, so simultaneous changes create oscillating instability", "It wastes more nutrient solution", "Simultaneous adjustment is only possible in drain-to-waste systems"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Climate Control Algorithms & Energy Management",
      objectives: [
        "Understand — how control algorithms (PID, weather feedforward) regulate climate.",
        "Apply — tune setpoints for energy-efficient climate control.",
        "Analyze — compare energy use across heating and screening strategies.",
        "Evaluate — design an energy management plan for a greenhouse.",
      ],
      content: [
        { type: "paragraph", text: "Smart greenhouse climate control is fundamentally a multi-variable optimization problem: maximize plant growth (driven by light, temperature, CO2, and humidity) while minimizing energy cost (driven by heating, cooling, ventilation, and lighting). The key insight is that these variables interact — higher light allows higher temperature tolerance, more CO2 requires more ventilation management, and humidity control competes with heating for energy. Rule-based automation handles the basics; AI optimization finds the global minimum cost for target growth conditions." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5A381NGi38E",
          caption: "Heating and cooling the greenhouse — an automated climate control system.",
          summary: "A video on a fully automated greenhouse climate control system. It shows how the system heats and cools the greenhouse.",
        },
        { type: "code", text: "CLIMATE CONTROL LOGIC HIERARCHY\n=================================\n\nPriority 1: SAFETY (override all other controls)\n  - Temperature >38C: Emergency ventilation + shading\n  - Temperature <5C: Emergency heating\n  - Wind >60 km/h: Close all vents (structural safety)\n  - Rain detected: Close vents (water on plants = disease)\n  - Equipment failure: Alarm + default safe state\n\nPriority 2: VENTILATION (free cooling first)\n  - If temp > setpoint + deadband:\n    1. Open roof vents (proportional to excess)\n    2. Open side vents (if available)\n    3. Deploy shade screen (if radiation >100 W/m2)\n    4. Activate pad-and-fan (last resort — water cost)\n  - VENTILATION CLOSES CO2 ENRICHMENT LOOP:\n    When vents >15% open: pause CO2 injection\n    (gas would be exhausted to outside — wasted cost)\n\nPriority 3: HEATING (after ventilation insufficient)\n  - Heat to day setpoint using: thermal storage first,\n    then boiler, minimizing peak gas demand\n  - Night setback: reduce temperature 4-6C below day\n    setpoint (saves 20-30% heating cost)\n  - Pre-heat: start heating 1-2 hours before dawn\n    so plants never experience temperature shock\n\nPriority 4: HUMIDITY (VPD-based, not raw RH)\n  - Target VPD: 0.8-1.2 kPa (optimal transpiration)\n  - If VPD <0.6 kPa (too humid, disease risk):\n    Heat to dehumidify (heat + vent = moisture removal)\n  - If VPD >1.5 kPa (too dry, stomata close):\n    Mist/fog system or reduce ventilation\n  - Dehumidification condensers recover 30-50% of\n    energy used for heating during dehumidification\n\nPriority 5: CO2 ENRICHMENT (only when vents closed)\n  - Target: 800-1200 ppm (varies by crop and light)\n  - Source: boiler exhaust (free if gas-heated),\n    liquid CO2 tanks, or CO2 generators\n  - Dose proportionally to light level:\n    High light = high CO2 demand\n    Low light/cloudy = reduce CO2 to match\n    (plants cannot use excess CO2 in low light)" },
        { type: "paragraph", text: "Predictive control is where AI delivers the most value in greenhouse energy management. Instead of reacting to conditions as they occur, predictive controllers forecast 6-24 hours ahead using local weather station data and cloud-based weather services (OpenWeatherMap, Meteomatics). The AI pre-heats the thermal mass of the greenhouse structure and growing medium before dawn, so temperature targets are met at sunrise without energy-intensive rapid heating. It pre-vents ahead of predicted afternoon heat, avoiding the temperature spike that occurs when ventilation lags behind solar gain. This alone reduces energy costs 15-25%." },
        { type: "code", text: "ENERGY MANAGEMENT STRATEGIES\n==============================\n\n1. THERMAL SCREENS (fastest payback: 12-18 months)\n   Night: Close thermal screen at sunset\n     -> Retains 30-50% of heating energy\n     -> ROI: $2-5/m2 screen cost, saves $3-8/m2/yr\n   Day: Deploy shade screen at >500 W/m2 radiation\n     -> Reduces cooling load 20-40%\n     -> Extends screen life if reflective type\n\n2. HEAT STORAGE (payback: 3-5 years)\n   Water tanks (50-200 m3 per 1,000m2 greenhouse):\n   - Store excess solar heat during daytime\n   - Release at night via heat exchangers\n   - Reduces boiler run-time 20-40%\n   - Cost: $15-30/m2 greenhouse area\n\n3. HEAT RECOVERY (payback: 2-4 years)\n   Dehumidification condensers:\n   - Capture latent heat from evaporated water\n   - Recover 30-50% of dehumidification energy\n   - Typical savings: $2-5/m2/year\n   Flue gas heat exchangers:\n   - Pre-heat combustion air from exhaust\n   - Recovers 10-15% of fuel energy\n\n4. INSULATION (payback: 2-4 years)\n   North wall insulation (in Northern hemisphere):\n   - Reduces heat loss 15-25% from coldest wall\n   - Triple-wall polycarbonate or insulated panels\n   Double poly with air inflation:\n   - Reduces heat loss 30-40% vs single poly\n   - Simple fan ($50) maintains air layer\n\n5. AI PREDICTIVE CONTROL (payback: 1-3 years)\n   Weather-forecast-driven pre-heating/pre-venting:\n   - 15-25% additional energy savings\n   - Machine learning improves with seasons\n   - Requires: weather station + controller upgrade\n\n6. CO2 FROM BOILER EXHAUST (payback: 1-2 years)\n   - Free CO2 from natural gas combustion\n   - Scrub exhaust, pipe to greenhouse\n   - Eliminates liquid CO2 purchase ($5-15/ton)\n   - Only works when vents are closed" },
        { type: "paragraph", text: "Energy is typically 30-50% of greenhouse operating costs in temperate climates, and the single most controllable cost factor. The key efficiency metric is energy consumed per kilogram of produce — not just total energy bills. A greenhouse producing 80 kg/m2 of tomatoes at 15 kWh/kg uses 1,200 kWh/m2 annually. Improving to 12 kWh/kg (through better screens, heat recovery, and AI control) saves 240 kWh/m2 — at $0.10/kWh that is $24/m2 savings, or $24,000 on a 1,000 m2 greenhouse." },
        { type: "note", tone: "warn", text: "Never deploy untested firmware or software updates to climate controllers during production seasons. A software bug that opens all vents during a freeze event or shuts off heating for 6 hours can destroy an entire crop. Always test updates during low-risk periods and maintain manual override capability at all times." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison — Thermal/Shade Curtains (PDF)",
              url: "https://fyi.extension.wisc.edu/energy/files/2016/09/ThermalCurtains.pdf",
              note: "Energy curtain types, costs and savings for greenhouse heating.",
            },
            {
              label: "MSU — Greenhouse Energy Evaluations (PDF)",
              url: "https://www.canr.msu.edu/uploads/resources/pdfs/energy_evaluations.pdf",
              note: "How thermal curtains add insulation and reflect radiated heat back to crops.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is DIF in greenhouse climate control and how is it used as a crop management tool?", options: ["Disease Index for Fungal Tracking", "Digital Irrigation Frequency — controlling watering schedule", "Day-Night temperature difference used to control plant stem elongation without chemical growth regulators", "Direct Index of Fertilizer — measuring nutrient concentration"], answerIndex: 2 },
          { question: "What typically offers the fastest payback for reducing greenhouse heating costs?", options: ["Adding more ventilation fans for better circulation", "Doubling the CO2 enrichment system", "Installing new high-efficiency boilers", "Thermal/shade screens with 12-18 month payback through 30-50% heating savings"], answerIndex: 3 },
          { question: "Why does CO2 enrichment pause when ventilation opens in smart climate control systems?", options: ["CO2 would be exhausted to the outside atmosphere — wasting enrichment cost with no benefit to plants", "Plants cannot absorb CO2 when vents are open", "Ventilation automatically produces CO2", "CO2 sensors malfunction when vents are open"], answerIndex: 0 },
          { question: "What is the key efficiency metric for evaluating greenhouse energy performance?", options: ["Total monthly energy bill in dollars", "Energy consumed per kilogram of produce produced", "Number of heating degree days", "Peak power demand"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Crop Recipes & Production Scheduling",
      objectives: [
        "Understand — how crop recipes set light, temperature, and feed per growth stage.",
        "Apply — build a production schedule from transplant to harvest.",
        "Analyze — adjust recipes when climate deviates from plan.",
        "Create — a year-round cropping calendar for a greenhouse.",
      ],
      content: [
        { type: "paragraph", text: "A crop recipe is the complete environmental program for one crop from seed to harvest — the documented setpoint sequence that converts a greenhouse's climate control capability into consistent, repeatable crop production. Without written recipes, production depends on the memory and skill of the head grower — a critical single point of failure. With documented recipes, any trained operator can execute the same production program, quality becomes predictable, and institutional knowledge survives staff turnover. The world's leading greenhouse operations (Westland, Canada's Mucci Farms, UK's Thanet Earth) run hundreds of documented crop recipes." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vbaKAkmbbSw",
          caption: "Greenhouse and nursery crop scheduling.",
          summary: "A video on greenhouse and nursery crop scheduling. It shows how to plan planting dates so crops are ready when needed.",
        },
        { type: "code", text: "TOMATO CROP RECIPE EXAMPLE\n===========================\n\nPhase 1: GERMINATION (Days 0-7)\n  Temp: 25-28C day / 22-25C night\n  Humidity: 80-85% RH\n  Light: 14-16 hr photoperiod, 200-400 umol/m2/s\n  CO2: Ambient (420 ppm)\n  EC: 1.2 mS/cm (half strength)\n  pH: 6.0-6.5\n  Irrigation: Mist frequently, keep substrate moist\n\nPhase 2: TRANSPLANT (Days 7-14)\n  Temp: 22-25C day / 16-18C night\n  Humidity: 70-75% RH\n  Light: Natural + supplemental if DLI <12 mol/m2/d\n  CO2: 600-800 ppm when vents closed\n  EC: 1.5-2.0 mS/cm (ramp up)\n  pH: 5.8-6.2\n  Irrigation: Drip, 2-4x daily\n\nPhase 3: VEGETATIVE (Weeks 2-6)\n  Temp: 22-26C day / 16-18C night (DIF +6-8)\n  Humidity: VPD 0.8-1.0 kPa\n  Light: Maximize DLI >15 mol/m2/d\n  CO2: 800-1000 ppm (close vents, enrich)\n  EC: 2.0-2.5 mS/cm\n  pH: 5.8-6.2\n  Strategy: Push vegetative growth with\n    high light, moderate EC, DIF management\n\nPhase 4: GENERATIVE/FRUITING (Weeks 6-20+)\n  Temp: 22-26C day / 14-16C night (wider DIF)\n  Humidity: VPD 0.8-1.2 kPa\n  Light: Maximize DLI >20 mol/m2/d\n  CO2: 1000-1200 ppm\n  EC: 3.0-5.0 mS/cm (higher = smaller, sweeter fruit)\n  pH: 5.5-6.0\n  Strategy: Push generative growth with\n    higher EC, wider DIF, controlled water stress\n  Irrigation: Reduce frequency slightly between\n    fruit trusses to stress plant into flowering\n\nPhase 5: HARVEST (Weeks 8-20+ ongoing)\n  Harvest 2-3x per week when fruit breaker stage\n  Store at 12-15C, 85-90% RH\n  Shelf life: 7-14 days at correct temperature\n  Yield target: 8-12 kg/m2 per year (standard)\n                15-25 kg/m2 per year (high-tech Dutch)" },
        { type: "paragraph", text: "Production scheduling works backward from market demand to planting dates. Tomatoes need 8-10 weeks from transplant to first harvest, with production continuing 16-20 weeks. Lettuce requires 4-6 weeks from seed to harvest depending on variety and season. Staggered sowing every 1-2 weeks smooths labor demand and provides the consistent weekly supply that restaurant and retail contracts reward. A greenhouse growing 1,000 m2 of lettuce needs to sow 200-250 seedlings every Monday and Thursday to maintain steady weekly harvests of 500-600 heads." },
        { type: "code", text: "PRODUCTION SCHEDULING FRAMEWORK\n=================================\n\nStep 1: Define market requirement\n  Example: Supply 200 kg tomatoes/week to restaurants\n\nStep 2: Calculate yield rate\n  At 0.5 kg/plant/week peak (indeterminate tomato):\n  Need 400 plants in production at any time\n\nStep 3: Account for ramp-up and decline\n  Weeks 1-4: 0-25% of peak yield (young plants)\n  Weeks 5-8: 25-100% of peak (increasing)\n  Weeks 9-16: 100% of peak (full production)\n  Weeks 17-20: 100-50% of peak (declining)\n\nStep 4: Stagger planting for continuous supply\n  Plant 100 new transplants every 4 weeks\n  = 4 cohorts in rotation\n  = consistent 350-450 plants in production\n\nStep 5: Map to calendar\n  Week 1:  Sow cohort 1 seeds\n  Week 3:  Transplant cohort 1\n  Week 5:  Sow cohort 2 seeds\n  Week 7:  Transplant cohort 2, cohort 1 starts yielding\n  Week 9:  Sow cohort 3, cohort 1 full production\n  ...continuing quarterly cycle\n\nLabor scheduling:\n  Harvest days: Mon, Wed, Fri (12-16 person-hours)\n  Pruning/training: Daily (2-4 person-hours)\n  Planting: Every 4 weeks (8-12 person-hours)\n  Climate monitoring: Daily (30-60 min)\n\nTotal labor: 25-35 hours/week for 1,000 m2 tomatoes" },
        { type: "paragraph", text: "Light-driven planning determines what is economically viable in each greenhouse without supplemental lighting. The Daily Light Integral (DLI) — total photosynthetically active radiation received per day in mol/m2/day — determines crop viability: tomatoes and peppers stall below 10 mol/m2/day, lettuce tolerates 8-12 mol/m2/day, herbs need 12+ mol/m2/day for full flavor development. Below these thresholds, supplemental lighting becomes necessary for acceptable quality — and LED economics now make supplemental lighting viable where it was previously prohibitive." },
        { type: "note", tone: "info", text: "The most valuable document in any greenhouse operation is a written crop recipe library — even a simple spreadsheet of setpoints by crop, growth stage, and season. New growers can follow the recipe, experienced growers can refine it, and the operation is no longer dependent on one person's knowledge. Invest in documentation before investing in automation." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMass Extension — Scheduling Greenhouse Crops",
              url: "https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/scheduling-greenhouse-crops",
              note: "Work backward from market week to plan propagation and finishing times.",
            },
            {
              label: "Montana State — Vegetable Seed & Transplant Schedules",
              url: "https://extension-store.montana.edu/montguides/can-i-grow-that-here-vegetable-seed-and-transplant-schedules-for-garden-or-container",
              note: "Days-to-harvest tables for scheduling greenhouse lettuce and other crops.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does a documented crop recipe enable for greenhouse operations?", options: ["Elimination of quality control requirements", "Better marketing and sales only", "Repeatable, trainable production that is independent of one person's memory and survives staff turnover", "Fewer harvests per season"], answerIndex: 2 },
          { question: "Why should greenhouse production be scheduled on a staggered weekly basis rather than batch planting?", options: ["Regulations require staggered planting in commercial greenhouses", "Plants produce better when planted in odd-numbered weeks", "Seeds lose viability if not planted on schedule", "Staggered planting smooths labor demand and provides consistent weekly supply that contracts and customers reward"], answerIndex: 3 },
          { question: "What Daily Light Integral (DLI) threshold causes tomato production to stall without supplemental lighting?", options: ["Below 25 mol/m2/day", "Below 10 mol/m2/day", "5-6 mol/m2/day", "2-3 mol/m2/day"], answerIndex: 1 },
          { question: "How does increasing EC from 2.0-2.5 to 3.0-5.0 mS/cm during tomato fruiting affect fruit quality and market value?", options: ["Smaller but sweeter and more flavorful fruit at higher EC, commanding premium prices", "No measurable difference in fruit quality", "Higher EC only increases yield, not quality", "Larger fruit with higher water content at lower EC"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Greenhouse Economics, ROI & Labor Optimization",
      objectives: [
        "Remember — the main cost and revenue drivers of greenhouse production.",
        "Apply — compute unit costs and break-even for a crop.",
        "Analyze — model the ROI of automation and climate upgrades.",
        "Create — a labor and expansion plan for a profitable greenhouse.",
      ],
      content: [
        { type: "paragraph", text: "Greenhouse economics hinge on three variables: capital cost per square meter, revenue per square meter per year, and operating cost per square meter per year. A successful operation optimizes all three — investing enough in infrastructure to enable high-value production while keeping operating costs below 60-70% of revenue. The global benchmark for profitable greenhouse operations: revenue of $30-80/m2/year for mid-tech and $80-200/m2/year for high-tech glass houses, with operating costs of $15-40/m2/year." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=OVt7vipiWyk",
          caption: "How to grow greenhouse tomatoes — the most profitable crop in the market garden.",
          summary: "A guide to growing greenhouse tomatoes as a high-value crop. It shows how to grow tomatoes and why they are profitable.",
        },
        { type: "code", text: "GREENHOUSE FINANCIAL MODEL COMPARISON\n======================================\n\n                    | Polytunnel | Mid-Tech   | High-Tech\n                    | (double    | Glass      | Glass\n                    | poly)      |            | (automated)\n--------------------|------------|------------|------------\nCapital cost/m2    | $15-30     | $80-150    | $200-400\n\nAnnual Operating:\n  Energy            | $3-8       | $8-20      | $15-30\n  Labor             | $10-20     | $15-25     | $8-15\n  Inputs (seed,     | $5-10      | $8-15      | $10-20\n  fert, pest mgmt)  |            |            |\n  Maintenance       | $2-5       | $3-8       | $5-10\n  TOTAL OPERATING   | $20-43     | $34-68     | $38-75\n\nAnnual Revenue/m2:\n  Lettuce (commodity)| $15-25    | $25-35     | $35-50\n  Tomatoes          | $20-35     | $40-60     | $60-120\n  Herbs (basil)     | $25-40     | $40-60     | $60-100\n  Flowers (roses)   | $30-50     | $50-80     | $80-200\n  Microgreens       | $50-100    | $100-200   | $150-300\n\nProfitability (Tomatoes example):\n  Polytunnel: Revenue $30 - Operating $35 = -$5/m2 LOSS\n  Mid-Tech:   Revenue $50 - Operating $50 = $0/m2 BREAK\n  High-Tech:  Revenue $90 - Operating $55 = $35/m2 PROFIT\n\nPayback periods:\n  Polytunnel: 3-5 years (if revenue exceeds operating)\n  Mid-Tech:   5-8 years\n  High-Tech:  4-7 years (higher revenue accelerates)\n  Microgreens: 1-2 years (highest $/m2)" },
        { type: "paragraph", text: "Labor is typically 30-50% of greenhouse operating costs and the most controllable cost factor. The automation sequence that maximizes ROI starts with the cheapest wins: (1) Standardize all tasks with written SOPs — eliminates wasted motion and training time, (2) Automate transport with rolling benches and conveyors — reduces walking (the hidden time thief), consuming 20-30% of labor hours, (3) Automate repetitive precision tasks — seeding, potting, transplanting machines, (4) Invest in environmental automation (climate control, irrigation) if not already present. Each step reduces labor enough to fund the next investment." },
        { type: "code", text: "LABOR OPTIMIZATION SEQUENCE\n=============================\n\nPhase 1: STANDARDIZE ($0-500 investment)\n  Write SOPs for every task:\n    - Planting: spacing, depth, variety rotation\n    - Pruning: which leaves, when, technique\n    - Harvesting: maturity indicators, handling\n    - Pest scouting: who, when, what to look for\n  Result: 15-25% labor efficiency improvement\n  Time to implement: 1-2 months\n\nPhase 2: TRANSPORT ($2,000-10,000 investment)\n  Rolling benches: Plants on movable tables\n    -> Access all plants from single walkway\n    -> Reduces walkway space 40-60%\n    -> Reduces walking time 30-50%\n  Overhead conveyor: Move product between stations\n    -> Eliminates carrying heavy trays\n  Result: 20-30% additional labor savings\n  Payback: 12-18 months\n\nPhase 3: REPEATABLE TASKS ($10,000-50,000)\n  Auto-seeder: Sow 1,000+ cells/hour\n    (vs 200-300 by hand)\n  Transplanter: Move seedlings to pots/bags\n    -> 500-1,000 transplants/hour\n  Pot filler: Automated substrate filling\n    -> Consistent density, no waste\n  Result: 40-60% savings on these specific tasks\n  Payback: 18-36 months\n\nPhase 4: ENVIRONMENTAL ($15,000-50,000)\n  Climate computer: Automated temp/humidity/CO2\n  Irrigation controller: Automated fertigation\n  Shade/thermal screens: Automated deployment\n  Result: 20-40% energy savings + better quality\n  Payback: 2-4 years\n\nTotal sequence ROI:\n  Phase 1 funds Phase 2 (labor savings)\n  Phase 2 funds Phase 3 (more labor savings)\n  Phase 3 + revenue improvement fund Phase 4\n  Never skip phases — each builds the foundation" },
        { type: "paragraph", text: "The true master metric for greenhouse economics is cost per kilogram of marketable produce, decomposed into: structure amortization, energy, labor, inputs (seed, nutrients, pest control), packaging, and marketing. Most underperforming greenhouses discover that labor is their largest controllable cost (40-55% of operating expenses), followed by energy (25-40%). The highest ROI investments are: thermal screens (12-18 month payback), written SOPs (zero cost, 15-25% labor improvement), and rolling benches (12-18 month payback from reduced walking). Always invest in the cheapest improvement that removes the biggest bottleneck first." },
        { type: "note", tone: "info", text: "The most profitable greenhouse crop is not necessarily the highest-revenue crop — it is the crop where your revenue-to-cost ratio is highest. Microgreens at $100-300/m2 revenue may yield lower absolute profit than tomatoes at $60-120/m2 if your microgreen operating costs are proportionally higher. Always calculate net margin per square meter, not just top-line revenue." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU — Greenhouse Cost of Production Spreadsheet",
              url: "https://www.canr.msu.edu/resources/greenhouse-cost-of-production-spreadsheet",
              note: "Worksheet for estimating per-square-foot costs and pricing.",
            },
            {
              label: "UF IFAS FE1119 — Partial Enterprise Budgeting & Sensitivity Analysis",
              url: "https://ask.ifas.ufl.edu/publication/FE1119",
              note: "Crop-level budgets and sensitivity analysis for greenhouse growers.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the recommended order for greenhouse automation investment to maximize ROI?", options: ["Buy the most expensive climate computer first", "Standardize procedures (zero cost) then transport automation then repetitive tasks then environmental control", "Invest everything in LED lighting immediately", "Never automate — manual labor is always cheapest"], answerIndex: 1 },
          { question: "What is typically the largest controllable cost in underperforming greenhouse operations?", options: ["Marketing and packaging", "Water and irrigation", "Labor — representing 40-55% of operating expenses before optimization", "CO2 enrichment"], answerIndex: 2 },
          { question: "Why is cost per kilogram of marketable produce a better metric than total revenue per square meter?", options: ["Revenue per m2 is always inaccurate", "It accounts for both revenue AND all production costs — revealing true profitability rather than just top-line sales", "Kilograms are easier to measure than square meters", "Regulatory agencies require cost-per-kg reporting"], answerIndex: 1 },
          { question: "What is the typical payback period for thermal screen investment in a heated greenhouse?", options: ["3-5 years — moderate return", "7-10 years — long-term investment only", "6-12 months — nearly immediate", "12-18 months — faster than any other equipment investment"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    }
  ]
};
