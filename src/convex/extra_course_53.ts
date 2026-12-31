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

export const extraCourse53: ExtraCourse = {
  title: "Rabbit Farming (Cuniculture)",
  description: "Master efficient rabbit meat and fiber production. Learn housing, breeding, feeding, health management, and how to build a profitable rabbitry from backyard to commercial scale.",
  category: "Livestock & Aquaculture",
  duration: "6 weeks",
  difficulty: "Beginner",
  priceCents: 0,
  durationMinutes: 39,
  order: 53,
  instructor: "Dr. Pierre Dubois",
  instructorTitle: "Academy Instructor",
  tags: ["rabbits", "cuniculture", "meat", "fiber", "breeding"],
  modules: [
    {
      title: "Introduction to Rabbit Farming",
      objectives: [
        "Remember — describe rabbit production systems and their outputs.",
        "Understand — explain why rabbits are efficient converters of feed.",
        "Apply — assess the fit of rabbit farming to a farm and market.",
        "Evaluate — judge the claims made about rabbit farming profitability.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Why Farm Rabbits?\nRabbit farming (cuniculture) is one of the most feed-efficient, space-efficient, and climate-adaptable livestock operations in the world. With the best feed conversion ratio of any domesticated animal, rabbits convert 4 lbs of feed into 1 lb of meat — outperforming cattle (8:1), pigs (5:1), and even chickens (3.5:1).\n\nProduction Efficiency:\n- Feed conversion ratio (FCR): 4:1 (best of any livestock)\n- Maturity: 5-6 months to market weight\n- Gestation: 31 days (shortest of any domesticated mammal)\n- Litter size: 8-12 kits per litter\n- Litters per year: 4-5 per doe (with rest periods)\n- Buck-to-doe ratio: 1:10 (one buck serves 10 does)\n- Annual yield per doe: 30-50 meat rabbits\n- Space per rabbit: 0.3-0.5m² (can raise 100 rabbits in 30m²)\n\nMeat Profile:\n- Protein: 21-25% (higher than chicken, beef, or pork)\n- Fat: 3-8% (lower than any red meat)\n- Cholesterol: Lower than chicken, beef, or pork\n- Minerals: High in calcium, phosphorus, and B12\n- Digestibility: 85%+ (highest of any meat)\n\nRabbit Products:\n1. Meat: Premium lean protein ($8-15/kg fresh, $20-35/kg organic)\n2. Fur/pelts: Hypoallergenic, warm, durable ($10-50/pelt)\n3. Angora wool: Ultra-fine fiber ($30-60/kg)\n4. Breeding stock: $20-300/rabbit (quality dependent)\n5. Manure: Premium organic fertilizer, NPK 2.4-1.4-0.6 ($5-10/bag)\n6. Manure tea: Liquid fertilizer extract for foliar feeding\n\nGlobal Market:\n- Global production: 1.2 million tons/year\n- Leading producers: China (400K tons), Egypt, Spain, France, Italy\n- EU consumption: 200,000+ tons/year (France alone: 20,000 tons)\n- US demand: Growing 10-15% annually (farm-to-table movement)\n- Premium: Organic/free-range rabbits command 40-80% price premium\n\nRecommended Beginner Breeds:\n- New Zealand White: 4-5 kg, all white, fast growing, most popular worldwide\n- California White: 3.5-4.5 kg, white with dark points, excellent meat quality\n- Champagne d'Argent: 4-5 kg, silver-grey, hardy, good mothering\n- Rex: 3.5-4.5 kg, velvety fur (unique texture), dual-purpose\n- Silver Fox: 4-5 kg, silver fur, excellent temperament, heritage breed",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mu7mlOOYkr0",
          caption: "Everything you need to know about rabbit farming.",
          summary: "A guide to rabbit farming. It covers the basics of raising rabbits and what you need to know to start.",
        },
        {
          type: "paragraph",
          text: "Getting Started — Site Selection & Setup\nEssential Equipment:\n1. Wire cages: 0.9m × 0.6m × 0.5m (14-16 gauge wire, 1.9cm openings)\n2. Solid resting board or mat: Prevents sore hocks on wire floor\n3. Water system: Nipple drinkers ($1-2 each) or ceramic crocks (tip-resistant)\n4. Feeders: Wall-mounted to prevent waste ($3-10 each)\n5. Hay rack: Wire or PVC, mounted outside cage ($5-15)\n6. Nesting boxes: 30cm × 30cm × 25cm for does with kits ($5-10 each)\n7. Scale: For weighing rabbits and monitoring growth ($20-50)\n8. Record book: Breeding dates, litter sizes, weights\n\nScale Reference:\n- Starter (1 buck + 3 does): 5-10m² — $300-800 setup\n- Small farm (1 buck + 10 does): 15-25m² — $1,500-4,000 setup\n- Medium farm (5 bucks + 50 does): 80-150m² — $8,000-25,000 setup\n- Commercial (20+ bucks + 200+ does): 300m²+ — $30,000-100,000 setup\n\nSite Selection:\n- Location: Well-drained, level ground away from flood zones\n- Shelter: Protection from rain, wind, sun, and predators\n- Ventilation: Fresh air flow without direct drafts on cages\n- Access: Easy daily access for feeding, watering, and cleaning\n- Water source: Clean, reliable water supply within hose distance\n- Waste management: Plan for manure collection and composting\n\nClimate Considerations:\n- Heat sensitivity: Rabbits die above 30°C — shade/misting critical\n- Cold tolerance: Handle cold well with shelter and deep bedding\n- Optimal range: 15-25°C (59-77°F)\n- Humidity: 50-70% (avoid damp conditions — respiratory disease risk)\n- Summer management: Frozen water bottles, shade cloth, misting fans\n- Winter management: Wind breaks, deep bedding, check water isn't frozen",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NCAT - Small-Scale Sustainable Rabbit Production",
              url: "https://www.ncat.org/publication/small-scale-sustainable-rabbit-production/",
              note: "Complete intro to meat-rabbit production and sustainable management.",
            },
            {
              label: "UMass - Rabbit Housing",
              url: "https://www.umass.edu/agriculture-food-environment/crops-dairy-livestock-equine/fact-sheets/rabbit-housing",
              note: "Cage, hutch and building options: make plans before you buy.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the feed conversion ratio (FCR) for rabbits compared to other livestock?", options: ["2:1 (worse than chickens)", "4:1 (best of any livestock)", "8:1 (same as cattle)", "12:1 (worst of all livestock)"], answerIndex: 1 },
          { question: "Why are rabbits particularly sensitive to heat?", options: ["They have thick fur and few sweat glands, making thermoregulation difficult above 30°C", "They eat more in hot weather", "Heat makes them aggressive", "Heat causes immediate death at any temperature"], answerIndex: 0 },
          { question: "What is the typical gestation period for a domestic rabbit?", options: ["90 days", "60 days", "31 days", "21 days"], answerIndex: 2 },
          { question: "What is the recommended buck-to-doe ratio for a small rabbitry?", options: ["1:5", "1:10", "1:20", "1:2"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Housing & Equipment",
      objectives: [
        "Remember — list the housing types: cages, hutches, and colony systems.",
        "Understand — explain how ventilation, space, and hygiene interact.",
        "Apply — set up housing with correct space per rabbit class.",
        "Analyze — diagnose health and behaviour problems from housing faults.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Cage Design Systems — Detailed Comparison\n\n1. Wire Cages (Commercial Standard, 80% of Operations)\n   - Dimensions: 0.9m × 0.6m × 0.5m (fits 2-3 growing rabbits or 1 doe + litter)\n   - Wire mesh: 14-16 gauge galvanized, 1.9cm × 1.9cm floor openings\n   - Floor: Wire mesh with solid resting board (25cm × 50cm) for comfort\n   - Waste: Falls through wire floor into collection tray below\n   - Cost: $15-30 per cage unit\n   - Advantages: Easy to clean, good ventilation, disease monitoring\n   - Disadvantage: Wire floors cause sore hocks without resting boards\n\n2. Hutch Systems (Backyard / Small-Scale)\n   - Wooden frame with wire mesh panels\n   - Dimensions: 1.2m × 0.6m × 0.6m per compartment\n   - Solid floor with deep bedding (straw, wood shavings)\n   - More shelter from weather, better for cold climates\n   - Cost: $30-80 per hutch\n   - Advantages: More natural, better insulation, animals happier\n   - Disadvantages: Harder to clean, disease monitoring more difficult\n\n3. Colony / Pen Systems (Alternative, Limited Use)\n   - Multiple rabbits in shared enclosed space\n   - More natural social behavior observed\n   - Harder to control breeding (mixed-sex colonies)\n   - Disease spreads rapidly in colonies\n   - Only suitable for: Non-breeding meat production, pet housing\n   - Not recommended for commercial breeding operations\n\nNesting Box Design (Critical for Kit Survival):\n- Dimensions: 30cm × 30cm × 25cm (internal)\n- Material: 12mm plywood or 16-gauge wire with wooden frame\n- Entry hole: 10-12cm diameter (prevents kits from falling out)\n- Bedding: 5-8cm clean straw or hay (replace after kindling)\n- Placement: Inside doe's cage, provided 5-7 days before due date\n- Cleaning: Remove old bedding, sanitize, replace between litters\n- Cost: $5-10 each (DIY from plywood)\n\nWater Systems Comparison:\n- Nipple drinkers: Preferred for commercial ($1-2/each, attach to cage)\n  - Pros: Clean water, no spillage, low labor\n  - Cons: Can freeze in winter, requires pressure system\n- Ceramic crocks: Traditional ($2-5/each)\n  - Pros: Easy to monitor water intake, no training needed\n  - Cons: Tips easily, contamination from droppings, daily cleaning\n- Gravity bottles: Common for small-scale ($3-8/each)\n  - Pros: Clean, easy to install\n  - Cons: Can leak, limited volume, freezing risk\n\nFeeders:\n- Wall-mounted hoppers: $3-10 each, prevent waste\n- Trough feeders: $2-5, but rabbits soil feed easily\n- Hay racks: Wire or PVC, mounted outside cage — keeps hay clean\n- Tip-proof designs essential (rabbits are notorious for tipping bowls)",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=4loybrmTB04",
          caption: "Best rabbit cage design for a 15-room rabbit farm.",
          summary: "A video on rabbit cage design for a 15-room rabbit farm. It shows a cage layout that can house and manage rabbits.",
        },
        {
          type: "paragraph",
          text: "Facility Layout & Management\n\nOutdoor Rabbitry Layout:\n- Raised cages on posts (60cm off ground) for predator protection\n- Orient: Long axis east-west for shade management\n- Shade: 50-70% shade cloth over cages in summer\n- Drainage: Slight slope away from cages (prevents flooding)\n- Predator protection: Hardware cloth (not chicken wire — raccoons tear through)\n- Access: Central aisle 1.2m wide for wheelbarrow access\n\nIndoor Rabbitry Layout:\n- Room temperature: 15-25°C (59-77°F) year-round\n- Ventilation: Fresh air exchange without drafts on cages\n  - Target: 15-20 air changes per hour in commercial facilities\n  - Fan placement: Wall-mounted exhaust, not blowing on rabbits\n- Lighting: 8-12 hours light (natural or LED), dark period for rest\n- Humidity: 50-70% (use dehumidifier in damp climates)\n- Odor: Well-ventilated rabbitries have minimal odor\n\nCommercial Facility Components:\n- Cage rows: 2-3 tiers high, central aisle 1.5m wide\n- Manure collection: Belts or trays under each row, emptied weekly\n- Feed storage: Dry, rodent-proof room with 2-4 week supply\n- Feed preparation area: Scale, mixing equipment\n- Processing area: Clean room with stainless surfaces, drainage\n- Freezer storage: -18°C, capacity for 2-4 weeks production\n- Record keeping area: Desk, computer, filing system\n\nSpace Requirements Per Rabbit:\n- Growing kits (weaned-12 weeks): 0.1m² per rabbit\n- Breeding does: 0.5m² + nesting box (0.1m²)\n- Bucks: 0.3m² per rabbit\n- Meat rabbits (finishing): 0.2m² per rabbit\n- Total for 100 meat rabbits: 20-30m² cage space + aisles = 40-60m² facility\n\nClimate Management:\n- Hot weather: Frozen water bottles in cage, misting system, shade cloth, fans\n- Cold weather: Wind breaks, deep bedding in hutches, check water isn't frozen\n- Humidity control: Ventilation is primary tool, avoid wet bedding\n- Temperature monitoring: Thermometer at rabbit level (not room level)\n- Action threshold: Move to climate-controlled space above 30°C or below 5°C",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMass - Rabbit Housing (detail)",
              url: "https://www.umass.edu/agriculture-food-environment/crops-dairy-livestock-equine/fact-sheets/rabbit-housing",
              note: "Draft-free ventilation, space requirements and predator protection.",
            },
            {
              label: "NCAT - Small-Scale Rabbit Production (housing section)",
              url: "https://www.ncat.org/publication/small-scale-sustainable-rabbit-production/",
              note: "Colony vs cage systems and equipment needs.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why is hardware cloth preferred over chicken wire for rabbit housing?", options: ["Rabbits prefer the taste of hardware cloth", "It is cheaper", "Hardware cloth is stronger and prevents raccoons and predators from tearing through", "It looks better"], answerIndex: 2 },
          { question: "What is the purpose of a solid resting board in wire-bottom cages?", options: ["To keep rabbits warm", "To make cages heavier", "To collect manure", "To prevent sore hocks (pododermatitis) from wire floor pressure"], answerIndex: 3 },
          { question: "How many air changes per hour are recommended for a commercial indoor rabbitry?", options: ["1-2 air changes", "5-8 air changes", "15-20 air changes", "50+ air changes"], answerIndex: 2 },
          { question: "How much cage space does a breeding doe need?", options: ["1.0m²", "0.5m² plus nesting box", "0.3m²", "0.1m²"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Breeding & Reproduction",
      objectives: [
        "Remember — describe rabbit reproduction and doe management.",
        "Understand — explain the breeding cycle from kindling to rebreeding.",
        "Apply — manage a breeding schedule with correct nest and kindling care.",
        "Analyze — troubleshoot low conception and kit mortality.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Breeding Management — Complete Protocol\n\nMating System:\n1. Always bring the doe TO the buck's cage (does are territorial — bucks in doe cages get attacked)\n2. Observe mating: 1-3 minutes for copulation (flip-mount and fall-off)\n3. Return doe to her own cage immediately after mating\n4. Record: Breeding date, buck ID, expected kindling date (breeding date + 31 days)\n5. Re-breed check: Place doe with buck again on day 14 — if she refuses, she is likely pregnant\n\nBreeding Schedule:\n- First breeding age: 5-6 months (at 80% of adult weight minimum)\n- Minimum breeding weight: 3.5 kg for medium breeds, 4.0 kg for large\n- Litters per year: 4-5 (with 2-3 month rest between kindlings)\n- Maximum lifetime litters: 15-20 per doe before retirement\n- Breeding life: 3-4 years per doe, 3-5 years per buck\n\nGestation & Kindling:\n- Gestation duration: 31 days (±1 day)\n- Nest building behavior: Day 28-30 (pulling fur, arranging hay)\n- Provide nesting box: Day 24 (5-7 days before expected kindling)\n- Kindling: Usually occurs at night or early morning\n- Litter size: 8-12 kits average (first litters often smaller)\n- Birth weight: 35-50g per kit\n- Kit appearance: Blind, hairless, deaf at birth\n\nDoe Management During Pregnancy:\n- Increase feed: 25% more pellets in last week of pregnancy\n- Calcium supplement: Oyster shell available free-choice\n- Alfalfa hay: Preferred over Timothy during pregnancy and nursing\n- Avoid handling: Do not disturb pregnant does unnecessarily\n- Nest check: Day 1 post-kindling — count kits, remove dead, ensure nursing\n- Milk check: Day 10 — gently palpate mammary glands (should be full)\n- Weaning: Day 5-6 (early weaning) or Day 8 (conventional weaning)\n\nBuck Management:\n- Ratio: 1 buck per 10 does (one mating per buck every 2-3 days)\n- Condition: Maintain lean body — obesity reduces fertility dramatically\n- Rest: 1 week rest between breeding rotations\n- Rotation: 3-4 bucks in rotation prevents inbreeding\n- Fertility check: Test breed with known fertile doe if unsure\n- Max breedings per week: 3-4 (exhaustion reduces sperm quality)\n\nInduced Ovulation:\n- Rabbits are induced ovulators (ovulate 10-12 hours after mating)\n- Can be bred at any time in their cycle\n- Pseudo-pregnancy possible: Mating without conception, 18-day hormonal period\n- False pregnancy symptoms: Nest building, fur pulling, milk production\n- Solution: Re-breed on day 18 after false pregnancy\n\nRecord Keeping (Essential):\n- Breeding date, buck/doe ID, expected kindling date\n- Actual kindling date, litter size (born alive, weaned)\n- Weaning weights at 4 weeks and 8 weeks\n- Health events, treatments given\n- Culling decisions and reasons",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=645hDHp8lKc",
          caption: "How to breed rabbits.",
          summary: "A step-by-step video on how to breed rabbits. It covers pairing, mating, and caring for pregnant does.",
        },
        {
          type: "paragraph",
          text: "Kit Rearing — Week by Week Guide\n\nDay 0 (Kindling):\n- Do NOT disturb doe for first 24 hours (stress can cause kit rejection)\n- Check kit count on Day 2 (remove dead kits to prevent disease)\n- Ensure nest is clean, dry, and well-bedded\n- Verify doe is nursing: Check bellies are round and full after nursing\n- Nest temperature target: 30-33°C (use heat lamp if ambient <20°C)\n- Kit mortality normal: 10-30% in first week (predominantly from cold or starvation)\n\nDay 3-7:\n- Kits growing rapidly, gaining 5-10g per day\n- Belly check daily: Full = nursing well, flat = may need foster nursing\n- If doe rejects kits: Can foster onto another doe (max 10-12 kits total)\n- Maintain nest cleanliness (spot-clean wet bedding)\n\nDay 10-14:\n- Eyes opening around Day 10\n- Kits becoming mobile, starting to explore nest\n- Begin nibbling hay and pellets from Day 12\n- Check for mastitis in doe (hard, hot mammary glands)\n- Fur growing rapidly\n\nDay 14-21:\n- Kits actively exploring cage, very mobile\n- Continue nursing but supplementing with hay and pellets\n- Provide unlimited timothy hay\n- Start offering small amounts of leafy greens from Day 18\n- Separate doe from kits' primary nesting area if aggressive\n\nDay 21-28 (Weaning Preparation):\n- Weaning begins: Separate doe from kits for increasing periods\n- Provide grower pellets (18-20% protein)\n- Monitor weight gain: Target 100-150g per week\n- Check for diarrhea (coccidiosis risk highest at weaning)\n\nDay 28-42 (Post-Weaning):\n- Complete weaning: Does fully separated from kits\n- Separate by sex immediately (prevent unwanted breeding — sexual maturity at 4-5 months)\n- Transfer to grower cages (0.2m² per rabbit)\n- Expected weights: 1-1.5 kg at 8 weeks, 2-2.5 kg at 12 weeks\n- Monitor for: GI stasis, respiratory issues, ear mites\n\nMortality Benchmarks:\n- Kit mortality (0-8 weeks): 10-30% (normal, improves with experience)\n- Growing mortality (8-12 weeks): 2-5%\n- Overall weaning to market: 90-95% survival\n- Causes of kit mortality: Cold exposure (40%), starvation (25%), crushing (15%), disease (10%)\n\nWeaning Strategies:\n- Early weaning (Day 5): Higher doe productivity, higher kit mortality risk\n- Conventional weaning (Day 8): Best balance of productivity and survival\n- Late weaning (Day 10+): Lower doe productivity, slightly better kit survival\n- Recommended for beginners: Day 8 conventional weaning",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USU - Basic Rabbit Selection and Breeding Considerations",
              url: "https://extension.usu.edu/small-acreage-livestock/research/basic-rabbit-selection-and-breeding-consideration",
              note: "Choosing bucks and does that will thrive and produce.",
            },
            {
              label: "MSU - Rabbit Tracks: Breeding Techniques and Management",
              url: "https://www.canr.msu.edu/resources/rabbit_tracks_breeding_techniques_and_management",
              note: "Always take the doe to the buck: territorial mating protocol.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why must the doe always be brought to the buck's cage for mating, not the reverse?", options: ["Does are territorial and will attack a buck placed in their cage", "Bucks refuse to mate in strange locations", "It doesn't matter which cage is used", "Bucks are too heavy to move"], answerIndex: 0 },
          { question: "What is the primary cause of kit mortality in the first week?", options: ["Predators", "Cold exposure and starvation", "Genetic defects", "Overfeeding"], answerIndex: 1 },
          { question: "When should the nesting box be provided to a pregnant doe?", options: ["After kits are born", "At breeding time", "Day 24 (5-7 days before expected kindling)", "On the day of kindling"], answerIndex: 2 },
          { question: "At what age do rabbits typically reach sexual maturity?", options: ["2-3 months", "4-5 months", "8-9 months", "12 months"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Feeding & Nutrition",
      objectives: [
        "Remember — list the nutrient needs of each rabbit class.",
        "Understand — explain the role of fibre in rabbit digestion.",
        "Apply — feed correct amounts of forage, pellets, and water.",
        "Analyze — diagnose digestive upsets and their feed causes.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Rabbit Nutritional Requirements\nRabbits are strict herbivores with a hindgut fermentation digestive system — similar to horses, requiring high-fiber diets for healthy gut function.\n\nFour Diet Components:\n\n1. Hay (Unlimited — 80% of Diet)\n   - Timothy hay: Best for adult maintenance (high fiber, low protein)\n   - Alfalfa hay: Best for growing kits, pregnant/nursing does (higher protein, calcium)\n   - Orchard grass: Alternative to timothy (softer, palatable)\n   - Meadow hay: Mixed grasses, acceptable quality\n   - Purpose: Dental wear (teeth grow 2-3mm per week), gut motility, fiber\n   - Quality: Green, fragrant, no mold, no dust\n   - Cost: $5-15/bale (40-50 lbs)\n\n2. Pellets (Measured — 15-20% of Diet)\n   - Adult maintenance: 1/4 cup per 2.7 kg body weight, 14-16% protein\n   - Growing kits: 1/4 cup per 2.7 kg, 18-20% protein\n   - Breeding does: Unlimited during nursing, 18% protein\n   - Quality: Uniform color, no dust, no visible ingredients (extruded pellets best)\n   - Storage: Cool, dry place, use within 3 months (vitamins degrade)\n   - Cost: $15-30 per 25 lb bag\n\n3. Fresh Vegetables (Daily — 5-10% of Diet)\n   - Safe greens: Romaine lettuce, kale, parsley, cilantro, basil\n   - Safe vegetables: Bell pepper, carrot tops, broccoli (small amounts)\n   - Introduction: One new vegetable at a time, watch for diarrhea\n   - Amount: 1-2 cups per 2.7 kg body weight per day\n   - Avoid: Iceberg lettuce (lactucarium causes diarrhea), potatoes, corn\n   - Wash thoroughly: Remove pesticide residue before feeding\n\n4. Treats (Limited — <5% of Diet)\n   - Safe fruits (small pieces): Apple, banana, strawberry, blueberry\n   - Limit: 1 tablespoon per day maximum\n   - Purpose: Training rewards, bonding, enrichment\n   - Avoid: Chocolate, avocado, rhubarb, onions, garlic, seeds\n\nSpecial Dietary Needs by Life Stage:\n\nGrowing Kits (weaning to 6 months):\n- Alfalfa hay (higher protein and calcium)\n- 18-20% protein pellets\n- Unlimited pellets until 6 months\n- No vegetables until 12 weeks minimum\n- Expected growth: 100-150g per week\n\nBreeding Does (pregnant/nursing):\n- Alfalfa hay preferred\n- Unlimited pellets during nursing (highest nutritional demand)\n- Extra calcium: Free-choice oyster shell (prevents milk fever)\n- Increase feed 25% in last week of pregnancy\n- Nursing peak: Day 18-21 post-kindling (3× normal intake)\n\nAdult Bucks:\n- Timothy hay (unlimited)\n- Measured pellets (1/4 cup per 2.7 kg)\n- Maintain lean body condition (obesity = reduced fertility)\n- If overweight: Reduce pellets, increase hay\n\nSenior Rabbits (5+ years):\n- Monitor weight monthly (both overweight and underweight concerning)\n- Dental checks quarterly (molar spurs common in seniors)\n- Adjust pellets downward if activity decreases\n- Continue unlimited hay\n- Soft vegetables preferred if dental issues present",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=75eWYPu6Iow",
          caption: "Feeding meat rabbits — an overview of rabbit feeds.",
          summary: "Part one of a series on feeding meat rabbits. It gives an overview of rabbit feeds and how to feed pellets.",
        },
        {
          type: "paragraph",
          text: "Feed Cost Analysis & Management\n\nFeed Conversion Economics:\n- FCR: 4 lbs feed = 1 lb live weight\n- Market weight: 2.5 kg live (1.3 kg dressed)\n- Feed consumed to market: 10 kg per rabbit\n- Feed cost: $0.80-1.20 per kg of feed = $8-12 per rabbit feed cost\n- Revenue: 1.3 kg × $15/kg = $19.50 per dressed rabbit\n- Feed cost ratio: 40-60% of revenue (competitive with other livestock)\n\nCost-Effective Feed Sources:\n- Homegrown hay: If you have land, hay production costs $0.10-0.20/bale\n- Bulk pellet purchases: 50-100 lb bags reduce per-unit cost 20-30%\n- Garden waste: Kale, carrot tops, beet greens (free nutritional supplements)\n- Moringa leaves: Exceptional nutritional value if climate allows growth\n- Comfrey: High-protein perennial, excellent rabbit forage\n\nSigns of Good Nutrition:\n- Bright, alert behavior and active eating\n- Smooth, well-formed droppings (round, dry, consistent size)\n- Healthy coat (glossy, no fur loss)\n- Steady weight gain in growing rabbits\n- Good litter size and kit survival in does\n- Consistent appetite (not picky eating)\n\nSigns of Nutritional Problems:\n- GI stasis (no droppings): Usually from low-fiber diet — increase hay immediately\n- Diarrhea: Often from too many greens, sugary treats, or sudden diet change\n- Obesity: Reduce pellets, increase hay, limit treats\n- Poor coat/fur loss: Possible protein deficiency or mite infestation\n- Small litters/poor kit survival: Check doe nutrition during pregnancy\n- Overgrown teeth: Insufficient hay (teeth need constant wear)\n\nFoods to Avoid (Toxic or Harmful):\n- Iceberg lettuce: Contains lactucarium (laxative, causes diarrhea)\n- Potatoes, potato tops: Toxic alkaloids\n- Corn: High starch, causes GI problems\n- Chocolate, caffeine: Toxic to rabbits\n- Avocado: High fat, potentially toxic\n- Rhubarb: Toxic oxalates\n- Onions, garlic: Blood cell damage\n- Apple seeds, cherry pits: Cyanide in seeds\n- Processed human food: Salt, sugar, preservatives",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU - Rabbit Tracks: Feeds and Feeding",
              url: "https://www.canr.msu.edu/resources/rabbit_tracks_feeds_and_feeding",
              note: "Pelleted feed nutrition, hay supplementation and water needs.",
            },
            {
              label: "Merck Vet Manual - Nutrition of Rabbits",
              url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/rabbits/nutrition-of-rabbits",
              note: "Vitamins A, D, E requirements and ad-lib hay guidelines.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why is unlimited hay the most important component of a rabbit's diet?", options: ["It is the cheapest feed option", "Rabbits prefer the taste of hay over pellets", "It provides the most protein", "It provides essential fiber for gut motility and wears down continuously growing teeth"], answerIndex: 3 },
          { question: "How much feed does it take to produce 1 pound of live rabbit meat?", options: ["12 lbs of feed", "8 lbs of feed", "4 lbs of feed", "2 lbs of feed"], answerIndex: 2 },
          { question: "Why should iceberg lettuce be avoided in a rabbit's diet?", options: ["It contains lactucarium which causes diarrhea", "Rabbits are allergic to it", "It has too much fiber", "It is too high in protein"], answerIndex: 0 },
          { question: "What is the primary dietary need difference between a growing kit and an adult rabbit?", options: ["Kits need more treats", "Kits need higher protein (18-20%) and alfalfa hay, while adults need 14-16% protein and timothy hay", "Kits need only vegetables", "There is no difference in dietary needs"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Health & Disease Management",
      objectives: [
        "Remember — list the main rabbit diseases and their signs.",
        "Understand — explain how biosecurity prevents herd outbreaks.",
        "Apply — run a health routine: inspection, vaccination, and quarantine.",
        "Evaluate — judge when to treat versus cull a sick animal.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Common Rabbit Diseases — Identification & Treatment\n\n1. Pasteurella multocida (Snuffles)\n   - Symptoms: White nasal discharge, sneezing, eye mucus, head tilt\n   - Transmission: Direct contact, airborne droplets\n   - Treatment: Enrofloxacin or trimethoprim-sulfa antibiotics (veterinary prescribed)\n   - Prevention: Good ventilation, low stress, quarantine new rabbits\n   - Note: Often carrier state — rabbits can harbor without symptoms\n\n2. Coccidiosis (Eimeria species)\n   - Symptoms: Diarrhea (sometimes bloody), weight loss, dehydration, rough coat\n   - Transmission: Ingestion of oocysts from contaminated feces\n   - Treatment: Toltrazuril (5 days) or sulfadimethoxine (5 days)\n   - Prevention: Clean dry cages, avoid wire floors for kits, separate by age\n   - High risk: Weaning period (3-8 weeks old)\n\n3. Myxomatosis (Viral)\n   - Symptoms: Swelling around eyes, ears, genitals; fever; blindness\n   - Transmission: Mosquitoes, fleas, direct contact\n   - Treatment: Supportive care only (often fatal, 50-90% mortality)\n   - Prevention: Vaccination (where available), mosquito control, quarantine\n   - Note: Endemic in Europe, rare in North America\n\n4. Rabbit Hemorrhagic Disease (RHDV2)\n   - Symptoms: Sudden death (often no symptoms), bleeding from nose\n   - Transmission: Direct contact, contaminated equipment, insects\n   - Treatment: None (near 100% mortality)\n   - Prevention: Vaccination (RHDV2 vaccine available in US since 2021)\n   - Note: Reportable disease in many jurisdictions\n\n5. Ear Mites (Psoroptes cuniculi)\n   - Symptoms: Head shaking, dark brown crusty debris in ears, scratching\n   - Treatment: Ivermectin drops (0.01-0.02 ml per ear, repeat in 10 days)\n   - Prevention: Regular cleaning, quarantine new rabbits, inspect ears weekly\n\n6. Sore Hocks (Pododermatitis)\n   - Symptoms: Redness, hair loss, open sores on bottom of hind feet\n   - Treatment: Soft resting surface, antiseptic, veterinary antibiotics if infected\n   - Prevention: Correct wire mesh size (1.9cm or smaller), solid resting boards\n\n7. GI Stasis (Gastrointestinal Hypomotility)\n   - Symptoms: No droppings, bloating, loss of appetite, lethargy\n   - Treatment: Fluids, simethicone, meloxicam (pain), syringe feeding Critical Care\n   - Prevention: Unlimited hay, exercise, low stress, avoid high-sugar diets\n   - Note: Most common emergency — can be fatal within 24 hours if untreated",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=YJp_1BLFmEk",
          caption: "Top five common rabbit diseases with prevention tips.",
          summary: "A video on five common rabbit diseases and how to prevent them. It covers signs to watch for and basic prevention.",
        },
        {
          type: "paragraph",
          text: "Preventive Health Care Program\n\nDaily Health Checks:\n- Observe behavior and appetite (any rabbit not eating = emergency)\n- Check droppings: Should be round, dry, consistent size and color\n- Monitor water intake (decreased drinking often first sign of illness)\n- Remove uneaten fresh food within 12 hours\n- Note any sneezing, nasal discharge, or eye discharge\n\nWeekly Health Checks:\n- Weigh each rabbit (weight loss >10% in a week = investigate)\n- Inspect ears for mites (dark crusty debris)\n- Check teeth for overgrowth or malocclusion\n- Examine feet for sore hocks (redness, sores)\n- Clean and sanitize water bottles and feeders\n- Check cage condition (broken wire, sharp edges)\n\nMonthly Health Tasks:\n- Deep clean entire facility (disinfect with dilute bleach or Virkon)\n- Review breeding stock body condition (thin or overweight)\n- Rotate feed stock (use oldest first)\n- Check ventilation system functioning\n- Review and update health records\n\nQuarterly Health Tasks:\n- Deworm if needed (fecal egg count test)\n- Full dental examination (molar spurs common in older rabbits)\n- Assess breeding stock productivity (cull low performers)\n- Review biosecurity protocols\n\nBiosecurity Protocol:\n- Quarantine new rabbits: 2 weeks minimum, separate facility\n- Limit visitor access to rabbitry area\n- Change clothes/boots between rabbit facilities if multi-site\n- Wash hands before handling rabbits (each time)\n- Separate sick rabbits immediately into isolation cage\n- Clean and disinfect isolation cage daily\n- Never share equipment between sick and healthy rabbits\n\nEmergency Kit (Keep at Rabbitry):\n- Critical Care for herbivores (syringe feeding formula)\n- Simethicone drops (gas relief)\n- Meloxicam (anti-inflammatory, veterinary prescribed)\n- Ivermectin (ear mites, parasites)\n- Enrofloxacin (antibiotic, veterinary prescribed)\n- Syringes (1ml, 5ml, 10ml)\n- Cotton balls, gauze, antiseptic\n- Towel for restraint\n- Scale for monitoring weight\n\nWhen to Call a Vet:\n- Not eating for >12 hours (GI stasis risk)\n- Diarrhea not resolved in 24 hours\n- Nasal discharge lasting >3 days\n- Difficulty breathing or wheezing\n- Head tilt or loss of balance\n- Swelling anywhere on body\n- Bleeding from any body opening\n- Sudden death in flock (possible RHDV2)",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Szendrő 2012 - Management of Reproduction on rabbit farms",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4093116/",
              note: "Reproductive health, disease prevention and performance at scale.",
            },
            {
              label: "ProAgrimedia - Rabbit Farming: Breeding and Herd Management",
              url: "https://www.proagrimedia.com/livestock/rabbit-farming-part-5-breeding-and-herd-management/",
              note: "Average litter size (6 kits) and annual production planning.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the most common emergency in rabbit health management?", options: ["Fur loss", "Ear mites", "GI stasis (gastrointestinal hypomotility)", "Sore hocks"], answerIndex: 2 },
          { question: "How long should new rabbits be quarantined before introducing to your existing herd?", options: ["No quarantine needed", "1 day", "3 days", "2 weeks minimum"], answerIndex: 3 },
          { question: "What is the recommended treatment for ear mites in rabbits?", options: ["Ivermectin drops in the affected ear", "Vitamin supplements", "No treatment needed — they resolve on their own", "Antibiotics"], answerIndex: 0 },
          { question: "Why is GI stasis potentially fatal within 24 hours if untreated?", options: ["It causes immediate heart failure", "Gut bacteria overgrow without motility, producing toxins that enter the bloodstream", "Rabbits cannot survive without eating for 24 hours", "It causes rapid dehydration only"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Harvesting & Marketing",
      objectives: [
        "Remember — describe the humane slaughter and processing steps for rabbits.",
        "Understand — explain the quality and hygiene standards for rabbit meat.",
        "Apply — process and present a product to market standard.",
        "Create — design a marketing plan for meat, breeding stock, or manure.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Meat Production — Harvesting Protocol\n\nWhen to Harvest:\n- Age: 8-12 weeks (fryers) — market standard\n- Live weight: 1.8-2.5 kg (optimal for best meat-to-bone ratio)\n- Beyond 14 weeks: Meat becomes tougher, bones larger, less economical\n- Pre-harvest: Fast 12-24 hours (clear digestive tract, cleaner meat)\n- Water: Available during fasting period (prevents dehydration)\n\nHumane Harvesting Methods:\n1. Cervical Dislocation (Small-Scale, Most Common)\n   - Quick, humane when performed correctly by trained person\n   - Technique: Firm grip behind ears, sharp downward-forward pull\n   - Pros: No equipment needed, immediate death\n   - Cons: Requires training and practice, inhumane if done incorrectly\n   - Practice: Learn from experienced farmer before harvesting\n\n2. Electrical Stunning + Exsanguination (Medium Scale)\n   - Stunning renders rabbit unconscious instantly\n   - Exsanguination (throat cut) ensures death\n   - Equipment: Stunning box ($200-500) + killing cone\n   - Approved method in most jurisdictions\n   - More consistent than cervical dislocation\n\n3. CO2 Stunning (Commercial Scale)\n   - Gradual CO2 exposure renders unconscious in 30-60 seconds\n   - Stress-free for the animal (no struggle)\n   - Requires CO2 supply and sealed chamber\n   - Commercial standard in EU and increasing in US\n\nPost-Harvest Processing Steps:\n1. Bleed out: Hang by hind legs, cut jugular veins (full bleed: 3-5 minutes)\n2. Skin: Start at hind legs, pull downward (whole skin in 2-3 minutes)\n3. Eviscerate: Open abdominal cavity, remove organs carefully\n4. Inspect: Check organs for disease (liver spots, lung lesions)\n5. Rinse: Clean inside and outside with cold water\n6. Chill: Submerge in ice water bath for 1-2 hours (core temp <4°C)\n7. Age: Hang in cooler at 0-4°C for 24-48 hours (tenderization)\n8. Portion: Cut into whole, halves, or retail cuts per customer order\n9. Package: Cryovac or butcher paper, label with date and weight\n10. Freeze: -18°C for storage up to 12 months\n\nDress-Out Yield:\n- Live weight to dressed (whole): 55-60%\n- Live weight to retail cuts: 45-50%\n- 2.5 kg live rabbit → 1.3-1.5 kg dressed weight\n- 1.3 kg dressed → 1.1-1.2 kg retail cuts (bone-in)\n\nProcessing Costs:\n- Self-processing: $2-5 per rabbit (consumables only)\n- Custom butcher: $5-10 per rabbit\n- USDA facility: $10-15 per rabbit (for commercial sales)\n- Scale economics: Processing costs drop significantly above 50 rabbits/batch",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0xco7EHMWE4",
          caption: "Five ways to make money with rabbits — selling and marketing your herd.",
          summary: "A video on five ways to make money with rabbits. It covers selling rabbits and marketing your herd.",
        },
        {
          type: "paragraph",
          text: "Marketing & Sales Channels\n\nRabbit Meat Products & Pricing:\n| Product              | Price Range    | Margin  | Target Market              |\n|---------------------|---------------|---------|----------------------------|\n| Whole rabbit (fresh) | $8-12/kg      | 50-65%  | Restaurants, ethnic markets |\n| Cut portions (fresh) | $15-25/kg     | 60-75%  | Farmers markets, direct    |\n| Whole rabbit (organic)| $15-20/kg    | 65-80%  | Premium restaurants        |\n| Cut portions (organic)| $25-35/kg   | 70-85%  | Direct, online             |\n| Sausages (rabbit)    | $20-30/kg     | 65-80%  | Farmers markets, online    |\n| Smoked rabbit        | $25-40/kg     | 70-85%  | Specialty stores           |\n\nNon-Meat Products:\n- Fur pelts: $10-50/pelt (depending on breed and quality)\n- Angora wool: $30-60/kg (Angora breed only)\n- Breeding stock: $20-300 per rabbit (quality dependent)\n- Manure: $5-10 per 20-liter bag (excellent garden fertilizer)\n- Manure tea: Liquid fertilizer for foliar feeding\n\nTarget Customer Segments:\n1. Restaurants: French, Italian, Chinese, Portuguese, Greek cuisine\n2. Ethnic food markets: Caribbean, African, Eastern European communities\n3. Health-conscious consumers: High protein, low fat, low cholesterol\n4. Farm-to-table movement: Local, sustainable protein seekers\n5. Pet food manufacturers: Whole frozen rabbits (growing market)\n6. Fur/craft markets: Raw pelts, processed angora\n\nSales Channel Comparison:\n| Channel              | Margin | Volume  | Effort   | Startup Difficulty |\n|---------------------|--------|---------|----------|-------------------|\n| Farmers market       | 70-85% | Low     | High     | Low               |\n| Restaurant supply    | 55-70% | Medium  | Medium   | Medium            |\n| Online direct        | 65-80% | Medium  | Medium   | Medium            |\n| Wholesale            | 35-50% | High    | Low      | High (USDA req.)  |\n| Ethnic specialty     | 60-75% | Medium  | Medium   | Low               |\n\nMarketing Strategies:\n- 'Sustainable protein' branding: Highlight 4:1 FCR vs beef 8:1\n- Chef partnerships: Provide free samples, recipe development\n- Tasting events: Rabbit sausage samples at farmers markets\n- Recipe cards: Include with every sale (overcome unfamiliarity)\n- Social media: Behind-the-scenes farm content, recipe videos\n- Food shows: National Restaurant Association, Fancy Food Show\n\nChallenges & Solutions:\n1. Consumer unfamiliarity: Tastings + recipe education\n2. Cultural taboos (some markets): Focus on pet food and fur markets\n3. Processing regulations: Check state/local requirements early\n4. Shelf life: Develop reliable cold chain (refrigerated delivery)\n5. Competition from chicken: Differentiate on nutrition and sustainability",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "ProAgrimedia - Rabbit Farming: Breeding and Herd Management",
              url: "https://www.proagrimedia.com/livestock/rabbit-farming-part-5-breeding-and-herd-management/",
              note: "Marketing channels and harvest-to-market workflow.",
            },
            {
              label: "NCAT - Small-Scale Sustainable Rabbit Production",
              url: "https://www.ncat.org/publication/small-scale-sustainable-rabbit-production/",
              note: "Business planning and direct-market strategies.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the typical dress-out yield from a live rabbit to retail cuts?", options: ["80-85%", "70-75%", "45-50%", "30-35%"], answerIndex: 2 },
          { question: "Why should rabbits be fasted for 12-24 hours before harvest?", options: ["To make them lose weight", "To reduce stress hormones", "To make them calmer", "To clear the digestive tract for cleaner meat and easier processing"], answerIndex: 3 },
          { question: "At what age and weight are fryer rabbits typically harvested?", options: ["8-12 weeks, 1.8-2.5 kg", "6 months, 4 kg", "12 months, 5 kg", "4-6 weeks, 0.5 kg"], answerIndex: 0 },
          { question: "What is the primary advantage of rabbits over beef cattle as a protein source?", options: ["Rabbits taste better", "Rabbits have the best feed conversion ratio of any livestock (4:1 vs 8:1 for beef)", "Rabbits are easier to process", "Rabbits require less land"], answerIndex: 1 }
        ] },
      ],
    },
  ],
};
