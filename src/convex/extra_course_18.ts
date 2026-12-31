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

export const extraCourse18: ExtraCourse = {
  category: "Soil & Water",
  title: "Composting & Soil Amendments",
  description:
    "Turn waste into fertility. Master hot composting, vermicomposting, bokashi, and the science of soil amendments that rebuild degraded land.",
  priceCents: 0,
  durationMinutes: 29,
  order: 18,
  instructor: "Amina Hassan",
  instructorTitle: "Soil Health Specialist",
  modules: [
    {
      title: "Why composting matters",
      objectives: [
        "Remember — list the benefits of compost for soil and budget.",
        "Understand — explain the economics of compost versus synthetic fertilizer.",
        "Apply — estimate the compost needed for an area from soil goals.",
        "Evaluate — judge when buying compost beats making it.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Composting is controlled decomposition — you are managing billions of microorganisms to break organic waste into stable humus. Every ton of compost replaces synthetic fertilizer, builds soil structure, and sequesters carbon. It is the cheapest soil builder on the planet.",
        },
        {
          type: "paragraph",
          text: "The economics are compelling. Synthetic nitrogen fertilizer costs $400–600 per tonne and provides only the primary nutrient. Compost costs $20–50 per tonne to produce (mostly labour) and provides nitrogen, phosphorus, potassium, micronutrients, organic matter, beneficial microbes, and soil structure improvement — all in one application. A single tonne of finished compost applied at 5 cm depth covers approximately 20 m², and its benefits persist for 3–5 years as it continues to decompose slowly in the soil.",
        },
        {
          type: "paragraph",
          text: "Beyond nutrition, compost transforms soil physics. In sandy soils, the humus particles act like a sponge, increasing water-holding capacity by 20,000 gallons per acre-foot of compost incorporated. In clay soils, the same humus particles create aggregation — binding tiny clay particles into larger clumps with air spaces between them, improving drainage and root penetration. This dual action is something no synthetic fertilizer can replicate: compost simultaneously improves water retention in dry soils and drainage in wet soils.",
        },
        {
          type: "list",
          items: [
            "Compost replaces 25–50% of synthetic fertilizer needs.",
            "It improves water retention in sandy soils and drainage in clay soils.",
            "Finished compost suppresses soil-borne pathogens through competitive exclusion.",
            "Composting diverts 30% of household waste from landfills.",
            "Benefits persist for 3–5 years as humus continues decomposing slowly.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=yfE2o_5X-kI",
          caption: "Compost and soil health — how compost builds healthy soil.",
          summary: "An explanation of compost and soil health. It shows how compost feeds soil life and improves the structure of the soil.",
        },
        {
          type: "note",
          tone: "info",
          text: "Compost suppresses disease through competitive exclusion: beneficial microbes in compost colonise the soil and outcompete pathogens for food and space. This living shield is more effective than any chemical fungicide applied once.",
        },
        {
          type: "code",
          prompt: true,
          text: "compost-economics\n[synthetic N]  $400–600/tonne · single nutrient · 1-season effect\n[compost]      $20–50/tonne to produce · NPK + microbes + structure · 3–5 yr effect\n[water]        +20,000 gal/acre-ft improved retention in sandy soils\n[disease]      competitive exclusion — living microbial shield",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Waste Management Institute - Composting",
              url: "https://cwmi.css.cornell.edu/composting.htm",
              note: "Composting as controlled decomposition - turning crop waste into stable humus and closing the fertility loop.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Composting basics",
          passPercent: 60,
          questions: [
            {
              question: "How does compost improve both sandy and clay soils simultaneously?",
              options: [
                "It adds different chemicals to each soil type",
                "Humus particles act as sponges in sand (holding water) and create aggregation in clay (improving drainage)",
                "It has no effect on soil physics",
                "It only works in loam soils",
              ],
              answerIndex: 1,
            },
            {
              question: "Compost suppresses soil-borne pathogens through:",
              options: [
                "Creating an acidic environment",
                "Chemical sterilisation",
                "Competitive exclusion — beneficial microbes outcompete pathogens for resources",
                "Killing all microorganisms in the soil",
              ],
              answerIndex: 2,
            },
            {
              question: "The economic advantage of compost over synthetic fertilizer includes:",
              options: [
                "It is always available free",
                "It requires no application labour",
                "It costs more but works faster",
                "Lower cost per tonne with multiple benefits (NPK, microbes, structure) lasting 3–5 years",
              ],
              answerIndex: 3,
            },
            {
              question: "Composting diverts approximately what percentage of household waste from landfills?",
              options: [
                "90%",
                "30%",
                "10%",
                "5%",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Hot composting: the fast method",
      objectives: [
        "Remember — state the recipe targets: C:N near 30:1 and moisture at 50–60%.",
        "Understand — explain why heat, turning, and pile size drive decomposition speed.",
        "Apply — build and manage a hot pile through its temperature curve.",
        "Analyze — troubleshoot cold, smelly, or wet piles from their symptoms.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Hot composting uses sustained temperatures of 55–70°C to break down materials in 4–8 weeks. The key is the carbon-to-nitrogen ratio (30:1), moisture at 50–60%, and regular turning to maintain oxygen. A pile that reaches 60°C for 3 days kills most weed seeds and pathogens.",
        },
        {
          type: "paragraph",
          text: "The carbon-to-nitrogen ratio is the engine of hot composting. Carbon (browns — dry leaves, straw, cardboard) provides energy for microbes. Nitrogen (greens — food scraps, fresh grass, manure) provides protein for microbial growth. At 30:1, microbes have the perfect balance: enough energy to fuel rapid decomposition and enough protein to reproduce explosively. Too much carbon (>40:1) and the pile sits cold — microbes lack nitrogen to multiply. Too much nitrogen (<20:1) and the pile smells of ammonia — excess nitrogen escapes as gas. The 30:1 ratio keeps the pile hot, fast, and odour-free.",
        },
        {
          type: "paragraph",
          text: "Turning the pile serves three purposes: it reintroduces oxygen (microbes are aerobic and suffocate without air), it redistributes moisture and heat evenly, and it moves outer material into the hot centre where it can be fully decomposed. Turn when the core temperature drops below 50°C — this indicates oxygen depletion. A well-managed hot pile is turned 4–6 times over its 4–8 week life. Each turn should raise temperature back to 60°C+ within 24–48 hours.",
        },
        {
          type: "code",
          prompt: true,
          text: "hot-compost-recipe\n[brown] dry leaves, straw, cardboard     3 parts (carbon)\n[green] food scraps, fresh grass, manure  1 part (nitrogen)\n[moist] squeeze test — drip but not stream (50–60%)\n[size]  minimum 1 m × 1 m × 1 m (heat retention)\n[temp]  55–70°C — turn when drops below 50°C\n[kill]  60°C for 3 days kills weed seeds & pathogens",
        },
        {
          type: "note",
          tone: "warn",
          text: "Meat, dairy, and oily food should NOT go in hot compost — they attract pests and slow decomposition. Stick to plant-based materials and fresh manure for reliable hot composting.",
        },
        {
          type: "list",
          items: [
            "Carbon (browns) provides energy; nitrogen (greens) provides protein for microbes.",
            "The 30:1 C:N ratio keeps the pile hot, fast, and odour-free.",
            "Turn the pile when core temperature drops below 50°C — oxygen is depleted.",
            "60°C for 3 days kills most weed seeds and plant pathogens.",
            "Minimum pile size is 1 m³ — smaller piles lose heat too fast.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=XOu60D6VGqc",
          caption: "How to make hot compost from start to finish.",
          summary: "A start-to-finish guide to making hot compost. It covers building the pile, turning it, and judging when the compost is ready.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell Composting",
              url: "https://compost.css.cornell.edu/",
              note: "The recipes that hit 55-70 C: 25-30:1 carbon to nitrogen, 50-60% moisture and regular turning.",
            },
            {
              label: "Cornell - Compost Microorganisms",
              url: "https://compost.css.cornell.edu/microorg.html",
              note: "The bacteria and fungi that actually drive a hot pile - and what each temperature range means.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Hot composting",
          passPercent: 60,
          questions: [
            {
              question: "Why does a pile with too much nitrogen (<20:1) smell of ammonia?",
              options: [
                "Excess nitrogen that microbes cannot use escapes as ammonia gas",
                "The pile is too cold",
                "Ammonia is produced by worms",
                "The pile is too wet",
              ],
              answerIndex: 0,
            },
            {
              question: "When should you turn a hot compost pile?",
              options: [
                "Every day regardless of temperature",
                "When the core temperature drops below 50°C",
                "Only once at the very end",
                "Never — turning slows decomposition",
              ],
              answerIndex: 1,
            },
            {
              question: "What does a well-managed hot pile achieve after each turn?",
              options: [
                "The pile doubles in size",
                "Temperature drops permanently",
                "Temperature returns to 60°C+ within 24–48 hours",
                "Nothing changes",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is the minimum pile size 1 m³?",
              options: [
                "Larger piles are harder to turn",
                "Minimum size is arbitrary",
                "Smaller piles look unprofessional",
                "Smaller piles lose heat too fast to sustain thermophilic temperatures",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Vermicomposting and bokashi",
      objectives: [
        "Remember — state the operating needs of red wiggler worms.",
        "Understand — explain how bokashi fermentation differs from aerobic composting.",
        "Apply — set up a worm bin or bokashi bucket for a household waste stream.",
        "Evaluate — choose between hot, worm, and bokashi systems for a given waste type.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Vermicomposting uses red wiggler worms (Eisenia fetida) to convert food waste into castings — the richest natural fertilizer. Bokashi is anaerobic fermentation using Effective Microorganisms, perfect for meat and dairy that hot compost cannot handle.",
        },
        {
          type: "paragraph",
          text: "Red wigglers are surface-dwelling worms that thrive in decomposing organic matter — unlike earthworms that burrow deep into soil. A healthy worm population of 1,000 adults (roughly 0.5 kg) can process 0.5 kg of food waste per day. Their castings contain 5× more nitrogen, 7× more phosphorus, and 11× more potassium than the surrounding soil, plus beneficial microbes and plant growth hormones. The 'worm tea' (liquid that drains from the bin) is a liquid fertiliser that can be diluted 10:1 and applied directly to plants.",
        },
        {
          type: "paragraph",
          text: "Bokashi is a Japanese fermentation technique that uses anaerobic bacteria ( Effective Microorganisms — a mix of lactic acid bacteria, yeasts, and photosynthetic bacteria) to pickle organic waste in an airtight bucket. Unlike composting, bokashi does not decompose the waste — it ferments it, preserving nutrients while eliminating pathogens and odour. The fermented product must be buried in soil 2–4 weeks before planting, where soil microbes complete the decomposition. Bokashi can handle meat, dairy, bones, and cooked food — materials that hot compost cannot process.",
        },
        {
          type: "list",
          items: [
            "Red wigglers eat half their body weight per day.",
            "Bedding: shredded newspaper, coconut coir, or cardboard.",
            "Bokashi produces fermented pickled waste — bury it in soil 2 weeks before planting.",
            "Vermicastings are 5× richer in nitrogen than the original waste.",
            "Worm tea (diluted 10:1) is a liquid fertiliser for direct plant application.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "vermicompost-setup\n[worms]     1,000 red wigglers = 0.5 kg adults\n[capacity]  0.5 kg food waste/day · 180 kg/year\n[bedding]    shredded newspaper or coconut coir\n[castings]   5× N · 7× P · 11× K vs surrounding soil\n[tea]        drain liquid · dilute 10:1 · apply to plants\n\nbokashi-process\n[bucket]     airtight · layer waste + bokashi bran\n[ferment]    2 weeks anaerobic · no odour\n[burial]     dig into soil · 2–4 weeks before planting\n[handle]     meat, dairy, bones — hot compost cannot",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=g5Sag75OAXY",
          caption: "How to start a worm bin — vermicomposting in a worm tower.",
          summary: "A guide to starting a worm bin in a worm tower. It shows how to set up the bin, add worms, and harvest the castings.",
        },
        {
          type: "note",
          tone: "info",
          text: "The ideal vermicompost bin temperature is 15–25°C. Worms die above 35°C and go dormant below 10°C. In tropical climates, shade the bin and add ice packs in heatwaves. In cold climates, insulate with straw bales.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oregon State EM 9034 - Composting with Worms",
              url: "https://extension.oregonstate.edu/catalog/em-9034-composting-worms",
              note: "Red wiggler bins: stocking rates, bedding, feeding and harvesting castings.",
            },
            {
              label: "WSU Kitsap Extension - Bokashi Composting",
              url: "https://extension.wsu.edu/kitsap/bokashi-composting/",
              note: "The anaerobic fermentation alternative - sealed container, inoculated bran and food waste in weeks.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Vermicomposting and bokashi",
          passPercent: 60,
          questions: [
            {
              question: "Why are red wigglers preferred over regular earthworms for composting?",
              options: [
                "They are surface-dwelling and thrive in decomposing organic matter, unlike deep-burrowing earthworms",
                "They produce more waste",
                "They survive in any temperature",
                "They are larger and stronger",
              ],
              answerIndex: 0,
            },
            {
              question: "How does bokashi differ from traditional composting?",
              options: [
                "It uses the same aerobic process but faster",
                "It uses anaerobic fermentation to pickle waste, preserving nutrients before soil burial",
                "It only works with plant-based materials",
                "It requires no container",
              ],
              answerIndex: 1,
            },
            {
              question: "Worm tea should be applied to plants at what dilution?",
              options: [
                "Undiluted for maximum strength",
                "1:1 with water",
                "10:1 with water",
                "100:1 with water",
              ],
              answerIndex: 2,
            },
            {
              question: "Bokashi can handle which materials that hot compost cannot?",
              options: [
                "Wood chips only",
                "Sand and gravel",
                "Dry leaves and straw",
                "Meat, dairy, and bones",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Soil testing and interpretation",
      objectives: [
        "Remember — list the core results on a soil test: pH, organic matter, NPK, and CEC.",
        "Understand — explain why pH and organic matter control nutrient availability.",
        "Apply — interpret a soil report and translate it into amendment actions.",
        "Analyze — diagnose a deficiency that is really a pH or organic matter problem.",
      ],
      content: [
        {
          type: "paragraph",
          text: "You cannot fix what you do not measure. A soil test tells you pH, nutrient levels, organic matter content, and cation exchange capacity. Test before amending — otherwise you are guessing, and guessing costs money.",
        },
        {
          type: "paragraph",
          text: "Soil pH is the master variable — it controls nutrient availability regardless of how much nutrient is present. At pH below 5.5, iron and aluminium become soluble and can reach toxic levels while phosphorus locks up with aluminium. At pH above 7.5, iron, manganese, and zinc become unavailable even if they exist in the soil. The 'sweet spot' of 6.0–7.0 keeps the widest range of nutrients available. A $10 pH test can prevent $500 of wasted fertilizer applied to soil where plants cannot absorb it.",
        },
        {
          type: "paragraph",
          text: "Organic matter (OM) percentage is the single best indicator of overall soil health. Below 2%, soil has poor structure, low water-holding capacity, and limited microbial activity. At 3–5%, soil is productive with good aggregation. Above 5%, soil is exceptionally fertile. The difference between 1% and 3% OM is approximately 20,000 gallons of additional water-holding capacity per acre — which can be the difference between crop survival and crop failure in a drought.",
        },
        {
          type: "list",
          items: [
            "Test soil once per year, at the same time, in the same spot.",
            "pH 6.0–7.0 is optimal for most crops — it controls nutrient availability.",
            "Low organic matter (<2%): add compost at 2–5 kg per m².",
            "High phosphorus: stop adding manure or bone meal.",
            "CEC (cation exchange capacity) measures soil's ability to hold and release nutrients.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "soil-test-interpretation\n[pH]    6.0–7.0 — ideal for most vegetables\n[OM]    <2% — needs compost addition (2–5 kg/m²)\n[N]     low — add legume cover crop or compost\n[P]     high — stop adding phosphorus amendments\n[K]     test and adjust annually\n[CEC]   >15 meq/100g — good nutrient-holding capacity",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=UK_L6xVAw_A",
          caption: "How to understand soil test results — how to read the report and use it to monitor soil nutrient levels.",
          summary: "A guide to reading a soil test report. It shows what the results mean and how to use them to track nutrient levels in your soil.",
        },
        {
          type: "note",
          tone: "warn",
          text: "A soil test without proper sampling is useless. Take 10–15 sub-samples from across the area, mix them, and send 200 g of the mixed sample. A single sample from one spot does not represent the whole field.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Missouri Extension G9077 - Soil Testing",
              url: "https://extension.missouri.edu/publications/g9077",
              note: "Sampling the same way every time and reading pH, nutrients and organic matter before you amend.",
            },
            {
              label: "OSU Extension EC 1478 - Soil Test Interpretation Guide",
              url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
              note: "Turn lab numbers into decisions - what each value means and what it implies for amendments.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Soil testing",
          passPercent: 60,
          questions: [
            {
              question: "Why is soil pH called the 'master variable'?",
              options: [
                "It controls nutrient availability regardless of how much nutrient is present in the soil",
                "It is the only test that matters",
                "It determines soil colour",
                "It is the easiest test to perform",
              ],
              answerIndex: 0,
            },
            {
              question: "The difference between 1% and 3% organic matter in water-holding capacity is approximately:",
              options: [
                "2,000 gallons per acre",
                "20,000 gallons per acre",
                "No measurable difference",
                "200 gallons per acre",
              ],
              answerIndex: 1,
            },
            {
              question: "If a soil test shows high phosphorus, you should:",
              options: [
                "Apply lime immediately",
                "Add more bone meal to raise it further",
                "Stop adding phosphorus-containing amendments like manure and bone meal",
                "Ignore the result",
              ],
              answerIndex: 2,
            },
            {
              question: "Why take 10–15 sub-samples instead of one sample?",
              options: [
                "More samples always give higher readings",
                "It is required by law",
                "It costs the same as one sample",
                "A single spot does not represent the whole field's variation",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Organic amendments: lime, gypsum, and rock minerals",
      objectives: [
        "Remember — state what lime, gypsum, and rock phosphate each add to soil.",
        "Understand — explain why gypsum corrects calcium without shifting pH.",
        "Apply — choose an amendment from a soil test result and set an application rate.",
        "Evaluate — judge when over-amending does more harm than good.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Compost builds organic matter; mineral amendments correct specific deficiencies. Lime raises pH in acidic soils. Gypsum adds calcium without changing pH. Rock phosphate and glacial rock dust provide slow-release micronutrients. Match the amendment to the test result.",
        },
        {
          type: "paragraph",
          text: "Agricultural lime (calcium carbonate) works by neutralising soil acidity. As lime dissolves, it releases calcium ions that displace hydrogen ions (the cause of acidity) from soil particles. The hydrogen combines with carbonate to form water and CO₂ — literally washing acidity out of the soil. Lime takes 3–6 months to fully react, so apply in autumn for spring effect. The rate depends on buffering capacity: clay soils need more lime than sandy soils to shift the same pH because clay particles hold more hydrogen ions.",
        },
        {
          type: "paragraph",
          text: "Gypsum (calcium sulfate) is unique among amendments because it adds calcium and sulfur without changing pH. This makes it invaluable for correcting calcium deficiencies in acidic soils where lime would push pH too high, or for improving clay soil structure. Gypsum works by flocculating clay particles — the calcium ions bind tiny clay particles into larger aggregates, creating pore spaces for water and air. This structural improvement can reduce surface crusting and improve root penetration within one season.",
        },
        {
          type: "list",
          items: [
            "Agricultural lime: raises pH, apply 2–4 kg per 10 m² in autumn.",
            "Gypsum: adds calcium and sulfur, safe for all pH levels.",
            "Rock phosphate: slow-release phosphorus for 4+ years.",
            "Epsom salt (magnesium sulfate): use only if magnesium is confirmed low.",
            "Lime takes 3–6 months to fully react — apply in autumn for spring effect.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "amendment-guide\n[lime]     CaCO₃ · raises pH · 2–4 kg/10m² · apply autumn\n           clay needs more than sand (higher buffering)\n[gypsum]   CaSO₄ · adds Ca+S without pH change\n           flocculates clay · improves structure in 1 season\n[rock-P]   slow-release P for 4+ years\n           best in acidic soils (pH <6.0)\n[Epsom]    MgSO₄ · only if Mg confirmed low\n[warn]     over-liming pushes pH >7.5 · locks out Fe, Mn, Zn",
        },
        {
          type: "note",
          tone: "warn",
          text: "More is not better with amendments. Over-liming can push pH too high, locking out iron and manganese. Over-applying Epsom salt can cause magnesium toxicity. Always test first and apply recommended rates.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=oD8zCenTOHA",
          caption: "Understanding garden calcium — dolomitic lime, gypsum, and how they affect pH.",
          summary: "An explanation of calcium sources for gardens, including dolomitic lime, gypsum, and rock minerals. It covers how each one affects soil pH and supply of calcium.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "K-State MF1065 - Liming Acid Soils",
              url: "https://bookstore.ksre.ksu.edu/download/liming-acid-soils_MF1065",
              note: "How lime raises pH, effective neutralizing value and rates that fix acidity rather than guess at it.",
            },
            {
              label: "Ohio State AgBMPs - Amending Soils with Lime or Gypsum (NRCS 333)",
              url: "https://agbmps.osu.edu/bmp/amending-soils-lime-or-gypsum-nrcs-333",
              note: "Lime versus gypsum side by side: calcium without pH change, and when each mineral earns its place.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Mineral amendments",
          passPercent: 60,
          questions: [
            {
              question: "Why would you choose gypsum over lime to add calcium?",
              options: [
                "Gypsum adds calcium without changing pH, making it safe when pH is already correct",
                "Gypsum works faster than lime",
                "Lime cannot add calcium",
                "Gypsum is always cheaper",
              ],
              answerIndex: 0,
            },
            {
              question: "How does gypsum improve clay soil structure?",
              options: [
                "It dissolves the clay completely",
                "Calcium ions flocculate clay particles into larger aggregates, creating pore spaces",
                "It adds organic matter to the clay",
                "It has no effect on clay structure",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should lime be applied in autumn rather than spring?",
              options: [
                "Autumn application has no advantage",
                "Lime is cheaper in autumn",
                "Lime takes 3–6 months to fully react, so autumn application is ready for spring planting",
                "Spring soil is too wet for lime",
              ],
              answerIndex: 2,
            },
            {
              question: "Clay soils need more lime than sandy soils to shift pH because:",
              options: [
                "Sandy soils absorb lime faster",
                "It is a tradition with no scientific basis",
                "Clay is more expensive to amend",
                "Clay particles hold more hydrogen ions (higher buffering capacity)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Compost application rates and timing",
      objectives: [
        "Remember — recall the standard application depths for maintenance and degraded soil.",
        "Understand — explain how timing and method, top-dressing versus incorporation, change results.",
        "Apply — compute compost volume and weight for an area and target depth.",
        "Create — build an annual compost application plan for the operation.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Timing matters as much as quantity. Apply compost in autumn so it integrates before spring planting. For established gardens, 2–5 cm per year maintains fertility. For degraded land, heavier applications of 5–10 cm in the first year can jumpstart recovery.",
        },
        {
          type: "paragraph",
          text: "Application method affects results. Surface application (top-dressing) feeds the soil food web from the top down — it improves the top 5–10 cm over 1–2 seasons and is ideal for established gardens and lawns. Incorporation (mixing compost into the top 15–20 cm with a rototiller or fork) works faster and is better for new beds or degraded soil where the entire root zone needs improvement. The trade-off: incorporation disturbs soil structure and microbial networks, while top-dressing preserves them but works more slowly.",
        },
        {
          type: "paragraph",
          text: "Rate calculation is straightforward. One cubic metre of compost weighs approximately 400–600 kg depending on moisture content. To apply 5 cm over 100 m², you need 5 m³ (approximately 2,000–3,000 kg). For annual maintenance at 2–3 cm, that drops to 2–3 m³ per 100 m². The investment in compost pays for itself within 2–3 seasons through reduced fertilizer costs, improved water efficiency, and higher yields. Many farmers report 20–30% yield increases in the first year of consistent compost application.",
        },
        {
          type: "list",
          items: [
            "Autumn application: compost breaks down over winter, ready for spring.",
            "2–5 cm annually for established gardens.",
            "5–10 cm first year for degraded or compacted soil.",
            "Top-dress lawns with 1 cm of fine compost — do not bury the grass.",
            "Never mix fresh compost directly with seed — it can burn germinating roots.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "application-rates\n[established]  2–5 cm per year — annual top-dress\n[degraded]      5–10 cm first year, then 2–5 cm maintenance\n[lawn]          1 cm fine compost — top-dress only\n[timing]        autumn preferred — integrates over winter\n\nvolume-calc\n[area]    100 m² · 5 cm depth = 5 m³ compost\n[weight]   5 m³ × 500 kg/m³ = 2,500 kg\n[annual]   2–3 cm = 2–3 m³ = 1,000–1,500 kg",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=s71f18ila1c",
          caption: "Different composts explained — when to spread and how much to apply.",
          summary: "A guide to different types of compost and how to use them. It covers when to spread compost and how much to apply.",
        },
        {
          type: "note",
          tone: "info",
          text: "Compost applied on the surface in spring can act as mulch — suppressing weeds and retaining moisture — while simultaneously feeding the soil. This dual-purpose application saves time and provides two benefits for one effort.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oregon State EM 9308 - How to Use Compost in Gardens and Landscapes",
              url: "https://extension.oregonstate.edu/catalog/em-9308-how-use-compost-gardens-landscapes",
              note: "Layer depths for new and established beds and the timing that lets compost integrate before planting.",
            },
            {
              label: "NC State Extension - Compost Production and Use in Sustainable Farming Systems",
              url: "https://content.ces.ncsu.edu/compost-production-and-use-in-sustainable-farming-systems",
              note: "Agronomic rates per acre and what compost actually delivers in first-year nutrients.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Application timing",
          passPercent: 60,
          questions: [
            {
              question: "Why apply compost in autumn rather than spring?",
              options: [
                "Compost integrates over winter, ready for spring planting without disturbing seedbeds",
                "Spring soil cannot absorb compost",
                "Pests are more active in spring",
                "Autumn compost is higher quality",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the trade-off between top-dressing and incorporation?",
              options: [
                "Top-dressing is always better",
                "Top-dressing preserves soil structure but works slowly; incorporation works faster but disturbs microbial networks",
                "Incorporation is always better",
                "There is no meaningful difference",
              ],
              answerIndex: 1,
            },
            {
              question: "To apply 5 cm of compost over 100 m², you need approximately:",
              options: [
                "0.5 m³",
                "5 m³ (about 2,000–3,000 kg)",
                "50 m³",
                "500 kg only",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should fresh compost not be mixed directly with seed?",
              options: [
                "Compost repels water from seeds",
                "It is too heavy for seeds to push through",
                "It can burn germinating roots with high nutrient concentrations and ammonia",
                "Seeds do not need nutrients",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
