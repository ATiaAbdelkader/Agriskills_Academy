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
  modules: CourseModule[];
};

export const extraCourse39: ExtraCourse = {
  title: "Climate-Smart Agriculture",
  description:
    "Learn climate adaptation and mitigation strategies for farming: carbon farming, climate-resilient crops, water management, greenhouse gas reduction, and building farm resilience.",
  category: "Sustainable Agriculture",
  duration: "6 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 1800,
  order: 39,
  instructor: "Dr. Climate Harvest",
  instructorTitle: "Climate Agriculture Specialist",
  modules: [
    {
      title: "Climate Change & Agriculture",
      content: [
        { type: "heading", text: "Understanding the Climate-Agriculture Nexus" },
        {
          type: "paragraph",
          text: "Agriculture is both a contributor to and a victim of climate change. The sector accounts for 10-12% of global greenhouse gas emissions, while simultaneously being one of the most vulnerable industries to shifting weather patterns.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Introduction and overview.",
        },
        {
          type: "paragraph",
          text: "The IPCC estimates that climate change could reduce global crop yields by 2-6% per decade, while demand is projected to increase 14% per decade. This growing gap between supply and demand represents both a crisis and an opportunity for farmers who adapt early.",
        },
        {
          type: "paragraph",
          text: "Temperature Effects: Each 1°C rise above the crop's optimal range reduces yields by 5-10%. For every 1°C increase in global mean temperature, wheat yields decline 6%, rice yields decline 3.2%, and maize yields decline 7.4%. These are not distant projections — they are already measured effects.",
        },
        {
          type: "paragraph",
          text: "Water Disruption: Climate change is making rainfall more erratic — longer dry spells punctuated by intense downpours. The total annual rainfall may stay the same, but the distribution matters more than the total. Rain arriving in 4 heavy events delivers less usable water than 20 moderate events, because intense rain causes runoff and erosion rather than soil absorption.",
        },
        {
          type: "paragraph",
          text: "CO2 Fertilization: Higher CO2 levels do boost plant growth (C3 crops like wheat and rice benefit 10-15%), but this benefit is offset by heat stress, water limitation, and reduced nutritional quality. Studies show elevated CO2 reduces protein content in wheat by 6-13% and zinc by 5-10%.",
        },
        {
          type: "code",
          text: "=== CLIMATE IMPACT ON CROP YIELDS ===\nPer 1°C increase above optimal temperature:\n  Wheat:     -6% yield\n  Rice:      -3.2% yield\n  Maize:     -7.4% yield\n  Soybeans:  -3.1% yield\n\nCO2 Fertilization Effects (at 550 ppm vs 380 ppm):\n  C3 crops (wheat, rice): +10-15% growth\n  C4 crops (corn, sorghum): +0-5% growth\n  BUT: protein content drops 6-13%\n  AND: benefits offset by heat/water stress\n\n=== AGRICULTURE'S GHG CONTRIBUTIONS ===\nTotal: 10-12% of global GHG (direct)\nWith land use change: 21-37% of global GHG\n\nBy Gas Type:\n  Methane (CH4):     40% of ag emissions\n    - Livestock enteric fermentation (cattle)\n    - Rice paddies (anaerobic decomposition)\n    - Manure management\n  Nitrous Oxide (N2O): 60% of ag emissions\n    - Synthetic fertilizer application\n    - Manure application\n    - Crop residue decomposition\n  CO2:                Net (emitted + sequestered)\n    - Energy use (machinery, irrigation)\n    - Land use change (deforestation)\n    - Soil carbon loss from tillage\n\n=== ECONOMIC IMPACT BY REGION ===\nRegion          Projected Yield Loss by 2050\nSub-Saharan Africa:  -20 to -30%\nSouth Asia:          -15 to -25%\nSoutheast Asia:      -10 to -20%\nLatin America:       -10 to -15%\nNorth America:       -5 to -15%\nEurope:              -5 to -10%\n\nUSDA estimates $10-25 billion annual loss to US\nagriculture by 2050 without adaptation.",
        },
        {
          type: "note",
          tone: "warn",
          text: "The IPCC estimates that climate change could reduce global crop yields by 2-6% per decade, while demand is projected to increase 14% per decade. This widening gap makes climate adaptation not optional but essential for farm survival.",
        },
        {
          type: "list",
          items: [
            "Agriculture contributes 10-12% of global GHG emissions directly",
            "Each 1°C above optimal reduces yields 5-10% depending on crop",
            "Rainfall becoming more erratic: intense events with longer dry spells",
            "CO2 fertilization benefits offset by heat stress and reduced nutrition",
            "Sub-Saharan Africa faces 20-30% yield losses by 2050 without adaptation",
            "USDA projects $10-25B annual loss to US agriculture by 2050",
          ],
        },
        {
          type: "quiz",
          title: "Climate & Agriculture Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of global GHG emissions does agriculture account for (direct)?",
              options: [
                "10-12%",
                "1-5%",
                "25-30%",
                "40-50%",
              ],
              answerIndex: 0,
            },
            {
              question: "How much does each 1°C temperature increase above optimal reduce wheat yields?",
              options: [
                "6% reduction",
                "1% reduction",
                "20% reduction",
                "No measurable effect",
              ],
              answerIndex: 0,
            },
            {
              question: "Why does intense rainfall deliver less usable water than moderate rainfall?",
              options: [
                "Intense rain causes runoff and erosion instead of soil absorption",
                "Intense rain evaporates faster",
                "Animals drink less during heavy rain",
                "Intense rain freezes the soil",
              ],
              answerIndex: 0,
            },
            {
              question: "What happens to wheat protein content under elevated CO2 levels?",
              options: [
                "Protein drops 6-13%, reducing nutritional quality",
                "Protein increases by 10-15%",
                "Protein content is unaffected by CO2",
                "Wheat cannot grow at elevated CO2",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Carbon Farming & Soil Carbon",
      content: [
        { type: "heading", text: "Using Farms as Carbon Sinks" },
        {
          type: "paragraph",
          text: "Carbon farming involves practices that sequester atmospheric carbon dioxide into the soil. Healthy soils with high organic carbon are more fertile, hold more water, and produce better crops — making carbon farming both an environmental and economic strategy.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Hands-on demonstration.",
        },
        {
          type: "paragraph",
          text: "Soil Carbon Mechanisms: Plants capture CO2 through photosynthesis and transfer 20-40% of it to roots, where it feeds soil microbes. These microbes build stable soil organic matter. No-till farming preserves this carbon by avoiding oxidation. Cover crops add carbon year-round. Biochar locks carbon in a stable form for 100-1,000+ years.",
        },
        {
          type: "paragraph",
          text: "Carbon Sequestration Rates: No-till: 0.1-0.5 tonnes CO2/ha/year. Cover cropping: 0.2-0.8 tonnes CO2/ha/year. Agroforestry: 2-10 tonnes CO2/ha/year. Biochar: 1-3 tonnes CO2/ha/year (permanent). Combined practices can sequester 3-12 tonnes CO2/ha/year — enough to offset a farm's own emissions and potentially generate carbon credit income.",
        },
        {
          type: "paragraph",
          text: "Carbon Credit Economics: Current voluntary carbon markets pay $15-$50 per tonne of CO2 equivalent sequestered. A farm sequestering 5 tonnes CO2/ha/year on 100 hectares could earn $75,000-$250,000 per year in carbon credits. However, verification costs and market volatility are real challenges.",
        },
        {
          type: "code",
          text: "=== CARBON SEQUESTRATION BY PRACTICE ===\nPractice                Rate (t CO2/ha/yr)  Duration\nNo-till:                0.1-0.5            Ongoing\nCover cropping:         0.2-0.8            Ongoing\nCompost application:    0.5-1.5            Ongoing\nAgroforestry:           2-10               Long-term\nBiochar:                1-3                100-1000+ yr\nManaged grazing:        0.3-1.0            Ongoing\n\nCombined (all practices): 3-12 t CO2/ha/yr\n\n=== CARBON CREDIT ECONOMICS ===\nVoluntary market price: $15-$50 per tonne CO2e\nVerification cost: $3-$8 per tonne\nNet revenue: $12-$42 per tonne\n\nExample: 100-hectare farm, 5 t CO2/ha/yr:\n  Gross credits: 500 tonnes × $30 = $15,000/year\n  Verification: 500 × $5 = $2,500/year\n  Net revenue: $12,500/year ($125/hectare)\n\n=== SOIL CARBON BUILDING TIMELINE ===\nYear 1-3:   0.05-0.1% OM increase per year\nYear 3-7:   0.1-0.2% OM increase per year\nYear 7-15:  0.05-0.1% OM increase per year\nYear 15+:   Approaching new equilibrium\n\nEach 1% OM increase:\n  = 144,000 lbs of organic matter per acre\n  = Holds 20,000-30,000 gallons more water per acre\n  = Releases 20-30 lbs N/acre/year\n  = Worth $50-$200/acre in improved fertility\n\n=== BIOCHAR SCIENCE ===\nWhat: Charcoal made by heating biomass without oxygen\nCarbon stability: 100-1,000+ years in soil\nApplication rate: 1-10 tonnes/ha\nCost: $200-$1,000/tonne\nBenefits:\n  - Increases water holding capacity 15-25%\n  - Increases CEC (nutrient retention) 10-30%\n  - Provides microbial habitat\n  - pH buffering in acidic soils",
        },
        {
          type: "note",
          tone: "info",
          text: "Each 1% increase in soil organic matter holds 20,000-30,000 gallons more water per acre. This is why carbon farming is also climate adaptation — carbon-rich soils are more drought-resilient because they store more plant-available water.",
        },
        {
          type: "list",
          items: [
            "No-till, cover crops, compost, agroforestry, biochar all sequester carbon",
            "Combined practices can sequester 3-12 tonnes CO2/ha/year",
            "Carbon credits pay $15-$50/tonne in voluntary markets",
            "Biochar provides permanent carbon storage (100-1,000+ years)",
            "Each 1% organic matter increase holds 20,000-30,000 gallons more water/acre",
            "Carbon farming simultaneously builds fertility and drought resilience",
          ],
        },
        {
          type: "quiz",
          title: "Carbon Farming Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which practice provides the most permanent carbon storage in soil?",
              options: [
                "Biochar (100-1,000+ years stability)",
                "No-till farming",
                "Cover cropping",
                "Compost application",
              ],
              answerIndex: 0,
            },
            {
              question: "How much water does each 1% increase in soil organic matter hold per acre?",
              options: [
                "20,000-30,000 gallons",
                "1,000-2,000 gallons",
                "100,000+ gallons",
                "None — organic matter does not affect water",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the current voluntary carbon credit market price range?",
              options: [
                "$15-$50 per tonne CO2 equivalent",
                "$1-$5 per tonne",
                "$100-$500 per tonne",
                "$0.50-$1 per tonne",
              ],
              answerIndex: 0,
            },
            {
              question: "Which sequestration practice combines the highest rates with permanence?",
              options: [
                "Agroforestry (2-10 t CO2/ha/yr with long-term tree carbon)",
                "No-till alone (0.1-0.5 t CO2/ha/yr)",
                "Cover cropping alone (0.2-0.8 t CO2/ha/yr)",
                "Biochar alone (1-3 t CO2/ha/yr)",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Climate-Resilient Crop Varieties",
      content: [
        { type: "heading", text: "Choosing Crops That Survive and Thrive" },
        {
          type: "paragraph",
          text: "Climate-resilient crop varieties are bred or selected to withstand drought, heat, flooding, and disease pressure. Selecting the right varieties is the first line of defense against climate impacts.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Advanced techniques.",
        },
        {
          type: "paragraph",
          text: "The International Rice Research Institute (IRRI) developed Sub1 rice varieties that can survive 2+ weeks of complete submergence, protecting millions of farmers in flood-prone regions. Similarly, drought-tolerant maize varieties from CIMMYT maintain 20-30% more yield under drought stress than conventional varieties.",
        },
        {
          type: "paragraph",
          text: "Heat Tolerance: When temperatures exceed 35°C during flowering, most cereal crops suffer severe yield loss. Heat-tolerant varieties maintain pollen viability at higher temperatures. Wheat varieties with the TaHsfA6f gene tolerate 4-5°C above current optima. Sorghum and millet are naturally heat-tolerant — they evolved in hot, dry African environments.",
        },
        {
          type: "paragraph",
          text: "Salt Tolerance: Rising sea levels and increased irrigation cause soil salinization affecting 20% of irrigated land globally. Salt-tolerant rice varieties (SKC1 gene) accumulate sodium in leaf vacuoles, maintaining root function in saline soil. Quinoa, salicornia, and certain barley varieties naturally tolerate high salinity.",
        },
        {
          type: "code",
          text: "=== CLIMATE-RESILIENT VARIETIES ===\n\nDrought Tolerance:\n  CIMMYT DroughtTEGO maize:  20-30% more yield under drought\n  Sub1 rice (flood):         Survives 2+ weeks submergence\n  WEMA maize:               Combines drought + heat tolerance\n  Sorghum/Millet:           Naturally drought-adapted\n\nHeat Tolerance:\n  TaHsfA6f wheat gene:      Tolerates +4-5°C above optimum\n  HeatSMART rice:           Maintains yield at 35-38°C\n  Sweet potato (orange):    Heat-tolerant, high vitamin A\n\nSalt Tolerance:\n  SKC1 rice gene:           Handles 120+ mM NaCl\n  Quinoa:                   Naturally saline-tolerant\n  Barley varieties:         Tolerate EC > 8 dS/m\n  Salicornia:               Seawater-tolerant crop\n\n=== GENE SOURCES AND YIELD ADVANTAGES ===\nGene/Trait         Source        Yield Advantage\nSub1 (flood):      Wild rice     1-3 tonnes/ha in floods\nDroughtGard:       B. subtilis   +5-10% under drought\nSKC1 (salt):       Wild rice     +0.5-1 t/ha in saline\nBt (insect):       B. thuring.   -80% pesticide, +10% yield\n\n=== TRADITIONAL vs MODERN RESILIENCE ===\nTraditional varieties:\n  + Broad adaptation (survive many stresses)\n  + Lower input requirements\n  + Farmer-saved seed (no annual cost)\n  - Lower maximum yield potential\n  - May lack specific disease resistance\n\nModern climate-resilient:\n  + Targeted stress tolerance\n  + Higher yield potential\n  + Specific pest/disease resistance\n  - Higher seed cost\n  - May require specific management\n\nOptimal strategy: Use modern varieties for main crop,\n  maintain traditional varieties as genetic insurance.",
        },
        {
          type: "note",
          tone: "info",
          text: "The optimal strategy combines both approaches: modern climate-resilient varieties for main crop production, and maintaining traditional/heirloom varieties as genetic insurance. Traditional varieties carry broad adaptation genes that may be needed as conditions continue to shift.",
        },
        {
          type: "list",
          items: [
            "Sub1 rice survives 2+ weeks of complete submergence",
            "CIMMYT drought-tolerant maize maintains 20-30% more yield under drought",
            "Heat-tolerant wheat genes tolerate 4-5°C above current optima",
            "Salt-tolerant crops essential for 20% of irrigated land facing salinization",
            "Sorghum and millet are naturally climate-resilient (evolved in harsh environments)",
            "Combine modern varieties with traditional ones as genetic insurance",
          ],
        },
        {
          type: "quiz",
          title: "Resilient Varieties Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What makes Sub1 rice varieties special?",
              options: [
                "They can survive 2+ weeks of complete submergence without dying",
                "They grow faster than normal rice",
                "They need no water",
                "They produce more grain per plant",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should farmers maintain traditional/heirloom varieties alongside modern ones?",
              options: [
                "Traditional varieties carry broad adaptation genes needed as conditions shift",
                "Traditional varieties always produce higher yields",
                "Modern varieties are illegal in some countries",
                "Heirloom varieties require less water",
              ],
              answerIndex: 0,
            },
            {
              question: "What percentage of irrigated land globally is affected by soil salinization?",
              options: [
                "20%",
                "5%",
                "50%",
                "Less than 1%",
              ],
              answerIndex: 0,
            },
            {
              question: "Which naturally climate-resilient crops evolved in hot, dry African environments?",
              options: [
                "Sorghum and millet",
                "Wheat and barley",
                "Rice and taro",
                "Soybeans and peanuts",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Water Management Under Climate Change",
      content: [
        { type: "heading", text: "Smarter Water Use in a Changing Climate" },
        {
          type: "paragraph",
          text: "Water scarcity is projected to become the defining challenge for agriculture in the coming decades. Climate-smart water management combines efficiency, conservation, and diversification of water sources.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xFQVreJvaXs",
          caption: "Practical field application.",
        },
        {
          type: "paragraph",
          text: "Deficit Irrigation: Apply less water than full crop requirement during non-critical growth stages. For example, wheat can tolerate 50% water deficit during vegetative growth with only 10% yield loss, but needs full water during grain filling. This strategy saves 20-40% of water with minimal yield impact.",
        },
        {
          type: "paragraph",
          text: "Drip Irrigation Efficiency: Flood irrigation is 40-60% efficient (40-60% of applied water reaches roots). Sprinkler irrigation is 65-80% efficient. Drip irrigation is 90-95% efficient. On a farm using 1 million liters/year, switching from flood to drip saves 300,000-550,000 liters — enough to irrigate an additional 30-55% of land.",
        },
        {
          type: "paragraph",
          text: "Mulching reduces evaporation by 25-50%, suppresses weeds, and moderates soil temperature. Organic mulch (straw, wood chips) at 4-6 inches depth is most effective. Plastic mulch (black or white) used in vegetable production can increase soil temperature 5-10°C and virtually eliminate evaporation from the bed.",
        },
        {
          type: "code",
          text: "=== IRRIGATION EFFICIENCY COMPARISON ===\nMethod              Efficiency    Water Use\nFlood/furrow:       40-60%       High\nSprinkler:           65-80%       Moderate\nCenter pivot:        75-85%       Moderate\nDrip:                90-95%       Low\nSubsurface drip:     95-98%       Lowest\n\nExample: 100 ha farm, 5 ML water/year\n  Flood (50% efficient): 10 ML applied → 5 ML reaches roots\n  Drip (93% efficient):  5.4 ML applied → 5 ML reaches roots\n  Water saved: 4.6 ML/year (46% reduction)\n\n=== DEFICIT IRRIGATION STRATEGY ===\nCrop: Wheat (total season water need: 450 mm)\n\nGrowth Stage     Days   Need    Strategy\nGermination:     14    45 mm   Full irrigation\nTillering:       30    90 mm   80% — slight deficit OK\nStem elongation: 25    80 mm   70% — moderate deficit\nFlowering:       14    90 mm   FULL — critical stage\nGrain fill:      21    75 mm   85% — near full\nMaturation:      14    20 mm   Dry down — no irrigation\n\nTotal applied: 370 mm (82% of full need)\nYield impact:   -5 to -10%\nWater saved:    80 mm (18%) — significant savings\n\n=== MULCHING EFFECTS ===\nMulch Type       Depth    Evaporation   Weed Suppression\nStraw:           4-6 in   -25-40%       80-95%\nWood chips:       3-4 in   -30-50%       70-85%\nPlastic (black):   ---     -90-95%       100%\nPlastic (white):   ---     -85-90%       95%\n\n=== RAINWATER HARVESTING POTENTIAL ===\n1 inch of rain on 1,000 sq ft roof = 620 gallons\nAnnual rainfall 30 inches × 1,000 sq ft = 18,600 gallons\nWith 80% collection efficiency = 14,880 gallons\n\nEnough to irrigate 0.25 acres for a season\n  or provide household water for 2-4 people",
        },
        {
          type: "note",
          tone: "info",
          text: "Drip irrigation can reduce water use by 30-60% compared to flood irrigation while maintaining or improving yields. It delivers water directly to the root zone, minimizing waste. The higher upfront cost ($1,500-$3,000/ha) pays back in 1-3 seasons through water savings and yield improvement.",
        },
        {
          type: "list",
          items: [
            "Deficit irrigation saves 20-40% water with minimal yield loss",
            "Drip irrigation is 90-95% efficient vs flood at 40-60%",
            "Mulching reduces evaporation by 25-50% (plastic up to 95%)",
            "Rainwater harvesting: 1 inch of rain on 1,000 sq ft = 620 gallons",
            "Identify critical growth stages for full irrigation, deficit elsewhere",
            "Water scarcity projected to become agriculture's defining challenge",
          ],
        },
        {
          type: "quiz",
          title: "Water Management Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much water can drip irrigation save compared to flood irrigation?",
              options: [
                "30-60%",
                "5-10%",
                "15-20%",
                "80-90%",
              ],
              answerIndex: 0,
            },
            {
              question: "In deficit irrigation, during which growth stage should wheat receive full water?",
              options: [
                "Flowering (the most critical stage for yield determination)",
                "Germination",
                "Tillering",
                "Maturation",
              ],
              answerIndex: 0,
            },
            {
              question: "How much does 4-6 inches of straw mulch reduce soil evaporation?",
              options: [
                "25-40% reduction",
                "5-10% reduction",
                "90-95% reduction",
                "No measurable effect",
              ],
              answerIndex: 0,
            },
            {
              question: "How many gallons of water does 1 inch of rain on a 1,000 sq ft roof collect?",
              options: [
                "620 gallons",
                "62 gallons",
                "6,200 gallons",
                "6,200,000 gallons",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Reducing Farm Greenhouse Gas Emissions",
      content: [
        { type: "heading", text: "Lowering Your Farm's Carbon Footprint" },
        {
          type: "paragraph",
          text: "Beyond carbon sequestration, farms can directly reduce their greenhouse gas emissions through efficiency improvements, renewable energy adoption, and better management of methane and nitrous oxide sources.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Tools and equipment.",
        },
        {
          type: "paragraph",
          text: "Methane from Livestock: Enteric fermentation (cattle burping) produces 2.5-3.0 tonnes CH4 per cow per year. Feed additives can reduce this by 20-30%: 3-NOP (Bovaer) reduces methane by 30%, while seaweed (Asparagopsis) reduces it by 50-80% in trials. Manure management matters too — covering lagoons captures 60-80% of methane emissions.",
        },
        {
          type: "paragraph",
          text: "Nitrous Oxide from Fertilizer: N2O is 298× more potent than CO2 as a greenhouse gas. Synthetic nitrogen fertilizer is the primary source. Precision application (soil testing, variable-rate technology, split applications) can reduce N2O emissions by 30-50% while saving $20-$40/acre on fertilizer costs.",
        },
        {
          type: "paragraph",
          text: "Renewable Energy on Farms: Solar panels on barns and equipment sheds generate electricity while providing shade. A 50 kW solar system costs $50,000-$75,000, generates 60,000-80,000 kWh/year, and pays back in 5-8 years. Many farms also benefit from agrivoltaics — solar panels elevated above pasture, generating power while grazing continues underneath.",
        },
        {
          type: "code",
          text: "=== FARM GHG EMISSION SOURCES & REDUCTIONS ===\n\nMethane (CH4) — 40% of ag emissions:\n  Enteric fermentation: 2.5-3.0 t CH4/cow/year\n    Reduction: 3-NOP (-30%), seaweed (-50-80%)\n    Cost: $0.50-$2.00/cow/day\n  Manure lagoons: 0.5-1.0 t CH4/cow/year\n    Reduction: Cover lagoons (-60-80%)\n    Cost: $50,000-$200,000 (but generates biogas energy)\n\nNitrous Oxide (N2O) — 60% of ag emissions:\n  Synthetic nitrogen: Primary source\n    Reduction: Precision application (-30-50%)\n    Methods: Soil testing, split apps, VRT\n    Cost savings: $20-$40/acre in fertilizer\n\nCO2 — Energy use:\n  Diesel machinery: 2.68 kg CO2/liter burned\n  Electricity: 0.4-0.9 kg CO2/kWh (grid dependent)\n\n=== RENEWABLE ENERGY ON FARMS ===\nSolar (50 kW system):\n  Cost: $50,000-$75,000\n  Generation: 60,000-80,000 kWh/year\n  Savings: $7,500-$12,000/year\n  Payback: 5-8 years\n  Lifespan: 25-30 years\n\nAgrivoltaics (solar over pasture):\n  Elevated panels (2.5-3 m above ground)\n  60-70% of normal solar generation\n  Pasture underneath continues at 70-80% productivity\n  Dual revenue: electricity + livestock/crops\n\nBiomass/biogas from manure:\n  Digester cost: $500,000-$2M (large dairy)\n  Electricity generation: 50-100 kW continuous\n  Revenue: $50,000-$150,000/year\n  Payback: 5-10 years\n\n=== LIVESTOCK METHANE REDUCTION ===\nFeed additive: 3-NOP (Bovaer)\n  Reduction: 30% enteric methane\n  Cost: $0.50-$2.00/cow/day\n  Milk production: No change or slight increase\n  Available: EU approved 2022, US pending\n\nFeed additive: Asparagopsis (red seaweed)\n  Reduction: 50-80% enteric methane\n  Cost: $1-$3/cow/day (currently expensive)\n  Status: Research trials, limited availability\n\nManagement: Improved feed quality\n  Higher digestibility = less methane per unit of feed\n  Better forage:concentrate ratio\n  Cost: Net savings from better feed efficiency",
        },
        {
          type: "note",
          tone: "info",
          text: "Precision nitrogen application is a rare win-win: it reduces N2O emissions by 30-50% AND saves $20-$40/acre on fertilizer costs. This is one of the highest-ROI climate-smart investments — it pays for itself immediately through input savings while reducing environmental impact.",
        },
        {
          type: "list",
          items: [
            "Enteric fermentation: 2.5-3.0 tonnes CH4/cow/year, reducible 30-80% with additives",
            "N2O is 298× more potent than CO2; precision nitrogen reduces emissions 30-50%",
            "Solar panels: 50 kW system pays back in 5-8 years",
            "Agrivoltaics: solar panels above pasture generate power while grazing continues",
            "Manure digesters convert waste to energy, reducing methane while generating income",
            "Precision N application saves $20-$40/acre AND cuts emissions — immediate ROI",
          ],
        },
        {
          type: "quiz",
          title: "Farm Emissions Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much more potent is nitrous oxide (N2O) compared to CO2 as a greenhouse gas?",
              options: [
                "298× more potent",
                "10× more potent",
                "2× more potent",
                "Equal potency",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the dual benefit of precision nitrogen application?",
              options: [
                "Reduces N2O emissions 30-50% AND saves $20-$40/acre on fertilizer",
                "Increases yields AND requires more fertilizer",
                "Reduces water use AND increases pest pressure",
                "Improves soil quality AND reduces crop yields",
              ],
              answerIndex: 0,
            },
            {
              question: "How much methane can Asparagopsis seaweed reduce from cattle?",
              options: [
                "50-80% reduction in enteric methane",
                "5-10% reduction",
                "No effect on methane",
                "Increases methane production",
              ],
              answerIndex: 0,
            },
            {
              question: "What is agrivoltaics?",
              options: [
                "Solar panels elevated above pasture, generating power while grazing continues underneath",
                "Using solar-powered irrigation only",
                "Growing crops between solar panel rows on bare ground",
                "Burning biomass for electricity",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
