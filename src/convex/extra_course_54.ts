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

export const extraCourse54: ExtraCourse = {
  title: "Poultry Science & Egg Production",
  description: "From backyard chickens to commercial egg production. Master breed selection, housing, nutrition, egg quality, flock management, and how to build a profitable poultry operation.",
  category: "Livestock & Aquaculture",
  duration: "8 weeks",
  difficulty: "Beginner",
  priceCents: 0,
  durationMinutes: 44,
  order: 54,
  instructor: "Dr. Margaret Okonkwo",
  instructorTitle: "Academy Instructor",
  tags: ["poultry", "chickens", "eggs", "layers", "backyard"],
  modules: [
    {
      title: "Introduction to Poultry Farming",
      objectives: [
        "Remember — describe the main poultry enterprises: layers, broilers, and dual purpose.",
        "Understand — explain the production cycle of egg and meat flocks.",
        "Apply — choose a poultry enterprise for a market and scale.",
        "Evaluate — judge the welfare and economic trade-offs of production systems.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Why Poultry Farming?\nGlobal poultry meat production exceeds 140 million tonnes annually — more than any other animal protein. Egg production tops 90 million tonnes per year across 80+ billion laying hens worldwide. The sector is growing at 3-4% annually, driven by population growth, rising incomes, and the protein transition away from red meat in many markets.\n\nAdvantages over other livestock:\n- Smallest land footprint: 10 chickens need just 4-10 m² — compare 500 m² for one cow\n- Fastest returns: First eggs at 18-20 weeks vs 18-24 months for cattle\n- Daily income stream: Eggs produced every single day during peak lay\n- Dual purpose: Meat AND eggs from one flock\n- Low startup cost: $200-1,000 for a backyard setup vs $5,000-50,000 for cattle\n- Self-sustaining: Hatching your own replacement stock from fertile eggs\n- Pest control: Each hen eats 200-300 insects per day in free-range systems\n- Fertilizer: 1 hen produces 40-50 kg of nitrogen-rich manure per year\n\nPoultry Classification by Purpose:\n\n1. Layers (Egg Production Specialists)\n   - Production: 250-340 eggs/year depending on breed\n   - Peak rate: 90-96% at 25-45 weeks of age\n   - Commercial life: 72-100 weeks (then spent hens)\n   - Breeds: ISA Brown (340 eggs), Lohmann Brown (320), Hy-Line W-36 (330)\n   - Feed: 110-120g/day per bird at peak production\n   - Revenue per hen: $15-45/year depending on egg price\n\n2. Broilers (Meat Production Specialists)\n   - Harvest age: 6-8 weeks (conventional) or 10-14 weeks (slow-growth)\n   - Target weight: 2-3 kg live weight\n   - FCR: 1.6-1.9 kg feed per kg gain\n   - Breeds: Cornish Cross (industry standard), Ross 308, Cobb 500\n   - Feed: Starts at 20g/day, reaches 150g/day at harvest\n   - Revenue: $1.50-4.00 per bird depending on market\n\n3. Dual Purpose (Eggs AND Meat)\n   - Eggs: 200-250/year (less than pure layers)\n   - Meat: 2-3.5 kg dressed weight\n   - Breeds: Rhode Island Red, Australorp (world record 364 eggs/year!), Orpington\n   - Best for: Small farms wanting flexibility\n   - Heritage genetics: Hardier, longer productive life\n\n4. Heritage & Rare Breeds\n   - Breeds: Sussex, Plymouth Rock, Wyandotte, Marans, Ameraucana\n   - Lower production: 150-200 eggs/year\n   - Higher value: $4-8/dozen at farmers market\n   - Conservation importance: Maintain genetic diversity\n   - Egg color variety: Blue (Ameraucana), dark brown (Marans), green (Olive Egger)\n\n5. Exhibition & Fancy Breeds\n   - Bantam varieties: Miniature versions, 1/3 the size\n   - Show value: $50-500+ per bird at poultry shows\n   - Breeds: Silkie, Polish, Cochin, Sebright\n   - Dual purpose: Show AND eggs (bantams lay 3-4 eggs/week)`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=rDRtDRv5NQ0",
          caption: "Types of poultry farming — the main poultry systems and how to rear them.",
          summary: "A video on the main types of poultry farming. It explains six poultry systems and how birds are reared in each.",
        },
        {
          type: "paragraph",
          text: `Getting Started with Backyard Chickens\nEquipment Checklist:\n1. Coop: 0.4 m² per bird (indoor), 1 m² per bird (outdoor run)\n2. Nesting boxes: 1 per 3-4 hens, sized 30×30×30 cm\n3. Roosts: 20-30 cm of roosting bar per bird\n4. Feeders: 1 per 5-10 birds (trough or hanging)\n5. Waterers: 1 per 10-15 birds (nipple preferred for hygiene)\n6. Grit container: Free-choice for digestion\n7. Dust bath area: Shallow pan with sand + wood ash\n8. First aid kit: Electrolytes, vitamin supplement, Epsom salt\n\nSpace Requirements:\n- Backyard (6-12 chickens): 10-30 m² total (coop + run)\n- Small farm (50-100 birds): 200-500 m² with rotation\n- Commercial (1,000+): Specialized housing with climate control\n\nStartup Cost Breakdown (Small Farm, 50 hens):\n- Coop construction: $800-2,500\n- Run fencing (hardware cloth): $300-600\n- Feeders + waterers: $100-200\n- First batch of pullets (50): $200-400\n- Feed (3 months to lay): $450-600\n- Bedding, supplements: $100-200\n- Total startup: $1,950-4,500\n- Annual operating cost: $3,000-5,000\n\nClimate Considerations:\n- Hot (>32°C): Shade structures, frozen water bottles, electrolytes, increase ventilation\n- Cold (<-5°C): Deep litter method, insulation, wind barriers, increase feed 10-15%\n- Rainy: Covered run with drainage, elevated coop floor\n- Humidity (>70%): Maximum ventilation, frequent litter turning, prevent respiratory disease`,
        },
        {
          type: "note",
          tone: "info",
          text: "Start with 6-12 hens and expand once you've managed a full laying cycle. The most common beginner mistake is buying too many birds too fast — each hen needs daily attention even when you're sick or traveling.",
        },
        {
          type: "code",
          text: `POULTRY FARMING QUICK-START REFERENCE
=====================================

Breed Selection Guide by Goal:
┌─────────────────┬───────────┬──────────┬──────────┬──────────┐
│ Breed           │ Eggs/Year │ Meat kg  │ Temper.  │ Best For │
├─────────────────┼───────────┼──────────┼──────────┼──────────┤
│ ISA Brown       │ 320-340   │ 1.8      │ Calm     │ Eggs     │
│ Lohmann Brown   │ 300-320   │ 2.0      │ Active   │ Eggs     │
│ Australorp      │ 250-300   │ 2.5      │ Friendly │ Both     │
│ Orpington       │ 200-250   │ 3.0      │ Docile   │ Both     │
│ Rhode Island Red│ 250-300   │ 2.5      │ Hardy    │ Both     │
│ Cornish Cross   │ N/A       │ 2.5-3.5  │ Calm     │ Meat     │
│ Ameraucana      │ 200-250   │ 2.0      │ Friendly │ Eggs+Color│
│ Silkie (Bantam) │ 100-120   │ 0.4      │ Gentle   │ Show+Pet │
└─────────────────┴───────────┴──────────┴──────────┴──────────┘

Startup Cost Calculator (Small Farm, 50 hens):
  Coop:           $1,500-2,500
  Run/Fencing:     $300-600
  Equipment:       $100-200
  Pullets (50):    $200-400
  Feed to lay:     $450-600
  Bedding/Suppl:   $100-200
  ───────────────────────────
  Total Startup:  $2,650-4,500

Revenue Projection (50 hens, pasture-raised):
  Eggs: 50 hens × 260 eggs × $0.40/egg = $5,200/year
  Meat (cull hens): 10 hens × $8 = $80/manure
  Manure value: $200-400/year
  ──────────────────────────────
  Gross Revenue:  $5,500-5,700/year
  Operating Cost:  $3,000-5,000/year
  Net Profit:      $500-2,700/year`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Poultry and Chicken Farming",
              url: "https://extension.psu.edu/animals-and-livestock/poultry/",
              note: "Adapting existing buildings and choosing breeds for your goals.",
            },
            {
              label: "NDSU - Beginners Guide to Raising Chickens",
              url: "https://www.ndsu.edu/agriculture/extension/publications/beginners-guide-raising-chickens",
              note: "Breed selection, brooder setup and first-week care.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which layer breed holds the world record for egg production in a single year?",
              options: ["ISA Brown", "Rhode Island Red", "Australorp (364 eggs)", "Cornish Cross"],
              answerIndex: 2,
            },
            {
              question: "What is the minimum outdoor space per free-range chicken?",
              options: ["0.1 m²", "0.4 m²", "1 m² per bird", "5 m² per bird"],
              answerIndex: 2,
            },
            {
              question: "Why should beginners start with only 6-12 hens?",
              options: [
                "Legal restrictions limit flock size",
                "More hens attract predators",
                "Chickens prefer small groups",
                "Each hen requires daily attention and feed costs add up quickly",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the main advantage of heritage breeds over commercial hybrids?",
              options: [
                "Greater genetic diversity, hardiness, and longer productive life",
                "Lower feed requirements",
                "Higher egg production",
                "Faster growth rate",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Housing & Infrastructure",
      objectives: [
        "Remember — list the housing systems for layers and broilers.",
        "Understand — explain how ventilation, light, and space drive flock performance.",
        "Apply — set up housing with correct stocking and environment.",
        "Analyze — diagnose poor performance from housing and climate causes.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Coop Design Principles\nA well-designed coop is the single most important investment in poultry keeping. The four non-negotiable requirements are ventilation, predator protection, easy cleaning, and dry conditions.\n\nSmall Backyard Coop (4-6 hens):\n- Floor area: 1.2 m × 1.2 m minimum\n- Height: 1.5-2 m for human access (you must be able to stand inside)\n- Nesting boxes: 30 × 30 × 30 cm each, 1 per 3-4 hens\n- Roosts: 15-20 cm above highest nesting box, 2×4 lumber flat-side up\n- Ventilation: Windows or vents near roofline — NOT draft-level\n- Door: Predator-proof latches (raccoons can open simple hooks)\n- Floor: Plywood with vinyl overlay for easy cleaning, or deep litter on dirt\n\nPredator-Proof Run Design:\n- Wire: ½-inch hardware cloth (NOT chicken wire — raccoons tear through it)\n- Underground barrier: 30-45 cm hardware cloth L-footer buried outward\n- Roof: Cover the run to prevent aerial predators (hawks, owls)\n- Gate: Self-closing with spring latch\n- Size: Minimum 1 m² per bird, ideally 2-4 m² per bird\n\nCommercial Layer House Specifications:\n- Cage-free: 0.07 m² per bird floor space (minimum by welfare standards)\n- Enriched colony: 0.075 m² per bird with perches and scratch areas\n- Free-range: 4 m² outdoor per bird with pop-holes for access\n- Multi-tier aviary: 3-4 levels with automated egg collection belts\n- Ventilation: Mechanical fans, target 1-2 air changes per hour minimum\n- Temperature: 18-24°C optimal, avoid swings >5°C per day\n\nVentilation Deep Dive:\n- Cross-ventilation: Open windows on opposite walls for air flow\n- Ridge vent: Hot air rises and escapes through peak\n- Mechanical fans: Positive-pressure ventilation for large houses\n- Minimum ventilation rate: 0.5 m³/min per bird in cold weather\n- Air quality target: <25 ppm ammonia, <3,000 ppm CO₂\n- High ammonia = respiratory disease = production loss`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5u3-PFh5H5M",
          caption: "Free-range chicken housing design — a poultry coop design animation.",
          summary: "A poultry coop design animation. It shows the layout and features of free-range chicken housing.",
        },
        {
          type: "paragraph",
          text: `Essential Equipment\nFeeders:\n- Hanging feeders: Reduce waste by 15-20% vs ground feeding\n- Trough feeders: Best for larger flocks (50+ birds)\n- Tube feeders: Hold 10-20 kg, gravity-fed, self-regulating\n- Capacity planning: 1 bird eats 110-130g feed/day at peak production\n- Placement: 10-15 cm per bird of trough space, or 1 hanging per 8-10 birds\n- Clean daily to prevent mold and disease transmission\n\nWaterers:\n- Nipple drinkers: Most hygienic, zero contamination risk, industry standard\n- Bell waterers: Simple and visible, good for small flocks\n- Capacity planning: 1 bird drinks 250-500 ml/day (doubles in heat)\n- Clean weekly minimum, more often in warm weather\n- Winter: Insulate pipes, use heated base to prevent freezing\n- Water quality: pH 6.0-7.0, <500 ppm TDS, test monthly\n\nNesting Boxes:\n- Size: 30 × 30 × 30 cm — large enough for hen to turn around\n- Quantity: 1 box per 3-4 hens (not 1 per hen — they prefer sharing)\n- Bedding: Straw, wood shavings, or nesting pads (change weekly)\n- Location: Dark, private, lowest point of coop (hens seek dark for laying)\n- Collection: 2-3 times daily to prevent broodiness and egg damage\n- Design tip: Sloped roof prevents roosting and droppings on boxes\n\nRoosting Bars:\n- Height: 30-60 cm above floor (higher birds feel safer)\n- Width: 10-15 cm per bird — hens roost shoulder-to-shoulder\n- Material: 2×4 lumber flat-side UP (prevents frostbite on feet)\n- Spacing: 30 cm between parallel bars\n- Layout: Stair-step arrangement with highest bar against wall\n- Droppings board under roosts: Makes daily cleaning easy`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Never use chicken wire for predator protection — it only keeps chickens IN, not predators OUT. Raccoons, foxes, and dogs tear through chicken wire in seconds. Use ½-inch hardware cloth (welded wire mesh) instead. This is the single most important coop upgrade.",
        },
        {
          type: "code",
          text: `COOP DESIGN SPECIFICATIONS
==========================

Small Backyard Coop (4-6 hens):
┌──────────────────────────────────────────┐
│ Interior: 1.2m × 1.2m (1.44 m²)        │
│ Height: 1.8m (human access)              │
│ Nesting: 2 boxes (30×30×30 cm)           │
│ Roosts: 2 bars × 1.2m (60cm spacing)    │
│ Ventilation: 2 vents near roofline       │
│ Door: Double-latch predator-proof        │
│ Floor: Plywood + vinyl (easy cleaning)   │
└──────────────────────────────────────────┘

Run Specifications:
  Wire: ½-inch hardware cloth (1.2m high)
  L-footer: 30cm buried outward
  Roof: Full hardware cloth cover
  Size: 2.4m × 2.4m minimum (5.76 m²)
  Gate: Spring-loaded self-closing

Equipment per 10 Hens:
  Feeders:    2 hanging tube feeders (10-20 kg each)
  Waterers:   2 nipple waterers OR 1 bell + 1 nipple
  Nesting:    3 boxes (1 per 3-3.5 hens)
  Roosting:   2 bars × 1.5m (30cm apart, stair-step)
  Dust bath:  1 shallow pan (50×40 cm)

Ventilation Targets:
  Ammonia:     <25 ppm (detectable by nose at ~25 ppm)
  CO₂:         <3,000 ppm
  Air changes:  0.5 m³/min/bird (cold) to 4.0 (hot)
  Temperature:  18-24°C optimal for layers

Predator-Proofing Checklist:
  □ Hardware cloth on all openings
  □ L-footer buried 30-45cm
  □ Double-latch on every door
  □ Run roof covered
  □ No gaps >2.5cm anywhere
  □ Automatic coop door lock at dusk`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Virginia Tech - Small-scale Poultry Housing",
              url: "https://pubs.ext.vt.edu/2902/2902-1092/2902-1092.html",
              note: "Design plans, ventilation and window placement for small coops.",
            },
            {
              label: "Penn State - Small Scale Poultry Housing",
              url: "https://extension.psu.edu/small-scale-poultry-housing/",
              note: "Draft-free house design with windows for ventilation.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the recommended nesting box size for laying hens?",
              options: ["15 × 15 × 15 cm", "30 × 30 × 30 cm", "45 × 45 × 45 cm", "20 × 20 × 20 cm"],
              answerIndex: 1,
            },
            {
              question: "Why is ½-inch hardware cloth preferred over chicken wire?",
              options: [
                "It's cheaper",
                "It's more decorative",
                "It actually prevents predator entry — chicken wire does not",
                "It lets in more light",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the minimum air change rate for poultry houses in cold weather?",
              options: [
                "5.0 m³/min per bird",
                "Ventilation should be stopped in winter",
                "0.1 m³/min per bird",
                "0.5 m³/min per bird",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should roosts be placed with the 2×4 flat side up?",
              options: [
                "It prevents frostbite on hens' feet by allowing them to cover their toes",
                "It makes roosts stronger",
                "Hens prefer the wider surface",
                "It looks better",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Nutrition & Feeding",
      objectives: [
        "Remember — state the nutrient needs of layers and broilers at each stage.",
        "Understand — explain how feed form and formulation affect performance.",
        "Apply — feed a flock to a program with correct quantities.",
        "Analyze — troubleshoot egg or growth problems from feed quality.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Poultry Nutrition Fundamentals\nA laying hen's diet is the single biggest factor determining egg production, egg quality, and flock health. Feed accounts for 60-70% of total production costs in commercial operations.\n\nEssential Nutrients for Layers:\n- Protein: 16-18% for laying hens, 20-22% for chicks\n  - Methionine: 0.3-0.4% (first limiting amino acid)\n  - Lysine: 0.8-0.9% (second limiting)\n- Calcium: 3.5-4.5% (critical for shell formation)\n  - One egg shell = 2g calcium (20% of daily intake!)\n  - Hens mobilize calcium from bones if dietary supply is low\n- Phosphorus: 0.35-0.45% (available phosphorus)\n- Energy: 2,700-2,900 kcal/kg (metabolizable energy)\n- Vitamins: A, D3, E, K, B-complex all essential\n- Trace minerals: Zinc, manganese, selenium, iron, copper\n\nFeed Types by Life Stage:\n\n1. Starter Feed (0-8 weeks)\n   - 20-22% protein, crumble form\n   - Medicated (amprolium) or non-medicated based on coccidiosis risk\n   - Feed consumption: 25g/day at week 1 → 200g/day at week 8\n   - Critical period: Gut development, immune priming\n\n2. Grower Feed (8-18 weeks)\n   - 16-18% protein, pellet or crumble form\n   - Purpose: Frame and muscle development before laying\n   - Feed consumption: 80-100g/day\n   - Warning: Too much protein = too-fast growth = reproductive problems\n\n3. Layer Feed (18+ weeks, from first egg)\n   - 16-18% protein, high calcium (3.5-4.5%)\n   - Pellet or mash form\n   - Feed consumption: 110-130g/day at peak production\n   - Calcium separate from protein for optimal absorption\n\n4. Scratch Grains (Treats/Enrichment)\n   - Corn, wheat, oats mix\n   - Maximum 10% of total diet — too much dilutes nutrition\n   - Scatter on ground for natural foraging behavior\n   - Use as training treats for recall or handling\n\nCalcium Supplement Protocol:\n- Oyster shell: Available free-choice in separate container\n- NEVER mix with feed — hens self-regulate intake based on need\n- One laying hen needs 4-5g calcium/day for shell formation\n- Thin shells = immediate sign of calcium deficiency\n- Crushed eggshells can substitute (bake first to sterilize)`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=narwk4ohxFU",
          caption: "Poultry feed formulation — how to make your own poultry feed.",
          summary: "A video on poultry feed formulation. It shows how to make your own poultry feed by mixing the right ingredients.",
        },
        {
          type: "paragraph",
          text: `Feeding Management Strategies\nFree-Choice Feeding:\n- Feed available in hoppers all day\n- Simple, low labor, good for backyard flocks\n- Risk: Obesity (hens overeat, especially high-energy feeds)\n- Risk: Waste (10-20% of feed may be wasted)\n- Solution: Use treadle feeders or hanging feeders to reduce spillage\n\nRestricted Feeding:\n- Set amount at set times (2-3 feedings per day)\n- Better weight control — target 1.8-2.0 kg for most layer breeds\n- Less waste (3-5% vs 10-20%)\n- Best for: Commercial layers, breeders, overweight birds\n- Method: Morning feed (60%), afternoon feed (40%)\n\nFeeding Schedule:\n- 6:00 AM: First feed at dawn/light-on (stimulates egg formation)\n- 12:00 PM: Check water, observe flock, refresh if needed\n- 4:00 PM: Final feed (ensures overnight nutrition for egg formation)\n- Dusk: Remove wet or spoiled food, close pop-holes\n\nFeed Conversion Ratio (FCR):\n- Layers: 2.0-2.5 kg feed per dozen eggs\n- Broilers: 1.6-1.9 kg feed per kg live weight gain\n- Target: Lower FCR = more efficient = higher profit\n- Compare: Poultry FCR 2:1, Beef 8:1, Pork 4:1, Fish 1.2:1\n\nWater Management:\n- Always available — hens die within 24 hours without water\n- Daily intake: 250-500 ml per bird (doubles above 32°C)\n- Clean daily — biofilm builds up in nipples and cups\n- Add electrolytes during heat stress (sodium bicarbonate 2g/L)\n- Apple cider vinegar: 5 ml/L in water (optional, may improve gut health)\n- Test pH monthly: Target 6.0-7.0\n\nSeasonal Adjustments:\n- Summer (>32°C): Increase water flow, add electrolytes, feed in cooler hours\n- Winter (<5°C): Increase feed 10-15% (energy for body heat), ensure unfrozen water\n- Molting (natural feather replacement): Increase protein to 20%, production drops 30-50%\n- Post-molt: Production rebounds to near-peak levels`,
        },
        {
          type: "note",
          tone: "info",
          text: "The 10% treat rule: No more than 10% of a hen's diet should come from treats, scratch, or kitchen scraps. Too many treats dilute essential nutrients and can cause obesity, fatty liver disease, and reduced egg production.",
        },
        {
          type: "code",
          text: `POULTRY NUTRITION DAILY REQUIREMENTS
=====================================

Feed & Water per Bird (Layers):
┌──────────────────┬─────────┬─────────┬───────────┐
│ Parameter         │ Summer  │ Winter  │ Peak Lay  │
├──────────────────┼─────────┼─────────┼───────────┤
│ Feed (g/day)     │ 105-115 │ 120-140 │ 115-125   │
│ Water (ml/day)   │ 400-500 │ 250-300 │ 300-350   │
│ Calcium (g/day)  │ 4.0-4.5 │ 4.0-4.5 │ 4.2-4.8   │
│ Protein (g/day)  │ 17-19   │ 18-20   │ 17-19     │
│ Energy (kcal/day)│ 290-310 │ 320-350 │ 300-320   │
└──────────────────┴─────────┴─────────┴───────────┘

Feed Consumption by Life Stage:
  Week 1:   25g/day   (starter crumble)
  Week 4:  100g/day   (starter crumble)
  Week 8:  200g/day   (grower pellet)
  Week 16:  85g/day   (grower pellet, restricted)
  Week 20: 100g/day   (layer mash/pellet, free-choice begins)
  Week 30: 120g/day   (peak production)
  Week 60: 110g/day   (declining production)

Feed Cost Calculator (50 hens, 1 year):
  Daily consumption: 50 × 120g = 6 kg/day
  Annual feed: 6 kg × 365 = 2,190 kg
  Feed cost ($0.40/kg): 2,190 × $0.40 = $876/year
  Per egg cost: $876 ÷ 13,000 eggs = $0.067/egg

FCR Comparison:
  Poultry (eggs):  2.0-2.5 kg feed/dozen eggs
  Poultry (meat):  1.6-1.9 kg feed/kg gain
  Tilapia:          1.2-1.5 kg feed/kg gain
  Pork:             3.5-4.0 kg feed/kg gain
  Beef:             6.0-8.0 kg feed/kg gain`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Nutrition and Feeding",
              url: "https://extension.psu.edu/animals-and-livestock/poultry/nutrition-and-feeding/",
              note: "Pelleted diets improve broiler efficiency: intake, weight gain, FCR.",
            },
            {
              label: "UMD - Feeding the Flock",
              url: "https://extension.umd.edu/resource/feeding-flock",
              note: "Matching ration to bird type: pullet, layer or broiler.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why should oyster shell be offered in a separate container rather than mixed into feed?",
              options: [
                "It's cheaper that way",
                "Hens self-regulate calcium intake based on their laying needs",
                "It tastes better to hens",
                "Mixed calcium reduces protein absorption",
              ],
              answerIndex: 1,
            },
            {
              question: "What percentage of total production costs does feed typically represent?",
              options: ["80-90%", "60-70%", "40-50%", "20-30%"],
              answerIndex: 1,
            },
            {
              question: "How much water does a laying hen drink per day in hot weather?",
              options: ["50-100 ml", "250-300 ml", "400-500 ml (doubles from normal)", "Over 1 liter"],
              answerIndex: 2,
            },
            {
              question: "Why must protein be increased to 20% during molting?",
              options: [
                "Hens eat more during molting",
                "It prevents feather-pecking only",
                "It has no real effect on production recovery",
                "Feathers are 85% keratin (protein), and rebuilding them requires extra amino acids",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Egg Production & Quality",
      objectives: [
        "Remember — describe the egg production curve and grading standards.",
        "Understand — explain the factors that set egg size, shell, and interior quality.",
        "Apply — manage the flock for peak production and egg quality.",
        "Evaluate — judge egg quality and choose between grading and markets.",
      ],
      content: [
        {
          type: "paragraph",
          text: `The Egg-Laying Cycle\nUnderstanding the physiology of egg formation is essential for diagnosing production problems and maximizing output.\n\nThe Journey of an Egg (25-26 hours total):\n1. Ovary releases mature yolk (ovulation) — triggered by light stimulus\n2. Yolk enters infundibulum (15 min) — site of fertilization if rooster present\n3. Magnum — albumen (egg white) deposited over 3 hours\n4. Isthmus — shell membranes formed in 1-2 hours\n5. Shell gland (uterus) — shell deposited over 18-22 hours\n   - Calcium carbonate crystals formed from blood calcium\n   - Shell color pigment added in final 2 hours (if colored egg)\n6. Vagina — bloom (cuticle) applied to seal pores\n7. Everted through clova — egg laid\n\nProduction Timeline:\n- Point of lay: 18-22 weeks (depends on breed and light)\n- First eggs: Small (40-45g), may be soft-shelled\n- Peak production: 25-45 weeks (90-96% rate)\n- Gradual decline: ~5% per year after peak\n- End of commercial lay: 72-80 weeks (industry)\n- Backyard hens: Often productive 3-5+ years\n\nEgg Size Progression:\n- Small (S): 43-50g — first 2-3 weeks of lay\n- Medium (M): 50-57g — weeks 3-5\n- Large (L): 57-64g — weeks 5-8 (standard market size)\n- Extra Large (XL): 64-71g — mature hens\n- Jumbo (J): 71g+ — older, experienced hens\n\nCritical Factors Affecting Production:\n- Light: 14-16 hours required (below 12 hours = production stops)\n- Nutrition: Balanced layer feed, calcium supplementation\n- Health: Parasites, disease, and respiratory infections reduce output\n- Stress: Predators, overcrowding, sudden changes, heat\n- Age: Genetics determine maximum lifespan of production\n- Breed: Commercial hybrids (340 eggs) vs heritage (200 eggs)\n- Temperature: Heat stress >32°C reduces feed intake and production`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=dWxjpM5fwac",
          caption: "How eggs are graded — inside a grading station with BC Egg.",
          summary: "A look inside a BC Egg grading station. It shows how eggs are checked, graded, and packed for sale.",
        },
        {
          type: "paragraph",
          text: `Egg Quality Assessment\nShell Quality:\n- Smooth, clean, no cracks — indicator of good calcium nutrition\n- Thick shells = strong calcium metabolism and good nutrition\n- Thin-shelled eggs = calcium deficiency, stress, or old hens\n- Rough texture = infectious bronchitis or excess calcium\n- White spots = excess calcium in shell gland (too much supplemental calcium)\n- Test: Squeeze test — fresh egg resists gentle pressure, old egg cracks\n\nAlbumen (Egg White) Quality:\n- Thick albumen: Stands firm around yolk — indicator of freshness\n- Thin/runny albumen: Old egg or poor nutrition (low protein)\n- Blood spots: 1-2% of eggs, small red spots on yolk — normal and safe\n  - Cause: Small blood vessel rupture during ovulation\n  - More common in young pullets (immature reproductive tract)\n- Meat spots: Brown spots — same cause, safe to eat\n\nYolk Quality:\n- Color: Ranges from pale yellow to deep orange\n  - Color determined by feed: corn (yellow), marigold (orange), alfalfa (green-yellow)\n  - Not an indicator of nutrition or freshness — feed determines color\n- Texture: Round, firm, stands up when cracked\n- Position: Centered in egg = fresh; flat/sideways = old\n- Blood ring: Embryo development (if fertile) — discard if found\n\nEgg Grading Standards (US):\n- Grade AA: Thick, firm albumen; clean, unbroken shell; round yolk\n- Grade A: Reasonably firm albumen; clean shell\n- Grade B: Thinner albumen; wider yolk; may have slight stains\n- Grade AA/A: Market standard for retail\n- Grade B: Used in liquid egg products, baking\n\nCandling Technique:\n- Use bright LED candling light in dark room\n- Hold egg against light source\n- Fresh egg: Small air cell (<4mm), clear albumen, centered yolk\n- 7-day egg: Air cell 4-6mm\n- 14-day egg: Air cell 6-8mm, may see veins if fertile\n- Old egg: Air cell >10mm, may show cracks or internal defects\n- Quality check: 100% candling for commercial operations`,
        },
        {
          type: "paragraph",
          text: `Egg Handling & Storage\nCollection Protocol:\n- Collect 2-3 times daily (minimum twice)\n- More frequent collection = fewer cracked, dirty, and eaten eggs\n- Broody hens may break eggs — collect more often\n- Wipe dirty eggs with dry cloth only (not wet)\n\nStorage Guidelines:\n- Temperature: 4-7°C (refrigerator) for maximum freshness\n- Humidity: 70-80% to prevent moisture loss\n- Orientation: Pointy end DOWN (air cell stays at top, yolk centered)\n- Washing: Do NOT wash eggs unless selling commercially\n  - Washing removes the natural bloom (cuticle) that seals pores\n  - Bloom prevents bacterial entry (Salmonella, E. coli)\n  - If eggs MUST be washed: Use water warmer than egg, sanitize, dry, refrigerate\n- Shelf life: 4-5 weeks refrigerated, 1-2 weeks at room temperature\n- Freshness test: Float test (fresh = sinks, old = floats due to larger air cell)\n\nSelling Eggs:\n- USDA grades require official grading stations\n- Farm-direct sales often exempt from grading (check state/local laws)\n- Labeling: Farm name, address, pack date, size, grade\n- Cartons: 6, 12, or 18 count, clean and food-grade\n- Marketing: "Farm fresh," "Pasture-raised," "Free-range," "Organic"`,
        },
        {
          type: "code",
          text: `EGG PRODUCTION & QUALITY REFERENCE
===================================

Production Rate by Age:
┌────────┬───────────┬──────────┬──────────────────┐
│ Age    │ Rate (%)  │ Egg Size │ Notes            │
├────────┼───────────┼──────────┼──────────────────┤
│ 18-20w │ 10-30%    │ Small    │ First eggs       │
│ 21-25w │ 50-80%    │ Med-Lg   │ Building up      │
│ 26-45w │ 90-96%    │ Large    │ PEAK production  │
│ 46-60w │ 85-90%    │ XL       │ Slow decline     │
│ 61-72w │ 75-85%    │ XL-Jumbo │ Aging flock      │
│ 73+w   │ 50-70%    │ Jumbo    │ End commercial   │
└────────┴───────────┴──────────┴──────────────────┘

Factors Affecting Egg Quality:
  Good Shell: Adequate calcium, good ventilation, no stress
  Bad Shell:  Low calcium, high ammonia, disease, old hen
  Thick White: Fresh egg, good protein nutrition
  Thin White:  Old egg, low protein, storage too long
  Round Yolk:  Fresh, good health
  Flat Yolk:   Old, transported roughly, poor nutrition

Egg Size Distribution (commercial flock at peak):
  Small (S):   43-50g  →  5% of eggs
  Medium (M):  50-57g  → 15% of eggs
  Large (L):   57-64g  → 45% of eggs  ← STANDARD SIZE
  X-Large (XL): 64-71g → 25% of eggs
  Jumbo (J):   71g+   → 10% of eggs

Egg Economics (50 hens):
  Production: 50 × 260 eggs/year = 13,000 eggs
  Large eggs: 58% × 13,000 = 7,540 dozen at $4/dozen = $30,160
  Medium eggs: 22% × 13,000 = 2,860 dozen at $3/dozen = $8,580
  Other: 20% × 13,000 = 2,600 (home use/small sales) = $2,080
  ─────────────────────────────────────────────────
  Gross Revenue:  $40,820/year (at premium pricing)
  Operating Cost: $8,000-12,000/year
  Net Profit:     $28,820-32,820/year`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Small-Scale Egg Production",
              url: "https://extension.psu.edu/small-scale-egg-production-organic-and-conventional/",
              note: "USDA Grade AA/A/B standards and retail requirements.",
            },
            {
              label: "USDA FSIS - Shell Eggs from Farm to Table",
              url: "http://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/eggs/shell-eggs-farm-table",
              note: "Choose clean uncracked eggs and look for the USDA grade shield.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How long does it take for a complete egg to form from ovulation to laying?",
              options: ["12 hours", "18 hours", "25-26 hours", "48 hours"],
              answerIndex: 2,
            },
            {
              question: "Why should eggs be stored with the pointy end facing down?",
              options: [
                "The air cell is at the blunt end — this keeps the yolk centered and fresh longer",
                "It prevents cracks during storage",
                "The shell is thicker on the pointy end",
                "It looks better in the carton",
              ],
              answerIndex: 0,
            },
            {
              question: "What causes thin or runny egg white?",
              options: [
                "Too much calcium in the diet",
                "Old age of the egg or low protein nutrition",
                "Egg was laid by a young pullet",
                "Too much water in the feed",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should home-produced eggs NOT be washed?",
              options: [
                "Washing causes shells to crack",
                "Washing makes eggs smaller",
                "Washing removes the bloom (cuticle) that seals pores against bacteria",
                "Washed eggs taste worse",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Health & Disease Management",
      objectives: [
        "Remember — list the main poultry diseases and their signs.",
        "Understand — explain how biosecurity, vaccination, and hygiene prevent disease.",
        "Apply — run a biosecurity and vaccination program.",
        "Analyze — respond to a flock health problem with a systematic check.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Common Poultry Diseases\nEarly detection of disease is critical — chickens are prey animals and hide illness until it's advanced. By the time a chicken looks visibly sick, it may be 80% through the disease course.\n\n1. Marek's Disease (Viral)\n   - Cause: Alphaherpesvirus, highly contagious via feather dander\n   - Symptoms: Progressive leg/-wing paralysis, tumors on organs, weight loss\n   - Age: Primarily affects young birds (8-20 weeks)\n   - Treatment: None — viral disease, no cure\n   - Prevention: Vaccination at day-old hatchery (99.9% effective)\n   - Key fact: Virus survives in poultry dust for months/years\n\n2. Newcastle Disease (Viral)\n   - Cause: Paramyxovirus, notifiable disease in many countries\n   - Symptoms: Respiratory distress (gasping, rales), green diarrhea, torticollis (twisted neck), sudden death\n   - Mortality: 50-100% in unvaccinated flocks\n   - Treatment: None (supportive care only)\n   - Prevention: Vaccination at day 1, week 2, week 8, and annually\n   - Biosecurity: Report to authorities in regulated areas\n\n3. Coccidiosis (Parasitic)\n   - Cause: Eimeria protozoa, spread through contaminated litter/soil\n   - Symptoms: Bloody or watery droppings, lethargy, pale comb, weight loss\n   - Age: Chicks and young birds (3-12 weeks most vulnerable)\n   - Treatment: Amprolium in water (Corid), 5-7 day course\n   - Prevention: Medicated starter feed (amprolium), clean dry litter, gradual exposure\n   - Key fact: All birds develop immunity through natural exposure\n\n4. Bumblefoot (Bacterial)\n   - Cause: Staphylococcus aureus entering foot pad wound\n   - Symptoms: Swollen foot pad, dark scab, lameness, reluctance to walk\n   - Treatment: Warm foot soak (Epsom salt), antibiotics, bandaging\n   - Prevention: Soft roosting surfaces, clean dry flooring, proper nutrition\n   - More common in heavy breeds (Orpington, Rock) on hard surfaces\n\n5. Egg Binding (Reproductive)\n   - Cause: Egg stuck in oviduct — calcium deficiency, stress, young/old hens\n   - Symptoms: Straining, sitting on ground, wide-legged stance, no eggs for days\n   - Treatment: Calcium supplement, warm soak, lubrication, vet if unresolved\n   - Prevention: Adequate calcium, proper nutrition, avoid cold stress\n   - Emergency: Can be fatal if egg breaks inside — act within 24 hours\n\n6. Respiratory Infections\n   - Cause: Mycoplasma, bacteria, viruses, ammonia, dust\n   - Symptoms: Sneezing, nasal/ocular discharge, swollen sinuses, coughing\n   - Treatment: Antibiotics (Tylan, Aureomycin) for bacterial; supportive for viral\n   - Prevention: Excellent ventilation, low dust, low ammonia, quarantine new birds`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=sQEHkhX-XIo",
          caption: "Basics of poultry health and management.",
          summary: "A video on the basics of poultry health and management. It covers daily care and common health concerns.",
        },
        {
          type: "paragraph",
          text: `Preventive Health Management\nDaily Observations:\n- Watch flock behavior for 5-10 minutes — know your birds' normal patterns\n- Check for lethargy, isolation, ruffled feathers, droopy wings\n- Inspect droppings: Normal = brown with white cap (urates)\n  - Green = not eating, possible disease\n  - Bloody = coccidiosis\n  - White/chalky = excess protein or kidney problem\n  - Foamy = possible tapeworms\n- Verify water and feed supply and cleanliness\n- Collect all eggs promptly\n\nWeekly Maintenance:\n- Clean and disinfect feeders and waterers\n- Check for external parasites (lice, mites) — examine vent area at night\n- Monitor egg production — sudden drop = stress or illness\n- Remove any dead or visibly sick birds immediately\n- Inspect coop for wear, predator attempts, ventilation issues\n\nMonthly Tasks:\n- Deep clean coop — remove all litter, scrub, disinfect, replace bedding\n- Check ventilation adequacy — ammonia test at bird level\n- Review health records and production data\n- Check dust bath areas (essential for parasite prevention)\n- Weigh 5-10 representative birds (track body condition)\n\nVaccination Schedule:\n- Day 1 (hatchery): Marek's disease, Newcastle disease\n- Week 1: Infectious bronchitis (IB)\n- Week 2-3: Newcastle booster, IBD (Gumboro)\n- Week 8: Fowl pox (wing web method)\n- Week 16: Newcastle disease booster\n- Annually: Newcastle booster, IB booster, Fowl pox\n- Note: Vaccination is cheap insurance — a Marek's vaccine costs $0.10/bird\n\nBiosecurity Protocol:\n- Limit farm visitors — every visitor is a disease vector\n- Change clothes/shoes between flocks and farms\n- Quarantine new birds for 2 weeks minimum before introducing\n- Separate sick birds in isolation immediately\n- Clean and disinfect equipment between flocks\n- No shared water sources with wild birds\n- Dead bird disposal: Composting, burial, or rendering (not open dumping)`,
        },
        {
          type: "note",
          tone: "warn",
          text: "When one bird shows symptoms, assume the whole flock is exposed. Isolate the sick bird immediately, increase ventilation, and begin treatment. Many poultry diseases spread through feather dander and droppings — by the time one bird is visibly ill, others are likely already infected.",
        },
        {
          type: "code",
          text: `POULTRY HEALTH QUICK-REFERENCE
==============================

Daily Health Check (5 minutes):
  □ Lethargy or isolation from flock?
  □ Ruffled feathers, droopy wings?
  □ Nasal discharge, sneezing?
  □ Droppings normal? (brown + white cap)
  □ Egg production consistent?
  □ Feed and water adequate?
  □ Any injuries visible?

Droppings Diagnosis:
  Normal:     Brown + white cap = healthy
  Green:      Not eating / liver issue / disease
  Bloody:     Coccidiosis — treat immediately
  White/Chalky: Excess protein / kidney problem
  Foamy:      Possible tapeworms or cecal coccidiosis
  Yellow/Mustard: Blackhead disease (turkeys) or liver

Vaccination Schedule (Layers):
  Day 1:   Marek's + Newcastle (hatchery)
  Week 1:  Infectious Bronchitis
  Week 2:  IBD (Gumboro)
  Week 8:  Fowl Pox
  Week 16: Newcastle booster
  Annual:  Newcastle + IB booster

Common Treatments:
  Coccidiosis: Amprolium 10mg/mL in water, 5-7 days
  Respiratory: Tylan 200 (injectable) or in water
  Bumblefoot:  Epsom salt soak + bandage + Neosporin
  Egg Binding: Calcium gluconate + warm water soak
  Lice/Mites:  Permethrin dust or spray on coop + birds
  Worms:       Fenbendazole (Safeguard) in water

Emergency Kit Checklist:
  □ Electrolytes (or Pedialyte)
  □ Vitamin supplement
  □ Epsom salt
  □ Tylan 200 (injectable antibiotic)
  □ Betadine (wound disinfectant)
  □ Gauze, vet wrap, bandaging supplies
  □ Syringes (1ml, 5ml, 10ml)
  □ Digital thermometer
  □ Isolation crate/box
  □ Epsom salt foot soak basin`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UNH - Poultry Health & Management for Small Flock",
              url: "https://extension.unh.edu/resource/poultry-health-management-small-flock",
              note: "Preventing bacterial, viral and parasitic diseases through environment control.",
            },
            {
              label: "USDA APHIS - Defend the Flock",
              url: "https://www.aphis.usda.gov/livestock-poultry-disease/avian/defend-the-flock",
              note: "Free biosecurity tools and resources for all poultry handlers.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the most effective way to prevent Marek's disease in backyard flocks?",
              options: [
                "Keep birds outdoors",
                "Add garlic to water",
                "Feed high-quality grain",
                "Day-old vaccination at the hatchery (99.9% effective)",
              ],
              answerIndex: 3,
            },
            {
              question: "What do bloody droppings in young chicks most likely indicate?",
              options: [
                "Coccidiosis — treat with amprolium immediately",
                "Egg binding",
                "Too much scratch grain",
                "Normal variation",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should new birds be quarantined for 2 weeks before introduction?",
              options: [
                "They need time to adjust to new climate",
                "Many diseases have a 7-14 day incubation period before symptoms appear",
                "Quarantine is only a legal requirement",
                "They need time to find the nesting boxes",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the daily ammonia level target in a poultry house?",
              options: [
                "Ammonia levels don't matter",
                "Below 5 ppm (not detectable)",
                "Below 25 ppm (at bird level)",
                "Below 100 ppm",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Business & Marketing",
      objectives: [
        "Remember — list the poultry revenue streams: eggs, meat, and manure.",
        "Understand — explain the cost structure of an egg or broiler enterprise.",
        "Apply — build a simple flock budget with feed as the main cost.",
        "Create — design a marketing plan for direct or wholesale sales.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Poultry Business Models\nThe economics of poultry farming vary dramatically by scale, production type, and marketing channel. Understanding these models helps you choose the right approach for your resources and goals.\n\n1. Backyard Egg Sales\n   - Scale: 6-12 hens, sell extras to neighbors\n   - Revenue: $1,500-5,000/year\n   - Costs: $500-1,500/year (feed, bedding, supplements)\n   - Net profit: $1,000-3,500/year\n   - Marketing: Word of mouth, farm stand, community board\n   - Startup: $500-1,500\n   - Break-even: 6-12 months\n\n2. Small Farm Egg Production\n   - Scale: 50-200 hens, part-time operation\n   - Revenue: $10,000-60,000/year\n   - Costs: $5,000-25,000/year (feed, housing, labor, marketing)\n   - Net profit: $5,000-35,000/year\n   - Marketing: Farmers market ($4-8/dozen), restaurants ($3-5/dozen), CSA ($5-7/dozen)\n   - Startup: $5,000-20,000\n   - Break-even: 12-24 months\n\n3. Pasture-Raised Egg Business\n   - Scale: 500-2,000 hens with mobile housing on pasture\n   - Revenue: $50,000-300,000/year\n   - Costs: $25,000-150,000/year\n   - Net profit: $25,000-150,000/year\n   - Marketing: Premium retail ($6-12/dozen), restaurants, farm stores\n   - Key advantage: "Pasture-raised" commands highest egg prices\n   - Startup: $20,000-80,000\n   - Break-even: 18-36 months\n\n4. Commercial Egg Production\n   - Scale: 5,000-100,000+ hens in specialized housing\n   - Revenue: $200,000-5,000,000+/year\n   - Costs: High (housing, feed, labor, veterinary, compliance)\n   - Net profit: Varies widely ($0.50-3.00/hen/year)\n   - Marketing: Wholesale to packers, grocery distribution\n   - Startup: $500,000-5,000,000+\n   - Break-even: 3-7 years\n\n5. Specialty & Value-Added\n   - Heritage breed eggs: $6-15/dozen\n   - Duck eggs: $8-15/dozen (baking premium)\n   - Quail eggs: $0.50-1.00/each ($6-12/dozen equivalent)\n   - Hatching eggs: $3-10/egg online\n   - Incubation services: $5-15 per setting\n   - Value-added: Pickled eggs, egg-based sauces, dried egg\n   - Marketing: Online sales, specialty food stores, ethnic markets`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_xG5I-xPHsE",
          caption: "How to make a poultry farm business plan.",
          summary: "A video on how to write a poultry farm business plan. It covers the main sections needed to plan and start a poultry farm.",
        },
        {
          type: "paragraph",
          text: `Marketing Channels & Pricing\nDirect-to-Consumer (Highest Margins):\n- Farm stand/roadside: Zero marketing cost, $4-8/dozen\n- Farmers market: $5-12/dozen, booth fee $25-100/market\n- CSA subscriptions: $4-7/dozen, weekly delivery, predictable income\n- Online ordering + delivery: $6-12/dozen, delivery radius limited\n- Door-to-door routes: $4-6/dozen, builds loyal customer base\n\nRestaurant & Institutional (Volume + Premium):\n- Farm-to-table restaurants: $4-6/dozen, consistent orders\n- Bakeries: $3-5/dozen, high volume, steady demand\n- Bed & breakfasts: $4-7/dozen, premium presentation\n- Institutions (schools, hospitals): $3-4/dozen, large volume\n- Key: Build relationships with chefs — they value consistency above all\n\nWholesale & Retail (Volume, Lower Margin):\n- Grocery stores: $2-3/dozen wholesale, need grading and labeling\n- Food co-ops: $3-5/dozen, community-oriented\n- Distributors: $1.50-2.50/dozen, highest volume lowest margin\n\nBranding Strategy:\n- "Pasture-raised": Highest premium ($8-12/dozen), outdoor access, mobile housing\n- "Free-range": Good premium ($5-8/dozen), outdoor access, fixed housing\n- "Organic": Premium ($7-10/dozen), certified organic feed, no antibiotics\n- "Heritage breed": Niche premium ($8-15/dozen), rare breeds, unique colors\n- "Local/fresh": Freshness advantage (<48 hours from hen to customer)\n- "No antibiotics ever": Growing consumer demand\n\nPricing Psychology:\n- Price per dozen is standard (avoid per-egg pricing)\n- Round numbers ($6, not $5.99) for farm sales\n- Offer variety packs (mixed colors) at premium\n- Volume discounts for 5+ dozen orders\n- Seasonal pricing: Prices 10-20% higher in winter (lower supply)\n\nPackaging & Labeling:\n- Cartons: 6, 12, or 18 count, clean, food-grade\n- Required labels: Farm name, address, pack date, size, weight\n- Optional: Breed, feeding method, certifications, farm story\n- Design: Simple, professional, reflects your brand identity\n- Cost: $0.15-0.30 per dozen for basic cartons`,
        },
        {
          type: "note",
          tone: "info",
          text: "The single best marketing strategy for eggs is a satisfied regular customer. One customer who buys 5 dozen per week for a year generates $1,200+ in revenue. Focus on consistency, quality, and personal relationships over volume. Happy customers become your best salespeople through word of mouth.",
        },
        {
          type: "code",
          text: `POULTRY BUSINESS FINANCIAL MODELS
==================================

Model 1: Backyard (12 hens)
  Startup cost:              $800-1,500
  Annual feed cost:          $400-600
  Annual operating cost:     $600-1,000
  Annual eggs produced:      2,880 (12 × 240)
  Revenue ($5/doz):          $1,200
  ─────────────────────────────────────
  Net Annual Profit:         $200-600

Model 2: Small Farm (100 hens)
  Startup cost:              $8,000-15,000
  Annual feed cost:          $3,500-4,500
  Annual operating cost:     $6,000-10,000
  Annual eggs produced:      24,000
  Revenue ($6/doz):          $12,000
  ─────────────────────────────────────
  Net Annual Profit:         $2,000-6,000

Model 3: Pasture-Raised (500 hens)
  Startup cost:              $30,000-60,000
  Annual feed cost:          $18,000-22,000
  Annual operating cost:     $30,000-45,000
  Annual eggs produced:      130,000
  Revenue ($8/doz):          $86,700
  ─────────────────────────────────────
  Net Annual Profit:         $10,000-40,000

Pricing by Channel:
  Farm stand:        $4-8/dozen  (no middleman)
  Farmers market:    $5-12/dozen (booth fee $25-100)
  Restaurant:        $4-6/dozen  (steady volume)
  CSA:               $4-7/dozen  (weekly subscriptions)
  Grocery wholesale: $2-3/dozen  (high volume, low margin)

Annual Revenue Scenarios (100 hens, 24,000 eggs):
  Scenario A (all wholesale): 2,000 doz × $2.50 = $5,000
  Scenario B (farm stand):    2,000 doz × $6.00 = $12,000
  Scenario C (restaurants):   2,000 doz × $5.00 = $10,000
  Scenario D (premium retail): 2,000 doz × $8.00 = $16,000

  Marketing channel choice = 3× revenue difference!`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Texas A&M AgriLife - Backyard Chicken Flocks for Beginners",
              url: "https://agrilifetoday.tamu.edu/2020/04/01/backyard-chicken-flocks-for-beginners/",
              note: "Growing trend across rural, suburban and urban settings.",
            },
            {
              label: "UF/IFAS AN239 - Raising Backyard Chickens for Eggs",
              url: "https://ask.ifas.ufl.edu/publication/AN239",
              note: "200-240 eggs per hen per year with breed and age considerations.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which egg marketing label commands the highest consumer price?",
              options: ["Organic", "Free-range", "Cage-free", "Pasture-raised"],
              answerIndex: 3,
            },
            {
              question: "What is the typical break-even period for a small-scale egg business (50-200 hens)?",
              options: ["12-24 months", "3-5 years", "1-2 months", "6-12 months"],
              answerIndex: 0,
            },
            {
              question: "Why is restaurant sales considered a valuable marketing channel for small egg producers?",
              options: [
                "Restaurants pay the highest prices",
                "They provide consistent volume orders and build your reputation",
                "Restaurants don't require labeling",
                "Delivery is always free",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the approximate cost difference between wholesale and premium retail pricing per dozen?",
              options: [
                "$0.50 difference",
                "$1.00 difference",
                "$3-5 per dozen difference (2-3× more at retail)",
                "Same price regardless of channel",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
