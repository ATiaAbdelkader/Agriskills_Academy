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

export const extraCourse82: ExtraCourse = {
  title: "Soil Testing & Fertilizer Planning",
  description: "Read your soil like a balance sheet — sampling correctly, interpreting test results, and building nutrient plans that match crop demand without wasting money.",
  category: "Soil Science",
  priceCents: 0,
  durationMinutes: 1200,
  instructor: "Dr. Sofia Lindqvist",
  instructorTitle: "Soil Fertility Specialist",
  order: 82,
  modules: [
    {
      title: "Taking a Soil Sample That Means Something",
      content: [
        { type: "paragraph", text: "A soil test is only as good as the sample. One poorly taken core misrepresents an entire field and can drive thousands in wrong fertilizer spending. Sample at consistent depth (0-15 cm for standard tests; deeper for nitrate), between 15-25 cores per uniform zone, composited and mixed thoroughly." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Divide fields into zones by soil type, history, or yield map before sampling. Avoid unusual spots: old fence lines, manure piles, gateways, headlands where sprayers turn, and within 5 meters of field edges. Same timing each year matters too — fall versus spring samples give systematically different readings." },
        { type: "paragraph", text: "Tools: a proper sampling probe (not a spade), clean plastic bucket (metal contaminates micronutrient tests, especially zinc), labeled bags, and a field sketch or GPS points so next year's sample comes from the same place. Consistency turns single snapshots into trends you can actually manage." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many cores should a composite sample include?", options: ["1-2", "15-25", "100+", "None — one big shovel-full"], answerIndex: 1 },
          { question: "Why avoid metal buckets when sampling?", options: ["They rust", "Metal contaminates micronutrient tests like zinc", "Too heavy", "Soil sticks to them"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Reading the Test Report",
      content: [
        { type: "paragraph", text: "A standard report shows pH, organic matter, phosphorus, potassium, magnesium, calcium, and CEC (cation exchange capacity). Learn what each means before acting on it: pH drives nutrient availability more than any other number; CEC indicates the soil's capacity to hold nutrients — sandy soils (low CEC) need split applications, clay soils hold more." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Interpretation thresholds differ by extraction method — Olsen P and Bray-P values are not interchangeable. Always compare against the lab's own sufficiency ranges for your region and crop, not generic internet charts. Sufficiency categories (low/optimal/high/excessive) matter more than exact numbers." },
        { type: "paragraph", text: "Watch for red flags that override fertilizer math: pH below 5.5 locks up phosphorus and mobilizes aluminum toxicity — lime first, fertilize second. Very high P with low yield signals an availability problem (compaction, cold soils) rather than a supply problem. More fertilizer will not fix a root problem." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does low CEC tell you?", options: ["The lab made an error", "Sandy soil needing split nutrient applications", "High organic matter", "Excess calcium"], answerIndex: 1 },
          { question: "At what pH does aluminum toxicity become a concern?", options: ["Below 8.0", "Around neutral 7.0", "Below ~5.5", "pH never affects toxicity"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Crop Nutrient Removal & Demand Curves",
      content: [
        { type: "paragraph", text: "Fertilizer planning starts with removal: what did the last crop take out? Approximate removal per tonne of yield — wheat grain: 20 kg N, 4 kg P2O5, 5 kg K2O. Maize grain: 16 kg N, 6 kg P2O5, 4 kg K2O. Silage and hay remove far more potassium than grain crops because the whole plant leaves the field." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Demand is not linear through the season. Cereals take most nitrogen between stem extension and flowering; potatoes peak during tuber bulking. Match application timing to uptake curves — a single large dose on low-CEC soils invites leaching losses before the crop can use it." },
        { type: "paragraph", text: "Build the plan as a budget: target yield × removal minus soil supply (test value) minus credits (manure, previous legume, irrigation water N) equals fertilizer need. Legume credit examples: alfalfa preceding corn can supply 100-150 kg N/ha; soybean typically credits less (~30-50 kg N/ha)." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do silage crops remove more potassium than grain crops?", options: ["They grow taller", "Whole-plant removal takes K stored in stalks and leaves", "Potassium floats in silage", "They don't"], answerIndex: 1 },
          { question: "What is the correct planning sequence?", options: ["Buy cheap fertilizer first", "Removal − soil supply − credits = fertilizer need", "Apply maximum allowed by law", "Copy the neighbor's rate"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fertilizer Products, Timing & Placement",
      content: [
        { type: "paragraph", text: "Choose products by cost per unit nutrient, not per bag: urea (46% N) vs ammonium sulfate (21% N + sulfur). Urea is cheapest but volatile — surface-applied urea loses N as ammonia unless incorporated or rained on within days. Ammonium sulfate costs more per N but feeds sulfur and acidifies alkaline soils." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Placement strategies: broadcasting spreads fast but leaves nutrients at the surface; banding concentrates fertilizer near roots and improves early-season efficiency by 10-30%, especially for P in cold soils; starter fertilizer (2×2 placement beside and below seed) gives seedlings a strong start; foliar feeding fixes acute micronutrient shortages only — leaves are not a root system." },
        { type: "paragraph", text: "Timing rules that pay: split nitrogen on sandy soils and irrigated crops; apply P and K based on soil test buildup/maintenance rather than annually guessing; apply lime months ahead because it works slowly; never apply N right before heavy rain forecast — denitrification and leaching erase both money and water quality." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must surface urea be incorporated quickly?", options: ["Birds eat it", "It volatilizes as ammonia gas if left on the surface", "It stains the soil", "It dissolves too slowly"], answerIndex: 1 },
          { question: "What does banded phosphorus improve?", options: ["Nothing", "Early-season P efficiency especially in cold soils", "Weed control", "Water retention"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Building a Multi-Year Fertility Program",
      content: [
        { type: "paragraph", text: "Think in rotations, not single seasons. A fertility program sequences crops so residues feed the following crop: legumes before cereals, deep-rooted crops breaking compaction for shallow-rooted ones, high-K-demand crops placed after K build-up years. Manure applied for one crop benefits the next two or three." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Long-term strategy.",
        },
        { type: "paragraph", text: "Track soil organic matter over years — it is your slow-release nutrient bank and water-holding buffer. Rising OM validates cover crops and reduced tillage; falling OM means the program mines the soil. Re-test every 3-4 years on the same zones to confirm the plan is moving numbers in the intended direction." },
        { type: "paragraph", text: "Economic close-out: fertilizer is typically 20-40% of variable cost in annual cropping. The biggest savings come from not applying what the soil already supplies — which is exactly what good sampling reveals. Over-fertilization wastes money today and creates regulation problems tomorrow (nitrate limits, P runoff rules)." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How often should zones be re-tested?", options: ["Monthly", "Every 3-4 years, same zones", "Never again", "Only after crop failure"], answerIndex: 1 },
          { question: "What is the biggest economic win in fertility management?", options: ["Buying in bulk only", "Not applying nutrients the soil already supplies", "Always using organic products", "Skipping lime"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
