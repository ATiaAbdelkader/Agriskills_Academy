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

export const extraCourse16: ExtraCourse = {
  category: "Crops & Plant Health",
  title: "Garden Design & Layout",
  description:
    "Plan and build productive, beautiful gardens — from backyard beds to market-scale plots. Master spacing, companions, pathways, and seasonal layout strategies.",
  priceCents: 0,
  durationMinutes: 28,
  order: 16,
  instructor: "Grace Njeri",
  instructorTitle: "Landscape & Permaculture Designer",
  modules: [
    {
      title: "Principles of garden design",
      objectives: [
        "Remember — recall the core design principles: unity, balance, rhythm, and focal point.",
        "Understand — explain how form, line, and scale shape a garden’s feel.",
        "Apply — sketch a layout that applies two design principles to a real site.",
        "Evaluate — critique a garden plan for balance and flow.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A garden is a system, not a decoration. Every layout decision — orientation, bed shape, path width — affects how much you grow, how easy it is to maintain, and how well plants perform. Design follows function; beauty follows function well executed.",
        },
        {
          type: "paragraph",
          text: "The five core principles of productive garden design are: (1) Observation — study the site before touching the soil. Sun paths, wind corridors, water flow, and soil type determine what will thrive where. (2) Function — every element earns its place by producing food, supporting production, or providing access. (3) Efficiency — minimise wasted movement, water, and space. Paths, irrigation, and bed layout should reduce effort per harvest. (4) Resilience — design for pest resistance, water scarcity, and seasonal variation through diversity and redundancy. (5) Beauty — a well-designed garden is beautiful because it works, not despite working.",
        },
        {
          type: "paragraph",
          text: "The 'zone' concept from permaculture helps organise a garden by proximity to daily activity. Zone 0 is the house. Zone 1 is closest — herbs, salad greens, and anything harvested daily. Zone 2 is weekly attention: fruit bushes, root crops. Zone 3 is monthly: orchard trees, field crops. Place high-maintenance crops in Zone 1 where you pass them daily. Place low-maintenance perennials in Zone 3 where occasional visits suffice. This layout alone cuts maintenance time by 30–40%.",
        },
        {
          type: "list",
          items: [
            "Start with the sun map: track light across your site through the day.",
            "Orient beds north–south for even light distribution.",
            "Make paths wide enough for a wheelbarrow — 60 cm minimum.",
            "Group plants by water needs to simplify irrigation.",
            "Zone your garden: daily-harvest crops closest to the house.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=8PaJp8nkjQI",
          caption: "12 principles of garden design — unity, balance, rhythm and focal point.",
          summary: "Garden Home walks through 12 principles of garden design. It covers unity, balance, rhythm, focal point, and other ideas for laying out a garden.",
        },
        {
          type: "note",
          tone: "info",
          text: "Permaculture zones are numbered from the house outward, not from the gate. Zone 1 is where you go every day — that is where your most demanding crops belong.",
        },
        {
          type: "code",
          prompt: true,
          text: "garden-layout --zones\n[zone 1] 0–15m from house  herbs, salad, seedlings, compost\n[zone 2] 15–30m           fruit bushes, root crops, beans\n[zone 3] 30–50m           orchard, field crops, cover crops\n[ok] bed orientation  north–south for even light\n[ok] path width       60cm main paths, 40cm between beds",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Rutgers NJAES FS129 - Planning a Vegetable Garden",
              url: "https://njaes.rutgers.edu/fs129/",
              note: "Full sun, drainage, distance from competing trees and the layout decisions that make a garden productive instead of decorative.",
            },
            {
              label: "Virginia Tech 426-312 - Planning the Vegetable Garden",
              url: "https://pubs.ext.vt.edu/426/426-312/426-312.html",
              note: "Draw the plan on paper first: arrangement, spacing, row orientation and a season-long planting map.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Design basics",
          passPercent: 60,
          questions: [
            {
              question: "Why orient beds north–south?",
              options: [
                "Even light distribution across the bed",
                "Prevents wind damage",
                "Reduces pest pressure",
                "It looks better",
              ],
              answerIndex: 0,
            },
            {
              question: "Which zone concept places daily-harvest crops closest to the house?",
              options: [
                "Zone 3",
                "Zone 1",
                "Zone 0",
                "Zone 5",
              ],
              answerIndex: 1,
            },
            {
              question: "Minimum recommended path width for a wheelbarrow is:",
              options: [
                "15 cm",
                "30 cm",
                "60 cm",
                "1 meter",
              ],
              answerIndex: 2,
            },
            {
              question: "According to permaculture zoning, Zone 1 should contain:",
              options: [
                "Wild forest and wildlife corridors",
                "The main house",
                "Orchard trees and field crops",
                "Herbs, salad greens, and anything harvested daily",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Site analysis and sun mapping",
      objectives: [
        "Remember — list the site factors to record before designing.",
        "Understand — explain why sun, wind, and drainage determine what can grow where.",
        "Apply — produce a sun map for a site across a season.",
        "Analyze — place shade-tolerant and sun-loving crops from the sun map.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Before you dig a single hole, read the site. Sun exposure changes through the season. Wind patterns affect transpiration and pest spread. Slope determines drainage. A half-day spent observing saves months of frustration.",
        },
        {
          type: "paragraph",
          text: "Sun mapping is simple but powerful. At the summer solstice, mark shadow lines at 9am, noon, and 3pm using stakes and string. Repeat at the winter solstice. You now know which areas receive full sun (6+ hours), partial shade (3–6 hours), and deep shade (<3 hours) across both seasons. Most vegetables need full sun; many herbs and greens tolerate partial shade. Fruit trees need 6–8 hours for good fruiting. Place your highest-value crops in the best light.",
        },
        {
          type: "paragraph",
          text: "Wind analysis matters because a single wind corridor can dry out an entire bed in hours. Walk the site on a windy day and note where wind funnels between buildings, fences, or tree lines. These corridors amplify drying and can physically damage tall crops like corn or sunflowers. A windbreak of shrubs or a simple fence reduces wind speed by 50–70% for a distance of 10–15 times its height. A 2-metre fence creates a sheltered zone of 20–30 metres downwind.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Full sun means 6+ hours of direct light. Partial shade means 3–6 hours. Most vegetables need full sun; many herbs and greens tolerate partial shade. Placing sun-loving tomatoes in a shade spot can halve your yield.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=qDB5VOy7q1A",
          caption: "How to find the best spot for plants by making a sun map of your garden.",
          summary: "A guide to finding the best spot for plants by making a sun map. It shows how to track sunlight across your garden before choosing where to plant.",
        },
        {
          type: "code",
          prompt: true,
          text: "sun-map --site\n[full sun]  south-facing slope     8 hrs direct  → tomatoes, peppers, squash\n[partial]   east side of barn       5 hrs direct  → lettuce, spinach, herbs\n[shade]     north side of wall      2 hrs direct  → ferns, mushrooms, shade crops\n[warn] wind corridor between barn & fence — add windbreak",
        },
        {
          type: "list",
          items: [
            "Mark shadow lines at 9am, noon, and 3pm at both solstices.",
            "Full sun = 6+ hours; partial shade = 3–6 hours; deep shade = <3 hours.",
            "Fruit trees need 6–8 hours for reliable fruiting.",
            "Wind corridors between structures can dry beds in hours — add windbreaks.",
            "A 2-metre fence creates a sheltered zone of 20–30 metres downwind.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW-Madison Extension - Beginning Vegetable Garden Basics: Site Selection and Soil Preparation",
              url: "https://hort.extension.wisc.edu/articles/beginning-vegetable-garden-basics-site-selection-and-soil-preparation/",
              note: "Read the site before you dig: sun hours, slope, wind and soil - plus the to-scale map that records it.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Site analysis",
          passPercent: 60,
          questions: [
            {
              question: "To create a sun map, you should mark shadow lines at what times?",
              options: [
                "Sunrise and sunset only",
                "9am, noon, and 3pm at both solstices",
                "Midnight and noon",
                "Any one random day",
              ],
              answerIndex: 1,
            },
            {
              question: "A 2-metre windbreak fence protects how far downwind?",
              options: [
                "100+ metres",
                "20–30 metres",
                "5–10 metres",
                "2–3 metres",
              ],
              answerIndex: 1,
            },
            {
              question: "How many hours of direct light do fruit trees need for reliable fruiting?",
              options: [
                "6–8 hours",
                "Any amount of light",
                "10+ hours only",
                "2–3 hours",
              ],
              answerIndex: 0,
            },
            {
              question: "Placing sun-loving tomatoes in a shade spot can:",
              options: [
                "Improve fruit quality",
                "Halve your yield",
                "Have no effect on production",
                "Speed up ripening",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Bed shapes, sizes, and raised bed construction",
      objectives: [
        "Remember — state the maximum practical bed width and the reason for it.",
        "Understand — explain how bed height, soil mix, and drainage interact.",
        "Apply — size and lay out beds for comfortable reach and access.",
        "Create — plan a raised bed system with materials, dimensions, and soil volume for a site.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Raised beds warm faster, drain better, and keep soil from compacting under foot. Standard width is 1.2 meters — reach the center from either side without stepping on the soil. Depth of 20–30 cm handles most crops.",
        },
        {
          type: "paragraph",
          text: "Why raised beds outperform in-ground planting comes down to soil physics. Raised soil warms 2–3 weeks earlier in spring because it drains excess water and has more air space — both of which raise soil temperature faster. This extends the growing season at both ends: earlier spring planting and later fall harvests. The defined bed edges also prevent foot compaction, which is the silent killer of garden productivity. Compacted soil has fewer air pockets, slower water infiltration, and restricted root growth — all invisible until yields decline.",
        },
        {
          type: "paragraph",
          text: "Bed shape affects efficiency. Rectangular beds are the most space-efficient for row crops and are easiest to cover with row fabric. Keyhole beds (circular with a notch) maximise growing area in small spaces and work well around a central compost basket. Hugelkultur beds (mounded over buried wood) are ideal for sloped sites and create self-watering, self-fertilising raised beds that improve for 5+ years as the wood decomposes. The best shape depends on your crops, terrain, and access patterns — not aesthetics.",
        },
        {
          type: "list",
          items: [
            "1.2 m wide is the maximum — wider and you compact soil reaching the center.",
            "30 cm deep handles root crops like carrots and potatoes.",
            "Frame materials: untreated hardwood, concrete blocks, galvanized steel.",
            "Fill with 60% topsoil, 30% compost, 10% coarse material for drainage.",
            "Raised beds warm 2–3 weeks earlier in spring, extending the growing season.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "raised-bed-spec\n[plan] width:   1.2 m (max — reach from both sides)\n[plan] depth:   25–30 cm (root crop minimum)\n[plan] length:  2.4 m or 3.0 m\n[plan] path:    60 cm between beds\n[soil] 60% topsoil + 30% compost + 10% perlite\n[warn] frame: untreated hardwood or galvanised steel — avoid treated lumber near food",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=v0YkkovCWNI",
          caption: "How to build durable raised garden beds and planter boxes.",
          summary: "A guide to building strong raised garden beds and planter boxes. It covers bed sizes, materials, and construction steps.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never use CCA-treated (chromated copper arsenate) lumber for raised beds that grow food. The arsenic can leach into soil and be taken up by crops. Untreated hardwood, concrete blocks, or galvanised steel are safe alternatives.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Utah State Extension - Raised Bed Gardening",
              url: "https://extension.usu.edu/yardandgarden/research/raised-bed-gardening",
              note: "Bed dimensions, soil mixes and why a reachable width beats an impressive one.",
            },
            {
              label: "Oregon State FS 270 - Raised Bed Gardening",
              url: "https://extension.oregonstate.edu/catalog/fs-270-raised-bed-gardening",
              note: "Construction options and soil-mix guidance for beds from eight inches up.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Bed construction",
          passPercent: 60,
          questions: [
            {
              question: "Why limit raised bed width to 1.2 m?",
              options: [
                "No particular reason",
                "To save money on lumber",
                "To avoid stepping on and compacting the soil",
                "Because plants grow better in narrow beds",
              ],
              answerIndex: 2,
            },
            {
              question: "Raised beds warm faster in spring because they:",
              options: [
                "Are always placed in the sunniest spot",
                "Use special heat-retaining materials",
                "Absorb more sunlight due to darker soil",
                "Drain excess water and have more air space, raising temperature faster",
              ],
              answerIndex: 3,
            },
            {
              question: "Which bed shape is best for sloped sites and self-watering?",
              options: [
                "Hugelkultur beds",
                "Square beds",
                "Keyhole beds",
                "Rectangular beds",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should you avoid CCA-treated lumber for raised beds?",
              options: [
                "It is too expensive",
                "The arsenic can leach into soil and be taken up by food crops",
                "It rots too quickly",
                "It does not hold screws well",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Companion planting and spatial planning",
      objectives: [
        "Remember — give examples of beneficial companion plant pairings.",
        "Understand — explain the mechanisms: pest confusion, nutrient sharing, and trap crops.",
        "Apply — arrange plants in guilds that support each other.",
        "Evaluate — judge which companion claims are evidence-based rather than folklore.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Companion planting is not superstition — it is ecology. Basil near tomatoes repels certain fly pests. Marigolds exude compounds that suppress nematodes. Tall corn shades heat-sensitive lettuce. The right neighbors reduce chemical inputs.",
        },
        {
          type: "paragraph",
          text: "The science behind companions falls into three categories. Pest confusion — interplanting strong-smelling herbs (basil, rosemary, mint) with vulnerable crops breaks up the visual and chemical signals that pests use to find their host. For example, interplanting onions with carrots confuses the carrot rust fly, which locates carrots by smell. Physical support — tall plants provide structure for climbing plants (corn supports beans, sunflowers support vining squash). Resource sharing — legumes fix atmospheric nitrogen that feeds neighbours, while deep-rooted plants bring up minerals from subsoil that shallow-rooted plants cannot reach.",
        },
        {
          type: "paragraph",
          text: "Companion planting also has antagonists — plants that actively harm each other. Walnut trees exude juglone, a chemical that kills tomatoes, peppers, and eggplant within their root zone. Fennel produces allelopathic compounds that inhibit growth of most garden crops. Black walnut allelopathy extends 15–20 metres from the trunk. Knowing what to avoid is as important as knowing what to combine. A simple rule: if a plant is allelopathic (chemically suppressive), keep it isolated from sensitive crops.",
        },
        {
          type: "list",
          items: [
            "Three Sisters: corn provides structure, beans fix nitrogen, squash shades soil.",
            "Marigolds planted in rows suppress root-knot nematodes.",
            "Avoid planting fennel near most crops — it inhibits growth.",
            "Interplant fast-growing radishes with slow-growing parsnips to mark rows.",
            "Basil near tomatoes repels certain fly pests and may improve flavour.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mhr3REshTss",
          caption: "Science-based companion planting combinations that work.",
          summary: "A look at companion planting combinations that work, based on science. It explains which plants grow well together and how to plan their spacing.",
        },
        {
          type: "code",
          prompt: true,
          text: "companion-map --bed-03\n[good] tomato + basil  → pest confusion, possible flavour improvement\n[good] corn + beans    → structure support + nitrogen fixation\n[good] carrot + onion  → carrot fly confusion by scent masking\n[bad]  walnut + tomato  → juglone toxicity (15–20m root zone)\n[bad]  fennel + anything → allelopathic growth inhibition",
        },
        {
          type: "note",
          tone: "info",
          text: "The Three Sisters (corn, beans, squash) is a 1,000+ year-old Indigenous American companion planting system. It remains one of the most efficient polyculture designs ever developed — each plant provides something the others need.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "WSU Extension - Gardening with Companion Plants",
              url: "https://pubs.extension.wsu.edu/product/gardening-with-companion-plants-home-garden-series/",
              note: "The science-based view of companion planting - what ecology really does before you trust a pairing chart.",
            },
            {
              label: "UMN Extension - Companion Planting in Home Gardens",
              url: "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/companion-planting-in-home-gardens",
              note: "Why diversity beats superstition: root structure, pest confusion and beneficial habitat in the same bed.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Companion planting",
          passPercent: 60,
          questions: [
            {
              question: "Which companion planting mechanism does interplanting onions with carrots use?",
              options: [
                "Shade provision",
                "Physical support",
                "Scent masking to confuse carrot rust fly",
                "Nitrogen fixation",
              ],
              answerIndex: 2,
            },
            {
              question: "Walnut trees are dangerous near vegetables because they:",
              options: [
                "Attract harmful insects",
                "Deplete soil nutrients rapidly",
                "Provide too much shade",
                "Exude juglone, a chemical toxic to tomatoes, peppers, and eggplant",
              ],
              answerIndex: 3,
            },
            {
              question: "The Three Sisters combination includes:",
              options: [
                "Corn, beans, and squash",
                "Carrots, onions, and potatoes",
                "Lettuce, spinach, and kale",
                "Tomatoes, peppers, and basil",
              ],
              answerIndex: 0,
            },
            {
              question: "Deep-rooted plants benefit shallow-rooted neighbours by:",
              options: [
                "Providing physical support",
                "Bringing up minerals from subsoil that shallow roots cannot reach",
                "Blocking wind damage",
                "Releasing allelopathic compounds",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Pathways, irrigation layout, and infrastructure",
      objectives: [
        "Remember — list the infrastructure elements of a productive garden.",
        "Understand — explain how path width and surface affect access and maintenance.",
        "Apply — lay out paths and irrigation zones that match the bed design.",
        "Create — design a water-efficient irrigation layout with zones by crop need.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Paths are not wasted space — they are infrastructure. A well-placed path becomes a mulch trail, a drip line guide, and a wheelbarrow access route. Layout your irrigation first, then build beds around the water source.",
        },
        {
          type: "paragraph",
          text: "Path design affects three things: access efficiency, weed management, and soil health. Main paths (60–90 cm) accommodate wheelbarrows and wheel hoes. Secondary paths between beds (40–60 cm) are foot-only. The material matters: gravel drains well but compacts soil beneath it; wood chips suppress weeds and build fungal networks; living paths (white clover, creeping thyme) fix nitrogen and attract pollinators while providing a durable surface. Choose based on your priorities: drainage, weed suppression, or ecosystem function.",
        },
        {
          type: "paragraph",
          text: "Irrigation layout follows a simple rule: water source first, beds second. Locate your tap or pump at the highest point of the garden and run mainlines downhill to bed headers. Drip lines run along each bed, spaced at 20–30 cm intervals for leafy greens and 40–60 cm for larger crops. Pressure-compensating emitters maintain uniform flow even on slopes. A simple timer on the main valve automates watering — set it for early morning (5–7am) to reduce evaporation and fungal disease risk.",
        },
        {
          type: "list",
          items: [
            "Lay out irrigation lines before filling beds with soil.",
            "Gravel or wood chip paths suppress weeds and drain well.",
            "Locate compost bins upwind and downhill from the main garden.",
            "Install water access points every 10–15 m for hose reach.",
            "Water early morning (5–7am) to reduce evaporation and fungal risk.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "irrigation-layout\n[main]    tap at high point → mainline downhill to bed headers\n[bed]     drip line along bed, 20–30cm spacing (greens), 40–60cm (large crops)\n[control] timer on main valve → 5:30am start, 20 min cycle\n[warn]    pressure-compensating emitters for sloped beds\n[info]    wood chip mulch on beds reduces water need by 25–50%",
        },
        {
          type: "note",
          tone: "info",
          text: "Wood chip paths attract beneficial fungi. Leave them unturned to build fungal networks that benefit nearby plant roots. The mycorrhizal connections extend nutrient access by up to 700 times the root's reach.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=FJF49lb23b8",
          caption: "How to design a drip irrigation system — a step-by-step beginner guide.",
          summary: "A beginner guide to designing a drip irrigation system. It shows how to plan lines, emitters, and layout for a garden.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Colorado State Extension - Drip Irrigation for Home Gardens",
              url: "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/",
              note: "Design the drip system around plant water needs and bed shape - paths and infrastructure planned first.",
            },
            {
              label: "Iowa State Yard & Garden - Using Drip Irrigation in the Garden",
              url: "https://yardandgarden.extension.iastate.edu/how-to/using-drip-irrigation-garden",
              note: "Sketch the yard, map barriers and slopes, then lay out lines that serve each bed without wasted runs.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Infrastructure layout",
          passPercent: 60,
          questions: [
            {
              question: "What should be laid out before filling beds with soil?",
              options: [
                "Seeds",
                "Fencing",
                "Irrigation lines",
                "Decorative stones",
              ],
              answerIndex: 2,
            },
            {
              question: "The best time to automate watering is early morning because:",
              options: [
                "Plants sleep at night",
                "Water pressure is lowest in the morning",
                "It looks professional",
                "It reduces evaporation and fungal disease risk compared to midday or evening",
              ],
              answerIndex: 3,
            },
            {
              question: "Wood chip paths benefit nearby plants by:",
              options: [
                "Attracting beneficial fungi with mycorrhizal networks that extend nutrient access",
                "Releasing toxic chemicals",
                "Attracting harmful pests",
                "Blocking all water flow",
              ],
              answerIndex: 0,
            },
            {
              question: "For sloped beds, which irrigation component maintains uniform water flow?",
              options: [
                "Standard drippers",
                "Pressure-compensating emitters",
                "Overhead sprinklers",
                "Soaker hoses only",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Seasonal planning and crop succession",
      objectives: [
        "Remember — define succession planting and its purpose.",
        "Understand — explain how day length and temperature set the season calendar.",
        "Apply — build a succession plan that keeps beds productive across the seasons.",
        "Create — design a year-round cropping calendar for a real site.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A garden that feeds you year-round is not an accident — it is a calendar. Succession planting means sowing the same crop at regular intervals so you harvest continuously instead of all at once. Seasonal planning turns a summer garden into a year-round pantry.",
        },
        {
          type: "paragraph",
          text: "Succession planting works because most garden crops are at their best for only 2–3 weeks. Lettuce bolts in heat, beans get tough, and carrots woody. By sowing every 2 weeks, you stagger maturity so each batch hits its peak as the previous one finishes. The math is simple: if lettuce takes 60 days from sowing to harvest and you want continuous supply for 120 days, sow four batches 2 weeks apart. The first batch matures at day 60, the last at day 118 — continuous salad for 4 months.",
        },
        {
          type: "paragraph",
          text: "Crop rotation within a season (relay planting) maximises bed productivity. As spring peas finish in June, transplant fall brassicas into the same bed — they establish while the peas are still producing, and by the time the peas are cleared, the brassicas are ready to take over. This 'relay' approach can increase total yield per bed by 30–50% compared to growing one crop at a time. The key is knowing days-to-maturity for each crop and timing the overlap so there is no gap in production.",
        },
        {
          type: "list",
          items: [
            "Plant lettuce every 2 weeks from early spring through fall.",
            "Follow spring peas with summer beans, then fall brassicas.",
            "Use a simple spreadsheet: crop, sow date, days to harvest, expected yield.",
            "Plan cover crops for any beds resting longer than 4 weeks.",
            "Relay planting (overlapping succession) increases bed yield by 30–50%.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "succession-plan --lettuce\n[week 01] sow lettuce row A\n[week 03] sow lettuce row B\n[week 05] sow lettuce row C\n[week 07] harvest row A — repeat cycle\n\nrelay-planting --peas-to-brassicas\n[june]    peas finishing · transplant fall brassicas alongside\n[july]    clear peas · brassicas established and growing\n[result]  no gap in production · +35% bed yield vs single crop",
        },
        {
          type: "note",
          tone: "info",
          text: "A garden journal is the most powerful planning tool. Record sowing dates, varieties, weather, and yields each season. After 2–3 years, you will have site-specific data that no generic planting guide can match.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=tR08obFyK2U",
          caption: "Succession planting — extend your cropping and increase your harvest.",
          summary: "A video on succession planting to extend your harvest. It shows how to schedule plantings so crops follow one another through the season.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "WVU Extension - Succession Planting",
              url: "https://extension.wvu.edu/lawn-gardening-pests/gardening/garden-management/succession-planting",
              note: "Crop-by-crop sowing windows that keep harvests coming from spring to fall instead of one glut.",
            },
            {
              label: "UF/IFAS Gardening Solutions - Succession Planting",
              url: "https://gardeningsolutions.ifas.ufl.edu/care/planting/succession-planting/",
              note: "Staggering and replanting methods with a Florida-friendly view of continuous harvest.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Seasonal planning",
          passPercent: 60,
          questions: [
            {
              question: "Succession planting achieves what outcome?",
              options: [
                "Reduced soil fertility",
                "Planting everything at once",
                "Continuous harvest over weeks or months instead of a single glut",
                "Growing one crop per year",
              ],
              answerIndex: 2,
            },
            {
              question: "To get continuous lettuce harvest for 120 days (60-day crop), you should sow:",
              options: [
                "Twelve batches every 10 days",
                "One batch per month",
                "One large batch at the start",
                "Four batches 2 weeks apart for staggered maturity",
              ],
              answerIndex: 3,
            },
            {
              question: "Relay planting (overlapping succession) increases bed yield by approximately:",
              options: [
                "30–50%",
                "100% or more",
                "No measurable increase",
                "5–10%",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is a garden journal more valuable than a generic planting guide?",
              options: [
                "It looks more professional",
                "After 2–3 years it provides site-specific data no generic guide can match",
                "It is required by law",
                "Generic guides are always wrong",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
