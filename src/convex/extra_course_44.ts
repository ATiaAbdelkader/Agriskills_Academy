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

export const extraCourse44: ExtraCourse = {
  title: "Aquaponics Systems",
  description: "Master the art of combining aquaculture and hydroponics in a symbiotic closed-loop system. Learn to design, build, and operate aquaponics setups that produce fish and vegetables simultaneously with 90% less water than traditional farming.",
  category: "Innovative Farming",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 2600,
  order: 44,
  instructor: "Prof. Carlos Mendez",
  instructorTitle: "Academy Instructor",
  tags: ["aquaponics", "hydroponics", "closed-loop", "sustainable", "food production"],
  modules: [
    {
      title: "Aquaponics Fundamentals",
      content: [
        {
          type: "paragraph",
          text: "What is Aquaponics?\nAquaponics is a food production system that combines aquaculture (raising fish) with hydroponics (growing plants without soil) in a symbiotic closed-loop environment.\n\nThe Core Cycle:\n1. Fish produce waste (ammonia-rich excrement)\n2. Beneficial bacteria (Nitrosomonas) convert ammonia → nitrite\n3. Second bacteria (Nitrobacter) convert nitrite → nitrate\n4. Plants absorb nitrate as fertilizer\n5. Clean water returns to the fish tank\n\nThis natural nitrogen cycle eliminates the need for chemical fertilizers for plants and water filtration for fish. The system uses 90% less water than traditional farming because water is recycled continuously.\n\nKey Benefits:\n- Dual output: Fish AND vegetables from one system\n- 90% water savings vs traditional agriculture\n- No soil needed (urban-friendly)\n- No chemical fertilizers\n- Year-round production\n- Organic by design\n- Can be set up anywhere: rooftops, basements, warehouses, backyards",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        {
          type: "paragraph",
          text: "Types of Aquaponics Systems\n1. Media-Filled Bed (Beginner)\n- Grow beds filled with clay pebbles or gravel\n- Plants grow directly in the media\n- Simple, proven, low cost\n- Best for: Herbs, leafy greens, tomatoes\n\n2. Nutrient Film Technique (NFT)\n- Thin film of water flows through channels\n- Plants sit in net pots with roots in the water\n- Efficient, lightweight\n- Best for: Lettuce, herbs, strawberries\n\n3. Deep Water Culture (DWC)\n- Plants float on rafts over deep water (20-30cm)\n- Roots suspended in nutrient-rich water\n- High density, commercial scale\n- Best for: Lettuce, basil, water spinach\n\n4. Vertical Tower Systems\n- Stackable towers maximize space\n- Water trickles down through towers\n- Ideal for urban/indoor setups\n- Best for: Herbs, leafy greens\n\nSystem Size Options:\n- Home hobby: 100-500 liters (1-4 m²)\n- Small commercial: 2,000-10,000 liters (10-50 m²)\n- Commercial: 10,000-100,000+ liters (100-1,000+ m²)",
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What converts ammonia to nitrite in aquaponics?", options: ["Nitrobacter bacteria", "Nitrosomonas bacteria", "Plants", "Fish"], answerIndex: 1 },
          { question: "How much water does aquaponics use vs traditional farming?", options: ["50% less", "70% less", "90% less", "Same amount"], answerIndex: 2 },
          { question: "What is the optimal pH range for aquaponics?", options: ["5.0-5.5", "6.8-7.2", "8.0-9.0", "4.0-5.0"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "System Design & Construction",
      content: [
        {
          type: "paragraph",
          text: "Designing Your System\nStep 1: Choose Fish Species\n- Tilapia: Most popular, hardy, fast-growing\n- Trout: Cold water systems\n- Catfish: Hardy, tolerant of poor water quality\n- Ornamental fish: Koi, goldfish (for hobby systems)\n\nStep 2: Choose Plants\n- Beginner: Lettuce, herbs (basil, mint, cilantro)\n- Intermediate: Tomatoes, peppers, cucumbers\n- Advanced: Strawberries, beans, root vegetables\n\nStep 3: Size the System\n- Fish tank: 1,000 liters supports 50-80 fish (500g each)\n- Grow bed: 1:1 ratio with fish tank (media-filled)\n- Water volume: Total system volume = fish tank + grow beds\n- Pump capacity: Circulate full volume every 1-2 hours\n\nStep 4: Materials\n- Fish tank: IBC tanks (1,000L), ponds, or custom tanks\n- Grow beds: 30cm deep, food-safe plastic\n- Media: Expanded clay pebbles (LECA), gravel, or lava rock\n- Plumbing: PVC pipe, bulkhead fittings, valves\n- Pump: Submersible or external, sized to flow rate\n- Aeration: Air pump + air stones\n\nEstimated Costs:\n- Home system (1,000L): $500-1,500\n- Small commercial (10,000L): $5,000-15,000\n- Commercial (50,000L+): $25,000-100,000+",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        {
          type: "paragraph",
          text: "Building a Media-Filled Bed System\nMaterials List:\n1. 1x IBC tank (1,000L) — cut in half: top = grow bed, bottom = fish tank\n2. 1x submersible pump (1,000-2,000 L/hour)\n3. 1x air pump + 2 air stones\n4. PVC pipe and fittings for plumbing\n5. 200L expanded clay pebbles\n6. Bulkhead fitting for grow bed drain\n7. Bell siphon or timer for flood-and-drain\n\nConstruction Steps:\n1. Cut IBC tank: Bottom half = fish tank, top half (inverted) = grow bed\n2. Drill hole in grow bed bottom for bulkhead fitting\n3. Install bell siphon for automatic flood-and-drain\n4. Connect pump from fish tank to grow bed top\n5. Grow bed drains back to fish tank via bell siphon\n6. Add air pump to fish tank for oxygenation\n7. Fill grow bed with clay pebbles\n8. Fill fish tank with dechlorinated water\n9. Run system for 1 week (cycling) before adding fish\n10. Add fish, then plants after 2-3 weeks",
        },
        { type: "video", caption: "Watch: Building a DIY IBC aquaponics system from scratch — step-by-step construction guide.", url: "https://www.youtube.com/watch?v=M_MhuY588pA" },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the recommended ratio of fish tank to grow bed?", options: ["1:2", "1:1", "2:1", "1:3"], answerIndex: 1 },
          { question: "What is the cheapest common fish tank for DIY aquaponics?", options: ["Glass aquarium", "IBC tank", "Concrete pond", "Swimming pool"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Water Chemistry & Biology",
      content: [
        {
          type: "paragraph",
          text: "The Nitrogen Cycle in Detail\nAmmonia (NH3/NH4+): Produced by fish excretion and decomposition\n- Source: Fish gills (primary), uneaten food, dead matter\n- Toxic above 0.02 mg/L (unionized NH3)\n- pH dependent: more toxic at higher pH\n\nNitrite (NO2-): Intermediate product\n- Produced by Nitrosomonas bacteria\n- Toxic above 1 mg/L\n- Causes 'brown blood disease' (methemoglobinemia)\n\nNitrate (NO3-): End product, plant food\n- Produced by Nitrobacter bacteria\n- Non-toxic up to 200 mg/L\n- Absorbed by plants as fertilizer\n- Target: 5-30 mg/L (plants' sweet spot)\n\npH Management:\n- Optimal: 6.8-7.2 (balance between fish and plant needs)\n- Fish prefer: 7.0-8.0\n- Plants prefer: 5.5-6.5\n- Bacteria prefer: 7.0-8.0\n- Compromise: 6.8-7.2 works for all three\n\nOther Parameters:\n- Dissolved Oxygen: >5 mg/L\n- Temperature: 22-28°C (tilapia optimal)\n- Carbonate Hardness (KH): 50-150 ppm (buffer)\n- Electrical Conductivity: <2,000 µS/cm",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        {
          type: "paragraph",
          text: "Daily Management Routine\nMorning:\n1. Check water temperature\n2. Observe fish behavior (swimming, eating)\n3. Test ammonia and DO (first few weeks)\n4. Feed fish (observe appetite)\n5. Check water levels, top up if needed\n6. Inspect plants for pests/disease\n7. Check pump and aeration system\n\nEvening:\n1. Second fish feeding\n2. Observe fish behavior\n3. Check for dead fish or plant leaves\n\nWeekly:\n1. Full water test (pH, ammonia, nitrite, nitrate, KH)\n2. Trim plant roots if blocking pipes\n3. Clean pump intake filter\n4. Check for algae growth\n5. Harvest mature plants\n\nMonthly:\n1. Deep clean pump intake\n2. Check plumbing for leaks\n3. Test water from source\n4. Stock assessment (count/estimate fish weight)\n5. Adjust feeding rate based on growth",
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What does nitrate serve as in aquaponics?", options: ["Fish food", "Plant fertilizer", "Bacteria food", "Pesticide"], answerIndex: 1 },
          { question: "At what pH does ammonia become most toxic?", options: ["Below 6.0", "7.0", "Above 8.0", "pH does not affect ammonia toxicity"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Fish & Plant Management",
      content: [
        {
          type: "paragraph",
          text: "Fish Management\nStocking Density Guidelines:\n- Conservative: 1kg fish per 20 liters (low maintenance)\n- Moderate: 1kg per 10 liters (standard)\n- Intensive: 1kg per 5 liters (requires strong aeration)\n\nFeeding:\n- 1-2% of body weight per day (2-3 meals)\n- FCR target: 1.4-1.8\n- High-quality aquaculture feed (32-35% protein)\n- Don't overfeed — uneaten food degrades water quality\n\nFish Health Signs:\n✓ Active swimming, good appetite\n✓ Bright colors, no lesions\n✓ Normal gill movement\n✗ Gasping at surface (low DO)\n✗ White spots (Ich disease)\n✗ Fin erosion (bacterial infection)\n✗ Lethargy, loss of appetite\n\nGrowth Expectations:\n- Tilapia: 1-2g/day at optimal conditions\n- Reach 500g in 6-8 months\n- Harvest at 300-500g for home systems\n- Harvest at 500-800g for commercial",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        {
          type: "paragraph",
          text: "Plant Management\nPlanting:\n- Start seedlings in rockwool or net pots\n- Transplant to grow bed when 2-3 true leaves appear\n- Space: 15-20cm for leafy greens, 30-40cm for fruiting plants\n\nBest Plants for Aquaponics:\nLeafy Greens (Easy):\n- Lettuce, spinach, kale, bok choy, watercress\n- Grow time: 30-45 days\n- Nutrient demand: Low\n\nHerbs (Easy):\n- Basil, cilantro, mint, parsley, chives\n- Grow time: 21-30 days\n- Nutrient demand: Low-Medium\n\nFruiting Plants (Intermediate):\n- Tomatoes, peppers, cucumbers, eggplant\n- Grow time: 60-90 days\n- Nutrient demand: High (need more fish)\n\nStrawberries (Advanced):\n- Year-round production possible\n- Nutrient demand: Medium\n- Need good light and temperature\n\nPlant Care:\n- Monitor for pests (aphids, whiteflies)\n- Use organic pest control (neem oil, ladybugs)\n- Prune for airflow and light penetration\n- Harvest regularly to promote growth\n- Remove dead leaves to prevent disease",
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the target stocking density for moderate aquaponics?", options: ["1kg per 5 liters", "1kg per 10 liters", "1kg per 50 liters", "1kg per 100 liters"], answerIndex: 1 },
          { question: "Which plants are EASIEST for aquaponics beginners?", options: ["Tomatoes and peppers", "Lettuce and herbs", "Carrots and potatoes", "Corn and wheat"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Common Problems & Troubleshooting",
      content: [
        {
          type: "paragraph",
          text: "System Cycling Issues\nProblem: Ammonia spike after starting\nCause: Insufficient bacteria colony\nSolution: Dose with ammonia source (fish food, pure ammonia) to grow bacteria before adding fish. Test daily until ammonia → nitrite → nitrate conversion is established.\n\nProblem: pH crashing (dropping below 6.0)\nCause: Nitrification produces acid, consuming KH\nSolution: Add crushed coral or oyster shells to grow bed. Use potassium hydroxide or calcium hydroxide to raise pH.\n\nProblem: High ammonia despite cycling\nCause: Overfeeding, dead fish, filter clogging\nSolution: Reduce feeding, remove dead matter, clean filters, partial water change.\n\nProblem: Algae bloom (green water)\nCause: Excess light + nutrients in fish tank\nSolution: Cover fish tank to block light. Add floating plants. Accept some algae — it's natural.\n\nProblem: Plant nutrient deficiency\nCause: Insufficient fish waste for plant needs\nSolution: Add more fish, increase feeding, supplement with seaweed extract or chelated iron.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        {
          type: "paragraph",
          text: "Pest & Disease Management\nPlant Pests:\n1. Aphids: Spray with diluted neem oil or introduce ladybugs\n2. Whiteflies: Yellow sticky traps, neem oil\n3. Caterpillars: Hand-pick, BT (Bacillus thuringiensis) spray\n4. Fungus gnats: Reduce moisture on surface, BT dunks\n5. Spider mites: Increase humidity, neem oil\n\nFish Diseases:\n1. Ich (white spot): Raise temperature to 30°C, salt at 3 ppt\n2. Fin rot: Improve water quality, antibiotic bath\n3. Dropsy: Remove affected fish, reduce stocking\n4. Parasites: Praziquantel treatment\n\nPrevention > Treatment:\n- Quarantine new plants (dip in dilute hydrogen peroxide)\n- Don't use soil-based plants in aquaponics\n- Remove dead plant material promptly\n- Maintain stable water parameters\n- Don't overstock fish\n- Monitor daily",
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What causes pH to crash in aquaponics?", options: ["Too many plants", "Nitrification produces acid, consuming KH", "Too much light", "Fish eating too much"], answerIndex: 1 },
          { question: "How do you treat Ich (white spot disease)?", options: ["Remove all fish", "Raise temperature to 30°C and add salt at 3 ppt", "Add more plants", "Stop feeding"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Commercial Aquaponics & Business",
      content: [
        {
          type: "paragraph",
          text: "Scaling to Commercial Production\nCommercial aquaponics combines high-density fish production with intensive plant growing.\n\nSystem Design for Commercial:\n- Fish tanks: 10,000-50,000 liters each\n- Grow beds: DWC (raft) or NFT for maximum plant density\n- Greenhouse: Temperature control, extend growing season\n- RAS components: Drum filters, biofilters, UV sterilizers\n\nProduction Targets:\n- Fish: 20-40 kg/m³ (tilapia)\n- Leafy greens: 100-200 heads/m²/year\n- Herbs: 5-10 kg/m²/year\n- Revenue: $100-300/m²/year\n\nStartup Costs:\n- Small commercial (500m²): $30,000-80,000\n- Medium commercial (2,000m²): $100,000-300,000\n- Large commercial (5,000m²+): $500,000-2,000,000\n\nRevenue Model:\n- Fish sales: 40% of revenue\n- Vegetable sales: 50% of revenue\n- Educational tours: 10% of revenue",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Troubleshooting and tips.",
        },
        {
          type: "paragraph",
          text: "Marketing & Sales\nDirect-to-Consumer:\n- Farmers markets: Premium prices, direct relationship\n- CSA (Community Supported Agriculture) boxes: Weekly subscriptions\n- Online ordering with local delivery\n\nB2B:\n- Restaurants: Fresh, local, pesticide-free = premium pricing\n- Hotels and resorts: Consistent supply contracts\n- Grocery stores: Branded, packaged greens\n- Schools and hospitals: Bulk supply\n\nValue Proposition:\n- 100% pesticide-free (aquaponics = organic by design)\n- Ultra-local (grew it in your neighborhood)\n- Year-round supply (greenhouse systems)\n- Traceable origin (know your farmer)\n- Sustainable (90% water savings)\n\nCertifications:\n- Organic: Some regions certify aquaponics as organic\n- GAP (Good Agricultural Practices)\n- Food safety certifications\n- Sustainability certifications",
        },
        { type: "note", tone: "info", text: "Business Planning: Use farmOS (farmOS.org) — a free, open-source farm management platform — to track production, costs, and revenue for your aquaponics business plan." },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What percentage of revenue comes from vegetables in commercial aquaponics?", options: ["10%", "30%", "50%", "80%"], answerIndex: 2 },
          { question: "What is the key value proposition for restaurants?", options: ["Cheapest produce", "100% pesticide-free, ultra-local, year-round supply", "Exotic species", "Organic certification"], answerIndex: 1 }
        ] },
      ],
    },
  ],
};

