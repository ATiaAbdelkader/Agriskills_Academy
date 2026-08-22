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
        { type: "paragraph", text: "Common Problems: pH swings (buffer with calcium hydroxide or potassium hydroxide), ammonia spikes (reduce feeding, add biofilter media), root rot (improve aeration), and pest outbreaks (use biological controls — no pesticides that harm fish)." },
        { type: "paragraph", text: "Integrated Pest Management: Since pesticides harm fish, use beneficial insects (ladybugs, lacewings), neem oil (fish-safe at low concentrations), companion planting, and physical barriers. Prevention through good system management is the best approach." },
        { type: "paragraph", text: "Business Models: Direct restaurant sales (premium for ultra-fresh, zero-mile produce), farmers markets, CSA subscriptions, educational tours and workshops, retail fish sales, and value-added products (fresh fish fillets, processed greens). A well-run system generates $15-40/sq ft/year." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much revenue can a well-run aquaponic system generate per square foot per year?", options: ["$1-5", "$15-40", "$100-200", "$500+"], answerIndex: 1 },
          { question: "Why can't you use conventional pesticides in aquaponics?", options: ["They are too expensive", "They harm the fish", "Plants don't need them", "They evaporate too quickly"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
