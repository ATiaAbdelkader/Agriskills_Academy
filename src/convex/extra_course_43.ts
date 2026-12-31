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

export const extraCourse43: ExtraCourse = {
  title: "Tilapia Aquaculture",
  description: "Complete guide to farming the world's most popular farmed fish. Learn pond management, breeding, feed formulation, water quality, harvesting, and how to build a profitable tilapia operation from backyard to commercial scale.",
  category: "Livestock & Aquaculture",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 38,
  order: 43,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Aquaculture Specialist",
  tags: ["aquaculture", "tilapia", "fish farming", "pond management", "protein"],
  modules: [
    {
      title: "Introduction to Tilapia Farming",
      objectives: [
        "Remember — describe tilapia and why it suits aquaculture.",
        "Understand — explain the production systems: pond, tank, and cage.",
        "Apply — match a system to available water, land, and market.",
        "Evaluate — judge the main risks of a tilapia venture.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Why Tilapia?\nTilapia is the second most farmed fish in the world (after carp), with global production exceeding 6 million tons annually. It's called the 'aquatic chicken' because of its adaptability, fast growth, and mild taste that appeals across cultures.\n\nHistorical Context: Tilapia originated in Africa and the Middle East, where they have been farmed for over 4,000 years — ancient Egyptians kept them in ponds along the Nile. The GIFT (Genetically Improved Farmed Tilapia) project, launched in 1988 by ICLARM (now WorldFish) with NORAD funding, revolutionized the industry by increasing growth rates by 60-85% over 6 generations through selective breeding. Today, over 150 countries farm tilapia.\n\nKey Biological Advantages:\n1. Fast Growth: Fingerlings reach 500g in 6-8 months; under optimal conditions, 1g fry can reach 800g in 9 months\n2. Hardy: Tolerates temperature range of 16-35°C (lethal below 10°C, above 42°C), salinity up to 15 ppt (some strains to 20 ppt)\n3. Omnivorous: Efficiency digesting plant-based feeds (FCR 1.5-1.8), reducing dependence on expensive fishmeal; gut length is 7-10× body length (vs 1-2× in carnivorous fish)\n4. Prolific Breeder: Females produce 1,000-2,000 eggs every 4-6 weeks under favorable conditions; a single pair can produce 20,000+ fry per year\n5. Disease Resistant: Robust immune system, fewer catastrophic disease events than salmon or shrimp\n6. Low Capital: Start in 10m² backyard tanks ($500-1,000) or scale to commercial ponds ($20,000-200,000)\n7. High Demand: Growing 5-7% annually; global market $12+ billion\n\nTilapia Species Comparison:\n- Nile Tilapia (O. niloticus): Most common (70% of global production), fastest growth (3-4g/day optimal), tolerates 20-35°C, preferred for commercial farming\n- Mozambique Tilapia (O. mossambicus): Hardy, tolerates poor water quality, but slower growth (1-2g/day) and smaller adults (200-300g); aggressive breeders that can overrun native species\n- Blue Tilapia (O. aureus): Cold-tolerant (survives 10°C), good for temperate climates, but slower growth than Nile\n- GIFT Strains: 60-85% faster than original Nile tilapia; each generation improves by 10-15%\n- Aqualean/GenoMar: Commercial SPF (Specific Pathogen Free) strains with certified health status",
        },
        {
          type: "paragraph",
          text: "Global Tilapia Industry\nTop Producing Countries (2024 data):\n1. China: 1.8 million tons (30% of global) — mainly Guangdong, Fujian provinces\n2. Indonesia: 1.2 million tons — rapid cage culture expansion in Lake Toba\n3. Egypt: 800,000 tons — top producer in Africa; Nile Delta is center\n4. Bangladesh: 350,000 tons — integrated rice-fish systems\n5. Philippines: 300,000 tons — GenoMar strains dominant\n\nMarket Segmentation:\n- Global market: $12+ billion annually, growing 5-7% per year\n- Fresh whole fish: $2-4/kg (local markets)\n- Fresh fillets: $6-10/kg (restaurants, supermarkets)\n- Frozen fillets: $4-8/kg (export, food service)\n- Smoked/dried: $5-8/kg (Africa, Caribbean)\n- Value-added (breaded, marinated): $8-15/kg\n\nFarming Systems Spectrum:\n1. Extensive Pond Culture: Low input, 0.5-1 ton/ha/year, subsistence to small commercial\n2. Semi-Intensive Pond: Supplemented feeding, 3-8 tons/ha/cycle\n3. Intensive Pond: High aeration/feeding, 15-30 tons/ha/cycle\n4. Cage Culture: In rivers/lakes/reservoirs, 30-60 kg/m³\n5. Tank Systems: Urban/small space, 20-50 kg/m³\n6. RAS (Recirculating Aquaculture Systems): 95% water reuse, 50-100 kg/m³, highest capital but lowest water use\n7. Rice-Fish Integration: Dual income from rice and fish, 0.5-2 tons/ha additional protein\n\nCareer Opportunities & Economics:\n- Small-scale backyard ($500-5,000): 200-500 kg/year, $1,000-3,000 revenue\n- Medium commercial ($20,000-100,000): 5-30 tons/year, $10,000-60,000 revenue\n- Hatchery operations ($10,000-100,000): Fry production for regional farms\n- Processing facility ($100,000-500,000): Filleting, smoking, packaging\n- Export operation ($500,000+): International frozen fillet supply chain",
        },
        {
          type: "code",
          text: "Tilapia Species Comparison\n────────────────────────────────────────────\nSpecies          | Growth   | Temp Range  | Max Size | Best Use\n────────────────────────────────────────────\nNile (O. niloticus)| Fast     | 20-35°C    | 3-5 kg   | Commercial ponds/cages\nMozambique        | Slow     | 15-38°C    | 0.3 kg   | Hardy/polyculture\nBlue (O. aureus)  | Medium   | 10-35°C    | 1-2 kg   | Cold climates\nGIFT strain       | V.Fast   | 22-32°C    | 2-3 kg   | Intensive commercial\nSPF strains       | Fast     | 22-34°C    | 2-4 kg   | Disease-sensitive areas\n────────────────────────────────────────────\n\nGlobal Market Structure ($12B+)\n────────────────────────────────────────────\nSegment           | Value    | Margin | Barrier\n────────────────────────────────────────────\nLive whole fish   | $2-4/kg  | 30-50% | Low (local)\nFresh fillets     | $6-10/kg | 40-60% | Medium (handling)\nFrozen fillets    | $4-8/kg  | 25-40% | High (cold chain)\nSmoked/dried      | $5-8/kg  | 50-70% | Low-Medium\nValue-added       | $8-15/kg | 50-80% | Medium-High\n────────────────────────────────────────────\nTarget: Start at 0.5-1 ha, produce 3-8 tons/cycle",
        },
        {
          type: "note",
          text: "Open-Source Aquaculture Tools: farmOS (farmOS.org) and LiteFarm are free farm management platforms that can track fish growth, feed costs, water quality, and harvest records for aquaculture operations. Combine with ESP32 water quality sensors for automated monitoring dashboards.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jywBDrfO6LQ",
          caption: "Backyard Tilapia Farming Tutorial (Episode 2).",
          summary: "Episode two of a backyard tilapia farming tutorial. It shows how to care for tilapia in a backyard system.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "SRAC - Tilapia species & production overview",
              url: "https://srac.msstate.edu/tilapia.html",
              note: "Why tilapia dominate warm-water aquaculture: hardiness, water-quality tolerance and feeding flexibility.",
            },
            {
              label: "AgMRC - Tilapia commodity profile",
              url: "https://www.agmrc.org/commodities-products/aquaculture/aquaculture-fin-fish-species/tilapia",
              note: "US market structure, harvest-size economics and marketing constraints to plan around.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why is tilapia called the 'aquatic chicken'?",
              options: [
                "Because of its adaptability, fast growth, and mild taste",
                "Because it lives on land",
                "Because it is always white",
                "Because it looks like a chicken",
              ],
              answerIndex: 0,
            },
            {
              question: "How many eggs can a female tilapia lay per breeding cycle?",
              options: [
                "200-500",
                "1,000-2,000",
                "5,000-10,000",
                "50-100",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the global tilapia market value?",
              options: [
                "$25 billion",
                "$12+ billion",
                "$5 billion",
                "$2 billion",
              ],
              answerIndex: 1,
            },
            {
              question: "How much faster do GIFT strains grow compared to original Nile tilapia?",
              options: [
                "10-20% faster",
                "30-40% faster",
                "60-85% faster",
                "200% faster",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Pond Construction & Preparation",
      objectives: [
        "Remember — list the factors in siting and building a fish pond.",
        "Understand — explain how soil, water supply, and drainage set pond design.",
        "Apply — prepare a pond: dry, lime, fertilise, and fill.",
        "Analyze — diagnose water loss, seepage, and bottom problems.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Pond Design for Tilapia\nPond Types and Engineering Specifications:\n\n1. Earthen Ponds: Most common and cost-effective ($0.50-2/m²)\n- Size: 500-5,000m² per pond (2,000m² ideal for small commercial)\n- Depth: 1-1.5m at center, 0.5m at edges (V-shaped profile)\n- Side slope: 3:1 (horizontal:vertical) for stability\n- Freeboard: 30-50cm above max water level to prevent overflow\n- Bottom: Compacted clay layer (15-20cm) to prevent seepage\n- Expected seepage: <5cm/day in well-constructed ponds\n\n2. Lined Ponds: For areas with sandy/rocky soils ($3-8/m²)\n- HDPE liner (0.5-1mm thick, UV-stabilized)\n- Protection layer: 10cm sand or geotextile underliner\n- Expected lifespan: 15-25 years with proper installation\n- Prevents 100% water seepage loss\n\n3. Concrete Tanks: Urban/small-space operations ($20-50/m²)\n- Wall thickness: 15-20cm reinforced concrete\n- Floor: 10cm concrete on gravel base\n- Size: 10-100m² per tank\n- Drain: Central drain with standpipe for easy harvesting\n- Stocking density: 20-50 fish/m² (vs 3-5 in earthen ponds)\n\nEssential Pond Components:\n- Inlet: Filtered water supply with 2mm mesh screen to prevent wild fish entry\n- Overflow: Maintains maximum water level during rain\n- Bottom drain: Complete drainage for harvesting and preparation\n- Aeration: Paddle wheel (1 HP per 0.5 ha) or air blowers\n- Embankments: 1m above max water level, planted with grass for erosion control\n- Walkways: 1m wide between ponds for feeding and monitoring\n- Feed alley: Central path for efficient distribution",
        },
        {
          type: "paragraph",
          text: "Pond Preparation Protocol\nA properly prepared pond is the foundation of a successful crop:\n\nStep 1: Drain & Dry (2-4 weeks)\n- Drain all water through the bottom drain\n- Allow the pond bottom to dry completely until cracks appear\n- Apply quick lime (calcium oxide) at 200-300 kg/ha to kill pathogens\n- Sun UV exposure destroys parasites, bacteria, and weed seeds\n- This step alone prevents 60-70% of common fish diseases\n\nStep 2: Lime the Bottom\n- Apply agricultural lime (calcium carbonate) after sun-drying\n- Rate: 500-1,000 kg/hectare (adjust based on soil pH test)\n- Target: Raise bottom soil pH to 7.0-7.5\n- Purpose: Neutralizes soil acidity, releases nutrients, kills acid-loving parasites\n- Wait 7-10 days before filling\n\nStep 3: Fill with Water\n- Fill to 80-100cm depth (deeper water = more stable temperature)\n- Filter all incoming water through 2mm mesh screen\n- Well water may need dechlorination (24-hour aeration)\n- Allow 3-7 days for natural phytoplankton bloom\n- Green water = healthy plankton ecosystem\n\nStep 4: Water Quality Testing\n- pH: 6.5-8.5 (optimal 7.0-8.0)\n- Dissolved Oxygen: >5 mg/L\n- Ammonia (NH3): <0.5 mg/L\n- Nitrite (NO2): <0.5 mg/L\n- Alkalinity: >100 mg/L as CaCO3\n- Temperature: 25-30°C\n- Turbidity: 30-50cm Secchi disk reading\n\nStep 5: Stock\n- Stock when plankton bloom is visible (greenish water)\n- Fingerling size: 2-5g (5-8cm) — larger fingerlings have better survival\n- Earthen ponds: 3-5 fingerlings/m²\n- Concrete tanks: 20-50 fingerlings/m²\n- Mixed sizes cause cannibalism — always stock uniform sizes",
        },
        {
          type: "code",
          text: "Pond Stocking & Economics Calculator\n───────────────────────────────────────────\nScenario: 2,000m² earthen pond (0.2 hectare)\n\nStocking:\n  Density: 4 fingerlings/m²\n  Total fingerlings: 8,000\n  Fingerling cost: $0.02-0.05 each = $160-400\n  Average weight at stocking: 5g\n  Total biomass at stocking: 40 kg\n\nGrowth:\n  Feed Conversion Ratio: 1.7\n  Target harvest weight: 500g\n  Expected survival: 80%\n  Harvest count: 6,400 fish\n  Total harvest weight: 3,200 kg\n  Feed required: 3,200 × 1.7 = 5,440 kg\n  Feed cost (@ $0.80/kg): $4,352\n\nRevenue:\n  Wholesale (@ $3/kg): $9,600\n  Direct market (@ $5/kg): $16,000\n  Restaurants (@ $7/kg): $22,400\n\nProfit (wholesale): $9,600 - $4,352 - $400 - $500 = $4,348\nProfit (direct): $16,000 - $4,352 - $400 - $500 = $10,748\n\nROI: 87% (wholesale) to 215% (direct)\nPayback: 7-9 months per cycle",
        },
        {
          type: "note",
          text: "Soil Testing is Critical: Before building any pond, test the soil for clay content (minimum 30% clay needed for water retention), pH (6.0-8.0 acceptable), and organic matter. Sandy soils require liners. Your local agricultural extension office typically offers free or low-cost soil testing.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=M_MhuY588pA",
          caption: "How to set up a tilapia farm and garden \u2014 tutorial (Episode 1).",
          summary: "Episode one of a tutorial on setting up a tilapia farm and garden. It covers building the pond and preparing the system.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "SRAC - Fact sheet library (site selection & construction series)",
              url: "https://srac.msstate.edu/FactSheets.html",
              note: "The authoritative collection covering site selection, pond construction and preparation.",
            },
            {
              label: "Ohio State South Centers - Site Selection, Facility Design & Systems Selection",
              url: "https://southcenters.osu.edu/sites/southc/files/site-library/site-documents/abc/SiteSelectFacilityDesignSystemsSelect.pdf",
              note: "Soil permeability testing, water supply and pond layout decisions before you dig.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the optimal depth for an earthen tilapia pond at center?",
              options: [
                "10m+",
                "30-50cm",
                "80-150cm",
                "3-5m",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should you sun-dry the pond bottom before filling?",
              options: [
                "To warm the water faster",
                "It is not necessary",
                "To make the water prettier",
                "Sun UV and lime kill 60-70% of pathogens and parasites",
              ],
              answerIndex: 3,
            },
            {
              question: "What minimum clay content is needed for earthen pond soil?",
              options: [
                "30% or more",
                "Clay content doesn't matter",
                "5%",
                "15%",
              ],
              answerIndex: 0,
            },
            {
              question: "When should you stock fingerlings after filling a pond?",
              options: [
                "Immediately after filling",
                "After 3-7 days when plankton bloom is visible",
                "After 3 months",
                "Whenever convenient",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Tilapia Breeding & Hatchery",
      objectives: [
        "Remember — describe tilapia reproduction and mouthbrooding.",
        "Understand — explain why all-male populations are preferred for grow-out.",
        "Apply — run a hatchery cycle from broodstock to fry.",
        "Evaluate — judge when to buy fingerlings versus breeding on-farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Natural Breeding Behavior\nTilapia are maternal mouthbrooders — a remarkable adaptation where females incubate fertilized eggs in their buccal cavity (mouth) for 10-14 days. During incubation, the female does not eat and periodically rolls the eggs with her tongue to ensure even aeration. After hatching, fry remain in the mother's mouth for an additional 7-14 days, emerging briefly to feed and retreating when threatened.\n\nBreeding Setup Requirements:\n- Ponds: 50-200m² dedicated breeding ponds\n- Sex ratio: 1 male : 2-3 females (optimal fertilization)\n- Density: 2-3 fish/m² (overcrowding reduces breeding success)\n- Nesting areas: Shallow zones (20-30cm depth) with flat stones or platforms\n- Water temperature: 25-28°C (breeding stops below 20°C)\n- Water quality: pH 7.0-8.5, DO >4 mg/L, ammonia <0.5 mg/L\n- Feed: High-protein (32-35%), fed at 2-3% body weight/day\n\nBreeding Cycle Timeline:\nDay 1-3: Males establish territories, dig saucer-shaped nests (30-40cm diameter)\nDay 4-5: Females inspect nests, release 200-2,000 eggs into nest\nDay 5: Males release milt (sperm) over eggs, female immediately scoops eggs into mouth\nDay 5-19: Incubation in female's mouth (10-14 days, temperature-dependent)\nDay 19-21: Fry become free-swimming (1.5-2.5mm, yolk sac absorbed)\nDay 21-35: Fry shelter near mother, she collects them when threatened\nDay 35+: Fry disperse permanently\n\nReproduction Rate:\n- First spawning: 8-12 weeks of age (when females reach 100-200g)\n- Breeding interval: Every 4-6 weeks in warm conditions\n- Eggs per spawn: 100-2,000 (varies with female size; 300g female = ~800 eggs)\n- Annual production per female: 10,000-30,000 fry\n- A 200m² pond with 100 females: 20,000-50,000 fry per cycle, 100,000-300,000 fry per year",
        },
        {
          type: "paragraph",
          text: "Hatchery Systems for Commercial Fry Production\n\n1. Hapa System (Most Common for Small-Medium Hatcheries)\n- Fine-mesh net enclosures (1-2mm mesh) suspended in a pond\n- Standard size: 2m × 1m × 1m (2m³ volume)\n- Stock 10-15 breeding pairs per hapa (1.5-2 kg total broodstock)\n- Provide shelter (plastic mesh or coconut fronds) to reduce stress\n- Fry escape through the fine mesh into the surrounding pond\n- Feed broodstock high-quality 35% protein pelleted feed daily\n- Expected yield: 3,000-5,000 fry per hapa per cycle (4-6 weeks)\n- Advantage: Low cost ($5-10 per hapa), good survival (70-85%)\n\n2. Indoor Hatchery (Highest Control and Survival)\n- Fiberglass or concrete tanks: 1,000-5,000 liters\n- Stock 20-30 breeding pairs per tank (density: 2-3 pairs/m²)\n- Aeration: Continuous air stone or diffused aeration\n- Temperature control: Heaters to maintain 26-28°C\n- Collect fry daily from the tank bottom\n- Expected yield: 5,000-10,000 fry per tank per cycle\n- Advantage: Highest survival (90-95%), year-round production, predator-free\n\n3. Automatic Egg Incubators (Highest Technology)\n- McDonald jars or Zuger incubators\n- Flowing water suspends fertilized eggs\n- Eliminates the female entirely — harvest eggs from gravid females\n- Requires skilled labor for egg stripping\n- Survival: 85-95%\n\nSex Reversal Protocol (All-Male Production):\nMale tilapia grow 40-60% faster than females and don't waste energy on egg production. Commercial operations produce 95-99% male populations.\n\n17α-methyltestosterone (MT) Treatment:\n- Prepare medicated feed: 60mg MT per kg of starter feed\n- Mix MT first in a small amount of ethanol (10ml), then add to 1kg feed\n- Feed to fry from first feeding (day 1-2 after yolk absorption) for 21-28 days\n- Critical: Fry must be treated before 21 days old; older fish cannot be sex-reversed\n- Result: 95-99% phenotypic males\n- Safety: MT is metabolized by the fish; no residue at harvest after withdrawal period",
        },
        {
          type: "code",
          text: "Fry Production & Growth Timeline\n─────────────────────────────────────────────\nDay 0:    Female releases eggs into mouth\nDay 10-14: Eggs hatch in mouth (temp-dependent)\nDay 14-28: Fry shelter in mother's mouth\nDay 21-35: Fry become free-swimming\nDay 35-42: Wean to commercial fry feed\nDay 42-56: Grow to 1-2g fingerlings\nDay 56-84: Grow to 5-10g fingerlings\nDay 84:    Transfer to grow-out ponds\n─────────────────────────────────────────────\n\nGrowth to Market Size:\n─────────────────────────────────────────────\nAge (months) | Weight   | Feed      | Protein\n─────────────────────────────────────────────\n0 (stocking) | 5g       | Fry feed  | 45-50%\n1            | 10-15g   | Crumble   | 38-42%\n2            | 30-50g   | 2mm pellet| 35-38%\n3            | 80-120g  | 3mm pellet| 30-32%\n4            | 150-220g | 3mm pellet| 28-30%\n5            | 250-350g | 4mm pellet| 28-30%\n6            | 350-500g | 4mm pellet| 25-28%\n7-8          | 500g+    | Harvest!  | 25-28%\n─────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "All-male tilapia production is essential for commercial profitability. Without sex reversal, mixed populations will breed uncontrollably in grow-out ponds, leading to stunted fish (30-50g) competing for food with market-sized fish. If you cannot produce MT-treated fry, purchase from a certified hatchery.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pmDkUM7eEtY",
          caption: "Tilapia farming process \u2014 from spawning to harvest.",
          summary: "A KSU Aquaculture video on the tilapia farming process. It follows tilapia from spawning through to harvest.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Texas A&M - Sex Reversal of Tilapia in Earthen Ponds",
              url: "https://extension.rwfm.tamu.edu/wp-content/uploads/sites/8/2013/09/Sex-Reversal-of-Tilapia-in-Earthen-Ponds.pdf",
              note: "Brood-stock stocking and hormonal monosex fry production - the standard hatchery practice.",
            },
            {
              label: "WorldFish - Extension Manual on Mono-sex Tilapia Production",
              url: "https://digitalarchive.worldfishcenter.org/bitstreams/41268f3e-2aaa-4c20-87ad-c10c9d0113a0/download",
              note: "The 10-day sex-reversal feeding window plus nursery and grow-out steps in one manual.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What type of brooding behavior do tilapia exhibit?",
              options: [
                "Egg scattering like salmon",
                "Nest building and abandonment",
                "Mouthbrooding — females incubate eggs in their mouths",
                "Live birth like sharks",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is sex reversal (all-male production) important?",
              options: [
                "Females eat too much",
                "Males taste better",
                "Males are easier to catch",
                "Males grow 40-60% faster and don't waste energy on egg production",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the expected fry yield from a single 2m hapa with 10-15 breeding pairs per cycle?",
              options: [
                "3,000-5,000 fry",
                "20,000+ fry",
                "100-500 fry",
                "1,000-2,000 fry",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the minimum age for effective MT sex reversal treatment?",
              options: [
                "Under 7 days old",
                "Under 21 days old",
                "Under 60 days old",
                "Age doesn't matter",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Feed Management & Nutrition",
      objectives: [
        "Remember — state tilapia nutrient needs at each stage.",
        "Understand — explain how feeding rate and frequency affect growth and water quality.",
        "Apply — feed to a schedule with correct rates and pellet size.",
        "Analyze — calculate a feed conversion ratio and adjust management.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Tilapia Nutritional Requirements\nTilapia are remarkably efficient omnivores with a long intestine adapted for plant-based feed digestion. Understanding their nutritional needs at each life stage is critical for profitable growth.\n\nProtein Requirements by Life Stage:\n- Fry (0-1g, first 4 weeks): 45-50% crude protein, 10-15% lipids\n- Fingerling (1-10g, weeks 4-12): 35-40% crude protein\n- Grow-out phase 1 (10-200g): 30-32% crude protein\n- Grow-out phase 2 (200-500g): 28-30% crude protein\n- Finishing (500g+): 25-28% crude protein\n\nEssential Amino Acids (must come from feed):\n- Lysine: 1.6-2.0% of protein (first limiting amino acid in plant feeds)\n- Methionine + Cysteine: 0.8-1.0% of protein\n- Tryptophan: 0.2-0.3% of protein\n\nLipid and Carbohydrate:\n- Lipids: 6-10% of diet (too high causes fatty liver)\n- Carbohydrates: 25-40% (tilapia digest plant starches well, unlike carnivorous fish)\n- Fiber: <5% in diet (tilapia cannot digest high fiber)\n\nFeed Conversion Ratio (FCR) Benchmarks:\n- Excellent: 1.3-1.5 kg feed/kg fish (GIFT strain, optimal conditions)\n- Good: 1.5-1.8 (commercial farms)\n- Average: 1.8-2.2 (small-scale, pond culture)\n- Poor: >2.5 (indicates disease, poor feed, or water quality issues)\n\nFeed Types and Costs:\n1. Commercial Floating Pellets: $0.50-1.20/kg — balanced, convenient, visible feeding\n2. Commercial Sinking Pellets: $0.40-0.90/kg — better for bottom feeders, less waste monitoring\n3. Farm-Made Feed: $0.25-0.50/kg — requires mixer, pelletizer, ingredient sourcing\n4. Natural Supplements: Duckweed, water spinach, azolla — near-free but variable nutrition",
        },
        {
          type: "paragraph",
          text: "Feeding Management Strategies\n\nStrategy 1: Fixed-Rate Feeding (Simplest)\n- Feed 2-5% of total fish body weight per day, split into 2-3 meals\n- Calculate total biomass monthly by sampling 20-30 fish\n- Example: 5,000 fish averaging 200g = 1,000 kg biomass → 20-30 kg feed/day\n- Adjust monthly as fish grow\n\nStrategy 2: Feeding Tray Method (Most Accurate)\n- Place perforated feeding trays (0.5m² plastic mesh) at pond bottom\n- Feed estimated amount, check trays after 20-30 minutes\n- If feed is consumed completely → increase by 10% next feeding\n- If feed remains after 30 minutes → decrease by 10%\n- Reduces waste by 30-40% compared to fixed-rate feeding\n\nStrategy 3: Demand Feeding (Most Natural)\n- Install demand feeders with float-activated mechanism\n- Fish bite a trigger, dispensing small amounts of feed\n- Available 24/7 in cage culture systems\n- Reduces labor but requires reliable equipment\n\nFeeding Schedule by Size:\n- Fry (<1g): 5-8 times daily, crumbled feed, 10-15 min per feeding\n- Small fingerling (1-10g): 3-4 times daily, 2mm pellet\n- Medium fingerling (10-100g): 2-3 times daily, 3mm pellet\n- Grower (100-300g): 2 times daily, 4mm pellet, 2-3% BW/day\n- Market size (300g+): 2 times daily, 5mm pellet, 1.5-2% BW/day\n\nFeeding Response Indicators:\n- Active splashing and competition: Fish are healthy and hungry\n- Slow approach to feeding area: Possible stress, check water quality\n- Refusal to eat: Immediate investigation — disease, DO depletion, or temperature stress",
        },
        {
          type: "code",
          text: "Feed Cost Calculator\n─────────────────────────────────────────\nScenario: 10,000 fish, target 500g from 50g\n\nBiomass start: 10,000 × 50g = 500 kg\nBiomass target: 10,000 × 500g = 5,000 kg\nTotal growth needed: 4,500 kg\nFeed required (FCR 1.7): 7,650 kg\n\nFeed Cost by Type:\n  Commercial pellet ($0.80/kg):  $6,120\n  Farm-made ($0.35/kg):         $2,678\n  Mixed (50/50):                $4,399\n\nFeeding Rate Schedule:\n  Week 1-4:   4% BW/day → 20 kg/day → 280 kg\n  Week 5-8:   3.5% BW/day → 52 kg/day → 1,456 kg\n  Week 9-12:  3% BW/day → 80 kg/day → 2,240 kg\n  Week 13-16: 2.5% BW/day → 95 kg/day → 2,660 kg\n  Week 17-24: 2% BW/day → 100 kg/day → 3,360 kg\n  Total: ~7,650 kg (≈ FCR 1.7) │ Cost: $2,678-$6,120\n─────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Overfeeding is the #1 cause of fish kills in tilapia farming. Uneaten feed decomposes within 48 hours, consuming dissolved oxygen and releasing ammonia. Always start below estimated needs and increase gradually. The feeding tray method prevents 30-40% feed waste — on a 5,000-fish pond, that's $500-1,500 saved per cycle.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=WLIDWtJMGBw",
          caption: "Feeding tilapia in large intensive aquaculture ponds.",
          summary: "A video on feeding tilapia in large intensive aquaculture ponds. It shows feeding methods and ration management.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Global Seafood Alliance - Advances in Tilapia Nutrition",
              url: "https://www.globalseafood.org/advocate/advances-in-tilapia-nutrition-part-1/",
              note: "Practical feeding regimes and 32-35% crude-protein grow-out feed formulation guidance.",
            },
            {
              label: "Nile tilapia growth and environmental factors review (open access)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9640449/",
              note: "How feeding frequency, temperature and diet interact with feed conversion and growth.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What protein level is needed for tilapia fry (0-1g)?",
              options: [
                "60-70%",
                "45-50%",
                "25-30%",
                "15-20%",
              ],
              answerIndex: 1,
            },
            {
              question: "What is an optimal Feed Conversion Ratio (FCR) for commercial tilapia farming?",
              options: [
                "0.5-1.0",
                "1.3-1.8",
                "3.0-4.0",
                "5.0-6.0",
              ],
              answerIndex: 1,
            },
            {
              question: "How much feed waste can the feeding tray method reduce compared to fixed-rate feeding?",
              options: [
                "5-10%",
                "15-20%",
                "30-40%",
                "No difference",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the most common feeding mistake in tilapia farming?",
              options: [
                "Using commercial pellets",
                "Feeding too little",
                "Feeding at night",
                "Overfeeding — uneaten feed depletes oxygen and releases ammonia",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Water Quality & Disease Management",
      objectives: [
        "Remember — list the critical water quality parameters for tilapia.",
        "Understand — explain how oxygen, ammonia, and temperature interact.",
        "Apply — monitor water quality and respond to dangerous readings.",
        "Analyze — diagnose a fish kill or disease outbreak from water and signs.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Water Quality Parameters — The Non-Negotiable Foundation\nWater quality is the single most important factor in tilapia farming. Fish live in their waste — unlike land animals, they cannot move away from poor conditions. Maintaining optimal water parameters prevents 80% of disease problems.\n\nCritical Parameters and Actions:\n\n1. Dissolved Oxygen (DO): >4 mg/L (optimal 5-8 mg/L)\n   - DO drops below 2 mg/L: Fish gulping air at surface (piping)\n   - DO below 1 mg/L: Mass fish kills within hours\n   - Aeration: 1 HP paddle wheel per 0.5 ha, or 5-10 diffused air stones per 1,000m²\n   - Lowest DO: 4-6 AM (before dawn) — critical monitoring window\n\n2. pH: 6.5-8.5 (optimal 7.0-8.0)\n   - pH below 6: Stressed fish, reduced growth, increased disease susceptibility\n   - pH above 9: Ammonia (NH3) becomes highly toxic even at low concentrations\n   - Buffer: Maintain alkalinity >100 mg/L as CaCO3 to resist pH swings\n   - Adjustment: Lime to raise pH, organic matter to lower pH\n\n3. Ammonia (NH3): <0.5 mg/L total ammonia nitrogen (TAN)\n   - Source: Fish excrete ammonia through gills (primary waste product)\n   - Toxicity increases exponentially with pH and temperature\n   - At pH 9.0 and 30°C, NH3 is 10× more toxic than at pH 7.0 and 25°C\n   - Mitigation: Water exchange (10-20% weekly), aeration, nitrifying bacteria\n\n4. Nitrite (NO2-): <1 mg/L\n   - Intermediate in the nitrogen cycle (NH3 → NO2- → NO3-)\n   - Causes 'brown blood disease' — nitrite binds to hemoglobin, preventing oxygen transport\n   - Treatment: Salt application (3-5 g/L) blocks nitrite uptake at gills\n\n5. Temperature: 25-30°C (optimal 27-29°C)\n   - Growth rate roughly doubles with every 8°C increase (up to 30°C)\n   - Below 18°C: Fish stop feeding\n   - Below 12°C: Can be lethal for Nile tilapia\n   - Above 35°C: Heat stress, reduced oxygen solubility\n\nMonitoring Schedule:\n- Daily (6-7 AM): Temperature, DO, visual observation of fish behavior\n- Weekly: pH, ammonia, alkalinity, Secchi disk turbidity\n- Monthly: Complete panel (nitrate, nitrite, hardness, conductivity)\n- After any event: Heavy rain, mortality, feeding refusal",
        },
        {
          type: "paragraph",
          text: "Common Tilapia Diseases and Treatments\n\n1. Aeromonas hydrophila Infection (Bacterial)\n- Symptoms: Skin ulcers, hemorrhages, fin rot, dropsy (swollen abdomen)\n- Favored by: High temperature (>28°C), poor water quality, overcrowding\n- Treatment: Oxytetracycline in feed (55 mg/kg body weight for 10 days)\n- Prevention: Maintain DO >5 mg/L, avoid overcrowding, remove dead fish immediately\n\n2. Columnaris (Flavobacterium columnare)\n- Symptoms: White/gray patches on skin, fin erosion, 'saddleback' lesion on dorsal area\n- Favored by: Temperatures 20-28°C, handling stress, poor water quality\n- Treatment: Copper sulfate (0.15 mg/L for 10 days), salt baths (3 ppt for 15 min)\n- Prevention: Minimize handling, maintain stable temperature, quarantine new stock\n\n3. Ichthyophthirius multifiliis (Ich — Parasitic Protozoan)\n- Symptoms: White spots on body, fins, and gills; flashing (rubbing against objects)\n- Life cycle: 3-7 days at 25°C; free-swimming theronts for 48 hours\n- Treatment: Salt (5 ppt sustained), formalin (25 ppm for 1 hour)\n- Prevention: Quarantine all new stock for 2 weeks, avoid temperature fluctuations\n\n4. Ectoparasites (Gyrodactylus, Dactylogyrus — Monogenean Worms)\n- Symptoms: Excess mucus, flashing, lethargy, visible worms under hand lens\n- Treatment: Praziquantel (2 mg/L bath for 24 hours)\n- Prevention: Clean water, proper stocking density, periodic salt treatment\n\n5. Swim Bladder Disorder (Physiological)\n- Symptoms: Fish floating upside down or swimming abnormally\n- Common in fry: Overfeeding, bacterial infection, genetic defect\n- Treatment: Reduce feeding, improve water quality, Epsom salt baths\n- Prevention: Uniform fingerling sizes, avoid overfeeding first week",
        },
        {
          type: "code",
          text: "Water Quality Decision Matrix\n──────────────────────────────────────────────\nParameter    | Safe      | Warning    | Critical Action\n────────────────────────────────────────────\nDO (mg/L)    | 5-8       | 3-4        | Aerate immediately, <2 = fish kills\npH           | 7.0-8.0   | 6.5-6.9    | Lime to raise, stop feeding if <6\n             |           | 8.1-8.5    | Check ammonia, water exchange\nAmmonia      | <0.5      | 0.5-1.0    | 20% water exchange + aeration\nNitrite      | <0.5      | 0.5-1.0    | Add salt 3 g/L, increase aeration\nTemperature  | 25-30°C   | 20-25°C    | Reduce feeding rate, add shade\n             |           | 30-35°C    | Increase depth, add shade/aeration\nSecchi Disk  | 30-50cm   | <20 or >80 | <20: phytoplankton bloom risk\n──────────────────────────────────────────────\n\nCritical Monitoring Hours:\n  DO is lowest 4-6 AM (before sunrise photosynthesis)\n  Temperature peaks 2-4 PM\n  Check fish behavior: Morning = DO status, Afternoon = temp status",
        },
        {
          type: "note",
          text: "Prevention beats treatment 10:1 in aquaculture. A well-maintained pond with proper aeration, correct stocking density, and good water quality will rarely need medication. When disease appears, the first treatment should always be 20-30% water exchange and improved aeration — not antibiotics.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Y1iWEgDjnl4",
          caption: "How to check water quality in fish farming — simple tests and quick fixes.",
          summary: "A guide to checking water quality in fish farming. It covers simple tests for common water problems and quick fixes.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Boyd - Farm-Level Issues in Aquaculture Certification: Tilapia",
              url: "https://extension.rwfm.tamu.edu/wp-content/uploads/sites/8/2013/09/Farm-Level-Issues-in-Aquaculture-Certification-Tilapia.pdf",
              note: "Authoritative treatment of dissolved oxygen, ammonia and pH management in tilapia ponds.",
            },
            {
              label: "The Fish Site - Maintaining Good Water Quality on Your Tilapia Farm",
              url: "https://thefishsite.com/articles/how-to-maintain-good-water-quality-on-your-tilapia-farm",
              note: "Practical DO, salinity and ammonia targets with monitoring advice.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "At what dissolved oxygen level will tilapia start dying?",
              options: [
                "Below 1 mg/L",
                "Below 2 mg/L",
                "Below 4 mg/L",
                "Below 8 mg/L",
              ],
              answerIndex: 1,
            },
            {
              question: "What causes 'brown blood disease' in tilapia?",
              options: [
                "High nitrite levels binding to hemoglobin",
                "Low salinity",
                "High pH",
                "High temperature",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is ammonia more toxic at pH 9 than pH 7?",
              options: [
                "Fish are weaker at high pH",
                "Ammonia exists in more toxic un-ionized form at higher pH",
                "The bacteria change at high pH",
                "It isn't more toxic — same amount is dangerous",
              ],
              answerIndex: 1,
            },
            {
              question: "What should be your FIRST response when fish show disease symptoms?",
              options: [
                "Add more feed to boost immunity",
                "Add antibiotics immediately",
                "Do a 20-30% water exchange and improve aeration",
                "Harvest all fish",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Harvesting, Processing & Marketing",
      objectives: [
        "Remember — describe harvesting and handling methods for tilapia.",
        "Understand — explain how stress and temperature affect product quality.",
        "Apply — harvest, chill, and process fish to market standard.",
        "Evaluate — compare live, whole, and fillet markets for margin.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvesting Methods and Timing\nWhen tilapia reach market size (300-600g, typically 6-8 months from stocking), it's time to harvest. Proper harvesting technique directly affects fish quality and market price.\n\nHarvest Methods:\n\n1. Complete Harvest (Pond Drain)\n- Drain pond completely through the bottom drain\n- Collect fish in the harvest basin with dip nets\n- Grade by size for different market channels\n- Allows full pond preparation for next cycle\n- Best for: Small ponds, end-of-cycle, partial operations\n\n2. Selective Harvest (Seine Netting)\n- Use a seine net (mesh size: 2-3cm stretched) across the pond\n- Pull slowly to corner, scoop with landing net\n- Grade fish: Return undersized (<300g) to pond\n- Can harvest 30-50% of stock per grading\n- Monthly grading from 4 months onward maximizes revenue\n\n3. Cage Harvest\n- Lift cage from water, transfer to holding tank or directly to transport\n- Simplest method, no pond disturbance\n- Can harvest individual cages without affecting others\n\nHarvest Best Practices:\n- Timing: Early morning (5-7 AM) when water is coolest and DO highest\n- Reduce/stop feeding 24-48 hours before harvest (cleaner gut, better taste)\n- Handle gently: Slime coat damage → post-harvest spoilage\n- Keep fish in water until the last moment\n- Use ice slurry for immediate chilling after harvest\n- Transport in insulated containers with ice or oxygen\n\nYield Expectations by System:\n- Extensive earthen ponds: 2-4 tons/ha/year\n- Semi-intensive ponds: 4-8 tons/ha/cycle (2-3 cycles/year)\n- Intensive ponds: 15-30 tons/ha/cycle\n- Cages: 30-60 kg/m³\n- RAS: 50-100 kg/m³",
        },
        {
          type: "paragraph",
          text: "Post-Harvest Handling and Value Addition\n\nChilling Protocol (Critical for Quality):\n- Core body temperature must reach 0-4°C within 1 hour of death\n- Ice-to-fish ratio: 1:1 by weight\n- Use flake ice (not block ice) for faster, more uniform cooling\n- Slurry ice (seawater + ice) reaches core temperature 2× faster\n- Chilled fish shelf life: 5-7 days on ice\n\nProcessing Value Ladder:\n\n1. Whole Fresh Fish ($2-4/kg)\n- Minimal processing, highest volume\n- Requires: Ice, insulated transport, same-day delivery\n- Markets: Local wet markets, roadside stands, direct to households\n\n2. Gutted & Scaled ($3-5/kg)\n- Removes innards, extends shelf life to 3-4 days on ice\n- Requires: Simple processing space, clean water, knives\n- Markets: Supermarkets, restaurants\n\n3. Fillets ($6-10/kg)\n- 35-40% yield from whole fish (fillet weight)\n- Requires: Filleting knives, clean surface, cold room\n- Can be vacuum-packed and frozen (-18°C for 6-12 months)\n\n4. Smoked Tilapia ($5-8/kg)\n- Traditional preservation method, 3-6 month shelf life\n- Kiln smoking at 70-80°C for 4-8 hours\n- Popular across West Africa and Caribbean\n\n5. Value-Added Products ($8-15/kg)\n- Breaded fillets, fish cakes, marinated portions\n- Requires: Processing facility, packaging equipment, HACCP certification\n- Markets: Supermarkets, food service, export\n\nMarketing Channels and Margins:\n- Direct to consumer (farm gate, farmers market): 80-100% margin\n- Restaurants/hotels: 50-70% margin\n- Supermarkets: 40-60% margin\n- Wholesale/processors: 25-40% margin\n- Export: 20-35% margin (but highest volume)\n\nPricing Strategy:\n- Never undercut local market price by more than 10% — it signals desperation\n- Differentiate by freshness, consistent size, and reliable supply\n- Offer subscription delivery to restaurants for guaranteed income",
        },
        {
          type: "code",
          text: "Harvest Economics Calculator\n───────────────────────────────────────────\nScenario: 0.2 ha pond, 8,000 stocked, 80% survival\n\nHarvest: 6,400 fish × 500g = 3,200 kg\n\nRevenue by Channel:\n  Direct market  ($5/kg):  $16,000\n  Restaurant     ($7/kg):  $22,400\n  Wholesale      ($3/kg):  $ 9,600\n\nProcessing Uplift (3,200 kg whole):\n  35% fillet yield: 1,120 kg fillets\n  Fillets @ $8/kg:         $ 8,960\n  Frames/bones (soup):    $  960\n  Total processed:        $ 9,920\n  vs whole wholesale:     $ 9,600\n\nCosts:\n  Fingerlings:              $  400\n  Feed (7,650 kg):         $ 4,352\n  Labor:                   $ 1,500\n  Aeration/power:          $  600\n  Pond maintenance:        $  400\n  Total costs:             $ 7,252\n\nNet Profit:\n  Direct market:           $ 8,748\n  Restaurant sales:        $15,148\n  Wholesale:               $ 2,348\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Restaurant relationships are the most profitable channel for small-scale tilapia farmers. A single restaurant buying 50-100 kg/week at $7/kg generates $14,000-28,000/year in revenue. Focus on consistent supply, same-day harvest freshness, and proper ice handling — restaurants will pay a premium for reliability.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=m6h9qVV8SlQ",
          caption: "How millions of tilapia are farmed and processed \u2014 inside the tilapia industry.",
          summary: "A look inside a large tilapia farming and processing operation. It shows how millions of tilapia are farmed and processed.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO - Handling, Processing & Marketing of Tilapia",
              url: "https://www.fao.org/4/s4863e/s4863e09.htm",
              note: "Harvest timing matched to markets, plus the post-harvest chain from pond to buyer.",
            },
            {
              label: "SEAFDEC - Farming Tilapia manual",
              url: "https://www.seafdec.org.ph/tilapia/",
              note: "Complete production manual covering cages, pens, ponds and tanks through harvest.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the expected yield from semi-intensive earthen tilapia ponds per hectare per cycle?",
              options: [
                "0.5-1 ton",
                "4-8 tons",
                "15-20 tons",
                "50+ tons",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the recommended ice-to-fish ratio for proper chilling?",
              options: [
                "No ice needed if transported fast",
                "1:5 (ice to fish)",
                "1:2 (ice to fish)",
                "1:1 (equal weight)",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the typical fillet yield from whole tilapia?",
              options: [
                "80-90%",
                "60-70%",
                "35-40%",
                "10-15%",
              ],
              answerIndex: 2,
            },
            {
              question: "Which marketing channel provides the highest margin for small-scale farmers?",
              options: [
                "Direct to consumer (farm gate/market)",
                "Selling to supermarket chains",
                "Export frozen fillets",
                "Wholesale to processors",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
