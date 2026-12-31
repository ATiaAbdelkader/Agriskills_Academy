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

export const extraCourse17: ExtraCourse = {
  category: "Crops & Plant Health",
  title: "Plant Propagation & Nursery Management",
  description:
    "Multiply your stock and cut costs: master seeds, cuttings, grafting, and nursery setup. From kitchen table to commercial nursery.",
  priceCents: 0,
  durationMinutes: 29,
  order: 17,
  instructor: "David Kamau",
  instructorTitle: "Nursery Production Manager",
  modules: [
    {
      title: "Propagation methods overview",
      objectives: [
        "Remember — list the main propagation methods: seed, cuttings, division, and grafting.",
        "Understand — explain the trade-offs between sexual and vegetative propagation.",
        "Apply — select a method for a given species and production goal.",
        "Evaluate — judge when clonal uniformity matters more than seed cost.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Propagation is multiplication — the ability to turn one parent plant into dozens, hundreds, or thousands of identical copies. Sexual propagation (seeds) introduces variation. Asexual propagation (cuttings, division, grafting) preserves exact genetics. Choose the method based on what you need.",
        },
        {
          type: "paragraph",
          text: "The choice between sexual and asexual propagation is not just technical — it is strategic. Seeds are cheap and fast to produce in bulk, but each seedling is genetically unique. This variation is valuable for breeding programmes seeking disease resistance or climate adaptation, but it is a liability for commercial production where uniformity matters. A customer buying 100 tomato transplants expects them to mature at the same time, produce the same fruit size, and respond identically to management. Only asexual propagation guarantees that consistency.",
        },
        {
          type: "paragraph",
          text: "The economics drive the decision at scale. Seeds cost $0.01–0.05 each. Cuttings cost $0.10–0.50 in labour and materials. But a cutting reaches saleable size 4–8 weeks faster than a seed, and it produces an identical plant. For high-value crops (fruit trees, ornamental shrubs, disease-free planting material), the premium for a cutting or grafted plant easily covers the higher production cost. For field crops and vegetables, seeds remain the default because volume demands it.",
        },
        {
          type: "list",
          items: [
            "Seeds: cheapest, best for large quantities, introduces genetic variation.",
            "Cuttings: fast, preserves parent genetics, needs moisture control.",
            "Division: ideal for perennials and clumping grasses.",
            "Grafting: combines rootstock vigor with scion fruit quality.",
            "Tissue culture: produces thousands of disease-free clones from tiny explants.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=WHiv1OvXGcI",
          caption: "How to propagate plants — four methods to master.",
          summary: "An overview of four methods for propagating plants. It shows how to start new plants from seed, cuttings, division, and other techniques.",
        },
        {
          type: "note",
          tone: "info",
          text: "Tissue culture (micropropagation) can produce 10,000+ identical plants from a single mother plant in 12 months. It is the standard for banana, potato, and strawberry multiplication at commercial scale.",
        },
        {
          type: "code",
          prompt: true,
          text: "propagation-comparison\n[method]     seed       cutting     graft       tissue culture\n[cost/plant] $0.02      $0.30       $2.50       $0.80\n[time]       8–12 wks   4–6 wks     6–10 wks    8–12 wks\n[uniformity] variable   identical   identical   identical\n[scale]      10,000+    1,000s      100s        10,000+\n[best for]   field veg  shrubs      fruit trees  banana, potato",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NC State Extension Gardener Handbook - Chapter 13: Propagation",
              url: "https://content.ces.ncsu.edu/extension-gardener-handbook/13-propagation",
              note: "Sexual versus asexual propagation: when seeds add variation and when cuttings, division and grafting copy a winner.",
            },
            {
              label: "UGA Extension B818 - Propagating Deciduous Fruit Plants Common to Georgia",
              url: "https://fieldreport.caes.uga.edu/publications/B818/propagating-deciduous-fruit-plants-common-to-georgia/",
              note: "Layering, cuttings, budding and grafting compared on real fruit crops - including why rootstocks matter.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Propagation methods",
          passPercent: 60,
          questions: [
            {
              question: "Why choose cuttings over seeds for commercial production?",
              options: [
                "Seeds cannot germinate indoors",
                "Seeds are always cheaper",
                "Cuttings guarantee genetic uniformity and reach saleable size faster",
                "Cuttings never need water",
              ],
              answerIndex: 2,
            },
            {
              question: "Tissue culture is most commonly used to multiply which crops at scale?",
              options: [
                "Ornamental roses only",
                "No crops use tissue culture",
                "Wheat and maize",
                "Banana, potato, and strawberry",
              ],
              answerIndex: 3,
            },
            {
              question: "The main advantage of sexual propagation (seeds) is:",
              options: [
                "Cheapest per unit at very high volume with genetic variation for breeding",
                "Fastest to reach saleable size",
                "No equipment needed",
                "Exact genetic copies",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is genetic variation a liability for commercial transplant production?",
              options: [
                "It makes plants more disease-resistant",
                "Customers expect uniform maturity, size, and behaviour across all transplants",
                "It reduces production costs",
                "Variation has no effect on sales",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Seed starting and germination",
      objectives: [
        "Remember — state the germination requirements: moisture, temperature, oxygen, and light.",
        "Understand — explain why some seeds need pre-treatment such as scarification or stratification.",
        "Apply — run a germination test and calculate the germination percentage.",
        "Analyze — troubleshoot poor germination from medium, depth, or watering errors.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Seed starting is controlled germination: the right temperature, moisture, and oxygen at the right time. Most seeds need three things — warmth, moisture, and air. Some need light to germinate; others need darkness. Know your seed before you sow.",
        },
        {
          type: "paragraph",
          text: "Temperature is the master switch. Most vegetable seeds germinate between 20–30°C, with the optimum being species-specific. Tomatoes prefer 25–30°C, lettuce prefers 15–20°C (and will not germinate above 30°C), while peppers need 27–32°C for reliable emergence. A soil thermometer costs $5 and eliminates the guesswork. Seeds sown into cold soil sit dormant, absorb water, and rot before they ever germinate — the classic 'nothing came up' failure.",
        },
        {
          type: "paragraph",
          text: "The pre-soaking technique works wonders for hard-coated seeds. Beans, peas, and morning glory have seed coats so tough that water penetration is the limiting factor. Soaking these in room-temperature water for 12–24 hours softens the coat and triggers imbibition (water absorption) — the first step of germination. Some seeds (like lupins) benefit from scarification: lightly nicking the seed coat with sandpaper or a file to create a water entry point. Pre-treatment can cut germination time from weeks to days.",
        },
        {
          type: "code",
          prompt: true,
          text: "germination-checklist\n[temp]   check species requirements (20–30°C typical)\n[moist]  pre-soak hard seeds 12–24h\n[air]    do not oversaturate — seeds need oxygen\n[light]  surface-sow small seeds, bury large ones\n[depth]  2× seed diameter for most species\n[pre-treat] scarify hard-coated seeds (lupins, nasturtium)",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never use garden soil for seed starting — it compacts, drains poorly, and may contain pathogens. Use sterile seed-starting mix. The $8 bag saves $200 worth of dead seedlings.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Awtw0GAKb2c",
          caption: "Tips on seed sowing and growing seedlings in trays.",
          summary: "Five tips for sowing seeds and growing seedlings in trays. It covers seed depth, moisture, light, and care for young plants.",
        },
        {
          type: "list",
          items: [
            "Most seeds germinate between 20–30°C — use a soil thermometer.",
            "Pre-soak hard-coated seeds (beans, peas) for 12–24 hours.",
            "Scarification (nicking the coat) triggers germination in tough seeds.",
            "Do not overwater — seeds need oxygen as much as moisture.",
            "Surface-sow tiny seeds; bury large seeds at 2× their diameter.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Utah State Extension - Starting Vegetable Seeds Indoors: III. Germination",
              url: "https://extension.usu.edu/yardandgarden/research/starting-vegetable-seeds-indoors-germination",
              note: "Soil temperature targets (65-75 F for most crops) and the moisture-air-light conditions seeds need to break.",
            },
            {
              label: "UMN Extension - Starting Seeds Indoors",
              url: "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-minnesota/starting-seeds-indoors",
              note: "The full indoor seed-starting routine - media, light, watering and when to pot up.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Seed germination",
          passPercent: 60,
          questions: [
            {
              question: "What is the most common cause of 'nothing came up' failures?",
              options: [
                "Using the wrong pot size",
                "Poor quality seeds",
                "Sowing into cold soil where seeds sit dormant and rot",
                "Too much sunlight",
              ],
              answerIndex: 2,
            },
            {
              question: "Scarification is the process of:",
              options: [
                "Planting seeds at the surface only",
                "Adding fertilizer to the soil",
                "Soaking seeds in hot water for hours",
                "Lightly nicking hard seed coats to allow water entry",
              ],
              answerIndex: 3,
            },
            {
              question: "Lettuce will fail to germinate above what temperature?",
              options: [
                "20°C",
                "25°C",
                "30°C",
                "40°C",
              ],
              answerIndex: 2,
            },
            {
              question: "A soil thermometer is valuable because it:",
              options: [
                "Eliminates guesswork about whether soil is warm enough for germination",
                "Predicts weather patterns",
                "Tests for soil-borne pathogens",
                "Measures moisture content",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Vegetative propagation: cuttings and division",
      objectives: [
        "Remember — name the cutting types: softwood, semi-ripe, and hardwood.",
        "Understand — explain why humidity and sanitation decide cutting success.",
        "Apply — prepare and stick a batch of cuttings with correct wounding and hormone use.",
        "Evaluate — judge which species are easier to root and why.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A cutting is a piece of plant that grows its own roots. Hardwood cuttings take longer but are more resilient. Softwood cuttings root fast but need high humidity. The node — where leaves attach — is where roots emerge. Always cut just below a node.",
        },
        {
          type: "paragraph",
          text: "The physiology behind cuttings is elegantly simple. Every plant cell has the potential to become any type of cell — this is called totipotency. When you sever a stem, the cells at the cut surface differentiate into root cells (rhizogenesis) in response to hormonal signals, primarily auxin. Auxin concentrates at the base of the cutting, especially at nodes where leaves attach. This is why rooting hormone (IBA — indolebutyric acid) works: it adds synthetic auxin to the cut surface, stimulating root initiation 30–50% faster and more reliably than the plant's own auxin alone.",
        },
        {
          type: "paragraph",
          text: "The medium matters as much as the cutting. The ideal rooting medium is moist but not wet, sterile, and well-aerated — because the cutting has no roots to absorb water and can drown in waterlogged conditions. Perlite, vermiculite, coarse sand, or a 50/50 peat-perlite mix all work. The key metric is 'moist but not dripping when squeezed.' A humidity dome or plastic bag maintains the 80–95% humidity that prevents the leafless stem from desiccating before roots form. Remove the dome for 10 minutes daily to prevent fungal growth.",
        },
        {
          type: "list",
          items: [
            "Hardwood cuttings: taken in winter, 15–30 cm, slow to root but hardy.",
            "Softwood cuttings: taken in spring, 10–15 cm, root in 2–4 weeks.",
            "Always cut just below a node — that is where roots form.",
            "Rooting hormone (IBA) increases success rate by 30–50%.",
            "Division works for clumping plants: dig, split, replant immediately.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=fkL-KHQvk8Y",
          caption: "Why cuttings fail — practical propagation tips for cuttings.",
          summary: "A practical look at why plant cuttings fail. It explains common mistakes and how to give cuttings a better chance to root.",
        },
        {
          type: "code",
          prompt: true,
          text: "cutting-protocol\n[preparation] cut 15cm below node · remove lower leaves\n[hormone]     dip 2cm in IBA powder (3000–8000 ppm)\n[medium]       50/50 peat-perlite · moist not dripping\n[environment]  humidity 80–95% · temp 22–25°C\n[vent]         remove dome 10 min/day to prevent fungal growth\n[rooting]      softwood 2–4 weeks · hardwood 6–12 weeks",
        },
        {
          type: "note",
          tone: "info",
          text: "The best time to take cuttings is early morning when the plant is fully turgid (hydrated). A dehydrated cutting has already lost the water it needs to initiate root growth.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Purdue HO-37-W - New Plants From Cuttings",
              url: "https://www.purdue.edu/hla/sites/yardandgarden/extpub/new-plants-from-cuttings-text-only/",
              note: "Stem, leaf and leaf-bud cutting methods with the node and humidity requirements that decide rooting success.",
            },
            {
              label: "WSU Extension - Propagating Shrubs, Vines, and Trees from Stem Cuttings",
              url: "https://pubs.extension.wsu.edu/product/propagating-deciduous-and-evergreen-shrubs-trees-vines-with-stem-cuttings/",
              note: "Softwood, semi-hardwood and hardwood stages - when to take each type and how to handle it.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Cuttings and division",
          passPercent: 60,
          questions: [
            {
              question: "Why are cuttings taken just below a node?",
              options: [
                "Nodes are closest to the soil surface",
                "Nodes concentrate auxin hormones that trigger root initiation",
                "Nodes contain the most chlorophyll",
                "Nodes are easiest to cut cleanly",
              ],
              answerIndex: 1,
            },
            {
              question: "What does rooting hormone (IBA) do to a cutting?",
              options: [
                "Prevents the cutting from wilting",
                "Kills bacteria on the stem",
                "Adds synthetic auxin to stimulate root formation 30–50% faster",
                "Changes the plant's genetic makeup",
              ],
              answerIndex: 2,
            },
            {
              question: "The ideal rooting medium should be:",
              options: [
                "Completely dry until roots appear",
                "Rich in fertilizer to feed the cutting",
                "Saturated with water at all times",
                "Moist but not dripping when squeezed, sterile, and well-aerated",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should you remove the humidity dome for 10 minutes daily?",
              options: [
                "To prevent fungal growth in the stagnant humid air",
                "To let sunlight reach the roots",
                "The dome must be cleaned daily",
                "To allow the cutting to dry out completely",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Grafting techniques and rootstock selection",
      objectives: [
        "Remember — list the common graft types: whip, cleft, and bud.",
        "Understand — explain why rootstock choice changes vigor, disease resistance, and yield.",
        "Apply — perform a whip-and-tongue or cleft graft with aligned cambium layers.",
        "Analyze — diagnose a failed graft: misalignment, drying out, or infection.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Grafting joins two plants into one functional unit. The rootstock provides roots and disease resistance. The scion provides the fruit, flower, or foliage you want. The cambium layers must align for the graft to take.",
        },
        {
          type: "paragraph",
          text: "Rootstock selection is the single most important decision in a fruit tree orchard. The rootstock determines tree size (dwarfing rootstocks produce small trees for easy harvest), disease resistance (some rootstocks resist Phytophthora, nematodes, or replant disease), soil adaptability (tolerance of clay, alkalinity, or waterlogging), and even fruit quality (rootstock affects nutrient uptake, sugar content, and storage life). A $3 rootstock that fails in your soil type wastes years of growth. Test rootstock compatibility with your soil before ordering.",
        },
        {
          type: "paragraph",
          text: "The three most common grafting techniques each suit a different situation. Whip-and-tongue is the strongest union for young rootstock under 1 cm diameter — it produces a seamless bond that heals quickly. Cleft grafting is used for top-working established trees: you split the existing trunk and insert scion wood into the cleft. Bud grafting (chip budding) uses a single bud inserted under the bark — it is the most efficient method for large-scale nursery production because each scion stick yields 8–12 buds instead of 2–3 scion segments.",
        },
        {
          type: "list",
          items: [
            "Whip and tongue: strongest graft for young rootstock under 1 cm diameter.",
            "Cleft graft: used for top-working established trees.",
            "Bud grafting: uses a single bud — efficient for large-scale nursery production.",
            "Rootstock choice determines tree size, disease resistance, and soil adaptability.",
            "Grafting is only possible within related plant families.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=4p_DKv9lM2A",
          caption: "Grafting fruit trees — the three best spring grafting techniques.",
          summary: "A guide to three grafting techniques for fruit trees in spring. It shows the cuts and wrapping used to join scion and rootstock.",
        },
        {
          type: "code",
          prompt: true,
          text: "rootstock-comparison --apple\n[M.9]   dwarf (2.5m) · precocious · Phytophthora sensitive\n[M.26]  semi-dwarf (3.5m) · good clay tolerance\n[M.106] vigorous (5m+) · tolerates wet soil · large trees\n[MM.106]standard (6m+) · replant disease tolerant\n[warn]  M.9 fails in heavy clay — test soil first\n[info]  M.26 best all-round for smallholder orchards",
        },
        {
          type: "note",
          tone: "info",
          text: "Grafting is not possible across unrelated plant families. Tomatoes can be grafted to other Solanaceae. Apple to pear works. Apple to citrus does not. Compatibility follows taxonomic family lines.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Mississippi State Extension - Basic Grafting Techniques",
              url: "https://extension.msstate.edu/publications/basic-grafting-techniques",
              note: "The cambium-to-cambium join: tools, cuts and aftercare for plants that cannot be copied by cuttings.",
            },
            {
              label: "Oklahoma State Extension - Propagating Fruit Trees by Budding",
              url: "https://extension.okstate.edu/fact-sheets/propagating-fruit-trees-by-budding",
              note: "Step-by-step bud grafting - preparing stock, inserting the bud chip and wrapping the graft.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Grafting",
          passPercent: 60,
          questions: [
            {
              question: "Why is rootstock selection the most important decision in an orchard?",
              options: [
                "It determines the colour of the fruit",
                "It controls tree size, disease resistance, soil adaptability, and fruit quality",
                "Rootstocks are the most expensive component",
                "Only rootstock affects harvest timing",
              ],
              answerIndex: 1,
            },
            {
              question: "Bud grafting is most efficient for large-scale production because:",
              options: [
                "It works on any plant family",
                "It requires no special tools",
                "Each scion stick yields 8–12 buds instead of 2–3 scion segments",
                "It produces larger trees",
              ],
              answerIndex: 2,
            },
            {
              question: "Which rootstock would be best for a smallholder orchard with average soil?",
              options: [
                "M.106 (vigorous, tolerates wet soil)",
                "MM.106 (standard, replant disease tolerant)",
                "M.9 (dwarf, Phytophthora sensitive)",
                "M.26 (semi-dwarf, good clay tolerance)",
              ],
              answerIndex: 3,
            },
            {
              question: "The cambium layers must align during grafting because:",
              options: [
                "They are the vascular tissue that connects rootstock and scion for water and nutrient transport",
                "They produce the bark colour",
                "They prevent the graft from drying out",
                "They contain the tree's genetic material",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Nursery setup and growing media",
      objectives: [
        "Remember — list the core nursery infrastructure: propagation bench, mist, and media.",
        "Understand — explain what makes a propagation medium: aeration, drainage, and sterility.",
        "Apply — mix and fill a propagation medium for a given crop.",
        "Create — plan a small nursery layout with capacity and workflow in mind.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A nursery is a production system: input (seeds, cuttings), process (germination, rooting, hardening), and output (sellable plants). Even a small nursery needs clean water, shade structure, and pest management. Start small, perfect the process, then scale.",
        },
        {
          type: "paragraph",
          text: "Growing media science is simpler than it appears. Every growing medium balances three properties: water retention (holding moisture for roots), aeration (air spaces for root respiration), and drainage (preventing waterlogging). Peat retains water but compacts over time. Perlite adds aeration but holds no nutrients. Vermiculite retains both water and nutrients but can compress. The standard 1:1:1 peat-perlite-vermiculite mix achieves a balanced profile. For propagation specifically, increase perlite to 50% — cuttings need more air at the rooting zone than established plants.",
        },
        {
          type: "paragraph",
          text: "The nursery layout follows the plant's journey. The propagation zone (highest humidity, mist systems, propagation benches) is where cuttings and seeds start. The growing zone (shade structure, drip irrigation, pot spacing) is where rooted plants develop. The hardening zone (less shade, reduced irrigation, outdoor exposure) is where plants prepare for field conditions. The dispatch zone (grading, labelling, loading) is where saleable plants leave. This flow — propagation → growing → hardening → dispatch — minimises plant movement and labour while maximising survival.",
        },
        {
          type: "list",
          items: [
            "Shade structure: 50–70% shade cloth protects young plants from scorch.",
            "Growing media: mix peat, perlite, and vermiculite in equal parts for general use.",
            "Trays and pots: 84-cell trays for seedlings, 1 L pots for transplants.",
            "Irrigation: mist system for propagation area, drip for established plants.",
            "Layout follows the plant journey: propagation → growing → hardening → dispatch.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "nursery-setup-budget\n[shade]  50% shade cloth — 50 m²     $150\n[media]  peat + perlite + vermiculite  $80\n[trays]  84-cell trays × 50            $120\n[irrig]  mist nozzles + timer           $90\n[total]  starter kit                   $440\n\nlayout-flow\n[propagation] mist benches · 80–95% humidity · 22–25°C\n[growing]     shade house · drip irrigation · pot spacing\n[hardening]   reduced shade · outdoor exposure · 7–14 days\n[dispatch]    grading · labelling · loading bay",
        },
        {
          type: "note",
          tone: "warn",
          text: "The biggest nursery killer is not pests or weather — it is inconsistent watering. A mist system on a timer is not optional for propagation; it is the single most important investment after shade cloth.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Iysgk9jh-mU",
          caption: "Preparing growing media for a plant nursery — step by step.",
          summary: "A OneMillionTrees nursery tutorial on preparing growing media. It shows how to mix the materials used to raise healthy seedlings.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension - Potting Media and Plant Propagation",
              url: "https://extension.psu.edu/potting-media-and-plant-propagation/",
              note: "Why soilless mixes beat field soil for propagation - drainage, disease avoidance and seedling support.",
            },
            {
              label: "University of Maryland Extension - Growing Media (Potting Soil) for Containers",
              url: "https://extension.umd.edu/resource/growing-media-potting-soil-containers",
              note: "Mix options and the physical properties that make a propagation or container media work.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Nursery management",
          passPercent: 60,
          questions: [
            {
              question: "For propagation media specifically, why should perlite be increased to 50%?",
              options: [
                "It makes the media cheaper",
                "Cuttings need more air at the rooting zone than established plants",
                "Perlite retains more water than peat",
                "Higher perlite attracts beneficial microbes",
              ],
              answerIndex: 1,
            },
            {
              question: "The nursery layout flow should follow which sequence?",
              options: [
                "Any order — layout does not matter",
                "Dispatch → hardening → growing → propagation",
                "Propagation → growing → hardening → dispatch",
                "Growing → propagation → dispatch → hardening",
              ],
              answerIndex: 2,
            },
            {
              question: "The single biggest killer of nursery plants is:",
              options: [
                "Too much shade",
                "Low temperatures",
                "Insect pests",
                "Inconsistent watering",
              ],
              answerIndex: 3,
            },
            {
              question: "What three properties does every growing medium balance?",
              options: [
                "Water retention, aeration, and drainage",
                "Weight, cost, and availability",
                "Acidity, alkalinity, and neutrality",
                "Colour, scent, and texture",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Hardening off and transplanting",
      objectives: [
        "Remember — define hardening off and its purpose.",
        "Understand — explain why an abrupt change of environment shocks young plants.",
        "Apply — run a gradual hardening-off schedule before field planting.",
        "Evaluate — judge whether a plant is ready to transplant based on its history and condition.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Hardening off is the gradual transition from protected nursery conditions to field or garden conditions. Move plants outdoors for increasing periods over 7–14 days. Skip this step and you lose plants to transplant shock, wind damage, or sunburn.",
        },
        {
          type: "paragraph",
          text: "The science behind hardening off is simple. Nursery-grown plants develop thin cuticles (the waxy outer layer of leaves), weak cell walls from low wind exposure, and shallow root systems from consistent moisture. When suddenly moved outdoors, UV radiation burns thin cuticles, wind physically tears weak stems, and outdoor drying cycles exceed root capacity. Hardening off triggers the plant to produce thicker cuticles, strengthen cell walls through wind-induced stress, and extend roots into drier soil. Each day outdoors builds resilience — but too much too fast causes permanent damage.",
        },
        {
          type: "paragraph",
          text: "Transplanting technique determines survival. The 'golden rules' are: transplant on a cloudy day or in the evening so the plant has 12+ hours of recovery before facing midday sun. Water the nursery pot thoroughly an hour before transplanting — a hydrated root ball holds together and reduces transplant shock. Dig the hole 2× the pot width, not depth — roots grow outward, not downward. Handle the plant by the root ball, not the stem. And water immediately after planting to settle soil around roots and eliminate air pockets.",
        },
        {
          type: "list",
          items: [
            "Day 1–3: 2 hours outdoors in full shade, return to shelter.",
            "Day 4–7: 4–6 hours with morning sun, shade in afternoon.",
            "Day 8–10: Full day outdoors, shelter only at night.",
            "Day 11–14: Leave outdoors overnight (if no frost risk).",
            "Transplant on a cloudy day or in the evening to reduce stress.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mPwcjJ33BjY",
          caption: "Hardening off seedlings — the traditional way and the easier lazy way.",
          summary: "A video on hardening off seedlings before transplanting. It shows the traditional gradual method and a simpler lazy method.",
        },
        {
          type: "code",
          prompt: true,
          text: "hardening-schedule\n[day 1–3]   2 hrs outdoors · full shade · return to shelter\n[day 4–7]   4–6 hrs · morning sun · afternoon shade\n[day 8–10]  full day outdoors · shelter at night\n[day 11–14] overnight outdoors · no frost risk\n\ntransplant-protocol\n[pre]       water nursery pot 1 hour before · hydrate root ball\n[hole]      2× pot width · not depth\n[handle]    by root ball · never by stem\n[post]      water immediately · settle soil · eliminate air pockets",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never transplant root-bound plants without loosening the root ball. Circling roots will continue to grow in a circle, strangling the plant. Gently tease apart the outer roots before planting.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU Extension - Hardening Off Vegetable Transplants Is Easy",
              url: "https://www.canr.msu.edu/news/hardening-off-vegetable-transplants-is-easy",
              note: "Start 7-10 days before the frost-free date: the exposure ladder from shade to full sun.",
            },
            {
              label: "Nebraska Extension in Lancaster County - Hardening Off Transplants",
              url: "https://lancaster.unl.edu/hardening-transplants/",
              note: "Why cell walls thicken and how gradual exposure turns soft seedlings into field-ready plants.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Hardening off",
          passPercent: 60,
          questions: [
            {
              question: "Hardening off works by triggering the plant to:",
              options: [
                "Grow faster in protected conditions",
                "Produce thicker cuticles, strengthen cell walls through wind stress, and extend roots",
                "Produce more flowers immediately",
                "Shed all leaves and regrow new ones",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is the transplant hole 2× the pot width rather than depth?",
              options: [
                "Depth does not affect plant growth",
                "Deeper holes retain more water",
                "Roots grow outward more than downward, so width matters more",
                "It is easier to dig wide holes",
              ],
              answerIndex: 2,
            },
            {
              question: "Watering the nursery pot an hour before transplanting helps because:",
              options: [
                "It kills soil pathogens",
                "It is only a tradition with no scientific basis",
                "It uses less water than post-transplant irrigation",
                "A hydrated root ball holds together and reduces transplant shock",
              ],
              answerIndex: 3,
            },
            {
              question: "Circling roots in a root-bound plant must be loosened because:",
              options: [
                "They will continue circling and eventually strangle the plant",
                "They attract harmful insects",
                "They prevent the plant from flowering",
                "They look unprofessional",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
