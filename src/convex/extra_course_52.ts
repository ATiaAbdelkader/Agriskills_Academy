import type { CourseModule } from "./schema";

export type ExtraCourse = {
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  tags: string[];
  modules: CourseModule[];
};

export const extraCourse52: ExtraCourse = {
  title: "Snail Farming (Heliculture)",
  description: "Learn to raise snails for profit — a low-cost, high-margin protein source. Master housing, breeding, feeding, harvesting, and marketing snails and snail products.",
  category: "Innovative & Specialty Farming",
  duration: "6 weeks",
  difficulty: "Beginner",
  priceCents: 0,
  durationMinutes: 37,
  order: 52,
  instructor: "Dr. Fatima Benali",
  instructorTitle: "Academy Instructor",
  tags: ["snails", "heliculture", "escargot", "protein", "low-cost"],
  modules: [
    {
      title: "Introduction to Heliculture",
      objectives: [
        "Remember — describe snail farming and the main commercial species.",
        "Understand — explain the market demand for escargot and snail products.",
        "Apply — assess whether heliculture fits a site and a market.",
        "Evaluate — judge the profitability claims commonly made about snail farming.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Why Farm Snails?\nHeliculture (snail farming) is one of the lowest-cost, highest-margin livestock operations in the world. With startup costs as low as $200 and feed sourced primarily from vegetable waste, snails convert kitchen scraps and garden greens into premium protein at remarkable efficiency.\n\nKey Advantages:\n- Startup cost: $200-2,000 (lowest of any livestock)\n- Feed conversion: 6-10 kg feed per 1 kg meat (better than poultry at 2:1)\n- Feed sources: Vegetable waste, leafy greens, moringa (near-zero cost)\n- Space requirement: 1,000 snails in 5-10m²\n- Labor: 1-2 hours/day for 1,000 snails\n- Climate: Adaptable from tropical to temperate (with winter management)\n- Water: Minimal (misting only, 2-3 liters/day for 1,000 snails)\n- Environmental impact: Negligible (no methane, no runoff)\n\nFive Snail Products:\n1. Meat: Premium protein source ($15-40/kg fresh, $30-80/kg processed)\n2. Snail eggs (ttielles): West African delicacy ($50-150/kg)\n3. Snail slime (mucus): High-value cosmetics ingredient ($100-1,000/kg)\n4. Shells: Calcium supplement, craft material, garden amendment ($5-20/kg)\n5. Manure: Organic fertilizer rich in nitrogen and calcium\n\nCommercial Snail Species:\n- Giant African Land Snail (Achatina fulica): Fastest growth, 8-12 months to market size, up to 200g live weight\n- Archachatina marginata (Giant West African): Largest species, up to 300g, premium meat\n- Helix pomatia (Burgundy/European snail): French escargot standard, $20-40/kg, slower growth\n- Helix aspersa (Petit-gris/Garden snail): Smallest, 15-25g, high demand in Europe\n- Achatina achatina (Tiger snail): Very large, 200-400g, popular in West Africa\n\nGlobal Market:\n- Market size: $1.5 billion industry (2024), growing 6-8% annually\n- Leading producers: Nigeria (150,000 tons/yr), Ghana, China, France\n- France alone: 30,000 tons imported annually for escargot\n- US demand: Growing 10-15% annually (African, Caribbean, French cuisine)\n- Premium: Organic/free-range snails command 40-80% price premium\n- Import dependency: Europe imports 80%+ of escargot from Africa and Turkey",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Tn4DLCRxFCQ",
          caption: "Snail farming — a beginner's guide to success in heliculture.",
          summary: "A beginner's guide to snail farming, also called heliculture. It covers what you need to start and how to succeed.",
        },
        {
          type: "paragraph",
          text: "Getting Started — Site Selection & Setup\nEssential Equipment:\n1. Enclosure: Wire mesh cage, greenhouse, or dedicated pen (1m high walls)\n2. Substrate: Soil + leaf litter mix (5-10cm deep, 60% soil + 40% organic matter)\n3. Shelter: Coconut shells, terracotta tiles, or PVC pipe sections (1 per 10-15 snails)\n4. Feeding trays: Shallow ceramic or plastic dishes (prevents substrate contamination)\n5. Misting system: Manual spray bottle or automated timer-based misting\n6. Thermometer/hygrometer: Monitor temperature and humidity daily\n7. Mesh/netting: Predator protection (birds, rats, toads)\n8. Calcium source: Crushed eggshells or oyster shell powder (always available)\n\nScale Reference:\n- Starter (100 snails): 1-2m² in a container or small pen — $200-500\n- Small farm (1,000 snails): 5-10m² dedicated pen — $1,000-5,000\n- Medium farm (10,000 snails): 50-100m² with greenhouse — $5,000-20,000\n- Commercial (100,000+ snails): 500m²+ with climate control — $20,000-100,000\n\nSite Selection Criteria:\n- Shaded location: Partial shade (50-70%), avoid direct afternoon sun\n- Drainage: Slight slope for water runoff (snails drown in standing water)\n- Accessibility: Easy to reach for daily feeding and monitoring\n- Predator-free: Away from poultry, ducks, rats, toads\n- Water access: For misting and cleaning\n- Odor management: Away from residential neighbors (fresh snail farms have minimal odor)\n\nClimate Requirements:\n- Optimal temperature: 20-30°C (68-86°F)\n- Humidity: 70-90% RH (relative humidity)\n- Rainfall: Adequate natural humidity or supplement with misting\n- Direct sun protection: Shade cloth (50-70% shade)\n- Frost protection: Critical — snails die below 5°C for extended periods\n\nRegulatory Considerations:\n- Check local regulations (some regions restrict Giant African Snail as invasive)\n- Food safety permits for meat sales\n- Organic certification if marketing as organic\n- Export permits for international sales",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NAL - Snail Farming",
              url: "https://www.nal.usda.gov/farms-and-agricultural-production-systems/snail-farming",
              note: "Heliciculture definition, species overview and nutritional value.",
            },
            {
              label: "Wikibooks - Heliciculture/Farming Snails",
              url: "https://en.wikibooks.org/wiki/Heliciculture/Farming_Snails",
              note: "Practical guide: 59-75F, 75-95% humidity, escape-proof enclosures.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What makes snail farming one of the lowest-cost livestock operations?", options: ["Snails eat only meat", "Near-zero feed cost from vegetable waste, minimal space and water needs", "Snails require expensive equipment", "Snails need large pastures"], answerIndex: 1 },
          { question: "What is the optimal humidity range for most commercial snail species?", options: ["20-40% RH", "50-60% RH", "70-90% RH", "95-100% RH"], answerIndex: 2 },
          { question: "Which snail product commands the highest price per kilogram?", options: ["Fresh snail meat ($15-40/kg)", "Snail shells ($5-20/kg)", "Snail slime/mucus ($100-1,000/kg)", "Snail manure ($2-5/kg)"], answerIndex: 2 },
          { question: "Why is shade critical in snail farm site selection?", options: ["Snails need darkness to eat", "Direct afternoon sun causes heat stress and dehydration above 35°C", "Shade attracts more snails", "UV light kills beneficial bacteria"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Housing & Environment",
      objectives: [
        "Remember — list the housing options: pens, greenhouses, and indoor units.",
        "Understand — explain how temperature, humidity, and soil set snail health.",
        "Apply — set up a snail enclosure with correct substrate and shade.",
        "Analyze — diagnose the causes of mortality in an enclosure.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Enclosure Design — Three Main Systems\n\n1. Indoor Pen System (Best Environmental Control)\n   - Concrete or wooden walls, 1m high minimum\n   - Wire mesh top for ventilation and predator protection\n   - Floor: Concrete with drainage or raised wire mesh\n   - Size: 10-50m² per 5,000-10,000 snails\n   - Advantages: Year-round production, climate control, predator-proof\n   - Cost: $15-30/m² to build\n   - Best for: Cold climates, commercial operations\n\n2. Greenhouse Pen (Optimal Balance)\n   - Modified greenhouse structure with climate control\n   - Natural light with shade cloth options\n   - Temperature: 18-30°C maintained via ventilation\n   - Humidity: Automatic misting systems\n   - Size: 50-200m² common\n   - Advantages: Extended growing season, natural light, scalable\n   - Cost: $30-60/m² to build\n   - Best for: Medium to large operations in temperate climates\n\n3. Outdoor Pen (Budget Entry Point)\n   - Fenced area with shade cloth or natural tree canopy\n   - Natural soil substrate with leaf litter\n   - Weather-dependent production\n   - Predator risk: Higher (birds, rats, toads)\n   - Size: 20-100m² typical\n   - Advantages: Lowest cost, natural environment\n   - Cost: $5-15/m²\n   - Best for: Small-scale, tropical/warm climates\n\nSubstrate Setup (Critical for Health):\n- Base layer: 3-5cm coarse sand or gravel (drainage)\n- Main layer: 5-10cm soil-organic mix (60% garden soil + 40% leaf litter/compost)\n- Surface: Fresh leaves and vegetable trimnals (daily renewal)\n- pH: Slightly alkaline (7.0-8.0) — add lime if acidic\n- Replace: Full substrate replacement every 3-6 months\n- Moisture: Damp, not waterlogged (squeeze test — damp cloth, no dripping)\n- Calcium enrichment: Add crushed eggshells or limestone grit to substrate\n\nShelter Design (Hiding Spots):\n- Coconut shells with 2cm entry hole: Natural, cheap ($0.10-0.50 each)\n- Terracotta tiles propped on bricks: Durable, thermal mass\n- PVC pipe sections (5cm diameter, 15cm long): Easy to clean\n- Plastic storage containers with entry holes: High capacity\n- Density: 1 shelter per 10-15 snails (snails cluster at night)\n- Placement: Evenly distributed across enclosure floor\n\nHumidity Management System:\n- Manual: Spray bottle misting 2-3 times daily ($10 investment)\n- Semi-automated: Timer-based misting (4-6 cycles/day, $50-200)\n- Fully automated: Mist system with humidity sensor ($500-2,000)\n- Supplementary: Wet burlap draped over shelters (evaporative cooling)\n- Water dishes: Shallow (2cm deep), non-tip design, change daily\n- Target: 70-90% RH measured at substrate level\n- Warning: >95% RH promotes fungal growth and shell softening",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jaAKDacmzMs",
          caption: "Fixing a large snail farm with a concrete pen housing system.",
          summary: "A visit to a large snail farm to fix a concrete pen housing system. It shows how to correct a badly built snail pen.",
        },
        {
          type: "paragraph",
          text: "Temperature & Light Management\n\nTemperature Requirements:\n- Optimal range: 20-30°C (68-86°F)\n- Below 15°C: Snails enter estivation (summer dormancy) or hibernation\n- Above 35°C: Heat stress, lethal within hours without shade/water\n- Daily variation: ±5°C is acceptable and natural\n- Night temperature: Can drop 3-5°C below daytime (natural rhythm)\n\nHeating for Cold Climates:\n- Heat mats: Thermostatically controlled under enclosure floor ($30-100)\n- Ceramic heat emitters: Radiation heat without light ($25-50)\n- Greenhouse heaters: Forced-air or radiant ($200-1,000)\n- Insulation: Straw bales, bubble wrap, polystyrene ($50-200)\n- Target: Maintain above 15°C during active season\n\nLighting:\n- Photoperiod: 12 hours light / 12 hours dark (natural or artificial)\n- Avoid direct sunlight (causes overheating and desiccation)\n- UVB light: Beneficial for calcium metabolism and shell strength\n- Supplemental LED: Low-cost option for indoor systems ($20-50)\n- Natural light preferred: Greenhouse or shaded outdoor pens\n\nSeasonal Management Calendar:\n- Spring (March-May): Active feeding resumes, breeding begins, increase feeding\n- Summer (June-August): Peak activity, watch for heat stress, maximum egg production\n- Autumn (September-November): Increased feeding, egg laying peaks, prepare for winter\n- Winter (December-February): Dormancy management, reduce feeding, maintain minimum temperature\n\nCold Climate Winter Strategies:\nOption A: Indoor overwintering — Move all snails to heated indoor space, maintain 18-22°C, continue breeding\nOption B: Managed dormancy — Allow natural hibernation in insulated pen at 8-12°C, snails seal shell opening with epiphragm, survive 3-4 months without food\nOption C: Seasonal production — Hatch in spring, harvest in autumn, rest farm in winter (simplest for beginners)\n\nHumidity-Temperature Balance:\n- High temp + low humidity = rapid dehydration (danger zone)\n- High humidity + low temp = fungal infection risk\n- Ideal: 22-28°C with 75-85% RH\n- Monitor daily: Thermometer + hygrometer at substrate level",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA NAL - Snail Farming (housing section)",
              url: "https://www.nal.usda.gov/farms-and-agricultural-production-systems/snail-farming",
              note: "Invasive-species precautions and enclosure requirements.",
            },
            {
              label: "Molluscs.at - Snail Cultivation",
              url: "https://www.molluscs.at/gastropoda/terrestrial/helix/cultivation.html",
              note: "European species management: Cornu aspersum and Helix pomatia.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What happens to snails when temperature drops below 15°C for extended periods?", options: ["They immediately die", "They breed more aggressively", "They become more active", "They enter estivation or hibernation and stop eating"], answerIndex: 3 },
          { question: "What is the recommended shelter density in a snail enclosure?", options: ["1 shelter per 10-15 snails", "1 shelter per 50-100 snails", "No shelters needed", "1 shelter per 2-3 snails"], answerIndex: 0 },
          { question: "Why should substrate not be waterlogged?", options: ["Snails prefer dry conditions", "Standing water causes drowning and fungal growth", "Waterlogged substrate attracts predators", "Snails cannot digest wet food"], answerIndex: 1 },
          { question: "What is the simplest winter strategy for beginner snail farmers in cold climates?", options: ["Increasing feed during winter", "Heating the enclosure to 30°C", "Seasonal production — hatch spring, harvest autumn, rest in winter", "Moving snails outdoors for hibernation"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Breeding & Hatchery",
      objectives: [
        "Remember — describe snail reproduction and egg laying.",
        "Understand — explain why controlled breeding improves productivity.",
        "Apply — run a breeding cycle with correct soil and moisture for egg deposition.",
        "Evaluate — judge when to buy breeders versus rear your own.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Snail Biology & Reproduction\n\nHermaphroditic Reproduction:\n- Each snail has both male and female reproductive organs\n- However, most species still require a partner for cross-fertilization\n- Both snails lay eggs after mating (doubled productivity)\n- Mating takes 2-6 hours (circling behavior → mutual sperm exchange)\n- After mating, both snails will lay eggs within 1-3 weeks\n\nBreeding Conditions:\n- Minimum age: 6-12 months (varies by species)\n- Minimum size: 5-8cm shell diameter\n- Temperature: 20-25°C optimal (above 20°C triggers breeding behavior)\n- Humidity: 80-90% RH (higher than maintenance level)\n- Nutrition: Calcium-rich diet for egg shell formation\n- Photoperiod: 12+ hours light triggers reproductive hormones\n- Population density: 5-10 snails per m² (too dense = stress, too sparse = hard to find mates)\n\nMating Behavior Timeline:\n1. Courtship: 30-60 minutes of circling and following\n2. 'Love dart': Some Helix species shoot calcium dart to stimulate partner\n3. Copulation: Mutual sperm exchange (2-6 hours)\n4. Separation: Both snails separate and rest\n5. Egg development: 7-14 days internal development\n6. Egg laying: Snails dig 2-5cm holes in moist soil\n7. Clutch size: 100-500 eggs per clutch (species dependent)\n8. Annual production: 2-6 clutches per year per snail\n\nEgg Laying:\n- Snails seek soft, moist soil for egg deposition\n- Dig holes 2-5cm deep using foot muscle\n- Lay eggs in clusters (50-500 per clutch)\n- Cover eggs with soil for protection\n- Eggs: White, round, 3-5mm diameter (like tiny pearls)\n- Incubation period: 14-30 days (temperature dependent)\n- Higher temperature = faster hatching (but not above 30°C)\n\nHatchling Development:\n- Tiny snails emerge at 2-3mm shell diameter\n- Shell is transparent and very fragile\n- Yolk sac provides nutrition for first 3-5 days\n- Begin eating finely chopped vegetables within 24 hours of hatching\n- Growth rate: 1-3mm per week (first 3 months)\n- Reach market size (5-8cm) in 6-12 months depending on species and conditions",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zbVHX2MjufQ",
          caption: "Snail eggs — incubation and hatching made easy.",
          summary: "A guide to incubating and hatching snail eggs. It shows how to care for eggs until they hatch.",
        },
        {
          type: "paragraph",
          text: "Hatchery Management — Maximizing Survival\n\nEgg Collection Protocol:\n- Check breeding pen soil weekly for egg clusters (look for disturbed soil)\n- Carefully excavate eggs using small spoon or brush\n- Place eggs in incubation container (do not bury — just place on moist surface)\n- Handle gently — eggs are fragile and temperature-sensitive\n- Record: Date, parent ID, clutch size, expected hatch date\n\nIncubation Setup:\n- Container: Plastic tub with mesh lid (ventilation critical)\n- Substrate: 3-5cm moist vermiculite or coconut coir (not garden soil — mold risk)\n- Moisture: Damp but not wet (squeeze test)\n- Temperature: 25-28°C optimal (hatching rate drops 20% below 20°C)\n- Duration: 14-30 days depending on temperature and species\n- Ventilation: Mesh lid prevents mold while maintaining humidity\n- Do not disturb: Opening container disrupts humidity equilibrium\n\nHatchling Rearing:\n- Container: Small plastic tubs (20cm × 30cm × 15cm high)\n- Substrate: 2-3cm moist coconut coir + crushed eggshell\n- Density: 50-100 hatchlings per tub (do not overcrowd)\n- Feed: Finely chopped cucumber, lettuce, moringa leaves\n- Feed preparation: Cut to 5mm pieces (hatchlings cannot chew large pieces)\n- Feeding frequency: Daily (small amounts, remove uneaten within 12 hours)\n- Calcium: Dust food with fine eggshell powder daily\n- Growth rate: 1mm per week in first 3 months\n- Transfer to main pen: When shell reaches 2-3cm diameter (usually 8-12 weeks)\n\nSurvival Rate Benchmarks:\n- Egg to hatchling: 70-90% (temperature and humidity critical)\n- Hatchling to juvenile (3 months): 50-70% (predation, disease, nutrition)\n- Juvenile to adult (6-8 months): 80-90% (most robust stage)\n- Overall egg-to-market: 30-55% (improves significantly with experience)\n\nBreeding Stock Selection (Selective Breeding Program):\n- Select largest, fastest-growing snails from each generation\n- Criteria: Shell size, growth rate, shell color/shape, feeding activity\n- Avoid: Cracked shells, slow growers, inactive snails\n- Maintain breeding population: 50-200 snails for a commercial farm\n- Replace breeding stock every 2-3 years (genetic vigor declines)\n- Record keeping: Track parentage, growth rates, egg production per snail\n- Genetic diversity: Maintain at least 10 unrelated bloodlines\n\nCommon Breeding Problems:\n- No egg laying: Temperature too low, insufficient calcium, snails too young\n- Low hatch rate: Humidity too low/high, temperature fluctuation, fungal infection\n- High hatchling mortality: Predation, desiccation, overfeeding (mold on food)\n- Shell deformities: Calcium deficiency, poor nutrition, overcrowding",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMC - Standardized protocol for laboratory rearing and breeding of snails",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12558528/",
              note: "Egg laying, hatching and survival monitoring protocols.",
            },
            {
              label: "Heliciculture - Wikipedia lifecycle & reproduction",
              url: "https://en.wikipedia.org/wiki/Heliciculture",
              note: "Reproductive biology, hermaphroditism and egg clutch management.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why are snails described as hermaphroditic yet still need a partner to reproduce?", options: ["They change gender seasonally", "They have both organs but most species require cross-fertilization for viable eggs", "Only one organ functions at a time", "They need a partner for emotional reasons"], answerIndex: 1 },
          { question: "What is the optimal incubation temperature for snail eggs to maximize hatch rate?", options: ["38-40°C", "32-35°C", "25-28°C", "15-18°C"], answerIndex: 2 },
          { question: "What is the overall egg-to-market survival rate for a beginner snail farmer?", options: ["80-95%", "60-75%", "30-55%", "10-20%"], answerIndex: 2 },
          { question: "How many unrelated bloodlines should a commercial breeding program maintain?", options: ["20+ bloodlines", "At least 10 bloodlines", "5-7 bloodlines", "2-3 bloodlines"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Feeding & Nutrition",
      objectives: [
        "Remember — list the foods snails eat at each stage.",
        "Understand — explain how calcium and moisture drive shell and growth.",
        "Apply — feed a balanced diet with correct calcium supplementation.",
        "Analyze — diagnose slow growth and shell defects from feeding causes.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Snail Nutritional Requirements\nSnails are herbivorous detritivores with specific dietary needs for optimal growth and shell development.\n\nCore Nutritional Targets:\n- Protein: 12-15% of diet (for body growth)\n- Calcium: 2-4% of diet (critical for shell — 40% of shell is calcium carbonate)\n- Moisture: >80% (from fresh vegetables, prevents dehydration)\n- Fiber: 5-10% (aids digestion)\n- Vitamins: A, D, E (D essential for calcium absorption)\n- Energy: Low metabolic needs — snails are cold-blooded, efficient converters\n\nFive Feed Categories:\n\n1. Leafy Greens (Primary Feed — 60-70% of diet)\n   - Lettuce, cabbage, kale, spinach, Swiss chard\n   - Cassava leaves, sweet potato leaves (tropical)\n   - Moringa leaves: Exceptional nutrition (27% protein, high calcium, iron)\n   - Banana leaves and young shoots\n   - Dandelion leaves: Natural calcium source\n   - Avoid: Rhubarb leaves (toxic oxalates)\n\n2. Vegetables (Supplementary — 15-20% of diet)\n   - Cucumber, zucchini, carrot, pumpkin\n   - Sweet potato, yam, cassava\n   - Green beans, peas, corn\n   - Avoid: Onions, garlic (repellent/toxic)\n\n3. Fruits (Treats — 5-10% of diet)\n   - Banana, papaya, mango, watermelon\n   - Apple, pear, melon\n   - Avoid: Citrus (too acidic, can erode shells)\n   - Limit: Fruits are high in sugar (fermentation risk)\n\n4. Calcium Sources (Always Available — separate dish)\n   - Crushed eggshells: Best source, free from kitchen waste\n   - Oyster shell powder: Commercial option ($5-10/kg)\n   - Limestone/grit: Garden lime (food grade)\n   - Cuttlefish bone: Natural, preferred by many species\n   - Wood ash: Small amounts (also raises pH)\n   - Charcoal: Activated charcoal aids digestion\n\n5. Protein Supplements (Occasional — 5% of diet)\n   - Fish meal or dried fish (small amounts)\n   - Soybean meal (soaked to soften)\n   - Chicken layer feed (crushed, small amounts)\n   - Spirulina powder: Premium protein source\n   - Frequency: 2-3 times per week\n\nFeeding Protocol:\n- Timing: Late afternoon or evening (snails are nocturnal feeders)\n- Amount: 10-15% of snail body weight per feeding\n- For 1,000 snails averaging 30g: 3-4.5 kg feed per day\n- Method: Place on feeding trays or directly on substrate\n- Remove: Uneaten food after 24 hours (prevents mold and flies)\n- Water: Shallow dish always available, change daily\n- Cost: $2-5/day for 1,000 snails (using farm waste and garden greens)",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=SD6w2qgliws",
          caption: "The best food for snails for quick growth.",
          summary: "A video on the best food for snails and quick growth. It covers feeds for snail farming.",
        },
        {
          type: "paragraph",
          text: "Cost-Effective Feed Production & Management\n\nGrowing Your Own Feed:\n- Moringa trees: Plant 10-20 trees, harvest leaves every 3-4 weeks, $0 cost after planting\n- Sweet potato vines: Rapid spreading, continuous leaf harvest\n- Banana plants: Leaves + peels, tropical staple\n- Compost: Kitchen waste → compost → attract insects (bonus protein)\n- Duckweed: Grows in small ponds, 25-45% protein, excellent supplement\n- Banana trunk: Cut cross-sections placed in pen — snails graze for days\n\nFeed Preparation:\n1. Wash all vegetables thoroughly (remove pesticide residue)\n2. Chop into 2-5cm pieces (snails cannot chew large pieces)\n3. Dust with crushed eggshell powder (calcium enrichment)\n4. Rotate feed types for balanced nutrition\n5. Mix moringa leaves into other feed (palatability bridge)\n\nSigns of Good Nutrition:\n✓ Active feeding — snails emerge within 30 minutes of feeding time\n✓ Healthy shell growth — smooth, strong, consistent color\n✓ Regular egg production — 2-4 clutches per year per snail\n✓ Good body color — consistent, species-typical pigmentation\n✓ Consistent growth — 1-3mm shell growth per week in juveniles\n✓ Active mating behavior during breeding season\n\nSigns of Poor Nutrition:\n✗ Thin, brittle shells — calcium deficiency (add more eggshells/limestone)\n✗ Slow growth — protein deficiency (add fish meal, moringa, spirulina)\n✗ Reduced egg production — multiple factors (temperature, nutrition, stress)\n✗ Lethargy — possible illness or environmental stress\n✗ Shell discoloration — mineral deficiency or pH imbalance\n✗ Shell erosion — acidic conditions or insufficient calcium\n\nSeasonal Feed Adjustments:\n- Summer: Increase water-rich vegetables (cucumber, watermelon), provide shade\n- Winter: Reduce feeding during dormancy, no feeding when temperature <15°C\n- Rainy season: More leafy greens (abundant, fresh)\n- Dry season: More water-rich vegetables, increase misting\n- Breeding season: Increase calcium and protein (egg production demands)\n\nFeed Cost Calculation (1,000 snails):\n- Moringa leaves (free, homegrown): $0\n- Kitchen/garden waste: $0\n- Market vegetables (supplement): $30-60/month\n- Calcium supplements: $5-10/month\n- Fish meal supplement: $10-20/month\n- Total: $45-90/month for 1,000 snails ($0.045-0.09/snail/month)\n- Revenue at harvest: 700 market snails × 30g × $20/kg = $420\n- Feed cost ratio: 10-15% of revenue (excellent for livestock)",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Rygało-Galewska 2023 - Calcium and magnesium on snail growth",
              url: "https://www.mdpi.com/2077-0472/13/11/2055",
              note: "Dietary calcium (10.35%) vs magnesium effects on growth and mortality.",
            },
            {
              label: "Edible Snail Production in Europe (open access)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9597773/",
              note: "Feed composition, calcium metabolism and commercial production data.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Why is calcium the most critical mineral in a snail's diet?", options: ["Calcium improves meat flavor", "Snails use calcium for temperature regulation", "It helps snails move faster", "40% of a snail's shell is calcium carbonate — without adequate calcium, shells become thin and brittle"], answerIndex: 3 },
          { question: "Why should uneaten food be removed from the snail pen after 24 hours?", options: ["Decaying food promotes mold growth and attracts flies and predators", "Old food changes the humidity", "Snails will refuse to eat near old food", "Snails prefer fresh food only"], answerIndex: 0 },
          { question: "What is the approximate feed cost per snail per month for a well-managed farm?", options: ["$0.50-1.00", "$0.045-0.09", "$2.00-5.00", "$10.00-20.00"], answerIndex: 1 },
          { question: "Which plant is highlighted as the single best feed crop for snail nutrition?", options: ["Lettuce", "Cabbage", "Moringa", "Banana"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Harvesting & Processing",
      objectives: [
        "Remember — describe when and how to harvest snails.",
        "Understand — explain the purging and fasting steps before processing.",
        "Apply — purge, clean, and process snails to food standard.",
        "Evaluate — choose between live, frozen, and prepared markets.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvest Timing & Methods\n\nWhen to Harvest:\n- Size: 5-8cm shell diameter (market standard)\n- Age: 6-12 months from hatching (species dependent)\n- Live weight: 30-80g per snail (varies by species)\n- Shell quality: Thick, smooth, no cracks — indicates good calcium nutrition\n\nSelective Harvesting (Recommended):\n- Pick largest snails from each pen\n- Leave 10-20% as breeding stock for next generation\n- Harvest at dawn or dusk when snails are active on surfaces\n- Method: Hand-pick from leaves, walls, and shelters\n- Yield: 60-80% of population marketable per harvest cycle\n- Can harvest 2-3 times per year with restocking between harvests\n\nComplete Harvest:\n- Collect all market-size snails\n- Leave only breeding stock in separate section\n- Best for: Seasonal production model (hatch → grow → harvest → rest)\n\nPre-Harvest Purging (Critical for Quality):\n- Stop feeding 3-5 days before harvest\n- Snails purge their digestive system naturally\n- Provide only clean water during purge period\n- Keep in clean, empty containers during purge\n- Result: Cleaner meat, no gut contents, better taste and shelf life\n- Purging duration: 3 days minimum, 5 days optimal\n\nPost-Harvest Live Storage:\n- Temperature: 10-15°C (cool, not cold)\n- Humidity: 80-85% RH\n- Ventilation: Air holes in container, no sealed bags\n- Duration: 7-14 days maximum\n- Do NOT refrigerate below 5°C (kills snails)\n- Do NOT freeze live snails\n- Feed: No food during live storage\n- Sorting: Grade by size for consistent pricing",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=D9fS0IAQRok",
          caption: "How snails are farmed, harvested and processed.",
          summary: "A look at how snails are farmed, harvested, and processed. It shows the steps from farm to product.",
        },
        {
          type: "paragraph",
          text: "Processing Methods & Value-Added Products\n\n1. Fresh Snail Meat (Highest Volume)\n   - Extraction: Insert fork or flat needle into shell, twist and pull meat\n   - Remove intestinal tract (dark string-like organ)\n   - Wash thoroughly: Rinse 3-4 times in clean water with salt (removes slime)\n   - Blanch: 30 seconds in boiling water ( loosens grip, cleans)\n   - Final rinse: Cold water, drain completely\n   - Fresh shelf life: 2-3 days refrigerated (2-4°C)\n   - Frozen shelf life: 6-12 months (-18°C)\n   - Price: $15-40/kg fresh, $25-50/kg frozen\n\n2. Canned Escargot (Premium Market)\n   - Process: Extract → clean → blanch → pack in garlic butter or brine\n   - Sterilize: Pressure canning at 115°C for 30-40 minutes\n   - Shelf life: 2-3 years unopened\n   - Price: $15-40 per can (6-12 snails per can)\n   - Market: French restaurants, gourmet food stores\n\n3. Snail Eggs (Ttielles — West African Delicacy)\n   - Harvest from breeding soil before hatching (7-14 days after laying)\n   - Sift through soil to separate eggs\n   - Wash gently in clean water\n   - Package in small containers with moist tissue\n   - Price: $50-150/kg (fresh), $100-250/kg (processed)\n   - Market: African and Caribbean restaurants, specialty food stores\n\n4. Snail Slime / Mucus (Highest Value per kg)\n   - Extraction method: Stress with salt/vinegar solution → collect mucus\n   - Purification: Filtration, centrifugation, preservation\n   - Drying: Spray dry or freeze dry into powder\n   - Active compounds: Glycoprotein, allantoin, glycolic acid\n   - Cosmetics use: Anti-aging creams, wound healing, skin brightening\n   - Price: $100-1,000/kg (depending on purity)\n   - Market: Cosmetics manufacturers, pharmaceutical companies\n\n5. Snail Shell Products\n   - Calcium supplement: Clean, grind, encapsulate ($5-15/kg)\n   - Craft material: Painted, decorated, jewelry ($10-30/kg)\n   - Garden amendment: Crushed shells for calcium-rich soil ($3-8/kg)\n   - Animal feed additive: Calcium supplement for poultry ($3-5/kg)\n\nValue Chain Summary:\n| Product          | Processing Level | Price Range    | Margin  | Market Difficulty |\n|-----------------|-----------------|---------------|---------|-------------------|\n| Live whole       | Minimal          | $10-20/kg     | 40-60%  | Low               |\n| Fresh meat       | Moderate         | $15-40/kg     | 50-70%  | Low-Medium        |\n| Canned escargot  | High             | $15-40/can    | 60-75%  | Medium            |\n| Snail eggs       | Moderate         | $50-150/kg    | 65-80%  | Medium            |\n| Snail slime      | High             | $100-1,000/kg | 75-90%  | High              |",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "HobbyFarms - Escargot Farming, or Heliciculture",
              url: "https://www.hobbyfarms.com/escargot-farming-or-heliciculture/",
              note: "Harvest timing, pen design and basic processing.",
            },
            {
              label: "Starting Snail Farming in the USA",
              url: "https://www.efinancialmodels.com/starting-snail-farming-in-the-usa/",
              note: "Species selection, climate control and market entry.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the purpose of purging snails for 3-5 days before harvest?", options: ["To kill parasites", "To make shells easier to remove", "To make snails grow larger", "To purge the digestive system for cleaner, better-tasting meat"], answerIndex: 3 },
          { question: "What is the maximum safe temperature for storing live snails?", options: ["0-5°C", "10-15°C", "20-25°C", "30-35°C"], answerIndex: 1 },
          { question: "Which snail product commands the highest price per kilogram?", options: ["Snail slime/mucus", "Snail eggs", "Fresh snail meat", "Canned escargot"], answerIndex: 0 },
          { question: "How many times can you typically harvest from the same snail population per year?", options: ["Once", "2-3 times", "5-6 times", "12 times (monthly)"], answerIndex: 1 }
        ] },
      ],
    },
    {
      title: "Business & Marketing",
      objectives: [
        "Remember — list the snail product market channels.",
        "Understand — explain the cost drivers of a heliculture operation.",
        "Apply — build a simple production and revenue model.",
        "Create — design a market plan for live or processed snails.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Business Models & Revenue Analysis\n\nModel 1: Fresh Snail Sales (Entry-Level)\n- Sell live snails or fresh meat to local market\n- Revenue: $10-20/kg live, $15-40/kg meat\n- Volume needed: 500+ kg/year for meaningful income\n- Processing: Minimal (extraction + cleaning)\n- Margin: 40-60% after production costs\n- Risk: Low (direct sales, perishable product)\n- Best for: Beginners building experience and customer base\n\nModel 2: Processed Products (Mid-Margin)\n- Canned escargot: $15-40/can (6-12 snails)\n- Frozen prepared snails: $25-50/kg\n- Dried snail meat: $30-60/kg\n- Snail paste/pâté: $30-60/kg\n- Equipment: Canning line ($5,000-20,000), freezer ($2,000-5,000)\n- Margin: 60-75% (processing adds significant value)\n- Best for: Established farms with processing capability\n\nModel 3: Premium Niche Products (Highest Margin)\n- Snail eggs: $50-150/kg (West African market)\n- Snail slime cosmetics: $100-1,000/kg\n- Organic/free-range certified: +40-80% premium\n- Requires: Specialized processing, certifications, buyer relationships\n- Margin: 70-90% (niche premium)\n- Best for: Farms with cosmetics/pharma buyer connections\n\nModel 4: Breeding Stock Sales (Recurring Revenue)\n- Sell juvenile snails (2-3cm) to new farmers: $0.50-2.00/snail\n- Sell breeding pairs: $5-15/pair\n- Include: Training manual, ongoing support\n- Revenue potential: $5,000-20,000/year (supplemental)\n- Best for: Experienced farmers with established breeding programs\n\nModel 5: Agritourism & Education (Supplementary)\n- Farm tours: $20-50/person (1-2 hours)\n- Snail farming workshops: $50-150/person (half-day)\n- School field trips: $10-20/student\n- Annual revenue: $5,000-30,000 (supplemental, high marketing value)\n\nStartup Budgets by Scale:\n| Scale              | Setup Cost   | Annual Revenue | Break-Even  |\n|-------------------|-------------|---------------|-------------|\n| Starter (100 snails) | $200-500    | $500-1,500    | Year 1      |\n| Small (1,000)       | $1,000-5,000| $5,000-15,000 | Year 1-2    |\n| Medium (10,000)     | $5,000-20,000| $20,000-80,000| Year 1-2    |\n| Commercial (100K+)  | $20,000-100K| $100,000-500K | Year 2-3    |\n\nProfitability Analysis (Medium Farm — 10,000 snails):\n- Input costs: Stock ($1,000) + Feed ($900/yr) + Housing ($3,000) + Labor ($6,000)\n- Total annual cost: ~$11,000\n- Production: 7,000 market snails × 35g = 245 kg meat\n- Revenue at $25/kg: $6,125 (fresh) OR 245 kg × $40/kg canned = $9,800\n- Profit: $-4,875 (fresh only) to $-1,200 (canned) in Year 1\n- Year 2: Breeding stock on-hand, no repurchase, costs drop 40%\n- Year 2 profit: $3,000-8,000 depending on product mix",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QeUpwb8hQfk",
          caption: "How a backyard snail farm makes R650,000 a year in South Africa.",
          summary: "A video about a backyard snail farm in South Africa that makes R650,000 a year. It shows how the small farm is run and sold.",
        },
        {
          type: "paragraph",
          text: "Marketing & Sales Channels\n\nTarget Markets:\n1. Restaurants: French escargot, African cuisine, Caribbean, fusion restaurants\n2. Ethnic food markets: African, Caribbean, West Indian specialty stores\n3. Supermarkets: Packaged snail products (processed, branded)\n4. Online sales: Dried, canned, frozen products shipped nationally\n5. Export: Live snails and processed products to Europe, Middle East\n6. Farmers markets: Fresh meat, value-added products\n\nBranding Strategies:\n- 'Free-range' snails: Premium positioning (+20-40% price premium)\n- 'Organic' (if using organic feed): +40-80% premium\n- 'Locally farmed': Freshness and community connection\n- 'Sustainable protein': Environmental story (low carbon, low water)\n- 'African heritage': Cultural authenticity for diaspora markets\n- Farm story: Behind-the-scenes content, farm tours, social media\n\nSales Channel Comparison:\n| Channel           | Margin | Volume  | Effort   | Best For              |\n|------------------|--------|---------|----------|----------------------|\n| Farmers market    | 70-80% | Low     | High     | Fresh meat, brand    |\n| Restaurant supply | 50-70% | Medium  | Medium   | Consistent orders    |\n| Online store      | 60-75% | Medium  | Medium   | Processed products   |\n| Wholesale         | 30-50% | High    | Low      | Volume, canned/frozen|\n| Export             | 40-60% | High    | High     | Live snails, premium |\n\nMarketing Tactics:\n- Chef partnerships: Provide free samples, develop recipes together\n- Tasting events: Let people try before they buy (overcome unfamiliarity)\n- Recipe cards: Include with every purchase\n- Social media: Farm process videos, recipe demonstrations\n- Food trade shows: National Restaurant Association, Fancy Food Show\n- Local media: Farm features in newspapers, food blogs\n\nChallenges & Mitigation:\n1. Consumer unfamiliarity: Tastings, education, recipe development\n2. Perishability: Develop processing capability early\n3. Seasonal production: Plan for year-round supply (breed in rotation)\n4. Predators: Secure enclosures, monitor regularly\n5. Regulatory: Verify local permits, food safety requirements early\n6. Competition from imports: Differentiate on freshness, local, organic",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "HobbyFarms - Escargot Farming (business section)",
              url: "https://www.hobbyfarms.com/escargot-farming-or-heliciculture/",
              note: "Revenue potential and market positioning for snail products.",
            },
            {
              label: "Wikibooks - Heliciculture economics",
              url: "https://en.wikibooks.org/wiki/Heliciculture/Farming_Snails",
              note: "Cost breakdowns and market channels.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which sales channel typically offers the highest profit margin for snail products?", options: ["Wholesale to distributors", "Export to Europe", "Direct farmers market sales (70-80%)", "Online bulk sales"], answerIndex: 2 },
          { question: "What premium can organic certification add to snail product pricing?", options: ["100-200% premium", "40-80% premium", "20-40% premium", "5-10% premium"], answerIndex: 1 },
          { question: "What is the typical break-even timeline for a medium-scale snail farm (10,000 snails)?", options: ["Year 5+", "3-6 months", "Year 1", "Year 1-2"], answerIndex: 3 },
          { question: "What is the best first step for overcoming consumer unfamiliarity with snail products?", options: ["Free tasting events and chef partnerships", "Lowering prices dramatically", "Selling only online", "Advertising on TV"], answerIndex: 0 }
        ] },
      ],
    },
  ],
};
