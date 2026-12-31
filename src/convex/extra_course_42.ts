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

export const extraCourse42: ExtraCourse = {
  title: "Black Soldier Fly Farming",
  description: "Master the fastest-growing protein source in agriculture. Learn BSF lifecycle, waste-to-feed conversion, larval rearing, and how to build a profitable BSF farm for animal feed and waste management.",
  category: "Innovative & Specialty Farming",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 32,
  order: 42,
  instructor: "Dr. Kezia Mwangi",
  instructorTitle: "Academy Instructor",
  tags: ["BSF", "insects", "protein", "waste-to-feed", "livestock feed"],
  modules: [
    {
      title: "Introduction to Black Soldier Fly",
      objectives: [
        "Remember — state what the black soldier fly is and why it is farmed.",
        "Understand — explain the waste-to-protein value proposition of BSF.",
        "Apply — list the inputs and outputs of a BSF operation.",
        "Evaluate — judge where BSF fits in a region’s waste and feed economy.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is the Black Soldier Fly? The Black Soldier Fly (Hermetia illucens) is a non-pest fly species that has revolutionized sustainable agriculture. Unlike houseflies, BSF do not spread disease, do not bite, and do not carry pathogens. Their larvae are nature's most efficient decomposers, converting organic waste into high-quality protein and fat in just 14 days.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-8vejnFgndk",
          caption: "Introduction to the black soldier fly — why it is farmed and how it fits the circular economy.",
          summary: "Episode one of a series on the black soldier fly. It explains why the fly is farmed and how it fits into a circular economy.",
        },
        {
          type: "paragraph",
          text: "BSF farming is one of the most exciting innovations in agriculture because it solves two problems at once: organic waste management and animal feed production. A single BSF colony can process tons of waste while producing protein-rich larvae that replace expensive fishmeal and soy in animal diets. Fishmeal costs $1,200-$1,800/ton; BSF protein meal costs $800-$1,200/ton with comparable nutritional value.",
        },
        {
          type: "paragraph",
          text: "The global BSF market is projected to reach $8 billion by 2030, driven by demand for sustainable protein sources and waste management solutions. Countries like Vietnam, Kenya, South Korea, and the Netherlands are leading BSF commercialization. Major players include InnovaFeed (France), Protix (Netherlands), and Enterra (Canada).",
        },
        {
          type: "paragraph",
          text: "Why BSF Farming Matters: (1) Waste Reduction — larvae reduce organic waste volume by 70-80% in 14 days. (2) Protein Production — larvae contain 40-45% protein and 30-35% fat, comparable to fishmeal. (3) Carbon Footprint — 100× lower greenhouse gas emissions than traditional livestock feed production. (4) Water Efficiency — requires 2,000× less water than soy protein production. (5) Land Use — vertical BSF systems need 1/100th the land of soy production for equivalent protein.",
        },
        {
          type: "code",
          text: "=== BSF vs TRADITIONAL PROTEIN SOURCES ===\n\nProtein Source    Protein%   Cost/ton     Land Use\nBSF larvae:       40-45%    $800-$1,200   Very low\nFishmeal:         60-70%    $1,200-$1,800 N/A (wild caught)\nSoy meal:         44-48%    $350-$500     High (deforestation)\nWheat gluten:     75-80%    $800-$1,000   Moderate\n\nEnvironmental Comparison (per ton of protein):\n                BSF         Soy         Fishmeal\nWater use:     2,000 L     4,000 L     10,000+ L\nLand use:      0.1 ha      5-7 ha      N/A\nGHG emissions: 1 kg CO2    50 kg CO2   20 kg CO2\nWaste processed: 10 tons    N/A         N/A\n\n=== WASTE-TO-FEED CIRCULAR MODEL ===\nOrganic waste (food, market, brewery)\n  → BSF larvae consume waste (14 days)\n  → Larvae become animal feed (40-45% protein)\n  → Frass becomes organic fertilizer (NPK + microbes)\n  → Crops grow using frass fertilizer\n  → Food waste begins cycle again\n\nEconomic value per ton of waste processed:\n  Dried larvae:  $150-$300\n  Frass:         $40-$80\n  Tipping fee:   $50-$100\n  Total revenue: $240-$480 per ton of waste",
        },
        {
          type: "note",
          tone: "info",
          text: "BSF larvae produce protein with 100× lower greenhouse gas emissions than traditional livestock feed. The circular economy model (waste → larvae → feed → crops → food → waste) makes BSF farming one of the most sustainable food production systems available.",
        },
        {
          type: "list",
          items: [
            "BSF larvae reduce organic waste volume by 70-80% in 14 days",
            "Larvae contain 40-45% protein and 30-35% fat (comparable to fishmeal)",
            "100× lower GHG emissions than traditional livestock feed production",
            "Global BSF market projected to reach $8 billion by 2030",
            "Revenue per ton of waste: $240-$480 (larvae + frass + tipping fees)",
            "BSF protein meal costs $800-$1,200/ton vs fishmeal at $1,200-$1,800/ton",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Purdue Extension E-276 - Black Soldier Fly Composting Guide",
              url: "https://extension.entm.purdue.edu/publications/E-276/E-276.html",
              note: "Clear introduction to the species, its biology and why it is an ideal waste-conversion insect.",
            },
            {
              label: "CGIAR - Black soldier fly farming for feed and biofertilizer (practical guide)",
              url: "https://cgspace.cgiar.org/items/e940c11d-8082-434a-bc62-a2cc44703c8d",
              note: "A farm-level how-to covering the full BSF value chain, written for practitioners.",
            },
          ],
        },
        {
          type: "quiz",
          title: "BSF Fundamentals",
          passPercent: 70,
          questions: [
            {
              question: "How much organic waste can BSF larvae reduce by volume?",
              options: [
                "40-50%",
                "90-95%",
                "70-80%",
                "20-30%",
              ],
              answerIndex: 2,
            },
            {
              question: "How does BSF protein compare to fishmeal in cost?",
              options: [
                "BSF protein meal: $800-$1,200/ton vs fishmeal: $1,200-$1,800/ton",
                "BSF protein is 3× more expensive than fishmeal",
                "Both cost exactly the same per ton",
                "BSF protein is not commercially available",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the projected global BSF market value by 2030?",
              options: [
                "$1 billion",
                "$4 billion",
                "$15 billion",
                "$8 billion",
              ],
              answerIndex: 3,
            },
            {
              question: "How much water does BSF protein production use compared to soy?",
              options: [
                "2,000× less water than soy protein production",
                "The same amount of water",
                "10× more water than soy",
                "BSF requires no water at all",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "BSF Biology & Lifecycle",
      objectives: [
        "Remember — describe the BSF life stages: egg, larva, prepupa, pupa, and adult.",
        "Understand — explain how temperature, moisture, and light drive the lifecycle.",
        "Apply — manage environmental conditions to keep a colony breeding.",
        "Analyze — diagnose a stalled or crashing colony from its stage symptoms.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The Complete BSF Lifecycle: Egg to harvest takes approximately 45 days total, but the active feeding/growing phase is only 14-18 days. Understanding each stage is critical for maintaining continuous production.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QkBUd4dOr7w",
          caption: "The black soldier fly life cycle — egg, larva, prepupa, pupa and adult.",
          summary: "A video on the black soldier fly life cycle. It shows each stage from egg and larva to prepupa, pupa, and adult.",
        },
        {
          type: "paragraph",
          text: "Stage 1 — Egg (4 days): Adult females lay 500-900 eggs in crevices near organic matter. Eggs are tiny, rice-shaped, and cream-colored. Each female produces 2-3 clutches in her 5-8 day adult lifespan. A colony of 1,000 females can produce 1-2 million larvae monthly.",
        },
        {
          type: "paragraph",
          text: "Stage 2 — Larval Feeding (14-18 days): This is the core production phase. Larvae grow from 1 mg to 2,000-2,500 mg — a 2,000× weight increase. They consume 2-3× their body weight in waste daily at peak feeding (days 7-14). The growth curve is exponential: Day 1 = 1mg, Day 7 = 50mg, Day 14 = 1,500mg, Day 21 = 2,000mg.",
        },
        {
          type: "paragraph",
          text: "Stage 3 — Pre-Pupa (14 days): Larvae stop eating, develop a dark brown exoskeleton, and instinctively seek dry, dark areas to pupate. This is the OPTIMAL HARVEST POINT — protein and fat content are highest, and the gut has partially cleared. Self-harvesting systems exploit this behavior: pre-pupae climb ramps out of rearing bins.",
        },
        {
          type: "paragraph",
          text: "Stage 4 — Pupa (10-14 days): Metamorphosis occurs inside the pupal case. Do not disturb. Stage 5 — Adult (5-8 days): Adults emerge, mate, lay eggs, and die. Adults have no functional mouthparts — they do not eat and cannot bite or carry disease. Their sole purpose is reproduction.",
        },
        {
          type: "code",
          text: "=== BSF GROWTH CURVE ===\nDay    Weight     Daily Feed   Stage\n1:     1 mg       Negligible   Neonate\n3:     5 mg       2-5 mg       Early instar\n5:     15 mg      10-20 mg     Early instar\n7:     50 mg      50-100 mg    Feeding instar\n10:    200 mg     200-400 mg   Peak feeding\n14:    1,500 mg   300-500 mg   Late feeding\n17:    2,000 mg   100-200 mg   Pre-pupa onset\n21:    2,500 mg   0 (stopped)  Pre-pupa\n28:    2,500 mg   0            Pre-pupa\n35:    2,500 mg   0            Pupa\n45:    N/A        N/A          Adult emerges\n\nTotal waste consumed per larva: ~14g\n1,000 larvae process: ~14 kg waste in 14 days\n\n=== ENVIRONMENTAL REQUIREMENTS ===\nParameter          Larvae        Adults\nTemperature:       27-30°C       25-30°C\nHumidity:          60-70% RH     70-80% RH\nLight:             Dark          12-14h photoperiod\nSubstrate moisture: 60-70%       N/A\npH:                5-8           N/A\n\nTemperature Thresholds:\n  < 15°C: Development stops completely\n  15-20°C: Very slow growth (60-90 days)\n  20-25°C: Moderate growth (25-35 days)\n  27-30°C: Optimal growth (14-18 days)\n  30-35°C: Acceptable but reduced efficiency\n  > 35°C: Mortality increases sharply\n  > 40°C: Mass mortality\n\n=== CONTINUOUS PRODUCTION SCHEDULE ===\nTo harvest every 3-5 days, maintain 5 breeding cohorts:\nCohort 1: Started Day 1   → Harvest Day 15-19\nCohort 2: Started Day 8   → Harvest Day 22-26\nCohort 3: Started Day 15  → Harvest Day 29-33\nCohort 4: Started Day 22  → Harvest Day 36-40\nCohort 5: Started Day 29  → Harvest Day 43-47\n\nRotate: Harvest Cohort 1 → Start new Cohort 6\n  = Continuous weekly harvest cycle",
        },
        {
          type: "note",
          tone: "info",
          text: "The pre-pupa stage (day 17-21) is the optimal harvest point. Protein content peaks at 42-45%, fat at 30-35%, and the gut has partially cleared. Harvesting too early reduces yield; harvesting too late wastes feed as pre-pupae stop eating.",
        },
        {
          type: "list",
          items: [
            "Full lifecycle: 45 days egg-to-adult, but feeding phase is only 14-18 days",
            "Larvae grow 2,000× in weight from day 1 to day 14",
            "Optimal harvest: pre-pupa stage (day 17-21) — highest protein and fat",
            "Temperature is the critical factor: 27-30°C optimal, <15°C stops development",
            "Maintain 5 cohorts staggered 7 days apart for continuous weekly harvest",
            "1,000 females can produce 1-2 million larvae monthly",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Sheppard 2002 - Rearing Methods for the Black Soldier Fly",
              url: "https://academic.oup.com/jme/article/39/4/695/904029",
              note: "The founding colony-rearing paper: mating, egg hatch and larval development windows.",
            },
            {
              label: "Chia 2018 - Threshold Temperatures & Thermal Requirements",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6211680/",
              note: "Quantified development time and survival at 27-35 C - the numbers behind lifecycle planning.",
            },
          ],
        },
        {
          type: "quiz",
          title: "BSF Lifecycle",
          passPercent: 70,
          questions: [
            {
              question: "At what stage should larvae be harvested for maximum protein content?",
              options: [
                "Adult stage",
                "Late feeding / early pre-pupa (day 17-21)",
                "Day 1 (newly hatched)",
                "Day 7 (early feeding)",
              ],
              answerIndex: 1,
            },
            {
              question: "What temperature range do BSF larvae thrive in?",
              options: [
                "35-40°C",
                "40-45°C",
                "27-30°C",
                "10-15°C",
              ],
              answerIndex: 2,
            },
            {
              question: "How many eggs can a single female BSF lay per clutch?",
              options: [
                "50-100",
                "200-300",
                "2,000-3,000",
                "500-900",
              ],
              answerIndex: 3,
            },
            {
              question: "How much waste do 1,000 larvae process in 14 days?",
              options: [
                "Approximately 14 kg",
                "140 kg",
                "1.4 kg",
                "140 grams",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Setting Up a BSF Farm",
      objectives: [
        "Remember — list the components of a BSF facility.",
        "Understand — explain how scale and climate shape the facility design.",
        "Apply — plan a facility layout with breeding, nursery, and processing zones.",
        "Evaluate — judge the capital cost of a BSF venture against its revenue.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Small-Scale BSF Farm Setup: Starting a BSF farm requires minimal investment compared to traditional livestock. The basic equipment is simple and can be sourced locally in most regions.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=qc7xCVuJJCs",
          caption: "Black Soldier Fly Farming at Home: How to Set Up a BSF Composting Bin",
          summary: "A guide to setting up a black soldier fly composting bin at home. It shows how to start a home BSF farm.",
        },
        {
          type: "paragraph",
          text: "Equipment Needed: (1) Rearing bins: 100L plastic containers with drainage holes (start with 10-20 bins at $10-$20 each). (2) Breeding cage: Mesh enclosure (1m × 1m × 1.5m) for adult flies ($50-$100). (3) Egg collection stations: Corrugated cardboard strips in crevices ($5 materials). (4) Organic waste source: Partner with restaurants, markets, breweries. (5) Heating: Heat mats for cold climates ($50-$200). (6) Moisture management: Spray bottles, drainage trays.",
        },
        {
          type: "paragraph",
          text: "Space Requirements: Small scale (100 kg waste/day): 20-30 m². Medium scale (1 ton/day): 100-200 m². Commercial (10+ tons/day): 1,000+ m². The key advantage is vertical stacking — rearing bins stack 5-10 high, multiplying productive capacity per square meter of floor space.",
        },
        {
          type: "paragraph",
          text: "Waste Stream Management: Not all waste is suitable. IDEAL: fruit/vegetable waste, brewery spent grain, bakery waste, coffee grounds, market waste, restaurant pre-consumer waste. AVOID: meat/dairy (pests, odor), citrus (too acidic), onions/garlic (repellent), oily/greasy food, pet waste. Preparation: shred to 1-2 cm particles, mix 3:1 waste to carbon source (bran/sawdust), target 60-70% moisture, pre-ferment 24-48 hours.",
        },
        {
          type: "code",
          text: "=== BSF FARM SETUP GUIDE ===\n\nScale          Space    Investment  Waste/day  Revenue/month\nSmall:         20-30m²  $2,000-5K   100 kg     $500-$1,500\nMedium:       100-200m² $15K-$30K   1 ton      $5,000-$15K\nCommercial:   1,000m²+  $100K+      10+ tons   $50,000+\n\n=== EQUIPMENT CHECKLIST ===\n[x] Rearing bins (100L, with drainage): 10-20 × $15 = $150-$300\n[x] Breeding cage (mesh, 1m³):         1 × $75 = $75\n[x] Egg collection cardboard:           $10\n[x] Heat mat (if needed):              $50-$200\n[x] Moisture management supplies:       $20\n[x] Scale (for weighing waste/output):  $50-$100\n[x] Thermometer + hygrometer:           $20\n[x] Hand tools (shovel, sieve):        $50\n[x] FREE: Waste source partnership      $0\n\nTotal small-scale startup: $425-$1,000\n(basic setup without heating)\n\n=== WASTE PREPARATION PROTOCOL ===\n1. Collect waste from approved sources\n2. Inspect for contaminants (plastic, metal, glass)\n3. Shred/blend to 1-2 cm particle size\n4. Mix 3 parts waste + 1 part carbon source\n   Carbon sources: wheat bran, rice bran, sawdust, dried leaves\n5. Check moisture: squeeze test (1-2 drops = 60-70%)\n6. Pre-ferment 24-48 hours in covered bin\n   (develops microbial colonies larvae need)\n7. Cool to <30°C before adding to larvae\n8. Add to rearing bins at 5-10 kg per bin\n\n=== FEEDSTOCK APPROVAL MATRIX ===\nWaste Type          Approval  Notes\nFruit/veg waste:   YES       Optimal — best results\nBrewery grain:      YES       Good protein, pre-mix\nBakery waste:       YES       High carb, add carbon\nCoffee grounds:     YES       Good, pre-ferment\nMarket waste:       YES       Sort out plastic first\nRestaurant waste:   YES       Pre-consumer only\nMeat/dairy:         AVOID     Pests, odor, pathogens\nCitrus:             AVOID     Too acidic (pH < 3)\nOnion/garlic:       AVOID     Repellent properties\nOily/greasy:        AVOID     Slows digestion\nPet waste:          NEVER     Pathogens, ethics",
        },
        {
          type: "note",
          tone: "warn",
          text: "Always test incoming waste for pesticide residues. Chemicals can kill larvae or accumulate in the protein, making it unsafe for animal consumption. Establish a documented feedstock sourcing protocol and maintain records of all waste inputs.",
        },
        {
          type: "list",
          items: [
            "Small-scale startup: $425-$1,000 for basic equipment (20-30 m² space)",
            "Best waste: fruit/vegetable waste, brewery grain, bakery waste, coffee grounds",
            "Waste preparation: shred to 1-2 cm, mix 3:1 with carbon source, 60-70% moisture",
            "Never use: meat/dairy, citrus, onions/garlic, oily food, pet waste",
            "Pre-ferment waste 24-48 hours before feeding to develop microbial colonies",
            "Always test for pesticide residues before adding waste to larvae",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMass - Black Soldier Fly Larvae Manual",
              url: "https://scholarworks.umass.edu/bitstreams/57381598-8fc2-471f-b3c1-e1f4ed402287/download",
              note: "Housing, colony establishment and climate parameters (27 C, 30-90% RH) for a working facility.",
            },
            {
              label: "Steady-state modular BSF rearing system (open research)",
              url: "https://www.sciencedirect.com/science/article/pii/S0956053X25004842",
              note: "A continuous-flow facility design that converts cafeteria waste into frass and larvae around the clock.",
            },
          ],
        },
        {
          type: "quiz",
          title: "BSF Farm Setup",
          passPercent: 70,
          questions: [
            {
              question: "Which waste stream is BEST for BSF larvae?",
              options: [
                "Oily restaurant waste",
                "Fruit and vegetable waste",
                "Meat and dairy waste",
                "Citrus waste",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the recommended ratio of waste to carbon source?",
              options: [
                "1:3",
                "5:1",
                "3:1 (waste:carbon)",
                "1:1",
              ],
              answerIndex: 2,
            },
            {
              question: "How much does a basic small-scale BSF setup cost?",
              options: [
                "$50,000-$100,000",
                "$10,000-$50,000",
                "$10-$50",
                "$425-$1,000 (rearing bins, cage, basic supplies)",
              ],
              answerIndex: 3,
            },
            {
              question: "Why must waste be pre-fermented 24-48 hours before feeding?",
              options: [
                "To develop microbial colonies that larvae need to begin digestion",
                "To kill all bacteria",
                "To reduce the waste volume by 50%",
                "Pre-fermentation is not necessary",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Larval Rearing & Feeding",
      objectives: [
        "Remember — list the feedstocks BSF larvae can process.",
        "Understand — explain how feedstock quality and moisture affect conversion rates.",
        "Apply — prepare and load a rearing unit with the correct larval density and feed rate.",
        "Analyze — troubleshoot slow growth, mortality, or foul odour in a rearing unit.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Larval Rearing Systems: There are two main approaches. The Tray System (small-medium scale) uses stackable plastic trays filled with 5-10 kg prepared substrate and 1,000-5,000 larvae each. The Flow-Through System (commercial) uses conveyors or channels where fresh substrate enters at one end and mature larvae self-harvest at the other.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=M8vcd0fBMoU",
          caption: "Feeding and rearing black soldier fly larvae.",
          summary: "Episode four of a series on feeding and rearing black soldier fly larvae. It shows how to feed larvae and manage their growth.",
        },
        {
          type: "paragraph",
          text: "Feeding Protocol by Week: Week 1 — fine-ground substrate, high moisture (70%), larvae are tiny and need easily accessible food. Week 2 — coarser substrate, standard moisture (60-65%), peak consumption phase. Week 3 — reduce feeding, begin gut clearing. Final 24 hours — no feed at all, allowing gut purge for cleaner protein output.",
        },
        {
          type: "paragraph",
          text: "Stocking Density: Too few larvae = waste not processed fast enough, potential for mold and odor. Too many = competition, cannibalism, stunted growth. Optimal: 5,000-10,000 larvae per 60×40 cm tray (approximately 5-10 kg substrate). This gives each larva ~1g of food per day at peak feeding.",
        },
        {
          type: "paragraph",
          text: "Pest Management: BSF colonies are remarkably resilient, but mites (tiny white mites competing for food — reduce moisture, remove affected trays), house flies (compete with BSF — maintain proper density, seal breeding areas), ants (attack eggs — use oil barriers on bin legs), and mold (overly wet substrate — improve drainage, add carbon source) are the most common issues.",
        },
        {
          type: "code",
          text: "=== LARVAL REARING SYSTEMS ===\n\nTray System (Small-Medium Scale):\n  Tray size: 60cm × 40cm × 15cm\n  Substrate per tray: 5-10 kg\n  Larvae per tray: 1,000-5,000\n  Stack height: 5-10 trays\n  Yield per tray: 2-5 kg fresh larvae\n  Labor: Check daily, feed every 2-3 days\n\nFlow-Through System (Commercial):\n  Channel/conveyor width: 1-2 m\n  Channel length: 10-30 m\n  Substrate flow: continuous\n  Self-harvesting: pre-pupae climb ramps\n  Automation: feeding + moisture + harvest\n  Labor: Minimal (monitoring only)\n\n=== FEEDING PROTOCOL BY WEEK ===\nWeek 1 (Days 1-7):\n  Substrate: Fine-ground, blended\n  Moisture: 70% (very wet)\n  Feed rate: 2-5 kg/1000 larvae total\n  Observation: Larvae tiny, barely visible\n\nWeek 2 (Days 7-14):\n  Substrate: Coarser, less processed\n  Moisture: 60-65%\n  Feed rate: 10-14 kg/1000 larvae total\n  Observation: Rapid growth, visible feeding\n\nWeek 3 (Days 14-17):\n  Substrate: Reduce quantity\n  Moisture: 50-55% (drier)\n  Feed rate: 2-3 kg/1000 larvae total\n  Observation: Pre-pupa darkening begins\n\nFinal 24 hours:\n  NO FEED — gut purge for clean protein\n  Allow larvae to empty digestive tract\n  Improves protein purity and taste\n\n=== STOCKING DENSITY GUIDE ===\nTray (60×40cm):\n  Too few:    <1,000 larvae → mold, slow processing\n  Optimal:    2,000-5,000 larvae → fast processing, good yield\n  Too many:   >10,000 larvae → competition, cannibalism\n\nPer 100 kg waste/day:\n  Rearing bins needed: 5-10\n  Larvae colony size: 50,000-100,000\n  Space required: 5-10 m²",
        },
        {
          type: "note",
          tone: "info",
          text: "The final 24-hour gut purge before harvest is critical. Without it, dried larvae contain gut residue that reduces protein purity and can cause digestive issues in animals. This simple step improves product quality by 15-20%.",
        },
        {
          type: "list",
          items: [
            "Tray system for small-scale, flow-through for commercial operations",
            "Feed protocol: fine substrate + 70% moisture week 1, coarser + 65% week 2",
            "Final 24-hour gut purge: no feed before harvest for cleaner protein",
            "Optimal stocking: 2,000-5,000 larvae per 60×40 cm tray",
            "Common pests: mites, house flies, ants, mold — all manageable with moisture control",
            "Pre-pupa self-harvesting: larvae instinctively climb ramps seeking dry areas",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Siddiqui 2022 - BSFL and their affinity for organic waste",
              url: "https://www.sciencedirect.com/science/article/pii/S0956053X22000010",
              note: "Waste reduction up to 84.8% and waste-to-biomass conversion rates by substrate type.",
            },
            {
              label: "Tariq 2025 - Black Soldier Fly: A Keystone Species for the Future",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12386371/",
              note: "Bioconversion efficiencies and why feedstock quality drives larval performance.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Larval Rearing",
          passPercent: 70,
          questions: [
            {
              question: "Why should feeding stop 24 hours before harvest?",
              options: [
                "To prevent disease",
                "To allow gut purge for cleaner protein and better product quality",
                "To save money on feed",
                "To make larvae grow larger",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the optimal stocking density for a 60×40 cm rearing tray?",
              options: [
                "20,000 larvae per tray",
                "Density does not matter",
                "2,000-5,000 larvae per tray",
                "500 larvae per tray",
              ],
              answerIndex: 2,
            },
            {
              question: "What moisture level should substrate have during week 1?",
              options: [
                "40% moisture (dry and crumbly)",
                "90% moisture (nearly liquid)",
                "50% moisture (moderate)",
                "70% moisture (fine-ground, very wet)",
              ],
              answerIndex: 3,
            },
            {
              question: "How should you deal with mites in a BSF colony?",
              options: [
                "Reduce moisture and remove affected trays",
                "Add more feed to distract them",
                "Spray pesticides on the larvae",
                "Ignore them — mites are harmless",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Harvesting & Processing",
      objectives: [
        "Remember — describe the harvesting steps from larvae to finished products.",
        "Understand — explain how prepupal self-harvesting works.",
        "Apply — run separation, drying, and processing to a marketable standard.",
        "Evaluate — judge which products: protein meal, oil, or frass, earn the most per tonne.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvesting Methods: (1) Manual — dump trays, larvae migrate away from light, sieve through 2-3mm mesh. Best for small scale (<100 kg waste/day). (2) Self-Harvesting — install ramps at bin edges, pre-pupae climb out automatically into collection bins. Harvests 80-90% without manual labor. (3) Light-Based — shine bright light on one side, photophobic larvae migrate to dark side, remove frass from lit side.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=CaTPSdJRd6g",
          caption: "Inside China's massive black soldier fly farms — turning organic waste into protein.",
          summary: "A look inside large black soldier fly farms in China. It shows how organic waste is turned into protein at industrial scale.",
        },
        {
          type: "paragraph",
          text: "Post-Harvest Processing: Rinse larvae in clean water → gut purge 24 hours without feed → kill by freezing (-18°C for 24 hours) or blanching (80°C for 3 minutes) → dry using dehydrator (70°C for 8-12 hours) → store dried larvae in airtight containers. Dried larvae are shelf-stable for 6-12 months.",
        },
        {
          type: "paragraph",
          text: "Value-Added Products: Fresh larvae (sell directly as poultry/aquaculture feed, $0.50-$1.00/kg). Dried larvae (shelf-stable protein, $3-$6/kg). BSF protein meal (ground dried larvae replacing fishmeal/soy, $800-$1,200/ton). BSF oil (extracted fat for biofuel, cosmetics, feed additive, $1,000-$1,500/ton). Frass fertilizer (nutrient-rich organic fertilizer with NPK + beneficial microbes, $200-$400/ton).",
        },
        {
          type: "paragraph",
          text: "Nutritional Composition of Dried Larvae: Crude Protein 40-45%, Crude Fat 30-35%, Fiber 8-10%, Calcium 5-8% (excellent for laying hens), Phosphorus 0.5-1%. The amino acid profile is comparable to fishmeal: high in lysine, methionine, and threonine — the three limiting amino acids in poultry and aquaculture diets.",
        },
        {
          type: "code",
          text: "=== HARVEST YIELD CALCULATOR ===\n\nInput: 1,000 larvae starting colony\nFeeding period: 14 days\nWaste processed: 14 kg\n\nExpected yield:\n  Fresh larvae:  2.0 kg (at 2g each)\n  Dried larvae:  0.6 kg (30% of fresh weight)\n  Protein meal:  0.54 kg (90% recovery)\n  Frass:         8-10 kg (dried)\n\nRevenue estimate:\n  Dried larvae:  $1.80-$3.60 ($3-$6/kg)\n  Frass:         $1.60-$4.00 ($0.20-$0.40/kg)\n  Total:         $3.40-$7.60 per 1,000 larvae batch\n\n=== SCALE-UP ECONOMICS ===\nColony Size    Waste/day   Larvae/month  Revenue/month\n1,000:        0.1 kg      2 kg          $6-$12\n10,000:       1 kg        20 kg         $60-$120\n100,000:      10 kg       200 kg        $600-$1,200\n1,000,000:    100 kg      2,000 kg      $6,000-$12,000\n10,000,000:   1 ton       20,000 kg     $60K-$120K\n\n=== DRYING METHODS ===\nMethod          Time        Cost      Quality\nDehydrator:    8-12 hrs    Low       Excellent\nOven (60°C):   12 hrs      Medium    Good\nSun drying:    2-3 days    Free      Variable\nFreeze dryer:  24-48 hrs   High      Premium\n\nTarget moisture: <10% for long-term storage\nBelow 8%: no mold risk for 6-12 months\n\n=== PRODUCT SPECIFICATIONS ===\nProduct          Protein%  Fat%    Price/unit\nFresh larvae:    40-45%   30-35%  $0.50-1.00/kg\nDried larvae:    40-45%   30-35%  $3-6/kg\nProtein meal:    55-65%   10-15%  $800-1,200/ton\nBSF oil:         N/A      95%+    $1,000-1,500/ton\nFrass:           3-5%     1-2%    $200-400/ton",
        },
        {
          type: "note",
          tone: "info",
          text: "Self-harvesting with ramps is the most efficient method for medium-large operations. Pre-pupae instinctively climb out of rearing bins seeking dry, dark areas — exploiting this natural behavior eliminates manual labor for 80-90% of the harvest.",
        },
        {
          type: "list",
          items: [
            "Dried BSF larvae: 40-45% protein, 30-35% fat, comparable to fishmeal",
            "Self-harvesting ramps exploit pre-pupa behavior, collecting 80-90% automatically",
            "Drying to <10% moisture ensures 6-12 months shelf stability",
            "Frass fertilizer: $200-$400/ton with NPK + beneficial microbes",
            "Protein meal replaces fishmeal at $800-$1,200/ton vs $1,200-$1,800/ton",
            "1 million larvae colony processes 100 kg waste/day, generating $6K-$12K/month",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "BSF Larvae and Frass production review (open access)",
              url: "https://www.mdpi.com/2077-0472/16/3/309",
              note: "Self-harvesting, sieving, drying and the protein-meal and frass product streams that follow.",
            },
            {
              label: "ECHO - Black Soldier Fly Larvae Production",
              url: "https://www.echocommunity.org/en/resources/86a8212a-a048-41c6-ab31-536c111e75ac",
              note: "Field note on larval biomass (37-63% protein) and practical harvesting approaches.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Harvesting & Processing",
          passPercent: 70,
          questions: [
            {
              question: "What is the crude protein content of dried BSF larvae?",
              options: [
                "60-70%",
                "40-45%",
                "15-20%",
                "25-30%",
              ],
              answerIndex: 1,
            },
            {
              question: "Which harvesting method is most suitable for commercial operations?",
              options: [
                "Light-based harvesting",
                "Chemical treatment",
                "Self-harvesting with ramps (80-90% collected automatically)",
                "Manual sieving",
              ],
              answerIndex: 2,
            },
            {
              question: "What target moisture content ensures long-term shelf stability?",
              options: [
                "20-25%",
                "40-50%",
                "Moisture content does not affect storage",
                "Below 10% (below 8% for 6-12 months with no mold risk)",
              ],
              answerIndex: 3,
            },
            {
              question: "How does BSF protein meal compare to fishmeal in price?",
              options: [
                "BSF protein meal: $800-$1,200/ton vs fishmeal: $1,200-$1,800/ton",
                "BSF protein meal is twice as expensive",
                "Both cost exactly $1,500/ton",
                "BSF protein meal is not commercially available",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Business & Marketing BSF Products",
      objectives: [
        "Remember — list the market channels for BSF products.",
        "Understand — explain the regulatory status of insect meal for feed in different markets.",
        "Apply — build a simple unit-economics model for a BSF facility.",
        "Create — design a go-to-market plan for larvae, meal, or frass.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Business Models for BSF Farming: (1) Waste Processing Service — charge businesses $50-$100/ton to collect organic waste, plus earn revenue from larvae and frass. Clients: restaurants, food processors, markets, breweries. (2) Animal Feed Production — produce dried larvae or protein meal for poultry, aquaculture, or pet food at $800-$1,200/ton. (3) Integrated Model (recommended) — combine all three revenue streams for maximum value.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=u34T06JOMp8",
          caption: "The business of commercial black soldier fly larvae production.",
          summary: "A video on the business of commercial black soldier fly larvae production. It covers production, markets, and selling BSF products.",
        },
        {
          type: "paragraph",
          text: "Target Markets: Poultry farmers (replace soy/fishmeal at 10-20% inclusion in layer and broiler diets), aquaculture farms (replace fishmeal in tilapia, catfish, shrimp feeds), pet food industry (premium insect-based dog/cat treats at $10-$20/kg), organic farmers (BSF frass as certified organic fertilizer), and composting operations (pre-processing with BSF before traditional composting).",
        },
        {
          type: "paragraph",
          text: "Certifications to Pursue: Organic certification (for frass — attracts premium organic farmers), feed safety certification (ISO 22000), HACCP for food safety processing, and carbon credit verification (BSF processing generates verified carbon offsets). Regulatory note: the EU approved BSF larvae as aquaculture feed in 2021 and as poultry/pig feed in 2022. Check local regulations — some countries require novel feed ingredient approval.",
        },
        {
          type: "code",
          text: "=== BSF BUSINESS MODEL COMPARISON ===\n\nModel              Revenue Sources          Risk    Complexity\nWaste processing:  Tipping fees only        Low     Low\nFeed production:   Larvae/frass sales       Medium  Medium\nIntegrated:        Tipping + larvae +        Low     Medium\n                   frass + carbon credits\n\n=== STARTUP COSTS & BREAK-EVEN ===\nScale         Investment   Monthly Cost   Break-Even\nSmall ($5K):  $2,000-5K    $500-$1,500    6-12 months\nMedium ($30K): $15K-$30K   $3K-$8K        12-18 months\nCommercial:   $100K+       $20K-$50K      18-24 months\n\n=== INTEGRATED MODEL REVENUE (Medium Scale) ===\nRevenue Stream       Annual Revenue  Margin\nWaste processing:    $30,000-$60K    60-70%\nDried larvae:        $40,000-$80K    50-60%\nProtein meal:        $20,000-$40K    55-65%\nFrass fertilizer:    $10,000-$20K    70-80%\nCarbon credits:      $5,000-$15K     80-90%\nTotal:               $105K-$215K     55-65%\n\n=== CERTIFICATIONS TIMELINE ===\nCertification         Cost       Timeline  Benefit\nOrganic (frass):      $1K-$3K   6-12 mo   Premium pricing\nFeed safety (ISO):    $5K-$15K  12-18 mo  Access to feed cos\nHACCP:                $3K-$10K  6-12 mo   Food safety compliance\nCarbon credits:       $5K-$20K  12-24 mo  Additional revenue",
        },
        {
          type: "note",
          tone: "info",
          text: "The integrated model (waste processing + feed production + fertilizer + carbon credits) is recommended for new BSF farmers. Multiple revenue streams reduce risk and create a stronger value proposition for investors and partners.",
        },
        {
          type: "list",
          "items": [
            "Integrated model (waste + feed + fertilizer) is the recommended business approach",
            "Waste processing: charge $50-$100/ton plus earn from larvae and frass",
            "Medium-scale integrated farm: $105K-$215K annual revenue at 55-65% margin",
            "Break-even: 6-12 months (small), 12-18 months (medium), 18-24 months (commercial)",
            "EU approved BSF as poultry/pig feed in 2022 — check local regulations",
            "Certifications (organic, ISO, HACCP) unlock premium markets and higher prices",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Munthali 2023 - Economic Cost-Benefit Analysis of BSF",
              url: "https://ageconsearch.umn.edu/record/338590/?ln=en",
              note: "Profitability assessment of BSF as animal/fish feed, including sensitivity analysis of costs and prices.",
            },
            {
              label: "Wageningen UR - Profitability Potential of BSF Larvae",
              url: "https://edepot.wur.nl/549892",
              note: "Enterprise-level economics of rearing larvae on manure, with labor and feed-cost breakdowns.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Business & Marketing",
          passPercent: 70,
          questions: [
            {
              question: "What is the recommended business model for new BSF farmers?",
              options: [
                "Integrated model (waste processing + feed production + fertilizer sales)",
                "Waste processing only",
                "Animal feed production only",
                "Franchise model",
              ],
              answerIndex: 0,
            },
            {
              question: "When did the EU approve BSF larvae as poultry and pig feed?",
              options: [
                "2020",
                "2022",
                "2018",
                "2019",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the break-even timeline for a small-scale BSF farm ($5K investment)?",
              options: [
                "18-24 months",
                "3-5 years",
                "6-12 months",
                "1-3 months",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the approximate annual revenue for a medium-scale integrated BSF farm?",
              options: [
                "$10,000-$20,000",
                "$500,000-$1,000,000",
                "$1,000-$5,000",
                "$105,000-$215,000",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
