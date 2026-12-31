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

export const extraCourse70: ExtraCourse = {
  title: "Gourmet & Medicinal Mushroom Farming",
  description: "Master the art and science of growing gourmet and medicinal mushrooms -- from spawn production to substrate preparation, environmental control, and market-ready harvesting.",
  category: "Innovative & Specialty Farming",
  priceCents: 0,
  durationMinutes: 42,
  instructor: "Dr. Lisa Chen",
  instructorTitle: "Mycologist & Mushroom Farming Specialist",
  order: 70,
  modules: [
    {
      title: "Introduction to Mycology & Mushroom Biology",
      objectives: [
        "Remember — describe fungal biology and the main cultivated mushrooms.",
        "Understand — explain how fungi feed, grow, and fruit.",
        "Apply — match species to their substrate and climate needs.",
        "Evaluate — judge the claims made about mushroom farming profitability.",
      ],
      content: [
        { type: "paragraph", text: "Mycology is the study of fungi -- one of the most diverse and underutilized kingdoms in agriculture. Mushrooms are the fruiting bodies of fungi, and cultivating them converts agricultural waste (straw, sawdust, coffee grounds) into high-value food and medicine. The global mushroom market exceeds $60 billion and grows 8% annually, driven by rising demand for plant-based protein, functional foods, and gourmet cuisine." },
        { type: "paragraph", text: "Fungal Biology Fundamentals: Fungi are not plants -- they lack chlorophyll and cannot photosynthesize. Instead, they secrete extracellular enzymes (cellulases, laccases, lignin peroxidases) that break down complex organic matter externally, then absorb the nutrients. This makes them nature's most powerful decomposers. A single cubic inch of healthy forest soil contains 8-10 miles of mycelial threads. Mycelium grows 1mm/hour in optimal conditions, branching and exploring its substrate like a living network seeking food." },
        { type: "paragraph", text: "The Mushroom Life Cycle in Detail: (1) Spores -- microscopic reproductive cells (2-10 micrometers), released from gills or pores. Each mushroom releases 16-32 billion spores. (2) Germination -- when two compatible spores meet, they fuse (plasmogamy) and begin growing as dikaryotic mycelium (two nuclei per cell). (3) Colonization -- mycelium spreads through substrate, secreting enzymes and absorbing nutrients. This vegetative phase lasts 2-6 weeks. (4) Primordia formation -- when environmental triggers are met (fresh air, temperature drop, light), tiny baby mushrooms (pins) form at the mycelial surface. (5) Fruiting body development -- pins expand rapidly (oyster mushrooms double in size every 12 hours). (6) Sporulation -- mature mushrooms release spores to complete the cycle." },
        { type: "paragraph", text: "Profitable Species Guide: (1) Oyster mushrooms (Pleurotus ostreatus): easiest to grow, 14-21 day cycle, 25-35% biological efficiency (BE), sells $8-15/lb. Five color varieties (blue, pink, yellow, white, king). Tolerates temperature fluctuation. (2) Shiitake (Lentinula edodes): premium pricing $12-20/lb, 45-60 day log cycle, 65-75% BE from supplemented sawdust. Needs cold shock for fruiting. (3) Lion's Mane (Hericium erinaceus): trending medicinal mushroom, $15-25/lb, unique appearance drives curiosity sales, 30-45% BE. (4) Reishi (Ganoderma lucidum): medicinal only ($20-40/lb dried), 60-90 day cycle, produces hard woody conks. Rich in triterpenes and beta-glucans. (5) Wine Cap (Stropharia rugosoannulata): garden-scale, wood chip substrate, $10-18/lb, outdoor cultivation possible." },
        { type: "paragraph", text: "Biological Efficiency (BE) is the key yield metric: BE = (fresh weight of mushrooms harvested / dry weight of substrate) x 100%. Industry benchmarks: Oyster 25-35%, Shiitake 65-75%, Lion's Mane 30-45%, Reishi 15-25%. A 10-pound dry substrate block producing 3 pounds of oyster mushrooms achieves 30% BE -- good performance. BE above 40% for oysters suggests supplemental feeding or exceptional genetics." },
        { type: "note", tone: "info", text: "The most common beginner mistake is confusing contamination resistance with ease of growing. Oyster mushrooms grow in almost any substrate with minimal contamination risk, making them ideal for learning. Shiitake requires sterilized supplemented substrate and is easily contaminated by competitor molds. Master oysters first, then advance to shiitake and specialty species." },
        { type: "code", text: "MUSHROOM SPECIES COMPARISON\n\nSpecies      │ Temp (C) │ Cycle   │ BE%   │ Price/lb │ Difficulty\n─────────────┼──────────┼─────────┼───────┼──────────┼───────────\nOyster       │ 18-24    │ 14-21d  │ 25-35 │ $8-15    │ Beginner\nShiitake     │ 12-20    │ 45-90d  │ 65-75 │ $12-20   │ Intermediate\nLions Mane   │ 18-22    │ 21-35d  │ 30-45 │ $15-25   │ Intermediate\nReishi       │ 25-30    │ 60-90d  │ 15-25 │ $20-40d  │ Advanced\nWine Cap     │ 15-25    │ 60-90d  │ 20-30 │ $10-18   │ Beginner\n\nBIOLOGICAL EFFICIENCY CALCULATION\n─────────────────────────────────\nBE = (Fresh mushroom weight / Dry substrate weight) x 100\n\nExample: 10 lb dry straw block yields 3.2 lb oyster mushrooms\nBE = (3.2 / 10) x 100 = 32% (good for oysters)\n\nBenchmark Ranges:\n  Oyster:   25-35% (excellent >40%)\n  Shiitake:  65-75% (excellent >80%)\n  Lions Mane: 30-45% (excellent >50%)\n  Reishi:   15-25% (excellent >30%)" },
        { type: "video", caption: "Introduction to mycology — the biology of fungi and mushrooms.", url: "https://www.youtube.com/watch?v=wqKNm_evkYA", summary: "An introduction to mycology and the biology of fungi and mushrooms. It covers what fungi are and how they grow." },
        { type: "video", caption: "Fungi explained — mycology, hyphal growth and the mushroom life cycle.", url: "https://www.youtube.com/watch?v=vEWmDgcM4FM", summary: "A video on fungi and mycology. It covers the history of mycology, hyphal growth, and the full mushroom life cycle." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Gea 2021 Fungal Disease Control in Mushrooms (111 cit.)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8000694/",
        note: "Hygiene procedures during substrate transport and production.",
        },
        {
        label: "NCAT Mushroom Cultivation",
        url: "https://www.ncat.org/publication/mushroom-cultivation/",
        note: "Life cycle, environment control and contamination response.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why are fungi classified differently from plants in agriculture?", options: ["They are smaller than plants", "They grow only indoors", "They grow faster than plants", "They lack chlorophyll and cannot photosynthesize -- they absorb nutrients by externally digesting organic matter with secreted enzymes"], answerIndex: 3 },
          { question: "What does a Biological Efficiency (BE) of 32% mean for oyster mushroom cultivation?", options: ["The mushrooms yielded 32% of the dry substrate weight as fresh fruiting bodies -- a solid benchmark for oyster species", "32% of spores germinated", "The farm operated at 32% capacity", "32% of the mushrooms survived"], answerIndex: 0 },
          { question: "Which mushroom species is recommended for first-time growers and why?", options: ["Reishi because it grows anywhere", "Oyster mushrooms because they tolerate temperature fluctuation, resist contamination, and have the shortest cycle (14-21 days)", "Shiitake because it sells for more", "Truffle because it is most valuable"], answerIndex: 1 },
          { question: "How many spores can a single mature mushroom release?", options: ["About 100", "About 1 million", "16 to 32 billion", "Spores are not released by mushrooms"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Spawn Production & Substrate Engineering",
      objectives: [
        "Remember — define spawn and describe how it is produced.",
        "Understand — explain how substrate formulation and sterilisation set yields.",
        "Apply — produce spawn and prepare substrate with sterile technique.",
        "Analyze — diagnose contamination sources in spawn and substrate.",
      ],
      content: [
        { type: "paragraph", text: "Spawn is the seed of mushroom farming -- mycelium colonized onto a carrier material (grain, sawdust, or liquid culture). Quality spawn must be contamination-free, genetically vigorous, and at the correct growth stage (active white mycelium, not elderly or stressed). You can purchase spawn from specialized suppliers or produce your own for 1/10th the cost." },
        { type: "paragraph", text: "Spawn Types and Selection: (1) Grain spawn (rye berries, millet, wheat): most common, $8-15 per 5 lb bag. Each grain kernel becomes an inoculation point. Ideal for supplemented sawdust blocks. (2) Sawdust spawn: hardwood sawdust + wheat bran, colonized in bags. Better for log inoculation and outdoor beds. $5-10 per 5 lb bag. (3) Liquid culture: mycelium suspended in nutrient broth (4% light malt extract). Fastest colonization (7-10 days to colonize grain), but harder to detect contamination visually. $10-15 per 100ml syringe. (4) Tissue culture: cloned from fruiting body tissue on agar plates. Ensures genetic consistency but requires laminar flow hood and sterile technique." },
        { type: "paragraph", text: "DIY Spawn Production Protocol: (1) Soak 1 kg rye berries for 12-24 hours. (2) Simmer for 15 minutes (not boil -- grains should be hydrated but not burst). (3) Drain and air-dry for 30 minutes. (4) Add 200g gypsum (calcium sulfate) to absorb excess moisture and prevent grain clumping. (5) Load into autoclavable bags with 0.2-micron filter patches. (6) Autoclave at 121C (15 PSI) for 90 minutes. (7) Cool to room temperature (12+ hours). (8) Inoculate with liquid culture in a still air box or laminar flow hood (10ml per bag). (9) Incubate at 24C in dark for 14-21 days. (10) Shake bags at 30% colonization to redistribute inoculation points (accelerates completion to 7-10 more days). Total cost: $0.50-1.00 per 5 lb bag vs $8-15 purchased." },
        { type: "paragraph", text: "Substrate Composition and Engineering: Substrate is what your mushrooms eat. Different species prefer different substrates because they evolved to decompose specific organic matter. (1) Straw (wheat, oat, barley): best for oyster mushrooms. Chop to 2-4 inch pieces, pasteeurize at 65C for 1 hour (or cold-chem with lime at 2% concentration for 18-24 hours). C:N ratio ~80:1. (2) Hardwood sawdust + wheat bran: standard for shiitake and lion's mane. 80:20 ratio (sawdust:bran), sterilize at 121C for 2 hours. C:N ratio ~50:1. (3) Supplemented hardwood pellets: pre-sterilized, convenient, $0.50-0.75/lb. (4) Coffee grounds: 20% of dry weight is nitrogen-rich. Use within 24 hours of brewing (before contamination). Best mixed 30% coffee / 70% straw. (5) Agricultural byproducts: cottonseed hulls, sugarcane bagasse, corn cobs, banana leaves -- all viable substrates depending on regional availability." },
        { type: "paragraph", text: "Pasteurization vs Sterilization -- Critical Distinction: Pasteurization (55-80C, 1-2 hours) kills most competing organisms but preserves beneficial bacteria and thermophilic organisms that provide a competitive advantage against contamination. Ideal for straw and non-supplemented substrates. Sterilization (121C at 15 PSI, 90-120 minutes) kills everything -- required for supplemented substrates (bran, soy, coffee) because the extra nutrients make contamination far more likely. Sterilized substrate has zero competitive microorganisms, so the mushroom mycelium must outcompete contaminants purely through speed of colonization. This is why inoculation rates for supplemented substrates are 10-15% by weight (vs 5% for pasteurized straw)." },
        { type: "paragraph", text: "Spawn Rate and Colonization Economics: Spawn rate directly affects contamination risk and colonization speed. Too little spawn (< 5% by weight): slow colonization gives contaminants time to establish. Too much spawn (> 15%): wastes money and creates too many inoculation points that can compete with each other. Optimal rates: pasteurized straw 5-8%, sterilized supplemented sawdust 10-15%, logs 20-30% (spawn plug density). Colonization at 24C: straw 10-14 days, supplemented sawdust 14-21 days, logs 6-12 months. Every day of faster colonization reduces contamination risk by 2-3%." },
        { type: "note", tone: "warn", text: "Never use recycled coffee grounds from cafes unless you can verify they have not sat out for more than 24 hours. Coffee grounds become a bacterial breeding ground within hours of brewing. Bacterial contamination (sour rot) is the #1 cause of spawn failure with coffee substrates. If sourcing from cafes, collect within 2 hours of brewing and use immediately." },
        { type: "code", text: "SUBSTRATE FORMULATION GUIDE\n\nSTRAW (Oyster Mushrooms)\n─────────────────────────\nChop to 2-4 inch pieces\nPasteurize: 65C water bath for 1 hour\nOR Cold-chem: 2% hydrated lime, 18-24 hours\nDrain to 60-65% moisture (squeeze test: 1-2 drops)\nInoculate at 5-8% spawn by weight\n\nHARDCODED SAWDUST + BRAN (Shiitake/Lion's Mane)\n──────────────────────────────────────────────────\nRatio: 80% hardwood sawdust + 20% wheat bran\nMoisture: 60-65% (squeeze test)\nSterilize: 121C, 15 PSI, 90-120 minutes\nInoculate at 10-15% spawn by weight\n\nMOISTURE SQUEEZE TEST\n──────────────────────\nGrab handful of substrate, squeeze firmly:\n  No water drops = too dry (add water)\n  1-2 drops = perfect (60-65% moisture)\n  Stream of water = too wet (add dry material)\n\nSPAWN RATE ECONOMICS\n─────────────────────\nSubstrate Type      │ Spawn Rate │ Colonization │ Risk\n────────────────────┼────────────┼──────────────┼──────\nPasteurized straw   │ 5-8%       │ 10-14 days   │ Low\nSupplemented sawdust│ 10-15%     │ 14-21 days   │ Medium\nLogs (plug spawn)   │ 20-30%     │ 6-12 months  │ Low\n\nCOST COMPARISON (per 5 lb spawn bag)\n──────────────────────────────────────\nPurchase commercial:  $8-15\nDIY grain spawn:      $0.50-1.00\nDIY sawdust spawn:    $0.30-0.75\nSavings at scale:     85-95%" },
        { type: "video", caption: "Using mushroom substrate as spawn.", url: "https://www.youtube.com/watch?v=uuQQ_Mjk1bg", summary: "A GroCycle video on using mushroom substrate as spawn. It shows how to turn colonized substrate into new spawn." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Penn State Mushroom Spawn Preparation",
        url: "https://plantpath.psu.edu/about/facilities/mushroom/cultures-spawn/spawn-preparation",
        note: "Mycelium-to-grain spawn scale-up process.",
        },
        {
        label: "NCAT Mushroom Cultivation (substrate)",
        url: "https://www.ncat.org/publication/mushroom-cultivation/",
        note: "Substrate preparation and growing media options.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must supplemented substrates (containing wheat bran or soy) be sterilized rather than pasteurized?", options: ["Pasteurization damages supplemented substrates", "Sterilization produces better flavor", "Sterilization is cheaper", "The extra nutrients make contamination far more likely, so the substrate must be completely sterile before inoculation"], answerIndex: 3 },
          { question: "What does the moisture squeeze test indicate when 1-2 drops of water are released?", options: ["The substrate is at ideal moisture content (60-65%)", "The substrate is too dry", "The test is inconclusive", "The substrate is too wet"], answerIndex: 0 },
          { question: "Why is DIY grain spawn production significantly cheaper than purchasing commercial spawn?", options: ["Commercial spawn is overpriced", "Raw materials (rye berries, gypsum, bags) cost $0.50-1.00 per 5 lb bag versus $8-15 for purchased spawn", "DIY spawn is lower quality", "There is no difference"], answerIndex: 1 },
          { question: "How does spawn rate affect contamination risk during colonization?", options: ["Lower spawn rates are always better", "Higher spawn rates always increase contamination", "Too little spawn (<5%) allows slow colonization giving contaminants time to establish; optimal rates balance speed and cost", "Spawn rate does not affect contamination"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fruiting, Harvesting & Post-Harvest Handling",
      objectives: [
        "Remember — describe the fruiting triggers for cultivated mushrooms.",
        "Understand — explain how harvest timing and cold chain set quality.",
        "Apply — run a fruiting room and harvest to specification.",
        "Evaluate — choose fresh versus processed product paths.",
      ],
      content: [
        { type: "paragraph", text: "Fruiting is triggered when fully colonized mycelium encounters specific environmental changes that signal it is time to produce mushrooms. The four critical triggers are: fresh air exchange (reducing CO2 from 5,000-10,000 ppm to below 800 ppm), temperature drop (2-5C reduction from colonization temperature), humidity increase (85-95% RH), and indirect light (500-1,000 lux, 12/12 cycle). Missing any one trigger can delay or prevent fruiting entirely." },
        { type: "paragraph", text: "Environmental Parameters by Species: (1) Oyster mushrooms: 15-21C fruiting, 85-95% RH, 600-800 ppm CO2, 500 lux. Tolerates wide ranges. (2) Shiitake: 12-18C fruiting, 80-90% RH, below 1,000 ppm CO2, needs cold shock (48 hours at 4-8C) to initiate pins. (3) Lion's Mane: 18-22C fruiting, 85-95% RH, below 800 ppm CO2, light 500-1,000 lux. Produces unique icicle-like spines that elongate in high CO2. (4) Reishi: 25-30C fruiting (unusually warm), 85-95% RH, high CO2 tolerance. Grows as shelf-like conks rather than stems. Requires 60-90 days of continuous fruiting conditions." },
        { type: "paragraph", text: "Fruiting Room Setup: Budget options range from simple to professional. (1) DIY shotgun fruiting chamber (SGFC): a plastic storage tote with holes drilled on all sides, wet perlite on the bottom, misted 3-5 times daily. Cost: $15-25. Works for 4-6 blocks. (2) Marley tent with humidifier: grow tent (2x2x4 ft) with ultrasonic fogger on humidity controller ($50-80 total). Handles 12-20 blocks. (3) Dedicated growing room: insulated room with HVAC, automated humidification (cool mist with hygrostat), CO2 monitoring, LED lighting. $2,000-5,000 setup, handles 100+ blocks." },
        { type: "paragraph", text: "Harvesting Timing and Technique: Timing is critical -- mushrooms picked too early are underdeveloped (low weight, poor appearance), while overripe mushrooms lose quality rapidly and release spores that trigger allergic reactions in workers. (1) Oyster mushrooms: harvest when caps are 70-90% opened but before edges begin to curl upward. Twist and pull or cut at base with sterile blade. (2) Shiitake: harvest when the veil underneath the cap begins to crack (approximately 80% open). Cut with sharp knife flush to substrate. (3) Lion's Mane: harvest when spines are 1-2 cm long but before they turn yellow. Cut with knife. (4) Reishi: harvest when the white growing edge disappears and the surface is fully reddish-brown. Can be cut or left to grow further for larger conks." },
        { type: "paragraph", text: "Flush Management: Most substrates produce 2-4 flushes (harvest cycles) with decreasing yields. Typical yield distribution: Flush 1 = 40-50% of total yield, Flush 2 = 25-30%, Flush 3 = 15-20%, Flush 4 = 5-10%. Between flushes: let substrate rest for 7-10 days, rehydrate by soaking in cold water for 12-24 hours (oyster) or misting heavily (shiitake logs). After final flush, spent substrate becomes excellent compost, animal feed supplement, or garden mulch." },
        { type: "paragraph", text: "Post-Harvest Handling: Mushrooms continue respiring after harvest -- they consume oxygen and release CO2 and moisture. Proper handling: (1) Cool immediately to 2-4C within 30 minutes of harvest (reduces respiration rate by 80%). (2) Package in breathable packaging -- perforated plastic bags, paper bags, or punnets with cling wrap that allows gas exchange. (3) Never seal in airtight containers -- condensation promotes bacterial growth. (4) Expected shelf life: Oyster 5-7 days refrigerated, Shiitake 7-10 days, Lion's Mane 5-7 days, Reishi dried lasts years. (5) Grade and sort by size, shape, and quality. Premium grade (A): perfect shape, no damage. Standard (B): minor cosmetic issues. Processing grade (C): damaged or overripe -- sell for drying, powdering, or extraction." },
        { type: "note", tone: "info", text: "The single most impactful investment in a mushroom growing room is CO2 monitoring. A $50 CO2 meter reveals the invisible enemy: when CO2 exceeds 800-1,000 ppm, mushrooms produce long stems with tiny caps (trying to reach fresh air). Adding a simple exhaust fan on a timer that exchanges room air every 2-3 hours typically increases yields 15-25% and dramatically improves cap quality." },
        { type: "code", text: "HARVEST TIMING GUIDE\n\nSpecies      │ Harvest When              │ Too Early            │ Too Late\n─────────────┼──────────────────────────┼──────────────────────┼──────────────────\nOyster       │ 70-90% cap opened        │ Underweight, tiny    │ Edges curl up,\n             │                           │                      │ spore drop\nShiitake     │ Veil cracking, 80% open  │ Tight cap, poor      │ Flat cap,\n             │                           │ expansion            │ spore cloud\nLions Mane   │ Spines 1-2 cm, white     │ Small nub, no spines │ Yellow/brown\n             │                           │                      │ tips\nReishi       │ White growing edge gone, │ Thin, white edges    │ May still be\n             │ full reddish-brown       │                      │ growing (OK)\n\nFLUSH YIELD DISTRIBUTION\n─────────────────────────\nFlush 1:  40-50% of total yield\nFlush 2:  25-30% of total yield\nFlush 3:  15-20% of total yield\nFlush 4:   5-10% of total yield\n\nPost-Flush Protocol:\n  1. Let substrate rest 7-10 days\n  2. Rehydrate: soak 12-24 hrs (oyster)\n             OR mist heavily (shiitake logs)\n  3. Return to fruiting conditions\n  4. Expect 20-30% less yield per flush\n\nPOST-HARVEST COOLING IMPACT\n────────────────────────────\nTemperature │ Respiration Rate │ Shelf Life\n────────────┼──────────────────┼───────────\nRoom temp   │ 100% (baseline)  │ 1-2 days\n10C         │ 40%              │ 3-5 days\n4C          │ 20%              │ 5-10 days\n0C (crisp)  │ 10%              │ 7-14 days\n\nAlways cool within 30 minutes of harvest" },
        { type: "video", caption: "How to harvest and dehydrate mushrooms.", url: "https://www.youtube.com/watch?v=w3xeIdi2FYU", summary: "A guide to harvesting and dehydrating mushrooms. It shows when to harvest and how to dry mushrooms for storage." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "UC Davis Postharvest Mushroom Facts",
        url: "https://postharvest.ucdavis.edu/produce-facts-sheets/mushroom",
        note: "Optimal 1.5C storage and 5-7 day shelf life.",
        },
        {
        label: "PMC Fresh Mushroom Preservation",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8465629/",
        note: "Handling, cooling and packaging for quality extension.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What are the four critical triggers that initiate mushroom fruiting from colonized mycelium?", options: ["Sunlight, wind, rain, and soil", "CO2 increase, darkness, dryness, and cold", "Water, fertilizer, heat, and darkness", "Fresh air exchange, temperature drop, high humidity, and indirect light"], answerIndex: 3 },
          { question: "Why must mushrooms be cooled within 30 minutes of harvest?", options: ["They continue respiring post-harvest; cooling to 4C reduces respiration rate by 80%, extending shelf life from 1-2 days to 5-10 days", "To make them heavier for sale", "Cooling is optional for mushrooms", "To prevent color fading"], answerIndex: 0 },
          { question: "What percentage of total yield comes from the first flush?", options: ["100% (only one flush)", "70-80%", "40-50%", "10-15%"], answerIndex: 2 },
          { question: "What happens when CO2 levels exceed 800-1,000 ppm in a fruiting room?", options: ["Mushrooms grow faster", "Mushrooms produce long stems with tiny caps as they stretch toward fresh air, reducing quality and market value", "Nothing changes", "Contamination increases"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Contamination, Pest & Disease Management",
      objectives: [
        "Remember — list the common contaminants and pests of mushroom farms.",
        "Understand — explain why prevention beats treatment in a grow room.",
        "Apply — run a hygiene and monitoring routine for a facility.",
        "Evaluate — judge when a contaminated crop must be discarded.",
      ],
      content: [
        { type: "paragraph", text: "Contamination is the single largest cause of mushroom farm failure -- industry averages suggest 10-30% of substrates become contaminated before producing a harvest. Green mold (Trichoderma), black pin mold (Aspergillus), bacterial blotch (Pseudomonas), and cobweb mold (Dactylium) are the four major threats. Prevention is 10x more effective (and cheaper) than treatment, because once contamination establishes in a fruiting room, spores spread through air handling to infect everything." },
        { type: "paragraph", text: "Contamination Identification Guide: (1) Green mold (Trichoderma): bright green sporulation, fast-growing (covers block in 2-3 days), produces antibiotics that kill mushroom mycelium. Most aggressive and common. (2) Black pin mold (Aspergillus niger): small black sporangia that look like pinhead mushrooms, often confused with mushroom primordia. Toxic to inhale. (3) Bacterial blotch (Pseudomonas tolaasii): brown, slimy, foul-smelling lesions on caps. Spread by water splash and contaminated hands. Not systemic but ruins individual mushrooms. (4) Cobweb mold (Dactylium/Dactyliopsis): thin white/gray threads that grow over mushroom primordia, eventually suffocating them. Mistaken for healthy mycelium until too late." },
        { type: "paragraph", text: "Defense-in-Layer Strategy: (1) Layer 1 -- Clean spawn: test spawn on agar plates before use. Contaminated spawn guarantees contaminated substrate. (2) Layer 2 -- Proper pasteurization/sterilization: temperature and time must be precisely achieved. A 5C shortfall in pasteurization leaves 10x more competing organisms. (3) Layer 3 -- Clean inoculation environment: still air box ($20 DIY), laminar flow hood ($300-500), or clean room with positive pressure. (4) Layer 4 -- Controlled fruiting conditions: proper humidity (over-misting creates bacterial problems), adequate ventilation (stagnant air favors mold), and temperature management. (5) Layer 5 -- Sanitation protocol: bleach solution (10% sodium hypochlorite) on all surfaces between cycles, disposable gloves, hairnets, and face masks. Never eat or drink in growing areas." },
        { type: "paragraph", text: "Pest Management Without Chemicals: Mushroom farms cannot use conventional insecticides (residues on food product). (1) Fungus gnats and phorid flies: larvae eat mushroom mycelium and vector mold spores. Monitor with yellow sticky traps (1 per 100 sq ft). Prevention: screen all inlets (1mm mesh), door sweeps, drying-out periods between flushes. Biological control: Bacillus thuringiensis var. israelensis (Bti) mosquito dunks dissolved in irrigation water kill larvae. (2) Mites: tiny arthropods that feed on mycelium and spread mold. Prevention: cleanliness, no organic debris in growing areas. Treatment: remove and compost affected blocks. (3) Mushrooms phorid flies (Megaselia halterata): larvae tunnel into mushroom stipes. Most serious pest in commercial operations. Prevention: sticky traps, insect-proof screens, do not store spent substrate near growing rooms." },
        { type: "paragraph", text: "Contamination Response Protocol: When contamination is discovered: (1) Immediately isolate affected blocks -- bag them in sealed plastic without disturbing sporulation. (2) Remove from the growing room without shaking or tapping (releases spores). (3) Do NOT open contaminated substrate in the growing room. (4) Wipe affected shelf areas with bleach solution. (5) Increase air filtration (HEPA) for 48 hours. (6) Track contamination patterns: if recurring in the same location, investigate airflow dead zones, water pooling, or cracks in walls. (7) Record contamination type and location for trend analysis. If contamination rate exceeds 15%, conduct a full facility audit of pasteurization/sterilization, inoculation, and hygiene protocols before producing more substrate." },
        { type: "paragraph", text: "Common Substrate Problems and Diagnosis: (1) Sour smell (fermentation): substrate too wet, pasteurization too short, or bacterial contamination. Increase drainage, verify pasteurization temperature. (2) No pinning after colonization: CO2 too high, humidity too low, temperature not dropped, or insufficient light. Check all four fruiting triggers. (3) Aborted pins (tiny pins that brown and stop growing): humidity crash, temperature fluctuation, or chemical contamination from cleaning products. Stabilize environment. (4) Brown spots on caps: bacterial blotch from water droplets sitting on caps. Improve air circulation, avoid overhead misting. (5) Overlay (thick white mat on surface): too much CO2 during colonization, or spawn too old. Scratch surface and increase fresh air." },
        { type: "note", tone: "warn", text: "If contamination rate exceeds 15% across multiple production cycles, the problem is systemic -- likely pasteurization/sterilization failure, contaminated spawn, or poor inoculation hygiene. Stop production and conduct a full facility audit before wasting more substrate. Document every batch's pasteurization time, temperature, and outcome to identify the root cause." },
        { type: "code", text: "CONTAMINATION IDENTIFICATION & RESPONSE\n\nContaminant       │ Appearance             │ Speed    │ Action\n──────────────────┼────────────────────────┼──────────┼──────────────────\nGreen mold        │ Bright green spots,    │ Very     │ Bag, remove,\n(Trichoderma)     │ white border, powdery  │ fast     │ bleach surfaces\n\nBlack pin mold   │ Tiny black spheres,    │ Medium   │ Bag, remove,\n(Aspergillus)     │ looks like mushroom pins│         │ HEPA filter\n\nBacterial blotch  │ Brown slimy lesions,   │ Slow     │ Remove affected\n(Pseudomonas)     │ foul smell             │          │ mushrooms, dry out\n\nCobweb mold       │ Thin white/gray threads│ Fast     │ Remove block,\n(Dactylium)       │ growing over pins      │          │ increase FAE\n\nDEFENSE-IN-LAYER CHECKLIST\n───────────────────────────\n[ ] Spawn tested on agar (contamination-free)\n[ ] Pasteurization at 65C for 1 hour (verified)\n[ ] Sterilization at 121C for 90 min (supplemented)\n[ ] Inoculation in clean environment (SAB or flow hood)\n[ ] Humidity 85-95% (hygrometer verified)\n[ ] Air exchange every 2-3 hours (CO2 <800 ppm)\n[ ] Sanitation: bleach between all production cycles\n[ ] No food/drink in growing areas\n[ ] Workers wear gloves, hairnets, face masks\n\nPEST MANAGEMENT (NO CHEMICALS)\n───────────────────────────────\nPest               │ Prevention              │ Control\n───────────────────┼─────────────────────────┼─────────────────\nFungus gnats        │ 1mm mesh screens, door   │ Bti mosquito dunks\n                   │ sweeps, sticky traps     │ in irrigation water\n\nPhorid flies       │ Screen all openings, no  │ Sticky traps,\n                   │ spent substrate nearby   │ dry periods\n\nMites               │ Cleanliness, no organic  │ Remove affected\n                   │ debris                   │ blocks" },
        { type: "video", caption: "How to identify and deal with contamination in mushroom cultivation.", url: "https://www.youtube.com/watch?v=r-V9ev07VP0", summary: "A video on identifying and dealing with contamination in mushroom cultivation. It shows signs of contamination and how to respond." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Penn State IPM in Mushroom Production",
        url: "https://extension.psu.edu/ipm-in-mushroom-production-exclusion-techniques-for-pest-control/",
        note: "Exclusion techniques preventing pest organisms.",
        },
        {
        label: "Gea 2021 Fungal Disease Control",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8000694/",
        note: "Complex hygiene procedures for disease outbreak prevention.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is prevention more effective than treatment for mushroom contamination?", options: ["Prevention is less effective but cheaper", "Treatment chemicals are expensive", "Once contamination establishes in a fruiting room, spores spread through air handling to infect everything -- prevention avoids losses entirely while treatment is rarely complete", "Contamination cannot be treated at all"], answerIndex: 2 },
          { question: "What does a sour smell in colonized substrate indicate?", options: ["The mushrooms are about to fruit", "The temperature is too high", "Healthy mycelium growth", "Substrate is too wet, pasteurization was insufficient, or bacterial contamination has established"], answerIndex: 3 },
          { question: "Why can mushroom farms not use conventional insecticides?", options: ["Chemical residues would contaminate the food product -- pest management relies entirely on physical barriers, biological control, and sanitation", "Insecticides are too expensive for farms", "Insecticides do not work in humid environments", "Insects do not affect mushrooms"], answerIndex: 0 },
          { question: "At what contamination rate should a farm stop production for a full facility audit?", options: ["1%", "5%", "15% or higher across multiple production cycles", "50%"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Growing Room Environment & Automation",
      objectives: [
        "Remember — list the environmental controls of a mushroom grow room.",
        "Understand — explain how CO2, temperature, and humidity set quality.",
        "Apply — set and monitor grow room conditions through the crop cycle.",
        "Analyze — diagnose environmental causes of poor yield or quality.",
      ],
      content: [
        { type: "paragraph", text: "The fruiting room is where mycelium becomes mushrooms, and precise environmental control directly determines yield, quality, and contamination risk. The four controllable variables -- temperature, humidity, CO2, and light -- must be balanced simultaneously. Too much humidity without air exchange breeds bacteria; too much ventilation without humidification dries out pins. Mastering this balance is what separates hobby growers from commercial producers." },
        { type: "paragraph", text: "Temperature Control: Most gourmet mushrooms fruit best at 15-22C (60-72F). Temperature affects everything: metabolic rate (faster growth at higher temps), cap development (cool temps produce thicker caps), contamination risk (higher temps favor competitor molds), and flush interval (cooler temps between flushes promote more vigorous pinning). Cooling strategies: evaporative cooling pads ($200-500 for small rooms), mini-split AC ($500-1,500), or underground earth tubes (passive cooling in suitable climates). Heating: rarely needed in fruiting rooms -- metabolic heat from colonized blocks often provides enough warmth. If needed, thermostatically controlled heat mats under shelving ($50-100) are sufficient." },
        { type: "paragraph", text: "Humidity Management: Mushrooms are 85-95% water -- they cannot grow without abundant atmospheric moisture. Below 80% RH, pin formation stops and existing pins abort. Above 95% RH, water condenses on surfaces, creating bacterial growth conditions. Target: 85-90% RH for most species. Humidity equipment by scale: (1) DIY (4-12 blocks): ultrasonic fogger in SGFC or tent, $20-50. (2) Small commercial (20-100 blocks): ultrasonic fogger with humidistat controller, $100-300. (3) Full room (100+ blocks): commercial cool-mist system with hygrostat, $500-2,000. Supplemental: wet wall pads (burlap over PVC frame with recirculating water) provide passive humidification. Monitor with digital hygrometer ($15-30) at mushroom height, not ceiling level." },
        { type: "paragraph", text: "CO2 and Ventilation: This is the most underappreciated factor in mushroom quality. Colonizing mycelium produces CO2 as it metabolizes substrate -- a room full of colonizing blocks can reach 10,000+ ppm (normal air is 400 ppm). High CO2 causes: elongated stems (seeking fresh air), tiny caps, pale coloration, and reduced weight. Solution: forced air exchange with CO2-triggered ventilation. Small rooms: exhaust fan on timer (15 minutes every 2-3 hours). Commercial: CO2 sensor ($30-100) connected to ventilation controller that activates fans when CO2 exceeds 700-800 ppm. Fresh air intake must be filtered (HEPA or MERV-13) to prevent introducing contaminants. Balance: too much ventilation dries the room -- pair with humidity maintenance." },
        { type: "paragraph", text: "Light Requirements: Mushrooms do not photosynthesize but need light for orientation and cap development. Light triggers pin formation, orients growth (pins grow toward light), and develops cap pigmentation. Requirements: 500-1,000 lux for 12 hours on / 12 hours off. Source: standard LED shop lights or fluorescent tubes. Direct sunlight is harmful (causes overheating and desiccation). Light meters ($20-30) verify intensity at mushroom level. Simple timer-controlled LED strips provide consistent, low-cost photoperiod management." },
        { type: "paragraph", text: "Automation Levels: (1) Level 0 -- Manual: mist by hand, open doors for FAE, check thermometer. Suitable for <20 blocks. (2) Level 1 -- Timer-controlled: humidity mister, exhaust fan, and lights on timers. Reduces labor to 15 minutes twice daily. Cost: $100-200. (3) Level 2 -- Sensor-controlled: humidistat, CO2 controller, and thermostat trigger equipment automatically. Reduces labor to 5 minutes daily inspection. Cost: $300-800. (4) Level 3 -- Fully automated: integrated controller (IoT-based) manages all parameters, sends alerts on deviations, logs data for trend analysis. Suitable for 100+ block operations. Cost: $1,000-3,000. ROI on Level 2+: typically pays back within 3-6 months through reduced labor and improved yields (15-25% improvement from consistent environment)."},
        { type: "note", tone: "info", text: "The cheapest automation investment with the highest ROI is a $30 CO2 meter with a $40 exhaust fan on a timer. Monitoring CO2 for one week reveals invisible environmental problems that directly suppress yield. Many growers discover their CO2 levels are 2-3x higher than they assumed, and simply adding timed ventilation increases yields 15-25% with zero additional substrate cost." },
        { type: "code", text: "GROWING ROOM ENVIRONMENT SPECIFICATIONS\n\nOPTIMAL RANGES BY SPECIES\n──────────────────────────\nSpecies      │ Temp (C) │ RH (%)  │ CO2 (ppm) │ Light (lux)\n─────────────┼──────────┼─────────┼───────────┼────────────\nOyster       │ 15-21    │ 85-95   │ <800      │ 500-1,000\nShiitake     │ 12-18    │ 80-90   │ <1,000    │ 500-1,000\nLions Mane   │ 18-22    │ 85-95   │ <800      │ 500-1,000\nReishi       │ 25-30    │ 85-95   │ >1,000*   │ 500-1,000\n*Reishi tolerates high CO2, prefers warm temps\n\nAUTOMATION LEVELS\n─────────────────\nLevel │ Equipment              │ Cost     │ Labor\n──────┼────────────────────────┼──────────┼──────────────\n0     │ Manual misting, doors  │ $0       │ 60+ min/day\n1     │ Timers (mist, FAE, LED)│ $100-200 │ 15 min/day\n2     │ Sensor controllers     │ $300-800 │ 5 min/day\n3     │ IoT integrated system  │ $1-3K    │ 2 min/day\n\nROI OF AUTOMATION (100-block operation)\n──────────────────────────────────────────\nImprovement         │ Without │ With Lvl 2 │ Delta\n────────────────────┼─────────┼────────────┼──────\nContamination rate  │ 20%     │ 8%         │ -12%\nYield per block     │ 1.5 lb  │ 2.0 lb     │ +33%\nLabor (hours/week)  │ 14 hrs  │ 3.5 hrs    │ -75%\nAnnual labor cost   │ $7,280  │ $1,820     │ -$5,460\nAnnual yield revenue│ $18,000 │ $24,000    │ +$6,000\nTotal annual benefit│         │            │ +$11,460\nPayback on Lvl 2    │         │            │ 3-6 months" },
        { type: "video", caption: "How to build a fully automated mushroom grow tent.", url: "https://www.youtube.com/watch?v=r9oBW4ypfzc", summary: "A build guide for a fully automated mushroom grow tent. It shows how to set up the tent and its automated controls." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Agritecture Mushroom Farming Climate Control",
        url: "https://www.agritecture.com/blog/mushroom-farming-thrives-with-advanced-climate-control",
        note: "Advanced climate control boosting yields and quality.",
        },
        {
        label: "Badoni 2025 Metamorphosis of Mushroom Production",
        url: "https://link.springer.com/article/10.1007/s42452-025-07517-w",
        note: "Vertical farming techniques through automated control systems.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is CO2 monitoring considered the highest-ROI investment for a mushroom growing room?", options: ["CO2 sensors are very expensive so they must provide value", "High CO2 causes elongated stems and tiny caps; a $30 meter + $40 fan reveals invisible problems that suppress yield 15-25%", "CO2 monitoring prevents all contamination", "It is required by law for food production"], answerIndex: 1 },
          { question: "What humidity range should most gourmet mushroom fruiting rooms maintain?", options: ["50-60%", "65-75%", "85-90% RH -- below 80% pins abort, above 95% bacteria grow on wet surfaces", "98-100%"], answerIndex: 2 },
          { question: "How does the balance between ventilation and humidification work in a fruiting room?", options: ["Maximize both simultaneously", "Too much ventilation without humidification dries out pins; too much humidity without air exchange breeds bacteria -- the controller must balance both", "Only ventilation matters", "Only humidity matters"], answerIndex: 1 },
          { question: "What is the typical payback period for a Level 2 sensor-controlled automation system?", options: ["Never -- it is always a cost", "Immediate", "3-6 months through reduced labor ($5,460/year) and improved yields ($6,000/year)", "2-3 years"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Value Addition, Business Models & Market Strategy",
      objectives: [
        "Remember — list the value-added products and market channels for mushrooms.",
        "Understand — explain the cost structure and margins of mushroom enterprises.",
        "Apply — price a product line with full costs and margin.",
        "Create — design a market strategy for a mushroom business.",
      ],
      content: [
        { type: "paragraph", text: "Fresh mushrooms are a perishable commodity with thin margins and logistical complexity. The most successful mushroom businesses diversify beyond fresh sales into value-added products that command 3-10x higher margins with dramatically longer shelf life. A pound of fresh oyster mushrooms sells for $8-15; the same mushrooms dried sell for $40-60; powdered into a blend with reishi and lion's mane, the equivalent portion sells for $80-120 as a functional food supplement." },
        { type: "paragraph", text: "Value-Addition Product Ladder (lowest to highest margin): (1) Fresh graded: $8-25/lb, 3-7 day shelf life, requires cold chain. (2) Dried whole: 5-10x fresh price per lb, shelf life 1-2 years, simple dehydrator setup ($200-500). (3) Powdered: ground dried mushrooms, 10-15x fresh price per lb, used in smoothies, coffee blends, capsules. (4) Extracts/tinctures: hot water + alcohol dual extraction, 20-40x fresh price per lb, shelf life 3+ years. (5) Capsules/supplements: encapsulated extract, 30-60x fresh price per lb. (6) Grow kits: colonized substrate block that fruits at home, $25-45 per kit, 3-4 flushes, zero cold chain needed. (7) Mushroom jerky/food products: marinated and dehydrated slices, $15-25 per 3 oz package." },
        { type: "paragraph", text: "Five Proven Business Models: (1) Farmers market direct ($0 startup): sell fresh oyster and shiitake at $10-25/lb. Revenue potential: $500-2,000/weekend. Pros: immediate cash, customer feedback. Cons: weather dependent, limited volume. (2) Restaurant supply ($500-2,000 startup): weekly contracts with 5-15 restaurants at $10-18/lb. Revenue: $1,000-5,000/week. Pros: predictable income, bulk volume. Cons: consistent quality required, payment terms 15-30 days. (3) Grow kit e-commerce ($2,000-5,000 startup): ship colonized blocks to customers. Revenue: $2,000-10,000/month. Pros: no cold chain, recurring customers, national reach. Cons: shipping logistics, contamination in transit. (4) Value-added products ($5,000-15,000 startup): dried, powdered, extracted, or supplemented products. Revenue: $3,000-15,000/month. Pros: long shelf life, high margins, scalable. Cons: processing equipment, labeling compliance, marketing. (5) Commercial farm ($15,000-50,000 startup): 500+ block production, wholesale distribution. Revenue: $10,000-50,000/month. Pros: economies of scale, market dominance. Cons: high capital, management complexity." },
        { type: "paragraph", text: "Marketing and Brand Strategy: Mushrooms are sold on story as much as substance. Key narratives: (1) Local and fresh: harvested within 24 hours of sale (vs 5-14 days for commercial mushrooms shipped from distant farms). (2) Organic/sustainable: grown on agricultural waste, zero pesticides, compostable spent substrate. (3) Nutritional: high in protein (20-30% dry weight), B vitamins, vitamin D (when sun-exposed), beta-glucans, and antioxidants. (4) Culinary: recipe cards, cooking demonstrations, pairing suggestions with local restaurants. (5) Medicinal: lion's mane for cognitive health, reishi for immune support, chaga for antioxidants (backed by published research). Use social media (Instagram, TikTok) for time-lapse mushroom growth videos -- they consistently go viral and build brand awareness at zero cost." },
        { type: "paragraph", text: "Financial Projections (Mid-Size Farm, 200 blocks/week): Startup costs: $15,000-25,000 (growing room, equipment, initial spawn/substrate). Monthly operating costs: $3,000-5,000 (substrate, spawn, utilities, packaging, labor). Revenue mix: 60% fresh ($8,000-12,000/month), 25% dried/powdered ($3,000-5,000/month), 15% grow kits ($2,000-3,000/month). Total monthly revenue: $13,000-20,000. Monthly profit: $8,000-15,000 (after operating costs). Annual net: $96,000-180,000. Break-even: 3-6 months. 3-year ROI: 200-400%. Key growth strategies: add value-added products (increases margins 3-10x), establish restaurant contracts (predictable volume), and develop grow kit e-commerce (national reach without cold chain)."},
        { type: "note", tone: "info", text: "The highest-margin product in mushroom farming is not fresh mushrooms -- it is lion's mane extract. Lion's mane tincture sells for $20-40 per 2 oz bottle, requires only $2-4 in raw material, and has 18+ months shelf life. Combined with emerging research on nerve growth factor (NGF) stimulation, lion's mane extract is the fastest-growing segment of the medicinal mushroom market. Consider starting here if targeting health-conscious consumers." },
        { type: "code", text: "MUSHROOM BUSINESS MODEL COMPARISON\n\nModel              │ Startup  │ Monthly Rev │ Margin │ Difficulty\n───────────────────┼──────────┼─────────────┼────────┼───────────\nFarmers market     │ $0-500   │ $2-8K       │ 50-60% │ Easy\nRestaurant supply  │ $500-2K  │ $4-20K      │ 40-55% │ Medium\nGrow kit e-comm    │ $2-5K    │ $2-10K      │ 55-70% │ Medium\nValue-added goods  │ $5-15K   │ $3-15K      │ 60-80% │ Medium\nCommercial farm    │ $15-50K  │ $10-50K     │ 35-50% │ Hard\n\nVALUE ADDITION PRICE LADDER\n────────────────────────────\nProduct          │ Price/lb equiv │ Margin  │ Shelf Life\n─────────────────┼────────────────┼─────────┼────────────\nFresh graded     │ $8-25          │ 50-60%  │ 3-7 days\nDried whole      │ $40-60         │ 65-75%  │ 1-2 years\nPowdered blend   │ $80-120        │ 70-80%  │ 1-2 years\nExtract/tincture │ $200-400       │ 75-85%  │ 3+ years\nCapsules         │ $300-600       │ 80-90%  │ 2+ years\nGrow kit         │ $25-45/kit     │ 55-70%  │ N/A (ship)\n\nFINANCIAL PROJECTION (200 blocks/week)\n────────────────────────────────────────\nRevenue:\n  Fresh sales (60%):     $8,000-12,000/mo\n  Dried/powdered (25%):  $3,000-5,000/mo\n  Grow kits (15%):       $2,000-3,000/mo\n  Total monthly:         $13,000-20,000\n\nCosts:\n  Substrate + spawn:      $1,200-2,000/mo\n  Utilities:              $400-600/mo\n  Packaging:              $300-500/mo\n  Labor (part-time):      $800-1,500/mo\n  Total monthly:          $2,700-4,600/mo\n\n  Monthly profit:         $8,000-15,000\n  Annual net:             $96,000-180,000\n  Break-even:             3-6 months\n  3-year ROI:             200-400%" },
        { type: "video", caption: "Value addition to mushroom farming.", url: "https://www.youtube.com/watch?v=O_wk0QowrLA", summary: "A video on adding value to mushroom farming. It shows ways to turn mushrooms into higher-value products." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "NCAT Mushroom Cultivation (business)",
        url: "https://www.ncat.org/publication/mushroom-cultivation/",
        note: "Market strategy and value addition for mushroom products.",
        },
        {
        label: "Mushroom Media Online Economics",
        url: "https://mushroommediaonline.com/economics-of-mushroom-farming/",
        note: "Revenue streams, marketing channels and profitability.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is value-added processing more profitable than selling fresh mushrooms?", options: ["Fresh mushrooms are always in demand", "Value-added products are easier to grow", "Processing is free", "Dried mushrooms sell for 5-10x fresh price per pound with shelf life of years instead of days, enabling sales during gluts and into distant markets"], answerIndex: 3 },
          { question: "What makes lion's mane extract the highest-margin mushroom product?", options: ["It sells for $20-40 per 2 oz bottle with $2-4 raw material cost, 18+ months shelf life, and growing demand from NGF research", "It is the most popular species", "Extracts require no equipment", "It is the cheapest to produce"], answerIndex: 0 },
          { question: "What is the typical break-even timeline for a mid-size mushroom farm (200 blocks/week)?", options: ["Immediate", "3-6 months with $8,000-15,000 monthly profit after $2,700-4,600 in operating costs", "2-3 years", "5+ years"], answerIndex: 1 },
          { question: "Why do grow kits represent a strategically valuable business model?", options: ["They produce the highest quality mushrooms", "They are the most profitable per unit", "They eliminate cold chain logistics, ship nationally, reach consumers who cannot buy fresh locally, and create recurring customer relationships", "They require the least startup capital"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
