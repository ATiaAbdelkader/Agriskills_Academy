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

export const extraCourse68: ExtraCourse = {
  title: "Regenerative Agriculture & Carbon Farming",
  description: "Learn regenerative farming practices that restore soil health, sequester carbon, and build resilient ecosystems while maintaining profitable operations.",
  category: "Sustainable Agriculture",
  priceCents: 0,
  durationMinutes: 41,
  instructor: "Dr. Sarah Mitchell",
  instructorTitle: "Regenerative Agriculture Researcher",
  order: 68,
  modules: [
    {
      title: "Principles of Regenerative Agriculture",
      objectives: [
        "Remember — state the principles of regenerative agriculture.",
        "Understand — explain how the principles rebuild soil and ecosystem function.",
        "Apply — assess a farm against the regenerative principles.",
        "Evaluate — judge which principle gives the fastest measurable gain.",
      ],
      content: [
        { type: "paragraph", text: "Regenerative agriculture goes beyond sustainability -- it actively restores and improves the land. While sustainable farming aims to maintain current conditions, regenerative farming seeks to rebuild soil health, increase biodiversity, enhance ecosystem services, and sequester atmospheric carbon. The goal is to leave the soil, water, and ecosystem in measurably better condition than you found them." },
        { type: "paragraph", text: "Five Core Principles (proven across 10,000+ farms globally): (1) Minimize soil disturbance -- reduce or eliminate tillage to preserve soil structure, fungal networks, and stored carbon. (2) Keep soil covered year-round -- use cover crops, mulch, or residue to protect against erosion, regulate temperature, and feed soil biology. (3) Maximize crop diversity -- rotations, polycultures, and cover crop mixes build diverse soil biology and break pest cycles. (4) Maintain living roots year-round -- living roots exude carbon compounds that feed soil microbes (40-60% of plant photosynthesis goes to roots). (5) Integrate livestock -- managed grazing stimulates plant growth, cycles nutrients, and mimics natural grassland ecosystems." },
        { type: "paragraph", text: "The Soil Crisis: Conventional agriculture has degraded 33% of global topsoil since 1975 (UN FAO). We lose 24 billion tonnes of fertile soil annually to erosion. At current rates, we have approximately 60 harvests left in many regions. But regenerative practices can reverse this: rebuilding soil organic matter at 0.4-1.2% per year, reducing erosion by 90%, increasing water infiltration by 50-200%, and restoring biodiversity." },
        { type: "paragraph", text: "Carbon Sequestration Potential: Agriculture can shift from a carbon source (10-12% of global GHG emissions = 5.5 Gt CO2e/year) to a carbon sink. Regenerative practices sequester 0.5-3 tonnes CO2/ha/year through: soil organic matter accumulation (0.3-1.0 tC/ha/yr), cover crop biomass (0.2-0.5 tC/ha/yr), reduced tillage emissions (0.2-0.5 tCO2e/ha/yr saved), and reduced synthetic fertilizer use (0.1-0.3 tCO2e/ha/yr saved). If applied to all global cropland (1.5 billion ha), regenerative agriculture could sequester 0.75-4.5 Gt CO2/year -- 15-80% of annual agricultural emissions." },
        { type: "paragraph", text: "Economic Evidence: The Rodale Institute's 40-year Farming Systems Trial shows organic regenerative systems match conventional yields after a 3-5 year transition, with 3-6x higher profit margins due to zero synthetic input costs. A 2021 study of 20 farms across the US Midwest found regenerative operations achieved 78% higher profits than conventional neighbors ($63.55/acre vs. $35.62/acre), primarily from 50-70% lower input costs." },
        { type: "note", tone: "info", text: "Regenerative agriculture is not a rigid protocol -- it's a set of principles adapted to local context. A regenerative farm in Iowa looks very different from one in Kenya or Australia. The key is applying the five principles in ways appropriate to your climate, soil, crops, and economics." },
        { type: "code", text: "REGENERATIVE AGRICULTURE: THE EVIDENCE\n\n5 CORE PRINCIPLES AND THEIR MECHANISMS\n\nPrinciple                │ Mechanism                │ Measurable Impact\n─────────────────────────┼──────────────────────────┼──────────────────\nMinimize soil disturbance │ Preserve soil structure  │ -90% erosion\n                         │ Protect fungal networks   │ +50-200% water infil.\nKeep soil covered        │ Reduce erosion/temperature│ -50-80% erosion\n                         │ Feed soil biology          │ +0.4-1.2% SOM/yr\nMaximize crop diversity   │ Break pest cycles         │ -30-50% pest pressure\n                         │ Diverse root exudates     │ +40-60% microbial biomass\nMaintain living roots    │ Feed soil biology year-round│ +0.3-1.0 tC/ha/yr\n                         │ Hold soil in place        │ -60-80% erosion\nIntegrate livestock      │ Mimic natural grasslands  │ +2-3x pasture productivity\n                         │ Cycle nutrients            │ Reduce fertilizer 30-50%\n\nRODALE INSTITUTE 40-YEAR TRIAL RESULTS\n\nMetric              │ Conventional │ Organic Regen │ Difference\n────────────────────┼──────────────┼───────────────┼─────────────\nCorn yield (avg)     │ 156 bu/acre  │ 148 bu/acre   │ -5% (closing)\nSoybean yield        │ 45 bu/acre   │ 43 bu/acre    │ -4% (closing)\nEnergy use           │ 100%         │ 45%           │ -55%\nProfit margin        │ 100%         │ 300-600%      │ +200-500%\nSoil organic matter  │ Declining    │ +0.3%/year    │ Improving\nWater infiltration   │ 100%         │ 150-200%      │ +50-100%\n\nCARBON SEQUESTRATION BY PRACTICE\n\nPractice               │ C Sequestered (tCO2e/ha/yr)\n───────────────────────┼──────────────────────────────\nNo-till only           │ 0.2-0.5\nCover crops only       │ 0.3-0.8\nNo-till + cover crops  │ 0.5-1.2\n+ Compost application  │ 0.8-2.0\n+ Managed grazing      │ 1.0-3.0\nFull regenerative stack│ 1.5-4.0\n\nECONOMIC COMPARISON (US Midwest, per acre)\n\nMetric              │ Conventional │ Regenerative  │ Savings/Gain\n────────────────────┼──────────────┼───────────────┼─────────────\nSeed + fertilizer   │ $180         │ $80-120       │ $60-100\nPesticides          │ $50          │ $0-15         │ $35-50\nFuel (tillage)      │ $35          │ $5-10         │ $25-30\nYield (corn)        │ $624 (160bu) │ $560-620      │ -$0-64\nCarbon credits      │ $0           │ $15-75        │ +$15-75\nPremium branding    │ $0           │ $0-200        │ +$0-200\n───────────────────────────────────────────────────────────\nNet income/acre     │ $356         │ $500-865      │ +$144-509" },
        { type: "video", caption: "What is regenerative agriculture? Its principles and practices explained simply.", url: "https://www.youtube.com/watch?v=fSEtiixgRJI", summary: "An explainer on regenerative agriculture. It covers the principles and practices in simple terms." },
        { type: "video", caption: "Watch: How Regenerative Agriculture Brings Life Back to the Land — Gabe Brown at TED.", url: "https://www.youtube.com/watch?v=4R7mX6pChSA", summary: "A TED talk by Gabe Brown on how regenerative agriculture brings life back to the land. He shares examples from his farm." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "NRCS Regenerative Pilot Program",
        url: "https://www.nrcs.usda.gov/programs-initiatives/regenerative-pilot-program",
        note: "USDA working definition of regenerative agriculture.",
        },
        {
        label: "Oklahoma State Regenerative Intro",
        url: "https://extension.okstate.edu/fact-sheets/regenerative-agriculture-an-introduction-and-overview",
        note: "Soil-cover and minimal-disturbance principles.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many core principles does regenerative agriculture have, and what is the key difference from sustainable farming?", options: ["3 principles; same as sustainable", "5 principles -- regenerative actively RESTORES and IMPROVES land, while sustainable aims to maintain current conditions", "7 principles; regenerative requires organic certification", "10 principles; requires government approval"], answerIndex: 1 },
          { question: "How much CO2 can full regenerative practices sequester per hectare per year?", options: ["50-100 tonnes", "10-20 tonnes", "0.5-3 tonnes through the combined stack of no-till, cover crops, diverse rotations, and managed grazing", "0.05-0.3 tonnes"], answerIndex: 2 },
          { question: "According to the Rodale Institute 40-year trial, how did organic regenerative profit margins compare to conventional?", options: ["Lower in all years", "Same as conventional", "3-6x higher after transition due to zero synthetic input costs", "Only higher during drought years"], answerIndex: 2 },
          { question: "What percentage of global topsoil has conventional agriculture degraded since 1975?", options: ["50%", "Less than 5%", "10%", "33% -- approximately 60 harvests left in many regions at current rates"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Cover Crops & Soil Health",
      objectives: [
        "Remember — list the functions of cover crops in soil health.",
        "Understand — explain how species, timing, and termination drive benefits.",
        "Apply — select and manage cover crops in a rotation.",
        "Create — design a cover crop system for a farm goal.",
      ],
      content: [
        { type: "paragraph", text: "Cover crops are the workhorse of regenerative agriculture -- planted between cash crop cycles to protect and improve soil. They prevent erosion, suppress weeds, fix nitrogen, add organic matter, improve water infiltration, and support the soil food web. A living root in the ground year-round feeds 1 billion bacteria and 200 million protozoa per teaspoon of healthy soil." },
        { type: "paragraph", text: "Cover Crop Categories and Functions: (1) Legumes (crimson clover, hairy vetch, field peas, cowpeas): Fix atmospheric nitrogen through rhizobial symbiosis -- 50-200 lbs N/acre depending on species and conditions. Crimson clover fixes 70-150 lbs N/acre. (2) Grasses (cereal rye, annual ryegrass, oats, sorghum-sudan): Produce massive biomass (2-6 tons dry matter/acre), excellent weed suppression through allelopathy (cereal rye), and extensive fibrous root systems that build soil structure. (3) Brassicas (tillage radish, mustard, rapeseed): Deep taproots (3-6 feet) break hardpan compaction, release glucosinolates that suppress soil pathogens, and scavenge deep nutrients. (4) Mixes (e.g., rye + crimson clover + tillage radish): Combine all benefits -- nitrogen fixation + biomass + compaction relief. Multi-species mixes with 6-8 species outperform monocultures by 20-40%." },
        { type: "paragraph", text: "Cover Crop Termination Methods: (1) Roller-crimping: A heavy roller with chevron-pattern blades flattens and crimps cover crop stems in one pass, creating a thick mulch layer. Requires cover crop at anthesis (flowering). Most effective with cereal rye + crimson clover mix. No herbicide needed. (2) Herbicide application: Glyphosate or paraquat for fast, complete termination. Simple but adds chemical cost and conflicts with organic systems. (3) Winterkill: Select species that naturally die in your climate's frost (oats, tillage radish in northern regions). Zero termination cost but limited species options. (4) Grazing: Livestock consume cover crops, providing feed value ($20-50/acre equivalent) and terminating the stand simultaneously. Requires careful stock density management." },
        { type: "paragraph", text: "Soil Biology and the Cover Crop Connection: Plant roots exude 20-40% of their photosynthesis as carbon compounds (sugars, organic acids, amino acids) into the rhizosphere -- feeding soil microbes. Diverse cover crop mixes produce diverse exudates that support diverse microbial communities. Mycorrhizal fungi extend root access by 100-1000x, cycling phosphorus and micronutrients. Bacteria produce plant-growth hormones (IAA, cytokinins) that boost cash crop growth. Protozoa and nematodes graze on bacteria, releasing plant-available nitrogen in a process called the microbial loop -- providing 50-80% of crop N needs in well-managed regenerative systems." },
        { type: "paragraph", text: "Cash Crop Integration: Cover crops must be terminated 2-4 weeks before cash crop planting to avoid allelopathic effects and allow mulch to settle. Planting into living cover (planting green) extends the cover crop's growing season by 2-4 weeks, adding 0.5-1.0 ton dry matter/acre of additional biomass. The cash crop seed must be placed in good seed-soil contact through the mulch -- no-till planters with coulters and row cleaners are essential. Trial results show planting green into cereal rye increases corn yield by 5-10% compared to early termination." },
        { type: "note", tone: "info", text: "Start with a simple cereal rye cover crop -- it is the most reliable, cheapest ($15-25/acre seed cost), and easiest to manage of all cover crops. It establishes in almost any condition, tolerates late planting, produces abundant biomass, and terminates easily with roller-crimper or frost. Add complexity (legumes, brassicas, multi-species mixes) as you gain 1-2 years of experience." },
        { type: "code", text: "COVER CROP SELECTION GUIDE\n\nSpecies         │ Type    │ N Fixed │ Biomass │ Taproot │ Best For\n────────────────┼─────────┼─────────┼─────────┼─────────┼───────────\nCrimson clover  │ Legume  │ 70-150  │ Medium  │ Shallow │ N fixation\nHairy vetch     │ Legume  │ 90-200  │ Medium  │ Medium  │ N + mulch\nField peas      │ Legume  │ 50-150  │ Medium  │ Shallow │ Quick cover\nCereal rye      │ Grass   │ None    │ 3-6 T   │ Fibrous │ Biomass + weed suppr.\nAnnual ryegrass │ Grass   │ None    │ 2-4 T   │ Deep    │ Compaction relief\nOats            │ Grass   │ None    │ 2-4 T   │ Shallow │ Quick, winterkill\nTillage radish  │ Brassica│ None    │ 1-2 T   │ 3-6 ft  │ Deep compaction\nMustard         │ Brassica│ None    │ 1-3 T   │ 2-4 ft  │ Biofumigation\n\nMULTI-SPECIES MIX RECIPES\n───────────────────────────\nMix Name        │ Species                        │ Seeding Rate\n────────────────┼────────────────────────────────┼──────────────\nQuick Start     │ Rye + Crimson Clover            │ 60 + 8 lbs/ac\nDeep Builder    │ Rye + Radish + Crimson Clover   │ 50 + 4 + 8 lbs\nFull Spectrum    │ Rye + Vetch + Radish + Mustard  │ 40 + 10 + 3 + 2 lbs\nSummer Mix      │ Sorghum-Sudan + Cowpeas + Sunnhemp│ 15 + 8 + 10 lbs\n\nTERMINATION METHODS COMPARISON\n\nMethod         │ Cost/acre │ Timing        │ Residue │ Organic?\n───────────────┼───────────┼───────────────┼─────────┼─────────\nRoller-crimper │ $5-10     │ At flowering  │ Mulch   │ Yes\nHerbicide      │ $8-15     │ Any time      │ None    │ No\nWinterkill     │ $0        │ After frost   │ Mulch   │ Yes\nGrazing        │ -$20-50*  │ Flexible      │ Short   │ Yes\n*Net income from animal weight gain" },
        { type: "video", caption: "Cover crops — the secret weapon for healthier soil.", url: "https://www.youtube.com/watch?v=3j5MRJeCoYs", summary: "A video on cover crops as a way to build healthier soil. It shows how cover crops improve soil." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "MCCC Selector Tools",
        url: "https://www.midwestcovercrops.org/selector-tools/",
        note: "Species selection by region and rotation goals.",
        },
        {
        label: "SARE Managing Cover Crops",
        url: "https://www.sare.org/resources/managing-cover-crops-profitably-3rd-edition/",
        note: "Establishment, termination and rotation integration.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many bacteria are in one teaspoon of healthy soil, and what do cover crops feed them with?", options: ["1 billion bacteria; they are fed by root exudates -- 20-40% of plant photosynthesis is released as carbon compounds into the rhizosphere", "1 trillion bacteria; they eat dead leaves", "10 billion bacteria; they need sunlight", "1 million bacteria; they eat fertilizer"], answerIndex: 0 },
          { question: "What do legume cover crops provide that grass cover crops do not?", options: ["More biomass", "Nitrogen fixation -- 50-200 lbs N/acre through rhizobial symbiosis in root nodules", "Better weed suppression", "Deeper root systems"], answerIndex: 1 },
          { question: "What is 'planting green' and what benefit does it provide?", options: ["Growing only green vegetables", "Planting on St. Patrick's Day", "Planting cash crops into still-living cover crops, extending the growing season by 2-4 weeks for 0.5-1.0 additional ton dry matter/acre", "Using green-dyed seed coating"], answerIndex: 2 },
          { question: "Why is cereal rye the recommended first cover crop for beginners?", options: ["It fixes the most nitrogen", "It has the deepest taproot", "It's the most expensive option", "It establishes in almost any condition, costs only $15-25/acre, tolerates late planting, produces abundant biomass, and terminates easily"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "No-Till Farming & Carbon Sequestration",
      objectives: [
        "Remember — define no-till and describe how it sequesters carbon.",
        "Understand — explain how disturbance and residue management build soil carbon.",
        "Apply — plan a no-till transition with correct equipment and residue handling.",
        "Analyze — troubleshoot compaction and nutrient stratification in no-till.",
      ],
      content: [
        { type: "paragraph", text: "No-till farming eliminates soil disturbance from plowing and disking. Seeds are planted directly into undisturbed soil with residue cover using specialized no-till planters. This preserves soil structure, fungal networks (mycorrhizae extend 100-1000x beyond root reach), and protects the carbon stored in soil aggregates. Combined with cover crops, no-till is the foundation of soil carbon sequestration." },
        { type: "paragraph", text: "Quantified Benefits: (1) Fuel costs reduced 50-80% (no tillage passes = no diesel for plowing, disking, or harrowing). (2) Tillage emissions eliminated: conventional tillage releases 1-3 tonnes CO2/ha/year from soil carbon oxidation and fuel combustion. (3) Water infiltration increases 50-100% within 3-5 years as soil structure improves and macropore networks develop (earthworm channels, old root channels, fungal hyphae). (4) Soil organic matter builds 0.1-0.4%/year (each 1% SOM increase adds 170,000 liters/ha water-holding capacity). (5) Earthworm populations increase 2-5x -- natural aeration engineers that create macropores reducing compaction." },
        { type: "paragraph", text: "Carbon Sequestration Mechanism: Tillage exposes soil organic matter to oxygen, accelerating microbial decomposition and releasing stored CO2. No-till preserves soil aggregates -- protective clumps of soil particles bound by fungal hyphae and organic compounds. Inside these aggregates, organic matter is protected from rapid decomposition, allowing long-term carbon storage. No-till alone sequesters 0.2-0.5 tCO2e/ha/year; combined with cover crops (0.3-0.8 tCO2e/ha/yr), the total reaches 0.5-1.2 tCO2e/ha/year." },
        { type: "paragraph", text: "Transition Challenges and Solutions: Years 1-3 typically see yield dips (5-15%) as soil biology rebuilds and root-zone moisture dynamics adjust. Solutions: (1) Start with well-drained fields (clay soils with poor drainage are hardest to transition). (2) Use cover crop mulch for weed management during transition. (3) Invest in a quality no-till planter with residue managers, seed firmers, and adjustable down pressure. (4) Expect weed shifts from annual to perennial species -- manage with cover crop competition and targeted herbicide. (5) Soil compaction from previous tillage dissipates naturally within 3-5 years through root growth and biological activity." },
        { type: "paragraph", text: "Carbon Credit Integration: Voluntary carbon markets (Verra VCS, Gold Standard, CAR) pay $15-30/tCO2e for verified soil carbon sequestration. A 500-hectare regenerative farm sequestering 0.8 tCO2e/ha/year generates 400 credits/year = $6,000-12,000 annual income from carbon alone. However, carbon payments alone rarely justify the transition cost ($20-40/ha in monitoring, sampling, and verification). The real economics stack: carbon payments + input savings ($30-60/ha) + premium pricing ($50-200/ha) + yield stability in drought years = $100-300/ha net benefit." },
        { type: "note", tone: "warn", text: "Carbon credits are NOT permanent without ongoing management. If you transition to no-till for 10 years (sequestering 8 tCO2e/ha), then revert to tillage, the stored carbon re-releases within 3-5 years. Carbon programs require permanence commitments (typically 20-40 years) and may impose reversal penalties if practices are abandoned." },
        { type: "code", text: "NO-TILL TRANSITION TIMELINE\n\nYear │ Soil Changes                          │ Yield Impact │ Actions\n─────┼───────────────────────────────────────┼──────────────┼─────────────\n1    │ Surface residue accumulates            │ -5 to -10%   │ Plant cover crops\n     │ Earthworm activity begins              │              │ Calibrate planter\n2    │ Fungal networks expanding              │ -3 to -8%    │ Add multi-species mix\n     │ Aggregate formation starts             │              │ Monitor compaction\n3    │ Water infiltration improving           │ 0 to -5%     │ Planting green\n     │ Nutrient cycling accelerating          │              │ Reduce fertilizer\n4    │ SOM measurably increasing              │ 0 to +5%     │ Full cover crop program\n     │ Root channels developing               │              │ Carbon baseline sample\n5+   │ Soil biology thriving                  │ +0 to +10%   │ Carbon credit enrollment\n     │ Self-regulating nutrient cycling        │              │ Reduced inputs 30-50%\n\nCARBON CREDIT ECONOMICS (500-hectare farm)\n\nRevenue Stream           │ Annual Income │ 10-Year Total\n─────────────────────────┼───────────────┼──────────────\nCarbon credits (0.8 t/ha)│ $6,000-12,000 │ $60-120K\nInput cost savings       │ $15,000-30,000│ $150-300K\nPremium branding         │ $0-25,000     │ $0-250K\nYield stability (drought)│ $5,000-15,000 │ $50-150K\n──────────────────────────────────────────────────────\nTotal annual benefit     │ $26,000-82,000│ $260-820K\nTransition cost          │ -$10,000-20K  │ -$20-40K (one-time)\nMonitoring cost          │ -$2,500-5,000 │ -$25-50K\n──────────────────────────────────────────────────────\nNet 10-year benefit      │               │ $215-730K" },
        { type: "video", caption: "Saskatchewan farmers embrace zero-till farming — the benefits are showing.", url: "https://www.youtube.com/watch?v=nr_VUz4ix-k", summary: "A video on Saskatchewan farmers who use zero-till farming. It shows the benefits that have appeared on their farms." },
        { type: "video", caption: "Watch: How No-Till Changes a Farm \u2014 what happens when tillage stops.", url: "https://www.youtube.com/watch?v=hNyu4_RWGZo", summary: "A video on how no-till changes a farm. It shows what happens when tillage stops." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Penn State No-Till & Healthy Soils",
        url: "https://extension.psu.edu/no-till-farming-and-healthy-soils-work-hand-in-hand/",
        note: "Residue and biology replacing tillage.",
        },
        {
        label: "NC State No-Till Management",
        url: "https://soilmanagement.ces.ncsu.edu/tillage-management/no-till/",
        note: "OM structure and microbial benefits.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How long does the no-till yield transition period typically last, and what causes the initial yield dip?", options: ["2-3 years with 5-15% yield dip as soil biology rebuilds and root-zone moisture dynamics adjust", "5-10 years -- always a major loss", "Immediate results -- no transition period", "6 months -- just equipment adjustment"], answerIndex: 0 },
          { question: "How much CO2/ha/year does no-till eliminate from tillage emissions, and why does it sequester carbon?", options: ["0.1-0.5 tonnes -- because roots grow deeper", "1-3 tonnes from eliminated fuel + oxidation; carbon is preserved in soil aggregates protected from decomposition", "10-20 tonnes -- because plants grow bigger", "50 tonnes -- because of photosynthesis"], answerIndex: 1 },
          { question: "Why are carbon credits NOT permanent without ongoing management?", options: ["Carbon credits last forever", "Stored carbon re-releases within 3-5 years if practices are abandoned, requiring 20-40 year permanence commitments", "Carbon credits expire every year", "Only permanent if the farmer owns the land"], answerIndex: 1 },
          { question: "What is the total net 10-year financial benefit of transitioning a 500-hectare farm to regenerative no-till?", options: ["$10-20K total", "$50-100K total", "$215-730K total from stacked benefits (carbon + input savings + premiums + yield stability minus transition and monitoring costs)", "$1M+ guaranteed"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Integrating Livestock & Economic Viability",
      objectives: [
        "Remember — describe how livestock integrate into regenerative systems.",
        "Understand — explain how grazing cycles nutrients across the farm.",
        "Apply — plan livestock integration that matches forage and soil needs.",
        "Evaluate — judge the economics of adding livestock to a cropping farm.",
      ],
      content: [
        { type: "paragraph", text: "Managed livestock grazing is the missing piece in many regenerative systems. When properly managed, livestock mimic the ecological role of wild herbivores (bison, wildebeest) that co-evolved with grasslands. Short, intense grazing followed by long recovery periods stimulates grass growth by 2-3x, cycles nutrients through manure distribution, breaks pest and disease cycles, and stimulates deep root growth for carbon sequestration." },
        { type: "paragraph", text: "Adaptive Multi-Paddock (AMP) Grazing: The core innovation is moving livestock frequently (daily or every 2-3 days) through small paddocks with high stock density. This mimics the predator-prey dynamic of wild herds: animals are bunched together for intense impact, then moved before overgrazing. Recovery periods of 30-90 days allow full regrowth. Key metrics: (1) Stock density during grazing: 100,000-300,000 lbs/acre (vs. continuous grazing at 5,000-20,000 lbs/acre). (2) Grazing period: 1-3 days per paddock. (3) Recovery period: 30-90 days (varies by season and growth rate). (4) Residual: never graze below 4 inches -- 50% removal rule preserves root energy reserves." },
        { type: "paragraph", text: "Stacking Enterprises for Multiple Revenue Streams: (1) Cattle graze cover crops in fall/winter -- providing $20-50/acre in feed value while terminating the cover crop and distributing manure. (2) Chickens follow cattle 3-5 days later -- scratching through manure for insects, spreading it evenly, providing pest control, and producing $3-5/dozen eggs at premium pasture-raised prices. (3) Cash crop (corn, soybeans) planted into the mulch and manure residue -- benefiting from free nitrogen (2-4 tons manure/acre = 50-100 lbs available N) and improved soil biology. This stacking generates 3-4 revenue streams from the same acreage." },
        { type: "paragraph", text: "Economic Analysis: Regenerative farms typically see 30-50% reduction in input costs within 3-5 years: (1) Fertilizer: cover crop N fixation (50-200 lbs/acre) + livestock manure reduce synthetic N needs by 40-80%. (2) Fuel: no-till eliminates 2-3 tractor passes per field, saving $25-40/acre. (3) Pesticides: diverse rotations and beneficial insect habitat reduce pest pressure 30-50%, saving $15-30/acre. (4) Herbicides: cover crop mulch suppresses weeds, reducing herbicide use 30-60%. Revenue diversification through carbon credits, premium 'regenerative' branding (10-30% price premium), livestock sales, and agritourism builds financial resilience against weather and market volatility." },
        { type: "paragraph", text: "Transition Economics: Year 1 costs increase (cover crop seed $15-30/acre, new planter equipment $15-30K, learning curve inefficiencies). Years 2-3 costs begin declining as input reductions materialize. By Year 3-5, regenerative operations consistently outperform conventional neighbors in net income. The financial 'valley' during transition can be bridged with: government EQIP/CSP payments ($20-50/acre for cover crops and no-till), carbon credit advance payments, premium market access, and patience." },
        { type: "note", tone: "info", text: "The 50% residual rule is non-negotiable for successful managed grazing. Never graze below 4 inches (or 50% of vegetation height). Overgrazing (removing >60%) kills root systems, exposes soil, and triggers weed invasion. Recovery time is more important than grazing intensity -- a well-recovered pasture supports more total animal days per year than one that is continuously grazed." },
        { type: "code", text: "AMP GRAZING MANAGEMENT PROTOCOL\n\nKEY PARAMETERS\n──────────────\nParameter          │ Target           │ Why\n───────────────────┼──────────────────┼─────────────────\nStock density      │ 100-300K lbs/acre│ Intense impact\nGrazing period     │ 1-3 days/paddock │ Prevent overgrazing\nRecovery period    │ 30-90 days       │ Full root regrowth\nResidual height    │ >4 inches (50%)  │ Preserve root energy\nPaddock size       │ 1-5 acres        │ Daily move frequency\n\nGRAZING SEQUENCE (stacked enterprises)\n──────────────────────────────────────\nWeek 1-2: Cattle graze cover crop (fall/winter)\nWeek 3-4: Chickens follow (scatter manure, eat insects)\nWeek 5+:  Rest period (soil biology recovery)\nSpring:   Plant cash crop into mulch + manure residue\n\nREVENUE STACKING (per acre, annual)\n──────────────────────────────────────\nRevenue Source          │ Conventional │ Regenerative\n────────────────────────┼──────────────┼─────────────\nCash crop               │ $350-500     │ $300-480\nLivestock feed value    │ $0           │ $20-50\nEggs (pasture-raised)   │ $0           │ $30-60\nCarbon credits          │ $0           │ $15-75\nPremium branding        │ $0           │ $50-200\n────────────────────────┼──────────────┼─────────────\nTotal revenue           │ $350-500     │ $415-865\nInput costs             │ $250-350     │ $100-175\nNet income              │ $100-150     │ $315-690\n\nINPUT COST REDUCTIONS (3-5 year transition)\n─────────────────────────────────────────────\nInput Category │ Savings/acre │ Mechanism\n───────────────┼──────────────┼───────────────────────\nNitrogen       │ $30-60       │ Cover crop N + manure\nFuel (no-till) │ $25-40       │ Eliminated tillage passes\nPesticides     │ $15-30       │ Beneficial insect habitat\nHerbicides     │ $10-25       │ Cover crop mulch suppression\n───────────────┼──────────────┼───────────────────────\nTotal savings  │ $80-155/acre │ Compounds over time" },
        { type: "video", caption: "Rotational grazing and regenerative agriculture with livestock.", url: "https://www.youtube.com/watch?v=9WEHenvOWy4", summary: "A video on rotational grazing and regenerative agriculture with livestock. It shows how moving animals supports soil and pasture." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Johnson 2022 AMP Grazing Soil Food Webs",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9306548/",
        note: "Adaptive multi-paddock vs continuous: biological effects.",
        },
        {
        label: "USDA ARS AMP Rotational Grazing",
        url: "https://www.ars.usda.gov/ARSUserFiles/30123025/Publications/2023/Augustine%20et%20al.%202023%20AEE_AMP%20alters%20foraging%20behavior%20and%20grazing%20distribution.pdf",
        note: "Ranch-scale comparison of management on distribution.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can regenerative farms reduce input costs within 3-5 years, and through what mechanisms?", options: ["No reduction -- regenerative always costs more", "50-70% by going organic", "5-10% from smaller equipment", "30-50% from reduced fertilizer (cover crop N + manure), fuel (no-till), pesticides (beneficial insects), and herbicides (cover crop mulch)"], answerIndex: 3 },
          { question: "What is the '50% residual rule' in managed grazing and why is it non-negotiable?", options: ["Never remove more than 50% of vegetation height -- overgrazing kills root systems, exposes soil, and triggers weed invasion", "Feed animals 50% concentrate and 50% forage", "Grazing paddocks must be 50% of total farm area", "Animals must eat 50% of their body weight daily"], answerIndex: 0 },
          { question: "How does stacking cattle + chickens + cash crops generate multiple revenue streams from the same acreage?", options: ["It doesn't -- more enterprises means more costs", "Cattle provide $20-50/acre feed value + manure, chickens provide $30-60/acre egg income + pest control, cash crop benefits from free N and improved soil", "Only one enterprise can be profitable at a time", "Stacking requires three times the land"], answerIndex: 1 },
          { question: "What financial support is available to bridge the transition 'valley' during years 1-3?", options: ["Only organic certification support", "No support exists", "EQIP/CSP government payments ($20-50/acre), carbon credit advance payments, premium market access, and patience", "Bank loans at 20% interest"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Measuring Soil Carbon & MRV",
      objectives: [
        "Remember — define MRV: measurement, reporting, and verification.",
        "Understand — explain how soil carbon is sampled and quantified.",
        "Apply — plan a sampling design for a carbon project.",
        "Evaluate — judge the credibility of a carbon measurement claim.",
      ],
      content: [
        { type: "paragraph", text: "You cannot sell what you cannot measure. Soil organic carbon (SOC) measurement is the foundation of carbon farming -- it establishes your baseline, tracks sequestration progress, and provides the verification that carbon credit buyers demand. Accurate measurement requires understanding sampling design, laboratory methods, and the emerging remote sensing alternatives." },
        { type: "paragraph", text: "Physical Soil Sampling Protocol: (1) Stratify fields into zones by soil type, topography, and management history (high-variability zones need more samples). (2) Collect 15-30 cores per zone at 0-30 cm depth (the primary carbon storage zone). (3) Composite 5-10 cores per sample location into one representative sample (reduces spatial variability). (4) Measure bulk density with a known-volume corer (critical for converting % carbon to tonnes/ha). (5) Air-dry, grind, and analyze by dry combustion (Dumas method) -- the gold standard, accuracy +/-0.1% C. Cost: $10-25/sample at commercial labs." },
        { type: "paragraph", text: "Calculating Carbon Stocks: SOC stock (tonnes C/ha) = SOC% x Bulk Density (g/cm3) x Depth (cm) x 0.1. Example: 2.5% C x 1.35 g/cm3 x 30 cm x 0.1 = 10.1 tonnes C/ha. Convert to CO2e: 10.1 x 3.67 = 37.1 tonnes CO2e/ha. To calculate sequestration rate: measure SOC at baseline and again after 3-5 years, calculate the difference, divide by years. A change from 10.1 to 12.5 tC/ha over 5 years = 0.48 tC/ha/yr = 1.76 tCO2e/ha/yr sequestration rate." },
        { type: "paragraph", text: "MRV (Measurement, Reporting, Verification): Carbon credit programs require independent verification. The MRV process: (1) Measurement: your soil sampling and lab analysis (described above). (2) Reporting: submit data in program-prescribed formats including sampling locations (GPS), dates, methods, and results. (3) Verification: third-party auditor (e.g., SCS Global, Earthworm Foundation) reviews your sampling protocol, validates field evidence (photos, farm records), and confirms modeled sequestration rates match measured data. Verification cost: $3,000-10,000 per project per verification cycle (every 3-5 years)." },
        { type: "paragraph", text: "Emerging Measurement Technologies: (1) Mid-infrared (MIR) spectroscopy: measures SOC from soil scan ($3-8/sample, 30-second measurement, R2 0.85-0.92 vs. dry combustion). (2) Vis-NIR portable scanners ($500-5,000): field-deployable, accuracy 80-90% of lab methods. (3) Satellite-based SOC estimation (Sentinel-2 + ML models): landscape-scale monitoring at 10-30m resolution, accuracy 60-75% -- useful for monitoring trends, not absolute values. (4) Eddy covariance towers: continuous CO2 flux measurement for ecosystem-level carbon accounting ($100K+ setup). (5) DNA metabarcoding: measures microbial community composition as a proxy for soil health and carbon cycling capacity." },
        { type: "paragraph", text: "Cost Reduction Strategy: The biggest barrier to small-farm carbon credit participation is MRV cost ($5-15/ha/year). Solutions: (1) Group verification -- 10-50 neighboring farms share one verification audit, reducing per-farm cost to $1-3/ha/year. (2) Remote sensing tiers -- use satellite models for annual monitoring, physical sampling only every 3-5 years for calibration. (3) Stratified sampling -- fewer samples in homogeneous zones, more in variable zones. (4) Digital MRV platforms (Regrow, Perennial, CarbonSpace) automate data collection, modeling, and reporting." },
        { type: "note", tone: "info", text: "The most common mistake in soil carbon measurement is sampling without bulk density. A soil with 3% organic matter and bulk density 1.0 g/cm3 stores LESS carbon per hectare than the same 3% with bulk density 1.4 g/cm3 (because the denser soil has more total mass per volume). Always measure bulk density alongside SOC%." },
        { type: "code", text: "SOIL CARBON MEASUREMENT PROTOCOL\n\nSAMPLING DESIGN\n────────────────\nZone by: soil type, topography, management history\nSamples per zone: 15-30 cores (5-10 composited per location)\nDepth: 0-30 cm (primary storage zone)\nSpacing: 1 per 2-5 hectares\nGPS-tag every sample location\n\nCARBON STOCK CALCULATION\n─────────────────────────\nSOC stock (tC/ha) = SOC% x Bulk Density x Depth x 0.1\nExample: 2.5% x 1.35 g/cm3 x 30cm x 0.1 = 10.1 tC/ha\nCO2e: 10.1 x 3.67 = 37.1 tCO2e/ha\n\nSEQUESTRATION RATE\n───────────────────\n(SOC final - SOC baseline) / years = rate (tC/ha/yr)\nExample: (12.5 - 10.1) / 5 = 0.48 tC/ha/yr = 1.76 tCO2e/ha/yr\n\nMEASUREMENT METHODS COMPARISON\n\nMethod         │ Cost    │ Accuracy │ Speed    │ Scale\n───────────────┼─────────┼──────────┼──────────┼─────────\nDry combustion │ $10-25  │ Gold std.│ 3-5 days │ Single\nMIR scan       │ $3-8    │ 85-92%   │ 30 sec   │ Lab\nPortable NIR   │ $0.10   │ 80-90%   │ 10 sec   │ Field\nSatellite ML  │ Free    │ 60-75%   │ Real-time│ Global\nEddy covariance│ $100K+  │ Flux     │ Continuous│ Site\n\nMRV PROCESS (3-5 year cycle)\n\nStep 1: Baseline sampling + lab analysis ($5-15/ha)\nStep 2: Practice-change documentation (farm records)\nStep 3: Modeling (COMET-Farm, DayCent) for expected sequestration\nStep 4: Resampling at 3-5 year intervals ($3-10/ha)\nStep 5: Third-party verification audit ($3-10K per project)\nStep 6: Credit issuance (verified tonnes x market price)\n\nCOST REDUCTION STRATEGIES\n───────────────────────────\nStrategy              │ Cost Reduction\n──────────────────────┼────────────────\nGroup verification    │ 60-80% per farm\nRemote sensing tiers  │ 40-60% monitoring\nStratified sampling   │ 30-50% sampling\nDigital MRV platforms │ 20-40% labor" },
        { type: "video", caption: "Soil organic carbon \u2014 what it is and how we measure it.", url: "https://www.youtube.com/watch?v=qJ4PPXmui_c", summary: "An explainer on soil organic carbon. It covers what soil organic carbon is and how it is measured." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Brummitt 2024 MRV from Carbon Credit Issuances",
        url: "https://www.sciencedirect.com/science/article/pii/S0301479724022709",
        note: "Solutions and insights for agricultural MRV.",
        },
        {
        label: "ESA SatMRV Satellite SOC Monitoring",
        url: "https://business.esa.int/projects/satmrv",
        note: "Scalable SOC sampling plans and maps.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does MRV stand for in carbon farming, and why is it required?", options: ["Minimum Required Volume -- crop production standard", "Multi-Region Validation -- environmental monitoring", "Maximum Return Value -- required by tax law", "Measurement, Reporting, and Verification -- required by carbon credit programs to prove sequestration claims are accurate and additional"], answerIndex: 3 },
          { question: "Why must bulk density always be measured alongside soil organic carbon percentage?", options: ["A soil with 3% C and bulk density 1.4 stores MORE carbon per hectare than 3% C at bulk density 1.0, because denser soil has more total mass per volume", "Bulk density measures water content", "It is only required for regulatory compliance", "Bulk density measures soil color"], answerIndex: 0 },
          { question: "What is the most cost-effective strategy for small farms to participate in carbon credit programs?", options: ["Solo verification for maximum accuracy", "Group verification with 10-50 neighboring farms sharing one audit, reducing per-farm MRV cost from $5-15/ha to $1-3/ha/year", "Skip verification and self-report", "Wait until costs decrease"], answerIndex: 1 },
          { question: "How accurate is satellite-based SOC estimation compared to lab dry combustion?", options: ["Satellites cannot detect soil carbon at all", "Equally accurate", "Satellite models achieve 60-75% of lab accuracy -- useful for monitoring trends across landscapes but not for absolute values or credit verification", "Satellite is more accurate"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Carbon Markets & Transition Economics",
      objectives: [
        "Remember — describe how farmers sell soil carbon credits.",
        "Understand — explain the costs, permanence rules, and price of credits.",
        "Apply — build a transition and carbon revenue model.",
        "Evaluate — judge whether carbon revenue changes the transition decision.",
      ],
      content: [
        { type: "paragraph", text: "Carbon markets create financial incentives for farmers who sequester atmospheric CO2 in their soil. Two market types exist: compliance markets (regulated caps, mostly forestry today, governed by government policy) and voluntary carbon markets where corporations buy credits to offset emissions. Voluntary agricultural soil carbon credits currently price between $10-50/tCO2e depending on program rigor, co-benefits, and buyer demand." },
        { type: "paragraph", text: "Major Carbon Credit Programs for Agriculture: (1) Verra VCS + VM0042 (most widely used, 1.8B credits issued across all sectors): requires conservative quantification, 20+ year permanence commitment, and third-party verification. (2) Gold Standard (premium pricing $20-50/tCO2e): emphasizes SDG co-benefits (biodiversity, water quality, community development), strongest buyer confidence. (3) CAR (Climate Action Reserve): US-focused, specific protocols for cropland and grazing management. (4) ESMC (Ecosystem Services Market Consortium): US-focused, consortium model for aggregated credits. (5) Indigo Carbon, Nori, Regen Network: newer platforms using digital MRV to reduce verification costs." },
        { type: "paragraph", text: "Contract Terms to Scrutinize: (1) Fees: most programs take 20-40% of credit revenue as platform fees, verification costs, and insurance. (2) Commitment length: 10-25 year lock-in on practices; early termination may trigger reversal penalties ($10-50/tCO2e). (3) Additionality: you must prove practices are NEW (not already doing them). Most programs require a 2-year lookback. (4) Permanence buffer: 10-20% of credits held in reserve for 100 years as insurance against reversal. (5) Reversal liability: if you return to tillage, you must buy back credits or pay penalties. (6) Stacking restrictions: some programs prohibit stacking carbon credits with other incentive payments (e.g., EQIP). Read the fine print carefully." },
        { type: "paragraph", text: "The Honest Economics: Carbon payments alone ($15-75/ha/year) rarely drive the transition decision. They are helpful but modest compared to the real financial benefits of regenerative agriculture: (1) Input cost reductions: $80-155/acre/year from reduced fertilizer, fuel, pesticides, and herbicides (30-50% savings). (2) Premium pricing: 10-30% price premium for 'regeneratively grown' products (Certified Regenerative by ROC, Regenerative Organic Certified). (3) Drought resilience: $50-200/acre/year in avoided losses during drought years (healthy soil holds 20x more water). (4) Yield stability: regenerative fields consistently outperform conventional in dry years by 10-30%, narrowing or closing the yield gap in normal years. The stacked annual benefit of $100-300/acre is 3-5x the carbon payment alone." },
        { type: "paragraph", text: "Digital MRV and the Future: The biggest barrier to small-farm carbon credit participation is monitoring cost ($5-15/ha/year for physical sampling + verification). Digital MRV platforms (Regrow Ag, Perennial, CarbonSpace, Boomitra) combine satellite remote sensing, process-based models (DayCent, COMET-Farm), and minimal ground-truthing to reduce costs to $1-3/ha/year. These platforms enable participation for farms as small as 50 hectares -- previously uneconomical for traditional MRV. The result: carbon credit access is expanding from large commercial operations to smallholder farms in developing countries." },
        { type: "note", tone: "warn", text: "Do NOT make regenerative transition decisions based solely on carbon credit revenue. Carbon markets are volatile ($10-50/tCO2e range), programs have high fees (20-40%), and permanence requirements lock you in for 10-25 years. The strongest economic case for regenerative agriculture is the stack of input savings + yield resilience + premium branding -- with carbon credits as a welcome bonus, not the foundation." },
        { type: "code", text: "CARBON MARKET COMPARISON\n\nProgram     │ Price/tCO2e │ Fees    │ Commitment │ Best For\n────────────┼─────────────┼─────────┼────────────┼──────────\nVerra VCS   │ $10-25      │ 25-40%  │ 20+ years  │ Largest market\nGold Std.   │ $20-50      │ 20-35%  │ 20+ years  │ Premium buyers\nCAR         │ $15-30      │ 25-35%  │ 20+ years  │ US-focused\nIndigo/Nori │ $15-30      │ 20-30%  │ 10-20 years│ Digital MRV\nRegen Network│ $15-40     │ 15-25%  │ 10+ years  │ Blockchain verified\n\nCONTRACT TERMS CHECKLIST\n──────────────────────────\n[ ] Platform fee percentage (target: <30%)\n[ ] Commitment length (target: <20 years)\n[ ] Reversal liability (understand penalties)\n[ ] Permanence buffer deduction (10-20% held in reserve)\n[ ] Additionality requirements (2-year lookback)\n[ ] Stacking restrictions (can you receive EQIP too?)\n[ ] Payment schedule (upfront vs. annual vs. milestone)\n\nSTACKED ECONOMIC BENEFITS (per acre/year)\n──────────────────────────────────────────\nBenefit               │ Low Estimate │ High Estimate\n──────────────────────┼──────────────┼──────────────\nInput cost reduction  │ $80          │ $155\nCarbon credits        │ $15          │ $75\nPremium pricing       │ $50          │ $200\nDrought resilience    │ $50          │ $200\nYield stability       │ $25          │ $100\n──────────────────────┼──────────────┼──────────────\nTotal stacked benefit │ $220         │ $730\n\nDIGITAL MRV COST COMPARISON\n────────────────────────────\nMethod              │ Cost/ha/yr │ Accuracy │ Scale\n────────────────────┼────────────┼──────────┼─────────\nTraditional sampling│ $5-15      │ Gold std.│ Farm\nGroup verification  │ $1-3       │ Good     │ Cluster\nDigital MRV platform│ $1-3       │ Good     │ Landscape\nSatellite only      │ $0.10-0.50 │ Fair     │ Global" },
        { type: "video", caption: "Watch: Why Carbon Credits Are the Next Opportunity for Farmers \u2014 carbon markets explained.", url: "https://www.youtube.com/watch?v=-7SNlRUopSQ", summary: "A video on carbon markets and why carbon credits are an opportunity for farmers. It explains how carbon credits work." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Verra VM0042 Improved Ag Land Management",
        url: "https://verra.org/methodologies/vm0042-improved-agricultural-land-management-v2-2/",
        note: "Leading global soil-carbon credit methodology.",
        },
        {
        label: "CAR US Soil Enrichment Protocol",
        url: "https://climateactionreserve.org/how/protocols/ncs/soil-enrichment/",
        note: "US protocol for monitoring and verifying soil-carbon projects.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What should farmers scrutinize hardest in a carbon credit contract?", options: ["Number of pages in the agreement", "The company's office location", "The logo colors and marketing materials", "Fees (20-40%), commitment length (10-25 years), reversal liability, permanence buffers, and stacking restrictions"], answerIndex: 3 },
          { question: "Why should carbon payments NOT be the primary financial reason for transitioning to regenerative agriculture?", options: ["Carbon payments ($15-75/ha) are modest compared to stacked benefits (input savings $80-155/acre + premiums $50-200 + drought resilience $50-200) that total 3-5x the carbon payment alone", "Carbon markets don't exist yet", "Carbon credits only apply to forestry", "Carbon credits are illegal"], answerIndex: 0 },
          { question: "How do digital MRV platforms expand carbon credit access to smallholder farms?", options: ["They don't -- small farms are excluded", "They reduce monitoring costs from $5-15/ha to $1-3/ha using satellite remote sensing + process-based models + minimal ground-truthing, making 50+ hectare farms economically viable", "They require farmers to buy expensive equipment", "They only work in developed countries"], answerIndex: 1 },
          { question: "What is 'additionality' in carbon credit programs, and why does it matter?", options: ["Additionality refers to adding carbon to fertilizer", "Additionality means planting extra trees", "Additionality requires proving practices are NEW (not already doing them), preventing payment for business-as-usual and ensuring credits represent real climate benefit", "Additionality is a marketing term"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
