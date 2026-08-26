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

export const extraCourse81: ExtraCourse = {
  title: "Farm Machinery Operation & Safety",
  description: "Operate tractors, implements, and harvest equipment safely and efficiently — pre-start checks, PTO safety, rollover prevention, and maintenance fundamentals.",
  category: "Practical Skills",
  priceCents: 0,
  durationMinutes: 1200,
  instructor: "Marco Jensen",
  instructorTitle: "Agricultural Engineering Instructor",
  order: 81,
  modules: [
    {
      title: "Tractor Fundamentals & Pre-Start Checks",
      content: [
        { type: "paragraph", text: "The tractor is the farm's workhorse — and its most dangerous machine. Every session starts with a walk-around inspection: tires (cuts, pressure), fluid levels (engine oil, coolant, hydraulic, transmission), leaks underneath, guards in place, mirrors and lights functional, and steps free of mud and grease." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Before starting: seat position adjusted so controls are reachable without stretching, seatbelt fastened (yes, even for short moves — most fatal incidents happen within sight of the yard), all controls in neutral, PTO disengaged, and parking brake released only when ready to move." },
        { type: "paragraph", text: "Know your machine's three-point linkage and hydraulic remotes before attaching anything. Attachments change the tractor's center of gravity — a front loader makes the rear light; a heavy rear implement makes the front light. Both demand different ballast and driving behavior." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When is the seatbelt required?", options: ["Only on roads", "Always — most fatal incidents happen during short low-speed moves", "Only with loaders", "Never on flat ground"], answerIndex: 1 },
          { question: "What must be checked before starting the engine?", options: ["Radio volume", "Controls in neutral, PTO disengaged, brake status known", "Fuel price", "Weather app"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "PTO Safety & Implement Connection",
      content: [
        { type: "paragraph", text: "The power take-off shaft delivers rotary power at speeds up to 1,000 rpm — it can wrap clothing around itself in a fraction of a second. PTO entanglement remains one of agriculture's most gruesome and entirely preventable injury categories. The guard stays on and intact, always." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Connection procedure: engine off, key out of ignition, PTO disengaged. Match master shield to tractor stub shaft, secure the locking collar by hand-checking it, attach the safety chain to a fixed point (not the guard itself), and check driveline length — an over-long shaft bottoms out and destroys itself; under-length disconnects under load." },
        { type: "paragraph", text: "While operating PTO implements: never step over a rotating shaft (walk around), keep bystanders clear, and disengage the PTO and wait for full stop before clearing any blockage or making any adjustment. A stopped-looking shaft may still be winding down." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When do you connect or adjust a PTO-driven implement?", options: ["Engine idling", "Engine off and PTO disengaged", "PTO at half speed", "Whenever convenient"], answerIndex: 1 },
          { question: "What happens if the driveshaft is too long?", options: ["Nothing", "It bottoms out and destroys itself", "It runs faster", "It saves fuel"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Rollover Prevention & Tractor Stability",
      content: [
        { type: "paragraph", text: "Tractor rollovers are the leading cause of farm fatalities worldwide. Two types: side rollovers (driving across slopes, sharp turns at speed, hitch loads too high) and rear rollovers (hitching above the drawbar, sudden clutch release from a stuck position)." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Non-negotiable rules: never hitch anything above the drawbar height, drive up and down slopes rather than across them where possible, reduce speed before turning or on uneven ground, and avoid ditches and embankment edges — soil gives way without warning. If the tractor becomes stuck, back out slowly; never rock it forward with high-rev clutch drops." },
        { type: "paragraph", text: "ROPS (Roll-Over Protective Structure) plus a fastened seatbelt is the single proven life-saving combination — ROPS without the belt leaves you exposed outside the protective zone. Older tractors without ROPS should be retrofitted; kits exist for most models and cost far less than one funeral." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What causes most rear rollovers?", options: ["Rain", "Hitching above drawbar height or sudden clutch release when stuck", "Old fuel", "Flat tires"], answerIndex: 1 },
          { question: "How should you cross steep slopes?", options: ["Across the slope at speed", "Up and down where possible, slowly", "In reverse", "Sideways in neutral"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Field Operation & Implement Efficiency",
      content: [
        { type: "paragraph", text: "Efficient fieldwork starts with planning: match implement width to tractor horsepower as a rough rule (moldboard plowing needs ~25-35 hp/m, disc harrowing ~15-20 hp/m, seeding ~10 hp/m). Overloading burns fuel and accelerates wear; under-loading wastes passes and time." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Set working depth and calibration in the headland, not mid-field. Use overlap discipline: GPS guidance or foam markers cut overlap waste by 5-10%, which directly translates into seed, fertilizer, and fuel savings. Maintain consistent field speed — most implements are calibrated for a specific ground speed range." },
        { type: "paragraph", text: "Watch wheel slip: 8-12% is optimal. Below that you're over-ballasted (compaction, wasted weight); above that you're burning diesel spinning tires. Add ballast or lower tire pressure in soft conditions, and use proper tire pressure charts — radial agricultural tires often run below 1 bar." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the optimal wheel slip range?", options: ["0%", "8-12%", "30-40%", "50%+"], answerIndex: 1 },
          { question: "Why does overlap matter?", options: ["Looks professional", "Overlap wastes seed, fertilizer, and fuel by 5-10%", "It improves germination", "Regulations require overlap"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Daily Maintenance & Seasonal Storage",
      content: [
        { type: "paragraph", text: "Machinery lives or dies on lubrication discipline. Grease points daily during season per the manual's intervals — a $5 grease cartridge protects a $500 bearing. Check hydraulic hoses for chafe and weeping; a burst hose under pressure injects fluid through skin and demands immediate medical attention." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "End-of-season storage routine: clean thoroughly (crop residue attracts moisture and rodents), top up fuel and add stabilizer, grease everything to displace water, store implements on blocks to unload tires and tines, remove batteries or keep them on maintainers, and record service done plus faults found — next season's self will thank this season's self." },
        { type: "paragraph", text: "Build a simple maintenance logbook per machine: hours run, services performed, parts replaced, problems noted. Machines with documented histories sell for measurably more, and breakdown patterns become visible before they strand you mid-harvest." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is a burst hydraulic hose dangerous?", options: ["Noise", "High-pressure fluid can inject through skin", "Fluid is flammable only", "It isn't dangerous"], answerIndex: 1 },
          { question: "Why store implements on blocks?", options: ["Prevents theft", "Unloads tires and spring tines during storage", "Easier painting", "Tradition"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
