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

export const extraCourse10: ExtraCourse = {
  category: "Practical Skills & Safety",
  title: "Sprayer Calibration & Safe Application",
  description:
    "Calibrate before you spray: nozzles, speed, and the math that keep every application on target — and every operator out of the drift.",
  priceCents: 0,
  durationMinutes: 32,
  order: 10,
  instructor: "Rafael Mwangi",
  instructorTitle: "Application Technology Specialist",
  modules: [
    {
      title: "Why calibration comes first",
      objectives: [
        "Remember — state why calibration comes before any application: label rates assume a calibrated machine.",
        "Understand — explain how a small output error compounds across hectares into wasted product and failed control.",
        "Apply — identify the early warning signs that a sprayer is out of calibration.",
        "Evaluate — rank calibration against other tasks when time is short before a spray window.",
      ],
      content: [
        {
          type: "paragraph",
          text: "An uncalibrated sprayer is a guess you pay for twice: once in wasted product, once in crop damage or failed control. Ten minutes of calibration before the season saves hours of fixing after it — and keeps every label rate honest.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Field sprayer calibration — why it matters and how to do it.",
          summary: "A University of Wisconsin guide to field sprayer calibration. It explains why calibration matters and how to check that a sprayer applies the correct rate.",
        },
        {
          type: "paragraph",
          text: "Under-dosing means the target pest or weed escapes, survives, and potentially develops resistance — you have paid for a product that failed AND created a harder problem for next season. Over-dosing burns money and may breach maximum residue limits, which blocks market access or triggers rejection at the packhouse.",
        },
        {
          type: "paragraph",
          text: "Calibration frequency is not negotiable: once at season start with new nozzles, again after any nozzle replacement, boom-width change, or if you notice inconsistent coverage in the field. Tank mixes with oil-based adjuvants can also shift nozzle output over time, so mid-season re-checks are warranted for high-value crops.",
        },
        {
          type: "list",
          items: [
            "Calibration is part of every application, not optional maintenance.",
            "Under-dosing means failed control and a second pass.",
            "Over-dosing wastes money and risks crop damage or residues.",
            "Calibrate once per season, and again after any nozzle or speed change.",
            "Oil-based adjuvants can alter flow — re-check when switching tank mixes.",
          ],
        },
        {
          type: "note",
          tone: "warn",
          text: "Most drift complaints and residue violations trace back to uncalibrated equipment, not malicious intent. Documenting your calibration makes every application defensible.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Sprayers 101 - Steps to Calibrate Your Field Sprayer",
              url: "https://sprayers101.com/steps-calibrate/",
              note: "The professional checklist: inspect, replace nozzles worn more than 10%, then catch-test - before the season and after any change.",
            },
            {
              label: "NDSU - Spray Equipment and Calibration",
              url: "https://www.ndsu.edu/agriculture/extension/publications/spray-equipment-and-calibration",
              note: "Publication on why calibration comes first, including the drift costs of skipping it - shielded booms cut drift by 50% or more.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Calibration mindset",
          passPercent: 70,
          questions: [
            {
              question: "An uncalibrated sprayer is best described as:",
              options: [
                "Not a real concern",
                "A guess you pay for twice",
                "A minor inconvenience",
                "Only a problem on large farms",
              ],
              answerIndex: 1,
            },
            {
              question: "What does under-dosing usually cause?",
              options: [
                "Nothing at all",
                "Higher yields",
                "Pest survival and potential resistance development",
                "Faster coverage",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is over-dosing also a problem?",
              options: [
                "It is cheaper per hectare",
                "It kills beneficial insects more efficiently",
                "Labels allow generous over-dosing",
                "It wastes money and risks residue violations",
              ],
              answerIndex: 3,
            },
            {
              question: "When should you re-calibrate?",
              options: [
                "After nozzle replacement, boom change, or tank mix change",
                "Only every five years",
                "When the operator feels like it",
                "Never — factory settings hold",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "The calibration math",
      objectives: [
        "Remember — list the four numbers a calibration needs: forward speed, nozzle spacing, output per nozzle, and target rate.",
        "Understand — explain why every value must share the same units before you do the arithmetic.",
        "Apply — compute the water volume your machine must deliver per hectare for a given label rate.",
        "Analyze — recompute the result when speed or nozzle size changes between passes.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The goal is output per area: how many litres you apply per hectare at your actual field speed. Measure each nozzle's output into a jug for thirty seconds at spraying pressure, convert to litres per minute, and work out the boom's total output for the area it covers per minute.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=S1gkpo33U20",
          caption: "Calibrating a tractor-pulled sprayer, step by step.",
          summary: "A step-by-step demonstration of calibrating a tractor-pulled sprayer. It shows how to measure output and work out the right settings for your sprayer.",
        },
        {
          type: "paragraph",
          text: "The core formula: Application rate (L/ha) = [nozzle output (L/min) × 6000] / [boom width (m) × speed (km/h)]. The 6000 constant converts from minutes and metres to hectares. Work the formula backwards to find the speed you need for a target rate with your nozzle output.",
        },
        {
          type: "code",
          prompt: true,
          text: "sprayer check --boom-18m --speed-8kph\n[ok] nozzle output  1.1 L/min (target 1.0–1.2)\n[ok] boom width     18 m\n[ok] speed          8 kph\n[info] application rate ≈ 92 L/ha\n[warn] re-check at field speed — GPS may differ",
        },
        {
          type: "paragraph",
          text: "Field speed is not the speedometer reading. Most tractor speedometers are optimistic by 5-15%. Measure over a known distance: drive 100 metres and time it with a stopwatch. Actual speed (km/h) = 3600 × distance (km) ÷ time (seconds). Use this real speed in the formula.",
        },
        {
          type: "note",
          tone: "info",
          text: "Speed has a larger effect than most operators realize: going 10% faster applies roughly 10% less product. If your target is 100 L/ha and you drive 9 km/h instead of 8 km/h, you apply 81 L/ha — almost 20% under the rate.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Sprayers 101 - Boom Sprayer Calibration article",
              url: "https://sprayers101.com/articles/boom-sprayers/calibration/",
              note: "Formulas, nozzle spacing and speed checks - the worked math behind litres per hectare at field speed.",
            },
            {
              label: "LSU AgCenter - Boom Sprayer Calibration",
              url: "https://www.lsuagcenter.com/topics/lawn_garden/commercial_horticulture/turfgrass/management-practices/calibration-methods/Boom-Sprayer-Calibration",
              note: "Step-by-step worked example: measure spacing, catch nozzle output and compute the application rate.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Calibration math",
          passPercent: 70,
          questions: [
            {
              question: "What is the core calibration formula solving for?",
              options: [
                "Wind speed tolerance",
                "Application rate in litres per hectare",
                "Tank pressure in bar",
                "Nozzle colour code",
              ],
              answerIndex: 1,
            },
            {
              question: "The sample readout shows an application rate of about:",
              options: ["1.1 L/ha", "8 L/ha", "92 L/ha", "18 L/ha"],
              answerIndex: 2,
            },
            {
              question: "Why measure speed with a stopwatch instead of trusting the speedometer?",
              options: [
                "Speedometers only work on tarmac",
                "GPS overrides the speedometer automatically",
                "Tractors do not have speedometers",
                "Speedometers are typically 5-15% optimistic",
              ],
              answerIndex: 3,
            },
            {
              question: "Driving 10% faster than calibrated means you apply roughly:",
              options: [
                "10% less product",
                "Double the product",
                "10% more product",
                "About the same",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Nozzle selection & wear",
      objectives: [
        "Remember — name the main nozzle types and the jobs each one suits (fine, medium, coarse, air-induction).",
        "Understand — explain why nozzle wear raises flow 10%+ before it becomes visible and how that shifts the rate.",
        "Apply — test nozzles and apply the 10% replacement rule.",
        "Evaluate — choose the right nozzle for a product, target, and drift-risk situation.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Nozzles decide droplet size, and droplet size decides coverage and drift. Fine droplets (under 200 microns) give excellent coverage but drift easily; coarse droplets (over 400 microns) resist drift but miss targets on the underside of leaves. The nozzle manufacturer's charts map nozzle type and colour code to droplet size at standard pressures.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=uspCrwiysGA",
          caption: "Nozzle selection and droplet size for coverage vs. drift.",
          summary: "A guide to choosing spray nozzles and droplet sizes. It explains the trade-off between good coverage and spray drift.",
        },
        {
          type: "paragraph",
          text: "Flat-fan nozzles produce an even triangular pattern and are the standard for broadcast spraying. They come in colours: blue (ISO 110-02, ~0.45 L/min), red (110-03, ~0.68 L/min), brown (110-04, ~0.91 L/min). Air-induction nozzles trap air bubbles inside droplets — they burst on impact, giving both coverage and drift resistance.",
        },
        {
          type: "paragraph",
          text: "A worn nozzle over-delivers by ten percent or more, but it does not wear evenly — one side wears faster, creating streaks. Replace all nozzles as a set, never one at a time. Test by collecting output from every nozzle for 30 seconds; any nozzle exceeding 5% above the set average gets replaced with the whole set.",
        },
        {
          type: "list",
          items: [
            "Air-induction nozzles cut drift with larger, air-filled droplets.",
            "Flat fans give broad, even coverage — standard for broadcast spraying.",
            "ISO colour codes standardize output rates across manufacturers.",
            "Replace nozzles as a set — mixed ages spray unevenly and create streaks.",
            "Test output from every nozzle every 100 hours of use.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Sprayers 101 - Four Rules of Nozzle Selection",
              url: "https://sprayers101.com/nozzle-choice-2/",
              note: "Droplet size, air-induction and pressure ranges - the four rules that pick the right tip for the job.",
            },
            {
              label: "NDSU - Selecting Spray Nozzles with Drift-Reducing Technology",
              url: "https://www.ndsu.edu/agriculture/extension/publications/spray-application-technology-selecting-spray-nozzles-drift-reducing",
              note: "Micron-scale droplet classes and how low-drift nozzles balance coverage against drift.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Nozzles",
          passPercent: 70,
          questions: [
            {
              question: "When drift is the primary concern, which nozzle type helps most?",
              options: [
                "Open-pipe nozzles",
                "Air-induction",
                "The oldest nozzle on the boom",
                "High-pressure fine flat fan",
              ],
              answerIndex: 1,
            },
            {
              question: "Why replace nozzles as a set?",
              options: [
                "The label requires it",
                "There is no reason to replace them",
                "Mixed-age nozzles spray unevenly and create streaks",
                "Sets are cheaper per nozzle",
              ],
              answerIndex: 2,
            },
            {
              question: "A nozzle is considered worn when its output exceeds spec by more than:",
              options: [
                "50%",
                "1%",
                "Nozzles never wear out",
                "About 10%",
              ],
              answerIndex: 3,
            },
            {
              question: "What does the ISO colour code on a nozzle indicate?",
              options: [
                "Output rate at standard pressure",
                "Recommended pesticide type",
                "Nozzle material hardness",
                "Pressure rating",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Drift & the weather",
      objectives: [
        "Remember — list the weather factors that drive drift: wind speed and direction, temperature, humidity, and inversions.",
        "Understand — explain why fine droplets travel farther and why inversions trap them at ground level.",
        "Apply — read the conditions on the day and decide spray versus no-spray with buffer logic.",
        "Evaluate — judge your responsibility and options when a neighbour or sensitive crop is downwind.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Drift is a wind problem before it is a nozzle problem. Wind over about fifteen kilometres an hour — or a temperature inversion — pushes product where it does not belong. Check the weather at the field, not at the house, and hold a buffer from water and neighbours.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=TGfgMP3iBnM",
          caption: "Spraying decisions that reduce drift.",
          summary: "RealAgriculture looks at spraying decisions that reduce spray drift. It shows how weather conditions and timing affect where spray lands.",
        },
        {
          type: "paragraph",
          text: "Temperature inversions form when a cool layer of air sits near the ground beneath warmer air above — often at dawn or dusk under clear skies. Fine droplets become trapped in the cool layer and travel kilometres sideways instead of settling. The visual tell: haze or dust hanging motionless close to the ground. If in doubt, wait an hour.",
        },
        {
          type: "paragraph",
          text: "Nozzle height above the target matters: every extra 10 cm above crop level roughly doubles drift potential because droplets have more time and air to carry them off course. Set boom height to the manufacturer's spec — typically 50 cm above the target for flat fans — and check it at the start of each field.",
        },
        {
          type: "note",
          tone: "warn",
          text: "A temperature inversion can hold fine droplets in a low layer and carry them sideways for kilometres. If the air feels still but haze hangs low, that is a red flag — wait.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Pesticide Environmental Stewardship - Pesticide Drift",
              url: "https://pesticidestewardship.org/pesticide-drift/",
              note: "What drift is, why it happens, and the buffers and conditions that keep product on target.",
            },
            {
              label: "NPIC - Pesticide Drift",
              url: "https://npic.orst.edu/reg/drift.html",
              note: "Drift basics including temperature inversions - when the air says stop even if the wind does not.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Drift",
          passPercent: 70,
          questions: [
            {
              question: "Wind above roughly what speed means stop and wait?",
              options: ["1 km/h", "15 km/h", "Any breeze is fine", "50 km/h"],
              answerIndex: 1,
            },
            {
              question: "What is the typical visual sign of a temperature inversion?",
              options: [
                "Heavy rain approaching",
                "Strong gusts lifting dust",
                "Haze or dust hanging motionless near the ground",
                "Clear blue sky with no clouds",
              ],
              answerIndex: 2,
            },
            {
              question: "Where should you check the wind before spraying?",
              options: [
                "Yesterday's forecast is sufficient",
                "Nowhere — it never matters",
                "At the farm office",
                "At the field, not the house",
              ],
              answerIndex: 3,
            },
            {
              question: "How does boom height affect drift?",
              options: [
                "Higher boom = less drift",
                "Every extra 10 cm above target roughly doubles drift risk",
                "Boom height is irrelevant to drift",
                "Lower boom increases drift",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "PPE & mixing safely",
      objectives: [
        "Remember — list the PPE and equipment required for mixing, loading, and cleaning.",
        "Understand — explain why closed transfer and proper order (water first, product second, agitate) cut exposure and incompatibility.",
        "Apply — follow the safe mixing sequence for a tank fill and the triple-rinse rinse procedure.",
        "Analyze — respond correctly to a spill, splash, or contamination event.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Read the label's PPE section before you open the container, not after. Gloves, eye protection and the listed coverings are the difference between a routine job and a clinic visit. Mix in the order the label gives, on a contained pad, and keep clean water nearby for spills and rinsing.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=wKTrNtlNK_g",
          caption: "Farm safety: proper pesticide mixing and handling.",
          summary: "An NDSU Extension farm safety video on mixing and handling pesticides. It shows the protective gear to wear and safe steps for mixing chemicals.",
        },
        {
          type: "paragraph",
          text: "The mixing order is not arbitrary: the label specifies it to prevent dangerous chemical reactions or precipitation. Typical safe order is water first, then dispersible powders, then wettable granules, then liquid concentrates, then emulsifiable concentrates, and adjuvants last. Wrong order can produce gel, heat, or toxic fumes.",
        },
        {
          type: "paragraph",
          text: "Triple-rinse every empty container: fill one-quarter full, shake vigorously, dump into the tank, repeat three times. This recovers over 99% of remaining product and makes the container safe for disposal. Puncture the container so it cannot be reused for water or food — contaminated containers have caused poisoning deaths.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never mix pesticides near a waterway, drain, or well. A single spill into a water source can contaminate drinking water for a community and carry criminal liability. Contain every mix operation.",
        },
        {
          type: "list",
          items: [
            "Check the label's PPE list before opening the product.",
            "Mix on a contained pad — never beside a drain or waterway.",
            "Add products in the order the label specifies to avoid reactions.",
            "Triple-rinse containers and add the rinsate to the tank.",
            "Puncture empty containers so they cannot be reused for water or food.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NPIC - Safe Use Practices for Pesticides",
              url: "https://npic.orst.edu/health/safeuse.html",
              note: "Label PPE, protective gear and hygiene before, during and after the job.",
            },
            {
              label: "NPIC - Minimizing Exposure at Work",
              url: "https://npic.orst.edu/health/minwork.html",
              note: "Mixing, loading and equipment-cleaning exposure: wear PPE, contain spills and wash up properly.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Safe mixing",
          passPercent: 70,
          questions: [
            {
              question: "When should you check the label's PPE list?",
              options: [
                "Before opening the product",
                "After the first symptoms appear",
                "At the end of the season",
                "Only for unfamiliar products",
              ],
              answerIndex: 0,
            },
            {
              question: "Why does the label specify a particular mixing order?",
              options: [
                "It affects tank colour",
                "To prevent dangerous chemical reactions or precipitation",
                "It is faster that way",
                "The order is optional and ignored by most operators",
              ],
              answerIndex: 1,
            },
            {
              question: "After triple-rinsing an empty container, what else must you do?",
              options: [
                "Leave it in the field",
                "Nothing — rinsing is sufficient",
                "Puncture it to prevent reuse",
                "Store it for next season",
              ],
              answerIndex: 2,
            },
            {
              question: "The primary reason to mix on a contained pad is:",
              options: [
                "To look organized",
                "To speed up the process",
                "Regulations require a pad for tax purposes",
                "To prevent any spill reaching waterways or soil",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Record keeping & verification",
      objectives: [
        "Remember — list what every application record must capture: date, field, product, rate, weather, machine.",
        "Understand — explain why records are both legal evidence and the proof that an investment worked.",
        "Apply — complete a full application record for one job.",
        "Analyze — spot the mismatch when planned rate, tank mix, and logged area do not add up.",
      ],
      content: [
        {
          type: "paragraph",
          text: "An application you did not record is an application you cannot defend. Log the product, rate, area, weather, nozzles and operator for every pass — and verify the boom pattern before you trust the whole season to it.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=TXjCXBV1Jik",
          caption: "How to calibrate a boom sprayer — then verify with the record.",
          summary: "A guide to calibrating a boom sprayer and checking the result. It shows how to confirm the application rate and keep a record of the calibration.",
        },
        {
          type: "paragraph",
          text: "Minimum record fields for every spray event: date and time, field or zone name, crop and growth stage, product and rate applied, total volume, nozzle type and condition, boom width and height, ground speed, wind speed and direction, temperature, and operator name. Add any observations — skips, overlaps, adjacent crop concerns.",
        },
        {
          type: "code",
          prompt: true,
          text: "app log --field-07 --date\n[ok] product   label rate 1.5 L/ha\n[ok] area      12.4 ha\n[ok] wind      8 km/h · fine\n[ok] nozzles   AI110-04 · new\n[ok] operator  R. Mwangi — logged",
        },
        {
          type: "paragraph",
          text: "Boom pattern verification is a simple paper test: lay a line of water-sensitive paper across the boom width, spray a short pass, and examine the pattern. Even coverage means even droplets across the full width; streaks or dry spots indicate blocked or misaligned nozzles. Run this test at the start of every field and after any nozzle change.",
        },
        {
          type: "note",
          tone: "info",
          text: "Digital records beat paper for traceability: GPS-tagged spray logs auto-capture location, and timestamps match weather station data. Simple spreadsheet templates work for small operations; dedicated farm software earns its cost above 200 hectares.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA AMS - Understanding Federal Pesticide Recordkeeping",
              url: "https://www.ams.usda.gov/rules-regulations/pesticide-records/understanding",
              note: "The federally required fields: product name, EPA registration number, amount, location, date and applicator.",
            },
            {
              label: "Pesticide Stewardship - Private Applicator Record Requirements",
              url: "https://pesticidestewardship.org/records/private-applicator-requirements/",
              note: "Additional details like wind speed and temperature that make your spray log defensible in an audit.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Records",
          passPercent: 70,
          questions: [
            {
              question: "What does a good application record prove?",
              options: [
                "What you applied, where, how, and under what conditions",
                "That you were busy",
                "Nothing at all",
                "Only the invoice amount",
              ],
              answerIndex: 0,
            },
            {
              question: "The sample log lists wind at:",
              options: ["0 km/h", "8 km/h", "Wind is not logged", "80 km/h"],
              answerIndex: 1,
            },
            {
              question: "What is the water-sensitive paper test used for?",
              options: [
                "Testing fuel quality",
                "Checking hydraulic pressure",
                "Verifying even spray coverage across the boom",
                "Measuring soil moisture",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should records include weather conditions?",
              options: [
                "Records look more complete",
                "Weather data is optional",
                "To explain yield differences next year",
                "To demonstrate safe and legal application conditions",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Practical Calibration Challenges",
      objectives: [
        "Remember — state the scoring rules: accuracy, speed, and decision quality under time pressure.",
        "Apply — solve the five calibration scenarios end to end within the challenge time.",
        "Analyze — identify which failure each scenario targets (speed error, wear, drift, mixing, records).",
        "Evaluate — review your challenge results and name the one habit that would have saved the most points.",
      ],
      content: [
        {
          type: "paragraph",
          text: "This module transforms theoretical calibration knowledge into practical skills through hands-on challenges. Inspired by AgriLearn's gamified approach, these exercises simulate real-world scenarios where you must make decisions under pressure, calculate quickly, and troubleshoot problems — the same skills needed in the field."
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=WOKNsyaZeO4",
          caption: "Calibration disk and nozzle selection — how to calibrate a sprayer and pick the right nozzle.",
          summary: "A short tutorial on using a calibration disk and nozzle selector. It shows how to calibrate a sprayer and pick the right nozzle for the job.",
        },
        {
          type: "paragraph",
          text: "Challenge 1: The Nozzle Swap. Your sprayer develops an uneven pattern — the left third of the boom applies 30% more product than the right third. You have 20 minutes before the spray window closes. Diagnose the cause (clogged nozzle? worn nozzle? pressure drop?), select the replacement nozzle type, calculate the new flow rate, and verify the pattern is uniform before resuming. This challenge tests your ability to troubleshoot quickly under time pressure."
        },
        {
          type: "paragraph",
          text: "Challenge 2: The Speed Trap. GPS shows your sprayer traveling at 12 km/h, but your calibration assumed 8 km/h. If you continue at 12 km/h, how much product are you under-dosing? What adjustment (nozzle size, pressure, or both) restores the correct rate without exceeding maximum pressure ratings? Calculate the exact nozzle orifice size needed and verify with a catch test."
        },
        {
          type: "paragraph",
          text: "Challenge 3: The Tank Mix Mystery. You need to apply a tank mix of herbicide (2 L/ha), surfactant (0.5 L/ha), and blue marker dye (0.1 L/ha) to 10 hectares. Your sprayer has a 1,000-liter tank and 15-meter boom. Calculate: total product needed, mixing order (which goes in first?), number of tank loads, and total water volume. If the surfactant is oil-based and you change nozzle type mid-season, what recalibration is needed?"
        },
        {
          type: "paragraph",
          text: "Challenge 4: The Weather Window. Wind speed is forecast to increase from 12 km/h to 25 km/h in 90 minutes. You have 40 hectares of crop protection to apply. Your sprayer does 10 ha/hour. Should you: (a) start now with standard nozzles, (b) switch to drift-reducing nozzles and start, (c) wait for a better window, or (d) reduce boom height and continue? Consider label requirements, drift risk, and crop protection efficacy in your decision."
        },
        {
          type: "paragraph",
          text: "Challenge 5: The Calibration Audit. A regulatory inspector arrives unannounced while you're spraying. They request: your last calibration records, the current nozzle sizes, your sprayer speed verification, weather conditions at the time of spraying, and the product labels. Do you have everything organized and accessible? This challenge teaches you to maintain documentation that is always inspection-ready."
        },
        {
          type: "code",
          text: "Challenge Scoring System:\n──────────────────────────────────────────────────────\nEach challenge is scored on three dimensions:\n\n1. Accuracy (40 points)\n   Correct calculations, proper nozzle selection,\n   accurate pattern verification\n\n2. Speed (30 points)\n   Time to complete: <5 min = 30, 5-10 min = 20,\n   >10 min = 10, >20 min = 0\n\n3. Decision Quality (30 points)\n   Considering all factors (drift, economics, safety),\n   documentation completeness, label compliance\n\nTotal: 100 points per challenge\nPass threshold: 70 points\nGold standard: 90+ points\n\nChallenge Difficulty Progression:\n──────────────────────────────────────────────────────\nLevel 1 (Beginner):   Challenge 1 - Nozzle Swap\nLevel 2 (Beginner):   Challenge 2 - Speed Trap\nLevel 3 (Intermediate): Challenge 3 - Tank Mix\nLevel 4 (Advanced):   Challenge 4 - Weather Window\nLevel 5 (Expert):     Challenge 5 - Audit Prep\n──────────────────────────────────────────────────────\n\nPractical Formulas:\n──────────────────────────────────────────────────────\nUnder-dosing % = ((Calculated Rate - Actual Rate) / Calculated Rate) × 100\n\nNew Nozzle Size = Current Size × sqrt(Target Rate / Current Rate)\n\nTank Mix Order:\n  1. Water (half tank)\n  2. Wettable powder / WDG\n  3. Suspension concentrate\n  4. Emulsifiable concentrate\n  5. Surfactant (oil-based last)\n  6. Top up with water\n──────────────────────────────────────────────────────\n\nDrift Risk Matrix:\nWind Speed    Nozzle Type         Boom Height   Risk\n─────────────────────────────────────────────────────\n<10 km/h     Standard            50 cm         Low\n10-15 km/h   Standard            40 cm         Medium\n10-15 km/h   LD (drift red.)     40 cm         Low\n15-20 km/h   LD (drift red.)     30 cm         Medium\n>20 km/h     Any                 Any           High (stop)",
        },
        {
          type: "list",
          items: [
            "Challenge 1 (Nozzle Swap): Diagnose uneven pattern under time pressure — tests troubleshooting speed and accuracy.",
            "Challenge 2 (Speed Trap): Calculate under-dosing from GPS speed mismatch — tests mental math and nozzle selection.",
            "Challenge 3 (Tank Mix): Order products correctly and calculate volumes — tests mixing protocol knowledge.",
            "Challenge 4 (Weather Window): Make real-time decisions about spray windows — tests risk assessment and label compliance.",
            "Challenge 5 (Audit Prep): Maintain inspection-ready documentation — tests record-keeping habits.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Sprayers 101",
              url: "https://sprayers101.com/",
              note: "Work the five challenges against the site's calibration, nozzle and drift references - the answers live in the articles.",
            },
            {
              label: "Sprayers 101 on YouTube",
              url: "https://www.youtube.com/channel/UCWCRd5BT1iLg8GRB9hmNd7g",
              note: "Video walkthroughs of calibration and maintenance to study before the hands-on challenges.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Practical Challenges",
          passPercent: 70,
          questions: [
            {
              question: "In Challenge 2, if you continue at 12 km/h instead of the calibrated 8 km/h, by what percentage are you under-dosing?",
              options: [
                "33% under-dosing (8/12 = 67% of target rate)",
                "50% under-dosing",
                "No under-dosing — speed doesn't affect rate",
                "25% under-dosing",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the correct order for adding products to a tank mix?",
              options: [
                "Surfactant first, then water",
                "Water (half), then powders, then suspensions, then emulsifiable concentrates, then surfactant, then top up",
                "Everything at once",
                "Water first, then everything else in any order"
              ],
              answerIndex: 1,
            },
            {
              question: "In Challenge 4, at what wind speed should you stop spraying regardless of nozzle type?",
              options: [
                "Wind speed doesn't matter",
                "15 km/h",
                "20 km/h — even with drift-reducing nozzles, risk is too high",
                "25 km/h",
              ],
              answerIndex: 2,
            },
            {
              question: "Why does oil-based surfactant go in last during tank mixing?",
              options: [
                "It improves the color of the mix",
                "It doesn't matter when it's added",
                "It is the most expensive product",
                "Oil-based products are hardest to mix and can cause emulsion problems if added early — adding last ensures proper dispersion",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
