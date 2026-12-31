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
 * Course 25: Organic Agriculture Practices
 * Based on SAGE (Sustainable Agriculture Education Association) modules
 * Source: sustainableaged.org/teaching-resources/
 */

export const extraCourse25: ExtraCourse = {
  title: "Organic Agriculture Practices",
  description:
    "Master certified organic farming methods from history and philosophy to practical techniques for soil fertility, pest management, livestock integration, marketing, and organic certification. Based on USDA-funded SAGE teaching modules.",
  category: "Sustainable Agriculture",
  priceCents: 0,
  durationMinutes: 36,
  order: 25,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Senior Agronomist",
  modules: [
    {
      title: "History & Philosophy of Organic Agriculture",
      objectives: [
        "Remember — trace the origins and principles of organic agriculture.",
        "Understand — explain how organic standards differ from conventional practice.",
        "Apply — identify which practices are allowed, prohibited, or conditional.",
        "Evaluate — judge what organic certification does and does not guarantee.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Modern organic agriculture traces to Sir Albert Howard's 'An Agricultural Testament' (1943), which documented traditional Indian farming practices emphasizing composting, crop rotation, and biological diversity. Howard observed that Indian farmers maintained soil fertility for centuries without synthetic inputs by treating the soil as a living system. In the US, J.I. Rodale founded the Rodale Institute in 1947, pioneering organic research and popularizing the term 'organic' for chemical-free farming. The Rodale Institute's 30-year side-by-side trial (ongoing since 1981) proved organic yields match conventional after a transition period, while building soil organic matter and using 45% less energy.",
        },
        {
          type: "paragraph",
          text: "The philosophy of organic agriculture rests on four pillars defined by the International Federation of Organic Agriculture Movements (IFOAM): (1) Health — soil, plant, animal, human, and planetary health are interconnected; (2) Ecology — farming should be based on living ecological systems and cycles; (3) Fairness — relationships should be equitable and responsible; (4) Care — agriculture should be managed with precaution to protect future generations. These are not marketing labels — they are principles that guide every decision on an organic farm, from variety selection to marketing channels.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=YIgrS7vZR_I",
          caption: "The history of organic farming \u2014 how the organic movement developed.",
          summary: "A look at the history of organic farming and how the organic movement developed. It covers the people and ideas that shaped organic agriculture.",
        },
        {
          type: "paragraph",
          text: "The organic movement split into two philosophical camps in the 1970s-80s. The first camp (deep ecology, biodynamics, spiritual agriculture) sees organic farming as a holistic relationship with nature. The second camp (pragmatic organic, market-driven) sees it as a production system that avoids synthetic inputs and commands premium prices. The USDA NOP (National Organic Program, established 2002) largely codified the second camp's approach — it defines what organic IS (inputs, practices, records) rather than what organic MEANS philosophically. This distinction matters for farmers: compliance with the NOP is necessary for certification, but the deeper philosophy drives long-term soil building and farm resilience.",
        },
        {
          type: "code",
          text: "FOUR PILLARS OF ORGANIC AGRICULTURE (IFOAM)\n\n1. HEALTH:\n   Soil, plant, animal, human, and planet are one system\n   Healthy soil produces healthy food that sustains healthy communities\n   Organic agriculture maintains and builds soil health from the living roots up\n\n2. ECOLOGY:\n   Farming must be based on living ecological systems and cycles\n   Work with nature rather than against it\n   The farm is an ecosystem, not a factory\n\n3. FAIRNESS:\n   Relationships should be equitable across the supply chain\n   Fair access to food, land, and resources\n   Fair prices for farmers, fair access for consumers\n\n4. CARE:\n   Precautionary principle guides management decisions\n   Protect the environment for future generations\n   Avoid irreversible harm even when consequences are uncertain",
        },
        {
          type: "note",
          tone: "info",
          text: "The Rodale Institute's 30-year Farming Systems Trial is the longest-running side-by-side comparison of organic and conventional agriculture in North America. Key findings: organic yields match conventional after transition, organic uses 45% less energy, organic builds 15-28% more soil organic matter, and organic is 3-6× more profitable during price premiums.",
        },
        {
          type: "list",
          items: [
            "Sir Albert Howard's 'An Agricultural Testament' (1943) is the foundational text of modern organic farming.",
            "J.I. Rodale founded the Rodale Institute in 1947, pioneering organic research in the United States.",
            "The four IFOAM pillars are Health, Ecology, Fairness, and Care — guiding principles, not just marketing labels.",
            "The USDA NOP (2002) defines organic by inputs and practices, not by philosophical principles.",
            "The Rodale 30-year trial proved organic matches conventional yields while using 45% less energy.",
            "Organic certification requires annual inspection, record-keeping, and an Organic System Plan.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Rodale Institute - Our Story",
            url: "https://rodaleinstitute.org/about/our-story/",
            note: "From J.I. Rodale in 1947 to the long-running Farming Systems Trial - the birthplace of the movement.",
          },
          {
            label: "USDA National Agricultural Library - Organic Production",
            url: "https://www.nal.usda.gov/farms-and-agricultural-production-systems/organic-production",
            note: "History, key figures and regulations behind organic production, from the library's collection.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic History & Philosophy",
          passPercent: 60,
          questions: [
            {
              question: "According to the Rodale Institute's 30-year trial, how does organic farming compare to conventional in energy use?",
              options: [
                "Organic uses 20% more energy due to manual labour",
                "Organic uses 45% less energy than conventional farming",
                "Both systems use identical amounts of energy",
                "Organic uses 50% more energy but produces higher yields",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the key philosophical difference between the USDA NOP definition of organic and the IFOAM pillars?",
              options: [
                "IFOAM is focused on marketing while NOP focuses on soil science",
                "NOP requires biodynamic practices while IFOAM does not",
                "There is no difference — they say the same thing",
                "NOP defines organic by what inputs and practices are allowed; IFOAM defines it by interconnected health and ecological principles",
              ],
              answerIndex: 3,
            },
            {
              question: "Why did Sir Albert Howard's observations of Indian farming practices influence Western organic agriculture?",
              options: [
                "Indian farmers had maintained soil fertility for centuries without synthetic inputs by treating soil as a living system",
                "Indian farmers had larger farms than Western farmers",
                "Indian farmers grew crops that did not exist in the West",
                "Indian farmers used synthetic fertilizers that Howard wanted to replicate",
              ],
              answerIndex: 0,
            },
            {
              question: "Which IFOAM pillar states that farming should be managed with precaution to protect future generations?",
              options: [
                "Fairness",
                "Care",
                "Health",
                "Ecology",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Organic Soil Fertility Management",
      objectives: [
        "Remember — list the approved organic fertility inputs.",
        "Understand — explain how organic systems build fertility through soil biology.",
        "Apply — plan a fertility program from compost, manures, and cover crops.",
        "Analyze — troubleshoot nutrient shortages without using synthetic nitrogen.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Healthy soil is a living ecosystem containing billions of microorganisms per gram. A teaspoon of healthy soil contains more bacteria than people on Earth (approximately 7-8 billion). These organisms perform critical functions: nutrient cycling (converting organic forms to plant-available minerals), decomposition (breaking down residues into humus), soil aggregation (creating pore space for air and water), and disease suppression (beneficial microbes outcompete pathogens). Organic farming focuses on feeding the soil biology rather than directly feeding plants with soluble nutrients.",
        },
        {
          type: "paragraph",
          text: "Composting is the cornerstone of organic fertility. Hot composting at 130-160°F (55-71°C) kills weed seeds and pathogens through sustained heat, while cold composting preserves more microbial diversity but takes 6-12 months. Vermicomposting with red wigglers (Eisenia fetida) produces castings that contain 5× more nitrogen, 7× more phosphorus, and 11× more potassium than surrounding soil. Bokashi fermentation (anaerobic, using Effective Microorganisms) processes meat and dairy that traditional composting cannot handle, producing a pre-compost that finishes in soil in 2-4 weeks. Each method has a specific role in the organic fertility toolkit.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=SxJoOh4a0wM",
          caption: "Soil amending simplified \u2014 building soil fertility with organic methods.",
          summary: "A simple guide to building soil fertility with organic methods. It shows how to amend soil with organic matter and natural inputs.",
        },
        {
          type: "paragraph",
          text: "Cover crops protect and improve soil between seasons. Legumes (clover, vetch, field peas) fix atmospheric nitrogen through symbiotic Rhizobium bacteria in root nodules — fixing 50-200 lbs of nitrogen per acre depending on species and conditions. Grasses (cereal rye, oats, barley) add massive organic matter — a single rye cover crop can produce 3-5 tons of dry biomass per acre. Brassicas (mustard, daikon radish) produce biofumigant compounds (glucosinolates) that suppress soilborne pathogens when incorporated. Multi-species cover crop mixes (5-8 species) create diverse root exudates that feed a wider range of soil microorganisms.",
        },
        {
          type: "code",
          text: "COMPOSTING METHODS COMPARED\n\nHOT COMPOSTING (Berkeley method):\n  Temperature: 130-160F (55-71C) sustained\n  Duration: 3-4 weeks with regular turning\n  C:N ratio: 25-30:1 ideal\n  Benefits: Kills weed seeds and pathogens, fast turnaround\n  Drawback: Labour-intensive, needs large volume to heat\n\nCOLD COMPOSTING:\n  Temperature: Ambient (no controlled heating)\n  Duration: 6-12 months\n  C:N ratio: Flexible, less critical\n  Benefits: Low labour, preserves more microbial diversity\n  Drawback: Does not reliably kill weed seeds\n\nVERMICOMPOSTING:\n  Species: Red wigglers (Eisenia fetida)\n  Temperature: 55-77F (13-25C)\n  Duration: 3-4 months for first harvest\n  Output: Castings with 5x N, 7x P, 11x K vs soil\n  Best for: Kitchen scraps, paper, small-scale farms\n\nBOKASHI FERMENTATION:\n  Process: Anaerobic fermentation with EM microorganisms\n  Duration: 2 weeks ferment + 2-4 weeks soil incorporation\n  Accepts: Meat, dairy, cooked food (no other method does)\n  Output: Pre-compost, highly acidic — mix into soil before planting",
        },
        {
          type: "note",
          tone: "info",
          text: "Mycorrhizal fungi form symbiotic networks with 90% of plant species, extending root access to phosphorus and water by up to 700 times the root's reach. Excessive tillage and high phosphorus fertilizer destroy these networks. No-till organic systems with cover crops maintain mycorrhizal health and reduce fertilizer needs by 20-30%.",
        },
        {
          type: "list",
          items: [
            "Healthy soil contains billions of microorganisms per gram — organic farming feeds this biology, not just plants.",
            "Legume cover crops (clover, vetch) fix 50-200 lbs of nitrogen per acre through Rhizobium symbiosis.",
            "Hot composting at 130-160°F kills weed seeds and pathogens — cold composting does not.",
            "Vermicompostings contain 5× more nitrogen, 7× more phosphorus, and 11× more potassium than surrounding soil.",
            "Multi-species cover crop mixes feed a wider range of soil microorganisms than monoculture covers.",
            "Mycorrhizal networks extend root nutrient access by 700× — tillage and excess phosphorus destroy them.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "eOrganic - Organic Soil Fertility",
            url: "https://eorganic.org/node/1471",
            note: "Build-the-soil approach: rotations, green manures, compost and mineral amendments for organic N and P.",
          },
          {
            label: "Penn State - Using Organic Nutrient Sources",
            url: "https://extension.psu.edu/using-organic-nutrient-sources",
            note: "Interpreting soil-test recommendations with organic materials instead of synthetic fertilizer.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic Soil Fertility",
          passPercent: 60,
          questions: [
            {
              question: "Why is vermicomposting valued more highly than standard composting for nutrient content?",
              options: [
                "Worms produce a compost that is safe for all crops including aquatic plants",
                "Worm castings decompose faster than regular compost",
                "Worm castings contain 5× more nitrogen, 7× more phosphorus, and 11× more potassium than surrounding soil",
                "Worm composting requires no maintenance whatsoever",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the unique advantage of brassica cover crops (mustard, daikon radish)?",
              options: [
                "They grow the fastest of all cover crop families",
                "They produce the most organic matter per acre",
                "They fix more nitrogen than legumes",
                "They produce glucosinolate biofumigant compounds that suppress soilborne pathogens when incorporated",
              ],
              answerIndex: 3,
            },
            {
              question: "Why do no-till organic systems reduce fertilizer needs by 20-30%?",
              options: [
                "No-till preserves mycorrhizal networks that extend root access to phosphorus and water",
                "No-till increases rainfall by 20-30%",
                "No-till converts atmospheric nitrogen into soil nitrogen",
                "No-till eliminates all weed pressure",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the critical C:N ratio target for successful hot composting?",
              options: [
                "80-100:1",
                "50-60:1",
                "25-30:1",
                "10-15:1",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Organic Seed Selection & Saving",
      objectives: [
        "Remember — state the organic seed rules and their exceptions.",
        "Understand — explain why variety choice and seed health matter in organic systems.",
        "Apply — select untreated, adapted seed and save seed correctly.",
        "Create — design a seed-saving plan for an open-pollinated crop.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Certified organic farms must use organic seeds when commercially available — this is a USDA NOP requirement. If organic seed is not available for a specific variety, the farm may use non-organic seed, but must document the search and obtain approval from the certifier. Seed saving is the ultimate expression of organic self-reliance: it reduces input costs, preserves locally adapted genetics, and builds varieties selected for your specific soil, climate, and pest pressures over time.",
        },
        {
          type: "paragraph",
          text: "Heirloom varieties (typically 50+ years old) are open-pollinated and breed true from seed, making them ideal for seed saving. When you save seed from an heirloom tomato, next year's plants produce the same type of fruit. Hybrids (F1) do NOT breed true — saving seed from an F1 produces unpredictable offspring that revert to either parent type or show entirely new characteristics. This is why hybrid seed costs more each season — you cannot replant saved seed. The trade-off: F1 hybrids often offer better disease resistance and uniformity, while heirlooms offer flavour diversity and seed-saving freedom.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=iMErBLSyxBk",
          caption: "Seed saving techniques explained \u2014 how to save seeds from your garden.",
          summary: "A guide to saving seeds from your garden. It explains which seeds to save and the techniques for collecting and storing them.",
        },
        {
          type: "paragraph",
          text: "Different crops require different seed saving methods. Dry seeds (beans, peas, lettuce, corn) are left on the plant until pods are brown and dry, then threshed (beaten to release seeds) and winnowed (tossed in wind to remove chaff). Wet seeds (tomatoes, cucumbers, squash) require fermentation: the seed-containing gel is scooped into water and allowed to ferment 2-3 days. The gel dissolves, viable seeds sink to the bottom, and floating material (dead seeds, debris) is poured off. This fermentation mimics natural decomposition and removes germination inhibitors. Biennial crops (carrots, beets, cabbage) require overwintering: roots are stored through winter and replanted in spring to produce seed in their second year.",
        },
        {
          type: "code",
          text: "SEED SAVING METHODS BY CROP TYPE\n\nDRY SEEDS (leave on plant until fully dry):\n  Beans, peas, lettuce, corn, onions, peppers\n  Method: Dry on plant -> thresh -> winnow -> store\n  Key: Harvest before rain; ensure 8-10% moisture content\n\nWET SEEDS (fermentation required):\n  Tomatoes, cucumbers, squash, melons\n  Method: Scoop seeds in water -> ferment 2-3 days -> rinse -> dry\n  Key: Fermentation removes germination inhibitors in gel coating\n\nBIENNIAL SEEDS (two-year cycle):\n  Carrots, beets, cabbage, kale, leeks, parsley\n  Method: Harvest roots in Year 1 -> store overwinter -> replant Year 2\n  Key: Requires cold vernalization to trigger flowering\n\nSTORAGE CONDITIONS:\n  Temperature: 35-50F (2-10C)\n  Humidity: <50% relative humidity\n  Containers: Airtight glass jars with desiccant packet\n  Viability: Most vegetable seeds 2-5 years; onion 1-2 years\n  Test: Germination test on wet paper towel (10 seeds, count sprouts)",
        },
        {
          type: "note",
          tone: "warn",
          text: "Always save seed from your best, healthiest, most productive plants — this is artificial selection at work. Saving from diseased or weak plants concentrates undesirable traits in future generations. Isolate varieties by distance (500 ft for most crops, 1 mile for corn) or use physical barriers to prevent cross-pollination that would produce off-type seed.",
        },
        {
          type: "list",
          items: [
            "Certified organic farms must use organic seeds when commercially available — a USDA NOP requirement.",
            "Heirloom open-pollinated varieties breed true from seed; F1 hybrids do not.",
            "Dry seeds (beans, peas) are threshed and winnowed; wet seeds (tomatoes) require fermentation.",
            "Fermentation removes germination inhibitors in the gel coating of tomato and cucumber seeds.",
            "Store seeds at 35-50°F in airtight containers with <50% humidity for 2-5 year viability.",
            "Isolate seed crops by distance or barriers to prevent cross-pollination between varieties.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Open Source Seed Initiative",
            url: "https://osseeds.org/",
            note: "The OSSI Pledge and four seed freedoms - saving, sharing, studying and breeding seed freely.",
          },
          {
            label: "OSSI - About: The Four Open Source Seed Freedoms",
            url: "https://osseeds.org/about/",
            note: "Why open-source licensing protects the right to save seed - the legal side of seed saving.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic Seed Selection & Saving",
          passPercent: 60,
          questions: [
            {
              question: "What is the USDA NOP rule regarding seed on certified organic farms?",
              options: [
                "Organic farms may use any seed without restriction",
                "Organic farms must use organic seeds when commercially available",
                "Organic farms must only use heirloom varieties",
                "Organic farms cannot save their own seed",
              ],
              answerIndex: 1,
            },
            {
              question: "A farmer saves seed from their best tomato plants and plants them next year. Why might the offspring still be off-type?",
              options: [
                "Saving seed is illegal for tomatoes",
                "Tomato seeds always mutate after one season",
                "If the original variety was an F1 hybrid, the offspring will not breed true",
                "Tomato seeds cannot be saved under any circumstances",
              ],
              answerIndex: 2,
            },
            {
              question: "Why must tomato and cucumber seeds be fermented before storage?",
              options: [
                "Fermentation changes the seed colour for identification",
                "Fermentation kills beneficial bacteria on the seed surface",
                "Fermentation adds nutrients to the seeds",
                "The gel coating contains germination inhibitors that must be removed",
              ],
              answerIndex: 3,
            },
            {
              question: "How far should you isolate corn seed crops to prevent cross-pollination between varieties?",
              options: [
                "500 feet to 1 mile",
                "No isolation needed for corn",
                "10 feet",
                "50 feet",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Organic Pest & Disease Management",
      objectives: [
        "Remember — list the approved organic pest and disease tools.",
        "Understand — explain the prevention-first logic of organic protection.",
        "Apply — select organic controls from monitoring data and thresholds.",
        "Evaluate — judge which organic tools work at commercial scale.",
      ],
      content: [
        {
          type: "paragraph",
          text: "OMRI-listed (Organic Materials Review Institute) pest controls are verified as compliant with organic standards. The six primary organic pest control categories are: (1) Botanical extracts — neem oil disrupts insect feeding and reproduction by mimicking juvenile hormone, pyrethrin (from chrysanthemums) attacks insect nervous systems but breaks down in sunlight within 1-2 days; (2) Microbial — Bacillus thuringiensis (Bt) produces crystal proteins toxic only to caterpillars, Bacillus thuringiensis var. israelensis (Bti) targets mosquito and fungus gnat larvae; (3) Physical — diatomaceous earth (DE) damages insect exoskeletons causing desiccation, insecticidal soap disrupts soft-bodied insect cell membranes; (4) Mineral — copper and sulfur sprays control fungal diseases; (5) Biological — predatory insects, parasitic wasps; (6) Cultural — crop rotation, resistant varieties, timing.",
        },
        {
          type: "paragraph",
          text: "Biological control is the cornerstone of organic pest management. Ladybugs (Hippodamia convergens) consume 50-100 aphids per day. Green lacewing larvae (Chrysoperla carnea) are generalist predators eating aphids, mealybugs, thrips, and small caterpillars. Parasitic wasps (Encarsia formosa) lay eggs inside whitefly nymphs, killing them from within. Predatory mites (Phytoseiulus persimilis) eat two-spotted spider mites at 5-7 prey per day. The key to successful biocontrol is habitat: plant flowering borders (alyssum, cilantro, dill) to provide nectar and pollen that sustain beneficial insect populations between pest outbreaks.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_1BdRzoN-50",
          caption: "Organic pest control methods \u2014 cultural, biological, and botanical options.",
          summary: "Part five of a series on organic farming, focused on pest control. It covers cultural, biological, and botanical options for managing pests.",
        },
        {
          type: "paragraph",
          text: "Prevention through cultural practices is the first and most cost-effective line of defense. Interplanting mixes crops to confuse pests that rely on visual or olfactory cues to find host plants. Trap cropping plants sacrificial species (nasturtiums for aphids, blue hubbard squash for squash bugs) at bed edges to concentrate pests where they can be managed. Timing planting to avoid peak pest emergence — for example, planting squash after June 15 in northern regions avoids the first generation of squash vine borer. Resistant varieties are the single most effective disease prevention tool — they require no additional input cost once selected.",
        },
        {
          type: "code",
          text: "ORGANIC PEST CONTROL TOOLKIT\n\nBOTANICAL EXTRACTS:\n  Neem oil: Disrupts feeding and reproduction (insect growth regulator)\n  Pyrethrin: Attacks nervous system, breaks down in sunlight within 1-2 days\n  Capsaicin (hot pepper spray): Deters chewing insects and mammals\n\nMICROBIAL:\n  Bt (Bacillus thuringiensis): Crystal proteins toxic ONLY to caterpillars\n  Bti (Bt var. israelensis): Targets mosquito and fungus gnat larvae\n  Trichoderma: Soil fungus that attacks disease-causing pathogens\n\nPHYSICAL:\n  Diatomaceous earth: Damages exoskeletons, causes desiccation\n  Insecticidal soap: Disrupts cell membranes of soft-bodied insects\n  Row covers: Physical barrier against flying insects\n\nBIOCONTROL AGENTS:\n  Ladybugs: 50-100 aphids per day\n  Lacewing larvae: Aphids, mealybugs, thrips, small caterpillars\n  Parasitic wasps: Lay eggs inside whitefly nymphs\n  Predatory mites: 5-7 spider mites per day\n\nCULTURAL (preventive):\n  Crop rotation: Breaks pest and disease cycles\n  Resistant varieties: Single most effective disease tool\n  Trap crops: Concentrate pests for targeted management\n  Timing: Plant after peak pest emergence",
        },
        {
          type: "note",
          tone: "info",
          text: "A single ladybug can eat 5,000 aphids in its lifetime. But released ladybugs often fly away within days. Better strategy: plant alyssum, cilantro, and dill as permanent habitat that attracts and sustains native ladybug and lacewing populations throughout the season.",
        },
        {
          type: "list",
          items: [
            "OMRI verifies that pest control products comply with organic standards.",
            "Bt (Bacillus thuringiensis) specifically targets caterpillars — harmless to humans, bees, and beneficial insects.",
            "Neem oil acts as an insect growth regulator, disrupting feeding and reproduction.",
            "Ladybugs eat 50-100 aphids per day; lacewing larvae are generalist predators.",
            "Plant flowering borders (alyssum, cilantro, dill) to sustain beneficial insect populations.",
            "Resistant varieties are the single most effective and economical disease prevention tool.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OMRI - Organic Materials Review Institute",
            url: "https://www.omri.org/",
            note: "Independent review of inputs allowed in certified organic systems - check products before you buy.",
          },
          {
            label: "NCAT ATTRA - Tipsheet: Organic Pest Management",
            url: "https://www.ncat.org/publication/tipsheet-organic-pest-management/",
            note: "Prevention-first toolbox: habitat, biocontrol, trap crops and approved products in one sheet.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic Pest & Disease Management",
          passPercent: 60,
          questions: [
            {
              question: "What makes pyrethrin an attractive organic pesticide compared to synthetic alternatives?",
              options: [
                "It is cheaper to produce than synthetic pesticides",
                "It breaks down in sunlight within 1-2 days, leaving no persistent residue in the environment",
                "It kills all insects permanently",
                "It works on both insects and fungal diseases",
              ],
              answerIndex: 1,
            },
            {
              question: "Why do released ladybugs often fly away instead of staying to eat aphids?",
              options: [
                "Ladybugs do not eat aphids",
                "They lack habitat — planting alyssum and cilantro provides the nectar sources that sustain them",
                "Ladybugs only eat aphids in winter",
                "Released ladybugs are always sick and die quickly",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary mechanism by which diatomaceous earth kills insects?",
              options: [
                "It repels insects with a strong chemical odour",
                "It poisons insects through ingestion",
                "It damages their exoskeletons, causing fatal desiccation",
                "It attracts beneficial insects that eat the pests",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is timing planting to avoid peak pest emergence considered a 'cultural' control method?",
              options: [
                "It only works in certain cultural traditions",
                "It involves physically removing pests by hand",
                "It requires cultural knowledge passed down through generations",
                "It modifies farming practices (planting date) to make conditions unfavorable for pests",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Organic Marketing & Premium Pricing",
      objectives: [
        "Remember — describe the organic market channels and the premiums they pay.",
        "Understand — explain what drives the size and stability of organic premiums.",
        "Apply — estimate the premium needed to cover organic production cost increases.",
        "Evaluate — judge whether organic conversion pays on a given farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The organic food market has grown 10-15% annually for two decades, reaching $63 billion in US retail sales in 2023. Consumers pay 20-100% premiums for certified organic products, driven by health concerns, environmental awareness, food safety perceptions, and taste preferences. However, organic premium varies dramatically by product: leafy greens command 50-100% premiums, while commodities like wheat may only fetch 10-20% above conventional. The premium reflects perceived value — and perceived value is built through storytelling, transparency, and direct relationships.",
        },
        {
          type: "paragraph",
          text: "Organic farms maximize profits through five direct sales channels. Farmers markets offer the highest margins (typically 100% of retail price vs 25-40% through wholesale) and direct customer relationships that build loyalty. CSA (Community Supported Agriculture) subscriptions provide upfront payments that guarantee cash flow before the growing season begins — members pay $400-700 for a season's worth of weekly produce boxes, giving the farmer capital when they need it most (spring planting). Farm stands have the lowest overhead and highest impulse-buy potential. Online sales (farm websites, local food delivery apps) expand reach beyond physical market days. Restaurant partnerships provide consistent bulk orders at wholesale-plus pricing.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=bG6bXMhy0Ps",
          caption: "Should organic food be so expensive? What drives the organic price premium.",
          summary: "A video that asks why organic food costs more. It explains what drives the organic price premium and how the market sets prices.",
        },
        {
          type: "paragraph",
          text: "Pricing strategy matters more than most farmers realize. Underpricing signals low quality and attracts price-shoppers who have no loyalty. Premium pricing signals quality and attracts customers who value what you produce. The formula: calculate your true cost of production (seeds + amendments + labour + land + certification + marketing + packaging + overhead) and add a minimum 30% margin. Most organic farms underestimate their labour by 40-50% — track every hour. A farmer earning $15/hour equivalent on a 50-hour week needs to generate $3,000/week in revenue to break even. Few direct-market farms achieve this without premium pricing and efficient systems.",
        },
        {
          type: "code",
          text: "DIRECT SALES CHANNEL COMPARISON\n\nCHANNEL         MARGIN   OVERHEAD  CASH FLOW   LABOUR\nFarmers market   80-100%  Medium    Same-day    High (setup/sell)\nCSA              80-95%   Low       Upfront     Medium (packing)\nFarm stand       85-100%  Very low  Daily       Low (self-serve)\nRestaurant       40-55%   Low       Net 30-day  Low (delivery)\nWholesale        25-40%   Very low  Net 30-60   Very low\nOnline/delivery  60-80%   Medium    Same-day    Medium\n\nBREAK-EVEN CALCULATION:\n  True cost = Seeds + Amendments + Labour + Land\n             + Certification + Marketing + Packaging + Overhead\n  Minimum price = True cost x 1.30 (30% margin minimum)\n\nPRICING PSYCHOLOGY:\n  Underpricing signals low quality and attracts no-loyalty buyers\n  Premium pricing signals quality and attracts loyal customers\n  Never compete on price with conventional — compete on value",
        },
        {
          type: "note",
          tone: "warn",
          text: "Most organic farms underestimate labour costs by 40-50%. Track every hour from seed starting to market day. A farm generating $200,000 in revenue but spending 3,000 hours of labour is earning $66/hour — but if you add unpaid hours (planning, phone calls, record-keeping), the true hourly rate may be half that.",
        },
        {
          type: "list",
          items: [
            "The US organic market reached $63 billion in 2023, growing 10-15% annually for two decades.",
            "Consumers pay 20-100% premiums for certified organic — the premium varies by product type.",
            "Farmers markets offer the highest margins (80-100% of retail) with direct customer relationships.",
            "CSA subscriptions provide upfront cash flow before the season — critical for spring planting capital.",
            "Underpricing signals low quality; premium pricing signals quality and attracts loyal customers.",
            "Track all labour carefully — most farms underestimate by 40-50%, distorting true profitability.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA ERS - Organic Agriculture",
            url: "https://www.ers.usda.gov/topics/natural-resources-environment/organic-agriculture",
            note: "Market data on organic production and retail price premiums - 20%+ premiums on most products.",
          },
          {
            label: "NCAT ATTRA - Understanding Organic Pricing and Costs of Production",
            url: "https://www.ncat.org/publication/understanding-organic-pricing-and-costs-of-production/",
            note: "What premiums actually cover and how to price organic products against real costs.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic Marketing",
          passPercent: 60,
          questions: [
            {
              question: "Why are CSA (Community Supported Agriculture) subscriptions valuable to organic farmers beyond just sales?",
              options: [
                "They provide upfront payments before the growing season, guaranteeing cash flow for spring planting",
                "CSA members provide free labour on the farm",
                "CSA sales are tax-exempt",
                "CSAs are the only way to sell organic produce legally",
              ],
              answerIndex: 0,
            },
            {
              question: "A farmer calculates true production costs at $2.50 per pound of tomatoes. What is the minimum recommended wholesale price?",
              options: [
                "$2.50 (break-even)",
                "$3.25 (30% margin on top of costs)",
                "$5.00 (double the cost)",
                "$1.50 (competitive pricing)",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is underpricing considered a mistake for organic farms?",
              options: [
                "Underpricing is illegal under organic certification rules",
                "Organic certification costs prevent low pricing",
                "Underpricing signals low quality and attracts buyers with no loyalty who will switch to cheaper competitors",
                "The USDA sets minimum prices for organic products",
              ],
              answerIndex: 2,
            },
            {
              question: "Which sales channel typically offers the HIGHEST margin for an organic farm?",
              options: [
                "Export sales",
                "Distribution through a food hub",
                "Wholesale to grocery stores",
                "Farmers markets",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Organic Certification Process",
      objectives: [
        "Remember — outline the certification steps and timeline.",
        "Understand — explain the role of the organic system plan and its records.",
        "Apply — prepare the records and plan required for a certification audit.",
        "Create — build a transition-to-certification checklist for the farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The USDA NOP (National Organic Program, established 2002) establishes standards for organic production, handling, and labeling in the United States. To use the 'USDA Organic' seal, farms must be certified by a USDA-accredited certifying agent. The program is governed by 7 CFR Part 205, which specifies allowed and prohibited substances, required practices, labeling rules, and enforcement procedures. Certification is not optional if you want to label and sell products as 'organic' — it is a legal requirement.",
        },
        {
          type: "paragraph",
          text: "The certification process involves five steps. Step 1: Develop an Organic System Plan (OSP) — a written document describing your organic practices, approved inputs, crop rotation plan, pest management approach, and record-keeping system. Step 2: Submit the OSP and application to a USDA-accredited certifying agent (there are approximately 80 accredited agents in the US). Step 3: Pay application and annual certification fees ($500-2,000/year depending on farm size and certifier). Step 4: Undergo an annual on-site inspection where the inspector reviews records, walks the fields, checks storage and handling facilities, and verifies compliance with the OSP. Step 5: Review and approval — the certifier reviews the inspector's report and issues or denies certification, typically within 3-6 months of application.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0IJX1rCgSYg",
          caption: "Steps to organic certification \u2014 from application to approval.",
          summary: "A guide to the steps for organic certification. It follows the process from the first application to approval.",
        },
        {
          type: "paragraph",
          text: "New farms face a critical transition period: 36 months must pass from the last application of prohibited substances before products can be sold as certified organic. During this transition, farms must follow all organic practices but cannot use the organic label or command organic prices. This creates a financial challenge: the farm bears the higher costs of organic management without the premium pricing offset. Some states and certifiers offer 'transitional organic' or 'Certified Naturally Grown' labels that provide partial market differentiation during this period. The transition period can be shortened if the land has no documented history of prohibited substance use.",
        },
        {
          type: "code",
          text: "CERTIFICATION PROCESS TIMELINE\n\nYEAR -3 to 0 (Transition Period):\n  Stop all prohibited substances (synthetic fertilizers, non-approved pesticides)\n  Begin organic practices (composting, cover crops, rotation)\n  Cannot sell as 'certified organic' — use 'transitional' labels if available\n  Document everything from day one (5-year record retention required)\n\nYEAR 0 (Application):\n  Develop Organic System Plan (OSP)\n  Select USDA-accredited certifying agent\n  Submit application + fees ($500-2,000/year)\n  Schedule on-site inspection\n\nYEAR 0 (Inspection & Approval):\n  Inspector reviews records, walks fields, checks facilities\n  Certifier reviews inspector report\n  Certification issued (typically 3-6 months after application)\n  May now use 'USDA Organic' seal and claim organic pricing\n\nANNUAL (Renewal):\n  Update OSP to reflect any changes\n  Annual inspection by certifying agent\n  Fees renewed\n  5-year record retention continues\n\nRECORDS REQUIRED:\n  Input purchases and application records\n  Harvest and sales records\n  Crop rotation maps (current and planned 3-year)\n  Pest monitoring logs\n  Composting temperature logs\n  Seed source documentation (organic when available)",
        },
        {
          type: "note",
          tone: "info",
          text: "USDA cost-share programs can reimburse up to 50% of certification costs (up to $500/year) and up to 75% of organic transition costs (up to $750/year) through the Organic Certification Cost Share Program. Apply through your state department of agriculture — this can significantly reduce the financial burden of the transition period.",
        },
        {
          type: "list",
          items: [
            "The USDA NOP governs organic standards — certification is legally required to sell products as 'organic'.",
            "The Organic System Plan (OSP) describes your practices, inputs, and monitoring — it is the foundation of certification.",
            "New farms must complete a 3-year transition period before products can be sold as certified organic.",
            "Annual on-site inspections verify ongoing compliance with organic standards.",
            "Records must be retained for 5 years — input purchases, harvest records, rotation maps, pest logs.",
            "USDA cost-share programs reimburse up to 50-75% of certification and transition costs.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA AMS - Becoming a Certified Operation",
            url: "https://www.ams.usda.gov/services/organic-certification/becoming-certified",
            note: "The five steps to certification: practices, certifier, application, inspection, decision.",
          },
          {
            label: "USDA AMS - Organic Certification and Accreditation",
            url: "https://www.ams.usda.gov/services/organic-certification",
            note: "Why certification exists, what it allows you to sell, and the national standards behind it.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Organic Certification",
          passPercent: 60,
          questions: [
            {
              question: "What is the purpose of the Organic System Plan (OSP) in the certification process?",
              options: [
                "It is a written description of organic practices, approved inputs, and monitoring that forms the foundation of certification",
                "It is a software tool for tracking organic sales",
                "It is a blueprint for organic farm buildings",
                "It is a marketing plan for selling organic products",
              ],
              answerIndex: 0,
            },
            {
              question: "A farm stopped using synthetic pesticides in January 2024. When can it legally sell produce as 'certified organic'?",
              options: [
                "After 12 months of documented organic practices",
                "After completing the 3-year transition period (January 2027) and obtaining certification",
                "After the first successful harvest without synthetic inputs",
                "Immediately — once prohibited substances stop, certification is automatic",
              ],
              answerIndex: 1,
            },
            {
              question: "What financial assistance is available for farms pursuing organic certification?",
              options: [
                "Cost-share is only available for livestock operations",
                "No financial assistance exists — farms bear all costs",
                "USDA cost-share programs reimburse up to 50-75% of certification and transition costs",
                "Only large farms receive certification subsidies",
              ],
              answerIndex: 2,
            },
            {
              question: "How long must organic farms retain their certification records?",
              options: [
                "1 year",
                "3 years",
                "5 years",
                "10 years",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
