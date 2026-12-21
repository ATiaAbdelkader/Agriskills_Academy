/**
 * Batch Competency Definitions for ALL Courses (2-9, 10-41, 57-66, 68-79)
 * 
 * Each course has 5-8 specific, measurable competencies.
 * These are merged with the existing competencies in course-competencies.ts
 */

import type { Competency, CompetencyLevel, AssessmentMethod } from "./competencies";

type CompetencyDef = {
  title: string;
  description: string;
  category: "knowledge" | "skill" | "attitude" | "practical";
  methods: AssessmentMethod[];
  targetLevel: CompetencyLevel;
};

const _counter = 0;
function cid(courseSlug: string, index: number): string {
  return `${courseSlug}-c${index}`;
}

export const batchCourseCompetencies: Record<string, CompetencyDef[]> = {

  // ═══════════════════════════════════════════════════════════════
  // COURSES 2-9: Core Academy Courses
  // ═══════════════════════════════════════════════════════════════

  "field-records-data-logging-with-your-products": [
    { title: "Set up data logging systems", description: "Can configure and use field record-keeping tools to track farm operations", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Log daily field observations", description: "Can systematically record planting dates, treatments, weather, and crop conditions", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Analyze trend data", description: "Can read trend views and identify patterns in field data over time", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Export and share farm records", description: "Can export data in various formats and share with advisors or buyers", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Link products to field records", description: "Can associate specific products, inputs, and treatments with field records", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "reading-product-field-guides": [
    { title: "Read safety sections first", description: "Always checks safety and PPE requirements before using any product", category: "attitude", methods: ["self_assessment"], targetLevel: 4 },
    { title: "Navigate product labels", description: "Can find and interpret active ingredients, rates, restrictions, and PHI on product labels", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Apply the scan-read-review loop", description: "Can systematically scan, read, and review field guides for relevant information", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Cross-reference multiple sources", description: "Can compare information from product labels, extension guides, and agronomist recommendations", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Build a personal reference library", description: "Can organize and maintain a collection of frequently used guides and references", category: "skill", methods: ["portfolio"], targetLevel: 2 },
  ],







  // ═══════════════════════════════════════════════════════════════
  // COURSES 10-22: Core Agricultural Skills
  // ═══════════════════════════════════════════════════════════════

  "sprayer-calibration-safe-application": [
    { title: "Calibrate a sprayer", description: "Can perform water-only calibration to determine actual application rate", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Select appropriate nozzles", description: "Can choose nozzle type and size based on crop, product, and conditions", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Calculate application rates", description: "Can compute correct product rates based on ground speed, pressure, and nozzle output", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Practice safe mixing and handling", description: "Can use proper PPE, mixing procedures, and safety protocols", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 5 },
    { title: "Minimize spray drift", description: "Can adjust settings and timing to reduce off-target spray movement", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Keep application records", description: "Can maintain accurate spray logs with rates, weather, and target", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 4 },
  ],

  "greenhouse-protected-cropping": [
    { title: "Design greenhouse layouts", description: "Can plan bench placement, walkways, and growing zones for efficient production", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
    { title: "Manage greenhouse climate", description: "Can control temperature, humidity, and ventilation for optimal crop growth", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Set up fertigation systems", description: "Can install and program drip irrigation with nutrient injection", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Manage light and season planning", description: "Can use supplemental lighting and plan planting schedules for year-round production", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Control greenhouse pests", description: "Can implement IPM strategies specific to protected environments", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Maintain greenhouse structures", description: "Can perform routine maintenance on glazing, heating, and irrigation systems", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "compost-cover-crops-building-soil-biology": [
    { title: "Build effective compost systems", description: "Can construct and manage hot and cold composting systems with proper C:N ratios", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Select and plant cover crops", description: "Can choose appropriate species based on season, soil needs, and cash crop rotation", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage the rotation effect", description: "Can design multi-year rotations that build soil biology and break pest cycles", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
    { title: "Measure soil biology progress", description: "Can use simple tests (slake test, earthworm counts, soil respiration) to assess biology", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Apply compost to fields", description: "Can determine rates, timing, and application methods for different crops", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Terminate cover crops", description: "Can use roller-crimping, mowing, or incorporation to terminate cover crops at optimal timing", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "agribusiness-fundamentals": [
    { title: "Analyze agricultural value chains", description: "Can map the journey of a product from farm to consumer and identify value-addition points", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 4 },
    { title: "Create enterprise budgets", description: "Can develop cost-of-production budgets for specific crops or enterprises", category: "practical", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Understand market dynamics", description: "Can explain supply/demand, price formation, and market forces in agriculture", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Assess farm business risks", description: "Can identify production, market, financial, and institutional risks", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Access finance and partnerships", description: "Can prepare loan applications, pitch to investors, and structure partnerships", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
    { title: "Manage cash flow", description: "Can create and monitor cash flow projections for seasonal agricultural businesses", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
  ],

  "business-model-canvas-in-agriculture": [
    { title: "Complete a Business Model Canvas", description: "Can fill all 9 blocks of the BMC for an agricultural enterprise", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 4 },
    { title: "Define customer segments", description: "Can identify and profile distinct customer groups for farm products", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Design value propositions", description: "Can articulate unique value that differentiates farm products in the market", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
    { title: "Map revenue streams", description: "Can identify all potential income sources and estimate revenue potential", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Identify key partners", description: "Can map strategic partnerships needed for farm business success", category: "knowledge", methods: ["portfolio"], targetLevel: 2 },
    { title: "Validate business assumptions", description: "Can test business model hypotheses through customer interviews and market research", category: "skill", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
  ],

  "managing-an-agriculture-project": [
    { title: "Define project scope", description: "Can write clear project objectives, deliverables, and success criteria", category: "practical", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Create project plans", description: "Can develop timelines, work breakdown structures, and resource plans", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage project budgets", description: "Can estimate costs, track spending, and manage project finances", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Monitor and control progress", description: "Can track milestones, identify deviations, and take corrective action", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage stakeholders", description: "Can identify, communicate with, and manage expectations of project stakeholders", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 2 },
    { title: "Close and evaluate projects", description: "Can conduct post-project reviews and capture lessons learned", category: "skill", methods: ["portfolio", "self_assessment"], targetLevel: 2 },
  ],

  "garden-design-layout": [
    { title: "Assess site conditions", description: "Can evaluate sunlight, soil, water access, and microclimates for garden planning", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Create garden plans", description: "Can design scale drawings with bed placement, pathways, and water systems", category: "practical", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Apply companion planting principles", description: "Can select plant combinations that benefit each other and deter pests", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Design for succession planting", description: "Can plan planting sequences for continuous harvest throughout the season", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
    { title: "Build garden infrastructure", description: "Can construct raised beds, trellises, irrigation, and composting systems", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Create aesthetically pleasing designs", description: "Can apply color, texture, and form principles for attractive garden layouts", category: "attitude", methods: ["portfolio", "peer_review"], targetLevel: 2 },
  ],

  "plant-propagation-nursery-management": [
    { title: "Propagate plants from seed", description: "Can select, treat, sow, and care for seeds through germination and early growth", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Perform vegetative propagation", description: "Can take cuttings, layer, divide, and graft plants successfully", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage nursery operations", description: "Can set up and maintain nursery beds, potting areas, and growing environments", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Handle and transplant seedlings", description: "Can harden off, transplant, and establish young plants in the field", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage nursery pests and diseases", description: "Can prevent and treat common nursery problems including damping-off", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Keep nursery records", description: "Can track varieties, batches, germination rates, and sales", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
  ],






  "crop-science-variety-selection": [
    { title: "Understand crop physiology", description: "Can explain photosynthesis, growth stages, and environmental requirements for major crops", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Select appropriate varieties", description: "Can choose crop varieties based on climate, soil, market, and disease pressure", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Interpret seed catalogs", description: "Can read trial data, maturity ratings, and disease resistance codes", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Plan crop rotations", description: "Can design rotations that optimize nutrient cycling and break pest cycles", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 4 },
    { title: "Evaluate variety performance", description: "Can conduct on-farm variety trials and compare results", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Understand seed treatment", description: "Can explain and apply seed treatments for protection and inoculation", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
  ],

  "plant-disease-identification-management": [
    { title: "Identify common diseases", description: "Can visually recognize major fungal, bacterial, and viral diseases in crops", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Collect diagnostic samples", description: "Can properly collect, label, and submit samples for laboratory analysis", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Apply disease management strategies", description: "Can implement cultural, biological, and chemical controls for crop diseases", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Use disease forecasting models", description: "Can interpret disease risk models and time interventions accordingly", category: "skill", methods: ["simulation", "demonstration"], targetLevel: 3 },
    { title: "Select resistant varieties", description: "Can match disease-resistant varieties to local pathogen pressure", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Manage seed-borne diseases", description: "Can implement seed treatment and sanitation to prevent disease spread", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "organic-agriculture-practices": [
    { title: "Apply organic principles", description: "Can explain and implement the core principles of organic farming", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 4 },
    { title: "Build soil fertility naturally", description: "Can use compost, cover crops, green manures, and biological amendments", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage pests organically", description: "Can implement biological control, companion planting, and approved organic sprays", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Plan organic crop rotations", description: "Can design rotations that maintain soil fertility and manage pests without chemicals", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 4 },
    { title: "Navigate organic certification", description: "Can explain transition periods, documentation, and compliance requirements", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Document organic practices", description: "Can maintain the records required for organic certification audits", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
  ],

  "smart-farming-data-driven-agriculture": [
    { title: "Collect and analyze farm data", description: "Can use sensors, apps, and tools to gather and interpret farm data", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Use precision agriculture tools", description: "Can operate GPS, variable rate, and mapping technologies", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Interpret data dashboards", description: "Can read and act on information from farm management platforms", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Make data-driven decisions", description: "Can use farm data to optimize planting, inputs, and harvest timing", category: "skill", methods: ["simulation", "fieldwork"], targetLevel: 3 },
    { title: "Manage IoT devices", description: "Can set up and maintain soil sensors, weather stations, and connected devices", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Protect farm data", description: "Understands data ownership, privacy, and cybersecurity for farm data", category: "knowledge", methods: ["quiz", "self_assessment"], targetLevel: 2 },
  ],

  "seed-science-nursery-technology": [
    { title: "Understand seed biology", description: "Can explain germination, dormancy, and seed vigor factors", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Test seed viability", description: "Can perform germination tests and interpret results", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Treat and store seeds", description: "Can apply seed treatments and store seeds under proper conditions", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage nursery production", description: "Can run a nursery operation from seeding through transplanting", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Select quality seed sources", description: "Can evaluate seed suppliers, certifications, and quality guarantees", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Apply seed technology", description: "Can use priming, pelleting, and coating to improve seed performance", category: "skill", methods: ["demonstration"], targetLevel: 2 },
  ],

  "sustainable-pest-management": [
    { title: "Implement IPM programs", description: "Can design and execute integrated pest management strategies", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Use biological control", description: "Can select, release, and manage beneficial insects and microbials", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Apply cultural controls", description: "Can use crop rotation, resistant varieties, and habitat management to reduce pests", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Monitor pest populations", description: "Can conduct systematic scouting and use thresholds for decision-making", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Use pheromone traps", description: "Can deploy and interpret pheromone traps for monitoring and control", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Apply organic pest controls", description: "Can select and apply neem, BT, pyrethrin, and other organic-approved pesticides", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "agricultural-biotechnology-gmos": [
    { title: "Explain genetic modification", description: "Can describe how GMOs are created and how they differ from conventional breeding", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Evaluate GMO crop traits", description: "Can assess Bt, herbicide tolerance, and other GM traits for farming decisions", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Understand biosafety regulations", description: "Can explain regulatory frameworks for GM crops in different regions", category: "knowledge", methods: ["quiz"], targetLevel: 2 },
    { title: "Manage gene flow risks", description: "Can implement isolation distances and buffer zones to prevent cross-contamination", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Use molecular markers", description: "Can explain how marker-assisted selection accelerates crop improvement", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 2 },
    { title: "Discuss GMO debates", description: "Can present balanced arguments on GMO benefits, risks, and societal concerns", category: "attitude", methods: ["peer_review", "self_assessment"], targetLevel: 3 },
  ],

  "iot-soil-sensing-smart-data-collection": [
    { title: "Deploy soil sensors", description: "Can install and calibrate moisture, temperature, pH, and EC sensors", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Set up data loggers", description: "Can configure IoT devices to collect and transmit sensor data", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Build sensor networks", description: "Can design and deploy LoRa/WiFi sensor networks for farm-wide monitoring", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Analyze sensor data", description: "Can interpret soil data trends and make management decisions", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Maintain IoT equipment", description: "Can troubleshoot sensors, replace batteries, and ensure data quality", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Integrate data platforms", description: "Can connect sensor data to farm management dashboards", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
  ],

  "ai-crop-recommendation-systems": [
    { title: "Understand recommendation algorithms", description: "Can explain how AI recommends crops based on soil, climate, and market data", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Input farm data for recommendations", description: "Can provide accurate soil tests, location, and constraints to AI systems", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Evaluate AI recommendations", description: "Can critically assess AI suggestions against local knowledge and experience", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Use crop suitability maps", description: "Can interpret GIS-based crop suitability analyses", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Compare AI vs traditional methods", description: "Can evaluate when AI recommendations add value vs traditional extension advice", category: "attitude", methods: ["self_assessment", "peer_review"], targetLevel: 3 },
  ],

  "plant-disease-detection-with-deep-learning": [
    { title: "Capture disease images", description: "Can photograph plant symptoms with proper framing, lighting, and detail", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Use AI disease detection tools", description: "Can operate mobile apps or web tools to identify plant diseases from images", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Validate AI diagnoses", description: "Can cross-reference AI disease identification with field symptoms and expert opinion", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Understand model limitations", description: "Can explain when AI disease detection may be inaccurate or unreliable", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Contribute training data", description: "Can label and submit images to improve disease detection models", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 2 },
  ],

  "smart-agriculture-system-architecture": [
    { title: "Design smart farm systems", description: "Can architect end-to-end IoT systems with sensors, gateways, and dashboards", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
    { title: "Select communication protocols", description: "Can choose between LoRa, WiFi, BLE, and cellular based on farm requirements", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Set up edge computing", description: "Can deploy local processing for real-time decisions without cloud connectivity", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Design data pipelines", description: "Can plan how data flows from sensors to storage to decision support", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 2 },
    { title: "Ensure system reliability", description: "Can implement redundancy, failover, and maintenance plans for farm tech systems", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 2 },
  ],

  "machine-learning-pipeline-for-agriculture": [
    { title: "Collect agricultural datasets", description: "Can gather, clean, and prepare data for ML model training", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Train basic ML models", description: "Can use pre-built frameworks to train classification and regression models", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Evaluate model performance", description: "Can interpret accuracy, precision, recall, and F1 scores for agricultural models", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Deploy models to production", description: "Can export trained models and integrate them into farm decision tools", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Monitor model drift", description: "Can identify when models degrade and need retraining with new data", category: "knowledge", methods: ["quiz", "self_assessment"], targetLevel: 2 },
  ],

  "ai-prompt-writing-for-agriculture": [
    { title: "Write effective AI prompts", description: "Can craft clear, specific prompts that get useful agricultural advice from AI", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Provide context in prompts", description: "Can include crop type, region, conditions, and constraints for better AI responses", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Iterate and refine responses", description: "Can follow up on AI answers to get more specific, actionable recommendations", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Verify AI outputs", description: "Can cross-check AI recommendations against local extension and experienced farmers", category: "attitude", methods: ["self_assessment", "peer_review"], targetLevel: 4 },
    { title: "Use AI for different farm tasks", description: "Can apply AI prompts for soil analysis, pest diagnosis, market planning, and record keeping", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
  ],

  "drone-technology-in-agriculture": [
    { title: "Select drone platforms", description: "Can choose between multi-rotor, fixed-wing, and hybrid for specific tasks", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Plan flight missions", description: "Can design flight paths, set altitude, overlap, and speed for mapping/spraying", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Process drone imagery", description: "Can create orthomosaics, NDVI maps, and crop health visualizations", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Apply AI to drone data", description: "Can use ML models to detect weeds, count plants, and assess health from imagery", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage drone fleet operations", description: "Can track maintenance, batteries, and regulatory compliance", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Apply drone regulations", description: "Can comply with local airspace rules, pilot certification, and safety requirements", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
  ],

  "agricultural-economics-market-analysis": [
    { title: "Analyze supply and demand", description: "Can explain price formation and market dynamics for agricultural commodities", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Build enterprise budgets", description: "Can create detailed cost-of-production budgets for farm enterprises", category: "practical", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Analyze farm profitability", description: "Can calculate gross margins, net income, and return on assets", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Manage price risk", description: "Can use forward contracts, hedging, and diversification to manage price volatility", category: "skill", methods: ["simulation", "portfolio"], targetLevel: 3 },
    { title: "Evaluate market access", description: "Can assess different market channels and their requirements", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Apply policy analysis", description: "Can explain how subsidies, tariffs, and trade policies affect farm economics", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 2 },
  ],

  "livestock-nutrition-feed-science": [
    { title: "Formulate rations", description: "Can balance feed rations for different livestock species and production stages", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Analyze feed quality", description: "Can interpret feed test results for protein, energy, fiber, and minerals", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Calculate feed costs", description: "Can determine cost per animal per day and optimize feed efficiency", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Use alternative feeds", description: "Can evaluate and incorporate crop residues, by-products, and novel feeds", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Manage feeding systems", description: "Can set up and operate feed bunks, troughs, and automated feeding equipment", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Monitor animal body condition", description: "Can assess body condition scores and adjust feeding accordingly", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 4 },
  ],


  "urban-farming-hydroponics": [
    { title: "Set up hydroponic systems", description: "Can build and operate NFT, DWC, or media-based hydroponic systems", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage nutrient solutions", description: "Can mix, monitor, and adjust hydroponic nutrient solutions", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Grow crops in urban spaces", description: "Can select crops and systems for rooftops, balconies, and indoor spaces", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Control growing environment", description: "Can manage lighting, temperature, and humidity for indoor growing", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Market urban produce", description: "Can identify and access local markets for urban-grown products", category: "skill", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
    { title: "Design vertical growing", description: "Can plan stacked growing systems to maximize production per square meter", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
  ],

  "irrigation-engineering-design": [
    { title: "Design irrigation layouts", description: "Can plan pipe networks, emitter spacing, and mainline/submain design", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 4 },
    { title: "Calculate hydraulic requirements", description: "Can compute flow rates, pressure losses, and pump sizing", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Design sprinkler systems", description: "Can select and layout sprinkler types, spacing, and operating pressures", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
    { title: "Install drip irrigation", description: "Can install drip tape/line systems with proper filtration and pressure regulation", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Evaluate system performance", description: "Can measure uniformity, efficiency, and apply distribution uniformity analysis", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Design water storage", description: "Can size and locate tanks, reservoirs, and pump stations", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
  ],

  // ═══════════════════════════════════════════════════════════════
  // COURSES 57-66: AI in Agriculture
  // ═══════════════════════════════════════════════════════════════

  "ai-powered-crop-monitoring": [
    { title: "Deploy satellite monitoring", description: "Can access and interpret NDVI and vegetation indices from Sentinel-2/Landsat data", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Use drone-based monitoring", description: "Can deploy multispectral cameras and process crop health imagery", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Interpret crop health maps", description: "Can read NDVI maps, identify stress zones, and recommend interventions", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Set up ground truthing", description: "Can verify remote sensing data with field observations and soil sampling", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Use AI change detection", description: "Can apply AI algorithms to detect crop changes and anomalies over time", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Create monitoring schedules", description: "Can establish regular monitoring intervals aligned with crop growth stages", category: "skill", methods: ["portfolio", "simulation"], targetLevel: 3 },
  ],

  "machine-learning-for-yield-prediction": [
    { title: "Gather yield data", description: "Can collect historical yield data from combines, sensors, or manual records", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Prepare training datasets", description: "Can clean, normalize, and structure data for ML model training", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Train yield prediction models", description: "Can use pre-built ML frameworks to build regression models for yield forecasting", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Validate model accuracy", description: "Can assess RMSE, R-squared, and compare predicted vs actual yields", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Use predictions for decisions", description: "Can apply yield forecasts to marketing, storage, and input planning", category: "skill", methods: ["simulation", "portfolio"], targetLevel: 3 },
    { title: "Improve models over seasons", description: "Can retrain models with new data to improve accuracy year over year", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 2 },
  ],

  "smart-irrigation-with-iot-ai": [
    { title: "Deploy soil moisture sensors", description: "Can install and calibrate capacitance or tensiometer-based sensors", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Set up automated irrigation", description: "Can connect sensors to controllers for automated irrigation scheduling", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Use AI for irrigation decisions", description: "Can apply AI recommendations based on weather forecasts, soil data, and crop stage", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Monitor water use efficiency", description: "Can track and optimize water productivity (kg yield per m³ water)", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Integrate weather data", description: "Can connect weather stations to irrigation controllers for evapotranspiration-based scheduling", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Design sensor networks", description: "Can plan sensor placement, connectivity, and power for farm-wide monitoring", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
  ],

  "computer-vision-for-pest-disease-detection": [
    { title: "Capture diagnostic images", description: "Can photograph pests and diseases with proper framing for AI analysis", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Use AI detection tools", description: "Can operate computer vision tools for real-time pest/disease identification", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Interpret detection results", description: "Can read confidence scores and probability outputs from CV models", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Validate AI diagnoses", description: "Can cross-reference CV results with expert identification", category: "skill", methods: ["peer_review", "demonstration"], targetLevel: 3 },
    { title: "Train custom detection models", description: "Can label images and fine-tune models for local pest/disease variants", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 2 },
    { title: "Deploy edge computing solutions", description: "Can set up on-device inference for real-time field detection", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 2 },
  ],

  "ai-based-soil-analysis": [
    { title: "Collect soil samples", description: "Can take representative soil samples following proper protocols", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Use spectral soil analysis", description: "Can operate VNIR/MIR spectrometers for rapid soil property estimation", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Interpret AI soil reports", description: "Can read and act on AI-generated soil health assessments", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Create soil management zones", description: "Can use AI clustering to identify management zones within fields", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Develop variable rate prescriptions", description: "Can generate application maps for lime, fertilizer, or amendments based on AI analysis", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Track soil health trends", description: "Can compare AI soil analyses over time to measure improvement", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
  ],

  "robotics-in-agriculture": [
    { title: "Identify agricultural robot types", description: "Can distinguish weeding, harvesting, spraying, and scouting robots", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Deploy a weeding robot", description: "Can set up, program, and monitor autonomous weeding operations", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Use robotic harvesting", description: "Can operate or supervise fruit-picking robots for targeted crops", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Monitor robot performance", description: "Can interpret coverage maps, efficiency metrics, and error logs", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Maintain robotic systems", description: "Can perform routine maintenance on sensors, actuators, and computing systems", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Build robot ROI cases", description: "Can calculate labor savings, precision benefits, and payback periods", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
  ],

  "ai-for-supply-chain-post-harvest": [
    { title: "Optimize cold chain with AI", description: "Can use AI to monitor and maintain temperature integrity through supply chains", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Predict demand with AI", description: "Can apply ML models to forecast market demand and reduce waste", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Use AI for quality grading", description: "Can deploy computer vision for automated produce sorting and grading", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Trace products with blockchain", description: "Can implement blockchain-based traceability for supply chain transparency", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 2 },
    { title: "Reduce food waste with AI", description: "Can apply AI to optimize harvest timing, storage conditions, and distribution", category: "skill", methods: ["simulation", "portfolio"], targetLevel: 3 },
    { title: "Manage logistics data", description: "Can integrate IoT sensors, GPS tracking, and AI analytics for supply chain visibility", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
  ],

  "precision-agriculture-with-gis-ai": [
    { title: "Use GIS software", description: "Can navigate QGIS or similar tools to view and analyze farm spatial data", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Create soil and yield maps", description: "Can generate interpolation maps from sampling points and yield data", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Apply GPS mapping", description: "Can use GPS to map field boundaries, sample points, and problem areas", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Develop management zones", description: "Can use AI clustering to create site-specific management zones", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Generate variable rate maps", description: "Can create prescription maps for variable-rate seeding, fertilizing, and spraying", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Integrate satellite imagery", description: "Can access and analyze Sentinel-2 and Landsat data for crop monitoring", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
  ],

  "natural-language-processing-for-agriculture": [
    { title: "Use AI chatbots for farming advice", description: "Can interact with NLP-based tools for pest diagnosis, market info, and best practices", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Query agricultural databases", description: "Can use natural language to search extension databases and knowledge bases", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Automate record keeping with voice", description: "Can use speech-to-text tools for hands-free field recording", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Translate agricultural information", description: "Can use NLP tools to translate technical content between languages", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Analyze market reports with AI", description: "Can use NLP to extract insights from news, reports, and market commentary", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Build custom agricultural chatbots", description: "Can create simple NLP tools for farm-specific Q&A using no-code platforms", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 2 },
  ],

  "ai-driven-climate-adaptation-for-agriculture": [
    { title: "Analyze climate data", description: "Can access and interpret climate projections, rainfall patterns, and temperature trends", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Use AI climate models", description: "Can apply AI tools to predict weather impacts on farm operations", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Plan adaptation strategies", description: "Can develop crop calendar adjustments, variety changes, and water management plans", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
    { title: "Implement early warning systems", description: "Can set up automated alerts for frost, drought, flood, and heat stress risks", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Assess vulnerability", description: "Can evaluate farm-specific climate vulnerabilities and prioritize adaptations", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Access climate finance", description: "Can navigate climate adaptation funding, insurance, and support programs", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 2 },
  ],

  // ═══════════════════════════════════════════════════════════════
  // COURSES 68-79: Remaining Modern/Specialized Courses
  // ═══════════════════════════════════════════════════════════════

  "regenerative-agriculture-carbon-farming": [
    { title: "Apply regenerative principles", description: "Can explain and implement minimal disturbance, permanent cover, and diversity", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 4 },
    { title: "Build soil carbon", description: "Can implement practices that increase soil organic carbon over time", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Measure carbon sequestration", description: "Can use soil sampling and estimation tools to quantify carbon gains", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Access carbon markets", description: "Can navigate carbon credit programs and verification requirements", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 2 },
    { title: "Integrate livestock", description: "Can implement adaptive multi-paddock grazing to improve soil health", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Design regenerative transitions", description: "Can plan a multi-year transition from conventional to regenerative practices", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
  ],


  "precision-viticulture-wine-production": [
    { title: "Monitor vine health with remote sensing", description: "Can use drone/satellite imagery to assess vine vigor and variability", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage vineyard zones", description: "Can create management zones based on soil, topography, and vine performance", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Optimize irrigation scheduling", description: "Can use stem water potential and soil sensors for precision vineyard irrigation", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Apply precision harvest", description: "Can use Brix monitoring and selective harvest for optimal wine quality", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Manage wine quality data", description: "Can track harvest parameters, fermentation data, and quality metrics", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 2 },
    { title: "Use AI for disease forecasting", description: "Can apply models like Smith-Kerem for powdery mildew and botrytis risk", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
  ],

  "urban-agriculture-rooftop-farming": [
    { title: "Assess rooftop suitability", description: "Can evaluate structural load, waterproofing, and access for rooftop farms", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Design container growing systems", description: "Can select containers, substrates, and layouts for productive urban growing", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage urban pollination", description: "Can attract and support pollinators in urban environments", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Compost in urban settings", description: "Can set up vermicomposting or bokashi systems for urban waste processing", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Navigate urban regulations", description: "Can understand zoning, food safety, and water access rules for urban farming", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 2 },
    { title: "Build community food systems", description: "Can organize community gardens, farmers markets, and local food networks", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 2 },
  ],

  "sustainable-aquaponics-systems": [
    { title: "Design balanced aquaponics systems", description: "Can calculate fish:plant ratios and design biofiltration for system balance", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 4 },
    { title: "Manage the nitrogen cycle", description: "Can monitor and optimize ammonia → nitrite → nitrate conversion", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Select compatible species", description: "Can match fish and plant species for optimal system performance", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Troubleshoot system imbalances", description: "Can diagnose and correct pH crashes, ammonia spikes, and nutrient deficiencies", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Produce fish and plant crops", description: "Can manage dual production of protein and vegetables in a closed loop", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "seed-technology-genetic-improvement": [
    { title: "Understand plant breeding basics", description: "Can explain selection, hybridization, and变异 principles in crop improvement", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Conduct variety trials", description: "Can design and execute on-farm variety testing protocols", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Evaluate seed quality", description: "Can perform germination tests, purity analysis, and vigor assessments", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Select varieties for local conditions", description: "Can match variety traits (maturity, disease resistance, quality) to farm needs", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Participate in participatory plant breeding", description: "Can collaborate with breeders to select varieties for local adaptation", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 2 },
    { title: "Manage seed saving", description: "Can properly harvest, dry, treat, and store seeds for future planting", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  "agricultural-economics-market-strategy": [
    { title: "Analyze market opportunities", description: "Can research markets, identify buyer needs, and assess profit potential", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 4 },
    { title: "Build pricing strategies", description: "Can set prices based on cost-plus, value-based, and market-based approaches", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage supply chain relationships", description: "Can negotiate contracts, build partnerships, and manage buyer expectations", category: "skill", methods: ["simulation", "peer_review"], targetLevel: 3 },
    { title: "Access financial services", description: "Can prepare loan applications and business plans for agricultural finance", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
    { title: "Apply risk management strategies", description: "Can use diversification, insurance, and hedging to manage farm business risk", category: "knowledge", methods: ["quiz", "simulation"], targetLevel: 3 },
    { title: "Develop market channels", description: "Can identify and develop direct, wholesale, and export market channels", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
  ],

  // COVERAGE GAP FILL: 14 remaining courses (registry audit)
  // ═══════════════════════════════════════════════════════════════

  "agrivoltaics-solar-farming": [
    { title: "Site an agrivoltaic array", description: "Can match panel spacing, tilt and row orientation to crop light requirements and machinery widths", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Balance shade and yield", description: "Understands how partial shade affects photosynthesis, transpiration and which crops gain or lose under panels", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Co-manage water under panels", description: "Can use reduced evaporation and panel runoff to cut irrigation frequency without waterlogging", category: "practical", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Read system performance data", description: "Can interpret panel output and crop-yield records together to tune the dual-use system", category: "skill", methods: ["portfolio"], targetLevel: 3 },
    { title: "Comply with grid and land rules", description: "Knows interconnection basics, land-use permissions and safety clearances for farm-scale solar", category: "knowledge", methods: ["quiz"], targetLevel: 2 },
    { title: "Model the dual-income economics", description: "Can build a simple cash-flow combining electricity revenue, crop revenue and capital costs", category: "skill", methods: ["portfolio", "demonstration"], targetLevel: 4 },
  ],

  "bee-products-apitherapy": [
    { title: "Harvest hive products correctly", description: "Can harvest honey, pollen, propolis, royal jelly and wax at the right stage with clean technique", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Process and store products", description: "Knows correct handling, filtering, moisture and storage conditions that preserve each product's value", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Grade and certify products", description: "Can apply quality standards and prepare product batches for food-safety compliant sale", category: "skill", methods: ["portfolio"], targetLevel: 3 },
    { title: "Explain evidence-based apitherapy", description: "Can separate supported uses from folk claims when marketing hive products responsibly", category: "attitude", methods: ["teaching", "peer_review"], targetLevel: 3 },
    { title: "Build a hive-product product line", description: "Can design, cost and price a value-added range (cosmetics, supplements, candles) for a target market", category: "skill", methods: ["portfolio", "demonstration"], targetLevel: 4 },
  ],

  "carbon-farming-climate-markets": [
    { title: "Quantify farm carbon stocks", description: "Can estimate soil organic carbon and biomass change using sampling, defaults and simple models", category: "skill", methods: ["fieldwork", "demonstration"], targetLevel: 3 },
    { title: "Select credible practices", description: "Knows which practices (cover crops, reduced tillage, agroforestry, manure management) genuinely sequester carbon", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Navigate carbon markets", description: "Understands project registration, standards, additionality, baselines and how credits are issued and sold", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Evaluate program economics", description: "Can compare contract terms, payment schedules and verification costs against practice costs and yield risk", category: "skill", methods: ["portfolio"], targetLevel: 4 },
    { title: "Maintain verification readiness", description: "Can keep the records and sampling schedule needed to pass periodic third-party verification", category: "practical", methods: ["fieldwork"], targetLevel: 3 },
  ],

  "farm-machinery-operation-safety": [
    { title: "Operate tractors safely", description: "Can complete pre-start checks, operate controls and use ROPS/seatbelts to prevent rollover injuries", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Match implements and settings", description: "Can hitch, calibrate and adjust implements (ploughs, planters, sprayers) for field conditions", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Maintain machinery", description: "Can perform daily service checks, identify wear, and schedule maintenance that prevents costly breakdowns", category: "practical", methods: ["fieldwork", "portfolio"], targetLevel: 3 },
    { title: "Apply safety law and PPE", description: "Knows machinery safety regulations, guarding requirements and correct PPE for each operation", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Plan machinery economics", description: "Can decide between owning, hiring or sharing machinery using cost-per-hour and utilization analysis", category: "skill", methods: ["portfolio", "quiz"], targetLevel: 3 },
  ],

  "good-agricultural-practices-food-safety": [
    { title: "Implement GAP standards", description: "Can apply Good Agricultural Practices across site selection, water, hygiene and production", category: "practical", methods: ["fieldwork"], targetLevel: 4 },
    { title: "Control contamination risks", description: "Understands biological, chemical and physical hazards and the critical control points that stop them", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Document for certification", description: "Can keep the records, traceability logs and worker-training evidence a GAP audit requires", category: "skill", methods: ["portfolio"], targetLevel: 3 },
    { title: "Pass a GAP audit", description: "Can prepare for, host and act on corrective actions from a third-party farm audit", category: "skill", methods: ["simulation", "peer_review"], targetLevel: 4 },
    { title: "Secure market access with GAP", description: "Knows which buyers require GAP and how certification unlocks premium and export channels", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
  ],

  "hydroponic-nutrient-solutions-water-chemistry": [
    { title: "Mix nutrient solutions", description: "Can calculate, weigh and dissolve salts to hit target EC and NPK ratios for each crop stage", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage water chemistry", description: "Understands pH, alkalinity, EC and ion balance, and how to correct drift safely", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Monitor and adjust", description: "Can take daily readings, spot deficiency/toxicity symptoms and steer the solution back on target", category: "skill", methods: ["fieldwork", "portfolio"], targetLevel: 4 },
    { title: "Sanitize and recycle water", description: "Knows disinfection options and can run a closed-loop system without pathogen or salt buildup", category: "practical", methods: ["demonstration"], targetLevel: 3 },
    { title: "Diagnose root-zone problems", description: "Can distinguish disease, oxygen starvation and nutrient lockout from symptoms and water tests", category: "skill", methods: ["quiz", "simulation"], targetLevel: 3 },
  ],

  "milk-dairy-processing": [
    { title: "Handle raw milk hygienically", description: "Can chill, store and transfer milk within safety time-temperature limits from the first milking", category: "practical", methods: ["fieldwork"], targetLevel: 4 },
    { title: "Test milk quality", description: "Can run basic tests (resazurin, alcohol, lactometer, fat) and act on the results before processing", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Process core dairy products", description: "Can pasteurize and produce yoghurt, cheese or butter with correct cultures, temperatures and timing", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Comply with dairy regulations", description: "Knows licensing, labeling and inspection requirements for small-scale dairy processing", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Cost and price products", description: "Can compute processing yields and unit costs to set profitable retail and wholesale prices", category: "skill", methods: ["portfolio"], targetLevel: 4 },
  ],

  "poultry-science-egg-production": [
    { title: "Manage brooding and rearing", description: "Can run temperature, lighting and density programs that hit weight and uniformity targets", category: "practical", methods: ["fieldwork", "demonstration"], targetLevel: 4 },
    { title: "Feed laying hens by phase", description: "Can match ration protein, calcium and energy to the laying curve and correct problems fast", category: "skill", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Maximize egg quality and grade", description: "Understands shell strength, interior quality and grading, and can reduce cracks and seconds", category: "skill", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Prevent disease outbreaks", description: "Can run vaccination programs, biosecurity routines and spot early signs of the major poultry diseases", category: "knowledge", methods: ["quiz", "fieldwork"], targetLevel: 3 },
    { title: "Run layer economics", description: "Can track feed conversion, lay %, mortality and cost-per-egg to drive culling and pricing decisions", category: "skill", methods: ["portfolio"], targetLevel: 4 },
  ],

  "rabbit-farming-cuniculture": [
    { title: "House and breed rabbits", description: "Can set up hutches with correct space, ventilation and nesting, and run a mating schedule", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Feed rabbits economically", description: "Can formulate rations from forage and local concentrates that support growth and reproduction", category: "skill", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Raise kits to market weight", description: "Can manage kindling, fostering, weaning and growth to hit slaughter weights on schedule", category: "practical", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Control disease", description: "Knows coccidiosis, pasteurella and heat-stress prevention, and can apply quarantine routines", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Sell into rabbit markets", description: "Can identify buyer channels (meat, breeding stock, pets) and meet their weight and hygiene specs", category: "skill", methods: ["portfolio"], targetLevel: 3 },
  ],

  "seaweed-algae-farming": [
    { title: "Select and site a seaweed farm", description: "Can assess water temperature, nutrients, light and tenure to choose a viable growing site", category: "skill", methods: ["fieldwork", "portfolio"], targetLevel: 3 },
    { title: "Propagate and seed lines", description: "Can prepare seed stock and tie seedlings to lines with correct density and depth", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Tend and harvest crops", description: "Can monitor growth, clean lines and harvest at peak biomass for the target market", category: "practical", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Process and preserve biomass", description: "Knows washing, drying and salting methods that meet buyer moisture and quality specs", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Model farm profitability", description: "Can estimate cycle yield, price per kg dry weight and cost structure to plan a profitable operation", category: "skill", methods: ["portfolio"], targetLevel: 4 },
  ],

  "sheep-goat-production": [
    { title: "Manage small-ruminant nutrition", description: "Can body-score animals and match grazing and supplementation to pregnancy and growth stages", category: "practical", methods: ["fieldwork", "demonstration"], targetLevel: 4 },
    { title: "Run breeding programs", description: "Understands estrus syncing, buck/ram selection and can plan lambing/kidding seasons", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Control internal parasites", description: "Can apply FAMACHA scoring and targeted deworming to slow anthelmintic resistance", category: "skill", methods: ["fieldwork", "portfolio"], targetLevel: 3 },
    { title: "Shear, trim and handle stock", description: "Can perform low-stress handling, hoof trimming and shearing with correct restraint", category: "practical", methods: ["demonstration"], targetLevel: 3 },
    { title: "Market small ruminants", description: "Can time sales to religious and seasonal demand peaks and meet live-weight or carcass specs", category: "skill", methods: ["portfolio"], targetLevel: 3 },
  ],

  "silvopasture-agroforestry": [
    { title: "Design a silvopasture system", description: "Can match tree species, spacing and forage understory to climate, soils and livestock type", category: "skill", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Establish trees with livestock", description: "Can protect young trees from grazing damage while converting pasture gradually", category: "practical", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Manage the forage layer", description: "Understands how shade changes forage growth and can adapt species and rotation accordingly", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Harvest multiple products", description: "Can plan timber, fodder, fruit or nut harvests as complementary income streams", category: "skill", methods: ["portfolio"], targetLevel: 3 },
    { title: "Weigh the long-term economics", description: "Can model cash flow across the tree establishment period and the mature-system years", category: "skill", methods: ["portfolio", "quiz"], targetLevel: 4 },
  ],

  "snail-farming-heliculture": [
    { title: "Build a snailery", description: "Can construct pens or greenhouses with correct soil, moisture, shade and predator protection", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Breed and rear snails", description: "Can manage egg laying, hatchling care and grow-out feeding to market size", category: "practical", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Feed snails on local inputs", description: "Can formulate calcium-rich feeds from leaves, crops and supplements that support shell growth", category: "skill", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Purge, process and pack", description: "Knows depuration, cleaning and packaging steps that meet buyer hygiene requirements", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Sell into snail markets", description: "Can price for restaurant, retail and export channels and plan production to demand", category: "skill", methods: ["portfolio"], targetLevel: 3 },
  ],

  "soil-testing-fertilizer-planning": [
    { title: "Sample soils correctly", description: "Can take representative composite samples at the right depth and timing for reliable results", category: "practical", methods: ["fieldwork", "demonstration"], targetLevel: 4 },
    { title: "Interpret soil test reports", description: "Understands pH, CEC, organic matter, NPK and micronutrients, and what each means for the crop", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Plan fertilizer programs", description: "Can convert a soil test into crop-specific nutrient recommendations, splits and application methods", category: "skill", methods: ["portfolio"], targetLevel: 4 },
    { title: "Correct pH and deficiencies", description: "Can calculate lime and gypsum rates and choose micronutrient corrections that pay", category: "skill", methods: ["fieldwork"], targetLevel: 3 },
    { title: "Track nutrient economics", description: "Can compare fertilizer options on cost-per-nutrient and expected yield response", category: "skill", methods: ["portfolio", "quiz"], targetLevel: 3 },
  ],

};

/** Get all competencies for a course slug (batch file) */
export function getBatchCourseCompetencies(courseSlug: string): Competency[] {
  const defs = batchCourseCompetencies[courseSlug] ?? [];
  return defs.map((def, i) => ({
    id: cid(courseSlug, i),
    courseId: courseSlug,
    title: def.title,
    description: def.description,
    category: def.category,
    assessmentMethods: def.methods,
    maxLevel: def.targetLevel,
  }));
}

  // ═══════════════════════════════════════════════════════════════

/** Get all course slugs from batch file */
export function getBatchCompetencyCourses(): string[] {
  return Object.keys(batchCourseCompetencies);
}

/** Get total competencies from batch file */
export function getBatchTotalCompetencies(): number {
  return Object.values(batchCourseCompetencies).reduce((sum, comps) => sum + comps.length, 0);
}
