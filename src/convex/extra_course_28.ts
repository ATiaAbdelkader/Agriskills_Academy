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

/**
 * Course 28: Sustainable Pest Management
 * Based on SAGE teaching modules and OpenSourceAgriculture resources
 */

export const extraCourse28: ExtraCourse = {
  title: "Sustainable Pest Management",
  description:
    "Master integrated pest management using biological controls, cultural practices, and targeted treatments to minimize environmental impact.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 35,
  order: 28,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Senior Agronomist",
  modules: [
    {
      title: "Pest Identification & Monitoring",
      objectives: [
        "Remember — distinguish pest groups and the damage each one causes.",
        "Understand — explain why correct identification comes before any control.",
        "Apply — set up traps and scouting for the main pests of a crop.",
        "Analyze — interpret counts against thresholds and decide whether to act.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agricultural pests fall into five functional categories based on how they damage crops: (1) Chewing insects — caterpillars, beetles, and grasshoppers that consume leaf tissue, leaving holes, skeletonized leaves, or defoliated branches; (2) Sucking insects — aphids, whiteflies, thrips, and leafhoppers that pierce plant cells and extract sap, causing yellowing, curling, and stunted growth; (3) Soil pests — root maggots, wireworms, cutworms, and nematodes that attack roots and seeds below ground, often invisible until crop failure appears above; (4) Stored product pests — grain weevils, flour moths, and bean weevils that infest harvested crops in storage; (5) Vertebrate pests — birds, rodents, and deer that cause physical crop damage and can transmit diseases.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=aGu-v_eAuhw",
          caption: "Insect pest identification for integrated pest management.",
          summary: "An introduction to insect pest identification for integrated pest management. It shows how to tell common pests apart.",
        },
        {
          type: "paragraph",
          text: "Scouting is the foundation of effective pest management. Walk your fields in a systematic pattern — W-shaped, X-shaped, or zigzag — to avoid bias. At each stop (15-20 stops per field), examine 5-10 plants thoroughly, checking both upper and lower leaf surfaces, stems, and soil around the base. Use sweep nets (25 sweeps per stop) for flying insects in row crops, yellow sticky traps for whiteflies and aphids (1 per 100 m² for monitoring), and pheromone traps for specific moth pests. Scout 2-3 times per week during the growing season and record everything — pest species, counts, plant stage, weather, and location.",
        },
        {
          type: "paragraph",
          text: "Economic thresholds (ET) are the pest density at which control action must be taken to prevent economic loss exceeding the cost of treatment. They are calculated from crop value, treatment cost, pest damage rate, and natural enemy activity. For example, if aphid control costs $15/ha and the crop value is $500/ha, the ET might be 250 aphids per plant. Acting below this threshold wastes money, kills beneficial insects, and can cause secondary pest outbreaks. The action threshold is sometimes slightly higher, accounting for natural enemy populations that are already providing control.",
        },
        {
          type: "note",
          tone: "info",
          text: "Invest in a hand lens (10-20× magnification) — many critical pests are tiny. Thrips are 1-2 mm, spider mites are 0.5 mm, and beneficial parasitoid wasp eggs inside aphids are invisible without magnification. Identifying whether an aphid is 'mummified' (parasitized) changes your entire management decision.",
        },
        {
          type: "code",
          text: "Scouting Record Template:\n─────────────────────────────────────────────\nDate: ___  Field: ___  Crop stage: ___\nStop 1: Pest species/count  Beneficials  Damage %\nStop 2: Pest species/count  Beneficials  Damage %\n...\nStop 20: Pest species/count  Beneficials  Damage %\n─────────────────────────────────────────────\nAverage pest count: ___/plant\nEconomic threshold: ___/plant\nNatural enemy ratio: ___ (aim for 1:20 predator:prey)\nAction needed? Yes / No\n\nCommon Economic Thresholds (per plant/leaf):\nPest              ET               Crop\n──────────────────────────────────────────\nAphids            250              Brassicas\nWhitefly           10 adults       Cucumber\nColorado beetle    1 adults/plant   Potato\nCorn earworm      5% ear infested  Corn\nSpider mites      2-3 per leaf     Fruit trees",
        },
        {
          type: "list",
          items: [
            "Scout 2-3 times weekly using systematic W or zigzag patterns — 15-20 stops per field.",
            "Check both upper and lower leaf surfaces, stems, and soil at each stop.",
            "Economic threshold is the pest density where control cost is justified by prevented loss.",
            "Acting below the threshold wastes money, kills beneficials, and can trigger secondary outbreaks.",
            "Use 10-20× hand lens for identifying tiny pests like thrips and parasitized aphids.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UC IPM - University of California Statewide IPM Program",
            url: "https://ipm.ucanr.edu/",
            note: "Photo keys, life cycles and monitoring guides for identifying pests before they build up.",
          },
          {
            label: "Crop Protection Network - Crop Scouting Basics",
            url: "https://cropprotectionnetwork.org/web-books/crop-scouting-basics-for-corn-and-soybean",
            note: "The scouting web book: when to walk fields, how to sample and how to record counts.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Pest Identification",
          passPercent: 60,
          questions: [
            {
              question: "If your economic threshold for aphids is 250 per plant and you count 180, what should you do?",
              options: [
                "Take no action — natural enemies may handle it and treatment cost exceeds prevented loss",
                "Remove all plants in the field",
                "Double the pesticide dose next application",
                "Spray immediately — any aphids are harmful",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is a hand lens essential for pest scouting?",
              options: [
                "It makes counting faster",
                "Many critical pests are tiny (thrips 1-2mm, mites 0.5mm) and parasitized aphids are invisible without magnification",
                "It identifies disease pathogens",
                "It measures plant height",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the difference between an economic threshold and an action threshold?",
              options: [
                "Action thresholds are set by government, economic thresholds by farmers",
                "They are the same thing",
                "The action threshold is slightly higher, accounting for natural enemy populations already providing control",
                "The economic threshold is always higher",
              ],
              answerIndex: 2,
            },
            {
              question: "What pest category includes root maggots, wireworms, and nematodes?",
              options: [
                "Stored product pests",
                "Chewing insects",
                "Sucking insects",
                "Soil pests",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Biological Control Methods",
      objectives: [
        "Remember — name the main natural enemy groups.",
        "Understand — explain how predators, parasitoids, and pathogens regulate pests.",
        "Apply — release and conserve natural enemies effectively.",
        "Evaluate — compare biocontrol with chemical control on cost and reliability.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Biological control uses living organisms to suppress pest populations below economically damaging levels. There are three strategic approaches: (1) Classical biological control — permanently introducing natural enemies from a pest's native range to establish self-sustaining populations (e.g., Vedalia beetle controlling cottony cushion scale in California citrus, saving the industry in the 1880s); (2) Augmentative — periodically releasing mass-reared natural enemies, either inoculatively (small releases that build up) or inundatively (large releases for immediate knockdown); (3) Conservation — the most cost-effective approach, modifying the habitat to enhance survival and effectiveness of naturally occurring beneficials.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=qb-MMNh4DpI",
          caption: "Biological pest control \u2014 predators, parasitoids, and pathogens.",
          summary: "A complete guide to biological pest control. It explains how predators, parasitoids, and pathogens help manage garden pests.",
        },
        {
          type: "paragraph",
          text: "Predators consume multiple prey during their lifetime. Ladybug larvae are voracious — a single larva consumes 400+ aphids during its 2-3 week development, and an adult ladybug eats 50-60 aphids per day. Lacewing larvae ('aphid lions') attack aphids, thrips, mealybugs, and small caterpillars, consuming 200+ prey per larva. Ground beetles patrol soil surfaces at night, eating slugs, cutworms, and root maggots — a single ground beetle eats its body weight in prey nightly. Hoverfly larvae are effective aphid predators in greenhouse and field crops.",
        },
        {
          type: "paragraph",
          text: "Parasitoids are wasps and flies that lay eggs inside or on pest insects. The larva feeds on the living host, eventually killing it. Parasitoid wasps are tiny (1-5 mm) and do not sting humans. Trichogramma wasps parasitize moth eggs — releasing 50,000-100,000 per hectare can reduce corn borer damage by 70-80%. Braconid wasps parasitize caterpillars, and Encarsia formosa is the standard whitefly biocontrol in greenhouses. The key is timing — parasitoids must be present when the pest is at the right life stage.",
        },
        {
          type: "note",
          tone: "info",
          text: "Microbial biocontrol agents are powerful but often overlooked: Bacillus thuringiensis (Bt) produces crystal proteins that destroy caterpillar gut lining within 24-48 hours; Beauveria bassiana fungus infects whiteflies, aphids, and beetles through contact; Trichoderma harzianum colonizes soil and parasitizes Fusarium and Pythium pathogens. These are specific, safe for humans, and self-replicating in the environment.",
        },
        {
          type: "code",
          text: "Biological Control Agent Guide:\n──────────────────────────────────────────────────────\nAgent            Target Pest     Release Rate    Key Factor\n──────────────────────────────────────────────────────\nLadybug          Aphids          1,500/adult     Release at dusk\nLacewing         Aphids, thrips  1,000 larvae/m²  Moisture critical\nTrichogramma     Corn borer      50K-100K/ha    Timing = egg stage\nEncarsia         Whitefly        2-5/plant       Greenhouse only\nPredatory mite  Spider mites    2-5/m²          2-3 weeks to establish\nBt (kurstaki)    Caterpillars    0.5-1 kg/ha     Apply to foliage\nBeauveria        Whitefly/beetle 1-2 L/ha        Humidity >80%\nTrichoderma      Soil pathogens  2 kg/ha         Mix into top 10cm\n──────────────────────────────────────────────────────\n\nConservation Biocontrol — Habitat Features:\n• Flowering borders: alyssum, buckwheat, phacelia (nectar for parasitoids)\n• Beetle banks: tussock grasses for overwintering ground beetles\n• Hedgerows: shelter and alternative prey for predatory insects\n• Reduced tillage: preserves ground beetle and spider populations",
        },
        {
          type: "list",
          items: [
            "A single ladybug larva consumes 400+ aphids; adults eat 50-60 per day.",
            "Bt (Bacillus thuringiensis) specifically targets caterpillars — crystal proteins destroy gut lining in 24-48 hours.",
            "Trichogramma wasps parasitize moth eggs — 50K-100K/ha reduces corn borer damage by 70-80%.",
            "Plant flowering borders (alyssum, buckwheat, phacelia) to sustain beneficial insect populations.",
            "Don't aim for zero pests — beneficials need 1 prey per 20 predator ratio to maintain populations.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UC IPM - Biological Control and Natural Enemies of Invertebrates",
            url: "https://ipm.ucanr.edu/home-and-landscape/biological-control-and-natural-enemies-of-invertebrates/",
            note: "Predators, parasitoids and pathogens - and how to conserve the ones already in your field.",
          },
          {
            label: "Xerces Society - Conservation Biological Control",
            url: "https://www.xerces.org/pesticides/ecological-pest-management/conservation-biological-control",
            note: "Designing habitat so beneficial insects do the pest suppression work for you.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Biological Control",
          passPercent: 60,
          questions: [
            {
              question: "Why is conservation biological control considered the most cost-effective approach?",
              options: [
                "It enhances naturally occurring beneficials through habitat management, requiring no repeated purchases",
                "It eliminates the need for any other control",
                "It only works in greenhouses",
                "It requires the most expensive equipment",
              ],
              answerIndex: 0,
            },
            {
              question: "How do Trichogramma wasps control corn borer?",
              options: [
                "They eat the caterpillars directly",
                "They lay eggs inside moth eggs, killing the pest before it hatches",
                "They repel moths with chemical signals",
                "They eat the corn plant's roots",
              ],
              answerIndex: 1,
            },
            {
              question: "What ratio of predators to prey is needed to maintain beneficial insect populations?",
              options: [
                "1:1",
                "1:5",
                "1:20",
                "1:100",
              ],
              answerIndex: 2,
            },
            {
              question: "What does Beauveria bassiana do to target pests?",
              options: [
                "It sterilizes adult insects",
                "It poisons their food source",
                "It repels them with a strong odor",
                "It is a fungus that infects whiteflies, aphids, and beetles through contact",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Cultural Control Practices",
      objectives: [
        "Remember — list cultural controls: rotation, sanitation, timing, and resistant varieties.",
        "Understand — explain how each practice disrupts the pest life cycle.",
        "Apply — build a rotation and hygiene plan that prevents pest build-up.",
        "Create — design a cultural-control strategy for a persistent pest.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Crop rotation is the most powerful cultural control because it breaks pest life cycles at their most vulnerable point — the waiting period between host crops. Corn rootworm larvae hatch in spring expecting corn roots; if the field now grows soybeans, they starve within days. Potato cyst nematode populations decline 80-90% with a 3-4 year rotation away from potatoes. The critical rule: rotate by plant family, not just crop name. Tomatoes, peppers, potatoes, and eggplant are all Solanaceae — rotating between them provides zero pest break.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=XsW6_K90VkM",
          caption: "Cultural pest control — crop rotation, sanitation and other simple techniques.",
          summary: "A video on simple cultural pest control techniques. It covers crop rotation, sanitation, and other practices that reduce pests.",
        },
        {
          type: "paragraph",
          text: "Resistant varieties are the single most effective and lowest-cost pest management tool. Breeding programs have developed varieties with physical resistance (thick cuticles, hairy leaves that deter aphids), biochemical resistance (toxic compounds like tomatine in wild tomatoes), and tolerance (plants that sustain pest feeding without yield loss). When using resistant varieties, monitor for biotypes — pest populations that evolve to overcome resistance. Rotate resistance genes across seasons to prevent adaptation.",
        },
        {
          type: "paragraph",
          text: "Sanitation eliminates pest overwintering sites. Destroy crop residues immediately after harvest — many pests pupate in dead stems and leaves. Remove volunteer plants that bridge pest populations between seasons. Clean equipment between fields to prevent nematode and pathogen spread. Black plastic mulch warms soil 5-10°F and physically blocks soil-borne pest emergence. Timing is another cultural tool: planting corn after May 15 in northern regions avoids first-generation corn borer egg-laying entirely.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Trap crops require careful management — they concentrate pests, not eliminate them. Mustard trap crops for flea beetles must be destroyed (mowed or tilled) when heavily infested, or they become breeding sites that produce more pests than they prevented. Always position trap crops on the windward side of the main crop so flying pests encounter them first.",
        },
        {
          type: "code",
          text: "Cultural Control Methods Compared:\n──────────────────────────────────────────────────────────────\nMethod          Target Pests       Cost    Effectiveness  Timing\n──────────────────────────────────────────────────────────────\nRotation        Soil-borne         $0      High           Annual plan\nResistant var.  Species-specific   $0      Highest        Seed selection\nSanitation      Overwintering      Low     Medium         Post-harvest\nRow covers      Flying insects     Medium  High           Planting date\nTrap crops      Flea/beetle/aphid  Low     Medium         Before main crop\nTiming          Seasonal pests     $0      High           Planting date\nIntercropping   Multiple           Low     Medium-High    Season-long\n──────────────────────────────────────────────────────────────\n\nRotation by Plant Family (4-year minimum):\nYear 1: Solanaceae (tomato, pepper, potato)\nYear 2: Fabaceae (beans, peas, clover)\nYear 3: Poaceae (corn, wheat, grasses)\nYear 4: Brassicaceae (cabbage, broccoli, radish)",
        },
        {
          type: "list",
          items: [
            "Crop rotation breaks pest cycles — rotate by plant family, not just crop name.",
            "Resistant varieties are the single most effective and lowest-cost pest management tool.",
            "Row covers exclude flying insects without chemicals — 17-25 g/m² spunbond polyester.",
            "Trap crops concentrate pests but must be destroyed when infested, or they become breeding sites.",
            "Sanitation eliminates overwintering sites — destroy residues immediately after harvest.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UW-Madison Vegetable Entomology - Cultural Control",
            url: "https://vegento.russell.wisc.edu/ipm/cultural-control/",
            note: "Rotation, planting dates, tillage timing and sanitation as first-line pest tools.",
          },
          {
            label: "eOrganic - Cultural Practices for Managing Insect Pests",
            url: "https://eorganic.org/pages/18909/cultural-practices-for-managing-insect-pests",
            note: "Organic cultural toolbox: trap crops, host resistance and habitat manipulation.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Cultural Control",
          passPercent: 60,
          questions: [
            {
              question: "Why is rotating between tomatoes, peppers, and potatoes ineffective for pest management?",
              options: [
                "They are all Solanaceae — rotating between them provides zero pest cycle break",
                "They require different soil types",
                "They are too similar in growth habit",
                "They have different pest pressures",
              ],
              answerIndex: 0,
            },
            {
              question: "Why must trap crops be destroyed when heavily infested?",
              options: [
                "To save water",
                "They become breeding sites that produce more pests than they prevented",
                "To prevent them from competing with the main crop",
                "They attract too many beneficial insects",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the most effective and lowest-cost cultural pest control method?",
              options: [
                "Hand-picking pests",
                "Using row covers",
                "Planting resistant varieties",
                "Applying organic pesticides",
              ],
              answerIndex: 2,
            },
            {
              question: "How does planting corn after May 15 in northern regions help with pest control?",
              options: [
                "It attracts more beneficial insects",
                "It produces larger ears of corn",
                "The soil is warmer",
                "It avoids first-generation corn borer egg-laying entirely",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Botanical & Organic Pesticides",
      objectives: [
        "Remember — name common botanical pesticides and their targets.",
        "Understand — explain their selectivity, persistence, and risks.",
        "Apply — use a botanical product correctly with proper timing and coverage.",
        "Evaluate — judge when botanicals are appropriate rather than ineffective.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Botanical pesticides are derived from plants and typically break down rapidly in the environment (hours to days), reducing residual impact on beneficials. Pyrethrin — extracted from Chrysanthemum cinerariaefolium flowers — is the most widely used botanical. It works by disrupting sodium channels in insect nerve cells, causing rapid knockdown (paralysis within minutes). However, it is non-selective, degrades in 2-4 hours of UV exposure, and must be applied in the evening when beneficials are less active. Natural pyrethrin is distinguished from synthetic pyrethroids (permethrin, cypermethrin) which are 10-1,000× more persistent.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=EfkxQPnqabM",
          caption: "Botanical pesticides \u2014 plant-based options for organic farming.",
          summary: "A look at botanical pesticides and plant-based pest control options. It explains what they are made from and how they are used in organic farming.",
        },
        {
          type: "paragraph",
          text: "Neem oil (azadirachtin) is a multi-mode pesticide that disrupts insect feeding, growth, and reproduction. It acts as an antifeedant (insects stop eating within hours), an insect growth regulator (prevents molting), and a repellent. Unlike pyrethrin, neem is selective — it primarily affects chewing and sucking insects while having minimal impact on bees, ladybugs, and parasitoid wasps when applied correctly. Apply at 0.5-1% solution, targeting the undersides of leaves. Capsaicin (hot pepper extract) deters mammals and some insects through pain receptor activation but has no effect on most insect pests — it is primarily useful against deer, rabbits, and rodents.",
        },
        {
          type: "paragraph",
          text: "Mineral-derived organic pesticides offer different modes of action: Diatomaceous earth (DE) is fossilized diatom shells that physically damage insect exoskeletons with microscopic sharp edges, causing fatal dehydration within 24-48 hours. Effective against crawling insects only (not flying). Kaolin clay (Surround WP) forms a white particle film on leaves that irritates and confuses insects, reducing egg-laying and feeding by 50-80%. Sulfur is a contact fungicide and miticide that has been used for 2,000+ years. Copper (Bordeaux mixture) is a broad-spectrum fungicide/bactericide — but overuse accumulates copper in soil to toxic levels for earthworms and soil microbes.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Even organic pesticides require responsible use. OMRI-listed does not mean 'harmless' — pyrethrin is highly toxic to fish, copper destroys soil biology at high rates, and diatomaceous earth kills indiscriminately including beneficial ground beetles and spiders. Always: target specific pests, apply when beneficials are least active (evening for pyrethrin), follow label rates exactly, and rotate chemical classes to prevent resistance.",
        },
        {
          type: "code",
          text: "Organic Pesticide Comparison:\n──────────────────────────────────────────────────────────────────────\nProduct         Target           Mode of Action    Persistence  Bee Safety\n──────────────────────────────────────────────────────────────────────\nPyrethrin       All insects      Nerve disruptor   2-4 hours    LOW (apply PM)\nNeem (azadir.)  Chewers/suckers Growth regulator  7-14 days    HIGH\nCapsaicin       Mammals/rodents Pain receptor     1-3 days     HIGH\nDiatomaceous E. Crawling insects Physical damage   Indefinite*  MEDIUM\nKaolin clay     Multiple         Physical barrier  Until wash   HIGH\nSulfur          Mites/fungi      Contact toxin     7-14 days    MEDIUM\nCopper          Fungi/bacteria   Multi-site        14-21 days   HIGH\n──────────────────────────────────────────────────────────────────────\n*DE remains effective as long as it stays dry and undisturbed\n\nApplication Rules:\n1. Identify the pest FIRST — broad-spectrum wastes money and kills beneficials\n2. Time applications for evening/early morning when pollinators are inactive\n3. Follow label rates exactly — more is NOT better\n4. Rotate chemical classes between applications\n5. Keep records of what worked and what didn't",
        },
        {
          type: "list",
          items: [
            "Pyrethrin degrades in 2-4 hours of UV — apply in the evening to minimize beneficial insect impact.",
            "Neem oil is selective: disrupts feeding/growth in pest insects while having minimal effect on bees and ladybugs.",
            "Diatomaceous earth kills by physical damage (microscopic sharp edges) — effective only on crawling insects.",
            "OMRI-listed does not mean harmless — copper accumulates in soil, pyrethrin is toxic to fish.",
            "Always rotate chemical classes between applications to prevent pest resistance.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Texas A&M Landscape IPM - Botanical Insecticides",
            url: "https://landscapeipm.tamu.edu/types-of-pest-control/chemical-control/organic/botanical/",
            note: "Pyrethrins, neem/azadirachtin and other plant-derived products - what each actually does.",
          },
          {
            label: "UF/IFAS IN197 - Natural Products for Managing Landscape and Garden Pests",
            url: "https://ask.ifas.ufl.edu/publication/IN197",
            note: "Modes of action, residual life and realistic expectations for natural pest products.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic Pesticides",
          passPercent: 60,
          questions: [
            {
              question: "Why should pyrethrin be applied in the evening rather than midday?",
              options: [
                "UV light degrades it in 2-4 hours and evening application minimizes harm to pollinators",
                "Insects are only active at night",
                "The temperature is lower",
                "It works better in the dark",
              ],
              answerIndex: 0,
            },
            {
              question: "What makes neem oil more selective than pyrethrin?",
              options: [
                "It only affects insects larger than 5mm",
                "It primarily disrupts feeding and growth in pest insects while having minimal effect on bees and ladybugs",
                "It is absorbed by the soil and never reaches insects",
                "It only works on caterpillars",
              ],
              answerIndex: 1,
            },
            {
              question: "How does diatomaceous earth kill insects?",
              options: [
                "It repels insects with a strong chemical smell",
                "It poisons them when eaten",
                "Microscopic sharp edges physically damage exoskeletons, causing fatal dehydration",
                "It attracts beneficial insects that eat the pests",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the danger of overusing copper-based fungicides?",
              options: [
                "It promotes fungal resistance",
                "It has no negative effects",
                "It stains crops white",
                "Copper accumulates in soil to levels toxic for earthworms and soil microbes",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Pest Resistance Management",
      objectives: [
        "Remember — explain how pest resistance to pesticides evolves.",
        "Understand — explain why rotating modes of action slows resistance.",
        "Apply — build a spray program that alternates modes of action.",
        "Create — design a resistance-management plan with refuges and thresholds.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Pesticide resistance evolves through natural selection in every pest population. Within any insect species, a small fraction (typically 1 in 10⁶ to 1 in 10⁸ individuals) carry resistance genes through random mutation. When a pesticide is applied, it kills all susceptible individuals, but resistant survivors reproduce. Over 5-50 generations (which can be as few as 2-5 years for multi-brood species like aphids), resistant genes become dominant in the population. The Colorado potato beetle has developed resistance to over 50 different insecticides since the 1950s — making it one of the most resistant insects on Earth.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xrX5MmS2vuo",
          caption: "Insecticide resistance management \u2014 preventing pest resistance.",
          summary: "IRAC explains insecticide resistance management. It covers how pests develop resistance and how to prevent it.",
        },
        {
          type: "paragraph",
          text: "Four strategies delay resistance: (1) Rotate chemical classes — never apply the same mode of action twice in succession. IRAC (Insecticide Resistance Action Committee) groups pesticides by mode of action; rotate between groups, not just brand names. (2) Use economic thresholds — reducing unnecessary applications removes selection pressure. (3) Apply full recommended rates — sub-lethal doses kill the most susceptible individuals while allowing partially-resistant ones to survive and reproduce, accelerating resistance. (4) Establish refuges — untreated areas (typically 20-50% of the field) where susceptible pests survive and mate with resistant individuals from treated areas, diluting resistance genes.",
        },
        {
          type: "paragraph",
          text: "In Bt crop systems (corn, cotton, soybean engineered with Bacillus thuringiensis genes), refuges are critical. Without them, pests evolve resistance to Bt toxins within 5-10 years. With structured refuges (20% non-Bt corn planted adjacent to Bt corn), resistance can be delayed for 15-25+ years. Pyramiding multiple Bt genes (e.g., Cry1Ab + Cry3Bb1 in stacked corn) adds further delay because a pest must simultaneously carry resistance to both toxins — the probability is multiplicative, not additive. Even with these strategies, monitoring for reduced efficacy is essential.",
        },
        {
          type: "note",
          tone: "info",
          text: "Resistance management is a collective responsibility. If one farmer in a region ignores resistance protocols, resistant pests disperse to neighboring farms, undermining everyone's management. Many countries now mandate refuge requirements for Bt crop planting — in the US, the EPA requires 20% structured refuge for corn rootworm Bt hybrids.",
        },
        {
          type: "code",
          text: "IRAC Mode of Action Groups (examples):\n──────────────────────────────────────────────────────\nGroup   Mode of Action           Example Product\n──────────────────────────────────────────────────────\n1       Nicotinoid receptor      Imidacloprid, Thiamethoxam\n3       Sodium channel           Permethrin, Bifenthrin\n4       Nicotinic ACh receptor   Spinosad, Spinetoram\n5       Chloride channel         Flupyradifurone\n6       GABA chloride            Fipronil\n11      Mitochondrial complex    Abamectin, Emamectin\n15      Chitin synthesis         Diflubenzuron, Novaluron\n28      Ryanodine receptor       Chlorantraniliprole\n──────────────────────────────────────────────────────\n\nResistance Delay Strategies:\n1. Rotate between IRAC groups — never repeat same group in succession\n2. Apply full label rates — sub-lethal doses accelerate resistance\n3. Use economic thresholds — fewer applications = less selection pressure\n4. Plant structured refuges — 20-50% non-Bt crop for Bt hybrids\n5. Monitor efficacy annually — reduced performance signals emerging resistance\n6. Keep 3+ year treatment records to track which groups have been used",
        },
        {
          type: "list",
          items: [
            "Resistance develops in 5-50 pest generations — as few as 2-5 years for aphids.",
            "Refuges (20-50% untreated) maintain susceptible pests that dilute resistance genes in the population.",
            "Sub-lethal pesticide doses accelerate resistance by allowing partially-resistant individuals to survive.",
            "Rotate between IRAC mode-of-action groups — brand names change, but mode of action does not.",
            "Bt crop refuges delay resistance from 5-10 years (without) to 15-25+ years (with structured refuges).",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "IRAC - Mode of Action Classification Scheme",
            url: "https://irac-online.org/documents/moa-classification/",
            note: "The official insecticide MoA groups - rotate across groups to slow resistance.",
          },
          {
            label: "UF/IFAS PI299 - Understanding Resistance Action Committees (RACs)",
            url: "https://ask.ifas.ufl.edu/publication/PI299",
            note: "IRAC/FRAC/HRAC group codes explained and how to use labels to plan rotations.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Resistance Management",
          passPercent: 60,
          questions: [
            {
              question: "Why do sub-lethal pesticide doses accelerate resistance rather than slow it?",
              options: [
                "They kill the most susceptible individuals while allowing partially-resistant ones to survive and reproduce",
                "They strengthen pest immune systems",
                "They have no effect on resistance",
                "They kill all pests equally",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the purpose of a 20% non-Bt refuge planted alongside Bt corn?",
              options: [
                "To save seed costs",
                "To provide a habitat where susceptible pests survive and mate with resistant ones, diluting resistance genes",
                "To attract beneficial insects",
                "To test whether the Bt corn is working",
              ],
              answerIndex: 1,
            },
            {
              question: "How many insecticides has the Colorado potato beetle developed resistance to since the 1950s?",
              options: [
                "5-10",
                "15-20",
                "Over 50",
                "None — it has no resistance",
              ],
              answerIndex: 2,
            },
            {
              question: "What does IRAC stand for and why is it important?",
              options: [
                "Integrated Research on Agricultural Chemicals — it approves new pesticides",
                "Insect Resistance and Control — it sets legal limits on pesticide use",
                "International Research on Agriculture and Crops — it recommends crop varieties",
                "Insecticide Resistance Action Committee — it classifies pesticides by mode of action to guide rotation",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Integrated Pest Management (IPM) Implementation",
      objectives: [
        "Remember — state the full IPM pyramid from prevention to rescue treatments.",
        "Understand — explain how the IPM levels combine into one system.",
        "Apply — implement IPM for one crop across a full season.",
        "Create — write a complete IPM plan with monitoring, thresholds, and actions.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A complete IPM program has eight interconnected components: (1) Pest identification guide — accurate ID is the foundation of every decision; (2) Monitoring protocols — standardized scouting schedules, methods, and recording systems; (3) Economic thresholds — crop-specific ET values calculated from local conditions; (4) Cultural prevention practices — rotation, resistant varieties, sanitation, timing; (5) Biological control options — conservation, augmentation, and classical biocontrol; (6) Chemical control guidelines — least-toxic products as last resort, with rotation protocols; (7) Record-keeping systems — every observation, decision, and outcome documented; (8) Annual review schedule — post-season evaluation of what worked and what needs adjustment.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=87VtpvnHSJ4",
          caption: "Integrated pest management on the farm.",
          summary: "An overview of integrated pest management on the farm. It shows how IPM combines scouting, thresholds, and control methods.",
        },
        {
          type: "paragraph",
          text: "IPM is a six-step decision-making process applied at every scouting visit: Step 1 — Scout and identify: What pest is present? Is it a pest or a beneficial? What life stage? Step 2 — Assess damage: How severe is the infestation? Which plants are affected? Is the damage economic or cosmetic? Step 3 — Evaluate natural enemies: Are predators and parasitoids present? What is the predator-to-prey ratio? Step 4 — Consider cultural options: Can timing adjustments, trap crops, or physical removal solve the problem? Step 5 — Select targeted control: If intervention is needed, choose the least disruptive effective option. Step 6 — Monitor results: Did the action work? Document outcomes for future reference.",
        },
        {
          type: "paragraph",
          text: "IPM economics are compelling. Studies consistently show IPM reduces pesticide costs by 50-70% compared to calendar-based spraying programs, while maintaining equivalent or better yields. The savings come from three sources: fewer spray applications (only when thresholds are exceeded), targeted products (narrow-spectrum instead of broad-spectrum), and free ecosystem services from preserved beneficial insects. A 500-acre vegetable operation spending $40,000/year on pest control can save $20,000-28,000 annually through full IPM adoption. The transition period (1-3 years) requires patience as beneficial populations rebuild.",
        },
        {
          type: "note",
          tone: "info",
          text: "IPM works best when shared. Farmer networks that share scouting data, pest alerts, and threshold recommendations across a region are 30-40% more effective than individual farm programs because pest pressure is landscape-level, not field-level. Cooperative Extension services and digital pest alert platforms (like those from state universities) provide real-time regional pest intelligence.",
        },
        {
          type: "code",
          text: "IPM Implementation Roadmap:\n─────────────────────────────────────────────────────────\nPhase 1 — Foundation (Year 1):\n• Learn to identify 20 most common local pests\n• Set up scouting schedule (2-3x/week)\n• Record baseline: current pest levels, spray costs, yields\n• Plant flowering borders for beneficial insect habitat\n\nPhase 2 — Integration (Year 2):\n• Establish economic thresholds for top 5 pest problems\n• Implement rotation schedule (by plant family)\n• Begin augmentative biocontrol releases\n• Reduce spray frequency to threshold-based only\n\nPhase 3 — Optimization (Year 3+):\n• Fine-tune thresholds from accumulated data\n• Expand biocontrol program\n• Track ROI: costs saved vs yields maintained\n• Share data with neighboring farms\n\nExpected ROI by Year 3:\n• Pesticide costs: 50-70% reduction\n• Labour (spraying): 40-60% reduction\n• Yield: maintained or improved\n• Soil health: measurably improved\n• Beneficial insect diversity: 3-5× increase",
        },
        {
          type: "list",
          items: [
            "IPM reduces pesticide costs by 50-70% compared to calendar-based spraying programs.",
            "Chemical pesticides are a last resort — applied only after scouting, identification, and threshold assessment.",
            "First step is always accurate pest identification — misidentification leads to wrong and wasted treatments.",
            "IPM preserves beneficial insect populations that provide $100-500/ha in free pest control services.",
            "Farmer networks sharing pest data are 30-40% more effective than individual farm programs.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "US EPA - Integrated Pest Management (IPM) Principles",
            url: "https://www.epa.gov/safepestcontrol/integrated-pest-management-ipm-principles",
            note: "The official IPM decision ladder - prevention, monitoring, thresholds, least-risk action.",
          },
          {
            label: "FAO - How to Practice Integrated Pest Management",
            url: "https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/scpi-home/managing-ecosystems/integrated-pest-management/ipm-how/en/",
            note: "Field-level IPM practice from crop rotation to natural enemy conservation.",
          },
          ],
        },
        {
          type: "quiz",
          title: "IPM Implementation",
          passPercent: 60,
          questions: [
            {
              question: "What is the correct order of the IPM decision process?",
              options: [
                "Scout and identify → Assess damage → Evaluate natural enemies → Consider cultural options → Select targeted control → Monitor results",
                "Apply pesticide → Check if it worked → Reapply",
                "Call extension agent → Wait for advice → Spray what they recommend",
                "Spray → Scout → Evaluate → Record",
              ],
              answerIndex: 0,
            },
            {
              question: "What are the three sources of cost savings in an IPM program?",
              options: [
                "Cheaper pesticides, less water, fewer seeds",
                "Fewer spray applications, targeted products, and free ecosystem services from beneficial insects",
                "Lower labour costs, cheaper land, and government subsidies",
                "Reduced fertilizer use, less irrigation, and fewer crop losses",
              ],
              answerIndex: 1,
            },
            {
              question: "Why might the first 1-3 years of IPM transition be challenging?",
              options: [
                "IPM requires expensive laboratory equipment",
                "Pesticide resistance is highest in the first years",
                "Beneficial insect populations need time to rebuild after years of broad-spectrum spraying",
                "The farmer loses all crop knowledge",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the primary advantage of farmer networks sharing pest scouting data?",
              options: [
                "It eliminates the need for scouting",
                "It allows farmers to share pesticide costs",
                "It reduces individual scouting time",
                "Pest pressure is landscape-level, so regional data provides 30-40% better outcomes than isolated farm programs",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
