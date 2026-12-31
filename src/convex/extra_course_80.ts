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

export const extraCourse80: ExtraCourse = {
  title: "Hydroponic Nutrient Solutions & Water Chemistry",
  description: "Master the chemistry behind soilless growing — mixing, balancing, and monitoring nutrient solutions for maximum yield and plant health in hydroponic systems.",
  category: "Innovative & Specialty Farming",
  priceCents: 0,
  durationMinutes: 32,
  instructor: "Dr. Elena Marchetti",
  instructorTitle: "Hydroponics Research Scientist",
  order: 80,
  modules: [
    {
      title: "Water Quality: The Foundation of Hydroponics",
      objectives: [
        "Remember — list the key water quality parameters for hydroponics.",
        "Understand — why source water chemistry determines recipe success.",
        "Apply — test and treat source water before mixing nutrients.",
        "Analyze — interpret a water report to plan corrections.",
      ],
      content: [
        { type: "paragraph", text: "In hydroponics, water IS the growing medium. Source water chemistry determines everything downstream: which nutrients you can dose, pH stability, and clogging risk. Start every system design with a full water analysis covering alkalinity, hardness, EC, chloride, sodium, boron, iron, and bicarbonates. A $30 lab test saves thousands in troubleshooting." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=SvksjH9gedQ",
          caption: "What are pH, EC, TDS, and PPM and How Are They Connected?",
          summary: "An explainer on pH, EC, TDS, and PPM and how they connect. It shows how these water quality measures relate in hydroponics.",
        },
        { type: "paragraph", text: "Water Source Comparison: Municipal water (0.5-1.0 EC, chlorinated, 50-200 alkalinity) requires dechlorination and pH adjustment. Well water varies wildly (0.3-3.0 EC) and needs full lab analysis. Rainwater (0.0-0.1 EC) is ideal but needs collection infrastructure and calcium supplementation. RO water (0.0-0.05 EC) gives total control but wastes 25-50% as reject water and strips all minerals." },
        { type: "paragraph", text: "Alkalinity Deep Dive: Alkalinity measures bicarbonate (HCO3-) and carbonate (CO3--) ions that resist pH change. Water at 200 ppm alkalinity requires roughly 1 mL of 10% phosphoric acid per gallon to reach pH 5.8, compared to 0.1 mL for water at 20 ppm alkalinity. The relationship is linear — every 50 ppm alkalinity adds approximately $15-25/year in acid costs per 100 gallons of system volume. This is why commercial growers invest $500-2,000 in RO systems for their source water." },
        { type: "code", text: "Water Quality Analysis Checklist:\n\n1. EC/TDS (conductivity) .............. target: 0.3-0.6 mS/cm\n2. pH ................................... target: 6.0-7.0\n3. Alkalinity (as CaCO3) .............. target: <100 ppm\n4. Calcium .............................. target: 40-80 ppm\n5. Magnesium ............................ target: 10-30 ppm\n6. Sodium ............................... target: <50 ppm\n7. Chloride ............................. target: <70 ppm\n8. Bicarbonate .......................... target: <150 ppm\n9. Iron ................................. target: 0.1-0.5 ppm\n10. Boron ............................... target: 0.1-0.5 ppm\n\nFor recirculating systems, re-test monthly.\nFor drain-to-waste, re-test quarterly." },
        { type: "paragraph", text: "Sodium and Chloride Accumulation: These ions are not plant nutrients but come with municipal water and some fertilizers. Sodium above 50-70 ppm causes leaf margin burn and reduces calcium uptake. Chloride above 70 ppm causes leaf scorch. In recirculating systems, both accumulate over weeks — monitor monthly and do partial drains when levels approach thresholds. In drain-to-waste systems, sodium flushes out naturally if leaching fraction exceeds 15-20%." },
        { type: "paragraph", text: "Iron Speciation: Iron exists as Fe2+ (ferrous, soluble) and Fe3+ (ferric, insoluble above pH 6.0). Chelation wraps iron in an organic shell that keeps it soluble. Fe-EDTA works below pH 6.5 (cheap, common). Fe-DTPA works to pH 7.0 (mid-range). Fe-EDDHA works to pH 9.0 (expensive, essential for alkaline water). Using the wrong chelate is the single most common cause of iron deficiency in hydroponics." },
        { type: "note", tone: "info", text: "Your source water dictates your recipe: 100 ppm calcium in the tap water means you must cut calcium nitrate from the formula or risk precipitation. Test water first — a one-time lab analysis saves weeks of deficiency battles." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Interpreting Irrigation Water Tests",
              url: "https://extension.psu.edu/interpreting-irrigation-water-tests/",
              note: "What pH, alkalinity, EC, hardness and sodium mean for crop water.",
            },
            {
              label: "Virginia Tech SPES-464 — Deep Water Culture",
              url: "https://pubs.ext.vt.edu/SPES/spes-464/spes-464.html",
              note: "Water chemistry foundations for DWC systems (shared with Course 40).",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is alkalinity more important than raw pH in hydroponic water?", options: ["Bicarbonates buffer against pH change and drive acid demand", "It affects pump speed", "It controls light absorption", "It determines water color"], answerIndex: 0 },
          { question: "At roughly what sodium level do plants begin to suffer in recirculating systems?", options: ["5-10 ppm", "50-70 ppm", "500-700 ppm", "Sodium never matters"], answerIndex: 1 },
          { question: "Which iron chelate maintains solubility in alkaline water above pH 7.0?", options: ["Fe-EDTA", "Fe-DTPA", "Fe-EDDHA", "Iron sulfate"], answerIndex: 2 },
          { question: "What percentage of water is typically wasted by reverse osmosis systems?", options: ["90-95%", "RO wastes no water", "5-10%", "25-50%"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Essential Elements & Recipe Design",
      objectives: [
        "Remember — name the essential macro and micronutrients for plants.",
        "Understand — how chelation and ion balance affect uptake.",
        "Apply — formulate a nutrient recipe from stock solutions.",
        "Analyze — adjust a recipe when crop stage or climate changes.",
      ],
      content: [
        { type: "paragraph", text: "Plants need 14 mineral elements from solution: macronutrients N, P, K, Ca, Mg, S and micronutrients Fe, Mn, B, Zn, Cu, Mo, Cl, Ni. A complete recipe specifies each element in mg/L (ppm) at a target EC — not just fertilizer amounts, but actual elemental delivery. This distinction matters because fertilizer salt concentrations differ from elemental concentrations." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=kQiy7-Az0rw",
          caption: "A homemade hydroponics nutrient recipe.",
          summary: "A homemade hydroponics nutrient recipe. It shows how to mix a nutrient solution from simple ingredients.",
        },
        { type: "code", text: "Complete Nutrient Recipe Comparison (ppm by element):\n\nElement      | Fruiting      | Leafy Greens  | Herbs         | Strawberry\n-------------|---------------|---------------|---------------|------------\nNitrogen     | 150-200       | 100-150       | 100-150       | 120-180\nPhosphorus   | 40-50         | 25-40         | 25-40         | 30-50\nPotassium    | 300-350       | 150-210       | 150-200       | 200-280\nCalcium      | 150-200       | 80-120        | 80-120        | 120-180\nMagnesium    | 40-60         | 30-50         | 30-50         | 35-55\nSulfur       | 60-80         | 40-60         | 40-60         | 50-70\nIron         | 3-6           | 2-4           | 2-4           | 3-5\nManganese    | 0.5-1.5       | 0.5-1.0       | 0.5-1.0       | 0.5-1.5\nBoron        | 0.3-0.7       | 0.2-0.5       | 0.2-0.5       | 0.3-0.5\nZinc         | 0.3-0.8       | 0.2-0.5       | 0.2-0.5       | 0.3-0.5\nCopper       | 0.05-0.1      | 0.03-0.08     | 0.03-0.08     | 0.05-0.1\nMolybdenum   | 0.05-0.1      | 0.05-0.1      | 0.05-0.1      | 0.05-0.1\nChloride     | <100          | <100          | <100          | <100\nTarget EC    | 2.0-3.5       | 1.2-1.8       | 1.0-1.6       | 1.4-2.2" },
        { type: "paragraph", text: "The A/B Tank Split Rule: Calcium nitrate goes in Tank A. Everything else (sulfates, phosphates, chelated iron, trace elements) goes in Tank B. The reason: calcium ions react with phosphate to form insoluble calcium phosphate (chalk), and with sulfate to form insoluble calcium sulfate (gypsum). Both precipitate out of solution, locking up nutrients and clogging drippers. Always add Tank A to the reservoir first, dilute, then add Tank B." },
        { type: "paragraph", text: "Concentration Ratios for Stock Solutions: For a 100x concentrate, dissolve 100x the target amount in 1/100th the volume. Example: if target is 200 ppm N from calcium nitrate (Ca(NO3)2 = 16.5% N), and your working volume is 100 liters, you need 121 g calcium nitrate total. For a 100x stock, dissolve 121 g in 1 liter of water. Stock solutions are stable for 2-4 weeks in opaque containers away from light (UV degrades chelates, especially EDTA)." },
        { type: "paragraph", text: "Secondary and Micronutrient Sources: Magnesium sulfate (Epsom salt) provides both Mg and S — cheap, universal. Potassium sulfate is preferred over potassium chloride to avoid chloride accumulation. Boron as borax or boric acid — extremely narrow margin between deficiency (0.1 ppm) and toxicity (2-3 ppm). Manganese sulfate vs manganese chelate depends on pH — chelate above 6.0. Copper and zinc are needed in tiny amounts — over-dosing is far more common than deficiency." },
        { type: "note", tone: "info", text: "Recipes are built element by element, not fertilizer by fertilizer: target each nutrient in ppm, then choose salts that supply it without precipitating. The classic failure — mixing calcium nitrate with phosphates in a concentrated stock — instantly locks up phosphorus." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Two Basic Equations to Calculate a Nutrient Solution Recipe",
              url: "https://extension.psu.edu/hydroponics-systems-using-the-two-basic-equations-to-calculate-a-nutrient-solution-recipe",
              note: "Step-by-step ppm math for building recipes from fertilizer salts.",
            },
            {
              label: "UF IFAS CV216 — Nutrient Solution Formulation for Hydroponics",
              url: "https://ask.ifas.ufl.edu/publication/CV216",
              note: "Practical salt recipes for perlite, rockwool and NFT systems.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why are stock solutions split into A and B tanks?", options: ["Calcium concentrated with sulfates and phosphates forms insoluble precipitates", "Plants prefer two tanks", "Regulations require it", "To save space"], answerIndex: 0 },
          { question: "Which form of iron stays available at higher pH?", options: ["Iron filings", "Chelated iron such as Fe-EDDHA", "Iron oxide", "Iron sulfate"], answerIndex: 1 },
          { question: "What should be added to the reservoir first: Tank A or Tank B?", options: ["Mix them before adding", "Tank B first, then Tank A", "Tank A first, dilute, then Tank B", "It does not matter"], answerIndex: 2 },
          { question: "Why is boron particularly dangerous to over-apply in hydroponics?", options: ["It clogs emitters", "Plants cannot absorb it", "It is expensive", "The margin between deficiency and toxicity is extremely narrow (0.1 to 2-3 ppm)"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "pH, EC Management and Daily Monitoring",
      objectives: [
        "Remember — recall the target pH and EC ranges for common crops.",
        "Understand — how pH and EC drift with plant uptake and evaporation.",
        "Apply — run a daily pH/EC monitoring and correction routine.",
        "Analyze — diagnose drift causes from logs and plant response.",
      ],
      content: [
        { type: "paragraph", text: "pH controls nutrient availability more than concentration does. The working window for most hydroponic crops is 5.5-6.5. Outside this range, specific elements become unavailable even when present in solution — iron, manganese, and phosphorus lock out above pH 7.0, while manganese and aluminum become toxic below pH 5.0. Calibrate pH meters weekly with fresh buffer solutions — drift is the number one cause of phantom deficiencies." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=rswCtpewK0k",
          caption: "pH in hydroponics explained.",
          summary: "An explainer on pH in hydroponics. It shows what pH is and how to manage it in hydroponic water.",
        },
        { type: "code", text: "Nutrient Availability by pH (simplified):\n\npH    Fe    Mn    Zn    Cu    B     P     Ca    Mg\n4.5   +++   +++   +++   ++    ++    +++   ++    ++\n5.0   +++   +++   ++    ++    ++    ++    ++    ++\n5.5   ++    ++    +     +     +     ++    ++    ++\n6.0   +     +     +     +     +     +     ++    ++\n6.5   +     +     +     +     +     +     +++   +++\n7.0   -     +     -     -     +     -     +++   +++\n7.5   --    +     --    --    +     --    +++   +++\n\nOptimal hydroponic range: 5.5-6.5\nOptimal for most crops: 5.8-6.2\n\nKey: +++ = fully available\n      ++ = available\n      +  = marginally available\n      -  = largely unavailable\n      -- = deficiency likely" },
        { type: "paragraph", text: "EC (Electrical Conductivity) Management: EC measures total dissolved salts as an approximation of nutrient strength. A target EC of 2.0 mS/cm for tomatoes means roughly 1,400 ppm total dissolved salts. EC rises when plants transpire more than they absorb nutrients (hot, dry, windy conditions) — top up with fresh balanced solution. EC drops when plants absorb nutrients faster than water (humid, cool, cloudy conditions) — this is normal during rapid vegetative growth." },
        { type: "paragraph", text: "The EC Drift Problem: Even with correct starting EC, the ratio of individual nutrients shifts over time because plants do not absorb all elements equally. Tomatoes consume 40% more potassium than nitrogen by mass at peak fruiting. After 2 weeks, the K:N ratio in a static reservoir drifts significantly from the recipe. Solution: replace reservoir contents entirely every 1-2 weeks for small systems, or continuously monitor individual ions with ion-selective probes for large commercial operations." },
        { type: "paragraph", text: "Acid Selection for pH Down: Phosphoric acid (H3PO4) adds phosphorus — useful for fruiting crops, risky for vegetative greens (excess P promotes legginess). Nitric acid (HNO3) adds nitrogen — useful if N is running low. Sulfuric acid (H2SO4) adds sulfur and is cheapest, but excess sulfate binds calcium. Citric acid is organic-approved but feeds root-zone microbes. Hydrochloric acid (HCl) is cheapest but adds problematic chloride. Most commercial growers use phosphoric acid or nitric acid depending on crop stage." },
        { type: "code", text: "Daily Monitoring Protocol:\n\nMORNING (7-8 AM):\n  1. Check pH at reservoir ......... target: 5.5-6.5\n  2. Check EC at reservoir ......... target: crop-specific\n  3. Check pH at return drip ........ should match reservoir +/- 0.3\n  4. Check water temperature ........ target: 18-22 C\n  5. Visual inspection of roots ..... white and firm = healthy\n  6. Top off reservoir if level < 80%\n\nMIDDAY (12-1 PM, hot days):\n  7. Spot-check EC if temp > 28 C\n  8. Verify pumps and drippers are flowing\n\nEVENING (6-7 PM):\n  9. Record all readings in log\n  10. Note any visual changes in leaves\n\nWEEKLY:\n  11. Calibrate pH meter (two-point: 4.0 and 7.0)\n  12. Clean EC probe with dilute HCl\n  13. Inspect reservoir for algae or slime\n  14. Check stock solution levels\n\nEVERY 1-2 WEEKS:\n  15. Full reservoir dump and refill\n  16. Sterilize reservoir with H2O2 (30 mL of 3% per gallon)" },
        { type: "note", tone: "warn", text: "pH drives availability more than concentration: at pH 6.5+ iron and manganese fall out of range even when present. Measure pH daily — a drift of 0.3 units is the first warning of a dosing or uptake problem." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Singapore Food Agency — Nutrient Management Best Practice Guide (PDF)",
              url: "https://www.sfa.gov.sg/docs/default-source/food-science-and-technology/nutrientmanagement_bestpracticeguide_sep2025.pdf",
              note: "pH-first troubleshooting plus EC and nutrient targets for leafy greens.",
            },
            {
              label: "Penn State — Hydroponics Systems & Principles of Plant Nutrition",
              url: "https://extension.psu.edu/hydroponics-systems-and-principles-of-plant-nutrition-essential-nutrients-function-deficiency-and-excess/",
              note: "How pH and EC gate nutrient uptake, with deficiency symptom tables.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the typical pH working window for hydroponic crops?", options: ["4.0-5.0", "5.5-6.5", "7.0-8.0", "8.0-9.0"], answerIndex: 1 },
          { question: "Rising EC during hot weather means plants are:", options: ["Taking up water faster than nutrients", "Dying", "Absorbing oxygen", "Taking up nutrients faster than water"], answerIndex: 0 },
          { question: "Why does nutrient ratio drift occur even when total EC remains correct?", options: ["EC meters are inaccurate", "Plants absorb different nutrients at different rates, shifting the ratio", "Evaporation changes pH", "Microbial activity"], answerIndex: 1 },
          { question: "Why is nitric acid preferred over hydrochloric acid as pH-down for leafy greens?", options: ["It works faster", "It is cheaper", "Nitric acid provides nitrogen while HCl adds harmful chloride", "It tastes better"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "System Types and Nutrient Delivery",
      objectives: [
        "Remember — compare main hydroponic system types (DWC, NFT, drip, aeroponics).",
        "Understand — how system choice affects oxygen, buffering, and failure risk.",
        "Apply — select and assemble a nutrient delivery system for a crop.",
        "Evaluate — judge which system fits a grower's scale and reliability needs.",
      ],
      content: [
        { type: "paragraph", text: "Each delivery method imposes its own nutrient strategy. Deep water culture (DWC) tolerates weaker solutions because roots sit in unlimited volume with high thermal mass. NFT channels need precise, low-film management — flow rate 1-2 L/min per channel and slopes of 2-4%. Dutch buckets and drip-to-drain forgive errors because waste solution flushes imbalances away. Ebb-and-flow (flood and drain) cycles create periodic aeration but require careful timing to prevent root rot." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ZHLzATzTnoQ",
          caption: "The hydroponic NFT system — how nutrient film technique works.",
          summary: "A video on the hydroponic NFT system. It shows how the nutrient film technique works and delivers nutrients to roots.",
        },
        { type: "code", text: "System Comparison for Nutrient Management:\n\nSystem      | EC Control  | pH Stability | Pathogen Risk | Water Use  | Best For\n------------|-------------|--------------|---------------|------------|------------------\nDWC         | Easy        | High (volume)| Medium        | Low        | Lettuce, herbs\nNFT         | Moderate    | Low (thin)   | High          | Lowest     | Lettuce, greens\nDrip-to-waste| Easy       | Easy (flush) | Low           | High       | Tomatoes, peppers\nDutch bucket | Easy       | Moderate     | Medium        | Moderate   | Tomatoes, cucumbers\nEbb-and-flow| Moderate   | Moderate     | Medium        | Low-Moderate| Small herbs\nAeroponics  | Hard        | Very Low     | Very High     | Lowest     | Research, cloning\n\nKey: EC Control = how easy to maintain target EC\n     pH Stability = how well pH resists drift\n     Pathogen Risk = risk from recirculated water" },
        { type: "paragraph", text: "Recirculating Systems: Conserve water (90% less than field, 50% less than drip-to-waste) and fertilizer (reuse 85-95% of nutrients). But they concentrate pathogens, sodium, and root exudates over time. Mitigate with UV sterilization (15-40 mJ/cm2 dose kills most waterborne pathogens), ozone injection (0.1-0.5 ppm residual), or hydrogen peroxide (3 mL of 35% H2O2 per 100 liters). Replace reservoir every 1-2 weeks in small systems, monthly in commercial systems with sterilization." },
        { type: "paragraph", text: "Dissolved Oxygen (DO): Roots require 5-8 mg/L O2 for active nutrient uptake. Below 4 mg/L, iron and manganese uptake drops sharply — symptoms mimic deficiency even with adequate solution concentration. Oxygen sources: aeration (air stones, venturi injectors, surface agitation), cascading return water, and negative-pressure root zones. Oxygen consumers: root respiration (doubles every 10C above 20C), microbial activity, and organic debris. Warm water holds less O2 — at 30C water holds only 7.5 mg/L at saturation vs 9.1 mg/L at 20C." },
        { type: "code", text: "Dissolved Oxygen vs Temperature:\n\nWater Temp (C) | Max DO (mg/L) | Plant Stress Threshold\n---------------|---------------|------------------------\n15             | 10.1          | None\n18             | 9.5           | None\n20             | 9.1           | None\n22             | 8.7           | None (optimal range)\n24             | 8.3           | Mild stress begins\n26             | 8.0           | Moderate stress\n28             | 7.6           | Root rot risk increases\n30             | 7.5           | Significant stress\n32             | 7.2           | Severe stress, yield loss\n\nTarget: Keep reservoir at 18-22 C\nBelow 4 mg/L DO: active nutrient uptake fails\nBelow 2 mg/L: root death within hours" },
        { type: "note", tone: "info", text: "Choose the system that fits the crop and your monitoring discipline: DWC forgives weak solutions and power cuts; NFT needs precise flow and temperature; aeroponics grows fastest but punishes every pump failure." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NMSU H-180 — Water-Saving Farming (Hydroponics Overview)",
              url: "https://pubs.nmsu.edu/_h/H180/index.html",
              note: "System comparisons for New Mexico's arid conditions — DWC, NFT, drip and more.",
            },
            {
              label: "Oklahoma State — Hydroponics Fact Sheet",
              url: "https://extension.okstate.edu/fact-sheets/hydroponics",
              note: "Technique-by-technique pros and cons of NFT, aeroponics and media systems.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What dissolved oxygen range do hydroponic roots need?", options: ["20-25 mg/L", "None - roots need CO2", "0.5-1 mg/L", "5-8 mg/L"], answerIndex: 3 },
          { question: "Why do recirculating systems need sterilization between cycles?", options: ["Pathogens, sodium, and root exudates concentrate over time", "To raise pH permanently", "They do not need it", "To warm the water"], answerIndex: 0 },
          { question: "Which system type is most forgiving of nutrient errors due to its flushing action?", options: ["Aeroponics", "Drip-to-waste", "DWC", "NFT"], answerIndex: 1 },
          { question: "At what water temperature does root rot risk significantly increase?", options: ["18 C", "22 C", "28 C and above", "Root rot only occurs in soil"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Deficiency Diagnosis and Troubleshooting",
      objectives: [
        "Remember — list the common nutrient deficiency and toxicity symptoms.",
        "Understand — why symptoms cluster on old vs new leaves.",
        "Apply — diagnose disorders with a symptom key and tissue testing.",
        "Create — a troubleshooting protocol that prevents recurrence.",
      ],
      content: [
        { type: "paragraph", text: "Diagnose systematically using the Location-Color-Pattern method: symptom location first (old vs new leaves), then color (yellow, purple, brown, white), then pattern (interveinal, marginal, uniform, spots). Older leaves showing problems point to mobile elements (N, P, K, Mg) — the plant remobilizes these from old tissue to feed new growth. New growth distorted or yellow points to immobile elements (Ca, Fe, B, Cu) that cannot relocate once deposited." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NL9R0E8RXtc",
          caption: "Leaf chlorosis and macro nutrient deficiency in hydroponics — what your leaves tell you.",
          summary: "A video on leaf chlorosis and macronutrient deficiency in hydroponics. It explains what yellow leaves show and how to fix the problem.",
        },
        { type: "code", text: "Complete Deficiency Identification Guide:\n\nElement | Location   | Color/Pattern         | Common Cause in Hydro\n--------|------------|-----------------------|-----------------------\nN  Nitrogen   | Old leaves  | Uniform yellowing       | Low concentration or high pH locking\nP  Phosphorus | Old leaves  | Purple undersides       | Cold roots (<15C), high pH\nK  Potassium  | Old leaves  | Marginal scorch/burn    | Depleted reservoir, high Ca excess\nCa  Calcium   | New leaves  | Tip burn, distorted     | Low humidity, poor transpiration\nMg  Magnesium  | Old leaves  | Interveinal yellowing   | High K or Ca competing for uptake\nS  Sulfur     | New leaves  | Uniform pale yellow     | Low sulfate in recipe\nFe  Iron      | New leaves  | Interveinal yellowing   | pH >6.5 with EDTA chelate\nMn  Manganese  | New leaves  | Interveinal spotting     | pH too high\nZn  Zinc      | New leaves  | Small leaves, rosetting  | High pH, excess P\nB  Boron      | Growing tip | Brittle, hollow stems   | Too little OR too much (toxicity)\nCu  Copper     | New leaves  | Wilting, pale green      | Excess Zn competing\nMo  Molybdenum | Old leaves  | Interveinal yellowing    | Very rare in hydro\n\nImmobilization vs Deficiency:\nIf the element is PRESENT in solution but pH is wrong,\nit is IMMobilization (not deficiency). Fix pH first." },
        { type: "paragraph", text: "The Professional Troubleshooting Workflow: (1) Verify meter calibration — a $50 pH meter drifts 0.2-0.5 units per week. (2) Check pH — if outside 5.5-6.5, fix pH and wait 48 hours before changing anything else. (3) Check EC vs target — if EC is correct, individual nutrient ratios may have shifted. (4) Inspect roots — brown, slimy roots indicate Pythium or Fusarium root rot; treat with beneficial microbes (Bacillus subtilis) or H2O2 (3 mL of 35% per gallon for 24 hours, then replace). (5) Only after eliminating pH, EC, and root health should you adjust the nutrient recipe." },
        { type: "paragraph", text: "Common Pseudo-Deficiencies (NOT caused by low nutrients): Tip burn in lettuce despite adequate calcium is caused by low transpiration rate (high humidity, still air, low light) — increase airflow and reduce humidity. Bottom leaf yellowing under dense canopy is normal senescence due to light deprivation — not nitrogen deficiency. Purple stems in young transplants are cold-stress induced phosphorus immobilization — move to warmer environment. Edema (bumpy leaf undersides) is water uptake exceeding transpiration — reduce irrigation frequency." },
        { type: "note", tone: "info", text: "The Location-Color-Pattern method prevents guess-dosing: old-leaf yellowing points to mobile nutrients (N, P, K, Mg); new-leaf symptoms point to immobile ones (Ca, Fe, B, Zn). Check pH and EC BEFORE adding anything — most 'deficiencies' are pH or concentration problems." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Essential Nutrients: Function, Deficiency & Excess",
              url: "https://extension.psu.edu/hydroponics-systems-and-principles-of-plant-nutrition-essential-nutrients-function-deficiency-and-excess/",
              note: "Symptom charts for nitrogen, potassium, calcium and micronutrient disorders.",
            },
            {
              label: "Atlas Scientific — Detect, Analyze & Treat Nutrient Deficiencies",
              url: "https://atlas-scientific.com/blog/nutrient-deficiency-in-plants/",
              note: "Diagnosis workflow combining monitoring, tissue analysis and symptom mapping.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Yellowing between veins on NEW leaves indicates:", options: ["Nothing diagnosable", "Nitrogen deficiency", "Iron deficiency (pH-induced immobilization)", "Potassium excess"], answerIndex: 2 },
          { question: "Lettuce tip burn despite adequate calcium usually comes from:", options: ["Excess iron", "Cold water", "Too much calcium", "Poor calcium transport due to low transpiration"], answerIndex: 3 },
          { question: "Why is phosphorus deficiency sometimes caused by cold root zones?", options: ["P uptake mechanisms slow dramatically below 15C root temperature", "Phosphorus evaporates in cold", "Cold water has no phosphorus", "Cold kills phosphorus bacteria"], answerIndex: 0 },
          { question: "What is the correct troubleshooting sequence before adjusting nutrient recipe?", options: ["Check roots, then adjust pH, then verify EC, then check root health", "Verify meter calibration, check pH, check EC, inspect roots, then adjust recipe", "Drain and refill the entire system", "Adjust recipe immediately"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Commercial Production and Cost Optimization",
      objectives: [
        "Understand — the unit economics of commercial hydroponic production.",
        "Apply — calculate crop costs, yields, and margins per square meter.",
        "Analyze — optimize lighting, spacing, and labor for profitability.",
        "Create — a commercial production and expansion plan.",
      ],
      content: [
        { type: "paragraph", text: "Fertilizer is typically 5-10% of hydroponic operating cost — small but controllable. Buy bulk fertilizer salts in 25 kg bags ($30-80 per bag depending on nutrient), store sealed and dry off concrete floors (moisture absorption degrades chelates), and mix stock solutions weekly. A 200-plant lettuce NFT system uses roughly $15-30 of nutrients per week at full production." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=WCG-uDeQSeo",
          caption: "Ten reasons hydroponic farm businesses fail.",
          summary: "A video on 10 reasons hydroponic farm businesses fail. It shows common mistakes and how to avoid them.",
        },
        { type: "code", text: "Cost Per Kg Harvested Calculation:\n\nInput              | Lettuce (per head)| Tomato (per kg) | Cucumber (per kg)\n-------------------|--------------------|-----------------|-------------------\nNutrients          | $0.02-0.05         | $0.08-0.15      | $0.06-0.12\nWater              | $0.01-0.02         | $0.03-0.06      | $0.02-0.05\nElectricity        | $0.03-0.08         | $0.10-0.25      | $0.08-0.20\nSubstrate/medium   | $0.01-0.03         | $0.05-0.10      | $0.04-0.08\nSeeds/starts       | $0.02-0.05         | $0.08-0.15      | $0.06-0.10\nPackaging          | $0.01-0.02         | $0.05-0.08      | $0.03-0.05\nLabor (est.)       | $0.10-0.20         | $0.30-0.60      | $0.20-0.40\n-------------------|--------------------|-----------------|-------------------\nTOTAL COST/KG      | $0.20-0.45         | $0.69-1.39      | $0.49-1.00\nMarket price/kg    | $2.00-4.00         | $2.00-6.00      | $1.50-4.00\nGross margin       | $1.55-3.55         | $1.31-4.61      | $1.01-3.00" },
        { type: "paragraph", text: "Water Efficiency: Hydroponics uses 90% less water than field agriculture and 30-50% less than soil-based greenhouses. NFT systems use 1.5-3 liters per head of lettuce per cycle. DWC uses 3-5 liters per head. Drip-to-waste uses 5-10 liters per head. These figures make hydroponics attractive in water-scarce regions where field agriculture costs $0.05-0.50 per cubic meter for irrigation water." },
        { type: "paragraph", text: "Scaling Checklist Before Expansion: (1) Documented crop recipe with 3+ successful cycles of data. (2) Current water analysis less than 90 days old. (3) Backup dosing equipment (spare pH and EC probes, backup pump). (4) Staff trained in meter calibration, stock mixing, and troubleshooting. (5) Written daily monitoring log with clear escalation thresholds. (6) Insurance for equipment and crop loss. Systems fail from unrecorded drift, not sudden catastrophe — documentation is your cheapest insurance." },
        { type: "paragraph", text: "Nutrient Cost Optimization Strategies: Buy calcium nitrate in bulk (largest single expense, $0.40-0.80/kg). Use potassium sulfate instead of potassium nitrate where possible (cheaper, adds beneficial sulfur). Recycle spent hydroponic solution as irrigation for outdoor soil crops (contains residual nutrients, eliminates waste). Use generic agricultural-grade salts ($0.30-0.50/kg) instead of branded hydroponic concentrates ($2-5/kg) — identical chemistry at 10-20% of the cost. Pre-mix your own recipes following published formulas rather than buying retail mixes." },
        { type: "code", text: "DIY Nutrient Salt Costs (25 kg bags, bulk pricing):\n\nSalt                    | Cost/bag | Cost/kg  | Provides\n------------------------|----------|----------|------------------\nCalcium nitrate          | $35-50   | $1.40-2.00| N + Ca\nPotassium nitrate        | $45-65   | $1.80-2.60| N + K\nMagnesium sulfate        | $15-25   | $0.60-1.00| Mg + S\nMonopotassium phosphate  | $40-60   | $1.60-2.40| P + K\nPotassium sulfate        | $30-45   | $1.20-1.80| K + S\nIron chelate (EDTA)      | $50-80   | $2.00-3.20| Fe\nBoric acid               | $15-20   | $0.60-0.80| B\nManganese sulfate         | $20-30   | $0.80-1.20| Mn\nZinc sulfate              | $15-25   | $0.60-1.00| Zn\nCopper sulfate            | $20-30   | $0.80-1.20| Cu\nSodium molybdate          | $30-40   | $1.20-1.60| Mo\n\nvs. Branded hydroponic mixes: $2-5/kg\nSavings: 60-80% by mixing your own" },
        { type: "note", tone: "info", text: "Profit in hydroponics is made in the margins: bulk salts cut fertilizer cost 50–70%, and every 0.1 unit of EC above the crop's need is money down the drain. Track cost per kilogram of salable crop — that number tells you if you're farming or gardening." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Folorunso et al. 2023 — Economic Viability of Commercial Hydroponics (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10440523/",
              note: "Net returns per m2 at small and commercial scale — both profitable.",
            },
            {
              label: "UF IFAS FE1105 — Production Costs & Profitability of Greenhouse Crops",
              url: "https://ask.ifas.ufl.edu/publication/FE1105",
              note: "Enterprise-budget evidence for high-value greenhouse/hydroponic crops.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How should bulk fertilizer salts be stored?", options: ["In open containers near windows", "Directly on concrete", "Dry, sealed, and off the floor", "Mixed together in one bin"], answerIndex: 2 },
          { question: "What usually causes hydroponic system failures at scale?", options: ["Over-fertilizing once", "Using RO water", "Sudden catastrophes", "Unrecorded gradual nutrient drift"], answerIndex: 3 },
          { question: "What is the approximate water savings of hydroponics compared to field agriculture?", options: ["90% less water", "Same water usage", "10% less water", "30% less water"], answerIndex: 0 },
          { question: "How much can a grower save by mixing their own nutrient recipe from bulk salts?", options: ["20-30%", "60-80%", "No savings possible", "5-10%"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
