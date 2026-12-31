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

export const extraCourse12: ExtraCourse = {
  category: "Soil & Water",
  title: "Compost, Cover Crops & Building Soil Biology",
  description:
    "Feed the living part of your soil: make compost that works, choose cover crops on purpose, and measure the biology you are building.",
  priceCents: 0,
  durationMinutes: 27,
  order: 12,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Senior Agronomist",
  modules: [
    {
      title: "Why biology comes first",
      objectives: [
        "Remember — name the main groups of soil organisms and their jobs.",
        "Understand — explain how a living soil delivers nutrients without synthetic inputs.",
        "Apply — assess whether a soil biology is thriving from visible and measurable clues.",
        "Evaluate — judge when poor yields are a biology problem rather than a chemistry problem.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Soil health is a living system, and the chemistry you read in a lab report is the output of that system. Worms, fungi and bacteria build structure, recycle nutrients and suppress disease. Feed them, and the chemistry follows; starve them, and no amount of fertilizer replaces them.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=uAMniWJm2vo",
          caption: "What is the soil food web — the organisms and microbes that make it up, and how they feed plants.",
          summary: "An introduction to the soil food web from the Soil Food Web School. It explains the organisms and microbes in soil and how they feed plants.",
        },
        {
          type: "paragraph",
          text: "A single gram of healthy soil contains a billion bacteria, several metres of fungal hyphae, and thousands of protozoa and nematodes — all forming a food web that cycles nutrients, creates soil aggregates, and produces compounds that signal plant roots. This web is not optional; it is the infrastructure that makes fertilizers work at all.",
        },
        {
          type: "paragraph",
          text: "Mycorrhizal fungi extend root systems by 10-100×, physically linking plants and delivering phosphorus, zinc, and water in exchange for carbon. When soil biology is degraded — through excessive tillage, bare fallow, or salt-heavy fertilizers — mycorrhizal networks collapse and plants become dependent on higher fertilizer inputs to compensate for lost natural delivery.",
        },
        {
          type: "list",
          items: [
            "Soil biology builds the structure chemistry depends on.",
            "Microbes recycle nutrients into plant-available forms without human input.",
            "Biological activity suppresses disease through competition and antibiotics.",
            "Mycorrhizal fungi extend root access by 10-100× — tillage destroys them.",
            "Fertilizer feeds the crop; compost and residue feed the system.",
          ],
        },
        {
          type: "note",
          tone: "info",
          text: "Earthworm casts are 5× richer in plant-available nitrogen than surrounding soil. A healthy population moves 20-40 tonnes of soil per hectare annually — free tillage, free mixing, free drainage.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NRCS - Soil Biology Primer",
              url: "https://www.nrcs.usda.gov/resources/education-and-teaching-materials/soil-biology-primer",
              note: "The living component of soil explained: the food web, bacteria, fungi and how they build structure and recycle nutrients.",
            },
            {
              label: "Ohioline - Soil Health (ANR-0202)",
              url: "https://ohioline.osu.edu/factsheet/anr-0202",
              note: "How physical, chemical and biological properties work together - and why managing the biology manages the chemistry.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Biology first",
          passPercent: 70,
          questions: [
            {
              question: "How much fungal hyphae can exist in a single gram of healthy soil?",
              options: [
                "Several metres — creating an extensive network",
                "A few millimetres — barely visible",
                "None — fungi live only in forest soils",
                "Only during wet seasons",
              ],
              answerIndex: 0,
            },
            {
              question: "Mycorrhizal fungi exchange phosphorus for what from plant roots?",
              options: [
                "Nothing — the relationship is one-directional",
                "Carbon (sugars from photosynthesis)",
                "Oxygen",
                "Water",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary consequence of destroying mycorrhizal networks?",
              options: [
                "Crops grow taller immediately",
                "No consequences — they regrow overnight",
                "Plants become dependent on higher fertilizer inputs",
                "Soil becomes more fertile automatically",
              ],
              answerIndex: 2,
            },
            {
              question: "How much soil can a healthy earthworm population move per hectare per year?",
              options: [
                "Less than 1 kg — negligible",
                "1000 tonnes — too much disturbance",
                "Earthworms do not move soil",
                "20-40 tonnes — free tillage and mixing",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Making compost that works",
      objectives: [
        "Remember — recall the four ingredients of a working pile: carbon, nitrogen, water, and oxygen.",
        "Understand — explain why the C:N ratio and pile size drive compost temperature.",
        "Apply — build and turn a pile to hold 55–65°C for the required period.",
        "Analyze — troubleshoot a cold, smelly, or stalled pile from its symptoms.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Compost is a recipe, not a pile of leftovers. Aim for roughly twenty-five to thirty parts carbon to one part nitrogen, keep the pile as wet as a wrung-out sponge, and turn it when the core cools. A working pile heats, steams and shrinks — those are the signs the biology is doing its job.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Bg0CXHT6kQk",
          caption: "How great compost gets made at scale.",
          summary: "A No-Till Growers visit to Earth Care Farm to show how great compost is made at scale. It covers the mixing, turning, and timing that produce quality compost.",
        },
        {
          type: "paragraph",
          text: "Common feedstock C:N ratios guide your mix: fresh grass clippings ~17:1 (very nitrogen-rich), kitchen scraps ~20:1, straw ~80:1, cardboard ~350:1, wood chips ~400:1. A pile of pure grass clippings slumps anaerobic and smelly (too much nitrogen); a pile of pure straw sits inert for years (too much carbon). Mix them to hit the 25-30:1 sweet spot.",
        },
        {
          type: "paragraph",
          text: "The thermophilic phase (55-70°C) is where the magic happens: weed seeds die, pathogens are destroyed, and the most vigorous decomposition occurs. The pile must sustain above 55°C for at least three consecutive days for pathogen kill. Monitor with a long compost thermometer pushed to the centre — if it never reaches 55°C, the pile is too dry, too small, or nitrogen-starved.",
        },
        {
          type: "paragraph",
          text: "Maturity matters: immature compost still actively robbing nitrogen from soil as microbes consume it to break down remaining carbon. Test maturity with a simple jar test (sealed jar with compost and water — ammonia smell means immature; earthy smell means ready) or by germinating cress seeds in compost (poor germination = phytotoxic = not ready).",
        },
        {
          type: "note",
          tone: "warn",
          text: "A cold, wet, slimy pile is starving for air or carbon. If it smells like ammonia, add carbon (straw, cardboard); if it smells rotten, turn it immediately to reintroduce oxygen.",
        },
        {
          type: "code",
          prompt: true,
          text: "compost batch --pile-3\n[ok] mix        grass 40% + straw 30% + card 20% + food 10%\n[ok] c:n ratio  ≈27:1 (target 25–30:1)\n[ok] moisture    squeeze test — damp, not dripping\n[ok] temp        62°C day-3 · thermophilic confirmed\n[warn] turn when temp drops below 45°C",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Composting",
              url: "https://compost.css.cornell.edu/",
              note: "The classic composting reference: recipes, C:N balance, moisture, turning and troubleshooting a stalled pile.",
            },
            {
              label: "Cornell - The Science and Engineering of Composting",
              url: "https://compost.css.cornell.edu/science.html",
              note: "The microbiology and engineering behind the 25-30:1 recipe - why a wrung-out-sponge pile works.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Making compost",
          passPercent: 70,
          questions: [
            {
              question: "What C:N ratio should a compost pile aim for?",
              options: ["25-30:1", "Any ratio works equally", "1-5:1", "100-200:1"],
              answerIndex: 0,
            },
            {
              question: "At what temperature does the thermophilic phase destroy weed seeds and pathogens?",
              options: ["30-40°C", "55-70°C sustained for 3+ days", "100°C — boiling point", "Temperature is irrelevant"],
              answerIndex: 1,
            },
            {
              question: "What does ammonia smell from a compost pile indicate?",
              options: [
                "The pile is perfectly balanced",
                "Too much turning",
                "The pile needs more carbon (straw, cardboard)",
                "The pile needs more nitrogen",
              ],
              answerIndex: 2,
            },
            {
              question: "How do you test compost maturity before field application?",
              options: [
                "Taste a small amount",
                "Check the colour only",
                "Maturity testing is unnecessary",
                "Jar test for ammonia or cress seed germination test",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Using compost well",
      objectives: [
        "Remember — list the ways compost can be applied to soil.",
        "Understand — explain why timing and rate change with soil condition and crop.",
        "Apply — match an application method and rate to a specific bed and crop.",
        "Evaluate — compare compost versus fertilizer economics for a given field.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Compost improves soil over years, not days. Apply it at the right rate — usually a few centimetres or tonnes per hectare, not a mountain — and work it where the roots live. Its job is to feed the biology and buffer the soil, not to replace fertilizer this season.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=FcDUh1oS1Yo",
          caption: "How to make and use compost — full masterclass.",
          summary: "Huw Richards gives a full masterclass on making and using compost. It covers the steps to build a heap and how to apply compost to garden beds.",
        },
        {
          type: "paragraph",
          text: "Application rates depend on soil type and compost quality: degraded sandy soils benefit from 8-15 tonnes/ha; clay soils need less (5-10 t/ha) to avoid waterlogging. Quality compost is tested for nutrient content — apply based on nitrogen analysis, not volume. High-quality compost supplies roughly 1-2% N by weight, meaning 10 t/ha delivers 100-200 kg N over its decomposition period.",
        },
        {
          type: "paragraph",
          text: "Timing matters: surface-apply compost in autumn so winter rains work it into the topsoil without tillage. Spring applications benefit from shallow incorporation. Never apply compost immediately before heavy rain on bare slopes — the nutrients and the compost itself wash away. Mulching with compost in summer suppresses weeds while slowly releasing nutrients.",
        },
        {
          type: "paragraph",
          text: "Compost tea extends compost's reach: steep compost in aerated water for 24-48 hours to extract and multiply beneficial microbes, then apply as a foliar spray or soil drench. Aerobic aeration is essential — anaerobic tea breeds pathogens instead of allies. The evidence on compost tea is mixed for yield gains, but consistent for microbial inoculation of depleted soils.",
        },
        {
          type: "list",
          items: [
            "Compost is a long-term soil investment — visible improvement takes 2-3 years.",
            "Rate by nutrient content, not volume: 5-15 t/ha depending on soil and quality.",
            "Surface-apply in autumn; shallow-incorporate in spring; mulch in summer.",
            "Never apply on bare slopes before heavy rain — erosion risk is high.",
            "Compost tea inoculates soil microbes; aeration during brewing is non-negotiable.",
          ],
        },
        {
          type: "note",
          tone: "info",
          text: "A simple quality check: crumble the compost in your hand. Good compost holds shape briefly then breaks apart, smells earthy (like forest floor), and has no recognizable feedstock fragments. If you can still identify the straw or food scraps, it is not finished.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NC State Extension - Compost Production and Use in Sustainable Farming Systems",
              url: "https://content.ces.ncsu.edu/compost-production-and-use-in-sustainable-farming-systems",
              note: "Agronomic rates and what compost actually delivers - a 1-ton-per-acre application provides only a few pounds of first-year N.",
            },
            {
              label: "OSU Extension EM 9217 - Interpreting Compost Analyses",
              url: "https://extension.oregonstate.edu/catalog/em-9217-interpreting-compost-analyses",
              note: "Reading a lab report before you spread: nutrients, salts and stability - and how they set your rate.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Using compost",
          passPercent: 70,
          questions: [
            {
              question: "How long does it typically take for compost applications to visibly improve soil?",
              options: ["2-3 years of consistent application", "Never", "Hours", "Days"],
              answerIndex: 0,
            },
            {
              question: "For a degraded sandy soil, what application rate range is typical?",
              options: ["0.5-1 t/ha", "8-15 t/ha", "50-100 t/ha", "Rate does not matter"],
              answerIndex: 1,
            },
            {
              question: "Why must compost tea be aerated during brewing?",
              options: [
                "Aeration is optional — still tea works fine",
                "To remove the compost colour",
                "Aeration multiplies beneficial aerobic microbes; anaerobic tea breeds pathogens",
                "It cools the tea down",
              ],
              answerIndex: 2,
            },
            {
              question: "What indicates that compost is not fully mature?",
              options: [
                "Dark colour and crumbly texture",
                "Nothing — all compost looks the same",
                "Earthy smell and no recognizable feedstock",
                "Ammonia or rotten odour, visible food scraps still present",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Choosing & planting cover crops",
      objectives: [
        "Remember — name the main cover crop families and their functions.",
        "Understand — explain how roots, residue, and nitrogen fixation improve soil.",
        "Apply — select and plant a cover crop mix for a specific gap in the rotation.",
        "Analyze — match cover choice to the following cash crop and its weed pressure.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A cover crop is planted for what it does after the main crop, not for harvest. Grasses build organic matter fast, legumes fix nitrogen, and deep taproots break compaction. Choose by the goal — then plant early enough that the cover actually establishes before winter.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-j7uBM6MsJg",
          caption: "Cover crops and minimal tillage: the secret to healthy soil.",
          summary: "Oklahoma Gardening explains how cover crops and minimal tillage build healthy soil. It shows how to plant cover crops and manage the residue.",
        },
        {
          type: "paragraph",
          text: "Species selection by goal: nitrogen fixation → crimson clover (fixes 80-150 kg N/ha), hairy vetch (fixes 100-150 kg N/ha), field peas. Compaction relief → tillage radish (Daikon-type, roots penetrate 30-60 cm deep, then decompose leaving bio-pores). Organic matter building → cereal rye (massive root biomass, allelopathic weed suppression). Erosion control → annual ryegrass (fast establishment, dense ground cover).",
        },
        {
          type: "paragraph",
          text: "Mixes outperform monocultures: a grass + legume + brassica mix (e.g. oats + crimson clover + tillage radish) delivers nitrogen fixation, organic matter, compaction relief, and ground cover in one planting. Seed mixes at 60-70% of the individual species rate to avoid excessive competition.",
        },
        {
          type: "code",
          prompt: true,
          text: "cover plan --field-12\n[ok] goal      nitrogen + organic matter + compaction relief\n[ok] species   vetch 30% + oats 40% + radish 30%\n[ok] seed      45 kg/ha mix rate\n[ok] window    plant by Sep 20 · before first frost\n[ok] terminate spring · radish winterkills, mow vetch+oats before flowering",
        },
        {
          type: "note",
          tone: "warn",
          text: "Planting too late is the most common cover crop failure: species that do not establish before frost produce minimal biomass and leave bare soil anyway. Count back from your first expected frost date and stick to the window.",
        },
        {
          type: "list",
          items: [
            "Match species to the goal: N-fixing (legumes), compaction relief (radish), OM building (rye).",
            "Mixes outperform monocultures — combine 2-3 species for complementary benefits.",
            "Seed mixes at 60-70% of individual species rates to avoid competition.",
            "Plant early enough to establish before frost — late planting produces minimal biomass.",
            "Tillage radish winterkills in severe climates — free termination.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Midwest Cover Crops Council - Cover Crop Selector Tool",
              url: "https://www.midwestcovercrops.org/selector-tools/",
              note: "Pick the right species for your goal, region and rotation with this free interactive selector.",
            },
            {
              label: "SARE - Managing Cover Crops Profitably",
              url: "https://www.sare.org/resources/managing-cover-crops-profitably-3rd-edition/",
              note: "The standard field handbook: species-by-species planting, termination and expected benefits.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Cover crops",
          passPercent: 70,
          questions: [
            {
              question: "Which cover crop species relieves compaction by penetrating 30-60 cm deep?",
              options: [
                "Tillage radish (Daikon-type)",
                "Crimson clover",
                "Cereal rye",
                "Buckwheat",
              ],
              answerIndex: 0,
            },
            {
              question: "Why plant cover crop mixes instead of monocultures?",
              options: [
                "Mixes germinate slower — which is desirable",
                "Different species provide complementary benefits simultaneously",
                "Mixes are cheaper per kilogram",
                "Monocultures are illegal in some regions",
              ],
              answerIndex: 1,
            },
            {
              question: "How should a 3-species seed mix be rate-adjusted?",
              options: [
                "Use exactly the same rate as a monoculture",
                "Rates are irrelevant for cover crops",
                "Use 60-70% of each individual species rate to avoid competition",
                "Triple each species rate for extra biomass",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the most common cause of cover crop failure?",
              options: [
                "Planting too early in the season",
                "Using too many species in the mix",
                "Over-watering after seeding",
                "Planting too late — species do not establish before frost",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "The rotation effect",
      objectives: [
        "Remember — state what a rotation is and its main purposes.",
        "Understand — explain how alternating plant families breaks pest, disease, and weed cycles.",
        "Apply — build a three-to-four-year rotation that sequences cover crops between cash crops.",
        "Create — design a rotation plan for a real set of crops and fields.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Rotation is how you make biology work for you across the whole year. Different root systems feed different microbial communities, residue from one crop feeds the next, and breaking pest cycles beats fighting them. The sequence matters more than any single practice.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=XeNA6XdMoF8",
          caption: "Crop Rotation Made Simple - Rotate Your Vegetable Beds for Healthier Produce",
          summary: "GrowVeg explains simple crop rotation for vegetable beds. It shows how moving crops between beds reduces pests and keeps produce healthier.",
        },
        {
          type: "paragraph",
          text: "Root exudates are species-specific: grasses release carbon-rich sugars that feed bacteria; legumes release amino acids that feed rhizobia; brassicas release sulphur compounds that suppress soil-borne pathogens. Rotating root types shifts the microbial community, preventing any single pathogen from building up to damaging populations.",
        },
        {
          type: "paragraph",
          text: "A practical rotation design: cereal → legume → root crop → broadleaf, with cover crops between each. Cereal residue (high C:N) feeds slow-decomposing fungi; following with a legume adds nitrogen; a root crop like turnip or beet breaks compaction; a broadleaf like sunflower or safflower adds diversity. Each phase sets up the next.",
        },
        {
          type: "paragraph",
          text: "Pest cycle interruption is the economic driver: soil-borne pathogens and nematodes that target one crop family starve during a 3-4 year break. Flea beetles that devastate canola are absent after a cereal year. Corn rootworm larvae that hatch seeking corn roots find soybeans instead — and die. Rotation is free pest control.",
        },
        {
          type: "list",
          items: [
            "Different root exudates feed different microbial communities — rotate to shift biology.",
            "Cereal residue feeds fungi; legumes add nitrogen; root crops break compaction.",
            "3-4 year breaks between same-family crops disrupt soil-borne pest cycles.",
            "Rotation is the most cost-effective pest management strategy available.",
            "Cover crops between cash crops extend the biological benefits year-round.",
          ],
        },
        {
          type: "note",
          tone: "info",
          text: "Even simple two-crop rotations (corn-soybean) outperform continuous monoculture on every metric: yield, disease pressure, input costs, and soil organic matter. If complex rotations feel overwhelming, start with just one change.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Iowa State Extension - Cover Crops Resources",
              url: "https://www.extension.iastate.edu/Pages/eccrops/CoverCrops.html",
              note: "Rotation planning guides and the downloadable Managing Cover Crops Profitably text for sequencing crops and species.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Rotation",
          passPercent: 70,
          questions: [
            {
              question: "Why do grass roots and legume roots feed different microbes?",
              options: [
                "They release different exudates — sugars vs amino acids",
                "They grow at different temperatures",
                "They are different colours underground",
                "They do not — all roots feed the same microbes",
              ],
              answerIndex: 0,
            },
            {
              question: "How long a break between same-family crops disrupts soil-borne pest cycles?",
              options: ["1 year", "3-4 years", "10 years", "Rotation does not affect pests"],
              answerIndex: 1,
            },
            {
              question: "Corn rootworm larvae die when they hatch into a soybean field because:",
              options: [
                "The farmer applied insecticide",
                "Soybeans are toxic to them",
                "They require corn roots to survive and cannot feed on soybeans",
                "Soybeans are planted too late",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the simplest starting point if complex rotations feel overwhelming?",
              options: [
                "Plant the same crop every year but double the fertilizer",
                "Leave fields fallow for a full year",
                "Switch to hydroponics immediately",
                "Add just one additional crop to break monoculture",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Measuring progress",
      objectives: [
        "Remember — list the simple tests that track soil biology change over time.",
        "Understand — explain why earthworms, aggregate stability, and organic matter are leading indicators.",
        "Apply — run a season-by-season measurement routine for worms, infiltration, and organic matter.",
        "Evaluate — read two years of trend data and judge whether the system is improving.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Biology is slower than chemistry, so measure what you can see and keep records. Earthworm counts, infiltration rate, residue cover and how fast a test strip of cloth or cotton breaks down are all cheap indicators. Year over year, the trend — not the snapshot — is the truth.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=OgFQp8HvEso",
          caption: "A real farm's soil health progress with cover crops and no-till.",
          summary: "An Iowa NRCS profile of farmer Robert Harvey and his soil health progress. It shows how cover crops and no-till improve soil over time.",
        },
        {
          type: "paragraph",
          text: "Earthworm count protocol: dig a 30×30×30 cm hole, slice the soil face carefully, count every worm in the block and gently place them back. Healthy soil yields 8-15+ worms per block; degraded soil often shows 0-3. Count in spring and autumn for seasonal comparison — populations fluctuate naturally but the multi-year trend is what matters.",
        },
        {
          type: "paragraph",
          text: "Infiltration rate measures how fast water enters soil — the most direct indicator of soil structure. Simple ring test: push a metal ring 5 cm into the soil, pour water to 3 cm depth, and time how long it takes to drain. Good soil: under 5 minutes. Degraded soil: 30+ minutes (water runs off instead of entering). Infiltration improvement is one of the first measurable returns from no-till and cover crops.",
        },
        {
          type: "code",
          prompt: true,
          text: "soil check --field-12 --autumn\n[ok] earthworms   9 per shovel · up from 4\n[ok] infiltration 4.2 cm/min · up from 2.1\n[ok] residue      78% cover · target > 70%\n[ok] cotton strip 45% gone in 30 days\n[info] trend improving — keep the rotation",
        },
        {
          type: "paragraph",
          text: "The cotton strip test measures biological decomposition activity: bury a plain cotton strip 10 cm deep and dig it up after 30-60 days. In healthy soil, the strip is 30-60% decomposed; in degraded soil, it emerges barely touched. This simple test visualizes what the microbial community is actually doing.",
        },
        {
          type: "note",
          tone: "info",
          text: "The Haney Soil Health Test (available from some commercial labs) goes beyond standard NPK panels — it measures soil respiration (CO2 burst), water-extractable organic carbon and nitrogen, and calculates a health score. Useful for tracking biological trends when budget allows.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Soil Health Laboratory",
              url: "https://soilhealthlab.cals.cornell.edu/",
              note: "The Comprehensive Assessment of Soil Health - lab tests that score the biological and physical traits you are building.",
            },
            {
              label: "Cornell - Comprehensive Assessment of Soil Health manual",
              url: "https://soilhealth.cals.cornell.edu/manual/",
              note: "The standard manual: what each indicator measures and how to interpret your score over time.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Measuring",
          passPercent: 70,
          questions: [
            {
              question: "What is the correct earthworm count protocol?",
              options: [
                "Dig a 30 cm cube, count carefully, return worms gently",
                "Count worms visible on the surface after rain",
                "Weigh the entire soil sample",
                "Use a metal detector",
              ],
              answerIndex: 0,
            },
            {
              question: "In a simple infiltration ring test, what indicates healthy soil structure?",
              options: [
                "The ring fills with worms",
                "Water drains in under 5 minutes",
                "Water sits on the surface for 30+ minutes",
                "Water disappears instantly — too fast",
              ],
              answerIndex: 1,
            },
            {
              question: "What does a cotton strip test measure?",
              options: [
                "Nutrient content of the topsoil",
                "Compaction resistance",
                "Biological decomposition activity over 30-60 days",
                "Soil temperature at 10 cm depth",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the key principle when interpreting soil biology measurements over time?",
              options: [
                "Always trust the most recent test result",
                "Lab results are never useful",
                "Measure only once and stop",
                "The multi-year trend matters — not any single snapshot",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
