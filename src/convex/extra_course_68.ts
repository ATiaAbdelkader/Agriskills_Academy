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

export const extraCourse68: ExtraCourse = {
  title: "Regenerative Agriculture & Carbon Farming",
  description: "Learn regenerative farming practices that restore soil health, sequester carbon, and build resilient ecosystems while maintaining profitable operations.",
  category: "Sustainable Farming",
  priceCents: 0,
  durationMinutes: 1800,
  instructor: "Dr. Sarah Mitchell",
  instructorTitle: "Regenerative Agriculture Researcher",
  order: 68,
  modules: [
    {
      title: "Principles of Regenerative Agriculture",
      content: [
        { type: "paragraph", text: "Regenerative agriculture goes beyond sustainability — it actively restores and improves the land. The goal is to leave the soil, water, and ecosystem in better condition than you found them, creating a net positive impact." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Five Core Principles: (1) Minimize soil disturbance (reduce tillage), (2) Keep soil covered (mulch, cover crops), (3) Maximize crop diversity (rotations, polycultures), (4) Maintain living roots year-round, (5) Integrate livestock where possible." },
        { type: "paragraph", text: "Why It Matters: Conventional farming has degraded 33% of global topsoil. Regenerative practices can rebuild soil organic matter at 0.4-1.2% per year. Healthy soil stores 5x more carbon than the atmosphere and holds 20x more water than degraded soil." },
        { type: "paragraph", text: "Carbon Farming: Agriculture can shift from being a carbon source (10-12% of global emissions) to a carbon sink. Regenerative practices sequester 0.5-3 tonnes of CO2 per hectare per year. Carbon credit markets now pay farmers $15-30/tonne for verified sequestration." },
        { type: "video", caption: "Watch: Regenerative Agriculture in Action — How farms are rebuilding soil and profitability.", url: "https://www.youtube.com/watch?v=qBZG3leMZMY" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many core principles does regenerative agriculture have?", options: ["3", "5", "7", "10"], answerIndex: 1 },
          { question: "How much CO2 can regenerative practices sequester per hectare per year?", options: ["0.05-0.3 tonnes", "0.5-3 tonnes", "10-20 tonnes", "50-100 tonnes"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Cover Crops & Soil Health",
      content: [
        { type: "paragraph", text: "Cover crops are planted between cash crop cycles to protect and improve soil. They prevent erosion, suppress weeds, fix nitrogen, add organic matter, and support beneficial soil organisms. A living root feeds the soil food web year-round." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Cover Crop Categories: Legumes (clover, vetch, peas) fix 50-200 lbs nitrogen/acre. Grasses (rye, oats, sorghum-sudangrass) add massive organic matter. Brassicas (radish, mustard) break compaction with deep taproots. Mixes combine benefits." },
        { type: "paragraph", text: "Cash Crop Integration: Cover crops are terminated before planting cash crops. Methods include roller-crimping (terminates and creates mulch), herbicide application, winterkill (select species that die in frost), or grazing by livestock." },
        { type: "paragraph", text: "Soil Biology: One teaspoon of healthy soil contains 1 billion bacteria, 200 million protozoa, and kilometers of fungal hyphae. These organisms cycle nutrients, build soil structure, suppress disease, and sequester carbon. Feed them with diverse root exudates." },
        { type: "note", tone: "info", text: "Start with a simple cereal rye cover crop — it's the most reliable, cheapest, and easiest to manage. Add complexity (legumes, brassicas) as you gain experience." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many bacteria are in one teaspoon of healthy soil?", options: ["1 million", "1 billion", "1 trillion", "10 billion"], answerIndex: 1 },
          { question: "What do legume cover crops fix into the soil?", options: ["Carbon only", "Phosphorus", "Nitrogen (50-200 lbs/acre)", "Nothing"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "No-Till Farming & Carbon Sequestration",
      content: [
        { type: "paragraph", text: "No-till farming eliminates soil disturbance from plowing. Seeds are planted directly into undisturbed soil with residue cover. This preserves soil structure, fungal networks, and protects the carbon stored in soil aggregates." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Benefits: Reduces fuel costs 50-80%, eliminates 1-3 tonnes CO2/ha/year from tillage emissions, increases water infiltration 50-100%, builds soil organic matter 0.1-0.4%/year, and preserves earthworm populations that naturally aerate soil." },
        { type: "paragraph", text: "Transition Challenges: The first 2-3 years may see yield dips as soil biology adjusts. Weed management requires different strategies (cover crop mulch, targeted herbicide, or flame weeding). Equipment investment in no-till planters is needed." },
        { type: "paragraph", text: "Carbon Credits: Voluntary carbon markets (Verra, Gold Standard) pay $15-30/tonne CO2 for verified soil carbon sequestration. Measurement requires soil sampling at baseline and periodically, adding $5-10/ha in monitoring costs." },
        { type: "video", caption: "Watch: No-Till Transition — A 3-year timeline of soil health improvement.", url: "https://www.youtube.com/watch?v=qBZG3leMZMY" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How long does the no-till transition period typically last?", options: ["6 months", "2-3 years", "5-10 years", "Immediate results"], answerIndex: 1 },
          { question: "How much CO2/ha/year does no-till eliminate from tillage emissions?", options: ["0.1-0.5 tonnes", "1-3 tonnes", "10-20 tonnes", "50 tonnes"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Integrating Livestock & Economic Viability",
      content: [
        { type: "paragraph", text: "Managed grazing mimics wild herbivore patterns — short, intense grazing followed by long recovery periods. This stimulates grass growth, distributes manure evenly, breaks pest cycles, and can increase pasture productivity 2-3x." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Adaptive Multi-Paddock (AMP) Grazing: Move livestock frequently (daily or every few days) through small paddocks. Animal impact (hooves, manure) stimulates biological activity. Recovery periods allow full regrowth. Mimics natural prairie ecosystems." },
        { type: "paragraph", text: "Stacking Enterprises: Combine crops, cover crops, and livestock for multiple revenue streams from the same land. Cattle graze cover crops (free feed + field prep), chickens follow for pest control and eggs, then cash crops are planted into the mulch." },
        { type: "paragraph", text: "Economic Analysis: Regenerative farms typically see 30-50% reduction in input costs (fertilizer, fuel, pesticides) within 3-5 years. Revenue diversification through carbon credits, premium branding, and multiple enterprises builds financial resilience." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can regenerative farms reduce input costs?", options: ["5-10%", "15-20%", "30-50%", "No reduction"], answerIndex: 2 },
          { question: "What is AMP Grazing?", options: ["Feeding animals in a barn", "Moving livestock frequently through small paddocks", "Grazing on open range", "Indoor animal farming"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Measuring Soil Carbon & MRV",
      content: [
        { type: "paragraph", text: "You cannot sell what you cannot measure. Soil organic carbon (SOC) is quantified by sampling at fixed depths (usually 0-30 cm), lab analysis by dry combustion, and bulk density correction to express results as tonnes of CO2-equivalent per hectare. Sampling design matters: stratify fields by zone and composite cores properly." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Carbon programs require MRV — Measurement, Reporting, and Verification. Third-party verifiers audit your sampling protocol, practice-change evidence (planting records, tillage logs), and modeled sequestration rates. Typical verified rates run 0.3-1.0 tCO2e/ha/year for regenerative cropland." },
        { type: "paragraph", text: "Emerging tools lower the cost barrier: remote sensing models estimate SOC from satellite reflectance, and spectral scanners estimate carbon on-the-go — but soil cores remain the ground truth that markets demand. Keep an unbroken chain-of-custody from field to lab." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does MRV stand for in carbon farming?", options: ["Maximum Return Value", "Measurement, Reporting, and Verification", "Minimum Required Volume", "Multi-Region Validation"], answerIndex: 1 },
          { question: "What remains the ground-truth method for measuring soil carbon?", options: ["Satellite imagery alone", "Physical soil core sampling with lab analysis", "Drone photos", "Farmer estimates"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Carbon Markets & Transition Economics",
      content: [
        { type: "paragraph", text: "Two market types exist: compliance markets (regulated caps, mostly forestry today) and voluntary carbon markets where farmers sell credits to corporations offsetting emissions. Voluntary agricultural credits currently price between $10-50/tCO2e depending on program rigor, co-benefits, and buyer demand." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Read contract terms carefully: many programs take 20-40% fees, demand 10-25 year commitments, or claim reversal liability if tilled ground releases stored carbon. Aggregator platforms bundle small farms to reach transaction scale. Permanence buffers and additionality rules shape what qualifies." },
        { type: "paragraph", text: "The honest economics: carbon payments alone rarely drive transition — $15-75/ha/year is helpful but modest. The bigger wins stack together: reduced input costs from less tillage and synthetic fertilizer, premium prices for regeneratively-labeled products, drought resilience, and yield stability in bad years." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What should farmers scrutinize hardest in a carbon contract?", options: ["Logo colors", "Fees, commitment length, and reversal liability", "Number of pages", "Office location"], answerIndex: 1 },
          { question: "What typically provides the biggest financial gain in regenerative transition?", options: ["Carbon credits alone", "Stacked savings: inputs, premiums, resilience", "Government penalties avoided", "Selling equipment"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
