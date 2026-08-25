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

export const extraCourse75: ExtraCourse = {
  title: "Sustainable Aquaponics Systems",
  description: "Design and operate aquaponic systems that combine fish farming and hydroponic plant production in a closed-loop sustainable ecosystem producing both protein and vegetables.",
  category: "Modern Agriculture",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Dr. Michael Okafor",
  instructorTitle: "Aquaponics Systems Engineer",
  order: 75,
  modules: [
    {
      title: "Aquaponics Fundamentals",
      content: [
        { type: "paragraph", text: "Aquaponics is a symbiotic system where fish waste provides natural fertilizer for plants, and plants filter water for fish. This closed-loop ecosystem produces both protein (fish) and vegetables with minimal external inputs and 90% less water than soil farming." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "The Nitrogen Cycle: Fish produce ammonia → bacteria convert to nitrite → bacteria convert to nitrate → plants absorb nitrate (fertilizer) → clean water returns to fish. This biological filtration is the heart of aquaponics — understanding it is essential." },
        { type: "paragraph", text: "Fish Species: Tilapia (fast-growing, tolerant, 6-9 months to harvest), catfish (hardy, cold-tolerant), trout (premium price, needs cold water), ornamental fish (koi — ongoing revenue without harvesting). Choose based on climate and market." },
        { type: "paragraph", text: "Plant Selection: Leafy greens (lettuce, kale, basil) grow best in aquaponics. Tomatoes, peppers, and cucumbers also work well. Fruiting plants need more nutrients — supplement with potassium and calcium as fish alone may not provide enough." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the core biological process in aquaponics?", options: ["Photosynthesis", "The nitrogen cycle", "Fermentation", "Combustion"], answerIndex: 1 },
          { question: "How much water does aquaponics use compared to soil farming?", options: ["Same amount", "50% less", "90% less", "More water"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "System Design & Components",
      content: [
        { type: "paragraph", text: "System Types: Media-based (expanded clay pebbles in grow beds — simplest, great for beginners), NFT (Nutrient Film Technique — thin water film in channels — commercial scale), and DWC (Deep Water Culture — floating rafts — highest plant density)." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Sizing: Rule of thumb — 1 kg of fish produces enough waste for 10-15 plants. Tank volume depends on fish species and density. A 1000-liter tank supports 50-80 tilapia. Grow bed volume should be 2-3x the fish tank volume for adequate biofiltration." },
        { type: "paragraph", text: "Key Components: Fish tanks (food-grade, opaque), grow beds or channels, water pump (circulate entire volume 1-2x per hour), aeration (air stones for dissolved oxygen >5 mg/L), biofilter (media bed or separate chamber), and plumbing connecting everything." },
        { type: "paragraph", text: "Water Chemistry: pH 6.8-7.2 (compromise between fish and plant needs), ammonia <1 ppm, nitrite <1 ppm, nitrate 5-150 ppm, dissolved oxygen >5 mg/L, temperature 22-28°C (tilapia). Test daily with a reliable water test kit." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the fish-to-plant ratio in aquaponics?", options: ["1 kg fish = 1 plant", "1 kg fish = 10-15 plants", "10 kg fish = 1 plant", "No ratio exists"], answerIndex: 1 },
          { question: "What pH range is ideal for most aquaponic systems?", options: ["5.0-5.5", "6.8-7.2", "8.5-9.0", "10-11"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Operations, Troubleshooting & Business",
      content: [
        { type: "paragraph", text: "Daily Operations: Feed fish 2-3% of body weight daily, check water parameters (pH, ammonia, temperature), inspect plants for nutrient deficiencies, remove dead plant material, and monitor pump/aeration systems. Consistency is key." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Common Problems: pH swings (buffer with calcium hydroxide or potassium hydroxide), ammonia spikes (reduce feeding, add biofilter media), root rot (improve aeration), and pest outbreaks (use biological controls — no pesticides that harm fish)." },
        { type: "paragraph", text: "Integrated Pest Management: Since pesticides harm fish, use beneficial insects (ladybugs, lacewings), neem oil (fish-safe at low concentrations), companion planting, and physical barriers. Prevention through good system management is the best approach." },
        { type: "paragraph", text: "Business Models: Direct restaurant sales (premium for ultra-fresh, zero-mile produce), farmers markets, CSA subscriptions, educational tours and workshops, retail fish sales, and value-added products (fresh fish fillets, processed greens). A well-run system generates $15-40/sq ft/year." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much revenue can a well-run aquaponic system generate per square foot per year?", options: ["$1-5", "$15-40", "$100-200", "$500+"], answerIndex: 1 },
          { question: "Why can't you use conventional pesticides in aquaponics?", options: ["They are too expensive", "They harm the fish", "Plants don't need them", "They evaporate too quickly"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Water Chemistry & the Nitrogen Cycle",
      content: [
        { type: "paragraph", text: "Everything in aquaponics orbits water chemistry. Fish excrete ammonia (NH3), which is toxic above 0.02-0.05 mg/L. Nitrifying bacteria — Nitrosomonas converting ammonia to nitrite, Nitrobacter converting nitrite to nitrate — do the biological work. Nitrate at 5-150 ppm is the plant-safe end product." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "pH is the balancing act: fish prefer 6.5-8.0, plants absorb nutrients best at 5.8-6.5, and nitrifying bacteria slow dramatically below 7.0. The compromise sits at 6.8-7.2. Watch the natural acidification drift — nitrification releases hydrogen ions — and correct gently with potassium hydroxide or calcium carbonate." },
        { type: "paragraph", text: "Temperature and dissolved oxygen interact: warm water holds less O2 while bacteria and fish demand more. Aerate aggressively — air stones in tanks, venturis on pumps. Test daily for a new system (ammonia, nitrite, nitrate, pH) until stable, then 2-3x weekly. Your test kit is your most important tool." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What ammonia level is dangerous to fish?", options: ["Above 50 ppm", "Above 0.02-0.05 mg/L", "Any trace at all", "Ammonia is harmless"], answerIndex: 1 },
          { question: "Why does aquaponics pH settle around 6.8-7.2?", options: ["It is arbitrary", "A compromise between fish, plants, and bacteria preferences", "Regulations require it", "Water companies set it"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fish Selection, Stocking & Welfare",
      content: [
        { type: "paragraph", text: "Choose fish by climate before preference: tilapia need 24-30°C water; trout demand below 18°C; catfish, perch, and carp tolerate wider bands. Heating costs kill more aquaponics businesses than disease does — matching species to ambient temperature is the first economics decision." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Stocking density drives everything downstream: home systems run 10-20 kg of fish per 1,000 L comfortably; commercial systems push 40-60 kg with heavy aeration and solids filtration. Overstocking means ammonia spikes, oxygen crashes, and stressed fish — the failure mode of every impatient beginner." },
        { type: "paragraph", text: "Welfare is production management: feed 1-3% of body weight daily in divided portions, remove uneaten feed after 15 minutes, quarantine new stock for 2-4 weeks, and never treat fish with medications that persist into the plant loop without isolating the tank first." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the first factor in fish selection?", options: ["Color", "Matching species temperature needs to your climate and energy budget", "Market price alone", "Name length"], answerIndex: 1 },
          { question: "What happens when systems are overstocked?", options: ["Plants grow faster", "Ammonia spikes and oxygen crashes stress or kill fish", "Nothing measurable", "Water gets cleaner"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Plant Nutrition & Deficiency Diagnosis",
      content: [
        { type: "paragraph", text: "Fish waste supplies abundant nitrogen, but aquaponic water runs naturally low in potassium, iron, calcium, and magnesium — the deficiencies that show up first. Standard supplements: chelated iron monthly, potassium hydroxide and calcium hydroxide alternating as pH buffers (adding both nutrient and correction together)." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Diagnose by pattern: interveinal yellowing on new growth signals iron; yellow leaf margins on older leaves signal potassium; tip burn in lettuce signals calcium transport issues usually caused by irregular transpiration (humidity swings) rather than actual calcium shortage." },
        { type: "paragraph", text: "Crop matching simplifies nutrition: leafy greens, herbs, and brassicas thrive on standard aquaponic profiles; fruiting crops (tomatoes, peppers) demand heavier potassium that pushes system limits — dedicated supplement dosing or separate fertigation makes them viable at commercial scale." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which nutrients are typically deficient in aquaponics?", options: ["Nitrogen", "Iron, potassium, calcium, and magnesium", "Carbon dioxide", "Oxygen"], answerIndex: 1 },
          { question: "Lettuce tip burn often indicates:", options: ["Too much sun", "A calcium transport problem from humidity swings", "Overfishing", "Excess nitrogen"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
