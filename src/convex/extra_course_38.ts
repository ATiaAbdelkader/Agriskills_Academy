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

export const extraCourse38: ExtraCourse = {
  title: "Livestock Nutrition & Feed Science",
  description:
    "Learn animal nutrition fundamentals, feed formulation, pasture management, and feeding strategies for cattle, poultry, goats, and pigs to optimize health and production.",
  category: "Livestock & Aquaculture",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 34,
  order: 38,
  instructor: "Dr. Feed Balance",
  instructorTitle: "Animal Nutritionist",
  modules: [
    {
      title: "Animal Nutrition Fundamentals",
      objectives: [
        "Remember — name the six nutrient classes animals need.",
        "Understand — explain how energy, protein, and fibre drive performance.",
        "Apply — match feedstuffs to the nutrient needs of an animal class.",
        "Analyze — read a feed analysis and identify its limiting nutrient.",
      ],
      content: [
        { type: "heading", text: "The Science of Animal Feeding" },
        {
          type: "paragraph",
          text: "Animal nutrition is the science of feeding livestock to meet their physiological needs for maintenance, growth, reproduction, and production. Understanding nutrient requirements is the foundation of profitable livestock farming.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=59pTD4uAEAI",
          caption: "Intro to animal nutrition.",
          summary: "An introduction to animal nutrition. It covers what animals need in their diet and how feed meets those needs.",
        },
        {
          type: "paragraph",
          text: "Each species and production stage has unique nutritional requirements. A lactating dairy cow needs far more energy than a dry cow, and a broiler chicken has different needs than a laying hen. Feed typically represents 60-70% of total livestock production costs, making nutrition the single largest factor in farm profitability.",
        },
        {
          type: "paragraph",
          text: "The Six Classes of Nutrients: (1) Water — most critical, animals need 4-8 liters per kg of dry matter intake; (2) Carbohydrates — provide energy, divided into structural (fiber) and non-structural (starch, sugars); (3) Proteins — provide amino acids for muscle, milk, and egg production; (4) Fats — concentrated energy source (2.25× energy of carbohydrates per gram); (5) Vitamins — organic catalysts needed in tiny amounts; (6) Minerals — inorganic elements for bone, milk, and metabolic function.",
        },
        {
          type: "paragraph",
          text: "Energy is measured in different units depending on the species context. Dairy science uses Net Energy for Lactation (NEL). Beef cattle use Net Energy for Maintenance (NEm) and Net Energy for Gain (NEg). Poultry and swine use Metabolizable Energy (ME). One Megacalorie (Mcal) ≈ 4.184 Megajoules (MJ).",
        },
        {
          type: "code",
          text: "=== DAILY NUTRIENT REQUIREMENTS BY SPECIES ===\n\nDairy Cow (600 kg, 30 L/day milk):\n  Dry Matter Intake: 20-22 kg/day\n  Crude Protein:     16-18% of DM (3.2-4.0 kg)\n  Energy (NEL):      1.60-1.70 Mcal/kg DM\n  Calcium:           0.65-0.80% of DM\n  Phosphorus:        0.35-0.45% of DM\n  Water:             80-120 liters/day\n\nBeef Cow (500 kg, nursing calf):\n  Dry Matter Intake: 10-14 kg/day\n  Crude Protein:     10-14% of DM\n  Energy (NEm):      1.0-1.2 Mcal/kg DM\n  Calcium:           0.30-0.40% of DM\n  Phosphorus:        0.18-0.25% of DM\n  Water:             40-60 liters/day\n\nBroiler Chicken (2 kg at 35 days):\n  Feed Intake:       150-180 g/day\n  Crude Protein:     18-22% of ration\n  Energy (ME):       3,000-3,200 kcal/kg\n  Calcium:           0.90-1.00%\n  Phosphorus:        0.45-0.50%\n  Water:             300-500 mL/day\n\nGrowing Pig (60 kg):\n  Feed Intake:       2.5-3.0 kg/day\n  Crude Protein:     14-16% of ration\n  Energy (ME):       3,200-3,400 kcal/kg\n  Lysine:            0.85-1.00% (first limiting AA)\n  Calcium:           0.60-0.75%\n  Phosphorus:        0.50-0.60%\n  Water:             6-8 liters/day",
        },
        {
          type: "note",
          tone: "info",
          text: "Feed costs represent 60-70% of total livestock production costs. A 5% improvement in feed efficiency — converting feed to meat, milk, or eggs more effectively — can increase profitability by 15-25%. This is why nutrition is the most important economic lever in livestock farming.",
        },
        {
          type: "list",
          items: [
            "Six nutrient classes: water, carbohydrates, proteins, fats, vitamins, minerals",
            "Energy measurement differs by species (NEL for dairy, NEg for beef, ME for poultry/swine)",
            "Feed costs represent 60-70% of total production costs",
            "Each species and production stage has unique nutritional requirements",
            "Feed efficiency improvements of 5% can increase profitability by 15-25%",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Penn State Extension - Dairy Cattle Nutrition and Feeding",
            url: "https://extension.psu.edu/animals-and-livestock/dairy/nutrition-and-feeding",
            note: "Requirements, feed management and water - the core nutrition topic library.",
          },
          {
            label: "UW-Madison Division of Extension Dairy - Understanding Dry Matter",
            url: "https://dairy.extension.wisc.edu/articles/understanding-dry-matter-a-key-to-better-dairy-feeding-management/",
            note: "Why every ration decision starts with dry matter - measuring and managing it.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Nutrition Fundamentals",
          passPercent: 70,
          questions: [
            {
              question: "Which macronutrient provides the most energy per gram?",
              options: [
                "Vitamins",
                "Fats (2.25× the energy of carbohydrates)",
                "Protein",
                "Carbohydrates",
              ],
              answerIndex: 1,
            },
            {
              question: "What percentage of total livestock production costs does feed typically represent?",
              options: [
                "40-50%",
                "80-90%",
                "60-70%",
                "20-30%",
              ],
              answerIndex: 2,
            },
            {
              question: "How much water does a lactating dairy cow need per day?",
              options: [
                "10-20 liters",
                "200-300 liters",
                "5-10 liters",
                "80-120 liters",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the first limiting amino acid for growing pigs?",
              options: [
                "Lysine",
                "Methionine",
                "Tryptophan",
                "Threonine",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Feed Types & Quality Assessment",
      objectives: [
        "Remember — compare forages, grains, and protein feeds.",
        "Understand — explain how quality measures such as dry matter, protein, and energy guide feeding.",
        "Apply — assess a feed’s quality by sight, smell, and test results.",
        "Evaluate — judge when a cheap feed is actually poor value.",
      ],
      content: [
        { type: "heading", text: "Understanding Feed Ingredients" },
        {
          type: "paragraph",
          text: "Feed quality directly impacts animal health and productivity. Learning to assess, source, and store feed ingredients is essential for every livestock farmer.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=eGNyNJfJyaA",
          caption: "Common feeds and their classification in animal nutrition.",
          summary: "A lesson on common animal feeds and how they are classified. It covers the main feed types and what each provides.",
        },
        {
          type: "paragraph",
          text: "Concentrates vs Roughages: Concentrates (grains, oilseed meals) provide dense energy and protein with low fiber. Roughages (hay, silage, pasture) provide fiber essential for rumen health in cattle, but have lower energy density. The ratio of concentrate to roughage is a key dietary decision that affects both animal performance and cost.",
        },
        {
          type: "paragraph",
          text: "Feed Testing: Every farmer should test their hay and silage at least once per cutting. Lab analysis ($25-$50 per sample) reveals crude protein, energy, fiber content, and mineral levels. Without testing, you are guessing — and either overfeeding (wasting money) or underfeeding (losing production).",
        },
        {
          type: "paragraph",
          text: "Reading a Feed Tag: The guaranteed analysis lists minimum crude protein and fat, and maximum crude fiber. The ingredient list is in descending order by weight. If corn is listed first, corn is the largest ingredient. Watch for by-products — they can be excellent nutrition at low cost, but quality varies.",
        },
        {
          type: "paragraph",
          text: "Common Feed Ingredients by Category: Energy feeds (corn, barley, wheat, sorghum — 70-80% TDN). Protein feeds (soybean meal 44-48% CP, canola meal 34-38% CP, cottonseed meal 36-41% CP). Roughages (timothy hay 7-10% CP, alfalfa hay 15-22% CP, corn silage 7-9% CP). Mineral supplements (limestone, dicalcium phosphate, trace mineral salt).",
        },
        {
          type: "code",
          text: "=== COMMON FEED INGREDIENTS COMPARISON ===\n\nEnergy Feeds (Concentrates):\nIngredient        CP (%)   TDN (%)   Cost ($/ton)\nCorn grain:       8-10     82-88     $180-$250\nBarley:           11-13    78-82     $160-$220\nWheat:            11-14    80-85     $200-$280\nSorghum (milo):   9-11     78-82     $150-$200\n\nProtein Feeds:\nIngredient        CP (%)   TDN (%)   Cost ($/ton)\nSoybean meal 44:  44       78-82     $350-$450\nSoybean meal 48:  48       78-82     $380-$500\nCanola meal:      34-38    70-74     $250-$350\nCottonseed meal:  36-41    68-72     $220-$320\nDistillers grains: 25-30   80-88     $180-$260\n\nRoughages (Dry Matter Basis):\nFeed              CP (%)   TDN (%)   NDF (%)\nAlfalfa hay:      15-22    55-65     38-45\nTimothy hay:      7-10     50-58     55-65\nBermuda grass hay: 10-14   50-58     55-65\nCorn silage:       7-9     65-70     42-48\n\n=== FEED TAG GUARANTEED ANALYSIS ===\nCrude Protein (CP):     Minimum % (e.g., 20% min)\nCrude Fat:              Minimum % (e.g., 3% min)\nCrude Fiber:            Maximum % (e.g., 18% max)\nCalcium (Ca):           Min-Max %\nPhosphorus (P):         Minimum %\nSalt (NaCl):            Min-Max %\n\nIngredient List (descending by weight):\n  1st ingredient = most weight in the mix\n  2nd = second most, etc.\n\nWarning signs:\n  - 'Added amino acids' = base protein is low quality\n  - 'Variety of ingredients' = inconsistent batch\n  - No analysis = untested, risky",
        },
        {
          type: "note",
          tone: "info",
          text: "Test your hay and silage at every cutting ($25-$50 per sample). The difference between 8% CP hay and 16% CP hay is enormous — the low-protein hay may require $200/ton of protein supplement while the high-protein hay needs none. Testing pays for itself 10-20× over.",
        },
        {
          type: "list",
          items: [
            "Concentrates (energy/protein feeds) vs. roughages (fiber for rumen health)",
            "Feed testing ($25-$50/sample) reveals actual nutritional content",
            "Reading feed tags: guaranteed analysis and ingredient order",
            "Common energy feeds: corn 8-10% CP, barley 11-13% CP",
            "Common protein feeds: soybean meal 44-48% CP",
            "Storage and shelf life management (mold, moisture, pest control)",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Ohioline ANR-0149 - Forage Testing for Beef Cattle",
            url: "https://ohioline.osu.edu/factsheet/anr-0149",
            note: "Sampling hay and silage, lab analysis and using RFV to rank quality.",
          },
          {
            label: "Oklahoma State - Forage Quality Interpretations",
            url: "https://extension.okstate.edu/fact-sheets/forage-quality-interpretations",
            note: "Reading lab reports: RFV, ADF, NDF and what each number means for feeding.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Feed Quality Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why should farmers test their hay at every cutting?",
              options: [
                "Testing makes hay last longer",
                "Hay protein can vary from 7% to 22% between cuttings, requiring different supplements",
                "Testing is required by law",
                "Hay never changes in nutritional value",
              ],
              answerIndex: 1,
            },
            {
              question: "On a feed tag, what does the ingredient list order indicate?",
              options: [
                "The most expensive ingredient is listed first",
                "Ingredients are listed by nutritional importance",
                "Ingredients are listed in descending order by weight",
                "Ingredients are listed alphabetically",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the typical crude protein content of soybean meal 48?",
              options: [
                "20% CP",
                "8% CP",
                "10% CP",
                "48% CP",
              ],
              answerIndex: 3,
            },
            {
              question: "Which feed type is essential for rumen health in cattle?",
              options: [
                "Roughages (hay, silage, pasture) providing fiber",
                "Corn grain providing starch",
                "Mineral supplements providing calcium",
                "Vitamin premixes providing vitamins",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Feed Formulation & Ration Balancing",
      objectives: [
        "Remember — state what a balanced ration must supply.",
        "Understand — explain the Pearson square and least-cost principles.",
        "Apply — balance a simple ration for a target weight gain or milk yield.",
        "Analyze — adjust a ration when a feed ingredient changes.",
      ],
      content: [
        { type: "heading", text: "Creating Balanced Rations" },
        {
          type: "paragraph",
          text: "Feed formulation is the process of combining ingredients in the right proportions to meet an animal's nutritional requirements at the lowest cost. This is where economics meets nutrition science.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=kDHabOJED9c",
          caption: "Methods of feed formulation in animal nutrition.",
          summary: "A lecture on methods of feed formulation. It shows how to balance a ration to meet an animal's nutrient needs.",
        },
        {
          type: "paragraph",
          text: "The Pearson Square is a simple hand method for balancing two ingredients to a target nutrient level. For more complex rations with 5-10 ingredients, linear programming software minimizes cost while meeting all nutritional constraints simultaneously.",
        },
        {
          type: "paragraph",
          text: "Total Mixed Ration (TMR): Used primarily in dairy and intensive beef operations. All ingredients are mixed together so every bite contains the same nutrition. This prevents sorting (animals picking out the tasty grain and leaving the roughage) and ensures consistent intake. TMR requires a mixer wagon ($5,000-$50,000) but improves feed efficiency by 5-15%.",
        },
        {
          type: "paragraph",
          text: "Adjusting Rations Seasonally: Forage quality changes dramatically through the year. Spring pasture is 20-25% CP and highly digestible. Late summer pasture drops to 8-12% CP with more fiber. Winter hay varies widely (7-22% CP). Your ration must adapt to these changes — adding protein supplements when forage is low-quality, and reducing concentrates when forage is excellent.",
        },
        {
          type: "code",
          text: "=== PEARSON SQUARE METHOD ===\nTarget: 16% CP ration\n\nStep 1: Place target in center\nStep 2: Place ingredient values diagonally\nStep 3: Cross-subtract (always subtract smaller from larger)\n\n  Corn (9% CP)              Soybean Meal (44% CP)\n         \\                  /\n          \\    16%        /\n           \\   /        /\n            \\ /        /\n         44-16=28    16-9=7\n\nStep 4: Parts = diagonal difference\n  Corn: 28 parts\n  SBM:  7 parts\n  Total: 35 parts\n\nStep 5: Convert to percentages\n  Corn: 28/35 = 80% (0.80 × 1,000 lb = 800 lb)\n  SBM:   7/35 = 20% (0.20 × 1,000 lb = 200 lb)\n\nVerification: (0.80 × 9%) + (0.20 × 44%) = 7.2% + 8.8% = 16% ✓\n\n=== LINEAR PROGRAMMING (Simplified) ===\nObjective: Minimize cost per ton of ration\nConstraints:\n  CP >= 16%\n  TDN >= 65%\n  Ca >= 0.65%\n  P >= 0.35%\n  Maximum corn: 60% (avoid acidosis)\n  Minimum roughage: 30% (rumen health)\n\nAvailable Ingredients:\n  Corn:           $220/ton,  9% CP, 85% TDN\n  SBM:            $400/ton, 48% CP, 78% TDN\n  Alfalfa hay:    $180/ton, 18% CP, 58% TDN\n  Limestone:       $60/ton,  0% CP, 38% Ca\n  Dical phosphate: $350/ton, 0% CP, 22% P\n\nSoftware finds optimal mix (example result):\n  Corn:          52% ($114.40/ton)\n  SBM:           12% ($48.00/ton)\n  Alfalfa hay:   32% ($57.60/ton)\n  Minerals:       4% ($8.60/ton)\n  Total cost:   $228.60/ton at 16.2% CP\n\n=== TMR vs HAND FEEDING COMPARISON ===\n                    TMR           Hand Fed\nFeed efficiency:    1.0           0.90-0.95\nMilk yield impact:  Baseline      -1 to -3 L/day\nFeed waste:         2-5%          8-15%\nLabor (min/cow/day): 3-5          10-20\nEquipment needed:   Mixer wagon   Feed cart\nAnnual cost/cow:    $50-$150      $100-$300",
        },
        {
          type: "note",
          tone: "info",
          text: "The Pearson Square works perfectly for simple two-ingredient formulations. For rations with 5+ ingredients, use free tools like the NRC Nutrient Requirements software or spreadsheet-based linear programming. The computer finds the lowest-cost mix that meets all nutritional constraints simultaneously.",
        },
        {
          type: "list",
          items: [
            "Pearson Square method for simple two-ingredient balancing",
            "Linear programming for complex multi-ingredient cost minimization",
            "Total Mixed Ration (TMR) improves feed efficiency by 5-15%",
            "Seasonal ration adjustments based on forage quality changes",
            "Always balance for protein AND energy AND minerals together",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Penn State - Total Mixed Rations for Dairy Cows",
            url: "https://extension.psu.edu/total-mixed-rations-for-dairy-cows/",
            note: "Building and checking a TMR - nutrient targets, mixing and dry matter consistency.",
          },
          {
            label: "Penn State - Dairy Sense: Predicting Dry Matter Intake",
            url: "https://extension.psu.edu/dairy-sense-predicting-dry-matter-intake-comparing-new-versus-old-approaches/",
            note: "Estimating intake from the 2021 nutrient requirements - the anchor for ration balancing.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Feed Formulation Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is a Total Mixed Ration (TMR)?",
              options: [
                "A ration with only minerals",
                "A ration mixed to provide uniform nutrition in every bite, preventing sorting",
                "Feeding only one type of feed",
                "Feeding animals at total random",
              ],
              answerIndex: 1,
            },
            {
              question: "Using the Pearson Square, if you mix corn (9% CP) and soybean meal (44% CP) for a 16% CP target, what percentage is corn?",
              options: [
                "50%",
                "60%",
                "80%",
                "20%",
              ],
              answerIndex: 2,
            },
            {
              question: "Why must rations be adjusted seasonally?",
              options: [
                "Animals eat less in summer",
                "Feed prices only change in winter",
                "Seasonal adjustments are not necessary",
                "Forage quality changes dramatically — spring pasture is 20-25% CP, late summer drops to 8-12% CP",
              ],
              answerIndex: 3,
            },
            {
              question: "How much does a TMR system improve feed efficiency compared to hand feeding?",
              options: [
                "5-15% improvement in feed efficiency",
                "No improvement",
                "50% improvement",
                "TMR reduces efficiency",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Pasture Management & Grazing Systems",
      objectives: [
        "Remember — compare continuous and rotational grazing.",
        "Understand — explain how stocking rate and rest periods drive pasture health.",
        "Apply — set stocking rate and rotation length for a paddock system.",
        "Evaluate — judge pasture condition and adjust grazing pressure.",
      ],
      content: [
        { type: "heading", text: "Maximizing Pasture Productivity" },
        {
          type: "paragraph",
          text: "Good pasture management is the most cost-effective way to feed ruminant livestock. Proper grazing systems improve pasture productivity, soil health, and animal performance while reducing feed costs.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=hMUasS1O3t8",
          caption: "Rotational grazing part 1 — concept and benefits.",
          summary: "Part one of a series on rotational grazing. It explains the concept and the benefits of moving animals between paddocks.",
        },
        {
          type: "paragraph",
          text: "Continuous vs. Rotational Grazing: Continuous grazing (animals on the same area all season) leads to overgrazing of preferred species and undergrazing of others, reducing pasture productivity over time. Rotational grazing divides pastures into paddocks, moving animals every 1-3 days, allowing grazed areas 20-40 days of rest to regrow.",
        },
        {
          type: "paragraph",
          text: "Stocking Rate Calculations: The stocking rate is the number of animals per acre that the pasture can sustain without degradation. Overstocking destroys pasture; understocking wastes forage. A well-managed pasture in the eastern US supports 1-2 Animal Units per acre. In arid western regions, it may support only 0.1-0.5 AU per acre.",
        },
        {
          type: "paragraph",
          text: "Management-Intensive Grazing (MIG): The most productive system. Paddocks are small and moved frequently (every 1-2 days). Animals graze the paddock evenly, then it rests for 30-45 days. This mimics natural grazing patterns and can increase forage production by 30-70% compared to continuous grazing.",
        },
        {
          type: "paragraph",
          text: "Grazing Height Rules: For most cool-season grasses, begin grazing at 8-10 inches height and remove animals at 3-4 inches (never below 2 inches). This maintains root reserves for regrowth. For warm-season grasses (bermuda, bahia), graze at 12-18 inches down to 6 inches. Removing animals too late (overgrazed below 2 inches) can take 2-3 full growing seasons to recover.",
        },
        {
          type: "code",
          text: "=== STOCKING RATE CALCULATION ===\n\n1 Animal Unit (AU) = 1,000 lb cow (or equivalent)\n  Horse = 1.0 AU\n  Cow (1,000 lb) = 1.0 AU\n  Ewe (150 lb) = 0.20 AU\n  Goat (100 lb) = 0.13 AU\n\nStep 1: Determine forage production\n  Well-managed pasture (East US): 3,000-5,000 lb DM/acre/year\n  Average pasture (Midwest):      2,000-3,000 lb DM/acre/year\n  Arid range (West US):           500-1,500 lb DM/acre/year\n\nStep 2: Calculate available forage\n  Total production × 30-40% usable = Available forage\n  Example: 4,000 lb × 35% = 1,400 lb DM/acre/year available\n\nStep 3: Calculate animal needs\n  1 AU needs ~26 lb DM/day × 365 days = 9,490 lb DM/year\n\nStep 4: Stocking rate = Available / Animal needs\n  1,400 / 9,490 = 0.147 AU/acre\n  100 acres × 0.147 = 14.7 AU (≈ 15 cows)\n\n=== GRAZING HEIGHT MANAGEMENT ===\nCool-season grasses (fescue, orchardgrass, ryegrass):\n  Start grazing:  8-10 inches\n  Remove animals: 3-4 inches\n  Never below:    2 inches\n\nWarm-season grasses (bermuda, bahia, bluestem):\n  Start grazing:  12-18 inches\n  Remove animals: 6 inches\n  Never below:    3 inches\n\nLegumes (clover, alfalfa):\n  Start grazing:  8-12 inches\n  Remove animals: 4-6 inches\n  Never below:    3 inches\n\n=== REST PERIOD BY SEASON ===\nSeason       Growth Rate    Rest Period Needed\nSpring:      Fast (1-2 in/wk)  20-25 days\nSummer:      Slow (0.5 in/wk)  35-45 days\nFall:        Moderate          25-35 days\nWinter:      Dormant           No grazing\n\n=== COST COMPARISON ===\nPasture feeding:    $0.10-$0.30/AU/day\nStored hay:         $1.50-$3.00/AU/day\nPurchased feed:     $3.00-$8.00/AU/day\n\nEvery extra day of grazing saves $1.50-$3.00 per cow\nvs. feeding stored hay.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never graze below the critical residual height (2-3 inches for most grasses). Overgrazing below this point depletes root energy reserves, and recovery can take 2-3 growing seasons. The short-term gain of an extra day of grazing is far outweighed by the long-term damage to pasture productivity.",
        },
        {
          type: "list",
          items: [
            "Rotational grazing increases pasture productivity 30-70% vs. continuous",
            "1 Animal Unit = 1,000 lb cow requiring ~26 lb DM/day",
            "Stocking rate depends on forage production: 0.1-2.0 AU/acre",
            "Never graze below critical residual height (2-4 inches depending on species)",
            "Every extra day of grazing saves $1.50-$3.00 per cow vs. stored hay",
            "Rest periods: 20-25 days in spring, 35-45 days in summer",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Virginia Tech SPES-707 - Designing a Rotational Grazing System",
            url: "https://www.pubs.ext.vt.edu/SPES/spes-707/spes-707.html",
            note: "Paddock layout, stocking density and rest periods for flexible rotational systems.",
          },
          {
            label: "NC State - Pasture Grazing Heights for Rotational Stocking",
            url: "https://content.ces.ncsu.edu/pasture-grazing-heights-for-rotational-stocking",
            note: "Graze-and-rest height rules that protect pasture regrowth and animal intake.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Grazing Management Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much can management-intensive grazing increase forage production compared to continuous grazing?",
              options: [
                "MINT grazing reduces production",
                "30-70% increase",
                "No difference",
                "5-10% increase",
              ],
              answerIndex: 1,
            },
            {
              question: "When should you remove cattle from a cool-season grass paddock?",
              options: [
                "After 6 months",
                "When it starts to rain",
                "When grass reaches 3-4 inches (never below 2 inches)",
                "When grass is completely eaten to the ground",
              ],
              answerIndex: 2,
            },
            {
              question: "How much does each day of grazing save per cow compared to feeding stored hay?",
              options: [
                "$0.05-$0.10 per cow per day",
                "$10-$20 per cow per day",
                "Nothing — hay and pasture cost the same",
                "$1.50-$3.00 per cow per day",
              ],
              answerIndex: 3,
            },
            {
              question: "What does 1 Animal Unit (AU) represent?",
              options: [
                "A 1,000 lb cow consuming ~26 lb DM/day",
                "Any single farm animal",
                "100 chickens",
                "1 acre of pasture",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Feed Storage, Preservation & Safety",
      objectives: [
        "Remember — state the moisture targets for stored grain, hay, and silage.",
        "Understand — explain how mould, heat, and mycotoxins develop in stored feed.",
        "Apply — store and manage hay and silage to minimise dry-matter losses.",
        "Evaluate — judge when a stored feed is unsafe to feed to livestock.",
      ],
      content: [
        { type: "heading", text: "Protecting Feed Quality After Harvest" },
        {
          type: "paragraph",
          text: "Feed is at its highest quality the moment it is harvested; everything after that is loss prevention. Grain must be dry before storage — corn below 14% moisture, soybeans below 12% — because moisture above these levels lets moulds and insects multiply and heat the bin. Hay should be baled at 15-18% moisture; wetter hay heats in the stack and can reach spontaneous-combustion temperatures. Silage is the opposite: it must be wet enough (30-35% dry matter) to pack and ferment anaerobically. Getting moisture right at storage time is the single highest-leverage act in feed management.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=hUug_KF6vQo",
          caption: "How to succeed in making quality silage — storage and preservation tips.",
          summary: "A guide to making quality silage. It covers harvest timing, storage, and preservation so the silage keeps well.",
        },
        {
          type: "paragraph",
          text: "Silage quality is decided in the first 48 hours after chopping. The crop must be cut at the right stage, chopped to the right length (about 1-2 cm), packed to exclude air (at least 240 kg of dry matter per cubic metre), and sealed immediately. Lactic-acid bacteria then ferment the sugars, driving pH down to 3.8-4.2, which preserves the feed. Errors show up as losses: slow or poor packing leaves air pockets that allow yeasts and moulds to burn feed (visible as heating and a sweet, mouldy smell); a torn cover lets oxygen back in at the face. Feed out at least 15-30 cm per day across the face and reseal after every removal to keep the exposed surface small.",
        },
        {
          type: "paragraph",
          text: "Moulds do more than waste feed — several produce mycotoxins that poison livestock. Aflatoxin (from Aspergillus in warm, damp storage) damages the liver and contaminates milk; fusarium toxins reduce intake and fertility. Testing is the only reliable way to know: send a representative sample to a lab when you suspect a problem, and never feed visibly mouldy or heating feed to pregnant or lactating animals. Buy feed on quality, not just price — a cheap, low-quality lot can cost more in lost production than the saving at purchase.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never feed mouldy hay or silage to livestock, especially breeding stock. The visible mould is the least of the problem — invisible mycotoxins can cause abortions, liver damage, and sudden death at levels far below what you can smell or see.",
        },
        {
          type: "code",
          text: "STORAGE MOISTURE TARGETS\n-------------------------\nGrain (corn)         < 14% moisture\nGrain (soybean)      < 12% moisture\nHay (small bale)     15-18% moisture\nHay (large bale)     14-16% moisture\nSilage (grass)       25-35% dry matter\nSilage (maize)       30-35% dry matter\n\nSILAGE CHECKLIST\n----------------\n[ ] Harvest at correct crop stage\n[ ] Chop length 1-2 cm\n[ ] Pack: 240+ kg DM per m3\n[ ] Seal within 24 hours\n[ ] Weight down covers and repair tears\n[ ] Feed out 15-30 cm per day\n[ ] Reseal face after each removal\n\nMYCOTOXIN ALERT\nAflatoxin: warm, damp grain — liver damage, milk contamination\nFusarium: field and store — intake and fertility losses\nErgot: infected grasses — gangrene and nervous signs\nAlways test suspect feed; never feed it to breeding stock",
        },
        {
          type: "list",
          items: [
            "Grain must be dry (corn <14%, soybeans <12%) before storage or it heats and moulds.",
            "Silage quality is decided in the first 48 hours: chop, pack, and seal fast.",
            "Lactic-acid fermentation to pH 3.8-4.2 preserves silage by excluding oxygen.",
            "Feed out 15-30 cm per day from the silage face and reseal after each removal.",
            "Moulds can produce invisible mycotoxins — test suspect feed before feeding breeding stock.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Penn State - Preliminary Results of the Feed Assessment",
            url: "https://extension.psu.edu/preliminary-results-of-the-penn-state-extension-feed-assessment/",
            note: "What spoiled, improperly packed silage does to intake, milk and herd health.",
          },
          {
            label: "OSU Ohioline ANR-0149 - Forage Testing for Beef Cattle",
            url: "https://ohioline.osu.edu/factsheet/anr-0149",
            note: "Sampling stored feed correctly - the check that catches storage problems before they cost you.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Feed Storage Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why must silage be packed tightly and sealed within 24 hours?",
              options: [
                "To keep it cool in summer",
                "To exclude oxygen so lactic-acid bacteria ferment it instead of moulds",
                "To make it easier to load out",
                "To increase its moisture content",
              ],
              answerIndex: 1,
            },
            {
              question: "Corn stored above 14% moisture is at risk of:",
              options: [
                "Freezing solid in winter",
                "Losing protein content only",
                "Heating, mould growth, and insect damage in the bin",
                "Becoming too dry for livestock",
              ],
              answerIndex: 2,
            },
            {
              question: "Why are mycotoxins more dangerous than visible mould?",
              options: [
                "They only affect poultry",
                "They smell worse",
                "They colour the feed green",
                "They are invisible and can cause liver damage, abortions, and death at low levels",
              ],
              answerIndex: 3,
            },
            {
              question: "The recommended feed-out rate from a silage face is:",
              options: [
                "15-30 cm per day",
                "The whole face in one day, once a month",
                "Whatever is convenient regardless of the face size",
                "1-5 cm per week",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Body Condition & Nutrition Troubleshooting",
      objectives: [
        "Remember — describe body condition scoring for the main livestock species.",
        "Understand — explain why condition at key stages drives reproduction and health.",
        "Apply — score animals and adjust rations across production stages.",
        "Analyze — trace a herd symptom such as poor milk or low fertility back to nutrition.",
      ],
      content: [
        { type: "heading", text: "Reading the Animal, Adjusting the Ration" },
        {
          type: "paragraph",
          text: "Body condition scoring (BCS) turns a visual judgement into a repeatable measurement. Dairy and beef cattle are scored 1-9 (1 emaciated, 9 obese), sheep and goats 1-5, and pigs 1-5. You assess fat cover over the loin, ribs, and tail head by feel, not just sight. Condition at key moments drives the whole production cycle: cows that calve at BCS 3.0-3.5 (on the 1-9 scale) cycle sooner and conceive better; ewes that lamb at 3.0 (on 1-5) rear stronger lambs. Animals that calve too thin take months to recover fertility; animals that calve too fat are prone to metabolic disease and difficult births.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=wASXNn_CTCU",
          caption: "How to score body condition in dairy cows — a Penn State Extension guide.",
          summary: "A Penn State Extension guide to body condition scoring for dairy cows. It shows how to score cows to judge their nutrition and health.",
        },
        {
          type: "paragraph",
          text: "Nutritional needs move through the production cycle, and the ration must move with them. A lactating dairy cow needs two to three times the energy of a dry cow, plus more calcium and phosphorus; a ewe in late pregnancy carries most of the lamb's growth and needs a rising plane of nutrition through the last six weeks. Adjust in steps, not jumps: change the ration gradually over 7-10 days so rumen microbes adapt, and rebalance whenever a feed ingredient changes. The transition period around calving deserves the most care — over-conditioned cows that drop intake are the classic path to ketosis and milk fever.",
        },
        {
          type: "paragraph",
          text: "When a herd shows a pattern of symptoms, nutrition is usually the first suspect. Poor milk fat points to too little effective fibre or too fine a chop; laminitis and acidosis follow excess starch; low fertility and poor coats often trace to energy deficit or mineral gaps; white muscle disease in lambs and calves signals selenium and vitamin E deficiency. Work from the most common cause first — check intake and feed quality before reaching for supplements — and confirm with feed and blood tests before spending on treatments.",
        },
        {
          type: "note",
          tone: "info",
          text: "Body condition is a lagging indicator: it reflects the last month of feeding, not today's. Score a sample of animals monthly, keep the records, and you will see problems coming three months before they cost you a calving or a lactation.",
        },
        {
          type: "code",
          text: "BODY CONDITION QUICK REFERENCE\n------------------------------\nCattle (1-9): 1-2 emaciated, 3 thin, 5 moderate,\n              7 fat, 8-9 obese\nSheep/goats (1-5): 1 emaciated, 3 moderate, 5 obese\n\nKEY STAGE TARGETS (cattle, 1-9):\nCalving:         3.0-3.5\nBreeding:        3.0+ (thin cows cycle late)\nLactation peak:  2.5-3.0 (expected loss, not a problem)\nDry period:      recover to 3.0-3.5\n\nSYMPTOM -> SUSPECT -> ACTION\nLow milk fat     Low effective fibre   Add long forage\nLaminitis/acid   Excess starch         Cut grain, add buffer\nPoor fertility   Energy deficit        Raise energy, check BCS\nWhite muscle      Se deficiency        Selenium/vitamin E\nDull coat, low    Mineral gap           Test feed and blood\nintake                                 before supplementing\n\nRULE: change rations over 7-10 days so rumen microbes adapt",
        },
        {
          type: "list",
          items: [
            "Body condition scoring turns visual judgement into a repeatable measurement.",
            "Condition at calving and lambing drives fertility, milk, and survival for the whole cycle.",
            "Rations must track the production stage: lactation, late pregnancy, and the dry period all differ.",
            "Change rations gradually over 7-10 days so the rumen microbes adapt.",
            "Work from the most common cause: check intake and feed quality before supplementing.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Missouri Extension G2230 - Body Condition Scoring of Beef Cattle",
            url: "https://extension.missouri.edu/publications/g2230",
            note: "The 1-9 scoring system and how BCS links to rebreeding and health.",
          },
          {
            label: "Oklahoma State - Body Condition Scoring of Cows",
            url: "https://extension.okstate.edu/fact-sheets/body-condition-scoring-of-cows",
            note: "Sorting and feeding cows by score - the practical troubleshooting workflow.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Condition & Troubleshooting Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why score body condition by feel rather than sight alone?",
              options: [
                "Feel is the only legal method",
                "Sight is fooled by coat length and gut fill — fat cover over loin and ribs is felt, not seen",
                "Feeling is faster than looking",
                "Sight cannot be done at a distance",
              ],
              answerIndex: 1,
            },
            {
              question: "A cow that calves at body condition 2.5 (on the 1-9 scale) is most likely to:",
              options: [
                "Have an easier birth",
                "Need no special attention",
                "Cycle late and conceive poorly",
                "Produce extra milk",
              ],
              answerIndex: 2,
            },
            {
              question: "The classic nutritional cause of laminitis and acidosis in dairy cows is:",
              options: [
                "Too much hay",
                "Cold drinking water",
                "Too little water",
                "Too much starch and not enough effective fibre",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should ration changes be introduced over 7-10 days?",
              options: [
                "To let rumen microbes adapt to the new feed without acidosis",
                "To give the feed time to arrive",
                "To let the animals get used to the taste",
                "To avoid wastage",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
