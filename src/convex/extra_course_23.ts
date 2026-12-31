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
 * Course 23: Crop Science & Variety Selection
 * Based on data from the Plant Variety Database (CC BY 4.0)
 * Source: github.com/bripatch/plant-variety-database
 */

export const extraCourse23: ExtraCourse = {
  title: "Crop Science & Variety Selection",
  description:
    "Master the science of choosing the right crop varieties for your climate, soil, and goals. Based on USDA hardiness zone data covering 1,972 plant varieties with planting calendars, companion planting, and nutrition profiles.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 34,
  order: 23,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Senior Agronomist",
  modules: [
    {
      title: "Understanding Plant Varieties & Cultivars",
      objectives: [
        "Remember — distinguish variety, cultivar, hybrid, and landrace.",
        "Understand — explain how breeding goals shape a variety’s traits.",
        "Apply — read a seed catalogue entry and interpret its traits and suitability.",
        "Evaluate — choose between hybrid and open-pollinated seed for a purpose.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A plant species (e.g., Solanum lycopersicum) is the broadest classification. Within a species, varieties are naturally occurring or bred subgroups with distinct characteristics. Cultivars (cultivated varieties) are specifically developed by plant breeders for desirable traits like disease resistance, flavor, or yield. The International Code of Nomenclature for Cultivated Plants governs how cultivar names are assigned — they are always in single quotes after the species name (e.g., Solanum lycopersicum 'Roma').",
        },
        {
          type: "paragraph",
          text: "Understanding the genetic architecture behind these classifications matters practically. Open-pollinated (OP) varieties breed true — save seed from a Roma tomato, and next year's plants will produce Roma-type fruit. F1 hybrids are crosses between two inbred parent lines and do NOT breed true: saving seed from an F1 produces unpredictable offspring that may revert to either parent or show entirely new traits. This is why hybrid seed costs more each season — you cannot replant saved seed.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=q02g_OKTByM",
          caption: "How seed breeding works — how new crop varieties and cultivars are developed.",
          summary: "The Oregonian explains how seed breeding works. It shows how breeders develop new crop varieties and cultivars with useful traits.",
        },
        {
          type: "paragraph",
          text: "When selecting varieties, consider five primary factors: (1) Days to harvest — how long from planting to productive yield, typically 30 days for radishes to 120+ days for winter squash; (2) USDA Hardiness Zone — your minimum winter temperature determines which perennials survive; (3) Sun requirements — full sun (6+ hours), partial sun (4-6 hours), or shade (less than 4 hours); (4) Water needs — low, medium, or high; and (5) Soil type and pH preferences. Each of these factors narrows the field of suitable varieties for your specific situation.",
        },
        {
          type: "code",
          text: "VARIETY SELECTION DECISION FRAMEWORK\n\nStep 1: Confirm your hardiness zone (USDA Zone Map)\nStep 2: Measure your growing season (frost dates)\nStep 3: Test your soil (pH, drainage, organic matter)\nStep 4: List your goals (yield vs flavor vs shelf life)\nStep 5: Cross-reference: which varieties match ALL criteria?\n\nExample for Zone 7, 180-day season, pH 6.5:\n  Tomato → Roma (75 days, determinate, paste type)\n  Lettuce → Buttercrunch (55 days, heat-tolerant)\n  Bean → Provider (50 days, bush, cold-tolerant)",
        },
        {
          type: "paragraph",
          text: "Heirloom varieties are open-pollinated, passed down through generations, and valued for flavor and genetic diversity. Their primary advantage is seed stability — you can save and replant indefinitely. However, they often lack modern disease resistance and may produce lower yields. Hybrids (F1) are crosses between two parent varieties, offering hybrid vigor (heterosis), disease resistance, and uniformity. Neither is inherently better — the choice depends on whether you prioritize flavor diversity and seed saving (heirloom) or reliability and disease resistance (hybrid).",
        },
        {
          type: "note",
          tone: "info",
          text: "Many farms use a 70/30 strategy: 70% reliable hybrid varieties for consistent market supply, 30% heirlooms for premium pricing and flavor differentiation at farmers' markets.",
        },
        {
          type: "list",
          items: [
            "Species is the broadest classification; varieties and cultivars are subgroups within it.",
            "Cultivars are specifically bred for desirable traits by plant breeders and named per ICNCP rules.",
            "Open-pollinated varieties breed true — saved seed produces the same plant next season.",
            "F1 hybrids do NOT breed true — saved seed produces unpredictable offspring.",
            "Heirlooms offer flavor and seed-saving; hybrids offer reliability and disease resistance.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Utah State Vegetable Production Guide - Varietal Selection",
            url: "https://extension.usu.edu/vegetableguide/production/varietal-selection",
            note: "Heirloom vs open-pollinated vs hybrid vs GMO seed categories and how to pick for your goals.",
          },
          {
            label: "UW-Madison Horticulture - Heirloom Vegetables",
            url: "https://hort.extension.wisc.edu/articles/heirloom-vegetables/",
            note: "What makes a variety an heirloom, why it matters, and how heirlooms fit variety selection.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Variety Selection Basics",
          passPercent: 60,
          questions: [
            {
              question: "What is the primary difference between an open-pollinated variety and an F1 hybrid?",
              options: [
                "OP varieties breed true from seed; F1 hybrids do not",
                "Hybrids are always larger than OP varieties",
                "There is no practical difference",
                "OP varieties are organic; hybrids are conventional",
              ],
              answerIndex: 0,
            },
            {
              question: "A farmer saves seed from an F1 hybrid tomato. What should they expect?",
              options: [
                "Improved yield from natural selection",
                "Unpredictable offspring that may not resemble the parent",
                "Sterile plants that produce no fruit",
                "Identical fruit to the parent plant",
              ],
              answerIndex: 1,
            },
            {
              question: "Why might a market farmer choose heirloom varieties despite lower yields?",
              options: [
                "Heirlooms grow faster",
                "Heirlooms are always disease-resistant",
                "Heirlooms offer unique flavors that command premium prices",
                "Heirlooms require less water",
              ],
              answerIndex: 2,
            },
            {
              question: "What does 'days to harvest' on a seed packet indicate?",
              options: [
                "Days the crop can remain in the field after maturity",
                "Number of days between successive harvests",
                "Total days from seed purchase to market",
                "Days from transplant (or direct sow) to first harvestable product",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "USDA Hardiness Zones & Climate Adaptation",
      objectives: [
        "Remember — explain what a hardiness zone number means.",
        "Understand — explain why zone alone is not enough: frost dates, heat, and moisture matter.",
        "Apply — match crops to a site’s zone and microclimate.",
        "Analyze — adapt a variety choice when local climate norms shift.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The USDA Plant Hardiness Zone Map divides North America into 13 zones based on average annual minimum winter temperature. Zone 1 is the coldest (below -50°F / -45.6°C), Zone 13 is the warmest (above 60°F / 15.6°C). Each zone spans 10°F, with subzones (a and b) spanning 5°F. Your zone determines which perennial plants can survive winter in your location. The 2023 revision moved many areas half a zone warmer due to climate trends, so always check the most current map.",
        },
        {
          type: "paragraph",
          text: "Beyond minimum temperature, growing season length — the number of days between the last spring frost and the first fall frost — determines which annual crops can reach maturity. A Zone 6 farm with 180 growing days can mature most warm-season crops, while a Zone 5 farm with only 120 days must select short-season varieties (e.g., 'Early Girl' tomato at 50 days vs. 'Brandywine' at 80+ days). Frost dates are not exact — they represent statistical averages, and actual frost can occur 2-3 weeks on either side.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=O6AM0pNiUOs",
          caption: "US plant hardiness zones explained — how zones guide what you can grow.",
          summary: "Garden Answer explains US plant hardiness zones. It shows how the zone map guides which perennial plants can survive in your area.",
        },
        {
          type: "code",
          text: "GROWING SEASON PLANNING EXAMPLE\n\nFarm: Zone 6b, Last frost April 20, First frost October 15\nAvailable season: 178 days\n\nTransplant indoor starts (sow 6-8 weeks before last frost):\n  Tomato 'Celebrity' (70 days) → transplant April 20 → harvest July 1\n  Pepper 'California Wonder' (75 days) → transplant April 25 → harvest July 9\n\nDirect sow after last frost:\n  Bean 'Provider' (50 days) → sow May 1 → harvest June 20\n  Carrot 'Napoli' (58 days) → sow May 5 → harvest July 2\n\nFall planting (count back from first frost):\n  Kale 'Winterbor' (60 days) → sow August 15 → harvest October 14\n  Spinach 'Bloomsdale' (45 days) → sow September 1 → harvest October 16",
        },
        {
          type: "paragraph",
          text: "Cool-season crops (lettuce, spinach, kale, peas, broccoli) thrive in 40-60°F and can tolerate light frost. Warm-season crops (tomatoes, peppers, squash, beans, corn) need 60-85°F soil temperature for germination and are killed by frost. Tropical crops (sweet potato, okra, peanuts) require long, hot seasons and warm soil. Understanding these thermal categories is the foundation of crop planning.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Microclimates within your farm can vary by 1-2 zones. South-facing slopes, urban heat islands, and sheltered areas near buildings are warmer; valleys, low spots, and north-facing slopes are colder. Map your microclimates and site crops accordingly — a Zone 6 farm may have a Zone 7 microclimate against a south-facing stone wall.",
        },
        {
          type: "list",
          items: [
            "There are 13 USDA hardiness zones based on average annual minimum winter temperatures.",
            "Each zone spans 10°F, with subzones (a and b) spanning 5°F.",
            "Cool-season crops thrive in 40-60°F; warm-season crops need 60-85°F soil temperature.",
            "Growing season length (days between frost dates) is as important as zone for annual crops.",
            "Succession planting maximizes short seasons by sowing at regular intervals.",
            "Disease-resistant varieties are essential for humid climates within any zone.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA Plant Hardiness Zone Map",
            url: "https://planthardiness.ars.usda.gov/home",
            note: "The official interactive map - enter your ZIP code to find your zone (2023 update).",
          },
          {
            label: "USDA PHZM - How to Use the Maps",
            url: "https://planthardiness.ars.usda.gov/pages/how-to-use-the-maps",
            note: "How zones are calculated and their limits - zones are minimum-temperature guides, not full climate advice.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Hardiness Zones & Climate",
          passPercent: 60,
          questions: [
            {
              question: "How many USDA hardiness zones are there, and what does each span?",
              options: [
                "13 zones, each spanning 10°F",
                "8 zones, each spanning 20°F",
                "20 zones, each spanning 5°F",
                "10 zones, each spanning 15°F",
              ],
              answerIndex: 0,
            },
            {
              question: "A farm has a 140-day growing season. Which strategy is most critical?",
              options: [
                "Grow only tropical crops",
                "Select varieties with short days-to-harvest that fit within 140 days",
                "Plant everything at once on the last frost date",
                "Ignore frost dates and plant when convenient",
              ],
              answerIndex: 1,
            },
            {
              question: "What is a common microclimate that is warmer than the surrounding area?",
              options: [
                "A low-lying valley floor",
                "A north-facing slope",
                "A south-facing stone or brick wall",
                "The center of a large open field",
              ],
              answerIndex: 2,
            },
            {
              question: "Cool-season crops like spinach and kale can tolerate what condition?",
              options: [
                "Extended periods above 90°F",
                "Heavy shade with no direct sunlight",
                "Light frost and temperatures in the 30s°F",
                "Permanent flooding of root zones",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Companion Planting Science",
      objectives: [
        "Remember — give examples of tested companion plant effects.",
        "Understand — explain the mechanisms: repellency, trap cropping, and habitat support.",
        "Apply — plan companion placements that are supported by evidence.",
        "Evaluate — separate evidence-based companion claims from folklore.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Companion planting is the practice of growing certain plants together for mutual benefit. The Plant Variety Database contains 21,880 companion plant pairings with relationship types and reasons. Benefits fall into five categories: pest deterrence (aromatics confuse pest navigation), pollinator attraction (flowers provide nectar corridors), shade provision (tall plants shelter heat-sensitive ones), soil improvement (legumes fix nitrogen, deep roots mine subsoil minerals), and space optimization (layered planting uses vertical and horizontal space).",
        },
        {
          type: "paragraph",
          text: "The science behind companion planting rests on three mechanisms. First, chemical ecology — plants release volatile organic compounds (VOCs) that attract beneficial insects or repel pests. Basil planted near tomatoes releases methyl eugenol, which repels thrips and aphids. Second, physical architecture — tall plants provide trellises and shade for shorter companions. Third, nutritional synergy — legumes host Rhizobium bacteria in root nodules that convert atmospheric N₂ into plant-available ammonium, enriching soil for nitrogen-demanding neighbours within their root zone.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=r5sNQe6dEt4",
          caption: "Why companion planting works \u2014 the science of plants that help each other.",
          summary: "Epic Gardening explains the science behind companion planting. It shows why some plants help each other and how to use those pairings.",
        },
        {
          type: "paragraph",
          text: "Corn, beans, and squash planted together form the 'Three Sisters' — a Native American polyculture system refined over 1,000 years. Corn provides a living trellis for beans to climb. Beans fix nitrogen in the soil, feeding the nitrogen-hungry corn. Squash leaves spread across the ground, suppressing weeds and retaining soil moisture. The combination produces more total nutrition per unit of land than any of the three grown alone — a principle modern intercropping research confirms.",
        },
        {
          type: "code",
          text: "COMPANION PLANTING CHEAT SHEET\n\nBENEFICIAL PAIRS (plant together):\n  Tomatoes + Basil    → Basil repels thrips, may improve flavor\n  Corn + Beans        → Beans fix N for corn; corn provides trellis\n  Carrots + Onions    → Onion scent deters carrot fly\n  Lettuce + Tall crops → Tall plants provide afternoon shade\n  Brassicas + Nasturtium → Nasturtium acts as trap crop for aphids\n\nANTAGONISTIC PAIRS (keep apart):\n  Tomatoes + Fennel   → Fennel releases allelopathic chemicals\n  Beans + Onions/Garlic → Alliums inhibit Rhizobium nitrogen fixation\n  Dill + Carrots       → Cross-pollination ruins seed saving\n  Walnut trees + Most crops → Juglone toxin extends 15-20 m from roots",
        },
        {
          type: "note",
          tone: "info",
          text: "Trap cropping uses sacrificial plants to protect high-value crops. Plant nasturtiums at bed edges to attract aphids away from brassicas. The aphids colonize the nasturtiums, and predatory wasps and ladybirds naturally follow. The main crop stays clean without any pesticide application.",
        },
        {
          type: "list",
          items: [
            "Companion planting works through three mechanisms: chemical ecology, physical architecture, and nutritional synergy.",
            "The Three Sisters (corn, beans, squash) is the most famous polyculture system, refined over 1,000+ years.",
            "Trap cropping uses sacrificial plants to attract pests away from high-value crops.",
            "Allelopathy — some plants (black walnut, fennel) release chemicals that inhibit nearby crops.",
            "Legumes host Rhizobium bacteria that convert atmospheric N₂ to plant-available ammonium.",
            "Flowers like marigolds, nasturtiums, and alyssum attract pollinators and predatory insects.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "WSU - Gardening with Companion Plants",
            url: "https://pubs.extension.wsu.edu/product/gardening-with-companion-plants-home-garden-series/",
            note: "Evidence-based look at which companion-plant claims hold up and which are folklore.",
          },
          {
            label: "UMN Extension - Companion Planting in Home Gardens",
            url: "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/companion-planting-in-home-gardens",
            note: "Why diversity, spacing and timing - not magical pairings - drive real companion benefits.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Companion Planting",
          passPercent: 60,
          questions: [
            {
              question: "In the Three Sisters system, what role does the bean plant play?",
              options: [
                "Repels pests from the squash",
                "Acts as a trellis for the squash",
                "Provides shade for the corn",
                "Fixes nitrogen in the soil for the corn",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should you avoid planting beans near onions or garlic?",
              options: [
                "Alliums inhibit the Rhizobium bacteria that fix nitrogen in bean roots",
                "Beans and onions compete for the same micronutrients",
                "Onions grow too tall and shade out beans",
                "Onions attract the same pests as beans",
              ],
              answerIndex: 0,
            },
            {
              question: "How does trap cropping protect a main crop?",
              options: [
                "It creates a physical barrier around the main crop",
                "Sacrificial plants attract pests away from the valuable crop",
                "It releases chemicals that kill all insects nearby",
                "It fixes nitrogen that strengthens the main crop's natural defenses",
              ],
              answerIndex: 1,
            },
            {
              question: "What is allelopathy in the context of companion planting?",
              options: [
                "Beneficial insects moving between companion plants",
                "Plants sharing water through connected root systems",
                "One plant releasing chemicals that inhibit the growth of nearby plants",
                "Plants growing taller to compete for sunlight",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Plant Nutrition & Soil Requirements",
      objectives: [
        "Remember — list the macro and micronutrients plants need.",
        "Understand — explain how soil pH and organic matter control nutrient supply.",
        "Apply — read a soil test and correct a nutrient imbalance.",
        "Analyze — diagnose a deficiency symptom and trace it to its cause.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Soil pH is the single most influential chemical property of soil because it controls nutrient availability at the molecular level. At pH below 5.5, aluminum and manganese become soluble enough to poison roots. Above pH 7.5, iron, zinc, and manganese become chemically locked in insoluble forms, causing deficiency even when the nutrients are physically present in the soil. Most vegetables thrive in pH 6.0-7.0 (slightly acidic to neutral), which is the 'Goldilocks zone' where all 17 essential nutrients are most available.",
        },
        {
          type: "paragraph",
          text: "Plants need 17 essential nutrients. Macronutrients (N-P-K): Nitrogen drives leaf growth and chlorophyll production — deficiency shows as yellowing of older leaves first. Phosphorus powers root development, flowering, and seed set — deficiency causes dark green/purple leaves and stunted roots. Potassium regulates water balance, disease resistance, and overall plant health — deficiency shows as brown leaf margins. Secondary nutrients: Calcium builds cell walls (blossom-end rot in tomatoes is a calcium transport problem, not a soil deficiency). Magnesium is the central atom in every chlorophyll molecule. Sulfur is essential for protein synthesis.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QALxEt6OFpc",
          caption: "Plant nutrition \u2014 essential nutrients and how soil supplies them.",
          summary: "Epic Gardening gives a plant nutrition 101 lesson. It covers the essential nutrients plants need and how to recognize deficiencies.",
        },
        {
          type: "paragraph",
          text: "Micronutrients — Iron, Manganese, Zinc, Copper, Boron, Molybdenum, Chlorine, and Nickel — are needed in tiny quantities but are just as essential. Boron deficiency causes hollow stems in brassicas. Iron deficiency creates interveinal yellowing in new leaves. Zinc is critical for enzyme function and is often deficient in high-pH soils. The key principle is Liebig's Law of the Minimum: plant growth is limited by the scarcest nutrient, not the most abundant. A field with abundant N-P-K but lacking boron will still show boron deficiency symptoms.",
        },
        {
          type: "code",
          text: "SOIL pH - EFFECT ON NUTRIENT AVAILABILITY\n\npH 4.5-5.5: Mn, Fe, Al, B available — risk of Al/Mn toxicity\npH 5.5-6.0: Most nutrients increasing — risk of Mo deficiency\npH 6.0-7.0: ALL nutrients available (ideal) — minimal risk\npH 7.0-7.5: Most nutrients adequate — Fe/Zn deficiency starts\npH 7.5-8.5: Mo available, others declining — Fe/Zn/Mn locked out\n\nAmendment guide:\n  Too acidic (pH < 6.0): Apply agricultural lime (CaCO3)\n    Rate: 1-2 kg/m2 to raise pH by 1 full unit (varies by soil type)\n  Too alkaline (pH > 7.5): Apply eleite sulfur or acidifying compost\n    Rate: 0.5-1.0 kg/m2 to lower pH by 1 full unit\n  Clay soils buffer more strongly: need higher amendment rates",
        },
        {
          type: "note",
          tone: "warn",
          text: "Always test your soil before amending. Over-liming (raising pH too high) locks out iron and zinc, creating deficiency symptoms that look like disease. Soil tests cost $15-30 and can save hundreds in wasted amendments. Test in autumn so you have time for lime to react before spring planting.",
        },
        {
          type: "list",
          items: [
            "Soil pH controls nutrient availability — the most critical factor for plant nutrition.",
            "Most vegetables thrive in pH 6.0-7.0 where all 17 essential nutrients are available.",
            "N-P-K are macronutrients: Nitrogen for leaves, Phosphorus for roots/flowers, Potassium for overall health.",
            "Liebig's Law of the Minimum: growth is limited by the scarcest nutrient, not the most abundant.",
            "Always soil test before amending — over-liming causes more problems than it solves.",
            "Amend soil with lime (raise pH), sulfur (lower pH), or compost (improve structure and buffering).",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Extension EC 1478 - Soil Test Interpretation Guide",
            url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
            note: "Read your soil test: pH, CEC and nutrient ranges - the master key for crop nutrition planning.",
          },
          {
            label: "Missouri Extension G9077 - How to Get a Good Soil Sample",
            url: "https://extension.missouri.edu/publications/g9077",
            note: "Sampling the same way every time so your fertility decisions rest on comparable numbers.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Nutrition & Soil",
          passPercent: 60,
          questions: [
            {
              question: "Why is soil pH so important for crop production?",
              options: [
                "It prevents all soil-borne diseases",
                "It determines soil texture and drainage",
                "It determines soil temperature",
                "It controls the chemical availability of nutrients to plant roots",
              ],
              answerIndex: 3,
            },
            {
              question: "A tomato plant shows yellowing of its oldest lower leaves while new growth is green. What is most likely deficient?",
              options: [
                "Nitrogen — mobile nutrient moves from old leaves to new growth",
                "Calcium — causes blossom-end rot",
                "Phosphorus — causes purple leaf tinting",
                "Iron — affects new leaves first",
              ],
              answerIndex: 0,
            },
            {
              question: "What is Liebig's Law of the Minimum?",
              options: [
                "Plants need a minimum of 17 nutrients to grow",
                "Growth is limited by the scarcest available nutrient, not the most abundant",
                "Minimum tillage produces the best yields",
                "Crops need minimum spacing to thrive",
              ],
              answerIndex: 1,
            },
            {
              question: "A farmer's soil test shows pH 8.2. Which deficiency is most likely to appear?",
              options: [
                "Nitrogen deficiency",
                "Calcium deficiency",
                "Iron or zinc deficiency — locked out at high pH",
                "Phosphorus deficiency",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Container Gardening & Small-Space Farming",
      objectives: [
        "Remember — list the factors that make container growing succeed or fail.",
        "Understand — explain how pot size, media, and water interact.",
        "Apply — set up a container system for a crop with correct media and feeding.",
        "Analyze — diagnose common container failures: root-bound, salt build-up, waterlogging.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Not all varieties perform well in containers. The Plant Variety Database flags container-friendly varieties, which are bred for compact growth, shallow root systems, and productivity in confined spaces. Look for determinate tomatoes (set fruit all at once, then stop), bush beans (no trellis needed), dwarf peppers, and compact herbs. Container growing changes the physics of plant life — roots encounter temperature fluctuations 2-3× greater than in-ground, water evaporates faster from exposed surfaces, and nutrient reserves deplete rapidly in small volumes of media.",
        },
        {
          type: "paragraph",
          text: "Container size directly determines yield potential. The root zone volume limits how much the plant can forage for water and nutrients. A tomato in a 5-gallon bucket may produce 5-8 lb of fruit; the same variety in a 15-gallon fabric pot can produce 15-25 lb. The general rule is: the container diameter should be at least 1/3 the plant's mature spread. Match container size to plant needs: Small (6-8 inches / 15-20 cm): herbs, lettuce, radishes. Medium (10-14 inches / 25-35 cm): peppers, bush beans, carrots. Large (16-20 inches / 40-50 cm): tomatoes, squash, cucumbers. Extra-large (24+ inches / 60+ cm): fruit trees, large squash varieties.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=y1eXnlzXdBE",
          caption: "Container gardening \u2014 simple steps for growing food in small spaces.",
          summary: "Growing In The Garden shares 10 simple steps for container gardening. It shows how to grow food in small spaces with pots and the right soil.",
        },
        {
          type: "code",
          text: "CONTAINER GROWING - KEY NUMBERS\n\n6-8 in (15cm): Herbs, lettuce, radishes → Continuous harvest\n10-14 in (30cm): Peppers, bush beans, herbs → 2-5 lb per plant\n16-20 in (50cm): Tomatoes, squash, cucumbers → 8-20 lb per plant\n24+ in (60cm): Fruit trees, large vines → Variable\n\nSOIL MIX RECIPE (by volume):\n  1/3 peat moss or coco coir → moisture retention\n  1/3 perlite or pumice → drainage and aeration\n  1/3 compost or worm castings → nutrition and biology\n\nWATERING RULES:\n  Check daily (twice daily in summer above 85°F)\n  Water until 10-20% drains from bottom holes\n  Mulch surface with 1 inch of straw to reduce evaporation\n  Feed weekly with half-strength liquid fertilizer after 4 weeks",
        },
        {
          type: "note",
          tone: "info",
          text: "Vertical growing multiplies space efficiency. Trellis indeterminate tomatoes, cucumbers, and pole beans upward instead of letting them sprawl. A 4×8 ft raised bed with vertical trellises on the north side can produce 2-3× the yield of the same bed without vertical support, because light intercept and air circulation are both improved.",
        },
        {
          type: "list",
          items: [
            "Determinate (bush) tomatoes are best for containers — they set fruit all at once, then stop growing.",
            "Container volume directly limits yield — bigger containers produce more food per plant.",
            "Use a soil mix of 1/3 peat, 1/3 perlite, 1/3 compost for optimal drainage and nutrition.",
            "Containers dry out 2-3× faster than in-ground beds — check moisture daily.",
            "Trellis vining crops upward to multiply usable growing space by 2-3×.",
            "Add slow-release fertilizer at planting and supplement with liquid feed after 4 weeks.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Clemson HGIC - Container Vegetable Gardening",
            url: "https://hgic.clemson.edu/factsheet/container-vegetable-gardening/",
            note: "Potting mixes, container sizes, watering and fertilizing for vegetables grown in pots.",
          },
          {
            label: "UGA Extension C787 - Gardening in Containers",
            url: "https://fieldreport.caes.uga.edu/publications/C787/gardening-in-containers/",
            note: "Container selection, planting depth, drainage and feeding - small-space production made reliable.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Container Gardening",
          passPercent: 60,
          questions: [
            {
              question: "Why do determinate tomatoes perform better in containers than indeterminate varieties?",
              options: [
                "Indeterminate tomatoes cannot survive in containers at all",
                "Determinate tomatoes require no water",
                "Determinate tomatoes taste better",
                "Determinate varieties have compact growth and set fruit all at once, matching container constraints",
              ],
              answerIndex: 3,
            },
            {
              question: "A grower plants a tomato in a 5-gallon bucket and gets 6 lb of fruit. What would most likely increase yield?",
              options: [
                "Switching to a 15-gallon fabric pot with the same variety",
                "Reducing watering frequency",
                "Adding more perlite to the soil mix",
                "Moving the container to full shade",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the primary function of perlite in container soil mix?",
              options: [
                "Retains moisture for longer periods",
                "Provides drainage and aeration to prevent root rot",
                "Lowers soil pH for acid-loving plants",
                "Adds nitrogen to feed the plant",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should container surfaces be mulched?",
              options: [
                "Mulch prevents soil from blowing out of the container",
                "Mulch adds essential nutrients directly to leaves",
                "Mulch reduces surface evaporation and moderates root zone temperature",
                "Mulch eliminates the need for watering entirely",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Season Extension & Climate Control",
      objectives: [
        "Remember — name the main season-extension tools: row cover, hoop house, and greenhouse.",
        "Understand — explain how each tool shifts temperature and frost risk.",
        "Apply — choose an extension tool for a crop and season window.",
        "Evaluate — compare the cost of extension against the value of earlier or later produce.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Season extension is the practice of modifying the growing environment to start crops earlier in spring and harvest later into autumn (or even winter). The economic impact is significant: farms that extend their season by 6-8 weeks at each end can capture early-season and late-season premiums of 30-50% over commodity-season pricing, because they supply fresh produce when most competitors cannot. The three primary tools are cold frames, row covers, and high tunnels.",
        },
        {
          type: "paragraph",
          text: "Cold frames are bottomless boxes with transparent lids (glass or polycarbonate) that trap solar radiation via the greenhouse effect. They warm the soil and air inside by 10-20°F above ambient. Place them against south-facing walls to maximise reflected heat and block prevailing cold winds. Propping the lid open on warm days (above 60°F inside) prevents overheating — air temperatures inside an unventilated cold frame on a sunny day can exceed 100°F and kill transplants. Hotbeds add a 4-inch layer of fresh horse manure beneath the growing medium; microbial decomposition generates bottom heat for 3-4 weeks, enabling direct sowing 4-6 weeks before the last frost.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=6n9rhz1RxzY",
          caption: "Season extension \u2014 using row covers, cold frames, and cloches to protect crops.",
          summary: "GrowVeg shows how to extend the growing season. It covers row covers, cold frames, and cloches that protect crops from cold.",
        },
        {
          type: "paragraph",
          text: "Floating row covers (lightweight spunbond fabric at 0.5-1.0 oz/yd²) protect crops from frost while allowing 85-95% of light and rain through. They float directly on crops or are supported by wire hoops. Heavy-weight covers (1.5-2.0 oz/yd²) provide 4-8°F of frost protection and also serve as insect barriers against flea beetles, cabbage moths, and aphids. Low tunnels (wire or PVC hoops with plastic or fabric) create miniature greenhouses over beds, providing 8-15°F of frost protection and the most cost-effective season extension for row crops.",
        },
        {
          type: "code",
          text: "SEASON EXTENSION COMPARISON\n\nRow cover (light): 2-4°F protection, $30-50/bed, 2-3 week gain\nRow cover (heavy): 4-8°F protection, $60-100/bed, 3-4 week gain\nLow tunnel (plastic): 8-15°F protection, $50-80/bed, 4-6 week gain\nCold frame: 10-20°F protection, $100-300/bed, 6-8 week gain\nHigh tunnel: 15-25°F protection, $2-5/sq ft, 8-12 week gain\n\nCOLD FRAME MANAGEMENT:\n  Open lid when inside temp > 60°F (use a stick to prop)\n  Close lid before sunset on clear, cold nights\n  Ventilation prevents leggy seedlings reaching for light\n  Move hardening transplants outdoors progressively:\n    Week 1: Open 2 hrs/day → Week 2: 4 hrs → Week 3: 8 hrs → Week 4: overnight",
        },
        {
          type: "note",
          tone: "info",
          text: "Every farm has microclimates — areas that are warmer, cooler, windier, or more sheltered. South-facing slopes absorb more solar radiation. Valleys and low spots collect cold air that drains downhill (frost pockets). Stone walls and buildings radiate stored heat at night. Map your microclimates using a max/min thermometer placed at different locations over two weeks, and site your season extension structures in the warmest microclimates.",
        },
        {
          type: "list",
          items: [
            "Cold frames trap solar heat, extending the growing season by 6-8 weeks at each end.",
            "Place cold frames against south-facing walls for maximum reflected heat and wind protection.",
            "Heavy-weight row covers provide 4-8°F of frost protection and double as insect barriers.",
            "Low tunnels (hoops + plastic) provide 8-15°F of frost protection — the most cost-effective method.",
            "Always ventilate enclosed structures when inside temperature exceeds 60°F to prevent overheating.",
            "Map your microclimates with thermometers before deciding where to place extension structures.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Penn State Extension - High Tunnel Production",
            url: "https://extension.psu.edu/high-tunnel-production/",
            note: "How high tunnels extend the season, manage temperature and protect crops - the main season-extension tool.",
          },
          {
            label: "eOrganic - Introduction to High Tunnels",
            url: "https://eorganic.org/pages/18358/introduction-to-high-tunnels",
            note: "Planning a tunnel: siting, structure choices, ventilation and the microclimate you create.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Season Extension",
          passPercent: 60,
          questions: [
            {
              question: "Why must cold frames be vented on sunny days?",
              options: [
                "To prevent beneficial insects from being trapped",
                "To equalize pressure with the outside atmosphere",
                "To let rain in for natural watering",
                "Air temperatures can exceed 100°F and kill transplants inside an unventilated frame",
              ],
              answerIndex: 3,
            },
            {
              question: "Which season extension method provides the most frost protection at the lowest cost per bed?",
              options: [
                "Low tunnel with plastic over hoops",
                "Cold frame with glass lid",
                "Lightweight floating row cover",
                "Hotbed with fresh manure",
              ],
              answerIndex: 0,
            },
            {
              question: "What is a 'frost pocket' and why does it matter for crop placement?",
              options: [
                "A container that collects frost — needs insulation",
                "A low-lying area where cold air drains and settles, creating a microclimate 2-3°F colder than surrounding slopes",
                "A pocket of frost-resistant seeds stored for emergencies",
                "A cold frame that has lost its insulation",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the purpose of the hardening-off process for transplants?",
              options: [
                "To compact the potting mix so the plant is more stable",
                "To harden the soil around the roots",
                "To gradually acclimate indoor-grown seedlings to outdoor conditions (wind, UV, temperature swings) over 1-2 weeks",
                "To apply a protective chemical coating to the leaves",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
