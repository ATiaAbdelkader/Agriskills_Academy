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

export const extraCourse40: ExtraCourse = {
  title: "Urban Farming & Hydroponics",
  description:
    "Master soilless farming: hydroponic systems, container farms, vertical agriculture, aeroponics, and running a profitable urban farm business in any space.",
  category: "Innovative & Specialty Farming",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 33,
  order: 40,
  instructor: "Dr. Urban Roots",
  instructorTitle: "Urban Agriculture Expert",
  modules: [
    {
      title: "Introduction to Urban Farming",
      objectives: [
        "Remember — define urban farming and list its forms.",
        "Understand — explain the economics and constraints of city food production.",
        "Apply — assess the opportunities for urban farming in a locality.",
        "Evaluate — judge which urban model fits a given site and market.",
      ],
      content: [
        { type: "heading", text: "Farming Without Farmland" },
        {
          type: "paragraph",
          text: "Urban farming brings food production into cities — rooftops, balconies, warehouses, and unused lots. It reduces food miles, creates green jobs, and provides fresh produce to communities that lack access to quality food.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=sDn3YDO69S8",
          caption: "Urban farming — an introduction.",
          summary: "An introduction to urban farming. It explains what urban farming is and how food is grown in cities.",
        },
        {
          type: "paragraph",
          text: "The global urban farming market is projected to reach $24.8 billion by 2030, growing at 9.5% annually. Cities like Singapore aim to produce 30% of their food locally by 2030. New York City has over 550 community gardens, and Detroit has transformed 1,400+ vacant lots into urban farms.",
        },
        {
          type: "paragraph",
          text: "Food Deserts: The USDA defines a food desert as a low-income area where at least 33% of residents live more than 1 mile (urban) or 10 miles (rural) from a supermarket. In the US, 19 million people live in food deserts. Urban farms directly address this by bringing fresh produce within walking distance of underserved communities.",
        },
        {
          type: "paragraph",
          text: "Types of Urban Farming by Space: Rooftop farms (flat commercial roofs, 10,000+ sq ft), container farms (shipping containers converted to growing environments), vertical farms (stacked growing layers indoors), community gardens (shared plots on vacant land), balcony/household systems (small-scale personal production), and aquaponics (fish + plants integrated systems).",
        },
        {
          type: "paragraph",
          text: "The Economics of Urban Farming: Urban land costs $50-$500/sq ft vs rural farmland at $3-$15/sq ft. But urban produce sells for 2-5× more. The key is high-value, fast-turnover crops — leafy greens, herbs, microgreens, and strawberries — not commodity grains. A 1,000 sq ft urban farm can generate $5-$15/sq ft/year in revenue.",
        },
        {
          type: "code",
          text: "=== URBAN FARMING ECONOMICS ===\n\nRevenue per square foot per year:\n  Field agriculture:     $0.50-$2.00/sq ft\n  Community garden:      $2.00-$5.00/sq ft\n  Raised bed production: $5.00-$10.00/sq ft\n  Hydroponic systems:    $10.00-$30.00/sq ft\n  Vertical farming:      $50.00-$150.00/sq ft\n  Microgreens:           $100-$300/sq ft/year\n\n=== SPACE REQUIREMENTS ===\nSystem                  Min Space   Startup Cost\nBalcony garden:         10 sq ft    $100-$500\nCommunity garden:       100 sq ft   $200-$1,000\nRooftop farm:         5,000 sq ft   $50,000-$500,000\nContainer farm:       320 sq ft     $40,000-$200,000\nVertical farm:       2,000 sq ft   $200,000-$2M\n\n=== FOOD DESERT STATISTICS (US) ===\nPopulation in food deserts:    19 million\nLow-income + low access:       23.5 million\nAverage distance to supermarket: 2.4 miles\nHealth impact: Higher rates of obesity,\n  diabetes, and cardiovascular disease\n\nSolution impact: Urban farms within walking\n  distance increase fresh produce consumption\n  by 20-40% in surrounding communities",
        },
        {
          type: "note",
          tone: "info",
          text: "The global urban farming market is projected to reach $24.8 billion by 2030. Singapore aims to produce 30% of its food locally by 2030. This represents a massive economic opportunity for urban food producers who position themselves early.",
        },
        {
          type: "list",
          items: [
            "Food deserts affect 19 million Americans with limited fresh food access",
            "Urban land costs more but produce sells 2-5× higher than rural",
            "High-value crops (greens, herbs, microgreens) are the economic sweet spot",
            "Types: rooftop, container, vertical, community garden, balcony, aquaponics",
            "1,000 sq ft hydroponic farm can generate $10,000-$30,000/year revenue",
            "Food miles reduced from 1,500 miles average to under 10 miles",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA Farmers.gov - Urban Grower Resources",
            url: "https://www.farmers.gov/your-business/urban-growers",
            note: "Programs, grants and services USDA directs specifically at urban producers.",
          },
          {
            label: "USDA AMS - Urban Agriculture and Innovative Production",
            url: "https://www.ams.usda.gov/services/local-regional/food-sector/urban-agriculture",
            note: "The Office of Urban Agriculture - planning and implementation grant support.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Urban Farming Basics",
          passPercent: 70,
          questions: [
            {
              question: "What is a 'food desert'?",
              options: [
                "An area with limited access to affordable, nutritious food",
                "A desert where food grows naturally",
                "A type of hydroponic system",
                "A farming technique for arid regions",
              ],
              answerIndex: 0,
            },
            {
              question: "How much revenue per square foot can hydroponic systems generate annually?",
              options: [
                "$100-$300 per sq ft",
                "$10-$30 per sq ft",
                "$0.50-$2.00 per sq ft",
                "$0.10-$0.50 per sq ft",
              ],
              answerIndex: 1,
            },
            {
              question: "What makes urban-grown produce more profitable than rural-grown?",
              options: [
                "Government subsidies for urban farming",
                "Less labor required",
                "Higher prices from freshness, local sourcing, and shorter supply chains",
                "Lower land costs",
              ],
              answerIndex: 2,
            },
            {
              question: "How many Americans live in food deserts according to the USDA?",
              options: [
                "1 million",
                "50 million",
                "100 million",
                "19 million",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Hydroponic Systems",
      objectives: [
        "Remember — name the main hydroponic system types.",
        "Understand — explain how nutrient solution, oxygen, and support differ by system.",
        "Apply — set up and manage a simple hydroponic system.",
        "Analyze — troubleshoot pH, EC, and oxygenation problems.",
      ],
      content: [
        { type: "heading", text: "Growing Without Soil" },
        {
          type: "paragraph",
          text: "Hydroponics grows plants in nutrient-rich water solutions instead of soil. This technique uses 90% less water than field farming, produces higher yields per square meter, and can be deployed anywhere with electricity and water.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0EklopLQqyk",
          caption: "Hydroponics 101 — a beginner's guide to everything you need to know.",
          summary: "A beginner's guide to hydroponics. It covers the basic system and what plants need to grow in water.",
        },
        {
          type: "paragraph",
          text: "Deep Water Culture (DWC) is the simplest hydroponic system: roots suspend in oxygenated nutrient solution. An aquarium air pump and air stone provide dissolved oxygen. Lettuce matures in 30-35 days vs 60-70 days in soil. Cost: $20-$50 for a basic setup. This is the best system for beginners.",
        },
        {
          type: "paragraph",
          text: "Nutrient Film Technique (NFT): A thin film (1-3 mm) of nutrient solution flows continuously over roots in sloped channels. Excellent for leafy greens and herbs. More productive than DWC but requires a pump — if it fails, roots dry out within hours. Cost: $200-$1,000 for a small system.",
        },
        {
          type: "paragraph",
          text: "The Kratky Method: A passive, no-pump system ideal for beginners and small operations. Plants sit in a net pot over a reservoir. As roots grow down, the water level naturally drops, creating an air gap. Fill the reservoir once and harvest 30-45 days later. Zero electricity needed. Perfect for lettuce, basil, and leafy greens.",
        },
        {
          type: "paragraph",
          text: "Nutrient Management: pH and EC (Electrical Conductivity) are the two most critical measurements. pH controls nutrient availability — too high or too low and plants cannot absorb nutrients even if they are in the solution. EC measures total dissolved salts, indicating nutrient concentration. Check both daily; adjust as needed.",
        },
        {
          type: "code",
          text: "=== HYDROPONIC SYSTEM COMPARISON ===\n\nSystem        Complexity  Cost       Best For        Yield\nDWC:          Low         $20-50     Lettuce, herbs  Good\nKratky:       Very Low    $10-30     Lettuce, basil  Good\nNFT:          Medium      $200-1K    Greens, herbs   Very Good\nEbb & Flow:   Medium      $100-500   Tomatoes, peppers Good\nDrip:         Medium      $150-600   Large fruiting  Good\nAeroponics:   High        $500-5K    All crops       Excellent\n\n=== pH AND EC TARGETS BY CROP ===\nCrop            pH Range    EC (mS/cm)\nLettuce:        5.5-6.5     1.2-1.6\nBasil:          5.5-6.5     1.0-1.6\nTomatoes:       5.5-6.5     2.0-5.0\nCucumbers:      5.5-6.0     1.7-2.5\nPeppers:        5.5-6.5     1.8-2.8\nStrawberries:   5.5-6.2     1.2-1.8\nHerbs (general): 5.5-6.5    1.0-1.8\n\n=== BASIC NUTRIENT SOLUTION (per gallon) ===nCalcium Nitrate:     3-4 grams (Ca + N)\nPotassium Nitrate:   2-3 grams (K + N)\nMonopotassium Ph:    1 gram (P + K)\nMagnesium Sulfate:   2 grams (Mg + S)\nMicro-nutrient mix:  per label instructions\n\nTotal dissolved solids target: 800-1,200 ppm\nMeasure with EC meter: 1.2-2.0 mS/cm\n\n=== WATER QUALITY REQUIREMENTS ===nSource Water EC:      < 0.5 mS/cm (low mineral content)\nSource Water pH:      6.0-7.5 (adjustable)\nChlorine:             Let sit 24 hrs to off-gas\nHardness:             < 100 ppm CaCO3 ideal\nTemperature:          65-75°F (18-24°C)\nDissolved oxygen:     > 6 mg/L (air pump in DWC)",
        },
        {
          type: "note",
          tone: "info",
          text: "The Kratky Method is the best starting point for new hydroponic growers: zero electricity, zero pumps, $10-$30 setup cost. Grow one head of lettuce from seed to harvest in 30-35 days to learn the basics before investing in more complex systems.",
        },
        {
          type: "list",
          items: [
            "DWC (Deep Water Culture): simplest system, roots in oxygenated nutrient solution",
            "Kratky method: passive, no-pump, zero electricity, perfect for beginners",
            "NFT (Nutrient Film Technique): continuous thin flow, high productivity for greens",
            "pH 5.5-6.5 and EC 1.2-2.0 mS/cm are critical for most crops",
            "Hydroponics uses 90% less water than field farming",
            "Lettuce matures in 30-35 days hydroponically vs 60-70 days in soil",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Virginia Tech SPES-464 - Hydroponic Production: Deep Water Culture",
            url: "https://pubs.ext.vt.edu/SPES/spes-464/spes-464.html",
            note: "DWC design: ponds, rafts, pumps and oxygenation for leafy greens.",
          },
          {
            label: "USDA National Agricultural Library - Hydroponics",
            url: "https://www.nal.usda.gov/farms-and-agricultural-production-systems/hydroponics",
            note: "Definition, system types and a bibliography to go deeper on soilless growing.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Hydroponic Systems Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much water does hydroponics save compared to field farming?",
              options: [
                "90%",
                "10-20%",
                "30-40%",
                "60-70%",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is the Kratky method ideal for beginners?",
              options: [
                "It requires no nutrient solution",
                "Zero electricity, zero pumps, $10-$30 setup cost",
                "It produces the highest yields of any system",
                "It works for all crops including trees",
              ],
              answerIndex: 1,
            },
            {
              question: "What two measurements are most critical in hydroponic nutrient management?",
              options: [
                "Light intensity and photoperiod",
                "Wind speed and air pressure",
                "pH and EC (Electrical Conductivity)",
                "Temperature and humidity",
              ],
              answerIndex: 2,
            },
            {
              question: "How much faster does lettuce mature hydroponically vs in soil?",
              options: [
                "About the same speed",
                "Hydroponic is 10× faster",
                "Soil-grown lettuce is faster",
                "30-35 days hydroponic vs 60-70 days in soil (roughly 2× faster)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Vertical Farming & Container Farms",
      objectives: [
        "Remember — describe the components of vertical and container farms.",
        "Understand — explain why lighting and climate control dominate their costs.",
        "Apply — plan a crop cycle for a vertical system.",
        "Evaluate — judge the energy economics of vertical farming for a crop.",
      ],
      content: [
        { type: "heading", text: "Stacking Production to Maximize Space" },
        {
          type: "paragraph",
          text: "Vertical farming stacks growing layers on top of each other, controlled by LED lighting and automated systems. Container farms repurpose shipping containers as self-contained growing environments.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pfVusG9whQg",
          caption: "Container farming — the good, the bad and the ugly.",
          summary: "A look at container farming, including its good and bad sides. It covers how container farms work and the challenges they face.",
        },
        {
          type: "paragraph",
          text: "LED Lighting: Plants need specific light spectra. Blue (400-500 nm) promotes vegetative growth and compact plants. Red (600-700 nm) drives photosynthesis and flowering. Far-red (700-750 nm) influences stem elongation. A mix of red:blue at 3:1 to 5:1 is optimal for most leafy greens. LED efficiency has improved to 2.5-3.0 µmol/joule, reducing energy costs by 40-60% compared to older HPS lights.",
        },
        {
          type: "paragraph",
          text: "Energy is the biggest operating cost in vertical farming (40-60% of total expenses). A 1,000 sq ft vertical farm uses 30-50 kW of lighting. At $0.10/kWh, that's $7,200-$14,400/year in electricity. Renewable energy integration (solar, wind) can reduce this by 50-80%, making the difference between profit and loss.",
        },
        {
          type: "paragraph",
          text: "Container Farm Specs: A standard 40-foot shipping container (320 sq ft) can hold 5,000-8,000 plant sites across 8-12 growing tiers. It produces 200-400 lbs of leafy greens per week — equivalent to 2-4 acres of field production in just 320 sq ft. Self-contained systems cost $40,000-$200,000 ready to operate.",
        },
        {
          type: "code",
          text: "=== VERTICAL FARM ECONOMICS ===\n\n1,000 sq ft vertical farm (12 tiers):\n  Growing area: 12,000 sq ft effective\n  Lettuce capacity: 18,000-24,000 heads/year\n  Revenue: $2-$4/head × 20,000 = $40,000-$80,000/yr\n\nStartup costs:\n  LED lighting:          $20,000-$50,000\n  Racking/shelving:      $5,000-$15,000\n  HVAC system:           $10,000-$30,000\n  Irrigation:            $5,000-$15,000\n  Controls/automation:   $5,000-$20,000\n  Total startup:         $50,000-$150,000\n\nAnnual operating costs:\n  Electricity (lights):  $7,200-$14,400\n  Electricity (HVAC):    $3,600-$7,200\n  Nutrients:             $1,200-$3,000\n  Seeds/clips:           $1,000-$2,000\n  Labor:                 $20,000-$40,000\n  Packaging/sales:       $3,000-$6,000\n  Total operating:       $36,000-$72,600\n\nGross margin: $4,000-$43,400/year\nPayback: 2-5 years (depends on sales prices)\n\n=== CONTAINER FARM SPECS ===\nStandard 40-ft container:\n  Footprint: 320 sq ft\n  Growing tiers: 8-12\n  Effective area: 2,500-3,800 sq ft\n  Plant sites: 5,000-8,000\n  Production: 200-400 lbs leafy greens/week\n  Equivalent: 2-4 acres field production\n  Power requirement: 20-30 kW\n  Water use: 90-95% less than field\n\n=== LED SPECTRUM GUIDE ===\nSpectrum    Wavelength   Effect on Plants\nBlue:       400-500 nm   Vegetative growth, compact form\nRed:        600-700 nm   Photosynthesis, flowering, fruiting\nFar-red:    700-750 nm   Stem elongation, flowering trigger\nGreen:      500-600 nm   Canopy penetration, worker visibility\nUV:         280-400 nm   Stress response, flavonoid production\n\nOptimal for leafy greens: Red:Blue = 3:1 to 5:1\nOptimal for fruiting:     Red:Blue = 4:1 + far-red\nPPFD target (greens):    150-250 µmol/m²/s\nPPFD target (fruiting):  400-600 µmol/m²/s\nPhotoperiod (greens):    16-18 hours light / 6-8 dark",
        },
        {
          type: "note",
          tone: "info",
          text: "Energy is 40-60% of vertical farming operating costs. The most profitable operations integrate renewable energy — solar panels, off-peak electricity rates, or co-located with data centers that generate waste heat. Energy cost reduction is the single most impactful factor for vertical farm profitability.",
        },
        {
          type: "list",
          items: [
            "LED efficiency: 2.5-3.0 µmol/joule, 40-60% more efficient than HPS",
            "Red:Blue spectrum ratio of 3:1 to 5:1 optimal for leafy greens",
            "Container farm: 320 sq ft produces equivalent of 2-4 acres field",
            "Energy costs are 40-60% of vertical farm operating expenses",
            "A 1,000 sq ft vertical farm can generate $40,000-$80,000 revenue/year",
            "Renewable energy integration is critical for profitability",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Cornell - Controlled Environment Agriculture (CEA)",
            url: "https://cea.cals.cornell.edu/",
            note: "Cornell's CEA program - research on greenhouses, warehouses and vertical farms.",
          },
          {
            label: "Virginia Tech SPES-751 - What is Controlled Environment Agriculture?",
            url: "https://pubs.ext.vt.edu/SPES/spes-751.html",
            note: "System types, energy and economic realities of indoor production.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Vertical Farming Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which crops are most profitable in vertical farms?",
              options: [
                "Leafy greens, herbs, microgreens, and strawberries",
                "Wheat and corn",
                "Potatoes and onions",
                "Corn and soybeans",
              ],
              answerIndex: 0,
            },
            {
              question: "What percentage of vertical farm operating costs goes to electricity?",
              options: [
                "1-2%",
                "40-60%",
                "5-10%",
                "80-90%",
              ],
              answerIndex: 1,
            },
            {
              question: "How much more growing area does a 12-tier vertical farm create vs its floor footprint?",
              options: [
                "Same as floor area",
                "100× the floor area",
                "12× the floor area (1,000 sq ft floor = 12,000 sq ft growing)",
                "2× the floor area",
              ],
              answerIndex: 2,
            },
            {
              question: "What LED light ratio is optimal for leafy green production?",
              options: [
                "All blue light",
                "All red light",
                "Equal parts red, blue, and green",
                "Red:Blue at 3:1 to 5:1",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Aeroponics & Advanced Techniques",
      objectives: [
        "Remember — define aeroponics and its operating principles.",
        "Understand — explain the advantages and risks of mist-based growing.",
        "Apply — operate an aeroponic system with correct mist and nutrient control.",
        "Analyze — diagnose nozzle, root-zone, and disease failures.",
      ],
      content: [
        { type: "heading", text: "Next-Generation Growing Methods" },
        {
          type: "paragraph",
          text: "Aeroponics suspends plant roots in air and mists them with nutrient solution. It uses even less water than hydroponics and produces faster growth. Combined with AI monitoring, it represents the cutting edge of urban farming.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-ja-lWBqQns",
          caption: "Aeroponics 101 — the best way to grow plants.",
          summary: "An introduction to aeroponics. It shows how plants grow with roots suspended in air and a nutrient mist.",
        },
        {
          type: "paragraph",
          text: "NASA Research: Aeroponic systems use 98% less water than field farming and 40% less than hydroponics. Plants grow 3× faster due to maximum oxygen exposure to roots. The technology was originally developed for growing food in space missions. Root zone oxygen is the limiting factor in most soil and hydroponic systems — aeroponics eliminates this constraint.",
        },
        {
          type: "paragraph",
          text: "Aeroponic System Design: Roots hang in a sealed chamber. High-pressure pumps (60-80 PSI) create fine mist droplets (50-100 microns). Misting cycles alternate: 5 seconds on, 5 minutes off (varies by system). The fine droplets maximize oxygen contact with root surfaces. Tower Garden systems are the most popular commercial option ($500-$600 per tower, 20-30 plant sites).",
        },
        {
          type: "paragraph",
          text: "AI Integration: Computer vision cameras monitor plant health 24/7, detecting nutrient deficiencies, pest damage, and disease before they become visible to the human eye. Machine learning algorithms adjust nutrient concentration, pH, light spectrum, and irrigation timing in real-time. This reduces labor costs by 30-50% and increases yields by 10-25%.",
        },
        {
          type: "code",
          text: "=== AEROPONICS vs HYDROPONICS vs SOIL ===\n\nWater usage (per kg of lettuce produced):\n  Field agriculture:    250 liters\n  Hydroponics (DWC):    25 liters (90% less)\n  Aeroponics:           5 liters (98% less)\n\nGrowth speed (lettuce harvest):\n  Field:                60-70 days\n  Hydroponics:          30-35 days\n  Aeroponics:           20-28 days\n\nRoot zone oxygen:\n  Soil:                 Limited by compaction\n  Hydroponics:          Aerated but dissolved\n  Aeroponics:           Maximum (air + mist)\n\n=== AEROPONIC MISTING PARAMETERS ===\nDroplet size:        50-100 microns\nMisting duration:    3-5 seconds\nMisting frequency:   Every 3-5 minutes\nPump pressure:       60-80 PSI (high pressure)\nChamber temperature: 68-72°F (20-22°C)\nRelative humidity:   100% in root chamber\n\n=== TOWER GARDEN ECONOMICS ===\nUnit cost:           $500-$600\nPlant sites:         20-30 per tower\nStartup supplies:    $100-$200\n\nAnnual production per tower:\n  Lettuce:  200-300 heads × $3-5 = $600-$1,500\n  Herbs:    100-200 bundles × $3-5 = $300-$1,000\n  Microgreens: 50-100 trays × $15-25 = $750-$2,500\n\nPayback period: 3-6 months\n\n=== AI MONITORING IN URBAN FARMS ===\nCamera systems:\n  - RGB cameras for visual inspection\n  - Multispectral cameras for nutrient stress\n  - Thermal cameras for water stress detection\n\nAI capabilities:\n  - Detect nutrient deficiency 3-5 days before visible\n  - Identify pest damage from leaf pattern analysis\n  - Predict harvest date with 95% accuracy\n  - Auto-adjust nutrient concentration in real-time\n\nImpact:\n  - Labor reduction: 30-50%\n  - Yield increase: 10-25%\n  - Waste reduction: 40-60%\n  - Consistency: 95%+ uniform product",
        },
        {
          type: "note",
          tone: "info",
          text: "Aeroponics was originally developed by NASA for growing food in space. The 98% water savings and 3× faster growth rates make it the most resource-efficient growing method available. Tower Garden systems ($500-$600) pay for themselves within 3-6 months of production.",
        },
        {
          type: "list",
          items: [
            "Aeroponics uses 98% less water than field farming",
            "Roots suspended in air with fine mist (50-100 micron droplets)",
            "Plants grow 3× faster due to maximum root oxygen exposure",
            "Tower Garden: $500-$600, 20-30 plant sites, pays back in 3-6 months",
            "AI monitoring detects deficiencies 3-5 days before visible symptoms",
            "AI integration reduces labor 30-50% and increases yields 10-25%",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "NASA - Indoor Farming Spinoff",
            url: "https://www.nasa.gov/technology/tech-transfer-spinoffs/nasa-research-launches-a-new-generation-of-indoor-farming/",
            note: "How NASA plant research seeded commercial aeroponic and indoor systems.",
          },
          {
            label: "NASA Spinoff 2006 - Progressive Plant Growing",
            url: "https://spinoff.nasa.gov/Spinoff2006/er_2.html",
            note: "The original aeroponics spinoff story - mist-grown roots and commercial licensing.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Aeroponics Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much less water does aeroponics use compared to field farming?",
              options: [
                "98%",
                "50%",
                "75%",
                "99.9%",
              ],
              answerIndex: 0,
            },
            {
              question: "Why do plants grow faster in aeroponics than hydroponics?",
              options: [
                "Aeroponics uses brighter lights",
                "Maximum oxygen exposure to roots eliminates the root zone oxygen limitation",
                "Aeroponics uses more fertilizer",
                "Aeroponic plants are genetically modified",
              ],
              answerIndex: 1,
            },
            {
              question: "How early can AI computer vision detect nutrient deficiency compared to the human eye?",
              options: [
                "1-2 months after",
                "AI cannot detect nutrient issues",
                "3-5 days before visible symptoms appear",
                "At the same time",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the optimal mist droplet size for aeroponic systems?",
              options: [
                "1,000-5,000 microns",
                "1-5 microns",
                "Droplet size does not matter",
                "50-100 microns",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Urban Farm Business Models",
      objectives: [
        "Remember — list urban farm revenue models: sales, CSA, education, and services.",
        "Understand — explain how location and scale shape the viable model.",
        "Apply — build a simple revenue and cost model for an urban farm.",
        "Evaluate — judge which model reaches profitability fastest in a city.",
      ],
      content: [
        { type: "heading", text: "Making Money from City Farming" },
        {
          type: "paragraph",
          text: "A successful urban farm needs a solid business model. From direct-to-consumer sales to restaurant supply contracts, there are many revenue streams available to urban producers.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=i6wG9GR_eg4",
          caption: "The urban farming blueprint — building a profitable farm from $7,000.",
          summary: "A video on the urban farming blueprint and building a profitable farm. It shares how the grower started with 7,000 dollars and grew the business.",
        },
        {
          type: "paragraph",
          text: "Premium Pricing Power: Urban-grown produce commands 2-5× the price of conventional farm produce. A head of hydroponic lettuce sells for $3-$5 at farmers market vs $1.50-$2.00 for field-grown. Microgreens sell for $25-$50/lb. Fresh herbs command $8-$15/bunch. The premium is justified by freshness (harvested hours ago vs days/weeks), local sourcing, and the story.",
        },
        {
          type: "paragraph",
          text: "Restaurant Supply Contracts: The most stable revenue stream. Chefs pay premium prices for consistent, ultra-fresh produce delivered weekly. Start with 5-10 restaurants, offering weekly delivery of mixed greens, herbs, and microgreens. A single restaurant ordering $200-$500/week generates $10,000-$26,000/year. With 10 restaurants, that's $100,000-$260,000 in annual revenue.",
        },
        {
          type: "paragraph",
          text: "CSA (Community Supported Agriculture) in the City: Members pay $25-$40/week for a box of fresh produce, providing guaranteed weekly income. A 50-member urban CSA generates $65,000-$104,000/year. The upfront payment model provides critical cash flow for operating expenses.",
        },
        {
          type: "paragraph",
          text: "Value-Added Products: Transform raw produce into higher-margin products. Basil → pesto ($3/bunch → $8/jar). Tomatoes → salsa ($2/lb → $6/jar). Herbs → dried blends ($1/bunch → $5/pack). Value-added products extend shelf life, reduce waste, and can increase margins 200-400%.",
        },
        {
          type: "code",
          text: "=== URBAN FARM REVENUE STREAMS ===\n\nRevenue Stream      Annual Revenue  Margin   Effort\nRestaurant supply:  $10K-$26K/each  40-60%  High\nCSA (50 members):   $65K-$104K      50-70%  Medium\nFarmers market:     $20K-$60K       60-80%  High\nOnline/delivery:    $15K-$40K       50-70%  Medium\nFarm tours/edu:     $5K-$15K        80-90%  Medium\nValue-added:        $10K-$30K       60-80%  High\nCorporate wellness: $10K-$25K       50-70%  Medium\n\n=== PRICING COMPARISON ===\nProduct              Conventional    Urban/Premium\nLettuce (head):      $1.50-$2.00    $3.00-$5.00\nBunch of basil:       $1.00-$1.50    $3.00-$5.00\nMicrogreens (oz):     N/A            $1.50-$3.00\nCherry tomatoes (lb): $2.00-$3.00    $5.00-$8.00\nMixed salad (lb):     $3.00-$4.00    $8.00-$12.00\n\n=== RESTAURANT SUPPLY MATH ===\n5 restaurants × $300/week = $1,500/week\n  × 48 weeks/year = $72,000/year\n  At 50% gross margin = $36,000/year profit\n\n10 restaurants × $400/week = $4,000/week\n  × 48 weeks/year = $192,000/year\n  At 50% gross margin = $96,000/year profit\n\n=== VALUE-ADDED PRODUCT EXAMPLES ===\nPesto:\n  Ingredients: 1 lb basil ($3) + oil + nuts + cheese\n  Production: 10 jars\n  Sale price: $8/jar × 10 = $80\n  Margin: ($80 - $15 cost) / $80 = 81%\n\nMicrogreen mixes:\n  Seeds: $2/tray × 100 trays = $200\n  Production: 100 lbs mixed microgreens\n  Sale price: $30/lb × 100 = $3,000\n  Margin: ($3,000 - $800) / $3,000 = 73%",
        },
        {
          type: "note",
          tone: "info",
          text: "Start with restaurant supply contracts — they provide the most stable, predictable revenue. A single restaurant ordering $300/week generates $15,000/year. Build to 5-10 restaurants for a solid foundation, then add farmers market and CSA for diversified income.",
        },
        {
          type: "list",
          items: [
            "Urban produce sells for 2-5× conventional prices ($3-$5 head lettuce vs $1.50)",
            "Restaurant supply: most stable revenue, $10K-$26K per restaurant/year",
            "CSA (50 members): $65K-$104K/year with guaranteed weekly income",
            "Value-added products increase margins 200-400% (pesto, salsa, dried herbs)",
            "Microgreens are the highest-value crop: $25-$50/lb, payback in 3-6 months",
            "Diversify across 3-4 revenue streams to reduce business risk",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA Urban Agriculture Tool Kit (PDF)",
            url: "https://www.nrcs.usda.gov/sites/default/files/2022-10/USDA-UrbanAg-Toolkit.pdf",
            note: "Business planning, capital, land access and market development for urban farms.",
          },
          {
            label: "NCAT ATTRA - Direct Marketing",
            url: "https://www.ncat.org/publication/direct-marketing/",
            note: "Sales channels from farmers markets to CSAs - the revenue side of the model.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Urban Farm Business Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why can urban-grown produce command premium prices?",
              options: [
                "Freshness (harvested hours ago), local sourcing, and the story behind the food",
                "It uses more pesticides",
                "It grows faster",
                "It has more calories",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the most stable revenue stream for an urban farm?",
              options: [
                "Farm tours and educational workshops",
                "Restaurant supply contracts with weekly deliveries",
                "Farmers market sales on weekends",
                "Online sales with delivery",
              ],
              answerIndex: 1,
            },
            {
              question: "How much can value-added products (pesto, salsa) increase margins compared to raw produce?",
              options: [
                "No change in margins",
                "Value-added products have lower margins",
                "200-400% margin increase",
                "10-20% margin increase",
              ],
              answerIndex: 2,
            },
            {
              question: "How many restaurants would you need to generate $192,000/year in revenue?",
              options: [
                "1 restaurant at $400/week",
                "50 restaurants at $100/week each",
                "100 restaurants at $40/week each",
                "10 restaurants at $400/week each",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Urban Farm Operations, Compliance & Community",
      objectives: [
        "Remember — list the permits and compliance areas that apply to urban farms.",
        "Understand — explain why water safety and food safety rules differ by site and market.",
        "Apply — run a compliant weekly operation: water, hygiene, and records.",
        "Create — design an operations and community plan for an urban farm.",
      ],
      content: [
        { type: "heading", text: "Running a City Farm That Lasts" },
        {
          type: "paragraph",
          text: "An urban farm lives closer to its neighbours and its regulators than a rural one, so compliance comes first. The common permit areas are: zoning and land use (is growing and selling allowed on the site?), water (is the supply potable or tested to a standard fit for food crops?), food safety (if you sell to restaurants or a farmers market you will need documented hygiene and traceability), structures (hoop houses and stands need building and electrical checks), and waste (compost operations and wash water have rules in built-up areas). Visit your local planning office before you build, not after — one conversation prevents months of rework.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Pt4G1AH7bhA",
          caption: "FSMA Produce Safety Rule — how does it apply to my farm?",
          summary: "A guide to the FSMA Produce Safety Rule and how it applies to a farm. It explains the food safety requirements for produce growers.",
        },
        {
          type: "paragraph",
          text: "The weekly operating rhythm of an urban farm is tight because space and time are expensive. The essentials are: a crop plan that tracks every bed or tray from seeding to harvest, a water and fertility schedule tuned to the system (soil beds, containers, or hydroponics each differ), harvest windows set by market days, and a hygiene routine — clean harvest containers, washed and chilled produce, and records of what left the farm and where it went. Because urban farms often sell direct, quality mistakes reach the customer immediately: one bad batch can cost a restaurant account that took a year to win.",
        },
        {
          type: "paragraph",
          text: "The community is an urban farm's second harvest. Farm stands and CSA shares sell food; education programs, school visits, volunteer days, and workshops sell meaning — and they recruit customers, advocates, and labour. Many urban farms balance a commercial core (which must pay) with an educational layer (which builds the brand and the waiting list). Measure both: revenue per square metre and kilograms grown track the business; customers served, volunteers hosted, and classes run track the mission. Write both sets of numbers down and review them each quarter, then let the data decide where the next season's effort goes.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Food safety rules are not optional for direct sellers. If you sell to restaurants, caterers, or a certified market, you must be able to trace any batch of produce from harvest to sale and back. A simple log — what was picked, when, from where, and where it went — is the difference between a correctable complaint and a shutdown.",
        },
        {
          type: "code",
          text: "URBAN FARM COMPLIANCE CHECKLIST\n--------------------------------\n[ ] Zoning: growing and retail sales allowed on site\n[ ] Water: supply tested to food-crop standard\n[ ] Food safety: hygiene protocol + traceability log\n[ ] Structures: permits for hoop house, stand, electrics\n[ ] Waste: compost and wash-water rules respected\n[ ] Insurance: liability cover for visitors and sales\n\nWEEKLY OPERATIONS RHYTHM\n-------------------------\nMon: plan week, order inputs, check irrigation\nTue-Thu: plant, maintain, harvest per market calendar\nThu/Fri: wash, pack, label, log - chill produce\nSat: market or CSA pickup\nSun: clean, compost, record yields and sales\n\nMEASURE BOTH BOTTOM LINES\nCommercial: revenue/m2, kg grown, waste %\nMission: customers, volunteers, classes, food donated",
        },
        {
          type: "list",
          items: [
            "Check zoning, water, food safety, structure, and waste rules before you build.",
            "A documented hygiene and traceability routine protects direct-sale accounts.",
            "Match the water and fertility schedule to the system: beds, containers, and hydroponics differ.",
            "The community layer — classes, volunteers, school visits — builds customers and advocates.",
            "Track the commercial and the mission bottom lines, and review both quarterly.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA Climate Hub (Northeast) - USDA Urban Agriculture Toolkit",
            url: "https://www.climatehubs.usda.gov/hubs/northeast/tools/usda-urban-agriculture-toolkit",
            note: "Operational elements urban farmers face: soils, water, zoning and compliance.",
          },
          {
            label: "USDA FSA - Urban Agriculture and Innovative Production grants",
            url: "https://www.fsa.usda.gov/news-events/news/06-01-2021/usda-announces-grants-urban-agriculture-innovative-production-2",
            note: "Funded project examples - food access, education, community partnerships and start-up costs.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Urban Operations Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why visit the planning office before building an urban farm?",
              options: [
                "To learn which zoning, water, and structure rules apply to the site",
                "To hire inspectors",
                "To pay the application fee early",
                "To reserve a market stall",
              ],
              answerIndex: 0,
            },
            {
              question: "What does a traceability log need to record?",
              options: [
                "Only the total weight sold each week",
                "What was picked, when, from where, and where it went",
                "The names of all customers",
                "Weather conditions each day",
              ],
              answerIndex: 1,
            },
            {
              question: "Why does quality failure hurt urban farms more than rural ones?",
              options: [
                "There are more inspectors in cities",
                "City customers are legally protected",
                "Direct sales mean one bad batch reaches the customer immediately and can cost a long-held account",
                "Urban produce spoils faster",
              ],
              answerIndex: 2,
            },
            {
              question: "The education layer of an urban farm mainly helps by:",
              options: [
                "Replacing the need for sales",
                "Using up surplus produce",
                "Qualifying for farm subsidies",
                "Building customers, advocates, and volunteer labour",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
