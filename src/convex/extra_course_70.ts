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
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Profitable Species: Oyster mushrooms (easiest, $8-15/lb), Shiitake ($12-20/lb), Lion's Mane ($15-25/lb), Reishi ($20-40/lb dried), and Wine Caps ($10-18/lb). Each has different substrates, temperatures, and growing conditions." },
        { type: "paragraph", text: "Market Opportunity: The global mushroom market is $60B+ and growing 8% annually. Local gourmet mushrooms sell for $10-25/lb at farmers markets. Medical mushroom extracts (Reishi, Chaga, Cordyceps) command $30-80/oz." },
        { type: "paragraph", text: "The Mushroom Life Cycle: Spores → Mycelium (colonization) → Primordia (pinning) → Fruiting body (harvest). Understanding each stage is essential for controlling yield and quality." },
        { type: "video", caption: "Watch: Mushroom Farming Basics — The lifecycle and why fungi are the future of sustainable protein.", url: "https://www.youtube.com/watch?v=pxLmIz8PVw8" },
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
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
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
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Harvesting: Pick mushrooms just before the veil breaks (oyster, shiitake) or at desired size. Cut cleanly at the base. Most species produce 2-3 flushes (harvests) from the same substrate, with yields decreasing each flush." },
        { type: "paragraph", text: "Contamination Management: Green mold (Trichoderma) is the #1 enemy — it outcompetes mushroom mycelium. Prevention: clean workspace, proper pasteurization, good air filtration. Once contaminated, remove and compost the block immediately." },
        { type: "paragraph", text: "Business Models: Farmers market sales ($10-25/lb), restaurant supply contracts (consistent weekly orders), dried mushroom products (long shelf life, premium pricing), mushroom extracts and supplements, and spawn sales to other growers." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many flushes can most mushroom substrates produce?", options: ["1", "2-3", "10-15", "Unlimited"], answerIndex: 1 },
          { question: "What is the most common contamination in mushroom farming?", options: ["Bacteria", "Green mold (Trichoderma)", "Insects", "Viruses"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Growing Room Environment & Fruitification",
      content: [
        { type: "paragraph", text: "Fruiting begins when mycelium is fully colonized and triggered by fresh air exchange, light, and a temperature drop. Oyster mushrooms fruit best at 15-21°C with 85-95% humidity; shiitake prefers 16-20°C after a cold shock. CO2 above 800-1,000 ppm produces long stems and tiny caps — ventilation is your yield dial." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Humidity without stagnation is the art: ultrasonic misters or wet walls maintain moisture while oscillating fans keep air moving. Pinhead mushrooms abort if humidity crashes for even a few hours — check evaporative rates twice daily in dry seasons." },
        { type: "paragraph", text: "Light needs are modest but real: 500-1,000 lux for 8-12 hours daily orients pins and develops cap color. Simple LED strips suffice. Track each flush's weight per substrate block — blocks typically yield 25-40% of wet substrate weight across three flushes." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "High CO2 levels in the growing room cause:", options: ["Faster growth", "Long stems and small caps", "Blue coloring", "Nothing"], answerIndex: 1 },
          { question: "What light level do fruiting mushrooms need?", options: ["Total darkness", "500-1,000 lux for 8-12 hours", "Direct sunlight all day", "UV lamps 24/7"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Contamination & Pest Management",
      content: [
        { type: "paragraph", text: "Green mold (Trichoderma), black pin molds, and bacterial blotch destroy more mushroom farms than bad markets do. Defense happens in layers: sterile spawn, pasteurized substrate (60-65°C for 8 hours), clean inoculation spaces, and strict facility hygiene between cycles." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Scout daily: green or black sporulation means isolate immediately — bag and remove contaminated blocks before spores spread through air handling. Bacterial blotch shows as brown slippery caps and signals overwatering or poor airflow rather than invasion." },
        { type: "paragraph", text: "Fungus gnats and phorid flies vector mold spores between rooms. Sticky traps monitor pressure; screened inlets, door sweeps, and drying-out periods between breaks break their lifecycle. Never spray insecticides on fruiting bodies — biological control and sanitation only." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Green mold contamination should be:", options: ["Ignored until harvest", "Bagged and removed immediately before spores spread", "Watered heavily", "Exposed to sunlight"], answerIndex: 1 },
          { question: "Brown slimy caps usually indicate:", options: ["Good nutrition", "Overwatering and poor airflow (bacterial blotch)", "Too much light", "Old age"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Post-Harvest, Value Addition & Markets",
      content: [
        { type: "paragraph", text: "Mushrooms keep respiring after harvest — they are living produce. Cool to 2-4°C immediately, store in breathable packaging (never sealed plastic), and expect oysters to hold 5-7 days refrigerated versus 2-3 days at room temperature. Sell within 48 hours whenever possible." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Value addition transforms thin margins: dried mushrooms sell for 5-10x fresh weight pricing with a shelf life of years; powdered blends, mushroom jerky, tinctures (lion's mane, reishi), and grow-at-home kits all capture premium segments. Drying also absorbs gluts when restaurants cancel orders." },
        { type: "paragraph", text: "Channel strategy: restaurants pay best for consistent weekly quality; farmers markets build brand and move cosmetically imperfect fruit; grocers want uniform punnets and steady volume. Spent substrate sells as compost or garden soil amendment — closing the loop adds revenue and reduces disposal costs." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must mushrooms breathe after harvest?", options: ["They photosynthesize", "They are still alive and respiring", "To dry them out", "They do not need air"], answerIndex: 1 },
          { question: "Dried mushrooms command roughly what price multiple vs fresh?", options: ["Same price", "5-10x fresh weight pricing", "Half the price", "One-quarter the price"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
