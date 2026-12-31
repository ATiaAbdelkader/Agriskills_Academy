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

export const extraCourse48: ExtraCourse = {
  title: "Silvopasture & Agroforestry",
  description: "Design and manage farming systems that combine trees, livestock, and crops on the same land. Learn tree selection, pasture management, timber production, and how to build multi-layered productive landscapes.",
  category: "Sustainable Agriculture",
  duration: "8 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 40,
  order: 48,
  instructor: "Dr. James Whitfield",
  instructorTitle: "Academy Instructor",
  tags: ["silvopasture", "agroforestry", "trees", "livestock", "timber"],
  modules: [
    {
      title: "Agroforestry Systems Overview",
      objectives: [
        "Remember — define agroforestry and list its main system types.",
        "Understand — explain how trees, crops, and animals interact productively.",
        "Apply — match an agroforestry system to land and objectives.",
        "Evaluate — judge the long-term trade-offs of planting trees on farmland.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Agroforestry?\nAgroforestry is the intentional integration of trees and shrubs with crops and/or livestock on the same land unit. Unlike industrial monoculture, agroforestry creates multi-layered productive landscapes that mimic natural forest ecosystems while generating farm income.\n\nHistorical Context: Agroforestry is actually the oldest form of agriculture — ancient farmers in Mesoamerica combined corn, beans, and squash under nitrogen-fixing trees thousands of years ago. The term was coined in the 1970s by John Benew at the University of Missouri, but the practices are ancient and refined across every inhabited continent.\n\nFive Main Agroforestry Systems:\n1. Silvopasture: Trees + pasture + livestock (most profitable agroforestry system)\n2. Alley Cropping: Rows of trees with crops grown between alleys\n3. Forest Farming: Cultivating high-value crops under existing forest canopy\n4. Riparian Buffers: Trees along waterways for filtration, erosion control, and habitat\n5. Windbreaks/Shelterbelts: Tree rows for wind protection and microclimate modification\n\nWhy Agroforestry — The Numbers:\n- Productivity: 2-5× more total output per hectare than single-system farming\n- Carbon sequestration: 5-10 tons CO2/hectare/year (highest of any land use)\n- Soil erosion reduction: 50-90% compared to open cropland\n- Water quality: 50-80% reduction in nutrient runoff\n- Biodiversity: 50-100% more species than monocultures\n- Diversified income: 3-5 revenue streams vs 1 in monoculture\n- Climate resilience: Trees buffer crops and livestock from extreme weather\n\nGlobal Adoption:\n- 1 billion+ hectares worldwide (FAO estimate)\n- 40% of African farmland has some agroforestry component\n- Growing rapidly due to carbon credit incentives\n- USDA NRCS provides cost-share funding ($20-50/acre for tree planting)\n- EU Common Agricultural Policy rewards agroforestry with higher payments",
        },
        {
          type: "paragraph",
          text: "Silvopasture Deep Dive — The Most Profitable Agroforestry System\nSilvopasture integrates trees, forage, and livestock in a managed system where each component enhances the others.\n\nThe Synergy Triangle:\n- Trees → provide shade (20-30°F cooler under canopy), wind protection, timber/nut income, carbon sequestration\n- Livestock → manage understory (reduce mowing costs $50-100/acre), fertilize soil with manure (20-40 lbs N/acre/year), eat invasive species\n- Pasture → produces forage for livestock, covers soil, feeds soil biology\n\nDocumented Benefits for Livestock:\n- 10-20% improvement in weight gain (less energy spent on heat dissipation)\n- 15-25% improvement in reproductive rates (reduced heat stress)\n- 30-50% reduction in heat-related mortality\n- Improved animal welfare → access to premium 'pasture-raised' markets ($1-3/lb premium)\n- Winter wind protection reduces cold stress and feed requirements 10-15%\n\nDocumented Benefits for Trees:\n- Natural weed control: Livestock eat competing vegetation (saving $50-150/acre in mowing/herbicide)\n- Fertilization: Manure provides 20-40 lbs N/acre/year (reducing fertilizer need)\n- Carbon sequestration: 3-10 tons CO2/ha/year (earns carbon credit revenue)\n- Reduced fire risk: Grazing reduces fuel load in understory\n\nTree Density Guidelines:\n- Open silvopasture: 40-100 trees/hectare (16-40 per acre) — maximum light, full forage production\n- Moderate: 100-200 trees/hectare (40-80 per acre) — balanced shade and forage\n- Dense (established): 200+ trees/hectare — gradually thin to target density\n- Rule of thumb: Start with 60-80 trees/acre, thin as canopy develops\n\nTimeline to Full Silvopasture:\n- Year 0-2: Plant trees, establish pasture between rows\n- Year 3-5: Begin grazing between tree rows (protect young trees)\n- Year 5-10: Canopy begins closing, shade benefits appear\n- Year 10-20: Full silvopasture benefits realized\n- Year 20+: Timber harvest possible (selective), nut production, maximum carbon credits",
        },
        {
          type: "code",
          text: "Agroforestry System Comparison\n──────────────────────────────────────────────\nSystem          | Trees/ha | Carbon    | Revenue Streams\n──────────────────────────────────────────────\nSilvopasture    | 40-200   | 5-10t/ha  | Timber+Meat+Carbon\nAlley cropping  | 100-400  | 2-5t/ha   | Timber+Crops\nForest farming  | Existing | 0-2t/ha   | Specialty crops\nRiparian buffer | 200-500  | 5-15t/ha  | Ecosystem credits\nWindbreak       | 200-800  | 1-3t/ha   | Crop protection\n──────────────────────────────────────────────\n\nSilvopasture Economics (100 acres, Year 10+):\n──────────────────────────────────────────────\nRevenue Stream      | Annual Value\n──────────────────────────────────────────────\nCattle (50 head)    | $25,000-40,000\nTimber (growing)    | $500-2,000 (annual value increment)\nNuts (chestnuts)    | $3,000-8,000\nCarbon credits      | $3,000-6,000\nReduced costs       | $2,000-5,000 (mowing, fertilizer saved)\n──────────────────────────────────────────────\nTotal:              $33,500-61,000/year\nvs open pasture:    $15,000-25,000/year",
        },
        {
          type: "note",
          text: "Silvopasture is Project Drawdown's #1 ranked agricultural solution for climate change mitigation — it sequesters more carbon per hectare than any other farming system while simultaneously producing food. It's the rare win-win-win: better for the farmer, better for the animals, and better for the planet.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jLZ0KtNx354",
          caption: "Basics of agroforestry — what agroforestry is and how it works.",
          summary: "An introduction to agroforestry. It explains what agroforestry is and how trees and crops or livestock can share a farm.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA National Agroforestry Center",
              url: "https://www.fs.usda.gov/nac/",
              note: "The federal hub for agroforestry research, practice guides and technical assistance.",
            },
            {
              label: "USDA - Agroforestry",
              url: "https://www.usda.gov/forestry/agroforestry",
              note: "The five agroforestry systems defined, from alley cropping to forest farming.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much more productive is agroforestry compared to single-system farming?",
              options: [
                "10× more",
                "10-20% more",
                "50-100% more",
                "2-5× more total output per hectare",
              ],
              answerIndex: 3,
            },
            {
              question: "What is Project Drawdown's #1 ranked agricultural solution for climate change?",
              options: [
                "Silvopasture — trees + pasture + livestock",
                "Cover cropping",
                "Organic farming",
                "No-till agriculture",
              ],
              answerIndex: 0,
            },
            {
              question: "How much do livestock weight gains improve in silvopasture shade?",
              options: [
                "1-2% improvement",
                "10-20% improvement (less heat stress)",
                "50% improvement",
                "No improvement",
              ],
              answerIndex: 1,
            },
            {
              question: "What tree density is recommended for starting a silvopasture system?",
              options: [
                "1,000+ trees per acre",
                "10-20 trees per acre",
                "60-80 trees per acre (40-100 per hectare)",
                "200+ trees per acre",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Tree Selection & Planting",
      objectives: [
        "Remember — list the criteria for selecting agroforestry trees.",
        "Understand — explain how species, spacing, and management shape outcomes.",
        "Apply — select and plant trees for a silvopasture system.",
        "Analyze — plan for tree-crop and tree-livestock competition.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Selecting Trees for Silvopasture\nChoosing the right tree species is the most important long-term decision in agroforestry — you're committing to a 20-100+ year relationship with these trees.\n\nSelection Criteria:\n1. Fast growth: Reach 15-20ft canopy height in 5-10 years (shade benefit timeline)\n2. Wide canopy: Maximum shade footprint per tree (30-60ft spread at maturity)\n3. Deep taproot: Doesn't compete with shallow pasture roots for water and nutrients\n4. Nut/drop products: Additional annual income stream while timber grows\n5. Timber value: Long-term high-value harvest ($50-500/tree at maturity)\n6. Nitrogen fixation: Pair with N-fixing companion species (honey locust, black locust, mimosa)\n7. Leaf litter: Moderate — not too acidic (avoid black walnut allelopathy near sensitive crops)\n8. Climate adaptation: Match to your hardiness zone, rainfall, and soil type\n\nTop Silvopasture Tree Species:\n\nTemperate Climate:\n- Black Walnut (Juglans nigra): Premier timber ($50-200/board ft), nuts ($2-5/lb), allelopathic (keep 50ft from sensitive crops)\n- Honey Locust (Gleditsia triacanthos): Fast-growing, nitrogen fixer, sweet pods for livestock feed (15-20% protein), excellent shade\n- Pin Oak (Quercus palustris): Fast shade (2ft/year), good timber, attracts wildlife\n- Kentucky Coffee Tree (Gymnocladus dioicus): Hardy, unique pods, nitrogen fixer, extreme cold tolerance\n- Chestnuts (Castanea spp.): Nuts for livestock feed + human market ($3,000-8,000/ha/year), fast-growing\n- Hybrid Poplar: Fastest growing timber (3-5ft/year), 15-20 year harvest cycle\n\nTropical/Subtropical:\n- Leucaena leucocephala: Nitrogen fixer, fodder tree (20-25% protein leaves), fast-growing\n- Gliricidia sepium: Shade + nitrogen + firewood, toxic to some insects (natural pest control)\n- Moringa oleifera: Nutritious leaves for livestock (27% protein), fast-growing, drought-tolerant\n- Banana (Musa spp.): Quick shade + fruit income while slower timber trees establish\n- Papaya (Carica papaya): Fast income (fruit in 6-9 months) while timber trees establish\n\nPlanting Guidelines:\n- Timing: Plant during rainy season (or early spring with irrigation)\n- Seedling size: Containerized seedlings (1-3 gallon) have 85-95% survival; bare root (60-80%)\n- Tree guards: Essential — protect from livestock rub, antler rubbing, rodents\n- Mulch: 1m radius, 10cm deep organic mulch (keep 10cm away from trunk)\n- Spacing: Based on target density (see module 1 guidelines)\n- Water: Weekly during first 2 dry seasons (50-100 liters/tree/week)\n- Weed control: Keep 1m radius free of competing vegetation for first 3 years",
        },
        {
          type: "paragraph",
          text: "Establishment & Maintenance Timeline\n\nYear 0: Planning & Preparation\n- Soil test site (pH, nutrients, drainage, compaction)\n- Select species based on climate zone, soil, and income goals\n- Design layout: tree rows spaced 15-25m apart (for equipment access)\n- Order seedlings 6-12 months in advance (nurseries sell out fast)\n- Prepare planting holes: 30cm × 30cm × 30cm minimum\n\nYear 1: Planting\n- Plant seedlings at designed spacing\n- Install robust tree guards (metal mesh or heavy-duty plastic, 60cm tall)\n- Mulch 1m radius around each tree (10cm deep)\n- Water weekly during dry periods (50-100L/tree/week)\n- Keep grass/weeds away from tree base (herbicide ring or hand-weeding)\n- Expected mortality: 10-20% — replace dead trees in year 2\n\nYears 1-3: Establishment Phase\n- Prune lower branches for trunk development (prune to 6-8ft clearance)\n- Monitor for disease, pests, deer damage\n- Replace dead trees (10-20% mortality is normal)\n- Begin grazing BETWEEN tree rows after year 2 (protect young trees!)\n- Never graze around young trees until guards are in place and trees are 3+ ft tall\n\nYears 4-10: Development Phase\n- Canopy begins closing (shade benefits appear)\n- Reduce stocking rate as shade increases\n- Thin trees if too dense (target: 60-80 trees/acre at maturity)\n- Prune for timber quality (remove knots, shape trunk)\n- Monitor understory forage growth — switch to shade-tolerant species if needed\n\nYears 10-20: Maturation Phase\n- Full canopy development\n- Maximum ecosystem benefits realized\n- Begin selective timber harvest (remove lowest-value trees for thinnings)\n- Nut harvest begins (chestnuts, walnuts at full production)\n- Full integration with livestock grazing system\n\nYears 20+: Mature System\n- High-value timber harvest possible (black walnut: $5,000-20,000/tree)\n- Maximum carbon credit revenue\n- Self-sustaining nutrient cycling\n- System fully resilient to climate extremes",
        },
        {
          type: "code",
          text: "Tree Selection by Climate & Goal\n──────────────────────────────────────────────\nGoal            | Temperate           | Tropical\n──────────────────────────────────────────────\nFast timber     | Hybrid poplar       | Leucaena\nHigh-value wood | Black walnut        | Teak, mahogany\nNuts for feed   | Chestnuts           | Coconut\nNitrogen fixer  | Honey locust        | Gliricidia\nQuick shade     | Pin oak             | Banana/papaya\nCold hardy      | Kentucky coffee     | Moringa\n──────────────────────────────────────────────\n\nPlanting Timeline & Costs:\n──────────────────────────────────────────────\nItem                | Cost (per tree)\n──────────────────────────────────────────────\nContainer seedling  | $3-8\nBare root seedling  | $1-3\nTree guard          | $2-5\nMulch (1m radius)   | $1-2\nLabor (planting)    | $2-5\nWater (2 years)     | $3-6\n──────────────────────────────────────────────\nTOTAL per tree:     | $12-26\nAt 80 trees/acre:   | $960-2,080/acre investment\n──────────────────────────────────────────────\n",
        },
        {
          type: "note",
          text: "Always order tree seedlings 6-12 months before planting — quality nurseries sell out by early spring. Source seedlings from local nurseries (adapted to your climate) rather than ordering from distant states. Local genetic material performs 10-20% better than non-local sources.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-k6j8lqQgTk",
          caption: "How to plant a tree in five steps, from a tree growing expert.",
          summary: "A tree planting expert shows how to plant a tree in five steps. It covers hole size, root care, and watering after planting.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "SARE North Central - Training Manual for Applied Agroforestry Practices",
              url: "https://northcentral.sare.org/resources/training-manual-for-applied-agroforestry-practices/",
              note: "Species selection, spacing and establishment guidance for all five practices.",
            },
            {
              label: "Mississippi State - Silvopasture: Grazing Systems Can Add Value to Trees",
              url: "https://extension.msstate.edu/publications/silvopasture-grazing-systems-can-add-value-trees",
              note: "Tree row/set layouts with wide alleys - planting geometry that keeps forage productive.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the most important criterion when selecting silvopasture tree species?",
              options: [
                "Most expensive species available",
                "Trees that need no water",
                "Fastest possible growth rate",
                "Matching species to your climate, soil, and income goals",
              ],
              answerIndex: 3,
            },
            {
              question: "Why are tree guards essential in silvopasture systems?",
              options: [
                "They protect young trees from livestock rub, antler damage, and rodents",
                "They prevent trees from growing too tall",
                "They're required by law",
                "They look nice",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the typical mortality rate for newly planted tree seedlings?",
              options: [
                "0-2%",
                "10-20% (normal — replace in year 2)",
                "50-60%",
                "80-90%",
              ],
              answerIndex: 1,
            },
            {
              question: "When can livestock begin grazing in a new silvopasture system?",
              options: [
                "Immediately after planting",
                "After year 2, between tree rows only (never around young trees)",
                "After year 10",
                "Never — livestock damage trees",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Pasture Management in Agroforestry",
      objectives: [
        "Remember — describe how trees change pasture microclimate.",
        "Understand — explain how shade affects forage quality and animal comfort.",
        "Apply — manage grazing under trees with correct stocking and recovery.",
        "Evaluate — judge the forage trade-off of tree canopy cover.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Understory Forage Management — Adapting to Changing Light\nAs trees grow and canopy closes, light conditions change dramatically — and your forage species must adapt.\n\nLight Progression Timeline:\n- Years 1-5 (Full Sun, >80% light): Warm-season and cool-season grasses at full productivity\n- Years 5-10 (Partial Shade, 50-70% light): Shade begins reducing warm-season grass productivity\n- Years 10-20 (Dappled Shade, 30-50% light): Shade-tolerant species dominate\n- Years 20+ (Deep Shade, 15-30% light): Only highly shade-tolerant species persist\n\nForage Species by Light Condition:\n\nFull Sun (>80% light):\n- Bermuda grass: High summer productivity, heat-tolerant\n- Bahiagrass: Drought-tolerant, low-maintenance\n- Tall fescue: Excellent cool-season grass, tolerates mild shade\n- White clover: N-fixing legume, tolerates grazing pressure\n- Red clover: Short-lived, quick establishment\n\nPartial Shade (50-70% light):\n- Tall fescue: Most shade-tolerant grass (persists to 40% light)\n- Kentucky bluegrass: Tolerates moderate shade, high quality\n- White clover: Excellent in partial shade\n- Orchardgrass: Good shade tolerance, high quality forage\n\nDeep Shade (15-30% light):\n- Tall fescue: Can persist with only 30% light\n- Native forest understory plants\n- Chicory: Deep-rooted, shade-tolerant, mineral-rich\n- Plantain (Plantago): Medicinal properties, deep roots, shade-tolerant\n\nGrazing Management in Shaded Systems:\n- Reduce stocking rate: 30-50% fewer animals per acre than open pasture (less light = less forage)\n- Shorter grazing periods: Animals graze more selectively in shade — rotate faster\n- Longer rest periods: Plants grow 30-50% slower in shade — allow 90-120 days recovery\n- Monitor forage height: Graze when 20-25cm, rest until 40-50cm\n- Supplement hay: During low-production periods (deep shade, winter)\n- Test forage quality: Shade-grown forage often has higher protein but lower yield",
        },
        {
          type: "paragraph",
          text: "Alley Cropping — Trees Between Crop Rows\nAlley cropping is the intentional arrangement of rows of trees with crops grown in the alleys between them.\n\nAlley Width Guidelines:\n- Narrow (8-12m): Small grains, hay, cover crops — limited equipment access\n- Medium (12-20m): Row crops (corn, soybeans) — standard equipment fits\n- Wide (20-30m): Full equipment access, diverse crops, most flexible\n\nTree Row Management:\n- Prune lower branches to 2m clearance for equipment access\n- Maintain 3-5m clear strip in center of tree row (mowed or grazed)\n- Manage leaf litter: beneficial mulch in narrow alleys, can interfere with planting in wide alleys\n- Control competing vegetation within 1m of tree trunks\n\nCrop Selection for Alleys by Light Stage:\n- Years 1-5 (Full Light): Any crop — corn, soybeans, wheat, vegetables, hay\n- Years 5-15 (Partial Shade): Shade-tolerant crops — wheat, oats, hay, cover crops, mushrooms\n- Years 15+ (Moderate Shade): Hay production, silvopasture transition, shade-tolerant forages\n\nKey Alley Cropping Benefits:\n- Trees reduce wind speed 30-70% across alleys (reducing crop water stress and wind erosion)\n- Tree roots access deep water and nutrients, bringing them to surface via leaf litter\n- 50-90% reduction in soil erosion (tree rows act as erosion barriers)\n- Diversified income: annual crops + long-term timber\n- Improved microclimate: 2-5°F warmer in alleys (frost protection)\n\nAlley Cropping Economics:\n- Years 1-10: Full crop income between trees + growing timber asset\n- Years 10-20: Reduced crop income (shade) + timber approaching harvest value\n- Years 20+: Timber harvest ($10,000-100,000/ha) + continued forage or specialty crops\n- Total lifetime income per hectare: 2-5× higher than open cropland",
        },
        {
          type: "code",
          text: "Pasture Productivity by Shade Level\n──────────────────────────────────────────────\nShade %  | Light     | Forage Yield  | Stocking Rate\n──────────────────────────────────────────────\n0-20%    | Full sun  | 100%          | 1.0× (baseline)\n20-40%   | Light     | 80-90%        | 0.8-0.9×\n40-60%   | Moderate  | 60-75%        | 0.6-0.75×\n60-80%   | Heavy     | 40-55%        | 0.4-0.55×\n>80%     | Deep      | 15-30%        | 0.15-0.3×\n──────────────────────────────────────────────\n\nAlley Cropping Income Timeline (100 ha, Corn + Black Walnut):\n──────────────────────────────────────────────\nYears    | Crop Income  | Timber Value   | Total\n──────────────────────────────────────────────\n1-5      | $800/ha      | $0 (growing)   | $800/ha\n5-10     | $600/ha      | $50/ha/yr increment| $650/ha\n10-20    | $400/ha      | $100/ha/yr increment| $500/ha\n20-40    | $300/ha      | Harvest: $15,000/ha | ~$10,500/ha avg\n──────────────────────────────────────────────\nLifetime (40 years): ~$30,000-40,000/ha\nvs corn only (40 years): ~$32,000/ha\n+ timber asset + ecosystem services + carbon credits",
        },
        {
          type: "note",
          text: "Tall fescue is the MVP of silvopasture forages — it's the most shade-tolerant grass, persisting with as little as 30% light. If your silvopasture system is moving toward heavy shade, tall fescue will be the last grass standing. Pair it with white clover for nitrogen fixation and you have a self-sustaining understory.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=HX-UZi9974k",
          caption: "Thinning the woods for silvopasture.",
          summary: "Episode four of a silvopasture series about thinning the woods. It shows how thinning lets more light reach forage for grazing.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NAC - Silvopasture practice page",
              url: "https://www.fs.usda.gov/nac/practices/silvopasture.php",
              note: "Integrating trees, forage and livestock on the same acre - the practice standard.",
            },
            {
              label: "UW-Madison - Establishing Silvopasture by Planting Trees",
              url: "https://cropsandsoils.extension.wisc.edu/articles/establishing-silvopasture-by-planting-trees/",
              note: "Controlled grazing around young trees and the climate/land benefits of doing it right.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which grass is the most shade-tolerant for silvopasture understory?",
              options: [
                "Bermuda grass",
                "Bahiagrass",
                "Tall fescue — persists with as little as 30% light",
                "Switchgrass",
              ],
              answerIndex: 2,
            },
            {
              question: "How should grazing management change as shade increases in silvopasture?",
              options: [
                "Stop grazing entirely",
                "Graze only in winter",
                "Increase stocking rate",
                "Reduce stocking rate 30-50%, shorter grazing periods, longer rest periods",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the recommended alley width for growing corn between tree rows?",
              options: [
                "30+ meters",
                "12-20 meters (standard equipment fits)",
                "8-12 meters",
                "3-5 meters",
              ],
              answerIndex: 1,
            },
            {
              question: "How much do tree rows reduce wind speed across alleys?",
              options: [
                "30-70%",
                "No measurable reduction",
                "5-10%",
                "15-25%",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Economics & Carbon Markets",
      objectives: [
        "Remember — list the revenue streams of an agroforestry system.",
        "Understand — explain how timber, fruit, forage, and carbon income stack.",
        "Apply — build a long-term cash-flow model for a tree enterprise.",
        "Evaluate — judge whether carbon payments change the planting decision.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Revenue Streams in Agroforestry\nAgroforestry generates multiple income streams from the same land — this diversification is both economically powerful and risk-reducing.\n\nRevenue Stream 1: Timber (Long-term, Highest Value)\n- Plantation timber value at harvest: $10,000-100,000/hectare (depending on species and quality)\n- Black walnut: $50-200/board foot (veneer quality) = $15,000-60,000/tree at 30-40 years\n- Hybrid poplar: Fastest return — harvestable in 12-18 years ($5,000-15,000/ha)\n- Thinning revenue: 20-40% of final value can be harvested at years 15-20\n\nRevenue Stream 2: Nuts & Fruits (Annual, Medium-term)\n- Chestnuts: $3,000-8,000/hectare/year at maturity (year 5-7)\n- Black walnuts: $2,000-5,000/hectare/year at maturity (year 8-12)\n- Persimmons, pawpaws: $1,000-3,000/hectare/year\n- These provide annual income while timber grows — bridge the 15-40 year timber cycle\n\nRevenue Stream 3: Livestock (Annual, Immediate)\n- Cattle in silvopasture: $500-1,500/hectare/year\n- Sheep: $300-1,000/hectare/year\n- Poultry (pastured): $1,000-3,000/hectare/year\n- Premium pricing: 'Silvopasture-raised' and 'pasture-raised' command $1-3/lb premiums\n\nRevenue Stream 4: Carbon Credits (Annual, Passive)\n- Silvopasture sequestration: 3-10 tons CO2/hectare/year\n- Carbon credit price: $15-30/ton (voluntary market)\n- Revenue: $75-300/hectare/year\n- 20-year contract typical — long-term passive income\n\nRevenue Stream 5: Ecosystem Services\n- Water quality credits: $50-200/hectare/year (riparian buffers)\n- Biodiversity offset payments: $25-100/hectare/year\n- Pollinator habitat payments: $50-150/hectare/year\n\nRevenue Stream 6: Value-Added Products\n- Craft lumber and furniture ($200-2,000/board foot for specialty woods)\n- Specialty nuts (chestnuts, walnuts) at farmers markets\n- Maple syrup (if sugar maples present): $5,000-15,000/ha/year\n- Mushroom cultivation under trees: $5,000-20,000/ha/year\n- Agritourism: Farm tours, workshops, events ($5,000-20,000/year)",
        },
        {
          type: "paragraph",
          text: "Carbon Market Opportunities\nAgroforestry is one of the highest carbon-sequestering land uses available — and the carbon credit market is growing rapidly.\n\nCarbon Sequestration Rates by System:\n- Silvopasture: 3-10 tons CO2/ha/year (highest of any agricultural system)\n- Alley cropping: 2-5 tons CO2/ha/year\n- Riparian buffers: 5-15 tons CO2/ha/year (dense tree planting)\n- Windbreaks: 1-3 tons CO2/ha/year\n\nMajor Carbon Credit Programs:\n1. Verra VCS (Verified Carbon Standard): International standard, most widely used\n2. Gold Standard: Premium pricing, strong verification\n3. American Carbon Registry: US-focused, agriculture-specific protocols\n4. Climate Action Reserve: US agriculture and forestry projects\n5. Indigo Ag Carbon: Farmer-friendly platform, lower barriers to entry\n6. Nori: US cropland-focused, simplified verification\n\nCarbon Credit Revenue Example:\n- 100-hectare silvopasture farm\n- 5 tons CO2/hectare/year (conservative estimate)\n- Carbon price: $25/ton (mid-range voluntary market)\n- Annual revenue: 100 × 5 × $25 = $12,500/year\n- 20-year contract: $250,000 total revenue\n- Minimal additional work: Annual soil sampling + photo documentation\n\nEnrollment Steps:\n1. Baseline soil carbon measurement (year 0)\n2. Implement agroforestry practices\n3. Document changes (photos, soil tests, tree measurements)\n4. Enroll in carbon program (application + project design document)\n5. Annual verification (third-party soil sampling)\n6. Receive payment (annual or semi-annual)\n\nChallenges to Understand:\n- Measurement complexity: Soil carbon varies spatially, requiring multiple samples\n- Long-term commitment: 10-20 year contracts, penalties for early exit\n- Verification costs: $5,000-15,000 per verification event\n- Market price volatility: Carbon prices fluctuate ($15-30/ton range)\n- Additionality requirement: Must prove your practices are additional to what you'd do anyway",
        },
        {
          type: "code",
          text: "Agroforestry Revenue Stacking (100 ha Silvopasture)\n──────────────────────────────────────────────\nRevenue Stream     | Year 1-5  | Year 5-15 | Year 15-30\n──────────────────────────────────────────────\nLivestock (cattle) | $20,000   | $30,000   | $35,000\nNuts/fruits        | $0        | $5,000    | $8,000\nCarbon credits     | $5,000    | $10,000   | $12,500\nThinnings (timber) | $0        | $3,000    | $5,000\nFinal harvest      | $0        | $0        | $50,000+\nEcosystem services | $2,000    | $5,000    | $8,000\n──────────────────────────────────────────────\nAnnual total       | $27,000   | $53,000   | $118,500+\n──────────────────────────────────────────────\n\nvs Open Pasture (100 ha):\n  Annual income: $15,000-25,000 (cattle only)\n  30-year total: $450,000-750,000\n\nSilvopasture 30-year total: $1,500,000-2,500,000+\nAdvantage: 2-4× more lifetime income",
        },
        {
          type: "note",
          text: "Carbon credit markets are growing rapidly — corporate net-zero commitments are driving demand up 10× by 2030. Early adopters of agroforestry are positioned to benefit from both rising carbon prices and established verification records. The best time to start sequestering carbon was 20 years ago; the second best time is now.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=RQWXllbJRLY",
          caption: "Africa's carbon wealth — who benefits from carbon markets?",
          summary: "A video that asks who benefits from carbon markets in Africa. It examines how carbon projects work and who earns from them.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Agroforestry (business & economics)",
              url: "https://extension.psu.edu/forests-and-wildlife/forestry-business-and-economics/agroforestry/",
              note: "Comparing carbon-contract income with other agroforestry revenue opportunities.",
            },
            {
              label: "Muthuri 2023 - Agroforestry's contribution to livelihoods & carbon sequestration",
              url: "https://www.sciencedirect.com/science/article/pii/S266671932300064X",
              note: "Peer-reviewed evidence on income diversification and carbon storage across systems.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much revenue could a 100-hectare silvopasture farm generate from carbon credits alone?",
              options: [
                "$500-1,000/year",
                "$5,000-12,500/year (5 tons/ha × $15-25/ton)",
                "$50,000/year",
                "$500,000/year",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the approximate lifetime income advantage of silvopasture vs open pasture over 30 years?",
              options: [
                "10% more",
                "20-30% more",
                "2-4× more lifetime income",
                "50× more",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is nut production valuable in silvopasture systems?",
              options: [
                "They attract pests",
                "They are difficult to harvest",
                "Nuts have no commercial value",
                "They provide annual income ($3,000-8,000/ha) while waiting 15-40 years for timber harvest",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the 'additionality' requirement in carbon credit programs?",
              options: [
                "You must prove your sequestration practices are additional to what you'd do anyway",
                "You must add more carbon to the atmosphere",
                "It's an optional bonus payment",
                "You must add trees to existing farmland",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Design & Implementation",
      objectives: [
        "Remember — state the steps of designing an agroforestry block.",
        "Understand — explain how site, species, and layout are planned together.",
        "Apply — produce a planting design with rows, species, and timing.",
        "Create — write an implementation plan from site preparation to establishment.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Site Assessment — Know Your Land Before You Plant\nA thorough site assessment prevents costly mistakes and ensures your agroforestry system is matched to local conditions.\n\n1. Soil Analysis\n- Soil type: Clay, sand, loam, silt — determines drainage, root penetration, and nutrient holding\n- Drainage class: Well-drained (ideal), moderately drained (acceptable), poorly drained (avoid)\n- pH: 6.0-7.0 optimal for most tree species; test and amend if needed\n- Nutrients: N, P, K, Ca, Mg — trees need balanced nutrition for establishment\n- Organic matter: Baseline measurement for carbon credit verification\n- Depth to bedrock or water table: Shallow (<30cm) limits root growth\n\n2. Climate Assessment\n- USDA Hardiness Zone: Determines which tree species will survive\n- Annual rainfall: 500mm minimum for most trees; 800mm+ ideal\n- Frost dates: Last spring frost / first fall frost determines growing season\n- Wind patterns: Prevailing wind direction determines windbreak placement\n- Solar exposure: South-facing slopes (Northern Hemisphere) = warmer, drier\n\n3. Topography\n- Slope: >15% = terracing needed; >25% = consider permanent vegetation only\n- Aspect: South-facing = warmer, drier; North-facing = cooler, moister\n- Erosion risk: Steep slopes need tree buffers urgently\n- Water flow patterns: Identify drainage ways for riparian buffers\n\n4. Existing Conditions\n- Current land use: Crop history, grazing history, previous tree cover\n- Existing vegetation: Native trees, invasive species, weed pressure\n- Wildlife: Deer pressure (need robust tree guards), predator presence\n- Infrastructure: Existing fences, roads, water sources, buildings\n- neighbors: Their practices affect yours (herbicide drift, wildlife corridors)\n\n5. Goals & Resources\n- Primary income goal: Timber? Nuts? Livestock? Carbon credits?\n- Available labor: How much time can you dedicate?\n- Capital budget: What can you invest upfront?\n- Timeline: When do you need returns?\n- Market access: Who will buy your products?\n- Experience level: Start simple if new to agroforestry",
        },
        {
          type: "paragraph",
          text: "Design Principles for Long-Term Success\n\nPrinciple 1: Start with the End in Mind\n- Visualize the mature system (20-40 years out)\n- Design for the mature configuration, implement incrementally\n- Consider: What will this look like when your children inherit it?\n\nPrinciple 2: Match Species to Site\n- Trees suited to soil type, drainage, pH, and hardiness zone\n- Pasture suited to shade level (see module 3 forage guide)\n- Livestock suited to forage type and terrain\n- Don't force species that don't belong — nature knows best\n\nPrinciple 3: Plan Infrastructure Early\n- Fencing between tree rows (must accommodate future tree size)\n- Water access points (troughs, natural streams, wells)\n- Equipment lanes (wide enough for tractor + implement)\n- Livestock handling facilities (chute, holding pen, loading ramp)\n- It's much easier to install infrastructure before planting than after\n\nPrinciple 4: Manage Edges\n- Hedgerows for biodiversity corridors (connect to other natural areas)\n- Windbreaks for wind protection (reduce wind speed 30-70% for 10-20× tree height)\n- Riparian buffers for water quality (minimum 30m from waterways)\n- These 'edges' often have the highest biodiversity and ecological value\n\nPrinciple 5: Build in Redundancy\n- Plant multiple tree species (3-5 minimum) — if one fails, others survive\n- Multiple income streams (timber + nuts + livestock + carbon)\n- Multiple grazing options (different livestock species)\n- Diversity = resilience = long-term success\n\nDesign Layout:\n- Tree rows: 15-25m apart (equipment access between rows)\n- Trees in row: 4-6m apart (within row)\n- North-south row orientation: Maximizes light penetration into alleys\n- Access lanes: 4-5m wide at field edges for turning equipment\n- Water points: Every 200-300m (livestock shouldn't walk >800m to water)",
        },
        {
          type: "code",
          text: "Site Assessment Checklist\n──────────────────────────────────────────────\n□ Soil type and drainage determined\n□ Soil pH tested (target: 6.0-7.0)\n□ Soil nutrients tested (N, P, K, Ca, Mg)\n□ Organic matter baseline recorded\n□ Hardiness zone confirmed\n□ Annual rainfall documented\n□ Frost dates identified\n□ Prevailing wind direction mapped\n□ Slope and erosion risk assessed\n□ Existing vegetation catalogued\n□ Wildlife pressure evaluated\n□ Infrastructure inventory complete\n□ Goals and budget defined\n□ Tree species selected (3-5 species)\n□ Layout designed (row spacing, orientation)\n□ Seedlings ordered (6-12 months ahead)\n□ Fencing plan developed\n□ Water access planned\n──────────────────────────────────────────────\n\nImplementation Cost Estimate (100 acres):\n──────────────────────────────────────────────\nItem                     | Cost\n──────────────────────────────────────────────\nTree seedlings (8,000)   | $24,000-64,000\nTree guards (8,000)      | $16,000-40,000\nFencing (internal)        | $5,000-15,000\nMulch                     | $8,000-16,000\nLabor (planting)          | $16,000-40,000\nWater infrastructure      | $5,000-15,000\nSoil testing              | $500-1,500\nDesign/consulting         | $2,000-5,000\n──────────────────────────────────────────────\nTOTAL                    | $76,500-196,500\nPer acre                  | $765-1,965\n──────────────────────────────────────────────\n\nUSDA NRCS cost-share: 50-75% reimbursement available\nNet cost after cost-share: $200-1,000/acre",
        },
        {
          type: "note",
          text: "USDA NRCS Environmental Quality Incentives Program (EQIP) provides 50-75% cost-share for agroforestry establishment — including tree purchase, planting, fencing, and tree guards. Apply before planting (applications are ranked competitively). Many states also have forestry commission programs with free seedlings and technical assistance.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-DvNHhlTyHA",
          caption: "How to design an agroforestry system, step by step.",
          summary: "A step-by-step guide to designing an agroforestry system. It covers site assessment, species choice, and layout.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NAC - Agroforestry Practices",
              url: "https://www.fs.usda.gov/nac/practices/",
              note: "Design considerations for windbreaks, buffers, alley cropping, silvopasture and forest farming.",
            },
            {
              label: "USDA NAC - Agroforestry Publications",
              url: "https://www.fs.usda.gov/nac/resources/publications/index.php",
              note: "The Agroforestry Notes library: short, practical design and establishment guides.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the minimum distance from waterways that riparian buffers should extend?",
              options: [
                "3-5 meters",
                "10-15 meters",
                "30+ meters (minimum)",
                "100+ meters",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should tree rows be oriented north-south in alley cropping systems?",
              options: [
                "It looks better",
                "It maximizes light penetration into alleys throughout the day",
                "It follows property boundaries",
                "It doesn't matter — orientation is random",
              ],
              answerIndex: 1,
            },
            {
              question: "What USDA program provides 50-75% cost-share for agroforestry establishment?",
              options: [
                "IRS (tax collection)",
                "SNAP (food stamps)",
                "EQIP (Environmental Quality Incentives Program)",
                "FEMA (disaster relief)",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the recommended maximum distance for livestock to walk to water?",
              options: [
                "2+ kilometers",
                "100 meters",
                "500 meters",
                "800 meters (maximum)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Management & Long-Term Success",
      objectives: [
        "Remember — list the ongoing management tasks of an agroforestry system.",
        "Understand — explain why early protection and pruning decide later value.",
        "Apply — run a seasonal management calendar for trees and pasture.",
        "Evaluate — review a system’s progress against its original objectives.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Annual Management Calendar\n\nSpring (March-May):\n- Assess winter damage: broken branches, livestock damage, frost heaving\n- Prune dead, damaged, or diseased branches (dormant season pruning is best)\n- Soil test every 2-3 years (track organic matter trend)\n- Begin grazing when pasture reaches 15-20cm height\n- Monitor tree growth, replace any winter-killed trees\n- Apply compost if soil test indicates need\n- Check tree guards — repair or replace damaged ones\n\nSummer (June-August):\n- Monitor water availability — provide supplemental water during drought\n- Graze according to planned rotation (move animals based on forage height)\n- Watch for pests and disease on trees (bagworms, borers, fungal infections)\n- Harvest early-season nuts/fruits (cherries, peaches if present)\n- Mow tree rows if weed pressure is high\n- Monitor shade progression — adjust stocking rate as canopy closes\n\nFall (September-November):\n- Harvest nuts and fruits (chestnuts, walnuts, persimmons)\n- Collect seed for nursery or replanting\n- Apply compost or soil amendments based on soil test results\n- Reduce grazing as plant growth slows\n- Plan next year's improvements (new plantings, infrastructure)\n- Take annual photos for carbon credit documentation\n\nWinter (December-February):\n- Major pruning (dormant season — trees are dormant, structure is visible)\n- Equipment maintenance (sharpen blades, service tractors)\n- Marketing and sales planning for coming season\n- Record keeping and financial analysis\n- Attend workshops, conferences, read about new techniques\n- Order tree seedlings for spring planting\n\nLong-Term Monitoring Metrics:\n- Tree growth: DBH (diameter at breast height) measurement annually\n- Canopy cover: Photo documentation or hemispherical photography\n- Forage production: Clip-and-weigh quadrat sampling 2× per year\n- Soil organic matter: Annual or biennial soil test\n- Earthworm count: Annual soil biology assessment\n- Wildlife observation: Bird surveys, pollinator counts\n- Financial tracking: Income by stream, costs by category",
        },
        {
          type: "paragraph",
          text: "Troubleshooting Common Issues\n\nProblem: Trees dying from livestock damage\nSolution: Install robust tree guards (metal mesh, 60cm tall), fence off young trees completely for first 3 years, reduce stocking rate near new plantings\n\nProblem: Too much shade — pasture dying under dense canopy\nSolution: Thin trees to target density, prune canopy to allow light penetration, switch to deep-shade forage species (tall fescue), reduce stocking rate to match available forage\n\nProblem: Invasive species taking over understory\nSolution: Targeted grazing (goats for woody invasives), mechanical removal (cut-stump treatment), judicious herbicide use (basal bark application), increase competitive desirable species\n\nProblem: Poor tree growth despite good care\nSolution: Check soil compaction ( penetrometer test), ensure adequate drainage, test for root diseases, verify species-site match, ensure adequate mulching and weed control\n\nProblem: Predator issues with livestock (coyotes, wolves)\nSolution: Guardian animals (livestock guardian dogs, donkeys, llamas), secure night housing, fladry (flagging line), electronic deterrents, coordinate with neighbors\n\nProblem: Market access for agroforestry products\nSolution: Direct marketing (farmers markets, CSA), online sales (Etsy for craft wood, website for nuts), value-added processing (chestnut flour, walnut oil), wholesale to specialty stores, agritourism events\n\nProblem: Nut trees not producing\nSolution: Verify pollination requirements (many need cross-pollination), check for nutrient deficiencies, ensure adequate water during fruit set, be patient — most nut trees need 5-12 years to begin producing\n\nBuilding Resilience for Long-Term Success:\n- Diversify species: 3-5 tree species, multiple forage species, different livestock\n- Multiple income streams: Timber + nuts + livestock + carbon + ecosystem services\n- Climate-adapted varieties: Choose species proven in your specific region\n- Water harvesting: Swales, ponds, rain gardens to capture and store water\n- Community partnerships: Collaborative marketing, shared equipment, knowledge networks\n- Continuous learning: Stay connected to agroforestry networks (Agroforestry Association, Savory Institute)",
        },
        {
          type: "code",
          text: "Troubleshooting Decision Tree\n──────────────────────────────────────────────\nSymptom                  | First Check        | Action\n──────────────────────────────────────────────\nTree leaves yellowing    | Soil pH/nutrients   | Soil test, amend as needed\nTree dieback (top-down)  | Water/drainage      | Check root zone moisture\nLivestock avoiding trees  | Temperature/shade   | May be too hot under canopy\nForage thinning in shade | Light level         | Thin trees, switch species\nInvasive species spreading| Competition         | Targeted grazing, removal\nPoor nut production       | Pollination/species | Add pollinator variety\nPredator losses          | Night security      | Guardian dogs, night pen\n──────────────────────────────────────────────\n\nDBH Growth Targets (per year):\n──────────────────────────────────────────────\nSpecies          | Year 1-5 | Year 5-15 | Year 15-30\n──────────────────────────────────────────────\nBlack walnut     | 1-2cm    | 1.5-2.5cm | 1-2cm\nHybrid poplar    | 3-5cm    | 2-4cm     | 1-2cm\nChestnut         | 1.5-2cm  | 1-2cm     | 0.5-1cm\nHoney locust     | 2-3cm    | 1.5-2.5cm | 1-1.5cm\n──────────────────────────────────────────────\nDBH = Diameter at Breast Height (1.3m above ground)",
        },
        {
          type: "note",
          text: "Take annual photos from the same location every year — this visual record is invaluable for tracking progress, documenting changes for carbon credit verification, and motivating yourself during the slow early years. A time-lapse of 10-20 years of agroforestry development is one of the most powerful tools for inspiring other farmers to adopt these practices.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=N3WHMpDxuOQ",
          caption: "Silvopasture and riparian buffer systems in agroforestry.",
          summary: "An episode on silvopasture and riparian buffer systems. It shows how trees, livestock, and waterways can be managed together.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Agroforestry.org - Overstory #190: Silvopasture, An Agroforestry Practice",
              url: "https://agroforestry.org/the-overstory/80-overstory-190-silvopasture-an-agroforestry-practice",
              note: "Management decisions after establishment: pruning, thinning and grazing integration.",
            },
            {
              label: "UNL - Establishing Silvopastures on Wooded Sites",
              url: "https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=1029&context=agroforestnotes",
              note: "Converting wooded sites and managing them for forage, livestock and timber long term.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is DBH and why is it measured annually?",
              options: [
                "Diameter at Breast Height — tracks tree growth rate for timber valuation",
                "Daily Biomass Harvest — measures forage yield",
                "Dynamic Branch Height — tracks pruning needs",
                "Depth Below Hazard — measures safety risk",
              ],
              answerIndex: 0,
            },
            {
              question: "What should you do if your pasture is dying under a dense tree canopy?",
              options: [
                "Apply more fertilizer",
                "Thin trees, switch to shade-tolerant forage (tall fescue), and reduce stocking rate",
                "Remove all trees",
                "Increase livestock to eat the dying grass faster",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should you take annual photos from the same location?",
              options: [
                "To count individual trees",
                "For social media",
                "To document progress for carbon credit verification and personal motivation",
                "Because it's required by law",
              ],
              answerIndex: 2,
            },
            {
              question: "How long do most nut trees take to begin producing nuts?",
              options: [
                "20+ years",
                "6 months",
                "1-2 years",
                "5-12 years (patience required)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
