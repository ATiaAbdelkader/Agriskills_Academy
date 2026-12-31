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

export const extraCourse75: ExtraCourse = {
  title: "Sustainable Aquaponics Systems",
  description: "Design and operate aquaponic systems that combine fish farming and hydroponic plant production in a closed-loop sustainable ecosystem producing both protein and vegetables.",
  category: "Livestock & Aquaculture",
  priceCents: 0,
  durationMinutes: 36,
  instructor: "Dr. Michael Okafor",
  instructorTitle: "Aquaponics Systems Engineer",
  order: 75,
  modules: [
    {
      title: "Aquaponics Fundamentals",
      objectives: [
        "Remember — recall the core aquaponics principles and the ecosystem loop.",
        "Understand — explain how fish waste feeds plants and plants clean water for fish.",
        "Apply — size the basic fish-to-plant balance for a starter system.",
        "Evaluate — judge whether aquaponics fits a given market and site.",
      ],
      content: [
        { type: "paragraph", text: "Aquaponics is the integration of aquaculture (fish farming) and hydroponics (soilless plant cultivation) into a single symbiotic system. Fish excrete ammonia-rich waste that, once converted by bacteria, becomes natural fertilizer for plants. Plants filter and clean the water before it returns to the fish tank — creating a closed-loop ecosystem that uses 90% less water than soil farming and produces both protein and vegetables from a single integrated system." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=yhcAOE2JOVs",
          caption: "Starting your first aquaponics system — the basics.",
          summary: "The basics of starting your first aquaponics system. It covers the key ideas and what a new system needs.",
        },
        { type: "paragraph", text: "The nitrogen cycle is the biological engine driving every aquaponics system. Fish excrete ammonia (NH3/NH4+) through gills and decomposing waste. Nitrosomonas bacteria oxidize ammonia to nitrite (NO2-), which is still toxic. Nitrobacter bacteria further oxidize nitrite to nitrate (NO3-), which plants readily absorb as fertilizer. The cleaned water returns to the fish tank, completing the cycle. This entire process reaches biological equilibrium in 4-6 weeks during system cycling." },
        { type: "code", text: "NITROGEN CYCLE IN AQUAPONICS\n============================\n\nFish Feed (protein) --> Fish excrete NH3/NH4+ (ammonia)\n        |\n        v\nNitrosomonas bacteria: NH3 + 1.5 O2 --> NO2- + H2O + H+\n  (ammonia -> nitrite, requires >2 ppm O2)\n        |\n        v\nNitrobacter bacteria: NO2- + 0.5 O2 --> NO3-\n  (nitrite -> nitrate, slowest step in cycle)\n        |\n        v\nPlants absorb NO3- (nitrate) as primary nitrogen source\n        |\n        v\nClean water returns to fish tank\n\nEquilibrium reached: 4-6 weeks\nTarget: NH3 < 0.5 ppm, NO2- < 0.5 ppm, NO3- 20-150 ppm" },
        { type: "paragraph", text: "Fish Species Selection: Tilapia (Oreochromis niloticus) dominate commercial aquaponics — they grow to 500g in 6-9 months, tolerate 22-32°C, accept artificial feed, and handle high stocking densities. Catfish (Clarias gariepinus) are hardy, tolerate low oxygen, and thrive in warm climates. Trout (Oncorhynchus mykiss) command premium prices ($8-15/kg) but require cold water (12-18°C). Ornamental koi provide ongoing revenue without harvesting — attractive for educational and tourism-focused operations." },
        { type: "code", text: "FISH SPECIES COMPARISON FOR AQUAPONICS\n=======================================\n\nSpecies      | Temp (°C) | Growth   | FCR  | Harvest Time | Market Price\n-------------|-----------|----------|------|-------------|-------------\nTilapia      | 22-32     | Fast     | 1.6  | 6-9 months  | $3-6/kg\nCatfish      | 18-30     | Moderate | 1.8  | 8-12 months | $4-7/kg\nTrout        | 12-18     | Moderate | 1.5  | 12-18 mo    | $8-15/kg\nPerch        | 15-25     | Slow     | 1.7  | 12-14 mo    | $10-18/kg\nKoi/Ornament | 15-28     | Slow     | N/A  | Ongoing     | $5-50/fish\n\nFCR = Feed Conversion Ratio (kg feed per kg weight gain)\nLower FCR = more efficient conversion" },
        { type: "paragraph", text: "Plant Selection: Leafy greens dominate aquaponic production — lettuce, kale, Swiss chard, and basil thrive in the nitrogen-rich, slightly acidic water. Compact herbs (cilantro, mint, parsley) fetch premium prices per kg. Fruiting crops (tomatoes, peppers, cucumbers) require supplemental potassium and calcium, as fish waste alone provides insufficient levels for heavy fruiting. Strawberries and microgreens are emerging high-value crops." },
        { type: "note", tone: "info", text: "Key insight: Aquaponics produces 2-6x more food per square meter than conventional farming, but the real advantage is dual revenue streams — protein and vegetables from the same water, space, and labor input." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Extension OKState — Nitrification and Maintenance in Media Bed Aquaponics",
              url: "https://extension.okstate.edu/fact-sheets/nitrification-and-maintenance-in-media-bed-aquaponics",
              note: "Nitrogen cycling with and without fish in aquaponic systems.",
            },
            {
              label: "NMSU CR680 — Important Water Quality Parameters in Aquaponics",
              url: "https://pubs.nmsu.edu/_circulars/CR680/",
              note: "Ammonia excreted by fish transformed to nitrate by nitrifying bacteria.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the core biological process that makes aquaponics work?", options: ["Photosynthesis", "The nitrogen cycle via nitrifying bacteria", "Fermentation of organic matter", "Direct nutrient absorption from soil"], answerIndex: 1 },
          { question: "How much water does aquaponics use compared to conventional soil farming?", options: ["About the same amount", "50% less water", "90% less water", "More water due to evaporation"], answerIndex: 2 },
          { question: "Why is tilapia the most popular fish species for aquaponics?", options: ["It has the best taste", "It produces the most waste", "It is the cheapest fish to buy", "It grows fast, tolerates warm water, and handles high stocking densities"], answerIndex: 3 },
          { question: "What is the FCR (Feed Conversion Ratio) for tilapia in aquaponics?", options: ["0.5 - meaning it gains more weight than it eats", "1.0 - equal weight gain to feed", "1.6 - requires 1.6 kg feed per 1 kg weight gain", "3.0 - inefficient conversion"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "System Design & Components",
      objectives: [
        "Remember — name the main system components (tanks, filters, grow beds, pumps).",
        "Understand — how media, DWC, and NFT designs differ.",
        "Apply — design a system layout with correct component sizing.",
        "Analyze — troubleshoot flow and filtration bottlenecks.",
      ],
      content: [
        { type: "paragraph", text: "System architecture determines your success more than any other design choice. The three fundamental designs — media-based, NFT, and DWC — each optimize for different scales, crops, and operator skill levels. Media-based systems use expanded clay pebbles (LECA) in grow beds that serve triple duty as plant support, mechanical filter, and biofilter. NFT systems run a thin film of nutrient water through flat-bottomed channels — ideal for leafy greens at commercial scale. DWC (Deep Water Culture) suspends plants on floating rafts over deep nutrient-rich water — highest plant density and easiest to automate." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=uXZAcqTEAYk",
          caption: "Essential equipment guide for aquaponics systems.",
          summary: "An equipment guide for aquaponics systems. It shows the essential equipment for growers at all levels.",
        },
        { type: "code", text: "SYSTEM TYPE COMPARISON\n======================\n\n                     | Media-Based  | NFT          | DWC          | Hybrid\n---------------------|------------- |------------- |------------- |-------------\nBest for             | Beginners    | Commercial   | Commercial   | Full diet\nPlant support        | Media beds  | Channels     | Floating rafts| Mix\nBiofiltration        | Built-in     | Separate     | Separate     | Separate\nPlant density        | Low-Med      | Medium       | High         | Variable\nRoot vegetables      | Yes          | No           | No           | Partial\nMaintenance          | Low          | Medium       | Medium       | High\nStartup cost (m2)    | $50-100      | $30-60       | $40-80       | $80-150\nScalability          | Limited      | Excellent    | Excellent    | Good\n\nHybrid systems combine media beds (for biofiltration) with DWC or NFT (for production)." },
        { type: "paragraph", text: "Sizing Fundamentals: The golden ratio is 1 kg of fish per 5-10 liters of tank volume for home systems, or 1 kg per 5 liters for commercial operations. A 1000-liter (264-gallon) tank supports 50-80 tilapia fingerlings. Grow bed volume should equal or exceed 2x the fish tank volume for adequate biofiltration in media-based systems. For DWC and NFT, use separate biofilter tanks sized at 15-20% of total system volume." },
        { type: "code", text: "SYSTEM SIZING CALCULATOR\n========================\n\nInputs:\n- Fish tank volume: 1,000 liters\n- Stocking density: 20 kg/m3 (moderate) = 20 kg total fish\n- Feed rate: 2% body weight/day = 0.4 kg feed/day\n\nOutputs:\n- Grow bed area needed: 4-6 m2 (media) or 6-8 m2 (NFT/DWC)\n- Water pump: circulate full volume every 1-2 hours = 500-1000 L/hr\n- Aeration: 2-4 air stones, 4-8 LPM total airflow\n- Biofilter volume: 200-300 liters (if separate)\n- Daily water loss: 2-5% from evaporation/transpiration\n- Harvest yield: 15-25 kg fish per 6-9 months\n- Plant yield: 200-400 kg leafy greens per year\n\nRevenue estimate:\n  Fish: 20 kg x $5/kg = $100 per harvest cycle (2x/year)\n  Plants: 300 kg x $4/kg = $1,200/year\n  Total: ~$2,600/year from 1,000L system" },
        { type: "paragraph", text: "Critical Components: Fish tanks must be food-grade and opaque — UV exposure promotes algae growth that competes with plants for nutrients. Water pump sizing: circulate the entire tank volume 1-2 times per hour. Aeration is non-negotiable — dissolved oxygen must stay above 5 mg/L at all times; fish die below 3 mg/L. Plumbing should use food-grade PVC with unions at every connection for easy maintenance. A sump tank equalizes water levels and provides easy access for water quality testing." },
        { type: "note", tone: "warn", text: "Never use copper pipes, fittings, or algaecides in aquaponics — copper is toxic to fish at concentrations above 0.01 mg/L. Use food-grade PVC, PEX, or stainless steel 316L for all plumbing and structural components." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Extension OKState — Principles of Small-Scale Aquaponics",
              url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics",
              note: "Overview of principles and practices for small-scale aquaponic systems.",
            },
            {
              label: "Wongkiew 2017 — Nitrogen Transformations in Aquaponics (ScienceDirect)",
              url: "https://www.sciencedirect.com/science/article/abs/pii/S0144860916301510",
              note: "Major factors affecting nitrogen: pH, dissolved oxygen, hydraulic loading rate.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the recommended fish stocking density for commercial aquaponics?", options: ["20 kg per 1000 liters (20 kg/m3)", "100 kg per 1000 liters", "1 kg per 1000 liters", "5 kg per 1000 liters"], answerIndex: 0 },
          { question: "What is the minimum dissolved oxygen level required for aquaponics fish?", options: ["10 mg/L", "5 mg/L", "3 mg/L", "1 mg/L"], answerIndex: 1 },
          { question: "Which system type offers the highest plant density for commercial leafy green production?", options: ["NFT channels", "DWC deep water culture", "Vertical towers", "Media-based grow beds"], answerIndex: 1 },
          { question: "Why must aquaponics fish tanks be opaque?", options: ["Opaque tanks are cheaper", "To keep the water temperature stable", "To prevent algae growth from UV exposure", "Fish prefer darkness"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Operations, Troubleshooting & Business",
      objectives: [
        "Apply — run a daily operations checklist for feeding, water, and harvest.",
        "Analyze — diagnose common system failures from symptoms.",
        "Evaluate — compare production economics against standalone fish or plant farms.",
        "Create — an operations and business plan for a commercial aquaponic unit.",
      ],
      content: [
        { type: "paragraph", text: "Daily operations follow a rhythm: Feed fish 2-3% of total body weight daily, split into 2-3 meals. Test water parameters (pH, ammonia, nitrite, temperature) every morning. Inspect plants for nutrient deficiency symptoms and pests. Remove dead leaves and organic debris. Check pump flow rates and aeration output. A well-managed 200 m2 commercial aquaponics system requires 1-2 hours of daily labor once established." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=63pSsIRSSTk",
          caption: "Aquaponic system design mistakes — what not to copy.",
          summary: "A video on aquaponic system design mistakes. It shows common errors and warns what not to copy.",
        },
        { type: "code", text: "DAILY OPERATIONS CHECKLIST\n==========================\n\nMorning (30-45 min):\n[x] Feed fish 2-3% of body weight (split meals)\n[x] Test water: pH (6.8-7.2), ammonia (<0.5 ppm), nitrite (<0.5 ppm)\n[x] Record temperature (target: 24-28°C for tilapia)\n[x] Check dissolved oxygen (>5 mg/L)\n[x] Inspect pump flow rate and aeration bubbles\n[x] Visual fish health check (activity, color, appetite)\n\nMidday (15-20 min):\n[x] Inspect plant roots (white = healthy, brown = root rot)\n[x] Check for pest activity (undersides of leaves)\n[x] Remove any dead fish or plant material immediately\n[x] Top off water lost to evaporation (pH-adjusted)\n\nEvening (10-15 min):\n[x] Second feeding if splitting meals\n[x] Check for unusual fish behavior\n[x] Verify lights timer for grow area\n\nWeekly:\n[x] Test nitrate, potassium, iron, calcium, alkalinity\n[x] Clean pump intake filters\n[x] Inspect plumbing for leaks or blockages\n[x] Prune plant roots in NFT/DWC systems" },
        { type: "paragraph", text: "Troubleshooting Common Problems: pH swings are the #1 issue — nitrification naturally acidifies water (releases H+ ions), dropping pH 0.1-0.2 per week in new systems. Correct gently with calcium carbonate (raises pH slowly, adds calcium) or potassium hydroxide (faster correction, adds potassium). Never use baking soda long-term — it raises sodium levels. Ammonia spikes usually follow overfeeding or fish death — reduce feed by 50%, increase aeration, and test every 4 hours until stable." },
        { type: "code", text: "TROUBLESHOOTING DECISION MATRIX\n================================\n\nSymptom                 | Likely Cause          | Immediate Action\n------------------------|------------------------|-------------------------\npH dropping <6.5        | Nitrification acid     | Add CaCO3 or KOH\npH rising >7.5          | Over-buffering         | Add phosphoric acid\nAmmonia >1 ppm          | Overfeeding/dead fish  | Reduce feed 50%, aerate\nNitrite >1 ppm          | Bacterial imbalance    | Increase aeration, add salt\nFish gasping at surface | Low dissolved oxygen   | Add air stones, reduce temp\nYellow leaves (bottom)  | Potassium deficiency   | Add KOH (pH buffer + K+)\nInterveinal yellowing   | Iron deficiency        | Add chelated iron (DTPA)\nTip burn on lettuce     | Calcium transport      | Improve airflow, check temp\nBrown roots (DWC)       | Root rot / pythium     | Increase DO, add beneficial\nAlgae on grow beds      | Light reaching water   | Cover exposed water surfaces" },
        { type: "paragraph", text: "Integrated Pest Management: Conventional pesticides are prohibited — they kill fish and beneficial bacteria. Instead, use biological controls: predatory insects (ladybugs for aphids, parasitic wasps for whiteflies), companion planting (marigolds deter nematodes), physical barriers (insect mesh over grow beds), and microbial sprays (Bacillus thuringiensis for caterpillars is fish-safe). Neem oil at very low concentrations (0.5 mL/L) is generally fish-safe but test on a small section first. Prevention through system hygiene is always more effective than treatment." },
        { type: "paragraph", text: "Business Models: Direct-to-restaurant sales command 30-50% premiums for ultra-fresh, zero-mile, pesticide-free produce. Farmers market sales ($4-8/kg for mixed greens, $8-15/kg for specialty herbs). CSA subscriptions ($25-40/week for mixed fish + greens box). Educational tours and workshops ($25-50/person). Value-added products include fresh fish fillets ($10-15/kg vs $5/kg whole), processed pesto, and dried herbs. A well-run 200 m2 system generates $15-40 per square meter per year." },
        { type: "code", text: "COMMERCIAL AQUAPONICS FINANCIAL MODEL\n======================================\n\nStartup Costs (200 m2 greenhouse):\n  Fish tanks (4 x 2000L)           $2,000\n  Grow beds / NFT channels          $4,500\n  Pumps, plumbing, fittings         $2,500\n  Greenhouse structure              $8,000\n  Aeration system                   $1,200\n  Water test kits (initial)           $300\n  Fish fingerlings (200)              $400\n  Seeds and growing media             $500\n  Electrical installation            $1,500\n  Contingency (15%)                  $3,180\n  TOTAL STARTUP                   $24,080\n\nAnnual Operating Costs:\n  Fish feed (730 kg @ $1.50/kg)     $1,095\n  Electricity (12,000 kWh @ $0.12)  $1,440\n  Seeds and replacements              $600\n  Water (municipal makeup)            $240\n  Packaging and marketing             $800\n  Labor (10 hrs/wk x $15 x 52)     $7,800\n  TOTAL ANNUAL OPERATING           $11,975\n\nAnnual Revenue:\n  Fish (4 harvests x 40 kg x $5)    $800\n  Leafy greens (2,000 kg x $5)     $10,000\n  Herbs (200 kg x $12)             $2,400\n  Tours/workshops                     $2,000\n  TOTAL ANNUAL REVENUE            $15,200\n\n  NET PROFIT (Year 1)              $3,225\n  Payback period: ~7.5 years" },
        { type: "note", tone: "info", text: "Profitability improves dramatically when you optimize crop selection toward high-value greens (microgreens at $50-150/kg, specialty herbs at $15-30/kg) rather than commodity lettuce. A 200 m2 system focused on premium herbs can generate $25,000-40,000 annual revenue." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Frontiers — Integrated Nutrient and Feeding Optimization in Aquaponics",
              url: "https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2025.1681782/full",
              note: "Plants absorb biological nutrient wastes including ammonia, nitrite, and nitrate.",
            },
            {
              label: "PMC — Plant and Fish Production in Aquaponic Systems",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10579355/",
              note: "Study measuring water temperature, pH, EC, and dissolved oxygen in aquaponic systems.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much revenue can a well-run commercial aquaponics system generate per square meter per year?", options: ["$1-5 per m2/year", "$15-40 per m2/year", "$100-200 per m2/year", "$500+ per m2/year"], answerIndex: 1 },
          { question: "Why are conventional pesticides prohibited in aquaponics?", options: ["Plants in aquaponics never get pests", "Regulations specifically ban them", "They are too expensive for the scale", "They kill fish, beneficial bacteria, and contaminate the closed-loop water"], answerIndex: 3 },
          { question: "What is the most common water chemistry issue in aquaponics systems?", options: ["pH dropping below 6.5 due to nitrification", "Water temperature too high", "Excessive dissolved oxygen", "High nitrate levels"], answerIndex: 0 },
          { question: "What is the recommended approach to correct falling pH in aquaponics?", options: ["Add baking soda regularly", "Add calcium carbonate or potassium hydroxide gently", "Replace all system water", "Increase fish feeding rate"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Water Chemistry & the Nitrogen Cycle",
      objectives: [
        "Remember — describe the nitrogen cycle: ammonia to nitrite to nitrate.",
        "Understand — how bacteria, oxygen, and pH drive nitrification.",
        "Apply — test water chemistry and correct imbalances.",
        "Analyze — interpret water-test trends to prevent fish stress.",
      ],
      content: [
        { type: "paragraph", text: "Water chemistry is the nervous system of aquaponics — every parameter interacts with every other, and small changes cascade through the biological filter, fish health, and plant nutrition simultaneously. Mastering water chemistry transforms aquaponics from a finicky hobby into a reliable production system. The four critical parameters to understand are pH, ammonia/nitrite/nitrate dynamics, dissolved oxygen, and temperature — and how they all influence each other." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QGOrGdK3QjY",
          caption: "Aquaponics academy — the nitrogen cycle.",
          summary: "An Aquaponics Academy lesson on the nitrogen cycle. It explains how nitrogen moves through an aquaponic system.",
        },
        { type: "paragraph", text: "Ammonia exists in two forms depending on pH: un-ionized ammonia (NH3, highly toxic) and ionized ammonium (NH4+, relatively safe). At pH 7.0, roughly 1% of total ammonia is the toxic NH3 form; at pH 8.0, this jumps to 6%; at pH 9.0, it reaches 36%. This is why pH management is inseparable from ammonia management — a pH spike that seems harmless on its own can suddenly make existing ammonia levels lethal. Daily testing during the first 6 weeks, then 2-3 times per week once stable." },
        { type: "code", text: "AMMONIA TOXICITY BY pH AND TEMPERATURE\n=======================================\n\nUn-ionized ammonia (NH3) as % of total ammonia:\n\n        | Temp 15C | Temp 20C | Temp 25C | Temp 30C\n--------|----------|----------|----------|---------\npH 6.5  |   0.1%   |   0.2%   |   0.3%   |   0.5%\npH 7.0  |   0.4%   |   0.6%   |   0.9%   |   1.3%\npH 7.5  |   1.3%   |   1.8%   |   2.7%   |   3.8%\npH 8.0  |   4.0%   |   5.7%   |   8.2%   |  11.4%\npH 8.5  |  12.0%   |  16.7%   |  23.0%   |  30.5%\npH 9.0  |  32.0%   |  42.0%   |  53.0%   |  63.0%\n\nSafe zone: NH3 < 0.02 mg/L (USEPA criterion)\nAlarm level: NH3 > 0.05 mg/L (reduce feed immediately)\nLethal: NH3 > 0.2 mg/L for most aquaponics fish\n\nKey insight: A 1-unit pH increase at warm temperatures\ncan make ammonia 10-30x more toxic." },
        { type: "paragraph", text: "Dissolved oxygen (DO) is arguably more immediately dangerous than ammonia — fish can die within minutes if DO drops below 2 mg/L. Warm water holds less oxygen: at 20°C, saturation is ~9 mg/L; at 30°C, it drops to ~7.5 mg/L. Biological oxygen demand (BOD) from fish, bacteria, and decomposing matter consumes DO continuously. Plants add oxygen during light hours (photosynthesis) but consume it at night (respiration) — so DO is lowest just before dawn. This is why overnight aeration is critical." },
        { type: "code", text: "DISSOLVED OXYGEN MANAGEMENT\n===========================\n\nOxygen saturation by temperature (at sea level):\n  15°C: 10.1 mg/L    20°C: 9.1 mg/L\n  25°C: 8.3 mg/L     30°C: 7.5 mg/L\n\nMinimum requirements:\n  Fish:           > 5 mg/L (stress below 4, lethal below 2)\n  Nitrifying bacteria: > 2 mg/L (slow below 4)\n  Plants (roots): > 4 mg/L (root rot below 3)\n\nOxygen sources vs consumers:\n  SOURCES:                CONSUMERS:\n  - Surface agitation      - Fish respiration\n  - Air stones/diffusers   - Bacterial nitrification\n  - Waterfalls/weirs       - Plant root respiration (night)\n  - Plant photosynthesis   - Decomposing organic matter\n  - Water movement         - Algae\n\nCritical window: 2-6 AM when no photosynthesis occurs\nand all biological processes consume oxygen.\nAlways maintain aeration at full capacity overnight." },
        { type: "paragraph", text: "pH is the balancing act between three biological communities: fish prefer 6.5-8.0, plants absorb nutrients best at 5.5-6.5, and nitrifying bacteria work optimally at 7.0-8.0 but slow dramatically below 7.0. The practical compromise is 6.8-7.2. Natural acidification occurs because nitrification releases hydrogen ions — expect pH to drift down 0.1-0.2 per week in new systems. Correction strategy: use calcium hydroxide (Ca(OH)2) for slow, steady increases while adding calcium; use potassium hydroxide (KOH) for faster corrections while adding potassium — both are nutrients the plants need anyway." },
        { type: "note", tone: "warn", text: "Never use sodium bicarbonate (baking soda) as a long-term pH buffer in aquaponics. It raises sodium levels to toxic concentrations over time. Always use calcium carbonate, calcium hydroxide, or potassium hydroxide — these provide beneficial nutrients while buffering pH." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Texas A&M — Aquaponics Fish Species Selection",
              url: "https://mytexas.ag.tamu.edu/publications/aquaponics-fish-species-selection/",
              note: "Tilapia adapts well to tanks and tolerates high stocking densities.",
            },
            {
              label: "MDPI — Fish Welfare in Aquaponic Systems",
              url: "https://www.mdpi.com/2073-4441/9/1/13",
              note: "Review of fish welfare in relation to water quality, feed, and waste.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "At pH 8.0 and 25°C, approximately what percentage of total ammonia is in the highly toxic NH3 form?", options: ["53%", "23%", "8.2%", "0.3%"], answerIndex: 2 },
          { question: "Why is the pre-dawn period (2-6 AM) the most dangerous time for dissolved oxygen in aquaponics?", options: ["Bacteria stop working at night", "Fish are most active at night", "No photosynthesis occurs while biological consumption continues", "Water temperature drops to minimum"], answerIndex: 2 },
          { question: "What is the ideal pH range for most aquaponics systems?", options: ["5.5-6.0 (optimized for plants)", "6.8-7.2 (compromise between fish, plants, and bacteria)", "8.0-8.5 (optimized for bacteria)", "9.0-9.5 (alkaline conditions)"], answerIndex: 1 },
          { question: "Why should sodium bicarbonate not be used as a long-term pH buffer?", options: ["It lowers pH instead of raising it", "It promotes algae growth", "It is too expensive", "It raises sodium levels to toxic concentrations over time"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fish Selection, Stocking & Welfare",
      objectives: [
        "Remember — list fish species suited to aquaponics and their temperature needs.",
        "Apply — calculate stocking density for tank volume and filtration.",
        "Analyze — read fish behavior as an early welfare indicator.",
        "Evaluate — choose species by market, climate, and system size.",
      ],
      content: [
        { type: "paragraph", text: "Fish selection is the most consequential decision in aquaponics system design because it determines your temperature requirements, feeding costs, growth timeline, market price, and ultimately your profit margin. The mistake most beginners make is choosing fish by market price alone without accounting for heating/cooling costs, which can exceed the fish revenue for cold-water species in warm climates. Always select species that match your ambient environmental conditions first, then optimize for market value." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=MeYtUfBKwNo",
          caption: "How many fish for an aquaponics system — fish to grow bed ratio.",
          summary: "A guide to stocking fish in aquaponics and the fish-to-grow-bed ratio. It shows how many fish a system needs.",
        },
        { type: "paragraph", text: "Stocking density directly impacts every other system parameter. Higher density means more feed, more waste, higher ammonia production, greater oxygen demand, and faster biofilter loading. Home systems run conservatively at 10-20 kg of fish per 1,000 liters with simple aeration. Semi-commercial operations push 30-50 kg/m3 with supplemental oxygenation and solids removal. Intensive commercial systems reach 60-80 kg/m3 but require mechanical filtration, oxygen cones, and 24/7 monitoring — this is aquaculture territory, not typical aquaponics." },
        { type: "code", text: "STOCKING DENSITY STRATEGY\n=========================\n\nDensity Level   | kg/m3 | Aeration        | Filtration     | Risk Level\n----------------|-------|-----------------|----------------|------------\nConservative    | 10-20 | Air stones      | Media bed      | Low\nModerate        | 20-40 | Diffusers+pump  | Media + settling| Medium\nIntensive       | 40-60 | Oxygen cones    | Mechanical+bio | High\nSuper-intensive | 60-80 | Pure O2 injection| Full treatment | Very High\n\nFor each 10 kg of fish:\n- Feed: 200-300 g/day (at 2-3% BW)\n- Ammonia production: 2-4 g/day\n- Oxygen consumption: 10-15 g/day\n- Water volume needed: 500-1000 L\n- Biofilter volume: 50-100 L\n\nStart conservative, increase density only after\n6+ months of stable water parameters." },
        { type: "paragraph", text: "Fish welfare IS production management — stressed fish eat less, grow slower, convert feed poorly, and become susceptible to disease. Key welfare parameters: maintain DO above 5 mg/L, keep temperature within species-specific range (±2°C), feed consistent meals at the same times daily, remove uneaten food within 15 minutes, and never allow ammonia above 0.5 ppm. Fishbehavior is your earliest warning system — reduced feeding, surface gasping, flashing (rubbing against objects), or color change all signal problems before water tests confirm them." },
        { type: "code", text: "FISH HEALTH MONITORING GUIDE\n============================\n\nBehavioral Indicators:\n  Normal:     Active, eating eagerly, distributed in tank\n  Warning:    Reduced appetite, lethargic at surface\n  Critical:   Gasping, flashing, sitting on bottom, clamped fins\n\nVisual Health Signs:\n  Healthy:    Bright color, intact fins, clear eyes, no lesions\n  Concern:    Faded color, fin erosion, cloudy eyes\n  Disease:    White spots (ich), red sores, fungal tufts, pop-eye\n\nFeeding Response Test:\n  Feed expected amount, time how long to consume:\n  < 2 min:   Fish healthy, possibly underfed\n  2-5 min:   Normal healthy response\n  5-15 min:  Reduced appetite — check water quality\n  > 15 min:  Refusing food — investigate immediately\n\nQuarantine Protocol for New Fish:\n  Week 1: Separate tank, observe for disease\n  Week 2: Treat prophylactically (freshwater dip for marine)\n  Week 3: Monitor for stress indicators\n  Week 4: Integrate into main system if healthy" },
        { type: "paragraph", text: "Disease management in aquaponics is uniquely constrained because antibiotics and chemicals that treat fish can kill plants and beneficial bacteria. Prevention through quarantine, biosecurity, and excellent water quality is 10x more effective than treatment. The most common aquaponics fish diseases are ich (Ichthyophthirius multifiliis — white spots, treat with temperature increase to 30°C + 0.3% salt for 10 days), columnaris (bacterial — treat with potassium permanganate at 2 mg/L in isolated tank), and fungal infections (usually secondary to injury — improve water quality and add salt at 0.1%)." },
        { type: "note", tone: "info", text: "The most cost-effective disease prevention strategy is biosecurity: foot baths at greenhouse entries, dedicated nets per tank, no wild fish contact, quarantine for all new arrivals, and never sharing water between systems. One outbreak can wipe out an entire fish stock in 48-72 hours." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "ScienceDirect — Stocking Density Effects on Tilapia-Lettuce Aquaponics",
              url: "https://www.sciencedirect.com/science/article/pii/S2468550X21000381",
              note: "How stocking density affects growth performance and water quality in aquaponics.",
            },
            {
              label: "PMC — Optimization of Plant Nutrition in Aquaponics",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10821075/",
              note: "Effect of nutrient solution with microbial inoculum on plant growth and mineral composition.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the first and most important factor in selecting fish species for aquaponics?", options: ["Matching species temperature requirements to your climate and energy budget", "How fast the fish grows", "How many fish you can fit in one tank", "Market price per kilogram"], answerIndex: 0 },
          { question: "What happens when aquaponics systems are overstocked beyond the biofilter capacity?", options: ["Plants grow faster due to more nutrients", "Ammonia spikes and oxygen crashes stress or kill fish", "Nothing measurable happens", "The water becomes cleaner faster"], answerIndex: 1 },
          { question: "What is the recommended quarantine protocol for new fish before introducing them to the main system?", options: ["No quarantine needed for aquaponics fish", "Release directly into the main tank immediately", "4 weeks in a separate quarantine tank with observation and prophylactic treatment", "24 hours in a bucket then add them"], answerIndex: 2 },
          { question: "How should fish disease be managed in aquaponics systems?", options: ["Remove all plants and restart the system", "Increase fish feeding to boost immune systems", "Add antibiotics directly to the main system", "Focus on prevention through quarantine, biosecurity, and water quality"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Plant Nutrition & Deficiency Diagnosis",
      objectives: [
        "Remember — name essential plant nutrients and their deficiency symptoms.",
        "Understand — how iron, potassium, and calcium behave in aquaponic water.",
        "Apply — diagnose leaf symptoms against a deficiency key.",
        "Create — a plant nutrition and supplementation schedule.",
      ],
      content: [
        { type: "paragraph", text: "Aquaponics water is inherently rich in nitrogen (from fish waste) but naturally deficient in potassium, iron, calcium, and magnesium — the very nutrients that drive plant growth, disease resistance, and crop quality. Understanding which nutrients are abundant, which are limiting, and how to supplement them without disrupting fish health is the advanced skill that separates thriving commercial operations from struggling hobby systems. The key insight: you are managing two nutritional ecosystems (fish and plants) through a single water column." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9SotrCwqfHo",
          caption: "A beginner's guide to nutrient deficiency in plants.",
          summary: "A beginner's guide to plant nutrient deficiency. It shows how to spot common deficiencies in leaves.",
        },
        { type: "code", text: "NUTRIENT AVAILABILITY IN AQUAPONICS\n====================================\n\nNutrient     | Source              | Aquaponics Level | Supplementation\n-------------|---------------------|-------------------|------------------\nNitrogen (N) | Fish waste (NH3)    | Abundant         | None needed\nPhosphorus   | Fish feed/waste     | Adequate         | Rarely needed\nPotassium    | Fish feed (limited) | DEFICIENT        | KOH (pH buffer)\nCalcium      | Water source        | DEFICIENT        | CaCO3 or Ca(OH)2\nMagnesium    | Water source        | Often low        | MgSO4 (Epsom salt)\nIron         | Fish feed/waste     | DEFICIENT        | Chelated iron DTPA\nSulfur       | Fish feed           | Adequate         | MgSO4 covers this\nZinc         | Fish feed           | Usually adequate | ZnSO4 if needed\nCopper       | Fish feed (trace)   | VERY LOW         | CuSO4 (careful!)\nManganese    | Fish feed           | Low              | MnSO4 if needed\n\nPriority supplements:\n  1. Chelated iron (DTPA form, 2 mg/L monthly)\n  2. Calcium hydroxide (as pH buffer — adds Ca+)\n  3. Potassium hydroxide (as pH buffer — adds K+)\n  4. Epsom salt (5-10 mg/L for Mg+ if deficient)" },
        { type: "paragraph", text: "Deficiency diagnosis by visual pattern: Interveinal yellowing on NEW leaves signals iron deficiency — the most common aquaponics deficiency. Yellow leaf margins on OLDER leaves indicate potassium deficiency — especially in fruiting crops. Blossom end rot in tomatoes and tip burn in lettuce both indicate calcium transport issues, usually caused by inconsistent humidity or temperature swings rather than actual calcium shortage. Overall yellowing of older leaves suggests nitrogen depletion — rare in well-stocked systems but possible if fish biomass is low relative to plant density." },
        { type: "code", text: "PLANT DEFICIENCY DIAGNOSIS GUIDE\n=================================\n\nSymptom                          | Nutrient  | Fix\n---------------------------------|-----------|-----------------------------\nInterveinal yellowing (new leaf) | Iron      | Chelated iron DTPA, 2 mg/L\nYellow margins (older leaves)    | Potassium | KOH buffer or K2SO4\nBlossom end rot (tomatoes)       | Calcium   | CaCO3 buffer, consistent\n                                 |           | watering, airflow\nTip burn (lettuce edges)         | Calcium   | Improve airflow, reduce\n                                 |           | temperature swings\nPurple leaf undersides           | Phosphorus| Check pH (locks out at pH<5.5\n                                 |           | or >7.5), add bone meal\nGeneral yellowing (older leaves) | Nitrogen  | Increase fish stocking or\n                                 |           | reduce plant density\nBrown/dry leaf edges             | Potassium | K2SO4 or KOH supplementation\nWhite deposits on leaves         | Excess    | Reduce calcium, increase\n                                 | calcium   | aeration to boost transpiration\n\nPrevention: Test weekly for K, Ca, Fe, Mg.\nSupplement proactively rather than reacting to deficiency symptoms." },
        { type: "paragraph", text: "Crop selection and nutritional matching: Leafy greens (lettuce, kale, chard, bok choy) and herbs (basil, cilantro, mint) thrive on standard aquaponic water profiles because their nitrogen demand aligns with fish waste output. Fruiting crops (tomatoes, peppers, cucumbers, strawberries) demand 2-3x more potassium and calcium during fruit development — making them viable only with dedicated supplementation programs. Microgreens and sprouts require minimal nutrition and produce the highest revenue per square meter ($100-300/m2/year vs $20-50 for lettuce). Match your crop portfolio to your supplementation capacity and market demand." },
        { type: "note", tone: "warn", text: "Never add copper sulfate directly to aquaponics systems for plant supplementation — copper is extremely toxic to fish at concentrations above 0.01 mg/L. If copper deficiency appears in plants (rare), treat with tiny doses of copper glycinate chelate in a separate mixing tank first, and only add to the main system after dilution and testing." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "GoGreen — Managing Plant Nutrient Deficiencies in Aquaponics",
              url: "https://gogreenaquaponics.com/blogs/news/how-to-manage-plant-nutrient-deficiency-in-aquaponics",
              note: "Tips on identifying and balancing nutrient issues in aquaponic systems.",
            },
            {
              label: "Atlas Scientific — Detect, Analyze, and Treat Nutrient Deficiencies",
              url: "https://atlas-scientific.com/blog/nutrient-deficiency-in-plants/",
              note: "Plant nutrient deficiencies from pH issues and environmental factors.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which nutrient is most commonly deficient in aquaponics systems despite abundant fish waste?", options: ["Potassium, iron, and calcium", "Phosphorus", "Carbon dioxide", "Nitrogen"], answerIndex: 0 },
          { question: "What does interveinal yellowing on new leaves indicate in aquaponics?", options: ["Potassium deficiency", "Iron deficiency", "Nitrogen excess", "pH too high"], answerIndex: 1 },
          { question: "Why do fruiting crops like tomatoes require supplementation in aquaponics?", options: ["Fruiting plants need soil", "Fish waste contains toxins for fruiting plants", "Fish waste is abundant in nitrogen but insufficient in potassium and calcium for fruit development", "Tomatoes cannot grow in water"], answerIndex: 2 },
          { question: "What is the recommended form of supplemental iron for aquaponics and why?", options: ["Iron oxide (rust, naturally available)", "Metallic iron filings", "Ferrous sulfate (cheap but precipitates at high pH)", "Chelated iron DTPA (remains available across aquaponic pH range)"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    }
  ]
};
