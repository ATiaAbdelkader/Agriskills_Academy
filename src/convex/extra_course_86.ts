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

export const extraCourse86: ExtraCourse = {
  title: "Staple Crop Production: Maize, Rice & Cereals",
  description:
    "Grow the world's staple cereals from seedbed to market — crop choice, plant populations, nutrient budgets, water timing, IPM, and safe drying and storage that protect both yield and value.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 27,
  instructor: "Daniel Ochieng",
  instructorTitle: "Crop Systems & Agronomy Instructor",
  order: 86,
  modules: [
    {
      title: "Choosing the Right Staple System",
      objectives: [
        "Remember — list the world's major staple cereals and their agro-ecological niches.",
        "Understand — explain how rainfall, soils and market access shape crop choice.",
        "Apply — score your own farm against a crop-suitability checklist.",
        "Create — a two-season staple crop plan with fallback options.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Maize, rice, wheat, sorghum and millet together feed most of humanity. They are not interchangeable: each has a rainfall and temperature window, a soil preference, and a market depth that decides whether it pays. Maize thrives on deep, well-drained soils with 500–1,200 mm of rainfall and warm nights; rice is a water-lover (flooded or rainfed lowland, 1,000–2,500 mm); sorghum and pearl millet carry crops where maize fails — hot, dry, shallow-soil zones with 300–600 mm. Before choosing, answer three questions in order: What does the market reliably buy? What does the climate reliably deliver? What can your soil and labor afford?",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=nfMLKP1nXK0",
          caption: "Step-by-step overview of maize cultivation from land prep to harvest.",
          summary: "A step-by-step guide to maize cultivation from land preparation to harvest. It covers the full season of growing maize.",
        },
        {
          type: "code",
          text: "CROP-SUITABILITY SCORE (1–5, 5 = excellent)\n\n                 Maize   Rice    Sorghum  Millet\nRainfall fit       _       _       _        _\nSoil depth/fit     _       _       _        _\nHeat tolerance     _       _       _        _\nSeed access        _       _       _        _\nMarket demand      _       _       _        _\nStorage capacity   _       _       _        _\nTOTAL ( /30)       __      __      __       __\n\nRULE: below 18 points, fix the constraint before planting —\nwater access, drainage, or a market you can actually reach.",
        },
        {
          type: "note",
          tone: "info",
          text: "Rotate between a cereal, a legume, and a root crop across seasons. Cereal-after-legume cuts the nitrogen bill by up to half and breaks pest cycles that build when the same staple repeats.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Save and Grow in practice: maize, rice, wheat",
              url: "https://openknowledge.fao.org/bitstreams/7e995fe6-73f6-4ea9-a0c3-2f29d2393983/download",
            },
            {
              label: "IRRI — Rice Knowledge Bank (agronomy guides)",
              url: "http://www.knowledgebank.irri.org/agronomy-guides",
            },
          ],
        },
        {
          type: "quiz",
          title: "Staple system check",
          passPercent: 70,
          questions: [
            {
              question: "Which staples carry crops in hot, dry, shallow-soil zones with 300–600 mm of rainfall?",
              options: [
                "Rice and barley",
                "Sorghum and pearl millet",
                "Rice and maize",
                "Maize and wheat",
              ],
              answerIndex: 1,
            },
            {
              question: "Which cereal is a water-lover grown flooded or in rainfed lowland with 1,000–2,500 mm of rainfall?",
              options: [
                "Pearl millet",
                "Maize",
                "Rice",
                "Sorghum",
              ],
              answerIndex: 2,
            },
            {
              question: "In the crop-suitability score, what should you do when a crop scores below 18 out of 30?",
              options: [
                "Plant anyway and hope for the best",
                "Double the fertilizer rate",
                "Add more area to the same crop",
                "Fix the constraint before planting — water access, drainage, or a market you can reach",
              ],
              answerIndex: 3,
            },
            {
              question: "Cereal-after-legume rotation can cut the nitrogen bill by up to:",
              options: [
                "Half",
                "5%",
                "10%",
                "Nothing at all",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Land Preparation, Planting & Crop Establishment",
      objectives: [
        "Remember — state target plant populations for maize, rice, sorghum and millet.",
        "Understand — explain how tillage intensity should respond to soil, rainfall and residue cover.",
        "Apply — calculate seed rate from target population, germination percentage and thousand-grain weight.",
        "Create — a planting calendar with staggered windows for your staple field.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Establishment decides the ceiling of the whole season. For maize, target 50,000–65,000 plants/ha (60–75 cm between rows, 20–25 cm within the row, 1–2 seeds per station). Rice is either direct-seeded (80–120 kg/ha of pre-germinated seed) or transplanted at 2–3 seedlings per hill at 20×20 cm spacing. Sorghum and millet are thinned to 80,000–120,000 plants/ha. Overpopulation costs more than under-population: crowded stands compete for water and nitrogen, lodge, and shrink ears and panicles. Match tillage to the system — a light tilled or zero-till bed where residue is managed beats deep ploughing where soil is prone to crusting or erosion.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=YrAOthMyD3k",
          caption: "Maize land preparation techniques — from soil tillage to planting.",
          summary: "A video on maize land preparation techniques. It covers soil tillage and planting steps for maize.",
        },
        {
          type: "code",
          text: "SEED RATE CALCULATOR\n\nseed rate (kg/ha) =\n     target plants/ha\n  ─────────────────────────────\n  germination% × field survival%\n\nExample (maize):\n  target 55,000 plants/ha, germination 95%, survival 90%\n  = 55,000 / (0.95 × 0.90) = 64,300 seeds/ha\n  at ~0.30 g/seed (TKW 300 g): 64,300 × 0.30 = 19.3 kg/ha\n\nChecklist before planting:\n  [ ] Seed tested for germination (reject below 85%)\n  [ ] Seed treated/primed per local recommendation\n  [ ] Planting depth: maize 5–8 cm, rice 2–3 cm\n  [ ] Planting window aligned to rainfall onset + 2 weeks\n  [ ] Field free of volunteer plants and weeds (clean start)",
        },
        {
          type: "paragraph",
          text: "Timing beats everything else in rainfed systems: plant within two weeks of reliable rainfall onset so the crop flowers before the driest stretch. A common failure is planting late into the season to avoid early labor peaks — late-planted maize routinely yields 30–50% less. If the window is closing, stagger plantings 10–14 days apart across two plots so no single drought or pest event takes the whole crop, and so harvest labor and drying space are not all needed at once.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Sowing too deep is the silent killer: maize planted below 8 cm struggles to emerge through crusted soil, and deep-sown rice fails entirely. Check emergence 7–10 days after planting and be ready to replant gaps within the first three weeks.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "IRRI — Rice production step-by-step (growth & establishment)",
              url: "http://www.knowledgebank.irri.org/step-by-step-production/growth",
            },
            {
              label: "FAO — Crop water needs (how water demand scales with the crop canopy)",
              url: "https://www.fao.org/4/s2022e/s2022e02.htm",
            },
          ],
        },
        {
          type: "quiz",
          title: "Establishment check",
          passPercent: 70,
          questions: [
            {
              question: "What is the target plant population for maize?",
              options: [
                "15,000–20,000 plants/ha",
                "50,000–65,000 plants/ha",
                "120,000–150,000 plants/ha",
                "250,000 plants/ha",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the correct planting depth for maize?",
              options: [
                "12–15 cm",
                "5–8 cm",
                "20 cm",
                "1–2 cm",
              ],
              answerIndex: 1,
            },
            {
              question: "When should a rainfed staple crop be planted?",
              options: [
                "After the first dry spell",
                "Only after flowering",
                "Within two weeks of reliable rainfall onset",
                "At the end of the rainy season",
              ],
              answerIndex: 2,
            },
            {
              question: "Which sowing mistake does the module call the silent killer?",
              options: [
                "Sowing too shallow",
                "Too much rain after sowing",
                "Birds eating the seed",
                "Sowing too deep",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Soil Fertility & Nutrient Management for Staples",
      objectives: [
        "Remember — list the primary nutrient demands of maize (N, P, K, Zn) and rice (N, P, K, Si).",
        "Understand — explain the fate of nitrogen and why split application lifts efficiency.",
        "Apply — build a simple nitrogen budget from a yield target.",
        "Create — a per-field fertilizer plan with rates, splits and placement.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Staples are nutrient-hungry: a 6 t/ha maize crop removes roughly 120 kg N, 25 kg P2O5 and 95 kg K2O per hectare. Nitrogen is the yield master — but also the most wasteful nutrient: in warm, wet soils, unplanted nitrogen can be lost to leaching and denitrification within weeks. The fix is timing: split the nitrogen into 3–4 applications matched to crop demand (at planting, at the 6–8 leaf stage, and at tasseling). Phosphorus goes at planting, placed in a band 5 cm beside and below the seed — never broadcast on top of the soil. Rice adds a special case: silicon and zinc matter as much as NPK, and the standing water makes urea volatilize unless it is incorporated or applied in split doses.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pf9KPNLNatE",
          caption: "Important nutrients for rice plants — the ABCs of proper crop nutrition.",
          summary: "A video on the important nutrients for rice plants. It explains what nutrients rice needs and why each matters.",
        },
        {
          type: "code",
          text: "NITROGEN BUDGET (simple version)\n\nyield target: 6 t/ha maize\nN needed: 6 t × 20 kg N/t ≈ 120 kg N/ha\n\nSources available:\n  + cattle manure (0.5% N)  — 10 t/ha → 50 kg N (slow release, count 60%)\n  + legume rotation credit  — 30 kg N/ha\n  + mineral fertilizer      — remainder\n\nRemainder = 120 − (30 + 30) = 60 kg N/ha\n  → 130 kg urea/ha, split: 1/3 planting, 1/3 six-leaf, 1/3 tasseling\n\nField flags to watch:\n  [ ] pale lower leaves + yellow V on maize = nitrogen\n  [ ] purple/dark leaves in cool soils = phosphorus\n  [ ] white bands on young maize leaves = zinc\n  [ ] straight, upright dark rice leaves that fail to fill = nitrogen excess",
        },
        {
          type: "note",
          tone: "info",
          text: "Test soils every 2–3 years, but never let the lab report delay the season: combine the test with visible deficiency flags and the previous crop's performance. The cheapest fertilizer is the one already in the field — manure, crop residues and legumes.",
        },
        {
          type: "paragraph",
          text: "Liming pays on acid soils: below pH 5.5, aluminum and manganese toxicity stunt roots and fertilizer response collapses — you can pour on NPK and still see yellow, stunted maize. Target pH 5.8–6.5 for maize and sorghum; rice tolerates 5.0–6.5 and benefits from a light lime only when strongly acid. Apply lime 2–3 months before planting, incorporate it, and re-test before assuming more is better — over-liming locks up zinc and phosphorus.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Crop nutrition & fertilizer management resources",
              url: "https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/soil-biodiversity/fertilizers/en/",
            },
            {
              label: "IRRI — Rice Knowledge Bank: soil & fertilizer for rice",
              url: "http://www.knowledgebank.irri.org/step-by-step-production/growth/soil-fertility-management",
            },
          ],
        },
        {
          type: "quiz",
          title: "Nutrient check",
          passPercent: 70,
          questions: [
            {
              question: "A 6 t/ha maize crop removes roughly how much nitrogen per hectare?",
              options: [
                "300 kg N",
                "120 kg N",
                "60 kg N",
                "20 kg N",
              ],
              answerIndex: 1,
            },
            {
              question: "How should phosphorus fertilizer be placed?",
              options: [
                "In a band 5 cm beside and below the seed",
                "Sprayed on the leaves",
                "Mixed with seed at high rates",
                "Broadcast on top of the soil",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is nitrogen split into 3–4 applications?",
              options: [
                "Because plants only need nitrogen at harvest",
                "To match crop demand and reduce losses",
                "Because urea cannot be applied at planting",
                "To avoid using fertilizer",
              ],
              answerIndex: 1,
            },
            {
              question: "Below which soil pH do aluminum and manganese toxicity stunt roots?",
              options: [
                "pH 7.5",
                "pH 6.5",
                "pH 5.8",
                "pH 5.5",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Water: Rainfed Strategies & Irrigation Scheduling",
      objectives: [
        "Remember — state the critical water-stress windows for maize (flowering) and rice (panicle initiation).",
        "Understand — explain how evapotranspiration and rainfall determine irrigation need.",
        "Apply — use a simple soil-water balance to time irrigations.",
        "Create — an irrigation schedule card for your staple field.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Water stress is never equally damaging — it is a window problem. For maize, the 2 weeks around flowering (silking and tasseling) decide grain set: stress there cuts yield more than any other period, with losses of 40–60% from a single missed irrigation. For rice, the critical window is panicle initiation to flowering; flooded rice that dries out at that stage aborts grain. Sorghum and millet are the resilient fallback: they yield well on stored soil moisture and can recover from mid-season drought once established. The practical implication: when water is scarce, irrigate the flowering window first — even if the vegetative stage goes short.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=gVMQKBy9gCc",
          caption: "Corn water optimization — managing water and irrigation scheduling.",
          summary: "A video on corn water optimization. It covers how to manage water and schedule irrigation for corn.",
        },
        {
          type: "code",
          text: "SIMPLE SOIL-WATER BALANCE (per week)\n\nsoil water (mm) = previous + rainfall − crop use − losses\n\nMAIZE water use by stage (mm/day):\n  establishment      2–3\n  vegetative growth   4–5\n  flowering (peak)    6–8   ← protect at all costs\n  grain fill          5–6\n  maturity           3–4\n\nRICE — alternate wetting and drying (AWD):\n  after establishment, let water drop 15 cm below soil\n  surface, re-flood to 5 cm, repeat. Saves 15–30% water\n  and cuts methane emissions without yield loss.\n\nIrrigate when: available soil water drops below 50%\n  (squeeze test: soil crumbles but still stains the hand)",
        },
        {
          type: "note",
          tone: "info",
          text: "Pair scheduling with the rain forecast: if a storm is 48 hours out, hold irrigation and bank the water for the next dry spell. In rainfed systems the same logic applies at field level — shallow tillage after rains, tied ridges or mulching capture every millimeter.",
        },
        {
          type: "paragraph",
          text: "Where irrigation exists, prefer furrow or drip over flood for maize, and keep rice in properly leveled paddies — an unleveled field wastes 20–40% of irrigation water on the high spots while drowning the low ones. Mulching between rows (residue or straw) cuts evaporation by a third, cools the root zone, and suppresses weeds. Water is the input you cannot buy at the last minute: audit your source (borehole, dam, stream share) against the crop's peak monthly demand before planting, not after.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Crop water needs (per-crop demand tables)",
              url: "https://www.fao.org/4/s2022e/s2022e02.htm",
            },
            {
              label: "IRRI — Water management for rice (AWD)",
              url: "http://www.knowledgebank.irri.org/step-by-step-production/growth/water-management",
            },
          ],
        },
        {
          type: "quiz",
          title: "Water timing",
          passPercent: 70,
          questions: [
            {
              question: "Which water-stress window cuts maize yield the most?",
              options: [
                "During storage",
                "During land preparation",
                "Around flowering (silking and tasseling)",
                "After maturity",
              ],
              answerIndex: 2,
            },
            {
              question: "In alternate wetting and drying (AWD) for rice, water is allowed to drop how far below the soil surface?",
              options: [
                "1 m",
                "0 cm",
                "5 cm",
                "15 cm",
              ],
              answerIndex: 3,
            },
            {
              question: "When should you irrigate, according to the module?",
              options: [
                "When available soil water drops below 50%",
                "Every day regardless of rain",
                "Only at maturity",
                "When the leaves turn white",
              ],
              answerIndex: 0,
            },
            {
              question: "An unleveled rice paddy wastes how much irrigation water?",
              options: [
                "80%",
                "20–40%",
                "5%",
                "1–2%",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Pests, Weeds & Diseases in Staple Systems",
      objectives: [
        "Remember — identify the major pests and diseases: fall armyworm, stem borers, striga, rice blast and the critical weed-competition window.",
        "Understand — explain how scouting frequency and action thresholds drive spray decisions.",
        "Apply — run a scouting walk and score damage on a standard sheet.",
        "Create — an IPM calendar combining cultural, biological and chemical controls.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The big five in staple cereals are fall armyworm (maize — a leaf-feeding caterpillar that can cut yields 20–50%), stem borers (whorl damage and dead hearts in maize, sorghum and millet), striga (a parasitic weed that strangles cereal roots), rice blast (a fungus that hits leaves and necks in humid rice), and the weed complex — because in the first 4–6 weeks, weeds steal more from maize and rice than any pest does. The discipline that ties them together is scouting: walk fields at least weekly from emergence to tasseling, check 20 plants at 5 points per field, and act on thresholds — not on the calendar and not on panic.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=3sTTCzev97I",
          caption: "How to control fall armyworm on maize.",
          summary: "A video on how to control fall armyworm on maize. It shows how to identify the pest and apply control methods.",
        },
        {
          type: "code",
          text: "SCOUTING SHEET (per 20-plant sample)\n\nDate: ____  Field: ____  Crop stage: ____\n\nPest/disease        Plants hit   Severity (1–5)   Action?\nFall armyworm       ____         ____             ____\nStem borer (dead h. ____         ____             ____\nStriga (count/10 m²) ____        ____             ____\nBlast lesions       ____         ____             ____\nWeeds (cover %)     ____         ____             ____\n\nACTION THRESHOLDS (indicative):\n  FAW: >20% whorl damage before tasseling → treat (biological\n       first: neem, Bt-based products; chemicals as last line)\n  Striga: any plants in a cereal field → hand-pull before\n       flowering + rotate to legumes or trap crops (e.g. soybean)\n  Weeds: >20% ground cover in first 4 weeks → cultivate or\n       spray; the critical period ends at ~6 weeks\n  Blast: lesions on flag leaf at heading → protect the neck\n       with a fungicide at 50% heading if history is severe",
        },
        {
          type: "note",
          tone: "warn",
          text: "Fall armyworm looks like many 'worm' problems, but its larvae have a distinct inverted-Y on the head and chew ragged windows in whorl leaves. Young larvae hide in the whorl — that is exactly where granular or directed treatments must go, and why broadcast spraying is often too late.",
        },
        {
          type: "paragraph",
          text: "The cheapest pest control is the calendar that avoids the pest: early, uniform planting escapes stem borer peaks; striga is beaten by legumes and resistant maize varieties; blast is reduced by resistant rice varieties, balanced nitrogen (excess N fans the disease), and avoiding dense, humid stands. Beneficials do real work — parasitic wasps and ants can hold stem borers below threshold when broad-spectrum sprays are withheld. When chemicals are genuinely needed, rotate active ingredients (never the same product twice in a row), respect pre-harvest intervals, and read the label for the crop it is registered on.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Integrated management of fall armyworm on maize",
              url: "https://openknowledge.fao.org/handle/20.500.14283/i8665en",
            },
            {
              label: "PlantVillage (Penn State) — Fall Armyworm decision guides",
              url: "https://plantvillage.psu.edu/diseases/fall-armyworm",
            },
          ],
        },
        {
          type: "quiz",
          title: "Scouting check",
          passPercent: 70,
          questions: [
            {
              question: "What is the critical weed-competition period in maize and rice?",
              options: [
                "The whole season equally",
                "The first 4–6 weeks",
                "The last 2 weeks before harvest",
                "Only during storage",
              ],
              answerIndex: 1,
            },
            {
              question: "How do you recognise fall armyworm larvae?",
              options: [
                "Red legs and wings",
                "A smooth green body with no marks",
                "An inverted-Y mark on the head and ragged windows in whorl leaves",
                "White cottony eggs on the soil",
              ],
              answerIndex: 2,
            },
            {
              question: "How is striga best controlled?",
              options: [
                "Deep flooding only",
                "Storage at 14% moisture",
                "Broadcast spraying every week",
                "Hand-pull before flowering and rotate to legumes or trap crops",
              ],
              answerIndex: 3,
            },
            {
              question: "How often should fields be scouted from emergence to tasseling?",
              options: [
                "At least weekly",
                "Once a season",
                "Every month",
                "Never after planting",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Harvest, Drying, Storage & Marketing of Staples",
      objectives: [
        "Remember — state target moisture contents: shelled maize 13.5%, paddy rice 14%, sorghum 12–13%.",
        "Understand — explain why slow drying and humid storage create aflatoxin risk.",
        "Apply — use hermetic storage (PICS bags, metal silos) and moisture checks correctly.",
        "Create — a harvest-to-market plan that times sales to the price cycle.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Grain is a living, breathing product: at 18% moisture it respires, heats, molds and invites insects; at 13.5% (maize) or 14% (paddy) it sleeps. Dry fast and dry right — sun-dry on tarps off the ground, or use a crib/solar dryer, turning grain until kernels dent with a fingernail and a moisture meter confirms the target. Every hour of delayed drying after harvest costs value: field-drying too long invites ear rot and weevil entry, while harvesting wet and heaping it invites aflatoxin, the invisible poison that docks prices and can destroy market access entirely.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=LC3siNirhmA",
          caption: "Corn drying and handling tips — how to dry and store maize safely.",
          summary: "A corn school video on drying and handling tips. It shows how to dry and store maize safely.",
        },
        {
          type: "code",
          text: "STORAGE DECISION TABLE\n\nMoisture (shelled maize)  Action\n> 18%                    Dry immediately — never store\n14–18%                   Dry before bagging; check weekly\n13.5%                    Store, ideally hermetic\n< 12%                    Store, but watch for insect entry\n\nHermetic options (no chemicals needed):\n  PICS (Purdue Improved Crop Storage) triple bags\n  Metal silos (200–3,000 kg)\n  Sealed drums / grain pro bags\n\nRule of thumb: 3–4 months of airtight storage protects\nmaize from weevils with ZERO pesticide — the same grain\nin woven bags needs chemical treatment by month 2.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never store visibly moldy or insect-damaged grain next to clean grain, and never mix old and new lots. Aflatoxin is produced by molds in warm, humid storage — it survives cooking and is regulated in most export markets, so one bad lot can fail an entire aggregation.",
        },
        {
          type: "paragraph",
          text: "The money is made twice: in the field and at the sale. Staple prices follow a classic cycle — low at harvest when everyone sells at once, rising 20–60% over the following 6–9 months. Farmers who can store well sell on the upswing; farmers who must sell at harvest effectively pay the buyer to store. Aggregation changes the game: joining a cooperative or bulking with neighbors converts a smallholder's 2-ton lot into a marketable container, unlocks better grades and terms, and spreads the risk of a failed sale. Grade matters — clean, dry, well-sorted grain earns a premium that costs only labor.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — A guide to maize marketing for extension officers",
              url: "https://openknowledge.fao.org/bitstreams/eb901481-2a1d-49bc-8a5a-f7fdb310765d/download",
            },
            {
              label: "IRRI — Rice Knowledge Bank: harvesting, drying & storage",
              url: "http://www.knowledgebank.irri.org/step-by-step-production/harvest",
            },
            {
              label: "FAO — Save and Grow in practice (maize, rice, wheat)",
              url: "https://openknowledge.fao.org/bitstreams/7e995fe6-73f6-4ea9-a0c3-2f29d2393983/download",
            },
          ],
        },
        {
          type: "quiz",
          title: "Storage & market",
          passPercent: 70,
          questions: [
            {
              question: "What is the target moisture content for storing shelled maize?",
              options: [
                "25%",
                "13.5%",
                "18%",
                "8%",
              ],
              answerIndex: 1,
            },
            {
              question: "What creates aflatoxin risk?",
              options: [
                "Drying grain in hermetic bags",
                "Harvesting early in the morning",
                "Molds in warm, humid storage",
                "Selling at the market",
              ],
              answerIndex: 2,
            },
            {
              question: "Which storage protects maize from weevils for 3–4 months with no pesticide?",
              options: [
                "Open baskets",
                "Woven bags",
                "Paper sacks in sunlight",
                "Hermetic bags (PICS) or sealed silos",
              ],
              answerIndex: 3,
            },
            {
              question: "What do staple prices usually do after harvest?",
              options: [
                "Rise 20–60% over the following 6–9 months",
                "Drop and stay low for years",
                "Never change",
                "Rise only if the grain is wet",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};