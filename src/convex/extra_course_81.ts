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
  category: "Practical Skills & Safety",
  priceCents: 0,
  durationMinutes: 30,
  instructor: "Marco Jensen",
  instructorTitle: "Agricultural Engineering Instructor",
  order: 81,
  modules: [
    {
      title: "Tractor Fundamentals and Pre-Start Checks",
      objectives: [
        "Remember — list the daily pre-start checks for a tractor.",
        "Understand — explain the systems you verify before starting (oil, coolant, tires, PTO).",
        "Apply — run a complete pre-start inspection from memory.",
        "Create — a daily checklist adapted to your own tractor.",
      ],
      content: [
        { type: "paragraph", text: "The tractor is the farm's workhorse and its most dangerous machine. Every session starts with a systematic walk-around inspection: tire condition (cuts, bulges, pressure), fluid levels (engine oil, coolant, hydraulic, transmission), leaks underneath, guards in place, mirrors and lights functional, steps free of mud and grease. A 10-minute walk-around prevents most breakdowns and all avoidable accidents." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=hfooE9FITZE",
          caption: "Tractor pre-start checks.",
          summary: "A video on tractor pre-start checks. It shows the checks to do before starting a tractor.",
        },
        { type: "code", text: "Pre-Start Walk-Around Checklist:\n\nEXTERIOR (walk clockwise from driver side):\n  [ ] Tire condition: cuts, bulges, tread wear, pressure\n  [ ] Wheel lug torque (check monthly with torque wrench)\n  [ ] Hydraulic hoses: chafe, cracks, weeping\n  [ ] Coolant level (cold engine only - check sight glass)\n  [ ] Engine oil level (check on flat ground)\n  [ ] Transmission/hydraulic fluid level\n  [ ] Air filter dust indicator (reset if orange/red)\n  [ ] Exhaust system: secure, not leaking\n  [ ] All guards and shields in place\n  [ ] Steps and handholds clean and dry\n\nOPERATOR STATION:\n  [ ] Seat position: controls reachable without stretching\n  [ ] Seatbelt fastened (ALWAYS)\n  [ ] All controls in neutral\n  [ ] PTO disengaged\n  [ ] Hydraulic remotes in neutral/float\n  [ ] 3-point hitch lowered\n  [ ] Parking brake: status known\n  [ ] Mirrors adjusted\n  [ ] Lights functional\n  [ ] Fire extinguisher present and charged" },
        { type: "paragraph", text: "Before starting: seat position adjusted so all controls are reachable without stretching, seatbelt fastened (even for short moves — most fatal incidents happen within sight of the yard), all controls in neutral, PTO disengaged, and parking brake released only when ready to move. Start the engine, let it idle 2-3 minutes in cold weather to build oil pressure before loading." },
        { type: "paragraph", text: "Know your machine's three-point linkage and hydraulic remotes before attaching anything. The three-point hitch has lower arms, top link, and optional stabilizer bars. Attachments change the tractor's center of gravity — a front loader makes the rear light (add rear ballast); a heavy rear implement makes the front light (add front weights). Understanding the stability triangle (front axle to rear wheel contact points) is essential — any force pushing the center of gravity outside this triangle causes rollover." },
        { type: "paragraph", text: "Horsepower Matching: Every implement has a minimum horsepower requirement. Using too small a tractor causes excessive wheel slip, premature clutch/transmission wear, and dangerous situations when the implement stalls. Rule of thumb: moldboard plowing needs 25-35 hp/m, disc harrowing 15-20 hp/m, rotary tillage 20-30 hp/m, seed drilling 8-12 hp/m, baling 5-8 hp/m (round) or 3-5 hp/m (square). Always match to the hardest expected condition, not the easiest." },
        { type: "note", tone: "warn", text: "The walk-around takes 90 seconds and prevents most equipment failures: check tires, fluids, belts, and leaks before you start. The most dangerous tractor is the one that was 'fine yesterday'." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Pre-Operational Checks for Tractors",
              url: "https://extension.psu.edu/pre-operational-checks-for-tractors/",
              note: "Fuel, oil, tires, brakes and walk-around checks before starting.",
            },
            {
              label: "UMASH — Farm Safety Check: Tractor Safety",
              url: "https://umash.umn.edu/farm-safety-check-tractor-safety/",
              note: "UMN ag safety checklist for pre-operational inspection.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When is the seatbelt required?", options: ["Never on flat ground", "Only on roads", "Always - most fatal incidents happen during short low-speed moves", "Only with loaders"], answerIndex: 2 },
          { question: "What must be checked before starting the engine?", options: ["Fuel price", "Weather app", "Radio volume", "Controls in neutral, PTO disengaged, brake status known"], answerIndex: 3 },
          { question: "What happens when a front loader is attached without rear ballast?", options: ["The rear becomes dangerously light, increasing rollover risk", "The tractor gains speed", "Fuel consumption decreases", "Nothing changes"], answerIndex: 0 },
          { question: "How much horsepower per meter is needed for moldboard plowing?", options: ["50-60 hp/m", "25-35 hp/m", "15-20 hp/m", "8-12 hp/m"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "PTO Safety and Implement Connection",
      objectives: [
        "Remember — recall the main PTO hazards and shaft speeds (540/1000 rpm).",
        "Understand — why entanglement and shear points make PTO the deadliest attachment point.",
        "Apply — connect and disconnect implements with guards and shields in place.",
        "Analyze — spot unsafe PTO conditions before they cause an incident.",
      ],
      content: [
        { type: "paragraph", text: "The power take-off (PTO) shaft delivers rotary power at 540 or 1,000 rpm — it can wrap clothing around itself in a fraction of a second. PTO entanglement remains one of agriculture's most gruesome and entirely preventable injury categories. Every year, approximately 100 PTO-related fatalities occur in the US alone. The guard stays on and intact, always." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=AIyoYCqpsGo",
          caption: "PTO safety on the farm.",
          summary: "A farm safety video on PTO safety. It shows how to connect and work around a power take-off safely.",
        },
        { type: "code", text: "PTO Safety Rules (non-negotiable):\n\n1. NEVER step over a rotating shaft (walk around)\n2. Guard stays on and intact - always\n3. Engine off, key out, PTO disengaged for connection/disconnection\n4. Wait for FULL stop (up to 30 seconds after engine stop)\n5. Never wear loose clothing near PTO\n6. Keep all shields and master shield in place\n7. Never attempt to unclog, adjust, or clear while running\n8. No riders - ever - on PTO-driven implements\n\nPTO Speed Comparison:\n  540 rpm: Standard for most implements, 6-spline shaft\n           Tip speed at shaft surface: ~4.5 m/s\n           Entanglement time: <0.5 seconds\n  1000 rpm: Heavy-duty implements, 21-spline or 1-3/8\" smooth\n             Tip speed at shaft surface: ~8.0 m/s\n             Entanglement time: <0.25 seconds\n\nA human finger cannot be withdrawn from a rotating shaft.\nFabric wraps instantly. Hair wraps instantly.\nThere is no 'almost safe' around a spinning PTO." },
        { type: "paragraph", text: "Connection procedure: engine off, key removed from ignition, PTO disengaged. Match the master shield to the tractor stub shaft, secure the locking collar by hand-checking it (audible click), attach the safety chain to a fixed point on the tractor (not the guard itself — the chain must restrain the guard if it detaches), and check driveline length at full operating position — an over-long shaft bottoms out and destroys itself; an under-length shaft disconnects under load and becomes a projectile." },
        { type: "paragraph", text: "Driveline Phasing: The universal joints on a PTO shaft must be in-phase (yokes in the same plane) to cancel vibration. If you replace a universal joint, mark the shaft orientation before disassembly. Out-of-phase U-joints create severe vibration that accelerates wear on both the implement and tractor PTO bearing, and can cause catastrophic failure at 1,000 rpm." },
        { type: "note", tone: "warn", text: "A PTO shaft spins at 540 rpm — that's nine wraps of clothing per second. Shielding is not optional: master shields and driveline guards are the difference between a close call and a life-changing injury. Never step over a running shaft; walk around it." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Power Take-Off (PTO) Safety",
              url: "https://extension.psu.edu/power-take-off-pto-safety/",
              note: "Master shields, driveline guarding and entanglement prevention.",
            },
            {
              label: "AgSafety Extension — Power Take-Off Safety",
              url: "https://ag-safety.extension.org/power-take-off-safety/",
              note: "National eXtension resource on PTO stub and shaft protection.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When do you connect or adjust a PTO-driven implement?", options: ["Engine idling", "Engine off, key out, PTO disengaged", "PTO at half speed", "Whenever convenient"], answerIndex: 1 },
          { question: "What happens if the driveshaft is too long?", options: ["It saves fuel", "Nothing", "It bottoms out and destroys itself", "It runs faster"], answerIndex: 2 },
          { question: "Why must PTO universal joints be in-phase?", options: ["It is a legal requirement", "To increase torque", "To save fuel", "Out-of-phase joints cause severe vibration and potential catastrophic failure"], answerIndex: 3 },
          { question: "What is the approximate tip speed of a 1,000 rpm PTO shaft at its surface?", options: ["1.0 m/s", "4.5 m/s", "8.0 m/s", "15.0 m/s"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Rollover Prevention and Tractor Stability",
      objectives: [
        "Understand — explain how center of gravity, slope, and speed cause rollovers.",
        "Apply — operate on slopes with safe techniques (gear down, wheels on the high side).",
        "Analyze — assess field, road, and ditch hazards before working them.",
        "Evaluate — judge when a slope is too dangerous to work with the available equipment.",
      ],
      content: [
        { type: "paragraph", text: "Tractor rollovers are the leading cause of farm fatalities worldwide — approximately 130 deaths per year in the US. Two types: side rollovers (driving across slopes, sharp turns at speed, hitch loads too high) and rear rollovers (hitching above the drawbar, sudden clutch release from a stuck position, backward run down steep grades). A rear rollover can occur in less than 0.75 seconds — too fast for any human reaction." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=PsoTEhrJQbU",
          caption: "Tractor safety training — preventing tractor rollovers.",
          summary: "Tractor safety training on preventing rollovers. It covers stability and the habits that prevent tractors from tipping.",
        },
        { type: "code", text: "Rollover Physics and Prevention:\n\nSTABILITY TRIANGLE:\nFront axle ──────────── Right rear wheel\n   \\\n    \\  Center of gravity\n     \\\nLeft rear wheel\n\nIf center of gravity moves outside this triangle: ROLLOVER.\n\nSIDE ROLLOVER triggers:\n  - Driving across slopes >10 degrees (most common)\n  - Sharp turns at speed on uneven ground\n  - High center of gravity (loaded loader, tall implements)\n  - Soil giving way at edges (ditches, embankments)\n\nREAR ROLLOVER triggers:\n  - Hitching above drawbar height (Creates leverage)\n  - Stuck implement + sudden clutch release\n  - Backing down steep grade + brakes\n  - Front loader lifting heavy load on incline\n\nPrevention Rules:\n  1. NEVER hitch above drawbar height\n  2. Drive UP and DOWN slopes (not across)\n  3. Reduce speed before turning or uneven ground\n  4. Avoid ditch edges and embankments\n  5. If stuck: back out slowly, never rock with clutch drops\n  6. Reduce speed with heavy loads on slopes\n  7. Front loader: lower load before traveling\n  8. Know your slope angle (smartphone inclinometer app)" },
        { type: "paragraph", text: "Non-negotiable rules: Never hitch anything above the drawbar height. The drawbar is the lowest hitch point specifically designed to keep pulling forces below the rear axle — hitching higher creates a rotational moment that lifts the front wheels and can initiate a rear rollover. Drive up and down slopes rather than across them wherever possible, reduce speed before turning or on uneven ground, and avoid ditches and embankment edges — soil gives way without warning, especially after rain." },
        { type: "paragraph", text: "ROPS (Roll-Over Protective Structure) plus a fastened seatbelt is the single proven life-saving combination. ROPS without the seatbelt leaves you exposed outside the protective zone — the tractor rolls over you instead of over the structure. Older tractors without ROPS should be retrofitted; kits exist for most models and cost $500-1,500 — far less than the cost of a fatality. In countries without ROPS requirements, rollover deaths are 8-10x higher than in countries with mandatory ROPS." },
        { type: "code", text: "Slope Safety Guidelines:\n\nSlope Angle | Risk Level  | Action Required\n------------|-------------|----------------------------------\n0-5 deg     | Low         | Normal operation, standard caution\n5-10 deg    | Moderate    | Reduce speed 20-30%, avoid turns\n10-15 deg   | High        | Reduce speed 50%, drive straight\n15-20 deg   | Very High   | Special low-CG tractor only\n20+ deg     | Extreme     | DO NOT operate standard tractor\n\nMeasuring Slope: Use a smartphone inclinometer\n  iPhone: open Compass app, swipe left\n  Android: download 'Bubble Level' or similar\n  Place phone on flat surface of tractor hood\n\nRetrofit Cost vs Fatality Cost:\n  ROPS kit: $500-1,500 + installation\n  Average fatality cost to family: $1.2M+ (economic)\n  ROI: Incalculable" },
        { type: "note", tone: "warn", text: "ROPS plus a seat belt is 99% effective at preventing rollover deaths — but only when the tractor has them and you use both. On slopes, keep heavy loads low and slow down: half of all rollovers happen at speeds under 10 mph." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Preventing Tractor Rollover",
              url: "https://extension.psu.edu/preventing-tractor-rollover/",
              note: "ROPS + seat belt are 99% effective at preventing rollover deaths.",
            },
            {
              label: "Ohioline AEX-892256 — Rollovers & ROPS",
              url: "https://ohioline.osu.edu/factsheet/aex-892256",
              note: "Rollover physics, risk factors and ROPS retrofit programs.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What causes most rear rollovers?", options: ["Rain", "Hitching above drawbar height or sudden clutch release when stuck", "Old fuel", "Flat tires"], answerIndex: 1 },
          { question: "How should you cross steep slopes?", options: ["Up and down where possible, slowly", "In reverse", "Sideways in neutral", "Across the slope at speed"], answerIndex: 0 },
          { question: "Why is a seatbelt required even with a ROPS?", options: ["Legal formality only", "Without it, you can be thrown outside the protective zone during a rollover", "To prevent fatigue", "It helps with steering"], answerIndex: 1 },
          { question: "At what slope angle does a standard tractor become extremely dangerous?", options: ["Only at 30+ degrees", "15-20 degrees", "10 degrees", "5 degrees"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Field Operation and Implement Efficiency",
      objectives: [
        "Understand — how gear, speed, and implement settings interact.",
        "Apply — set depth, width, and operating speed for the job and field conditions.",
        "Analyze — read field conditions and adjust to avoid compaction and poor work.",
        "Evaluate — compare efficiency and fuel use across operating choices.",
      ],
      content: [
        { type: "paragraph", text: "Efficient fieldwork starts with planning: match implement width to tractor horsepower using established power requirements. Overloading burns fuel and accelerates wear; under-loading wastes passes and time. Use field maps to plan headland turns, track spacing, and obstacle avoidance before starting — mid-field problem-solving costs 15-25% of productivity." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Qr50cmUaB6s",
          caption: "Are you doing it right? Tilling with a tractor.",
          summary: "A video that asks if you are tilling correctly with a tractor. It shows how to set up and use a tiller for field work.",
        },
        { type: "code", text: "Implement Horsepower Requirements:\n\nOperation               | HP per meter width | HP per foot\n------------------------|--------------------|------------\nMoldboard plowing       | 25-35              | 7.6-10.7\nDisc harrowing          | 15-20              | 4.6-6.1\nRotary tillage          | 20-30              | 6.1-9.1\nSeed drilling (no-till) | 15-25              | 4.6-7.6\nSeed drilling (tilled)  | 8-12               | 2.4-3.7\nBroadcast seeding       | 3-5                | 0.9-1.5\nRound baling            | 5-8 hp/baler       | N/A\nSquare baling           | 3-5 hp/baler       | N/A\nSpraying                | 2-3                | 0.6-0.9\nMowing (rotary)         | 5-8                | 1.5-2.4\nFlail mowing            | 8-12               | 2.4-3.7\n\nExample: 3-meter disc harrow needs 45-60 HP minimum.\nAlways match to hardest expected condition." },
        { type: "paragraph", text: "GPS Guidance and Overlap Control: Modern GPS auto-steer systems achieve 2-3 cm RTK accuracy, reducing overlap waste from 10-15% (visual guidance) to 1-3%. For a 100-hectare farm, reducing overlap from 10% to 3% saves: 7 hectares of seed ($350-700), 7 hectares of fertilizer ($1,400-3,500), and 7 hectares of fuel ($210-420). A basic light-bar system costs $1,000-3,000 and pays back in 1-2 seasons. Full RTK auto-steer costs $8,000-15,000 but adds precision planting and controlled traffic farming benefits." },
        { type: "paragraph", text: "Wheel Slip Management: Optimal wheel slip is 8-12% for rear-wheel-drive tractors, 3-8% for four-wheel-drive. Below optimal: the tractor is over-ballasted (excess weight compacts soil, wastes fuel carrying dead weight). Above optimal: tires are spinning, burning fuel, digging ruts, and wearing rubber. Measure slip by counting wheel revolutions over a measured distance: at zero load, count revolutions over 100 meters; under working load, if you get 108 revolutions instead of 100, slip is 8%." },
        { type: "paragraph", text: "Tire Pressure Management: Proper inflation is the single cheapest performance improvement. Lower pressure increases the footprint, distributing weight over more soil (less compaction) and improving traction. A 20% reduction in tire pressure can increase footprint area by 30-40%. Use the tire manufacturer's load-inflation tables — radial agricultural tires often operate at 0.8-1.2 bar (12-17 psi), far below road vehicle pressures. Increase pressure 0.2-0.3 bar for road travel to prevent excessive sidewall flex and heat buildup." },
        { type: "note", tone: "info", text: "Efficiency is planned, not discovered: match implement width to tractor power, calibrate the drill before planting rather than after, and use guidance to cut overlap. A 5% overlap saving on a large acreage pays for the guidance system in one season." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UMN Extension — Planting Equipment Calibration",
              url: "https://extension.umn.edu/agriculture/crop-production/small-grains/planting-equipment-calibration",
              note: "Calibrating grain drills and air seeders for accurate seeding rates.",
            },
            {
              label: "Penn State — Calibration of Grain/Seed Drills",
              url: "https://extension.psu.edu/calibration-of-grain-seed-drills/",
              note: "The 200-foot calibration method for drill output.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the optimal wheel slip range?", options: ["0%", "8-12%", "30-40%", "50%+"], answerIndex: 1 },
          { question: "Why does overlap matter?", options: ["Regulations require overlap", "Looks professional", "Overlap wastes seed, fertilizer, and fuel by 5-10%", "It improves germination"], answerIndex: 2 },
          { question: "What happens with wheel slip well below 8%?", options: ["Fuel consumption drops", "Tires last longer", "Maximum efficiency", "The tractor is over-ballasted, causing excess soil compaction and wasted fuel"], answerIndex: 3 },
          { question: "How much can reducing overlap from 10% to 3% save in fertilizer alone on 100 hectares?", options: ["$1,400-3,500", "$10,000-15,000", "No savings", "$100-200"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Hydraulics, Three-Point Hitch, and Attachments",
      objectives: [
        "Remember — recall how flow and pressure drive hydraulic functions.",
        "Understand — how the three-point hitch and its categories match implements.",
        "Apply — hitch, level, and attach implements correctly.",
        "Analyze — diagnose common hydraulic faults from symptoms.",
      ],
      content: [
        { type: "paragraph", text: "The hydraulic system is the tractor's muscle — powering the three-point hitch, steering, brakes, remote cylinders, and loader. Understanding hydraulic basics prevents expensive failures: hydraulic fluid operates at 150-300 bar (2,000-4,000 psi), hot fluid can cause severe burns, and a leak under pressure can inject fluid through skin requiring surgical removal." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pQGwNXFz8OY",
          caption: "The basics of tractors — understanding the three-point hitch.",
          summary: "An explainer on the tractor three-point hitch. It covers the parts of the hitch and how to attach implements.",
        },
        { type: "code", text: "Three-Point Hitch Categories:\n\nCategory | Pin Spacing  | Top Link Pin | Hitch Pin | Typical HP\n---------|-------------|--------------|-----------|----------\nI        | 685 mm      | 19.1 mm      | 15.9 mm   | 20-45 HP\nII       | 825 mm      | 25.4 mm      | 19.1 mm   | 40-100 HP\nIIIN     | 875 mm      | 31.8 mm      | 25.4 mm   | 80-220 HP\nIII      | 914 mm      | 31.8 mm      | 25.4 mm   | 80-220 HP\nIV       | 1018 mm     | 37.5 mm      | 31.8 mm   | 120-400+ HP\n\nNEVER mix categories with adapters - wrong pin\ndiameter means the implement can detach under load.\n\n3-Point Hitch Controls:\n  Position control: Raise/lower to fixed position\n  Draft control: Automatically adjusts depth under\n    varying load (plowing through hard/soft patches)\n  Lift speed: Adjust for heavy vs light implements\n  Lowering rate: Controls drop speed (shock loading)\n  Top link: Adjusts implement angle (pitch)\n  Stabilizer bars: Limit lateral sway" },
        { type: "paragraph", text: "Hydraulic Maintenance: Check fluid level weekly with the engine running and hydraulic at operating temperature (fluid expands when hot — cold readings are 1-2 liters low). Change hydraulic filter every 500-1,000 hours or when the bypass indicator trips. Use only the manufacturer-specified fluid type — mixing brands or types can cause seal degradation and varnish buildup. Contamination is the #1 killer of hydraulic systems: even invisible particles (10-20 microns) score pump surfaces and cause internal leakage." },
        { type: "paragraph", text: "Quick-Hitch Systems: Category II and III quick-hitches save enormous time connecting implements but have a critical safety requirement: the implement must be compatible. Non-compatible implements (missing hooks, wrong angles) can detach unexpectedly. Always verify the implement is fully locked (visual and audible confirmation) and test-lift 6 inches before raising fully. Never work under a quick-hitch raised implement — use a safety stand." },
        { type: "note", tone: "info", text: "Hydraulics run at 1,500–3,000 psi — a pinhole leak can inject fluid through skin. Relieve pressure before servicing, and match hitch categories to implement pins: a Category 2 implement on a Category 1 hitch fails exactly when you need it most." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Messick's — What Adjustments Can You Make to Your Three-Point Hitch?",
              url: "https://www.messicks.com/school/what-adjustments-can-you-make-to-your-three-p",
              note: "Top link, side links and category sizing explained.",
            },
            {
              label: "Preferred Equipment — Tractor 3-Point Hitch System Explained",
              url: "https://preferredequipmentllc.com/blog/tractor-3-point-hitch-system-explained",
              note: "Hitch geometry and leveling adjustments for implements.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "At what pressure does a typical tractor hydraulic system operate?", options: ["100-200 psi", "2,000-4,000 psi (150-300 bar)", "10,000+ psi", "10-20 psi"], answerIndex: 1 },
          { question: "Why is hydraulic fluid contamination so dangerous to the system?", options: ["It has no effect", "It changes color", "Particles as small as 10-20 microns score pump surfaces and cause internal leakage", "It causes overheating"], answerIndex: 2 },
          { question: "Why should you never work under a raised quick-hitch implement?", options: ["It blocks light", "Regulations prohibit it", "It is uncomfortable", "Hydraulic pressure can drop suddenly, causing the implement to fall"], answerIndex: 3 },
          { question: "How often should hydraulic fluid level be checked?", options: ["Weekly, with engine running and hydraulic at operating temperature", "Never - it is sealed", "Only when changing filters", "Once a year"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Maintenance Schedules and Seasonal Storage",
      objectives: [
        "Remember — list the maintenance intervals that keep machinery reliable.",
        "Apply — build a seasonal maintenance schedule from the operator's manual.",
        "Evaluate — weigh the cost of neglect against preventive maintenance.",
        "Create — a seasonal storage plan that protects equipment between uses.",
      ],
      content: [
        { type: "paragraph", text: "Machinery lives or dies on lubrication discipline. Grease points daily during season — a $5 grease cartridge protects a $500 bearing. Follow the manufacturer's lubrication chart exactly: different points require different grease types (lithium, molybdenum, calcium), frequencies (10-hour, 50-hour, 100-hour), and quantities (1-3 pumps). Over-greasing is almost as harmful as under-greasing — excess grease forces past seals, attracting dirt and moisture." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=FZJn4QNtfDE",
          caption: "Tractor daily pre-operation checklist and maintenance.",
          summary: "A video on the daily tractor pre-operation checklist and maintenance. It shows what to check each day and how to keep the tractor in good condition.",
        },
        { type: "code", text: "Maintenance Schedule by Hours of Operation:\n\nEVERY 10 HOURS (daily in season):\n  [ ] Grease all zerks per lubrication chart\n  [ ] Check engine oil level\n  [ ] Check coolant level (cold engine)\n  [ ] Clean air filter (tap out dust, do not wash paper element)\n  [ ] Check tire pressure and condition\n  [ ] Inspect for leaks (hydraulic, coolant, fuel, oil)\n  [ ] Check PTO guard condition\n  [ ] Test brakes and lights\n\nEVERY 50 HOURS:\n  [ ] Change engine oil and filter\n  [ ] Check battery electrolyte level\n  [ ] Grease PTO shaft universal joints\n  [ ] Check brake adjustment\n  [ ] Inspect fan belt tension\n\nEVERY 200 HOURS:\n  [ ] Replace fuel filter(s)\n  [ ] Replace hydraulic filter\n  [ ] Check front axle oil level\n  [ ] Check transmission oil level\n  [ ] Inspect coolant condition (test antifreeze strength)\n  [ ] Check steering play\n\nEVERY 500 HOURS:\n  [ ] Replace air filter element\n  [ ] Check valve clearances\n  [ ] Flush cooling system (every 2 years)\n  [ ] Replace hydraulic fluid (every 1000 hrs or annually)\n\nANNUAL:\n  [ ] Professional inspection of PTO and hitch\n  [ ] Wheel lug torque check\n  [ ] Hydraulic hose replacement (age 5+ years)" },
        { type: "paragraph", text: "End-of-Season Storage Protocol: (1) Clean thoroughly — crop residue attracts moisture, rodents, and insects that damage wiring and hoses. Pressure wash undercarriage, engine bay, and cab. (2) Top up fuel and add fuel stabilizer (Sta-Bil or equivalent) — diesel fuel degrades in 6-12 months, forming algae and varnish that clog injectors. (3) Grease all points to displace water from bearings. (4) Store implements on blocks to unload tires and spring tines (prevents flat spots and spring fatigue). (5) Remove batteries or keep on trickle maintainers ($20-50 investment prevents $150-300 battery replacement). (6) Record all services done and faults found in the maintenance log." },
        { type: "paragraph", text: "Troubleshooting Common Issues: (1) Engine hard-start in cold weather: glow plugs or block heater failure, fuel gelling (use winter additive below -5C), weak battery (test with load tester). (2) Hydraulic hitch won't hold position: worn lift cylinder seals, low fluid, air in system (bleed by cycling hitch 20 times). (3) Excessive wheel slip despite ballast: tire pressure too high for conditions, ground too wet, implement set too deep. (4) PTO shaft vibrates: U-joint worn or out of phase, implement imbalance, wrong PTO speed selected. Keep a troubleshooting journal — patterns emerge that save diagnostic time." },
        { type: "note", tone: "info", text: "Lubrication is the cheapest repair you will ever buy: one grease cartridge protects a $500 bearing. Winterize correctly — fuel stabilizer, battery tender, cleaned radiator — and spring startup costs drop to zero." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Preparing and Storing Farm Equipment for Winter",
              url: "https://extension.psu.edu/preparing-and-storing-farm-equipment-for-winter/",
              note: "Fuel treatment, oil changes, battery care and storage prep.",
            },
            {
              label: "Farm Bureau Financial — How to Winterize Your Farm Equipment",
              url: "https://www.fbfs.com/learning-center/how-to-winterize-your-farm-equipment",
              note: "Practical seasonal checklist for machinery longevity.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is a burst hydraulic hose dangerous?", options: ["Noise", "High-pressure fluid (2,000-4,000 psi) can inject through skin", "Fluid is flammable only", "It is not dangerous"], answerIndex: 1 },
          { question: "Why store implements on blocks during off-season?", options: ["Tradition", "Prevents theft", "Unloads tires and spring tines during storage, preventing flat spots and fatigue", "Easier painting"], answerIndex: 2 },
          { question: "Why is over-greasing zerks harmful?", options: ["It increases friction", "It attracts beneficial insects", "It wastes money only", "Excess grease forces past seals, attracting dirt and moisture that accelerates wear"], answerIndex: 3 },
          { question: "What should be done to diesel fuel before seasonal storage?", options: ["Top up fuel and add stabilizer to prevent algae and varnish formation", "Mix with gasoline", "Nothing - diesel stores indefinitely", "Drain the tank completely"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    }
  ]
};
