/**
 * Course Competency Mappings
 * 
 * Each course has 5-10 specific, measurable competencies.
 * These are the LEARNING OBJECTIVES that students must demonstrate.
 * 
 * Format: courseSlug → competency[]
 */

import type { Competency, CompetencyLevel, AssessmentMethod } from "./competencies";

type CompetencyDef = {
  title: string;
  description: string;
  category: "knowledge" | "skill" | "attitude" | "practical";
  methods: AssessmentMethod[];
  targetLevel: CompetencyLevel;
};

// Helper to generate competency IDs
const _counter = 0;
function cid(courseSlug: string, index: number): string {
  return `${courseSlug}-c${index}`;
}

// ═══════════════════════════════════════════════════════════════
// CORE COURSES (1-9)
// ═══════════════════════════════════════════════════════════════

export const courseCompetencies: Record<string, CompetencyDef[]> = {
  // ── Course 1: Welcome / Academy Basics ──
  "welcome-to-agriskills-academy": [
    { title: "Navigate the platform", description: "Can independently find and use all platform features (courses, dashboard, catalog, certificates)", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Set learning goals", description: "Can define personal learning objectives and create a study plan", category: "attitude", methods: ["self_assessment", "portfolio"], targetLevel: 3 },
    { title: "Book training sessions", description: "Can browse available sessions, book seats, and manage bookings", category: "skill", methods: ["demonstration"], targetLevel: 4 },
    { title: "Use the AI study assistant", description: "Can ask questions, get explanations, and use AI to clarify concepts", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Earn and manage certificates", description: "Understands how to complete courses and earn verified certificates", category: "knowledge", methods: ["quiz"], targetLevel: 2 },
  ],

  // ── Course 42: Black Soldier Fly Farming ──
  "black-soldier-fly-farming": [
    { title: "Explain BSF lifecycle", description: "Can describe all 6 stages from egg to adult, including timing and environmental requirements", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 4 },
    { title: "Set up a BSF rearing system", description: "Can design and build a functional BSF farm setup (bins, breeding cage, egg collection)", category: "practical", methods: ["demonstration", "fieldwork", "portfolio"], targetLevel: 4 },
    { title: "Manage waste streams", description: "Can identify suitable feedstocks, prepare substrate, and maintain proper moisture/nutrient balance", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Monitor colony health", description: "Can identify common problems (mites, mold, overcrowding) and implement solutions", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Harvest and process larvae", description: "Can execute harvesting methods, dry/process larvae, and produce market-ready products", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Calculate BSF farm economics", description: "Can compute yield projections, revenue estimates, and break-even timelines", category: "knowledge", methods: ["quiz", "simulation"], targetLevel: 3 },
    { title: "Develop a BSF business plan", description: "Can create a business model with multiple revenue streams (waste processing, feed, fertilizer)", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
  ],

  // ── Course 43: Tilapia Aquaculture ──
  "tilapia-aquaculture": [
    { title: "Describe tilapia species and biology", description: "Can identify major tilapia species, explain their lifecycle, and select appropriate strains", category: "knowledge", methods: ["quiz"], targetLevel: 3 },
    { title: "Design and prepare fish ponds", description: "Can plan pond dimensions, construct embankments, and prepare ponds for stocking", category: "practical", methods: ["demonstration", "fieldwork", "portfolio"], targetLevel: 4 },
    { title: "Manage tilapia breeding", description: "Can set up breeding systems, manage sex reversal, and produce fingerlings", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Formulate and manage feeds", description: "Can calculate feed requirements, adjust rations by size/age, and optimize FCR", category: "skill", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Monitor and maintain water quality", description: "Can test DO, pH, ammonia, temperature and take corrective action", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Diagnose and treat common diseases", description: "Can identify symptoms of major diseases and implement appropriate treatments", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Harvest, process, and market tilapia", description: "Can execute harvesting, post-harvest handling, and identify marketing channels", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
  ],

  // ── Course 44: Aquaponics ──
  "aquaponics-systems": [
    { title: "Explain the nitrogen cycle in aquaponics", description: "Can describe ammonia → nitrite → nitrate conversion and the role of bacteria, fish, and plants", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 4 },
    { title: "Design an aquaponics system", description: "Can calculate tank size, grow bed ratio, pump capacity, and select components", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Build and plumb a system", description: "Can construct a media-filled bed or DWC system with proper plumbing and aeration", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Manage water chemistry", description: "Can monitor pH, ammonia, nitrite, nitrate, DO, and KH, and make adjustments", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Select and grow aquaponic crops", description: "Can choose appropriate fish and plant species and manage their growth cycles", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Troubleshoot system problems", description: "Can diagnose and resolve common issues (pH crash, algae, disease, pump failure)", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Plan a commercial aquaponics operation", description: "Can design a business model, estimate costs/revenue, and develop a marketing strategy", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
  ],

  // ── Course 45: Mushroom Cultivation ──
  "mushroom-cultivation-mycology": [
    { title: "Identify major mushroom species", description: "Can distinguish between oyster, shiitake, lion's mane, and reishi mushrooms and their growing requirements", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Prepare substrates", description: "Can select, pasteurize, and prepare appropriate substrates for different mushroom species", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Produce and inoculate spawn", description: "Can source, store, and properly inoculate spawn into prepared substrates", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Manage environmental conditions", description: "Can control temperature, humidity, CO2, and light for optimal colonization and fruiting", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Harvest and post-harvest handle", description: "Can identify optimal harvest timing, properly store, and extend shelf life of mushrooms", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Develop mushroom business strategy", description: "Can identify market opportunities, price products, and create a viable mushroom business", category: "practical", methods: ["portfolio"], targetLevel: 3 },
  ],

  // ── Course 19: Beekeeping & Pollination Services ──
  "beekeeping-pollination-services": [
    { title: "Understand bee biology", description: "Can explain the colony structure, lifecycle of bees, and roles of queen, worker, and drone", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Set up and manage hives", description: "Can assemble equipment, install colonies, and perform routine hive inspections", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage swarm prevention and control", description: "Can recognize swarm signals and implement prevention techniques", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Harvest and process honey", description: "Can extract, filter, bottle, and store honey to food safety standards", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Provide pollination services", description: "Can negotiate contracts, manage hive deployment, and provide pollination services to farms", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 3 },
    { title: "Diagnose and treat bee diseases", description: "Can identify common pests (Varroa, small hive beetle) and apply treatments", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
  ],

  // ── Course 18: Composting & Soil Amendments ──
  "composting-soil-amendments": [
    { title: "Balance C:N ratios", description: "Can calculate and achieve optimal carbon-to-nitrogen ratios for composting", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Build and manage compost systems", description: "Can construct compost piles/bins, manage moisture, aeration, and temperature", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Perform vermicomposting", description: "Can set up and maintain worm composting systems and harvest castings", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Produce compost tea", description: "Can brew and apply compost tea as a liquid fertilizer and soil inoculant", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Apply soil amendments", description: "Can select and apply appropriate amendments (lime, gypsum, biochar) based on soil tests", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Test and quality-check compost", description: "Can perform maturity tests, pH checks, and assess compost quality", category: "skill", methods: ["demonstration", "quiz"], targetLevel: 3 },
  ],

  // ── Course 21: Farm Equipment & Machinery Basics ──
  "farm-equipment-machinery-basics": [
    { title: "Operate a tractor safely", description: "Can perform pre-operation checks, start/stop, attach implements, and follow safety protocols", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Identify and use major implements", description: "Can identify disc harrow, plow, seed drill, mower, and their proper applications", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Perform routine maintenance", description: "Can check oil, coolant, tires, filters, and perform basic servicing", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Use GPS/auto-steer technology", description: "Can set up and operate GPS guidance systems for precision farming", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Calibrate equipment", description: "Can calibrate seed drills, sprayers, and spreaders for accurate application rates", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Troubleshoot common breakdowns", description: "Can diagnose and fix common mechanical and hydraulic issues in the field", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
  ],

  // ── Course 22: Water Harvesting & Irrigation Systems ──
  "water-harvesting-irrigation-systems": [
    { title: "Calculate crop water requirements", description: "Can use ET data and crop coefficients to determine irrigation needs", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Design drip irrigation systems", description: "Can layout drip tape/lines, calculate flow rates, and size filters/pumps", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Install rainwater harvesting", description: "Can set up gutters, storage tanks, and first-flush dividers for rainwater collection", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Install and calibrate soil sensors", description: "Can deploy moisture sensors, connect to data loggers, and interpret readings", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Manage irrigation scheduling", description: "Can create and adjust irrigation schedules based on weather, soil, and crop stage", category: "skill", methods: ["simulation", "fieldwork"], targetLevel: 4 },
    { title: "Apply water conservation practices", description: "Can implement mulching, deficit irrigation, and other water-saving strategies", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
  ],

  // ── Course 20: Post-Harvest Handling & Storage ──
  "post-harvest-handling-storage": [
    { title: "Apply proper cooling techniques", description: "Can implement forced-air cooling, hydrocooling, or ice packing for different crops", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Manage cold chain logistics", description: "Can maintain temperature from harvest to consumer and monitor cold chain integrity", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Design storage facilities", description: "Can plan and set up appropriate storage (ambient, cool, cold, CA) for target crops", category: "practical", methods: ["portfolio", "demonstration"], targetLevel: 3 },
    { title: "Apply post-harvest treatments", description: "Can use appropriate washing, sorting, grading, and packaging techniques", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Minimize post-harvest losses", description: "Can identify loss points in the supply chain and implement reduction strategies", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Develop marketing channels", description: "Can identify and access appropriate market channels for post-harvest products", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
  ],

  // ── Course 47: Regenerative Agriculture ──
  "regenerative-agriculture": [
    { title: "Explain the 5 soil health principles", description: "Can state minimal disturbance, soil cover, diversity, living roots, and livestock integration, and explain how each rebuilds the farm ecosystem", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 4 },
    { title: "Plan a no-till transition", description: "Can plan a field-by-field move to no-till, including residue management, equipment needs, and the expected yield dip", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Design cover crop mixes", description: "Can select cover crop species and termination timing to fix nitrogen, suppress weeds, and feed soil biology", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Apply compost and biochar", description: "Can charge and apply compost, biochar, and mineral amendments at correct rates to feed soil life", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Plan holistic grazing", description: "Can set paddock size, stock density, grazing duration, and rest period to mimic natural herd movement", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Budget the regenerative transition", description: "Can build a 5-year transition budget that accounts for early yield dips, input savings, and carbon credit income", category: "practical", methods: ["portfolio", "quiz"], targetLevel: 4 },
  ],

  // ── Course 6: Seasonal Scouting: Pests, Disease & Thresholds ──
  "seasonal-scouting-pests-disease-thresholds": [
    { title: "Identify common crop pests", description: "Can visually identify major insects, diseases, and weeds affecting crops", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Conduct pest scouting", description: "Can perform systematic field monitoring, count populations, and record data", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Apply economic threshold decisions", description: "Can calculate when pest populations justify intervention costs", category: "knowledge", methods: ["quiz", "simulation"], targetLevel: 3 },
    { title: "Implement biological control", description: "Can select and deploy natural enemies, parasitoids, and microbial pesticides", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Use cultural and mechanical controls", description: "Can implement trap crops, tillage timing, resistant varieties, and other non-chemical methods", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Apply targeted chemical control", description: "Can select appropriate pesticides, calibrate equipment, and apply safely as last resort", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
  ],

  // ── Course 4: Soil Health Essentials ──
  "soil-health-essentials": [
    { title: "Analyze soil texture and structure", description: "Can perform texture tests, assess structure, and interpret soil survey data", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Interpret soil test results", description: "Can read lab reports, understand nutrient levels, pH, CEC, and organic matter percentages", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Manage soil organic matter", description: "Can implement strategies to build and maintain soil organic matter through composting and cover cropping", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Address soil fertility issues", description: "Can develop fertilization plans based on soil tests and crop requirements", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Prevent and remediate soil erosion", description: "Can identify erosion types and implement conservation practices", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Understand the soil food web", description: "Can explain the role of microorganisms, earthworms, and mycorrhizae in soil health", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
  ],

  // ── Course 39: Climate-Smart Agriculture ──
  "climate-smart-agriculture": [
    { title: "Assess climate risks", description: "Can evaluate how climate change impacts specific farming operations and identify vulnerabilities", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Implement carbon sequestration", description: "Can apply no-till, cover cropping, and agroforestry to store carbon in soil and biomass", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Design water-smart farming systems", description: "Can implement efficient irrigation, rainwater harvesting, and drought-resistant practices", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Diversify farming systems", description: "Can integrate crop diversification, agroforestry, and integrated farming to reduce risk", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
    { title: "Apply for carbon credits", description: "Can understand carbon credit markets, quantify farm carbon sequestration, and access programs", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 2 },
    { title: "Use climate-smart technologies", description: "Can deploy weather stations, soil sensors, and data-driven decision tools", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
  ],

  // ── Course 85: Farm Record Keeping & Digital Accounting ──
  "farm-record-keeping-digital-accounting": [
    { title: "Write a farm business plan", description: "Can create a complete business plan with mission, market analysis, operations, and financials", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 4 },
    { title: "Develop financial projections", description: "Can create cash flow projections, income statements, and break-even analyses", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Conduct SWOT analysis", description: "Can assess strengths, weaknesses, opportunities, and threats for a farming operation", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Manage farm finances", description: "Can track income, expenses, and profitability using accounting tools", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Access agricultural financing", description: "Can prepare loan applications, grant proposals, and investor pitches", category: "skill", methods: ["portfolio", "peer_review"], targetLevel: 3 },
    { title: "Plan farm succession", description: "Can develop a succession plan for transferring the farm to the next generation", category: "practical", methods: ["portfolio"], targetLevel: 2 },
  ],

  // ── Course 69: Agricultural Blockchain & Supply Chain Traceability ──
  "agricultural-blockchain-supply-chain-traceability": [
    { title: "Identify market opportunities", description: "Can research markets, identify buyer needs, and find profitable channels", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Build a brand identity", description: "Can create farm branding, packaging, and marketing materials", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
    { title: "Manage supply chain logistics", description: "Can plan harvesting, storage, transport, and delivery to meet buyer requirements", category: "skill", methods: ["simulation", "fieldwork"], targetLevel: 3 },
    { title: "Negotiate contracts", description: "Can negotiate prices, quantities, quality standards, and delivery terms with buyers", category: "skill", methods: ["simulation", "peer_review"], targetLevel: 3 },
    { title: "Apply value addition techniques", description: "Can process, package, and brand products for higher-value markets", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Use digital marketing", description: "Can leverage social media, online marketplaces, and e-commerce to sell products", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
  ],

  // ── Course 67: Vertical Farming ──
  "vertical-farming-controlled-environment-agriculture": [
    { title: "Compare growing systems", description: "Can differentiate hydroponics, aeroponics, and aquaponics and select the best system for a given scenario", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 4 },
    { title: "Design a vertical farm layout", description: "Can plan rack systems, lighting placement, and climate zones for a given space", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
    { title: "Configure LED lighting recipes", description: "Can select LED spectra, set photoperiods, and optimize light for specific crops", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage nutrient solutions", description: "Can mix, monitor, and adjust hydroponic nutrient solutions for optimal plant growth", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Control climate systems", description: "Can manage temperature, humidity, CO2, and airflow in controlled environments", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Plan vertical farm economics", description: "Can calculate startup costs, operating expenses, and revenue projections for a vertical farm", category: "practical", methods: ["quiz", "portfolio"], targetLevel: 3 },
  ],

  // ── Course 71: AI Livestock Health ──
  "ai-powered-livestock-health-monitoring": [
    { title: "Deploy IoT sensors", description: "Can install and configure wearable sensors (ear tags, collars) and environmental sensors", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Interpret AI health alerts", description: "Can read dashboards, understand AI-generated alerts, and take appropriate action", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Monitor behavior patterns", description: "Can use AI to track feeding, rumination, activity, and social behavior changes", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Optimize feed with AI", description: "Can use AI recommendations to adjust feed formulations and reduce waste", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage herd data platforms", description: "Can set up and use farm management software to centralize livestock data", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Plan AI monitoring ROI", description: "Can calculate costs, savings, and return on investment for livestock monitoring systems", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
  ],

  // ── Course 74: Agricultural Robotics ──
  "agricultural-robotics-automation": [
    { title: "Identify robot types and applications", description: "Can distinguish between autonomous tractors, weeding robots, harvesting arms, and drone swarms", category: "knowledge", methods: ["quiz", "teaching"], targetLevel: 3 },
    { title: "Set up GPS/RTK navigation", description: "Can configure RTK base stations and robot navigation for centimeter-level accuracy", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Train computer vision models", description: "Can label training data and fine-tune AI models for crop/weed detection", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 2 },
    { title: "Operate a weeding robot", description: "Can deploy, program, and monitor an autonomous weeding robot in the field", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Analyze robot performance data", description: "Can interpret coverage maps, application rates, and efficiency metrics", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Build a robot ROI case", description: "Can calculate labor savings, precision benefits, and payback period for robotic investments", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
  ],

  // ── Course 78: AI Drone Fleet ──
  "ai-for-agricultural-drone-fleet-management": [
    { title: "Select drone types and sensors", description: "Can match drone platforms and camera types to specific agricultural tasks", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 4 },
    { title: "Plan autonomous flight missions", description: "Can design flight paths, set altitude/overlap, and execute mapping/spraying missions", category: "practical", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Process drone imagery", description: "Can create orthomosaics, NDVI maps, and crop health visualizations from drone data", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 3 },
    { title: "Apply AI analysis to drone data", description: "Can use machine learning to detect weeds, count plants, and assess crop health from imagery", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 3 },
    { title: "Manage a drone fleet", description: "Can track maintenance, battery health, flight logs, and regulatory compliance for multiple drones", category: "skill", methods: ["demonstration"], targetLevel: 3 },
    { title: "Create prescription maps", description: "Can generate variable-rate application maps from AI-analyzed drone data", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 3 },
  ],

  // ── Course 79: Smart Greenhouse ──
  "smart-greenhouse-management": [
    { title: "Design greenhouse systems", description: "Can plan greenhouse structure, glazing, heating, cooling, and ventilation systems", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 3 },
    { title: "Configure climate control", description: "Can set up and program automated climate controllers for temperature, humidity, and CO2", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Manage irrigation automation", description: "Can install and program drip irrigation, EC/pH sensors, and fertigation systems", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Monitor with IoT sensors", description: "Can deploy soil moisture, light, temperature, and humidity sensors with data dashboards", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 3 },
    { title: "Integrate greenhouse with AI", description: "Can use AI-powered climate prediction and automated adjustments for optimal growing", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 2 },
    { title: "Plan greenhouse economics", description: "Can calculate capital costs, operating expenses, yield projections, and ROI", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
  ],

  // ── Course 67: Vertical Farming Systems & Indoor Climate Engineering ──
  "vertical-farming-systems-indoor-climate-engineering": [
    { title: "Design indoor growing systems", description: "Can lay out stacked layers, gutters, towers, and NFT/DFT channels for vertical farms", category: "practical", methods: ["portfolio", "simulation"], targetLevel: 4 },
    { title: "Engineer climate control", description: "Can size and program HVAC, humidity, CO2 enrichment, and LED lighting (spectrum + DLI) for target crops", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Automate nutrient delivery", description: "Can configure dosing, EC/pH control, and recirculating irrigation with fail-safes", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Select crops and business models", description: "Can match crop margins and cycles to facility capacity and choose viable CEA business models", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Maintain sealed-environment biosecurity", description: "Can prevent and control pests and diseases in sealed, recirculating systems", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 3 },
  ],

  // ── Course 70: Gourmet & Medicinal Mushroom Farming ──
  "gourmet-medicinal-mushroom-farming": [
    { title: "Source and certify spawn", description: "Can select, store, and verify quality of grain and sawdust spawn for gourmet and medicinal species", category: "knowledge", methods: ["quiz", "demonstration"], targetLevel: 3 },
    { title: "Engineer substrates for value species", description: "Can formulate and process substrates for lion's mane, reishi, and specialty oyster varieties", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Automate the fruiting room", description: "Can control temperature, humidity, fresh-air exchange, and light for consistent flushes", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Manage contamination and pests", description: "Can prevent and respond to green mold, bacterial blotch, mites, and fungus gnats", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Process and market value-added products", description: "Can dry, powder, and package mushrooms and develop channels for fresh, gourmet, and extract markets", category: "practical", methods: ["portfolio"], targetLevel: 3 },
  ],

  // ── Course 86: Staple Crop Production: Maize, Rice & Cereals ──
  "staple-crop-production-maize-rice-cereals": [
    { title: "Match staple crops to conditions", description: "Can score rainfall, soils, and market access to choose between maize, rice, sorghum, and millet", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Establish crops to target populations", description: "Can calculate seed rates and planting windows for target plant populations", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Build nutrient budgets", description: "Can construct nitrogen budgets and split fertilizer plans from yield targets", category: "practical", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Schedule water around stress windows", description: "Can prioritize irrigation around flowering-stage stress and apply rice AWD", category: "skill", methods: ["simulation", "fieldwork"], targetLevel: 3 },
    { title: "Run IPM scouting and thresholds", description: "Can scout, score, and act on fall armyworm, stem borers, striga, blast, and weed thresholds", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Dry, store, and market grain", description: "Can dry to safe moisture, apply hermetic storage, and time sales to the price cycle", category: "practical", methods: ["portfolio", "quiz"], targetLevel: 4 },
  ],

  // ── Course 87: Cattle & Dairy Herd Management ──
  "cattle-dairy-herd-management": [
    { title: "Match breeds and systems to resources", description: "Can score climate, feed, labor and capital to choose between dairy, beef, and production systems", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Balance ruminant rations", description: "Can build a forage-first ration and a seasonal feed budget using body condition as a check", category: "practical", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Run heat detection and breeding records", description: "Can execute a twice-daily detection routine, AI timing, and a 12-month breeding calendar", category: "skill", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Deliver colostrum protocols", description: "Can feed colostrum by the 2-hour rule, score quality, and verify passive transfer", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Prevent mastitis and enforce biosecurity", description: "Can run the five-point mastitis plan, read SCC, and apply farm biosecurity checklists", category: "skill", methods: ["demonstration", "peer_review"], targetLevel: 4 },
    { title: "Benchmark herd economics", description: "Can compute cost per litre, track herd KPIs, and make culling decisions from records", category: "practical", methods: ["portfolio", "quiz"], targetLevel: 4 },
  ],

  // ── Course 88: Agrometeorology & Weather Risk ──
  "agrometeorology-weather-risk": [
    { title: "Build the farming calendar from weather", description: "Can compute growing-degree-days and map operations to weather windows and risk", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Translate forecasts into actions", description: "Can turn 10-day bulletins and seasonal outlooks into concrete field decisions", category: "skill", methods: ["demonstration", "simulation"], targetLevel: 4 },
    { title: "Protect crops from frost", description: "Can run passive and active frost protection with trigger temperatures", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Run heat and drought responses", description: "Can execute a drought response ladder and heat-stress actions for crops and livestock", category: "skill", methods: ["simulation", "fieldwork"], targetLevel: 4 },
    { title: "Prepare for extreme events", description: "Can execute a pre-storm checklist and maintain a one-page farm emergency plan", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 3 },
    { title: "Design a climate-resilient farm plan", description: "Can score climate risk, choose mitigations, and write a 12-month resilient plan", category: "practical", methods: ["portfolio", "quiz"], targetLevel: 4 },
  ],

  // ── Course 89: Agroecology & Permaculture Design ──
  "agroecology-permaculture-design": [
    { title: "Audit a farm against agroecology elements", description: "Can score a farm against FAO's 10 elements and track the transition trend", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Map zones and sectors", description: "Can produce a site map with zones, sectors, and element placement decisions", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 4 },
    { title: "Design productive guilds", description: "Can assemble a multi-layer plant guild with roles, spacing, and bloom coverage", category: "skill", methods: ["portfolio", "demonstration"], targetLevel: 4 },
    { title: "Harvest water in the landscape", description: "Can site and build swales, keyline, and ponds with safe spillways", category: "practical", methods: ["demonstration", "fieldwork"], targetLevel: 4 },
    { title: "Close the nutrient loops", description: "Can design compost, mulch, and animal-integration loops that cut purchased inputs", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Plan a whole-farm transition", description: "Can write a 3-year transition plan with integrations sequenced and audited", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 4 },
  ],

  // ── Course 90: Farmer Cooperatives & Producer Organizations ──
  "farmer-cooperatives-producer-organizations": [
    { title: "Make the case for organizing", description: "Can run the aggregation math and write a one-page case for a farmer group", category: "knowledge", methods: ["quiz", "portfolio"], targetLevel: 3 },
    { title: "Match organization type to need", description: "Can select marketing, supply, service, or credit structures and apply the 7 principles", category: "knowledge", methods: ["quiz", "simulation"], targetLevel: 3 },
    { title: "Form and govern a cooperative", description: "Can execute a 6-month formation checklist and a governance calendar", category: "practical", methods: ["portfolio", "peer_review"], targetLevel: 4 },
    { title: "Manage cooperative finances", description: "Can keep transparent books, member ledgers, and a financial-control checklist", category: "skill", methods: ["demonstration", "portfolio"], targetLevel: 4 },
    { title: "Aggregate, grade, and sell", description: "Can design a collection point, grading standard, and buyer-readiness sheet", category: "practical", methods: ["portfolio", "fieldwork"], targetLevel: 4 },
    { title: "Grow services while staying member-owned", description: "Can run a one-page service feasibility and a 3-year growth roadmap", category: "practical", methods: ["portfolio", "quiz"], targetLevel: 4 },
  ],
};

/** Get competencies for a course by slug */
export function getCourseCompetencies(courseSlug: string): Competency[] {
  const defs = courseCompetencies[courseSlug] ?? [];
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

/** Get all course slugs that have competencies defined */
export function getCompetencyCourses(): string[] {
  return Object.keys(courseCompetencies);
}

/** Get total competencies across all courses */
export function getTotalCompetencies(): number {
  return Object.values(courseCompetencies).reduce((sum, comps) => sum + comps.length, 0);
}
