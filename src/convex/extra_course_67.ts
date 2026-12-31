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

export const extraCourse67: ExtraCourse = {
  title: "Vertical Farming Systems & Indoor Climate Engineering",
  description: "Master indoor and vertical farming systems -- hydroponics, aeroponics, and aquaponics -- to grow crops year-round with minimal water and maximum yield in controlled environments.",
  category: "Innovative & Specialty Farming",
  priceCents: 0,
  durationMinutes: 38,
  instructor: "Dr. Kenji Tanaka",
  instructorTitle: "Controlled Environment Agriculture Specialist",
  order: 67,
  modules: [
    {
      title: "Introduction to Vertical Farming",
      objectives: [
        "Remember — define vertical farming and controlled environment production.",
        "Understand — explain why vertical farms control every growth input.",
        "Apply — compare vertical farming with greenhouse and field options.",
        "Evaluate — judge which crops justify vertical farming economics.",
      ],
      content: [
        { type: "paragraph", text: "Vertical farming is the practice of growing crops in vertically stacked layers within controlled indoor environments. By decoupling food production from land, climate, and season, it represents the most radical rethinking of agriculture since the Neolithic Revolution. The global vertical farming market reached $5.7 billion in 2022 and is projected to reach $35.3 billion by 2030 (26% CAGR)." },
        { type: "paragraph", text: "Why Vertical Farming Matters: Traditional agriculture consumes 70% of global freshwater withdrawals, occupies 40% of Earth's ice-free land, and contributes 23% of global greenhouse gas emissions. Vertical farms use 95% less water (closed-loop recirculation), require 99% less land (vertical stacking), eliminate pesticide use (sealed environment), reduce food miles by 80%+ (urban co-location), and operate 365 days/year regardless of outdoor weather." },
        { type: "paragraph", text: "Yield Advantage: The productivity difference is staggering. Leafy greens: vertical farms produce 100-400x more per square meter than field agriculture (350 kg/m2/year vs. 3.5 kg/m2/year for lettuce). Strawberry yields: 80-120 kg/m2/year vertical vs. 4-6 kg/m2/year field. Microgreens: 1,500-2,500 kg/m2/year vertical vs. 5-8 kg/m2/year field. However, these comparisons only apply to specific crop categories -- vertical farming is currently uneconomical for staple grains (wheat, rice, corn) which require massive scale at low margins." },
        { type: "paragraph", text: "The Technology Stack: Modern vertical farms integrate five core technologies. (1) Controlled environment systems (HVAC, dehumidification, CO2 enrichment). (2) Advanced LED lighting (tunable spectrum, 2.5-3.0 micromol/J efficiency). (3) Hydroponic/aeroponic growing systems (precision nutrient delivery). (4) Automation and robotics (seeding, transplanting, harvesting, packaging). (5) Data platforms (IoT sensors, AI crop management, yield prediction). The convergence of these technologies in the last decade has made commercial vertical farming economically viable for the first time." },
        { type: "paragraph", text: "Market Landscape: Major players include AeroFarms (Newark, NJ -- 70,000 sq ft, $238M raised), Plenty Unlimited (South San Francisco -- 320,000 sq ft Compton facility, $941M raised), Bowery Farming (NYC -- 150,000 sq ft, $647M raised), 80 Acres Farms (Cincinnati -- fully automated, 3 facilities), and Infarm (Berlin -- distributed modular farms in 10+ countries). Investment has exceeded $5 billion since 2015, though the sector experienced a correction in 2023-2024 as companies focused on unit economics over growth." },
        { type: "note", tone: "info", text: "The most successful vertical farms focus on high-value, fast-turnover crops: leafy greens, herbs, microgreens, and strawberries. These crops justify the premium infrastructure costs through rapid crop cycles (7-35 days), high per-unit value, and demand for local/pesticide-free production. Staple grains remain the domain of outdoor agriculture." },
        { type: "code", text: "VERTICAL FARMING vs TRADITIONAL AGRICULTURE\n\nMetric              │ Traditional │ Vertical Farm │ Advantage\n────────────────────┼─────────────┼───────────────┼──────────\nWater use           │ 100%        │ 5%            │ 95% less\nLand use            │ 100%        │ 1%            │ 99% less\nPesticide use       │ 100%        │ 0%            │ Eliminated\nGrowing cycles/yr   │ 1-3         │ 12-15         │ 5-10x\nDays to harvest     │ 60-90       │ 28-35         │ 2x faster\nFood miles          │ 1500+ miles │ <50 miles     │ 97% less\nYield (lettuce kg/m2)│ 3-5        │ 80-120        │ 20-40x\nFood safety risk    │ Moderate    │ Very low      │ Higher\nWeather dependence  │ Total       │ None          │ Eliminated\n\nGLOBAL MARKET PROJECTIONS\n──────────────────────────\nYear │ Market Size │ Growth Rate │ Key Driver\n─────┼─────────────┼─────────────┼──────────────\n2022 │ $5.7B       │ --          │ Post-COVID investment\n2025 │ $12-15B     │ 26% CAGR    │ Unit economics improve\n2030 │ $35.3B      │ 26% CAGR    │ Urban food demand\n2035 │ $80-100B    │ 20%+ CAGR   │ Technology maturity\n\nCAPITAL COSTS BY SCALE\n───────────────────────\nScale              │ Cost       │ Production    │ Payback\n───────────────────┼────────────┼───────────────┼─────────\nHome/small hobby   │ $2-10K     │ 50-200 plants │ N/A\nContainer farm     │ $80-150K   │ 1-2 acres eq. │ 2-4 yrs\nSmall commercial   │ $500K-2M   │ 5-10 acres eq.│ 2-3 yrs\nLarge commercial   │ $5-20M     │ 20-100 acres  │ 3-5 yrs\nMega facility      │ $50M+      │ 100+ acres    │ 4-7 yrs" },
        { type: "video", caption: "Growing up — how vertical farming works.", url: "https://www.youtube.com/watch?v=QT4TWbPLrN8", summary: "An explainer on how vertical farming works. It shows how crops are grown in stacked layers indoors." },
        { type: "video", caption: "Can vertical farming overcome its growing pains? — FT Rethink.", url: "https://www.youtube.com/watch?v=qEOjxUdR0OI", summary: "An FT Rethink video on vertical farming and its growing pains. It looks at the challenges the industry faces." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "OSU Ohioline What Is CEA",
        url: "https://ohioline.osu.edu/factsheet/hyg-5819",
        note: "CEA manipulates light, nutrients and CO2 for optimal growth.",
        },
        {
        label: "NCAT Vertical Farming",
        url: "https://www.ncat.org/publication/vertical-farming/",
        note: "Hydroponic, aeroponic and aquaponic soil-free systems.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much less water do vertical farms use compared to conventional farming?", options: ["75% less", "95% less through closed-loop recirculation", "Same amount", "50% less"], answerIndex: 1 },
          { question: "Why is vertical farming currently uneconomical for staple grains like wheat and rice?", options: ["Grains need soil to grow", "Grains cannot grow indoors", "Grains require massive scale at low margins, which cannot justify the premium infrastructure costs of vertical farming", "Vertical farms cannot provide enough sunlight"], answerIndex: 2 },
          { question: "What is the projected global vertical farming market size by 2030?", options: ["$5 billion", "$15 billion", "$35.3 billion at 26% CAGR", "$100 billion"], answerIndex: 2 },
          { question: "Which crop categories currently make vertical farming economically viable?", options: ["All crops are equally viable", "Only root vegetables", "Wheat, rice, and corn", "High-value, fast-turnover crops: leafy greens, herbs, microgreens, and strawberries"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Growing Systems: Hydroponics, Aeroponics & Aquaponics",
      objectives: [
        "Remember — compare hydroponic, aeroponic, and aquaponic growing systems.",
        "Understand — explain how each system delivers water, nutrients, and oxygen.",
        "Apply — select a growing system for a crop and facility.",
        "Evaluate — judge system reliability and failure risks.",
      ],
      content: [
        { type: "paragraph", text: "The growing system is the heart of any vertical farm -- it delivers water, nutrients, and oxygen to plant roots. Three primary soilless systems dominate: hydroponics (90% of commercial vertical farms), aeroponics (highest yields but most technically demanding), and aquaponics (most sustainable but requires biological management)." },
        { type: "paragraph", text: "Hydroponics Systems Deep Dive: (1) Nutrient Film Technique (NFT): thin film of nutrient solution flows continuously over roots in sloped channels. Simple, low-cost, ideal for leafy greens and herbs. Limitation: pump failure can kill crops within hours. (2) Deep Water Culture (DWC): roots float in aerated nutrient solution (6-12 inches deep). Most forgiving for beginners, excellent for lettuce. Aeration via air stones is critical -- dissolved oxygen must stay above 5 mg/L. (3) Ebb and Flow (Flood and Drain): growing trays periodically flood with nutrient solution then drain. Good for larger plants and fruiting crops. (4) Drip systems: nutrient solution dripped directly onto each plant's root zone. Most precise control, widely used in commercial tomato/pepper production. (5) Dutch bucket: individual buckets with drip irrigation, ideal for vining crops (tomatoes, cucumbers, peppers)." },
        { type: "paragraph", text: "Aeroponics: Roots are suspended in air and misted with fine droplets (5-50 microns) every few minutes. NASA research demonstrates 98% less water than soil farming and 40% less than hydroponics, with 30-50% faster growth due to maximum oxygen exposure. Tower Garden and ZipGrow are popular commercial vertical aeroponic systems. Challenges: misting nozzle clogging requires weekly maintenance, system failure within 15-30 minutes can kill crops (vs. hours for hydroponics), and precise timing electronics are essential. Cost: 20-40% more than equivalent hydroponic setup." },
        { type: "paragraph", text: "Aquaponics: Integrates aquaculture (fish farming) with hydroponics in a symbiotic cycle. Fish (typically tilapia, trout, or catfish) produce ammonia-rich waste. Nitrosomonas bacteria convert ammonia to nitrite, Nitrobacter convert nitrite to nitrate -- plant-available nitrogen. Plants absorb nitrates, filtering water for fish. The system requires biological maturation (4-6 weeks cycling before adding plants), pH balancing (fish prefer 7.0-8.0, plants prefer 5.5-6.5 -- compromise at 6.8-7.0), and daily monitoring of ammonia, nitrite, and nitrate levels. Startup complexity is high, but ongoing inputs are minimal." },
        { type: "paragraph", text: "System Comparison for Vertical Farms: Hydroponics offers the best balance of reliability, cost, and scalability for most operations -- 90% of commercial vertical farms use NFT or DWC. Aeroponics is ideal for research facilities and high-value crops where 30-50% yield improvement justifies higher complexity. Aquaponics suits integrated operations wanting dual revenue streams (fish + produce) but requires specialized knowledge. All systems require: water quality management (RO filtration recommended), nutrient solution monitoring (pH + EC daily), dissolved oxygen maintenance (>5 mg/L), and temperature control (18-22 C solution temperature)." },
        { type: "note", tone: "warn", text: "Aeroponic systems can fail catastrophically within 15-30 minutes if misting stops (power outage, pump failure, nozzle clog). Always install backup power, redundant pumps, and alarm systems. Hydroponic systems tolerate 2-4 hours of pump failure; DWC systems tolerate 4-8 hours. Plan your backup systems based on your growing system's failure tolerance." },
        { type: "code", text: "HYDROPONIC SYSTEM COMPARISON\n\nSystem    │ Complexity │ Water Use │ Best Crops        │ Failure Tolerance\n──────────┼────────────┼───────────┼───────────────────┼─────────────\nNFT       │ Low        │ Lowest    │ Leafy greens, herbs│ 2-4 hours\nDWC       │ Very Low   │ Low       │ Lettuce, basil     │ 4-8 hours\nEbb/Flow  │ Medium     │ Medium    │ Larger plants      │ 4-6 hours\nDrip      │ Medium     │ Medium    │ Tomatoes, peppers  │ 6-12 hours\nDutch Bkt │ Medium     │ Medium    │ Vining crops       │ 6-12 hours\nAeroponic│ High       │ Lowest    │ All (highest yield)│ 15-30 min!\nAquaponic│ Very High  │ Low       │ Greens + fish      │ 2-4 hours\n\nAEROPONIC MISTING SPECIFICATIONS\n──────────────────────────────────\nParameter         │ Optimal Range │ Why It Matters\n──────────────────┼───────────────┼───────────────────\nDroplet size      │ 5-50 microns  │ Fine mist = max O2 absorption\nMisting interval  │ Every 3-5 min │ Prevents root drying\nMist duration     │ 3-10 seconds  │ Enough to coat, not flood\nAir pressure      │ 60-80 PSI     │ Consistent droplet size\nNozzle cleaning   │ Weekly        │ Prevents clogging\n\nAQUAPONICS NITROGEN CYCLE\n──────────────────────────\nFish waste (NH3) -> Nitrosomonas -> Nitrite (NO2)\n  -> Nitrobacter -> Nitrate (NO3) -> Plants absorb\n  -> Clean water returns to fish tank\n\nTarget levels: NH3 <0.5 ppm, NO2 <0.5 ppm, NO3 20-80 ppm\nCycle time: 4-6 weeks to establish bacterial colonies" },
        { type: "video", caption: "Hydroponic systems side by side — aeroponics vs drip, Kratky and DWC.", url: "https://www.youtube.com/watch?v=dC5mPpFs32Y", summary: "A side-by-side look at hydroponic systems: aeroponics, drip, Kratky, and DWC. It compares how each system delivers water and nutrients." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "ClearComfort CEA Types & Requirements",
        url: "https://clearcomfort.com/guide-controlled-environment-agriculture-cea-types-requirements/",
        note: "Stacked hydroponic/aeroponic layers in vertical farms.",
        },
        {
        label: "VF Blog CEA vs Hydroponics vs Aeroponics",
        url: "https://verticalfarming.blog/cea-hydroponics-aeroponics-vertical-farming-2026/",
        note: "Which system suits water-scarce and premium crop markets.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which soilless system uses the least water overall?", options: ["Aeroponics (98% less than soil, 40% less than hydroponics)", "NFT hydroponics", "Aquaponics", "Deep Water Culture"], answerIndex: 0 },
          { question: "Why is aeroponic failure tolerance only 15-30 minutes compared to 4-8 hours for DWC?", options: ["Aeroponics uses weaker pumps", "Roots suspended in air dry out within minutes without misting, while DWC roots are already submerged in oxygenated water", "Aeroponic plants are weaker", "DWC systems have bigger tanks"], answerIndex: 1 },
          { question: "What is the biological maturation period for a new aquaponics system before adding plants?", options: ["1-2 days", "1 week", "4-6 weeks to establish ammonia-oxidizing bacterial colonies", "3 months"], answerIndex: 2 },
          { question: "Why do 90% of commercial vertical farms use hydroponics rather than aeroponics?", options: ["Hydroponics uses more water", "Aeroponics is cheaper", "Aeroponics cannot grow food", "Hydroponics offers the best balance of reliability, cost, and scalability for most operations"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Lighting, Climate Control & Automation",
      objectives: [
        "Remember — list the environmental inputs controlled in a vertical farm.",
        "Understand — explain how lighting, HVAC, and CO2 interact.",
        "Apply — set environmental setpoints for a crop stage.",
        "Analyze — diagnose environmental drift from crop symptoms.",
      ],
      content: [
        { type: "paragraph", text: "LED lighting is the single largest technology investment and operating cost in vertical farming, typically representing 25-40% of total energy use. Modern horticultural LEDs achieve 2.5-3.0 micromol/J (photosynthetic photon efficacy), an 80% improvement since 2010. The two most important wavelengths: red (630-660nm) drives photosynthesis most efficiently and promotes flowering/fruiting; blue (440-470nm) controls vegetative growth, leaf thickness, and compactness." },
        { type: "paragraph", text: "Light Recipe Engineering: Each crop has an optimal light recipe defined by spectrum, intensity (PPFD in micromol/m2/s), and photoperiod (daily light integral, DLI in mol/m2/day). Lettuce: 150-200 PPFD, 14-16h photoperiod, DLI 12-17 mol/m2/day, blue:red ratio 1:4. Basil: 200-300 PPFD, 16-18h, DLI 16-22, higher blue for essential oil production. Strawberries: 200-400 PPFD, 12-16h, DLI 17-25, far-red for flowering induction. Microgreens: 100-200 PPFD, 16-18h, DLI 10-14, broad spectrum for fast growth. UV-B exposure (280-315nm, 1-3 hours/day) increases phytonutrient content (anthocyanins, flavonoids) by 20-40% -- premium positioning for health-conscious consumers." },
        { type: "paragraph", text: "Climate Control Systems: (1) Temperature: 18-24 C daytime, 15-18 C nighttime (10 C differential improves lettuce crispiness). HVAC systems are typically 30-40% of operating costs. (2) Humidity: 50-70% relative humidity. Too high (>75%) invites botrytis and powdery mildew; too low (<40%) causes tip burn and slow growth. Dehumidification is the largest energy cost in humid climates. (3) CO2 enrichment: ambient 420 ppm increased to 800-1200 ppm boosts photosynthesis 30-50%. Cost: $0.50-2.00/kg CO2, payback through 30-50% faster growth. (4) Airflow: horizontal airflow fans at 0.5-1.0 m/s across canopy prevents microclimatic humidity pockets and strengthens stems." },
        { type: "paragraph", text: "Automation Levels: Level 1 (Manual): hand seeding, manual nutrient mixing, visual inspection. One worker per 2,000-5,000 sq ft. Level 2 (Semi-automated): automated irrigation timers, basic environmental controls, manual harvest. One worker per 5,000-15,000 sq ft. Level 3 (Automated): robotic seeding/transplanting, automated nutrient dosing (EC/pH auto-dosing pumps), sensor-driven climate control. One worker per 15,000-50,000 sq ft. Level 4 (Fully automated): end-to-end automation from seeding to packaging, AI crop management, minimal human intervention. One worker per 50,000-100,000+ sq ft. 80 Acres Farms and Iron Ox operate at Level 4." },
        { type: "paragraph", text: "Energy Optimization: Energy is the #1 operating cost (40-60% of total). Strategies: (1) LED efficiency improvement (switching from 1.8 to 2.8 micromol/J saves 36% lighting energy). (2) Waste heat recovery (LED heat redirected to warm nutrient solution). (3) Off-peak electricity scheduling (run high-energy equipment during low-rate hours). (4) Solar/wind power purchase agreements (PPA) at $0.03-0.06/kWh. (5) Thermal energy storage (phase-change materials buffer temperature swings). (6) AI-driven dimming (reduce light during cloudy days when natural light contributes). Target: total energy cost below $0.15/kWh blended for commercial viability." },
        { type: "note", tone: "info", text: "The breakeven point for LED lighting technology was reached in 2020 when horticultural LED efficacy exceeded 2.5 micromol/J. At this efficiency, the energy cost per kilogram of lettuce produced dropped below $0.50 -- making vertical farming competitive with imported produce in urban markets." },
        { type: "code", text: "LIGHT RECIPE GUIDE BY CROP\n\nCrop       │ PPFD      │ Hours │ DLI     │ Spectrum     │ Notes\n───────────┼───────────┼───────┼─────────┼──────────────┼──────────\nLettuce    │ 150-200   │ 14-16 │ 12-17   │ Blue:Red 1:4 │ Low light OK\nBasil      │ 200-300   │ 16-18 │ 16-22   │ Higher blue  │ More oil\nStrawberry │ 200-400   │ 12-16 │ 17-25   │ Add far-red   │ Flowering\nMicrogreens│ 100-200   │ 16-18 │ 10-14   │ Broad/white  │ Fast growth\nTomato     │ 300-600   │ 14-18 │ 20-30   │ High red     │ High light\nCannabis   │ 400-800   │ 12-18 │ 30-50   │ Tunable      │ Max yield\n\nENERGY COST BREAKDOWN (typical vertical farm)\n──────────────────────────────────────────────\nComponent         │ % of Total │ Optimization Target\n──────────────────┼────────────┼─────────────────────\nLighting (LEDs)   │ 25-40%     │ <25% with 2.8 umol/J\nHVAC/dehumidify   │ 20-35%     │ Waste heat recovery\nPumps/circulation  │ 5-10%      │ Variable-speed drives\nAutomation/robots  │ 5-10%      │ Efficient motors\nOffice/other      │ 5-10%      │ LED office lighting\n──────────────────────────────────────────────\nTotal target: <$0.15/kWh blended for viability\n\nAUTOMATION LEVELS\n──────────────────\nLevel │ Description        │ Worker/sq ft  │ Investment\n──────┼────────────────────┼───────────────┼────────────\n1     │ Manual             │ 1:2-5K        │ $10-30/sqft\n2     │ Semi-automated     │ 1:5-15K       │ $30-60/sqft\n3     │ Automated          │ 1:15-50K      │ $60-120/sqft\n4     │ Fully automated    │ 1:50-100K+    │ $120-200/sqft" },
        { type: "video", caption: "One of the world's largest indoor farms uses advanced tech to build a more resilient food system.", url: "https://www.youtube.com/watch?v=mYdt6CAwKAY", summary: "A look inside one of the world's largest indoor farms. It shows how advanced tech helps build a more resilient food system." },
        { type: "video", caption: "Choosing the right light spectrum for hydroponic lettuce in vertical farms.", url: "https://www.youtube.com/watch?v=MEXzkLakox0", summary: "A guide to choosing the right light spectrum for hydroponic lettuce in vertical farms. It shows how light affects lettuce growth." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Agritecture Mushroom Farming Climate Control",
        url: "https://www.agritecture.com/blog/mushroom-farming-thrives-with-advanced-climate-control",
        note: "Automated environmental control boosting yields.",
        },
        {
        label: "UC Davis Controlled Environment Agriculture",
        url: "https://caes.ucdavis.edu/research/initiative/controlled-environment-agriculture",
        note: "Optimal conditions for indoor crop production.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of operating costs do HVAC and dehumidification systems typically represent in a vertical farm?", options: ["20-35% -- the second largest cost after lighting", "60-70%", "5%", "10-15%"], answerIndex: 0 },
          { question: "At what CO2 concentration does photosynthesis increase by approximately 30-50% above ambient levels?", options: ["420 ppm (normal air)", "800-1200 ppm -- the optimal enrichment range", "2000-3000 ppm", "CO2 has no measurable effect on indoor crop growth"], answerIndex: 1 },
          { question: "How many square feet can one worker manage at Level 4 (fully automated) vertical farming?", options: ["2,000-5,000 sq ft", "15,000-50,000 sq ft", "50,000-100,000+ sq ft with AI crop management", "Automation requires more workers, not fewer"], answerIndex: 2 },
          { question: "What is the target total energy cost per kWh for commercial vertical farming viability?", options: ["$0.50/kWh", "Energy cost is irrelevant to viability", "$0.01/kWh", "Below $0.15/kWh blended -- competitive with imported produce in urban markets"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Crop Selection & Business Models",
      objectives: [
        "Remember — list the criteria for choosing vertical farm crops.",
        "Understand — explain how crop cycle and price per square metre set viability.",
        "Apply — evaluate a crop’s fit for a vertical farm business.",
        "Create — build a crop and business plan for a facility.",
      ],
      content: [
        { type: "paragraph", text: "Crop selection is the single most important business decision in vertical farming. The wrong crop choice can turn a profitable operation into a money pit. The golden rule: choose crops with high value per square meter, fast turnover, and proven indoor performance." },
        { type: "paragraph", text: "Tier 1 -- Highest Value (recommended for new entrants): Microgreens (7-14 days to harvest, $25-50/lb retail, $1,500-2,500/m2/year revenue). Specialty herbs (basil, cilantro, mint, micro-basil: 21-28 days, $8-15/lb, $200-600/m2/year). Baby leaf lettuce (21-35 days, $3-6/lb, $150-300/m2/year). Edible flowers (nasturtium, viola: 30-45 days, $20-40/lb, $100-250/m2/year)." },
        { type: "paragraph", text: "Tier 2 -- Proven Commercial: Salad mix (14-21 day rotating harvest, $2-4/lb wholesale, $80-180/m2/year). Strawberries (60-90 days first pick, then continuous, $4-8/lb, $120-250/m2/year). Cherry tomatoes (90-120 days, $3-6/lb, $100-200/m2/year). Cucumbers (60-75 days, $1-3/lb, $60-120/m2/year). Bell peppers (90-120 days, $2-5/lb, $80-160/m2/year)." },
        { type: "paragraph", text: "Tier 3 -- Emerging/Niche: Cannabis (where legal, 60-90 days, $1,500-3,000/lb, highest revenue but regulatory complexity). Saffron (Crocus sativus, 18-month cycle, $1,000-5,000/lb, extremely high value but limited volume). Vanilla (3-year cycle, $200-600/lb, too slow for most operations). Specialty mushrooms (oyster, lion's mane: 14-21 days, $8-20/lb, excellent margin)." },
        { type: "paragraph", text: "Business Model Comparison: (1) B2B Restaurant Supply: Consistent volume contracts (50-200 lbs/week), lower margins ($2-4/lb wholesale) but guaranteed revenue. Most reliable cash flow. (2) Direct-to-Consumer (subscription boxes): Higher margins ($5-10/lb) but requires marketing, delivery logistics, and customer acquisition cost ($20-50/customer). (3) Farmers Market/Retail: Premium pricing ($4-8/lb) but inconsistent volume and weather-dependent foot traffic. (4) Food Service/Processing: Bulk pricing ($1-3/lb) but large volume commitments and longer payment terms. (5) Contract Growing: Produce for specific brands/retailers under their label -- lower margin but stable volume." },
        { type: "paragraph", text: "Financial Model: A 10,000 sq ft commercial vertical farm growing lettuce and herbs: Capital cost: $600K-1.2M (building, racking, lighting, HVAC, automation). Annual operating cost: $300K-500K (energy 35%, labor 25%, nutrients/seeds 10%, packaging 10%, overhead 20%). Annual revenue at $150/m2: $1.4M. Gross margin: 30-45%. Break-even: 18-30 months. Cash-on-cash return at maturity: 25-40%." },
        { type: "note", tone: "warn", text: "Never start a vertical farm with only a business plan and investor money. Start with a small pilot (container farm or spare room, $15-30K) to prove you can grow the crop, sell the crop, and make a margin. Many vertical farm failures came from scaling before unit economics were proven." },
        { type: "code", text: "CROP ECONOMICS COMPARISON\n\nCrop         │ Days │ $/lb    │ $/m2/yr  │ Cycles │ Margin\n─────────────┼──────┼─────────┼──────────┼────────┼────────\nMicrogreens  │ 7-14 │ 25-50   │ 1500-2500│ 25-50  │ 60-70%\nSpecialty herb│21-28│ 8-15    │ 200-600  │ 12-18  │ 50-60%\nBaby lettuce │21-35 │ 3-6     │ 150-300  │ 10-15  │ 40-55%\nStrawberries │60-90 │ 4-8     │ 120-250  │ 4-6    │ 35-50%\nCherry tomato│90-120│ 3-6     │ 100-200  │ 3-4    │ 30-45%\nBell pepper  │90-120│ 2-5     │ 80-160   │ 3-4    │ 25-40%\nCannabis*    │60-90 │ 1500-3K/lb│ 5000+  │ 4-6    │ 50-65%\n*Where legal\n\nBUSINESS MODEL COMPARISON\n──────────────────────────\nModel           │ Margin │ Volume   │ Risk   │ Best For\n────────────────┼────────┼──────────┼────────┼──────────\nB2B Restaurant  │ 30-40% │ High     │ Low    │ Stable cash\nDirect/Subscription│50-65%│ Medium │ Medium │ Premium brand\nFarmers Market  │ 40-55% │ Low-Med  │ Medium │ Local brand\nFood Service    │ 15-25% │ Very High│ Low    │ Volume play\nContract Growing│ 20-30% │ High     │ Low    │ Hands-off\n\n10,000 SQ FT FINANCIAL MODEL\n─────────────────────────────\nRevenue (lettuce + herbs @ $150/m2):  $1,400,000\nOperating costs:                      $400,000\nGross profit:                         $1,000,000\nGross margin:                         71%\nNet margin (after dep. + overhead):   30-45%\nBreak-even:                           18-30 months\nCash-on-cash return at maturity:      25-40%" },
        { type: "video", caption: "Vertical farms are failing — what we can learn from their mistakes.", url: "https://www.youtube.com/watch?v=Oo7DpNPR-tM", summary: "A TEDx talk by Nicholas Varas on why vertical farms are failing. It shares lessons from their mistakes." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "USDA ERS EIB-264 CEA Trends",
        url: "https://www.ers.usda.gov/sites/default/files/_laserfiche/publications/108221/EIB-264.pdf?v=46165",
        note: "Industry trends, crop categories and production data.",
        },
        {
        label: "ClearComfort CEA Business Models",
        url: "https://clearcomfort.com/guide-controlled-environment-agriculture-cea-types-requirements/",
        note: "Energy, labor and revenue for CEA operations.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many days does it take microgreens to reach harvest, and what is their typical revenue per square meter per year?", options: ["7-14 days to harvest, $1,500-2,500/m2/year -- the highest-value vertical farm crop", "120+ days, $50-100/m2/year", "28-35 days, $150-300/m2/year", "60-90 days, $120-250/m2/year"], answerIndex: 0 },
          { question: "Why should new vertical farm operators start with a small pilot before scaling?", options: ["Pilots are required by law", "To prove they can grow the crop, sell the crop, and make a margin before committing large capital -- many failures came from scaling before unit economics were proven", "Small farms are more profitable", "Investors require pilot data"], answerIndex: 1 },
          { question: "What is the typical break-even period for a well-run 10,000 sq ft commercial vertical farm?", options: ["3-6 months", "6-12 months", "18-30 months with $600K-1.2M capital investment", "5-7 years"], answerIndex: 2 },
          { question: "Which business model offers the highest margins but requires the most marketing effort?", options: ["Contract growing (20-30% margin)", "B2B restaurant supply (30-40% margin)", "Food service/processing (15-25% margin)", "Direct-to-consumer subscription boxes (50-65% margin but requires customer acquisition)"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Nutrient Solution Management & Water Quality",
      objectives: [
        "Remember — state the key nutrient solution parameters: pH, EC, and ratios.",
        "Understand — explain how water quality and solution chemistry affect yield.",
        "Apply — monitor and adjust a nutrient solution to specification.",
        "Analyze — trace a plant deficiency back to solution chemistry.",
      ],
      content: [
        { type: "paragraph", text: "In hydroponics, the nutrient solution IS the soil -- get it wrong and crops fail within days. Master three fundamentals: water quality (the blank canvas), nutrient formulation (the recipe), and monitoring discipline (the quality control). A well-managed nutrient solution produces 20-40% higher yields than a poorly managed one, even with identical genetics and lighting." },
        { type: "paragraph", text: "Water Source Quality: Well water with high bicarbonate (>200 ppm) pushes pH upward continuously, requiring constant acid dosing -- adding $0.10-0.30/gallon in pH-down chemicals. Municipal water with chloramine (not chlorine) kills beneficial root zone microbes and must be neutralized with sodium thiosulfate or vitamin C (ascorbic acid). RO (reverse osmosis) filtration gives you a blank slate (EC <0.1 mS/cm) so nutrient recipes are predictable. Cost: $0.02-0.05/gallon for RO. The investment pays for itself within 3 months through reduced pH correction costs and more consistent yields." },
        { type: "paragraph", text: "Nutrient Recipe Fundamentals: Plants need 16 essential elements. Macronutrients (>50 ppm): Nitrogen (N, 150-250 ppm for lettuce), Potassium (K, 150-300 ppm), Calcium (Ca, 150-250 ppm), Magnesium (Mg, 40-80 ppm), Phosphorus (P, 30-60 ppm), Sulfur (S, 30-70 ppm). Micronutrients (<5 ppm): Iron (Fe, 2-5 ppm), Manganese (Mn, 0.5-2 ppm), Zinc (Zn, 0.3-1 ppm), Boron (B, 0.3-0.5 ppm), Copper (Cu, 0.05-0.1 ppm), Molybdenum (Mo, 0.05 ppm), Chlorine (Cl, variable). Commercial pre-mixed nutrients (General Hydroponics, Masterblend, Jack's) simplify this for beginners. Advanced growers mix from individual salts for precise control and 40-60% cost savings." },
        { type: "paragraph", text: "pH Management: Most hydroponic crops thrive at pH 5.5-6.5 (the sweet spot where all 16 elements are soluble). Below 5.5: calcium and magnesium become unavailable (tip burn, interveinal chlorosis). Above 6.5: iron, manganese, and zinc precipitate out (yellowing new leaves). pH naturally drifts upward as plants absorb nitrate ions and release hydroxide. Correction: phosphoric acid (adds P) or nitric acid (adds N) for downward; potassium hydroxide for upward. Check pH 2x/day minimum; auto-dosing systems maintain +/-0.1 pH units." },
        { type: "paragraph", text: "EC (Electrical Conductivity) Management: EC measures total dissolved nutrients in mS/cm. Target ranges: seedlings 0.8-1.2, vegetative growth 1.2-1.8, flowering/fruiting 2.0-3.0 (for lettuce, keep at 1.2-1.6 throughout). EC rising = plants drinking more water than nutrients (increase nutrient concentration or dilute). EC dropping = plants consuming nutrients faster than water (increase concentration). Monitor daily; adjust in 0.2 mS/cm increments. Never change EC by more than 0.5 in one day -- shock causes leaf tip burn." },
        { type: "paragraph", text: "Temperature and Dissolved Oxygen: Nutrient solution temperature must stay at 18-20 C. Above 22 C: dissolved oxygen drops below 5 mg/L, Pythium root rot risk increases dramatically, and beneficial microbial activity declines. Below 16 C: nutrient uptake slows, growth rate drops 10-20%. Maintain dissolved oxygen above 6 mg/L using air stones, venturi injectors, or nanobubble generators. Solution chiller ($500-2,000) is essential in warm climates; heat is rarely needed in climate-controlled facilities." },
        { type: "note", tone: "info", text: "The single most common beginner mistake is not checking pH daily. A lettuce crop growing perfectly at pH 5.8 can show severe nutrient deficiency within 48 hours if pH drifts to 7.0 -- even though all nutrients are present in the solution. pH is the gatekeeper of nutrient availability." },
        { type: "code", text: "NUTRIENT SOLUTION MANAGEMENT CHEAT SHEET\n\nTARGET RANGES BY GROWTH STAGE\n─────────────────────────────\nStage        │ EC (mS/cm) │ pH     │ Temp (C) │ DO (mg/L)\n─────────────┼────────────┼────────┼──────────┼──────────\nSeedling     │ 0.8-1.2    │ 5.8-6.2│ 20-22    │ >6\nVegetative   │ 1.2-1.8    │ 5.8-6.2│ 18-22    │ >6\nFlowering    │ 1.8-2.5    │ 6.0-6.5│ 18-22    │ >6\nFruiting     │ 2.0-3.0    │ 6.0-6.5│ 18-20    │ >6\n\nMACRONUTRIENT TARGETS (lettuce, ppm)\n─────────────────────────────────────\nN: 150-250 │ P: 30-60 │ K: 150-300\nCa: 150-250 │ Mg: 40-80 │ S: 30-70\n\nWATER QUALITY BENCHMARKS\n─────────────────────────\nParameter │ Ideal      │ Acceptable │ Problem If\n──────────┼────────────┼────────────┼───────────\nEC        │ <0.3 mS/cm │ <0.8       │ >1.0 (too many salts)\npH        │ 6.5-7.5    │ 6.0-8.0    │ Drifts in solution\nBicarb.   │ <50 ppm    │ <150       │ >200 (pH instability)\nChloramine│ 0 ppm      │ <0.5       │ >1.0 (kills microbes)\nIron      │ <0.3 ppm   │ <1.0       │ >2.0 (staining)\n\nTROUBLESHOOTING QUICK GUIDE\n────────────────────────────\nSymptom               │ Likely Cause        │ Fix\n──────────────────────┼─────────────────────┼──────────────\nYellow lower leaves   │ Low N or low pH     │ Check N, raise pH\nBrown leaf tips       │ High EC or low Ca   │ Dilute, add Ca\nPurple stems/leaves   │ Low P or cool roots │ Check P, temp\nInterveinal yellowing │ Low Fe (high pH)    │ Lower pH, add Fe\nSlow growth           │ Low DO or high temp │ Aerate, cool\nSlimy roots           │ Pythium (warm + low │ Lower temp, H2O2\n                      │  O2)                │" },
        { type: "video", caption: "Managing nutrient solutions for hydroponics.", url: "https://www.youtube.com/watch?v=2T7FPdUXcco", summary: "Part one of a guide to managing nutrient solutions for hydroponics. It covers how to mix and adjust the nutrient solution." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "UF/IFAS Hydroponic Nutrient Management",
        url: "https://ask.ifas.ufl.edu/publication/HS388",
        note: "Water and nutrient delivery for hydroponic production.",
        },
        {
        label: "OSU Ohioline CEA Environmental Parameters",
        url: "https://ohioline.osu.edu/factsheet/hyg-5819",
        note: "CO2, temperature and humidity targets for growth.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What pH range keeps nutrients available for most hydroponic crops, and why does pH matter more than nutrient concentration?", options: ["8.0-8.5 -- alkaline prevents disease", "7.0-7.5 -- neutral is safest", "5.5-6.5 -- pH is the gatekeeper of nutrient availability; all 16 essential elements are soluble only in this range", "4.0-4.5 -- acidic is always better"], answerIndex: 2 },
          { question: "Why must nutrient solution temperature be kept below 20 C?", options: ["Warm water holds less dissolved oxygen (below 5 mg/L) and dramatically increases Pythium root rot risk", "Plants grow faster in warm water", "It only affects the taste of herbs", "To save electricity on cooling"], answerIndex: 0 },
          { question: "What is the single most common beginner mistake in hydroponic nutrient management?", options: ["Using too much fertilizer", "Not checking pH daily -- a crop at pH 5.8 can show severe deficiency within 48 hours if pH drifts to 7.0", "Using RO water", "Changing nutrients weekly"], answerIndex: 1 },
          { question: "How much cost savings can advanced growers achieve by mixing nutrients from individual salts versus using pre-mixed commercial nutrients?", options: ["5-10% savings", "10-20% savings", "40-60% cost savings with individual salts", "Pre-mixed is always cheaper"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Pest & Disease Control in Sealed Environments",
      objectives: [
        "Remember — list the pest and disease risks in sealed growing.",
        "Understand — explain why exclusion and sanitation beat treatment indoors.",
        "Apply — run a monitoring and hygiene program for a facility.",
        "Evaluate — judge when biological control fits an indoor farm.",
      ],
      content: [
        { type: "paragraph", text: "A sealed vertical farm should have zero pests -- until someone brings them in. The two entry vectors are people (clothing, hair, tools) and plant material (infected seedlings, contaminated growing media). Prevention is 100x easier and cheaper than cure. Most sealed facility operators never face a major pest outbreak if protocols are followed." },
        { type: "paragraph", text: "Biosecurity Protocol (Defense in Depth): (1) Double-door airlock entry with sticky mats at both doors. (2) Staff change into facility-only uniforms and shoe covers. (3) No outside plant material enters the growing area (including cut flowers, produce from other farms). (4) All incoming seeds/seedlings quarantined for 48-72 hours and inspected under magnification. (5) HEPA-filtered air intake (removes 99.97% of particles >0.3 microns -- captures fungal spores and insect eggs). (6) UV-C sterilization of tools between zones. (7) Weekly sticky trap monitoring (yellow for whitefly/aphids, blue for thrips) -- if traps show insects, investigate immediately." },
        { type: "paragraph", text: "Biological Control (Indoor Advantage): Biocontrol works better indoors than outdoors because there is no wind to blow predators away, no rain to wash them off, and no competing wild populations. Key beneficials: Phytoseiulus persimilis (predatory mite, 2-3 per leaf for spider mites, 2-week establishment), Encarsia formosa (parasitic wasp, 1-2 per plant for whitefly), Hypoaspis miles (predatory mite for fungus gnat larvae), Bacillus thuringiensis var. israelensis (Bti, mosquito dunks for fungus gnat larvae in growing media), Steinernema feltiae (entomopathogenic nematodes for thrips larvae). Release rates: 2-5x lower than outdoor recommendations because predators stay where released." },
        { type: "paragraph", text: "Common Indoor Crop Issues: (1) Botrytis (gray mold): thrives in high humidity (>75% RH) on dense canopies (basil, strawberry). Prevention: maintain 50-65% RH, increase airflow, avoid wetting leaves during irrigation, harvest promptly when mature. Treatment: remove affected plants immediately, improve ventilation. (2) Powdery mildew: white powdery spots on leaves, caused by high humidity + poor airflow. Prevention: same as botrytis. Treatment: potassium bicarbonate spray (1 tbsp/gallon water). (3) Tip burn (calcium deficiency): rapid growth under high light causes calcium transport failure in leaf margins. Prevention: increase airflow, reduce light intensity slightly, maintain consistent EC. (4) Root rot (Pythium): slimy brown roots, caused by warm solution (>22 C) + low dissolved oxygen. Prevention: keep solution at 18-20 C, maintain DO >6 mg/L. Treatment: hydrogen peroxide dip (3% solution, 5 minutes) for affected roots." },
        { type: "paragraph", text: "Sanitation Between Crops: Thorough sanitation prevents carryover of pathogens between crop cycles. Protocol: (1) Remove all plant debris (roots, leaves, media). (2) Wash surfaces with food-grade peracetic acid (PAA, 40-80 ppm) -- effective against bacteria, fungi, and biofilm. (3) Soak growing channels/trays in PAA solution for 30 minutes. (4) Rinse with clean water. (5) Allow to dry completely (UV-C exposure optional). Never use bleach (corrodes equipment, leaves residue harmful to next crop) or quaternary ammonium compounds (persistent residue). Cycle time between crops: 3-5 days for full sanitation." },
        { type: "note", tone: "warn", text: "NEVER use persistent chemical pesticides in a vertical farm. They contaminate recirculating nutrient solution, accumulate in plant tissue, create chemical residue on produce, and kill beneficial biocontrol organisms. If you cannot control a pest with biological methods and sanitation in a sealed facility, something is fundamentally wrong with your biosecurity protocol." },
        { type: "code", text: "INDOOR PEST & DISEASE MANAGEMENT\n\nBIOSECURITY CHECKLIST\n─────────────────────\n[ ] Double-door airlock entry\n[ ] Staff-only uniforms + shoe covers\n[ ] No outside plant material\n[ ] HEPA-filtered air intake\n[ ] UV-C tool sterilization\n[ ] Weekly sticky trap monitoring\n[ ] Seedling quarantine (48-72 hrs)\n\nBIOLOGICAL CONTROL AGENTS\n───────────────────────────\nAgent                  │ Target           │ Rate        │ Establish\n───────────────────────┼──────────────────┼─────────────┼──────────\nPhytoseiulus persimilis│ Spider mites     │ 2-3/leaf    │ 2 weeks\nEncarsia formosa       │ Whitefly          │ 1-2/plant   │ 2-3 weeks\nHypoaspis miles        │ Fungus gnat larvae│ 25/m2       │ 1 week\nSteinernema feltiae    │ Thrips larvae     │ 250K/m2     │ 1-2 weeks\nBti (mosquito dunks)   │ Fungus gnat larvae│ 1/4 puck/50L│ Immediate\n\nCOMMON PROBLEMS & SOLUTIONS\n─────────────────────────────\nProblem      │ Cause            │ Prevention        │ Treatment\n─────────────┼──────────────────┼───────────────────┼──────────────\nBotrytis     │ High RH + dense  │ 50-65% RH, airflow│ Remove + ventilate\nPowdery mild.│ High RH + still  │ Airflow, spacing  │ K bicarb spray\nTip burn     │ Rapid growth     │ Airflow, mod light│ Reduce light 10%\nPythium      │ Warm solution    │ 18-20C, DO >6mg/L │ H2O2 dip 3%\nAphids       │ Entry via person │ Biosecurity       │ ladybugs/Bti\n\nSANITATION BETWEEN CYCLES (3-5 days)\n──────────────────────────────────────\nDay 1: Remove debris, pre-wash\nDay 2: PAA soak (40-80ppm, 30 min)\nDay 3: Rinse, inspect, dry\nDay 4-5: Final inspection, replant\nNever use: bleach (corrodes), quats (residue)" },
        { type: "video", caption: "How we avoid pest disasters in the greenhouse — practical prevention tips.", url: "https://www.youtube.com/watch?v=tXEwJn-DeY4", summary: "Market gardening tips on avoiding pest disasters in the greenhouse. It covers practical prevention methods." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "UC IPM Integrated Pest Management",
        url: "https://ipm.ucanr.edu/",
        note: "Monitoring and managing pests in enclosed environments.",
        },
        {
        label: "Penn State Greenhouse IPM Scouting",
        url: "https://extension.okstate.edu/fact-sheets/ipm-scouting-and-monitoring-for-pests-in-commercial-greenhouses",
        note: "Systematic scouting for protected crop environments.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What are the two main pest entry routes into a sealed vertical farm?", options: ["Soil contamination", "LED lighting attracts insects", "Wind and rain -- always present", "People (clothing, tools) and incoming plant material -- the only entry vectors in a sealed facility"], answerIndex: 3 },
          { question: "Why does biological pest control work better indoors than outdoors?", options: ["No wind to blow predators away, no rain to wash them off, and no competing wild populations -- predators stay where released", "Indoor temperatures kill pests faster", "Biocontrol does not work indoors", "Indoor pests are weaker"], answerIndex: 0 },
          { question: "What should you NEVER use for sanitation between crop cycles in a vertical farm?", options: ["UV-C sterilization", "Bleach -- it corrodes equipment and leaves residue harmful to the next crop", "Clean water rinse", "Food-grade peracetic acid (PAA)"], answerIndex: 1 },
          { question: "What is the primary cause of Pythium root rot in hydroponic systems?", options: ["Too much light", "Warm nutrient solution above 22C combined with low dissolved oxygen below 5 mg/L", "Over-fertilization", "pH too low"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
