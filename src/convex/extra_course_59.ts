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

export const extraCourse59: ExtraCourse = {
  title: "Smart Irrigation with IoT & AI",
  description: "Design and implement intelligent irrigation systems using IoT sensors, weather data, and AI algorithms to optimize water usage, reduce costs, and improve crop health.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 45,
  instructor: "Dr. Elena Rodriguez",
  instructorTitle: "Agricultural IoT Engineer",
  order: 59,
  modules: [
    {
      title: "Fundamentals of Agricultural Irrigation",
      objectives: [
        "Remember — describe irrigation systems and their efficiency measures.",
        "Understand — explain how crop water demand is estimated.",
        "Apply — compute a water budget for a field.",
        "Evaluate — judge which irrigation losses matter most on a farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: `The Global Water Challenge in Agriculture\nAgriculture consumes 70% of global freshwater withdrawals — and much of it is wasted. Traditional flood irrigation loses 40-60% of water to evaporation, runoff, and deep percolation. Smart irrigation with AI can reduce water consumption by 20-40% while maintaining or even improving yields.\n\nThe Stakes:\n- 2 billion people live in water-stressed countries\n- By 2050, water demand will increase 55%\n- Agriculture must produce 60% more food with the same (or less) water\n- Every 1% improvement in irrigation efficiency saves billions of liters globally\n\nIrrigation Methods & Efficiency:\n- Flood/Furrow: 40-60% efficient — water runs over the surface, much is lost\n- Center Pivot: 70-85% efficient — rotating arm with sprinklers\n- Lateral Move: 70-85% efficient — similar to pivot, moves laterally\n- Solid Set Sprinkler: 65-80% efficient — permanent sprinkler network\n- Micro-sprinkler: 80-90% efficient — small sprinklers near each plant\n- Drip Irrigation: 90-98% efficient — water drips directly to root zone\n- Subsurface Drip: 95-99% efficient — buried drip lines, minimal evaporation\n\nCrop Water Requirements — The Science:\n- Reference Evapotranspiration (ET₀): Water loss from a standardized grass reference crop\n  - Calculated using FAO Penman-Monteith equation from weather data\n  - Inputs: Temperature, humidity, wind speed, solar radiation\n- Crop Coefficient (Kc): Adjusts ET₀ for specific crop and growth stage\n  - Corn: 0.3 (emergence) → 0.6 (vegetative) → 1.2 (tasseling/silking) → 0.5 (maturity)\n  - Wheat: 0.4 (emergence) → 1.15 (flowering) → 0.25 (harvest)\n  - Tomato: 0.6 (transplant) → 1.15 (full cover) → 0.7 (harvest)\n- Crop ET (ETc) = ET₀ × Kc — this is the water the crop actually needs\n\nWater Balance Equation:\nSoil Water = Previous Water + Irrigation + Rainfall - ET - Deep Percolation - Runoff\n\nManaged Allowable Depletion (MAD):\n- The range of soil water depletion before crop stress occurs\n- Typically 30-50% of available water capacity (AWC)\n- Sandy soils: MAD = 30% (less buffer, stress faster)\n- Clay soils: MAD = 50% (more buffer, can wait longer)\n- Smart irrigation keeps soil water within the optimal MAD range`,
        },
        {
          type: "video",
          caption: "Irrigation systems in agriculture — drip, sprinkler and centre pivot explained.",
          summary: "An overview of irrigation systems used in agriculture. It explains drip, gun sprinkler, and center pivot irrigation and where each fits.",
          url: "https://www.youtube.com/watch?v=Z9HAy9EYKKs",
        },
        {
          type: "paragraph",
          text: `Water Stress Indicators — Detecting Problems Before Damage\nCrops show measurable stress before visible wilting. AI-powered monitoring detects these early signals:\n\nPhysiological Indicators:\n- Stomatal closure: First response to water stress — reduces transpiration and CO₂ uptake\n  - Detected by: Thermal cameras (leaf temperature increases as transpiration drops)\n  - Timeframe: Hours before visible wilting\n- Leaf temperature increase: 2-5°C above ambient when stressed\n  - Crop Water Stress Index (CWSI): Normalized temperature-based stress index\n  - CWSI = 0 (no stress) to 1 (severe stress)\n- Canopy spectral changes: NDWI decreases as leaf water content drops\n  - Detectable by satellite/drone multispectral cameras 2-3 days before visible symptoms\n\nSoil-Based Indicators:\n- Soil water potential: Tensiometers measure the energy plants must exert to extract water\n  - 0 to -30 kPa: Field capacity (too wet, may waterlog)\n  - -30 to -60 kPa: Optimal range for most crops\n  - -60 to -100 kPa: Stress beginning, irrigation needed\n  - -100 to -200 kPa: Moderate to severe stress\n  - <-200 kPa: Severe stress, potential yield loss\n- Volumetric water content: Direct measurement of water percentage in soil\n  - Sensor types: Capacitance, TDR, FDR — each with different accuracy profiles\n\nThe AI Advantage:\n- Traditional: Farmer visually checks for wilting (reactive, by then damage is done)\n- AI-based: Continuous monitoring of soil moisture + leaf temperature + weather forecast\n  - Predicts water stress 1-3 days before it occurs\n  - Automatically triggers irrigation before crop is affected\n  - Adapts to changing conditions (rain event, temperature spike, wind change)\n  - Learns from historical responses to optimize future irrigation timing`,
        },
        {
          type: "note",
          tone: "info",
          text: "The FAO Penman-Monteith equation is the international standard for calculating reference evapotranspiration (ET₀). It requires four weather inputs: temperature, humidity, wind speed, and solar radiation. An on-farm weather station ($500-2,000) provides all four — the single most important investment for smart irrigation.",
        },
        {
          type: "code",
          text: `IRRIGATION FUNDAMENTALS REFERENCE
====================================

Irrigation Efficiency by Method:
┌──────────────────┬───────────┬────────────┬──────────────┐\n│ Method           │ Efficiency│ Water Use  │ Best For     │\n│                  │           │ (mm/ac/crop)│              │\n├──────────────────┼───────────┼────────────┼──────────────┤\n│ Flood/Furrow     │ 40-60%    │ 600-1000   │ Rice, pasture│\n│ Center Pivot     │ 70-85%    │ 400-600    │ Large fields │\n│ Lateral Move     │ 70-85%    │ 400-600    │ Rectangular  │\n│ Micro-sprinkler  │ 80-90%    │ 300-500    │ Orchards     │\n│ Surface drip     │ 90-95%    │ 250-400    │ Row crops    │\n│ Subsurface drip  │ 95-99%    │ 200-350    │ High-value   │\n└──────────────────┴───────────┴────────────┴──────────────┘

Crop Coefficients (Kc) by Growth Stage:
┌──────────┬───────┬──────────┬──────────┬──────────┐\n│ Crop     │Initial│Dev.      │Mid-season│Late      │\n│          │(Kcini)│(Kcdev)   │(Kcmid)   │(Kclate)  │\n├──────────┼───────┼──────────┼──────────┼──────────┤\n│ Corn     │ 0.3   │ 0.6      │ 1.20     │ 0.50     │\n│ Wheat    │ 0.4   │ 0.75     │ 1.15     │ 0.25     │\n│ Soybean  │ 0.4   │ 0.75     │ 1.15     │ 0.50     │\n│ Tomato   │ 0.6   │ 0.85     │ 1.15     │ 0.70     │\n│ Potato   │ 0.5   │ 0.75     │ 1.15     │ 0.75     │\n│ Cotton   │ 0.35  │ 0.7      │ 1.20     │ 0.65     │\n│ Alfalfa  │ 0.4   │ 0.8      │ 1.20     │ 0.80     │\n└──────────┴───────┴──────────┴──────────┴──────────┘

Water Stress Thresholds (Soil Water Potential):
  0 to -30 kPa:    Field capacity — may waterlog, reduce irrigation
 -30 to -60 kPa:   OPTIMAL — ideal for most crops
 -60 to -100 kPa:  Mild stress — irrigate soon
-100 to -200 kPa:  Moderate stress — irrigate immediately
 <-200 kPa:        Severe stress — yield loss likely

ET₀ Calculation (Simplified Penman-Monteith):
  ET₀ = [0.408 × Δ × (Rn-G) + γ × (900/(T+273)) × u₂ × (es-ea)]
        / [Δ + γ × (1 + 0.34 × u2)]
  Where:
    Rn = Net radiation (MJ/m²/day)
    G  = Soil heat flux (MJ/m²/day)
    T  = Mean daily temperature (°C)
    u₂ = Wind speed at 2m height (m/s)
    es = Saturation vapor pressure (kPa)
    ea = Actual vapor pressure (kPa)
    Δ  = Slope of saturation vapor pressure curve
    γ  = Psychrometric constant`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO-56 Crop Evapotranspiration",
              url: "https://www.fao.org/4/x0490e/x0490e00.htm",
              note: "The Penman-Monteith foundation behind all AI irrigation algorithms.",
            },
            {
              label: "Moustafa 2026 - IoT-enabled smart irrigation systems review",
              url: "https://www.sciencedirect.com/science/article/pii/S0378377426004968",
              note: "Systematic review of IoT-integrated real-time irrigation technologies.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the typical water efficiency of drip irrigation?",
              options: ["100%", "90-98%", "60-80%", "40-60%"],
              answerIndex: 1,
            },
            {
              question: "How is crop water requirement (ETc) calculated?",
              options: [
                "Soil moisture × temperature",
                "Farmer experience and visual inspection only",
                "Rainfall × crop height",
                "Reference ET₀ × crop coefficient (Kc) — Kc varies by crop and growth stage",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the first physiological response of a plant to water stress?",
              options: [
                "Stomatal closure — reduces transpiration and occurs hours before visible wilting",
                "Root death",
                "Fruit drop",
                "Leaf yellowing",
              ],
              answerIndex: 0,
            },
            {
              question: "What soil water potential range is optimal for most crops?",
              options: [
                "0 to -30 kPa (field capacity)",
                "-30 to -60 kPa (optimal range)",
                "-100 to -200 kPa (moderate stress)",
                "<-200 kPa (severe stress)",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "IoT Sensors for Water Management",
      objectives: [
        "Remember — list the sensors used for soil and water monitoring.",
        "Understand — explain what each sensor measures and its accuracy limits.",
        "Apply — install and calibrate soil moisture sensors.",
        "Analyze — interpret sensor readings against soil reality.",
      ],
      content: [
        {
          type: "paragraph",
          text: `IoT Sensor Networks — The Nervous System of Smart Irrigation\nIoT sensors continuously monitor soil moisture, weather conditions, and crop health, providing the real-time data that AI algorithms need to make irrigation decisions.\n\nSoil Moisture Sensor Types:\n1. Capacitance Sensors (e.g., Sentek, Meter TEROS)\n   - Measure dielectric constant of soil (related to water content)\n   - Accuracy: ±1-3% volumetric water content (VWC)\n   - Cost: $200-800 per sensor\n   - Advantages: Continuous reading, no maintenance, durable\n   - Limitations: Sensitive to soil type calibration, affected by salinity\n\n2. Tensiometers (e.g., Irrometer, Watermark)\n   - Measure soil water tension (energy plants use to extract water)\n   - Range: 0 to -80 kPa (traditional) or 0 to -200 kPa (extended)\n   - Cost: $100-300 per sensor\n   - Advantages: Directly measures what plants experience, intuitive units\n   - Limitations: Require maintenance (water refilling), limited range\n\n3. TDR/FDR (Time/Frequency Domain Reflectometry)\n   - Measure soil dielectric constant via electromagnetic pulses\n   - Accuracy: ±1-2% VWC (most accurate method)\n   - Cost: $500-2,000 per sensor\n   - Advantages: Highest accuracy, research-grade data\n   - Limitations: Expensive, requires careful installation\n\n4. Granular Matrix Sensors (e.g., Watermark 200SS)\n   - Electrical resistance-based measurement\n   - Cost: $30-80 per sensor (most affordable)\n   - Advantages: Low cost, widely available, easy installation\n   - Limitations: Less accurate, temperature sensitive, needs calibration\n\nSensor Placement Strategy:\n- Depth: 3 depths per station — 15cm (shallow), 30cm (main root zone), 60cm (deep drainage)\n- Location: Representative area — avoid edges, slopes, wet spots, and atypical areas\n- Density: 1 station per 5-10 acres for uniform fields, 1 per 2-5 acres for variable fields\n- Orientation: Place in the crop row AND between rows for row crops\n- Installation: Bore hole with slurry backfill to ensure soil-sensor contact\n\nWeather Station Requirements:\n- Essential sensors: Temperature, humidity, wind speed, solar radiation, rainfall\n- Optional: Leaf wetness, UV index, barometric pressure\n- Cost: $500-2,000 (basic) to $5,000-15,000 (research-grade)\n- Placement: Open area, 2m height, away from buildings/trees\n- Data interval: 15-minute readings minimum for ET₀ calculation\n\nCommunication Protocols:\n- LoRaWAN: 2-10km range, low power, 1-10 kbps — BEST for large farms\n- NB-IoT: Cellular-based, wide coverage, moderate power — good where cellular exists\n- Zigbee: 100-300m range, mesh networking — good for clustered sensors\n- WiFi: High bandwidth, 50-100m range — limited to near buildings\n- Bluetooth LE: Very low power, 10-50m range — personal area networks\n- Satellite: Global coverage, very low bandwidth — remote locations`,
        },
        {
          type: "video",
          caption: "Smart irrigation system explained — soil moisture sensors and water use efficiency.",
          summary: "An explainer on smart irrigation with soil moisture sensors. It shows how sensors guide watering and improve water use efficiency.",
          url: "https://www.youtube.com/watch?v=zIesCWeTptc",
        },
        {
          type: "paragraph",
          text: `Edge Computing & Data Processing\nEdge computing processes sensor data locally at the field edge, rather than sending everything to the cloud:\n\nBenefits of Edge Processing:\n- Reduced bandwidth: Send anomalies and summaries instead of raw data (90% reduction)\n- Faster response: Irrigation decisions in 1-5 seconds vs 30-60 seconds for cloud\n- Offline operation: System works when internet connectivity drops\n- Lower cost: Less data transmission = lower cellular/data charges\n- Privacy: Sensitive farm data stays on-premises\n\nEdge Processing Tasks:\n- Data quality filtering: Remove outliers, smooth noisy readings\n- Anomaly detection: Flag unusual readings immediately\n- Threshold monitoring: Trigger irrigation if moisture drops below target\n- Basic ET₀ calculation: Compute from local weather data\n- Data compression: Summarize hourly/daily before cloud upload\n\nEdge Hardware Options:\n- Raspberry Pi 4/5: $35-75, full Linux, GPIO for sensors\n- ESP32: $3-10, WiFi/BLE, low power, limited processing\n- Arduino + LoRa: $15-30, ultra-low power, simple tasks\n- Industrial edge gateways: $200-1,000, rugged, multi-protocol\n- NVIDIA Jetson Nano: $150, ML inference at the edge\n\nData Pipeline Architecture:\nSensors → LoRaWAN gateway → Edge processor → Local decision (immediate)\n                                  ↓\n                          Cloud upload (batched)\n                                  ↓\n                    AI engine + Historical storage\n                                  ↓\n                    Dashboard + Long-term optimization\n\nPower Considerations:\n- Solar-powered sensor nodes: 5W panel + 12V battery (last weeks without sun)\n- LoRaWAN sensors: 5-10 year battery life (CR123A or AA lithium)\n- Weather stations: Solar + battery backup (continuous operation)\n- Edge gateway: Mains power with UPS backup or large solar system`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Sensor calibration is critical and often overlooked. A capacitance sensor calibrated for sandy loam will give inaccurate readings in clay soil. Always calibrate sensors for your specific soil type using gravimetric samples. Budget 1-2 days for proper installation and calibration per sensor station.",
        },
        {
          type: "code",
          text: `IoT SENSOR NETWORK REFERENCE
================================

Sensor Comparison:
┌──────────────┬──────────┬───────────┬──────────┬──────────┐\n│ Type         │ Accuracy │ Cost/unit │ Range    │Best For  │\n├──────────────┼──────────┼───────────┼──────────┼──────────┤\n│ Capacitance  │ ±1-3% VWC│ $200-800  │ Continuous│ General  │\n│ Tensiometer  │ ±2-5 kPa │ $100-300  │ 0 to-200 │ Plant-   │\n│              │          │           │          │ centered │\n│ TDR/FDR      │ ±1-2% VWC│ $500-2000 │ Continuous│Research  │\n│ Granular     │ ±3-5% VWC│ $30-80    │ 0 to-200 │ Budget   │\n│ matrix       │          │           │          │ projects │\n└──────────────┴──────────┴───────────┴──────────┴──────────┘

Communication Protocol Selection:
┌──────────────┬──────────┬───────────┬──────────┬──────────┐\n│ Protocol     │ Range    │ Power     │ Bandwidth│Best For  │\n├──────────────┼──────────┼───────────┼──────────┼──────────┤\n│ LoRaWAN      │ 2-10 km  │ Very low  │ 1-10kbps │Large farm│\n│ NB-IoT       │ Cellular │ Low       │ 100kbps  │Urban/sub │\n│ Zigbee       │ 100-300m │ Low       │ 250kbps  │Clustered │\n│ WiFi         │ 50-100m  │ High      │ 50+Mbps  │Near bldg │\n│ Bluetooth LE │ 10-50m   │ Very low  │ 1Mbps    │Personal  │\n│ Satellite    │ Global   │ Moderate  │ Very low │Remote    │\n└──────────────┴──────────┴───────────┴──────────┴──────────┘

Sensor Station Cost (50-acre field):
  5 stations × 3 depths × $400/sensor:     $6,000
  1 weather station:                          $1,500
  LoRaWAN gateway:                            $300
  Edge processor (Raspberry Pi):              $100
  Installation (DIY):                         $500
  Annual data plan (cellular):                $200
  ───────────────────────────────────────
  Total startup:                             $8,600
  Cost per acre:                             $172/acre

Power Budget (Solar Sensor Node):
  Sensor + LoRa radio:    0.5W average
  Sleep mode:             0.001W
  Transmit (10 sec/day):  0.5W × 10s = 0.014 Wh/day
  Solar panel:            5W × 4 peak hours = 20 Wh/day
  Battery:                12V × 7Ah = 84 Wh (7 days autonomy)
  ───────────────────────────────────────
  Result: 40× energy margin — fully self-sustaining`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMN - Soil Moisture Sensors for Irrigation Scheduling",
              url: "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/irrigation/soil-moisture-sensors-irrigation-scheduling",
              note: "Sensor types: tensiometers, capacitance probes and TDR.",
            },
            {
              label: "EPA WaterSense - Soil Moisture-Based Controllers",
              url: "https://www.epa.gov/watersense/soil-moisture-based-irrigation-controllers",
              note: "How sensor controllers override schedules and save water.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How many soil moisture depths are typically monitored per station?",
              options: ["5", "3 (15cm, 30cm, 60cm)", "2", "1"],
              answerIndex: 1,
            },
            {
              question: "Which communication protocol is best for large farms with sensors kilometers apart?",
              options: ["Bluetooth LE (10-50m)", "LoRaWAN (2-10km range, very low power)", "Zigbee (100-300m mesh)", "WiFi (limited range)"],
              answerIndex: 1,
            },
            {
              question: "Why is edge computing important for smart irrigation systems?",
              options: [
                "Edge computing only works with WiFi sensors",
                "It eliminates the need for cloud services entirely",
                "It enables 1-5 second response times, works offline, and reduces bandwidth 90% by processing locally",
                "Edge computing is cheaper than cloud computing",
              ],
              answerIndex: 2,
            },
            {
              question: "Why must soil moisture sensors be calibrated for the specific soil type?",
              options: [
                "Calibration improves battery life",
                "Calibration is only needed for research applications",
                "Calibration is a legal requirement",
                "Different soil textures (sand vs clay) have different dielectric properties — uncalibrated readings can be 10-20% inaccurate",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "AI Algorithms for Irrigation Scheduling",
      objectives: [
        "Remember — name the AI approaches used for irrigation scheduling.",
        "Understand — explain how models learn from soil, weather, and crop data.",
        "Apply — set up a model-driven schedule with guardrails.",
        "Evaluate — judge when to trust an AI schedule over a manual one.",
      ],
      content: [
        {
          type: "paragraph",
          text: `AI Transforms Data into Decisions\nRaw sensor data is just numbers. AI algorithms transform those numbers into the right irrigation decisions — when to irrigate, how much, and where. Each approach has strengths for different situations.\n\n1. Rule-Based Systems (Baseline):\n- Simple threshold triggers: "If soil moisture < 50% MAD, irrigate for 2 hours"\n- Easy to implement: If-then-else logic, no training data needed\n- Limitations: Don't account for weather forecasts, crop stage changes, or system interactions\n- Good as: Baseline comparison for more advanced methods\n\n2. Machine Learning (Supervised):\n- Random Forest / XGBoost: Predict crop water stress from soil moisture + weather + growth stage\n- Training data: Historical irrigation records + yield outcomes\n- Learns: Optimal irrigation timing and amount for different conditions\n- Advantage: Captures complex non-linear relationships\n- Disadvantage: Needs labeled training data (irrigation history + results)\n\n3. Reinforcement Learning (RL):\n- RL agent learns irrigation policy by maximizing a reward function\n- State: Current soil moisture, weather forecast, crop stage, time of day\n- Action: Irrigate (amount, duration) or wait\n- Reward: +yield, -water cost, -energy cost, -stress penalty\n- Over many episodes (seasons), learns optimal strategy\n- Advantage: No labeled data needed — learns from experience\n- Disadvantage: Needs many training episodes (simulated or real)\n\n4. Model Predictive Control (MPC) — Industry Standard:\n- Uses weather forecast (7-day) + crop water model + soil water model\n- Optimizes irrigation schedule over a planning horizon (7-14 days)\n- Minimizes water use while keeping soil moisture within target range\n- Handles constraints: Pump capacity, pipeline limits, water rights\n- Advantage: Physically grounded, handles forecasts, provably optimal\n- Disadvantage: Requires accurate crop and soil models\n\n5. Fuzzy Logic:\n- Handles imprecise inputs: "somewhat dry", "hot tomorrow", "crop is stressed"\n- Membership functions: Map continuous values to linguistic terms\n- Rule base: "IF soil is dry AND forecast is hot THEN irrigate heavily"\n- Advantage: Can encode farmer expertise alongside data-driven models\n- Disadvantage: Rules require expert knowledge to design\n\nThe Hybrid Approach — Most Effective in Practice:\n- Combine physics-based crop/soil water models with ML correction\n- Physics provides generalization (works for new conditions, new fields)\n- ML provides accuracy (captures field-specific patterns physics misses)\n- Example: MPC uses crop model for baseline schedule, ML adjusts for field-specific soil variability`,
        },
        {
          type: "video",
          caption: "Advancing Precision Agriculture For Sustainability — USDA-ARS on AI, robotics and machine learning for site-specific farming.",
          summary: "A USDA-ARS video on advancing precision agriculture for sustainability. It covers AI, robotics, and machine learning for site-specific farming.",
          url: "https://www.youtube.com/watch?v=0eqkUqYmq5M",
        },
        {
          type: "paragraph",
          text: `Reinforcement Learning for Irrigation — Deep Dive\nRL is particularly well-suited for irrigation because it's a sequential decision problem — each irrigation decision affects future states.\n\nRL Framework for Irrigation:\n- Environment: Soil-water-crop system (can be simulated with crop models)\n- State space: Soil moisture at multiple depths, weather forecast, crop growth stage, day of season\n- Action space: Irrigation amount (0 to max capacity) in discrete or continuous levels\n- Reward function: Yield revenue - water cost - energy cost - stress penalty\n  - Positive reward for maintaining optimal soil moisture\n  - Negative reward for over-irrigation (wasted water, leaching) and under-irrigation (crop stress)\n- Policy: Neural network that maps state → action\n\nRL Training Process:\n1. Build or use a crop simulation model (DSSAT, APSIM) as the environment\n2. Run thousands of simulated seasons with random irrigation decisions\n3. Agent learns which decisions led to high rewards (good outcomes)\n4. Gradually improves policy through trial and error\n5. Validate on real field data before deployment\n\nMPC Implementation Steps:\n1. Define objective: Minimize water use while maintaining yield above threshold\n2. Build soil water balance model: dS/dt = ET - Irrigation - Drainage + Rain\n3. Integrate weather forecast: 7-day temperature, precipitation, radiation predictions\n4. Set constraints: Min/max soil moisture, pump capacity, water availability\n5. Optimize: Solve for irrigation schedule that minimizes water over planning horizon\n6. Execute: Apply today's irrigation decision, re-optimize tomorrow with updated data\n\nPractical Comparison:\n┌──────────────┬──────────┬───────────┬──────────┬──────────┐\n│ Method       │ Accuracy │ Data Need │Complexity│ Water    │\n│              │          │           │          │ Savings  │\n├──────────────┼──────────┼───────────┼──────────┼──────────┤\n│ Timer        │ Low      │ None      │ None     │ 0%       │\n│ Rule-based   │ Medium   │ Sensors   │ Low      │ 10-15%   │\n│ ML (RF/XGB)  │ High     │ History   │ Medium   │ 15-25%   │\n│ Fuzzy logic  │ Medium   │ Expert    │ Medium   │ 12-20%   │\n│ RL           │ Very High│ Sim+Real  │ High     │ 20-35%   │\n│ MPC          │ Very High│ Models    │ High     │ 20-35%   │\n│ Hybrid MPC+ML│ Highest  │ Both      │ Highest  │ 25-40%   │\n└──────────────┴──────────┴───────────┴──────────┴──────────┘`,
        },
        {
          type: "note",
          tone: "info",
          text: "MPC (Model Predictive Control) is the industry standard for advanced irrigation systems because it's physically grounded and handles forecasts naturally. Start with MPC, then add ML correction for field-specific optimization. This hybrid approach consistently outperforms pure data-driven or pure physics-based methods.",
        },
        {
          type: "code",
          text: `AI IRRIGATION ALGORITHMS REFERENCE
=====================================

Rule-Based System Example:
  IF soil_moisture_30cm < 50% AND
     rain_forecast_24h < 5mm AND
     crop_stage != dormant THEN
    IRRIGATE for calculated_duration

  Pros: Simple, transparent, no training data
  Cons: No optimization, doesn't adapt to forecasts

MPC Optimization Problem:
  Minimize: Σ(water_cost × irrigation_amount[t])
  Subject to:
    soil_moisture[t+1] = f(soil_moisture[t], irrigation[t], ET[t], rain[t])
    40% ≤ soil_moisture[t] ≤ 80%  (MAD constraints)
    irrigation[t] ≤ pump_capacity   (equipment constraint)
    Σ irrigation[t] ≤ water_rights  (legal constraint)
  For t = today to today+7 days

RL Reward Function:
  reward = yield_value
         - water_cost × water_used
         - energy_cost × pump_hours
         - stress_penalty × max(0, deficit_threshold - moisture)
         - overwater_penalty × max(0, moisture - saturation_threshold)

Performance Comparison (100-acre corn, 5-year average):
  Timer (weekly):         220mm applied, 175 bu/acre
  Rule-based:             185mm applied, 180 bu/acre (16% less water)
  ML (XGBoost):           160mm applied, 182 bu/acre (27% less water)
  MPC:                    145mm applied, 184 bu/acre (34% less water)
  Hybrid MPC+ML:          135mm applied, 186 bu/acre (39% less water)`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Wei 2024 - Irrigation with AI: Problems, Premises and Progress",
              url: "https://link.springer.com/article/10.1007/s44230-024-00072-4",
              note: "97-citation review: optimizing scheduling, detecting malfunctions.",
            },
            {
              label: "AI Irrigation Scheduling: 13 Advances",
              url: "https://yenra.com/ai20/irrigation-scheduling/",
              note: "ET, soil-moisture forecasts, telemetry and satellite signals.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which AI approach uses weather forecasts to optimize irrigation schedules over a planning horizon?",
              options: [
                "Model Predictive Control — uses 7-day forecasts + crop/soil models for optimal scheduling",
                "Fuzzy Logic (uses linguistic rules, not forecasts)",
                "Threshold-based (only looks at current conditions)",
                "Reinforcement Learning (learns from experience, doesn't explicitly use forecasts)",
              ],
              answerIndex: 0,
            },
            {
              question: "Why are hybrid physics-ML models effective for irrigation?",
              options: [
                "They are simpler to implement than either approach alone",
                "Physics provides generalization to new conditions, ML captures field-specific patterns the physics model misses",
                "They don't need any training data",
                "They work entirely offline without sensors",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the typical water savings from MPC-based irrigation compared to timer-based scheduling?",
              options: [
                "1-5% reduction",
                "10-15% reduction",
                "20-35% reduction — significant water and cost savings",
                "50-70% reduction",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is reinforcement learning well-suited for irrigation decisions?",
              options: [
                "RL is the simplest algorithm to implement",
                "RL requires no sensors or data",
                "Irrigation is a sequential decision problem where each action affects future states — RL learns optimal policies through trial and error over many seasons",
                "RL only works for simple threshold decisions",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Variable Rate Irrigation Systems",
      objectives: [
        "Remember — define variable rate irrigation.",
        "Understand — explain how maps and controllers vary water across zones.",
        "Apply — build a zone application map from soil and sensor data.",
        "Evaluate — judge the water and energy savings of variable rate irrigation.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Variable Rate Irrigation (VRI) — Precision Water Application\nVRI applies different amounts of water to different zones within a field, matching irrigation to the spatial variability of soil, topography, and crop needs. Combined with AI, VRI ensures each zone gets exactly what it needs.\n\nVRI Technologies:\n1. Center Pivot VRI\n   - Individual sprinkler control (solenoid valves on each nozzle)\n   - Speed control (slow down over dry zones, speed up over wet zones)\n   - Drop tube positioning (raise/lower sprinklers)\n   - Resolution: 5-50m zones along the pivot path\n\n2. Lateral Move VRI\n   - Similar to center pivot but moves in straight lines\n   - Individual sprinkler or zone valve control\n   - Better for rectangular fields\n\n3. Drip System VRI\n   - Zone valves: Open/close entire drip zones\n   - Pressure regulation: Adjust pressure per zone\n   - Individual emitter control (most precise, highest cost)\n   - Resolution: Zone-level (typically 0.5-2 acre zones)\n\n4. Solid Set Sprinkler VRI\n   - Individual valve control per sprinkler head\n   - Best for high-value crops (orchards, vineyards)\n   - Resolution: Individual sprinkler level\n\nPrescription Map Generation:\n1. Collect data: EC mapping, topography (LiDAR DEM), satellite imagery, yield history\n2. Define zones: 3-8 management zones per field using clustering (k-means, fuzzy c-means)\n3. Assign water rates: AI determines optimal water application per zone based on:\n   - Soil water-holding capacity (from EC/soil data)\n   - Topographic position (low spots need less, hilltops need more)\n   - Crop health (from satellite/drone NDVI)\n   - Historical yield (high-yield zones need more water)\n4. Format for controller: ISOXML, ESRI Shapefile, or proprietary formats\n5. Load to VRI controller and verify\n\nZone Delineation Methods:\n- EC Mapping: Reveals texture and drainage patterns ($5-10/acre)\n- Topographic Analysis: DEM from LiDAR shows water accumulation areas\n- Satellite Clustering: k-means on multi-year NDVI data\n- Yield Map Clustering: k-means on 3+ years of yield data\n- Sensor Data Clustering: Group soil moisture response patterns\n\nCalibration & Validation:\n- Catch can test: Measure actual water application uniformity (quarterly)\n- Calibrate flow meters and pressure sensors (annually)\n- Validate AI recommendations against soil moisture sensor responses\n- Iterate on zone definitions based on multi-season data\n- Target: Coefficient of Uniformity (CU) > 85%\n\nROI of VRI:\n- Water savings: 15-30% compared to uniform irrigation\n- Energy savings: 10-20% (less pumping required)\n- Yield increase: 5-15% in previously over/under-watered zones\n- Typical payback: 2-4 years depending on field variability\n- Higher ROI in fields with high soil variability (EC variation > 2×)`,
        },
        {
          type: "video",
          caption: "What is variable rate irrigation — a University of Nebraska explainer.",
          summary: "A University of Nebraska explainer on variable rate irrigation. It explains what it is and how it varies water across a field.",
          url: "https://www.youtube.com/watch?v=qfuMtWioS6A",
        },
        {
          type: "paragraph",
          text: `VRI Design & Implementation\nPrescription Map Workflow:\n1. Data collection (1-2 days): EC survey, topographic mapping, soil sampling\n2. Zone delineation (1 day): Statistical clustering of multi-source data\n3. Water requirement modeling (1 day): AI assigns optimal rates per zone\n4. Prescription map creation (half day): Format for VRI controller\n5. Controller programming (half day): Load map, verify settings\n6. Validation (ongoing): Catch can tests, soil moisture verification\n\nZone Rate Assignment Logic:\n- Sandy zones (low AWC): Higher application rate, more frequent irrigation\n- Clay zones (high AWC): Lower rate, less frequent — avoid waterlogging\n- Low-lying areas: Reduce rate — water accumulates from surface flow\n- Hilltops: Increase rate — water runs off, dries faster\n- High-yield zones: Often need more water (higher biomass = higher ET)\n- Low-yield zones: May need less water (lower demand) or investigation\n\nPractical Considerations:\n- Start simple: 3-5 zones initially, increase complexity over time\n- Less is more: Too many zones increase management complexity without proportional benefit\n- Verify before trusting: Compare AI prescriptions to soil moisture response for first season\n- Seasonal adjustment: Zone water rates should change with crop growth stage\n- Maintenance: VRI valves need annual maintenance — budget $500-2,000/year\n\nCommon VRI Mistakes:\n- Over-zoning: 20+ zones with tiny differences — management nightmare\n- Ignoring topography: Water flows downhill regardless of prescription\n- No validation: Never checking if actual application matches prescription\n- Static prescriptions: Using same map every year without updating for conditions\n- Forgetting maintenance: VRI valves fail silently, creating uneven application`,
        },
        {
          type: "note",
          tone: "info",
          text: "Start VRI with just 3-5 zones in your most variable field. Prove the ROI in season one, then expand to more fields and finer zone resolution. The most common mistake is trying to implement too many zones too quickly — simplicity builds trust and understanding.",
        },
        {
          type: "code",
          text: `VARIABLE RATE IRRIGATION REFERENCE
=====================================

VRI Technology Comparison:
┌──────────────────┬───────────┬───────────┬──────────┐\n│ Method           │ Resolution│ Cost      │ Best For │\n├──────────────────┼───────────┼───────────┼──────────┤\n│ Speed control    │ 10-50m    │ $5-15K    │Pivot basic│\n│ Individual nozzle│ 2-10m     │ $20-50K   │Precision │\n│ Zone valves(drip)│ 0.5-2 ac  │ $3-10K    │Drip zones│\n│ Individual emitter│ 1-5m     │ $10-30K   │High-value│\n└──────────────────┴───────────┴───────────┴──────────┘

Zone Delineation Guide:
  3-5 zones:   Simple, easy to manage, 80% of benefit
  5-8 zones:   Good precision, moderate complexity
  8-15 zones:  High precision, complex management
  >15 zones:   Diminishing returns, operational nightmare

  Recommended: Start with 3-5, expand based on results

VRI ROI Calculator (100-acre pivot):
  Uniform irrigation:          250mm applied
  VRI optimized:               200mm applied (20% savings)
  Water savings:               50mm × 100 acres = 5,000 m³
  Water cost ($0.15/m³):       $750/year savings
  Energy savings (20%):        $1,200/year
  Yield improvement (10%):     $15,000/year (corn @ $5/bu, 180 bu/ac)
  ───────────────────────────────────────
  Total annual benefit:        $16,950
  VRI system cost:             $25,000-50,000
  Payback period:              1.5-3 years

Catch Can Test Protocol:
  1. Place catch cans at 1m intervals along pivot path
  2. Run one full revolution (or measured section)
  3. Measure water collected in each can
  4. Calculate: CU = 100 × (1 - |mean_deviation| / mean)
  5. Target: CU > 85% for good uniformity
  6. Repeat quarterly and after any system maintenance`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "OĞUZTÜRK 2025 - AI-driven irrigation for sustainable water",
              url: "https://www.sciencedirect.com/science/article/pii/S2772375525002151",
              note: "67-citation review: sensor networks, ML algorithms, adaptive systems.",
            },
            {
              label: "WiseConn - AI in Agriculture: Irrigation Optimization",
              url: "https://wiseconn.com/ai-in-agriculture-irrigation-optimization/",
              note: "Dynamic data-driven decisions adjusting schedules in real time.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How many management zones per field is practical for VRI implementation?",
              options: [
                "100+ zones (maximum detail)",
                "20-50 zones (optimal precision)",
                "3-8 zones — start with 3-5, expand based on results",
                "1-2 zones (too few to matter)",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the typical water savings from VRI compared to uniform irrigation?",
              options: ["1-5%", "15-30% — significant savings in variable fields", "50-70%", "90%+"],
              answerIndex: 1,
            },
            {
              question: "Why should sandy zones receive higher application rates than clay zones?",
              options: [
                "Clay soils repel water",
                "Sandy zones are always on hillsides",
                "Sandy soil looks better when wet",
                "Sandy soils have low water-holding capacity and drain quickly — they need more frequent, higher-volume applications",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the most common VRI implementation mistake?",
              options: [
                "Over-zoning with 20+ tiny zones — diminishing returns and management nightmare",
                "Calibrating catch cans too often",
                "Updating prescriptions annually",
                "Using too few zones",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Water Quality Monitoring with AI",
      objectives: [
        "Remember — list the water quality parameters relevant to irrigation.",
        "Understand — explain how poor water quality harms soil and crop.",
        "Apply — monitor and respond to salinity, pH, and clogging risk.",
        "Analyze — interpret a water test and choose the right treatment.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Smart Irrigation Extends Beyond Quantity to Quality\nWater quality directly affects crop health, soil condition, and irrigation system longevity. AI-powered sensors monitor quality parameters in real time, enabling proactive management of water-related issues.\n\nKey Water Quality Parameters:\n- pH: Most crops optimal at 5.5-7.0\n  - Below 5.5: Aluminum/manganese toxicity, phosphorus lockup\n  - Above 7.5: Iron, zinc, manganese deficiency\n  - Target: 6.0-6.5 for most vegetable and field crops\n\n- Electrical Conductivity (EC) / Salinity:\n  - Measures dissolved salts in water\n  - <0.5 dS/m: Safe for all crops\n  - 0.5-1.0 dS/m: Safe for salt-tolerant crops\n  - 1.0-2.0 dS/m: Moderate risk, leaching required\n  - >2.0 dS/m: High risk, serious crop damage possible\n\n- Dissolved Oxygen (DO):\n  - >5 mg/L: Adequate for most crops\n  - <3 mg/L: Root stress, reduced nutrient uptake\n  - Critical for hydroponic systems (target >6 mg/L)\n\n- Temperature:\n  - Affects dissolved oxygen (warmer = less DO)\n  - Affects root growth (too cold = slow uptake)\n  - Affects nutrient availability\n  - Target: 15-25°C for most crops\n\n- Nutrient Concentrations:\n  - Nitrate (NO₃): 5-30 ppm optimal for most crops\n  - Phosphate (PO₄): 0.5-3 ppm\n  - Potassium (K): 10-30 ppm\n  - Monitoring enables precision fertigation\n\n- Heavy Metals & Contaminants:\n  - Lead, arsenic, cadmium: Must be below EPA limits\n  - Pesticide residues: Zero tolerance for irrigation reuse\n  - Bacterial contamination: E. coli < 126 CFU/100mL for food crops\n\nSensor Technology:\n- Multi-parameter sondes: Measure pH, EC, DO, temperature simultaneously ($1,000-5,000)\n- Inline EC/pH sensors: Continuous monitoring in irrigation lines ($200-800)\n- Optical DO sensors: No membrane replacement, low maintenance ($500-1,500)\n- Spectrophotometric analyzers: Automated nutrient analysis ($5,000-20,000)\n- Portable test kits: Spot-check validation ($50-200)`,
        },
        {
          type: "video",
          caption: "Five tips for testing the chemical quality of irrigation water.",
          summary: "Five tips for testing the chemical quality of irrigation water. It covers what to test and why water quality matters for crops and equipment.",
          url: "https://www.youtube.com/watch?v=lkSiSmDwIqw",
        },
        {
          type: "paragraph",
          text: `AI for Water Quality Management\nTime-Series Anomaly Detection:\n- Monitor pH, EC, DO, temperature continuously\n- ML models learn normal patterns (daily/seasonal cycles)\n- Flag anomalies: Sudden pH drop (acid spill), EC spike (salt intrusion), DO crash (contamination)\n- Alert within minutes of contamination event\n\nWater Source Classification:\n- ML models classify water sources (well, river, reservoir, rainwater) by quality profile\n- Predict seasonal quality changes (spring runoff = high turbidity, summer = high algae)\n- Recommend treatment based on source quality and crop needs\n\nSalinity Management:\n- AI monitors soil EC to detect salt accumulation over time\n- Models predict salinity buildup from irrigation water quality and ET rates\n- Automated recommendations: Leaching fraction adjustments, drainage improvements\n- Long-term tracking: Salt balance over seasons and years\n\nFertigation Optimization:\n- AI-controlled fertigation injects nutrients based on:\n  - Real-time soil sensor data (N, P, K levels)\n  - Crop growth stage (different nutrient needs at different stages)\n  - Nutrient uptake models (how fast the crop is consuming nutrients)\n  - Water quality (existing nutrient content in irrigation water)\n- Benefits: 20-40% fertilizer savings, improved nutrient use efficiency\n- ROI: Fertilizer is 20-30% of crop production costs — 30% savings = significant impact\n\nWater Treatment Recommendations:\n- pH correction: Acid injection (sulfuric, phosphoric) or lime dosing\n- Salinity management: Blending with low-salt water, leaching fractions\n- Filtration: Sand filters, disk filters, screen filters based on contaminant type\n- UV treatment: For biological contamination in organic systems\n- Aeration: For low-DO water, iron/manganese removal`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Water quality can change rapidly — a single contamination event can damage an entire crop. Continuous monitoring with AI anomaly detection provides the earliest warning system. Budget at least one multi-parameter water quality sonde per water source — it's cheap insurance against catastrophic losses.",
        },
        {
          type: "code",
          text: `WATER QUALITY MONITORING REFERENCE
=====================================

Water Quality Parameters & Thresholds:
┌──────────────┬──────────┬──────────┬──────────────────┐\n│ Parameter    │ Optimal  │ Warning  │ Action Required   │\n├──────────────┼──────────┼──────────┼──────────────────┤\n│ pH           │ 6.0-6.5  │ 5.5-7.0  │ Acid/lime dosing  │\n│ EC (dS/m)    │ <0.5     │ 0.5-1.0  │ Leaching/blending │\n│ DO (mg/L)    │ >5       │ 3-5      │ Aeration needed   │\n│ Temperature  │ 15-25°C  │ 10-30°C  │ Thermal management│\n│ Nitrate(ppm) │ 5-30     │ 30-50    │ Reduce N injection│\n│ Phosphate    │ 0.5-3    │ 3-10     │ Reduce P injection│\n│ Turbidity    │ <5 NTU   │ 5-20     │ Filtration needed │\n│ E. coli      │ <126/100mL│ 126-1000│ UV treatment      │\n└──────────────┴──────────┴──────────┴──────────────────┘

Fertigation Savings Calculator:
  Annual fertilizer cost (100 acres corn):  $25,000
  AI fertigation savings (30%):             $7,500/year
  Yield improvement (5% better nutrition):  $11,250/year
  ────────────────────────────────────────────
  Total annual benefit:                     $18,750
  Fertigation system cost:                  $8,000-15,000
  Payback period:                           First year

Water Quality Sensor Budget:
  Multi-parameter sonde (per source):      $2,000-5,000
  Inline EC/pH sensors (per zone):         $200-800 each
  Portable test kit (validation):          $50-200
  Annual calibration/maintenance:          $500-1,000
  ────────────────────────────────────────────
  Total (3 zones + 1 source):             $4,000-10,000`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NMSU CR680 - Aquaponics Water Quality Parameters",
              url: "https://pubs.nmsu.edu/_circulars/CR680/",
              note: "DO, ammonia, pH monitoring as the basis for AI water-quality models.",
            },
            {
              label: "Cheng 2022 - Anomaly Detection for IoT Time Series in Agriculture",
              url: "https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2022.890563/full",
              note: "Stream-data anomaly methods applicable to water quality monitoring.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the optimal pH range for most agricultural crops?",
              options: ["10.0-12.0 (strongly alkaline)", "8.0-9.0 (alkaline)", "5.5-7.0 (slightly acidic to neutral)", "3.0-4.0 (acidic)"],
              answerIndex: 2,
            },
            {
              question: "How much fertilizer can AI-controlled fertigation save compared to calendar-based methods?",
              options: ["1-5%", "10-15%", "20-40% — significant cost savings and improved nutrient efficiency", "50-70%"],
              answerIndex: 2,
            },
            {
              question: "Why is continuous water quality monitoring important?",
              options: [
                "It's required by law in all regions",
                "Water quality can change rapidly — a single contamination event can damage an entire crop, making real-time monitoring essential",
                "It improves water taste",
                "Continuous monitoring is cheaper than periodic testing",
              ],
              answerIndex: 1,
            },
            {
              question: "What EC (salinity) level begins to pose risk for salt-sensitive crops?",
              options: [
                "5.0 dS/m — only salt-tolerant crops survive",
                "2.0 dS/m — high risk for most crops",
                "0.5 dS/m — mild risk for sensitive crops",
                "0.1 dS/m",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "System Integration & Water Conservation",
      objectives: [
        "Remember — list the components of an integrated smart irrigation system.",
        "Understand — explain how data flows from field to decision.",
        "Apply — design an integrated system with fail-safes.",
        "Create — draft a water conservation plan with measurable targets.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Complete Smart Irrigation System Architecture\nBringing together sensors, AI, and irrigation equipment into a unified system that automatically optimizes water application across an entire farm.\n\nSystem Architecture Components:\n1. Field Layer: Soil moisture sensors, weather stations, flow meters, pressure sensors\n2. Communication Layer: LoRaWAN gateways, cellular connections, edge processors\n3. Data Layer: Cloud platform (storage, processing, visualization)\n4. AI Layer: MPC engine, ML models, anomaly detection, optimization algorithms\n5. Control Layer: Irrigation controller, valve actuators, pump VFDs\n6. Feedback Layer: Application verification (catch cans, soil sensors), yield data\n\nThe Closed-Loop Advantage:\nTraditional irrigation: Schedule → Apply → Hope for the best\nSmart irrigation: Sense → Model → Predict → Optimize → Apply → Verify → Adjust\n\nThe feedback loop continuously improves:\n1. Sense: Soil moisture, weather, crop status\n2. Model: Predict water needs for next 7 days\n3. Optimize: Determine best irrigation schedule\n4. Apply: Execute irrigation via automated valves\n5. Verify: Confirm actual application matches prescription\n6. Adjust: Update model based on actual soil moisture response\n\nCloud Platform Options:\n- AWS IoT Core: Scalable, integrates with AWS AI services, $1-5/device/month\n- Google Cloud IoT: Strong ML integration, BigQuery analytics\n- Azure IoT Hub: Enterprise-grade, strong edge computing support\n- ThingsBoard: Open-source, self-hosted, free community edition\n- FarmBeats (Microsoft): Agriculture-specific IoT platform\n\nWater Budgeting Across a Farm:\n- Multi-field water allocation optimization\n- AI considers: Crop value, growth stage, soil conditions, water availability, water rights\n- Objective: Maximize farm-wide return per unit of water\n- Constraint: Total water withdrawal ≤ water rights allocation\n- Dynamic: Adjust allocation daily based on changing conditions\n\nDeficit Irrigation Strategies:\n- Regulated Deficit Irrigation (RDI): Reduce water during non-critical growth stages\n  - Full irrigation during critical periods (flowering, fruit development)\n  - Reduced water during vegetative growth or pre-harvest\n  - Saves 20-40% water with minimal yield impact in many fruit/nut crops\n- Partial Root-Zone Drying (PRD): Alternate wetting/drying between root zones\n  - One side of root system gets water, other side dries\n  - Triggers hormonal stress response that improves water use efficiency\n  - Saves 30-50% water in orchards and vineyards\n- Regulated deficit for wine grapes: Slight stress improves berry quality (tannin, flavor concentration)`,
        },
        {
          type: "video",
          caption: "NODE-BT irrigation controller with SC-PROBE soil moisture sensor — install, set up and program it.",
          summary: "A setup video for the NODE-BT irrigation controller with an SC-PROBE soil moisture sensor. It shows how to install, set up, and program the controller.",
          url: "https://www.youtube.com/watch?v=Z9Lyp6PdbcE",
        },
        {
          type: "paragraph",
          text: `Implementation Roadmap — Phased Approach\nPhase 1 (Months 1-3): Foundation\n- Install soil moisture sensors in 1-2 pilot fields\n- Set up weather station and edge data collection\n- Establish baseline irrigation and yield data\n- Cost: $5,000-15,000\n\nPhase 2 (Months 4-6): Data & Modeling\n- Collect full season of sensor + weather data\n- Build initial crop water balance model\n- Develop first MPC irrigation schedule\n- Compare AI recommendations vs actual practice\n- Cost: $3,000-8,000 (software, development)\n\nPhase 3 (Months 7-12): Automation\n- Connect AI system to irrigation controller\n- Implement automated valve control\n- Set up monitoring dashboard and alerts\n- Validate with catch can tests and soil verification\n- Cost: $5,000-20,000 (controller upgrades, integration)\n\nPhase 4 (Year 2+): Optimization & Scale\n- Expand to all fields\n- Add VRI prescriptions for variable fields\n- Implement fertigation optimization\n- Advanced features: deficit irrigation, water trading\n- Cost: $10,000-30,000 (expansion)\n\nGlobal Impact:\n- If smart irrigation adopted on 30% of irrigated farmland: saves 48 billion m³/year\n- That's enough water to supply 1.8 billion people with drinking water\n- Reduced energy use: 15-25% less pumping = lower carbon emissions\n- Reduced nutrient leaching: Better water management = less groundwater contamination\n- Food security: More crop per drop = feeding more people with same water`,
        },
        {
          type: "note",
          tone: "info",
          text: "The most successful smart irrigation implementations start small and prove ROI before scaling. Install sensors in your most variable field first, demonstrate water and energy savings in season one, then use that data to justify expansion to remaining fields. Technology-first approaches without proven value often fail to gain farmer adoption.",
        },
        {
          type: "code",
          text: `SMART IRRIGATION SYSTEM REFERENCE
=====================================

System Architecture:
  Sensors → LoRaWAN → Edge Gateway → Cloud Platform
                                         ↓
                                    AI Engine
                                    (MPC + ML)
                                         ↓
                              Irrigation Controller
                                    ↓        ↓
                              Valves    Pump VFDs
                                    ↓
                              Soil Sensors (verify)
                                    ↓
                              Dashboard + Alerts

Implementation Cost Breakdown (200-acre farm):
  Phase 1 — Foundation:
    Soil sensors (10 stations × 3 depths):  $12,000
    Weather station:                          $2,000
    LoRaWAN gateway:                            $500
    Edge processor:                             $200
    ────────────────────────────────────────────
    Phase 1 total:                           $14,700

  Phase 2 — Software & Modeling:
    Cloud platform (annual):                 $2,000
    MPC software license:                    $3,000
    Development/integration:                 $5,000
    ────────────────────────────────────────────
    Phase 2 total:                           $10,000

  Phase 3 — Automation:
    VRI controller upgrade:                 $15,000
    Valve actuators (20 zones):              $8,000
    Pump VFD:                                $3,000
    Installation:                            $4,000
    ────────────────────────────────────────────
    Phase 3 total:                          $30,000

  Total (3 phases):                        $54,700
  Annual operating cost:                   $5,000-8,000

Annual Benefits (200 acres corn):
  Water savings (25%):                     $3,000
  Energy savings (20%):                    $4,000
  Yield improvement (10%):                $30,000
  Fertilizer savings (25% fertigation):    $6,000
  ────────────────────────────────────────────
  Total annual benefit:                   $43,000
  Payback period:                          1.3 years

Deficit Irrigation Strategies:
  RDI (fruit/nuts):     Save 20-40% water, minimal yield impact
  PRD (vineyards):      Save 30-50% water, may improve quality
  Managed stress:       Save 15-25% water, 5-10% yield trade-off
  Full optimization:    Save 25-35% water, maintain full yield`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Moustafa 2026 - IoT smart irrigation (integration framework)",
              url: "https://www.sciencedirect.com/science/article/pii/S0378377426004968",
              note: "System architecture for integrating sensors, AI and valve control.",
            },
            {
              label: "OĞUZTÜRK 2025 - AI irrigation conservation outcomes",
              url: "https://www.sciencedirect.com/science/article/pii/S2772375525002151",
              note: "Water savings, yield improvement and sustainability metrics.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is Regulated Deficit Irrigation (RDI)?",
              options: [
                "Only irrigating during drought emergencies",
                "Irrigating at maximum capacity at all times",
                "Reducing water during non-critical growth periods while maintaining full irrigation during critical stages — saves 20-40% water",
                "Never irrigating and relying on rainfall",
              ],
              answerIndex: 2,
            },
            {
              question: "What enables closed-loop automation in smart irrigation?",
              options: [
                "Manual farmer input at every decision point",
                "Weather almanacs and historical averages",
                "Fixed timer schedules that never change",
                "The continuous feedback loop: sense → model → predict → optimize → apply → verify → adjust",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the recommended approach for implementing smart irrigation technology on a farm?",
              options: [
                "Start small with 1-2 pilot fields, prove ROI in season one, then scale based on demonstrated results",
                "Wait until the technology is perfect before implementing anything",
                "Hire a consultant to manage the entire system",
                "Buy everything at once and deploy across all fields immediately",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the potential global impact of widespread smart irrigation adoption?",
              options: [
                "Minor improvement — agriculture uses very little water",
                "If adopted on 30% of irrigated farmland: saves 48 billion m³/year — enough water for 1.8 billion people",
                "Smart irrigation only works in developed countries",
                "Global impact is negligible because each farm is different",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
