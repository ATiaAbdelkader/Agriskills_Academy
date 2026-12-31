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

export const extraCourse19: ExtraCourse = {
  category: "Livestock & Aquaculture",
  title: "Beekeeping & Pollination Services",
  description:
    "Start a beekeeping operation and offer pollination services to neighboring farms. From hive setup to honey extraction and colony management.",
  priceCents: 0,
  durationMinutes: 30,
  order: 19,
  instructor: "Samuel Otieno",
  instructorTitle: "Apiarist & Pollination Consultant",
  modules: [
    {
      title: "The hive and its inhabitants",
      objectives: [
        "Remember — name the three castes of honey bees and their roles.",
        "Understand — explain the division of labour and the brood cycle inside the hive.",
        "Apply — identify queen, worker, and drone cells during an inspection.",
        "Analyze — interpret frame patterns to judge colony strength and health.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A honeybee colony is a superorganism: the queen lays eggs, workers build comb and forage, drones mate with new queens. Understanding the caste system is the foundation of beekeeping — you are managing a society, not individual insects.",
        },
        {
          type: "paragraph",
          text: "The queen's role is singular and absolute: she is the only sexually mature female and the sole egg-layer. A productive queen lays 1,500–2,000 eggs per day in peak spring — that is one egg every 40 seconds, around the clock. She also produces queen pheromone (queen mandibular pheromone) that signals her presence to the colony. When this pheromone weakens — because the queen is aging, sick, or absent — workers begin building emergency queen cells. Understanding this pheromone system explains why colonies behave as they do: they are always monitoring the queen's health through chemistry.",
        },
        {
          type: "paragraph",
          text: "Workers are female bees that perform every task in the colony, rotating through roles as they age. Days 1–3: cell cleaners. Days 4–12: nurse bees feeding larvae. Days 12–18: wax producers and comb builders. Days 18–21: guard bees defending the entrance. Days 21+: foragers collecting nectar, pollen, water, and propolis. This age-based task allocation (temporal polyethism) means a single worker changes jobs every few days based on colony needs. In peak season, workers live only 6 weeks from the exhaustion of foraging. In winter, they live 4–6 months by conserving energy.",
        },
        {
          type: "list",
          items: [
            "Queen: one per colony, lays up to 2,000 eggs per day in peak season.",
            "Workers: female, do all foraging, brood care, and defense. Live 6 weeks in summer.",
            "Drones: male, live to mate with a queen from another colony. Evicted in autumn.",
            "A strong colony has 40,000–60,000 bees at peak population.",
            "Workers rotate through 5 roles based on age — temporal polyethism.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9ePic3dtykk",
          caption: "How honeybees get their jobs — the roles of queen, workers and drones.",
          summary: "A National Geographic video on how honeybees get their jobs. It explains the roles of the queen, worker bees, and drones in the hive.",
        },
        {
          type: "note",
          tone: "info",
          text: "A single bee visits 50–1,000 flowers per foraging trip and makes 10–12 trips per day. To produce 1 kg of honey, bees collectively visit approximately 4–5 million flowers and fly over 80,000 km — roughly twice around the Earth.",
        },
        {
          type: "code",
          prompt: true,
          text: "colony-anatomy\n[queen]    1 per colony · 1,500–2,000 eggs/day · queen pheromone\n[workers]  female · 40,000–60,000 at peak · rotate 5 roles by age\n[drones]    male · mate in flight · evicted in autumn\n\nworker-role-timeline\n[day 1–3]    cell cleaners\n[day 4–12]   nurse bees (larvae feeding)\n[day 12–18]  wax producers & comb builders\n[day 18–21]  guard bees\n[day 21+]    foragers (nectar, pollen, water, propolis)",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Mississippi State Extension - Beginning Beekeeping in Mississippi",
              url: "https://extension.msstate.edu/publications/beginning-beekeeping-mississippi",
              note: "The colony as a superorganism - queen, workers and drones - plus the Langstroth frame-and-beespace design.",
            },
            {
              label: "Missouri Extension G7600 - Beekeeping Tips for Beginners",
              url: "https://extension.missouri.edu/publications/g7600",
              note: "What a beginner hive needs and how the parts of the hive work together.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Hive roles",
          passPercent: 60,
          questions: [
            {
              question: "How does the colony detect that the queen is absent or failing?",
              options: [
                "By counting eggs laid",
                "Workers cannot detect queen absence",
                "By seeing she is missing",
                "Through weakening queen mandibular pheromone that signals her presence",
              ],
              answerIndex: 3,
            },
            {
              question: "At what age do worker bees become foragers?",
              options: [
                "Day 21+",
                "They forage from birth",
                "Day 1",
                "Day 12",
              ],
              answerIndex: 0,
            },
            {
              question: "A single bee visits approximately how many flowers per foraging trip?",
              options: [
                "5–10",
                "50–1,000",
                "10,000+",
                "Only 1 flower",
              ],
              answerIndex: 1,
            },
            {
              question: "Why do workers live only 6 weeks in summer but 4–6 months in winter?",
              options: [
                "Cold weather preserves bees",
                "Winter bees are a different species",
                "Summer workers exhaust themselves foraging; winter bees conserve energy",
                "The queen kills summer workers",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Equipment and hive setup",
      objectives: [
        "Remember — list the parts of a hive and the essential protective gear.",
        "Understand — explain how hive components respect bee space and enable management.",
        "Apply — assemble and site a hive correctly: level, aspect, and clear flight path.",
        "Evaluate — choose equipment for a given climate and management style.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The Langstroth hive is the standard: stacked boxes with movable frames. Start with two deep brood boxes and two medium honey supers. A smoker, hive tool, and protective veil are the three essential tools. Total startup cost is $200–$400 per hive.",
        },
        {
          type: "paragraph",
          text: "The Langstroth design revolutionised beekeeping in 1851 by introducing 'bee space' — a gap of 6–9 mm between frames that bees leave as passageway rather than filling with comb or propolis. This means frames can be removed and inspected without destroying the comb. Before Langstroth, beekeepers had to cut comb from fixed-comb hives, destroying the colony's infrastructure each time. Modern Langstroth hives use 10-frame deep boxes (9.5 cm tall) for brood and medium boxes (6.7 cm tall) for honey — the size difference encourages the queen to lay in the deeps and store honey in the supers.",
        },
        {
          type: "paragraph",
          text: "Hive location determines colony health. Face the entrance south or east for morning sun — this warms the hive early and stimulates foraging. Elevate 45–90 cm off the ground to deter pests and improve ventilation. Ensure the entrance is not blocked by obstacles — bees fly in a straight line on departure and need a clear flight path. Avoid placing hives where afternoon sun hits the entrance directly in hot climates — overheated colonies abscond. The ideal spot has morning sun, afternoon shade, wind protection, and water within 500 metres.",
        },
        {
          type: "list",
          items: [
            "Langstroth hive: 10-frame deep boxes for brood, medium boxes for honey.",
            "Smoker: calms bees with cool smoke — use pine needles or burlap.",
            "Hive tool: prying apart propolis-sealed frames.",
            "Veil and gloves: minimum protection; full suit for aggressive colonies.",
            "Location: face hive entrance south or east, elevated 45–90 cm off the ground.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "hive-setup-check\n[hive]     2 deep brood boxes (9.5cm) + 2 medium supers (6.7cm)\n[bee-space] 6–9mm between frames — bees leave as passageway\n[tools]    smoker + hive tool + veil + full suit\n[location] south-facing · elevated 45–90 cm · morning sun · afternoon shade\n[cost]     $200–$400 per hive startup\n[water]    within 500m of hive",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zDZDYgBkCx0",
          caption: "Beekeeping for beginners — hive set up.",
          summary: "A beginner guide to setting up a beehive. It explains the parts of a hive and the equipment you need to start beekeeping.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never place hives where the entrance faces north (no morning sun) or where afternoon sun hits the entrance directly in hot climates — overheated colonies will abscond. Water within 500m is essential; bees need up to 500 litres of water daily in hot weather for cooling.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UGA Extension - A Beginner's Guide to Successful Beekeeping",
              url: "https://fieldreport.caes.uga.edu/beginners-guide-to-beekeeping/",
              note: "Hive components, protective gear, smokers and tools - the full equipment list for a first season.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Equipment",
          passPercent: 60,
          questions: [
            {
              question: "What is 'bee space' and why does it matter?",
              options: [
                "The size of the entrance hole",
                "The area inside the hive where the queen lives",
                "The distance bees fly to find flowers",
                "A 6–9mm gap between frames that bees leave as passageway, allowing removable frames",
              ],
              answerIndex: 3,
            },
            {
              question: "Why are medium supers (6.7cm) used for honey instead of deep boxes (9.5cm)?",
              options: [
                "The size difference encourages the queen to lay in deeps and store honey in supers",
                "Bees prefer medium boxes for brood",
                "There is no reason — they are interchangeable",
                "Medium boxes are cheaper to manufacture",
              ],
              answerIndex: 0,
            },
            {
              question: "The ideal hive location has which combination?",
              options: [
                "Afternoon sun, no shade, near water",
                "Morning sun, afternoon shade, wind protection, water within 500m",
                "Full shade all day",
                "Direct afternoon sun with no wind protection",
              ],
              answerIndex: 1,
            },
            {
              question: "Why do bees need water within 500m of the hive?",
              options: [
                "Water is not important for bees",
                "For drinking only",
                "For cooling the hive — up to 500 litres daily in hot weather",
                "Water attracts more flowers nearby",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Installing a package and establishing a colony",
      objectives: [
        "Remember — state the steps for installing a package or nucleus colony.",
        "Understand — explain what a new colony needs in its first weeks.",
        "Apply — install a package and feed the colony until comb is drawn.",
        "Analyze — diagnose queen acceptance problems and take corrective action.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A package contains 3 lbs of bees (about 10,000) and a caged queen. Shake them into the hive, release the queen after 3 days, and feed 1:1 sugar syrup until natural nectar flows. The first 6 weeks are critical — the colony must build comb and raise brood before winter.",
        },
        {
          type: "paragraph",
          text: "The 3-day queen release is not arbitrary — it allows worker bees to acclimate to the queen's pheromone through the cage mesh before physical contact. If you release her immediately, unfamiliar workers may reject and kill her (balling — surrounding the queen and stinging her to death). After 3 days, workers have groomed her through the mesh and adopted her scent. The candy plug in the cage delays release further, ensuring gradual acceptance. This patience prevents the most common beginner mistake: losing the queen on day one.",
        },
        {
          type: "paragraph",
          text: "The 1:1 sugar syrup (equal parts sugar and water by weight) mimics natural nectar and stimulates the colony to build wax comb. Bees consume approximately 6–8 kg of sugar to produce 1 kg of wax — wax production is energetically expensive. Feed continuously until you observe natural nectar flow (indicated by white wax cappings on stored syrup and incoming pollen). In the first year, do not harvest any honey — the colony needs every calorie to build comb, raise brood, and store winter reserves. Harvesting first-year honey is the fastest way to kill a colony through winter starvation.",
        },
        {
          type: "list",
          items: [
            "Feed 1:1 sugar syrup continuously until natural nectar is available.",
            "Queen release: wait 3 days so bees accept her scent before opening the cage.",
            "First inspection: check for eggs after 7 days — confirms queen is laying.",
            "Do not harvest honey in the first year — let the colony build reserves.",
            "6–8 kg of sugar consumed to produce 1 kg of wax — comb building is expensive.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "package-install\n[day 0]    shake 10,000 bees into hive · queen stays caged\n[day 3]    release queen · workers have accepted her scent\n[day 7]    first inspection · look for eggs → queen confirmed laying\n[ongoing]  feed 1:1 sugar syrup until natural nectar flow\n[warn]     do NOT harvest first-year honey — colony needs reserves",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=tZ25DNvsLCM",
          caption: "Installing a package of bees into the hive.",
          summary: "A step-by-step guide to installing a package of bees in a hive. It shows how to shake the bees into the hive and let the colony settle.",
        },
        {
          type: "note",
          tone: "warn",
          text: "If you find no eggs at the 7-day inspection, the queen may have been rejected or failed to mate. Requeen immediately — a colony without a laying queen cannot survive. Purchase a mated queen and install her in a cage.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NC State Extension - Installing a New Package of Bees",
              url: "https://entomology.ces.ncsu.edu/news/installing-a-new-package-of-bees-heres-a-new-tip-to-improve-acceptance/",
              note: "Package versus nucleus colony, shaking in, queen acceptance and the first feeding weeks.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Colony establishment",
          passPercent: 60,
          questions: [
            {
              question: "Why wait 3 days before releasing the queen?",
              options: [
                "3 days is arbitrary with no reason",
                "The queen cannot survive outside the cage for 3 days",
                "The queen needs rest after transport",
                "Workers need time to acclimate to her pheromone through the cage mesh to prevent rejection",
              ],
              answerIndex: 3,
            },
            {
              question: "What does 1:1 sugar syrup stimulate the colony to do?",
              options: [
                "Build wax comb — consuming 6–8 kg sugar per kg of wax produced",
                "Attack intruders",
                "Prepare for swarming",
                "Produce more drones",
              ],
              answerIndex: 0,
            },
            {
              question: "If no eggs are found at the 7-day inspection, you should:",
              options: [
                "Wait another month to check again",
                "Requeen immediately — a colony without a laying queen cannot survive",
                "Add more sugar syrup",
                "Close the hive and ignore it",
              ],
              answerIndex: 1,
            },
            {
              question: "Why must you not harvest honey in the first year?",
              options: [
                "First-year honey tastes bad",
                "The colony needs every calorie to build comb, raise brood, and store winter reserves",
                "It is illegal to harvest first-year honey",
                "The honey is not yet liquid",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Seasonal management and swarm prevention",
      objectives: [
        "Remember — recall the seasonal calendar of hive work.",
        "Understand — explain why crowding and brood-nest dynamics trigger swarming.",
        "Apply — inspect colonies and add supers or make splits at the right triggers.",
        "Create — build a swarm-prevention plan for the season.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Swarming is the colony's natural reproduction — half the bees leave with the old queen to start a new hive. Swarm prevention means giving bees enough space, managing the brood nest, and recognizing queen cells before they cap. A swarm costs you 50% of your workforce and your honey crop.",
        },
        {
          type: "paragraph",
          text: "Swarming is triggered by three conditions: congestion (the brood nest is full and the queen has nowhere to lay), the presence of queen cells (workers have raised replacement queens), and the season (spring is peak swarming time when resources are abundant and the colony is strong). The colony prepares to swarm by building queen cells on the bottom of frames, reducing the queen's food intake to slim her down for flight, and accumulating scouts to find new nesting sites. From the first queen cell to actual swarming is typically 7–10 days.",
        },
        {
          type: "paragraph",
          text: "The most effective swarm prevention technique is the artificial split: removing 3–4 frames of brood with adhering bees and a frame of honey from a strong colony and placing them in a new hive with a new queen or queen cell. This mimics what the colony wanted to do naturally (send off half its population) but keeps the bees under your control. The parent colony loses population, reducing congestion, and the new colony starts as a second income stream. Splits made in early spring have time to build up before winter.",
        },
        {
          type: "list",
          items: [
            "Add honey supers before the colony fills the last box — congestion triggers swarming.",
            "Inspect every 7–10 days in spring for queen cells.",
            "Clip the queen's wing on one side — if she tries to swarm, she falls and returns.",
            "Split strong colonies in spring: remove frames of brood to make new hives.",
            "From first queen cell to actual swarming is typically 7–10 days.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "swarm-prevention\n[trigger]  congestion + queen cells + spring season\n[inspect]  every 7–10 days in spring · look for queen cells on frame bottoms\n[prevent]  add supers before box is full · artificial splits of 3–4 brood frames\n[emergency] clip queen's wing · she falls and returns if she tries to fly\n[timeline]  first queen cell → swarming = 7–10 days",
        },
        {
          type: "note",
          tone: "warn",
          text: "By the time you see a capped queen cell, swarming may be imminent. Inspect weekly in spring — you cannot prevent a swarm from cells that are already capped. Prevention is weekly observation, not emergency reaction.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=yvQsI076MHs",
          caption: "How to prevent swarming — step by step.",
          summary: "Bruce White explains how to prevent bees from swarming. It shows the steps to manage hive space and reduce swarm risk through the season.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension - Honey Bee Management Throughout the Seasons",
              url: "https://extension.psu.edu/honey-bee-management-throughout-the-seasons/",
              note: "The year-round calendar: space management, swarm prevention and feeding through the seasons.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Swarm prevention",
          passPercent: 60,
          questions: [
            {
              question: "Swarming is triggered by which three conditions?",
              options: [
                "Night time, full moon, and drought",
                "Cold weather, rain, and wind",
                "Congestion, queen cells, and spring season",
                "Too much honey, too many drones, and summer heat",
              ],
              answerIndex: 2,
            },
            {
              question: "An artificial split most closely mimics:",
              options: [
                "Feeding the colony extra sugar",
                "Harvesting honey early",
                "Killing the queen",
                "Natural colony reproduction, but under the beekeeper's control",
              ],
              answerIndex: 3,
            },
            {
              question: "How long does it take from the first queen cell to actual swarming?",
              options: [
                "7–10 days",
                "30 days",
                "It is instant",
                "1–2 days",
              ],
              answerIndex: 0,
            },
            {
              question: "Clipping the queen's wing is effective because:",
              options: [
                "It prevents her from laying eggs",
                "If she tries to swarm, she cannot fly and falls back to the hive",
                "It makes her produce more honey",
                "Workers ignore a clipped queen",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Honey extraction and processing",
      objectives: [
        "Remember — list the steps from frame to jar.",
        "Understand — explain why temperature, moisture, and cleanliness set honey quality.",
        "Apply — extract, filter, and settle honey while keeping moisture below specification.",
        "Evaluate — judge honey readiness for harvest from capped frames and moisture readings.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvest when frames are at least 80% capped — uncapped honey has too much moisture and will ferment. Remove bees with a bee escape or fume board, uncap cells with a heated knife, and spin in an extractor. Filter, bottle, and store below 20°C to prevent granulation.",
        },
        {
          type: "paragraph",
          text: "The 80% capping threshold matters because honey moisture content determines shelf life. Capped honey has 17–18% moisture — stable indefinitely. Uncapped honey can have 20–25% moisture, which allows yeasts to ferment, producing vinegar and off-flavours. If you must harvest frames that are less than 80% capped, use a refractometer to measure moisture content directly. Honey above 19% moisture should be dehumidified before bottling or mixed with capped honey to dilute the moisture.",
        },
        {
          type: "paragraph",
          text: "Extracted honey must be filtered through 400-micron mesh at minimum — this removes wax particles and bee parts while preserving pollen (which consumers value for nutritional content and traceability). Ultra-filtered honey (below 10 microns) removes pollen entirely, which is controversial because it eliminates the ability to trace honey to its floral source. Many premium honey markets now require pollen content as proof of origin. Store bottled honey below 20°C — crystallisation is natural and does not indicate spoilage, but liquid honey commands higher retail prices.",
        },
        {
          type: "list",
          items: [
            "Only harvest from frames that are 80%+ capped.",
            "Bee escape boards clear bees from supers in 24 hours — no chemicals.",
            "Heated uncapping knife slices off wax caps cleanly.",
            "Extracted honey must be filtered through 400-micron mesh minimum.",
            "Store honey below 20°C to slow granulation.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "harvest-checklist\n[capping]   80%+ capped · use refractometer if <80%\n[moisture]  <18% stable · >19% needs dehumidification or blending\n[bee-clear]  bee escape board · 24 hrs · no chemicals\n[uncap]     heated knife · clean wax cap removal\n[filter]    400-micron mesh · preserves pollen for traceability\n[store]     below 20°C · crystallisation is natural but affects price",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Gojj3WviPbE",
          caption: "Honey harvesting with a hand-crank extractor.",
          summary: "A demonstration of honey harvesting with a hand-crank extractor. It shows how to uncap frames, spin out honey, and filter it.",
        },
        {
          type: "note",
          tone: "info",
          text: "Crystallised honey is not spoiled — it is a natural process where glucose separates from water. To reliquify, place the jar in warm water (not boiling) at 40–45°C. Never microwave honey — it destroys enzymes and alters flavour.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oklahoma State Extension - Beekeeping: Honey Harvest Methods, Costs and Breakeven Calculations",
              url: "https://extension.okstate.edu/fact-sheets/beekeeping-honey-harvest-methods-costs-and-breakeven-calculations",
              note: "Harvest only capped frames - moisture and fermentation risk - plus the economics of extraction choices.",
            },
            {
              label: "Honey Moisture Reduction and Its Quality (open-access review)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6133847/",
              note: "The science of honey moisture and gentle processing - what heat does to quality.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Harvesting honey",
          passPercent: 60,
          questions: [
            {
              question: "Why is the 80% capping threshold important?",
              options: [
                "Bees prefer partially capped frames",
                "It makes extraction faster",
                "Capped honey has 17–18% moisture (stable); uncapped honey has 20–25% moisture (will ferment)",
                "It produces more wax",
              ],
              answerIndex: 2,
            },
            {
              question: "Why do premium honey markets require pollen content?",
              options: [
                "Pollen prevents crystallisation",
                "It is a random requirement",
                "Pollen adds sweetness",
                "Pollen proves the honey's floral origin — ultra-filtered honey loses this traceability",
              ],
              answerIndex: 3,
            },
            {
              question: "Crystallised honey should be reliquified by:",
              options: [
                "Placing the jar in warm water at 40–45°C",
                "Leaving it in the sun for a week",
                "Adding water to dissolve crystals",
                "Microwaving on high",
              ],
              answerIndex: 0,
            },
            {
              question: "The minimum filter mesh size for extracted honey is:",
              options: [
                "10 microns",
                "400 microns",
                "5 mm",
                "No filtering needed",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Pollination services and farm contracts",
      objectives: [
        "Remember — define pollination service and its value to crops.",
        "Understand — explain what makes a contract fair for both grower and beekeeper.",
        "Apply — size hive numbers to a crop’s pollination demand and plan hive placement.",
        "Create — draft a pollination contract with timing, colony strength, and payment terms.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Pollination services are the highest-value output of beekeeping — farmers pay $50–$150 per hive for crop pollination. Almonds, apples, blueberries, and cucumbers all depend on managed pollination. A single pollination contract can exceed an entire season's honey revenue.",
        },
        {
          type: "paragraph",
          text: "The economics are compelling. A hive producing 25–35 kg of honey at $5–8/kg generates $125–280 in honey revenue. The same hive placed in almond pollination earns $50–200 per season — without the labour of extraction, filtering, and marketing. But pollination demands strong colonies: minimum 8 frames of bees (approximately 30,000 bees) per hive. Weak colonies are rejected by farmers and may not survive the stress of transport and monoculture foraging. Building colony strength before pollination season is the apiarist's primary winter task.",
        },
        {
          type: "paragraph",
          text: "Pollination contracts require early planning. Farmers sign agreements 6–12 months in advance because pollination demand far exceeds supply. The California almond industry alone requires 2 million hives annually — every managed hive in North America. Transport logistics matter: hives travel 1,000+ kilometres on flatbed trucks, requiring bee-tight ventilation, night loading, and arrival during cool hours. Placement within the orchard follows specific guidelines: 1–2 hives per acre for almonds, 1 hive per 2 acres for apples, facing south with wind protection.",
        },
        {
          type: "list",
          items: [
            "Almond pollination in California: $50–$200 per hive per season.",
            "Contract early: pollination agreements are signed 6+ months in advance.",
            "Strong colonies of 8+ frames of bees are the minimum for pollination.",
            "Diversify: pollination services, honey production, queen rearing, and beeswax products.",
            "Transport hives at night when all bees are inside.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "pollination-economics\n[honey]    25–35 kg × $5–8/kg = $125–280 · labour-intensive\n[pollinate] $50–200/hive · no extraction labour\n[strength]  minimum 8 frames of bees (30,000 bees) per hive\n\nplacement-guide\n[almonds]   1–2 hives/acre · 6–12 months contract advance\n[apples]    1 hive/2 acres · south-facing · wind protection\n[transport] night loading · bee-tight ventilation · cool arrival hours",
        },
        {
          type: "note",
          tone: "info",
          text: "The California almond industry's 2-million-hive demand has created a national pollination logistics chain worth over $2 billion annually. Beekeepers from 48 states truck their hives to California each February — it is the largest managed pollination event on Earth.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QbgJNFXr8Rw",
          caption: "Pollination services — moving hives to farm crops.",
          summary: "A Volunteer Gardener look at pollination services. It shows how beekeepers move hives to farm crops and work with growers.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UNH Extension - What the Grower Should Expect in Colonies Rented for Pollination",
              url: "https://extension.unh.edu/resource/what-grower-should-expect-colonies-rented-pollination",
              note: "Stocking rates per crop (apples, blueberries, almonds) and what a rental agreement should specify.",
            },
            {
              label: "SARE - Managing Alternative Pollinators: Pollination Costs and Benefits",
              url: "https://www.sare.org/publications/managing-alternative-pollinators/chapter-one-the-business-of-pollination/pollination-costs-and-benefits-almonds/",
              note: "Real per-hive returns and the colony economics behind pollination as a revenue line.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Pollination business",
          passPercent: 60,
          questions: [
            {
              question: "Why do pollination contracts demand strong colonies of 8+ frames?",
              options: [
                "It is an arbitrary number",
                "Weak colonies are easier to transport",
                "Weak colonies are rejected by farmers and may not survive transport stress",
                "Strong colonies produce less honey",
              ],
              answerIndex: 2,
            },
            {
              question: "How far in advance are pollination contracts typically signed?",
              options: [
                "Never — they are informal",
                "The day before",
                "1 week",
                "6–12 months",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should hives be transported at night?",
              options: [
                "All foragers are inside the hive — no bees are lost at the loading site",
                "Bees are more active at night",
                "Night transport is not required",
                "Truck rental is cheaper at night",
              ],
              answerIndex: 0,
            },
            {
              question: "A pollination contract earns $150/hive for 50 hives. This is equivalent to approximately how much honey revenue at $6/kg?",
              options: [
                "Pollination always earns less than honey",
                "125 kg of honey (a moderate season's harvest for 50 hives)",
                "10 kg of honey",
                "500 kg of honey",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
