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
  category: "Livestock & Aquaculture",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 37,
  order: 44,
  instructor: "Prof. Carlos Mendez",
  instructorTitle: "Academy Instructor",
  tags: ["aquaponics", "hydroponics", "closed-loop", "sustainable", "food production"],
  modules: [
    {
      title: "Aquaponics Fundamentals",
      objectives: [
        "Remember — define aquaponics and name its three components.",
        "Understand — explain the nitrogen cycle that links fish and plants.",
        "Apply — sketch an aquaponic loop with fish, bacteria, and plants.",
        "Evaluate — judge when aquaponics beats hydroponics or aquaculture alone.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Aquaponics?\nAquaponics is a food production system that combines aquaculture (raising fish) with hydroponics (growing plants without soil) in a symbiotic closed-loop environment. The concept has ancient roots — the Aztec chinampas (floating gardens, 1,200 CE) and Chinese rice-fish culture (2,000+ years ago) both exploited this symbiosis before it had a modern name.\n\nThe Core Nitrogen Cycle:\n1. Fish produce waste: Ammonia (NH3/NH4+) through gills (80%) and feces (20%)\n2. Nitrosomonas bacteria oxidize ammonia → nitrite (NO2-) at 0.5-5 mg/L\n3. Nitrobacter bacteria oxidize nitrite → nitrate (NO3-) at <200 mg/L\n4. Plant roots absorb nitrate as fertilizer (target: 5-40 mg/L)\n5. Clean, filtered water returns to the fish tank\n\nThis biological filtration happens on every surface in the system — the grow media, tank walls, plumbing, and plant roots all host billions of nitrifying bacteria. A properly cycled system converts toxic ammonia to plant-available nitrate within 24-48 hours.\n\nQuantified Benefits vs Traditional Farming:\n- Water use: 90% less (10 liters/kg fish vs 100 liters/kg in ponds)\n- Land use: 6× more food per m² (vertical stacking possible)\n- No soil needed: Enables rooftop, basement, warehouse, desert production\n- Zero chemical fertilizers: Fish waste provides all plant nutrition\n- Year-round production: Greenhouse systems produce in any climate\n- Organic by design: No pesticides needed when managed properly\n- Dual revenue: Fish (40%) + vegetables (50%) + education (10%)",
        },
        {
          type: "paragraph",
          text: "Types of Aquaponics Systems\n\n1. Media-Filled Bed (Best for Beginners)\n- Grow beds filled with expanded clay pebbles (LECA), gravel, or lava rock\n- Plants grow directly in the media; roots access nutrients from water\n- Flood-and-drain cycle (bell siphon): 15 min fill, 5 min drain\n- Media provides mechanical AND biological filtration\n- Best for: Herbs, leafy greens, tomatoes, peppers, cucumbers\n- Cost: $30-80/m² of grow bed\n\n2. Nutrient Film Technique (NFT)\n- Thin film (1-3mm) of water continuously flows through sloped channels\n- Plants in net pots with roots touching the film\n- Lightweight, efficient, commercial-scale friendly\n- Best for: Lettuce, herbs, strawberries, small leafy greens\n- Limitation: No root vegetables, vulnerable to pump failure\n- Cost: $50-120/m² of channel\n\n3. Deep Water Culture (DWC / Raft System)\n- Plants float on polystyrene rafts over 20-30cm deep water\n- Roots fully submerged in aerated, nutrient-rich water\n- Highest plant density, most forgiving for beginners\n- Best for: Lettuce, basil, water spinach, pak choi\n- Limitation: Fish tank must be 3-4× larger than in media systems\n- Cost: $40-100/m² of raft\n\n4. Vertical Tower Systems\n- Stackable columns maximize production per m² of floor space\n- Water pumped to top, trickles down through stacked pots\n- Ideal for urban, indoor, and commercial vertical farms\n- Best for: Herbs, leafy greens, strawberries\n- Yield increase: 3-5× per m² vs horizontal systems\n\nSystem Selection Guide:\n- Home hobby (100-500L, 1-4 m²): Media-filled bed, $500-1,500\n- Small commercial (2,000-10,000L, 10-50 m²): DWC or NFT, $5,000-15,000\n- Commercial (10,000-100,000L+, 100-1,000+ m²): DWC/NFT hybrid, $25,000-100,000+",
        },
        {
          type: "code",
          text: "Aquaponics System Comparison\n──────────────────────────────────────────────\nSystem        | Complexity | Plant Types   | Cost/m²  | Best For\n────────────────────────────────────────────\nMedia-Filled  | Low        | All types     | $30-80   | Beginners, variety\nNFT           | Medium     | Leafy/herbs   | $50-120  | Lettuce, herbs\nDWC (Raft)    | Low-Med    | Leafy greens  | $40-100  | Commercial lettuce\nVertical      | High       | Leafy/herbs   | $80-200  | Urban, space-limited\n────────────────────────────────────────────\n\nNitrogen Cycle Timeline (System Startup):\n────────────────────────────────────────────\nDay 1-3:    Add ammonia source (fish food or pure NH3)\nDay 3-10:   Ammonia rises → Nitrosomonas colonize\nDay 7-14:   Nitrite appears → Nitrobacter colonize\nDay 14-21:  Nitrate appears → Nitrite drops\nDay 21-28:  Both ammonia AND nitrite at 0 → system cycled!\n────────────────────────────────────────────\nTarget at cycle completion:\n  Ammonia: 0 mg/L | Nitrite: 0 mg/L | Nitrate: 5-40 mg/L",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zQugf-Va0Gg",
          caption: "What is aquaponics? A beginner's guide to sustainable aquaponic farming.",
          summary: "A beginner's guide to aquaponics. It explains how fish and plants work together in a recirculating system.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NMSU Circular 680 - Important Water Quality Parameters in Aquaponics",
              url: "https://pubs.nmsu.edu/_circulars/CR680/",
              note: "System components, the nitrogen cycle and the water parameters that hold the whole loop together.",
            },
            {
              label: "Oklahoma State - Principles of Small-Scale Aquaponics",
              url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics",
              note: "How fish waste feeds plants, with the 2-4 oz feed per 10 sq ft balance rule of thumb.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What converts ammonia to nitrite in aquaponics?",
              options: [
                "Nitrobacter bacteria",
                "Nitrosomonas bacteria",
                "Plants",
                "Fish",
              ],
              answerIndex: 1,
            },
            {
              question: "How much water does aquaponics use vs traditional farming?",
              options: [
                "50% less",
                "70% less",
                "90% less",
                "Same amount",
              ],
              answerIndex: 2,
            },
            {
              question: "Which system type is best for aquaponics beginners?",
              options: [
                "Vertical towers",
                "Deep Water Culture",
                "Nutrient Film Technique",
                "Media-filled bed",
              ],
              answerIndex: 3,
            },
            {
              question: "How long does a new aquaponics system take to fully cycle before adding fish?",
              options: [
                "2-4 weeks",
                "3 months",
                "1-3 days",
                "1 week",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "System Design & Construction",
      objectives: [
        "Remember — list the main aquaponic system types: media bed, DWC, NFT, and hybrid.",
        "Understand — explain how biofiltration and solids removal shape system design.",
        "Apply — size a system: fish biomass, feed rate, and growing area.",
        "Create — plan a system layout with water flow and fail-safes.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Designing Your System — Step by Step\n\nStep 1: Choose Fish Species\n- Tilapia: Most popular for aquaponics (hardy, fast-growing, 25-30°C optimal)\n- Trout: Best for cold-water systems (10-18°C, requires chiller in warm climates)\n- Catfish: Extremely tolerant of water quality fluctuations\n- Jade perch / Barramundi: Premium market fish for warm climates\n- Ornamental (Koi, goldfish): Hobby systems, no harvest needed\n\nStep 2: Choose Plants Based on Nutrient Needs\n- Low nutrient (starter systems): Lettuce, herbs, watercress, bok choy\n- Medium nutrient (established systems): Tomatoes, peppers, cucumbers, beans\n- High nutrient (heavy fish load): Strawberries, eggplant, squash, root vegetables\n- Compatibility: All plants thrive at pH 6.0-7.0; fish tolerate this range\n\nStep 3: Size Your System Using the Fish-to-Plant Ratio\n- Rule of thumb: 1 kg of fish supports 2-4 m² of leafy greens\n- Media-filled beds: Fish tank volume = Grow bed volume (1:1)\n- DWC systems: Fish tank = 1/3 to 1/4 of grow bed area\n- Pump capacity: Must circulate full system volume every 1-2 hours\n- Aeration: 1 watt of air pump per 4-5 liters of fish tank\n\nStep 4: Materials and Construction\n- Fish tank: IBC totes (1,000L, $50-80), stock tanks, ponds, or custom tanks\n- Grow beds: 30cm deep minimum, food-safe plastic or fiberglass\n- Media: Expanded clay pebbles (LECA) — lightweight, pH-neutral, reusable\n- Plumbing: 25-50mm PVC, bulkhead fittings, ball valves for flow control\n- Pump: Submersible ($30-100) or external ($100-500), sized to flow rate\n- Aeration: Diaphragm air pump + air stones (1 air stone per 200L fish tank)\n- Monitoring: pH meter, thermometer, DO meter (essential for troubleshooting)\n\nStartup Cost Estimates:\n- Home hobby (500L fish tank): $500-1,500\n- Small commercial (5,000L): $5,000-15,000\n- Commercial (50,000L+): $50,000-200,000",
        },
        {
          type: "paragraph",
          text: "Building a Media-Filled Bed System (IBC Tote Design)\n\nThe most popular DIY aquaponics build uses a single IBC (Intermediate Bulk Container) tote — 1,000 liters, food-grade, available for $50-80 at most industrial suppliers.\n\nMaterials List:\n- 1× IBC tote (1,000L) — cut into two halves\n- 1× submersible pump (1,000-2,000 L/hour, $30-60)\n- 1× air pump + 2 air stones ($25-50)\n- PVC pipe and fittings for plumbing ($30-60)\n- 200L expanded clay pebbles ($60-100)\n- 1× bulkhead fitting for grow bed drain ($10-15)\n- 1× bell siphon kit (or build from PVC, $5-15)\n- Plumbing sealant, clamps, zip ties ($10)\n\nConstruction Steps:\n1. Cut IBC tank horizontally at 30cm from bottom — bottom = fish tank (700L), top inverted = grow bed (300L)\n2. Smooth all cut edges with sandpaper (prevents fish injury and liner damage)\n3. Drill 25mm hole in grow bed bottom center for bulkhead fitting\n4. Install bulkhead fitting with rubber gasket, tighten firmly\n5. Build bell siphon: 100mm outer bell over 25mm standpipe, gravel guard on top\n6. Connect pump outlet to grow bed top with 25mm PVC hose\n7. Grow bed drains through bell siphon back to fish tank\n8. Install air pump with 2 air stones in fish tank (one near each end)\n9. Fill grow bed with clay pebbles, leaving 5cm below overflow\n10. Fill fish tank with dechlorinated water (24-hour aged or carbon-filtered)\n11. Run system dry for 24 hours — check for leaks\n12. Add ammonia source (fish food or pure ammonia) and begin cycling\n13. Add fish after system is cycled (ammonia and nitrite both read 0)\n14. Add plants 1-2 weeks after fish are established",
        },
        {
          type: "code",
          text: "IBC Tote Aquaponics Build — Cost & Specs\n──────────────────────────────────────────────\nComponent          | Spec              | Cost\n──────────────────────────────────────────────\nIBC Tote (1,000L)  | Food-grade HDPE   | $50-80\nSubmersible Pump   | 1,500 L/hr        | $30-60\nAir Pump + Stones  | Dual-outlet       | $25-50\nPVC Plumbing       | 25mm, fittings    | $30-60\nClay Pebbles       | 200L LECA         | $60-100\nBell Siphon        | DIY or kit        | $5-15\nBulkhead Fitting   | 25mm              | $10-15\nMisc (sealant, etc)| Clamps, ties      | $10\n──────────────────────────────────────────────\nTOTAL                           | $220-480\n\nOutput:\n  Fish tank: 700L → 35-70 tilapia (500g each) = 17-35 kg\n  Grow bed: 300L → 20-30 lettuce plants, or 8-12 tomato plants\n  Annual production: 50-100 kg fish + 100-200 kg vegetables\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Bell Siphon is the Heart of a Flood-and-Drain System: The bell siphon automatically fills the grow bed, then drains it completely when water reaches the bell's top — no timers, no electricity, no moving parts. Ensure the drain pipe can handle 2× the pump flow rate to prevent overflow.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=nPXuEpyCfMg",
          caption: "Basic aquaponics systems for beginners — how they work and how to design them.",
          summary: "An introduction to basic aquaponic systems for beginners. It shows how they work and gives design ideas.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Clemson Land-Grant Press - Aquaponics: System Layout & Components",
              url: "https://lgpress.clemson.edu/publication/aquaponics-system-layout-and-components/",
              note: "Tank, filtration, grow-bed and plumbing choices laid out component by component.",
            },
            {
              label: "FAO - Small-Scale Aquaponic Food Production manual",
              url: "https://openknowledge.fao.org/handle/20.500.14283/i4021e",
              note: "The full design-and-build manual: component ratios, media-bed vs DWC layouts and construction.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the recommended ratio of fish tank volume to grow bed volume in media-filled systems?",
              options: [
                "1:2 (fish tank twice as big)",
                "1:1 (equal volumes)",
                "2:1 (grow bed twice as big)",
                "1:3 (grow bed three times as big)",
              ],
              answerIndex: 1,
            },
            {
              question: "How many watts of air pump are needed per liter of fish tank?",
              options: [
                "1 watt per 100 liters",
                "1 watt per 1 liter",
                "1 watt per 4-5 liters",
                "1 watt per 20 liters",
              ],
              answerIndex: 2,
            },
            {
              question: "How long should you run a new system before adding fish?",
              options: [
                "3 months",
                "Immediately after filling",
                "24 hours to check for leaks",
                "1-2 weeks until cycled (ammonia and nitrite at 0)",
              ],
              answerIndex: 3,
            },
            {
              question: "How much does a basic IBC tote aquaponics system cost to build?",
              options: [
                "$200-500",
                "$1,000-2,000",
                "$5,000+",
                "$50-100",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Water Chemistry & Biology",
      objectives: [
        "Remember — state the target ranges for pH, ammonia, nitrite, and nitrate.",
        "Understand — explain how pH balances fish health and nutrient availability.",
        "Apply — monitor and correct water chemistry safely.",
        "Analyze — diagnose a system stuck in the nitrogen cycle or holding toxic ammonia.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The Nitrogen Cycle in Depth\nAquaponics is fundamentally a biological system — understanding the nitrogen cycle is the single most important skill for any aquaponics operator.\n\nStage 1: Ammonia Production\n- Fish excrete ammonia (NH3/NH4+) through their gills as their primary nitrogenous waste\n- 1 kg of fish produces approximately 2-5 grams of total ammonia nitrogen (TAN) per day\n- Additional ammonia comes from decomposing uneaten food and fish feces\n- Unionized ammonia (NH3) is toxic; ionized ammonium (NH4+) is less toxic\n- NH3/NH4+ ratio depends on pH and temperature — at pH 9.0 and 30°C, up to 30% is toxic NH3\n\nStage 2: Nitrosomonas Conversion (Ammonia → Nitrite)\n- Chemoautotrophic bacteria oxidize NH3 → NO2-\n- Colonization time: 7-14 days in new system\n- Optimal conditions: pH 7.0-8.0, DO >2 mg/L, temperature 20-30°C\n- Colony location: Every wet surface (media, tank walls, plant roots)\n- Nitrite (NO2-) is also toxic — binds to hemoglobin, preventing oxygen transport\n\nStage 3: Nitrobacter Conversion (Nitrite → Nitrate)\n- Second group of bacteria oxidizes NO2- → NO3-\n- Colonization time: 14-21 days (slower than Nitrosomonas)\n- Nitrate (NO3-) is relatively non-toxic to fish (safe up to 200 mg/L)\n- Target for plants: 5-40 mg/L — this is the 'sweet spot'\n\nStage 4: Plant Uptake\n- Plant roots absorb NO3- as their primary nitrogen source\n- Also absorb potassium, calcium, iron, and micronutrients from fish waste\n- A balanced system: 60-80% of nitrogen is absorbed by plants\n\nOther Critical Water Parameters:\n- pH: 6.8-7.2 (compromise: fish want 7.5, plants want 6.0, bacteria want 7.5)\n- Dissolved Oxygen: >5 mg/L for fish, >4 mg/L for plant roots\n- Temperature: 22-28°C (tilapia optimal: 25-30°C)\n- Carbonate Hardness (KH): 50-150 ppm — natural pH buffer; when KH drops below 50, pH crashes\n- Iron: 2-5 mg/L (most common plant deficiency in aquaponics)\n- Electrical Conductivity: <2,000 µS/cm",
        },
        {
          type: "paragraph",
          text: "Daily Management Routine\n\nMorning (7-8 AM):\n1. Check water temperature (should be within 2°C of yesterday's reading)\n2. Observe fish behavior — active swimming and approach to feeding = healthy\n3. Feed fish (observe appetite — refusal indicates stress)\n4. Test pH and DO (first 4 weeks; weekly once stable)\n5. Check water level — top up with dechlorinated water if needed\n6. Inspect plants for wilting, yellowing, or pest damage\n7. Verify pump is running and bell siphon is cycling properly\n\nEvening (5-6 PM):\n1. Second fish feeding (split daily ration into 2-3 meals)\n2. Observe fish behavior again — evening activity indicates health\n3. Remove any dead fish or plant material immediately\n\nWeekly:\n1. Full water test: pH, ammonia, nitrite, nitrate, KH, temperature\n2. Trim plant roots that may be blocking plumbing\n3. Clean pump intake filter/screen\n4. Harvest mature plants and replant seedlings\n5. Check for algae growth on fish tank walls\n\nMonthly:\n1. Deep-clean pump intake and plumbing connections\n2. Test source water for chlorine, pH, hardness\n3. Estimate fish biomass (sample 10 fish, average weight)\n4. Adjust feeding rate: 1.5-2% of estimated total biomass per day\n5. Inspect all plumbing for leaks or biofilm buildup",
        },
        {
          type: "code",
          text: "Water Quality Quick Reference\n──────────────────────────────────────────────\nParameter    | Ideal     | Acceptable | Danger Zone\n──────────────────────────────────────────────\npH           | 6.8-7.2   | 6.5-7.5    | <6.0 or >8.0\nAmmonia (TAN)| <0.5      | 0.5-1.0    | >1.0 mg/L\nNitrite      | <0.5      | 0.5-1.0    | >1.0 mg/L\nNitrate      | 5-40      | 0-80       | >200 mg/L\nDO           | 5-8       | 4-5        | <3 mg/L\nKH           | 80-150    | 50-200     | <50 (pH crash)\nTemp         | 24-28°C   | 20-30°C    | <18 or >35°C\n──────────────────────────────────────────────\n\nWhen pH drops below 6.5:\n  1. Add 1-2 handfuls crushed coral per 100L to grow bed\n  2. Add calcium hydroxide (hydrated lime): 1 tsp per 100L\n  3. Check KH — if <50 ppm, pH will crash again without intervention\n  4. Feed fish slightly more (more waste = more KH consumed)",
        },
        {
          type: "note",
          text: "The most common aquaponics failure is pH crash: nitrifying bacteria consume carbonate (KH) as their carbon source. When KH drops below 50 ppm, pH plummets below 6.0, killing the bacteria, which causes ammonia to spike, which kills the fish. Test KH weekly and keep it above 80 ppm with crushed coral or potassium bicarbonate.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=qDx_foP9HsM",
          caption: "Nitrogen in aquaponics explained — the nitrogen cycle and system health.",
          summary: "An explainer on nitrogen in aquaponics and the nitrogen cycle. It shows how waste becomes nutrients that keep the system healthy.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oklahoma State - Nitrification & Maintenance in Media-Bed Aquaponics",
              url: "https://extension.okstate.edu/fact-sheets/nitrification-and-maintenance-in-media-bed-aquaponics",
              note: "How the ammonia-to-nitrate bacterial cycle establishes and what to monitor during startup.",
            },
            {
              label: "Wongkiew 2017 - Nitrogen Transformations in Aquaponic Systems (review)",
              url: "https://www.sciencedirect.com/science/article/abs/pii/S0144860916301510",
              note: "Peer-reviewed analysis of how pH, oxygen and loading rate drive nitrogen conversion.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What does nitrate serve as in aquaponics?",
              options: [
                "Fish food that is toxic to plants",
                "Primary plant fertilizer produced by bacterial conversion",
                "Bacteria food that runs out quickly",
                "A pesticide for organic farming",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the most common cause of aquaponics system failure?",
              options: [
                "Fish eating plants",
                "Too many plants",
                "pH crash from depleted carbonate hardness",
                "Too much sunlight",
              ],
              answerIndex: 2,
            },
            {
              question: "How many grams of ammonia does 1 kg of fish produce per day?",
              options: [
                "0.1-0.5 g",
                "2-5 g",
                "20-50 g",
                "100+ g",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is KH (carbonate hardness) important in aquaponics?",
              options: [
                "It kills harmful bacteria",
                "It has no importance",
                "It feeds the fish",
                "It buffers pH — without it, pH crashes from bacterial acid production",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Fish & Plant Management",
      objectives: [
        "Remember — describe the stocking and planting practices in aquaponics.",
        "Understand — explain how the feed rate sets system productivity.",
        "Apply — manage stocking density, feeding, and plant nutrition together.",
        "Analyze — trace a plant deficiency back to the fish side of the system.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Fish Management in Aquaponics\n\nStocking Density Guidelines (grams of fish per liter of system water):\n- Conservative (beginner): 40-50 g/L → 50g fish per 1-1.25L\n- Moderate (intermediate): 80-100 g/L → 50g fish per 0.5-0.6L\n- Intensive (advanced): 150-200 g/L → 50g fish per 0.25-0.33L (requires heavy aeration and filtration)\n\nFeeding Protocol:\n- Feed 1-2% of total fish body weight per day, split into 2-3 meals\n- Protein: 32-35% for grower tilapia, 40-45% for fingerlings\n- FCR target: 1.4-1.8 (1.5 kg feed = 1 kg fish growth)\n- Feed only what fish consume in 5 minutes — remove uneaten food\n- Feeding rate rule: Decrease 0.1% BW/day for every 1°C below optimum\n\nFish Health Monitoring:\n✓ Healthy signs: Active swimming, surface feeding, bright colors, normal gill movement\n✗ Stress signs: Gasping at surface (low DO), clamped fins, flashing (parasites),\n  white spots (Ich), fin erosion (bacteria), lethargy, loss of appetite\n\nGrowth Expectations for Tilapia in Aquaponics:\n- 1g fingerling → 500g market fish in 6-8 months\n- Growth rate: 1-2g/day at 25-28°C with proper feeding\n- Harvest at 300-500g for home systems, 500-800g for commercial\n- Life expectancy in system: 2-3 years; maximum size 1-2 kg",
        },
        {
          type: "paragraph",
          text: "Plant Management in Aquaponics\n\nPlanting Protocol:\n- Start seedlings in rockwool cubes or peat plugs (NOT soil!)\n- Transplant to grow bed when seedling has 2-3 true leaves\n- Spacing: 15-20cm for leafy greens, 30-40cm for fruiting crops\n- Media-filled beds: Bury roots in clay pebbles, keep stem above media\n- NFT/DWC: Place in net pots with clay pebbles supporting stem\n\nBest Plants by Difficulty:\n\nEASY (Start Here — Low Nutrient Demand):\n- Lettuce, spinach, bok choy, watercress, kale\n- Grow time: 30-45 days | Fish density: 40-60 g/L sufficient\n- These plants thrive on the natural waste from modest fish populations\n\nINTERMEDIATE (Established System — Medium Nutrient Demand):\n- Tomatoes, peppers, cucumbers, eggplant, beans, Swiss chard\n- Grow time: 60-90 days | Fish density: 80-120 g/L needed\n- May need potassium and calcium supplementation (fish waste alone is insufficient)\n\nADVANCED (Heavy Fish Load — High Nutrient Demand):\n- Strawberries, root vegetables (radishes, carrots), squash, melons\n- Fish density: 120-200 g/L required\n- Need supplemental iron, calcium, potassium for fruit/root development\n\nCommon Plant Deficiencies in Aquaponics:\n- Yellow lower leaves: Nitrogen deficiency → increase fish or feeding\n- Yellow upper leaves / interveinal chlorosis: Iron deficiency → add chelated iron (Fe-DTPA)\n- Blossom end rot (tomatoes): Calcium deficiency → add calcium chloride\n- Purple leaf veins: Phosphorus deficiency → increase fish feeding\n- Brown leaf edges: Potassium deficiency → add potassium hydroxide",
        },
        {
          type: "code",
          text: "Fish-to-Plant Ratio Calculator\n───────────────────────────────────────────\nSystem: 1,000L fish tank + 1,000L media grow bed\nFish: 50 tilapia, average 300g = 15 kg total biomass\n\nAmmonia production: 15 kg × 4g TAN/kg/day = 60g TAN/day\nNitrate produced: ~60g NO3-/day (after bacterial conversion)\n\nPlant demand (lettuce, 50 heads):\n  N uptake: 50 heads × 1.2g N/head = 60g N/day\n  → System is BALANCED\n\nPlant demand (tomatoes, 12 plants):\n  N uptake: 12 plants × 3g N/head = 36g N/day\n  → 60g available, 36g used → NITRATE ACCUMULATES (test and water exchange)\n\nIf upgrading to 100 tilapia (30 kg biomass):\n  Ammonia: 120g TAN/day → 120g NO3-/day\n  → Can support 100 lettuce heads OR 40 tomato plants\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Never use soil-grown plants in aquaponics — soil introduces pathogens, fungi, and pests that can devastate both plants and fish. Start all seedlings in sterile media (rockwool, coco coir, or peat plugs) and rinse roots thoroughly before transplanting to the system.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=iUdsG8NS8pA",
          caption: "The best plants to grow in aquaponics.",
          summary: "A video on the best plants to grow in aquaponics. It shows which crops grow well in an aquaponic system.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO manual - Fish & Plant Production Management chapters",
              url: "https://openknowledge.fao.org/handle/20.500.14283/i4021e",
              note: "Stocking densities, feeding tables, crop selection and harvesting schedules in one reference.",
            },
            {
              label: "Oklahoma State - Principles (feeding-rate ratios)",
              url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics",
              note: "The feed-per-square-meter ratio that keeps fish, bacteria and plants in balance.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the target stocking density for moderate aquaponics?",
              options: [
                "80-100 g/L",
                "10-20 g/L",
                "500+ g/L",
                "150-200 g/L",
              ],
              answerIndex: 0,
            },
            {
              question: "Which plants are EASIEST for aquaponics beginners?",
              options: [
                "Tomatoes and peppers",
                "Lettuce, spinach, and herbs",
                "Carrots and potatoes",
                "Corn and wheat",
              ],
              answerIndex: 1,
            },
            {
              question: "What does interveinal chlorosis (yellowing between leaf veins) indicate in aquaponics?",
              options: [
                "Overwatering",
                "Nitrogen deficiency",
                "Iron deficiency — add chelated iron",
                "Too much fish waste",
              ],
              answerIndex: 2,
            },
            {
              question: "How much ammonia does 15 kg of tilapia produce per day?",
              options: [
                "300g",
                "60g (4g per kg body weight)",
                "15-25g",
                "0.5-1g",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Common Problems & Troubleshooting",
      objectives: [
        "Remember — list the common failures in aquaponic systems.",
        "Understand — explain how solids, oxygen, and temperature cascade into failures.",
        "Apply — run a troubleshooting sequence when plants or fish decline.",
        "Evaluate — judge which problems are emergencies versus manageable.",
      ],
      content: [
        {
          type: "paragraph",
          text: "System Cycling Problems\n\nProblem: Ammonia spike after adding fish\nCause: Insufficient bacterial colony (system not fully cycled)\nSolution: Immediately reduce feeding by 50%. Add a bacterial starter (Seachem Stability or similar). Test ammonia daily. If >2 mg/L, do a 50% water change with aged water. Continue testing until ammonia and nitrite both read 0.\n\nProblem: pH crashing (dropping below 6.0 within days)\nCause: Nitrifying bacteria consume carbonate (KH) as they process ammonia. In a new or heavily stocked system, KH depletes rapidly.\nSolution: Add crushed coral or oyster shells to the grow bed (2-3 handfuls per 100L). For emergency: add calcium hydroxide (hydrated lime) at 1 tsp per 100L. Test KH weekly — maintain above 80 ppm.\n\nProblem: High ammonia despite being cycled\nCause: Overfeeding, dead fish in tank, pump failure, or filter clogging\nSolution: Remove all dead matter. Reduce feeding. Clean pump intake. Do 30% water change. Test again in 12 hours.\n\nProblem: Algae bloom (green water in fish tank)\nCause: Excess light reaching nutrient-rich water\nSolution: Cover fish tank with opaque lid or paint exterior black. Add floating plants (water lettuce, duckweed) to compete. Accept small amounts — algae produces oxygen during the day.\n\nProblem: Plant nutrient deficiency despite good fish load\nCause: Plants need more iron, potassium, or calcium than fish waste provides\nSolution: Supplement with chelated iron (Fe-DTPA, 2mg/L), potassium hydroxide (for pH and K), and calcium chloride (for Ca). These are the only three supplements most aquaponics systems need.",
        },
        {
          type: "paragraph",
          text: "Pest & Disease Management\n\nPlant Pests:\n1. Aphids: Spray with diluted neem oil (5ml/L water), or introduce ladybugs\n2. Whiteflies: Yellow sticky traps + neem oil spray, check undersides of leaves\n3. Caterpillars/worms: Hand-pick, Bacillus thuringiensis (Bt) spray — safe for fish\n4. Fungus gnats: Reduce surface moisture, Bt dunks in standing water areas\n5. Spider mites: Increase humidity >60%, neem oil, introduce predatory mites\n\nFish Diseases:\n1. Ich (Ichthyophthirius — white spot disease):\n   - Raise water temperature to 30°C over 24 hours (accelerates parasite life cycle)\n   - Add aquarium salt at 3 g/L (0.3%) — dissolve completely before adding\n   - Remove carbon filter during treatment (it absorbs the salt)\n\n2. Fin Rot (Aeromonas/Columnaris):\n   - First treatment: Improve water quality (10-20% water change + increased aeration)\n   - Second treatment: Salt bath at 5 g/L for 10 minutes (dip, don't add to system)\n   - Severe: Antibiotic treatment (oxytetracycline in feed)\n\n3. Dropsy (bacterial kidney infection):\n   - Isolate affected fish immediately (highly contagious)\n   - Reduce stocking density, improve water quality\n   - Often fatal once symptoms are advanced — prevention is key\n\nPrevention Protocol:\n- Quarantine new plants: Dip in 3% hydrogen peroxide solution for 30 seconds\n- Never introduce soil or soil-grown plants directly to the system\n- Remove dead fish and plant material within hours\n- Maintain stable water parameters (ammonia, nitrite, pH, temperature)\n- Don't overstock — stress invites disease",
        },
        {
          type: "code",
          text: "Troubleshooting Decision Tree\n──────────────────────────────────────────────\nSymptom                    | First Check         | Action\n──────────────────────────────────────────────\nFish gasping at surface    | DO meter            | Aerate immediately\n                             |                     | Check pump is running\npH dropping rapidly         | KH test             | Add crushed coral/KOH\n                             |                     | Check feeding rate\nAmmonia > 1 mg/L           | Ammonia test        | Reduce feeding 50%\n                             |                     | Water change 30%\nNitrite > 1 mg/L           | Nitrite test        | Add salt 3g/L\n                             |                     | Increase aeration\nWhite spots on fish        | Visual inspection   | Temp to 30°C + salt\nPlants yellowing at base   | Visual inspection   | Add chelated iron\nPlants purple veins        | Visual inspection   | Increase fish feeding\nGreen water (algae)        | Light check         | Cover fish tank\nNo siphon cycling          | Bell siphon check   | Clean debris from bell\n──────────────────────────────────────────────\nGolden Rule: In aquaponics, 90% of problems\ntrace back to feeding too much or water quality.",
        },
        {
          type: "note",
          text: "Bacillus thuringiensis (Bt) is the safest pesticide for aquaponics — it's a naturally occurring bacterium that only kills caterpillars and mosquito larvae. It's completely safe for fish, plants, beneficial insects, and humans. Apply as a foliar spray in the evening (UV light degrades it within 48 hours).",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=paEbCyNH2Ok",
          caption: "Five common aquaponic mistakes and how to avoid them.",
          summary: "A video on five common aquaponic mistakes. It shows how to avoid mistakes that harm fish or plants.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NMSU CR680 - Water quality troubleshooting",
              url: "https://pubs.nmsu.edu/_circulars/CR680/",
              note: "Symptoms and fixes for ammonia spikes, low oxygen, pH drift and stalled plant growth.",
            },
            {
              label: "pH dynamics in aquaponic systems review (open access)",
              url: "https://www.mdpi.com/2071-1050/15/9/7137",
              note: "Why pH swings cause nutrient deficiencies and fish stress, and how to manage them.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the FIRST action when pH drops below 6.0 in aquaponics?",
              options: [
                "Drain the entire system",
                "Add chemical pH-up solution",
                "Add more fish",
                "Add crushed coral or calcium hydroxide to buffer KH and raise pH",
              ],
              answerIndex: 3,
            },
            {
              question: "How do you treat Ich (white spot disease) in aquaponics?",
              options: [
                "Raise temperature to 30°C and add aquarium salt at 3 g/L",
                "Add more plants to absorb the disease",
                "Stop feeding for a week",
                "Remove all fish and restart",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should you never introduce soil-grown plants to aquaponics?",
              options: [
                "Soil blocks sunlight",
                "Soil introduces pathogens, fungi, and pests that harm fish and plants",
                "Soil makes water too acidic",
                "It doesn't matter — soil is fine",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the safest pesticide to use in an aquaponics system?",
              options: [
                "Diazinon",
                "Malathion",
                "Bacillus thuringiensis (Bt) — safe for fish, plants, and beneficials",
                "Roundup",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Commercial Aquaponics & Business",
      objectives: [
        "Remember — list the revenue streams of a commercial aquaponic farm.",
        "Understand — explain the economics that make aquaponics succeed or fail.",
        "Apply — build a unit-economics model with fish and crop sales.",
        "Evaluate — judge the realistic payback of a commercial aquaponics investment.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Scaling to Commercial Production\nCommercial aquaponics combines high-density fish production with intensive plant growing in greenhouse or warehouse environments. The key difference from hobby systems is engineering precision, monitoring automation, and business planning.\n\nCommercial System Components:\n- Fish tanks: 10,000-50,000L polyethylene or fiberglass tanks\n- Biological filter: Moving bed biofilm reactor (MBBR) — 50-100L of media per 1,000L fish tank\n- Mechanical filter: Drum filter or swirl separator — removes solid waste before biofilter\n- Grow beds: DWC (raft) for maximum lettuce density, or NFT for herbs\n- UV sterilizer: 40W-80W for pathogen control in water return line\n- Greenhouse: 6-8mm twin-wall polycarbonate, heating/cooling, supplemental lighting\n- Automation: pH/DO/temp sensors, automatic feeders, water level controllers\n\nProduction Targets (Commercial):\n- Fish: 20-40 kg/m³ (tilapia in large tanks with RAS components)\n- Lettuce (DWC): 100-200 heads/m²/year (harvest every 30-35 days)\n- Herbs (NFT): 5-10 kg/m²/year\n- Tomatoes: 15-25 kg/m²/year\n- Revenue: $100-300/m²/year (lettuce-dominant systems)\n\nStartup Cost Estimates:\n- Small commercial (500m²): $30,000-80,000\n- Medium commercial (2,000m²): $100,000-300,000\n- Large commercial (5,000m²+): $500,000-2,000,000\n\nRevenue Model (Typical Commercial):\n- Fish sales: 40% of total revenue (tilapia, trout, or barramundi)\n- Vegetable sales: 50% of revenue (lettuce, herbs, tomatoes)\n- Educational tours/workshops: 10% (significant secondary income)",
        },
        {
          type: "paragraph",
          text: "Marketing & Sales Channels\n\nDirect-to-Consumer (Highest Margin):\n- Farmers markets: $4-8/head lettuce, $3-6/bunch herbs (60-80% margin)\n- CSA (Community Supported Agriculture) boxes: Weekly subscriptions, $25-50/box\n- Online ordering with local delivery: $5-8 delivery fee, minimum order $30\n- Farm gate sales: No overhead, 80-100% margin\n\nB2B (Highest Volume):\n- Restaurants: Premium for fresh, local, pesticide-free — $0.50-1.50/head lettuce\n- Hotels and resorts: Consistent supply contracts, monthly invoicing\n- Grocery stores: Branded, packaged greens with shelf life labels\n- Schools and hospitals: Bulk supply, government contracts\n- Food processors: Pre-washed salad mixes, herb bundles\n\nValue Proposition for Each Channel:\n- Freshness: Harvested within 24 hours (vs 5-14 days for transported produce)\n- Pesticide-free: Aquaponics = organic by design, zero synthetic chemicals\n- Year-round: Greenhouse production regardless of season\n- Traceable: Full supply chain transparency (QR code on packaging)\n- Sustainable: 90% less water, no soil degradation, low carbon footprint\n\nCertifications (Vary by Region):\n- Organic: Some jurisdictions certify aquaponics (USDA considers it for NOP)\n- GAP (Good Agricultural Practices): Required by many retailers\n- HACCP: Food safety management system\n- ISO 22000: International food safety standard",
        },
        {
          type: "code",
          text: "Commercial Aquaponics Business Model\n───────────────────────────────────────────\nSystem: 500m² greenhouse, DWC + NFT hybrid\n\nCapital Costs:\n  Greenhouse structure:      $25,000\n  Fish tanks (4× 10,000L):  $8,000\n  RAS equipment:            $12,000\n  DWC grow beds (300m²):    $15,000\n  NFT channels (100m²):     $5,000\n  Plumbing & electrical:    $8,000\n  Automation & monitoring:  $5,000\n  ─────────────────────────────\n  TOTAL STARTUP:            $78,000\n\nAnnual Operating Costs:\n  Fish feed (5,000 kg):     $4,000\n  Seedlings & seeds:        $2,000\n  Electricity (pumps, heat): $6,000\n  Labor (1.5 FTE):         $30,000\n  Packaging & delivery:     $5,000\n  Miscellaneous:            $3,000\n  ─────────────────────────────\n  TOTAL OPERATING:          $50,000\n\nAnnual Revenue:\n  Fish: 2,000 kg × $5/kg:   $10,000\n  Lettuce: 60,000 heads × $1: $60,000\n  Herbs: 500 kg × $8/kg:     $4,000\n  Tours/workshops:           $5,000\n  ─────────────────────────────\n  TOTAL REVENUE:             $79,000\n\nAnnual Profit: $79,000 - $50,000 = $29,000\nPayback Period: $78,000 ÷ $29,000 = 2.7 years\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Educational tours and workshops can generate 10-15% of revenue with minimal cost. Schools pay $5-10/student for guided tours; adult workshops ($50-100/person for 3-hour sessions) attract hobbyists and entrepreneurs. This income stream is recession-resistant and builds community support.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=cfJ6sKKOCR8",
          caption: "How profitable is aquaponics? The business case for commercial aquaponics.",
          summary: "A look at the business case for commercial aquaponics. It examines costs and potential profits for an aquaponic farm.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oklahoma State - Economics of Aquaponics",
              url: "https://extension.okstate.edu/fact-sheets/economics-of-aquaponics",
              note: "Enterprise structure: vegetables carry the profit while fish often break even.",
            },
            {
              label: "SARE GS13-125 - Economic Analysis of Commercial Aquaponic Production",
              url: "https://projects.sare.org/sare_project/gs13-125/",
              note: "Survey of working commercial farms on capital, operating costs and the path to profitability.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of revenue typically comes from vegetables in commercial aquaponics?",
              options: [
                "10-20%",
                "30-40%",
                "50-60%",
                "80-90%",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the key value proposition for restaurant buyers?",
              options: [
                "Exotic species they can't get elsewhere",
                "Organic certification only",
                "Cheapest produce available",
                "Freshly harvested within 24 hours, pesticide-free, local, year-round",
              ],
              answerIndex: 3,
            },
            {
              question: "How many heads of lettuce per m² per year can a commercial DWC aquaponics system produce?",
              options: [
                "500+ heads",
                "100-200 heads",
                "30-50 heads",
                "10-20 heads",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the typical payback period for a $78,000 commercial aquaponics startup?",
              options: [
                "2-3 years",
                "8-10 years",
                "3-6 months",
                "1 year",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
