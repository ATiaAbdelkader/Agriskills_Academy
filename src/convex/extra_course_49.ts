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

export const extraCourse49: ExtraCourse = {
  title: "Agrivoltaics (Solar Farming)",
  description: "Learn to combine solar energy production with agriculture on the same land. Master panel design, crop selection, livestock integration, and how to build dual-income solar farms.",
  category: "Innovative & Specialty Farming",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 39,
  order: 49,
  instructor: "Dr. Maria Santos",
  instructorTitle: "Academy Instructor",
  tags: ["agrivoltaics", "solar", "renewable energy", "dual-use", "sustainable"],
  modules: [
    {
      title: "Agrivoltaics Fundamentals",
      objectives: [
        "Remember — define agrivoltaics and explain the dual-land-use concept.",
        "Understand — explain how panels change light, water, and temperature for crops.",
        "Apply — assess a site’s suitability for agrivoltaics.",
        "Evaluate — judge the trade-offs between energy yield and crop yield.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Agrivoltaics?\nAgrivoltaics (also called solar farming, dual-use solar, or co-location) is the practice of installing solar panels on agricultural land while continuing to farm the same area. The concept was first proposed by German researcher Adolf Goetzberger in 1981, but only became commercially viable with the dramatic decline in solar panel costs (90% reduction since 2010).\n\nHow It Works:\n- Solar panels are mounted on elevated structures 2-4 meters above ground\n- Panels are spaced to allow sufficient light and rain to reach crops below\n- Crops grow underneath and between panel rows in the filtered shade\n- Livestock can graze under elevated panels (sheep are ideal)\n- Electricity is generated continuously while food is produced on the same land\n- Some systems use tracking panels that adjust angle throughout the day\n\nThe Land-Use Efficiency Argument:\n- Traditional solar farms: 100% of land dedicated to energy (no food production)\n- Traditional farming: 100% of land dedicated to food (no energy production)\n- Agrivoltaics: 60-70% less land than separate solar + farm operations\n- Same land produces both food AND electricity simultaneously\n\nQuantified Benefits:\n1. Dual Income: Farm revenue + electricity sales/credits = 20-40% more total revenue\n2. Water Savings: 15-30% less evaporation under panels (shade reduces soil temperature 5-10°C)\n3. Crop Protection: Shade reduces heat stress, extends growing season, prevents sunscald\n4. Yield Increase: 10-30% higher yields for shade-tolerant crops in hot climates\n5. Animal Welfare: Panels provide shade and rain protection for livestock\n6. Revenue Diversification: Reduces farming risk (energy income is weather-independent)\n7. Carbon Reduction: Clean energy + carbon sequestration in soil beneath panels\n\nMarket Growth:\n- Global agrivoltaics market: $3.5B (2023) → projected $8B+ by 2030\n- CAGR: 15-20% annually\n- Leading countries: Germany (150+ MW installed), Japan (2,000+ systems), France (tender program), US (growing rapidly), India (PM-KUSUM scheme)\n- Technology costs declining 10% annually\n- Policy support expanding in 30+ countries",
        },
        {
          type: "paragraph",
          text: "Types of Agrivoltaic Systems\n\n1. Fixed-Tilt Panels (Simplest, Most Common for Beginners)\n- Panels mounted at fixed angle (20-35° facing south in Northern Hemisphere)\n- Simple, low maintenance, no moving parts\n- Lower energy yield than tracking systems\n- Cost: $0.80-1.20/watt installed\n- Lifespan: 25-30 years with minimal maintenance\n- Best for: Small farms, first-time solar adopters\n\n2. Single-Axis Tracking (Best Balance of Cost and Performance)\n- Panels follow the sun east-to-west on a single rotating axis\n- 15-25% more energy generation than fixed-tilt\n- Moderate complexity (motor + controller + weather station)\n- Cost: $1.00-1.50/watt installed\n- Maintenance: Annual bearing/lubrication, motor inspection\n- Best for: Medium-scale commercial operations\n\n3. Dual-Axis Tracking (Maximum Energy, Highest Cost)\n- Panels follow the sun in both azimuth and elevation angles\n- 30-40% more energy than fixed-tilt\n- Highest complexity and maintenance requirements\n- Cost: $1.50-2.50/watt installed\n- Best for: Maximum energy production on limited land\n\n4. Vertical Bifacial Panels (Best for Crop Production)\n- Panels installed vertically (north-south oriented rows)\n- Light reaches crops from both sides — minimal shading\n- Bifacial panels capture ground-reflected (albedo) light on rear side\n- 10-20% additional energy from rear-side gain\n- Cost: $0.70-1.00/watt (no tracking needed)\n- Best for: Crop-focused operations where farming is primary income\n\n5. Elevated Platform Systems (Best for Livestock and Tall Crops)\n- Panels mounted on tall structures (3-5m above ground)\n- Full agricultural use underneath — even tall crops and livestock\n- Higher structural cost but maximum farming flexibility\n- Allows tractor access and livestock movement underneath\n- Best for: Livestock grazing, orchards, tall forage crops",
        },
        {
          type: "code",
          text: "Agrivoltaic System Comparison\n──────────────────────────────────────────────\nSystem          | Cost/W  | Energy Gain | Farm Use\n──────────────────────────────────────────────\nFixed-tilt      | $0.80-1.20| Baseline  | Limited height\nSingle-axis     | $1.00-1.50| +15-25%   | Moderate height\nDual-axis       | $1.50-2.50| +30-40%   | Moderate height\nVertical bifacial| $0.70-1.00| +10-20%   | Maximum crop area\nElevated platform| $1.50-2.00| Baseline  | Full use underneath\n──────────────────────────────────────────────\n\nKey Design Parameters:\n──────────────────────────────────────────────\nParameter           | Typical Range\n──────────────────────────────────────────────\nPanel height        | 2-5m above ground\nRow spacing         | 4-8m (crop-dependent)\nPanel tilt          | 20-35° (latitude-dependent)\nGround coverage     | 30-60% (GCR)\nLight transmission  | 40-70% reaches crops\n──────────────────────────────────────────────\n\nGround Coverage Ratio (GCR) Impact:\n  GCR 30% → 70% light reaches crops (best for farming)\n  GCR 50% → 50% light reaches crops (balanced)\n  GCR 70% → 30% light reaches crops (best for energy)",
        },
        {
          type: "note",
          text: "Vertical bifacial panels are the most farm-friendly option: they allow 90%+ of light to reach crops while still generating substantial electricity from both front-side sunlight and rear-side ground reflection. They're increasingly popular in Europe (Germany, France) for crop-dominant agrivoltaic systems.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=lgZBlD-TCFE",
          caption: "Solar panels plus farming? Agrivoltaics explained.",
          summary: "An explainer on agrivoltaics: growing crops and making solar power on the same land. It shows how panels and plants can share a field.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "DOE - Agrivoltaics: Solar and Agriculture Co-Location",
              url: "https://www.energy.gov/cmei/systems/agrivoltaics-solar-and-agriculture-co-location",
              note: "The federal research overview: what agrivoltaics is and the benefits under study.",
            },
            {
              label: "USDA Climate Hubs NE - Agrivoltaics: Coming Soon to a Farm Near You?",
              url: "https://www.climatehubs.usda.gov/hubs/northeast/topic/agrivoltaics-coming-soon-farm-near-you",
              note: "Farmer-facing introduction to co-location research and the InSPIRE program.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much more total revenue can agrivoltaics generate compared to solar-only or farm-only operations?",
              options: [
                "20-40% more total revenue from the same land",
                "100% more",
                "No difference",
                "5-10% more",
              ],
              answerIndex: 0,
            },
            {
              question: "Which agrivoltaic system type is best for maximizing crop production?",
              options: [
                "Dual-axis tracking",
                "Vertical bifacial panels (90%+ light reaches crops)",
                "Floating solar",
                "Fixed-tilt panels",
              ],
              answerIndex: 1,
            },
            {
              question: "How much water savings do agrivoltaic systems provide compared to open-field farming?",
              options: [
                "No water savings",
                "1-5% less evaporation",
                "15-30% less evaporation from shade cooling soil 5-10°C",
                "50-60% less evaporation",
              ],
              answerIndex: 2,
            },
            {
              question: "What was the global agrivoltaics market value in 2023?",
              options: [
                "$15 billion",
                "$50 billion",
                "$500 million",
                "$3.5 billion",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "System Design & Installation",
      objectives: [
        "Remember — list the agrivoltaic configurations: fixed, tracked, and elevated.",
        "Understand — explain how height, spacing, and panel density set light distribution.",
        "Apply — select a configuration for a crop and climate.",
        "Analyze — plan for drainage, access, and maintenance under panels.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Designing an Agrivoltaic System — Step by Step\n\nStep 1: Site Assessment\n- Solar resource: Minimum 4-6 peak sun hours/day (use NREL PVWatts calculator)\n- Soil quality: Good agricultural potential (test pH, nutrients, drainage)\n- Slope: <15° preferred (steeper requires terracing or adjustable racking)\n- Grid access: Within 1km of transmission line (grid interconnection cost rises sharply with distance)\n- Water access: For both crops and panel cleaning\n- Road access: For construction equipment and ongoing farm operations\n\nStep 2: System Sizing\n- Panel height: 2-4m above ground for crops; 3-5m for livestock\n- Row spacing: 4-8m between panel rows (depends on crop light needs)\n- Panel tilt: 20-35° (optimized for local latitude)\n- Ground Coverage Ratio (GCR): 30-60%\n  - 30% GCR: Best for light-demanding crops (70% light reaches ground)\n  - 50% GCR: Balanced energy + agriculture\n  - 60% GCR: Best for energy production (shade-tolerant crops only)\n\nStep 3: Structural Design\n- Foundation: Ground screws ($50-100/post) or concrete footings ($100-200/post)\n- Racking: Galvanized steel (25+ year lifespan) or aluminum (lighter, more expensive)\n- Height clearance: Must allow tractor/equipment access (minimum 3m for standard tractors)\n- Wind load: Design for local 50-year wind speed (typically 90-150 mph)\n- Snow load: Account for regional maximum snowfall (0-50 psf)\n- Post spacing: 3-5m between posts within a row\n\nStep 4: Electrical Design\n- Inverters: String inverters (cost-effective) or microinverters (per-panel optimization)\n- Wiring: Underground conduit (protected from farm equipment) or elevated conduit\n- Grid connection: Utility interconnection agreement (apply 6-12 months before construction)\n- Metering: Net metering (sell excess back) or feed-in tariff (fixed price per kWh)\n- Monitoring: Cloud-based performance tracking (production, faults, alerts)\n- Battery storage (optional): Store excess for self-consumption or peak shaving\n\nStep 5: Agricultural Integration\n- Crop plan: Select crops suited to 30-70% light reduction\n- Irrigation: Drip lines under panels (account for rain shadow effect)\n- Equipment: Ensure all farm equipment fits between panel rows\n- Access paths: Leave 4-5m lanes for turning equipment\n- Livestock: If grazing, ensure all wiring is elevated and protected",
        },
        {
          type: "paragraph",
          text: "Installation Process & Costs\n\nTimeline: 3-6 months from permitting to operation\n\nPhase 1: Permitting (1-3 months)\n- Zoning approval (most rural zones allow agriculture + solar)\n- Building permits (structural engineering may be required)\n- Electrical permits (licensed electrician required)\n- Utility interconnection application (6-12 month lead time — apply early!)\n- Environmental review (if required by local regulations)\n- Agricultural impact assessment (some jurisdictions)\n\nPhase 2: Construction (1-2 months)\n- Site preparation: Minimal disturbance — no grading if possible\n- Foundation installation: Ground screws driven in 1-2 days per row\n- Racking assembly: Pre-fabricated components snap together\n- Panel installation: 20-50 panels per worker per day\n- Electrical wiring: Underground conduit + panel connections\n- Inverter installation: Near grid connection point\n- Grid connection: Utility inspection and permission to operate\n\nPhase 3: Commissioning (1-2 weeks)\n- System performance testing (verify expected output)\n- Utility inspection and approval\n- Permission to Operate (PTO) from utility\n- Monitoring system activation\n- Agricultural operations resume/begin\n\nCost Breakdown (per watt installed, 2024 prices):\n- Solar panels: $0.20-0.40/W (module cost)\n- Racking & structure: $0.15-0.30/W (higher for elevated systems)\n- Inverter: $0.05-0.10/W\n- Electrical balance: $0.10-0.20/W (wiring, combiner boxes)\n- Installation labor: $0.10-0.20/W\n- Permitting & engineering: $0.05-0.10/W\n- Total system cost: $0.80-1.50/W ($800-1,500/kW)\n\nFor a 1 MW system: $800,000-1,500,000 total investment\n\nROI Timeline:\n- Federal ITC (30% tax credit): Reduces net cost to $560,000-1,050,000\n- Annual electricity revenue: $60,000-150,000/year\n- Payback period: 5-8 years (with incentives)\n- System lifespan: 25-30 years\n- Annual return after payback: 10-15% ROI",
        },
        {
          type: "code",
          text: "1 MW Agrivoltaic System Financial Model\n───────────────────────────────────────────\nGross System Cost:           $1,200,000\nFederal ITC (30%):          -$360,000\nState incentives (varies):   -$50,000\n───────────────────────────────────────────\nNet Cost:                     $790,000\n\nAnnual Production:\n  Capacity: 1 MW\n  Capacity factor: 15-22% (location-dependent)\n  Annual generation: 1,314-1,928 MWh\n  Average price: $0.08/kWh (net metering + SRECs)\n  Annual revenue: $105,000-154,000\n\nPayback Period:\n  $790,000 ÷ $130,000 (avg) = 6.1 years\n\n30-Year Total Revenue:\n  $130,000 × 30 years = $3,900,000\n  Minus net investment: -$790,000\n  Net profit: $3,110,000\n  ROI: 393% over system life\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The single most time-consuming step is the utility interconnection application — it can take 6-12 months. Apply for interconnection BEFORE you design the system, not after. Many solar projects are delayed because developers underestimate utility processing time.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ww-_U7_oQbY",
          caption: "How solar panels are changing agriculture — agrivoltaics revisited.",
          summary: "A video on how solar panels are changing agriculture. It looks at agrivoltaic farms and what the research shows so far.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oregon State - Agrivoltaics Research Program",
              url: "https://agsci.oregonstate.edu/agrivoltaics",
              note: "The 5-acre working-farm installation at NWREC: panel layout, spacing and crop rows in practice.",
            },
            {
              label: "InSPIRE - Open Energy Information wiki",
              url: "https://openei.org/wiki/InSPIRE",
              note: "Multi-site trial designs, tools and results from the national agrivoltaics research network.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the recommended minimum height for solar panels over crops?",
              options: [
                "2-4m (allows light and equipment access)",
                "8-10m",
                "Panels should be on the ground",
                "0.5-1m",
              ],
              answerIndex: 0,
            },
            {
              question: "What does Ground Coverage Ratio (GCR) measure?",
              options: [
                "How many crops grow under panels",
                "The percentage of ground covered by solar panels (30-60% typical)",
                "How many panels are in the system",
                "The ratio of farm income to solar income",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the typical payback period for a 1 MW agrivoltaic system with incentives?",
              options: [
                "30+ years",
                "15-20 years",
                "5-8 years",
                "1-2 years",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should you apply for utility interconnection early?",
              options: [
                "It only matters for large systems",
                "It's free",
                "It takes 6-12 months and delays the entire project if not started early",
                "Utilities don't require it",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Crop Selection & Management",
      objectives: [
        "Remember — list the crops that tolerate or benefit from shade.",
        "Understand — explain how light reduction changes water use and heat stress.",
        "Apply — choose and manage crops under a panel array.",
        "Evaluate — judge when agrivoltaics improves crop outcomes rather than merely tolerating them.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Crops That Thrive Under Solar Panels\nThe key insight of agrivoltaics: shade-tolerant crops often perform BETTER under panels than in open fields, especially in hot climates where heat stress limits yields.\n\nTier 1: Best Performance Under Panels (Often 10-30% Yield Increase)\n\n1. Leafy Greens (Lettuce, Spinach, Kale, Arugula)\n- Optimal light: 40-60% of full sun (perfect for 40-60% GCR)\n- Benefit: Shade prevents bolting (premature flowering) in summer\n- Yield increase: 10-30% in hot climates (Arizona, Texas, Mediterranean)\n- Water savings: 15-25% less irrigation needed\n- Harvest cycle: 25-45 days (fast turnover)\n\n2. Root Vegetables (Potatoes, Carrots, Beets, Radishes)\n- Benefit: Cooler soil temperatures improve root quality and reduce sunscald\n- Potato yield increase: 10-20% under panels (University of Arizona studies)\n- Carrot quality: Straighter, less forked in cooler soil\n- Water savings: 20-30% less evaporation\n\n3. Berries (Strawberries, Blueberries, Raspberries)\n- Benefit: Shade reduces sunscald, extends harvest season by 2-3 weeks\n- Strawberry yield: Comparable to open field with 20% less water\n- Extended harvest: Cooler temperatures delay ripening, spreading sales window\n- Premium pricing: 'Solar-grown' berries command 15-30% premium\n\n4. Herbs (Basil, Cilantro, Parsley, Mint)\n- Benefit: Shade prevents bolting, extends productive period\n- Basil: Bolts 2-3 weeks later under panels (longer harvest window)\n- Premium prices: $15-30/kg at farmers markets\n- Low light requirement: Only 50-60% full sun needed\n\n5. Legumes (Beans, Peas, Clover)\n- Benefit: Fix nitrogen (improves soil under panels), tolerate partial shade\n- Cover crop function: Fix 50-150 lbs N/acre while producing harvestable crop\n- Soil improvement: Feed soil biology between panel rows\n\nCrops to Avoid Under Panels:\n- Full-sun grains: Corn, wheat, rice (need >80% full sun)\n- Tall crops: Sunflowers, corn (shading neighbors, interference with panels)\n- Heat-lovers: Tomatoes, peppers (need >70% full sun for fruiting)\n\nThe Agrivoltaic Yield Paradox:\nMany studies show shade-tolerant crops produce HIGHER yields under panels because:\n- Reduced heat stress (optimal leaf temperature 25-30°C; open field often exceeds 35°C)\n- Lower evapotranspiration (plants use water more efficiently)\n- Extended growing season (cooler temperatures delay senescence)\n- Reduced pest pressure (some insects avoid shade)\n- More consistent moisture (less drought stress between irrigations)",
        },
        {
          type: "paragraph",
          text: "Crop Management Under Panels\n\nPlanting Strategies:\n- Plant BETWEEN panel rows for maximum light exposure\n- Align rows parallel to panel rows for equipment access\n- Use drip irrigation directly under panel drip line (rain shadow effect)\n- Mulch to retain moisture and suppress weeds\n- Choose varieties specifically adapted to partial shade (check seed catalogs for shade tolerance ratings)\n\nIrrigation Considerations:\n- Panels reduce direct rainfall by 20-40% (rain shadow effect)\n- Panels reduce evaporation by 15-30% (shade cooling)\n- Net effect: Usually water savings of 10-25%\n- Install drip lines under each panel row (account for rain shadow)\n- Soil moisture sensors under panels and in open field for comparison\n\nSoil Management:\n- Compaction risk from construction equipment (mitigate with deep ripping before installation)\n- Cover crops between panel rows improve soil biology and prevent erosion\n- Leaf litter from nearby vegetation can accumulate under panels — beneficial for soil\n- Regular soil testing (annually) to track changes in organic matter and nutrients\n\nPest Management:\n- Research shows 20-40% fewer pest insect visits under panels (UV light reflected by panels may deter some species)\n- Beneficial insects (predatory wasps, ladybugs) may increase in shaded habitat\n- Monitor for new pest patterns — shade creates different ecological dynamics\n- IPM (Integrated Pest Management) practices apply — scout regularly\n\nHarvest Considerations:\n- Equipment access: Ensure all harvest equipment fits between panel rows (test with actual equipment before installation!)\n- Narrow equipment: May need specialized compact tractors or hand harvest\n- Plan harvest routes: Avoid driving under panels; use designated lanes\n- Post-harvest: Shade can slow crop drying — plan for adequate ventilation",
        },
        {
          type: "code",
          text: "Crop Suitability by Light Level\n──────────────────────────────────────────────\nCrop            | Min Light | Optimal  | Yield Change\n──────────────────────────────────────────────\nLettuce         | 40%       | 50-70%   | +10-30%\nSpinach         | 40%       | 50-70%   | +10-20%\nKale            | 40%       | 50-70%   | +5-15%\nPotatoes        | 50%       | 60-80%   | +10-20%\nCarrots         | 50%       | 60-80%   | +5-15%\nStrawberries    | 50%       | 60-80%   | Comparable\nHerbs (basil)   | 50%       | 60-80%   | +15-25%\nBeans           | 50%       | 60-80%   | Comparable\nCorn            | 80%       | 90-100%  | -20-40%\nWheat           | 70%       | 80-100%  | -10-25%\nTomatoes        | 70%       | 80-100%  | -15-30%\n──────────────────────────────────────────────\n\nWater Savings by Crop Under Panels:\n──────────────────────────────────────────────\nCrop            | Water Saved | Mechanism\n──────────────────────────────────────────────\nLettuce         | 15-25%      | Reduced evapotranspiration\nPotatoes        | 20-30%      | Cooler soil + less evaporation\nStrawberries    | 15-20%      | Shade + reduced heat stress\nHerbs           | 20-30%      | Lower transpiration rate\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "University of Arizona's groundbreaking agrivoltaic research found that lettuce yields increased 27% under solar panels, water use decreased 31%, and crop quality (leaf thickness, color) improved. In arid climates, shade from panels creates near-ideal growing conditions for leafy greens — the panels are actually a farming asset, not just an energy fixture.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=z0UzArntMIY",
          caption: "Agrivoltaics explained — growing crops and solar power on the same land.",
          summary: "An explainer on agrivoltaics in India. It asks whether crops and solar power can share the same land and what that means for farmers.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA Climate Hub NW - Agrivoltaics: Pairing Solar Power & Agriculture",
              url: "https://www.climatehubs.usda.gov/hubs/northwest/topic/agrivoltaics-pairing-solar-power-and-agriculture-northwest",
              note: "Oregon trial results (potatoes +20% under panels) and crop suitability guidance.",
            },
            {
              label: "NCAT - Crops Uniquely Suited to Agrivoltaic Settings",
              url: "https://www.ncat.org/blog/crops-uniquely-suited-to-growth-in-agrivoltaic-settings/",
              note: "Which crops tolerate 35-50% light reduction and still yield - variety selection basics.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why do leafy greens often produce HIGHER yields under solar panels?",
              options: [
                "Panels attract pollinators",
                "Panels make plants grow faster by blocking wind",
                "Panels add nutrients to the soil",
                "Reduced heat stress, lower evapotranspiration, and extended growing season in optimal temperature range",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the 'rain shadow effect' in agrivoltaics?",
              options: [
                "Panels divert 20-40% of direct rainfall, requiring drip irrigation to compensate",
                "Panels have no effect on rainfall",
                "Panels increase rainfall under them",
                "Panels make it rain more",
              ],
              answerIndex: 0,
            },
            {
              question: "Which crop should NOT be grown under solar panels?",
              options: [
                "Potatoes",
                "Corn (needs >80% full sun)",
                "Strawberries",
                "Lettuce",
              ],
              answerIndex: 1,
            },
            {
              question: "How much less water do crops typically need under agrivoltaic panels?",
              options: [
                "No water savings",
                "1-5% less",
                "10-25% less (from reduced evapotranspiration)",
                "50-60% less",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Livestock Integration",
      objectives: [
        "Remember — describe livestock systems under solar arrays.",
        "Understand — explain the mutual benefits of grazing under panels.",
        "Apply — plan stocking and infrastructure for solar grazing.",
        "Evaluate — judge the risks of livestock around electrical infrastructure.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Grazing Under Solar Panels — The Sheep Advantage\nSheep are the most popular and practical livestock for agrivoltaic grazing, and the integration is remarkably synergistic.\n\nWhy Sheep Are Ideal:\n- Size: Short enough to walk under panels at 2-3m height (cattle need 3m+)\n- Behavior: Don't jump, climb, or rub on structures (unlike goats)\n- Diet: Graze grass and broadleaf weeds without damaging panels or wiring\n- Hooves: Soft hooves don't damage panel foundations or soil structure\n- Dual income: Wool/lamb production + solar energy on the same land\n- Low maintenance: Minimal infrastructure needed beyond basic fencing\n\nSheep Management Under Panels:\n- Stocking rate: 15-25 sheep per hectare (50-80% of open pasture rate)\n- Rotation: Move paddock every 3-7 days (higher density, shorter duration)\n- Shelter: Panels provide shade (20-30°F cooler) and rain protection\n- Water: Install troughs along panel rows every 200-300m\n- Fencing: Perimeter high-tensile + internal portable electric netting\n- Monitoring: Check for panel/wiring damage weekly, especially after storms\n\nDocumented Benefits of Solar Grazing:\n- Eliminates mowing costs: $50-100/hectare/year saved\n- Natural vegetation management: Sheep maintain grass height 5-15cm (reduces fire risk)\n- Fertilization: 20-40 lbs N/acre/year from manure (free fertilizer for future crops)\n- Reduced fire risk: Short vegetation under panels = less fuel load\n- Improved animal welfare: Shade reduces heat stress 20-30%\n- Higher weight gain: 10-20% improvement (less energy spent on thermoregulation)\n- Wool quality: Shade-reduced UV exposure improves fiber quality\n\nOther Livestock Options:\n- Goats: Excellent for brush control but may climb structures — not recommended near panels\n- Cattle: Only with elevated structures (3m+ clearance), may rub on posts\n- Chickens: Pest control + nitrogen (mobile coops between rows work well)\n- Ducks: Rice paddies under panels (Asia), pest control in wet areas",
        },
        {
          type: "paragraph",
          text: "Dual-Income Economics\n\nRevenue Model (100-Hectare Farm with 1 MW Solar):\n\nSolar Revenue:\n- System capacity: 1 MW (1,000 kW)\n- Annual generation: 1,300-1,900 MWh (15-22% capacity factor)\n- Electricity price: $0.05-0.10/kWh (net metering + SRECs)\n- Annual revenue: $65,000-190,000\n- After payback (year 7+): Pure profit\n\nAgricultural Revenue:\n- Crop production: $2,000-5,000/hectare/year (shade-tolerant crops)\n- Livestock (sheep): $500-1,500/hectare/year\n- Total agriculture: $2,500-6,500/hectare/year\n- Total farm revenue: $250,000-650,000/year\n\nCombined Revenue:\n- Solar: $65,000-190,000/year\n- Agriculture: $250,000-650,000/year\n- Total: $315,000-840,000/year\n\nCompared to Alternatives:\n- Solar only (no farming): $65,000-190,000/year\n- Farm only (no solar): $250,000-650,000/year\n- Combined agrivoltaic: 20-40% more total revenue\n\nCost Savings from Integration:\n- No separate land purchase for solar: $5,000-20,000/ha saved\n- Shared infrastructure (roads, fencing, water): $2,000-5,000/ha saved\n- Eliminated mowing costs: $50-100/ha/year saved\n- Reduced water costs: 10-25% savings\n- Tax benefits: ITC (30%) + MACRS depreciation + agricultural exemptions\n\nBusiness Model Options:\n1. Owner-Operated: You own both farm and solar — maximum control, highest return\n2. Land Lease: Solar developer leases your land ($500-2,000/ha/year) — passive income, less risk\n3. Partnership: Joint venture with energy company — shared costs and profits\n4. Community Solar: Shared ownership among multiple farmers — lower individual investment",
        },
        {
          type: "code",
          text: "Agrivoltaic Economics: 100-Hectare Farm\n───────────────────────────────────────────\n                    | Solar Only | Farm Only | Agrivoltaic\n───────────────────────────────────────────\nAnnual revenue      | $130,000  | $400,000 | $530,000\nAnnual costs        | $15,000   | $300,000 | $310,000\nAnnual profit       | $115,000  | $100,000 | $220,000\n───────────────────────────────────────────\n\n30-Year Comparison:\n  Solar only profit:    $3,450,000\n  Farm only profit:     $3,000,000\n  Agrivoltaic profit:   $6,600,000\n───────────────────────────────────────────\n\nKey Advantage: Same land, 2× the profit.\nPlus: Water savings, crop protection, carbon reduction,\nreduced risk (diversified income), and wildlife habitat.",
        },
        {
          type: "note",
          text: "Solar grazing is one of the fastest-growing segments of American sheep farming. The American Solar Grazing Association reports that over 300,000 acres of US solar farms now use sheep for vegetation management. Many solar developers are actively seeking grazing contracts — this is a real business opportunity for sheep farmers.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=MiWXCfzelxw",
          caption: "Can solar panels and cows coexist — agrivoltaics research in Minnesota.",
          summary: "A look at agrivoltaics research in Minnesota with cows under solar panels. It shows how cattle and panels can share pasture.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "American Solar Grazing Association",
              url: "https://solargrazing.org/",
              note: "The sheep-on-solar business model: contracts, certification and the grazier network.",
            },
            {
              label: "UW-Extension - Solar Grazing",
              url: "https://economicdevelopment.extension.wisc.edu/reset/solar-grazing/",
              note: "Producer income example and what it takes to manage sheep under panels.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why are sheep the preferred livestock for solar farm grazing?",
              options: [
                "They produce the most meat",
                "They don't need water",
                "They're the cheapest livestock",
                "They don't damage panels/wiring, walk under structures easily, and don't climb or rub",
              ],
              answerIndex: 3,
            },
            {
              question: "How much money can sheep grazing save per hectare per year in mowing costs?",
              options: [
                "$50-100 (eliminated entirely)",
                "$500-1,000",
                "No savings",
                "$5-10",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the typical stocking rate for sheep under solar panels?",
              options: [
                "5-10 sheep/hectare",
                "15-25 sheep/hectare",
                "50-100 sheep/hectare",
                "200+ sheep/hectare",
              ],
              answerIndex: 1,
            },
            {
              question: "Which business model provides the highest return but also the highest risk?",
              options: [
                "Land lease (passive income, $500-2,000/ha/year)",
                "Owner-operated (own both farm and solar, maximum control and profit)",
                "Community solar (shared ownership)",
                "Contract farming (grow crops for solar developer)",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Policy & Incentives",
      objectives: [
        "Remember — list the policy drivers behind agrivoltaics.",
        "Understand — explain how tariffs, subsidies, and land rules shape projects.",
        "Apply — identify the incentives available for a project in a region.",
        "Evaluate — judge a project’s economics with and without incentives.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Government Incentives — Making Agrivoltaics Financially Attractive\n\nUS Federal Incentives:\n1. Investment Tax Credit (ITC): 30% of total system cost\n   - Directly reduces your tax liability\n   - Can be carried forward if tax liability is insufficient\n   - Bonus: 10% adder for domestic content, 10% for energy communities\n\n2. USDA REAP (Rural Energy for America Program):\n   - Grants: Up to 50% of project cost (max $1 million)\n   - Loan guarantees: Up to $25 million\n   - For rural agricultural producers and small businesses\n   - Highly competitive — apply early in the funding cycle\n\n3. MACRS Depreciation (Modified Accelerated Cost Recovery System):\n   - 5-year accelerated depreciation for solar equipment\n   - 80% first-year bonus depreciation (declining annually)\n   - Reduces taxable income significantly in year 1\n\n4. USDA EQIP (Environmental Quality Incentives Program):\n   - Conservation practice payments for agrivoltaic-compatible practices\n   - Cost-share for cover crops, fencing, water infrastructure\n   - $20-50/acre annual payments for conservation practices\n\nUS State Programs (vary by state):\n- Net metering: Sell excess electricity back to grid at retail or wholesale rate\n- SRECs (Solar Renewable Energy Credits): $10-300/MWh (state-dependent market)\n- Property tax exemptions: Solar equipment exempt from property tax assessment\n- Sales tax exemptions: No sales tax on solar equipment purchase\n- Agricultural preservation incentives: Tax breaks for maintaining farming on solar land\n\nInternational Programs:\n- Germany: Feed-in tariff (€0.08-0.13/kWh) + agricultural subsidies for dual-use\n- Japan: FIT (Feed-in Tariff) at ¥36/kWh for small solar + agrivoltaic subsidies\n- France: TNDM tender specifically for agrivoltaic projects (€90-100/MWh)\n- India: PM-KUSUM scheme — 60% subsidy for solar pumps + agricultural solar\n- EU: Common Agricultural Policy (CAP) rewards agroforestry and dual-use land\n\nCombined Incentive Example (1 MW system):\n- Gross cost: $1,200,000\n- Federal ITC (30%): -$360,000\n- State SRECs (10 years, $50/MWh): $65,000/year\n- USDA REAP grant: -$200,000\n- MACRS depreciation savings: $150,000 (over 5 years)\n- Net effective cost: $490,000\n- Payback period: 3-4 years (with all incentives)",
        },
        {
          type: "paragraph",
          text: "Permitting & Regulations — What You Need to Know\n\nZoning Considerations:\n- Most rural agricultural zones allow solar + farming (dual-use)\n- Some areas require conditional use permits (CUP) for solar installations\n- Check setback requirements (distance from property lines, roads, buildings)\n- Height restrictions may apply (especially near airports or scenic areas)\n- Visual screening requirements (hedgerows, fences) in some jurisdictions\n\nEnvironmental Review:\n- NEPA review: Required for federal land or federal funding projects\n- State environmental review: Varies by state (some exempt small solar)\n- Wetland restrictions: Cannot install on jurisdictional wetlands\n- Endangered species: Check for habitat — may require mitigation\n- Historical preservation: Archaeological survey may be needed\n\nUtility Interconnection:\n- Application to local utility (apply 6-12 months before construction)\n- System size limits vary by utility (some cap at 1 MW for net metering)\n- Interconnection study: Utility assesses grid impact (may require upgrades)\n- Net metering agreements: Terms for selling excess electricity back to grid\n- Time-of-use rates: Revenue varies by when electricity is generated\n- Grid upgrade requirements: If local grid can't handle your output, you pay for upgrades\n\nAgricultural Exemptions:\n- Many states exempt solar from property tax if installed on active farmland\n- Agricultural use classification preserved (no reassessment triggered)\n- Conservation easement compatibility: Some easements allow solar\n- Farm Bureau support: Growing advocacy for agrivoltaic-friendly policy",
        },
        {
          type: "code",
          text: "Incentive Stack for 1 MW Agrivoltaic System\n───────────────────────────────────────────\nItem                    | Amount     | Timeline\n───────────────────────────────────────────\nGross system cost        | $1,200,000 | Upfront\nFederal ITC (30%)        | -$360,000  | Year 1 (tax credit)\nUSDA REAP grant          | -$200,000  | Before construction\nState SRECs              | $65,000/yr | 10 years\nMACRS depreciation       | $150,000   | Years 1-5\nNet metering revenue     | $65,000/yr | 25-30 years\n───────────────────────────────────────────\nNet effective cost:       $490,000\nPayback period:          3-4 years\n30-year ROI:             800%+\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The USDA REAP program is underutilized by agrivoltaic projects — many farmers don't realize they can receive up to 50% grant funding for solar installations. Applications are competitive, so prepare a strong proposal emphasizing both energy and agricultural benefits. Local USDA offices can provide free assistance with applications.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pvKaSrJEsSM",
          caption: "Agrivoltaics — an alliance between solar power and farming.",
          summary: "A video on agrivoltaics as an alliance between solar power and farming. It covers policy and incentives that support these projects.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA Rural Development - REAP grants & guaranteed loans",
              url: "https://www.rd.usda.gov/programs-services/energy-programs/rural-energy-america-program-renewable-energy-systems-energy-efficiency-improvement-guaranteed-loans",
              note: "The main federal funding route for on-farm renewable energy systems.",
            },
            {
              label: "USDA ERS Amber Waves - Common Ground for Agriculture and Solar Energy",
              url: "https://www.ers.usda.gov/amber-waves/2024/april/common-ground-for-agriculture-and-solar-energy-federal-funding-supports-research-and-development-in-agrivoltaics",
              note: "DOE and USDA research-funding landscape for agrivoltaics.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much can the federal Investment Tax Credit (ITC) reduce solar system cost?",
              options: [
                "100%",
                "50%",
                "30% of total system cost",
                "10%",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the maximum USDA REAP grant amount for agricultural solar projects?",
              options: [
                "$100,000",
                "Up to 50% of project cost (max $1 million)",
                "$10 million",
                "$10,000",
              ],
              answerIndex: 1,
            },
            {
              question: "How long does utility interconnection application typically take?",
              options: [
                "1-2 weeks",
                "1-2 months",
                "6-12 months (apply well in advance!)",
                "2-3 years",
              ],
              answerIndex: 2,
            },
            {
              question: "What is an SREC (Solar Renewable Energy Credit)?",
              options: [
                "A type of solar panel",
                "A government loan",
                "A discount on solar panels",
                "A tradeable credit for each MWh of solar electricity generated (worth $10-300 depending on state)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Future Trends & Advanced Applications",
      objectives: [
        "Remember — name the emerging agrivoltaic technologies.",
        "Understand — explain how storage, agrivoltaic greenhouses, and tracking will evolve.",
        "Apply — assess which trends will change project design.",
        "Create — sketch a future integrated energy-farm system.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Emerging Technologies in Agrivoltaics\n\n1. Bifacial Panels (Already Commercial, Rapidly Growing)\n- Capture light from BOTH front and rear sides\n- Rear side harvests ground-reflected (albedo) light: 10-20% additional energy\n- Perfect for agrivoltaics: green crop canopy reflects more light than bare ground\n- Cost premium: Only 5-10% more than monofacial panels\n- Expected to become 50%+ of all panel sales by 2030\n\n2. Transparent/Translucent Solar Panels (Emerging, 2-5 Years to Scale)\n- Allow 30-50% of visible light to pass through while generating electricity\n- Lower energy yield per panel but much better for agriculture\n- Ideal for greenhouse integration (grow crops AND generate power)\n- Current cost: 2-3× conventional panels (rapidly declining)\n- companies: Ubiquitous Energy, Solar Sage, ClearVue\n\n3. Floating Agrivoltaics (Pilot Phase)\n- Solar panels on floating structures over water bodies\n- Combine aquaculture (fish farming) with solar generation\n- Reduce water evaporation 70-80% (critical in water-scarce regions)\n- Cool panels from water contact → 5-10% higher efficiency\n- Pilot projects in India, Japan, Netherlands\n\n4. AI-Optimized Agrivoltaics (Emerging)\n- Machine learning adjusts panel angles in real-time for optimal crop light\n- Weather-responsive tilt: Open panels during cloudy periods, tilt for energy in sun\n- Predictive crop yield modeling under varying light conditions\n- Automated irrigation control based on panel shade patterns\n- Companies: Sun'Agri (France), AgriPV Solutions\n\n5. Vertical Agrivoltaics (New Design Paradigm)\n- Panels installed vertically (north-south rows, 2-3m tall)\n- 90%+ of light reaches crops from both sides\n- Bifacial panels capture ground reflection on both sides\n- Easy equipment access (no overhead obstruction)\n- Growing rapidly in Europe (Germany: 100+ MW installed)\n- Best for: Crop-dominant operations where farming is primary\n\n6. Agrivoltaics + Battery Storage\n- Store excess solar energy for nighttime use or grid peak shaving\n- Power farm operations (irrigation pumps, cold storage, electric tractors)\n- Increase self-consumption from 30% to 70-80%\n- Battery costs declining 15% annually ($300/kWh in 2024 → $100/kWh by 2030)",
        },
        {
          type: "paragraph",
          text: "Scaling Agrivoltaics — From Concept to Commercial Reality\n\nPhase 1: Demonstration (1-5 Hectares)\n- Prove the concept on your own farm\n- Test crop-panel interactions with actual crops\n- Document yields, water use, energy production\n- Build a case study for expansion or investor conversations\n- Timeline: Year 1-2\n- Investment: $80,000-750,000 (50-500 kW system)\n\nPhase 2: Commercial (5-50 Hectares)\n- Scale successful crops based on Phase 1 data\n- Optimize panel layout for maximum dual benefit\n- Establish market channels for 'solar-grown' produce\n- Pursue financing (bank loans, USDA programs, investor partnerships)\n- Hire dedicated agrivoltaic farm manager\n- Timeline: Year 2-5\n- Investment: $400,000-7,500,000 (500 kW - 5 MW system)\n\nPhase 3: Utility-Scale (50-500+ Hectares)\n- Partner with major solar developers (NextEra, AES, Invenergy)\n- Long-term land lease agreements (20-30 years)\n- Community benefit agreements (local jobs, shared revenue)\n- Grid-scale electricity production (5-50+ MW)\n- Professional management team\n- Timeline: Year 5-10+\n- Investment: $7.5M-75M+ (5-50 MW system)\n\nThe Future of Agrivoltaics:\n- By 2030: Agrivoltaics expected to cover 5% of global solar installations\n- Smart grids will dynamically balance farm energy production and consumption\n- AI will optimize crop-panel combinations in real-time\n- Policy mandates will require dual-use on public agricultural land\n- Carbon credits will incentivize adoption (soil carbon under panels)\n- Electric farm equipment will be powered by on-site solar\n- Global food AND energy security improved through co-location\n\nKey Success Factors:\n- Start with a clear business plan (not just an engineering plan)\n- Choose crops based on your market, not just light requirements\n- Build relationships with utilities early (interconnection is the bottleneck)\n- Take advantage of every available incentive (they stack!)\n- Monitor and document everything (data drives optimization)\n- Connect with other agrivoltaic practitioners (learning networks accelerate success)",
        },
        {
          type: "code",
          text: "Agrivoltaic Technology Roadmap\n──────────────────────────────────────────────\nTechnology            | Status    | Timeline | Impact\n──────────────────────────────────────────────\nBifacial panels       | Commercial| Now      | +10-20% energy\nVertical bifacial     | Commercial| Now      | Best for crops\nAI-optimized tilt     | Pilot     | 2-3 years| +5-10% dual benefit\nTransparent panels    | Emerging  | 3-5 years| Greenhouse solar\nFloating agrivoltaics | Pilot     | 3-5 years| Aquaculture + solar\nBattery storage       | Commercial| Now      | 70-80% self-consumption\n──────────────────────────────────────────────\n\nGlobal Agrivoltaic Capacity Projection:\n──────────────────────────────────────────────\nYear  | Installed (GW) | Revenue ($B)\n──────────────────────────────────────────────\n2023  | 5              | 3.5\n2025  | 15             | 5.0\n2027  | 35             | 7.0\n2030  | 80+            | 8.0+\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "The most exciting near-term technology is vertical bifacial panels: they allow 90%+ of light to reach crops, require no tracking, and generate substantial electricity from ground reflection. Germany has installed 100+ MW of vertical bifacial agrivoltaics — this is the most farm-friendly solar configuration available today.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vSQInWrUIQA",
          caption: "Farming under solar panels — the future of agrivoltaics.",
          summary: "A look at the future of agrivoltaics and farming under solar panels. It shows new ideas for combining crops and solar energy.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "IEA PVPS - Dual Land Use for Agriculture & Solar Power Production",
              url: "https://iea-pvps.org/key-topics/dual-land-use-agriculture-solar-power-production/",
              note: "Global status report on agrivoltaic systems, performance and outlook.",
            },
            {
              label: "Dutta 2026 - Current progress and prospects of agrivoltaics (review)",
              url: "https://www.sciencedirect.com/science/article/pii/S2950409026000316",
              note: "Emerging system designs and research directions for the next decade.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the biggest advantage of bifacial solar panels in agrivoltaics?",
              options: [
                "They capture 10-20% more energy from ground-reflected light — especially effective over green crops",
                "They don't need mounting",
                "They last 50 years",
                "They're cheaper than regular panels",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the recommended first step before scaling agrivoltaics commercially?",
              options: [
                "Build the largest system possible immediately",
                "Run a 1-5 hectare demonstration to prove concept and document results",
                "Hire 100 employees",
                "Buy a battery factory",
              ],
              answerIndex: 1,
            },
            {
              question: "How much additional energy can AI-optimized panel tilting provide?",
              options: [
                "AI cannot control solar panels",
                "No improvement",
                "5-10% additional dual benefit from real-time angle adjustments",
                "50-100% more energy",
              ],
              answerIndex: 2,
            },
            {
              question: "What percentage of global solar installations is agrivoltaics expected to reach by 2030?",
              options: [
                "0.1%",
                "5%+",
                "25%",
                "50%",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
