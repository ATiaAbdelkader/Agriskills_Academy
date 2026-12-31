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

export const extraCourse47: ExtraCourse = {
  title: "Regenerative Agriculture",
  description: "Learn farming practices that restore soil health, sequester carbon, increase biodiversity, and build climate resilience. Master no-till, cover crops, composting, holistic grazing, and integrated pest management.",
  category: "Sustainable Agriculture",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 41,
  order: 47,
  instructor: "Dr. Sarah Lindholm",
  instructorTitle: "Academy Instructor",
  tags: ["regenerative", "soil health", "carbon sequestration", "no-till", "cover crops"],
  modules: [
    {
      title: "Regenerative Agriculture Principles",
      objectives: [
        "Remember — state the core principles of regenerative agriculture.",
        "Understand — explain how the principles rebuild soil and ecosystem function.",
        "Apply — assess a farm against the regenerative principles.",
        "Evaluate — judge which principle gives the fastest measurable improvement.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Regenerative Agriculture?\nRegenerative agriculture is a system of farming principles that aims to rehabilitate and enhance the entire ecosystem of the farm — soil, water cycles, biodiversity, and community — rather than merely sustaining current conditions. It goes beyond 'sustainable' (which means maintaining the status quo) to actively improving the land.\n\nHistorical Context: The principles were formalized by The Rodale Institute (founded 1981) through their Farming Systems Trial — the longest-running side-by-side comparison of organic and conventional farming in North America. Their 30+ year data showed organic systems matched conventional yields while using 45% less energy and building 15-28% more soil organic matter. Gabe Brown's '5 Principles of Soil Health' (2018) later popularized the framework used by most regenerative practitioners today.\n\nThe 5 Core Principles:\n1. Minimize soil disturbance (no-till or reduced tillage)\n   → Preserves fungal networks, earthworm channels, and soil aggregates\n2. Keep soil covered (cover crops, mulch, residue)\n   → Protects from erosion, feeds soil biology, moderates temperature\n3. Maximize crop diversity (rotations, polycultures, cover crop mixes)\n   → Different root exudates feed different microbes, breaks pest cycles\n4. Maintain living roots year-round\n   → Continuous carbon flow to soil via root exudates\n5. Integrate livestock\n   → Mimics natural grassland ecosystems, cycles nutrients rapidly\n\nWhy It Matters Now:\n- 33% of global soils are degraded (FAO, 2020)\n- Agriculture contributes 25% of global greenhouse gas emissions\n- Regenerative farms sequester 1-3 tons CO2/hectare/year (up to 8+ with holistic grazing)\n- Soil organic matter increases water retention: each 1% increase stores 20,000 gallons more water per acre\n- Regenerative farms reduce input costs 30-50% over 5 years while maintaining or improving yields\n- UN estimates 60 years of topsoil remaining at current degradation rates — regenerative is the solution",
        },
        {
          type: "paragraph",
          text: "The Soil Food Web — A Living Ecosystem\nHealthy soil is not inert dirt — it's a living ecosystem with more organisms in a teaspoon than people on Earth.\n\nOrganisms per teaspoon of healthy soil:\n- Bacteria: 100 million - 1 billion (decompose organic matter, cycle nutrients)\n- Fungal hyphae: 1-10 meters of thread-like networks (transport nutrients, form mycorrhizal partnerships)\n- Protozoa: 10,000 - 100,000 (consume bacteria, release plant-available nitrogen)\n- Nematodes: 10-50 (consume bacteria/fungi, cycle nutrients)\n- Micro-arthropods: 10-50 (shred organic matter, create pore space)\n- Earthworms: 1-10 per cubic foot (aerate soil, produce plant-available nutrients)\n\nThe Carbon Cycle in Soil:\n1. Plants capture CO2 through photosynthesis (6 atoms of CO2 → 1 glucose molecule)\n2. 20-40% of fixed carbon is sent to roots as sugars (root exudates)\n3. Root exudates attract and feed specific soil bacteria and fungi\n4. Mycorrhizal fungi extend root reach by 100-1,000× (accessing phosphorus, water, micronutrients)\n5. Microbes decompose organic matter, releasing plant-available nutrients\n6. Stable carbon (humus) stores in soil aggregates for decades to centuries\n7. Fungal hyphae physically bind soil particles into aggregates — building structure\n\nSoil Health Indicators:\n- Organic matter: >3% good, >5% excellent (measured by loss-on-ignition test)\n- Water infiltration: >2 inches/hour (slower = compaction or poor structure)\n- Earthworm count: >10 per cubic foot (indicator of biological activity)\n- Soil respiration: CO2 burst test shows microbial activity (100-400 ppm CO2 in 24hr = active)\n- Aggregate stability: Soil clumps hold together when wet (slake test)\n- Water-stable aggregates: >50% of aggregates stable after wet sieving\n\nThe 1% Organic Matter Rule (Cornell University data):\nEach 1% increase in soil organic matter per acre:\n- Stores 20,000 gallons more water (drought resilience)\n- Adds 1,000 pounds of nitrogen (reduced fertilizer need)\n- Adds 120 pounds of phosphorus\n- Adds 60 pounds of sulfur\n- Increases crop yields 10-15% on average",
        },
        {
          type: "code",
          text: "Soil Health Scorecard\n──────────────────────────────────────────────\nIndicator           | Poor    | Good    | Excellent\n──────────────────────────────────────────────\nOrganic matter (%)  | <1.5%   | 3-5%    | >5%\nInfiltration (in/hr)| <0.5    | 1-2     | >2\nEarthworms/ft³      | 0-3     | 5-10    | >10\nRespiration (CO2)   | <50ppm  | 100-200 | >300ppm\nAggregate stability | <30%    | 50-70%  | >70%\n──────────────────────────────────────────────\n\nCarbon Sequestration Rates:\n──────────────────────────────────────────────\nPractice                  | t CO2/ha/yr\n──────────────────────────────────────────────\nNo-till alone             | 0.3-0.8\nCover crops + no-till     | 1.0-2.0\nHolistic grazing          | 3.0-8.0\nBiochar application       | 2.0-5.0\nAgroforestry/silvopasture | 3.0-10.0\nFull regenerative system  | 3.0-10.0+\n──────────────────────────────────────────────\n\nValue at $20/ton CO2 ($10-30 range):\n  3 t/ha × $20 = $60/ha/year carbon credit revenue\n  100 ha farm = $6,000/year additional income",
        },
        {
          type: "note",
          text: "Start with a soil test before making any changes. Baseline your organic matter, infiltration rate, earthworm count, and nutrient levels. Re-test annually — soil health improvement is measurable and motivating. Many soil conservation districts offer free or low-cost testing.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xbkII8RlaGA",
          caption: "Principles of regenerative agriculture \u2014 building soil and ecosystem function.",
          summary: "An overview of the principles of regenerative agriculture. It explains how these practices build soil and ecosystem health.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NRCS - Regenerative Pilot Program",
              url: "https://www.nrcs.usda.gov/programs-initiatives/regenerative-pilot-program",
              note: "USDA's working definition of regenerative agriculture and the practices it funds.",
            },
            {
              label: "Oklahoma State - Regenerative Agriculture: An Introduction & Overview",
              url: "https://extension.okstate.edu/fact-sheets/regenerative-agriculture-an-introduction-and-overview",
              note: "The soil-cover and minimal-disturbance principles explained for field application.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much additional water does each 1% increase in soil organic matter store per acre?",
              options: [
                "50,000 gallons",
                "20,000 gallons",
                "10,000 gallons",
                "2,000 gallons",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary difference between 'sustainable' and 'regenerative' agriculture?",
              options: [
                "Sustainable maintains the status quo; regenerative actively improves the land",
                "Regenerative uses more chemicals",
                "Sustainable is newer technology",
                "They are the same thing",
              ],
              answerIndex: 0,
            },
            {
              question: "How many bacteria are in a teaspoon of healthy soil?",
              options: [
                "10,000-100,000",
                "100 million - 1 billion",
                "1 trillion+",
                "100-1,000",
              ],
              answerIndex: 1,
            },
            {
              question: "What percentage of plant-fixed carbon is sent to roots as exudates to feed soil biology?",
              options: [
                "1-5%",
                "20-40%",
                "70-80%",
                "100%",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "No-Till Farming",
      objectives: [
        "Remember — define no-till and describe its equipment needs.",
        "Understand — explain how no-till builds structure, biology, and water holding.",
        "Apply — plan a no-till transition field by field.",
        "Analyze — troubleshoot compaction, residue, and nutrient stratification.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The Case Against Tillage\nConventional tillage (plowing, disking, cultivating) is the single most destructive practice in agriculture. One pass with a moldboard plow can set soil biology back years.\n\nWhat Tillage Destroys:\n- Mycorrhizal fungal networks: 90% destroyed in a single pass (these networks transport phosphorus and water to plants)\n- Earthworm channels: 50-80% destroyed (these channels enable infiltration and aeration)\n- Soil aggregates: Physical structure broken apart (exposes protected organic matter to rapid oxidation)\n- Soil carbon: 10-30% of soil carbon oxidized to CO2 in the first year of tillage\n- Beneficial insects and ground-nesting birds: Habitat destroyed\n\nConsequences of Tillage:\n- Erosion increases 10-100× (wind and water)\n- Water infiltration decreases 50-80% (compaction + loss of channels)\n- Organic matter depletes 0.5-1% per decade (continuous oxidation)\n- Hardpan layers form at plow depth (impermeable root barrier)\n- More herbicides needed (to replace mechanical weed control)\n- Higher fuel costs ($15-25/acre per tillage pass)\n- More compaction from heavy equipment\n\nNo-Till Benefits (Documented):\n- Fuel costs: 50-70% reduction (1-2 passes for planting vs 4-8 conventional)\n- Labor: 30-50% reduction\n- Water infiltration: 2-5× improvement within 3-5 years\n- Organic matter: Builds 0.1-0.3% per year (once system is established)\n- Erosion: Reduced by 90%+ (residue covers soil)\n- Earthworm populations: 2-5× increase within 3-5 years\n- Carbon sequestration: 0.3-0.8 tons CO2/hectare/year\n\nTransition Challenges (Realistic Expectations):\n- Yields may dip 10-20% in years 1-2 (adjusting to new weed dynamics)\n- Weed management paradigm shift (cover crops, roller-crimper, diverse rotations)\n- Learning curve: 3-5 years to optimize the system\n- Equipment investment: No-till drill ($30,000-100,000) or custom hire ($10-20/acre)\n- Possible herbicide reliance in transition (reduced over time as biology improves)",
        },
        {
          type: "paragraph",
          text: "No-Till Techniques\n\n1. Cover Crop-Based No-Till (Organic/Regenerative Gold Standard)\n- Grow multi-species cover crops to suppress weeds and build soil\n- Terminate with roller-crimper at flowering stage → creates thick mulch mat\n- Plant cash crop directly through the mulch mat with no-till planter\n- No herbicides needed — mulch suppresses 80-95% of weed emergence\n- Best for: Organic and regenerative operations, small-medium farms\n- Challenge: Timing roller-crimper perfectly (must be at anthesis/flowering)\n\n2. Residue-Based No-Till (Conservation Agriculture)\n- Leave previous crop residue on the surface (corn stalks, wheat stubble)\n- Plant through residue with no-till drill equipped with coulters\n- Residue covers 60-90% of soil surface\n- Most common approach globally (>180 million hectares)\n- Best for: Large-scale row crops (corn, soy, wheat)\n\n3. Mulch-Based No-Till (Garden/Small Farm)\n- Apply thick organic mulch (straw, wood chips, leaves) 10-15cm deep\n- Plant transplants or seeds through mulch\n- Mulch suppresses weeds and retains moisture simultaneously\n- Best for: Market gardens, homesteads, permaculture systems\n\n4. Chemical No-Till (Transitional — Common but Controversial)\n- Use herbicides (glyphosate, glufosinate) to terminate cover crops and manage weeds\n- Most large-scale no-till operations start here\n- Controversial due to herbicide dependency\n- Can transition to cover-crop-based no-till over 3-5 years\n- Best for: Large-scale farms transitioning from conventional\n\nEssential No-Till Equipment:\n- No-Till Drill: Places seed directly into undisturbed soil ($30,000-100,000; $10-20/acre custom)\n- Planter with coulters: Cuts through residue to place seed\n- Roller-crimper: Terminates cover crops mechanically, creating mulch mat ($5,000-15,000)\n- Inter-seeder: Plants cover crops between standing cash crop rows ($20,000-60,000)\n- Grain cart and harvest equipment: Must handle high-residue conditions",
        },
        {
          type: "code",
          text: "No-Till vs Conventional: 5-Year Comparison\n──────────────────────────────────────────────\nMetric               | Conventional | No-Till\n──────────────────────────────────────────────\nFuel cost/acre/year  | $40-60       | $12-20\nLabor hours/acre     | 2-3          | 1-1.5\nTillage passes/year  | 4-8          | 0-1\nErosion (tons/acre)  | 5-15         | 0.5-1.5\nOrganic matter trend | Declining    | Building (+0.1-0.3%/yr)\nEarthworms/ft³       | 2-5          | 10-20 (by year 3-5)\nWater infiltration   | 0.5-1 in/hr  | 2-4 in/hr (by year 3)\nHerbicide use        | Moderate     | Variable (cover crop dependent)\n──────────────────────────────────────────────\n\n5-Year Net Financial Impact (100-acre farm):\n──────────────────────────────────────────────\nYear | Fuel Savings | Yield Change | Net Impact\n──────────────────────────────────────────────\n1    | $2,800       | -15%         | -$8,000\n2    | $3,000       | -5%          | -$2,000\n3    | $3,200       | +0%          | +$3,200\n4    | $3,500       | +5%          | +$7,500\n5    | $3,800       | +10%         | +$12,000\n──────────────────────────────────────────────\nCumulative 5-year savings: ~$12,700 (100 acres)",
        },
        {
          type: "note",
          text: "The roller-crimper method is the most elegant no-till approach: grow a cover crop mix, roll it flat at flowering to create a 100% weed-suppressing mulch mat, then plant directly through the mat. No herbicides, no tillage, no plastic mulch. The cover crop mulch suppresses weeds, feeds soil biology, and retains moisture — all in one pass.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5h9TknoaVsk",
          caption: "The pros and cons of no-till farming.",
          summary: "An Ag PhD farm basics segment on no-till farming. It covers the pros and cons of growing crops without tillage.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - No-Till Farming and Healthy Soils Work Hand in Hand",
              url: "https://extension.psu.edu/no-till-farming-and-healthy-soils-work-hand-in-hand/",
              note: "How residue and biology replace tillage to build structure and organic matter.",
            },
            {
              label: "NC State - No-Till Management",
              url: "https://soilmanagement.ces.ncsu.edu/tillage-management/no-till/",
              note: "Organic matter, structure and microbial benefits of stopping tillage.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much of mycorrhizal fungal networks are destroyed by a single tillage pass?",
              options: [
                "10-20%",
                "50-60%",
                "90%",
                "None — fungi survive tillage",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the primary advantage of the roller-crimper no-till method?",
              options: [
                "It works only with wheat",
                "It eliminates the need for cover crops",
                "It's the cheapest option",
                "It creates a thick weed-suppressing mulch mat without herbicides or tillage",
              ],
              answerIndex: 3,
            },
            {
              question: "How many years does it typically take for no-till yields to match or exceed conventional yields?",
              options: [
                "3-5 years",
                "10+ years",
                "Immediately",
                "1 year",
              ],
              answerIndex: 0,
            },
            {
              question: "How much fuel does no-till save per acre per year compared to conventional?",
              options: [
                "$5-10",
                "$15-20 (50-70% reduction)",
                "$50-100",
                "No fuel savings",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Cover Crops & Green Manures",
      objectives: [
        "Remember — list the functions of cover crops.",
        "Understand — explain how species choice and termination timing drive results.",
        "Apply — select and manage cover crops within a cash crop rotation.",
        "Create — design a multi-species cover crop mix for a farm goal.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Why Cover Crops Are the Foundation of Regenerative Agriculture\nCover crops are plants grown between cash crop seasons — not for harvest, but for soil protection, biology building, and nutrient cycling. They are the single most important practice in regenerative agriculture.\n\n7 Functions of Cover Crops:\n1. Prevent erosion: Living roots hold soil; residue covers surface\n2. Suppress weeds: Competition, allelopathy (chemical suppression), and mulch\n3. Add organic matter: Biomass decomposes into soil organic matter\n4. Fix nitrogen: Legumes convert atmospheric N₂ to plant-available forms\n5. Break pest cycles: Non-host crops starve soilborne pathogens and insects\n6. Improve soil structure: Roots create channels; fungal hyphae bind aggregates\n7. Feed soil biology: Root exudates and decomposing biomass feed the soil food web\n\nCover Crop Categories:\n\nLegumes (Nitrogen Fixers):\n- Crimson Clover: 70-150 lbs N/acre fixed, beautiful flowers for pollinators\n- Hairy Vetch: 100-200 lbs N/acre — highest N fixer, cold-hardy\n- Austrian Winter Peas: 80-150 lbs N/acre, fast establishment\n- Cowpeas: 100-150 lbs N/acre, heat-tolerant summer legume\n- Sunn Hemp: 100-150 lbs N/acre, tropical legume, grows 6-8ft tall\n\nGrasses (Biomass Producers & Weed Suppressors):\n- Cereal Rye: Most reliable winter cover, allelopathic weed suppression, massive biomass\n- Oats: Fast growing, winter-kills (easy termination), good for beginners\n- Annual Ryegrass: Excellent fibrous root system, builds soil aggregates\n- Sorghum-Sudan: Summer biomass champion (10,000+ lbs/acre dry matter)\n- Pearl Millet: Heat-tolerant, good for sandy soils\n\nBrassicas (Bio-Drills & Biofumigants):\n- Tillage Radish: Deep taproot (3-6ft) breaks hardpan, creates macropores for infiltration\n- Mustard: Biofumigant (glucosinolates suppress nematodes and soilborne pathogens)\n- Turnips: Quick cover, livestock forage, winter-kills in cold climates\n\nMulti-Species Mixes (Recommended — 3-8 species):\n- Combine legume + grass + brassica for maximum benefit\n- Different root architectures: fibrous (grasses) + taproot (brassicas) + nitrogen fixation (legumes)\n- More resilient to weather extremes than monocultures\n- Feeds wider range of soil biology (different root exudates)\n- Research shows 20-40% more biomass than single-species covers",
        },
        {
          type: "paragraph",
          text: "Cover Crop Management\n\nTiming is Everything:\n- Plant IMMEDIATELY after cash crop harvest (every day of delay = less biomass)\n- Earlier planting = more growth before frost\n- Allow 4-8 weeks minimum before first hard frost for fall-planted covers\n- Summer covers: Plant as soon as spring crop is harvested\n\nTermination Methods:\n1. Winter Kill: Plant species that die in hard frost (oats, tillage radish, turnips)\n   - Simplest method — no action needed\n   - Leaves bare soil in spring if not mixed with winter-hardy species\n\n2. Roller-Crimper: Roll at anthesis (flowering) to create mulch mat\n   - Must wait until cover crop reaches full biomass\n   - Organic — no chemicals needed\n   - Creates perfect no-till planting surface\n\n3. Mowing: Cut at soil level, may need multiple passes\n   - Less effective than roller-crimper (some regrowth possible)\n\n4. Grazing: Livestock consume cover crops (dual-purpose system)\n   - Reduces feed costs, adds manure, natural termination\n   - Must manage intensity and duration carefully\n\n5. Herbicide: Chemical termination (glyphosate, paraquat)\n   - Most common on large-scale farms\n   - Fast and reliable, but controversial\n   - Can be phased out as system matures\n\nCover Crop Economics:\n- Seed cost: $15-40/acre (mixes at higher end)\n- Establishment cost: $5-15/acre (drilling) or $3-8/acre (broadcast)\n- Total investment: $20-55/acre/year\n- Returns: $50-150/acre/year through:\n  - Nitrogen credits: $30-80/acre (from legume fixation)\n  - Reduced herbicide: $10-30/acre\n  - Improved yields: 5-15% increase (after year 2-3)\n  - Improved water infiltration: reduced drought losses\n- Break-even: 2-3 years (long-term soil improvement)\n\nCover Crop Planting Rates:\n- Cereal rye: 50-120 lbs/acre\n- Crimson clover: 10-15 lbs/acre\n- Hairy vetch: 15-25 lbs/acre\n- Tillage radish: 6-10 lbs/acre\n- Multi-species mix: 50-80 lbs/acre total",
        },
        {
          type: "code",
          text: "Cover Crop Selection Guide\n──────────────────────────────────────────────\nGoal              | Best Species         | Planting Rate\n──────────────────────────────────────────────\nN fixation        | Hairy vetch          | 15-25 lbs/acre\nWeed suppression  | Cereal rye           | 60-120 lbs/acre\nBreak hardpan     | Tillage radish       | 6-10 lbs/acre\nBiomass production| Sorghum-sudan        | 15-25 lbs/acre\nQuick cover       | Oats                 | 60-80 lbs/acre\nPollinator support| Crimson clover       | 10-15 lbs/acre\nBiofumigation     | Mustard              | 5-8 lbs/acre\nLivestock forage  | Turnips + oats mix   | 40-60 lbs/acre\n──────────────────────────────────────────────\n\nRecommended Multi-Species Mixes:\n──────────────────────────────────────────────\nMix Name          | Species & Rate       | Total lbs/acre\n──────────────────────────────────────────────\nFall bolt mix     | Rye 60 + Vetch 20    | 80\nSoil builder      | Rye 40 + Clover 15 + Radish 8 | 63\nSummer powerhouse | Sorghum-sudan 20 + Cowpeas 15 + Sunn hemp 10 | 45\nLivestock grazing | Oats 40 + Turnips 10 + Ryegrass 15 | 65\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Cereal rye is the MVP of cover crops — it's the most reliable, cold-tolerant, and weed-suppressing species available. Its allelopathic compounds (natural herbicide) suppress small-seeded weed emergence by 60-90%. If you plant only one cover crop, make it cereal rye. Add a legume for nitrogen, and a brassica for root diversity.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=XQMJK9UYOF4",
          caption: "Cover cropping for soil health \u2014 no-till and low-till strategies.",
          summary: "A video on cover cropping for soil health. It shows no-till and low-till strategies for planting and managing cover crops.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Midwest Cover Crops Council - Selector Tools",
              url: "https://www.midwestcovercrops.org/selector-tools/",
              note: "Match cover-crop species to your region, rotation and goals.",
            },
            {
              label: "SARE - Managing Cover Crops Profitably",
              url: "https://www.sare.org/resources/managing-cover-crops-profitably-3rd-edition/",
              note: "The field handbook on establishment, termination and fitting covers into rotations.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which cover crop fixes the most nitrogen per acre?",
              options: [
                "Cereal rye (0 lbs N/acre)",
                "Crimson clover (70-150 lbs N/acre)",
                "Hairy vetch (100-200 lbs N/acre)",
                "Tillage radish (0 lbs N/acre)",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the allelopathic effect of cereal rye?",
              options: [
                "It fixes nitrogen from the air",
                "It has no allelopathic effect",
                "It attracts beneficial insects",
                "It produces natural herbicide compounds that suppress weed emergence by 60-90%",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the total investment per acre for a cover crop program?",
              options: [
                "$500+/acre",
                "$100-200/acre",
                "$20-55/acre/year (seed + establishment)",
                "$1-5/acre",
              ],
              answerIndex: 2,
            },
            {
              question: "Why are multi-species cover crop mixes better than single-species?",
              options: [
                "Different root types build different soil structures and feed diverse biology (20-40% more biomass)",
                "They look nicer",
                "Single species are always better",
                "They cost less",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Composting & Soil Amendments",
      objectives: [
        "Remember — list the amendment options in regenerative systems.",
        "Understand — explain how compost and soil biology interact to feed crops.",
        "Apply — match an amendment program to soil test and biology goals.",
        "Evaluate — compare compost, manure, and biological products on cost and effect.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Composting Methods\nComposting is nature's recycling system — microorganisms decompose organic matter into humus, a stable, nutrient-rich soil amendment.\n\n1. Hot Composting (Thermophilic) — Most Effective\n- Temperature: 55-70°C (130-160°F) — sustained heat kills pathogens and weed seeds\n- C:N ratio: 25-30:1 (optimal for microbial activity)\n- Turning: Every 3-5 days to maintain aeration and temperature\n- Duration: 4-8 weeks from start to finished compost\n- Volume reduction: 50-70% (inputs shrink dramatically)\n- Best for: Farm-scale operations, food waste processing\n\n2. Cold Composting (Passive) — Lowest Effort\n- Pile materials, walk away, come back in 6-12 months\n- No temperature management or turning\n- Lower quality (may not kill weed seeds or pathogens)\n- Best for: Garden-scale, low-effort situations\n\n3. Vermicomposting — Premium Product\n- Red wiggler worms (Eisenia fetida) consume organic waste\n- Processing rate: 1-2 kg food waste per m² of bin surface per day\n- Produces worm castings — the highest-quality organic fertilizer available\n- Castings contain: 5× N, 7× P, 11× K compared to surrounding soil\n- Duration: 3-4 months for first harvest\n- Best for: Kitchen waste, high-value product for gardens or sale\n\n4. Bokashi Fermentation — Handles Everything\n- Anaerobic fermentation using Effective Microorganisms (EM) inoculant\n- Accepts ALL food waste including meat, dairy, bones, and cooked food\n- Ferments in sealed bucket for 2 weeks (produces pickled-smelling pre-compost)\n- Bury fermented material in soil → decomposes in 2-4 weeks\n- Best for: Apartments, all food waste, zero-emission processing\n\n5. Compost Tea — Biological Inoculant\n- Steep finished compost in aerated water for 24-48 hours\n- Extracts and multiplies beneficial bacteria, fungi, protozoa\n- Apply as foliar spray (disease prevention) or soil drench (biology boost)\n- Requires aeration pump (anaerobic tea can harm plants)\n- Best for: Boosting soil biology, foliar disease suppression",
        },
        {
          type: "paragraph",
          text: "Soil Amendments — Feeding the Soil, Not Just the Plant\n\nOrganic Amendments:\n- Compost: 5-10 tons/acre (general soil builder, improves everything)\n- Worm castings: 1-2 tons/acre (premium biology, highest-quality fertilizer)\n- Biochar: 1-5 tons/acre (permanent carbon storage, 100+ year residence time)\n- Kelp meal: 100-200 lbs/acre (micronutrients, growth hormones, stress resistance)\n- Fish meal: 200-400 lbs/acre (nitrogen + phosphorus + trace minerals)\n- Bone meal: 200-500 lbs/acre (slow-release phosphorus + calcium)\n- Wood ash: 500-1,000 lbs/acre (potassium + calcium, raises pH)\n\nMineral Amendments:\n- Lime (calcium carbonate): Raises pH, adds calcium — essential for acidic soils\n- Gypsum (calcium sulfate): Adds calcium + sulfur WITHOUT changing pH\n- Elemental sulfur: Lowers pH for alkaline soils\n- Rock phosphate: Slow-release phosphorus (available over 5-10 years)\n\nBiochar — The 100-Year Soil Investment:\nBiochar is charcoal produced by pyrolysis (heating organic matter without oxygen). It's the most durable soil amendment available.\n\nBenefits of Biochar:\n- Stores carbon for 100-1,000+ years (the most durable carbon sequestration method)\n- Increases water retention 20-30% (porous structure holds water like a sponge)\n- Provides permanent habitat for beneficial microbes (surface area: 200-400 m²/gram)\n- Reduces fertilizer needs 20-30% (nutrients adsorb to biochar surfaces)\n- Reduces nutrient leaching (keeps N and P in root zone)\n- Increases cation exchange capacity (CEC) — soil's nutrient-holding ability\n\nBiochar Application Protocol:\n1. Source: Made from clean wood waste (no treated wood, no trash)\n2. Particle size: 2-10mm ideal\n3. 'Charge' the biochar: Soak in compost tea or liquid compost for 24-48 hours\n   (uncharged biochar temporarily ties up nutrients)\n4. Apply: 1-5 tons/acre (1-2 tons for gardens, 3-5 for farms)\n5. Incorporate: Mix into top 6-12 inches of soil\n6. Reapply: Every 3-5 years initially, then maintenance applications",
        },
        {
          type: "code",
          text: "Composting Quick Reference\n──────────────────────────────────────────────\nMethod     | Duration | Temp     | Effort | Product Quality\n──────────────────────────────────────────────\nHot        | 4-8 wk   | 55-70°C  | High   | Excellent\nCold       | 6-12 mo  | Ambient  | None   | Fair\nVermi      | 3-4 mo   | 18-24°C  | Medium | Premium\nBokashi    | 2-4 wk   | Ambient  | Low    | Pre-compost\n──────────────────────────────────────────────\n\nC:N Ratio Guide for Composting:\n──────────────────────────────────────────────\nMaterial          | C:N Ratio | Category\n──────────────────────────────────────────────\nFresh grass clippings| 20:1    | Green (N-rich)\nFood scraps       | 15-25:1   | Green\nManure (chicken)  | 7:1       | Green\nCorn stalks       | 60:1      | Brown (C-rich)\nStraw             | 80:1      | Brown\nWood chips        | 400:1     | Brown\nDry leaves        | 60:1      | Brown\nCardboard         | 350:1     | Brown\n──────────────────────────────────────────────\nTarget: 25-30:1 (mix greens and browns accordingly)\n\nSmell Diagnosis:\n  Ammonia smell → Too much nitrogen → Add more browns\n  Rotten egg smell → Too wet/anaerobic → Add dry browns, turn pile\n  No smell, slow → Too dry → Add water until wrung-out sponge consistency",
        },
        {
          type: "note",
          text: "Biochar is the only soil amendment that lasts for centuries — it's essentially permanent soil improvement. When 'charged' with compost tea or worm castings before application, it becomes a 'microbial hotel' that houses billions of beneficial organisms in its porous structure. This is the most durable carbon sequestration method available to farmers.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=swLkA1cHJ4Y",
          caption: "The art of lazy composting — how to make high-quality compost the simple way.",
          summary: "A video on lazy composting. It shows a simple way to make high-quality compost with less effort.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Composting",
              url: "https://compost.css.cornell.edu/",
              note: "C:N ratios, recipes and the science of building stable compost.",
            },
            {
              label: "NC State - Compost Production & Use in Sustainable Farming",
              url: "https://content.ces.ncsu.edu/compost-production-and-use-in-sustainable-farming-systems",
              note: "Application rates and how compost feeds the soil food web on working farms.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the most important factor for successful hot composting?",
              options: [
                "Expensive equipment",
                "Maintaining 55-70°C with proper C:N ratio (25-30:1) and aeration",
                "Sunlight only",
                "Indoor location",
              ],
              answerIndex: 1,
            },
            {
              question: "Why must biochar be 'charged' before soil application?",
              options: [
                "To reduce its weight",
                "To change its color",
                "Uncharged biochar temporarily ties up nutrients; charging with compost tea pre-loads it with biology and nutrients",
                "It's not necessary",
              ],
              answerIndex: 2,
            },
            {
              question: "How long does biochar persist in soil?",
              options: [
                "It decomposes in one season",
                "1-2 years",
                "5-10 years",
                "100-1,000+ years",
              ],
              answerIndex: 3,
            },
            {
              question: "What does an ammonia smell coming from a compost pile indicate?",
              options: [
                "Too much nitrogen — add more carbon-rich brown materials",
                "The temperature is too low",
                "Nothing — ammonia smell is normal",
                "The pile is too dry",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Holistic Grazing & Livestock Integration",
      objectives: [
        "Remember — describe holistic planned grazing.",
        "Understand — explain how animal impact cycles nutrients and builds soil.",
        "Apply — plan a grazing rotation with density, duration, and recovery.",
        "Evaluate — judge how livestock integration changes the whole farm system.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Holistic Planned Grazing — Mimicking Nature's Pattern\nBefore modern fencing, wild herbivores moved in dense herds across grasslands — grazed heavily, trampled vegetation into the soil, deposited manure and urine, and moved on. The land rested for months before the herd returned. This pattern built the deepest, richest soils on Earth.\n\nHolistic management (pioneered by Allan Savory) replicates this natural pattern:\n\nCore Principles:\n1. High density, short duration: Pack animals tightly (100-300+ animal units per acre for 1-3 days)\n2. Long rest periods: 60-90+ days for full plant recovery and regrowth\n3. Multiple paddocks: 20-60 paddocks per herd for controlled rotation\n4. Adaptive management: Adjust timing based on rainfall, season, forage growth\n\nWhat the Herd Does (Mimicking Wild Herds):\n- Hooves break soil surface: Seed-to-soil contact for natural reseeding\n- Manure and urine: 80% of nutrients recycled directly to soil\n- Saliva: Stimulates plant regrowth (contains growth hormones)\n- Trampling: Pushes dead vegetation into soil (carbon input, mulch layer)\n- High density prevents selective grazing: Animals eat everything equally\n\nDocumented Benefits:\n- Soil organic matter: Increases 0.5-1% per year (2-4× faster than no-till alone)\n- Water infiltration: Increases 3-5× within 3-5 years\n- Carbon sequestration: 3-8 tons CO2/hectare/year (highest of any agricultural practice)\n- Biodiversity: Increases 50-100% (insects, birds, native plants)\n- Carrying capacity: Increases 2-3× over 5-10 years (more animals per acre)\n- Input costs: Eliminates need for synthetic fertilizer (manure cycling)\n- Drought resilience: 20,000+ gallons more water stored per acre per 1% OM increase",
        },
        {
          type: "paragraph",
          text: "Integrating Livestock with Crop Production\n\nCrop-Livestock Integration Systems:\n\n1. Cover Crop Grazing\n- Plant multi-species cover crops, graze with cattle/sheep/goats\n- Reduces or eliminates cover crop termination costs ($15-30/acre saved)\n- Livestock provide natural fertilizer (20-40 lbs N/acre from manure)\n- Speeds nutrient cycling (manure → soil → plants → animals → manure)\n- Must manage stocking rate to leave 50% residual for soil cover\n\n2. Crop Residue Grazing\n- Animals graze corn stalks, wheat stubble, or other post-harvest residue\n- Utilizes 30-50% of otherwise wasted biomass\n- Reduces tillage needs (animals incorporate residue)\n- Manure fertilizes next crop naturally\n\n3. Silvopasture — Trees + Pasture + Livestock\n- Integrates trees, forage, and animals in the same land area\n- Provides shade for animals (reduces heat stress 20-30%)\n- Diversifies income: timber + animal products + forage\n- Sequesters 5-10× more carbon than open pasture\n- Trees improve water cycling and reduce erosion\n\n4. Stacking Enterprises (Multiple Species Together)\n- Cattle graze first → chickens follow (eat fly larvae in manure, spread manure)\n- Sheep graze vineyards → reduce mowing costs by 50-70%\n- Goats clear invasive brush → prepare land for planting\n- Ducks in rice paddies → eat snails and insects, add fertilizer\n- Pigs in orchards → eat fallen fruit, reduce pest pressure\n\nAnimal Species and Their Roles:\n- Cattle: Best for grasslands, high biomass processing, soil impact (heavy hooves)\n- Sheep: Best for weed control, brush management, vineyard/orchard integration\n- Goats: Best for invasive species control (browse woody plants, thorns, brambles)\n- Poultry: Best for pest control (ticks, fly larvae), scratching, manure spreading\n- Pigs: Best for forest management, turning soil in targeted areas\n\nStocking Rate Fundamentals:\n- Start 30-50% below conventional stocking rates (give the system time to build)\n- Monitor recovery time: If plants don't recover in 60-90 days, rest longer\n- Adjust for rainfall: Dry years = fewer animal days per paddock\n- Use adaptive management: Observe, learn, adjust annually",
        },
        {
          type: "code",
          text: "Holistic Grazing Rotation Example\n──────────────────────────────────────────────\nHerd: 100 cattle | 30 paddocks | 90-day rest\n\nPaddock size: 5 acres each (total: 150 acres)\nStocking density: 20 cattle/acre (high density)\nGrazing duration: 1-3 days per paddock\nRecovery period: 60-90 days\n\nGrazing Calendar (90-day cycle):\n  Day 1-2:  Paddock 1  → 100 cattle, 5 acres\n  Day 3-4:  Paddock 2  → 100 cattle, 5 acres\n  Day 5-6:  Paddock 3  → 100 cattle, 5 acres\n  ...\n  Day 59-60:Paddock 30 → 100 cattle, 5 acres\n  Day 61-90: ALL paddocks REST (full recovery)\n  Day 91:   Return to Paddock 1 → cycle repeats\n──────────────────────────────────────────────\n\nCarbon Sequestration Revenue:\n  150 acres × 61 ha × 5 t CO2/ha/yr = 305 tonnes CO2/yr\n  At $20/tonne: $6,100/year carbon credit revenue\n──────────────────────────────────────────────\n\nLivestock Integration Benefits (per 100 acres):\n──────────────────────────────────────────────\nBenefit                    | Annual Value\n──────────────────────────────────────────────\nFertilizer savings (manure)| $3,000-5,000\nWeed control (grazing)     | $1,000-2,000\nCover crop termination     | $1,500-3,000\nCarbon credits             | $4,000-6,000\nLivestock revenue          | $15,000-40,000\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The 50% residual rule is critical: when grazing cover crops or pasture, always leave at least 50% of the plant standing. This ensures the plant can recover quickly (60-90 days), maintains root depth, keeps soil covered, and continues photosynthesizing to feed soil biology. Over-grazing below 50% sets the system back.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=6-DiXTT1-zY",
          caption: "Holistic planned grazing \u2014 climate solutions on the regenerative farm.",
          summary: "A video on holistic planned grazing as a climate solution. It explains how planned movement of livestock can improve grassland and soil.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Johnson 2022 - Adaptive multi-paddock grazing influence on soil food webs",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9306548/",
              note: "AMP grazing vs continuous grazing: measured effects on soil biology and carbon.",
            },
            {
              label: "USDA ARS - Adaptive multi-paddock rotational grazing alters foraging behavior",
              url: "https://www.ars.usda.gov/ARSUserFiles/30123025/Publications/2023/Augustine%20et%20al.%202023%20AEE_AMP%20alters%20foraging%20behavior%20and%20grazing%20distribution.pdf",
              note: "Ranch-scale experiment on how short graze / long recovery changes distribution and land health.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much carbon can holistic grazing sequester per hectare per year?",
              options: [
                "0.1-0.5 tons",
                "1-2 tons",
                "3-8 tons (highest of any agricultural practice)",
                "15-20 tons",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the '50% residual rule' in holistic grazing?",
              options: [
                "Leave 50% of the herd in each paddock",
                "Always leave at least 50% of plants standing after grazing to ensure recovery",
                "Graze for 50% of the day",
                "Use 50% less water",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is silvopasture (trees + pasture + livestock) so valuable?",
              options: [
                "Animals prefer shade",
                "It looks nice",
                "It sequesters 5-10× more carbon than open pasture while diversifying income",
                "It requires less land",
              ],
              answerIndex: 2,
            },
            {
              question: "What should your starting stocking rate be when transitioning to holistic grazing?",
              options: [
                "Zero — remove all animals",
                "Double conventional rates",
                "Maximum capacity from day one",
                "30-50% below conventional rates, building up as soil improves",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Economics & Transition to Regenerative",
      objectives: [
        "Remember — list the costs and benefits of transitioning.",
        "Understand — explain why yields may dip before they rise.",
        "Apply — build a transition budget across three to five years.",
        "Evaluate — judge the payback of regenerative practices with and without premiums.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Economic Benefits of Regenerative Farming\nThe business case for regenerative agriculture is compelling: lower input costs, higher resilience, premium markets, and new revenue streams.\n\nInput Cost Reduction (Documented over 5-10 years):\n- Fertilizer: 30-50% reduction (cover crop N fixation + improved cycling)\n- Herbicide: 50-80% reduction (cover crop suppression + diverse rotations)\n- Pesticide: 30-50% reduction (beneficial insect habitat + healthier plants)\n- Irrigation: 20-40% reduction (improved soil water holding capacity)\n- Fuel: 50-70% reduction (no-till eliminates multiple tillage passes)\n- Total input savings: $30-80/acre/year (varies by crop and region)\n\nRevenue Increases:\n- Premium pricing: Organic/regenerative certified products command 20-100% premiums\n- Carbon credits: $15-30/ton CO2 sequestered (growing market)\n- Improved yields: 10-30% increase after 3-5 year transition\n- Reduced crop insurance claims: Drought resilience reduces losses\n- Agritourism: Regenerative farms attract educational tours and workshops\n\nFarm Business Case Timeline:\n- Year 1-2: Costs similar to conventional (transition investment in cover crops, equipment)\n- Year 3-4: Input costs begin dropping 20-30%, soil biology measurably improving\n- Year 5+: Input costs drop 40-60%, yields match or exceed conventional, premium markets accessible\n- Year 7-10: Full regenerative system — self-sustaining fertility, minimal inputs, maximum resilience\n\nCarbon Credit Revenue Potential:\n- Sequestration rate: 3 tons CO2/hectare/year (conservative estimate)\n- Carbon price: $15-30/ton (voluntary market; compliance markets higher)\n- Revenue: $45-90/hectare/year\n- 100-hectare farm: $4,500-9,000/year additional revenue\n- Growing demand: Corporate net-zero commitments driving 10× increase in carbon credit demand by 2030\n\nRegenerative Certification Programs:\n- Regenerative Organic Certified (ROC): Gold standard, covers soil, social, animal welfare\n- Land to Market (Savory Institute): Outcome-based verification\n- Regenified: Science-based soil health verification\n- Commonland Foundation: Large landscape restoration\n- USDA Organic (partial): Requires some regenerative practices",
        },
        {
          type: "paragraph",
          text: "4-Phase Transition Plan\n\nPhase 1: Assessment (Year 0)\n- Soil test all fields (organic matter, nutrients, biological activity)\n- Baseline biodiversity survey (insects, birds, plants)\n- Document current practices, costs, and yields\n- Set measurable goals (OM target, input reduction targets)\n- Create 5-year transition plan with milestones\n- Join a regenerative farming network (find local practitioners)\n\nPhase 2: Implementation (Year 1-2)\n- Start cover crops on 20-30% of acres (least productive fields first)\n- Introduce no-till on most suitable fields (well-drained, less weedy)\n- Begin compost application (5 tons/acre on highest-value fields)\n- Plant windbreaks and hedgerows (biodiversity corridors)\n- Start rotational grazing plan (if livestock present)\n- Begin recording data: soil tests, yields, input costs\n\nPhase 3: Expansion (Year 3-4)\n- Expand cover crops to 70-100% of acres\n- Full no-till implementation across all fields\n- Integrate livestock (graze cover crops and crop residue)\n- Apply for regenerative certification\n- Reduce inputs based on soil improvement data\n- Begin marketing regenerative story to premium buyers\n\nPhase 4: Optimization (Year 5+)\n- Full regenerative system in operation\n- Advanced techniques: compost tea, biochar, diverse perennials\n- Carbon credit revenue stream active\n- Premium market relationships established\n- Reduced input costs 40-60% vs conventional\n- Mentoring other transitioning farmers\n- Agritourism and educational programming\n\nKey Success Factors:\n- Start small, learn, expand gradually\n- Keep detailed records (soil tests, yields, costs, observations)\n- Join regenerative farming networks (local and online)\n- Find a mentor who has done it (most valuable resource)\n- Be patient — soil takes time to rebuild, but the results compound exponentially",
        },
        {
          type: "code",
          text: "Regenerative Transition Financial Model\n───────────────────────────────────────────\nScenario: 200-acre corn/soy farm transitioning to regenerative\n\nYear 1 (Investment Phase):\n  Cover crop seed:     200 ac × $35/ac = $7,000\n  No-till planting:    $5/ac savings   = $1,000 saved\n  Herbicide:           Similar to conventional\n  Yield change:        -10% = -$12,000\n  Net Year 1:          -$18,000\n\nYear 3 (Building Phase):\n  Cover crop seed:     $7,000 (same)\n  Fertilizer savings:  30% reduction = $8,000 saved\n  Herbicide savings:   50% reduction = $4,000 saved\n  Fuel savings:        60% reduction = $3,000 saved\n  Yield change:        -2% = -$2,400\n  Net Year 3:          +$12,600\n\nYear 5 (Optimized Phase):\n  Fertilizer savings:  50% reduction = $12,000 saved\n  Herbicide savings:   70% reduction = $5,600 saved\n  Fuel savings:        65% reduction = $3,900 saved\n  Yield change:        +8% = +$9,600\n  Carbon credits:      200 ac × 3t/ha × $20/t = $4,800\n  Premium pricing:     +$5,000 (regenerative market)\n  Net Year 5:          +$40,900\n\nCumulative 5-year impact: +$35,500\nAnnual recurring savings (Year 5+): +$40,900/year\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The transition valley is real: years 1-2 typically show 10-20% yield dips before the system rebounds and exceeds conventional yields by year 3-5. Plan financially for this transition period — keep 1-2 years of operating capital in reserve, and start with 20-30% of acres (not 100%) to limit risk while learning.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-A0uNUN9UG0",
          caption: "Is regenerative agriculture profitable? A look at return on investment.",
          summary: "A video that asks whether regenerative agriculture is profitable. It looks at return on investment for farms that make the change.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Rodale Institute - Farming Systems Trial",
              url: "https://rodaleinstitute.org/science/farming-systems-trial/",
              note: "The 40-year side-by-side trial: regenerative systems match conventional yields with far better soil.",
            },
            {
              label: "Rodale Institute - Regenerative Organic Agriculture & the Soil Carbon Solution",
              url: "https://rodaleinstitute.org/education/resources/regenerative-agriculture-and-the-soil-carbon-solution/",
              note: "White paper on carbon economics and the transition case for farmers.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How long does it typically take for a regenerative farm to match conventional yields after transition?",
              options: [
                "3-5 years (after the initial dip)",
                "10+ years",
                "Immediately",
                "1 year",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the total input cost reduction (fertilizer + herbicide + fuel) after 5 years of regenerative management?",
              options: [
                "80-90%",
                "40-60%",
                "15-20%",
                "5-10%",
              ],
              answerIndex: 1,
            },
            {
              question: "What annual carbon credit revenue could a 100-hectare regenerative farm generate?",
              options: [
                "$1,000-2,000/year",
                "$4,500-9,000/year",
                "$50,000+/year",
                "$200-500/year",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should you start the transition with only 20-30% of acres rather than 100%?",
              options: [
                "There aren't enough cover crop seeds for all acres",
                "It's not necessary to use all acres",
                "Limits financial risk while you learn, and lets you compare regenerative vs conventional results side-by-side",
                "Regenerative only works on some fields",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
