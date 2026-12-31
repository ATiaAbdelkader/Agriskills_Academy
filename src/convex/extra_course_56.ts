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

export const extraCourse56: ExtraCourse = {
  title: "Milk & Dairy Processing",
  description: "Master the art and science of dairy processing. Learn pasteurization, cheese making, yogurt, butter, ice cream, and how to build a profitable artisan dairy business.",
  category: "Post-Harvest & Food Safety",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 53,
  order: 56,
  instructor: "Dr. Isabella Rossi",
  instructorTitle: "Academy Instructor",
  tags: ["dairy", "cheese", "yogurt", "butter", "processing"],
  modules: [
    {
      title: "Introduction to Dairy Processing",
      objectives: [
        "Remember — describe the dairy value chain from farm to consumer.",
        "Understand — explain why milk is processed rather than sold raw.",
        "Apply — map the products and processes of a small dairy.",
        "Evaluate — judge the market opportunity for value-added dairy.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Why Dairy Processing?\nDairy processing transforms raw milk — a highly perishable commodity — into shelf-stable, high-value products that command premium prices. The value multiplication is extraordinary:\n\nValue Addition Ladder:\n- Raw milk: $0.50-1.00/liter (commodity pricing, no processing)\n- Pasteurized milk: $1.00-2.00/liter (1-3× markup)\n- Flavored milk: $2-4/liter (4-6× markup)\n- Yogurt: $3-8/kg (6-12× markup)\n- Greek yogurt: $8-15/kg (15-25× markup)\n- Fresh cheese: $10-25/kg (20-40× markup)\n- Aged cheese: $20-50/kg (40-80× markup)\n- Artisan/premium cheese: $50-150/kg (100-200× markup)\n- Butter: $8-25/kg (15-40× markup)\n- Artisan butter: $30-60/kg (50-100× markup)\n- Ice cream: $5-15/kg (10-25× markup)\n- Premium gelato: $15-30/kg (25-50× markup)\n\nThe Global Dairy Market:\n- $800+ billion industry globally\n- Growing 3-4% annually\n- Artisan cheese segment growing 8-12% annually\n- Strong demand for premium, local, and specialty products\n- Plant-based alternatives creating complementary niche opportunities\n- Greek yogurt market alone: $10B+ in the US\n\nDairy Product Categories:\n1. Fluid Milk: Pasteurized, UHT, flavored, raw (where legal)\n2. Yogurt: Set, stirred, Greek, drinkable, frozen\n3. Cheese: Fresh, soft-ripened, semi-hard, hard, blue-veined\n4. Butter: Salted, unsalted, cultured, clarified/ghee\n5. Ice Cream: Premium, gelato, sorbet, frozen yogurt\n6. Fermented: Kefir, buttermilk, sour cream, crème fraîche\n7. Whey Products: Whey protein, ricotta, whey butter\n\nThe Farm-to-Table Advantage:\n- Control the entire value chain from animal to customer\n- Higher margins than commodity milk (3-10× more revenue per liter)\n- Direct customer relationships build loyalty and recurring revenue\n- Year-round income from processed products (vs seasonal fresh milk)\n- Story-driven marketing: your farm, your animals, your craft\n- Premium pricing justified by transparency and quality`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0-4PT4THy7k",
          caption: "How milk is made — inside a modern dairy farm and food factory.",
          summary: "A look inside a modern dairy farm and milk factory. It shows how milk is produced and processed.",
        },
        {
          type: "paragraph",
          text: `Getting Started in Dairy Processing\nEssential Equipment (Basic Home Creamery):\n1. Pasteurizer: Pot-in-pot double boiler system ($200-500) or commercial unit ($5,000-50,000)\n2. Thermometer: Digital probe, accurate to ±0.5°C ($20-50) — essential for food safety\n3. Stainless steel pots: 5L, 10L, 20L with lids ($100-300)\n4. Cheese molds: Fresh (basket) and pressed (cylinder/rectangle) ($50-200)\n5. Cheese cloth and muslin: For straining and pressing ($10-20)\n6. Cultures: Mesophilic, thermophilic, plus specialty (ripening, blue, etc.) ($30-100)\n7. Rennet: Animal, vegetable, or microbial ($15-40 per bottle)\n8. pH meter: Essential for quality control and food safety ($100-300)\n9. Digital scale: Accurate to 1g for cultures and salt ($30-50)\n10. Aging space: Converted mini-fridge or wine cooler (10-14°C, 85% humidity)\n\nStartup Cost Breakdown:\n- Home kitchen setup: $500-2,000 (cottage food operations)\n- Small commercial kitchen: $10,000-50,000 (shared commercial kitchen)\n- Dedicated creamery: $50,000-200,000 (own facility, licensed)\n- Full commercial facility: $200,000-1,000,000+ (industrial scale)\n\nRegulatory Requirements:\n- Food safety certification (HACCP plan)\n- Dairy processing permit/license (state/provincial authority)\n- Facility inspection and approval before opening\n- Labeling compliance: Ingredients, allergens, weight, date, farm name\n- Milk source verification (own herd or approved supplier)\n- Regular inspections (quarterly or annual depending on jurisdiction)\n- Insurance: Product liability ($1,000-5,000/year)\n\nMilk Sources:\n- Own herd: Cows, goats, sheep, or buffalo (full control)\n- Local dairy farms: Contract agreements for fresh supply\n- Milk cooperatives: Pooled supply, consistent volume\n- Organic suppliers: Certified organic milk (premium pricing)\n- Average requirements: 10 liters milk → 1 kg fresh cheese → $10-25 retail value`,
        },
        {
          type: "note",
          tone: "info",
          text: "Start with simple products (fresh cheese, yogurt, butter) before attempting aged cheeses. Fresh products have immediate cash flow, lower risk, and teach essential skills. Aged cheeses require months of investment before revenue — master the basics first.",
        },
        {
          type: "code",
          text: `DAIRY PROCESSING STARTUP REFERENCE
====================================

Value Addition by Product (per 10L milk):
┌──────────────────┬──────────┬──────────┬──────────┐
│ Product          │ Yield    │ Cost     │ Revenue  │
├──────────────────┼──────────┼──────────┼──────────┤
│ Raw milk (10L)   │ 10 L     │ $5       │ $5-10    │
│ Pasteurized milk │ 10 L     │ $6       │ $10-20   │
│ Yogurt           │ 9 kg     │ $8       │ $30-60   │
│ Greek yogurt     │ 4 kg     │ $10      │ $40-60   │
│ Fresh cheese     │ 1 kg     │ $8       │ $15-25   │
│ Aged cheese      │ 0.8 kg   │ $12      │ $20-50   │
│ Artisan cheese   │ 0.8 kg   │ $15      │ $50-150  │
│ Butter           │ 3.5 kg   │ $15      │ $35-70   │
│ Ice cream        │ 8 kg     │ $20      │ $40-120  │
└──────────────────┴──────────┴──────────┴──────────┘

Equipment Priority List:
  1. Digital thermometer (±0.5°C) — food safety essential
  2. Stainless steel pots — durable, easy to clean
  3. pH meter — quality control, fermentation monitoring
  4. Cheese molds — for fresh and pressed cheese
  5. Cultures + rennet — the biology behind everything
  6. Scale (1g accuracy) — precise measurements
  7. Cheese cloth + muslin — straining and pressing
  8. Pasteurizer — can start with double boiler method

Startup Cost Scenarios:
  Home kitchen (cottage food):
    Equipment:          $500-1,500
    Ingredients (initial): $200-500
    Licensing:          $100-500
    ─────────────────────────────
    Total:              $800-2,500

  Small commercial (shared kitchen):
    Equipment:          $5,000-15,000
    Kitchen rental:     $500-2,000/month
    Licensing:          $1,000-3,000
    Insurance:          $1,000-2,000/year
    ─────────────────────────────
    Total startup:      $8,000-25,000

  Dedicated creamery:
    Equipment:          $50,000-150,000
    Facility buildout:  $30,000-100,000
    Licensing & legal:  $5,000-15,000
    Initial inventory:  $5,000-10,000
    ─────────────────────────────
    Total:              $90,000-275,000`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Dairy Food Processing",
              url: "https://extension.psu.edu/food-safety-and-quality/dairy-food-processing",
              note: "Food safety plans for small-scale cheesemakers and processors.",
            },
            {
              label: "Cornell CALS - Dairy Extension Certificate Program",
              url: "https://cals.cornell.edu/dairy-extension/for-large-processors/certificate-program-courses",
              note: "Core curriculum: dairy science, food safety and specialized courses.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much value multiplication can artisan cheese achieve from raw milk?",
              options: [
                "2× the value of raw milk",
                "5-10× the value of raw milk",
                "100-200× the value of raw milk",
                "No significant value added",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is a pH meter considered essential for dairy processing?",
              options: [
                "It measures temperature",
                "It tests for antibiotics",
                "It measures milk fat content",
                "It monitors fermentation progress, food safety, and product quality",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the correct order of products a beginner should learn?",
              options: [
                "Fresh cheese, yogurt, and butter first, then aged cheeses",
                "Ice cream → gelato → aged cheese → fresh cheese",
                "All products should be attempted simultaneously",
                "Aged cheese → blue cheese → yogurt → butter",
              ],
              answerIndex: 0,
            },
            {
              question: "How many liters of milk does it take to make 1 kg of fresh cheese?",
              options: ["2-3 liters", "5-7 liters", "10 liters", "20 liters"],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Milk Science & Pasteurization",
      objectives: [
        "Remember — describe milk composition and its components.",
        "Understand — explain how pasteurisation kills pathogens while preserving quality.",
        "Apply — run a pasteurisation cycle with correct time and temperature.",
        "Analyze — troubleshoot shelf-life and quality problems from milk handling.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Milk Composition & Quality\nUnderstanding milk composition is fundamental to dairy processing — every product depends on the ratio of fat, protein, lactose, and minerals in the milk.\n\nCow's Milk Composition (Average):\n- Water: 87.3%\n- Fat: 3.5-4.5% (varies by breed: Holstein 3.5%, Jersey 5.0%)\n- Protein: 3.2-3.5% (casein 2.6%, whey 0.6%)\n- Lactose: 4.6-4.8% (milk sugar)\n- Minerals (ash): 0.7% (calcium, phosphorus, potassium)\n- Vitamins: A, D, B12, riboflavin, niacin\n\nMilk by Species:\n┌────────────┬───────┬────────┬────────┬────────┐\n│ Species    │ Fat % │Prot %  │Lactose %│Casein % │\n├────────────┼───────┼────────┼────────┼────────┤\n│ Cow        │ 3.5-5 │ 3.2-3.5│ 4.6-4.8│ 2.6    │\n│ Goat       │ 3.5-4.5│ 3.0-3.5│ 4.1-4.5│ 2.4   │\n│ Sheep      │ 6.0-8.0│ 5.0-6.0│ 4.4-4.8│ 4.5   │\n│ Buffalo    │ 7.0-8.0│ 4.0-4.5│ 4.5-5.0│ 3.2   │\n│ Camel      │ 3.0-4.0│ 2.5-3.5│ 4.5-5.0│ 2.2   │\n└────────────┴───────┴────────┴────────┴────────┘\n\nMilk Quality Parameters:\n- Bacteria count: <100,000 CFU/mL (Grade A raw milk)\n- Somatic cell count: <200,000/mL (indicator of udder health)\n- Temperature: Cool to 4°C within 2 hours of milking\n- Antibiotic residue: ZERO tolerance (tested before processing)\n- Freezing point: -0.520 to -0.540°C (detects water adulteration)\n- Appearance: White to creamy white, no off-odors\n\nFat Content Determines Product:\n- Whole milk: 3.25-4% (standard drinking milk)\n- 2% reduced fat: 2.0% (popular consumer choice)\n- 1% low fat: 1.0% (diet-conscious)\n- Skim: <0.5% (non-fat)\n- Cream: 18-40% (for butter, ice cream)\n- Half-and-half: 10.5-18% (coffee cream)\n- Heavy cream: 36-40% (whipping, butter)\n\nFor Cheese Making:\n- Higher fat = creamier, higher yield, better mouthfeel\n- Sheep milk makes the richest cheeses (pecorino, roquefort)\n- Goat milk gives distinctive tangy flavor\n- Buffalo mozzarella is premium due to 7-8% fat\n- Non-homogenized (cream-line) milk makes better cheese`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=i0NeR7zBsJI",
          caption: "Understanding pasteurization, sterilization and extended shelf life in milk processing.",
          summary: "A video on pasteurization, sterilization, and extended shelf life in milk processing. It explains how heat treatment makes milk safe and lasts longer.",
        },
        {
          type: "paragraph",
          text: `Pasteurization Methods\nPasteurization kills pathogens (E. coli O157:H7, Salmonella, Listeria monocytogenes, Campylobacter) while preserving nutritional value and flavor. It's legally required for commercial milk sales in most countries.\n\n1. Batch (Vat/LTLT) Pasteurization:\n   - Temperature: 63°C (145°F)\n   - Hold time: 30 minutes\n   - Process: Heat in vat, hold at temperature, cool rapidly\n   - Equipment cost: $200-2,000 (home), $5,000-15,000 (commercial)\n   - Best for: Small artisan operations, artisan cheese\n   - Advantage: Simple, low cost, preserves more whey proteins\n   - Disadvantage: Batch process, less efficient at scale\n\n2. HTST (High Temperature Short Time):\n   - Temperature: 72°C (161°F)\n   - Hold time: 15 seconds\n   - Process: Continuous flow through plate heat exchanger\n   - Equipment cost: $15,000-50,000+\n   - Best for: Commercial operations, fluid milk, yogurt\n   - Advantage: Continuous process, high throughput\n   - Disadvantage: Higher equipment cost, more complex\n   - Legal minimum: FDA requires 72°C for 15 seconds\n\n3. UHT (Ultra High Temperature):\n   - Temperature: 135-150°C (275-300°F)\n   - Hold time: 2-5 seconds\n   - Process: Flash heating, aseptic packaging\n   - Equipment cost: $100,000-500,000+\n   - Best for: Shelf-stable milk (no refrigeration needed)\n   - Advantage: 6-9 month shelf life at room temperature\n   - Disadvantage: Changes flavor (cooked taste), reduces vitamins\n   - NOT for artisan products — too high heat\n\n4. vat pasteurization for artisan cheese:\n   - Many artisan cheesemakers use vat pasteurization\n   - Preserves more native proteins and flavors\n   - Allows natural whey cultures to survive\n   - Raw milk cheeses (where legal) use no pasteurization\n   - Must age 60+ days to kill pathogens (US FDA requirement)\n\nPasteurization Impact:\n- Kills 99.999% of pathogens\n- Minimal nutrient loss (<10% vitamin C, minimal protein change)\n- Extends shelf life 2-5×\n- Required by law for commercial sales (with rare exceptions)\n- Mandatory for all products sold to the public`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Pasteurization temperatures must be verified with a calibrated thermometer. Under-pasteurization leaves dangerous pathogens alive; over-pasteurization creates cooked flavors and damages proteins. A $30 digital thermometer with ±0.5°C accuracy is the most important investment in dairy safety.",
        },
        {
          type: "code",
          text: `PASTEURIZATION REFERENCE GUIDE
================================

Pasteurization Method Comparison:
┌──────────┬──────────┬──────────┬───────────┬──────────┐
│ Method   │ Temp     │ Time     │ Equipment │ Best For │
├──────────┼──────────┼──────────┼───────────┼──────────┤
│ Batch    │ 63°C     │ 30 min   │ $200-2K   │ Artisan  │
│ HTST     │ 72°C     │ 15 sec   │ $15-50K   │ Commercial│
│ UHT      │ 135-150°C│ 2-5 sec  │ $100-500K │ Shelf-   │
│          │          │          │           │ stable   │
│ Ultra    │ 140°C    │ 4 sec    │ $50-200K  │ High-temp│
└──────────┴──────────┴──────────┴───────────┴──────────┘

Milk Composition by Species (for Cheese Yield):
  Cow (Holstein):  3.5% fat, 3.1% protein → 10L = 1.0 kg cheese
  Cow (Jersey):    5.0% fat, 3.8% protein → 10L = 1.3 kg cheese
  Goat:            3.8% fat, 3.0% protein → 10L = 0.9 kg cheese
  Sheep:           7.0% fat, 5.5% protein → 10L = 1.8 kg cheese
  Buffalo:         7.5% fat, 4.2% protein → 10L = 1.9 kg cheese

Milk Quality Test Results:
  Bacteria count: <100,000 CFU/mL = Grade A
  Somatic cells: <200,000/mL = Healthy herd
  Freezing point: -0.530°C = Pure (no water added)
  pH: 6.5-6.7 = Fresh, good quality
  Antibiotics: NEGATIVE = Safe for processing

Batch Pasteurization Protocol:
  1. Fill vat with raw milk
  2. Heat slowly to 63°C (stir gently)
  3. HOLD at 63°C for exactly 30 minutes
  4. Monitor temperature continuously (±0.5°C)
  5. Cool rapidly to 4°C (ice bath or heat exchanger)
  6. Process within 24 hours or store at 4°C
  7. Record: Time started, peak temp, hold time, cool time

⚠️ Temperature Danger Zone: 4-63°C (40-145°F)
   Milk must pass through this zone as quickly as possible.
   Target: Cool from 63°C to 4°C in under 2 hours.`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMC - Effect of Heat Pasteurization on Milk Safety",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12026572/",
              note: "Pathogen destruction, shelf-life extension and quality impacts.",
            },
            {
              label: "FDA - Food Safety and Raw Milk",
              url: "https://www.fda.gov/food/buy-store-serve-safe-food/food-safety-and-raw-milk",
              note: "Pasteurization as a basic public health measure since decades.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the minimum time/temperature for HTST pasteurization?",
              options: ["135°C for 2 seconds", "100°C for 10 seconds", "72°C for 15 seconds", "63°C for 30 minutes"],
              answerIndex: 2,
            },
            {
              question: "Why does sheep milk make more cheese per liter than cow milk?",
              options: [
                "Sheep milk has more water content",
                "Sheep milk has higher fat (6-8%) and protein (5-6%) content, yielding more curd per liter",
                "Sheep milk requires less rennet",
                "Sheep milk ferments faster",
              ],
              answerIndex: 1,
            },
            {
              question: "What does a somatic cell count above 200,000/mL indicate?",
              options: [
                "The milk is safe to drink",
                "The milk is fresher",
                "The cow may have mastitis (udder infection)",
                "The milk has higher fat content",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should milk be cooled to 4°C within 2 hours of milking?",
              options: [
                "To increase the fat content",
                "To reduce the volume",
                "To improve the flavor",
                "To slow bacterial growth — bacteria double every 20 minutes in the danger zone (4-63°C)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Cheese Making",
      objectives: [
        "Remember — list the main cheese types and their processes.",
        "Understand — explain how cultures, rennet, and cutting set cheese character.",
        "Apply — make a fresh and a pressed cheese with correct steps.",
        "Analyze — diagnose defects in curd, texture, or flavour.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Cheese Making Fundamentals\nCheese is one of humanity's oldest preserved foods — dating back 7,000+ years. The basic process hasn't changed: coagulate milk proteins, separate the curds from whey, and age to develop flavor.\n\nThe 10 Steps of Cheese Making:\n1. Warm milk to target temperature (22-37°C depending on cheese type)\n2. Add starter culture (mesophilic or thermophilic — determines acid production)\n3. Ripen milk (30-60 minutes — bacteria begin converting lactose to lactic acid)\n4. Add rennet (liquid or tablet — coagulates casein protein into gel)\n5. Set/coagulate (30-60 minutes — milk transforms from liquid to firm gel)\n6. Cut curd (size determines moisture: small cubes = dry cheese, large = moist)\n7. Cook curds (32-54°C — shrinks curds, expels whey, firms texture)\n8. Drain whey (separate solid curds from liquid whey)\n9. Press curds (apply weight to knit curds together and expel more whey)\n10. Salt and age (salt preserves, flavors, and controls bacteria; aging develops complexity)\n\nCheese Classification by Moisture Content:\n┌──────────────────┬───────────┬──────────────────────────┐\n│ Type             │ Moisture %│ Examples                 │\n├──────────────────┼───────────┼──────────────────────────┤\n│ Fresh            │ 60-80%    │ Mozzarella, ricotta,     │\n│                  │           │ chèvre, cottage cheese   │\n│ Soft-ripened     │ 50-60%    │ Brie, camembert,         │\n│                  │           │ chèvre log               │\n│ Semi-hard        │ 40-50%    │ Cheddar, gouda, havarti, │\n│                  │           │ fontina                  │\n│ Hard             │ 30-40%    │ Parmesan, manchego,      │\n│                  │           │ gruyère, aged gouda      │\n│ Blue-veined      │ 40-50%    │ Roquefort, gorgonzola,   │\n│                  │           │ stilton, danbleblue      │\n└──────────────────┴───────────┴──────────────────────────┘\n\nCheese Yield:\n- Fresh cheese: 1 kg from 10 liters milk (10% yield)\n- Semi-hard: 1 kg from 10 liters (10% yield, less moisture)\n- Hard: 0.8 kg from 10 liters (8% yield, more moisture lost)\n- Sheep milk: 1.8 kg from 10 liters (18% yield — double cow)\n- Fat content directly affects yield — more fat = more curd\n\nStarter Culture Selection:\n- Mesophilic (20-35°C): Cheddar, goat cheese, feta, colby\n  - Lactococcus lactis, L. cremoris\n  - Acid development: Medium speed\n- Thermophilic (38-45°C): Mozzarella, parmesan, swiss, gouda\n  - Streptococcus thermophilus, L. helveticus\n  - Acid development: Fast, heat-tolerant\n- Propionic: Swiss-style eyes (CO₂ bubbles create holes)\n- Penicillium roqueforti: Blue veining\n- Penicillium candidum: White rind (brie, camembert)\n\nRennet Types:\n- Animal rennet: Traditional, strongest flavor development\n- Vegetable rennet: Microbial source, vegetarian-friendly\n- Microbial rennet: Most common, cost-effective\n- Fermentation-produced (FPC): Genetically engineered, consistent`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=y9wLhRrj5Ug",
          caption: "The cheese making process.",
          summary: "A video on the cheese making process. It shows how milk is turned into cheese step by step.",
        },
        {
          type: "paragraph",
          text: `Cheese Making Recipes\nFresh Goat Cheese (Chèvre) — Beginner:\n1. Heat 10L fresh goat milk to 22°C (72°F)\n2. Add mesophilic culture (1/8 tsp), stir gently for 1 minute\n3. Add rennet (1/4 tsp in 1/4 cup cool water), stir gently 1 minute\n4. Cover, let set undisturbed for 12 hours at room temperature (20-22°C)\n5. Without cutting, ladle curd gently into cheesecloth-lined molds\n6. Drain at room temperature for 12-24 hours (flip molds once)\n7. Unmold, sprinkle with fine salt (1 tsp per kg curd)\n8. Eat fresh within 1 week, or age 1-2 weeks in fridge for tangier flavor\n\nSimple Farmhouse Cheddar:\n1. Heat 20L whole cow milk to 31°C (88°F)\n2. Add mesophilic culture (1/4 tsp), stir, ripen 45 minutes\n3. Add rennet (1/2 tsp in 1/2 cup water), stir, set 45 minutes\n4. Check for clean break (knife inserted lifts clean curd)\n5. Cut into 1cm cubes, let rest 5 minutes\n6. Cook slowly to 38°C over 30 minutes, stirring gently\n7. Let curds settle, drain whey to curd level\n8. Stack curds in hooped mold, flip every 30 minutes for 2 hours\n9. Mill curds into walnut-sized pieces, add salt (2% by weight)\n10. Press at 10 kg for 12 hours, then 20 kg for 12 hours\n11. Unwrap, dry-salt surface, age at 10°C (85% humidity) for 2-12 months\n\nQuick Mozzarella (Same Day):\n1. Heat 10L whole milk to 33°C (91°F)\n2. Add thermophilic culture (1/8 tsp) + citric acid (1.5 tsp dissolved)\n3. Add rennet (1/4 tsp), stir, set 30 minutes until firm break\n4. Cut into 2cm cubes, cook to 42°C (108°F) over 15 minutes\n5. Stir gently until curds shrink and feel springy\n6. Drain whey, microwave curds in 30-second intervals (or hot water)\n7. Stretch curds like taffy when temp reaches 60°C (140°F)\n8. Add salt (1 tsp) during stretching\n9. Form into smooth balls, place in ice water to set shape\n10. Store in lightly salted brine or whey, eat within 1 week\n\nAging Parameters:\n- Temperature: 10-14°C (50-57°F)\n- Humidity: 85-95% (use damp towels, wet sponges, or humidifier)\n- Turning: Weekly for semi-hard, bi-weekly for hard\n- Surface care: Wash rind cheeses with brine; brush mold cheeses\n- Duration: 2 weeks (fresh) to 2+ years (parmesan)`,
        },
        {
          type: "note",
          tone: "info",
          text: "The clean break test determines when coagulation is complete. Insert a clean knife at 45° and lift — if the curd splits cleanly with smooth edges and clear yellow whey, it's ready to cut. If the curd is mushy or whey is milky, wait 15 more minutes and test again.",
        },
        {
          type: "code",
          text: `CHEESE MAKING QUICK-REFERENCE
================================

Cheese Type Selection Guide:
┌──────────────┬──────────┬───────────┬───────────┬──────────┐
│ Cheese       │ Milk     │ Temp      │ Aging     │ Difficulty│\n├──────────────┼──────────┼───────────┼───────────┼──────────┤\n│ Chèvre       │ Goat     │ 22°C      │ 0-2 weeks │ Easy     │\n│ Mozzarella   │ Cow      │ 33°C      │ Same day  │ Medium   │\n│ Ricotta      │ Cow/Goat │ 88°C      │ Same day  │ Easy     │\n│ Feta         │ Cow/Goat │ 32°C      │ 2-3 months│ Medium   │\n│ Cheddar      │ Cow      │ 31°C      │ 2-12 months│ Medium  │\n│ Gouda        │ Cow      │ 32°C      │ 1-12 months│ Medium  │\n│ Brie         │ Cow      │ 32°C      │ 4-8 weeks  │ Hard    │\n│ Parmesan     │ Cow      │ 33°C      │ 12-36 months│ Hard   │\n│ Blue         │ Cow/Sheep│ 30°C      │ 2-6 months │ Hard    │\n│ Camembert    │ Cow      │ 32°C      │ 3-8 weeks  │ Hard    │\n└──────────────┴──────────┴───────────┴───────────┴──────────┘

Yield Calculator:
  Fresh cheese:    10L milk = 1.0 kg (10% yield)
  Semi-hard:       10L milk = 0.9 kg (9% yield)
  Hard:            10L milk = 0.8 kg (8% yield)
  Blue:            10L milk = 0.9 kg (9% yield)

  Sheep milk:      10L = 1.8 kg (18% yield — 2× cow)
  Goat milk:       10L = 0.9 kg (9% yield)
  Buffalo milk:    10L = 1.9 kg (19% yield)

Revenue per 10L Milk:
  Fresh goat cheese (1kg × $20/kg):     $20
  Aged cheddar (0.9kg × $35/kg):        $31.50
  Artisan brie (0.9kg × $60/kg):        $54
  Parmesan aged 12mo (0.8kg × $80/kg):  $64

Aging Room Requirements:
  Temperature: 10-14°C (50-57°F)
  Humidity:    85-95% RH
  Airflow:     Gentle, indirect circulation
  Surface:     Food-grade (stainless, tile, or food-safe wood)
  Lighting:    Dim (light degrades surface colors)`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NMSU E216 - Making Homemade Cheese",
              url: "https://pubs.nmsu.edu/_e/E216/",
              note: "General cheesemaking process with recipes for multiple cheese types.",
            },
            {
              label: "Penn State - Farmstead and Artisan Cheesemaking",
              url: "https://extension.psu.edu/farmstead-and-artisan-cheesemaking/",
              note: "Planning, decision-making and food safety for aspiring cheesemakers.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the clean break test in cheese making?",
              options: [
                "Inserting a knife to check if curd has set properly — clean split indicates ready to cut",
                "Breaking the cheese wheel to check aging",
                "Testing rennet quality",
                "Testing the cheese for cracks",
              ],
              answerIndex: 0,
            },
            {
              question: "Why does sheep milk yield almost twice as much cheese as cow milk?",
              options: [
                "Sheep milk contains more water",
                "Sheep milk has higher fat (7-8%) and protein (5-6%), producing significantly more curd per liter",
                "Sheep milk requires less rennet",
                "Sheep milk ferments faster",
              ],
              answerIndex: 1,
            },
            {
              question: "What temperature range is ideal for aging most cheeses?",
              options: [
                "0-4°C (refrigerator temperature)",
                "10-14°C with 85-95% humidity",
                "20-25°C (room temperature)",
                "30-35°C (warm environment)",
              ],
              answerIndex: 1,
            },
            {
              question: "What determines whether you use mesophilic or thermophilic starter culture?",
              options: [
                "The season of the year",
                "The color of the milk",
                "The temperature your cheese recipe requires — mesophilic (20-35°C) vs thermophilic (38-45°C)",
                "The type of rennet used",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Yogurt & Fermented Products",
      objectives: [
        "Remember — describe the fermentation behind yogurt and related products.",
        "Understand — explain how cultures, temperature, and milk solids set yogurt quality.",
        "Apply — produce yogurt with correct incubation and cooling.",
        "Analyze — troubleshoot thin, sour, or lumpy yogurt.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Yogurt Making — From Science to Art\nYogurt is fermented milk — bacteria transform lactose (milk sugar) into lactic acid, thickening the milk and creating its characteristic tangy flavor. The science is simple; the art lies in texture, flavor, and consistency.\n\nBasic Yogurt Recipe:\n1. Heat 4L milk to 85°C (185°F) and hold for 5 minutes\n   - Purpose: Denatures whey proteins (β-lactoglobulin), enabling them to form a gel network\n   - Skip this step = thin, watery yogurt\n2. Cool milk rapidly to 43-46°C (110-115°F)\n   - Use ice bath for fastest cooling (prevent bacterial survival in hot milk)\n3. Add 2-4 tablespoons of live yogurt culture (or commercial starter packet)\n   - From previous batch: Use 2-4 tbsp per 4L milk\n   - Commercial starter: Follow packet instructions\n4. Incubate at 42-46°C for 6-12 hours\n   - Yogurt maker, oven with light on, insulated cooler with warm water\n   - Longer = tangier and thicker (up to a point)\n5. Refrigerate immediately to stop fermentation\n   - Yogurt continues to thicken during refrigeration\n6. Flavor after fermentation, not before (acids can prevent setting)\n\nYogurt Types:\n- Set Yogurt: Fermented directly in final container (firm, spoonable)\n- Stirred Yogurt: Fermented in bulk, then stirred and packaged (smooth)\n- Strained (Greek): Strained through cloth to remove 50-70% whey (thick, high protein)\n- Drinkable: Thinner, smooth consistency (less fermentation or more whey)\n- Frozen: Churned like ice cream (soft serve texture)\n- Labneh: Very thick strained yogurt (Middle Eastern, spreadable)\n\nGreek Yogurt Production:\n- Start with regular stirred yogurt\n- Strain through cheesecloth or fine mesh for 2-12 hours\n- Remove 50-70% of the whey (yellowish liquid)\n- Result: 2-3× protein concentration, thick and creamy\n- Yield: 10L milk → ~4 kg Greek yogurt (vs ~9 kg regular yogurt)\n- Premium pricing: $8-15/kg vs $3-8/kg for regular yogurt\n\nOther Fermented Dairy Products:\n- Kefir: Fermented with kefir grains (SCOBY) at room temperature for 12-24 hours, tangy and effervescent\n- Buttermilk: Cultured with mesophilic bacteria, tangy, thick, ideal for baking\n- Sour Cream: Cultured heavy cream (18-20% fat), thick and tangy\n- Crème Fraîche: Cultured heavy cream, less tangy, heat-stable\n- Lassi: Indian yogurt drink, sweet or salted\n- Ayran: Turkish yogurt drink, salted and diluted`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=V4MuECi05hc",
          caption: "The fermentation process in yogurt — how milk becomes yogurt.",
          summary: "A video on the fermentation process in yogurt. It explains how milk becomes yogurt and what the cultures do.",
        },
        {
          type: "paragraph",
          text: `Fermentation Science\nThe Bacteria That Make Yogurt:\n- Lactobacillus delbrueckii subsp. bulgaricus: Produces lactic acid and acetaldehyde (yogurt flavor)\n- Streptococcus thermophilus: Works synergistically — produces formic acid that stimulates L. bulgaricus\n- Lactobacillus acidophilus: Probiotic strain, survives stomach acid\n- Bifidobacterium: Probiotic strain, supports gut microbiome\n- Lactococcus lactis: Used in mesophilic ferments (buttermilk, some cheeses)\n\nFermentation Process:\n1. Bacteria consume lactose (milk sugar, 4.6-4.8%)\n2. Produce lactic acid (pH drops from 6.7 to 4.2-4.6)\n3. Acid causes casein proteins to coagulate into a gel network\n4. Texture thickens as protein network traps water and fat\n5. Flavor develops: Acetaldehyde = tangy yogurt taste\n\nTemperature Control is Critical:\n- Too cold (<38°C): Bacteria dormant, no fermentation, thin yogurt\n- Too hot (>50°C): Bacteria killed, no fermentation possible\n- Optimal: 42-46°C (thermophilic cultures)\n- Time: 6-12 hours (longer = more acid = tangier)\n- The relationship: Temperature × Time = Acidity and Thickness\n\nTroubleshooting Guide:\n- Grainy/curdled: Overheated milk (>85°C) or stirred too vigorously after setting\n- Too thin: Under-fermented, insufficient heating step, or wrong culture\n- Watery (whey separation): Over-fermented, too much heat during incubation\n- Too sour: Fermented too long (>12 hours) or temperature too high\n- No setting: Dead culture (old/expired), milk was too hot when culture added\n- Bitter flavor: Contaminated culture, or fermented at wrong temperature\n\nProbiotic Science:\n- "Live and active cultures" = bacteria are alive in the product\n- Refrigeration preserves probiotics; heat kills them\n- Benefits: Digestive health, immune support, may reduce IBS symptoms\n- Dose: Need billions of CFU per serving for benefit\n- Not all yogurts have probiotics — check label for specific strains`,
        },
        {
          type: "note",
          tone: "info",
          text: "For the thickest Greek yogurt, strain for 8-12 hours in the refrigerator — not at room temperature. Cold straining gives better texture and food safety. The whey byproduct is rich in protein — use it in smoothies, bread baking, or as a plant fertilizer.",
        },
        {
          type: "code",
          text: `YOGURT & FERMENTED PRODUCTS REFERENCE
========================================

Yogurt Production Data (per 10L milk):
┌──────────────────┬──────────┬──────────┬───────────┐\n│ Product          │ Yield    │ Time     │ Retail    │\n├──────────────────┼──────────┼──────────┼───────────┤\n│ Regular yogurt   │ 9 kg     │ 6-12 hrs │ $3-8/kg   │\n│ Greek yogurt     │ 4 kg     │ 6-12 hrs +│ $8-15/kg  │\n│                  │          │ strain   │           │\n│ Labneh           │ 3 kg     │ 12-24hrs │ $10-18/kg │\n│ Kefir            │ 9.5 L    │ 12-24hrs │ $5-10/L   │\n│ Buttermilk       │ 9.5 L    │ 12-24hrs │ $3-6/L    │\n│ Sour cream       │ 1 kg     │ 12-24hrs │ $8-15/kg  │\n│ Crème fraîche    │ 1 kg     │ 12-24hrs │ $12-20/kg │\n└──────────────────┴──────────┴──────────┴───────────┘

Temperature Guide for Fermentation:
  Too cold (<38°C):   No fermentation, thin result
  Optimal:            42-46°C for 6-12 hours
  Too hot (>50°C):    Bacteria killed, no fermentation
  Too long (>14 hrs): Over-sour, possible whey separation

Yogurt Revenue Calculation (50L milk/week):
  Regular yogurt (45kg × $6/kg):          $270/week
  Greek yogurt (20kg × $12/kg):          $240/week
  Kefir (47L × $7/L):                    $329/week
  ─────────────────────────────────────
  Total:                                  $839/week
  Milk cost (50L × $1/L):                $50/week
  Culture + packaging:                    $30/week
  ─────────────────────────────────────
  Weekly profit:                          $759/week
  Annual profit (50 weeks):              $37,950/year

Greek Yogurt Straining Guide:
  Start: 10L regular yogurt (9 kg)
  Strain through: Cheesecloth or fine mesh bag
  Duration: 8-12 hours in refrigerator
  Whey removed: 50-70% (4-5 liters)
  End: 4 kg thick Greek yogurt
  Add: Fruit, honey, or granola for value-added

Kefir vs Yogurt Comparison:
  Kefir:  More diverse bacteria (30-50 strains)
          Fermented at room temperature
          Slightly effervescent
          May contain yeast
          Stronger probiotic profile
  Yogurt: 2-3 bacterial strains
          Fermented at 42-46°C
          Thicker, creamier
          Milder flavor
          More consistent results`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UAF CES - Making Yogurt at Home",
              url: "https://www.uaf.edu/ces/publications/database/food/making-yogurt.php",
              note: "Save 1 cup of yogurt as starter for next batch: the maintenance cycle.",
            },
            {
              label: "USU - Fermented Yogurt",
              url: "https://extension.usu.edu/preserve-the-harvest/fermented-yogurt",
              note: "Starter culture activation, incubation and storage methods.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why must milk be heated to 85°C before making yogurt?",
              options: [
                "To evaporate water and concentrate the milk",
                "To add flavor to the yogurt",
                "To kill all bacteria",
                "To denature whey proteins so they form a gel network that creates thick yogurt",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the primary difference between regular yogurt and Greek yogurt?",
              options: [
                "Greek yogurt is strained to remove 50-70% of the whey, concentrating protein and creating thickness",
                "Greek yogurt is made from goat milk",
                "Greek yogurt ferments longer",
                "Greek yogurt uses different bacteria",
              ],
              answerIndex: 0,
            },
            {
              question: "What happens if yogurt ferments above 50°C?",
              options: [
                "It becomes extra thick",
                "The bacteria are killed and no fermentation occurs",
                "It ferments faster",
                "Nothing changes",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should flavor be added AFTER fermentation, not before?",
              options: [
                "It doesn't matter — flavor can be added anytime",
                "It tastes better that way",
                "Acids and sugars in flavorings can inhibit bacterial growth and prevent proper setting",
                "Flavoring is cheaper after fermentation",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Butter, Ice Cream & Value-Added",
      objectives: [
        "Remember — list the value-added dairy products a small plant can make.",
        "Understand — explain how fat handling differs between butter and ice cream.",
        "Apply — churn butter or freeze ice cream to a consistent standard.",
        "Evaluate — choose value-added products by equipment and margin.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Butter Making — From Cream to Gold\nButter is concentrated milkfat — the simplest and oldest dairy transformation. Churning cream causes fat globules to collide, break their membranes, and clump together into solid butter, separating from the liquid buttermilk.\n\nButter Making Process:\n1. Start with heavy cream (35-40% fat) — raw, pasteurized, or store-bought\n2. Warm cream to 15-18°C (60-65°F) — room temperature for easy churning\n3. Churn: 20-30 minutes by machine, or 15-20 minutes shaking in a sealed jar\n4. Butter separates from buttermilk (liquid that pours off)\n5. Wash butter: Knead under cold running water 3-4 times until water runs clear\n   - Critical step: Remaining buttermilk causes rancidity and off-flavors\n6. Knead on parchment or marble to remove remaining moisture\n7. Salt if desired: 1-2% by weight (fine salt, evenly distributed)\n8. Shape: Roll into logs, press into molds, or form pats\n9. Refrigerate or freeze immediately\n\nButter Varieties:\n- Unsalted: Pure cream flavor, preferred by bakers (controlled seasoning)\n- Salted: 1-2% salt, preserved longer (3-4 weeks vs 1-2 weeks)\n- Cultured: Made from ripened cream (bacteria added first), richer, complex flavor\n- Clarified/Ghee: Milk solids removed, pure butterfat, high smoke point (250°C)\n- Compound butter: Mixed with herbs, garlic, truffle, honey, citrus zest\n\nButter Yield:\n- 4L heavy cream (35% fat) → ~1.4 kg butter\n- Buttermilk byproduct: ~2.5L (use for baking, drinking, or marinades)\n- Butterfat recovery: 85-90% from cream\n\nButter Pricing:\n- Homemade butter: $15-25/kg\n- Artisan butter: $20-40/kg\n- Cultured butter: $30-50/kg\n- Flavored compound: $30-60/kg\n- Ghee: $25-60/kg\n- Commercial butter: $5-10/kg (commodity)\n\nClarified Butter & Ghee:\n- Slowly melt butter over low heat (never stir)\n- Milk solids separate and sink to bottom\n- Skim foam from top\n- Strain through cheesecloth when golden and clear\n- Ghee: Continue cooking until solids are golden-brown (nutty flavor)\n- Shelf life: 6-12 months at room temperature (no milk solids to spoil)\n- Smoke point: 250°C (vs 177°C for regular butter)`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=D8vDSp-fi6s",
          caption: "How butter is made in a factory.",
          summary: "A look inside a butter factory. It shows how butter is made from cream and packed for sale.",
        },
        {
          type: "paragraph",
          text: `Ice Cream & Gelato Making\nBasic Ice Cream Recipe (Custard Style):\n1. Heat 2L heavy cream + 1L whole milk + 400g sugar in heavy pot\n2. Add pinch of salt + 2 tsp vanilla extract\n3. Temper 6 egg yolks into hot mixture (slowly add hot liquid to yolks while whisking)\n4. Cook mixture to 82°C (180°F) — coats the back of a spoon\n5. Strain through fine sieve (remove any cooked egg bits)\n6. Cool rapidly in ice bath, then refrigerate 4-12 hours (aging improves texture)\n7. Churn in ice cream maker following manufacturer instructions\n8. Transfer to freezer-safe container, freeze at -18°C for 4+ hours\n\nIce Cream Styles:\n- American: 10-16% fat, light and fluffy, lots of air (overrun 50-100%)\n- French/Custard: Egg-based (1.4-1.8% egg yolk solids), rich and creamy\n- Italian Gelato: Less fat (6-8%), less air (overrun 20-30%), denser, more intense flavor\n- Sorbet: Dairy-free, fruit + sugar + water, smooth and refreshing\n- Frozen Yogurt: Yogurt-based, tangy, lower fat, contains probiotics\n\nKey Differences:\n- Fat: Ice cream 10-16% vs Gelato 6-8% vs Frozen yogurt 3-6%\n- Air: Ice cream 50-100% overrun vs Gelato 20-30% overrun\n- Serving temp: Ice cream -18°C vs Gelato -12°C (softer, more flavor)\n- Egg: Ice cream yes (custard) vs Gelato sometimes vs Sorbet no\n\nValue-Added Dairy Products:\n1. Flavored Milk: Chocolate, strawberry, vanilla ($2-4/liter)\n2. Cream Cheese: Cultured, spreadable ($8-15/kg)\n3. Sour Cream: Cultured cream, smooth ($6-12/kg)\n4. Ghee: Clarified butter, high smoke point ($25-60/kg)\n5. Whey Protein: From cheese making byproduct ($20-50/kg)\n6. Milk Kefir: Probiotic fermented drink ($5-10/liter)\n7. Quark: Fresh acid-set cheese, versatile ($8-15/kg)\n\nPackaging & Labeling:\n- Glass jars: Premium presentation, reusable ($0.50-2 each)\n- Recyclable plastic: Cost-effective for larger volumes\n- Paper cartons: Traditional for fluid milk\n- Required labels: Ingredients (descending order), allergens, weight, date, farm name/contact\n- UPC codes: Required for retail store placement\n- Design: Clean, professional, tells your farm story`,
        },
        {
          type: "note",
          tone: "info",
          text: "The secret to premium ice cream is aging the base in the refrigerator for 4-12 hours before churning. This allows proteins to hydrate, fat to partially crystallize, and flavors to meld. The difference in texture between fresh-churned and aged-base ice cream is dramatic.",
        },
        {
          type: "code",
          text: `BUTTER & ICE CREAM REFERENCE
================================

Butter Production Data:
  Cream input (35% fat):  4L
  Butter yield:           1.4 kg
  Buttermilk byproduct:   2.5L
  Time to churn:         20-30 minutes
  Salt (optional):       14-28g (1-2%)
  ─────────────────────────────
  Cost (cream at $3/L):  $12
  Retail value ($25/kg): $35
  Profit margin:         ~65%

Butter Varieties Comparison:
┌──────────────┬────────────┬──────────┬──────────┐\n│ Type         │ Shelf Life │ Price/kg │ Best For │\n├──────────────┼────────────┼──────────┼──────────┤\n│ Unsalted     │ 1-2 weeks  │ $20-30   │ Baking   │\n│ Salted       │ 3-4 weeks  │ $15-25   │ Table    │\n│ Cultured     │ 2-3 weeks  │ $30-50   │ Premium  │\n│ Ghee         │ 6-12 months│ $25-60   │ Cooking  │\n│ Compound     │ 1-2 weeks  │ $30-60   │ Gifting  │\n└──────────────┴────────────┴──────────┴──────────┘

Ice Cream Styles:
┌──────────────┬────────┬────────┬───────────┬──────────┐\n│ Style        │ Fat %  │ Air %  │ Temp      │ Texture  │\n├──────────────┼────────┼────────┼───────────┼──────────┤\n│ American     │ 10-16  │ 50-100 │ -18°C     │ Fluffy   │\n│ French/Custard│ 12-16 │ 30-50  │ -18°C     │ Rich     │\n│ Italian      │ 6-8    │ 20-30  │ -12°C     │ Dense    │\n│ Gelato       │        │        │           │          │\n│ Sorbet       │ 0      │ 30-50  │ -18°C     │ Smooth   │\n│ Frozen yogurt│ 3-6    │ 40-70  │ -18°C     │ Tangy    │\n└──────────────┴────────┴────────┴───────────┴──────────┘

Revenue per Product Line (50L cream/week):
  Butter (17.5kg × $30/kg):             $525
  Ghee (10kg × $40/kg):                $400
  Ice cream (40kg × $12/kg):           $480
  Flavored milk (45L × $3/L):         $135
  Sour cream (15kg × $10/kg):         $150
  ─────────────────────────────────────
  Total potential revenue:              $1,690/week
  Cream cost (50L × $3/L):            $150/week
  Other ingredients:                    $100/week
  ─────────────────────────────────────
  Weekly gross profit:                 $1,440/week
  Annual (50 weeks):                   $72,000/year`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Thinking About Value-added Dairy",
              url: "https://extension.psu.edu/thinking-about-value-added-dairy-we-can-help/",
              note: "Ice Cream Short Course, Cultured Products and Pasteurization training.",
            },
            {
              label: "Wisconsin CIAS - Value-added Processing (PDF)",
              url: "https://cias.wisc.edu/wp-content/uploads/sites/194/2008/07/dyw-chp7_chp8_chp91.pdf",
              note: "Milk, cream, cheese, butter and ice cream at small scale.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much heavy cream does it take to make 1 kg of butter?",
              options: ["8 liters", "4 liters", "2 liters", "1 liter"],
              answerIndex: 1,
            },
            {
              question: "Why is ghee preferred for high-temperature cooking over regular butter?",
              options: [
                "It has more water content",
                "It tastes saltier",
                "It's cheaper than butter",
                "Milk solids are removed, giving a smoke point of 250°C vs 177°C for regular butter",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the key difference between ice cream and gelato?",
              options: [
                "Gelato has less fat (6-8%), less air (20-30% overrun), and is served warmer for denser, more intense flavor",
                "Gelato is frozen at a colder temperature",
                "Ice cream is dairy-free",
                "Ice cream uses more sugar",
              ],
              answerIndex: 0,
            },
            {
              question: "Why must butter be washed thoroughly after churning?",
              options: [
                "To make it saltier",
                "Remaining buttermilk causes rancidity and off-flavors — washing until water runs clear is critical",
                "To make the butter softer",
                "Washing is optional and doesn't affect quality",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Quality Control & Food Safety",
      objectives: [
        "Remember — list the critical control points in dairy processing.",
        "Understand — explain how hygiene, temperature, and testing prevent dairy risk.",
        "Apply — run cleaning and testing routines to food-safety standard.",
        "Evaluate — judge a plant’s readiness for inspection or certification.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Dairy Safety Standards — HACCP & Critical Control Points\nDairy products are among the most strictly regulated food categories due to their high risk of pathogenic bacterial growth. HACCP (Hazard Analysis Critical Control Points) is the international standard for dairy food safety.\n\nCritical Control Points (CCPs) in Dairy Processing:\n1. Raw Milk Receiving: Test temperature (must be <4°C), bacteria count, antibiotic residues\n2. Pasteurization: Verify exact time and temperature — document every batch\n3. Post-Pasteurization Cooling: Cool from pasteurization temperature to 4°C in <2 hours\n4. Fermentation: Monitor temperature and pH throughout — deviations create safety risks\n5. Packaging: Sterile or sanitized containers, clean environment, sealed properly\n6. Storage: Continuous cold chain (0-4°C for fresh, -18°C for frozen)\n7. Distribution: Temperature-monitored transport, cold chain maintained\n\nTesting Requirements:\n- Bacteria count: Before and after pasteurization (must show >99.99% reduction)\n- Somatic cell count: Monitored in raw milk (indicates animal health)\n- Antibiotic residue: ZERO tolerance — tested before processing begins\n- pH monitoring: Every batch of fermented products (yogurt target: 4.2-4.6)\n- Temperature logging: Continuous recording during pasteurization\n- Coliform count: Post-processing indicator of contamination\n- Listeria monocytogenes: Environmental monitoring (monthly swabs)\n- Salmonella & E. coli O157: Periodic finished product testing\n\nRecord Keeping (Mandatory):\n- Batch production logs: Every production run documented\n- Temperature logs: Continuous during pasteurization and storage\n- Cleaning/sanitation logs: Daily/weekly sanitation schedule\n- Supplier verification: Milk source quality documentation\n- Customer complaints: Tracked and investigated\n- Corrective actions: Documented for every deviation\n- Training records: Staff food safety training\n\nAllergen Management:\n- Milk is a MAJOR allergen (top 8 in US, top 14 in EU)\n- Clearly label all dairy products with milk allergen warning\n- Prevent cross-contamination with other allergens\n- Train all staff on allergen identification and handling\n- Separate processing areas for allergen-containing products`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Yv4PkYDQ_yE",
          caption: "Food safety in milk and cheese processing.",
          summary: "A video on food safety in milk and cheese processing. It covers the hygiene rules and controls that keep dairy products safe.",
        },
        {
          type: "paragraph",
          text: `Shelf Life & Storage Guidelines\nProduct Shelf Life:\n- Raw milk: 3-5 days (4°C) — very perishable\n- Pasteurized milk: 2-3 weeks (4°C) — extended by HTST or UHT\n- UHT milk: 6-9 months (room temperature) — sealed container\n- Yogurt: 2-4 weeks (4°C) — continues to slowly acidify\n- Greek yogurt: 2-4 weeks (4°C) — same as regular yogurt\n- Fresh cheese (mozzarella, chèvre): 1-2 weeks (4°C)\n- Semi-hard cheese (cheddar, gouda): 2-6 months (10°C aging room)\n- Hard cheese (parmesan): 12-36 months (aging room)\n- Butter: 2-4 weeks (4°C), 6 months (frozen)\n- Ghee: 6-12 months (room temperature, sealed)\n- Ice cream: 6-12 months (-18°C) — quality degrades with freezer burn\n\nStorage Temperature Requirements:\n- Refrigerated: 0-4°C (32-39°F) for fresh dairy products\n- Frozen: -18°C (0°F) or below for ice cream and frozen products\n- Aging room: 10-14°C (50-57°F) with 85-95% humidity for cheese aging\n- Dry storage: Cool, dark for ghee, milk powder, shelf-stable products\n\nQuality Indicators — Pass vs Fail:\n✓ Proper color and appearance (expected for product type)\n✓ Correct texture and consistency (smooth, firm, or creamy as intended)\n✓ Expected flavor — no off-flavors, off-odors, or unusual taste\n✓ Clean, properly sealed packaging with correct labels\n✓ Correct date labels and storage instructions\n\n✗ DISCARD if: Off-odors (sour, rancid, sulfurous), discoloration, gas bubbles (unwanted), slimy texture, mold growth, unusual taste, bloated packaging\n\nWhen in Doubt:\n- Throw it out — foodborne illness costs far more than one batch\n- Investigate the root cause (temperature deviation? contamination?)\n- Document the incident and corrective action\n- Review and improve your process\n- Consider it a learning opportunity, not a failure`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Never taste dairy products to check safety — pathogenic bacteria (Listeria, Salmonella, E. coli) are invisible, odorless, and tasteless. A product can look, smell, and taste perfect while harboring dangerous levels of bacteria. Always rely on temperature logs, time records, and testing — never sensory evaluation alone.",
        },
        {
          type: "code",
          text: `DAIRY QUALITY CONTROL REFERENCE
==================================

HACCP Critical Control Points:
┌─────┬──────────────────┬──────────────┬──────────────┐\n│ CCP │ Hazard           │ Control      │ Critical     │\n│     │                  │              │ Limit        │\n├─────┼──────────────────┼──────────────┼──────────────┤\n│ 1   │ Pathogens in     │ Temperature  │ <4°C at      │\n│     │ raw milk         │ monitoring   │ receiving    │\n│ 2   │ Pathogen survival│ Time/temp    │ 72°C/15 sec  │\n│     │ (pasteurization) │ verification │ (HTST)       │\n│ 3   │ Recontamination  │ Rapid cooling│ <2 hrs to 4°C│\n│ 4   │ Toxin production │ Fermentation │ pH <4.6 by   │\n│     │ (fermentation)   │ monitoring   │ target time  │\n│ 5   │ Package breach   │ Seal check   │ 100% sealed  │\n│ 6   │ Temperature abuse│ Cold chain   │ <4°C fresh   │\n│     │ (storage)        │ monitoring   │ <-18°C frozen│\n└─────┴──────────────────┴──────────────┴──────────────┘

Shelf Life Quick Reference:
  Fresh milk:      3-5 days (raw), 2-3 weeks (pasteurized)
  Yogurt:          2-4 weeks (4°C)
  Fresh cheese:    1-2 weeks (4°C)
  Hard cheese:     2-36 months (10-14°C, 85-95% humidity)
  Butter:          2-4 weeks (4°C), 6 months (frozen)
  Ghee:            6-12 months (room temp, sealed)
  Ice cream:       6-12 months (-18°C)

Monthly Testing Schedule:
  Week 1:  Bacteria count (post-pasteurization)
  Week 2:  pH verification (all fermented products)
  Week 3:  Environmental Listeria swabs
  Week 4:  Finished product testing (coliform, E. coli)
  Ongoing: Temperature logs (continuous), batch records

Disposal Decision Tree:
  Off-odor → DISCARD
  Discoloration → DISCARD
  Gas bubbles → DISCARD (unwanted fermentation)
  Slimy texture → DISCARD
  Mold growth → DISCARD (don't scrape — mycotoxins spread)
  Bloated packaging → DISCARD (gas-producing bacteria)
  Past date by >1 week → DISCARD
  Temperature abuse (>4°C for >2 hrs) → DISCARD
  Not sure → DISCARD (better safe than sorry)`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Wisconsin Cheese Makers Association - Food Safety",
              url: "https://www.wischeesemakersassn.org/food-safety",
              note: "FSMA-compliant templates: SOPs, Records and Support Documents.",
            },
            {
              label: "USDA NAL - Safety and Quality of Milk and Cheese",
              url: "https://www.nal.usda.gov/research-tools/food-safety-research-projects/safety-and-quality-improvement-milk-and-cheese",
              note: "HACCP-based management and biofilm prevention on contact surfaces.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the maximum time allowed to cool pasteurized milk from 72°C to 4°C?",
              options: ["30 minutes", "1 hour", "2 hours", "4 hours"],
              answerIndex: 2,
            },
            {
              question: "Why should you never rely on taste or smell to determine if dairy is safe?",
              options: [
                "Taste testing is illegal",
                "Dairy products don't develop off-flavors",
                "Dairy always tastes the same",
                "Pathogenic bacteria are invisible, odorless, and tasteless — a product can look perfect while being dangerous",
              ],
              answerIndex: 3,
            },
            {
              question: "What does HACCP stand for and what is its purpose?",
              options: [
                "Hazard Analysis Critical Control Points — systematic approach to food safety",
                "Hazard And Contamination Control Plan — for restaurants",
                "Health Assessment of Chemical Contamination Protocol",
                "Health And Clean Cooking Protocol — for home kitchens",
              ],
              answerIndex: 0,
            },
            {
              question: "What should you do when in doubt about the safety of a dairy product?",
              options: [
                "Heat it to kill bacteria",
                "Throw it out — foodborne illness costs far more than one batch",
                "Sell it at a discount",
                "Taste a small amount to check",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Dairy Business & Marketing",
      objectives: [
        "Remember — list the dairy market channels and their requirements.",
        "Understand — explain the cost structure and margins of dairy products.",
        "Apply — build a simple product cost and pricing model.",
        "Create — design a market plan for a small dairy line.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Dairy Business Models — From Home Kitchen to Commercial Creamery\nThe dairy processing business offers a remarkable spectrum of entry points, from a $500 home kitchen setup to a million-dollar commercial creamery.\n\n1. Home Kitchen (Cottage Food Operations)\n   - Products: Fresh cheese, yogurt, butter, flavored milk\n   - Revenue: $5,000-20,000/year\n   - Startup: $500-2,000\n   - Markets: Direct to consumers, farmers market\n   - Restrictions: Check state cottage food laws (some states restrict dairy)\n   - Break-even: 3-6 months\n\n2. Shared Commercial Kitchen\n   - Products: All fresh dairy, some aged cheeses\n   - Revenue: $20,000-100,000/year\n   - Startup: $5,000-15,000 + kitchen rental\n   - Markets: Farmers market, local stores, restaurants\n   - Advantage: Low commitment, professional equipment access\n   - Break-even: 6-12 months\n\n3. Small Dedicated Creamery\n   - Products: Full product line, artisan cheese\n   - Revenue: $100,000-500,000/year\n   - Startup: $50,000-200,000\n   - Markets: Specialty stores, restaurants, farmers market, online\n   - Staff: 2-5 employees\n   - Break-even: 2-4 years\n\n4. Artisan Award-Winning Creamery\n   - Products: Premium aged cheeses, specialty items\n   - Revenue: $200,000-1,000,000/year\n   - Startup: $100,000-500,000\n   - Recognition: Cheese competition awards, press coverage\n   - Staff: 5-15 employees\n   - Break-even: 3-5 years\n\n5. Commercial Scale Dairy Processing\n   - Products: Multiple product lines, high volume\n   - Revenue: $500,000-10,000,000+/year\n   - Startup: $500,000-5,000,000+\n   - Markets: Wholesale, retail, institutional\n   - Staff: 20+ employees\n   - Break-even: 5-8 years\n\nPricing Strategy by Product:\n- Fresh cheese: $10-25/kg (direct), $8-15/kg (wholesale)\n- Aged cheese: $25-50/kg (direct), $15-30/kg (wholesale)\n- Artisan/premium: $50-150/kg (limited distribution)\n- Yogurt: $5-10/kg (direct), $3-6/kg (wholesale)\n- Greek yogurt: $8-15/kg (direct), $5-10/kg (wholesale)\n- Butter: $15-30/kg (direct), $10-18/kg (wholesale)\n- Ice cream: $8-20/kg (direct), $5-10/kg (wholesale)\n- Ghee: $25-60/kg (direct), $15-30/kg (wholesale)`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=7fMlFqU1tA8",
          caption: "How to write a dairy farm business plan.",
          summary: "A video on how to write a dairy farm business plan. It covers the main parts needed to start a dairy farm business.",
        },
        {
          type: "paragraph",
          text: `Marketing & Sales Channels\nDirect-to-Consumer (Highest Margins):\n- Farmers market: Premium prices, direct feedback, $10-50/customer visit\n- Farm stand/creamery store: On-site sales, tours, tasting events\n- CSA/dairy subscription: Weekly/bi-weekly deliveries, predictable income\n- Online ordering + delivery: Regional shipping for shelf-stable products\n- Farm dinners and events: Premium experience, high margin\n\nRestaurant & Institutional (Volume + Relationships):\n- Farm-to-table restaurants: Consistent orders, chef partnerships\n- Bakeries: Butter, cream, milk — steady demand\n- Specialty food stores: Artisan products, premium shelf space\n- Grocery stores: Requires volume, grading, and distribution\n- Schools/institutions: High volume, lower margin\n\nWholesale & Distribution:\n- Specialty distributors: Access to multiple retail accounts\n- Food co-ops: Community-oriented, premium products valued\n- Broadline distributors: High volume, lowest margin\n- Online platforms: Farm-to-consumer marketplaces\n\nBranding Strategy:\n- "Artisan" or "Handcrafted" — small-batch, human attention\n- "Small-batch" — limited quantities, exclusive feel\n- "Raw" (where legal) — unpasteurized, full enzymes and flavor\n- "Grass-fed" — higher omega-3, pasture-raised narrative\n- "Organic" — certified organic, premium 20-50%\n- "Local" — within 100 miles, supports community\n- "Single-estate" or "terroir" — specific farm origin, wine-like concept\n\nPackaging Design:\n- Glass jars: Premium presentation, reusable, eco-friendly\n- Kraft paper labels: Artisan look, low cost, recyclable\n- Clear packaging: Shows product quality and color\n- Required labels: Ingredients, allergens, weight, date, farm info\n- Story element: Farm name, origin, production method on every package`,
        },
        {
          type: "note",
          tone: "info",
          text: "The restaurant channel is the fastest path to consistent volume for a new creamery. Chefs value reliability and personal relationships over the lowest price. Visit restaurants with samples, build relationships with chefs, and deliver consistently — one good chef partnership can generate $10,000-30,000/year in steady orders.",
        },
        {
          type: "code",
          text: `DAIRY BUSINESS FINANCIAL MODELS
==================================

Small Creamery (50L milk/day, 250L/week):
  Milk cost (250L × $1/L):              $250/week
  Cultures, rennet, packaging:          $100/week
  Labor (2 people × 40hrs):             $800/week
  Overhead (rent, utilities, insurance): $400/week
  ─────────────────────────────────────
  Weekly operating cost:                $1,550/week

  Production & Revenue:
  Greek yogurt (100kg × $10/kg):       $1,000
  Fresh cheese (25kg × $20/kg):        $500
  Butter (35kg × $25/kg):             $875
  Ice cream (40kg × $12/kg):          $480
  ─────────────────────────────────────
  Weekly revenue:                       $2,855
  Weekly gross profit:                  $1,305
  Annual (50 weeks):                    $65,250
  Annual net profit (after overhead):   $35,250-45,250

Pricing Strategy Comparison:
  Farmers market (retail):     100% base price
  Restaurant supply:            70-80% of retail
  Specialty store:              60-70% of retail
  Grocery wholesale:           40-50% of retail
  Online (direct):              90-100% of retail + shipping

Marketing Channel ROI:
  Farmers market:    $30-50/visitor, medium time investment
  Restaurant sales:  $500-3,000/month per account, high loyalty
  Online store:      $20-100/order, scalable, shipping costs
  Farm events:       $50-200/attendee, high margin, brand building
  Subscription CSA:  $20-40/week/customer, predictable revenue`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Value-added Dairy (business courses)",
              url: "https://extension.psu.edu/thinking-about-value-added-dairy-we-can-help/",
              note: "Courses and technical assistance for dairy business development.",
            },
            {
              label: "Dairy Network - Big Rewards in Small-Scale Dairy Processing",
              url: "https://www.dairynetwork.com/doc/big-rewards-in-small-scale-dairy-processing-0001",
              note: "Key products: milk, yogurt, cheese, ice cream and butter in niche markets.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the typical gross margin difference between direct retail and wholesale dairy sales?",
              options: [
                "Wholesale has higher margins",
                "5-10% difference",
                "20-30% difference (retail margins are much higher)",
                "No difference",
              ],
              answerIndex: 2,
            },
            {
              question: "Why are restaurant relationships particularly valuable for a new creamery?",
              options: [
                "Restaurants don't require food safety certification",
                "Restaurant contracts are always long-term",
                "Restaurants pay the highest prices",
                "They provide consistent, recurring volume orders and chef partnerships that build reputation",
              ],
              answerIndex: 3,
            },
            {
              question: "What does 'artisan' branding communicate to consumers?",
              options: [
                "Small-batch, handcrafted quality with human attention and traditional methods",
                "The product is imported",
                "The product is mass-produced",
                "The product is the cheapest option",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the minimum weekly milk volume needed for a small dedicated creamery to be profitable?",
              options: [
                "50-100 liters",
                "200-300+ liters with diversified product line",
                "1,000+ liters",
                "10-20 liters",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
