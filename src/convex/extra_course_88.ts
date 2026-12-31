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

export const extraCourse88: ExtraCourse = {
  title: "Agrometeorology & Weather Risk",
  description:
    "Turn weather from a gamble into a managed input — read and act on forecasts, protect crops from frost, heat and drought, prepare for storms, and build a farm plan that survives the climate you actually have.",
  category: "Sustainable Agriculture",
  priceCents: 0,
  durationMinutes: 28,
  instructor: "James Otieno",
  instructorTitle: "Agrometeorology & Climate Risk Instructor",
  order: 88,
  modules: [
    {
      title: "Weather vs Climate & the Farming Calendar",
      objectives: [
        "Remember — distinguish weather from climate and list the key weather variables that drive farm decisions.",
        "Understand — explain how temperature, rainfall and solar radiation set crop growth windows.",
        "Apply — calculate growing-degree-days for a crop from daily temperatures.",
        "Create — a season calendar that maps farm operations to weather windows and risks.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Weather is what happens this week; climate is what you can expect over decades. Farmers lose money when they manage one as if it were the other: planting to last year's rains (climate memory) when this year's forecast says otherwise, or making a 10-year infrastructure investment because of one wet season. Every on-farm decision — when to plant, spray, irrigate, harvest, dry, store — is a weather decision with a climate context. The three variables that matter most are temperature (growth speed and stress thresholds), rainfall (water supply timing), and solar radiation (yield ceiling). Learn the thresholds for your crops and livestock, then build the calendar around them.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vH298zSCQzY",
          caption: "What is the difference between weather and climate? A NASA explainer.",
          summary: "A NASA explainer on the difference between weather and climate. It shows how weather differs from long-term climate.",
        },
        {
          type: "code",
          text: "GROWING-DEGREE-DAYS (GDD) CALCULATOR\n\nGDD/day = (Tmax + Tmin)/2 − Tbase   (if > 0)\n\nExample — maize (Tbase 10°C):\n  Day: Tmax 28°C, Tmin 14°C\n  GDD = (28 + 14)/2 − 10 = 21 − 10 = 11 GDD\n\nTypical heat requirements:\n  Maize to silking     ≈ 800–1,100 GDD\n  Maize to maturity    ≈ 1,400–1,600 GDD\n  Wheat to maturity    ≈ 1,100–1,500 GDD\n  Tomato to maturity   ≈ 1,200–1,500 GDD\n\nUse GDD to time sprays, irrigation and harvest —\nplants grow by heat, not by calendar date.",
        },
        {
          type: "note",
          tone: "info",
          text: "Build your season calendar in three layers: (1) fixed commitments (seed orders, contracts, loans), (2) weather-triggered actions (plant after X mm of rain, spray before rain within 24h), and (3) contingency moves (what you do if the window misses). Farms that write layer 3 in advance panic less and lose less.",
        },
        {
          type: "paragraph",
          text: "Local knowledge still matters — nobody knows your valley's frost pockets and dry spells like the farmers who live in them — but it must be combined with, not replaced by, station data and forecasts. Start a simple farm weather log (rain gauge, max/min thermometer, one line a day): after two seasons you own a local climate record that beats any regional average, and it makes every later decision in this course more precise.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO–WMO — Empowering farmers: the role of agrometeorological services",
              url: "https://www.fao.org/partnerships/fao-un-system/UN-Partners/fao-and-wmo/empowering-farmers--the-role-of-agrometeorological-services-in-sustainable-agriculture/en",
            },
            {
              label: "WMO — Guide to Agricultural Meteorological Practices (WMO-No. 134)",
              url: "https://mgmtmo.ru/edumat/wmo/134_en.pdf",
            },
          ],
        },
        {
          type: "quiz",
          title: "Weather vs climate",
          passPercent: 70,
          questions: [
            {
              question: "What is weather?",
              options: [
                "What you can expect over decades",
                "What happens this week",
                "Only rainfall",
                "The same thing as climate",
              ],
              answerIndex: 1,
            },
            {
              question: "How do you calculate growing degree days per day?",
              options: [
                "Tmax − 100",
                "Rainfall in mm divided by 10",
                "(Tmax + Tmin) / 2 − Tbase",
                "Tmax × Tmin",
              ],
              answerIndex: 2,
            },
            {
              question: "Maize needs about how many growing degree days to reach silking?",
              options: [
                "2,000–3,000 GDD",
                "50–100 GDD",
                "300–400 GDD",
                "800–1,100 GDD",
              ],
              answerIndex: 3,
            },
            {
              question: "Which is NOT one of the three weather variables the module says matter most?",
              options: [
                "Milk price",
                "Temperature",
                "Rainfall",
                "Solar radiation",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Reading Forecasts & Agrometeorological Services",
      objectives: [
        "Remember — list the forecast horizons and what each one is reliable for.",
        "Understand — explain probability in forecasts and why a 60% rain chance is an action, not a shrug.",
        "Apply — translate a 10-day bulletin into concrete field decisions.",
        "Create — a weekly forecast-to-actions routine for your farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Forecasts are only useful if you know what they are good at: the 0–3 day window is reliable enough to plan spraying and irrigation; the 4–10 day window guides planting and harvest timing; the seasonal outlook (1–3 months) is probabilistic — it shifts odds, it never guarantees. National meteorological services and agrometeorological bulletins (10-day advisories during the season) are the backbone for smallholders everywhere; phone apps add convenience but are only as good as the station data and warnings behind them. Learn your service's bulletin format and check it on a fixed day — Monday's bulletin becomes your weekly farm meeting.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=GkE3F5AuWBQ",
          caption: "How to read a weather map — a University of Illinois Extension guide.",
          summary: "A University of Illinois Extension guide on how to read a weather map. It shows how to read fronts, pressure, and other symbols.",
        },
        {
          type: "code",
          text: "FORECAST-TO-ACTION TABLE\n\nForecast signal                  Action to take\nRain > 10 mm in 24–48 h         Delay spray; check drainage;\n                                 cover drying grain\nRain during flowering            Prepare for pollination stress;\n                                 plan supplemental irrigation\nWind gust > 40 km/h             Hold sprays; brace seedlings;\n                                 postpone fertilizer topdress\nTemperature > crop stress       Shift irrigation to night;\nthreshold (e.g. 32°C maize)     shade young stock\nFrost risk in 72 h              Read Module 3 checklist NOW\nSeasonal outlook drier than     Reduce area of thirsty crops;\nnormal                          line up drought-resistant seed\n\nPROBABILITY RULE: treat '60% chance of rain' as\n'plan around rain, back it up with a dry plan' —\nnot as a coin flip.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Beware the confident app with no provenance: a forecast from a model trained on a city 200 km away can be wrong about your valley's frost and rain. Cross-check any high-stakes call (planting, spraying, frost night) against the national service's bulletin before acting.",
        },
        {
          type: "paragraph",
          text: "Build the habit: every Monday, pull the 10-day bulletin and write the week's three weather-sensitive decisions. Every evening in season, glance at tomorrow's rain and wind for the next morning's spray/dry window. The routine costs five minutes and is worth more than most inputs — because every input you apply is wasted if the weather inverts the conditions it was chosen for.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO–WMO — Empowering farmers: agrometeorological services",
              url: "https://www.fao.org/partnerships/fao-un-system/UN-Partners/fao-and-wmo/empowering-farmers--the-role-of-agrometeorological-services-in-sustainable-agriculture/en",
            },
            {
              label: "WMO — Guide to Agricultural Meteorological Practices (WMO-No. 134)",
              url: "https://mgmtmo.ru/edumat/wmo/134_en.pdf",
            },
          ],
        },
        {
          type: "quiz",
          title: "Reading forecasts",
          passPercent: 70,
          questions: [
            {
              question: "Which forecast window is reliable enough to plan spraying and irrigation?",
              options: [
                "10 years",
                "0–3 days",
                "30 days",
                "6 months",
              ],
              answerIndex: 1,
            },
            {
              question: "How should you treat a 60% chance of rain?",
              options: [
                "As a guarantee of no rain",
                "Ignore it",
                "Plan around rain, and back it up with a dry plan",
                "As a guarantee of rain",
              ],
              answerIndex: 2,
            },
            {
              question: "What should you do when more than 10 mm of rain is expected in 24–48 hours?",
              options: [
                "Harvest everything",
                "Spray immediately",
                "Irrigate at midday",
                "Delay spray and cover drying grain",
              ],
              answerIndex: 3,
            },
            {
              question: "What can the 1–3 month seasonal outlook tell you?",
              options: [
                "It is probabilistic — it shifts the odds, but never guarantees",
                "It is certain",
                "It is useful only for tomorrow",
                "It is never published",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Frost & Cold Protection",
      objectives: [
        "Remember — distinguish radiation frost from advective freeze and state the crops' critical temperatures.",
        "Understand — explain why site, ground cover and moisture decide frost damage.",
        "Apply — run passive and active frost-protection measures in the right order.",
        "Create — a farm frost plan with trigger temperatures and responsibilities.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Frost damage is a site problem before it is a weather problem: cold air is heavy, so it pools in low pockets and drains down slopes — the bottom of a valley can be 3–5°C colder than a hillside terrace on the same night. Radiation frost (calm, clear night, ground loses heat to the sky) is the common killer and is preventable; advective freeze (a moving mass of freezing air with wind) is harder and calls for different tactics. The first line of defense is chosen at planting time: avoid frost pockets for tender crops, keep soil bare and moist under trees (it absorbs daytime heat), and never site a nursery at the bottom of a slope. The second line is the frost night itself — and it is won before sunset, not at midnight.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=kN2jeKLy8aQ",
          caption: "How overhead frost protection works — sprinklers, thresholds and timing.",
          summary: "A video on how overhead frost protection works. It covers sprinklers, thresholds, and timing for protecting crops from frost.",
        },
        {
          type: "code",
          text: "FROST NIGHT CHECKLIST (start before sunset)\n\n  [ ] Listen for tonight's forecast low + wind speed\n  [ ] Wet soil under and around crops (if no sprinklers)\n  [ ] Cover tender plants: frost cloth, straw, dry leaves —\n      fabric must reach the ground to trap heat\n  [ ] Uncover at sunrise, not before — plants warm slowly\n  [ ] Sprinklers: START at +1°C above the critical\n      temperature, RUN CONTINUOUSLY until ice melts —\n      stopping early does more damage than not starting\n  [ ] Move potted stock to shelter / greenhouse\n  [ ] Milk/livestock: check water troughs, keep young\n      animals inside or with extra bedding\n\nCRITICAL TEMPERATURES (buds/fruit, °C):\n  Citrus          −2 to −3\n  Avocado         −1 to −2\n  Tomatoes/potatoes  0 to −1\n  Apples (bloom)  −2\n  Young maize     −1 to −2\n  Strawberries    −1\n\nKnow YOUR crop's number and put it on the wall.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Sprinkler frost protection is counterintuitive: you are using the heat released when water freezes (the same heat that makes ice at 0°C feel warm) to hold plants at 0°C. The system must wet continuously — ice must stay wet. If it dries, temperature crashes below the freezing point of the plant itself.",
        },
        {
          type: "paragraph",
          text: "After the frost, resist the urge to prune or strip damaged growth immediately: wait 3–7 days for the true damage line to show, protect the undamaged wood, and assess fruit loss before deciding whether to keep feeding the crop or cut losses and regrow. Frost maps — knowing which fields are pockets — turn protection from a yearly panic into a designed system: sensitive crops on high ground, hardy crops in the hollows.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UC Davis — Frost Protection (passive & active methods)",
              url: "https://www.lawr.ucdavis.edu/frost-protection",
            },
            {
              label: "Cornell Fruit — Principles of Freeze Protection for Fruit Crops",
              url: "https://fruit.cornell.edu/frost-protection/",
            },
          ],
        },
        {
          type: "quiz",
          title: "Frost night check",
          passPercent: 70,
          questions: [
            {
              question: "On which nights does radiation frost usually happen?",
              options: [
                "Windy, cloudy nights",
                "Calm, clear nights",
                "Hot afternoons",
                "Rainy days",
              ],
              answerIndex: 1,
            },
            {
              question: "When should you start sprinklers for frost protection?",
              options: [
                "At +1°C above the critical temperature, and run them until the ice melts",
                "At noon the day before",
                "Only after sunrise",
                "When the leaves turn brown",
              ],
              answerIndex: 0,
            },
            {
              question: "Why must frost-protection sprinklers run continuously?",
              options: [
                "To save water",
                "To wash the leaves",
                "Because ice must stay wet; if it dries, temperature crashes",
                "To keep the pump busy",
              ],
              answerIndex: 2,
            },
            {
              question: "When should you prune or strip damaged growth after a frost?",
              options: [
                "Immediately at sunrise",
                "The same night",
                "Never",
                "Wait 3–7 days for the true damage line to show",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Heat, Drought & Water Stress",
      objectives: [
        "Remember — state heat-stress thresholds for major crops and livestock.",
        "Understand — explain how drought develops and how the D0–D4 classification guides action.",
        "Apply — use soil-moisture tactics and deficit irrigation to carry crops through stress.",
        "Create — a drought response ladder for the farm, from early warnings to damage control.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Heat and drought are twins but not the same: heat stress is a temperature event (maize pollination fails above ~35°C; dairy cows eat less and milk less above ~24–26°C with humidity), while drought is a water-accounting event — demand exceeding supply over weeks. Both hit hardest at the same critical windows this course keeps returning to: flowering for crops, peak lactation for dairy. The farmers who survive dry years do not react to drought; they run a ladder of pre-planned responses, each triggered by an observable signal: soil moisture at 50%, a D1 drought classification, a failed planting rain.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Zk7C5vFB3iw",
          caption: "Seven regenerative ways to manage drought on the farm.",
          summary: "A video on seven regenerative ways to manage drought on a farm. It shows practices that help farms cope with dry conditions.",
        },
        {
          type: "code",
          text: "DROUGHT RESPONSE LADDER\n\nSignal                        Response (escalate as it worsens)\nSoil moisture < 50%           Irrigate at night; mulch rows;\n                              hold off nitrogen topdress\nD1 Moderate drought           Protect flowering window first;\n                              drop lowest-value crop areas\nD2 Severe drought             Deficit-irrigate (60–70% of need)\n                              on high-value crops only;\n                              destock weakest animals\nD3 Extreme                    Cut losses: salvage, protect\n                              breeding stock & seed plots\nD4 Exceptional                Stop spending on doomed crops;\n                              feed/water animals; claim\n                              insurance if held\n\nHEAT-STRESS QUICK ACTIONS:\n  Crops: irrigate before midday heat, not during;\n         shade cloth for nurseries; delay sensitive\n         operations to cooler hours\n  Livestock: shade + airflow, water intake up 50%,\n         feed at dawn/dusk, monitor respiration rate\n\nUS Drought Monitor classes: D0 abnormally dry →\nD1 moderate → D2 severe → D3 extreme → D4 exceptional",
        },
        {
          type: "note",
          tone: "info",
          text: "The drought ladder works because it is written in advance. In the panic of a D3, the best decisions — which field to sacrifice, which animal to sell — are exactly the ones you can't make clearly. Decide the ladder on a good day; execute it on a bad one.",
        },
        {
          type: "paragraph",
          text: "Soil is the reservoir: every 1% of organic matter adds roughly 150,000 litres of water-holding capacity per hectare. Long before drought, build the reservoir — crop residues, compost, cover crops, minimum tillage. When drought arrives, protect the flowering window with whatever water remains, then manage the herd: sell the low producers first, keep the young and the pregnant, and remember that feeding a stressed animal well is cheaper than replacing it. Monitor the drought classification weekly (the US Drought Monitor and national services publish maps) and use them as your escalation trigger, not your imagination.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "U.S. Drought Monitor — weekly drought classification map",
              url: "https://droughtmonitor.unl.edu/",
            },
            {
              label: "Drought.gov — U.S. Agricultural Commodities in Drought",
              url: "https://www.drought.gov/data-maps-tools/us-crops-and-livestock-drought",
            },
          ],
        },
        {
          type: "quiz",
          title: "Heat & drought check",
          passPercent: 70,
          questions: [
            {
              question: "Above what temperature does maize pollination fail?",
              options: [
                "5°C",
                "15°C",
                "About 35°C",
                "60°C",
              ],
              answerIndex: 2,
            },
            {
              question: "At what soil moisture level does the first step of the drought ladder start?",
              options: [
                "Below 50%",
                "Below 1%",
                "Below 95%",
                "Below 80%",
              ],
              answerIndex: 0,
            },
            {
              question: "Every 1% of soil organic matter adds roughly how much water-holding capacity per hectare?",
              options: [
                "150 litres",
                "150,000 litres",
                "15 litres",
                "1,500 litres",
              ],
              answerIndex: 1,
            },
            {
              question: "What does the module recommend for irrigation in a D2 severe drought?",
              options: [
                "Stop all irrigation",
                "Irrigate only at noon",
                "Deficit-irrigate high-value crops at 60–70% of need",
                "Flood every field",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Wind, Storms & Extreme Event Preparedness",
      objectives: [
        "Remember — list the extreme events that threaten farms and their seasonal patterns.",
        "Understand — explain how early-warning systems convert forecasts into life- and asset-saving time.",
        "Apply — run a pre-storm farm checklist.",
        "Create — a farm emergency plan covering people, animals, structures and records.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Wind, hail, floods and fire are the events that turn a bad year into a lost one — and they are the ones where preparation pays the highest multiple. Wind lodges mature grain, strips orchards, and flips roofs; hail shreds fruit and vegetables in minutes; floods drown crops and contaminate stores; dry-season winds turn a small fire into a farm fire. The common thread is early warning: national services issue storm warnings precisely so you can act in the hours before the event. Treat every warning as a checklist, not a notice.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5M410bbwiK0",
          caption: "Emergency planning on your farm — preparing for severe weather and other emergencies.",
          summary: "A video on emergency planning for a farm. It shows how to prepare for severe weather and other emergencies.",
        },
        {
          type: "code",
          text: "PRE-STORM FARM CHECKLIST\n\nPEOPLE & ANIMALS:\n  [ ] Family safe-room / rally point agreed; phones charged\n  [ ] Livestock to shelter or high ground; calves/lambs inside\n  [ ] Water troughs full; extra feed accessible without power\n\nCROPS & STRUCTURES:\n  [ ] Harvest what is ready NOW (wind + hail = loss)\n  [ ] Secure greenhouses, shade nets, plastic tunnels\n  [ ] Tie/trellis high-value plants; brace young trees\n  [ ] Drainage channels clear for heavy rain\n  [ ] Fuel, chemicals and feed under cover, off the ground\n\nRECORDS & ASSETS:\n  [ ] Photos of buildings, equipment, key fields (insurance)\n  [ ] Back up farm records digitally or off-site\n  [ ] Emergency contact list: vet, insurer, extension,\n      neighbors (one page, on the wall)\n\nAFTER THE EVENT:\n  [ ] Safety first — check for fallen power lines,\n      unstable structures, flooded stores\n  [ ] Document damage with photos BEFORE cleanup\n  [ ] Report to insurer/relief agency within the window\n  [ ] Salvage what recovers: many crops resprout; wait\n      3–7 days before writing off",
        },
        {
          type: "note",
          tone: "warn",
          text: "Insurance is a management tool, not a luxury: index-based insurance products (payouts triggered by rainfall or temperature records, no field inspection) are now available to smallholders in many countries at a few percent of input cost. They do not make you whole — but they keep you farming after the event that would otherwise end you.",
        },
        {
          type: "paragraph",
          text: "The emergency plan is one page and covers four boxes: people (rally point, medical), animals (shelter, feed, water), assets (secured, documented), and recovery (who to call, what to salvage first, when to replant). Write it once, review it at the start of each storm season, and keep it where a family member can find it in the dark. Farms that rehearse the plan once a year consistently save the buildings, animals and records that unplanned farms lose.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO–WMO — Empowering farmers: agrometeorological services",
              url: "https://www.fao.org/partnerships/fao-un-system/UN-Partners/fao-and-wmo/empowering-farmers--the-role-of-agrometeorological-services-in-sustainable-agriculture/en",
            },
            {
              label: "FAO–WMO — Extreme heat and agriculture (joint report)",
              url: "https://climahealth.info/wp-content/uploads/2026/04/FAO-WMO-Extreme-Heat-Report-2026_en.pdf",
            },
          ],
        },
        {
          type: "quiz",
          title: "Storm readiness check",
          passPercent: 70,
          questions: [
            {
              question: "What should you do with crops that are ready to harvest before a storm?",
              options: [
                "Water them heavily",
                "Spray them",
                "Leave them in the field",
                "Harvest them now",
              ],
              answerIndex: 3,
            },
            {
              question: "When should you take photos of storm damage?",
              options: [
                "After the cleanup",
                "Next season",
                "Before the cleanup",
                "Never",
              ],
              answerIndex: 2,
            },
            {
              question: "What is index-based insurance?",
              options: [
                "Payouts triggered by rainfall or temperature records, with no field inspection",
                "Insurance only for tractors",
                "A loan from neighbors",
                "A government tax",
              ],
              answerIndex: 0,
            },
            {
              question: "After a storm, what should you do before writing off a crop?",
              options: [
                "Spray pesticide",
                "Wait 3–7 days — many crops resprout",
                "Burn the field",
                "Replant on day 1",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Climate Risk & Resilient Farm Planning",
      objectives: [
        "Remember — explain what seasonal climate forecasts can and cannot tell you.",
        "Understand — describe how diversification, water, soil and finance build resilience together.",
        "Apply — score your farm's exposure to the four main climate risks.",
        "Create — a 12-month resilient farm plan with risk budgets and diversification.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Climate resilience is not a single trick — it is a portfolio: diversified enterprises (a crop that fails in drought is balanced by one that loves it), a soil reservoir, water storage, early-maturing varieties, and a financial buffer (savings, insurance, credit line). The seasonal outlook tells you the odds for the coming season (El Niño/La Niña years shift rainfall across whole regions); the resilient plan bets accordingly — more drought-tolerant seed in a dry outlook, more area to cash crops in a favorable one — without betting the farm on any single forecast.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0wARk2RBetY", caption: "Climate-smart agriculture — options for practices and systems, with Sonja Vermeulen of CCAFS.",
          summary: "Part one of a video on climate-smart agriculture with Sonja Vermeulen of CCAFS. It covers options for practices and systems that adapt farms to climate change.",
        },
        {
          type: "code",
          text: "CLIMATE RISK SCORE (rate each 1–5, 5 = extreme exposure)\n\nRisk              This farm   Mitigation in plan\nDrought             ____       drought-tolerant seed,\n                               water storage, mulch\nFlood / excess rain ____       drainage, high-ground sites\nFrost                ____       site choice, frost plan\nHeat stress          ____       shade, night irrigation\nStorm / hail / wind  ____       structures, insurance\n\nTotal (max 25): ____   Target < 12 with mitigations\n\nRESILIENT PLAN ELEMENTS (pick 3 to start):\n  1. Two or more enterprises with different weather risk\n  2. Early + mid + late maturity varieties (spread risk)\n  3. On-farm water storage (tank, pond, soil water)\n  4. Index-based insurance on the biggest risk\n  5. Emergency fund = 2–3 months of farm costs\n  6. Written drought ladder + storm plan (Module 4–5)",
        },
        {
          type: "note",
          tone: "info",
          text: "Resilience is boring on purpose: it is the reserve fund, the seed store, the drainage ditch, the diversified mix — none of it is exciting, all of it pays exactly once, on the day everything else fails. Start with the three elements that fit your farm's biggest scored risk.",
        },
        {
          type: "paragraph",
          text: "Finally, connect the plan to the calendar: review it twice a year — before the main planting season and before the storm season — using the seasonal outlook and last season's weather log. Update the risk score, adjust the enterprise mix, and refresh the emergency contacts. The plan is a living document, not a binder: farms that review it actually use it when the dry season arrives with the forecast they were warned about in month one.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO–WMO — Extreme heat and agriculture (joint report, adaptation options)",
              url: "https://climahealth.info/wp-content/uploads/2026/04/FAO-WMO-Extreme-Heat-Report-2026_en.pdf",
            },
            {
              label: "WMO — Guide to Agricultural Meteorological Practices (WMO-No. 134)",
              url: "https://mgmtmo.ru/edumat/wmo/134_en.pdf",
            },
          ],
        },
        {
          type: "quiz",
          title: "Resilience check",
          passPercent: 70,
          questions: [
            {
              question: "What does the module say climate resilience is?",
              options: [
                "Only drought-tolerant seed",
                "A single trick",
                "A portfolio: diversification, soil, water, early varieties, and a financial buffer",
                "Only insurance",
              ],
              answerIndex: 2,
            },
            {
              question: "When the seasonal outlook is dry, what should the farm plan do?",
              options: [
                "Bet the farm on the forecast",
                "Ignore the outlook",
                "Plant more thirsty crops everywhere",
                "Put more area to drought-tolerant seed",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the target climate risk score after mitigations?",
              options: [
                "Below 12",
                "Above 20",
                "Exactly 25",
                "Always zero",
              ],
              answerIndex: 0,
            },
            {
              question: "How often should the resilient farm plan be reviewed?",
              options: [
                "Twice a year — before the main planting season and before storm season",
                "Every day",
                "Never",
                "Once every 10 years",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};