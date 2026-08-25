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

export const extraCourse79: ExtraCourse = {
  title: "Smart Greenhouse Management",
  description: "Automate and optimize greenhouse operations with IoT sensors, climate control AI, and precision irrigation — maximizing yield and quality while minimizing energy and resource costs.",
  category: "Modern Agriculture",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Dr. Anna Bergström",
  instructorTitle: "Protected Agriculture Specialist",
  order: 79,
  modules: [
    {
      title: "Greenhouse Design & Climate Systems",
      content: [
        { type: "paragraph", text: "A greenhouse creates a controlled microclimate that extends growing seasons, protects from weather, and enables year-round production. Modern smart greenhouses use IoT sensors and AI to maintain optimal conditions automatically." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Climate Parameters: Temperature (day/night differential matters — 18-24°C day, 14-18°C night for most crops), humidity (60-80% — too high invites disease, too low causes stress), CO2 (1000-1500 ppm boosts photosynthesis 30-50%), and light (PAR measurement, supplemental lighting)." },
        { type: "paragraph", text: "Ventilation Systems: Roof vents (hot air rises), side vents (cross-ventilation), horizontal airflow fans (even temperature distribution), and pad-and-fan cooling (evaporative cooling in hot climates). Each system addresses different climate challenges." },
        { type: "paragraph", text: "Heating Options: Natural gas boilers (most common), geothermal heat pumps (high efficiency, high upfront cost), waste heat from industry (free if available), and biomass boilers (wood chips, agricultural waste). Heating is typically 30-50% of greenhouse operating costs." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can elevated CO2 boost photosynthesis?", options: ["5-10%", "30-50%", "100-200%", "No effect"], answerIndex: 1 },
          { question: "What percentage of greenhouse operating costs does heating typically represent?", options: ["5-10%", "30-50%", "80-90%", "0%"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "IoT Sensors & Automated Control",
      content: [
        { type: "paragraph", text: "Sensor Networks: Temperature sensors at multiple heights, humidity sensors, PAR light sensors, soil moisture probes, EC/pH sensors for nutrient solutions, and weather stations outside. Data streams continuously to a central control system." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Automated Control: AI algorithms process sensor data and control vents, heaters, fans, shade screens, supplemental lighting, and irrigation valves in real-time. Set-point optimization adjusts targets based on crop stage, weather forecast, and energy prices." },
        { type: "paragraph", text: "Energy Optimization: Smart shade screens deploy automatically during peak sun. Thermal curtains retain heat at night. Heat storage in water tanks (solar heat during day, release at night). AI pre-heats or pre-cools based on weather forecasts — reducing energy costs 20-40%." },
        { type: "paragraph", text: "Platforms: Priva, Ridder, and Hoogendoorn (Dutch leaders), Argus Controls, Autogrow, and open-source solutions (Open Climate Control). Choose based on greenhouse size, complexity, and budget." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can smart climate control reduce energy costs?", options: ["1-5%", "10-15%", "20-40%", "No reduction"], answerIndex: 2 },
          { question: "What do thermal curtains do in a greenhouse?", options: ["Decorate the greenhouse", "Retain heat at night", "Block UV light", "Filter water"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Precision Irrigation & Nutrient Management",
      content: [
        { type: "paragraph", text: "Fertigation: Delivering fertilizer dissolved in irrigation water — the standard in modern greenhouses. Computer-controlled dosing systems mix nutrient stock solutions to precise EC (electrical conductivity) and pH targets, adjusting multiple times daily." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Irrigation Methods: Drip irrigation (most efficient — 90-95% water use efficiency), ebb-and-flow benches (flood and drain — good for potted crops), overhead sprinklers (germination and cooling), and NFT channels (for hydroponic production)." },
        { type: "paragraph", text: "Sensor-Based Irrigation: Soil moisture sensors or substrate moisture sensors trigger irrigation only when plants need water. Weather-based controllers adjust for solar radiation, temperature, and humidity. AI models predict water demand 24-48 hours ahead." },
        { type: "paragraph", text: "Nutrient Programs: Different crops and growth stages need different nutrient ratios. Vegetative growth needs more nitrogen. Flowering needs more potassium and phosphorus. Micronutrient deficiencies (iron, calcium, magnesium) show specific leaf symptoms — learn to diagnose." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the water use efficiency of drip irrigation?", options: ["50-60%", "70-80%", "90-95%", "100%"], answerIndex: 2 },
          { question: "What does EC measure in fertigation?", options: ["Temperature", "Electrical conductivity (nutrient concentration)", "CO2 levels", "Light intensity"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Climate Control Algorithms & Energy Management",
      content: [
        { type: "paragraph", text: "Smart climate control is rule-based automation with intelligence layered on: temperature setpoints shift day/night (DIF — a cooler night than day controls stem stretch), humidity tracks VPD (vapor pressure deficit) rather than raw RH, and CO2 dosing pauses when vents open so gas is not exhausted to the sky. Simple logic executed consistently beats fancy algorithms nobody maintains." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Advanced systems add predictive control: models forecast tomorrow's solar gain and pre-vent instead of react, thermal screens deploy automatically by radiation level (closing at ~5 W/m² incoming light saves 20-40% of heating costs), and machine learning tunes setpoints against measured yield responses over seasons." },
        { type: "paragraph", text: "Energy is the second-largest cost after labor in heated climates: insulate north walls, recover heat from dehumidification condensers, consider thermal screens your first investment (fastest payback of any equipment), and log energy per kg produced as your true efficiency metric — not just monthly bills." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is DIF in greenhouse climate control?", options: ["Digital irrigation frequency", "Day-night temperature difference used to control plant height", "A fertilizer ratio", "Direct injection fungicide"], answerIndex: 1 },
          { question: "What typically offers the fastest payback for heating savings?", options: ["New boilers", "Thermal/shade screens", "Bigger fans", "More CO2"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Crop Recipes & Production Scheduling",
      content: [
        { type: "paragraph", text: "A crop recipe is the complete environment program for one crop: germination temperature and duration, vegetative-phase light/temperature targets, generative triggers (slight water stress, temperature drop, or EC bump to push flowering), plus harvest timing. Documenting recipes converts personal skill into repeatable production." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Scheduling is where greenhouses make or lose money: work backward from market dates. Tomatoes need 8-10 weeks from transplant; lettuce 4-6 weeks depending on season and light. Staggered sowing every week smooths labor demand and delivers steady supply — contracts reward consistency more than occasional gluts." },
        { type: "paragraph", text: "Light-driven planning matters most in winter: knowing your daily light integral (DLI) tells you which crops are viable without supplementation. Below 10 mol/m²/day, tomatoes stall; leafy greens tolerate 12+ hours of modest light. Supplemental lighting economics improve every year but still demand honest math per crop." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does a documented crop recipe enable?", options: ["Better marketing only", "Repeatable, trainable production independent of one person's memory", "Fewer harvests", "Skipping quality checks"], answerIndex: 1 },
          { question: "Why sow on a staggered weekly schedule?", options: ["Seeds expire otherwise", "It smooths labor needs and provides consistent supply that contracts reward", "Regulations require it", "Plants prefer odd weeks"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Greenhouse Economics, ROI & Labor Optimization",
      content: [
        { type: "paragraph", text: "Structure the business case honestly: capital costs run $20-60 per square meter for polytunnels up to $200-400+ for glass with full automation. Revenue potential spans $15-50+/m² for commodity greens to $100-300/m² for premium tomatoes or flowers. Payback periods range from 3 years (well-run high-value) to never (poorly chosen crops)." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Track cost per square meter per crop cycle as your master metric, then decompose it: structure amortization, energy, labor, inputs, packaging, and marketing. Most underperforming greenhouses discover labor is their largest controllable cost — automation decisions should follow measured bottlenecks, not gadget enthusiasm." },
        { type: "paragraph", text: "Labor optimization sequence that works: first standardize tasks with written procedures (biggest cheap win), then automate transport (rolling benches, conveyors — reduces walking, the hidden time thief), then automate repetitive precision tasks (seeding, potting), and lastly invest in environmental automation if not already present. Each step funds the next." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the recommended order for automation investment?", options: ["Most expensive gadgets first", "Standardize procedures → transport → repetitive precision tasks", "Buy everything simultaneously", "Never automate anything"], answerIndex: 1 },
          { question: "What is often the largest controllable cost in underperforming greenhouses?", options: ["Water", "Labor", "CO2", "Labels"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
