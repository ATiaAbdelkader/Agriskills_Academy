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
  tags: string[];
  modules: CourseModule[];
};

export const extraCourse46: ExtraCourse = {
  title: "Vertical Farming & Controlled Environment Agriculture",
  description: "Master indoor farming technology — grow crops in stacked layers with LED lighting, hydroponics, and climate control. Learn to design, build, and operate vertical farms for year-round production.",
  category: "Innovative & Specialty Farming",
  duration: "8 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 36,
  order: 46,
  instructor: "Dr. Aiden Park",
  instructorTitle: "Academy Instructor",
  tags: ["vertical farming", "hydroponics", "LED", "CEA", "indoor farming"],
  modules: [
    {
      title: "Vertical Farming Fundamentals",
      objectives: [
        "Remember — define vertical farming and controlled environment agriculture.",
        "Understand — explain why vertical farms control every growth input.",
        "Apply — compare vertical farming with greenhouse and field production.",
        "Evaluate — judge which crops justify vertical farming economics.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Vertical Farming?\nVertical farming grows crops in vertically stacked layers, typically indoors, using controlled environment agriculture (CEA) technology. It's the most space-efficient farming method available — and the fastest-growing segment of global agriculture.\n\nHistorical Context: The concept dates back to the 1915 dropping desk ideas of Gilbert Ellis Bailey, but modern vertical farming was popularized by Dr. Dickson Despommier's 2010 book 'The Vertical Farm'. The first commercial vertical farms opened in 2012-2015 (AeroFarms, Plenty), and by 2024 the industry has grown to over 2,000 operations worldwide.\n\nCore Components:\n1. Growing Structure: Racking/shelving systems (4-20 tiers high), each tier 30-50cm apart\n2. Lighting: LED grow lights — energy-efficient (2.5-3.5 µmol/J), spectrum-tunable, 50,000+ hour lifespan\n3. Growing System: Hydroponics (NFT, DWC, drip) or aeroponics — no soil needed\n4. Climate Control: HVAC for temperature (±1°C precision), dehumidification, CO2 enrichment\n5. Automation: Environmental sensors, fertigation systems, monitoring dashboards\n6. Growing Medium: Rockwool, coco coir, or foam plugs — inert substrates for seed germination\n\nQuantified Advantages vs Traditional Farming:\n- Yield: 100-390× higher per m² (lettuce: 30-50 kg/m²/month vs 2-3 kg/m²/4 months in field)\n- Water: 95% less (recirculating systems vs irrigation runoff)\n- Pesticides: Zero needed (sealed, controlled environment)\n- Growing cycles: 25-35 days for lettuce (vs 60-90 days in field)\n- Growing seasons: 365 days/year (vs 90-180 days depending on climate)\n- Location: Anywhere — cities, deserts, Arctic, underground bunkers\n- Food miles: Near-zero when located in urban centers\n\nMarket Growth:\n- Global market: $5.7B (2023) → projected $20B+ by 2030\n- CAGR: 25.5% (one of the fastest-growing agriculture sectors)\n- Major players: AeroFarms ($238M raised), Plenty ($941M raised), Bowery ($647M raised), AppHarvest\n- Investment drivers: Water scarcity, urbanization, climate change, food security",
        },
        {
          type: "paragraph",
          text: "Types of Vertical Farms\n\n1. Container Farms ($50,000-150,000)\n- Modified 40-foot shipping container, fully self-contained\n- Production: 50-100 kg/week (2,600-5,200 kg/year)\n- Growing area: 25-30 m² inside the container\n- Advantages: Plug-and-play, relocatable, no construction permits, start in weeks\n- Limitations: Limited volume, high energy per kg due to small scale\n- Best for: Restaurants, schools, R&D, remote locations, disaster relief\n- ROI timeline: 18-36 months\n\n2. Warehouse Farms ($500,000-5,000,000)\n- Converted industrial warehouses (500-5,000m²)\n- Multi-tier racking systems with commercial-grade equipment\n- Production: 500-5,000 kg/week\n- Advantages: Existing infrastructure, urban proximity, established utilities\n- Limitations: Building constraints, ceiling height limitations\n- Best for: Commercial supply to retailers and restaurants\n\n3. Purpose-Built Facilities ($5,000,000-50,000,000+)\n- Custom-designed buildings optimized for vertical farming\n- Purpose-built HVAC, power, water, and loading systems\n- Production: 10,000+ kg/week\n- Advantages: Maximum efficiency, lowest operating cost per kg\n- Limitations: Massive capital, long construction timeline\n- Best for: Large-scale commercial operations, publicly traded companies\n\n4. Modular Systems ($10,000-50,000 per module)\n- Stackable, expandable units that can be combined\n- Start with 1 module, add as revenue grows\n- Production: 10-50 kg/week per module\n- Advantages: Scalable investment, test-and-learn approach\n- Best for: Startups, distributed farming networks",
        },
        {
          type: "code",
          text: "Vertical Farm Type Comparison\n──────────────────────────────────────────────\nType           | Startup   | Output    | Cost/kg | Best For\n──────────────────────────────────────────────\nContainer      | $50-150K  | 50-100    | $8-15   | Restaurants, R&D\nWarehouse      | $500K-5M  | 500-5K    | $4-8    | Commercial supply\nPurpose-built  | $5M-50M+  | 10K+      | $2-5    | Large-scale retail\nModular        | $10-50K   | 10-50     | $10-20  | Startups, scaling\n──────────────────────────────────────────────\n\nYield Comparison (Lettuce):\n──────────────────────────────────────────────\nMethod         | Yield/m²   | Cycles/Yr | Annual kg/m²\n──────────────────────────────────────────────\nField farming  | 2-3 kg     | 2-3       | 4-9 kg\nGreenhouse     | 10-15 kg   | 4-6       | 40-90 kg\nVertical farm  | 30-50 kg   | 12-15     | 360-750 kg\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Start small, prove the model, then scale. The most successful vertical farm operators began with a single container or small room, perfected their growing protocols, established market relationships, and only then invested in larger facilities. Premature scaling is the #1 cause of vertical farm bankruptcy.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=suYcri3FzcI",
          caption: "Vertical farming 2024 — three different types of vertical farms explained.",
          summary: "An explainer on three types of vertical farms. It shows how each type is built and what crops it suits.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Virginia Tech SPES-818 - What are Indoor Vertical Farms?",
              url: "https://pubs.ext.vt.edu/SPES/spes-818-what-are-indoor-vertical-farms.html",
              note: "Defines CEA and stacked indoor production and explains why crops are grown this way.",
            },
            {
              label: "Cornell - Controlled Environment Agriculture",
              url: "https://cea.cals.cornell.edu/",
              note: "Leading CEA research program covering vertical farms, plant factories and their systems.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much more yield can vertical farming produce per m² compared to field farming?",
              options: [
                "1,000× more",
                "2-5× more",
                "10-20× more",
                "100-390× more",
              ],
              answerIndex: 3,
            },
            {
              question: "What percentage of water does vertical farming save compared to traditional agriculture?",
              options: [
                "95%+",
                "70-80%",
                "50-60%",
                "30-40%",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the projected global vertical farming market by 2030?",
              options: [
                "$2 billion",
                "$5 billion",
                "$20 billion+",
                "$100 billion+",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the most common reason vertical farms go bankrupt?",
              options: [
                "Premature scaling before proving the business model",
                "Too many competitors",
                "Plants don't grow indoors",
                "Poor plant quality",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "LED Lighting & Energy",
      objectives: [
        "Remember — explain the light metrics PPFD, DLI, and spectrum.",
        "Understand — explain why lighting dominates vertical farm energy cost.",
        "Apply — size a lighting schedule to deliver a crop’s daily light target.",
        "Analyze — compute the energy cost per kilogram for a crop.",
      ],
      content: [
        {
          type: "paragraph",
          text: "LED Lighting for Vertical Farming\nLEDs are the foundation of vertical farming — they replace the sun and determine plant growth, quality, and energy costs. Modern horticultural LEDs have revolutionized the industry.\n\nSpectrum Science:\n- Red (620-660nm): Drives photosynthesis most efficiently, promotes flowering and fruiting\n- Blue (440-470nm): Promotes compact vegetative growth, stomatal opening, chlorophyll production\n- Far-red (720-740nm): Promotes stem elongation, triggers flowering (phytochrome response)\n- Green (500-560nm): Penetrates deeper into canopy layers, aids photosynthesis in shaded leaves\n- UV (280-400nm): Enhances secondary metabolite production (flavor, color, medicinal compounds)\n\nLight Intensity (PPFD — Photosynthetic Photon Flux Density):\n- Microgreens: 100-200 µmol/m²/s\n- Leafy greens: 150-250 µmol/m²/s\n- Herbs (basil, mint): 200-300 µmol/m²/s\n- Strawberries: 300-500 µmol/m²/s\n- Tomatoes/peppers: 400-600 µmol/m²/s\n\nPhotoperiod (Hours of Light per Day):\n- Microgreens: 16-18 hours/day\n- Leafy greens: 16-18 hours/day\n- Herbs: 14-16 hours/day\n- Fruiting crops: 12-14 hours/day (short-day plants need <12h to flower)\n\nDaily Light Integral (DLI — Total Light per Day):\n- Leafy greens: 12-17 mol/m²/day\n- Herbs: 12-20 mol/m²/day\n- Strawberries: 15-25 mol/m²/day\n- Tomatoes: 20-30 mol/m²/day\n\nLED Efficiency (2024 technology):\n- Best horticultural LEDs: 3.0-3.5 µmol/J (joules per photon)\n- Older LEDs: 1.5-2.5 µmol/J\n- HPS (high-pressure sodium, legacy): 1.0-1.8 µmol/J\n- LED lifespan: 50,000-100,000 hours (6-12 years at 16hr/day)",
        },
        {
          type: "paragraph",
          text: "Energy Management\nEnergy is 60-70% of operating costs in vertical farming — controlling it is the difference between profit and loss.\n\nEnergy Breakdown:\n- LED lighting: 60-70% of total electricity\n- HVAC (cooling, heating, dehumidification): 20-25%\n- Water pumps and fertigation: 5-10%\n- Automation, sensors, other: 5%\n\nTarget Electricity Price for Commercial Viability:\n- <$0.06/kWh: Highly profitable\n- $0.06-0.10/kWh: Profitable with good management\n- $0.10-0.15/kWh: Marginal — must optimize everything\n- >$0.15/kWh: Typically unprofitable without premium crops\n\nEnergy Reduction Strategies:\n1. High-efficiency LEDs: 3.0+ µmol/J (reduces lighting energy 30-40% vs older LEDs)\n2. Light recipe optimization: Right spectrum for each growth stage (less wasted photons)\n3. Dimming and scheduling: Reduce intensity during peak electricity pricing hours\n4. Heat recovery: LED waste heat → warm the building in winter (LEDs convert 60-70% of energy to heat)\n5. Solar PV integration: 5-10 kW per 100m² offsets 15-30% of lighting energy\n6. Battery storage: Store cheap off-peak electricity for peak-hour use\n7. Insulation: R-20+ walls reduce HVAC load by 40-60%\n\nROI on Energy Investments:\n- LED upgrade to 3.0+ µmol/J: 12-18 month payback\n- Solar panels: 3-5 year payback\n- Heat recovery system: 2-3 year payback\n- Building insulation upgrade: 2-4 year payback",
        },
        {
          type: "code",
          text: "Light Recipe Calculator\n─────────────────────────────────────────────\nCrop: Lettuce (Butterhead)\nTarget PPFD: 200 µmol/m²/s\nPhotoperiod: 16 hours/day\n\nDLI = PPFD × Photoperiod × 3,600 / 1,000,000\nDLI = 200 × 16 × 3,600 / 1,000,000\nDLI = 11.5 mol/m²/day ✓ (target: 12-17)\n\nEnergy per m²:\n  LED wattage needed: 200 µmol/s ÷ 3.0 µmol/J = 66.7W/m²\n  Daily consumption: 66.7W × 16hr = 1,067 Wh/m²/day\n  Monthly: 32 kWh/m²\n  Cost (@ $0.08/kWh): $2.56/m²/month\n\nFor 1,000m² farm:\n  Monthly lighting energy: 32,000 kWh\n  Monthly lighting cost: $2,560\n  Annual lighting cost: $30,720\n─────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The single best investment in a vertical farm is upgrading to the latest 3.0+ µmol/J LEDs. The efficiency jump from 2.0 to 3.0 µmol/J cuts lighting energy costs by 33% — on a 1,000m² farm, that's $10,000+ saved per year with a 12-18 month payback.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=1ldRnl647uU",
          caption: "Choosing LED grow lights for tomatoes, lettuce and herbs.",
          summary: "A guide to choosing LED grow lights for tomatoes, lettuce, and herbs. It explains what to look for in light spectrum and intensity.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU Floriculture - Daily Light Integral defined",
              url: "https://www.canr.msu.edu/resources/daily_light_integral_defined",
              note: "The DLI concept that turns LED fixtures into a lighting recipe per crop.",
            },
            {
              label: "MSU Floriculture - Increasing the DLI",
              url: "https://www.canr.msu.edu/resources/increasing-dli",
              note: "Fixture placement, intensity and photoperiod levers - and their energy cost.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of operating costs does energy represent in vertical farming?",
              options: [
                "90%+",
                "60-70%",
                "30-40%",
                "10-20%",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the target electricity price for a vertical farm to be commercially viable?",
              options: [
                "Below $0.06/kWh is highly profitable",
                "Below $0.30/kWh",
                "Price doesn't matter",
                "Above $0.20/kWh",
              ],
              answerIndex: 0,
            },
            {
              question: "How much more efficient are modern horticultural LEDs compared to older models?",
              options: [
                "10% more efficient",
                "30-40% more efficient (3.0 vs 2.0 µmol/J)",
                "No difference",
                "50% less efficient",
              ],
              answerIndex: 1,
            },
            {
              question: "What DLI (Daily Light Integral) is needed for lettuce production?",
              options: [
                "5-8 mol/m²/day",
                "12-17 mol/m²/day",
                "20-30 mol/m²/day",
                "40-50 mol/m²/day",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Hydroponic Systems for Vertical Farms",
      objectives: [
        "Remember — list the hydroponic systems used in vertical farms.",
        "Understand — explain how system choice interacts with crop and automation.",
        "Apply — select a system for a crop’s root, water, and support needs.",
        "Evaluate — judge system reliability and its failure risks.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Hydroponic Growing Systems\nVertical farms use soilless growing methods — water and dissolved nutrients are delivered directly to plant roots, eliminating the variability and mess of soil.\n\n1. Nutrient Film Technique (NFT) — Most Common for Lettuce/Herbs\n- Thin film (1-3mm) of nutrient solution continuously flows through sloped channels\n- Plant roots sit in the flowing film, receiving nutrients and oxygen\n- Channel dimensions: 10cm wide × 5cm deep, sloped at 1-2% grade\n- Flow rate: 1-2 liters/minute per channel\n- Advantages: Lightweight (can stack many tiers), easy to clean, good oxygenation\n- Limitations: Pump failure = plant death within hours; not for large fruiting crops\n- Plant density: 25-35 plants/m²\n\n2. Deep Water Culture (DWC) — Reliable and Forgiving\n- Plants float on polystyrene or HDPE rafts over 20-30cm deep nutrient solution\n- Roots fully submerged; air stones provide continuous oxygenation\n- Advantages: Simple, reliable, large water buffer (forgiving of short outages)\n- Limitations: Heavy (limited tiers), large water volume, slower root oxygenation\n- Plant density: 25-35 plants/m²\n- Best for: Lettuce, watercress, bok choy, herbs\n\n3. Drip Systems — Best for Fruiting Crops\n- Nutrient solution dripped onto each plant's growing medium via individual emitters\n- Precise delivery, minimal waste, works with rockwool or coco coir\n- Flow rate: 1-3 liters/hour per plant\n- Advantages: Versatile, works for tomatoes/peppers/cucumbers, precise control\n- Limitations: More complex setup, emitters can clog\n- Best for: Tomatoes, peppers, cucumbers, strawberries\n\n4. Aeroponics — Highest Technology, Highest Performance\n- Roots suspended in air, misted with fine nutrient droplets (50-100 micron)\n- 95% less water than soil farming, 40% less than NFT\n- Highest oxygen exposure → fastest growth rates\n- Mist cycle: 5 seconds on, 3-5 minutes off\n- Advantages: Fastest growth, best water efficiency, easiest root inspection\n- Limitations: Most expensive, most complex, misters can clog, no buffer if power fails\n- Best for: High-value crops, R&D, lettuces at premium markets",
        },
        {
          type: "paragraph",
          text: "Nutrient Management\nHydroponic Nutrient Solution — The 13 Essential Elements:\n\nMacronutrients (needed in large amounts):\n- Nitrogen (N): 150-250 ppm — leaf growth, green color\n- Phosphorus (P): 30-60 ppm — root development, flowering\n- Potassium (K): 150-300 ppm — fruit quality, disease resistance\n- Calcium (Ca): 150-250 ppm — cell walls, tip burn prevention\n- Magnesium (Mg): 40-80 ppm — chlorophyll production\n- Sulfur (S): 50-100 ppm — protein synthesis\n\nMicronutrients (needed in trace amounts):\n- Iron (Fe): 2-5 ppm — chlorophyll (most common deficiency)\n- Manganese (Mn): 0.5-2 ppm\n- Zinc (Zn): 0.3-1 ppm\n- Copper (Cu): 0.05-0.1 ppm\n- Boron (B): 0.3-1 ppm\n- Molybdenum (Mo): 0.05-0.1 ppm\n- Chlorine (Cl): 0.5-1 ppm\n\npH Management:\n- Optimal range: 5.5-6.5 (hydroponic sweet spot)\n- Below 5.5: Iron and manganese become toxic, calcium/magnesium lockout\n- Above 6.5: Iron, manganese, zinc, copper become unavailable\n- Monitor: Daily (manual) or continuously (automated sensors)\n- Adjust: Phosphoric acid to lower pH, potassium hydroxide to raise pH\n\nEC (Electrical Conductivity — Nutrient Strength):\n- Measures total dissolved salts in solution\n- Microgreens: 0.8-1.2 mS/cm\n- Leafy greens: 1.0-1.6 mS/cm\n- Herbs: 1.2-1.8 mS/cm\n- Tomatoes/peppers: 2.0-5.0 mS/cm\n- Monitor daily; adjust by adding water (lower EC) or nutrients (higher EC)\n\nWater Quality Requirements:\n- Source: Reverse osmosis (RO) preferred — starting pure\n- Feed water EC: <0.3 mS/cm (if higher, nutrients from source water interfere with recipes)\n- Chlorine: <0.5 ppm (dechlorinate with UV or carbon filter)\n- Temperature: 18-22°C (optimal root zone temperature)",
        },
        {
          type: "code",
          text: "Hydroponic System Comparison\n──────────────────────────────────────────────\nSystem     | Plants/m² | Water Use | Complexity | Best Crops\n──────────────────────────────────────────────\nNFT        | 25-35     | Low       | Medium     | Lettuce, herbs\nDWC        | 25-35     | Medium    | Low        | Lettuce, greens\nDrip       | 15-25     | Low-Med   | Medium     | Tomatoes, peppers\nAeroponics | 30-40     | Very Low  | High       | High-value crops\n──────────────────────────────────────────────\n\nNutrient Solution Recipe (Leafy Greens):\n──────────────────────────────────────────────\nElement   | Target    | Source Salt\n──────────────────────────────────────────────\nN (NO3-)  | 200 ppm   | Calcium nitrate\nN (NH4+)  | 10 ppm    | Calcium nitrate\nP         | 40 ppm    | Monopotassium phosphate\nK         | 200 ppm   | Potassium sulfate + KNO3\nCa        | 200 ppm   | Calcium nitrate\nMg        | 50 ppm    | Magnesium sulfate (Epsom)\nFe        | 3 ppm     | Fe-DTPA chelate\n──────────────────────────────────────────────\n\npH-EC Adjustment Protocol:\n  pH < 5.5: Add KOH (0.5ml/L at a time), retest in 30 min\n  pH > 6.5: Add H3PO4 (0.3ml/L at a time), retest in 30 min\n  EC too high: Add RO water until target EC reached\n  EC too low: Add concentrated nutrient stock A+B until target",
        },
        {
          type: "note",
          text: "Tip burn in lettuce is caused by calcium deficiency at the leaf margin — but it's not a lack of calcium in the water. It's caused by insufficient transpiration (low airflow, high humidity) preventing calcium from reaching the fastest-growing tissue. Fix: Increase airflow, reduce humidity below 70%, ensure adequate calcium (200+ ppm).",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ROWdKKMeJ1I",
          caption: "How to build a vertical hydroponic grow tower.",
          summary: "A build guide for a vertical hydroponic grow tower using PVC pipe. It shows the parts and steps to assemble the tower.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Virginia Tech SPES-464 - Deep Water Culture",
              url: "https://pubs.ext.vt.edu/SPES/spes-464/spes-464.html",
              note: "DWC build and operation - the raft system most vertical farms are built on.",
            },
            {
              label: "USDA NAL - Hydroponics",
              url: "https://www.nal.usda.gov/farms-and-agricultural-production-systems/hydroponics",
              note: "Overview of hydroponic system types and their nutrient-management demands.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the optimal pH range for hydroponic nutrient solutions?",
              options: [
                "8.0-9.0",
                "7.0-7.5",
                "5.5-6.5",
                "4.0-5.0",
              ],
              answerIndex: 2,
            },
            {
              question: "Which hydroponic system uses the least water?",
              options: [
                "DWC",
                "Drip",
                "Aeroponics — 95% less than soil farming",
                "NFT",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the primary cause of tip burn in lettuce?",
              options: [
                "pH too low",
                "Light intensity too high",
                "Too much nitrogen",
                "Insufficient calcium transport due to low airflow and high humidity",
              ],
              answerIndex: 3,
            },
            {
              question: "What EC (electrical conductivity) range is typical for leafy greens?",
              options: [
                "0.2-0.5 mS/cm",
                "1.0-1.6 mS/cm",
                "3.0-5.0 mS/cm",
                "8.0-10.0 mS/cm",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Climate Control & Automation",
      objectives: [
        "Remember — list the climate variables controlled in a vertical farm.",
        "Understand — explain how temperature, humidity, and CO2 interact with lighting.",
        "Apply — set climate setpoints for a crop stage.",
        "Analyze — diagnose environmental drift from crop symptoms.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Climate Control Systems\nIn a sealed vertical farm, the climate must be engineered from scratch — there's no weather, no breeze, no natural light. Every degree, every percent of humidity, and every ppm of CO2 is your decision.\n\nTemperature Control:\n- Leafy greens: 18-22°C (day) / 15-18°C (night) — 3-4°C DIF promotes compact growth\n- Herbs (basil): 22-28°C (day) / 18-22°C (night) — basil is tropical, heat-loving\n- Strawberries: 18-24°C (day) / 12-16°C (night) — cool nights promote flowering\n- Tomatoes/peppers: 22-28°C (day) / 16-20°C (night)\n- HVAC sizing: 1 kW cooling per 10-15m² of lit growing area\n- LEDs produce 60-70% of input energy as heat — must be actively removed\n\nHumidity Control:\n- Target: 55-75% RH (relative humidity)\n- Too high (>80%): Botrytis (grey mold), powdery mildew, reduced transpiration, calcium deficiency\n- Too low (<50%): Wilting, stomatal closure, reduced growth, tip burn\n- Dehumidifiers: Essential — plants transpire 1-3 liters/m²/day, adding moisture to sealed air\n- Humidifiers: Ultrasonic or evaporative for dry climates or startup phase\n- VPD (Vapor Pressure Deficit): The most precise humidity metric — target 0.8-1.2 kPa for most crops\n\nCO2 Enrichment:\n- Ambient outdoor: ~420 ppm (2024)\n- Optimal for growth: 800-1,200 ppm (2-3× ambient)\n- Increases photosynthesis rate 20-30% and accelerates growth\n- Source: Compressed CO2 tanks, combustion exhaust (filtered), or CO2 generators\n- Monitor with NDIR CO2 sensors\n- Must be coordinated with ventilation — enriched CO2 escapes with fresh air\n\nAirflow:\n- Horizontal airflow (HAF) fans: 0.5-1.0 m/s across canopy\n- Prevents microclimates (hot spots, humidity pockets)\n- Strengthens stems (mechanical stimulation)\n- Prevents mold by keeping leaf surfaces dry\n- Air changes: 1-2 full volume changes per minute in growing rooms",
        },
        {
          type: "paragraph",
          text: "Automation & Monitoring\n\nEssential Sensors:\n- Air temperature and humidity (per-room, per-tier)\n- Nutrient solution pH and EC (continuous monitoring)\n- Water temperature (root zone)\n- Dissolved oxygen in nutrient solution (>6 mg/L)\n- CO2 levels (per-room)\n- Light intensity (PAR/PPFD meter per tier)\n- Water flow rate and reservoir level\n- Power consumption (per circuit)\n\nAutomation Tiers:\n\nTier 1: Basic ($500-2,000)\n- Timer-based lighting (on/off schedule)\n- Manual pH/EC testing and adjustment\n- Basic temperature/humidity controller for HVAC\n- Manual fertigation\n\nTier 2: Intermediate ($5,000-20,000)\n- Automated pH/EC dosing with sensors\n- Environmental controllers (Argus, Priva, or Autogrow)\n- Automated fertigation with recipe management\n- Remote monitoring via phone app\n- Data logging and basic analytics\n\nTier 3: Advanced ($50,000-200,000+)\n- Full climate computer (Priva, Ridder, orcustom PLC)\n- AI-driven light and nutrient optimization\n- Automated seeding, transplanting, and harvesting\n- Predictive analytics for yield forecasting\n- Integration with ERP and supply chain systems\n\nSoftware Platforms:\n- Farm management: CropKing, Autogrow, Manna Brewing\n- Data analytics: Custom dashboards (Grafana, Power BI)\n- Integration: MQTT protocol connecting all sensors to central database\n- Remote: Cloud-based access from any device",
        },
        {
          type: "code",
          text: "Climate Control Settings by Crop\n──────────────────────────────────────────────\nCrop      | Day Temp | Night Temp | RH%  | CO2 ppm | VPD kPa\n──────────────────────────────────────────────\nLettuce   | 18-22°C  | 15-18°C   | 60-70| 800-1000| 0.8-1.0\nBasil     | 22-28°C  | 18-22°C   | 60-70| 800-1200| 0.8-1.2\nStrawberry| 18-24°C  | 12-16°C   | 65-75| 800-1000| 0.8-1.0\nTomato    | 22-28°C  | 16-20°C   | 60-70| 800-1200| 1.0-1.4\nPepper    | 22-28°C  | 16-20°C   | 60-70| 800-1200| 1.0-1.4\n──────────────────────────────────────────────\n\nAutomation Cost vs Efficiency:\n──────────────────────────────────────────────\nTier | Investment  | Labor Saved | Yield Increase\n──────────────────────────────────────────────\n1    | $500-2K     | 10-20%      | 5-10%\n2    | $5K-20K     | 30-50%      | 15-25%\n3    | $50K-200K+  | 60-80%      | 25-40%\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "VPD (Vapor Pressure Deficit) is the most reliable metric for plant transpiration — it measures the difference between the moisture in the air and how much moisture the air can hold. A VPD of 0.8-1.2 kPa ensures optimal nutrient uptake, calcium transport, and growth. Most beginners focus on temperature and humidity separately, but VPD combines both into one actionable number.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=V0U3kIfurXc",
          caption: "Smart greenhouse technology — how automation is transforming agriculture.",
          summary: "A video on smart greenhouse technology and automation. It shows how sensors and controls manage the growing environment.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU Floriculture - Greenhouse Temperature Management",
              url: "https://www.canr.msu.edu/floriculture/resources/greenhouse-temperature",
              note: "Temperature as the master control of crop timing and energy use in covered production.",
            },
            {
              label: "UAF - Controlling the Greenhouse Environment",
              url: "https://www.uaf.edu/ces/publications/database/gardening/controlling-greenhouse-environment.php",
              note: "How controllers sense conditions and actuate vents, heat and mist automatically.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the optimal CO2 concentration for accelerated plant growth in vertical farms?",
              options: [
                "800-1,200 ppm (2-3× ambient)",
                "2,000-3,000 ppm",
                "5,000+ ppm",
                "200-400 ppm",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is VPD (Vapor Pressure Deficit) more useful than humidity alone?",
              options: [
                "It's easier to measure",
                "It combines temperature and humidity into one metric that predicts transpiration rate",
                "It measures CO2 instead",
                "It's just a marketing term",
              ],
              answerIndex: 1,
            },
            {
              question: "What percentage of LED energy is released as heat that must be removed?",
              options: [
                "95-100%",
                "60-70%",
                "30-40%",
                "10-20%",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary purpose of horizontal airflow fans in vertical farms?",
              options: [
                "To circulate CO2 only",
                "To cool the LEDs",
                "To prevent microclimates, strengthen stems, and keep leaf surfaces dry",
                "To pollinate the plants",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Crop Selection & Production Planning",
      objectives: [
        "Remember — list the criteria for choosing vertical farm crops.",
        "Understand — explain how crop cycle length drives throughput.",
        "Apply — plan a crop schedule to maximise annual harvests per square metre.",
        "Create — build a production plan across several crop varieties.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Best Crops for Vertical Farming\n\nTier 1: Proven Profitability (Start Here)\n\n1. Lettuce (all varieties — butterhead, romaine, oak leaf)\n- Harvest: 25-35 days from transplant\n- Yield: 30-50 kg/m²/month\n- Farm gate price: $4-8/kg\n- Revenue: $120-400/m²/month\n- Advantages: Highest volume, established markets, short cycle\n- Best for: Container farms, warehouse farms\n\n2. Herbs (basil, cilantro, mint, parsley, dill)\n- Harvest: 21-30 days from transplant\n- Yield: 10-20 kg/m²/month\n- Price: $15-30/kg (highest value per kg in vertical farming)\n- Revenue: $150-600/m²/month\n- Advantages: Highest margin, restaurant demand, aromatic appeal\n- Best for: All scales, especially container farms\n\n3. Microgreens (radish, sunflower, pea shoots, broccoli, cilantro)\n- Harvest: 7-14 days from seeding\n- Yield: 3-5 kg/m²/cycle (3-4 cycles/month)\n- Price: $30-100/kg (premium product)\n- Revenue: $90-500/m²/month\n- Advantages: Fastest ROI, minimal space, highest price per kg\n- Best for: Home growers, small commercial, restaurants\n\nTier 2: Growing Markets (Established Operations)\n\n4. Strawberries (everbearing varieties)\n- Harvest: 60-90 days to first fruit, then continuous\n- Yield: 5-10 kg/m²/month\n- Price: $8-15/kg\n- Revenue: $40-150/m²/month\n- Advantages: High consumer demand, year-round premium pricing\n\n5. Baby leaf greens (spinach, arugula, mizuna, mustard)\n- Harvest: 21-28 days from seeding\n- Yield: 15-25 kg/m²/month\n- Price: $8-15/kg\n- Revenue: $120-375/m²/month\n\nTier 3: Experimental/High-Value\n\n6. Tomatoes (compact cherry/cocktail varieties)\n7. Edible flowers (nasturtium, viola, marigold — $50-200/kg)\n8. Saffron ($5,000-10,000/kg — highest value crop per kg)\n9. CBD/hemp (where legal — $10-30/g for premium flower)\n10. Specialty mushrooms (lion's mane, reishi — growing on spent substrate)",
        },
        {
          type: "paragraph",
          text: "Production Planning\n\nContinuous Planting Strategy:\n- Seed new trays daily or every 2-3 days\n- Transplant on a rolling schedule\n- Harvest daily or 2-3× per week\n- This 'pipeline' approach ensures consistent supply and revenue\n\nGrowth Cycle Timeline (Lettuce):\n- Day 1-5: Germination in propagation area (high humidity, dim light)\n- Day 6-10: Seedling development (increase light, reduce humidity)\n- Day 11-14: Transplant to growing system (NFT or DWC)\n- Day 15-28: Main growth phase (full light, full nutrients)\n- Day 29-35: Harvest (cut and pack within 2 hours for freshness)\n- Day 36: Clean and sanitize tray, start new cycle\n\nSpace Utilization (Typical Warehouse):\n- Growing area: 55-65% of total floor space\n- Propagation/nursery: 10-15%\n- Post-harvest (washing, packing, cold storage): 10-15%\n- Walkways and access: 10-15%\n- Equipment room (HVAC, water treatment): 5-10%\n\nAnnual Production Targets (1,000m² growing area):\n- Lettuce: 360,000 heads/year (30 heads/m²/month × 12 months)\n  Revenue at $1/head: $360,000/year\n- Herbs: 120,000 bunches/year (10 bunches/m²/month × 12 months)\n  Revenue at $3/bunch: $360,000/year\n- Microgreens: 200,000 trays/year (17 trays/m²/month × 12 months)\n  Revenue at $8/tray: $1,600,000/year\n\nKey Performance Metrics (KPIs) to Track:\n- grams/m²/day (biomass growth rate)\n- grams per kWh (energy efficiency)\n- Cost per head/bunch (production cost)\n- Days to harvest (cycle time)\n- Survival rate (target: >95%)\n- Labor hours per kg produced\n- Revenue per m² per month",
        },
        {
          type: "code",
          text: "Crop Revenue Comparison (per m²/year)\n──────────────────────────────────────────────\nCrop        | Yield/m²/yr | Price/kg | Revenue/m²\n──────────────────────────────────────────────\nLettuce     | 360-600 kg  | $5/kg    | $1,800-3,000\nHerbs       | 120-240 kg  | $20/kg   | $2,400-4,800\nMicrogreens | 100-200 kg  | $50/kg   | $5,000-10,000\nBaby leaf   | 180-300 kg  | $10/kg   | $1,800-3,000\nStrawberry  | 60-120 kg   | $12/kg   | $720-1,440\n──────────────────────────────────────────────\n\nProduction Pipeline (Daily Seeding, 1,000m²):\n──────────────────────────────────────────────\nDay     | Action              | Quantity\n──────────────────────────────────────────────\nDaily   | Seed 50 new trays   | 50 trays\nEvery 14d| Transplant to NFT  | 50 trays → 1,750 plants\nEvery 35d| Harvest lettuce    | 50 trays → 1,500 heads\nDaily   | Pack and ship       | 40-50 heads/day\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Microgreens offer the highest revenue per m² ($5,000-10,000/year) with the fastest turnaround (7-14 days). Many successful vertical farms start with microgreens to generate cash flow, then add lettuce and herbs as they scale. This 'microgreens-first' strategy can achieve break-even within 3-6 months.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=lqoYH9YKpik",
          caption: "Top hydroponic vegetables to grow for optimal growth.",
          summary: "A video on the top vegetables to grow in hydroponics. It shows which crops grow well and how to keep them healthy.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA ERS EIB-264 - Trends in Controlled Environment Agriculture",
              url: "https://www.ers.usda.gov/sites/default/files/_laserfiche/publications/108221/EIB-264.pdf?v=46165",
              note: "Crop categories, production data and industry trends to anchor your crop plan.",
            },
            {
              label: "Vatistas 2022 - Controlled-Environment Horticulture review (open access)",
              url: "https://www.mdpi.com/2073-4433/13/8/1258",
              note: "Evidence on which leafy greens and herbs perform in CEA systems and why.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which crop type generates the highest revenue per m² in vertical farming?",
              options: [
                "Lettuce ($1,800-3,000/m²/year)",
                "Herbs ($2,400-4,800/m²/year)",
                "Microgreens ($5,000-10,000/m²/year)",
                "Strawberries ($720-1,440/m²/year)",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the typical harvest cycle for lettuce in a vertical farm?",
              options: [
                "120+ days",
                "60-90 days",
                "25-35 days",
                "7-14 days",
              ],
              answerIndex: 2,
            },
            {
              question: "What percentage of total floor space should be dedicated to growing area?",
              options: [
                "30-40%",
                "55-65%",
                "80-90%",
                "100%",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the recommended 'microgreens-first' strategy for new vertical farms?",
              options: [
                "Skip microgreens entirely",
                "Microgreens are too difficult for beginners",
                "Grow only microgreens forever",
                "Start with microgreens for fast cash flow, then add lettuce and herbs as you scale",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Business & Economics of Vertical Farming",
      objectives: [
        "Remember — list the capital and operating costs of a vertical farm.",
        "Understand — explain why utilisation and yield per square metre decide survival.",
        "Apply — build a simple financial model with yield, price, and energy.",
        "Evaluate — judge when a vertical farm can compete with field supply.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Financial Modeling\nVertical farming requires significant upfront investment but can generate strong returns when properly managed.\n\nStartup Costs by Scale:\n- Container farm: $50,000-150,000 (simplest entry point)\n- Small warehouse (500m²): $500,000-2,000,000\n- Large facility (5,000m²): $5,000,000-20,000,000\n- Purpose-built (10,000m²+): $20,000,000-50,000,000+\n\nOperating Costs per m²/year:\n- Energy (lighting + HVAC): $200-400\n- Labor: $300-600 (reduced with automation)\n- Seeds, substrates, propagation supplies: $50-100\n- Nutrients and water treatment: $30-60\n- Packaging materials: $50-100\n- Rent/lease: $100-300 (highly location-dependent)\n- Maintenance and repairs: $50-100\n- Insurance, compliance, misc: $30-60\n- Total operating: $800-1,700/m²/year\n\nRevenue per m²/year (Crop Dependent):\n- Lettuce: $1,800-3,000\n- Herbs: $2,400-4,800\n- Microgreens: $5,000-10,000\n- Baby leaf greens: $1,800-3,000\n- Mixed crops: $3,000-6,000\n\nProfitability Analysis:\n- Gross margin: 40-65% (crop and scale dependent)\n- Net margin: 15-30% (once optimized)\n- Break-even: 18-36 months (container); 24-48 months (warehouse)\n- ROI: 20-40% annually (mature operations)\n- Payback period: 3-5 years\n\nKey Success Factors:\n1. Location: Near customers (reduces delivery costs), cheap electricity (<$0.10/kWh)\n2. Crop selection: High-value crops (herbs, microgreens) maximize revenue per m²\n3. Energy efficiency: Latest LEDs, HVAC optimization, insulation\n4. Automation: Reduce labor (the #2 operating cost)\n5. Market access: Pre-sell before growing — restaurant contracts, CSA subscriptions\n6. Management: Data-driven decisions, continuous improvement",
        },
        {
          type: "paragraph",
          text: "Scaling & Market Strategy\n\nMarket Channels (Ranked by Margin):\n1. Direct-to-consumer (farmers markets, CSA): 60-80% margin, highest price\n2. Restaurants and chefs: 50-70% margin, consistent bulk orders\n3. Specialty grocers/co-ops: 40-60% margin, branded retail presence\n4. Supermarket chains: 30-50% margin, highest volume, strict requirements\n5. Food service (hospitals, corporate cafeterias): 30-50% margin, government contracts\n\nPartnership Opportunities:\n- Grocery chains: Long-term supply agreements (AeroFarms → Walmart)\n- Restaurant groups: Exclusive supplier contracts with guaranteed volume\n- Real estate developers: On-site vertical farms in residential/commercial buildings\n- Tech companies: Sustainability partnerships (Google, Microsoft campus farms)\n- Government: Urban agriculture grants, food security programs\n- Universities: Research partnerships, student employment\n\nScaling Strategy:\n1. Prove concept: Single container or small room → demonstrate viability\n2. Optimize: Dial in production, reduce costs, establish market relationships\n3. Replicate: Multiple containers or expanded facility\n4. Diversify: Add crop types, value-added products, educational tours\n5. Franchise/License: Enable other locations using your proven model\n\nRisks & Mitigation:\n- Energy cost spikes → Solar panels, battery storage, efficiency upgrades\n- Equipment failure → Redundant systems, maintenance schedules, spare parts\n- Market saturation → Differentiation (organic, ultra-local, unique varieties)\n- Regulatory issues → Proactive compliance, industry association membership\n- Labor shortages → Increased automation, competitive wages, training programs",
        },
        {
          type: "code",
          text: "Vertical Farm Business Model (500m² Warehouse)\n───────────────────────────────────────────\nStartup Investment:\n  Racking & structure:       $80,000\n  LED lighting (500m²):     $100,000\n  Hydroponic systems:        $40,000\n  HVAC & climate control:    $60,000\n  Water treatment (RO):      $15,000\n  Automation & sensors:      $25,000\n  Build-out & plumbing:      $30,000\n  ────────────────────────────────\n  TOTAL STARTUP:             $350,000\n\nAnnual Operating Costs:\n  Energy (180,000 kWh):      $14,400\n  Labor (2 FTE):             $80,000\n  Seeds & substrate:          $8,000\n  Nutrients:                  $4,000\n  Packaging:                  $8,000\n  Rent:                      $36,000\n  Maintenance:                $8,000\n  Insurance & misc:           $6,000\n  ────────────────────────────────\n  TOTAL OPERATING:          $164,400\n\nAnnual Revenue (Mixed: 60% lettuce, 40% herbs):\n  Lettuce: 300m² × $2,400/m² = $720,000\n  Herbs:   200m² × $3,600/m² = $720,000\n  ────────────────────────────────\n  TOTAL REVENUE:          $1,440,000\n\nAnnual Profit: $1,440,000 - $164,400 = $1,275,600\nNet Margin: 88.6% (before depreciation)\nPayback Period: $350,000 ÷ $1,275,600 = 3.3 months\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The above model assumes 100% crop survival and full retail pricing. In reality, expect 10-20% lower revenue due to crop losses, wholesale pricing for some channels, and ramp-up time. A realistic net margin for a well-managed 500m² farm is 30-50%, with a 12-18 month payback period.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=SsuiS_OcRAQ",
          caption: "The economics of owning a vertical farming facility.",
          summary: "A look at the economics of owning a vertical farming facility. It covers costs and returns for a vertical farm business.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Avgoustaki 2020 - How energy innovation in indoor vertical farming can improve economics",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7516583/",
              note: "Breaks down operating costs (energy is the dominant line) and where efficiency pays.",
            },
            {
              label: "Miserocchi 2025 - Benchmarking Energy Efficiency in Vertical Farming",
              url: "https://www.sciencedirect.com/science/article/pii/S2451904924007832",
              note: "Current 10-18 kWh/kg energy benchmarks for lettuce - the numbers your business plan must beat.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the typical payback period for a well-managed vertical farm?",
              options: [
                "3-5 years",
                "10+ years",
                "1-3 months",
                "12-18 months",
              ],
              answerIndex: 0,
            },
            {
              question: "Which market channel provides the highest profit margin?",
              options: [
                "Supermarket chains (30-50%)",
                "Direct-to-consumer (60-80%)",
                "Food service (30-50%)",
                "Wholesale distributors (20-30%)",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the #1 operating cost in vertical farming?",
              options: [
                "Labor",
                "Rent",
                "Energy (lighting + HVAC = 60-70%)",
                "Seeds and nutrients",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the recommended scaling strategy for new vertical farm operators?",
              options: [
                "Franchise from day one",
                "Focus only on selling equipment",
                "Build the largest facility possible immediately",
                "Start with a container/small room, prove the model, optimize, then scale",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
