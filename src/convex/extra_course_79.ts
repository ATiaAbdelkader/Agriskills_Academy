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
        { type: "paragraph", text: "Irrigation Methods: Drip irrigation (most efficient — 90-95% water use efficiency), ebb-and-flow benches (flood and drain — good for potted crops), overhead sprinklers (germination and cooling), and NFT channels (for hydroponic production)." },
        { type: "paragraph", text: "Sensor-Based Irrigation: Soil moisture sensors or substrate moisture sensors trigger irrigation only when plants need water. Weather-based controllers adjust for solar radiation, temperature, and humidity. AI models predict water demand 24-48 hours ahead." },
        { type: "paragraph", text: "Nutrient Programs: Different crops and growth stages need different nutrient ratios. Vegetative growth needs more nitrogen. Flowering needs more potassium and phosphorus. Micronutrient deficiencies (iron, calcium, magnesium) show specific leaf symptoms — learn to diagnose." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the water use efficiency of drip irrigation?", options: ["50-60%", "70-80%", "90-95%", "100%"], answerIndex: 2 },
          { question: "What does EC measure in fertigation?", options: ["Temperature", "Electrical conductivity (nutrient concentration)", "CO2 levels", "Light intensity"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
