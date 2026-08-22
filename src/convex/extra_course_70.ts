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

export const extraCourse70: ExtraCourse = {
  title: "Mushroom Cultivation & Mycology",
  description: "Master the art and science of growing gourmet and medicinal mushrooms — from spawn production to substrate preparation, environmental control, and market-ready harvesting.",
  category: "Specialty Farming",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Dr. Lisa Chen",
  instructorTitle: "Mycologist & Mushroom Farming Specialist",
  order: 70,
  modules: [
    {
      title: "Introduction to Mycology & Mushroom Varieties",
      content: [
        { type: "paragraph", text: "Mycology is the study of fungi — one of the most diverse and underutilized kingdoms in agriculture. Mushrooms are the fruiting bodies of fungi, and cultivating them converts agricultural waste (straw, sawdust, coffee grounds) into high-value food and medicine." },
        { type: "paragraph", text: "Profitable Species: Oyster mushrooms (easiest, $8-15/lb), Shiitake ($12-20/lb), Lion's Mane ($15-25/lb), Reishi ($20-40/lb dried), and Wine Caps ($10-18/lb). Each has different substrates, temperatures, and growing conditions." },
        { type: "paragraph", text: "Market Opportunity: The global mushroom market is $60B+ and growing 8% annually. Local gourmet mushrooms sell for $10-25/lb at farmers markets. Medical mushroom extracts (Reishi, Chaga, Cordyceps) command $30-80/oz." },
        { type: "paragraph", text: "The Mushroom Life Cycle: Spores → Mycelium (colonization) → Primordia (pinning) → Fruiting body (harvest). Understanding each stage is essential for controlling yield and quality." },
        { type: "video", caption: "Watch: Mushroom Farming Basics — The lifecycle and why fungi are the future of sustainable protein.", url: "https://example.com/myco/intro" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which mushroom species is easiest for beginners to grow?", options: ["Reishi", "Oyster mushrooms", "Truffle", "Morel"], answerIndex: 1 },
          { question: "What do mushrooms grow on (their food source)?", options: ["Sunlight", "Water only", "Agricultural waste substrates", "Animal feed"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Spawn Production & Substrate Preparation",
      content: [
        { type: "paragraph", text: "Spawn is the 'seed' of mushroom farming — mycelium grown on grain (usually rye or millet). Quality spawn is contamination-free, vigorous, and species-appropriate. You can buy spawn or produce your own in a still air box or laminar flow hood." },
        { type: "paragraph", text: "Substrate Types: Straw (pasteurize with hot water at 65°C for 1 hour), hardwood sawdust + wheat bran (sterilize at 121°C for 2 hours), coffee grounds (use fresh, pasteurize), and supplemented hardwood blocks (for Shiitake). Each species has preferred substrates." },
        { type: "paragraph", text: "Pasteurization vs Sterilization: Pasteurization kills competing organisms at 55-80°C without sterilizing. Sterilization (autoclave, 121°C) kills everything — needed for supplemented substrates where contaminants thrive. Choose based on contamination risk." },
        { type: "paragraph", text: "Inoculation: Mix spawn into prepared substrate at 5-10% by weight. Pack into bags, buckets, or logs. Seal and store in dark conditions at species-appropriate temperature (21-27°C for most species) during colonization (2-4 weeks)." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is mushroom spawn?", options: ["Seeds", "Mycelium grown on grain", "Fertilizer", "Soil"], answerIndex: 1 },
          { question: "At what temperature should pasteurization be done?", options: ["20°C", "65°C", "100°C", "200°C"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fruiting, Harvesting & Business",
      content: [
        { type: "paragraph", text: "Fruiting Conditions: Once substrates are fully colonized, introduce fruiting triggers — fresh air exchange, humidity (80-95%), light (indirect, 12/12 cycle), and temperature drop (many species fruit at 15-21°C). Each species has specific requirements." },
        { type: "paragraph", text: "Harvesting: Pick mushrooms just before the veil breaks (oyster, shiitake) or at desired size. Cut cleanly at the base. Most species produce 2-3 flushes (harvests) from the same substrate, with yields decreasing each flush." },
        { type: "paragraph", text: "Contamination Management: Green mold (Trichoderma) is the #1 enemy — it outcompetes mushroom mycelium. Prevention: clean workspace, proper pasteurization, good air filtration. Once contaminated, remove and compost the block immediately." },
        { type: "paragraph", text: "Business Models: Farmers market sales ($10-25/lb), restaurant supply contracts (consistent weekly orders), dried mushroom products (long shelf life, premium pricing), mushroom extracts and supplements, and spawn sales to other growers." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many flushes can most mushroom substrates produce?", options: ["1", "2-3", "10-15", "Unlimited"], answerIndex: 1 },
          { question: "What is the most common contamination in mushroom farming?", options: ["Bacteria", "Green mold (Trichoderma)", "Insects", "Viruses"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
