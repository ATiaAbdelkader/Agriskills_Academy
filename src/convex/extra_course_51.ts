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

export const extraCourse51: ExtraCourse = {
  title: "Seaweed & Algae Farming",
  description: "Master ocean and freshwater farming of seaweed and microalgae. Learn cultivation techniques, harvesting, processing, and how to build a profitable aquafarming business with zero freshwater or fertilizer inputs.",
  category: "Livestock & Aquaculture",
  duration: "6 weeks",
  difficulty: "Beginner",
  priceCents: 0,
  durationMinutes: 35,
  order: 51,
  instructor: "Dr. Kai Nakamura",
  instructorTitle: "Academy Instructor",
  tags: ["seaweed", "algae", "aquaculture", "ocean farming", "blue economy"],
  modules: [
    {
      title: "Introduction to Seaweed Farming",
      objectives: [
        "Remember — describe seaweed farming and the main cultivated species.",
        "Understand — explain why seaweed needs no land, fresh water, or fertiliser.",
        "Apply — assess a coastline or site for seaweed suitability.",
        "Evaluate — judge the environmental claims made for seaweed farming.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Why Seaweed Farming?\nSeaweed is one of the fastest-growing, most sustainable food sources on Earth — and one of the few farming systems that requires zero freshwater, zero fertilizer, and zero arable land.\n\nGrowth & Environmental Advantages:\n- Growth rate: 30-60 cm per day (some kelp species)\n- Harvest cycle: 3-6 cuts per year (perpetual cropping)\n- CO2 absorption: 5-20× more per unit area than terrestrial forests\n- Nutrient uptake: Removes excess nitrogen and phosphorus from water\n- Ocean deacidification: Locally buffers pH by absorbing CO2\n- Biodiversity: Creates nursery habitat for 50-100+ marine species\n- Zero inputs: No freshwater, no fertilizer, no pesticides, no land\n\nGlobal Market Overview:\n- Market size: $16 billion (2023), growing 8-10% annually\n- Production: 35+ million wet tons/year globally\n- Dominated by Asia: China (57%), Indonesia (20%), South Korea (10%)\n- Fastest growth: Europe (+25% YoY) and Americas (+18% YoY)\n- Premium markets: Organic food, cosmetics, pharmaceuticals\n\nEight Major Application Sectors:\n1. Human food: Snacks, noodles, seasonings, salads, sushi wraps ($8B)\n2. Animal feed: Nutritional supplement improving livestock health ($2B)\n3. Fertilizer/biostimulant: Soil conditioner, micronutrient source ($1.5B)\n4. Cosmetics: Alginates, carrageenan, fucoxanthin in skincare ($1.2B)\n5. Bioplastics: Biodegradable packaging replacing petroleum plastics ($800M)\n6. Biofuel: Third-generation biofuel (no food-vs-fuel conflict) ($500M)\n7. Pharmaceuticals: Anti-inflammatory, antiviral, anticancer compounds ($400M)\n8. Thickening agents: Carrageenan, alginate, agar in processed food ($1.5B)\n\nKey Commercial Species:\n- Kelp (Saccharina latissima / Laminaria digitata): Largest, most versatile, 2-4m growth\n- Nori (Pyropia/Porphyra): Sushi wraps, highest food value, $15-40/kg dried\n- Gracilaria: Agar production, $3-8/kg dried, grows in tropical/subtropical\n- Sargassum: Animal feed, fertilizer, emerging biostimulant market\n- Undaria (wakame): Popular food species, $8-15/kg dried\n- Eucheuma/Kappaphycus: Carrageenan source, $1-3/kg dried, tropical\n- Spirulina (microalgae): 60-70% protein superfood, $20-80/kg dried\n- Chlorella: Chlorophyll-rich supplement, $30-100/kg dried",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=kmmjbGRlReA",
          caption: "Seaweed farming — an economic and sustainable opportunity.",
          summary: "A video on seaweed farming as an economic and sustainable opportunity for Europe. It shows why seaweed is being farmed.",
        },
        {
          type: "paragraph",
          text: "Getting Started — Site Selection & Setup\nEssential Equipment for Longline Seaweed Farm:\n1. Main longline rope: 10-12mm polypropylene or nylon ($0.50-1.00/m)\n2. Seed rope: 6-8mm twine seeded with spores ($1-3/m)\n3. Anchors: Concrete blocks (50-200 kg) or helical screw anchors ($50-200 each)\n4. Surface buoys: HDPE floats (25-60 cm diameter) ($10-30 each)\n5. Connecting hardware: Thimbles, shackles, swivels ($200-500 total)\n6. Harvest boat: Small skiff with flat work surface ($2,000-10,000)\n7. Harvest tools: Harvest knives, scissors, crates ($200-500)\n\nScale Reference:\n- Small pilot: 100m² (10m × 10m) — $1,000-3,000 setup\n- Small commercial: 1,000m² (100m × 10m) — $8,000-20,000 setup\n- Medium commercial: 5,000m² — $30,000-80,000 setup\n- Large commercial: 50,000m²+ — $200,000-1,000,000 setup\n\nSite Selection Criteria:\n- Water temperature: 5-20°C for kelp, 15-28°C for tropical species\n- Salinity: 25-35 ppt (parts per thousand)\n- Water clarity: Secchi depth >3m for adequate light penetration\n- Current: Moderate flow (0.1-0.5 m/s) delivers nutrients and prevents stagnation\n- Depth: 5-30 meters (longline depth adjustable)\n- Fetch: Protected from extreme wave action (<2m significant wave height)\n- Distance from shore: 200m-5km (regulatory and access considerations)\n- Water quality: Free from sewage discharge, agricultural runoff, industrial pollution\n- Permitting: Maritime zone permits, environmental impact assessment\n\nRegulatory Landscape:\n- US: Army Corps of Engineers permit + state coastal permit + FDA registration\n- Europe: Maritime spatial planning frameworks (varies by country)\n- Asia: Established permitting with annual renewal\n- Key regulation: Must demonstrate no impact on navigation, existing fisheries, or ecosystems",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO Manual on Seaweed Farming",
              url: "https://www.fao.org/4/ac416e/ac416e00.htm",
              note: "Comprehensive cultivation handbook covering site selection, species and methods.",
            },
            {
              label: "NOAA Fisheries - Seaweed Aquaculture",
              url: "https://www.fisheries.noaa.gov/national/aquaculture/seaweed-aquaculture",
              note: "Overview of the fastest-growing aquaculture sector: vertical farming, environmental benefits.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is a key environmental advantage of seaweed farming compared to terrestrial agriculture?", options: ["It grows faster than any land crop", "It eliminates all ocean pollution", "It produces more oxygen per hectare", "It requires zero freshwater, fertilizer, and arable land"], answerIndex: 3 },
          { question: "What water temperature range is suitable for most kelp species?", options: ["5-20°C", "0-2°C", "30-40°C", "25-35°C"], answerIndex: 0 },
          { question: "What is the minimum water clarity (Secchi depth) needed for productive seaweed farms?", options: ["<1 meter", ">3 meters", ">10 meters", "Clarity does not matter"], answerIndex: 1 },
          { question: "How much can kelp grow per day under optimal conditions?", options: ["100+ cm", "30-60 cm", "5-10 cm", "1-5 cm"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Cultivation Techniques",
      objectives: [
        "Remember — list the main cultivation methods: line, raft, and net.",
        "Understand — explain how species and water depth set the cultivation method.",
        "Apply — plan a cultivation cycle from seeding to harvest.",
        "Analyze — troubleshoot fouling, grazing, and detachment losses.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Seaweed Cultivation Systems — Detailed Comparison\n\n1. Longline Cultivation (Most Common, 70% of Global Production)\n   - Architecture: Horizontal mainline suspended 1-5m below surface by buoys\n   - Seed ropes hang vertically (droppers) at 30-50cm intervals\n   - Anchored to seabed with concrete blocks or screw anchors\n   - Mainline length: 50-200m per unit\n   - Advantages: Scalable, easy to harvest, adjustable depth\n   - Best for: Kelp, Gracilaria, Saccharina\n   - Yield: 10-30 kg wet weight per meter of mainline per season\n\n2. Floating Raft System (Traditional Asian Method)\n   - Bamboo or HDPE pipe rafts (3m × 6m typical)\n   - Seedlings attached to hanging lines (50-100 per raft)\n   - Anchored in place, moved for maintenance\n   - Popular in China, Japan, South Korea for Nori\n   - Advantages: Simple construction, proven technology\n   - Limitation: Labor-intensive, storm vulnerable\n   - Yield: 5-15 kg wet weight per raft per season\n\n3. Off-Bottom Cultivation\n   - Short vertical lines (1-2m) attached to seabed anchors\n   - Suitable for shallow coastal areas (2-5m depth)\n   - Lowest cost entry point\n   - Best for: Gracilaria, small-scale operations\n   - Limitation: Limited vertical growing space, tidal exposure\n   - Yield: 2-8 kg wet weight per anchor per season\n\n4. Land-Based Tank Systems (Microalgae & High-Value Species)\n   - Raceway ponds: 15-30cm deep, paddle wheel circulation\n   - Cost: $50-100/m² (pond), $200-500/m² (photobioreactor)\n   - Year-round production with temperature control\n   - Controlled environment eliminates weather risk\n   - Best for: Spirulina, Chlorella, Haematococcus, high-value extracts\n   - Yield: 10-100 g/m²/day depending on species and system\n\n5. Integrated Multi-Trophic Aquaculture (IMTA)\n   - Seaweed grown alongside fish and shellfish\n   - Seaweed absorbs waste nutrients from fish pens\n   - Mussels filter particulates, kelp absorbs dissolved nutrients\n   - Triple revenue: fish + shellfish + seaweed\n   - Emerging as the gold standard for sustainable aquaculture\n   - Pioneer operations: Cooke Aquaculture (Canada), Blue Horizon (Scotland)\n\nSeed Production & Seeding Methods:\n- Wild spore collection: Collect fertile fronds, release spores onto twine\n- Hatchery seed rope: Purchase pre-seeded from marine nurseries ($1-3/m)\n- Spore settlement: Twine coated with sticky solution (Irish moss extract)\n- Nursery phase: Grow seedlings in tanks or sheltered nursery lines (4-6 weeks)\n- Transfer: Move 10-30cm seedlings to ocean longlines\n- Timing: September-November seeding (temperate Northern Hemisphere)",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=JdBKVO8yYPE",
          caption: "Seaweed farming — benefits, cultivation methods and harvesting.",
          summary: "A guide to seaweed farming. It covers the benefits, cultivation methods, and how seaweed is harvested.",
        },
        {
          type: "paragraph",
          text: "Farm Management & Growth Optimization\nGrowing Season Calendar (Temperate Northern Hemisphere):\n- September-October: Seed collection and nursery phase\n- November: Transfer seedlings to ocean longlines\n- December-January: Rapid growth period (30-60 cm/day)\n- February-March: Maximum biomass, nutrient storage\n- April-May: Harvest window (before reproductive structures)\n- June-August: Rest period (farm cleared for summer)\n\nDepth Management:\n- Winter (low light): Keep lines shallow (1-2m) to maximize light\n- Spring (high light): Lower lines to 3-5m to prevent UV damage\n- Temperature response: Move deeper if water >18°C (thermal stress)\n- Nutrient limitation: Move deeper where nutrients concentrate\n- Adjustment frequency: Every 2-4 weeks based on conditions\n\nWater Quality Monitoring Protocol:\n- Temperature: Daily via waterproof thermometer or data logger\n- Salinity: Weekly with refractometer (target: 28-33 ppt)\n- Dissolved nutrients (N, P): Monthly via water kits or lab\n- Chlorophyll-a: Monthly (proxy for competing phytoplankton)\n- Water clarity (Secchi): Weekly during growing season\n- pH: Monthly (target: 7.8-8.3)\n\nCommon Challenges & Solutions:\n1. Biofouling (barnacles, bryozoans, epiphytic algae)\n   - Solution: Clean lines every 2-3 weeks, use anti-fouling copper mesh wraps\n2. Storm damage\n   - Solution: Redundant anchoring, storm-resistant knots, harvest before storms\n3. Sea urchin grazing\n   - Solution: Exclude urchins from farm area with physical barriers\n4. Disease (ice-ice disease in Kappaphycus)\n   - Solution: Improve water circulation, reduce density, harvest early\n5. Temperature stress (>20°C for cold-water species)\n   - Solution: Move deeper, switch to warm-water species in summer\n6. Nutrient limitation in spring\n   - Solution: Move to nutrient-rich zones, integrate with fish farms",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Evolution Road of Seaweed Aquaculture (open access)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7560192/",
              note: "Review of offshore, onshore and integrated cultivation technologies.",
            },
            {
              label: "FAO - Seaweed production systems and SDGs (open knowledge)",
              url: "https://openknowledge.fao.org/handle/20.500.14283/cb3938en",
              note: "How seaweed aquaculture supports sustainable development goals.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which cultivation system accounts for approximately 70% of global seaweed production?", options: ["Land-based tanks", "Floating rafts", "Longline cultivation", "Off-bottom systems"], answerIndex: 2 },
          { question: "Why should seaweed farm lines be kept shallow in winter?", options: ["Shallows are warmer", "Nutrients are only in shallow water", "To avoid storms", "Low winter light requires shallow placement to maximize photosynthesis"], answerIndex: 3 },
          { question: "What is the primary purpose of Integrated Multi-Trophic Aquaculture (IMTA)?", options: ["Growing seaweed with fish and shellfish so waste nutrients from one species feed another", "Using artificial light", "Eliminating the need for harvesting", "Reducing farm costs"], answerIndex: 0 },
          { question: "What is the recommended approach when ice-ice disease appears in Kappaphycus farms?", options: ["Apply chemical treatment", "Improve water circulation, reduce density, and harvest early", "Increase stocking density", "Move farm to deeper water only"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Harvesting & Processing",
      objectives: [
        "Remember — describe harvest timing and handling for seaweed.",
        "Understand — explain how drying and processing set product quality.",
        "Apply — harvest, dry, and grade seaweed to market specification.",
        "Evaluate — choose between food, feed, and extract product paths.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvesting Methods — Detailed Guide\n\n1. Cut-and-Come-Again (Sustainable Method)\n   - Cut fronds 20-30cm above the holdfast/attachment point\n   - Leave base intact for regrowth\n   - 2-3 harvests per season from same plants\n   - Best for: Kelp, large brown seaweeds\n   - Labor: 50-100 kg/person/day\n   - Sustainability: High — plant survives and regrows\n\n2. Whole-Plant Harvest\n   - Remove entire plant including holdfast\n   - One harvest per season, then re-seed\n   - Best for: Nori (re-seeded annually), small species\n   - Labor: 100-200 kg/person/day\n   - Sustainability: Moderate — requires annual re-seeding\n\n3. Mechanical Harvesting\n   - Boat-mounted cutting machines harvest entire longlines\n   - Capacity: 5-20 wet tons per day\n   - Best for: Large commercial operations, Gracilaria\n   - Cost: $100,000-500,000 for harvesting vessel\n   - Labor: 2-3 crew for 5-20 tons/day\n\nHarvest Timing Optimization:\n- Optimal harvest: When fronds reach 1-2m length (maximum biomass)\n- Pre-reproductive: Harvest before sporophyll development (spores reduce quality)\n- Nutrient peak: Late winter/early spring (highest mineral content)\n- Avoid: Summer (dieback, low quality, biofouling)\n- Test: Dry matter content >15% = ready; <12% = underdeveloped\n\nPost-Harvest Handling (Critical Quality Window):\n1. Rinse immediately with clean seawater (removes sand, epiphytes)\n2. Sort by species, quality grade, and size\n3. Process within 4-6 hours for fresh sale\n4. If delay: spread thin on drying racks or refrigerate at 2-4°C\n5. Never pile wet seaweed (heat builds, quality degrades in hours)\n\nFresh Shelf Life:\n- Ambient (20°C): 6-12 hours\n- Refrigerated (2-4°C): 5-7 days\n- Vacuum-packed refrigerated: 10-14 days\n- Frozen (-18°C): 6-12 months\n- Air-dried (<12% moisture): 1-2 years\n- Freeze-dried: 2-3 years",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ivaeyIEDCVE",
          caption: "How seaweed is farmed and processed into snacks.",
          summary: "A look at how seaweed is farmed and processed into snacks. It shows the steps from ocean farm to finished product.",
        },
        {
          type: "paragraph",
          text: "Processing Methods & Value Chain\n\n1. Fresh Sale (Highest Margin per kg, Limited Scale)\n   - Wash, trim, package in sealed bags with seawater mist\n   - Delivery to restaurants/markets within 24 hours\n   - Price: $8-20/kg fresh (local restaurant supply)\n   - Requires: Cold chain, daily delivery logistics\n   - Best for: Local food scene, high-end restaurants\n\n2. Sun Drying (Lowest Cost, Weather Dependent)\n   - Spread on nets or racks in direct sunlight\n   - Duration: 2-5 days depending on climate\n   - Turn daily for even drying\n   - Target moisture: <12% (break test — should snap, not bend)\n   - Cost: $0.10-0.30/kg (minimal equipment)\n   - Risk: Rain, dust contamination, inconsistent quality\n\n3. Mechanical Dehydration (Consistent Quality)\n   - Tray or tunnel dehydrator at 40-60°C\n   - Duration: 6-12 hours\n   - Energy cost: $0.50-1.50/kg dried\n   - Advantages: Year-round, consistent, food-safe\n   - Equipment cost: $5,000-30,000 depending on capacity\n\n4. Freeze-Drying (Premium Quality, Highest Cost)\n   - Freeze to -40°C, then sublimate under vacuum\n   - Preserves color, flavor, and nutritional content best\n   - Cost: $5-15/kg processed\n   - Price premium: 3-5× above air-dried\n   - Best for: High-value species, cosmetics-grade material\n\nValue Chain Economics:\n| Product Form           | Price Range      | Margin  | Market                    |\n|----------------------|-----------------|---------|---------------------------|\n| Fresh (local)         | $8-20/kg        | 60-80%  | Restaurants, markets       |\n| Air-dried (bulk)      | $5-15/kg        | 40-60%  | Processors, exporters     |\n| Food-grade flakes     | $15-40/kg       | 50-70%  | Retail, food service      |\n| Seasoned snacks       | $30-80/kg       | 60-75%  | Retail, online            |\n| Cosmetic extract      | $100-500/kg     | 70-85%  | Cosmetics manufacturers   |\n| Pharmaceutical grade  | $200-1,000/kg   | 75-90%  | Pharma companies          |\n| Carrageenan/alginate  | $3-8/kg         | 30-50%  | Industrial food additive  |\n\nQuality Standards & Certification:\n- Heavy metal testing: Pb <2 ppm, As <1 ppm, Cd <1 ppm, Hg <0.1 ppm\n- Microbial limits: TVC <100,000 CFU/g, coliforms <100 CFU/g\n- Moisture content: <12% for dried products\n- Pesticide-free verification (test annually)\n- Food safety: HACCP or SQF certification for food sales\n- Organic: USDA NOP or EU organic for premium pricing (+20-40%)",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMaine Sea Grant - Sustainable post-harvest processing",
              url: "https://seagrant.umaine.edu/ums_research/e-17-01-sustainable-post-harvest-processing-and-value-addition-of-cultured-seaweed/",
              note: "Drying, blanching and freezing systems for seaweed biomass.",
            },
            {
              label: "Effective Methods for Harvesting and Drying Seaweeds",
              url: "https://agriculture.institute/fish-by-products-waste-utilization/harvesting-drying-seaweeds-methods/",
              note: "The most critical post-harvest step: reducing moisture to halt microbial activity.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why must wet seaweed never be piled in large heaps after harvesting?", options: ["It weighs too much to move", "It attracts predators", "Heat builds up from microbial activity and quality degrades within hours", "It changes color"], answerIndex: 2 },
          { question: "What moisture content target indicates properly dried seaweed?", options: ["<5%", "<12%", "<25%", "<50%"], answerIndex: 1 },
          { question: "Which processing method preserves the highest nutritional quality and commands the largest price premium?", options: ["Salting and fermenting", "Sun drying", "Mechanical dehydration", "Freeze-drying"], answerIndex: 3 },
          { question: "What is the maximum allowed lead (Pb) concentration for food-grade seaweed?", options: ["0.1 ppm", "2 ppm", "5 ppm", "10 ppm"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Microalgae Cultivation",
      objectives: [
        "Remember — define microalgae and list the main cultivated strains.",
        "Understand — explain the difference between open ponds and photobioreactors.",
        "Apply — manage a culture for light, nutrients, and harvest.",
        "Analyze — diagnose a culture crash from its colour and oxygen signs.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Microalgae — The Tiny Powerhouses\nMicroalgae are single-celled photosynthetic organisms 2-200 μm in diameter. Despite their size, they produce more protein, lipids, and bioactive compounds per unit area than any terrestrial crop.\n\nTop Commercial Microalgae Species:\n1. Spirulina (Arthrospira platensis)\n   - Protein: 60-70% dry weight (highest of any food)\n   - Contains B12, iron, GLA fatty acids\n   - Market price: $20-80/kg dried powder\n   - Growth: pH 8-11 (alkaline, few competitors)\n   - Best systems: Open raceway ponds\n\n2. Chlorella vulgaris\n   - Protein: 50-60%, chlorophyll-rich\n   - Market price: $30-100/kg dried\n   - Unique: Cell wall must be broken for digestibility\n   - Best systems: Closed photobioreactors\n\n3. Dunaliella salina\n   - Beta-carotene: 10% dry weight (natural colorant)\n   - Market price: $300-500/kg (beta-carotene extract)\n   - Grows in hypersaline environments (no competitors)\n   - Best systems: Open salt ponds\n\n4. Haematococcus pluvialis\n   - Astaxanthin: 1-5% dry weight (powerful antioxidant)\n   - Market price: $3,000-7,000/kg (astaxanthin extract)\n   - Two-phase lifecycle: green (growth) → red (stress)\n   - Best systems: Closed PBR → open pond stress phase\n\n5. Nannochloropsis spp.\n   - EPA omega-3: 25-35% of total fatty acids\n   - Market price: $15-40/kg dried\n   - Primary use: Aquaculture live feed\n   - Best systems: Closed PBR or greenhouses\n\nCultivation Systems — Deep Dive:\n\nOpen Raceway Ponds:\n- Design: Oval channel, 15-30cm deep, 5-50m diameter\n- Circulation: Paddle wheel (0.2-0.5 m/s)\n- Cost: $50-100/m² to build, $5-15/m²/year to operate\n- Productivity: 10-20 g/m²/day\n- Advantage: Low cost, easy to scale\n- Disadvantage: Evaporation, contamination, weather dependent\n\nClosed Photobioreactors (PBR):\n- Design: Tubular (horizontal or vertical), flat panel, or column\n- Volume: 100-100,000 liters per unit\n- Cost: $200-500/m² to build, $20-50/m²/year to operate\n- Productivity: 20-50 g/m²/day\n- Advantage: Controlled, less contamination, higher density\n- Disadvantage: High capital cost, biofouling, oxygen buildup\n\nHeterotrophic Fermentation:\n- Design: Stainless steel fermenters (no light required)\n- Carbon source: Glucose, glycerol, or waste sugars\n- Cost: $100-300/m² equivalent\n- Productivity: 50-100 g/m²/day equivalent\n- Advantage: Year-round, high density, consistent\n- Disadvantage: Requires organic carbon (not photosynthetic)\n- Best for: Large-volume Chlorella, spirulina production",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=UfG8Cbpw2Po",
          caption: "Modern spirulina farming — microalgae cultivation and harvest.",
          summary: "A video on modern spirulina farming. It shows how microalgae are cultivated and harvested in a greenhouse.",
        },
        {
          type: "paragraph",
          text: "Microalgae Production Process — Step by Step\n\nStep 1: Culture Initiation (Week 1-2)\n- Obtain axenic (pure) culture from supplier ($50-200 per strain)\n- Grow in Erlenmeyer flask (1-5L) with autoclaved media\n- Conditions: 25°C, 12h light/dark cycle, gentle shaking\n- Monitor: Growth rate, contamination, pH\n\nStep 2: Scale-Up (Week 2-4)\n- Transfer to carboy or small tank (10-50L)\n- Maintain same growth conditions\n- Inoculation rate: 10-20% of new volume\n- Scale-up ratio: 10× per step (5L → 50L → 500L → 5,000L)\n\nStep 3: Production Scale (Week 4+)\n- Transfer to raceway pond, PBR, or fermenter\n- Optimize growth conditions for target compound\n- Monitor daily: pH, temperature, OD (optical density), contamination\n- Harvest at late exponential phase for best composition\n\nStep 4: Harvesting (3 Methods Compared)\n| Method         | Cost/kg  | Speed    | Quality | Scalability |\n|---------------|---------|----------|---------|-------------|\n| Flocculation  | $0.50-2  | Hours    | Good    | High        |\n| Centrifugation| $2-10    | Minutes  | Best    | Moderate    |\n| Filtration    | $1-5     | Minutes  | Good    | Moderate    |\n\nFlocculation detail: Add pH adjustment (raise to 10-11) or chemical flocculant (chitosan, ferric chloride). Algae clumps settle in 1-2 hours. Collect sediment.\n\nStep 5: Drying & Processing\n- Spray drying: Most common commercial method ($2-5/kg)\n  - Inlet temp: 150-200°C, outlet: 60-80°C\n  - Produces fine, uniform powder\n- Freeze drying: Premium quality ($5-15/kg)\n  - Preserves heat-sensitive compounds (astaxanthin, enzymes)\n- Sun drying: Lowest cost ($0.10-0.50/kg)\n  - Only suitable for robust species (Spirulina)\n\nStep 6: Quality Control\n- Cell count: Hemocytometer or flow cytometry\n- Protein content: Kjeldahl or Dumas combustion\n- Lipid content: Soxhlet extraction or NMR\n- Contamination: Microscopy + plating on selective media\n- Heavy metals: ICP-MS analysis\n- Microcystin testing: Critical for spirulina (toxic cyanobacteria contamination)",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Tan 2020 - Review on microalgae cultivation and harvesting",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6999644/",
              note: "Open pond vs photobioreactor: 602-citation comprehensive comparison.",
            },
            {
              label: "Narala 2016 - PBR vs open pond for lipid production",
              url: "https://www.frontiersin.org/journals/energy-research/articles/10.3389/fenrg.2016.00029/full",
              note: "Pilot-scale hybrid system comparing growth in closed vs open systems.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which microalgae species contains the highest protein content by dry weight?", options: ["Spirulina (60-70%)", "Dunaliella (30-40%)", "Nannochloropsis (20-30%)", "Chlorella (50-60%)"], answerIndex: 0 },
          { question: "What is the recommended scale-up ratio when transitioning microalgae cultures to the next size?", options: ["2× per step", "5× per step", "10× per step", "100× per step"], answerIndex: 2 },
          { question: "Why must microalgae cultures be harvested at late exponential phase?", options: ["Cells are largest at this stage", "Growth rate and target compound concentration are both optimal", "Contamination risk is lowest", "Water content is minimal"], answerIndex: 1 },
          { question: "What is the most common commercial drying method for microalgae powder?", options: ["Freeze-drying", "Spray drying", "Vacuum drying", "Sun drying"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Business & Marketing",
      objectives: [
        "Remember — list the market segments for seaweed products.",
        "Understand — explain the cost structure of a seaweed operation.",
        "Apply — build a unit-economics model for a chosen product.",
        "Create — design a market entry plan for a seaweed product.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Seaweed Business Models — Revenue Analysis\n\nModel 1: Raw Material Sales (Entry-Level)\n- Sell fresh or dried seaweed to processors and aggregators\n- Revenue: $1-5/kg fresh, $5-15/kg dried (bulk)\n- Volume needed: 50+ wet tons/year for viable income\n- Margin: 30-50% after production costs\n- Risk: Low (established market, price takers)\n- Best for: New farmers building experience and cash flow\n\nModel 2: Value-Added Food Products (Mid-Margin)\n- Seasoned seaweed snacks: $30-80/kg retail\n- Seaweed noodles/pasta: $15-40/kg retail\n- Seaweed seasoning flakes: $25-60/kg retail\n- Dried nori sheets: $40-120/kg retail\n- Startup equipment: Dehydrator, seasoning station, packaging ($10,000-50,000)\n- Margin: 60-75% (premium pricing)\n- Best for: Farmers with food production interest and local market access\n\nModel 3: Ingredient Supply (High-Margin, High-Barrier)\n- Cosmetic-grade extracts: $100-500/kg\n- Pharmaceutical intermediates: $200-1,000/kg\n- Carrageenan/alginate feedstock: $3-8/kg (volume game)\n- Requires: HACCP certification, lab testing, supply agreements\n- Margin: 70-85% (certified quality premium)\n- Best for: Established operations with processing infrastructure\n\nModel 4: Agritourism & Education (Supplementary Revenue)\n- Farm tours: $30-80/person (2-hour experience)\n- Seaweed workshops: $50-150/person (half-day hands-on)\n- Corporate retreats: $2,000-10,000/day\n- Annual revenue potential: $20,000-100,000 (supplemental)\n- Advantages: Low marginal cost, strong marketing channel\n\nModel 5: Ecosystem Services (Emerging Revenue)\n- Carbon credits: $10-30/ton CO2 (seaweed sinks carbon)\n- Nutrient offset payments: $5-20/ton nitrogen removed\n- Water quality improvement payments from coastal municipalities\n- Biodiversity credits: Emerging market, $50-200/hectare/year\n- Regulatory framework still developing, but growing fast\n\nStartup Budgets by Scale:\n| Scale           | Setup Cost   | Annual Revenue | Break-Even |\n|----------------|-------------|---------------|------------|\n| Pilot (100m²)   | $3,000-8,000 | $5,000-15,000 | Year 1-2   |\n| Small (1,000m²) | $15,000-40,000| $30,000-80,000| Year 2-3   |\n| Medium (5,000m²)| $50,000-150,000| $100,000-300,000| Year 2-4 |\n| Commercial (50K+)| $200,000-1M | $500,000-2M  | Year 3-5   |",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=e7H7FCdq3-I",
          caption: "Seaweed becomes a booming business in India's blue economy.",
          summary: "A France 24 report on seaweed becoming a growing business in India's blue economy. It shows how farmers and firms use seaweed.",
        },
        {
          type: "paragraph",
          text: "Marketing & Sales Channels\n\nDirect Sales (Highest Margin):\n- Farmers markets: $8-20/kg fresh, $15-40/kg dried\n- Restaurant partnerships: Chef collaborations, custom species/growth\n- Online store: Dried products, seasonings, supplements (30-50% of sales)\n- CSA (Community Supported Agriculture): Weekly seaweed shares ($25-50/week)\n- Farm stand: On-site retail with tastings\n\nB2B Wholesale:\n- Food manufacturers: Bulk dried seaweed for ingredient processing\n- Cosmetic companies: Cosmetic-grade extracts and powders\n- Animal feed mills: Nutritional supplement blending\n- Fertilizer companies: Biostimulant and soil conditioner supply\n- Contract volumes: Typically 1-50 tons/year, negotiated annually\n\nCertifications That Open Markets:\n- Organic certification: +20-40% price premium\n- HACCP/SQF food safety: Required for food manufacturer sales\n- ASC-MSC seaweed standard: International sustainability certification\n- Kosher/Halal: Opens religious dietary markets\n- Non-GMO Project Verified: Consumer trust signal\n\nMarketing Strategies:\n- Story-driven branding: Ocean health, zero-input sustainability\n- Nutritional education: High protein, mineral-rich, low-calorie\n- Chef partnerships: Menu features, recipe development\n- Social media: Underwater farm footage, harvest process videos\n- Seafood trade shows: IFAT, Seafood Expo, Natural Products Expo\n- Sample programs: Free tasting at farmers markets and events\n\nIndustry Challenges & Risk Mitigation:\n1. Weather and storm damage\n   - Mitigation: Insurance, redundant anchoring, diversified sites\n2. Regulatory uncertainty\n   - Mitigation: Engage with policy makers, join industry associations\n3. Market education (consumer unfamiliarity)\n   - Mitigation: Tastings, recipe cards, chef endorsements\n4. Processing infrastructure gaps\n   - Mitigation: Partner with existing facilities, shared processing hubs\n5. Seasonal production variability\n   - Mitigation: Multiple species with staggered seasons, preserved inventory",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Webb 2023 - Seaweed and food security in low- and middle-income countries",
              url: "https://www.sciencedirect.com/science/article/pii/S2211912423000160",
              note: "$16.6B global market value and processing trade pathways.",
            },
            {
              label: "NOAA Podcast - Seaweed aquaculture environmental & economic value",
              url: "https://www.fisheries.noaa.gov/podcast/seaweed-miracle-macroalgae-major-economic-and-environmental-value",
              note: "Fertilizers, animal feed, cosmetics and carbon benefits.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which business model offers the highest profit margin for seaweed products?", options: ["Bulk raw material sales (30-50%)", "Value-added food products (60-75%)", "Cosmetic and pharmaceutical ingredient supply (70-85%)", "Agritourism supplements (40-60%)"], answerIndex: 2 },
          { question: "What certification typically commands the largest price premium for seaweed products?", options: ["ISO 9001 quality management", "Carbon neutral certification", "Fair Trade certification", "Organic certification (+20-40%)"], answerIndex: 3 },
          { question: "What is the typical break-even timeline for a medium-scale (5,000m²) seaweed farm?", options: ["Year 2-4", "Year 7-10", "Within 6 months", "Year 1"], answerIndex: 0 },
          { question: "Which emerging revenue stream involves payments from coastal municipalities for water quality improvement?", options: ["Carbon credits", "Nutrient offset payments", "Biodiversity credits", "Insurance claims"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Environmental Impact & Sustainability",
      objectives: [
        "Remember — list the environmental benefits and risks of seaweed farming.",
        "Understand — explain how seaweed farms affect local water and ecosystems.",
        "Apply — plan a farm to maximise benefits and minimise risks.",
        "Evaluate — judge the carbon and nutrient-credit claims of seaweed farming.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Environmental Benefits — The Science of Ocean Restoration\n\n1. Carbon Sequestration (Climate Mitigation)\n- Seaweed absorbs 5-20× more CO2 per hectare than terrestrial forests\n- When fronds sink to deep ocean (>1,000m), carbon is stored for centuries\n- 'Blue carbon' recognized by IPCC as climate solution\n- Potential: If 1% of ocean farmed, could offset 5% of global CO2 emissions\n- Carbon credit potential: 1-5 tons CO2/ha/year\n- Growing evidence: Deep-water kelp exports 20-40% of fixed carbon to deep ocean\n\n2. Ocean Deacidification (Local pH Buffering)\n- Seaweed absorbs CO2, locally raising pH by 0.1-0.3 units\n- Protects adjacent coral reefs and shellfish beds\n- Creates 'halo effect' — beneficial impact extends 100-500m beyond farm\n- Measured impact: Oyster hatcheries near kelp farms report 20-30% survival improvement\n\n3. Nutrient Bioremediation (Water Quality)\n- Absorbs 30-80% of excess nitrogen and phosphorus in surrounding water\n- Reduces eutrophication (algal blooms, dead zones)\n- One hectare of kelp removes nitrogen equivalent to sewage from 1,000 people\n- Used in Maine and Norway to offset aquaculture nutrient loading\n\n4. Marine Biodiversity Enhancement\n- Seaweed farms create structured habitat in open water\n- Documented species increases: 50-100+ fish and invertebrate species\n- Nursery function: Juvenile fish survival 3-5× higher near kelp farms\n- Shelter effect: Reduces wave energy, creating calmer microhabitats\n\n5. Zero-Input Production (Resource Efficiency)\n- Zero freshwater consumption (uses seawater)\n- Zero fertilizer inputs (absorbs ocean nutrients)\n- Zero pesticide requirements (marine environment)\n- Zero land use change (ocean-based)\n- Carbon footprint: 0.2-0.5 kg CO2e/kg dried (vs 5-20 kg for terrestrial crops)",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=6GchLfXTgII",
          caption: "3D ocean farming — regenerative seaweed farming at sea.",
          summary: "A video on 3D ocean farming. It shows how regenerative seaweed farming works at sea.",
        },
        {
          type: "paragraph",
          text: "Regenerative Ocean Farming — The IMTA Vision\n\nIntegrated Multi-Trophic Aquaculture (IMTA):\nThe gold standard for restorative ocean farming — combining species from different trophic levels to create a balanced, self-sustaining system.\n\nThe Three-Component IMTA Model:\n1. Finfish (fed): Salmon, cod, or barramundi\n   - Produces waste: dissolved nutrients (N, P) + particulate organic matter\n   - Revenue: Fish sale ($8-15/kg)\n\n2. Shellfish (extractive): Mussels, oysters, scallops\n   - Filters particulate matter from fish waste\n   - Improves water clarity 30-50%\n   - Revenue: Shellfish sale ($5-12/kg)\n\n3. Seaweed (extractive): Kelp, Gracilaria, Palmaria\n   - Absorbs dissolved nutrients (N, P) from fish waste\n   - Produces oxygen for surrounding water\n   - Revenue: Seaweed sale ($3-15/kg dried)\n\nResult:\n- 60-80% of fish waste nutrients captured by extractive species\n- Water quality maintained or improved vs pre-farm conditions\n- Triple revenue from single ocean site\n- Carbon-negative overall system\n\nReal-World IMTA Examples:\n- Cooke Aquaculture (New Brunswick, Canada): Salmon + mussels + kelp, 500+ hectares\n- Scottish Sea Farms (Scotland): Salmon + scallops + kelp\n- Blue Horizon (Faroe Islands): Salmon + mussels + seaweed\n- Anderson Sea Farms (Maine, USA): Small-scale IMTA model farm\n\nScalability Vision:\n- Global ocean area: 361 million km²\n- Even 0.01% ocean farmed = 36,000 km² (size of Belgium)\n- Potential production: 1 billion wet tons/year\n- Could replace 20-30% of land-based animal feed\n- Could sequester 2-5% of global CO2 emissions\n- Could produce protein for 1 billion people\n\nThe Blue Economy Promise:\n- Seaweed farming creates 10-30 jobs per hectare (vs 1-2 for most agriculture)\n- Coastal community revitalization: Fishing villages diversify income\n- Food security without competing for arable land\n- Climate adaptation: Farms buffer coastlines from wave energy\n- Ocean health restoration: From extractive to regenerative relationship\n\nPolicy & Investment Outlook:\n- EU: Blue Deal strategy committing billions to sustainable aquaculture\n- US: NOAA aquaculture development initiative (expanding permitting pathways)\n- Investment: $500M+ invested in ocean farming startups since 2020\n- Insurance: Marine aquaculture insurance products now available\n- Research: 200+ universities studying seaweed cultivation globally",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Pessarrodona 2024 - Carbon removal by seaweed farming",
              url: "https://www.sciencedirect.com/science/article/pii/S0048969724006624",
              note: "115-citation meta-review: state of knowledge on climate mitigation.",
            },
            {
              label: "The Nature Conservancy - Seaweed as a climate solution",
              url: "https://www.nature.org/en-us/what-we-do/our-insights/perspectives/blue-carbon-seaweed-nature-based-climate-solution/",
              note: "Replacing carbon-intensive products with seaweed-derived materials.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "How much more CO2 can seaweed absorb per hectare compared to terrestrial forests?", options: ["The same amount", "2-3× more", "5-20× more", "50-100× more"], answerIndex: 2 },
          { question: "In an IMTA system, what role do mussels and oysters play?", options: ["They absorb dissolved nitrogen", "They provide shelter for juvenile fish", "They produce waste nutrients", "They filter particulate matter from fish waste"], answerIndex: 3 },
          { question: "What is the 'halo effect' of seaweed farms on surrounding ecosystems?", options: ["Beneficial pH buffering and water quality improvements extend 100-500m beyond the farm", "Light levels increase dramatically", "Predator species are attracted to the area", "Farms create toxic zones"], answerIndex: 0 },
          { question: "How many jobs per hectare can seaweed farming create compared to conventional agriculture?", options: ["100+ jobs (massive)", "10-30 jobs (significantly more)", "1-2 jobs (same)", "0.5-1 jobs (fewer)"], answerIndex: 1 }
        ] },
      ],
    },
  ],
};
