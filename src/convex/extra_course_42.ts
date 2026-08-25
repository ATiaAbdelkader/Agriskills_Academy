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
  category: "Innovative Farming",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 2700,
  order: 42,
  instructor: "Dr. Kezia Mwangi",
  instructorTitle: "Academy Instructor",
  tags: ["BSF", "insects", "protein", "waste-to-feed", "livestock feed"],
  modules: [
    {
      title: "Introduction to Black Soldier Fly",
      content: [
        {
          type: "paragraph",
          text: "What is the Black Soldier Fly?\nThe Black Soldier Fly (Hermetia illucens) is a non-pest fly species that has revolutionized sustainable agriculture. Unlike houseflies, BSF do not spread disease, do not bite, and do not carry pathogens. Their larvae are nature's most efficient decomposers, converting organic waste into high-quality protein and fat in just 14 days.\n\nBSF farming is one of the most exciting innovations in agriculture because it solves two problems at once: organic waste management and animal feed production. A single BSF colony can process tons of waste while producing protein-rich larvae that replace expensive fishmeal and soy in animal diets.\n\nThe global BSF market is projected to reach $8 billion by 2030, driven by demand for sustainable protein sources and waste management solutions. Countries like Vietnam, Kenya, South Korea, and the Netherlands are leading BSF commercialization.",
        },
        {
          type: "paragraph",
          text: "Why BSF Farming Matters\n1. Waste Reduction: BSF larvae reduce organic waste volume by 70-80%\n2. Protein Production: Larvae contain 40-45% protein and 15-35% fat\n3. Carbon Footprint: 100x lower greenhouse gas emissions than traditional livestock feed\n4. Water Efficiency: Requires minimal water compared to crop-based feeds\n5. Land Use: Vertical farming systems need 1/100th the land of soy production\n6. Nutrient Cycling: Frass (residual material) is excellent organic fertilizer\n\nThe waste-to-feed cycle: Organic waste → BSF larvae consume → Larvae become animal feed → Frass becomes fertilizer → Crops grow → Food waste begins the cycle again.\n\nThis circular economy model is what makes BSF farming so powerful for sustainable agriculture.",
        },
        {
          type: "note",
          tone: "info",
          text: "Open-Source Resources: The 'awesome-agriculture' GitHub repository (github.com/brycejohnston/awesome-agriculture) curates tools for farm management, IoT sensors, and machine learning in agriculture — including insect farming monitoring systems.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xLtlM_mjyPs",
          caption: "The BSF Lifecycle — eggs, larvae, pupae, and adult stages.",
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much organic waste can BSF larvae reduce by volume?",
              options: ["20-30%", "40-50%", "70-80%", "90-95%"],
              answerIndex: 2,
            },
            {
              question: "What makes BSF different from common houseflies?",
              options: [
                "They are larger",
                "They do not spread disease or carry pathogens",
                "They fly faster",
                "They live longer",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the projected global BSF market value by 2030?",
              options: ["$1 billion", "$4 billion", "$8 billion", "$15 billion"],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "BSF Biology & Lifecycle",
      content: [
        {
          type: "paragraph",
          text: "The Complete BSF Lifecycle\nThe BSF lifecycle from egg to harvest takes approximately 45 days:\n\n1. Egg Stage (4 days): Adult females lay 500-900 eggs in crevices near organic matter. Eggs are tiny, rice-shaped, and cream-colored.\n2. Early Instar (1-3 days): Newly hatched larvae are microscopic and begin feeding on microorganisms on the waste surface.\n3. Feeding Instar (14-18 days): Rapid growth phase where larvae consume 2-3x their body weight daily. This is the primary waste-processing stage.\n4. Pre-Pupa Stage (14 days): Larvae stop eating, turn dark brown, and develop a tough exoskeleton. They seek dry, dark areas to pupate.\n5. Pupa Stage (10-14 days): Metamorphosis occurs inside the pupal case.\n6. Adult Stage (5-8 days): Adults emerge, mate, and the cycle restarts. Adults do not eat — their only purpose is reproduction.\n\nThe harvest window is critical: larvae should be harvested at the late feeding/early pre-pupa stage when protein and fat content are highest.",
        },
        {
          type: "paragraph",
          text: "Optimal Environmental Conditions\nTemperature: Larvae thrive at 27-30°C (80-86°F). Below 15°C, development stops. Above 35°C, mortality increases.\nHumidity: 60-70% relative humidity is ideal for larvae. Adults need 70-80% for mating.\nLight: Adults require 12-14 hours of light for mating. Larvae prefer darkness.\nSubstrate Moisture: Waste should be 60-70% moisture. Too wet = anaerobic conditions. Too dry = slow processing.\n\nGrowth Rate Comparison:\n- Day 1: 1mg\n- Day 7: 50mg\n- Day 14: 1,500mg (1.5g)\n- Day 21: 2,000mg (2g) — optimal harvest\n- Pre-pupa: 2,500mg (2.5g)\n\nA single female can lay 600-900 eggs per clutch, with 2-3 clutches in her lifetime. A small colony of 1,000 females can produce millions of larvae monthly.",
        },
        {
          type: "code",
          prompt: true,
          text: "BSF Lifecycle Timeline Calculator\n─────────────────────────────\nEgg stage:       Day 0-4\nFeeding instars: Day 4-22\nPre-pupa:        Day 22-36\nPupa:            Day 36-50\nAdult:           Day 50-58\n\nTo maintain continuous production:\n- Start 5 breeding cohorts, 7 days apart\n- Harvest every 3-5 days\n- Maintain 27-30°C year-round",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=qol6H54s4nw",
          caption: "BSF Larvae Rearing Environment — optimal conditions for fast growth.",
        },
        {
          type: "quiz",
title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "At what stage should larvae be harvested for maximum protein?",
              options: [
                "Day 1 (newly hatched)",
                "Day 7 (early feeding)",
                "Late feeding / early pre-pupa",
                "Adult stage",
              ],
              answerIndex: 2,
            },
            {
              question: "What temperature range do BSF larvae thrive in?",
              options: [
                "10-15°C",
                "27-30°C",
                "35-40°C",
                "40-45°C",
              ],
              answerIndex: 1,
            },
            {
              question: "How many eggs can a single female BSF lay per clutch?",
              options: [
                "50-100",
                "200-300",
                "500-900",
                "2000-3000",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Setting Up a BSF Farm",
      content: [
        {
          type: "paragraph",
          text: "Small-Scale BSF Farm Setup\nStarting a BSF farm requires minimal investment compared to traditional livestock:\n\nEquipment Needed:\n1. Rearing bins: 100L plastic containers with drainage holes (start with 10-20)\n2. Breeding cage: Mesh enclosure (1m x 1m x 1.5m) for adult flies\n3. Egg collection stations: Corrugated cardboard strips in crevices\n4. Organic waste source: Kitchen waste, fruit/vegetable processing waste, brewery waste\n5. Heating system: For cold climates (heat mats or incubator)\n6. Moisture management: Spray bottles, drainage trays\n\nSpace Requirements:\n- Small scale (100kg waste/day): 20-30m²\n- Medium scale (1 ton/day): 100-200m²\n- Commercial (10+ tons/day): 1,000m²+\n\nInitial Investment Estimate:\n- Small scale: $2,000-5,000\n- Medium scale: $15,000-30,000\n- Commercial: $100,000+",
        },
        {
          type: "paragraph",
          text: "Waste Stream Management\nNot all waste is suitable for BSF. The best substrates include:\n\nIdeal Feedstocks:\n- Fruit and vegetable waste (optimal)\n- Brewery/spent grain\n- Bakery waste\n- Coffee grounds\n- Market waste\n- Restaurant pre-consumer waste\n\nAvoid:\n- Meat and dairy (attracts pests, creates odor)\n- Citrus (too acidic)\n- Onions and garlic (repellent properties)\n- Oily/greasy food\n- Dog/cat feces\n\nFeedstock Preparation:\n1. Shred or blend waste to 1-2cm particle size\n2. Mix with carbon source (bran, sawdust) at 3:1 ratio\n3. Target 60-70% moisture content\n4. Pre-ferment for 24-48 hours to develop microbial colonies\n\nFeed Rate: Each larvae colony processes approximately 1kg of waste per 1,000 larvae per day. Scale your colony size to match your waste stream.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Critical: Always test incoming waste for pesticide residues. Chemicals can kill larvae or accumulate in the protein, making it unsafe for animal consumption. Establish a documented feedstock sourcing protocol.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KrS-EPo-GQA",
          caption: "How to Start a BSF Bin & Grow Free Animal Food.",
        },
        {
          type: "quiz",
title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which waste stream is BEST for BSF larvae?",
              options: [
                "Meat and dairy waste",
                "Fruit and vegetable waste",
                "Citrus waste",
                "Oily restaurant waste",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the recommended ratio of waste to carbon source?",
              options: [
                "1:1",
                "3:1 (waste:carbon)",
                "1:3",
                "5:1",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Larval Rearing & Feeding",
      content: [
        {
          type: "paragraph",
          text: "Larval Rearing Systems\nThere are two main rearing approaches:\n\n1. Tray System (Small-Medium Scale)\n- Stackable plastic trays (60cm x 40cm x 15cm)\n- Fill with 5-10kg prepared substrate\n- Add 1,000-5,000 newly hatched larvae per tray\n- Stack 5-10 trays high\n- Monitor moisture daily, add feed every 2-3 days\n- Harvest after 14-18 days\n\n2. Flow-Through System (Commercial)\n- Continuous conveyor or channel system\n- Fresh substrate enters at one end\n- Mature larvae self-harvest at the other end (they seek dry areas)\n- Automated feeding and moisture control\n- Higher throughput, lower labor per kg",
        },
        {
          type: "paragraph",
          text: "Feeding Protocol:\n- Week 1: Fine-ground substrate, high moisture (70%)\n- Week 2: Coarser substrate, standard moisture (60-65%)\n- Week 3: Reduce feeding, allow gut clearing before harvest\n- Final 24 hours: No feed — allows gut purge for cleaner protein\n\nDisease & Pest Management\nBSF colonies are remarkably resilient, but issues can occur:\n\nCommon Problems:\n1. Mites: Tiny white mites compete for food. Solution: Reduce moisture, remove affected trays.\n2. House Flies: Compete with BSF. Solution: Maintain proper BSF density, seal breeding areas.\n3. Ants: Attack eggs and small larvae. Solution: Raised legs on bins (oil barriers), sealed egg collection.\n4. Mold: Overly wet substrate. Solution: Improve drainage, add more carbon source.\n5. Cannibalism: Overcrowding or starvation. Solution: Proper stocking density, adequate feed.",
        },
        {
          type: "note",
          tone: "info",
          text: "IoT Integration: Use soil moisture sensors (available from FarmHack and Open Agriculture Foundation) to monitor substrate moisture levels automatically. ESP32-based sensors with ThingsBoard dashboards can track temperature and humidity 24/7.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mILj6PuhtDc",
          caption: "Automatic Harvesting of BSF Larvae — self-harvesting bin setup.",
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why should feeding stop 24 hours before harvest?",
              options: [
                "To save money on feed",
                "To allow gut purge for cleaner protein",
                "To make larvae grow larger",
                "To prevent disease",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the most common pest problem in BSF farming?",
              options: [
                "Birds",
                "Mites and house flies",
                "Rats",
                "Mosquitoes",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Harvesting & Processing",
      content: [
        {
          type: "paragraph",
          text: "Harvesting Methods\n1. Manual Harvesting (Small Scale)\n- Dump tray contents into a tub\n- Larvae will migrate to the bottom (away from light)\n- Collect larvae from the top layer of frass\n- Sieve through 2-3mm mesh to separate\n\n2. Self-Harvesting (Medium-Large Scale)\n- Install ramps at the edge of rearing containers\n- Pre-pupa larvae naturally climb out\n- Collect in bins placed at ramp ends\n- Can harvest 80-90% of larvae without manual labor\n\n3. Light-Based Harvesting\n- Larvae are photophobic (avoid light)\n- Shine bright light on one side of the container\n- Larvae migrate to the dark side\n- Remove frass from the lit side\n- Repeat until mostly larvae remain",
        },
        {
          type: "paragraph",
          text: "Post-Harvest Processing:\n1. Rinse larvae in clean water\n2. Gut purge: 24 hours without feed\n3. Kill by freezing (-18°C for 24 hours) or blanching (80°C for 3 minutes)\n4. Dry using dehydrator (70°C for 8-12 hours) or oven (60°C for 12 hours)\n5. Store dried larvae in airtight containers\n\nValue-Added Products:\nFresh Larvae: Sell directly as animal feed (poultry, aquaculture, pets)\nDried Larvae: Shelf-stable protein (6-12 months storage)\nBSF Protein Meal: Ground dried larvae (replaces fishmeal/soy)\nBSF Oil: Extracted fat (biofuel, cosmetics, animal feed additive)\nFrass Fertilizer: Nutrient-rich organic fertilizer (NPK + beneficial microbes)\n\nNutritional Composition of Dried Larvae:\n- Crude Protein: 40-45%\n- Crude Fat: 30-35%\n- Fiber: 8-10%\n- Calcium: 5-8%\n- Phosphorus: 0.5-1%\n\nMarket Prices (approximate):\n- Fresh larvae: $0.50-1.00/kg\n- Dried larvae: $3-6/kg\n- Protein meal: $800-1,200/ton\n- BSF oil: $1,000-1,500/ton\n- Frass: $200-400/ton",
        },
        {
          type: "code",
          prompt: true,
          text: "Harvest Yield Calculator\n───────────────────────\nInput: 1,000 larvae starting colony\nFeeding period: 14 days\nWaste processed: 14 kg\n\nExpected yield:\n- Fresh larvae:  2.0 kg (at 2g each)\n- Dried larvae:  0.6 kg (30% of fresh weight)\n- Protein meal:  0.54 kg (90% recovery)\n- Frass:         8-10 kg (dried)\n\nRevenue estimate:\n- Dried larvae:  $1.80-3.60\n- Frass:         $1.60-4.00\n- Total:         $3.40-7.60 per 1,000 larvae batch",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=XXxBI8ZgBC0",
          caption: "How to Start BSF Farming — complete beginner step-by-step guide.",
        },
        {
          type: "quiz",
title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the crude protein content of dried BSF larvae?",
              options: [
                "15-20%",
                "25-30%",
                "40-45%",
                "60-70%",
              ],
              answerIndex: 2,
            },
            {
              question: "Which harvesting method is most suitable for commercial operations?",
              options: [
                "Manual sieving",
                "Self-harvesting with ramps",
                "Light-based harvesting",
                "Chemical treatment",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Business & Marketing BSF Products",
      content: [
        {
          type: "paragraph",
          text: "Business Models for BSF Farming\n1. Waste Processing Service\n- Charge businesses to collect their organic waste\n- Revenue: $50-100/ton of waste processed\n- Clients: Restaurants, food processors, markets, breweries\n- Additional revenue from selling larvae and frass\n\n2. Animal Feed Production\n- Produce dried larvae or protein meal for poultry, aquaculture, or pet food\n- Revenue: $800-1,200/ton of protein meal\n- Target customers: Poultry farmers, fish farms, pet food manufacturers\n\n3. Integrated Model (Recommended)\n- Combine waste processing + feed production + fertilizer sales\n- Multiple revenue streams from single operation\n- Strongest value proposition for investors\n\nStartup Costs & ROI:\n- Small scale ($5K investment): Break-even in 6-12 months\n- Medium scale ($30K): Break-even in 12-18 months\n- Commercial ($100K+): Break-even in 18-24 months",
        },
        {
          type: "paragraph",
          text: "Marketing & Sales Channels\nTarget Markets:\n1. Poultry Farmers: Replace soy/fishmeal in layer and broiler diets (10-20% inclusion rate)\n2. Aquaculture Farms: Replace fishmeal in tilapia, catfish, shrimp feeds\n3. Pet Food Industry: Premium insect-based dog and cat treats\n4. Organic Farmers: BSF frass as certified organic fertilizer\n5. Composting Operations: Pre-processing with BSF before traditional composting\n\nCertifications to Pursue:\n- Organic certification (for frass)\n- Feed safety certification (ISO 22000)\n- HACCP for food safety\n- Carbon credit verification\n\nRegulatory Note: Check local regulations — some countries require novel feed ingredient approval before selling insect protein for animal feed. The EU approved BSF larvae as aquaculture feed in 2021 and as poultry/pig feed in 2022.",
        },
        {
          type: "note",
          tone: "info",
          text: "Open-Source Farm Management: Use tools like farmOS (farmOS.org) or LiteFarm to track your BSF operations, log waste inputs, production yields, and financial metrics. These are free, open-source platforms designed for farm record-keeping.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zS5UxH0Dxqc",
          caption: "Starting a BSF Farm from Scratch — collecting eggs and rearing larvae.",
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the recommended business model for new BSF farmers?",
              options: [
                "Waste processing only",
                "Animal feed production only",
                "Integrated model (waste + feed + fertilizer)",
                "Franchise model",
              ],
              answerIndex: 2,
            },
            {
              question: "When did the EU approve BSF larvae as poultry feed?",
              options: [
                "2018",
                "2019",
                "2020",
                "2022",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the break-even timeline for a small-scale BSF farm ($5K investment)?",
              options: [
                "1-3 months",
                "6-12 months",
                "18-24 months",
                "3-5 years",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
