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

export const extraCourse22: ExtraCourse = {
  category: "Soil & Water",
  title: "Water Harvesting & Irrigation Systems",
  description:
    "Capture, store, and deliver water efficiently. From rainwater harvesting to drip irrigation — reduce water use by 50% while boosting yields.",
  priceCents: 0,
  durationMinutes: 30,
  order: 22,
  instructor: "Fatima Osman",
  instructorTitle: "Irrigation & Water Systems Engineer",
  modules: [
    {
      title: "Water harvesting fundamentals",
      objectives: [
        "Remember — define water harvesting and name its main techniques.",
        "Understand — explain how rainfall, catchment area, and storage interact.",
        "Apply — estimate the harvestable water from a roof or field catchment.",
        "Evaluate — judge whether a harvesting system fits a site’s rainfall pattern.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Every raindrop that hits your roof, driveway, or bare ground is a resource waiting to be captured. A 100 m² roof in a 500 mm rainfall zone collects 50,000 liters per year — enough to irrigate a significant garden. Water harvesting is the cheapest irrigation source available.",
        },
        {
          type: "paragraph",
          text: "The calculation is simple but the details matter. Potential harvest = catchment area × rainfall × runoff coefficient. A 100 m² metal roof in a 500 mm rainfall zone: 100 × 500 × 0.8 (metal coefficient) = 40,000 liters per year. The same roof in tile: 100 × 500 × 0.6 = 30,000 liters. In thatch: 100 × 500 × 0.4 = 20,000 liters. The roof material determines how much water you actually capture — and the difference between metal and thatch is 100% more water for the same rainfall.",
        },
        {
          type: "paragraph",
          text: "Water quality matters as much as quantity. The first flush of rain carries dust, bird droppings, insect residue, and atmospheric pollutants from the roof surface. A first flush diverter discards the first 1–2 liters per m² of roof area before allowing clean water into the tank. For a 100 m² roof, that means diverting the first 100–200 liters of each rainfall event. This simple device dramatically improves water quality and reduces tank sediment accumulation. Without it, tank water requires filtration before use — adding cost and maintenance.",
        },
        {
          type: "list",
          items: [
            "Catchment area × rainfall × coefficient = potential harvest (m² × mm × 0.8 = liters).",
            "Roof runoff coefficient: 0.8 for metal, 0.6 for tile, 0.4 for thatch.",
            "First flush diverter: discards the first 1–2 liters per m² to clean debris.",
            "Storage: ferro-cement tanks, plastic tanks, or lined earthen dams.",
            "Legal: check local regulations — some areas restrict rainwater harvesting.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=TJ3DUI7NvNk",
          caption: "Seven ways this farm harvests free water.",
          summary: "A farm tour of seven ways to harvest free water. It shows how the farm catches and stores rainwater for later use.",
        },
        {
          type: "code",
          prompt: true,
          text: "harvest-calculator\n[metal roof]  100 m² × 500 mm × 0.8 = 40,000 L/yr\n[tile roof]   100 m² × 500 mm × 0.6 = 30,000 L/yr\n[thatch]      100 m² × 500 mm × 0.4 = 20,000 L/yr\n\nfirst-flush\n[100 m² roof]  divert first 100–200 L per rain event\n[purpose]      remove dust, bird droppings, atmospheric pollutants\n[benefit]      cleaner water · less tank sediment · less filtration needed",
        },
        {
          type: "note",
          tone: "info",
          text: "In many arid regions, a single rainwater tank can provide 100% of a family's drinking water needs. The World Health Organisation estimates that 1,000 liters per person per year is the minimum for drinking and cooking — easily captured from 25 m² of metal roof in a 400 mm rainfall zone.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Texas A&M AgriLife - Rainwater Harvesting",
            url: "https://rainwaterharvesting.tamu.edu/",
            note: "The national reference for rainwater harvesting: catchments, first-flush, storage sizing and water quality.",
          },
          {
            label: "Texas A&M - Rainwater Harvesting Publications",
            url: "https://rainwaterharvesting.tamu.edu/publications/",
            note: "Free manuals on system planning, landscape methods and soil-storage infiltration design.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Harvesting basics",
          passPercent: 60,
          questions: [
            {
              question: "A 100 m² thatch roof collects how much less water than a metal roof in the same rainfall?",
              options: [
                "50% less — 20,000 L vs 40,000 L due to lower runoff coefficient",
                "The same amount",
                "75% less",
                "10% less",
              ],
              answerIndex: 0,
            },
            {
              question: "What does a first flush diverter prevent from entering the storage tank?",
              options: [
                "Rainwater",
                "Dust, bird droppings, and atmospheric pollutants from the roof surface",
                "Insects that fly into the tank",
                "Nothing — it is decorative",
              ],
              answerIndex: 1,
            },
            {
              question: "The minimum drinking water requirement per person per year is approximately:",
              options: [
                "10 liters",
                "100 liters",
                "1,000 liters — easily captured from 25 m² of metal roof",
                "100,000 liters",
              ],
              answerIndex: 2,
            },
            {
              question: "For a 100 m² roof, how much water should the first flush diverter discard?",
              options: [
                "1,000 liters",
                "1 liter total",
                "10–20 liters",
                "100–200 liters (1–2 liters per m² of roof)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Tank and dam construction",
      objectives: [
        "Remember — list the main storage options: tank, pond, dam, and subsurface.",
        "Understand — explain how soil type and site selection set dam feasibility.",
        "Apply — size a storage to a farm’s dry-season demand.",
        "Analyze — identify seepage and evaporation losses and how to reduce them.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Storage is the bridge between when rain falls and when plants need water. Above-ground plastic tanks are cheapest for under 10,000 liters. Ferro-cement tanks hold 10,000–100,000 liters at half the cost of plastic. Earthen dams with clay liners work for larger volumes.",
        },
        {
          type: "paragraph",
          text: "Ferro-cement tanks are the unsung hero of smallholder water storage. Built from a wire mesh frame plastered with cement mortar, they cost $0.10–0.20 per liter — half the price of plastic at $0.30–0.50 per liter. A 50,000-liter ferro-cement tank costs approximately $5,000–10,000, while the same volume in plastic would cost $15,000–25,000. The construction requires basic masonry skills (easily taught in a 2-day workshop) and local materials (wire, cement, sand). Once built, ferro-cement tanks last 30+ years with minimal maintenance — the cement continues to cure and strengthen over time.",
        },
        {
          type: "paragraph",
          text: "Every tank needs four essential components: an overflow pipe (prevents overtopping during heavy rain), an outlet valve (controls water delivery), a sediment trap (collects debris at the bottom — clean annually), and a mosquito screen (prevents breeding on the water surface). Position tanks on a compacted foundation (gravel pad or concrete slab) and elevate them 30–60 cm above the irrigated area for gravity-fed distribution. Every 10 cm of elevation provides approximately 1 kilopascal (0.1 bar) of pressure — enough for drip irrigation within 100 m of the tank.",
        },
        {
          type: "list",
          items: [
            "Plastic tanks: $0.30–$0.50 per liter capacity, last 15–20 years.",
            "Ferro-cement: $0.10–$0.20 per liter, needs skilled labor but lasts 30+ years.",
            "Earthen dam with clay liner: lowest cost per liter for volumes above 100,000 L.",
            "All tanks need: overflow pipe, outlet valve, sediment trap, and mosquito screen.",
            "Position tanks higher than the irrigated area for gravity-fed distribution.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "storage-comparison\n[plastic]      $0.30–$0.50/L  <10,000 L    15–20 year life\n[ferro-cement] $0.10–$0.20/L  10–100,000 L  30+ years · local skills\n[earthen]      lowest cost/L   >100,000 L   clay liner required\n\nessential-components\n[overflow]     pipe prevents overtopping during heavy rain\n[outlet]       valve controls water delivery\n[sediment]     trap at bottom — clean annually\n[mosquito]     screen prevents breeding on water surface\n[elevation]    10 cm = 0.1 bar pressure · enough for drip within 100 m",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=We-gMRrNwNY",
          caption: "Farm water series — how to construct a farm dam.",
          summary: "An episode of the Farm Water Series on dam construction. It shows the steps to build a farm dam for water storage.",
        },
        {
          type: "note",
          tone: "warn",
          text: "An earthen dam without a clay liner will leak through sandy or porous soil within weeks. The minimum clay content for an effective liner is 15–20%. Test your soil's clay content before building — a simple jar test (soil + water, shake, settle) reveals the proportion of sand, silt, and clay.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Missouri Extension G9474 - Managing Ponds and Lakes",
            url: "https://extension.missouri.edu/publications/g9474",
            note: "Site selection, design and construction of watershed ponds - what to check before you dig.",
          },
          {
            label: "Cornell Ponds - Other Pond Management Resources",
            url: "http://pond.dnr.cornell.edu/otherresources.htm",
            note: "Annotated guide to pond planning, design surveys, site selection and drainage-area sizing.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Storage systems",
          passPercent: 60,
          questions: [
            {
              question: "Why is ferro-cement more cost-effective than plastic for 50,000 L storage?",
              options: [
                "Ferro-cement costs $0.10–0.20/L vs plastic at $0.30–0.50/L — saving approximately 50%",
                "Plastic tanks cannot hold 50,000 L",
                "Ferro-cement is lighter to transport",
                "Ferro-cement is always cheaper to maintain",
              ],
              answerIndex: 0,
            },
            {
              question: "How much pressure does 30 cm of tank elevation provide for drip irrigation?",
              options: [
                "3 bar — too much for drip",
                "0.3 bar — sufficient for drip within 100 m",
                "0 bar — elevation has no effect on pressure",
                "30 bar — enough for any irrigation system",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the minimum clay content required for an effective earthen dam liner?",
              options: [
                "100% pure clay only",
                "50%",
                "15–20% — below this, the dam will leak through porous soil",
                "1–2%",
              ],
              answerIndex: 2,
            },
            {
              question: "Why must the sediment trap in a tank be cleaned annually?",
              options: [
                "Annual cleaning is optional",
                "It improves water taste",
                "Accumulated debris reduces tank capacity and can clog outlets and emitters",
                "Sediment traps self-clean naturally",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Drip irrigation design and installation",
      objectives: [
        "Remember — list the parts of a drip system from source to emitter.",
        "Understand — explain how pressure, filtration, and emitter spacing decide uniformity.",
        "Apply — design a drip layout for a block of crops and install it correctly.",
        "Evaluate — interpret pressure and flow checks to judge system performance.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Drip irrigation delivers water directly to the root zone — drop by drop. It uses 30–50% less water than overhead sprinklers and reduces foliar disease by keeping leaves dry. The key components: filter, pressure regulator, mainline, sub-main, laterals, and emitters.",
        },
        {
          type: "paragraph",
          text: "The filter is the most critical component in any drip system. Drip emitters have passages as narrow as 0.5–1.0 mm — a single grain of sand or flake of rust can block an entire emitter. The 150-mesh filter (100-micron opening) catches particles larger than most emitter passages. Without proper filtration, 30–50% of emitters will clog within the first season. The filter must be cleaned weekly during heavy use — most have a pressure gauge that shows when cleaning is needed (a 0.2 bar pressure drop across the filter indicates clogging).",
        },
        {
          type: "paragraph",
          text: "System layout follows hydraulic logic. Water flows from the tank through the mainline (25–50 mm PE pipe) to a sub-main that runs along one end of the field. Laterals (16 mm drip tape or tubing) branch off the sub-main along each crop row. The lateral length is limited by friction loss — 16 mm drip tape should not exceed 80–100 m on flat ground before pressure drops below effective range. For longer rows, split into zones with individual valves, or use larger-diameter laterals (20 mm) that support 150–200 m runs.",
        },
        {
          type: "list",
          items: [
            "Filter: 150-mesh minimum — clogged emitters are the #1 drip system failure.",
            "Pressure regulator: most drip systems run at 0.5–1.5 bar (7–22 PSI).",
            "Mainline: 25–50 mm polyethylene pipe from the tank to the field.",
            "Laterals: 16 mm drip tape or tubing along each crop row.",
            "Emitter spacing: 20–30 cm for row crops, 1 per plant for trees.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "drip-system-spec\n[filter]    150-mesh (100 micron) — clean weekly · 0.2 bar drop = clogged\n[pressure]  0.5–1.5 bar (7–22 PSI) via regulator\n[main]      25–50 mm PE pipe from tank to field\n[sub-main]  runs along one field end · feeds laterals\n[laterals]  16 mm drip tape · max 80–100 m on flat ground\n[emitter]   20–30 cm spacing — row crops · 1/tree for orchards\n\nhydraulic-limit\n[16mm tape]  max 80–100 m · pressure drops beyond this\n[20mm tube]  max 150–200 m · for longer rows",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=8AveE6-OHL8",
          caption: "How to install a large farm drip irrigation system — complete DIY guide.",
          summary: "Drip Depot gives a complete guide to installing a large farm drip irrigation system. It covers layout, mainlines, filters, and drip tape for a farm field.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Pressure-compensating (PC) emitters maintain uniform flow across a range of pressures — essential for sloped fields where gravity increases pressure at the downhill end. Without PC emitters, downhill plants receive 20–40% more water than uphill plants on the same lateral.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Colorado State - Drip Irrigation for Home Gardens",
            url: "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/",
            note: "Emitter spacing, pressure, filtration and layout for drip systems - the design step-by-step.",
          },
          {
            label: "WSU Extension - Drip Irrigation for the Yard and Garden",
            url: "https://pubs.extension.wsu.edu/product/drip-irrigation-for-the-yard-and-garden/",
            note: "Component-by-component setup guide with benefits, costs and common mistakes for small drip systems.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Drip irrigation",
          passPercent: 60,
          questions: [
            {
              question: "Why is the filter the most critical component in a drip system?",
              options: [
                "Filters add nutrients to the water",
                "Filters are only needed for dirty water sources",
                "It makes water flow faster",
                "Drip emitters have 0.5–1.0 mm passages — unfiltered particles block them within one season",
              ],
              answerIndex: 3,
            },
            {
              question: "What does a 0.2 bar pressure drop across the filter indicate?",
              options: [
                "The filter is clogged and needs cleaning",
                "The tank is empty",
                "The emitters are leaking",
                "The system is working perfectly",
              ],
              answerIndex: 0,
            },
            {
              question: "Why use pressure-compensating (PC) emitters on sloped fields?",
              options: [
                "They are cheaper than standard emitters",
                "They maintain uniform flow despite pressure changes from gravity, preventing downhill over-watering",
                "PC emitters do not require filtration",
                "They increase water pressure automatically",
              ],
              answerIndex: 1,
            },
            {
              question: "The maximum lateral length for 16 mm drip tape on flat ground is:",
              options: [
                "10 m",
                "50 m",
                "80–100 m before pressure drops below effective range",
                "500 m",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Sprinkler and micro-sprinkler systems",
      objectives: [
        "Remember — compare sprinkler and micro-sprinkler characteristics.",
        "Understand — explain how droplet size, pressure, and spacing affect uniformity and losses.",
        "Apply — select sprinkler spacing and operating pressure for a field and crop.",
        "Analyze — diagnose poor distribution patterns and their causes.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Sprinklers mimic rainfall — good for lawns, cover crops, and large-scale vegetable production. Micro-sprinklers bridge the gap between drip and sprinkler: they deliver 20–80 liters per hour in a small radius, perfect for orchards and nurseries.",
        },
        {
          type: "paragraph",
          text: "The critical matching problem in sprinkler design is precipitation rate vs soil infiltration rate. Clay soils absorb water at 5–25 mm/hour. Sandy soils absorb at 25–200 mm/hour. If a sprinkler delivers water faster than the soil absorbs it, the excess runs off — carrying topsoil, nutrients, and pesticides with it. A sprinkler system delivering 40 mm/hour on clay soil (infiltration 10 mm/hour) creates 30 mm/hour of runoff. The solution: use low-flow sprinklers, reduce operating pressure, or run the system in short cycles with breaks for absorption.",
        },
        {
          type: "paragraph",
          text: "Micro-sprinklers are the preferred solution for orchards and tree nurseries because they wet a defined radius (1–5 m) around the tree canopy without wetting the inter-row space. This reduces weed pressure between trees, concentrates water where roots are, and uses 30–40% less water than full-canopy sprinklers. Micro-sprinklers operate at low pressure (1.0–2.0 bar) and deliver 20–80 L/hr — matched to individual tree water demand. One micro-sprinkler per tree, positioned at the drip line, provides optimal coverage.",
        },
        {
          type: "list",
          items: [
            "Impact sprinklers: throw 10–25 m, good for large open areas.",
            "Rotary sprinklers: uniform coverage, 5–10 m radius.",
            "Micro-sprinklers: 20–80 L/hr, 1–5 m radius — ideal for tree canopies.",
            "Pop-up sprinklers: flush-mounted, ideal for permanent lawn installations.",
            "Always match precipitation rate to soil infiltration rate to prevent runoff.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "sprinkler-comparison\n[impact]     10–25 m throw · large open areas · high flow\n[rotary]     5–10 m radius · uniform coverage · medium flow\n[micro]      20–80 L/hr · 1–5 m radius · orchards & nurseries\n[pop-up]     flush-mounted · permanent lawns\n\ninfiltration-match\n[clay]       5–25 mm/hr absorption · need low-flow sprinklers\n[sandy]      25–200 mm/hr absorption · can handle higher flow\n[rule]       sprinkler delivery must not exceed soil infiltration rate",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=59_BmECmTZw",
          caption: "Seven types of sprinkler systems — spray, nozzle, impact, rotor and bubbler.",
          summary: "A Smart Farming Inside guide to seven types of sprinkler systems. It covers spray, nozzle, impact, rotor, and bubbler designs and where each works best.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Sprinklers on clay soil must run at low precipitation rates — if water arrives faster than soil absorbs it, runoff carries topsoil downhill. A simple test: place a tuna can in the sprinkler pattern and time how long it takes to fill 1 cm. If it fills in under 3 minutes (20 mm/hour), you are likely exceeding clay soil infiltration.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "NDSU - Selecting a Sprinkler Irrigation System",
            url: "https://www.ndsu.edu/agriculture/extension/publications/selecting-sprinkler-irrigation-system",
            note: "How to choose between center pivot, linear move, side-roll and hand-move sprinklers for your field.",
          },
          {
            label: "NC State - Stationary Sprinkler Irrigation System",
            url: "https://content.ces.ncsu.edu/stationary-sprinkler-irrigation-system-1",
            note: "Step-by-step guidelines for spacing, discharge and acreage of stationary (solid-set) sprinklers.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Sprinkler systems",
          passPercent: 60,
          questions: [
            {
              question: "Why are micro-sprinklers preferred over full-canopy sprinklers for orchards?",
              options: [
                "Full-canopy sprinklers do not work on trees",
                "They are more powerful",
                "They wet only the tree canopy radius, reducing weeds between trees and using 30–40% less water",
                "They cost less to purchase",
              ],
              answerIndex: 2,
            },
            {
              question: "A sprinkler delivering 40 mm/hour on clay soil (infiltration 10 mm/hour) creates:",
              options: [
                "No measurable effect",
                "Improved soil structure",
                "Perfect irrigation conditions",
                "30 mm/hour of runoff carrying topsoil, nutrients, and pesticides",
              ],
              answerIndex: 3,
            },
            {
              question: "The 'tuna can test' for sprinkler precipitation rate works by:",
              options: [
                "Timing how long it takes to collect 1 cm of water — under 3 minutes likely exceeds clay soil infiltration",
                "Testing water chemistry",
                "Counting fish in the can",
                "Measuring water temperature",
              ],
              answerIndex: 0,
            },
            {
              question: "Micro-sprinklers should be positioned at which part of the tree?",
              options: [
                "The trunk base",
                "The drip line — the edge of the canopy where feeder roots are most active",
                "The top of the tree",
                "Between trees in the inter-row space",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Scheduling and water efficiency",
      objectives: [
        "Remember — state the methods used to decide when and how much to irrigate.",
        "Understand — explain how soil moisture, crop stage, and weather set the schedule.",
        "Apply — build a weekly irrigation schedule using soil moisture or a water budget.",
        "Evaluate — compare irrigation efficiency measures and find where water is wasted.",
      ],
      content: [
        {
          type: "paragraph",
          text: "How much to irrigate and when — that is the question. Over-watering wastes water, leaches nutrients, and promotes root disease. Under-watering stresses plants and reduces yields. Soil moisture monitoring replaces guessing with data.",
        },
        {
          type: "paragraph",
          text: "The science of irrigation scheduling centres on two measurements: soil moisture tension (how hard roots must work to extract water) and soil moisture content (how much water is actually in the soil). Tensiometers measure tension in kilopascals (kPa): 0 kPa = saturated, 10–30 kPa = field capacity (ideal for most crops), 50–80 kPa = stressed, 100+ kPa = wilting point. The irrigation trigger for most vegetables is 30–50 kPa — water when the tensiometer reads this, not on a calendar schedule.",
        },
        {
          type: "paragraph",
          text: "Deep and infrequent watering is superior to shallow and daily for three reasons. First, deep watering (applying enough to wet the root zone to 30–45 cm) encourages roots to grow downward, accessing deeper moisture reserves and making plants more drought-resilient. Second, infrequent watering allows the top 5–10 cm of soil to dry between irrigations, reducing surface fungal growth and weed germination. Third, deep watering reduces total water use by 20–30% compared to daily shallow watering because less is lost to surface evaporation.",
        },
        {
          type: "list",
          items: [
            "Soil moisture meter: $20–$50, insert into root zone, read instantly.",
            "Tensiometer: measures soil water tension — the most accurate irrigation trigger.",
            "Water before dawn: less evaporation, less disease, better absorption.",
            "Deep and infrequent: one deep watering beats three shallow ones.",
            "Mulch reduces evaporation 50–70% — the cheapest water-saving tool.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "irrigation-scheduling\n[meter]     soil moisture meter — check at 15 cm depth\n[tensiometer] kPa readings: 0=saturated · 10–30=ideal · 50–80=stressed · 100+=wilting\n[trigger]   irrigate at 30–50 kPa · not on calendar schedule\n[timing]    water before dawn — lowest evaporation\n[frequency] deep and infrequent — wet to 30–45 cm depth\n[mulch]     5–8 cm layer — reduces evaporation 50–70%\n\ndeep-vs-shallow\n[deep]       30–45 cm depth · roots grow down · 20–30% less water\n[shallow]    daily surface wetting · roots stay shallow · more evaporation",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jpvbfYXKHss",
          caption: "Irrigation scheduling — how to apply the right amount of water.",
          summary: "Netafim explains irrigation scheduling. It shows how to decide how much water to apply and when, to use water efficiently.",
        },
        {
          type: "note",
          tone: "info",
          text: "Watering before dawn (4–6am) is optimal because wind is lowest, temperature is coolest, and humidity is highest — all three factors minimise evaporation losses. Evening watering is second-best but increases overnight leaf wetness, promoting fungal disease. Midday watering wastes 30–40% to evaporation.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Extension EM 9612 - Irrigation Water: How It's Delivered, How It's Measured",
            url: "https://extension.oregonstate.edu/catalog/em-9612-irrigation-water-how-its-delivered-how-its-measured",
            note: "Flow measurement and water accounting - the foundation of scheduling and efficiency records.",
          },
          {
            label: "CIMIS - California Irrigation Management Information System",
            url: "https://www.cimis.water.ca.gov/",
            note: "Free reference evapotranspiration (ETo) data from weather stations - plug into any scheduling method.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Scheduling",
          passPercent: 60,
          questions: [
            {
              question: "At what tensiometer reading should you irrigate most vegetables?",
              options: [
                "200 kPa — well past wilting",
                "100 kPa — at wilting point",
                "30–50 kPa — before plants become stressed",
                "0 kPa — when saturated",
              ],
              answerIndex: 2,
            },
            {
              question: "Deep and infrequent watering encourages roots to:",
              options: [
                "Stop growing entirely",
                "Stay near the surface where water is always available",
                "Grow downward into deeper moisture reserves, increasing drought resilience",
                "Shrink and become less productive",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is midday watering less efficient than dawn watering?",
              options: [
                "Midday water is too warm for plants",
                "No measurable difference between timing",
                "Plants cannot absorb water at midday",
                "30–40% of midday water is lost to evaporation due to heat and wind",
              ],
              answerIndex: 3,
            },
            {
              question: "How much water can a 5–8 cm mulch layer save through reduced evaporation?",
              options: [
                "5–10%",
                "20–30%",
                "50–70% — the cheapest water-saving tool available",
                "100% — mulch eliminates all evaporation",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Greywater recycling and water conservation",
      objectives: [
        "Remember — define greywater and its safe uses.",
        "Understand — explain the health and soil risks of using untreated greywater.",
        "Apply — design a simple greywater system for non-food crops.",
        "Evaluate — judge when greywater recycling is worth its cost and care.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Greywater — from sinks, showers, and laundry — can irrigate non-edible plants and, with basic filtration, fruit trees and vegetables. It extends your water supply by 30–40% at near-zero cost. The rule: use biodegradable soaps, irrigate below the canopy, and never store greywater more than 24 hours.",
        },
        {
          type: "paragraph",
          text: "Greywater differs from blackwater (toilet waste) in both composition and risk. Greywater contains soaps, detergents, skin cells, food particles, and trace oils — but not faecal bacteria. The key safety principle is subsurface delivery: applying greywater below the soil surface (via drip or trench) where soil microorganisms destroy pathogens within hours. Surface application of greywater on food crops creates a contamination risk — subsurface drip eliminates it.",
        },
        {
          type: "paragraph",
          text: "Greywater systems range from simple to complex. The simplest is a 'laundry to landscape' (L2L) system: a branched drain from the washing machine outlet distributes greywater to multiple garden zones without pumps or filters. The 25 mm pipe slopes downhill from the washing machine, splitting into 4–6 branches that deliver 20–40 litres per load to fruit trees and ornamentals. More complex systems include surge tanks, filters, and pumps for whole-house greywater reuse. The L2L system costs $50–100 in materials and handles 80% of household greywater.",
        },
        {
          type: "list",
          items: [
            "Greywater is 50–80% of household wastewater — a resource, not waste.",
            "Use only biodegradable, phosphate-free soaps for greywater irrigation.",
            "Branching drain systems direct greywater to garden without pumps.",
            "Never store greywater — use it within 24 hours to prevent bacterial growth.",
            "Greywater reduces fresh water demand for landscaping by 30–40%.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "greywater-system\n[source]    sinks, showers, laundry — 50–80% of household wastewater\n[simple]    laundry-to-landscape (L2L) · branched drain · no pumps\n[cost]      $50–100 materials · handles 80% of household greywater\n[delivery]  subsurface drip or trench — soil microbes destroy pathogens\n\nsafety-rules\n[soap]      biodegradable, phosphate-free only\n[store]     never store >24 hrs — bacterial growth\n[root veg]   never irrigate with greywater — subsurface fruit trees only",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=f-sRcVkZ9yg",
          caption: "How to Recycle Waste Water Using Plants",
          summary: "Andrew Millison shows how to recycle waste water using plants. It explains a planted system that filters greywater for reuse.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never use greywater on root vegetables that contact the soil directly (carrots, radishes, beets). Use only on fruit trees, ornamentals, or surface-drip on raised beds where fruit does not contact the soil. The subsurface delivery principle is non-negotiable for food safety.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Virginia Tech BSE-114 - Greywater Reuse",
            url: "https://pubs.ext.vt.edu/BSE/BSE-114/BSE-114.html",
            note: "What greywater is, what to avoid (no toilet or kitchen water), and safe subsurface irrigation design.",
          },
          {
            label: "Washington State DOH - Greywater Reuse",
            url: "https://doh.wa.gov/community-and-environment/wastewater-management/greywater-reuse",
            note: "Regulatory framework, system types and permitting for seasonal greywater irrigation systems.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Greywater and conservation",
          passPercent: 60,
          questions: [
            {
              question: "Why is subsurface delivery critical for greywater irrigation?",
              options: [
                "Soil microorganisms destroy pathogens within hours below the surface — eliminating contamination risk",
                "Surface delivery uses more water",
                "Subsurface delivery is cheaper",
                "It looks more professional",
              ],
              answerIndex: 0,
            },
            {
              question: "A laundry-to-landscape (L2L) system costs approximately:",
              options: [
                "$50,000",
                "$50–100 in materials and handles 80% of household greywater",
                "$5 for a bucket",
                "$1,000 minimum",
              ],
              answerIndex: 1,
            },
            {
              question: "Greywater differs from blackwater because it:",
              options: [
                "Requires treatment at a sewage plant",
                "Contains faecal bacteria",
                "Contains soaps and food particles but not faecal contamination",
                "Is always safe for drinking",
              ],
              answerIndex: 2,
            },
            {
              question: "Which crops should never be irrigated with greywater?",
              options: [
                "Ornamental plants",
                "None — greywater is safe for all crops with proper delivery",
                "Fruit trees with subsurface drip",
                "Root vegetables (carrots, radishes) that contact soil directly",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
