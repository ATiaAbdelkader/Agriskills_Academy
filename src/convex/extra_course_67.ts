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

export const extraCourse67: ExtraCourse = {
  title: "Vertical Farming & Controlled Environment Agriculture",
  description: "Master indoor and vertical farming systems — hydroponics, aeroponics, and aquaponics — to grow crops year-round with minimal water and maximum yield in controlled environments.",
  category: "Modern Agriculture",
  priceCents: 0,
  durationMinutes: 1800,
  instructor: "Dr. Kenji Tanaka",
  instructorTitle: "Controlled Environment Agriculture Specialist",
  order: 67,
  modules: [
    {
      title: "Introduction to Vertical Farming",
      content: [
        { type: "paragraph", text: "Vertical farming is the practice of growing crops in vertically stacked layers, often in controlled indoor environments. It combines technology, biology, and engineering to produce food efficiently regardless of outdoor climate or season." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Why Vertical Farming? Traditional agriculture uses 70% of global freshwater and occupies 40% of Earth's ice-free land. Vertical farms use 95% less water, require no pesticides, and produce 100-400x more per square meter than conventional farming." },
        { type: "paragraph", text: "Key Benefits: Year-round production, minimal water use, no pesticide dependency, reduced food miles (grow near consumers), climate-independent, and space-efficient. Challenges include high initial capital costs and energy requirements for lighting." },
        { type: "paragraph", text: "Market Growth: The global vertical farming market is projected to reach $35.3 billion by 2030 (from $5.7B in 2022). Major companies include AeroFarms, Plenty, Bowery Farming, and Infarm. The technology is maturing rapidly." },
        { type: "video", caption: "Watch: The Future of Farming — How vertical farms are transforming urban food production.", url: "https://www.youtube.com/watch?v=NtnV_gviDfY" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much less water do vertical farms use compared to conventional farming?", options: ["50% less", "75% less", "95% less", "Same amount"], answerIndex: 2 },
          { question: "What is one major challenge of vertical farming?", options: ["Too much rain", "High initial capital costs", "Requires large land area", "Cannot grow leafy greens"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Growing Systems: Hydroponics, Aeroponics & Aquaponics",
      content: [
        { type: "paragraph", text: "Hydroponics grows plants in nutrient-rich water without soil. Plants are supported by inert media like perlite, rockwool, or clay pebbles. Nutrient solution is recirculated, reducing water waste to 5-10% of soil-based farming." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Aeroponics suspends plant roots in air and mists them with nutrient solution. NASA studies show aeroponics uses 98% less water than soil farming and 40% less than hydroponics. Roots get maximum oxygen, accelerating growth by 30-50%." },
        { type: "paragraph", text: "Aquaponics combines aquaculture (fish farming) with hydroponics. Fish waste provides natural fertilizer for plants; plants filter water for fish. This symbiotic system produces both protein and vegetables with minimal external inputs." },
        { type: "paragraph", text: "System Selection: Hydroponics is simplest to start. Aeroponics offers highest yields but requires precise misting. Aquaponics is most sustainable but needs biological balance. Choose based on your crops, budget, and technical capacity." },
        { type: "note", tone: "info", text: "Deep Water Culture (DWC) is the simplest hydroponic system — roots float in oxygenated nutrient solution. Ideal for leafy greens and herbs for beginners." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which system uses the least water?", options: ["Hydroponics", "Aeroponics", "Aquaponics", "Soil-based farming"], answerIndex: 1 },
          { question: "In aquaponics, what do the fish provide to the plants?", options: ["Oxygen", "Natural fertilizer from waste", "Pest control", "Shade"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Lighting, Climate Control & Automation",
      content: [
        { type: "paragraph", text: "LED lighting is the backbone of vertical farming. Modern horticultural LEDs are tuned to specific wavelengths (red 630-660nm, blue 440-470nm) that drive photosynthesis most efficiently. LED efficiency has improved 80% since 2010." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Light Recipes: Different crops need different light spectra and durations. Leafy greens thrive under blue-heavy light (16-18 hours/day). Fruiting crops need red spectrum during flowering. UV-B exposure can increase phytonutrient content." },
        { type: "paragraph", text: "Climate Control: Temperature (18-24°C for most crops), humidity (50-70%), CO2 levels (800-1200 ppm boosts growth 30%), and airflow all require precise monitoring and control. HVAC systems are typically 30-40% of operating costs." },
        { type: "paragraph", text: "Automation: Modern vertical farms use IoT sensors, automated nutrient dosing, robotic seeding/harvesting, and AI-driven climate management. A single operator can manage 100,000+ sq ft of growing space with proper automation." },
        { type: "video", caption: "Watch: LED Lighting for Vertical Farms — Understanding light spectra and energy optimization.", url: "https://www.youtube.com/watch?v=NtnV_gviDfY" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of operating costs do HVAC systems typically represent?", options: ["10-15%", "30-40%", "60-70%", "5%"], answerIndex: 1 },
          { question: "What CO2 level boosts plant growth by approximately 30%?", options: ["400 ppm (normal air)", "800-1200 ppm", "2000-3000 ppm", "CO2 has no effect on growth"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Crop Selection & Business Models",
      content: [
        { type: "paragraph", text: "Crop Selection: Start with high-value, fast-growing crops. Leafy greens (lettuce, spinach, arugula) mature in 28-35 days. Herbs (basil, cilantro, mint) command premium prices. Microgreens reach harvest in 7-14 days and sell for $25-50/lb." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Business Models: B2B supply to restaurants and retailers (consistent volume, contracts), direct-to-consumer via subscription boxes (higher margins), production for food processing (bulk), or R&D partnerships with seed companies." },
        { type: "paragraph", text: "Economics: A well-run vertical farm can achieve 4-6 crop cycles per year per growing tier. Revenue per sq ft ranges from $50-200/year for leafy greens to $500+ for microgreens. Break-even typically requires 12-24 months." },
        { type: "paragraph", text: "Scaling Strategy: Start small (container farm or small room), prove unit economics, then scale modularly. Container farms ($80K-150K) provide a low-risk entry point. Each container produces the equivalent of 1-2 acres of outdoor farming." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many days does it take microgreens to reach harvest?", options: ["28-35 days", "60-90 days", "7-14 days", "120+ days"], answerIndex: 2 },
          { question: "What is a good entry point for starting a vertical farm?", options: ["Buy 10 acres of land", "Container farm or small room", "Build a skyscraper", "Start with outdoor farming"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Nutrient Solution Management & Water Quality",
      content: [
        { type: "paragraph", text: "In hydroponics, the nutrient solution IS the soil. Leafy greens need EC (electrical conductivity) of 1.2-1.8 mS/cm and pH 5.8-6.2; fruiting crops prefer EC 2.0-3.0. Check pH and EC daily — a drifting pH locks out nutrients even when they are present in solution." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Water source matters more than most beginners expect. Well water with high bicarbonate pushes pH up and demands acid dosing; municipal chloramine harms beneficial root microbes. RO filtration gives you a blank slate so recipes are predictable." },
        { type: "paragraph", text: "Operational discipline: dump and replace small systems every 2-3 weeks, monitor sodium buildup in recirculating loops, and keep solution temperature at 18-20°C — warmer water holds less dissolved oxygen and invites Pythium root rot." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What pH range keeps nutrients available for most hydroponic crops?", options: ["4.0-4.5", "5.8-6.2", "7.0-7.5", "8.0-8.5"], answerIndex: 1 },
          { question: "Why keep nutrient solution below 20°C?", options: ["To save electricity", "Warm water holds less oxygen and encourages root rot", "Plants grow faster in warm water", "It only affects taste"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Pest & Disease Control in Sealed Environments",
      content: [
        { type: "paragraph", text: "A sealed vertical farm has no inbound pests — until someone brings them in. The two entry points are people and plant material. Double-door entries, sticky mats, staff-only uniforms, and strict no-outside-plants rules eliminate 90% of outbreaks before they start." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "When problems appear, biological control shines indoors: predatory mites (Phytoseiulus persimilis) for spider mites, parasitic wasps (Encarsia) for whitefly, and Bacillus thuringiensis for fungus gnats. With no rain or wind, releases stay where you put them." },
        { type: "paragraph", text: "Humidity management prevents most fungal issues: keep leaves dry overnight, maintain airflow across the canopy, and watch botrytis on dense basil. Sanitize between cycles with food-safe oxidizers like peracetic acid, never persistent chemicals." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What are the main pest entry routes into a sealed farm?", options: ["Wind and rain", "People and incoming plant material", "Soil contamination", "LED lighting"], answerIndex: 1 },
          { question: "Which predator controls spider mites indoors?", options: ["Ladybugs only", "Phytoseiulus persimilis mites", "Nematodes", "Parasitic wasps"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
