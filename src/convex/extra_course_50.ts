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

export const extraCourse50: ExtraCourse = {
  title: "Carbon Farming & Climate Markets",
  description: "Learn to earn money from carbon sequestration. Master soil carbon measurement, carbon credit protocols, verification processes, and how to build a profitable carbon farming business.",
  category: "Sustainable Agriculture",
  duration: "6 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 35,
  order: 50,
  instructor: "Dr. Elena Rodriguez",
  instructorTitle: "Academy Instructor",
  tags: ["carbon credits", "climate", "sequestration", "trading", "soil carbon"],
  modules: [
    {
      title: "Carbon Farming Fundamentals",
      objectives: [
        "Remember — define carbon farming and the pools it manages.",
        "Understand — explain how practices remove or emit carbon.",
        "Apply — estimate which practices could make a farm a net sink.",
        "Evaluate — judge the credibility of carbon claims.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Carbon Farming?\nCarbon farming is agricultural management specifically designed to sequester atmospheric carbon dioxide into soil and plant biomass. Unlike conventional agriculture—which typically loses 0.5-1.0 tons of soil carbon per hectare per year—carbon farming rebuilds soil organic carbon at rates of 0.5-5.0 tons CO2e/ha/year depending on practices and climate.\n\nThe Global Carbon Budget:\n- Atmospheric CO2: 424 ppm (2024), up from 280 ppm pre-industrial\n- Agriculture contributes 10-12% of global greenhouse gas emissions\n- Soils hold 2,500 Gt of carbon—3× more than the atmosphere\n- Agricultural soils have lost 50-70% of original carbon stocks\n- Restoring even 2% could offset 10 years of global emissions\n\nThe Carbon Market Landscape:\n- Voluntary Carbon Market (VCM): $2B (2023) → projected $50B by 2030\n- Compliance markets: EU ETS ($90/ton), California cap-and-trade ($35/ton)\n- Agriculture is the fastest-growing carbon credit sector (150% YoY growth)\n- Soil carbon credits command premium prices due to co-benefits\n- 400+ companies have net-zero commitments driving demand\n\nHow Carbon Credits Work:\n1. Farm adopts carbon-sequestering practices\n2. Baseline soil carbon is measured across the project area\n3. Carbon sequestration is quantified through sampling + modeling\n4. Independent third-party verifies the claimed sequestration\n5. Verified credits issued (1 credit = 1 ton CO2e sequestered)\n6. Credits sold to buyers on registries or marketplaces\n7. Credits are 'retired' when claimed against emissions\n\nCarbon Farming Practice Stack:\n- No-till/reduced tillage: 0.5-1.0 t CO2e/ha/yr\n- Cover cropping: 0.3-0.5 t CO2e/ha/yr\n- Composting: 0.5-1.5 t CO2e/ha/yr\n- Biochar application: 1-3 t CO2e/ha/yr (100+ year permanence)\n- Agroforestry: 3-10 t CO2e/ha/yr\n- Improved grazing management: 1-3 t CO2e/ha/yr\n\nRevenue Potential (100-hectare farm):\n- Conservative: 50 credits × $25 = $1,250/year\n- Moderate (stacked practices): 200 credits × $30 = $6,000/year\n- Premium (agroforestry + biochar): 500 credits × $50 = $25,000/year\n- With co-benefit premium: up to $150,000/year for large operations",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Z91QsZA1l_w",
          caption: "Carbon farming — harnessing the power of the soil.",
          summary: "An introduction to carbon farming and how soil can store carbon. It explains why soil carbon matters for the climate.",
        },
        {
          type: "paragraph",
          text: "Soil Carbon Science Deep Dive\nThe Carbon Cycle on Farms:\n1. Photosynthesis: Plants fix 6 CO2 + 6 H2O → C6H12O6 + 6 O2\n2. Root exudates: 20-40% of plant-fixed carbon leaks into rhizosphere\n3. Microbial processing: Bacteria and fungi transform simple sugars into complex compounds\n4. Humification: Stable humic and fulvic acids form over months to years\n5. Aggregation: Soil aggregates physically protect carbon from decomposition\n6. Mineral association: Carbon bonds to clay particles (100-1,000 year stability)\n\nCarbon Pools in Soil:\n- Labile carbon (dissolved organic, microbial biomass): 1-5 year turnover\n- Slow carbon (particulate organic matter): 5-100 year turnover\n- Passive carbon (humus, mineral-associated): 100-1,000+ year turnover\n- Total soil carbon: 2-10% of soil weight (top 30cm)\n\nFactors Governing Carbon Storage:\n- Climate: Each 10°C decrease roughly doubles storage capacity\n- Clay content: Clay soils store 2-3× more carbon than sandy soils\n- Water table: Wetlands store 2-3× more carbon than well-drained soils\n- Vegetation type: Perennial grasslands and forests store most carbon\n- Temperature-moisture interaction: Warm + wet = fast cycling\n\nSaturation Dynamics:\n- Sandy soils: 30-50 tons C/hectare (saturate in 10-20 years)\n- Loam soils: 60-100 tons C/hectare (saturate in 20-40 years)\n- Clay soils: 80-150 tons C/hectare (saturate in 30-50+ years)\n- Accumulation rate follows first-order kinetics: rapid early, slowing as saturation approaches\n- This 'saturation deficit' determines credit volume potential\n\nPractical Rule of Thumb:\n- For every 1% increase in soil organic matter, a hectare of topsoil (2.2 million kg) stores ~10 tons of carbon (~3.67 tons CO2)\n- Cover crops + no-till typically increase SOM by 0.1-0.3% per year\n- Compost applications can increase SOM by 0.2-0.5% per year\n- Full benefits take 5-20 years to materialize",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Colorado State - Soil Carbon Solutions Center resource guide",
              url: "https://www.soilcarbonsolutionscenter.com/resources-guide",
              note: "Decision-oriented guides on soil carbon sequestration built for farmers.",
            },
            {
              label: "USDA NRCS - Soil Carbon Monitoring & Research Network",
              url: "https://www.nrcs.usda.gov/about/priorities/inflation-reduction-act/soil-carbon-monitoring-and-research-network",
              note: "How national soil-carbon baselines are being established on working lands.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "How much carbon do agricultural soils typically hold in the top 30cm?", options: ["30-50% of soil weight", "15-25% of soil weight", "2-10% of soil weight", "1-2% of soil weight"], answerIndex: 2 },
          { question: "Which carbon pool has the longest turnover time in soil?", options: ["Dissolved organic carbon (<1 year)", "Labile carbon (1-5 years)", "Slow carbon (5-100 years)", "Passive carbon (100-1,000+ years)"], answerIndex: 3 },
          { question: "What percentage of plant-fixed carbon typically enters the rhizosphere as root exudates?", options: ["5-10%", "20-40%", "50-70%", "80-90%"], answerIndex: 1 },
          { question: "Why do clay soils store more carbon than sandy soils?", options: ["Carbon bonds to mineral surfaces and is protected in aggregates", "Clay has more nutrients", "Sandy soils are too dry for plants", "Clay holds more water"], answerIndex: 0 }
        ] },
      ],
    },
    {
      title: "Carbon Credit Protocols",
      objectives: [
        "Remember — list the main carbon credit protocols for agriculture.",
        "Understand — explain how protocols set baselines, permanence, and additionality.",
        "Apply — compare protocols for a given practice and region.",
        "Evaluate — judge which protocol offers the best price-to-effort ratio.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Major Carbon Credit Standards\n1. Verra VCS (Verified Carbon Standard)\n   - Largest voluntary standard: 1.8 billion credits issued to date\n   - VM0042 methodology for improved agricultural land management\n   - 5-year verification cycles with annual monitoring\n   - Credits: VCUs (Voluntary Carbon Units)\n   - Price range: $10-30/credit (standard), $20-50 (with co-benefits)\n   - Requires CORSIA eligibility for aviation use\n\n2. Gold Standard\n   - Premium pricing: $20-50/credit (highest in voluntary market)\n   - Strongest co-benefit requirements (measurable SDG impacts)\n   - Land Use & Forestry methodologies available\n   - requires stakeholder consultation and benefit-sharing\n   - Best for farms with measurable biodiversity/water co-benefits\n\n3. American Carbon Registry (ACR)\n   - US-focused with Soil Enrichment Protocol (SEP)\n   - Quantifies nitrous oxide reduction + soil carbon increase\n   - Price: $15-25/credit\n   - Stackable with USDA EQIP and CSP cost-share programs\n   - Lower verification cost for small farms ($3,000-5,000)\n\n4. Climate Action Reserve (CAR)\n   - US and international protocols\n   - Livestock, forestry, and agriculture protocols\n   - Price: $15-30/credit\n   - Conservative quantification (lower yields, higher credibility)\n\n5. Indigo Ag Carbon Program\n   - Farmer-friendly digital platform with low barriers\n   - Premium credits: $20-40/credit\n   - 10-year enrollment contracts\n   - Handles measurement, verification, and marketplace\n   - Provides agronomic support for practice changes\n\nChoosing the Right Protocol:\n- Small farm / first-time: Indigo Ag (easiest entry, guided process)\n- US farm seeking stackable credits: ACR Soil Enrichment Protocol\n- Premium pricing with co-benefits: Gold Standard\n- Large-scale international: Verra VCS (largest buyer pool)\n- Livestock operations: CAR livestock methodology",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5ZsclML2zaQ",
          caption: "Carbon markets 101 — agricultural carbon credit contracts and data.",
          summary: "Carbon Markets 101 on agricultural carbon credit contracts and data. It explains how carbon credits work and what data a farm needs.",
        },
        {
          type: "paragraph",
          text: "Carbon Credit Pricing & Market Dynamics\nPricing Factors:\n- Vintage: Newer credits command 10-20% premium over older vintages\n- Permanence guarantee: 100-year permanence adds $5-15/credit\n- Co-benefits: Biodiversity + water + community = 20-50% premium\n- Additionality proof: Stronger additionality narrative = higher price\n- Methodology quality: VCS/Gold Standard credits price 20-40% above generic\n- Buyer type: Corporate ESG buyers pay more than compliance buyers\n\nMarket Price Ranges (2024):\n- Standard soil carbon: $10-20/credit\n- Verified with co-benefits: $25-40/credit\n- Gold Standard + permanence: $40-75/credit\n- Removal credits (biochar, enhanced weathering): $80-200/credit\n- Compliance market offset: $30-90/credit (varies by jurisdiction)\n\nMarketplaces & Trading Platforms:\n- CBL Markets (Xpansiv): Largest spot exchange, 150M+ credits traded\n- ACX (AirCarbon Exchange): Singapore-based, growing Asian demand\n- Toucan Protocol: Blockchain-based carbon credit bridge\n- KlimaDAO: Decentralized carbon credit marketplace\n- BeZero Carbon: Rating agency for credit quality\n- Direct bilateral: Highest margins, requires relationships\n\nBuyer Segments:\n1. Tech corporations: Microsoft, Google, Stripe (net-zero by 2030, pay premium)\n2. Airlines: CORSIA mandatory offsets ($15-25/credit, volume buyers)\n3. Consumer brands: Patagonia, Ben & Jerry's (co-benefit premium)\n4. Financial institutions: ESG portfolio requirements (growing fast)\n5. Governments: National climate commitments (large volumes, lower prices)\n\nPrice Trend Analysis:\n- Voluntary market average prices rose 60% from 2020-2024\n- Removal credits (carbon taken OUT of atmosphere) command 3-5× premium\n- Article 6 of Paris Agreement creating new compliance demand\n- Demand projected to exceed supply by 2027\n- Quality premiums widening: best credits 5× the price of lowest quality",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Verra - VM0042 Improved Agricultural Land Management v2.2",
              url: "https://verra.org/methodologies/vm0042-improved-agricultural-land-management-v2-2/",
              note: "The leading global methodology for quantifying soil-carbon credits.",
            },
            {
              label: "Climate Action Reserve - U.S. Soil Enrichment Protocol",
              url: "https://climateactionreserve.org/how/protocols/ncs/soil-enrichment/",
              note: "The U.S. protocol for quantifying, monitoring and verifying soil-carbon projects.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which carbon credit standard offers the highest prices due to strong co-benefit requirements?", options: ["Verra VCS", "Gold Standard", "Climate Action Reserve", "CDM"], answerIndex: 1 },
          { question: "What type of carbon credit commands the highest market prices in 2024?", options: ["Compliance market offsets", "Avoidance credits from reduced tillage", "Removal credits (carbon actively removed from atmosphere)", "Vintage credits from 2020"], answerIndex: 2 },
          { question: "Why do removal credits cost 3-5× more than avoidance credits?", options: ["They use newer technology", "They are more profitable for farmers", "They require more paperwork", "They physically remove CO2 from the atmosphere rather than preventing emissions"], answerIndex: 3 },
          { question: "Which platform is the largest spot exchange for voluntary carbon credits?", options: ["CBL Markets (Xpansiv)", "Gold Standard Registry", "Toucan Protocol", "KlimaDAO"], answerIndex: 0 }
        ] },
      ],
    },
    {
      title: "Measurement & Verification",
      objectives: [
        "Remember — describe the methods used to measure soil carbon.",
        "Understand — explain why sampling design decides credit accuracy.",
        "Apply — plan a sampling and verification schedule for a project.",
        "Analyze — interpret a verification report and spot red flags.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Measuring Soil Carbon — Methods & Protocols\nMethod 1: Direct Soil Sampling (Gold Standard)\n- Collect intact cores at 0-30cm and 30-100cm depths\n- Use soil probe or auger at consistent GPS-marked locations\n- Lab analysis: Dry combustion (Dumas method) for total organic carbon\n- Cost: $20-50 per sample (lab) + $5-10 per sample (field labor)\n- Accuracy: ±5-10% with proper sampling design\n- Minimum: 1 sample per 2-5 hectares with spatial replication\n\nMethod 2: Mid-Infrared (MIR) Spectroscopy\n- Measures soil reflectance across 2,500-25,000 nm wavelength range\n- Calibrated against lab-analyzed training set (R² = 0.85-0.95)\n- Cost: $3-8 per sample (10× cheaper than dry combustion)\n- Speed: 2,000+ samples per day (lab throughput)\n- Limitation: Requires site-specific calibration for new regions\n\nMethod 3: COMET-Farm (USDA Modeling Tool)\n- Free web tool combining CENTURY biogeochemical model + climate data\n- Inputs: soil type, climate, management history, current practices\n- Outputs: Estimated carbon change per practice scenario\n- Accuracy: ±20-30% (useful for planning, not verification)\n- Limitation: Model assumptions may not match local conditions\n\nMethod 4: Remote Sensing\n- Sentinel-2 satellite: 10m resolution, 5-day revisit\n- NDVI and EVI for above-ground biomass estimation\n- Emerging: SWIR bands for soil carbon proxies (top 5cm only)\n- Cost: Free satellite data + processing pipeline\n- Limitation: Cannot measure below-ground carbon directly\n\nMethod 5: Eddy Covariance Towers\n- Measures net ecosystem CO2 exchange continuously\n- Precision: ±10-20 g C/m²/year\n- Cost: $100,000-250,000 installation + $20,000/year maintenance\n- Best for: Research validation, large project calibration\n- Only 900+ towers exist globally ( sparse coverage)\n\nSampling Design Protocol:\n- Baseline: Sample BEFORE any practice change (critical for additionality)\n- Stratified random: Divide field into management zones\n- Minimum 30 samples per 100 hectares for statistical power\n- GPS-georeferenced: Return to exact locations for re-sampling\n- Record depth, date, GPS, vegetation cover, and soil description",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=1NeEJ5BiT5g",
          caption: "MRV explained — how to measure, report and verify carbon emissions.",
          summary: "An explainer on MRV: measure, report, and verify. It shows how carbon emissions and removals are measured and checked.",
        },
        {
          type: "paragraph",
          text: "Verification & Credit Issuance Process\nStep 1: Project Design Document (PDD)\n- Define project boundary (field-level GPS polygons)\n- Select carbon credit standard and methodology\n- Develop 20-year monitoring plan\n- Calculate expected sequestration with conservative default factors\n- Submit PDD to standard body for review\n- Timeline: 2-4 months\n\nStep 2: Baseline Establishment (Year 0)\n- Conduct stratified soil sampling across project area\n- Document current management practices with photo evidence\n- Establish counterfactual (what would happen without intervention)\n- Third-party validation review of baseline methodology\n- Cost: $5,000-15,000 for 100-hectare project\n\nStep 3: Monitoring (Annual)\n- Annual management practice documentation (tillage records, inputs, cover crop species/dates)\n- Soil sampling every 3-5 years at permanent monitoring points\n- Remote sensing cross-validation (satellite biomass estimates)\n- Maintain audit-ready records with date stamps\n- Annual monitoring cost: $2,000-5,000\n\nStep 4: Third-Party Verification (Every 5 Years)\n- Accredited Verification/Validation Body (VVB) conducts on-site audit\n- Reviews all monitoring data and methodology compliance\n- Recalculates carbon sequestration with updated parameters\n- Issues verification statement with quantified credit volume\n- Verification cost: $8,000-25,000 per project (depends on size)\n\nStep 5: Credit Issuance & Registry\n- Credits issued to project account on standard's registry\n- Each credit gets unique serial number (prevents double-counting)\n- Credits listed on marketplace or sold bilaterally\n- Buyer 'retires' credit in registry when using it\n- Registry fees: $0.20-0.50 per credit\n\nFull Timeline:\n- Project registration: 3-6 months\n- Baseline establishment: 6-12 months\n- First credit issuance: 2-3 years after registration\n- Ongoing: 5-year verification cycles\n- Typical project life: 20-40 years",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO - GSOC-MRV Protocol",
              url: "https://openknowledge.fao.org/handle/20.500.14283/cb0509en",
              note: "The global protocol for measuring, monitoring, reporting and verifying soil organic carbon.",
            },
            {
              label: "Smith 2019 - How to measure, report and verify soil carbon change",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6973036/",
              note: "Direct sampling vs modeled estimates - strengths and limits of each approach.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why must baseline soil sampling be completed BEFORE changing management practices?", options: ["It is cheaper to sample early", "It establishes the reference point for proving additionality", "Labs have shorter turnaround times in winter", "The standard requires it in Year 3"], answerIndex: 1 },
          { question: "Which measurement method costs 10× less than laboratory dry combustion while maintaining good accuracy?", options: ["COMET-Farm modeling", "Eddy covariance towers", "Mid-infrared (MIR) spectroscopy", "Satellite remote sensing"], answerIndex: 2 },
          { question: "What prevents the same carbon credit from being sold twice?", options: ["Buyers must check with the farmer", "The credit paper has a watermark", "Farmers keep their own records", "Each credit gets a unique serial number in a registry"], answerIndex: 3 },
          { question: "How often is third-party verification typically required for soil carbon projects?", options: ["Every 5 years", "Every 10 years", "Every year", "Every 3 years"], answerIndex: 0 }
        ] },
      ],
    },
    {
      title: "Carbon Farming Practices",
      objectives: [
        "Remember — list the practices that build soil carbon reliably.",
        "Understand — explain how practice choice interacts with climate and soils.",
        "Apply — select practices and estimate sequestration rates for a farm.",
        "Evaluate — judge which practices persist without constant subsidy.",
      ],
      content: [
        {
          type: "paragraph",
          text: "High-Impact Carbon Sequestration Practices\n\n1. Cover Cropping (Entry-Level)\n   - Sequestration: 0.3-0.5 t CO2e/ha/year\n   - Cost: $15-45/acre for seed + planting\n   - Multi-species mixes outperform monocultures (10-30% more carbon)\n   - Best species: Cereal rye (high biomass), crimson clover (N-fixation), daikon radish (deep roots)\n   - Stacking benefit: Reduces erosion, improves water infiltration 20-40%\n   - Carbon pathway: Root exudates + biomass incorporation\n\n2. No-Till / Reduced Tillage (Foundation Practice)\n   - Sequestration: 0.5-1.0 t CO2e/ha/year\n   - Fuel savings: 50-70% reduction in diesel use\n   - Preserves existing soil carbon (conventional till loses 0.5-1.0 t C/ha/yr)\n   - Weed management shift: Herbicide reliance increases initially\n   - Transition period: 3-5 years for soil structure recovery\n   - Carbon pathway: Reduced oxidation of protected aggregate carbon\n\n3. Compost Application (Accelerator)\n   - Sequestration: 0.5-1.5 t CO2e/ha/year\n   - Cost: $30-80/ton applied (varies by region and source)\n   - Application rate: 5-20 tons/acre/year\n   - Preferred C:N ratio: 25:1 to 30:1\n   - Micronutrient boost: Adds zinc, iron, manganese, boron\n   - Carbon pathway: Direct carbon addition + enhanced microbial activity\n\n4. Biochar Application (Long-Term Storage)\n   - Sequestration: 1-3 t CO2e/ha/year (carbon stable 100-1,000 years)\n   - Cost: $200-500/ton applied (declining with scale)\n   - Must be 'charged' (soaked in compost tea or urine) before application\n   - Application rate: 2-10 tons/acre (one-time, lasting decades)\n   - Improves water retention 15-25% in sandy soils\n   - Carbon pathway: Pyrolyzed biomass locked in aromatic carbon structure\n\n5. Agroforestry / Tree Integration (Highest Impact)\n   - Sequestration: 3-10 t CO2e/ha/year\n   - Timeline: 5-15 years to full sequestration potential\n   - Multiple revenue streams: timber, fruit, nuts, fodder\n   - Biodiversity multiplier: 50-100+ species supported\n   - Risk: Tree mortality (10-30% in establishment phase)\n   - Carbon pathway: Above-ground woody biomass + deep root carbon\n\n6. Improved Rotational Grazing (If Livestock Present)\n   - Sequestration: 1-3 t CO2e/ha/year\n   - Key principle: Short grazing periods, long recovery (30-90 days)\n   - mimics wild herd behavior (high density, short duration)\n   - Stocking rate: 2-5× higher than continuous grazing during paddock occupation\n   - Reduces methane intensity per unit of product 20-30%\n   - Carbon pathway: Root exudate stimulation from defoliation-recovery cycles",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=nfvtosTygvE",
          caption: "Seven ways to sequester carbon in regenerative agriculture.",
          summary: "A video about seven ways to sequester carbon in regenerative agriculture. It explains the practices and how they compare.",
        },
        {
          type: "paragraph",
          text: "Stacking Practices — The Multiplier Effect\n\nWhy Stacking Works:\n- Each practice targets a different carbon pathway\n- Synergies: Cover crops feed soil biology that stabilizes biochar carbon\n- Risk reduction: Multiple practices hedge against single-practice failure\n- Co-benefit compounding: Each practice adds biodiversity and water benefits\n\nWorked Example — 200-hectare Mixed Farm:\n\n| Practice              | t CO2e/ha/yr | Total (200 ha) | Cost/yr    | Revenue @ $30/credit |\n|----------------------|-------------|----------------|------------|---------------------|\n| Cover crops           | 0.4          | 80             | $8,000     | $2,400              |\n| No-till               | 0.7          | 140            | -$3,000    | $4,200 (savings!)    |\n| Compost (10 t/acre)   | 1.0          | 200            | $40,000    | $6,000              |\n| 10% agroforestry      | 5.0          | 100            | $15,000    | $3,000              |\n| Improved grazing (50%)| 2.0          | 100            | $5,000     | $3,000              |\n| TOTAL                 |              | 620 tons       | $65,000    | $18,600             |\n\nNet carbon revenue: $18,600/year + yield improvements ($20,000-40,000) + cost savings ($5,000-10,000)\nTotal farm benefit: $43,600-68,600/year\n\nPriority Implementation (Phased Approach):\nYear 1: Cover crops + no-till ($5,000 investment, immediate fuel savings)\nYear 2: Add compost application ($40,000, highest single-practice ROI)\nYear 3: Begin agroforestry planting ($15,000, 5-year payback on timber)\nYear 4: Implement rotational grazing if livestock present\nYear 5: Baseline verification and first credit issuance\n\nKey Principle:\nStart with lowest-cost, highest-certainty practices. Build toward highest-impact, longest-timeline practices. Never stop improving — the carbon market rewards ongoing sequestration.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NRCS - Climate-Smart Mitigation Activities",
              url: "https://www.nrcs.usda.gov/conservation-basics/climate/climate-smart-mitigation-activities",
              note: "The practice list that forms the backbone of most carbon-farming plans.",
            },
            {
              label: "USDA Climate Hub CA - Soil Health & Carbon Farming",
              url: "https://www.climatehubs.usda.gov/hubs/california/topic/soil-health-soil-amendments-and-carbon-farming",
              note: "Regional guidance on amendments and practices that build soil carbon.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which practice provides the longest-duration carbon storage?", options: ["No-till farming", "Biochar application (100-1,000 year stability)", "Compost application", "Cover cropping"], answerIndex: 1 },
          { question: "Why is a phased approach recommended when implementing carbon farming practices?", options: ["Soil biology cannot handle multiple changes at once", "Labs require phased testing", "Lowest-cost practices build cash flow to fund higher-impact later investments", "Government regulations mandate it"], answerIndex: 2 },
          { question: "In the worked example, which practice generates the most total carbon credits?", options: ["Agroforestry on 10% of land (100 tons)", "Improved grazing (100 tons)", "Cover crops (80 tons)", "Compost (200 tons)"], answerIndex: 3 },
          { question: "What is the key principle behind improved rotational grazing for carbon sequestration?", options: ["Short grazing periods with long recovery (30-90 days)", "Increase stocking rate year-round", "Move animals every day without rest periods", "Keep animals in one paddock permanently"], answerIndex: 0 }
        ] },
      ],
    },
    {
      title: "Building a Carbon Farming Business",
      objectives: [
        "Remember — describe how farmers sell carbon credits.",
        "Understand — explain the roles of aggregators, brokers, and direct buyers.",
        "Apply — build a simple carbon revenue model with costs included.",
        "Create — design a go-to-market plan for a farm’s credits.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Business Planning for Carbon Revenue\n\nRevenue Model Structure:\n- Primary: Carbon credit sales ($15-50/credit)\n- Secondary: Premium pricing for co-benefits (+20-50%)\n- Tertiary: Yield improvements from soil health (+5-15% over 5 years)\n- Quaternary: Cost savings from reduced inputs (-10-30% fertilizer, fuel)\n\nStartup Costs (100-hectare project):\n- Soil baseline sampling: $3,000-6,000\n- Practice implementation: $5,000-15,000 (cover crop seed, compost, trees)\n- Protocol registration: $5,000-15,000\n- Monitoring equipment: $2,000-8,000\n- Technical consultant: $5,000-10,000\n- Total Year 0 investment: $20,000-54,000\n\n5-Year Cash Flow Projection:\n- Year 0: -$37,000 (setup + baseline)\n- Year 1: -$15,000 (practice costs, no credits yet)\n- Year 2: -$8,000 (costs declining, yield improvements starting)\n- Year 3: +$12,000 (first credits issued: 400 credits × $30)\n- Year 4: +$25,000 (full practice stack, growing sequestration)\n- Year 5: +$38,000 (credits + yield + savings)\n- 5-year cumulative: +$15,000\n- 10-year NPV: $80,000-250,000 (depends on credit price and farm size)\n\nRisk Management:\n1. Climate variability: Drought years reduce sequestration 20-40%\n   - Mitigation: Practice stacking hedges against single-practice failure\n2. Credit price volatility: VCM prices swung ±30% in 2022-2024\n   - Mitigation: Lock in 5-10 year forward contracts at fixed prices\n3. Policy/regulatory changes: Carbon market rules evolve rapidly\n   - Mitigation: Work with established protocols (Verra, Gold Standard)\n4. Verification failure: Sampling shows less carbon than projected\n   - Mitigation: Conservative initial estimates, regular monitoring\n5. Permanence reversal: Drought, fire, or land-use change releases carbon\n   - Mitigation: Buffer pools (10-20% of credits held in reserve)\n\nFinancial Incentives Stack:\n- USDA EQIP: $20-50/acre for cover crops, compost, no-till\n- USDA CSP: Annual payments for ongoing conservation practices\n- NRCS RCPP: Regional partnership funding for large-scale projects\n- State programs: California, New York, Vermont soil carbon incentives\n- Carbon credits stack ON TOP of these (but no double-counting)",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Vc_wBYKXqKs",
          caption: "What is carbon farming and why is it important?",
          summary: "An explainer on what carbon farming is and why it matters. It covers the basic ideas behind farming for carbon.",
        },
        {
          type: "paragraph",
          text: "Marketing & Selling Carbon Credits\n\nSales Channel Comparison:\n\n1. Through Aggregators (Easiest Entry)\n   - Platforms: Indigo Ag, Nori, CIBO, CarbonSpace\n   - They handle verification, registry, and marketplace access\n   - Platform takes 20-40% commission\n   - Best for: First-time sellers, farms <200 hectares\n   - Typical net to farmer: $12-25/credit\n\n2. Direct to Corporate Buyers (Highest Margin)\n   - Target: Companies with public Science Based Targets (SBTi)\n   - Approach: Sustainability department or Chief Climate Officer\n   - Offer: Premium verified credits + co-benefit storytelling\n   - Margin: 100% of credit price (no middleman)\n   - Requirement: Must have robust verification and registry\n   - Best for: Large projects (>500 ha) with strong narrative\n\n3. Through Carbon Brokers (Balanced Approach)\n   - Specialists: South Pole, Climate Partner, EcoAct\n   - Commission: 5-15% of credit value\n   - Access to corporate buyer networks\n   - Handle contract negotiation and delivery\n   - Best for: Mid-scale projects (200-1,000 ha)\n\nBuyer Outreach Strategy:\n- Target list: Fortune 500 companies with net-zero commitments\n- Approach: Lead with co-benefits (biodiversity, water quality, community)\n- Offer site visits and storytelling (farm-to-offset narrative)\n- Provide annual impact reports with photos, data, and testimonials\n- Package: Carbon removal + biodiversity credits + water quality credits\n\nPremium Value Building:\n- Document biodiversity with species surveys (+10-20% premium)\n- Quantify water quality improvements (+5-15% premium)\n- Photograph annual progress (before/after transformation)\n- Publish annual impact report (PDF + web page)\n- Build direct farmer-buyer relationship (farm visits, storytelling)\n- Apply for additional certifications: Regenerative Organic, Carbon Neutral\n\nPricing Strategy:\n- Floor price: Never sell below $15/credit (covers monitoring costs)\n- Target: $25-40/credit for standard verified credits\n- Premium: $40-75/credit for Gold Standard + co-benefits\n- Avoid: Selling all credits at spot market (volatile, low margin)\n- Preferred: 60% forward contracts + 40% spot market",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Iowa State AgDM A1-76 - How to Grow & Sell Carbon Credits in U.S. Agriculture",
              url: "https://www.extension.iastate.edu/agdm/crops/html/a1-76.html",
              note: "Side-by-side comparison of 18 private carbon programs - who pays, for what, how much.",
            },
            {
              label: "UNL - Ag Carbon Credit Contract Checklist",
              url: "https://cap.unl.edu/news/ag-carbon-credit-contract-checklist/",
              note: "The contract terms to check before signing: additionality, permanence and payment triggers.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the typical commission taken by carbon credit aggregator platforms?", options: ["80-90%", "50-75%", "20-40%", "1-5%"], answerIndex: 2 },
          { question: "Why should carbon farmers avoid selling 100% of credits on the spot market?", options: ["Spot market has too many buyers", "Spot market prices are volatile and margins are low", "Spot market requires different verification", "Spot market credits expire faster"], answerIndex: 1 },
          { question: "Which USDA cost-share program provides annual payments for ongoing conservation practices?", options: ["PLC (Price Loss Coverage)", "EQIP (one-time cost-share)", "CSP (Conservation Stewardship Program)", "ARC (Agriculture Risk Coverage)"], answerIndex: 2 },
          { question: "What percentage of credits do most projects hold in a buffer pool for permanence risk?", options: ["1-5%", "10-20%", "40-50%", "70-80%"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Future of Carbon Markets",
      objectives: [
        "Remember — name the trends shaping carbon markets.",
        "Understand — explain how digital measurement and compliance markets change prices.",
        "Apply — assess which trends affect a farm’s carbon strategy.",
        "Evaluate — judge the long-term credibility of soil carbon credits.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Market Evolution Timeline\n\nShort-term (2024-2027):\n- VCM prices rising to $30-50/credit for soil carbon\n- Corporate demand accelerating (400+ net-zero commitments)\n- Digital MRV reducing verification costs 50-70%\n- More farmers entering through aggregator platforms\n- Methodology standardization improving buyer confidence\n- EU Carbon Border Adjustment Mechanism (CBAM) creating new demand\n\nMedium-term (2027-2030):\n- Prices reaching $50-100/credit for high-quality removal credits\n- Mandatory climate risk disclosure (SEC, EU CSRD) driving corporate demand\n- Article 6 of Paris Agreement enabling international credit trading\n- Blockchain verification creating transparent, real-time registries\n- AI-powered monitoring replacing periodic soil sampling\n- Insetting (credits within a company's own supply chain) growing fast\n\nLong-term (2030+):\n- Potential prices of $100-200/credit for permanent removal\n- Carbon farming as standard farm revenue stream (10-20% of income)\n- Integration with agricultural lending (carbon-rich soil = better loan terms)\n- Real-time verification using IoT sensors + satellite data\n- Climate-positive farming: net carbon REMOVAL exceeding emissions\n- Sovereign carbon markets: countries trading agricultural carbon nationally\n\nPolicy Catalysts:\n- EU ETS expansion to agriculture (under discussion for 2027+)\n- US Inflation Reduction Act: $19.5B for climate-smart agriculture\n- UN Food Systems Summit: Carbon farming as pillar of food system reform\n- National carbon pricing: 73 jurisdictions with carbon pricing (2024)\n- Voluntary to compliance bridge: VCM credits accepted in compliance markets",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xkIOuYDrgEM",
          caption: "The future of carbon markets for regeneration.",
          summary: "A Food Tank panel at SXSW on the future of carbon markets for regeneration. It discusses where carbon markets are heading.",
        },
        {
          type: "paragraph",
          text: "Technology Innovations Transforming Carbon Farming\n\n1. Digital MRV (Measurement, Reporting, Verification)\n   - Satellite Sentinel-2 + Landsat: Free 10-30m resolution imagery\n   - Machine learning models predict SOC from spectral data (R² = 0.80-0.90)\n   - Continuous monitoring replaces 5-year sampling cycles\n   - Cost reduction: $50/sample → $2-5/sample (90% savings)\n   - Companies: Regrow Ag, Perennial, Cloud Agronomics\n\n2. Blockchain Carbon Registry\n   - Immutable record of every credit from issuance to retirement\n   - Smart contracts auto-release payments upon verification\n   - Interoperable registries prevent cross-standard double-counting\n   - Tokenized credits enable fractional ownership and new buyers\n   - Example: Toucan Protocol bridged 20M+ credits on-chain in 2021\n\n3. Enhanced Weathering\n   - Crushed basalt rock absorbs CO2 through natural chemical weathering\n   - Applied to agricultural fields: 2-4 t CO2/ha/year\n   - Co-benefits: Increased soil pH, phosphorus availability, trace minerals\n   - Measurement: Alkalinity export from soil solution\n   - Companies: Lithos Carbon, UNDO, Eion\n   - Premium credits: $80-200/ton (removal + mineral enhancement)\n\n4. Direct Air Capture + Soil Storage (DACS + S)\n   - Technology captures CO2 directly from ambient air\n   - Captured carbon mineralized and applied to soil as biochar or lime\n   - Credit prices: $300-600/ton (highest in carbon market)\n   - Currently expensive, costs declining 10-15% per year\n   - Pilot projects: Climeworks (Iceland), Carbon Engineering (Canada)\n\n5. Methane & Nitrous Oxide Reduction Credits\n   - Rice paddy methane: Alternate wetting/drying reduces CH4 30-50%\n   - Livestock enteric: Feed additives (3-NOP) reduce CH4 20-30%\n   - Manure management: Anaerobic digesters capture CH4 for energy\n   - Nitrous oxide: Precision nitrogen application reduces N2O 20-40%\n   - Growing market: Different protocols but complementary to soil carbon\n\n6. AI-Powered Predictive Carbon Modeling\n   - Machine learning predicts sequestration rates 5-20 years ahead\n   - Integrates: soil data, climate projections, management scenarios\n   - Enables forward carbon sales with higher confidence\n   - Reduces under-delivery risk (currently 15-25% of projects)\n\nThe Convergence Vision:\n- Every farm has a real-time carbon dashboard\n- Carbon credits flow automatically from verified sequestration\n- Agricultural lending rates tied to soil carbon levels\n- Insurance premiums reduced for carbon-rich farms\n- Food brands pay premium for 'carbon-positive' ingredients\n- Global agricultural soil carbon restored to pre-industrial levels by 2060",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "GAO-25-107128 - Voluntary Carbon Markets",
              url: "https://www.gao.gov/products/gao-25-107128",
              note: "Federal assessment of market integrity challenges and the government's limited current role.",
            },
            {
              label: "CRS - Voluntary Carbon Credit Markets and the Commodity Exchange Act",
              url: "https://www.congress.gov/crs-product/R48095",
              note: "Market structure and the regulatory questions shaping agriculture's role in future carbon markets.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the projected carbon credit price range for high-quality removal credits by 2030?", options: ["$200-500/credit", "$1,000+/credit", "$5-10/credit", "$50-100/credit"], answerIndex: 3 },
          { question: "How does enhanced weathering sequester carbon in agricultural soils?", options: ["Crushed basalt rock absorbs CO2 through natural chemical weathering", "Microbes convert methane to CO2", "Rocks release oxygen that binds with carbon", "Plants absorb more CO2"], answerIndex: 0 },
          { question: "What makes blockchain verification valuable for carbon credit markets?", options: ["It makes credits cheaper to produce", "It creates immutable records preventing double-counting and fraud", "It eliminates the need for soil sampling", "It automatically sequesters carbon in soil"], answerIndex: 1 },
          { question: "Which technology currently offers the most cost-effective continuous soil carbon monitoring?", options: ["Eddy covariance towers ($100K+)", "Laboratory dry combustion ($50/sample)", "Satellite remote sensing + ML ($2-5/sample)", "Manual soil probing ($100/sample)"], answerIndex: 2 }
        ] },
      ],
    },
  ],
};
