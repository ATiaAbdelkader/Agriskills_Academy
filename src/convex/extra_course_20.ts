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

export const extraCourse20: ExtraCourse = {
  category: "Post-Harvest & Food Safety",
  title: "Post-Harvest Handling & Storage",
  description:
    "What you do after harvest determines what you earn. Master cooling, curing, packaging, and storage systems that preserve quality and extend shelf life.",
  priceCents: 0,
  durationMinutes: 30,
  order: 20,
  instructor: "Patricia Wanjiku",
  instructorTitle: "Post-Harvest Technologist",
  modules: [
    {
      title: "The post-harvest chain",
      objectives: [
        "Remember — list the steps between harvest and sale.",
        "Understand — explain why every hour between field and cooling costs quality.",
        "Apply — map a crop’s journey and identify the loss points.",
        "Evaluate — judge where in the chain the biggest value is lost on a given farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvest is not the finish line — it is the start of a new race. Every hour between field and consumer is an hour of deterioration. Respiration, moisture loss, microbial growth, and physical damage all begin at harvest. The goal is to slow every one of them.",
        },
        {
          type: "paragraph",
          text: "Post-harvest physiology is driven by one process: respiration. Even after harvest, produce continues to breathe — consuming sugars and oxygen, releasing carbon dioxide, water, and heat. This is not life in the biological sense (the fruit will never grow), but it is metabolic activity that depletes nutrients, softens texture, and generates heat that accelerates spoilage. The single most powerful tool to slow respiration is temperature reduction: every 10°C drop halves the respiration rate. This is the scientific basis for the cold chain.",
        },
        {
          type: "paragraph",
          text: "The 30–40% post-harvest loss figure for developing countries is not a single cause — it is the cumulative effect of multiple failures: delayed harvesting (overripe produce has shorter shelf life), rough handling (bruises create entry points for pathogens), no cooling (field heat accelerates all deterioration), poor packaging (physical damage during transport), and inadequate storage (pests, humidity, and temperature extremes). Fixing any one of these reduces losses. Fixing all of them can cut losses to under 10% — equivalent to a 30% increase in effective production without planting a single extra seed.",
        },
        {
          type: "list",
          items: [
            "30–40% of food is lost between farm and fork in developing countries.",
            "Field heat removal is the single most important post-harvest step.",
            "Every 10°C drop in temperature halves respiration rate.",
            "Physical damage (bruises, cuts) accelerates spoilage by 3–5×.",
            "Fixing the full post-harvest chain can cut losses from 40% to under 10%.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=niYA0qrUJiE",
          caption: "Postharvest handling to maintain the quality of fresh produce — part 1.",
          summary: "Part one of a lesson on postharvest handling of fresh produce. It covers the steps that keep produce quality high after harvest.",
        },
        {
          type: "note",
          tone: "info",
          text: "The post-harvest chain is often called the 'cold chain' because temperature is the dominant factor — but it is really a 'quality chain' where temperature, humidity, handling, and time all interact. A break in any one link compromises the whole chain.",
        },
        {
          type: "code",
          prompt: true,
          text: "post-harvest-loss-audit\n[harvest]     delayed 2+ hrs · field heat retained · respiration high\n[handling]    rough · 15% bruise rate · pathogen entry points\n[cooling]     none · field temp 30°C → spoilage in 2 days\n[packaging]   bags · crushing · no ventilation\n[storage]     ambient · pests · humidity swings\n[total loss]  38% — fix cooling alone → loss drops to ~20%",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UC Davis - Postharvest Research & Extension Center",
              url: "https://postharvest.ucdavis.edu/",
              note: "The reference for postharvest loss prevention - respiration, moisture loss and the chain from field to consumer.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Post-harvest basics",
          passPercent: 60,
          questions: [
            {
              question: "Why does every 10°C temperature drop matter for harvested produce?",
              options: [
                "It has no measurable effect",
                "It makes produce taste better",
                "It halves the respiration rate, slowing all deterioration processes",
                "It increases sugar content",
              ],
              answerIndex: 2,
            },
            {
              question: "The 30–40% post-harvest loss in developing countries is caused by:",
              options: [
                "Only climate conditions",
                "Government policy alone",
                "A single factor like pest damage",
                "Cumulative failures across the full chain: delayed harvest, rough handling, no cooling, poor storage",
              ],
              answerIndex: 3,
            },
            {
              question: "Fixing the full post-harvest chain can reduce losses to:",
              options: [
                "Under 10% — equivalent to 30% more production without extra planting",
                "Zero — all losses are eliminated",
                "It has no effect on losses",
                "25–30%",
              ],
              answerIndex: 0,
            },
            {
              question: "Physical damage accelerates spoilage by approximately:",
              options: [
                "10% slower",
                "3–5× faster",
                "100× slower",
                "No measurable effect",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Cooling methods and cold chain",
      objectives: [
        "Remember — name the main cooling methods: room, forced-air, hydro, and vacuum.",
        "Understand — explain why field heat must be removed rapidly and evenly.",
        "Apply — choose a cooling method by crop, scale, and budget and cool to specification.",
        "Analyze — measure pulp temperature and detect breaks in the cold chain.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The cold chain is a continuous temperature-controlled path from harvest to consumer. Break it once and quality drops permanently. Forced-air cooling is 10× faster than room cooling. For smallholders, evaporative cooling (zero-energy) can extend shelf life by 3–5 days.",
        },
        {
          type: "paragraph",
          text: "Room cooling (placing produce in a cold room and waiting) is the cheapest but slowest method. Cold air settles to the bottom and warm air rises to the top, creating stratification — produce at the bottom cools first while top layers remain warm for hours. Forced-air cooling solves this by using fans to pull cold air through packed produce, eliminating stratification. The difference: room cooling takes 12–24 hours to remove field heat; forced-air takes 1–2 hours. For highly perishable crops like berries or leafy greens, this 10× speed difference can be the difference between a 7-day shelf life and a 2-day shelf life.",
        },
        {
          type: "paragraph",
          text: "Evaporative cooling is the most important technology for smallholders with no electricity. The zeer pot (pot-in-pot cooler) uses the evaporation of water from the outer pot's porous wall to cool the inner pot by 10–15°C below ambient temperature. A larger version — the CoolBot system — uses a standard room air conditioner with a controller that tricks the thermostat into cooling below its normal minimum, achieving 1–4°C in an insulated room for $200–300 total. These zero-energy or low-energy solutions are transforming post-harvest outcomes in off-grid communities.",
        },
        {
          type: "list",
          items: [
            "Room cooling: cheapest, slowest — takes 12–24 hours to remove field heat.",
            "Forced-air cooling: pulls cold air through packed produce — 1–2 hours.",
            "Ice cooling: direct contact — best for leafy greens and fish.",
            "Evaporative cooling (zeer pot): zero energy, extends shelf life 3–5 days.",
            "Target temperatures: leafy greens 0–2°C, tropicals 10–13°C, roots 0–4°C.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "cooling-targets\n[leafy greens]   0–2°C   harvest → cool within 1 hour\n[tropical fruit] 10–13°C  chill-sensitive — no below 10°C\n[root crops]     0–4°C    curing first, then cold storage\n[bananas]        13–14°C  ripening room at 15–20°C\n\ncooling-comparison\n[room]       12–24 hrs · cheapest · stratification issue\n[forced-air]  1–2 hrs  · 10× faster · fans needed\n[zeer pot]    zero energy · 10–15°C below ambient · 3–5 day extension\n[CoolBot]     $200–300 · standard AC → 1–4°C in insulated room",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=azoGx5aegNc",
          caption: "Precooling vegetables — how to remove field heat after harvest.",
          summary: "A video on precooling vegetables after harvest. It explains how to remove field heat quickly to keep produce fresh.",
        },
        {
          type: "note",
          tone: "info",
          text: "The CoolBot system is a $35 controller that tricks a standard room air conditioner into cooling below its normal minimum. Combined with a $100 AC unit and $500 of insulation, it creates a cold room for under $700 — compared to $5,000+ for a commercial walk-in cooler.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UC Davis Postharvest Center - Cooling publications",
              url: "https://postharvest.ucdavis.edu/publication-category/cooling",
              note: "The cooling library: room, forced-air, hydrocooling and vacuum methods and when each fits.",
            },
            {
              label: "NC State - Forced-Air Cooling (Postharvest Engineering guide)",
              url: "https://content.ces.ncsu.edu/introduction-to-the-postharvest-engineering-for-fresh-fruits-and-vegetables/3a-forced-air-cooling",
              note: "Why forced-air is roughly ten times faster than room cooling - and how to design the fan-and-stack setup.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Cooling methods",
          passPercent: 60,
          questions: [
            {
              question: "Why is forced-air cooling 10× faster than room cooling?",
              options: [
                "It operates at higher pressure",
                "It uses warmer air",
                "Fans pull cold air through produce, eliminating the stratification that slows room cooling",
                "It uses chemical cooling agents",
              ],
              answerIndex: 2,
            },
            {
              question: "What temperature range causes chill injury in tropical fruits?",
              options: [
                "Below 0°C only",
                "Below 10°C — tropicals must stay at 10–13°C",
                "Above 20°C",
                "Any temperature",
              ],
              answerIndex: 1,
            },
            {
              question: "A zeer pot achieves cooling by:",
              options: [
                "Insulating against heat gain",
                "Reflecting sunlight with a mirror surface",
                "Using electricity to run a compressor",
                "Evaporation of water from the porous outer wall, cooling the inner pot by 10–15°C",
              ],
              answerIndex: 3,
            },
            {
              question: "The CoolBot system creates a cold room for approximately:",
              options: [
                "$200–300 total (controller + AC + insulation)",
                "$5 for a plastic bag",
                "It requires no investment",
                "$50,000",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Curing and preparation for storage",
      objectives: [
        "Remember — define curing and list the crops that need it.",
        "Understand — explain how curing heals skin and sets storage life.",
        "Apply — run a curing regime at the correct temperature and humidity for a crop.",
        "Evaluate — judge when a crop is cured and ready for long-term storage.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Curing is the controlled drying and skin-hardening that prepares root crops and alliums for long-term storage. Potatoes need 2 weeks at 15–20°C and high humidity to heal harvest wounds. Skip curing and they rot within days.",
        },
        {
          type: "paragraph",
          text: "Curing works by three mechanisms simultaneously. Wound healing: harvested roots and tubers have cuts and abrasions from digging. At 15–20°C with high humidity, cells at wound sites divide and form a protective layer of suberin (corky tissue) within 2–3 weeks. Without curing, these open wounds are entry points for bacteria and fungi — rot begins within 48 hours. Skin hardening: the outer layer thickens and becomes more resistant to abrasion during handling. Moisture equilibration: curing allows excess surface moisture to evaporate while internal moisture redistributes evenly, preventing the osmotic stress that causes internal browning.",
        },
        {
          type: "paragraph",
          text: "Different crops have dramatically different curing requirements. Potatoes cure at 15–20°C for 10–14 days. Sweet potatoes cure at 29–33°C for 4–7 days — the high temperature triggers an enzyme (amylase) that converts starch to sugar, improving both flavour and storage life. Onions and garlic cure at ambient temperature (20–25°C) for 2–4 weeks in a dry, ventilated space until the outer neck scales become papery and the roots are dry. The papery skin is the onion's natural storage armour — it prevents moisture loss and blocks pathogen entry for 6–8 months.",
        },
        {
          type: "list",
          items: [
            "Potatoes: cure 10–14 days at 15–20°C, 85–90% humidity, in darkness.",
            "Onions and garlic: cure 2–4 weeks in a dry, ventilated space until necks are papery.",
            "Sweet potatoes: cure at 29–33°C for 4–7 days to convert starch to sugar.",
            "Never wash root crops before storage — moisture promotes rot.",
            "Curing forms suberin (corky tissue) that seals harvest wounds within 2–3 weeks.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "curing-specs\n[potatoes]     15–20°C · 85–90% humidity · 10–14 days · darkness\n[sweet potato] 29–33°C · 4–7 days · starch→sugar conversion\n[onions]       20–25°C · dry ventilated · 2–4 weeks · papery neck\n[garlic]       same as onions · braid after curing\n\n[mechanism]    wound healing (suberin) + skin hardening + moisture equilibration",
        },
        {
          type: "note",
          tone: "warn",
          text: "Potatoes exposed to light develop solanine — a toxic green compound that causes nausea and neurological symptoms. Store in complete darkness. Even indirect light through a thin bag can trigger greening over several days.",
        },
        {
          "type": "video",
          url: "https://www.youtube.com/watch?v=DdZ46eOFrMs",
          caption: "How to cure potatoes and onions so they stay fresh for months.",
          summary: "MIgardener shows how to cure potatoes and onions for long storage. It explains the drying and resting steps that help them last for months.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Iowa State Yard & Garden - Storing Winter Storage Vegetables",
              url: "https://yardandgarden.extension.iastate.edu/how-to/storing-winter-storage-vegetables",
              note: "Curing potatoes at 50-60 F and 85-90% humidity, plus onions, garlic and squash storage specs.",
            },
            {
              label: "Illinois Extension - Extend Garden Vegetable Shelf-Life with Proper Harvest and Storage",
              url: "https://extension.illinois.edu/blogs/flowers-fruits-and-frass/2022-07-22-extend-garden-vegetable-shelf-life-proper-harvest-and",
              note: "Don't wash before storing - curing, air drying and the handling that keeps root crops and alliums sound.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Curing",
          passPercent: 60,
          questions: [
            {
              question: "What is suberin and why does curing produce it?",
              options: [
                "A chemical that flavours potatoes",
                "A corky tissue that seals harvest wounds, preventing rot entry within 2–3 weeks",
                "A sugar that sweetens root crops",
                "A pigment that changes produce colour",
              ],
              answerIndex: 1,
            },
            {
              question: "Why are sweet potatoes cured at a much higher temperature (29–33°C) than regular potatoes (15–20°C)?",
              options: [
                "The temperature difference has no purpose",
                "Higher temperature kills more bacteria",
                "The heat triggers amylase enzymes that convert starch to sugar, improving flavour and storage",
                "Sweet potatoes are tropical and cannot tolerate cool temperatures",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should root crops never be washed before storage?",
              options: [
                "Washing removes flavour",
                "Root crops are always clean after harvest",
                "Water costs too much",
                "Moisture on the surface promotes rot and pathogen growth",
              ],
              answerIndex: 3,
            },
            {
              question: "Onions can be stored for 6–8 months because:",
              options: [
                "The papery outer skin prevents moisture loss and blocks pathogen entry",
                "They are stored in special chemical solutions",
                "Only refrigerated onions last that long",
                "They are naturally preserved by genetics",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Packaging for protection and marketing",
      objectives: [
        "Remember — list the functions of packaging: protect, breathe, display, and unitize.",
        "Understand — explain how ventilation and stacking interact inside boxes.",
        "Apply — select packaging that fits the market channel and the crop’s respiration rate.",
        "Analyze — diagnose bruising or condensation damage caused by packaging choices.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Packaging does three jobs: protects produce from physical damage, creates a controlled micro-atmosphere, and sells the product. The right package reduces losses by 20–50% and commands a higher price at market.",
        },
        {
          type: "paragraph",
          text: "The protection function is straightforward: rigid crates (plastic or wood) prevent crushing during transport and stacking. Soft produce like tomatoes and peaches suffer 15–25% bruising losses in bag-based packaging versus under 3% in rigid crates. The cost difference — a plastic crate costs $2–5 and lasts 5+ years — pays for itself within a single season. The micro-atmosphere function is more subtle: modified atmosphere packaging (MAP) uses selective permeability films that allow oxygen in but restrict carbon dioxide out, creating a low-oxygen, high-CO₂ environment inside the package. This slows respiration and ripening, extending shelf life of berries by 2–3×.",
        },
        {
          type: "paragraph",
          text: "The marketing function is often overlooked but can be the highest-value contribution of packaging. Labelled produce with origin, variety, harvest date, and farm name commands 15–30% higher prices than unlabelled bulk produce. The label tells a story: 'Fresh from Kiambu Farm, harvested this morning, var. Rosebud' versus anonymous tomatoes in a plastic bag. For direct-to-consumer sales, packaging is your silent salesperson — it communicates quality, care, and professionalism before a word is spoken.",
        },
        {
          type: "list",
          items: [
            "Rigid crates prevent crushing — plastic or wood, never bags for fragile produce.",
            "Ventilated packaging allows airflow — reduces condensation and mold.",
            "Modified atmosphere packaging (MAP) slows ripening for high-value crops.",
            "Label with origin, variety, and harvest date — builds buyer trust.",
            "Rigid crates reduce bruising from 15–25% (bags) to under 3%.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "packaging-comparison\n[ bags ]    bruising 15–25% · no micro-atmosphere · no labelling\n[ crates ]   bruising <3% · reusable 5+ yrs · stackable · $2–5 each\n[ MAP film ] low O₂, high CO₂ inside · slows respiration · 2–3× berry shelf life\n\nmarketing-value\n[labelled]    origin + variety + harvest date → +15–30% price\n[unlabelled]  anonymous bulk → lowest price, highest loss",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=C00m-iH68Z4",
          caption: "Packaging operations — postharvest handling of fresh produce.",
          summary: "A postharvest handling lesson on packaging operations. It shows how packing protects produce and prepares it for market.",
        },
        {
          type: "note",
          tone: "info",
          text: "Ventilation holes in packaging should be 1–2 cm diameter, spaced 5–10 cm apart. Too few holes trap heat and moisture; too many collapse the structural integrity. For leafy greens, ventilation should cover 5–8% of the package surface area.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Modified Atmosphere Packaging Technology of Fresh and Fresh-cut Produce (open-access review)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7089433/",
              note: "How packaging controls the micro-atmosphere - slowing respiration and decay while protecting the product.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Packaging",
          passPercent: 60,
          questions: [
            {
              question: "How much bruising loss do rigid crates prevent compared to bags?",
              options: [
                "No difference",
                "Crates reduce bruising from 15–25% (bags) to under 3%",
                "Bags are actually better for fragile produce",
                "Both cause 50% bruising",
              ],
              answerIndex: 1,
            },
            {
              question: "Modified atmosphere packaging (MAP) works by:",
              options: [
                "Adding preservatives to the package",
                "Using selective permeability films to create low O₂, high CO₂ — slowing respiration and ripening",
                "Vacuum-sealing all air out completely",
                "Heating the package to sterilise contents",
              ],
              answerIndex: 1,
            },
            {
              question: "Labelled produce with origin, variety, and harvest date commands:",
              options: [
                "No buyer cares about labels",
                "The same price as unlabelled bulk",
                "15–30% higher prices by communicating quality and professionalism",
                "Lower prices because labels add cost",
              ],
              answerIndex: 2,
            },
            {
              question: "Ventilation holes in packaging should cover what percentage of surface area for leafy greens?",
              options: [
                "100% — no packaging at all",
                "50%",
                "5–8%",
                "0.1%",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Storage systems and pest management",
      objectives: [
        "Remember — state the storage climate needs for key crops: temperature, humidity, and airflow.",
        "Understand — explain how temperature and humidity control spoilage and pest cycles.",
        "Apply — monitor a store and respond to a rising temperature reading or pest sign.",
        "Create — design an integrated storage and pest-monitoring routine for a facility.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Storage is the pause button — if done right. Hermetic storage (airtight bags or metal silos) kills insects by depleting oxygen. Cool, dry conditions slow mold. Rodent-proof containers protect grain. Match the storage method to the crop and the climate.",
        },
        {
          type: "paragraph",
          text: "Hermetic storage works on a simple biological principle: sealed produce and insects consume the oxygen inside the bag. Within 2–4 weeks, oxygen drops below 1% and carbon dioxide rises above 35% — lethal for insects at every life stage (eggs, larvae, pupae, and adults). This is a chemical-free pest control method that costs a fraction of fumigation. PICS bags (Purdue Improved Crop Storage) cost $0.50–1.50 each and have been proven to reduce grain losses from 15–20% to under 2% across sub-Saharan Africa.",
        },
        {
          type: "paragraph",
          text: "Ethylene management is critical in mixed storage. Apples, bananas, avocados, and tomatoes release ethylene gas — a natural ripening hormone. A single ripening apple can trigger premature ripening (and spoilage) of nearby lettuce, carrots, or broccoli within 48 hours. Separate ethylene producers from ethylene-sensitive crops. The practical solution: store fruits in one room, vegetables in another, and never mix them in the same cold room. Ethylene-absorbing sachets (containing potassium permanganate) can extend storage life by 2–3 days when separation is not possible.",
        },
        {
          type: "list",
          items: [
            "Hermetic bags (PICS bags): airtight, kills insects in 2 weeks without chemicals.",
            "Metal silos: long-term grain storage, rodent-proof, lasts 15+ years.",
            "Cool storage: 0–5°C extends shelf life of most vegetables to 2–4 weeks.",
            "Separate ethylene producers (apples, bananas) from ethylene-sensitive crops.",
            "Ethylene-absorbing sachets extend storage life by 2–3 days when separation is impossible.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "storage-methods\n[grain]      hermetic bags (PICS) or metal silos — airtight\n             O₂ drops <1% in 2–4 weeks → insects die at all life stages\n[vegetables] cool, dark, ventilated — 0–5°C\n[roots]      root cellar — 0–4°C, 85–95% humidity\n[fruits]     ethylene-separated — bananas away from apples\n\nethylene-warning\n[producer]   apples, bananas, avocados, tomatoes\n[sensitive]  lettuce, carrots, broccoli, leafy greens\n[rule]       never store together · separate rooms",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5F2alCp-eE0",
          caption: "Preventing stored grain pest infestations.",
          summary: "A guide to preventing pests in stored grain. It covers storage hygiene and conditions that keep insects out of grain.",
        },
        {
          type: "note",
          tone: "warn",
          text: "A single ripening apple placed in a bag of lettuce will cause the lettuce to yellow and wilt within 48 hours. This is not spoilage — it is the apple's ethylene gas triggering the lettuce's senescence programme. Always separate fruits and vegetables in storage.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Purdue - PICS (Purdue Improved Crop Storage) Bags",
              url: "https://www.purdue.edu/newsroom/archive/releases/2018/Q1/chemical-free,-low-cost-crop-storage-bags-that-preserve-food-longer-now-commercially-available.html",
              note: "Triple-layer hermetic bags that starve insects of oxygen - no pesticide needed.",
            },
            {
              label: "PLOS ONE - Storage of Maize in Purdue Improved Crop Storage (PICS) Bags",
              url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0168624",
              note: "The trial evidence: airtight storage protects grain quality and controls storage pests.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Storage systems",
          passPercent: 60,
          questions: [
            {
              question: "How do hermetic bags control insects without chemicals?",
              options: [
                "They attract insect predators",
                "They heat up to insect-killing temperatures",
                "They spray a natural pesticide",
                "Sealed oxygen is consumed by produce and insects, dropping below 1% — lethal at all life stages",
              ],
              answerIndex: 3,
            },
            {
              question: "What happens if you store a ripening apple next to lettuce?",
              options: [
                "Nothing — they are compatible",
                "The apple's ethylene gas triggers the lettuce to yellow and wilt within 48 hours",
                "The lettuce ripens the apple",
                "Both last longer together",
              ],
              answerIndex: 1,
            },
            {
              question: "PICS bags reduce grain losses from approximately:",
              options: [
                "15–20% to under 2%",
                "0% to 0%",
                "50% to 25%",
                "5–10% to 1%",
              ],
              answerIndex: 0,
            },
            {
              question: "Metal silos are recommended for grain storage because they are:",
              options: [
                "Cheap to replace every year",
                "Rodent-proof and last 15+ years with minimal maintenance",
                "Transparent for monitoring",
                "Only available in developed countries",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Market preparation and value addition",
      objectives: [
        "Remember — list the market preparation steps: grade, size, clean, and label.",
        "Understand — explain how grading and presentation lift price more than volume.",
        "Apply — grade and pack a batch to a buyer’s specification.",
        "Evaluate — compare selling raw versus value-added and choose the better margin path.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The highest-value produce is clean, graded, and attractively packaged. Sorting by size and quality lets you charge premium prices for top grades while selling lower grades to processors. Drying, juicing, and fermentation add 200–500% to raw material value.",
        },
        {
          type: "paragraph",
          text: "Grading is the simplest value addition with the highest return. Ungraded tomatoes sell for $0.50/kg as bulk. The same tomatoes graded into three categories — premium (uniform, blemish-free) at $1.20/kg, standard at $0.70/kg, and processing grade at $0.30/kg — yields an average of $0.85/kg across the lot. That is a 70% price increase with zero processing — just 30 minutes of sorting. Premium grading works because buyers pay for consistency: a restaurant chef needs 50 identical tomatoes, not 50 random sizes.",
        },
        {
          type: "paragraph",
          text: "Value addition moves up a spectrum of complexity and return. Solar drying is the simplest: a $50–100 solar dryer extends herb shelf life from 3 days to 12 months and commands 5–10× the fresh price per kilogram. Juicing requires more equipment ($500–2,000 for a small press) but returns 5–10× raw fruit value. Fermentation (pickles, kimchi, sauerkraut) requires the least capital ($50–100 in jars and salt) and produces shelf-stable products with 200–500% margins. Each step up the spectrum adds value but also adds complexity, food safety requirements, and regulatory considerations.",
        },
        {
          type: "list",
          items: [
            "Grading: sort by size, color, and blemish-free quality — 70% price increase with zero processing.",
            "Drying: solar dryers extend shelf life to 6–12 months for herbs and fruits.",
            "Juicing and bottling: fresh juice commands 5–10× the raw fruit price.",
            "Fermentation: pickles, kimchi, sauerkraut — shelf-stable, 200–500% margins.",
            "Value addition spectrum: drying → juicing → fermentation → processing.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "value-addition-comparison\n[ungraded]   bulk $0.50/kg · no sorting\n[graded]     3 categories · avg $0.85/kg · +70% price\n[solar-dry]  herbs: $0.50/kg fresh → $3–5/kg dried · shelf life 12 months\n[juice]      fruit: $1/kg fresh → $5–10/kg as juice · $500–2000 press\n[ferment]    vegetables: $0.50/kg → pickles $2–4/kg · $50–100 capital",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vUpJtmOO2hY",
          caption: "Farm value-adding masterclass with Joel Salatin — how to add value to farm products.",
          summary: "Joel Salatin gives a masterclass on adding value to farm products. It covers ways to turn raw farm goods into higher-value products.",
        },
        {
          type: "note",
          tone: "info",
          text: "Food safety regulations vary by jurisdiction. Before selling juice, fermented products, or processed foods commercially, check local requirements for food handler permits, facility inspections, and labelling standards. Many regions allow direct farmer-to-consumer sales with minimal regulation but require permits for wholesale distribution.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA AMS - Grades and Standards",
              url: "https://www.ams.usda.gov/grades-standards",
              note: "The USDA grade shield - how official grading turns sorted, sized produce into a premium story.",
            },
            {
              label: "USDA AMS - Vegetable Grade Standards",
              url: "https://www.ams.usda.gov/grades-standards/vegetables",
              note: "Crop-by-crop grade standards that define U.S. No. 1 quality for the buyers you want to reach.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Market preparation",
          passPercent: 60,
          questions: [
            {
              question: "Grading produce into three categories increases average price by approximately:",
              options: [
                "No increase — buyers pay the same for graded and ungraded",
                "5%",
                "70% — from $0.50/kg bulk to $0.85/kg average across grades",
                "500%",
              ],
              answerIndex: 2,
            },
            {
              question: "Which value addition method requires the least capital investment?",
              options: [
                "Solar drying with industrial equipment",
                "Freeze-drying with specialised machinery",
                "Juicing with a commercial press",
                "Fermentation — pickles, kimchi, sauerkraut with $50–100 in jars and salt",
              ],
              answerIndex: 3,
            },
            {
              question: "Solar-dried herbs can sell for approximately how much more per kilogram than fresh?",
              options: [
                "5–10× the fresh price, with 12-month shelf life",
                "50% less because they lose weight",
                "10% more",
                "The same price",
              ],
              answerIndex: 0,
            },
            {
              question: "Why do restaurant chefs pay premium prices for graded tomatoes?",
              options: [
                "They enjoy sorting produce themselves",
                "They need 50 identical tomatoes for consistent plating, not 50 random sizes",
                "Ungraded tomatoes are unavailable in their area",
                "Graded tomatoes have more nutritional value",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
