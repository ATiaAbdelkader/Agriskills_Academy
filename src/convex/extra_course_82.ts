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

export const extraCourse82: ExtraCourse = {
  title: "Soil Testing & Fertilizer Planning",
  description: "Read your soil like a balance sheet — sampling correctly, interpreting test results, and building nutrient plans that match crop demand without wasting money.",
  category: "Soil & Water",
  priceCents: 0,
  durationMinutes: 32,
  instructor: "Dr. Sofia Lindqvist",
  instructorTitle: "Soil Fertility Specialist",
  order: 82,
  modules: [
    {
      title: "Taking a Soil Sample That Means Something",
      objectives: [
        "Apply — zone a field and take composite samples that honestly represent it.",
        "Analyze — avoid contamination and bias in sampling tools, timing, and handling.",
        "Evaluate — choose sampling timing by purpose (fall for P/K/lime, spring for nitrate).",
        "Create — a repeatable field-sampling protocol for your farm.",
      ],
      content: [
        { type: "paragraph", text: "A soil test is only as good as the sample. One poorly taken core misrepresents an entire field and can drive thousands of dollars in wrong fertilizer spending. The goal is a composite sample that honestly represents the nutrient status of a uniform zone. A single lab report cannot be more accurate than the sampling that fed it." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=3_U9Z3fy0Ig",
          caption: "How to take a soil sample.",
          summary: "A video on how to take a soil sample. It shows where and how to collect samples that represent the field.",
        },
        { type: "code", text: "Sampling Protocol:\n\nZONING THE FIELD:\n  Identify 2-5 management zones per field based on:\n    - Soil type changes (check county soil survey)\n    - Yield map patterns (3+ years of data ideal)\n    - Visible differences (color, drainage, slope)\n    - History (manure piles, old buildings, orchards)\n\n  Each zone: sample separately, label clearly.\n\nCORE COLLECTION:\n  Depth: 0-15 cm (0-6 inches) for standard tests\n         15-30 cm for nitrate-N (deep sampling)\n         0-8 cm for pH in no-till (acid surface)\n\n  Number of cores per zone: 15-25 random points\n  Pattern: zigzag across zone, avoid regular grid\n  Tools: soil probe or auger (not a spade)\n  Container: clean PLASTIC bucket (not metal)\n\n  AVOID:\n    - Old fence lines and hedgerows\n    - Manure piles and composting areas\n    - Gateways and feeding areas\n    - Headlands where sprayers turn\n    - Within 5m of field edges\n    - Recently limed or fertilized spots\n    - Waterlogged or eroded areas\n    - Under power lines (ash contamination)" },
        { type: "paragraph", text: "Timing matters: sample at the same time of year consistently. Fall samples (post-harvest) are best for P, K, Mg, and lime planning because these are relatively stable. Spring samples before planting are best for nitrogen because nitrate-N fluctuates seasonally. Never sample within 6 weeks of fertilization, liming, or manure application — these create hot spots that misrepresent the whole zone." },
        { type: "paragraph", text: "Sample Handling: Air-dry the composite sample on clean newspaper for 24-48 hours (do not oven-dry or microwave). Break clumps, remove roots and stones, mix thoroughly, and send 500g to the lab in a labeled bag with GPS coordinates, previous crop, planned crop, and any unusual observations. Keep a duplicate sample in a sealed bag for your records. Store sampling tools in a clean bag between zones to avoid cross-contamination." },
        { type: "note", tone: "info", text: "One bad core poisons the whole sample: sample to the correct depth (6 inches for most field crops), take 10–15 cores per area, and never sample wet soil or fertilizer bands. A $15 test is only as good as the care you put into collecting it." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NC State — Soil Sampling Strategies for Site-Specific Management",
              url: "https://content.ces.ncsu.edu/soil-sampling-strategies-for-site-specific-field-management",
              note: "Grid vs zone sampling and core counts for reliable results.",
            },
            {
              label: "Nebraska G1740 — Guidelines for Soil Sampling",
              url: "https://extensionpubs.unl.edu/publication/g1740/na/pdf/view",
              note: "Field-tested procedures for representative composite samples.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many cores should a composite sample include?", options: ["1-2", "15-25", "100+", "None - one big shovel-full"], answerIndex: 1 },
          { question: "Why avoid metal buckets when sampling?", options: ["Soil sticks to them", "They rust", "Metal contaminates micronutrient tests, especially zinc", "Too heavy"], answerIndex: 2 },
          { question: "Why is fall preferred for P and K testing?", options: ["Weather is cooler", "Results come faster", "Lab is less busy", "P and K levels are relatively stable post-harvest, giving accurate baseline"], answerIndex: 3 },
          { question: "What depth should standard nutrient tests sample to?", options: ["0-15 cm", "15-30 cm", "30-60 cm", "0-5 cm"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Reading the Test Report",
      objectives: [
        "Remember — recall what each soil test value (pH, OM, CEC, P, K) means.",
        "Understand — why extraction methods (Olsen, Bray, Mehlich-3) make values non-comparable.",
        "Apply — interpret a report against your lab's sufficiency ranges.",
        "Analyze — spot red flags that override fertilizer math (low pH, high P with low yield).",
      ],
      content: [
        { type: "paragraph", text: "A standard soil test report shows pH, organic matter, phosphorus (P), potassium (K), magnesium (Mg), calcium (Ca), and cation exchange capacity (CEC). Each number tells a specific story. Learn what each means before acting — misinterpreting a soil test is worse than not testing at all because it gives false confidence." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=yjHAM8AACL4",
          caption: "Reading a soil test report.",
          summary: "A video on reading a soil test report. It explains the values on the report and what they mean.",
        },
        { type: "code", text: "Soil Test Interpretation Guide:\n\npH (water extraction):\n  < 5.0    Severely acidic - aluminum/manganese toxicity\n  5.0-5.5  Strongly acidic - P locked up, lime needed\n  5.5-6.0  Moderately acidic - most crops need lime\n  6.0-6.5  Slightly acidic - IDEAL for most crops\n  6.5-7.0  Neutral - optimal range\n  7.0-7.5  Slightly alkaline - Fe/Mn/Zn deficiency risk\n  > 7.5    Strongly alkaline - severe micronutrient lockout\n\nCEC (Cation Exchange Capacity):\n  < 5 meq/100g  Sandy soil - low nutrient holding capacity\n    -> Split applications, frequent small doses\n    -> Prone to leaching losses\n  5-15 meq/100g Loam - moderate capacity\n    -> Standard management, balanced approach\n  15-25 meq/100g Clay loam - high capacity\n    -> Can build reserves, fewer applications needed\n  > 25 meq/100g Heavy clay - very high capacity\n    -> Slow response to amendments, build slowly\n\nOrganic Matter (OM):\n  < 2%  Low - poor structure, low water holding, needs building\n  2-3% Moderate - typical for annual cropping\n  3-5% Good - fertile, good structure\n  > 5%  High - excellent fertility, good water holding\n\nP and K Sufficiency Ranges (Mehlich-3):\n  Phosphorus: < 20 ppm Low | 20-40 Optimal | > 40 High\n  Potassium:  < 120 ppm Low | 120-200 Optimal | > 200 High\n\n  NOTE: These ranges vary by test method and region.\n  Always use YOUR lab's sufficiency ranges." },
        { type: "paragraph", text: "Critical: Extraction method matters. Olsen P (sodium bicarbonate) is for alkaline soils (pH > 7.0). Bray-P (acid ammonium fluoride) is for acidic soils (pH < 7.0). Mehlich-3 is a universal method used widely. A value of 30 ppm Olsen P is very different from 30 ppm Bray-P. Never compare numbers across methods — always reference your lab's own calibration curves." },
        { type: "paragraph", text: "Red flags that override fertilizer math: (1) pH below 5.5 — lime first, fertilize second. Phosphorus added to very acidic soil is locked up by aluminum and iron within days. (2) Very high P with low yield signals an availability problem (compaction, waterlogging, cold soils, root disease) rather than a supply problem — more fertilizer will not fix a root problem. (3) CEC above 30 meq/100g with low base saturation — indicates high acidity adsorbed on clay, requiring massive lime amounts. (4) Extremely high K relative to Mg (> 2:1 ratio) — induced Mg deficiency even when soil Mg tests adequate." },
        { type: "note", tone: "warn", text: "Numbers without context are noise: compare P and K against the lab's critical levels for YOUR crop, not the neighbor's. And pH is the master switch — fixing pH before chasing nutrients saves money and frustration." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Ohio State — Interpreting a Soil Test Report",
              url: "https://cfaes.osu.edu/fact-sheet/interpreting-soil-test-report",
              note: "Reading pH, P and K levels and the lime/fertilizer recommendations.",
            },
            {
              label: "Missouri G9077 — Understanding Your Soil Test Report",
              url: "https://extension.missouri.edu/publications/g9077",
              note: "Practical guide to soil test chemistry for agronomic decisions.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does low CEC tell you?", options: ["The lab made an error", "Sandy soil with low nutrient-holding capacity, needing split applications", "High organic matter", "Excess calcium"], answerIndex: 1 },
          { question: "At what pH does aluminum toxicity become a concern?", options: ["Below 8.0", "Around neutral 7.0", "Below approximately 5.5", "pH never affects toxicity"], answerIndex: 2 },
          { question: "Why can you not compare Olsen P and Bray-P values directly?", options: ["They test different depths", "One is more accurate", "They measure different elements", "They use different extraction chemicals with different solubility"], answerIndex: 3 },
          { question: "What does very high P with low crop yield usually indicate?", options: ["An availability problem such as compaction or root disease, not a supply problem", "The soil test is wrong", "The crop variety is poor", "The farmer should add more phosphorus"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Crop Nutrient Removal and Demand Curves",
      objectives: [
        "Remember — list nutrient removal rates for the crops you grow.",
        "Apply — compute total crop demand from target yield and removal rates.",
        "Analyze — match application timing to the crop's uptake curve.",
        "Create — a fertilizer budget that subtracts soil supply, credits, and losses.",
      ],
      content: [
        { type: "paragraph", text: "Fertilizer planning starts with removal: what did the last crop take out of the soil? Every tonne of harvested crop removes a specific quantity of nutrients. This is the fundamental starting point for any fertility budget — you must replace what you remove, then adjust for soil supply and efficiency losses." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5zwSjU2Xd9c",
          caption: "Revising the crop nutrient uptake and removal guidelines.",
          summary: "A soils and crops video on revising crop nutrient uptake and removal guidelines. It explains how much nutrient crops take up and remove.",
        },
        { type: "code", text: "Nutrient Removal per Tonne of Harvested Product:\n\nCrop              | N (kg) | P2O5 (kg) | K2O (kg) | CaO (kg) | MgO (kg)\n------------------|--------|-----------|----------|----------|----------\nWheat grain        | 20-28  | 8-12      | 5-7      | 1-2      | 2-3\nMaize grain        | 15-18  | 6-8       | 4-5      | 0.5-1    | 2-3\nBarley grain       | 18-22  | 7-10      | 4-6      | 1-2      | 2-3\nRice grain         | 18-24  | 8-11      | 3-5      | 0.5-1    | 2-4\nSoybean grain      | 55-65  | 10-14     | 15-20    | 4-6      | 5-7\nCanola seed        | 35-45  | 15-20     | 10-15    | 3-5      | 4-6\nPotato tubers      | 2-4    | 1-2       | 3-5      | 0.5-1    | 0.5-1\nTomato fruit       | 2-3    | 0.5-1     | 3-4      | 0.5-1    | 0.5-1\nAlfalfa hay (1st cut)| 20-25 | 4-6      | 18-25    | 15-20    | 4-6\nGrass silage       | 18-22  | 5-8       | 18-25    | 5-8      | 3-5\nCorn silage        | 8-12   | 3-5       | 8-12     | 3-5      | 2-3\n\nKey insight: Silage and hay crops remove 3-5x more\nK than grain crops because the whole plant leaves.\nGrazing returns ~60-80% of K to soil via manure." },
        { type: "paragraph", text: "Demand is not linear through the season. Cereals take most nitrogen during the 4-week window from stem extension through flowering — applying all N at planting means much of it sits unused in the soil during early growth, then runs out during the critical grain-fill period. Potatoes peak potassium demand during tuber bulking (weeks 8-14 after planting). Correct timing matches the uptake curve." },
        { type: "paragraph", text: "The Fertilizer Budget Equation: Target yield x removal rate = total crop demand. Subtract: (1) Soil supply (from test: low/optimal/high maps to roughly 30/50/70% of crop demand). (2) Credit from previous legume crop (alfalfa: 100-150 kg N/ha, soybean: 30-50 kg N/ha). (3) Credit from manure application (see manure analysis). (4) Credit from irrigation water (some wells carry 10-40 mg/L NO3-N). (5) Atmospheric deposition (10-20 kg N/ha/year in humid regions). Result = fertilizer requirement. Efficiency factor: assume 50-70% of applied N is available to the crop (losses from leaching, denitrification, volatilization)." },
        { type: "note", tone: "info", text: "Removal math is the backbone of fertility: a 200-bushel corn crop removes roughly 180 lb N, 80 lb P2O5, and 60 lb K2O from the field. Whatever you don't replace this year, the crop pays back next year — with interest." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NC State — Nutrient Removal by Crops in North Carolina",
              url: "https://content.ces.ncsu.edu/nutrient-removal-by-crops-in-north-carolina",
              note: "Removal = yield × nutrient concentration; tables for major crops.",
            },
            {
              label: "Iowa State — Remove the Stover, Replace the Nutrients",
              url: "https://crops.extension.iastate.edu/post/remove-stover-replace-nutrients",
              note: "How harvesting stover changes P and K removal budgets.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do silage crops remove more potassium than grain crops?", options: ["They grow taller", "Whole-plant removal takes K stored in stalks and leaves", "Potassium floats in silage", "They do not remove more"], answerIndex: 1 },
          { question: "What is the correct planning sequence?", options: ["Copy the neighbor's rate", "Buy cheap fertilizer first", "Target yield x removal minus soil supply minus credits equals fertilizer need", "Apply maximum allowed by law"], answerIndex: 2 },
          { question: "When is the critical nitrogen uptake window for cereals?", options: ["From planting to harvest evenly", "Only during grain fill", "From germination to emergence", "From stem extension through flowering (approximately 4 weeks)"], answerIndex: 3 },
          { question: "How much atmospheric nitrogen deposition do humid regions typically receive?", options: ["10-20 kg/ha/year", "100-200 kg/ha/year", "Atmospheric N does not exist", "0 kg/ha/year"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fertilizer Products, Timing and Placement",
      objectives: [
        "Understand — how to compare products by cost per unit of nutrient.",
        "Apply — make 4R decisions (source, rate, time, place) from the framework.",
        "Analyze — weigh urea loss pathways and placement options for your system.",
        "Evaluate — choose between products and timing to minimize losses and cost.",
      ],
      content: [
        { type: "paragraph", text: "Choose products by cost per unit nutrient, not per bag or per tonne. A bag of urea at $300/tonne contains 46% nitrogen ($0.65/kg N). A bag of 10-34-0 liquid at $400/tonne contains 10% nitrogen ($4.00/kg N) but also 34% P2O5 ($1.18/kg P2O5). The cheapest nitrogen source is not always the cheapest overall solution when you need both N and P." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Y4dStBAFZyU",
          caption: "Fertilizer timing and placement.",
          summary: "An Ag PhD segment on fertilizer timing and placement. It covers when and where to apply fertilizer for best results.",
        },
        { type: "code", text: "Common Fertilizer Products and Costs:\n\nProduct            | Analysis    | Cost/tonne | $/kg N  | $/kg P2O5 | $/kg K2O\n-------------------|-------------|------------|---------|-----------|----------\nUrea               | 46-0-0      | $280-350   | $0.61-0.76 | -      | -\nAmmonium nitrate   | 34-0-0      | $350-450   | $1.03-1.32 | -      | -\nAmmonium sulfate   | 21-0-0-24S  | $250-350   | $1.19-1.67 | -      | -\nMAP (11-52-0)      | 11-52-0     | $500-650   | $4.55-5.91 | $0.96-1.25 | -\nDAP (18-46-0)      | 18-46-0     | $480-600   | $2.67-3.33 | $1.04-1.30 | -\nMOP (0-0-60)       | 0-0-60      | $350-500   | -       | -         | $0.58-0.83\nPotassium sulfate  | 0-0-50-17S  | $450-600   | -       | -         | $0.90-1.20\nKieserite (MgSO4)  | 0-0-0-16Mg  | $200-300   | -       | -         | $1.25-1.88/MgO\nLime (CaCO3)       | 0-0-0-38CaO | $30-60     | -       | -         | $0.08-0.16/CaO\nGypsum (CaSO4)     | 0-0-0-23CaO | $40-80     | -       | -         | $0.17-0.35/CaO\n\nKey: Always calculate cost per unit of each nutrient\nneeded, not cost per tonne of product." },
        { type: "paragraph", text: "Urea Volatilization: Surface-applied urea loses 15-40% of its nitrogen as ammonia gas within 3-7 days unless incorporated by tillage, irrigation, or rainfall (> 8 mm within 3 days). Urease inhibitor (NBPT/Agrotain) reduces losses by 50-70% and costs $15-25/tonne of urea — a good investment on surfaces where incorporation is impractical (no-till, cover crops, pasture). Incorporation within 24 hours virtually eliminates losses." },
        { type: "paragraph", text: "Placement Strategy Comparison: Broadcasting is fastest (broadacre spreader, 10-20 hectares/hour) but leaves nutrients at the surface where P becomes fixed by soil particles and N is vulnerable to volatilization. Banding (2-5 cm deep, 5-10 cm from seed) concentrates nutrients near roots and improves P efficiency by 20-30% in cold soils. Starter fertilizer (2x2 placement — 5 cm beside, 5 cm below seed) accelerates early growth, especially in cold spring soils where P diffusion is slow. Deep banding (15-20 cm) places K and P in the root zone for perennial crops." },
        { type: "paragraph", text: "The 4R Framework (Right Source, Right Rate, Right Time, Right Place) is the industry standard: (1) Right Source — match product to soil chemistry and crop needs. (2) Right Rate — based on soil test and removal, not habit. (3) Right Time — split nitrogen applications on sandy/irrigated soils; apply P and K based on buildup/maintenance targets. (4) Right Place — band for P, broadcast for K and lime, inject for liquid N. Lime needs 3-6 months to react — apply well ahead of pH-sensitive crops." },
        { type: "note", tone: "info", text: "Buy cost per unit of nutrient, not per bag: urea at $300/tonne delivers N at $0.65/kg, and 10-34-0 delivers P at a different price entirely. Split nitrogen near the crop's peak demand (sidedress corn at V4–V8) and losses drop while yield holds." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NC State — 4R Nutrient Stewardship in Vegetable Production",
              url: "https://content.ces.ncsu.edu/4r-nutrient-stewardship-in-vegetable-production-advanced-applications-and-integration",
              note: "Right source, rate, time and place for fertilizer decisions.",
            },
            {
              label: "UMN — Split-Applying Nitrogen for Corn: Three Keys",
              url: "https://blog-crop-news.extension.umn.edu/2023/03/split-applying-nitrogen-for-corn-three.html",
              note: "When to sidedress N (V4–V8) and why timing beats one big dose.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must surface urea be incorporated quickly?", options: ["Birds eat it", "It volatilizes as ammonia gas, losing 15-40% within days", "It stains the soil", "It dissolves too slowly"], answerIndex: 1 },
          { question: "What does banded phosphorus improve?", options: ["Water retention", "Nothing", "Early-season P uptake efficiency by 20-30%, especially in cold soils", "Weed control"], answerIndex: 2 },
          { question: "Why is the 2x2 starter fertilizer placement effective in cold soils?", options: ["It prevents frost", "It adds more water", "It warms the soil", "P diffuses slowly in cold soil, so placing it close to the seed ensures access"], answerIndex: 3 },
          { question: "How far ahead should lime be applied before planting an acid-sensitive crop?", options: ["3-6 months", "After planting", "Same day", "1-2 weeks"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Building a Multi-Year Fertility Program",
      objectives: [
        "Create — a multi-year rotation fertility plan that sequences crops and credits.",
        "Analyze — track OM, pH, and nutrient trends across re-tests to validate the plan.",
        "Evaluate — use economics to cut waste while maintaining or lifting yield.",
        "Apply — schedule re-testing on the same zones every 3-4 years.",
      ],
      content: [
        { type: "paragraph", text: "Think in rotations, not single seasons. A fertility program sequences crops so residues feed the following crop: legumes before cereals (nitrogen credit), deep-rooted crops breaking compaction for shallow-rooted ones, high-K-demand crops placed after K build-up years. Manure applied for one crop benefits the next two or three through residual soil reserves." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=dVxWHOERSSw",
          caption: "Nutrient management planning with Rob Kynaston.",
          summary: "A video on nutrient management planning with Rob Kynaston. It shows how to plan nutrient use across a farm.",
        },
        { type: "code", text: "Multi-Year Rotation Fertility Plan Example:\n\nYear 1: Corn (high N, moderate P/K)\n  N: 180 kg/ha (split: 60 starter + 120 side-dress)\n  P: Build phase - 40 kg P2O5/ha (above removal)\n  K: Maintenance - 100 kg K2O/ha\n  Lime if pH < 6.2\n\nYear 2: Soybean (fixes N, moderate P, high K removal)\n  N: 30 kg/ha starter only (Rhizobium fixes rest)\n  P: Build phase - 30 kg P2O5/ha\n  K: Build phase - 80 kg K2O/ha (above removal)\n  Soybean N credit for next crop: 30-50 kg N/ha\n\nYear 3: Wheat (moderate N, moderate P/K)\n  N: 120 kg/ha (split: 40 at planting + 80 at tillering)\n  P: Maintenance - 25 kg P2O5/ha\n  K: Maintenance - 30 kg KO/ha\n  Straw removal credit: -10 kg K2O if baled\n\nYear 4: Cover crop / manure year\n  Apply 30-40 m3/ha dairy manure\n  Credits: ~60 kg N, 30 kg P2O5, 80 kg K2O\n  (Credits split across Years 5-6)\n\nYear 5: Corn (benefits from manure + legume credits)\n  Reduce purchased N by 80-100 kg/ha\n  Continue P/K building if soil tests still below target" },
        { type: "paragraph", text: "Organic Matter Management: Organic matter (OM) is your slow-release nutrient bank and water-holding buffer. Each 1% OM in the top 15 cm holds approximately 170,000 liters of water per hectare. OM decomposition releases 20-30 kg N, 2-3 kg P, and 10-20 kg K per hectare per year for each 1% OM content. Increasing OM by 1% over 5-10 years through cover crops, reduced tillage, and manure application transforms soil fertility economics." },
        { type: "paragraph", text: "Track organic matter over years using consistent sampling. Rising OM validates cover crops and reduced tillage; falling OM means the program mines the soil. Re-test every 3-4 years on the same zones to confirm the plan is moving numbers in the intended direction. Build a simple spreadsheet tracking: OM%, pH, P, K, and Mg by zone over time. A 20-year dataset is worth more than any single test because it reveals trends and validates decisions." },
        { type: "paragraph", text: "Economic Close-Out: Fertilizer is typically 20-40% of variable cost in annual cropping. The biggest savings come from not applying what the soil already supplies — which is exactly what good sampling reveals. Over-fertilization wastes money today and creates regulation problems tomorrow (nitrate drinking water limits of 10 mg/L NO3-N, P runoff rules under TMDL programs). A well-designed fertility program typically reduces fertilizer costs by 15-30% while maintaining or improving yields." },
        { type: "note", tone: "info", text: "Think rotation, not season: legumes credit nitrogen to the next crop, deep roots recycle subsoil P and K to the surface, and manure builds organic matter that buffers every future year. A 3-year plan beats three 1-year guesses." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU — Understanding the MSU Soil Test Report (E0015)",
              url: "https://www.canr.msu.edu/resources/understanding_the_msu_soil_test_report_e0015",
              note: "Interpreting very-low-to-very-high P and K ranges for field crops.",
            },
            {
              label: "Iowa State — Update to P, K and Lime Recommendations",
              url: "https://crops.extension.iastate.edu/cropnews/2013/09/update-iowa-phosphorus-potassium-and-lime-recommendations",
              note: "How soil-test interpretations and application guidelines are revised.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How often should management zones be re-tested?", options: ["Monthly", "Every 3-4 years, using the same zones and timing", "Never again", "Only after crop failure"], answerIndex: 1 },
          { question: "What is the biggest economic win in fertility management?", options: ["Skipping lime", "Buying in bulk only", "Not applying nutrients the soil already supplies", "Always using organic products"], answerIndex: 2 },
          { question: "How much water does each 1% of organic matter in the top 15 cm hold per hectare?", options: ["1,700,000 liters", "1,700 liters", "17,000 liters", "170,000 liters"], answerIndex: 3 },
          { question: "What is the typical N credit from a soybean crop preceding corn?", options: ["200+ kg N/ha", "100-150 kg N/ha", "30-50 kg N/ha", "0 kg N/ha"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
{
      title: "Manure, Whole-Farm Nutrient Budgets and Environmental Stewardship",
      objectives: [
        "Remember — list the nutrient values of common manure types and why they vary.",
        "Apply — sample manure correctly and credit its nutrients in the fertility budget.",
        "Analyze — trace the loss pathways that waste nitrogen and phosphorus off-farm.",
        "Create — a whole-farm nutrient budget and environmental stewardship checklist.",
      ],
      content: [
        { type: "paragraph", text: "Manure is fertilizer you are already paying for — but only if you know what is in it. A tonne of fresh dairy manure averages 4-6 kg N, 2-3 kg P2O5, and 4-6 kg K2O, but values vary widely with species, bedding, moisture, and storage. Apply without a lab analysis and you are guessing: under-apply and yields suffer, over-apply and you build soil P that eventually reaches waterways. The analysis costs a fraction of the fertilizer value it protects." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=8SrOn4otW7o",
          caption: "Soil fertility management for productive, healthy soil.",
          summary: "A talk on soil fertility management for productive, healthy soil. It covers the practices that build fertile soil.",
        },
        { type: "code", text: "Manure Nutrient Value Estimator:\n\nManure Type           | N (kg/t) | P2O5 (kg/t) | K2O (kg/t)\n----------------------|----------|-------------|----------\nDairy (fresh)         | 4-6      | 2-3         | 4-6\nDairy (liquid slurry) | 3-5      | 1.5-2.5     | 3-5\nBeef (fresh)          | 5-7      | 3-5         | 5-7\nPoultry (layer, dry)  | 15-25    | 12-18       | 10-14\nPoultry (broiler)     | 25-35    | 20-30       | 18-25\nSwine (slurry)        | 4-6      | 2-4         | 3-5\nSheep/Goat            | 6-8      | 3-4         | 6-9\nComposted manure      | 1.5-3    | 2-3         | 1.5-3\n\nREALITY CHECK:\n  Only 30-50% of manure N is plant-available in year 1\n  (organic N mineralizes slowly; ammonia N is volatile).\n  P and K are nearly 100% available but P builds up\n  in soil -- never exceed the P-based limit.\n\nSAMPLING:\n  Liquid: agitate thoroughly, sample during loading\n  Solid: sample from 8-12 spots across the pile/loads\n  Send a 500g composite for N-P-K + moisture analysis\n  Test each storage unit -- manure is not uniform!" },
        { type: "paragraph", text: "The whole-farm nutrient budget balances imports against exports: Imports: purchased fertilizer, feed (for livestock), manure brought in, compost, legume fixation, irrigation water. Exports: harvested crops, animal products, manure sold or exported, losses to air and water. A farm running a large surplus imports more nutrients than it exports — the difference accumulates in soil and eventually moves off-farm. Closing the budget is the first step to a defensible nutrient management plan." },
        { type: "paragraph", text: "Loss pathways that waste money and harm water: (1) Nitrogen volatilization — surface-applied manure loses 20-40% of ammonia in 48 hours on warm days; incorporate within 24 hours or inject. (2) Nitrate leaching — fall-applied manure on sandy soil moves below the root zone with winter rains, threatening the 10 mg/L NO3-N drinking water standard. (3) Phosphorus runoff — P attaches to soil particles, so erosion control is P control; never apply manure to frozen or snow-covered ground. (4) Denitrification — waterlogged soils convert nitrate to inert N2 gas. Each pathway is a check you are writing to the environment instead of your crop." },
        { type: "paragraph", text: "Regulatory reality: many regions require a written Nutrient Management Plan (NMP) once livestock density passes thresholds (for example, US CAFO rules or EU Nitrates Directive zones with 170 kg N/ha/year limits). An NMP documents: soil tests, manure analyses, application rates and timing per field, buffer distances from waterways and wells, and records of every application. Even where not mandatory, an NMP is the difference between defensible decisions and guesswork when a neighbor, regulator, or auditor asks what you applied and why." },
        { type: "code", text: "Environmental Stewardship Checklist:\n\n[ ] Whole-farm budget: imports vs exports balanced\n[ ] Manure analyzed before every application season\n[ ] Application timed to crop demand, not storage level\n[ ] Incorporation within 24 hours (or injection)\n[ ] No applications on frozen, snow-covered, or\n    saturated ground\n[ ] P-based limits respected (never exceed crop P need)\n[ ] Buffers: 10-30 m from waterways and wells\n[ ] 3-6 m vegetated filter strips on field edges\n[ ] Erosion control: cover crops, residue, contours\n[ ] Records: date, field, rate, analysis, weather for\n    every application\n[ ] Spreader calibrated before the season starts\n[ ] Storage inspected for leaks and overflow risk" },
        { type: "note", tone: "warn", text: "Manure is fertilizer you are already paying for — but apply it on a nitrogen basis and you can over-apply phosphorus for a decade. Whole-farm nutrient budgets keep N, P and K in balance and protect both your soil and your watershed." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Nutrient Management Planning: An Overview",
              url: "https://extension.psu.edu/nutrient-management-planning-an-overview/",
              note: "Allocating manure nutrients to maximize value while protecting water.",
            },
            {
              label: "MSU — Comprehensive Nutrient Management Plans (CNMP)",
              url: "https://www.canr.msu.edu/resources/comprehensive_nutrient_management_plans_cnmp",
              note: "Whole-farm planning tool linking animals, manure and crops.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must manure be laboratory-analyzed before application?", options: ["Nutrient content varies widely with species, bedding, and storage - guessing wastes money or pollutes", "It is legally required everywhere", "Manure never changes", "Labs need the business"], answerIndex: 0 },
          { question: "What share of manure nitrogen is typically plant-available in year one?", options: ["100%", "30-50%, as organic N mineralizes slowly", "0%", "10%"], answerIndex: 1 },
          { question: "Why should manure rates never exceed crop phosphorus need?", options: ["P evaporates quickly", "P is expensive to buy", "P builds up in soil and moves to waterways with erosion", "Plants hate P"], answerIndex: 2 },
          { question: "What is the best way to stop phosphorus runoff from manure?", options: ["Use only liquid manure", "Add lime", "Apply more manure", "Control erosion - P travels on soil particles, plus respect buffers and timing"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    }
  ]
};
