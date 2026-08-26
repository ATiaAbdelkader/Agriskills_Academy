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

export const extraCourse80: ExtraCourse = {
  title: "Hydroponic Nutrient Solutions & Water Chemistry",
  description: "Master the chemistry behind soilless growing — mixing, balancing, and monitoring nutrient solutions for maximum yield and plant health in hydroponic systems.",
  category: "Modern Agriculture",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Dr. Elena Marchetti",
  instructorTitle: "Hydroponics Research Scientist",
  order: 80,
  modules: [
    {
      title: "Water Quality: The Foundation of Hydroponics",
      content: [
        { type: "paragraph", text: "In hydroponics, water IS the growing medium. Source water chemistry determines everything downstream: which nutrients you can dose, pH stability, and clogging risk. Start every system design with a full water analysis — alkalinity, hardness, EC, chloride, sodium, boron, iron, and bicarbonates." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Alkalinity (not just pH) is the master variable. Bicarbonates resist pH change, forcing constant acid addition. Water above 150 ppm CaCO3 alkalinity should be treated with reverse osmosis or acid injection. Sodium and chloride accumulate over time in recirculating systems — above 50-70 ppm Na, plants suffer even when nutrients are perfect." },
        { type: "paragraph", text: "Hard water is not bad water — it contributes calcium and magnesium free of charge. But it also carries bicarbonates. The practical rule: if your source water has more than ~40 mg/L calcium already available, reduce the calcium nitrate in your recipe accordingly, or you will push EC up without feeding anything useful." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is alkalinity more important than raw pH in hydroponic water?", options: ["It determines water color", "Bicarbonates buffer against pH change and drive acid demand", "It affects pump speed", "It controls light absorption"], answerIndex: 1 },
          { question: "At roughly what sodium level do plants begin to suffer in recirculating systems?", options: ["5-10 ppm", "50-70 ppm", "500-700 ppm", "Sodium never matters"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Essential Elements & Recipe Design",
      content: [
        { type: "paragraph", text: "Plants need 14 mineral elements from solution: macronutrients N, P, K, Ca, Mg, S and micronutrients Fe, Mn, B, Zn, Cu, Mo, Cl, Ni. A complete recipe specifies each element's concentration in mg/L (ppm) at a target EC — not just 'fertilizer amounts', but actual elemental delivery." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Reference targets for fruiting crops (tomato/pepper): N 150-200, P 40-50, K 300-350, Ca 150-200, Mg 40-60 mg/L. Leafy greens run leaner: N 100-150, K 150-210, Ca 80-120, Mg 30-50. Iron must be supplied as chelate (Fe-EDTA or Fe-DTPA; Fe-EDDHA for high-pH situations) because free iron precipitates instantly." },
        { type: "paragraph", text: "Concentrated stock solutions must be split into two tanks: A-tank holds calcium nitrate; B-tank holds everything else (sulfates, phosphates, chelates). Mix A and B together concentrated and you get insoluble calcium phosphate and calcium sulfate precipitates that lock up your nutrients and clog emitters." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why are stock solutions split into A and B tanks?", options: ["To save space", "Calcium concentrated with sulfates/phosphates forms insoluble precipitates", "Plants prefer two tanks", "Regulations require it"], answerIndex: 1 },
          { question: "Which form of iron stays available at higher pH?", options: ["Iron sulfate", "Iron filings", "Chelated iron such as Fe-EDDHA", "Iron oxide"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "pH, EC Management & Daily Monitoring",
      content: [
        { type: "paragraph", text: "pH controls nutrient availability more than concentration does. The working window for most hydroponic crops is 5.5-6.5. Outside it, iron, manganese, and phosphorus lock out above pH 7 while manganese becomes toxic below 5. Calibrate pH meters weekly — drift is the number one cause of phantom deficiencies." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "EC (electrical conductivity) approximates total dissolved salts. It rises when plants take up water faster than nutrients (hot, dry days) and falls when they take up nutrients faster than water (vegetative growth). Read EC trends daily and correct by topping up with fresh balanced solution rather than chasing numbers with acid or plain water." },
        { type: "paragraph", text: "Practical routine: measure pH and EC every morning from at least two points (tank and drip return). Log values — trends tell you what plants are doing before symptoms show. Replace the reservoir entirely every 2-4 weeks in small systems because nutrient ratios drift even when total EC looks right." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the typical pH working window for hydroponic crops?", options: ["4.0-5.0", "5.5-6.5", "7.0-8.0", "8.0-9.0"], answerIndex: 1 },
          { question: "Rising EC during hot weather means plants are:", options: ["Taking up nutrients faster than water", "Taking up water faster than nutrients", "Dying", "Absorbing oxygen"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "System Types & Nutrient Delivery",
      content: [
        { type: "paragraph", text: "Each delivery method imposes its own nutrient strategy. Deep water culture (DWC) tolerates weaker solutions because roots sit in unlimited volume. NFT channels need precise, low-flow film management — flow rate 1-2 L/min per channel and slopes of 2-4%. Dutch buckets and drip-to-drain forgive errors because waste solution flushes imbalances away." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Recirculating systems conserve water and fertilizer (up to 90% less water than field production) but concentrate pathogens, sodium, and root exudates over time. Mitigate with UV or ozone sterilization between cycles, sodium monitoring, and scheduled partial dumps." },
        { type: "paragraph", text: "Dissolved oxygen is a hidden yield lever: roots need 5-8 mg/L O2 in solution. Aerators, air stones, venturi injectors, or simply cascading return water back into the tank all raise DO. Warm water holds less oxygen — keep reservoirs below 24°C using insulation, buried tanks, or chillers." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What dissolved oxygen range do hydroponic roots need?", options: ["0.5-1 mg/L", "5-8 mg/L", "20-25 mg/L", "None — roots need CO2"], answerIndex: 1 },
          { question: "Why do recirculating systems need sterilization between cycles?", options: ["To warm the water", "Pathogens, sodium, and root exudates concentrate over time", "To raise pH permanently", "They don't need it"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Deficiency Diagnosis & Troubleshooting",
      content: [
        { type: "paragraph", text: "Diagnose systematically: symptom location first. Older leaves showing problems point to mobile elements (N, P, K, Mg) — the plant robs old growth to feed new. New growth distorted or yellow points to immobile elements (Ca, Fe, B) because they cannot relocate once deposited." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Classic patterns: interveinal yellowing on OLD leaves = magnesium; on NEW leaves = iron. Purple undersides = phosphorus (or simply cold roots — P uptake stops below 15°C root zone). Tip burn on lettuce = calcium transport failure, usually caused by low transpiration (high humidity, still air) rather than low calcium in solution." },
        { type: "paragraph", text: "The professional workflow: verify meter calibration → check pH → check EC vs target → inspect roots (brown/slmy = root disease, treat before changing recipes) → only then adjust the nutrient formula. Changing the recipe to fix an environmental problem is the most common and expensive beginner mistake." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Yellowing between veins on NEW leaves indicates:", options: ["Nitrogen deficiency", "Iron deficiency", "Potassium excess", "Nothing diagnosable"], answerIndex: 1 },
          { question: "Lettuce tip burn despite adequate calcium usually comes from:", options: ["Too much calcium", "Poor calcium transport due to low transpiration", "Excess iron", "Cold water"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Commercial Production & Cost Control",
      content: [
        { type: "paragraph", text: "Fertilizer is typically 5-10% of hydroponic operating cost — small, but controllable. Buy salts in bulk (25 kg bags), store them dry and off concrete floors, and mix stock weekly rather than daily. Water treatment pays for itself: reverse osmosis costs energy but eliminates chronic chemistry battles." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xFQVreJvaXs",
          caption: "Business perspective.",
        },
        { type: "paragraph", text: "Track input cost per kilogram harvested, not per bag of fertilizer. Lettuce uses roughly 5-10 liters of nutrient solution per head across its life; tomatoes consume 1.5-3 liters per day at full load. These figures let you forecast chemical budgets before planting, not after." },
        { type: "paragraph", text: "Scaling checklist before expanding any system: proven crop recipe documented, water analysis current, backup dosing equipment, staff trained in meter calibration and stock mixing, and a written daily monitoring log. Systems fail from unrecorded drift, not sudden catastrophe — documentation is your cheapest insurance." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How should bulk fertilizer salts be stored?", options: ["Directly on concrete", "Dry, sealed, off the floor", "Mixed together in one bin", "In open containers"], answerIndex: 1 },
          { question: "What usually causes hydroponic system failures at scale?", options: ["Sudden catastrophes", "Unrecorded gradual drift", "Over-fertilizing once", "Using RO water"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
