import type { CourseModule } from "./schema";

type ExtraCourse = {
  category: string;
  title: string;
  description: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse73: ExtraCourse = {
  title: "Urban Agriculture & Rooftop Farming",
  description: "Design and operate productive urban farms -- rooftop gardens, container farms, community plots, and hydroponic systems -- bringing fresh food production into cities.",
  category: "Innovative & Specialty Farming",
  priceCents: 0,
  durationMinutes: 40,
  instructor: "Maria Gonzalez",
  instructorTitle: "Urban Agriculture Consultant",
  order: 73,
  modules: [
    {
      title: "Urban Farming Models, Economics & Opportunities",
      objectives: [
        "Remember — list the main urban farming models (rooftop, container, vertical, community).",
        "Understand — explain the economics and risk profile of each model.",
        "Apply — match an urban farming model to a specific site and market.",
        "Evaluate — judge which revenue streams make an urban farm viable.",
      ],
      content: [
        { type: "paragraph", text: "Urban agriculture produces food within city boundaries -- on rooftops, vacant lots, in containers, vertical farms, and even basements. The global urban farming market reached $5.7 billion in 2024 and is projected to reach $12.8 billion by 2030, driven by food security concerns, supply chain disruptions, rising consumer demand for local food, and urban sustainability mandates. Urban farms reduce food miles (average grocery produce travels 1,500 miles), create green jobs, improve food access in underserved communities, and make cities more resilient to supply chain shocks." },
        { type: "paragraph", text: "Urban Farming Models Compared: (1) Rooftop farms: productive green roofs on commercial buildings. Brooklyn Grange operates 5.6 acres across NYC rooftops, producing 80,000 lbs of produce annually. Yield potential: 0.5-2 lbs/sq ft/year for vegetables, $5-15/sq ft/year revenue. (2) Container farms: retrofitted shipping containers ($40,000-120,000) with full climate control. Freight Farms' Leafy Green Machine produces the equivalent of 1 acre of lettuce in 320 sq ft. (3) Community gardens: shared plots on vacant lots, often on city-owned land ($1-5/sq ft/year lease). Detroit has 1,400+ urban gardens. (4) Vertical hydroponic towers: 20-40 plants per square meter, ideal for restaurants and homes. Payback: 12-18 months for restaurant installations. (5) Balcony/terrace farms: container and rail-mounted systems for apartment dwellers. Revenue potential: $500-2,000/year supplemental income." },
        { type: "paragraph", text: "Economic Opportunity and Pricing: Urban farmers command premium pricing because of freshness, story, and locality. Farmers market specialty greens: $15-30/lb (vs $3-5/lb wholesale rural). Restaurant direct sales: 30-50% markup over wholesale with zero food miles. CSA subscriptions: $25-40/week for weekly produce boxes (30-50 members typical for small urban farm). Value-added products: pestos, pickles, dried herbs, microgreen mixes at 3-5x raw produce value. Farm tours and workshops: $50-100/person, 10-20 participants per event. Farm-to-table dinners: $75-150/person, 20-40 guests, quarterly events." },
        { type: "paragraph", text: "Challenges and Solutions: (1) Limited space: grow intensively (vertical systems, succession planting, high-density varieties). (2) Zoning regulations: research local urban agriculture ordinances; many cities now have dedicated urban ag programs. (3) Water access: plan irrigation infrastructure from the start; rainwater harvesting from adjacent roofs. (4) Soil contamination: test before planting ($30-80 per heavy-metals panel); above 400 ppm lead, use raised beds with imported clean media or hydroponics. (5) Higher costs than rural: offset through premium pricing, value-added products, and revenue stacking (education, events, agritourism)." },
        { type: "note", tone: "info", text: "Start with the most profitable crop per square foot: microgreens ($20-50/lb, 7-14 day cycle, 10-20 cents of seed per tray) and edible flowers ($50-100/lb). These high-value, fast-turnover crops fund expansion into larger-scale production. A 100 sq ft microgreen operation can generate $2,000-4,000/month in revenue -- enough to fund a full urban farm startup." },
        { type: "code", text: "URBAN FARMING MODEL COMPARISON\n\nModel            │ Startup Cost │ Space Need  │ Revenue/yr │ Difficulty\n─────────────────┼──────────────┼─────────────┼────────────┼───────────\nRooftop farm     │ $50-200K     │ 1,000+ sqft │ $40-150K   │ Hard\nContainer farm   │ $40-120K     │ 320 sqft    │ $50-100K   │ Medium\nCommunity garden │ $1-5K        │ 200-2000sf  │ $5-20K     │ Easy\nVertical tower   │ $5-25K       │ 50-200 sqft │ $15-50K    │ Medium\nBalcony farm     │ $200-2K      │ 20-100 sqft │ $0.5-2K    │ Easy\n\nPREMIUM PRICING (urban vs wholesale)\n─────────────────────────────────────\nProduct          │ Wholesale    │ Urban Farm    │ Premium\n─────────────────┼──────────────┼───────────────┼─────────\nSpecialty greens │ $3-5/lb      │ $15-30/lb     │ 3-6x\nMicrogreens      │ $15-25/lb    │ $30-50/lb     │ 2x\nEdible flowers   │ $25-40/lb    │ $50-100/lb    │ 2-3x\nHerbs (bunch)    │ $1-2/bunch   │ $3-6/bunch    │ 2-3x\n\nREVENUE STACKING (1/10-acre rooftop)\n─────────────────────────────────────\nStream                │ Annual Revenue\n──────────────────────┼────────────────\nCSA (30 members)      │ $39,000-62,400\nRestaurant sales      │ $15,000-30,000\nFarmers market        │ $10,000-20,000\nWorkshops/tours       │ $5,000-15,000\nValue-added products  │ $5,000-10,000\nFarm-to-table events  │ $3,000-8,000\n──────────────────────┼────────────────\nTotal                 │ $77,000-145,400" },
        { type: "video", caption: "Urban agriculture business models.", url: "https://www.youtube.com/watch?v=Bi3hNsTcda8", summary: "A video on urban agriculture business models. It shows different ways urban farms earn income." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NAL — Urban Agriculture Resources",
              url: "https://www.nal.usda.gov/farms-and-agricultural-production-systems/urban-agriculture",
              note: "Guide for producers navigating programs that support urban farming.",
            },
            {
              label: "NE2401 — Urban Agriculture Innovation Multistate Project",
              url: "https://nimss.org/projects/view/mrp/outline/19111",
              note: "Assess impact and improve outcomes of urban ag on environmental quality and socioeconomic factors.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the most profitable crop per square foot for a new urban farm to start with?", options: ["Tomatoes", "Microgreens at $20-50/lb with 7-14 day cycle, generating $2,000-4,000/month from 100 sq ft", "Corn", "Potatoes"], answerIndex: 1 },
          { question: "At what lead contamination level should urban growers avoid planting in native soil?", options: ["Lead never matters in urban farming", "100 ppm", "400 ppm -- use raised beds with imported clean media or switch to hydroponics", "1,000 ppm"], answerIndex: 2 },
          { question: "How much revenue can a well-managed 1/10-acre rooftop farm generate annually?", options: ["$500,000+", "Rooftop farms cannot generate revenue", "$5,000-10,000", "$77,000-145,000 through revenue stacking (CSA, restaurants, market, workshops, value-added)"], answerIndex: 3 },
          { question: "Why do urban farmers command 2-6x wholesale pricing?", options: ["Freshness (harvested same day), local story, zero food miles, and specialty crops not available through wholesale channels", "Urban produce is always organic", "Wholesale pricing does not exist for vegetables", "Laws require it"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Rooftop Farm Design, Structural Engineering & Systems",
      objectives: [
        "Understand — how structural loads, waterproofing, and access constrain rooftop design.",
        "Apply — calculate basic load and drainage requirements for a roof farm.",
        "Analyze — select growing systems that fit weight limits and climate.",
        "Create — a rooftop farm layout with structural and system specs.",
      ],
      content: [
        { type: "paragraph", text: "Structural assessment is the non-negotiable first step before any rooftop farm. Growing media, water, plants, containers, and equipment can weigh 80-150 lbs per square foot when saturated. Most commercial rooftops were designed for 20-30 lbs/sq ft (maintenance access only). A structural engineer ($2,000-5,000 assessment) must confirm load capacity, identify structural reinforcement needs, and determine the maximum farmable area. Skipping this step risks building collapse and liability." },
        { type: "paragraph", text: "Structural Load Calculations: Growing media saturated weight: 80-120 lbs/cu ft for soil, 40-60 lbs/cu ft for lightweight mixes (expanded shale + perlite + compost). Water adds 62.4 lbs/cu ft. A 6-inch deep growing bed weighs 25-60 lbs/sq ft (dry) and 40-100 lbs/sq ft (saturated). Container weight adds 5-15 lbs/sq ft. Structural options: (1) Lightweight extensive green roof system (2-6 inches deep, 15-30 lbs/sq ft saturated) -- limited to greens and herbs. (2) Intensive system with structural reinforcement (12-24 inches deep, 60-150 lbs/sq ft) -- supports root crops and larger plants. (3) Hydroponic/aquaponic systems (15-30 lbs/sq ft) -- lightest option, highest yield per square foot." },
        { type: "paragraph", text: "Growing Systems for Rooftops: (1) Fabric pots (Smart Pots, $5-20 each): ultralight, foldable, excellent drainage. Fill with lightweight mix. Best for: herbs, peppers, tomatoes, leafy greens. (2) Modular green roof trays (LiveWall, GreenGrid, $15-40/sq ft installed): pre-planted modules that interlock, designed for rooftop wind and drainage. Professional appearance. (3) Raised beds with lightweight media: cedar or recycled plastic frames (6-12 inches deep) filled with expanded shale, perlite, and compost (50-60% weight reduction vs soil). (4) Hydroponic NFT/DWC systems: PVC channels or reservoirs on racks. Lightest option, highest yield per sq ft but require electricity for pumps. (5) Vertical towers (Garden Tower, ZipGrow): maximize plant count per sq ft, ideal for leafy greens and herbs." },
        { type: "paragraph", text: "Water Management Infrastructure: Rooftop farms need reliable water access -- plan this from day one. (1) Municipal water connection: most practical for small rooftop farms. Budget $2,000-5,000 for plumbing from building water main to roof. (2) Rainwater harvesting: capture runoff from adjacent roof areas into storage tanks (IBC totes, 275 gallons, $50-100 each). Typical yield: 0.6 gallons per sq ft per inch of rain. A 1,000 sq ft adjacent roof captures 600 gallons per 1-inch rain. (3) Drip irrigation with timers: 90-95% efficiency vs 50-70% for overhead watering. Budget: $0.50-1.00/linear foot for drip tape, $100-300 for timer/controller. (4) Growing media water retention: adding 10-20% perlite or water-retention crystals (Aqua-Gro) reduces watering frequency 30-50%." },
        { type: "paragraph", text: "Wind, Sun and Microclimate Management: Rooftops experience 20-50% higher wind speeds than ground level, which increases transpiration (water loss), can damage plants, and creates structural risk. Mitigation: (1) Wind netting on the windward side (60-80% shade cloth reduces wind speed 40-60%). (2) Select wind-tolerant varieties (herbs, peppers, compact tomatoes). (3) Secure all containers and structures with straps or weights. Sun exposure: south-facing roofs (northern hemisphere) receive maximum radiation -- beneficial for fruiting crops but can overheat containers. Shade cloth (30-50%) protects heat-sensitive crops. Brick walls radiate stored heat, extending shoulder seasons by 2-3 weeks -- exploit this microclimate for early spring and late fall production." },
        { type: "paragraph", text: "Access, Logistics and Safety: Rooftop farms require consideration of worker and visitor safety. (1) Access: elevator or stairway access for workers, equipment, and harvest transport. Freight elevator capacity limits container and bed sizes. (2) Fall protection: guardrails (42 inches minimum), non-slip flooring, clear pathways. (3) Fire safety: access for fire department, clear pathways to exits. (4) Insurance: commercial general liability ($1,000-3,000/year), possibly builder's risk during construction. (5) ADA compliance: if open to public (tours, events), ensure wheelchair accessibility." },
        { type: "note", tone: "warn", text: "Never begin rooftop farm construction without a structural engineer's written assessment. If the building was not designed for green roof loads, the saturated weight of growing media and water can exceed roof capacity, causing structural failure, building damage, and legal liability. The $2,000-5,000 assessment cost is trivial compared to the risk." },
        { type: "code", text: "ROOFTOP STRUCTURAL LOAD GUIDE\n\nLOAD CAPACITY BY ROOF TYPE\n───────────────────────────\nRoof Type          │ Typical Capacity │ Farmable?\n────────────────────┼──────────────────┼───────────\nResidential (flat)  │ 20-30 lbs/sqft   │ Extensive only\nCommercial (flat)   │ 30-50 lbs/sqft   │ Extensive +\nIndustrial          │ 50-100 lbs/sqft  │ Intensive\nNew construction    │ 80-150 lbs/sqft  │ Full intensive\n(designed for green)\n\nGROWING MEDIA WEIGHTS (per cu ft, saturated)\n─────────────────────────────────────────────\nMedia                    │ Dry    │ Saturated\n─────────────────────────┼────────┼──────────\nStandard soil            │ 55 lbs │ 80-120 lbs\nLightweight mix          │ 30 lbs │ 40-60 lbs\n(expanded shale/perlite) │        │\nPerlite/compost blend    │ 20 lbs │ 30-40 lbs\nHydroponic (NFT/DWC)     │ N/A    │ 15-30 lbs\n\n6-INCH RAISED BED WEIGHT PER SQFT\n───────────────────────────────────\nMedia Type     │ Dry      │ Saturated\n───────────────┼──────────┼──────────\nStandard soil  │ 27 lbs   │ 40-60 lbs\nLightweight    │ 15 lbs   │ 20-30 lbs\nHydroponic     │ N/A      │ 8-15 lbs\n\nWATER HARVESTING POTENTIAL\n───────────────────────────\nRoof Area  │ 1-inch rain │ Annual (40in)\n───────────┼──────────────┼──────────────\n500 sqft   │ 300 gallons  │ 12,000 gal\n1,000 sqft │ 600 gallons  │ 24,000 gal\n2,000 sqft │ 1,200 gallons│ 48,000 gal\n\nIBC tote (275 gal) costs $50-100" },
        { type: "video", caption: "How this rooftop farm grew 20,000 lbs of food.", url: "https://www.youtube.com/watch?v=lczgUj4InX0", summary: "A look at a rooftop farm that grew 20,000 pounds of food. It shows how the rooftop farm is designed and run." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "CAFS — Urban Ag and Innovative Production: Local Policy Guide",
              url: "https://cafs.vermontlaw.edu/resource-library/urban-agriculture-and-innovative-production-a-guide-to-local-policy",
              note: "How local governments across the U.S. shape laws and regulations impacting urban farms.",
            },
            {
              label: "APA — Urban Agriculture Knowledge Base",
              url: "https://www.planning.org/knowledgebase/urbanagriculture/",
              note: "Economic development goals and financing tools for urban agriculture development.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must a structural engineer assess the roof before farming?", options: ["It is optional for new farms", "Saturated growing media can weigh 80-150 lbs/sq ft, far exceeding most roofs designed for 20-30 lbs/sq ft -- risking collapse and liability", "Structural engineers are required for gardening", "Roofs never need assessment"], answerIndex: 1 },
          { question: "What is the lightest rooftop growing system option?", options: ["Wooden raised beds with native soil", "Soil raised beds", "Hydroponic NFT/DWC systems at 15-30 lbs/sq ft, yielding the highest produce per square foot", "Concrete planters"], answerIndex: 2 },
          { question: "How much water can a 1,000 sq ft adjacent roof capture from one inch of rain?", options: ["6,000 gallons", "6 gallons", "60 gallons", "600 gallons -- at 0.6 gallons per sq ft per inch of rainfall"], answerIndex: 3 },
          { question: "How do brick walls on rooftops benefit farming?", options: ["They radiate stored heat that extends shoulder seasons by 2-3 weeks, enabling earlier spring and later fall production", "They provide free water", "They add nutrients to the soil", "They block all wind"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Community Impact, Food Justice & Educational Programming",
      objectives: [
        "Understand — how urban farms serve food access and community development.",
        "Analyze — map food deserts and program offerings to community needs.",
        "Evaluate — measure social impact beyond produce sales.",
        "Create — an educational and volunteer program plan for a farm.",
      ],
      content: [
        { type: "paragraph", text: "Food deserts -- areas without a grocery store within 1 mile -- affect 23.5 million Americans, disproportionately in low-income and minority neighborhoods. Urban farms in these communities provide fresh produce where it is most needed, but the impact extends far beyond nutrition: community gardens create social cohesion, reduce crime (vacant lot greening reduces gun violence 29% per University of Pennsylvania study), increase property values 5-30% within 500 feet, and build community self-determination over food supply." },
        { type: "paragraph", text: "Food Justice Framework: Urban agriculture intersects with social justice when it addresses systemic food access inequities. Key principles: (1) Community ownership: gardens and farms owned or governed by residents, not external organizations. (2) Cultural relevance: grow crops that reflect the community's food traditions (tropical vegetables in Caribbean neighborhoods, Asian herbs in Chinatowns). (3) Accessibility: produce pricing that serves all income levels (sliding-scale CSA, SNAP/EBT acceptance at markets, free community plots). (4) Anti-displacement: urban farms must not contribute to gentrification that pushes out the communities they serve. Advocate for community land trusts and permanent urban agriculture zoning." },
        { type: "paragraph", text: "Educational Programming as Revenue and Impact: Urban farms serve as outdoor classrooms generating revenue while building community food literacy. Revenue streams: (1) School partnerships ($500-2,000/semester per school): weekly field trips, curriculum-aligned science lessons, student garden plots. (2) Workforce training ($2,000-10,000/grant): 8-12 week programs teaching urban farming skills to unemployed or underemployed adults, funded by workforce development grants. (3) Summer camps ($200-400/child/week): agricultural science, cooking, nutrition for ages 8-16. (4) Corporate team-building ($1,500-5,000/event): half-day farm experiences for company groups. (5) Farm-to-table dinners ($75-150/person): quarterly events showcasing farm produce with local chef partnerships." },
        { type: "paragraph", text: "Measuring Community Impact: Quantify your farm's social value to secure grants, donations, and policy support. Metrics: (1) Pounds of produce distributed to food-insecure families. (2) Number of SNAP/EBT transactions at market. (3) Volunteer hours contributed by community members. (4) Educational program participants and outcomes. (5) Jobs created (full-time, part-time, seasonal). (6) Green space created on previously vacant lots. (7) Estimated food miles eliminated. Use these metrics in grant applications -- USDA Community Food Projects, local community foundations, and corporate social responsibility programs all fund measurable food access impact." },
        { type: "paragraph", text: "Coalition Building: Urban farms achieve greater impact through collaboration. Join or form: (1) City-level urban agriculture coalitions (NYC, Detroit, Chicago, Los Angeles all have active networks) for policy advocacy and shared resources. (2) Regional food hub partnerships that aggregate small-farm production for institutional sales (schools, hospitals, universities). (3) Food policy councils that advise city government on urban agriculture zoning, funding, and regulation. (4) Cooperative marketing (shared CSA delivery routes, joint farmers market presence) that reduces per-farm logistics costs." },
        { type: "note", tone: "info", text: "Apply for USDA Community Food Projects (CFP) grants ($10,000-400,000 over 1-4 years) specifically designed for urban food access projects. The grants fund production, distribution, education, and capacity building. Application deadline is typically February. Pair with local community foundation grants for maximum funding." },
        { type: "code", text: "COMMUNITY IMPACT METRICS\n\nFOOD ACCESS IMPACT\n───────────────────\nMetric                          │ Annual Target\n────────────────────────────────┼───────────────\nProduce to food-insecure families│ 5,000+ lbs\nSNAP/EBT transactions            │ 200+\nVolunteer hours                  │ 1,000+\nEducational participants         │ 500+\nJobs created (FTE)               │ 2-5\nVacant lots transformed          │ 1-3\nFood miles eliminated            │ 10,000+\n\nGRANT FUNDING OPPORTUNITIES\n────────────────────────────\nSource                    │ Amount      │ Focus\n──────────────────────────┼─────────────┼──────────────\nUSDA CFP                  │ $10-400K    │ Food access\nLocal community foundation│ $5-25K      │ Community dev\nCorporate CSR             │ $10-100K    │ Sustainability\nState agriculture grants  │ $5-50K      │ Urban ag\nCrowdfunding (Kiva, GCF)  │ $5-50K      │ General\n\nEDUCATIONAL PROGRAM REVENUE\n─────────────────────────────\nProgram           │ Price       │ Sessions/yr │ Revenue\n──────────────────┼─────────────┼─────────────┼─────────\nSchool partnerships│ $500-2K/sem│ 5-10 schools│ $5-20K\nWorkforce training │ $2-10K/grant│ 2-4 grants  │ $8-40K\nSummer camps       │ $200-400/kid│ 20-40 kids  │ $8-16K\nCorporate events   │ $1.5-5K/ev │ 8-12 events │ $12-60K\nFarm-to-table      │ $75-150/person│ 4 events   │ $6-18K\n──────────────────┼─────────────┼─────────────┼─────────\nTotal education rev│             │             │ $39-154K" },
        { type: "video", caption: "How urban agriculture is transforming Detroit — Devita Davison at TED.", url: "https://www.youtube.com/watch?v=G88JZ1DIdg8", summary: "A TED talk by Devita Davison on how urban agriculture is transforming Detroit. She shares stories of urban farms and community work." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension — Green Roofs: Benefits and Design",
              url: "https://extension.psu.edu/green-roofs-benefits-and-design-considerations/",
              note: "Green roofs as effective stormwater management for improving urban sustainability.",
            },
            {
              label: "Whittinghill 2012 — Role of Green Roof Technology in Urban Agriculture",
              url: "https://www.cambridge.org/core/journals/renewable-agriculture-and-food-systems/article/role-of-green-roof-technology-in-urban-agriculture/DBF55A3247A3270F8F790C3C8CF302C8",
              note: "Green roofs reduce use of contaminated land in urban agriculture.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How does vacant lot greening affect neighborhood safety according to research?", options: ["No measurable effect", "University of Pennsylvania study found 29% reduction in gun violence within 500 feet of greened vacant lots", "It increases crime", "It only affects property values"], answerIndex: 1 },
          { question: "Why is community ownership important in urban food justice farming?", options: ["Ownership does not matter", "It is cheaper", "Community-owned farms ensure the people who benefit control the resource, preventing external organizations from extracting value or contributing to gentrification", "It is required by law"], answerIndex: 2 },
          { question: "What is the typical annual revenue from educational programming at an urban farm?", options: ["$500,000+", "Educational programs do not generate revenue", "$1,000-5,000", "$39,000-154,000 from school partnerships, workforce training, summer camps, corporate events, and farm-to-table dinners combined"], answerIndex: 3 },
          { question: "Which grant program specifically funds urban food access projects?", options: ["USDA Community Food Projects (CFP) grants of $10,000-400,000 over 1-4 years, designed for production, distribution, education, and capacity building", "No grants exist for urban farming", "Only environmental grants", "Only private foundations"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Soil Safety, Contamination Testing & Remediation",
      objectives: [
        "Remember — the main soil contaminants found on urban sites (lead, PAHs, heavy metals).",
        "Understand — how contaminant uptake and dust exposure create risk.",
        "Apply — run a site soil-sampling and testing protocol.",
        "Analyze — interpret results and choose remediation or growing strategy.",
      ],
      content: [
        { type: "paragraph", text: "Urban soils carry industrial history: lead from old paint and gasoline (leaded paint was not banned until 1978, leaded gasoline until 1996), arsenic from historic pesticide use (lead arsenate was sprayed on orchards for decades), PAHs (polycyclic aromatic hydrocarbons) from coal combustion, asphalt, and vehicle exhaust, and cadmium from industrial waste. These contaminants are bioavailable -- plants can absorb them, and soil dust can be inhaled. Testing is mandatory before any food production on urban land." },
        { type: "paragraph", text: "Testing Protocol: (1) Collect 10-15 soil samples per 1,000 sq ft, mixed from 0-6 inch depth (rooting zone) and 6-12 inches (subsoil). (2) Send to certified lab for full heavy metals panel: lead, arsenic, cadmium, mercury, chromium, copper, zinc. Cost: $30-80 per composite sample. (3) Additionally test for pH, organic matter, and nutrients (N-P-K). (4) Interpret results against EPA residential screening levels: lead <400 ppm, arsenic <40 ppm, cadmium <70 ppm for residential gardens. (5) Test every 2-3 years -- contaminants can migrate from adjacent properties or infrastructure." },
        { type: "paragraph", text: "Remediation Strategies by Contamination Level: (1) Low contamination (below screening levels): amend with compost (2-4 inches, tilled into top 6 inches) to bind contaminants and improve growing conditions. Proceed with standard raised bed or in-ground growing. (2) Moderate contamination (1.5-3x screening levels): raised bed system with imported clean soil/media. Minimum 12-inch depth of clean growing media above native soil. Install barrier fabric between native and clean soil. (3) High contamination (>3x screening levels): complete avoidance of native soil. Use hydroponics, container growing with clean media, or raised beds with 18+ inches of clean media. Do not grow root crops in native soil regardless of depth. (4) Phytoremediation: sunflowers and certain mustard species accumulate lead and arsenic -- grow for 2-3 seasons, then remove and dispose as hazardous waste. Reduces soil contamination 20-40%." },
        { type: "paragraph", text: "Lead-Specific Guidelines (most common urban contaminant): EPA residential soil screening level: 400 ppm for bare soil. For raised beds: (1) Minimum 6 inches of clean fill between contaminated soil and growing media. (2) Barrier fabric (6-mil polyethylene) on bottom and sides of bed. (3) Do not track contaminated soil into beds (dedicated tools, clean pathways). (4) Wash all produce thoroughly -- surface contamination from dust is a primary exposure pathway. (5) Add phosphate fertilizer (bone meal, rock phosphite) to bind lead into insoluble lead phosphate, reducing bioavailability 30-60%." },
        { type: "paragraph", text: "Best Practices for Contaminated Sites: (1) Never conduct soil-amending activities (tilling, digging, composting) during dry, windy conditions -- contaminated dust spreads to clean areas. (2) Cover bare soil with mulch or ground cover to prevent erosion and dust. (3) Install raised beds with clean growing media -- the most practical solution for most urban farms. (4) Maintain detailed records of all soil tests, remediation actions, and growing media sources for liability protection. (5) Train all workers on contamination awareness and hygiene (hand washing, no eating in growing areas, separate work clothes for contaminated site work). (6) Consider hydroponic systems for highest-contamination sites -- complete soil avoidance eliminates exposure pathways." },
        { type: "note", tone: "warn", text: "Lead contamination is the most common and dangerous urban soil issue. Even at 200-400 ppm (below EPA screening levels), lead can accumulate in leafy greens and root crops. Always test, always wash produce, and always add phosphate to bind lead. For gardens near old buildings (pre-1978), assume lead contamination until tested otherwise." },
        { type: "code", text: "URBAN SOIL CONTAMINATION GUIDE\n\nEPA RESIDENTIAL SCREENING LEVELS\n──────────────────────────────────\nContaminant │ Screen Level │ Source\n────────────┼──────────────┼─────────────────────\nLead        │ 400 ppm      │ Paint, gasoline, dust\nArsenic     │ 40 ppm       │ Pesticides, CCA wood\nCadmium     │ 70 ppm       │ Industrial waste\nMercury     │ 23 ppm       │ Coal combustion\nChromium    │ 230 ppm      │ Industrial\n\nREMEDIATION BY CONTAMINATION LEVEL\n────────────────────────────────────\nLevel          │ Strategy               │ Cost/sqft\n───────────────┼────────────────────────┼──────────\nBelow screening│ Amend with compost     │ $0.50-2\n1.5-3x screen  │ Raised bed + 12in clean│ $3-8\n>3x screen     │ Hydroponics/containers │ $5-15\n               │ or 18in+ clean media   │\n\nLEAD MANAGEMENT IN RAISED BEDS\n────────────────────────────────\n1. Barrier fabric on bottom/sides\n2. 6+ inches clean fill between native soil\n3. Add phosphate (bone meal) to bind lead\n4. Never till native soil into beds\n5. Wash all produce thoroughly\n6. Cover bare soil to prevent dust\n\nPhosphate binding reduces lead\nbioavailability by 30-60%" },
        { type: "video", caption: "Testing for lead in a garden.", url: "https://www.youtube.com/watch?v=EQ1eKY8Jg8w", summary: "A video on testing for lead in a garden. It shows how to take soil samples and test for lead before growing food." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "CBCF — Urban Farming and AI for Food Insecurity",
              url: "https://www.cbcfinc.org/capstones/economic-opportunity/fields-of-opportunity-exploring-the-intersection-of-urban-farming-and-ai-solutions-for-food-insecurities-in-black-communities/",
              note: "Soil testing ensures appropriate measures for contaminated soils in urban farming.",
            },
            {
              label: "MSU Extension — Cost of Soil Testing for Urban Agriculture",
              url: "https://www.canr.msu.edu/news/the_high_cost_of_soil_testing_for_urban_agriculture_makes_financial_sustain",
              note: "Testing protocol with 95% certainty of detection of lead in urban soils.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the EPA residential soil screening level for lead?", options: ["50 ppm", "400 ppm -- above this, use raised beds with imported clean media or complete soil avoidance", "1,000 ppm", "5,000 ppm"], answerIndex: 1 },
          { question: "How does adding phosphate fertilizer help with lead-contaminated soil?", options: ["It removes lead from the soil", "Phosphate binds lead into insoluble lead phosphate, reducing bioavailability by 30-60% and making it less available for plant uptake", "It increases lead absorption", "Phosphate does not affect lead"], answerIndex: 1 },
          { question: "What is the most practical remediation strategy for moderate urban soil contamination?", options: ["Add more fertilizer", "Ignore it", "Raised bed system with 12+ inches of imported clean growing media and barrier fabric between native and clean soil", "Plant more crops to absorb contaminants"], answerIndex: 2 },
          { question: "How often should urban farm soils be retested for contamination?", options: ["Every 10 years", "Only at initial setup", "Never", "Every 2-3 years, plus whenever adjacent properties undergo construction or demolition"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Controlled Environment Growing: Hydroponics, Vertical & Container Farms",
      objectives: [
        "Understand — the difference between hydroponic, vertical, and container systems.",
        "Apply — select a controlled-environment system for the crop and budget.",
        "Analyze — compare energy, water, and labor costs across systems.",
        "Evaluate — decide when CEA beats soil growing for an urban site.",
      ],
      content: [
        { type: "paragraph", text: "Space-constrained urban sites favor intensity over acreage: vertical hydroponic towers produce 20-40 plants per square meter, container farms retrofit 40-ft shipping containers into full climate-controlled growing rooms producing the equivalent of 1 acre of leafy greens, and indoor vertical farms stack growing layers 4-12 high, achieving yields 100-350x more per square foot than outdoor farming. The trade: land for electricity. LED lighting at 16-18 hours/day becomes the dominant operating cost after rent." },
        { type: "paragraph", text: "System Comparison for Urban CEA: (1) Vertical towers (ZipGrow, GreenStalk): $200-2,000, 20-40 plants per sq ft, best for herbs and leafy greens. No electricity required if placed near window. (2) NFT hydroponic channels: $5-15/sq ft setup, 4-8 plants per sq ft, continuous nutrient film flow. Best for lettuce, basil, spinach. (3) DWC (Deep Water Culture): $3-8/sq ft, roots suspended in aerated nutrient solution. Higher yield per sq ft but more water volume. (4) Container farms (Freight Farms, $40,000-120,000): complete turnkey climate-controlled environment in 320 sq ft. Produces 2,000-4,000 heads of lettuce per week year-round. (5) Indoor vertical farm (custom build): $100-500/sq ft, 4-12 tiers, $150-400K for 1,000 sq ft. Highest yield but highest capital and energy cost." },
        { type: "paragraph", text: "Economics of Indoor Urban Growing: The critical variable is electricity cost. At $0.10-0.15/kWh (US average), leafy greens are profitable. At $0.20-0.30/kWh (European rates, some US urban areas), margins compress significantly. Toronto vertical farm data: leafy green production cost at $0.10/kWh: $1.50-2.50/head. At $0.15/kWh: $2.00-3.50/head. Retail price: $3-5/head. Energy represents 25-40% of operating costs in indoor vertical farms. ROI: typically 2-4 years at favorable energy rates, 4-7 years at higher rates. The breakeven electricity price for leafy green profitability: approximately $0.18-0.22/kWh depending on scale and management." },
        { type: "paragraph", text: "LED Lighting for Urban Farms: Modern horticultural LEDs achieve 2.5-3.5 micromoles per joule (efficacy), replacing 400W HPS with 200W LED for equivalent plant growth. Spectrum optimization: red (630-660nm) for photosynthesis and flowering, blue (440-470nm) for compact growth and leaf thickness, far-red (730nm) for stem elongation and shade avoidance responses. Recipe by crop: lettuce (12-16 hours, 200-400 PPFD, blue-heavy for compact growth), tomatoes (14-18 hours, 400-800 PPFD, full spectrum with far-red for fruiting), herbs (12-16 hours, 200-300 PPFD). Energy cost per sq ft/year: $8-20 for leafy greens, $20-40 for fruiting crops." },
        { type: "paragraph", text: "Waste-Stream Synergies: Urban CEA uniquely benefits from circular resource flows: (1) Restaurants provide spent coffee grounds (nitrogen-rich) for mushroom substrate or compost. (2) Food scraps feed vermicompost systems producing worm castings for hydroponic or soil-based growing. (3) Captured rainwater from building roofs offsets municipal water costs. (4) Waste heat from building HVAC systems can warm greenhouses in winter. (5) CO2 from building ventilation systems can supplement greenhouse CO2 levels (1,000-1,500 ppm increases photosynthesis 30-50%). These synergies reduce costs and create compelling sustainability narratives that command premium pricing from environmentally conscious consumers." },
        { type: "paragraph", text: "Crop Selection for Urban CEA: Choose crops that justify the higher production cost through premium pricing and fast turnover: (1) Microgreens: $20-50/lb, 7-14 day cycle, highest revenue per sq ft ($100-300/sq ft/year). (2) Leafy greens: $3-8/lb, 28-35 day cycle, consistent demand. (3) Herbs (basil, cilantro, mint): $8-20/lb, 21-28 day cycle, high restaurant demand. (4) Edible flowers: $50-100/lb, specialized but extremely high margin. Avoid: tomatoes, peppers, and cucumbers in indoor systems (long cycle, high light requirements, lower margin per sq ft vs leafy greens)."},
        { type: "note", tone: "info", text: "For urban growers evaluating container farms: Freight Farms charges $40,000-120,000 for a complete turnkey container, but DIY conversions using a used shipping container ($2,000-5,000), basic insulation ($1,000-2,000), LED grow lights ($2,000-5,000), and hydroponic system ($1,000-3,000) can achieve 80% of the commercial system's output for 30% of the cost. The trade: no tech support, warranty, or automated climate control." },
        { type: "code", text: "URBAN CEA ECONOMICS\n\nSYSTEM COMPARISON\n──────────────────\nSystem        │ Cost/sqft │ Yield          │ Electricity\n──────────────┼───────────┼────────────────┼─────────────\nVertical tower│ $5-20     │ 20-40 plants/m2│ Minimal\nNFT channels  │ $5-15     │ 4-8 plants/sf  │ Pump only\nDWC reservoir │ $3-8      │ 4-10 plants/sf │ Pump + air\nContainer farm│ $125-375  │ 1 acre equiv   │ $400-800/mo\nIndoor vertical│ $150-500 │ 100-350x outdoor│ $800-3K/mo\n\nENERGY IMPACT ON PROFITABILITY\n────────────────────────────────\nElec. Cost  │ Cost/Head │ Margin    │ ROI Period\n─────────────┼───────────┼───────────┼────────────\n$0.08/kWh    │ $1.20-1.80│ $1.50-3.00│ 2-3 years\n$0.12/kWh    │ $1.80-2.50│ $1.00-2.20│ 3-4 years\n$0.15/kWh    │ $2.00-3.00│ $0.50-1.50│ 4-5 years\n$0.20/kWh    │ $2.80-4.00│ $0.00-0.70│ 5-7 years\n$0.25/kWh    │ $3.50-5.00│ -$0.50-0.20│ Never\n\nLED EFFICACY BY CROP\n─────────────────────\nCrop       │ PPFD     │ Hours │ kWh/sf/yr │ Cost\n───────────┼──────────┼───────┼───────────┼──────\nLettuce    │ 200-400  │ 14-16 │ 8-12      │ $1-2\nHerbs      │ 200-300  │ 12-16 │ 6-10      │ $0.75-1.50\nMicrogreens│ 200-300  │ 12-14 │ 5-8       │ $0.50-1.20\nTomatoes   │ 400-800  │ 14-18 │ 20-35     │ $3-5\n\nREVENUE PER SQFT/YEAR\n──────────────────────\nCrop         │ Revenue/sf/yr │ Best For\n─────────────┼───────────────┼──────────────────\nMicrogreens  │ $100-300      │ Highest ROI crop\nLettuce      │ $20-50        │ Consistent demand\nHerbs        │ $40-100       │ Restaurant supply\nEdible flowers│ $150-400     │ Premium niche\nTomatoes     │ $10-30        │ Outdoor better" },
        { type: "video", caption: "Hydroponic farming in automated shipping container farms.", url: "https://www.youtube.com/watch?v=JBjRIqG2r-g", summary: "A look inside a 365 D Farms automated shipping container farm. It shows how hydroponic farming works in container farms." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UCANR — Soils in Urban Agriculture: Testing and Remediation",
              url: "https://ucanr.edu/?legacy-file=197207.pdf&legacy-file-path=sites/UrbanAg/files/",
              note: "Risks of swallowing or inhaling contaminated soil and dust for urban farmers.",
            },
            {
              label: "EPA — Brownfields and Urban Agriculture FAQ",
              url: "https://www.epa.gov/brownfields/frequent-questions-about-brownfields-and-urban-agriculture",
              note: "Brownfields assessment grants for community-wide and property-specific contamination reviews.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the breakeven electricity price for profitable indoor leafy green production?", options: ["$0.05/kWh", "$0.18-0.22/kWh -- above this threshold, indoor production becomes unprofitable for leafy greens", "$0.50/kWh", "Electricity cost does not affect profitability"], answerIndex: 1 },
          { question: "Which crop generates the highest revenue per square foot in indoor urban farming?", options: ["Microgreens at $100-300/sq ft/year with 7-14 day cycle and $20-50/lb pricing", "Potatoes", "Corn", "Tomatoes"], answerIndex: 0 },
          { question: "How much can waste-heat from building HVAC systems reduce greenhouse heating costs?", options: ["Not at all", "Significantly -- waste heat can warm greenhouses in winter, reducing or eliminating heating costs and creating circular resource flows", "It makes buildings hotter", "HVAC waste heat is toxic to plants"], answerIndex: 1 },
          { question: "Why are tomatoes and peppers generally not recommended for indoor vertical farms?", options: ["Seeds are too expensive", "They cannot grow indoors", "Long growing cycle, high light requirements, and lower margin per sq ft compared to leafy greens and herbs that justify the higher production cost", "They require too much water"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Urban Farm Business Models, Policy & Revenue Stacking",
      objectives: [
        "Understand — how policy, zoning, and incentives shape urban agriculture.",
        "Apply — stack revenue streams (sales, CSA, education, grants, carbon).",
        "Analyze — build a break-even model for an urban farm.",
        "Create — a complete business plan positioning the farm for growth.",
      ],
      content: [
        { type: "paragraph", text: "Land costs force urban farms to stack multiple revenue streams rather than relying on a single crop line. The most successful urban farms combine production sales (30-40% of revenue), education and events (20-30%), value-added products (15-25%), grants and donations (10-20%), and consulting/training (5-15%). Brooklyn Grange, the largest urban farming operation in the US, generates revenue from produce sales, apiary products, event hosting, educational programming, and consulting -- no single stream exceeds 35% of total revenue." },
        { type: "paragraph", text: "Restaurant Supply as Anchor Revenue: Chef relationships built on hyper-fresh specialty crops (microgreens, unusual herbs, edible flowers, baby vegetables) command 2-3x wholesale prices with zero food miles and same-day harvest delivery. A single strong restaurant account ($500-2,000/week) can anchor a small operation's cash flow while the farm builds additional channels. Strategy: start with 3-5 restaurants, perfect weekly delivery reliability, then expand to 10-15 accounts. Add value by providing menu consultation, seasonal availability forecasting, and exclusive variety access." },
        { type: "paragraph", text: "Mission-Aligned Models Unlock Capital: Nonprofit and social-enterprise urban farms access funding that pure-market farms miss. (1) Food-justice nonprofits: access USDA Community Food Projects grants ($10,000-400,000), local community foundation grants ($5,000-25,000), and corporate CSR funding ($10,000-100,000). (2) Social enterprises: blend revenue with workforce-training funding from state and federal workforce development agencies. (3) Community land trusts: secure permanent, affordable land tenure that prevents displacement by rising land values. (4) Cooperative models: shared ownership distributes costs and risk among 5-20 member growers." },
        { type: "paragraph", text: "Policy Landscape: Cities increasingly support urban agriculture with favorable policy: (1) Zoning: many cities now include urban agriculture as a permitted use in residential and commercial zones. Detroit, Chicago, New York, Los Angeles, Portland, and Minneapolis all have dedicated urban ag ordinances. (2) Tax incentives: property tax reductions for active urban farms (NYC reduces assessment by 10-30% for qualifying farms). (3) Grants: USDA Urban Agriculture grants, state agricultural development programs, city sustainability funds. (4) Water rates: some cities offer reduced water rates for food production. (5) Land access: city-owned vacant lot programs (Detroit Land Bank, Philadelphia LandCare) offer lots for $100-1,000 or free with a maintenance agreement." },
        { type: "paragraph", text: "Revenue Stacking Model (1/10-Acre Rooftop Farm): Production: CSA shares ($39,000-62,400/year for 30 members at $25-40/week), restaurant sales ($15,000-30,000/year), farmers market ($10,000-20,000/year). Education: workshops ($5,000-15,000/year), school partnerships ($5,000-10,000/year), farm tours ($3,000-8,000/year). Events: farm-to-table dinners ($3,000-8,000/year), corporate team-building ($5,000-15,000/year). Value-added: pestos, pickles, dried herbs ($5,000-10,000/year). Grants: community food projects, local foundations ($10,000-50,000/year). Total: $100,000-238,400/year. Operating costs: $50,000-100,000/year (labor, supplies, rent, utilities, insurance). Net income: $50,000-138,400/year. This model supports 2-3 full-time equivalent positions." },
        { type: "note", tone: "info", text: "Start with the revenue stream that has the lowest barrier to entry and fastest cash flow: farmers market sales ($50-200/day, same-day cash) or restaurant direct sales (weekly invoicing). Once this anchors cash flow, layer in education, events, and value-added products. Apply for grants in year 2-3 once you have measurable impact data to support the application." },
        { type: "code", text: "URBAN FARM REVENUE STACKING MODEL\n\n1/10-ACRE ROOFTOP FARM ANNUAL REVENUE\n───────────────────────────────────────\nStream              │ Low Est   │ High Est\n────────────────────┼───────────┼──────────\nCSA (30 members)    │ $39,000   │ $62,400\nRestaurant sales    │ $15,000   │ $30,000\nFarmers market      │ $10,000   │ $20,000\nWorkshops/tours     │ $8,000    │ $23,000\nSchool partnerships │ $5,000    │ $10,000\nFarm-to-table events│ $3,000    │ $8,000\nValue-added products│ $5,000    │ $10,000\nGrants/funding      │ $10,000   │ $50,000\nCorporate events    │ $5,000    │ $15,000\n────────────────────┼───────────┼──────────\nTotal Revenue       │ $100,000  │ $238,400\n\nOPERATING COSTS\n────────────────\nLabor (2-3 FTE)     │ $30,000   │ $60,000\nSupplies/seed       │ $5,000    │ $10,000\nRent/lease          │ $5,000    │ $15,000\nUtilities/water     │ $3,000    │ $8,000\nInsurance           │ $1,000    │ $3,000\nMarketing/admin     │ $2,000    │ $5,000\nEquipment/maint.    │ $4,000    │ $8,000\n────────────────────┼───────────┼──────────\nTotal Costs         │ $50,000   │ $109,000\n\nNet Income          │ $50,000   │ $129,400\n\nPOLICY INCENTIVES\n──────────────────\nCity          │ Program               │ Benefit\n──────────────┼───────────────────────┼──────────\nDetroit       │ Land Bank lots        │ $100-1K\nNYC           │ Tax assessment        │ 10-30% reduction\nChicago       │ Green Healthy Lots    │ Free lots\nPortland      │ Urban farm zone       │ Permitting ease\nUSDA          │ Urban Ag grants       │ $10-400K" },
        { type: "video", caption: "Motown to Growtown — Detroit's urban farming revolution.", url: "https://www.youtube.com/watch?v=I_7rzoFzV08", summary: "A video on Detroit's urban farming revolution, from Motown to Growtown. It shows how urban farms changed the city." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Extension OKState — Principles of Small-Scale Aquaponics",
              url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics",
              note: "Overview of principles and practices for small-scale aquaponic systems.",
            },
            {
              label: "NMSU CR680 — Water Quality Parameters in Aquaponics",
              url: "https://pubs.nmsu.edu/_circulars/CR680/",
              note: "Ammonia excreted by fish removed by nitrifying bacteria in aquaponic systems.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of revenue does the largest US urban farming operation (Brooklyn Grange) derive from its single largest revenue stream?", options: ["100% from produce sales", "50% from one stream", "80-90%", "No single stream exceeds 35% -- revenue is diversified across produce, events, education, apiary, and consulting"], answerIndex: 3 },
          { question: "What is the recommended first revenue stream for a new urban farm?", options: ["Farmers market sales or restaurant direct sales for lowest barrier to entry and fastest cash flow", "Online courses", "Corporate consulting", "Grant writing"], answerIndex: 0 },
          { question: "How much total annual revenue can a well-managed 1/10-acre rooftop farm generate through revenue stacking?", options: ["$10,000-20,000", "$100,000-238,000 through 9 diversified revenue streams", "$1 million+", "Revenue stacking does not work"], answerIndex: 1 },
          { question: "What funding source is available specifically for urban food-justice nonprofit farms?", options: ["Government loans only", "Only private donations", "USDA Community Food Projects grants ($10,000-400,000) plus local community foundation and corporate CSR grants", "No grants exist for food justice"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
