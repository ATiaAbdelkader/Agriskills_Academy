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

export const extraCourse89: ExtraCourse = {
  title: "Agroecology & Permaculture Design",
  description:
    "Design the farm as a living system — apply agroecology's principles and permaculture's design tools to stack crops, cycle nutrients, harvest water, and integrate animals into a resilient whole.",
  category: "Sustainable Agriculture",
  priceCents: 0,
  durationMinutes: 29,
  instructor: "Elena Vasquez",
  instructorTitle: "Agroecology & Design Instructor",
  order: 89,
  modules: [
    {
      title: "Agroecology: Farming as a Living System",
      objectives: [
        "Remember — list FAO's 10 elements of agroecology.",
        "Understand — explain how diversity, recycling and synergies replace purchased inputs.",
        "Apply — audit your current farm against the 10 elements.",
        "Create — a vision statement for your farm as a living system.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agroecology is farming designed from ecology: instead of fighting nature with inputs, you arrange the farm so that natural processes do the work — nitrogen fixed by legumes instead of bought from a bag, pests regulated by predators instead of sprays, nutrients recycled through animals and compost instead of lost to runoff. FAO frames this through 10 elements: diversity, co-creation of knowledge, synergies, efficiency, recycling, resilience, human and social values, culture and food traditions, responsible governance, and circular economy. The practical test of an agroecological farm is not its label but its trend: inputs per hectare falling, soil organic matter rising, and yields holding or improving.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=6Reh7c2-ewI",
          caption: "The 10 elements of agroecology — FAO's guide to sustainable agriculture and food systems.",
          summary: "An FAO video on the 10 elements of agroecology. It explains the elements that guide a transition to sustainable agriculture.",
        },
        {
          type: "code",
          text: "AGROECOLOGY AUDIT (rate each element 1–5)\n\n1. Diversity — crops, animals, trees, markets       ___\n2. Co-creation of knowledge — learning with others ___\n3. Synergies — animals feeding crops, trees\n   sheltering animals                                 ___\n4. Efficiency — inputs per unit of output            ___\n5. Recycling — nutrients looped on-farm              ___\n6. Resilience — survives drought, pests, price dips  ___\n7. Human & social values — fair labor, community    ___\n8. Culture & food traditions                         ___\n9. Responsible governance — decisions you control   ___\n10. Circular economy — waste becomes resource        ___\n\nTotal (max 50): ____   — score again every season.\nTwo consecutive rising scores = you are transitioning;\nfalling scores = an element is leaking somewhere.",
        },
        {
          type: "note",
          tone: "info",
          text: "Agroecology is a direction, not a certification box: a conventional farm that adds a legume rotation and a compost system is further along the transition than a 'certified organic' farm that imports everything in bags. Design the trend line, not the label.",
        },
        {
          type: "paragraph",
          text: "The entry point is usually one element, done well: a legume intercorp to cut the nitrogen bill, a composting system that recycles animal waste, or a tree line that shades livestock. Each success funds the next — the savings from one synergy pay for the next design step. Transition takes 3–7 years as soil biology rebuilds, and yields may dip in year one before they climb; plan the finances for that dip the way you would plan for a drought year, because it is the same discipline.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agroecology Knowledge Hub (10 Elements framework)",
              url: "https://www.fao.org/agroecology/overview/the-10-elements-of-agroecology/en",
            },
            {
              label: "FAO — What is agroecology (overview)",
              url: "https://www.fao.org/agroecology/overview",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "How many elements does the FAO framework use to describe agroecology?", options: ["12", "10", "7", "5"], answerIndex: 1 },
          { question: "According to the module, what is the practical test of an agroecological farm?", options: ["Its certification label", "Its trend — inputs falling, soil organic matter rising, yields holding", "The number of crops planted", "Its age as a farm"], answerIndex: 1 },
          { question: "How long does the transition typically take while soil biology rebuilds?", options: ["10–15 years", "One season", "3–7 years", "6 months"], answerIndex: 2 },
          { question: "Why should you plan finances for a first-year yield dip?", options: ["Legumes deplete soil fertility", "Certification requires it", "Yields always fall permanently", "The dip is normal while the system re-balances — treat it like a drought year"], answerIndex: 3 }
        ] },
      ],
    },
    {
      title: "Permaculture Design: Observe, Zones & Sectors",
      objectives: [
        "Remember — state the design sequence: observe, then zone, then sector, then element.",
        "Understand — explain how zones (use-frequency) and sectors (energy flows) organize a site.",
        "Apply — produce a base map with zones and sectors for your own farm.",
        "Create — a first-year site plan that places high-use elements closest to home.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Permaculture is a design toolkit that puts agroecology's principles into a plan. It begins with observation: a year of watching the land before changing it — where frost settles, where water flows, where wind hits, where the sun reaches each season. Then two mental maps organize everything: zones (by how often you visit — zone 0 is the house, zone 1 the daily vegetable beds and seedling nursery, zone 2 the weekly orchard and chickens, zone 3 the seasonal field crops, zone 4 the grazing and woodlot, zone 5 the wild) and sectors (by the energies that cross the site — sun, wind, frost, fire, wildlife, water runoff). Design places each element where it gets what it needs and gives what the farm needs: the compost heap near the kitchen and the vegetable zone; the chicken run where it can scratch ahead of the next planting; the windbreak where the wind actually arrives.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0mwRAf3z9ag",
          caption: "The 12 permaculture design principles explained.",
          summary: "A video on the 12 permaculture design principles. It explains each principle and how it guides a permaculture design.",
        },
        {
          type: "code",
          text: "SITE OBSERVATION SHEET (fill over one full year)\n\nSEASONAL MAP:\n  Frost pockets (cold air drains here)   ________\n  Flood / water-logged areas             ________\n  Dry hot spots                          ________\n  Prevailing wind direction              ________\n  Sun path (summer vs winter)            ________\n  Wildlife corridors / pressures         ________\n\nZONES (walk the farm, label each area 0–5):\n  Zone 0 house · Zone 1 daily beds · Zone 2 weekly\n  orchard/poultry · Zone 3 field crops · Zone 4\n  grazing/woodlot · Zone 5 wild\n\nSECTORS (arrows on a simple map):\n  sun  ↗   wind →   frost ↓   runoff ↘   fire ←\n\nDESIGN RULE: place every element where it needs\n  to be — and where its 'waste' is the next\n  element's food (chicken manure → fruit trees).",
        },
        {
          type: "note",
          tone: "warn",
          text: "The most common permaculture failure is building before observing: digging swales in a place the water never goes, or planting a windbreak where the wind never blows. One full year of observation — a simple notebook, a map, and patience — is the cheapest design tool you own.",
        },
        {
          type: "paragraph",
          text: "Start with zone 1 even on a whole-farm design: the daily beds, compost and nursery return the fastest and teach the system's loops (kitchen waste → compost → vegetables → kitchen). Every element should serve at least three functions — a hedge that is also a windbreak, a nitrogen fixer, and a source of poles and fodder — and every important function should have at least two elements behind it (two water sources, two income lines, two protein systems). That redundancy is what makes the design resilient rather than merely pretty.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Permaculture Principles — the 12 design principles",
              url: "https://permacultureprinciples.com/permaculture-principles/",
            },
            {
              label: "FAO — Agroecology Knowledge Hub (education & learning tools)",
              url: "https://www.fao.org/agroecology/new-knowledge-module/education-and-learning-tools/5/en",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the correct permaculture design sequence?", options: ["Observe, then zone, then sector, then element", "Element first, zone last", "Sector, element, zone, observe", "Zone, sector, observe, element"], answerIndex: 0 },
          { question: "How are zones and sectors defined?", options: ["Zones by energy flows, sectors by use frequency", "Zones by use frequency — how often you visit — and sectors by the energies crossing the site", "Zones by slope, sectors by soil type", "Zones by crop type, sectors by ownership"], answerIndex: 1 },
          { question: "Which zone holds the daily vegetable beds and seedling nursery?", options: ["Zone 3", "Zone 0", "Zone 1", "Zone 5"], answerIndex: 2 },
          { question: "Why does every important function need at least two supporting elements?", options: ["It reduces cost", "It looks natural", "Law requires it", "Redundancy is what makes the design resilient, not merely pretty"], answerIndex: 3 }
        ] },
      ],
    },
    {
      title: "Productive Polycultures & Guild Design",
      objectives: [
        "Remember — describe the vertical stacking layers of a food forest and the roles in a plant guild.",
        "Understand — explain why polycultures beat monocultures in stability and nutrient use.",
        "Apply — assemble a working guild around a chosen fruit tree.",
        "Create — a guild planting plan with species, spacing and roles.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A polyculture is several species in one space arranged to help each other; a guild is a designed team — the classic food-forest guild around a fruit tree includes a nitrogen fixer (a legume tree or shrub that feeds the soil), a dynamic accumulator (comfrey, with deep roots that mine minerals), a ground cover that smothers weeds, an insectary that flowers for pollinators and predators, and a climber or canopy partner. The layers stack: canopy, sub-canopy, shrub, herb, ground cover, root, and vine — each layer harvests a different slice of light, water and soil. The yield of a mature system is not one crop but many, spread across seasons, which is precisely what makes it resilient to the single-crop failures that wipe out monocultures.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=IhG1qS8kYOg",
          caption: "Polycultures and guilds — succession design and dense food forests.",
          summary: "A video on polycultures and guilds in permaculture. It covers succession design and dense food forests.",
        },
        {
          type: "code",
          text: "GUILD BUILDER (around one fruit tree)\n\nTree: mango / avocado / apple (pick one)\n\nLayer          Role        Species options\nCanopy         tree        (your choice)\nSub-canopy     shade/lite  banana, papaya (tropics)\nShrub          N-fixer     pigeon pea, leucaena,\n                           sea buckthorn (temperate)\nHerb           accumulator comfrey, tansy\nGround cover   smother     sweet potato, arachis\n                           peanut, clover\nRoot           mining      yams, cassava (edges)\nVine           extra yield passion fruit, yam bean\n\nChecklist before planting:\n  [ ] Each species has a role (not just 'pretty')\n  [ ] Spacing: mature crown of each species known\n  [ ] N-fixers = at least 10–15% of woody plants\n  [ ] Bloom calendar covers pollinators across seasons\n  [ ] Pest-attracting species balanced by predator\n      habitat (flowering herbs, perching posts)\n  [ ] Water needs compatible within each zone",
        },
        {
          type: "note",
          tone: "info",
          text: "Start guilds small and measure: one guild around one tree in year one, expanded by one or two per year. Polycultures are more complex to manage than they look — but the failures are cheap and the learning compounds exactly like the soil organic matter does.",
        },
        {
          type: "paragraph",
          text: "Companion planting has real science behind some pairs (maize + beans + squash — the milpa — works because beans fix nitrogen for maize and squash smothers weeds) and mostly folklore behind others. Trust the mechanism, not the myth: what matters is niche separation (different root depths, different heights, different seasons), nitrogen fixing, pest confusion through diversity, and predator habitat. When in doubt, plant the legume, the flower strip, and the deep-rooted accumulator — they earn their place in every system.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agroecology Knowledge Hub (diversity & synergies)",
              url: "https://www.fao.org/agroecology/overview/the-10-elements-of-agroecology/en",
            },
            {
              label: "Permaculture Principles — design principles (guilds & stacking)",
              url: "https://permacultureprinciples.com/permaculture-principles/",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "In the classic fruit-tree guild, which member fixes nitrogen?", options: ["A legume tree or shrub such as pigeon pea or leucaena", "Sweet potato ground cover", "The fruit tree itself", "Comfrey, the dynamic accumulator"], answerIndex: 0 },
          { question: "At least what share of woody plants should be nitrogen fixers?", options: ["1–2%", "10–15%", "90%", "50%"], answerIndex: 1 },
          { question: "Why does niche separation matter in a polyculture?", options: ["It reduces biodiversity", "It increases disease", "Different root depths, heights and seasons let species share space without direct competition", "It makes weeding harder"], answerIndex: 2 },
          { question: "Why does the milpa (maize + beans + squash) work?", options: ["All three need identical nutrients", "Beans fix nitrogen for maize while squash smothers weeds and holds moisture", "Squash shades out the maize", "It is purely tradition with no mechanism"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Water in the Landscape: Swales, Keyline & Ponds",
      objectives: [
        "Remember — list the water-harvesting earthworks and their functions.",
        "Understand — explain how slowing, spreading and sinking water recharges the soil.",
        "Apply — site a swale or basin using the landscape's contours.",
        "Create — a water-harvesting plan for one catchment on your farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Permaculture treats rain as a resource to catch, not a problem to drain: the goal is to slow it, spread it, and sink it — letting gravity move water into the soil where it becomes crop, tree and groundwater, instead of letting it run off the farm taking topsoil with it. The main tools: swales (contour trenches that catch runoff and let it soak), keyline design (plowing or planting along the keyline so water spreads evenly across the slope instead of channeling), ponds and dams in the right positions, and terraces where slopes are steep. Each liter caught above the field is a liter of irrigation saved below it — and a liter of erosion prevented.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_X-BMbLBozA",
          caption: "Permaculture keyline water systems — swales and water harvesting on the farm.",
          summary: "Don Tipping of Seven Seeds Farm explains permaculture keyline water systems. It shows how swales and water harvesting work on a farm.",
        },
        {
          type: "code",
          text: "WATER-HARVEST DECISION GUIDE\n\nSlope          Tool\n< 3%           broad beds, minor swales, mulch\n3–8%           contour swales / keyline furrows\n8–15%          terraces + grassed waterways\n> 15%          permanent cover (trees/grass) —\n               avoid cultivation\n\nSWALE CHECKLIST:\n  [ ] Dig ON CONTOUR (use a line level / water level)\n  [ ] Depth ~40–60 cm, berm on the DOWNHILL side\n  [ ] Spillway at the end so excess water escapes safely\n  [ ] Plant berm with deep-rooted grasses/trees to hold it\n  [ ] Mulch the basin; expect it to fill and drain slowly\n\nPOND SITING:\n  [ ] Catch the largest runoff area with least excavation\n  [ ] Never build across a drainage way without a spillway\n  [ ] Line with clay/geo-membrane if sandy soils\n  [ ] Fence livestock OUT of the drinking source\n\nKEYLINE: plow/till parallel to the keyline contour\nso water spreads across the slope — the cheapest\nwhole-field water upgrade on rolling land.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Earthworks fail in two ways: built off-contour (water channels along the slope instead of across it) and built without spillways (a full swale that overtops in a storm becomes a gully). Test every contour line with water before committing the digger — a hose and a level cost nothing and prevent years of repairs.",
        },
        {
          type: "paragraph",
          text: "Combine the macroscale (swales, ponds, terraces) with the microscale (mulch, cover crops, organic matter) — the same 1% organic matter that adds ~150,000 litres of water-holding capacity per hectare is the sponge that the swales feed. Water design is also risk design: every harvested liter is drought insurance, and every safe spillway is flood insurance. Map the farm's runoff paths in the next heavy rain (a ten-minute walk in the storm teaches more than any map), then build the catchments in order of the damage they prevent.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agroecology Knowledge Hub (recycling & efficiency)",
              url: "https://www.fao.org/agroecology/overview/the-10-elements-of-agroecology/en",
            },
            {
              label: "Permaculture Principles — design principles (catch & store energy)",
              url: "https://permacultureprinciples.com/permaculture-principles/",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the permaculture goal for rainwater?", options: ["Store every drop in tanks", "Export it downhill", "Drain it off the farm as fast as possible", "Slow it, spread it, and sink it"], answerIndex: 3 },
          { question: "A swale must be dug…", options: ["On contour", "Straight down the slope", "Anywhere convenient", "Only in sandy soil"], answerIndex: 0 },
          { question: "Which slope range suits contour swales and keyline furrows in the decision guide?", options: ["Under 1%", "3–8%", "Any slope", "Over 15%"], answerIndex: 1 },
          { question: "What protects a full swale from overtopping in a storm?", options: ["Taller berms alone", "A concrete lining", "A spillway so excess water escapes safely", "Deeper trenches"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Soil Building & Nutrient Cycling",
      objectives: [
        "Remember — list the on-farm nutrient loops and their entry points.",
        "Understand — explain why composting and animal integration turn waste into fertility.",
        "Apply — run a compost system and a chop-and-drop or mulch cycle.",
        "Create — a year-round fertility plan with zero external nitrogen dependency as the target.",
      ],
      content: [
        {
          type: "paragraph",
          text: "In an agroecological system, fertility is a loop, not a purchase: crop residues feed animals, animal manure feeds compost, compost feeds the soil, the soil feeds the crops, and the deep-rooted accumulator pulls minerals up from below while the legume pulls nitrogen from the air. The design work is connecting the loops that are already on your farm but currently leaking — the kitchen waste that goes to the pit instead of the compost, the manure that sits in the yard instead of the field, the prunings that are burned instead of chipped. Every ton of organic matter you cycle on-farm is a ton you do not have to buy.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NVhY4ssMtbI",
          caption: "Nutrient cycling — how soil organisms cycle nutrients for plants.",
          summary: "A Soil Food Web School video on nutrient cycling. It explains how soil organisms cycle nutrients for plants.",
        },
        {
          type: "code",
          text: "ON-FARM NUTRIENT LOOP MAP (draw yours)\n\nSources → Path → Use\nKitchen/veg waste → compost bin → vegetable beds\nCrop residues → animal feed/bedding → manure →\n  compost → field\nPrunings/wood → chop-and-drop mulch → tree dripline\nLegume prunings → green manure → next crop\nAnimal bedding → deep litter → compost → field\n\nCOMPOST QUICK RULES:\n  [ ] C:N ≈ 25–30:1 (roughly 2 parts brown : 1 part green)\n  [ ] Moisture like a wrung sponge\n  [ ] Turn when hot (every 3–7 days) or use a static\n      system and wait longer\n  [ ] Ready when dark, crumbly, earthy — not stinky\n\nBIOCHAR (optional): char crop residues, charge with\n  compost/manure, apply — lasts centuries in soil\n  and holds both water and nutrients.",
        },
        {
          type: "note",
          tone: "info",
          text: "Animals are the farm's fertility engines: a single cow cycling 10–15 tonnes of manure a year (with bedding) can supply the phosphorus and potassium for a hectare, and poultry in movable pens till, fertilize and pest-control in one pass. Match animal numbers to the land's carrying capacity and the fertility loop closes itself.",
        },
        {
          type: "paragraph",
          text: "Build the soil in layers and measure it in decades: green manures and cover crops in the rotation, mulch that never leaves the soil bare (bare soil is the farm's leak — it erodes, dries and starves the biology), and minimum disturbance where it suits the system. The measurable target: soil organic matter rising 0.5–1% over five years, which translates directly into water-holding, nutrient-holding and drought resistance. Soil tests every 2–3 years tell you which loops are closing and which are still leaking.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agroecology Knowledge Hub (recycling & soil health)",
              url: "https://www.fao.org/agroecology/new-knowledge-module/publications/55/en",
            },
            {
              label: "Permaculture Principles — design principles (produce no waste)",
              url: "https://permacultureprinciples.com/permaculture-principles/",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "In an agroecological system, fertility is…", options: ["A subsidy", "A fixed property of the soil", "A purchase", "A loop that connects what is already on the farm"], answerIndex: 3 },
          { question: "What C:N ratio should a compost pile roughly target?", options: ["25–30:1 — about 2 parts brown to 1 part green", "1:1", "100:1", "5:1"], answerIndex: 0 },
          { question: "Why is bare soil called the farm's leak?", options: ["It fixes nitrogen", "It erodes, dries out and starves the soil biology", "It grows too many crops", "It holds too much water"], answerIndex: 1 },
          { question: "What measurable soil target does the module set for five years?", options: ["pH of exactly 7", "Zero earthworms", "Soil organic matter rising 0.5–1%", "100% chemical-free inputs"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Integrating Animals & Designing the Whole Farm",
      objectives: [
        "Remember — describe the animal roles in an integrated farm: grazer, tiller, pest control, fertility engine.",
        "Understand — explain how agroforestry and silvopasture stack production and shelter.",
        "Apply — run a rotational grazing or penning plan for one livestock group.",
        "Create — a whole-farm transition map with a 3-year step plan.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The final design move is integration: the farm becomes a single system where every part serves several functions and no waste leaves the gate. Chickens in movable pens scratch and fertilize ahead of planting; pigs (where suitable) till and clear; cattle and goats rotate through paddocks, grazing, manuring and cycling forage; trees shelter livestock (silvopasture), produce fruit, fodder and firewood, and fix nitrogen (agroforestry). Each animal species occupies a niche — different browse height, different grazing preference — so the system uses the landscape fully and the animals themselves stay healthier in the diversity.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Yg5mzpjmOrI",
          caption: "An 8-acre permaculture farm that combines trees, livestock and productive crops.",
          summary: "A tour of an 8-acre permaculture farm. It shows how trees, livestock, and a productive market garden work together.",
        },
        {
          type: "code",
          text: "ROTATIONAL GRAZING — SIMPLE PLAN\n\nRule: graze short, rest long.\n  1. Divide pasture into 6–10 paddocks\n  2. Graze each paddock 2–5 days (or 1–3 for\n     poultry pens)\n  3. Rest 30–60 days before regrazing\n  4. Move when 50–60% of forage is eaten — never\n     graze below 5 cm stubble on most grasses\n\nWHOLE-FARM INTEGRATION MAP (draw once, revise yearly):\n  water → soil → pasture → animals → manure →\n  crops → kitchen → compost → soil  (the loops)\n\n3-YEAR TRANSITION PLAN:\n  Year 1: choose 2 elements (e.g. legume rotation +\n          compost system); audit score baseline\n  Year 2: add the integration (e.g. poultry pens or\n          rotational grazing); re-audit\n  Year 3: add agroforestry (tree lines, fodder banks);\n          target 2 consecutive rising audit scores",
        },
        {
          type: "note",
          tone: "warn",
          text: "Integration is power, but also responsibility: each animal added changes the whole loop — more manure than the compost can take becomes a pollutant, and more animals than the pasture rests become overgrazing. Add one integration at a time and let the system re-balance before the next.",
        },
        {
          type: "paragraph",
          text: "A whole-farm design is never finished — it is a map you revise every season as observation teaches you what the land actually does. The transition plan above is deliberately small: two elements in year one, one integration in year two, trees in year three — because the farms that succeed at this are the ones that sequence their changes, keep their agroecology audit scores rising, and treat the design as a living document rather than a one-time blueprint. The prize at the end is not just lower input bills but a farm that is measurably more resilient to drought, pests and price shocks — the same resilience this course's sister modules build for weather and climate.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agroecology Knowledge Hub (the 10 Elements framework)",
              url: "https://www.fao.org/agroecology/overview/the-10-elements-of-agroecology/en",
            },
            {
              label: "Permaculture Principles — the 12 design principles",
              url: "https://permacultureprinciples.com/permaculture-principles/",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the rule of thumb for rotational grazing?", options: ["Graze continuously without moving", "Rest pastures permanently", "Graze long, rest short", "Graze short, rest long"], answerIndex: 3 },
          { question: "When do you move the animals?", options: ["When 50–60% of the forage is eaten", "Only at season's end", "When they stop eating entirely", "Never"], answerIndex: 0 },
          { question: "How does the module suggest sequencing the whole-farm transition?", options: ["Change everything in year one", "Two elements in year one, one integration in year two, trees in year three", "Trees first, nothing else", "A random order"], answerIndex: 1 },
          { question: "What happens when animals are added faster than the system re-balances?", options: ["Yields double automatically", "Soil biology speeds up", "Manure becomes a pollutant and pasture overgrazes", "Nothing at all"], answerIndex: 2 }
        ] },
      ],
    },
  ],
};