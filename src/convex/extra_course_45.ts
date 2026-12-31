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

export const extraCourse45: ExtraCourse = {
  title: "Mushroom Cultivation & Mycology",
  description: "Learn to grow high-value mushrooms from substrate preparation to harvest. Covers oyster, shiitake, lion's mane, and medicinal mushrooms with low-space, high-profit cultivation techniques.",
  category: "Innovative & Specialty Farming",
  duration: "6 weeks",
  difficulty: "Beginner",
  priceCents: 0,
  durationMinutes: 38,
  order: 45,
  instructor: "Dr. Lena Kovacs",
  instructorTitle: "Academy Instructor",
  tags: ["mushrooms", "mycology", "substrate", "spawn", "fungiculture"],
  modules: [
    {
      title: "Introduction to Mushroom Cultivation",
      objectives: [
        "Remember — describe the main cultivated mushroom species.",
        "Understand — explain how fungi differ from plants in their nutrition.",
        "Apply — select a species for a grower’s climate and market.",
        "Evaluate — judge which species suit beginners versus experienced growers.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Why Grow Mushrooms?\nMushroom farming is one of the most accessible and profitable agricultural ventures, requiring minimal space, no sunlight, and using agricultural waste as a growth medium.\n\nEconomic Advantages:\n- Startup cost: $200-2,000 (one of the lowest entry barriers in agriculture)\n- Space: 1-5m² for home production (closets, basements, garages work perfectly)\n- No soil or sunlight required — grows in total darkness during colonization\n- Harvest in 2-6 weeks (fastest crop cycle in farming)\n- Value per kg: $8-60/kg depending on species (vs $0.30-2/kg for most vegetables)\n- Year-round production regardless of season or climate\n- Substrate uses agricultural waste (straw, sawdust, coffee grounds — often free)\n- 60-80% profit margins at small scale\n\nGlobal Market Context:\n- Global mushroom market: $60+ billion annually, growing 8-10% per year\n- China produces 75% of world supply\n- Gourmet/medicinal varieties growing 15-20% annually in Western markets\n- Functional mushroom supplements (lion's mane, reishi, chaga) market: $12 billion\n- Demand exceeds local supply in most cities — opportunity for urban growers\n\nTop Market Mushrooms:\n1. Oyster Mushrooms (Pleurotus): Easiest to grow, 10-14 days to harvest, $8-15/kg fresh, grows on straw/coffee grounds\n2. Shiitake (Lentinula): Premium flavor, grows on hardwood logs or supplemented sawdust, $15-30/kg\n3. Lion's Mane (Hericium): Medicinal + culinary, unique appearance, $20-40/kg, grows on hardwood sawdust\n4. Reishi (Ganoderma): Medicinal only, dried product, $30-60/kg, slow growing but very high value\n5. King Oyster (Pleurotus eryngii): Meaty texture, chef favorite, $12-25/kg, grows on supplemented sawdust\n6. Button/White (Agaricus): Supermarket staple, $4-8/kg, requires composted manure — more complex\n\nThe Mushroom Life Cycle:\nSpore (single cell) → Germination (hyphae emerge) → Mycelium (white network colonizes substrate) → Primordia (baby pins form) → Fruiting body (mushroom) → Spore release → Cycle repeats\nTotal time from spore to harvest: 4-8 weeks for most species",
        },
        {
          type: "paragraph",
          text: "Equipment and Setup\nEssential Equipment:\n1. Pressure cooker or autoclave (15-23 quart, $50-150) — for sterilizing substrate\n2. Still air box (SAB) or laminar flow hood ($30 DIY / $200-1,000 commercial) — for clean inoculation\n3. Mushroom spawn ($10-30/bag from reputable suppliers)\n4. Substrate materials (straw, sawdust, coffee grounds — often free)\n5. Growing bags with filter patches ($0.30-1.00 each)\n6. Fine mist spray bottle or automated humidifier\n7. Thermometer and hygrometer ($10-20)\n8. 70% isopropyl alcohol, gloves, mask\n\nSpace Requirements:\n- Home scale: 1-5m² (shelf system in closet or corner)\n- Small commercial: 20-100m² (dedicated room or garage)\n- Commercial: 500m²+ (climate-controlled facility)\n\nCritical Environmental Parameters:\n- Colonization: 20-25°C, darkness, sealed containers\n- Fruiting: 15-22°C (species-dependent), 85-95% humidity, 12hr light/dark, fresh air\n- Air exchange: CO2 below 1,000 ppm during fruiting (higher = long stems, small caps)\n- Light: 12 hours of indirect light triggers fruiting; mycelium doesn't need light during colonization\n\nKey Concepts:\n- Sterilization: Kill all competing organisms in substrate (121°C, 15 PSI, 2 hours)\n- Pasteurization: Kill most competitors while preserving beneficial microbes (60-80°C, 1-2 hours)\n- Inoculation: Introduce mushroom spawn to prepared substrate under sterile conditions\n- Colonization: Mycelium grows through substrate, consuming nutrients (10-21 days)\n- Fruiting: Environmental triggers (temp drop, fresh air, humidity, light) cause mushroom formation\n- Harvest: Pick at optimal size before spore release for best quality and shelf life",
        },
        {
          type: "code",
          text: "Mushroom Species Comparison\n──────────────────────────────────────────────\nSpecies     | Difficulty | Days | Price/kg | Substrate\n──────────────────────────────────────────────\nOyster      | Easy       | 14-21| $8-15    | Straw, coffee\nShiitake    | Medium     | 60-90| $15-30   | Hardwood sawdust/logs\nLion's Mane | Medium     | 30-45| $20-40   | Hardwood sawdust\nReishi      | Medium     | 60-90| $30-60   | Hardwood sawdust\nKing Oyster | Medium     | 30-45| $12-25   | Supplemented sawdust\nButton      | Hard       | 45-60| $4-8     | Composted manure\n──────────────────────────────────────────────\n\nStartup Cost Breakdown:\n──────────────────────────────────────────────\nItem                | Home Scale | Small Commercial\n──────────────────────────────────────────────\nPressure cooker      | $50-100   | $200-500 (autoclave)\nStill air box/hood   | $30-50    | $200-1,000\nSpawn (initial)      | $30-60    | $200-500\nGrowing bags         | $20-40    | $100-300\nSubstrate            | $0-20     | $50-200\nHumidity/monitoring  | $20-40    | $200-500\nShelving             | $50-100   | $500-2,000\n──────────────────────────────────────────────\nTOTAL                | $200-410  | $1,450-5,050\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Mushroom cultivation is one of the few farming ventures where the grower can be profitable from the first harvest. With $200-400 in startup costs and 3-4 weeks to first harvest, a home grower selling 10-20 kg/month at $10-15/kg can generate $100-300/month profit — a 300-600% annual return on investment.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=CDjuk07E6rI",
          caption: "The seven basic steps of mushroom cultivation — how most mushrooms are grown.",
          summary: "A video on the seven basic steps of mushroom cultivation. It explains how most mushrooms are grown from start to finish.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UF/IFAS SS662 - Grow Your Own Oyster Mushrooms at Home",
              url: "https://ask.ifas.ufl.edu/publication/SS662",
              note: "Low-cost oyster cultivation on straw and paper - ideal first crop to learn the cultivation chain.",
            },
            {
              label: "Cornell Small Farms - Specialty Mushroom Cultivation guide",
              url: "https://smallfarms.cornell.edu/resources/specialty-mushroom-cultivation/",
              note: "From spawn to sales: the complete production and business pathway for specialty mushrooms.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why are mushrooms considered fungi rather than plants?",
              options: [
                "They look different from plants",
                "They lack chlorophyll and cannot photosynthesize — they consume organic matter",
                "They grow underground",
                "They are smaller than plants",
              ],
              answerIndex: 1,
            },
            {
              question: "Which mushroom species is easiest for beginners to grow?",
              options: [
                "Truffles",
                "Reishi",
                "Oyster mushrooms — grows on straw in 14-21 days",
                "Morels",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the typical profit margin for small-scale mushroom growing?",
              options: [
                "10-20%",
                "30-40%",
                "60-80%",
                "95%+",
              ],
              answerIndex: 2,
            },
            {
              question: "What temperature is needed to sterilize mushroom substrate in a pressure cooker?",
              options: [
                "100°C (boiling) for 30 minutes",
                "60°C for 1 hour",
                "80°C for 2 hours",
                "121°C (15 PSI) for 2 hours",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Substrate Preparation",
      objectives: [
        "Remember — list the substrates used for common mushrooms.",
        "Understand — explain how carbon, nitrogen, moisture, and pH set substrate quality.",
        "Apply — prepare and pasteurise or sterilise a substrate correctly.",
        "Analyze — diagnose contamination by its colour, smell, and timing.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Understanding Substrate\nSubstrate is the nutrient-rich material that mushroom mycelium colonizes and decomposes for food. Different mushroom species have evolved to consume different substrates — matching the right substrate to the right species is fundamental to success.\n\nSubstrate Categories by Species:\n\nOyster Mushrooms (Most Versatile):\n- Wheat/barley straw: Most common, highest yields (1 kg straw → 200-300g mushrooms)\n- Coffee grounds: Free from cafes, 20-25% protein content, fast colonization\n- Cardboard: Surprisingly effective, easy to pasteurize\n- Soybean hulls: High protein, excellent yields\n- Cotton waste: Available from textile industries\n\nShiitake:\n- Hardwood sawdust (oak, maple, beech): 80% sawdust + 20% wheat bran\n- Supplemented blocks: Higher yields but more contamination risk\n- Hardwood logs: Outdoor cultivation, 6-12 month colonization but 3-7 year harvest period\n\nLion's Mane:\n- Hardwood sawdust: 80% + 20% wheat bran supplementation\n- Produces best at 18-22°C\n\nReishi:\n- Hardwood sawdust + rice bran supplementation\n- Slow colonization (30-45 days) but very high value\n\nThree Preparation Methods:\n\n1. Pasteurization (60-80°C for 1-2 hours) — Best for Straw:\n- Heat water to 65-70°C, submerge chopped straw for 2 hours\n- Kills most competitors, preserves some beneficial thermophilic bacteria\n- These bacteria actually help protect against contamination\n- Low tech, low cost — large pot and thermometer sufficient\n\n2. Sterilization (121°C / 15 PSI for 2 hours) — Best for Supplemented Sawdust:\n- Pressure cooker is essential\n- Kills ALL organisms — substrate is completely sterile\n- Requires very clean inoculation technique\n- Higher success rate (95%+) when done correctly\n\n3. Cold Pasteurization (Lime Bath) — No Heat Required:\n- Soak straw in calcium hydroxide solution (2% by weight) for 18-24 hours\n- High pH (12.0) kills competitors without heat\n- Rinse thoroughly before inoculation (pH must return to 6-7)\n- Ideal for growers without heat source",
        },
        {
          type: "paragraph",
          text: "Step-by-Step: Straw Substrate for Oyster Mushrooms\n1. Source straw: Wheat, barley, or oat — avoid rice straw (too soft)\n2. Chop: Cut into 5-10cm pieces (use string trimmer in a garbage can)\n3. Pasteurize: Submerge in 65-70°C water for 2 hours, maintain temperature\n   OR Cold method: Soak in 2% calcium hydroxide solution for 18-24 hours\n4. Drain: Spread on clean surface until dripping stops but straw remains damp\n   Target moisture: 60-70% (squeeze test: 1-2 drops of water when firmly squeezed)\n5. Fill containers: Stuff into growing bags, 5-gallon buckets with holes, or trays\n6. Inoculate: Mix spawn evenly throughout straw at 5-10% by weight\n   Example: 5 kg straw needs 250-500g grain spawn\n7. Seal: Close bags with filter patches for gas exchange; close bucket lids\n8. Label: Species, date, spawn strain, batch number\n9. Colonize: Store at 20-25°C in darkness for 10-14 days\n\nStep-by-Step: Supplemented Sawdust Blocks for Shiitake/Lion's Mane\n1. Mix: 80% hardwood sawdust + 20% wheat bran (by dry weight)\n2. Add water: Target 60-65% moisture content\n   Squeeze test: 1-2 drops when firmly squeezed; clump holds together but isn't soggy\n3. Fill autoclavable bags: 2-3 kg per bag, fold top, add filter patch\n4. Pressure cook: 15 PSI (121°C) for 2 hours\n5. Cool overnight: Do NOT open — bags must reach room temperature (12-24 hours)\n6. Inoculate in still air box or laminar flow hood\n7. Seal and label immediately\n8. Colonize at 20-25°C for 14-21 days (shiitake) or 21-30 days (lion's mane)",
        },
        {
          type: "code",
          text: "Substrate Moisture Content Guide\n──────────────────────────────────────────────\nMethod        | Squeeze Test              | % Moisture\n──────────────────────────────────────────────\nToo dry       | No water at all           | <50%\nToo dry       | Dry crumbles              | 50-55%\nIDEAL         | 1-2 drops, holds together | 60-65%\nToo wet       | Streams of water          | >70%\nDangerously wet| Drips freely             | >75%\n──────────────────────────────────────────────\n\nSubstrate Efficiency by Species:\n──────────────────────────────────────────────\nSubstrate          | Mushroom    | Yield (g/kg substrate)\n──────────────────────────────────────────────\nWheat straw        | Oyster      | 200-350g\nCoffee grounds     | Oyster      | 150-250g\nHardwood sawdust   | Shiitake    | 400-600g (supplemented)\nHardwood sawdust   | Lion's Mane | 300-500g\nHardwood sawdust   | Reishi      | 200-350g\nLogs (oak)         | Shiitake    | 700-1,500g per log\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Coffee grounds are a goldmine for oyster mushroom growers. Most cafes will give away used grounds for free — call ahead and arrange pickup. Use within 24 hours of brewing (before mold colonizes). Coffee grounds produce 150-250g mushrooms per kg, and the spent substrate makes excellent garden compost.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=YqxInyEsQF0",
          caption: "Substrate preparation, inoculation and mushroom yielding.",
          summary: "Part four of a series on mushroom cultivation, covering substrate preparation. It shows how to prepare and inoculate substrate and harvest the yield.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NAMYCO - Preparation of Mushroom Growing Substrates",
              url: "https://namyco.org/interests/cultivation/preparation-of-mushroom-growing-substrates/",
              note: "Pasteurization temperatures and timing for straw and other bulk substrates.",
            },
            {
              label: "Pasteurization of agricultural substrates for edible mushrooms (open access)",
              url: "https://office2.jmbfs.org/index.php/JMBFS/article/download/5729/491/28248",
              note: "Why pasteurize (not sterilize) straw, and steam vs chemical methods compared.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the ideal moisture content for mushroom substrate?",
              options: [
                "90-100% — saturated",
                "60-65% — squeeze test yields 1-2 drops",
                "30-40% — slightly damp",
                "10-20% — bone dry",
              ],
              answerIndex: 1,
            },
            {
              question: "What temperature and pressure is needed for substrate sterilization?",
              options: [
                "121°C at 15 PSI for 2 hours",
                "100°C (boiling) for 30 minutes",
                "60°C at normal pressure",
                "80°C at normal pressure",
              ],
              answerIndex: 0,
            },
            {
              question: "How much spawn should be mixed into 5 kg of straw substrate?",
              options: [
                "50-100g",
                "250-500g (5-10% by weight)",
                "1-2 kg",
                "5-10g",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the advantage of pasteurization over sterilization for straw substrate?",
              options: [
                "There is no difference",
                "Sterilization is not possible for straw",
                "Pasteurization preserves beneficial thermophilic bacteria that help prevent contamination",
                "Pasteurization is more thorough",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Spawn Production & Inoculation",
      objectives: [
        "Remember — define spawn and the forms it takes.",
        "Understand — explain why sterile technique decides spawn success.",
        "Apply — inoculate substrate at the correct spawn rate with good mixing.",
        "Analyze — troubleshoot spawn that fails to colonise.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What is Spawn?\nSpawn is mushroom mycelium grown on a carrier material — it functions as the 'seed' of the mushroom world. However, unlike plant seeds which are dormant embryos, spawn is living fungal tissue actively colonizing a food source.\n\nSpawn Types:\n1. Grain Spawn (Best for Beginners)\n- Rye, wheat, or millet grain colonized with white mycelium\n- Easy to break apart and distribute evenly through substrate\n- Colonizes new substrate in 7-14 days\n- Shelf life: 2-3 months refrigerated at 2-4°C\n- Cost: $10-30 per 3-5 kg bag\n- Best for: All indoor cultivation, straw and sawdust substrates\n\n2. Sawdust Spawn\n- Hardwood sawdust with grain supplement (10-20% grain)\n- Better for log cultivation and supplemented blocks\n- Slower to colonize but produces more vigorous mycelium\n- Holds together better when broken apart\n- Cost: $15-35 per bag\n\n3. Plug Spawn\n- Wooden dowels (8mm × 30mm) fully colonized with mycelium\n- Designed specifically for log cultivation\n- Insert into pre-drilled holes in fresh-cut hardwood logs\n- One plug per hole, 10-15cm spacing, seal with cheese wax\n- Cost: $20-50 per 500 plugs\n\n4. Liquid Spawn (Advanced)\n- Mycelium suspended in nutrient broth (malt extract)\n- Fastest colonization when injected into sterilized substrate\n- Requires sterile technique (autoclave + laminar flow hood)\n- Colonizes bags in 3-5 days vs 7-14 for grain\n- Cost: $15-25 per 2L\n\nBuying vs Making Spawn:\n- Commercial suppliers: North Spore, Field & Forest, Fungi Perfecti, Field Supplies\n- Benefits: Quality tested, guaranteed species, no equipment needed\n- Cost: $10-30 per bag (enough for 5-10 kg substrate)\n- Making your own: Requires still air box + pressure cooker + grain + culture\n- Cost reduction at scale: 70-80% savings ($0.50-1.00 vs $3-6 per kg of spawn)",
        },
        {
          type: "paragraph",
          text: "Inoculation Techniques\n\nStill Air Box (SAB) Method — Budget ($30 DIY):\n1. Clear plastic storage tub (60-80L) with two arm holes cut in the sides\n2. Spray interior with 70% isopropyl alcohol, wipe clean with paper towels\n3. Place all materials inside: substrate bags, spawn, tools, alcohol, gloves\n4. Allow to settle for 5 minutes (dust and spores fall to the bottom)\n5. Spray hands and gloves with alcohol, wait 30 seconds\n6. Work slowly and deliberately — rapid movements create air currents\n7. Break spawn into small pieces using a fork or gloved hands\n8. Distribute spawn evenly throughout the substrate\n9. Reseal bag immediately with filter patch and clip\n10. Move colonized bags to dark room at 20-25°C\n\nLaminar Flow Hood Method — Professional ($200-1,000):\n1. HEPA-filtered air blows horizontally across workspace at 0.5-1.0 m/s\n2. Creates a zone of particle-free air in front of the filter\n3. All work happens within this sterile air stream\n4. Success rate: 95-99% (vs 80-90% with SAB)\n5. Essential for liquid spawn and tissue culture work\n\nCritical Inoculation Rules:\n- Always work near a flame (alcohol lamp or Bunsen burner) — rising hot air pushes contaminants away\n- Minimize the time substrate is exposed to open air\n- Never open bags in unclean environments\n- Wear nitrile gloves, sanitized with alcohol\n- If you see contamination (green, black, orange mold) — discard immediately\n- Work in a draft-free room with minimal foot traffic",
        },
        {
          type: "code",
          text: "Spawn Rate Calculator\n───────────────────────────────────────────\nHigher spawn rate = faster colonization = lower contamination risk\n\nRecommended Rates:\n  Grain spawn into straw: 5-10% by weight\n  Grain spawn into sawdust: 10-15% by weight\n  Liquid spawn into sawdust: 5-8% by weight\n\nExample: 10 kg straw substrate\n  At 5% spawn: 500g grain spawn needed\n  At 8% spawn: 800g grain spawn needed\n  At 10% spawn: 1,000g grain spawn needed\n\nMore spawn = faster colonization:\n  5% spawn → 12-14 days to fully colonize\n  8% spawn → 10-12 days\n  10% spawn → 7-10 days\n\nCost Comparison:\n  Buying spawn: $3-6/kg × 0.5-1.0 kg = $1.50-6.00 per bag\n  Making spawn: $0.50-1.00/kg × 0.5-1.0 kg = $0.25-1.00 per bag\n  Savings at 100 bags/month: $125-500/month\n───────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Contamination is the #1 challenge in mushroom cultivation. Every contaminated bag represents lost substrate, spawn, and time. Invest in proper sterile technique from day one — it's far cheaper to prevent contamination than to troubleshoot it. If more than 10% of your bags contaminate, review your technique before scaling up.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=nQ1uDfsT4yI",
          caption: "The easy way to make mushroom grain spawn at home.",
          summary: "A guide to making mushroom grain spawn at home. It shows the easy way to prepare grain spawn for growing mushrooms.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Plant Pathology - Spawn Preparation",
              url: "https://plantpath.psu.edu/about/facilities/mushroom/cultures-spawn/spawn-preparation",
              note: "Industry-standard grain-spawn process: culture to sterilized grain to finished spawn.",
            },
            {
              label: "FreshCap - Making Perfect Grain Spawn",
              url: "https://freshcap.com/blogs/growing/how-to-make-perfect-grain-spawn-for-growing-mushrooms-at-home",
              note: "Step-by-step grain hydration, sterilization and inoculation, with the 1L-to-1000L expansion logic.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the recommended grain spawn rate for straw substrate?",
              options: [
                "0.5-1% by weight",
                "2-3% by weight",
                "5-10% by weight",
                "20-30% by weight",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the main advantage of a laminar flow hood over a still air box?",
              options: [
                "It heats the workspace",
                "It's required by law",
                "It's cheaper",
                "It provides a continuous stream of HEPA-filtered sterile air, achieving 95-99% success rates",
              ],
              answerIndex: 3,
            },
            {
              question: "How long does colonized grain spawn last in the refrigerator?",
              options: [
                "2-3 months",
                "1 year",
                "1-3 days",
                "1-2 weeks",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should you always work near a flame during inoculation?",
              options: [
                "To warm up the workspace",
                "Rising hot air pushes contaminants away from the sterile work zone",
                "To kill the spawn",
                "It's optional but traditional",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Colonization & Fruiting",
      objectives: [
        "Remember — state the environmental needs of colonisation versus fruiting.",
        "Understand — explain how CO2, light, and humidity trigger fruiting.",
        "Apply — manage a fruiting room through pinning, growth, and harvest.",
        "Analyze — diagnose stalled pins, leggy stems, or aborted fruits.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Colonization Phase\nAfter inoculation, white mycelium colonizes the substrate — this is the vegetative growth stage where the fungus consumes nutrients and establishes its network.\n\nDuration by Substrate Type:\n- Straw (oyster): 10-14 days\n- Supplemented sawdust (shiitake): 14-21 days\n- Hardwood logs (shiitake): 6-12 months\n\nOptimal Conditions:\n- Temperature: 20-25°C (68-77°F) — consistent, no fluctuations\n- Light: Darkness is ideal; light can trigger premature pinning\n- Humidity: Maintained by sealed bags/growing containers\n- Air exchange: Filter patches allow gas exchange without contamination\n\nSigns of Healthy Colonization:\n✓ Bright white, fuzzy mycelium spreading outward from spawn points\n✓ Even, consistent growth pattern throughout substrate\n✓ No discoloration — pure white throughout\n✓ Pleasant earthy/mushroom smell\n✓ Substrate feels firm and bound together\n\nSigns of Contamination:\n✗ Green mold (Trichoderma): Most common contaminant, appears as green patches\n✗ Black or orange spots: Different fungal competitors\n✗ Sour, sweet, or alcoholic smell: Bacterial contamination\n✗ Mycelium stops growing before substrate is fully colonized\n✗ Slimy or wet patches: Bacterial wet spot\n✗ Pink or red coloration: Coprinus (ink cap) or bacterial contaminant\n\nContamination Protocol:\n1. Remove contaminated bag from growing area IMMEDIATELY\n2. Do NOT open — prevents spore dispersal to clean bags\n3. Seal in a plastic bag and dispose outdoors (compost pile or trash)\n4. Clean growing area with 10% bleach solution\n5. Review what went wrong: technique? spawn quality? substrate prep?\n6. Don't be discouraged — even experienced growers lose 5-10% to contamination",
        },
        {
          type: "paragraph",
          text: "Fruiting Phase\nOnce substrate is 100% colonized (white throughout), trigger fruiting by changing environmental conditions:\n\nFruiting Triggers (The 'Shock' Approach):\n1. Temperature drop: Reduce by 5-10°C from colonization temp\n   - Oyster: Drop from 25°C to 18-20°C\n   - Shiitake: Drop from 22°C to 15-18°C\n2. Fresh air exchange: Increase ventilation to lower CO2 below 1,000 ppm\n   - Fan fresh air in 3-4 times daily, or install oscillating fan\n3. Light: 12 hours of indirect light per day (fluorescent or LED)\n   - Light triggers pinning and directs mushroom growth\n4. Humidity: Maintain 85-95% relative humidity\n   - Mist 3-4 times daily, or use automatic humidifier\n5. Physical shock (optional): Gently tapping the block can stimulate pinning\n\nFruiting Chamber Options:\n- DIY: Plastic storage tub with holes drilled for air exchange, perlite on bottom for humidity\n- Martha tent: Greenhouse shelving unit covered with clear plastic sheeting\n- Grow tent: Commercial grow tent (2×4×6 ft) with humidifier and fan\n- Fruiting room: Dedicated climate-controlled room with automated systems\n\nFruiting Timeline:\n- Day 1-3: Pins (primordia) form — tiny mushroom buttons\n- Day 3-5: Pins double in size every 24-48 hours\n- Day 5-10: Mushrooms reach harvest size\n- Harvest: When cap edges are still slightly curled under (oyster) or just before veil breaks (shiitake)\n\nMultiple Flushes:\n- First flush: Largest and best quality yield (40-50% of total)\n- Between flushes: Soak block in cold water for 12-24 hours\n- Second flush: 30-40% of first flush yield\n- Third flush: 15-25% of first flush yield\n- Most growers get 2-3 productive flushes per block\n- Total yield: 1-1.5 kg mushrooms per 3 kg colonized block",
        },
        {
          type: "code",
          text: "Fruiting Conditions by Species\n──────────────────────────────────────────────\nSpecies      | Temp   | Humidity | CO2 <  | Light      | Days to Pin\n──────────────────────────────────────────────\nBlue Oyster  | 15-20°C| 85-95%   | 1000ppm| 12hr/day   | 3-5\nPink Oyster  | 20-28°C| 85-95%   | 1000ppm| 12hr/day   | 3-5\nShiitake     | 15-18°C| 80-90%   | 1000ppm| 12hr/day   | 5-7\nLion's Mane  | 18-22°C| 85-95%   | 800ppm | 12hr/day   | 7-10\nReishi       | 25-30°C| 85-95%   | 500ppm | 12hr/day   | 10-14\nKing Oyster  | 15-18°C| 85-95%   | 600ppm | 12hr/day   | 7-10\n──────────────────────────────────────────────\n\nYield per 3 kg Block:\n──────────────────────────────────────────────\nSpecies      | Flush 1 | Flush 2 | Flush 3 | Total Yield\n──────────────────────────────────────────────\nOyster       | 400-600g| 200-300g| 100-150g| 700-1,050g\nShiitake     | 500-700g| 250-350g| 100-200g| 850-1,250g\nLion's Mane  | 300-500g| 150-250g| 50-100g | 500-850g\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "CO2 levels directly control mushroom shape. Above 1,000 ppm CO2: mushrooms develop long stems and small caps (seeking fresh air). Below 500 ppm: short stems, large caps (optimal). This is why proper ventilation is just as important as humidity — many beginners achieve great humidity but forget fresh air exchange.",
          tone: "warn",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=rCssJhyvp0Q",
          caption: "Fully colonized but no pins? What you are missing.",
          summary: "A troubleshooting video on why fully colonized mushroom blocks produce no pins. It explains what to change to start fruiting.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Small Farms guide - Fruiting rooms & environment",
              url: "https://smallfarms.cornell.edu/resources/specialty-mushroom-cultivation/",
              note: "Colonization vs fruiting parameters: temperature, humidity and fresh-air management per stage.",
            },
            {
              label: "Redwood Mushroom Supply - Fresh Air Exchange for Cultivation",
              url: "https://www.redwoodmushroomsupply.com/blogs/mushroom-cultivation/fresh-air-exchange-for-mushroom-cultivation",
              note: "Why CO2 buildup produces leggy stems and how FAE triggers pinning.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What environmental change triggers mushroom fruiting?",
              options: [
                "Adding more substrate",
                "More light and higher temperature",
                "Temperature drop, increased fresh air, humidity rise, and indirect light",
                "Complete darkness and sealed environment",
              ],
              answerIndex: 2,
            },
            {
              question: "Why do mushrooms develop long stems and small caps when CO2 is high?",
              options: [
                "High CO2 makes them grow faster",
                "The mushroom is stretching to find fresh air above the CO2 layer",
                "High CO2 causes genetic mutation",
                "It doesn't — CO2 has no effect on shape",
              ],
              answerIndex: 1,
            },
            {
              question: "What percentage of total yield typically comes from the first flush?",
              options: [
                "100%",
                "80-90%",
                "40-50%",
                "10-20%",
              ],
              answerIndex: 2,
            },
            {
              question: "What should you do between flushes to prepare for the next harvest?",
              options: [
                "Throw it away and start over",
                "Increase temperature to 35°C",
                "Add more spawn",
                "Soak the block in cold water for 12-24 hours",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Harvesting & Processing",
      objectives: [
        "Remember — describe when and how to harvest each mushroom type.",
        "Understand — explain how handling and the cold chain set shelf life.",
        "Apply — harvest, grade, pack, and store mushrooms to specification.",
        "Evaluate — choose between fresh, dried, and value-added products.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Harvest Timing and Technique\nHarvest timing directly affects quality, shelf life, and market price. Mushrooms that are too young waste potential yield; mushrooms that are too old drop spores (reducing shelf life and triggering allergies).\n\nSpecies-Specific Harvest Cues:\n\nOyster Mushrooms:\n- Harvest when caps are 5-10cm diameter\n- Edges still slightly curled under (not fully flattened)\n- Before edges begin curling upward (sign of over-maturity)\n- Technique: Twist gently and pull from substrate, or cut at base with clean knife\n- Weight per cluster: 100-300g\n\nShiitake:\n- Harvest when cap is 5-8cm diameter\n- Before or just as the veil underneath breaks (veil = membrane covering gills)\n- If you want 'flower shiitake' (premium cracked cap), allow outer skin to dry slightly\n- Technique: Cut at base with sharp, clean knife\n\nLion's Mane:\n- Harvest when spines (teeth) are 1-2cm long\n- Before turning yellow or browning (indicates over-maturity)\n- Spines should be white and cascading\n- Technique: Cut at base with knife, handle very gently (bruises easily)\n\nGeneral Harvest Rules:\n- Harvest in the morning (higher moisture content, better weight)\n- Handle gently — mushrooms bruise and darken easily\n- Do NOT wash with water (reduces shelf life dramatically)\n- Brush off debris with soft brush or damp paper towel\n- Harvest all mature mushrooms from the same flush at once\n- Store immediately in paper bags (not plastic) at 2-4°C\n\nHarvest Yields (per 3 kg colonized block):\n- Oyster: 700-1,050g total across 3 flushes\n- Shiitake: 850-1,250g total\n- Lion's Mane: 500-850g total",
        },
        {
          type: "paragraph",
          text: "Post-Harvest Handling and Value Addition\n\nFresh Mushroom Handling:\n- Do NOT refrigerate while wet — condensation causes rapid decay\n- Allow to air-dry for 30-60 minutes at room temperature\n- Store in brown paper bags (breathable, absorbs excess moisture)\n- Refrigerate at 2-4°C: shelf life 5-10 days for oyster, 7-14 days for shiitake\n- Never use plastic bags — trapped moisture causes slimy decay within 24 hours\n\nDrying (Best for Medicinal and Premium Markets):\n- Dehydrator at 35-40°C for 8-12 hours (best quality)\n- Air dry in well-ventilated room (5-7 days, lower quality)\n- Rehydration ratio: 8-10g fresh → 1g dried\n- Dried mushrooms: 8-10× fresh price per kg\n- Shelf life: 1-2 years in airtight containers\n\nValue-Added Products (Highest Margins):\n1. Mushroom Powder: Dried → ground → $20-40/kg (smoothie, coffee additive)\n2. Tincture (Alcohol Extraction): Dried → 40% vodka soak 4-6 weeks → $15-30 per 30ml\n3. Dual-Extract Tincture: Hot water + alcohol extraction for full spectrum — $25-50/30ml\n4. Mushroom Tea Blends: Dried species mixed with herbs → $8-15 per 50g\n5. Pickled Mushrooms: Vinegar preservation → $5-10 per jar\n6. Mushroom Jerky: Marinated and dehydrated → $8-12 per 50g pack\n7. Growing Kits: Pre-inoculated blocks for home growers → $20-35 per kit\n\nMarket Prices:\n- Fresh oyster: $8-15/kg (farmers market), $4-8/kg (wholesale)\n- Fresh shiitake: $15-30/kg (farmers market)\n- Fresh lion's mane: $20-40/kg (restaurants, farmers market)\n- Dried reishi: $30-60/kg (health food stores)\n- Dried premium (shiitake, lion's mane): $60-120/kg\n- Mushroom growing kit: $20-35 retail",
        },
        {
          type: "code",
          text: "Mushroom Economics by Product\n──────────────────────────────────────────────\nProduct            | Cost/kg | Price/kg | Margin\n──────────────────────────────────────────────\nFresh oyster       | $2-4    | $8-15    | 65-80%\nFresh shiitake     | $3-6    | $15-30   | 70-85%\nFresh lion's mane  | $4-8    | $20-40   | 70-85%\nDried oyster       | $10-20  | $60-100  | 75-85%\nDried shiitake     | $15-30  | $80-150  | 75-85%\nMushroom powder    | $8-15   | $20-40   | 60-75%\nTincture (30ml)    | $1-3    | $15-30   | 85-93%\nGrowing kit        | $5-10   | $20-35   | 65-80%\n──────────────────────────────────────────────\n\nMonthly Revenue Potential (Home Scale):\n──────────────────────────────────────────────\nChannel              | Volume  | Revenue/month\n──────────────────────────────────────────────\nFarmers market       | 20-40kg | $200-600\nRestaurant supply    | 30-60kg | $200-500\nOnline (dried/tincture)| 5-10kg | $300-800\nGrowing kits         | 20-50   | $400-1,500\n──────────────────────────────────────────────",
        },
        {
          type: "note",
          text: "Mushroom tinctures offer the highest profit margin of any mushroom product — 85-93% markup from a $1-3 production cost to a $15-30 retail price. Dual-extraction tinctures (combining hot water and alcohol extraction) capture both water-soluble beta-glucans and alcohol-soluble triterpenes, appealing to the functional medicine market.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=uTjSPq2wzok",
          caption: "How mushrooms are harvested and processed at scale.",
          summary: "A look at how mushrooms are harvested and processed at scale. It shows the steps in a large mushroom production facility.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UC Davis Postharvest - Mushroom produce facts",
              url: "https://postharvest.ucdavis.edu/produce-facts-sheets/mushroom",
              note: "Optimal 1.5 C cold storage and the 5-7 day fresh shelf life you must sell within.",
            },
            {
              label: "Fresh Mushroom Preservation Techniques (open-access review)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8465629/",
              note: "Handling, cooling and packaging options that extend quality past harvest.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "When should oyster mushrooms be harvested?",
              options: [
                "When caps are 5-10cm with edges still slightly curled under",
                "After spore release has started",
                "Any time after pins form",
                "When caps are 20cm+ and fully flattened",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should fresh mushrooms be stored in paper bags rather than plastic?",
              options: [
                "Paper is cheaper",
                "Paper absorbs excess moisture and allows air exchange, preventing slimy decay",
                "Plastic releases toxins",
                "It doesn't matter",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the rehydration ratio for dried mushrooms?",
              options: [
                "1:1 (same weight)",
                "2:1",
                "8-10:1 (8-10g fresh makes 1g dried)",
                "100:1",
              ],
              answerIndex: 2,
            },
            {
              question: "Which mushroom product typically has the highest profit margin?",
              options: [
                "Fresh oyster mushrooms",
                "Dried shiitake",
                "Alcohol-extracted tincture (85-93% margin)",
                "Growing kits",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Mushroom Business & Marketing",
      objectives: [
        "Remember — list the market channels for mushrooms.",
        "Understand — explain the cost structure of a mushroom farm.",
        "Apply — price a product with full production cost and margin.",
        "Create — design a small-scale mushroom business plan.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Business Models for Mushroom Growers\n\nModel 1: Small-Scale Fresh Sales ($500-3,000/month)\n- Focus: Farmers markets, local restaurants, direct-to-consumer\n- Investment: $200-2,000\n- Growing area: 5-20m²\n- Production: 20-80 kg/month\n- Revenue: $200-1,200/month (fresh) + $300-800 (value-added)\n- Best for: Part-time growers, testing the market\n- Break-even: First month\n\nModel 2: Restaurant Supply ($1,000-5,000/month)\n- Focus: 3-10 restaurant accounts with weekly deliveries\n- Investment: $1,000-5,000\n- Growing area: 20-50m²\n- Production: 50-150 kg/month\n- Revenue: $500-2,000/month (wholesale) + restaurant premium pricing\n- Advantages: Predictable income, bulk orders, less marketing needed\n- Break-even: 1-2 months\n\nModel 3: Value-Added Products ($1,000-5,000/month)\n- Focus: Dried mushrooms, powders, tinctures, teas, kits\n- Investment: $500-3,000 (dehydrator, packaging, online store)\n- Revenue: $500-3,000/month\n- Advantages: Long shelf life, online sales, higher margins\n- Best for: Remote locations, supplement market\n\nModel 4: Growing Kit Sales ($3,000-15,000/month)\n- Focus: Pre-inoculated blocks for home growers\n- Retail price: $20-35 per kit\n- Wholesale to garden centers: $12-18 per kit\n- Production: 200-500 kits/month\n- Revenue: $4,000-17,500/month\n- Best for: Urban areas with home-grower demand\n\nModel 5: Commercial Farming ($5,000-50,000/month)\n- Focus: Large-scale fresh supply to retailers and distributors\n- Investment: $10,000-100,000+\n- Growing area: 200-1,000m²+\n- Production: 500-2,000+ kg/month\n- Revenue: $5,000-50,000/month\n- Best for: Full-time entrepreneurs with capital",
        },
        {
          type: "paragraph",
          text: "Marketing and Sales Strategies\n\nTarget Customer Segments:\n1. Restaurants and Chefs: Will pay premium for consistent quality, unique species\n2. Health Food Stores: Medicinal mushrooms (lion's mane, reishi, chaga)\n3. Farmers Market Shoppers: Fresh, local, organic — willing to pay $12-20/kg\n4. Online Customers: Dried products, tinctures, growing kits (nationwide reach)\n5. Other Growers: Spawn, substrates, consultation\n\nBranding Essentials:\n- Emphasize 'local', 'fresh', 'pesticide-free', 'same-day harvest'\n- Share your growing story on social media (Instagram is ideal for mushrooms)\n- Offer free samples to potential restaurant clients\n- Partner with local food bloggers and influencers\n- Use professional packaging with clear labels (species, harvest date, weight)\n\nSales Channels:\n- Farmers market: Highest margin ($8-20/kg), direct customer feedback\n- Restaurant supply: Consistent bulk orders, relationship-driven\n- Online store: Dried products, supplements, kits (national reach)\n- Grocery stores: Branded, packaged products (requires volume + certifications)\n- CSA boxes: Weekly subscriptions, guaranteed revenue\n\nPricing Strategy:\n- Premium pricing for fresh, local, gourmet ($12-20/kg at farmers market)\n- Wholesale: 30-40% discount from retail price\n- Volume discounts for restaurants ordering 20+ kg/week\n- Subscription pricing: 10-15% discount for weekly delivery commitments\n- Never compete on price with supermarket button mushrooms — compete on freshness, variety, and story\n\nCertifications (Vary by Region):\n- Organic: Certified organic substrate = premium pricing\n- GAP (Good Agricultural Practices): Required by many retailers\n- HACCP: Food safety management system for processing\n- Insurance: Product liability coverage essential for food sales",
        },
        {
          type: "code",
          text: "Mushroom Business Revenue Projections\n──────────────────────────────────────────────\nModel              | Startup | Monthly Rev | Monthly Cost | Profit\n──────────────────────────────────────────────\nHome (farmers mkt) | $200-400| $500-1,200  | $100-300     | $400-900\nRestaurant supply  | $1-3K   | $1,500-4,000| $500-1,500   | $1,000-2,500\nValue-added (online)| $500-2K| $1,000-5,000| $300-1,500   | $700-3,500\nGrowing kits       | $1-3K   | $3,000-15K  | $1,000-5,000 | $2,000-10K\nCommercial farm    | $10-100K| $5,000-50K  | $3,000-25K   | $2,000-25K\n──────────────────────────────────────────────\n\nROI Timeline:\n  Home scale: Profitable from month 1\n  Restaurant: Break-even month 1-2\n  Value-added: Break-even month 2-3\n  Growing kits: Break-even month 2-3\n  Commercial: Break-even month 6-12",
        },
        {
          type: "note",
          text: "The fastest path to revenue is selling fresh oyster mushrooms to 3-5 local restaurants. Approach chefs with free samples, emphasize same-day harvest freshness, and commit to a weekly delivery schedule. A single restaurant ordering 10-20 kg/week at $8-12/kg generates $3,200-9,600/month in predictable revenue.",
          tone: "info",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=6WS5C9u-ak0",
          caption: "How to start a mushroom business from home.",
          summary: "A video on starting a mushroom business from home. It covers how a home grower can turn mushroom growing into income.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Small Farms - Three Sectors of the Specialty Mushroom Industry",
              url: "https://smallfarms.cornell.edu/resources/specialty-mushroom-cultivation/3-sectors-of-the-specialty-mushroom-industry/",
              note: "The spawn, block and fruiting-sales business models - choose your market position.",
            },
            {
              label: "NE SARE - Oyster Mushroom Cultivation in the Northeast",
              url: "https://northeast.sare.org/resources/oyster-mushroom-cultivation/",
              note: "Farmer-developed enterprise guide with costs, yields and market channels for a real operation.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which business model has the fastest break-even time?",
              options: [
                "Value-added online products (3-4 months)",
                "Commercial farming (6-12 months)",
                "Growing kits (2-3 months)",
                "Home scale selling at farmers markets (month 1)",
              ],
              answerIndex: 3,
            },
            {
              question: "How much monthly revenue can 5 restaurant accounts generating 15 kg/week at $10/kg produce?",
              options: [
                "$6,000-9,000/month",
                "$500-750/month",
                "$1,500-2,250/month",
                "$3,000-4,500/month",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the most important first step when approaching restaurants?",
              options: [
                "Send a price list by email",
                "Bring free samples and offer a trial week",
                "Demand a signed contract upfront",
                "Wait for them to contact you",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should you never compete on price with supermarket button mushrooms?",
              options: [
                "Price competition is illegal",
                "Button mushrooms are always cheaper to grow",
                "Your competitive advantage is freshness, variety, and story — not price",
                "Supermarkets don't sell mushrooms",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
