import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Printable digital downloads — field guides, checklists, calendars, and
 * templates the academy sells or gives away as lead magnets (CourseLit-style).
 * Content is structured sections rendered as a clean printable document, so
 * no file storage is needed.
 */

type SeedDownload = {
  title: string;
  slug: string;
  description: string;
  docType: "guide" | "checklist" | "calendar" | "template";
  priceCents: number;
  popular: boolean;
  sections: {
    heading: string;
    body?: string;
    items?: string[];
  }[];
};

const SEED_DOWNLOADS: SeedDownload[] = [
  {
    title: "Soil Sampling Field Guide",
    slug: "soil-sampling-field-guide",
    description:
      "How to take representative soil samples: grid patterns, probe depth, avoiding contamination, and what the lab report numbers actually mean.",
    docType: "guide",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "When to sample",
        body: "Sample at the same time each year, ideally 2–3 months before planting so you have time to adjust lime and fertilizer plans.",
        items: [
          "Once per 1–3 hectares, depending on field uniformity",
          "After harvest or before the first rains",
          "Never within 3 weeks of fertilizer application",
        ],
      },
      {
        heading: "Taking the sample",
        items: [
          "Use a clean stainless-steel probe or spade, 0–20 cm depth",
          "Walk a W or zig-zag pattern, not the field edge",
          "Take 15–20 cores per composite sample",
          "Mix cores in a clean bucket; discard stones and roots",
        ],
      },
      {
        heading: "Reading the report",
        items: [
          "pH below 5.5 — lime is usually the first investment",
          "Available phosphorus and potassium — compare to the crop's target range",
          "Organic matter % — the anchor for long-term fertility",
          "CEC tells you how fast the soil responds to amendments",
        ],
      },
    ],
  },
  {
    title: "Irrigation Scheduling Checklist",
    slug: "irrigation-scheduling-checklist",
    description:
      "A weekly field checklist to time irrigations from soil feel to crop stage — cuts water use without risking yield.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Weekly routine",
        items: [
          "Check soil moisture at 10, 20 and 40 cm before deciding",
          "Record last rainfall and irrigation amount",
          "Adjust for crop stage: establishment, flowering, fruit fill",
          "Inspect emitters/drips for clogs and leaks",
          "Note signs of over-watering: yellowing lower leaves, standing water",
        ],
      },
      {
        heading: "Quick field feel test (sandy loam)",
        items: [
          "Forms a weak ball and breaks apart — irrigate soon",
          "Forms a strong ball that ribbons — hold off",
          "Water pools on the surface — check for compaction or over-irrigation",
        ],
      },
    ],
  },
  {
    title: "Seasonal Crop Calendar",
    slug: "seasonal-crop-calendar",
    description:
      "A 12-month planning calendar for maize, beans, tomato, and groundnut — planting windows, critical growth stages, and scouting triggers.",
    docType: "calendar",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "Maize",
        items: [
          "Plant at the reliable onset of rains (not the first shower)",
          "Top-dress nitrogen at 4–6 weeks, knee-high stage",
          "Scout for fall armyworm weekly from emergence to tassel",
          "Harvest at 15–20% grain moisture; dry on racks, not the ground",
        ],
      },
      {
        heading: "Beans",
        items: [
          "Sow 2–3 weeks into the rains to dodge early rots",
          "Keep fields weed-free until flowering (critical window)",
          "Harvest when pods rattle; thresh the same week",
        ],
      },
      {
        heading: "Tomato",
        items: [
          "Nursery 4–6 weeks before transplanting",
          "Stake and prune to two stems for airflow",
          "Spray for blight preventively once the canopy closes",
        ],
      },
      {
        heading: "Groundnut",
        items: [
          "Plant at 5–8 cm depth on ridges for easy harvest",
          "Stop irrigation 2–3 weeks before lifting",
          "Lift at 70–90% maturity, dry pods to 8% moisture to beat aflatoxin",
        ],
      },
    ],
  },
  {
    title: "Farm Record Keeping Template",
    slug: "farm-record-template",
    description:
      "A printable ledger for crop inputs, labor, sales, and weather — the raw material for next season's decisions and loan applications.",
    docType: "template",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "How to use this ledger",
        body: "Fill one page per field per season. Every bag of seed, liter of chemical, and hour of labor gets a line — the season-end summary is what pays.",
        items: [
          "Inputs: date, product, quantity, cost, supplier",
          "Labor: date, task, person/days, wage paid",
          "Harvest & sales: date, crop, units, price, buyer",
          "Weather notes: rainfall events, storms, heat stress",
        ],
      },
      {
        heading: "Season-end summary",
        items: [
          "Total input cost per hectare",
          "Gross revenue and net margin per crop",
          "Highest-cost activity — what to question next season",
          "Compare actual yields to your target: where was the gap?",
        ],
      },
    ],
  },
  {
    title: "Pest Scouting Pocket Guide",
    slug: "pest-scouting-pocket-guide",
    description:
      "Spot the difference between damage and disease: key pests for maize, beans, and tomato, with economic thresholds that tell you when to spray.",
    docType: "guide",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Scouting basics",
        items: [
          "Walk a W pattern; check 20 plants at 5 stops",
          "Scout the underside of leaves — that's where they hide",
          "Record counts, not impressions: numbers drive the decision",
          "Spray only past the economic threshold — beneficial insects are free labor",
        ],
      },
      {
        heading: "Maize: fall armyworm",
        items: [
          "Look for window-pane feeding on new leaves and frass in whorls",
          "Threshold: 20–30% of plants with fresh damage at whorl stage",
          "Target the whorl at dusk when larvae are active",
        ],
      },
      {
        heading: "Tomato: whitefly & TYLCV",
        items: [
          "Whitefly on the underside of young leaves; sticky honeydew",
          "Tolerate low numbers — treat only if >10 per leaf on young plants",
          "Rogue infected plants fast; the virus has no cure",
        ],
      },
    ],
  },
  {
    title: "Post-Harvest Loss Checklist",
    slug: "post-harvest-loss-checklist",
    description:
      "The top ten causes of loss between field and market — and the cheap fixes that protect your harvest after the hard work is done.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Before harvest",
        items: [
          "Harvest at the right maturity — too early or too late both lose",
          "Cool the crop quickly; heat is the silent thief",
          "Sort damaged and diseased produce out before storage",
        ],
      },
      {
        heading: "In storage",
        items: [
          "Dry grain to 13% moisture before bagging",
          "Store off the ground on pallets, away from the wall",
          "Check weekly for moisture, weevils, and rodents",
          "Use hermetic bags for long-term grain storage",
        ],
      },
      {
        heading: "At the market",
        items: [
          "Pack to avoid bruising — cushion, don't pile",
          "Shade produce at the market; direct sun can cook it",
          "Sell the best quality first, then discount the rest",
        ],
      },
    ],
  },
  {
    title: "Soil Health Competence Checklist",
    slug: "soil-health-competence-checklist",
    description:
      "Prove the soil-health skills from the course: physical assessment, biology checks, structure tests, and the seasonal routines that build organic matter.",
    docType: "checklist",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "Reading the soil",
        items: [
          "I can dig a clean soil profile and describe texture, structure, and color",
          "I can run a ribbon test to estimate soil texture class",
          "I can spot compaction layers and explain their cause",
          "I can use a soil probe to check moisture at depth, not just the surface",
        ],
      },
      {
        heading: "Soil biology",
        items: [
          "I can count earthworms per spade square as a quick biology score",
          "I can recognize active root channels and fungal threads in the topsoil",
          "I can check residue breakdown rate to judge decomposition activity",
          "I can name at least three practices that feed soil biology",
        ],
      },
      {
        heading: "Building organic matter",
        items: [
          "I can schedule cover crops to keep roots in the ground year-round",
          "I can return crop residues instead of burning or removing them",
          "I can apply compost at a rate matched to soil test results",
          "I can track my organic matter trend across annual soil tests",
        ],
      },
      {
        heading: "Seasonal routine",
        items: [
          "I can time tillage to moisture conditions that avoid compaction",
          "I can rotate crops to break pest and disease cycles",
          "I can record observations in a field journal after every site visit",
          "I can spot early warning signs of a soil problem before yield drops",
        ],
      },
    ],
  },
  {
    title: "Fertility Plan Builder Checklist",
    slug: "fertility-plan-builder-checklist",
    description:
      "Work from a soil test to a season-ready fertility plan: target ranges, lime first, nutrient budgets, and the 4R decisions that keep money out of the drain.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Before you apply anything",
        items: [
          "I have a soil test no older than 3 years for every field",
          "I know my crop's target pH, P, and K ranges from the lab report",
          "I have calculated the nutrients removed by last season's harvest",
          "I have a lime plan when pH is below the crop's target",
        ],
      },
      {
        heading: "Making the plan",
        items: [
          "I have set application rates from soil test levels, not habit",
          "I have compared fertilizer products by cost per unit of nutrient",
          "I have chosen timing to match crop demand (e.g., sidedress N at V4-V8)",
          "I have chosen placement (band, starter, broadcast) for each nutrient",
        ],
      },
      {
        heading: "Across the rotation",
        items: [
          "I have credited nitrogen from previous legumes",
          "I have budgeted manure nutrients and subtracted them from fertilizer rates",
          "I have planned a 3-year fertility direction, not just this season",
          "I know which fields respond to P and K and which only need maintenance",
        ],
      },
    ],
  },
  {
    title: "Equipment Care & Safety Checklist",
    slug: "equipment-care-safety-checklist",
    description:
      "The walk-around that prevents breakdowns and the safety habits that prevent injuries: pre-start checks, PTO discipline, ROPS, and off-season storage.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Every session — the walk-around",
        items: [
          "I check tires for cuts, bulges, and correct pressure",
          "I check engine oil, coolant, and hydraulic fluid before starting",
          "I look for leaks, loose belts, and damaged guards",
          "I clear the area and confirm nobody is near before starting",
        ],
      },
      {
        heading: "PTO and implements",
        items: [
          "I confirm PTO shields and driveline guards are fitted and intact",
          "I connect implements with the PTO stopped and the engine off",
          "I never step over a running PTO shaft — I walk around it",
          "I wear fitted clothing and no loose straps near rotating parts",
        ],
      },
      {
        heading: "Rollover protection",
        items: [
          "My tractor has ROPS and I use the seat belt whenever it is up",
          "I lower heavy loads before traveling and cornering",
          "I slow down on slopes and avoid sharp turns at speed",
          "I never operate a folded-ROPS tractor without the belt off",
        ],
      },
      {
        heading: "Off-season storage",
        items: [
          "I winterize fuel, oil, battery, and cooling systems",
          "I store implements clean, greased, and off wet ground",
          "I keep a maintenance log with dates and hours",
        ],
      },
    ],
  },
  {
    title: "Sprayer Calibration Checklist",
    slug: "sprayer-calibration-checklist",
    description:
      "Calibrate before you open the valve: nozzle flow, speed check, and math that proves you are applying the labeled rate — no guesswork, no waste.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Before calibrating",
        items: [
          "I have cleaned the tank, lines, and filters",
          "I have checked nozzle tips for wear and replaced mismatched sizes",
          "I have the label rate and water volume per hectare written down",
          "I have a measuring jug, stopwatch, and tape measure ready",
        ],
      },
      {
        heading: "The calibration run",
        items: [
          "I have measured nozzle spacing and effective boom width",
          "I have timed the sprayer over a measured test distance",
          "I have collected each nozzle's output for 30-60 seconds",
          "I have compared individual nozzles and replaced any 10%+ outliers",
        ],
      },
      {
        heading: "The math that matters",
        items: [
          "I have calculated litres per hectare from the collected output",
          "I have adjusted pressure or speed to hit the label rate",
          "I have checked that the product dose per hectare matches the label",
          "I have recorded the settings so next season starts calibrated",
        ],
      },
      {
        heading: "Safety",
        items: [
          "I wear gloves and the required PPE when mixing and loading",
          "I calibrate away from water sources and drains",
          "I triple-rinse containers and dispose of them correctly",
        ],
      },
    ],
  },
  {
    title: "Greenhouse Season Checklist",
    slug: "greenhouse-season-checklist",
    description:
      "From clean-up to crop-out: sanitation, climate setpoints, irrigation checks, and scouting routines that keep a greenhouse profitable all season.",
    docType: "checklist",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "Pre-season clean-up",
        items: [
          "I remove last season's crop residue and weeds from the floor and benches",
          "I wash and disinfect benches, trays, and tools",
          "I check glazing, vents, fans, and heaters for damage",
          "I clean irrigation lines and injectors and test for clogs",
        ],
      },
      {
        heading: "Climate setpoints",
        items: [
          "I have set day/night temperature targets for the crop on the bench",
          "I have checked ventilation and heating thresholds on the controller",
          "I have confirmed sensors read correctly against a calibrated thermometer",
          "I have a plan for energy screens and their opening rules",
        ],
      },
      {
        heading: "Irrigation and nutrition",
        items: [
          "I know the EC and pH target for the crop and test feed daily",
          "I calibrate the injector before every new recipe batch",
          "I check drip emitters and booms for even distribution",
          "I track water use per crop and compare against expected demand",
        ],
      },
      {
        heading: "Weekly scouting",
        items: [
          "I scout every bay weekly and record pest numbers",
          "I check under leaves and in growing media for early signs",
          "I act on thresholds, not calendar sprays",
          "I keep the scouting log in the field journal",
        ],
      },
    ],
  },
  {
    title: "Compost & Soil Biology Checklist",
    slug: "compost-soil-biology-checklist",
    description:
      "Run a proper compost pile and prove the biology behind it: feedstocks, C:N balance, moisture and turning, maturity testing, and application rates.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Building the pile",
        items: [
          "I blend browns (carbon) and greens (nitrogen) in roughly a 25-30:1 ratio",
          "I shred coarse materials to speed decomposition",
          "I build the pile at least 1 m high and 1 m wide for self-heating",
          "I locate it away from water sources and drainage paths",
        ],
      },
      {
        heading: "Managing the process",
        items: [
          "I moisten the pile to wrung-sponge dampness",
          "I turn the pile when internal temperature passes 60-65 C",
          "I monitor temperature weekly through the active phase",
          "I keep a record of turnings, moisture, and temperature",
        ],
      },
      {
        heading: "Maturity and use",
        items: [
          "I can test maturity with the seed-germination or smell test",
          "I let the pile cure before applying to crops",
          "I apply compost at rates matched to soil tests and crop needs",
          "I track soil organic matter response across seasons",
        ],
      },
    ],
  },
  {
    title: "Poultry Flock Manager Checklist",
    slug: "poultry-flock-manager-checklist",
    description:
      "Run a healthy, productive flock: housing and brooding, feeding by stage, egg quality grading, biosecurity routines, and the records that keep the operation profitable.",
    docType: "checklist",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "Housing & brooding",
        items: [
          "I can set a brooder to 33-35 C at chick level and step it down weekly",
          "I can calculate stocking density and keep it inside breed standards",
          "I can set up feeders and drinkers so every bird reaches feed without competition",
          "I can spot litter that is too wet or too dusty and correct it",
        ],
      },
      {
        heading: "Feeding by stage",
        items: [
          "I can match starter, grower, and layer rations to the flock stage",
          "I can read a feed tag for protein and calcium levels",
          "I can track daily feed consumption against the flock standard",
          "I can adjust calcium for laying hens as production peaks",
        ],
      },
      {
        heading: "Egg quality & handling",
        items: [
          "I can candle eggs and cull cracks, stains, and checks",
          "I can grade eggs by weight class for market",
          "I can collect and store eggs pointed-end down at cool temperature",
          "I can track lay rate and spot a drop before it becomes a trend",
        ],
      },
      {
        heading: "Health & biosecurity",
        items: [
          "I can run a daily flock walk and spot sick birds by posture and behavior",
          "I can follow a footbath and visitor protocol without shortcuts",
          "I can isolate a sick bird and describe symptoms to a vet",
          "I can keep vaccination and treatment records up to date",
        ],
      },
    ],
  },
  {
    title: "Beekeeper Season Checklist",
    slug: "beekeeper-season-checklist",
    description:
      "A season on one page: hive setup, inspections, swarm control, honey harvest, and winter prep — the routines that keep colonies alive and productive.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Setup & first colony",
        items: [
          "I can site a hive with morning sun, windbreak, and a clear flight path",
          "I can assemble frames with foundation and space them correctly",
          "I can install a package or nuc and confirm the queen is accepted",
          "I can light and use a smoker calmly at the entrance and over the frames",
        ],
      },
      {
        heading: "Routine inspection",
        items: [
          "I can find the queen or confirm fresh eggs in 10 minutes or less",
          "I can read brood pattern and spot chalkbrood, foulbrood signs, or a failing queen",
          "I can judge stores by lifting the hive and know when to feed",
          "I can add supers ahead of the flow instead of behind it",
        ],
      },
      {
        heading: "Swarm control",
        items: [
          "I can spot queen cells and tell swarm, supersedure, and emergency cells apart",
          "I can relieve congestion with a split or more space before the flow peaks",
          "I can catch a swarm safely and house it",
        ],
      },
      {
        heading: "Harvest & winter prep",
        items: [
          "I can judge capped-honey readiness and harvest only capped frames",
          "I can extract and filter honey without overheating it",
          "I can do a mite check and treat on a schedule that fits my area",
          "I can set colonies into winter with weight, ventilation, and entrance sizing right",
        ],
      },
    ],
  },
  {
    title: "Livestock Nutrition Field Checklist",
    slug: "livestock-nutrition-field-checklist",
    description:
      "Feed the animal, not the label: assessing feeds, balancing rations, managing pasture, and reading body condition — the daily nutrition loop for cattle, sheep, and goats.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Feed assessment",
        items: [
          "I can request and read a forage analysis (protein, energy, minerals)",
          "I can score hay quality by leaf retention, color, smell, and maturity",
          "I can spot mold, heat damage, or spoilage and reject the lot",
          "I can compare feeds on cost per unit of energy or protein, not per ton",
        ],
      },
      {
        heading: "Ration balancing",
        items: [
          "I can calculate dry matter intake for a class of livestock",
          "I can balance a basic ration for protein and energy from feed test values",
          "I can introduce feed changes gradually over 7-10 days",
          "I can match mineral supplementation to the forage base and region",
        ],
      },
      {
        heading: "Pasture & grazing",
        items: [
          "I can estimate available forage per paddock before turnout",
          "I can set rest periods by growth stage rather than the calendar",
          "I can move water and minerals to control grazing distribution",
          "I can recognize overgrazing and pull stock before pasture decline",
        ],
      },
      {
        heading: "Body condition & troubleshooting",
        items: [
          "I can body-condition score cattle or small ruminants by feel, not look",
          "I can set BCS targets for breeding, calving/lambing, and lactation",
          "I can link a BCS drop to feed, parasites, health, or water and act on it",
          "I can keep feed records that connect cost to production",
        ],
      },
    ],
  },
  {
    title: "Sheep & Goat Manager Checklist",
    slug: "sheep-goat-manager-checklist",
    description:
      "The small-ruminant loop: breed and system choice, feeding, parasite control with FAMACHA, breeding and birthing seasons, and marketing meat, milk, and fiber.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "System & breed choice",
        items: [
          "I can match breed to purpose: meat, dairy, fiber, or land clearing",
          "I can size my system to land, browse, and market before buying stock",
          "I can select healthy replacements with sound feet, teeth, and udders",
        ],
      },
      {
        heading: "Feeding & nutrition",
        items: [
          "I can flush the ewes/does before breeding to lift twinning rates",
          "I can step up late-gestation feed to match fetal growth demand",
          "I can lactate-feed does/ewes to hold milk production without grain overload",
          "I can body-condition score and sort the flock into feed groups",
        ],
      },
      {
        heading: "Parasite control (FAMACHA)",
        items: [
          "I can FAMACHA-score eyelids and treat only animals that need it",
          "I can rotate dewormer classes to slow resistance",
          "I can use fecal egg counts to check treatment and pasture load",
          "I can spot barber pole worm signs: pale lids, bottle jaw, lagging behind",
        ],
      },
      {
        heading: "Breeding, birthing & health",
        items: [
          "I can set the breeding season so lambing/kidding matches feed and weather",
          "I can kit a birthing pen and assist a normal delivery without panic",
          "I can get colostrum into a newborn within the first hours",
          "I can trim hooves and vaccinate on a set schedule",
        ],
      },
      {
        heading: "Marketing",
        items: [
          "I can finish lambs/kids to the weight and condition my market wants",
          "I can compare auction, direct, and ethnic-market pricing before selling",
          "I can time sales to religious holidays and seasonal price peaks",
        ],
      },
    ],
  },
  {
    title: "Ag Drone Operator Checklist",
    slug: "ag-drone-operator-checklist",
    description:
      "Fly legal and useful: pre-flight checks, regulations, flight planning, NDVI crop scouting, spraying calibration, and turning drone data into field decisions.",
    docType: "checklist",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "Pre-flight & regulations",
        items: [
          "I can run the full pre-flight check: props, battery, GPS lock, RTH altitude",
          "I can verify my certification and airspace status for the field I fly",
          "I can set geofences and check for people, roads, and obstacles",
          "I can log battery cycles and retire packs on schedule, not on failure",
        ],
      },
      {
        heading: "Flight planning",
        items: [
          "I can plan a mission with correct altitude, overlap, and speed for the sensor",
          "I can pick flight timing for lighting and crop conditions, not convenience",
          "I can decide when weather grounds the flight: wind, rain, and heat limits",
        ],
      },
      {
        heading: "Crop scouting & NDVI",
        items: [
          "I can fly a mapped survey and read the NDVI map for stress zones",
          "I can ground-truth anomalies the map flags before acting on them",
          "I can compare flights over time to see whether a problem is spreading",
        ],
      },
      {
        heading: "Spraying & data to decisions",
        items: [
          "I can calibrate droplet size and swath for the target and drift risk",
          "I can mix and load to label rates with correct PPE",
          "I can turn flight data into a variable-rate or scouting action within a week",
          "I can archive maps with field and date so records are audit-ready",
        ],
      },
    ],
  },
  {
    title: "Precision Ag Data Checklist",
    slug: "precision-ag-data-checklist",
    description:
      "From yield map to management zone to variable-rate prescription: the GIS and AI data loop that turns field variability into decisions you can defend.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Data collection",
        items: [
          "I can calibrate yield monitor settings before harvest so maps are trustworthy",
          "I can collect soil samples on a grid or zone plan and georeference them",
          "I can organize layers (yield, soil, imagery) with consistent field names",
        ],
      },
      {
        heading: "Yield mapping & zones",
        items: [
          "I can read a yield map and separate real variability from pass artifacts",
          "I can build management zones from yield history, soil, and topography",
          "I can set a realistic zone count instead of over-segmenting the field",
        ],
      },
      {
        heading: "Variable rate & trials",
        items: [
          "I can write a VRT prescription from zone data and agronomy limits",
          "I can set up a simple on-farm trial (strips) to test the prescription",
          "I can calculate the return on a variable-rate pass before scaling it",
        ],
      },
      {
        heading: "Integration & decisions",
        items: [
          "I can overlay imagery, soil, and yield layers to explain a problem area",
          "I can question an AI recommendation against local agronomy before adopting it",
          "I can keep records that connect each decision to data and outcome",
        ],
      },
    ],
  },
  {
    title: "Tilapia Pond Manager Checklist",
    slug: "tilapia-pond-manager-checklist",
    description:
      "Run a clean tilapia crop from pond prep to market: construction and preparation, breeding and hatchery work, feed management, water quality, and harvest economics.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Pond preparation",
        items: [
          "I can size and site a pond with proper depth and drainage for tilapia",
          "I can run the full prep protocol: drain, dry, lime, fill, fertilize",
          "I can confirm the pond bottom dries and cracks before refilling",
          "I can verify water inlet and screens keep wild fish out",
        ],
      },
      {
        heading: "Breeding & hatchery",
        items: [
          "I can sex tilapia accurately and set breeding ratios in hapas or tanks",
          "I can time egg collection from mouthbrooding females",
          "I can incubate eggs and swim-up fry through first feeding",
          "I can grade fingerlings to control stunting from overbreeding",
        ],
      },
      {
        heading: "Feed & growth",
        items: [
          "I can match feed pellet size and protein to fish life stage",
          "I can feed to satiation on a schedule without overfeeding",
          "I can sample-grow fish monthly and adjust ration to biomass",
          "I can track feed conversion ratio and act when it climbs",
        ],
      },
      {
        heading: "Water quality & health",
        items: [
          "I can test dissolved oxygen, ammonia, and pH and know the danger zones",
          "I can respond to low oxygen with aeration before fish gasp at dawn",
          "I can spot disease signs early and isolate affected fish",
          "I can exchange water to reset quality without shocking the fish",
        ],
      },
      {
        heading: "Harvest & market",
        items: [
          "I can plan harvest to hit market size and season price peaks",
          "I can purge fish before sale to improve flavor and shelf life",
          "I can handle and transport live fish with minimal loss",
          "I can calculate cost per kg against pond records",
        ],
      },
    ],
  },
  {
    title: "Dairy Processing Checklist",
    slug: "dairy-processing-checklist",
    description:
      "Turn raw milk into safe, premium products: pasteurization discipline, cheese and yogurt making, butter and value-added lines, and the food-safety records buyers expect.",
    docType: "checklist",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "Milk handling & pasteurization",
        items: [
          "I can test milk quality (smell, acidity) before it enters the creamery",
          "I can chill fresh milk fast and hold it cold until processing",
          "I can pasteurize to target temperature and hold time with a calibrated thermometer",
          "I can cool pasteurized milk rapidly and log the batch",
        ],
      },
      {
        heading: "Cheese & yogurt",
        items: [
          "I can bring milk to culture temperature and time the ripening",
          "I can add rennet, check the clean-break, and cut curd at the right size",
          "I can cook, stir, and press curd to the moisture target of each cheese",
          "I can incubate yogurt to set and chill it at the right acidity",
        ],
      },
      {
        heading: "Butter & value-added",
        items: [
          "I can separate cream and churn butter to the right moisture",
          "I can wash and work butter correctly for storage life",
          "I can plan a value-added product (ghee, ice cream) with costed ingredients",
        ],
      },
      {
        heading: "Safety & business",
        items: [
          "I can clean and sanitize equipment between every batch",
          "I can keep batch, temperature, and cleaning records audit-ready",
          "I can label products to meet local food-safety rules",
          "I can cost each product and price it against the raw-milk ladder",
        ],
      },
    ],
  },
  {
    title: "Supply Chain & Post-Harvest AI Checklist",
    slug: "supply-chain-postharvest-ai-checklist",
    description:
      "Move produce faster and lose less: cold chain discipline, AI quality monitoring, demand forecasting, logistics, traceability, and cutting the waste out of your chain.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Cold chain discipline",
        items: [
          "I can cool produce to target temperature within hours of harvest (precool)",
          "I can hold the cold chain unbroken from field to buyer and log temperatures",
          "I can match storage temperature and humidity to each crop",
          "I can explain why every degree above optimal costs shelf life",
        ],
      },
      {
        heading: "Quality monitoring",
        items: [
          "I can grade produce consistently against a written standard",
          "I can use imaging or vision tools to sort defects at speed",
          "I can spot the stages where my chain loses the most quality and weight",
        ],
      },
      {
        heading: "Forecasting & logistics",
        items: [
          "I can forecast demand from sales history and season, not intuition alone",
          "I can match inventory to forecast and flag overstock before it spoils",
          "I can plan routes and loads so delivery time protects shelf life",
        ],
      },
      {
        heading: "Traceability & waste",
        items: [
          "I can trace any lot from buyer back to field and harvest date",
          "I can log every handler and step a batch passes through",
          "I can measure waste at each stage and target the biggest loss first",
          "I can turn near-expiry stock into a channel (discount, processing) before loss",
        ],
      },
    ],
  },
  {
    title: "Smart Livestock Monitoring Checklist",
    slug: "smart-livestock-monitoring-checklist",
    description:
      "Put sensors to work on health and fertility: choosing wearables, connecting them, reading behavior and alerts, and proving the system pays for itself.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Sensor selection & setup",
        items: [
          "I can match sensor type to goal: bolus for metabolism, tags for activity, cameras for behavior",
          "I can check battery life, accuracy, and cost per animal before buying",
          "I can choose connectivity (LoRaWAN, BLE, cellular) that covers my terrain",
          "I can place gateways so every animal reports without gaps",
        ],
      },
      {
        heading: "Reading the data",
        items: [
          "I can establish each animal's normal baseline before trusting deviations",
          "I can read activity and rumination shifts as health or heat signals",
          "I can ground-truth an alert in the pen before treating on data alone",
          "I can review dashboards on a schedule instead of firefighting",
        ],
      },
      {
        heading: "Health & fertility alerts",
        items: [
          "I can tune alert thresholds to cut false positives without missing cases",
          "I can route alerts so the right person sees them in time to act",
          "I can use estrus alerts to time insemination and track conception rates",
          "I can log outcomes against alerts to improve the system",
        ],
      },
      {
        heading: "ROI & scaling",
        items: [
          "I can calculate system cost per animal per year",
          "I can value saved animals, caught heats, and labor in money terms",
          "I can decide to scale from a pilot on evidence, not vendor promises",
        ],
      },
    ],
  },
  {
    title: "Agribusiness Basics Checklist",
    slug: "agribusiness-basics-checklist",
    description:
      "Think like a business, not just a producer: mapping the value chain, knowing your customer, costing your enterprise, and building resilience into the plan.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Value chain analysis",
        items: [
          "I can map every stage my product passes through from field to customer",
          "I can ask the five questions at each stage: transformation, cost, risk, control, improvement",
          "I can identify where the margin actually sits in my chain",
          "I can name the stage I should capture next and what it would take",
        ],
      },
      {
        heading: "Markets & pricing",
        items: [
          "I can describe my customer specifically, not as 'the market'",
          "I can price from cost plus margin, checked against what the customer pays",
          "I can compare channels (broker, market, direct) on net price after costs",
        ],
      },
      {
        heading: "The farm as a business",
        items: [
          "I can separate household and business money flows",
          "I can state my cost of production per unit for my main enterprise",
          "I can keep records that answer 'is this enterprise making money?'",
        ],
      },
      {
        heading: "Risk & growth",
        items: [
          "I can list my top five risks and what I do about each",
          "I can diversify income so no single failure sinks the season",
          "I can evaluate finance or partnership offers against a written plan",
        ],
      },
    ],
  },
  {
    title: "Farm Records Checklist",
    slug: "farm-records-checklist",
    description:
      "Records as a decision dashboard: the four streams every farm tracks, cash flow for seasonal businesses, the right digital tools, and benchmarking toward top-quartile performance.",
    docType: "checklist",
    priceCents: 0,
    popular: true,
    sections: [
      {
        heading: "The four streams",
        items: [
          "I can record income by enterprise with amount, date, and customer",
          "I can categorize expenses so I can see enterprise cost of production",
          "I can track what I owe and what is owed to me",
          "I can keep asset and loan records current enough to answer the bank",
        ],
      },
      {
        heading: "A system you keep",
        items: [
          "I can choose the lightest record system I will actually maintain",
          "I can set a fixed monthly review instead of a year-end scramble",
          "I can move up the hierarchy (shoebox → spreadsheet → software) as revenue grows",
        ],
      },
      {
        heading: "Cash flow & seasonality",
        items: [
          "I can map income and expenses across the year by month",
          "I can spot my cash-gap months before they arrive and plan for them",
          "I can use the projection to time sales, purchases, and credit",
        ],
      },
      {
        heading: "Decisions & benchmarking",
        items: [
          "I can answer 'is this enterprise profitable?' from my own records",
          "I can compare my margins against benchmarks and target the gap",
          "I can point to three decisions my records changed this year",
        ],
      },
    ],
  },
  {
    title: "Soil Sampling & Fertility Program Checklist",
    slug: "soil-sampling-fertility-program-checklist",
    description:
      "Sample right, read the report, plan the season: zone sampling, report interpretation, nutrient removal, fertilizer timing, and multi-year fertility programs.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Taking the sample",
        items: [
          "I can zone a field by soil type, yield pattern, and history before sampling",
          "I can pull 15-20 cores per zone at consistent depth in a zigzag pattern",
          "I can sample the same season each year so results compare",
          "I can air-dry and handle samples without contaminating them",
        ],
      },
      {
        heading: "Reading the report",
        items: [
          "I can interpret pH, P, K, and organic matter against crop targets",
          "I can apply lime and nutrient recommendations with rates I understand",
          "I can flag values that contradict my field history and recheck",
        ],
      },
      {
        heading: "Feeding the crop",
        items: [
          "I can estimate crop removal for my yield goal",
          "I can time nitrogen to uptake demand with split applications",
          "I can choose placement (band, broadcast, starter) to match the nutrient",
          "I can credit manure and prior legumes before buying fertilizer",
        ],
      },
      {
        heading: "Multi-year planning",
        items: [
          "I can build a fertility program that spans the rotation, not one season",
          "I can build a whole-farm nutrient budget before importing nutrients",
          "I can track soil test trends across years to confirm the program works",
        ],
      },
    ],
  },
  {
    title: "GAP & Food Safety Audit Checklist",
    slug: "gap-food-safety-audit-checklist",
    description:
      "Pass the audit because you run the practices daily: water testing, worker hygiene, sanitation, traceability, animal intrusion controls, and audit-day readiness.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Water quality",
        items: [
          "I can test agricultural water on the required schedule and keep results",
          "I can apply the water standard that matches use (irrigation vs wash water)",
          "I can correct a failing water test and document the fix",
        ],
      },
      {
        heading: "Worker hygiene & sanitation",
        items: [
          "I can train workers on handwashing and illness reporting — and log the training",
          "I can maintain toilet and handwash stations at required ratios",
          "I can clean and sanitize harvest containers and food-contact surfaces on schedule",
          "I can keep animals and their waste out of harvest areas",
        ],
      },
      {
        heading: "Traceability",
        items: [
          "I can assign lot codes that trace produce to field and harvest date",
          "I can run a mock recall in under the time my buyer requires",
          "I can keep records that link every batch to its inputs and handlers",
        ],
      },
      {
        heading: "Audit readiness",
        items: [
          "I can run against the checklist my buyer's standard uses, not just my habits",
          "I can show policy documents, training logs, and corrective actions on request",
          "I can close audit findings and prove they stay closed",
        ],
      },
    ],
  },
  {
    title: "Mushroom Grower Checklist",
    slug: "mushroom-grower-checklist",
    description:
      "Prove the full mushroom loop: substrate prep and pasteurization, sterile inoculation, colonization and fruiting conditions, clean harvest, and pricing for market.",
    docType: "checklist",
    priceCents: 0,
    popular: false,
    sections: [
      {
        heading: "Substrate preparation",
        items: [
          "I can match substrate to species (straw, sawdust, coffee grounds)",
          "I can chop and moisten straw to field capacity before pasteurizing",
          "I can pasteurize or sterilize substrate correctly for the method",
          "I can drain and cool substrate to spawn-safe temperature",
        ],
      },
      {
        heading: "Spawn & inoculation",
        items: [
          "I can source or produce quality spawn and store it correctly",
          "I can work in a still air box with clean technique",
          "I can mix spawn through substrate at the right rate",
          "I can bag or jar substrate with correct gas exchange",
        ],
      },
      {
        heading: "Colonization & fruiting",
        items: [
          "I can hold incubation temperature in the dark until full colonization",
          "I can spot contamination early and remove bags before it spreads",
          "I can trigger fruiting with light, fresh air, and humidity",
          "I can maintain humidity and air exchange through the flush",
        ],
      },
      {
        heading: "Harvest & market",
        items: [
          "I can harvest at the right maturity for species and shelf life",
          "I can harvest cleanly without damaging pins for the next flush",
          "I can store and package mushrooms to preserve quality",
          "I can price for restaurants, markets, and drying channels",
        ],
      },
    ],
  },
];

/** Idempotent seed: inserts only downloads whose slug is missing. */
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const __uid = await getAuthUserId(ctx);
    if (__uid) {
      const __u = await ctx.db.get(__uid);
      if (__u?.role !== "admin") {
        const __existing = await ctx.db.query("downloads").take(1);
        if (__existing.length > 0) throw new Error("Administrator access required.");
      }
    }
    const existing = await ctx.db.query("downloads").collect();
    const slugs = new Set(existing.map((d) => d.slug));
    let inserted = 0;
    for (const d of SEED_DOWNLOADS) {
      if (slugs.has(d.slug)) continue;
      await ctx.db.insert("downloads", { ...d, createdAt: Date.now() });
      inserted += 1;
    }
    return { inserted };
  },
});

/** Public catalog of downloads, free ones first. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    return (await ctx.db.query("downloads").collect()).sort((a, b) => {
      if (a.priceCents !== b.priceCents) return a.priceCents - b.priceCents;
      return Number(b.popular) - Number(a.popular);
    });
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return (
      (await ctx.db
        .query("downloads")
        .withIndex("by_slug", (q) => q.eq("slug", slug))
        .first()) ?? null
    );
  },
});

/**
 * Unlock a download for the signed-in student. Free resources unlock
 * immediately (paid). Paid ones start "pending" until the academy settles
 * them — mirrors the session waive flow; a Stripe checkout can be layered on
 * later without schema changes.
 */
export const purchase = mutation({
  args: { downloadId: v.id("downloads") },
  handler: async (ctx, { downloadId }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Sign in to download resources.");
    }
    const download = await ctx.db.get(downloadId);
    if (!download) {
      throw new Error("Resource not found.");
    }
    const existing = await ctx.db
      .query("downloadPurchases")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("downloadId"), downloadId))
      .first();
    if (existing) {
      return { ok: true as const, unlocked: existing.paymentStatus !== "pending" };
    }
    const paymentStatus = download.priceCents === 0 ? "paid" : "pending";
    await ctx.db.insert("downloadPurchases", {
      userId,
      downloadId,
      paymentStatus,
      createdAt: Date.now(),
    });
    return {
      ok: true as const,
      unlocked: paymentStatus !== "pending",
      pendingPayment: paymentStatus === "pending",
    };
  },
});

/** The downloads the signed-in student has unlocked, with unlock status. */
export const myPurchases = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const purchases = await ctx.db
      .query("downloadPurchases")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
    return Promise.all(
      purchases.map(async (p) => ({
        purchase: p,
        download: await ctx.db.get(p.downloadId),
      })),
    );
  },
});
