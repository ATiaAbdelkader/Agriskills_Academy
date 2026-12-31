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

export const extraCourse84: ExtraCourse = {
  title: "Sheep & Goat Production",
  description: "Run profitable small ruminant operations — breeding, nutrition, parasite control, housing, and marketing meat, milk, and fiber from sheep and goats.",
  category: "Livestock & Aquaculture",
  priceCents: 0,
  durationMinutes: 31,
  instructor: "Dr. Yusuf Al-Rashid",
  instructorTitle: "Small Ruminant Veterinarian",
  order: 84,
  modules: [
    {
      title: "Choosing Your System and Breeds",
      objectives: [
        "Remember — compare the main sheep and goat breed types (meat, dairy, fiber, hair).",
        "Understand — how climate, labor, and markets shape system choice.",
        "Apply — match breeds to production goals and available resources.",
        "Evaluate — judge which production system fits your farm's constraints.",
      ],
      content: [
        { type: "paragraph", text: "Small ruminants suit small farms remarkably well: low capital entry ($200-800 per animal vs $1,500-3,000 for cattle), fast reproduction (goats can kid twice per year; ewes lamb annually with 150-200% lambing rates in managed flocks), and multiple revenue streams — meat, milk, fiber, and land clearing services. The global goat meat market alone is worth $4.5 billion and growing 3-5% annually." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=cLtboidH9u4",
          caption: "Choosing the right goat breed for your goat farm.",
          summary: "A video on choosing the right goat breed for a goat farm. It covers breeds and the traits that suit different goals.",
        },
        { type: "code", text: "Breed Selection Guide by Product:\n\nMEAT BREEDS:\n  Goats:  Boer (40-50 kg mature, 200-300g/day ADG)\n          Savanna (hardy, disease-resistant, 35-45 kg)\n          Kiko (feral-derived, low input, 30-40 kg)\n          Spanish (smaller, 25-35 kg, excellent foragers)\n  Sheep:  Dorper (45-70 kg, hair sheep, parasite resistant)\n          Katahdin (36-55 kg, hair, parasite resistant)\n          Suffolk (90-135 kg, wool + meat, classic)\n          Hampshire (80-135 kg, heavy muscling)\n          Dorset (60-90 kg, can breed out of season)\n\nDAIRY BREEDS:\n  Goats:  Saanen (680-900 kg/yr, white, calm)\n          Alpine (540-820 kg/yr, colorful, robust)\n          Nubian (340-540 kg/yr, high butterfat 4-5%)\n          LaMancha (360-680 kg/yr, tiny ears, quiet)\n  Sheep:  East Friesian (450-900 kg/yr, true dairy)\n          Lacaune (350-500 kg/yr, French dairy breed)\n          East Friesian x Lacaune cross = top commercial\n\nFIBER BREEDS:\n  Goats:  Cashmere (0.3-0.5 kg fleece, $30-100/kg raw)\n          Angora/Mohair (4-6 kg fleece, $15-25/kg)\n  Sheep:  Merino (4-12 kg, finest wool, $8-20/kg)\n          Rambouillet (4-8 kg, fine wool + meat)\n          Lincoln/Border Leicester (longwool, $3-8/kg)\n\nDUAL-PURPOSE (Meat + Milk or Meat + Wool):\n  Goats:  Boer x Saanen cross (meat + moderate milk)\n  Sheep:  Dorset (meat + maternal + out-of-season)\n         Polypay (meat + moderate milk, 2 lambs/yr)" },
        { type: "paragraph", text: "Match animals to your resources honestly. Intensive dairy demands twice-daily milking 365 days per year without exception — weekends, holidays, and during illness. Pasture-based meat flocks tolerate part-time management with weekly checks. Hair sheep breeds (Katahdin, St. Croix, Dorper) trade wool value for superior parasite resistance and minimal shearing costs — a decisive advantage in warm, humid climates where barber pole worms thrive." },
        { type: "paragraph", text: "Stocking Rate and Land Requirements: Pasture-based meat flocks need 5-15 animals per hectare depending on rainfall and soil fertility (1 animal per 0.07-0.20 hectares). Dairy goats need 8-12 animals per hectare on improved pasture with supplementation. Always start with fewer animals than you think you need — learning curves are steep and overstocking destroys pastures, leads to parasite explosions, and overwhelms management capacity. A 25-animal starter flock teaches you everything before you scale." },
        { type: "note", tone: "info", text: "Start with the market, then the breed: meat sheep (Suffolk, Dorper), dairy goats (Saanen, Nubian), and fiber breeds each carry different inputs and premiums. High lambing rates (150–200%) only pay off if your management can support them." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NMSU CR-604 — Sheep Production and Management",
              url: "https://pubs.nmsu.edu/_circulars/CR604/index.html",
              note: "Breeds, production systems and flock management in one circular.",
            },
            {
              label: "Penn State — Sheep: Production and Management",
              url: "https://extension.psu.edu/animals-and-livestock/sheep/production-and-management/",
              note: "Breeds and selection, nutrition, health and grazing basics.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why choose hair sheep breeds like Katahdin in humid climates?", options: ["They need no water", "They grow largest", "Superior parasite resistance eliminates shearing costs", "Better milk yield"], answerIndex: 2 },
          { question: "What is the risk of buying cheap untested stock?", options: ["Higher feed costs only", "They grow faster", "None if they look healthy", "Introducing permanent herd infections such as CL, CAE, or OPP"], answerIndex: 3 },
          { question: "How many animals should a beginner start with?", options: ["Around 25 animals to learn management before scaling", "2-3 animals only", "100+", "As many as possible"], answerIndex: 0 },
          { question: "Which dairy goat breed produces the highest volume?", options: ["Nubian", "Saanen (680-900 kg/year)", "Alpine", "LaMancha"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Nutrition and Feeding Management",
      objectives: [
        "Remember — list the nutrient needs at each stage (maintenance, gestation, lactation, growth).",
        "Understand — how rumen function and forage quality drive feeding decisions.",
        "Apply — do basic ration checks using body weight, forage test, and stage.",
        "Analyze — read body condition scores as a feeding management tool.",
      ],
      content: [
        { type: "paragraph", text: "Sheep and goats are ruminants designed to harvest forage — grain-heavy feeding is expensive ($0.25-0.50/kg grain vs $0.05-0.10/kg good pasture) and invites acidosis, urinary calculi in wethers/rams, and enterotoxemia. Base the ration on quality forage (pasture, hay), then supplement strategically: lactating does/ewes, growing lambs/kids, and late-gestation females genuinely need more energy and protein than the maintenance flock." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=VDHzK8zjq6k",
          caption: "Introduction to sheep nutrition and feeding.",
          summary: "An introduction to sheep nutrition and feeding. It covers what sheep need in their diet and how to feed them.",
        },
        { type: "code", text: "Nutrient Requirements by Class:\n\nAnimal Class        | DM Intake    | CP%   | ME (Mcal/kg)\n                    | (% of BW)    |       |\n--------------------|-------------|-------|-------------\nMaintenance adult   | 2.0-2.5%    | 8-10  | 2.0-2.2\nLate gestation      | 2.0-2.5%    | 11-14 | 2.3-2.5\nLactation (peak)    | 3.5-5.0%    | 14-18 | 2.5-2.8\nGrowing kids/lambs  | 3.0-4.0%    | 14-16 | 2.4-2.6\nCastrated males     | 2.5-3.0%    | 10-12 | 2.2-2.4\n\nBCS Score Guide (1-5 scale):\n  1 = Emaciated (spine prominent, no fat)\n  2 = Thin (spine easily felt, no fat cover)\n  2.5 = Ideal for breeding (spine felt with pressure)\n  3 = Good (spine rounded, fat cover felt)\n  3.5 = Ideal pre-lambing/kidding\n  4 = Fat (spine not felt, fat deposits)\n  5 = Obese (sows cannot stand properly)\n\nTargets:\n  Breeding: 2.5-3.0 (thin = low conception rate)\n  Pre-lambing: 3.0-3.5 (too fat = pregnancy toxemia)\n  Weaning: 2.5-3.0 (reset for next cycle)" },
        { type: "paragraph", text: "Body Condition Scoring (BCS) is your cheapest diagnostic tool. Score monthly by feeling the spine and ribs at the loin (between last rib and hip bone). Target 2.5-3.5 at breeding; thin females fail to conceive (energy deficit suppresses GnRH pulsatility), overly fat ones suffer pregnancy toxemia (ketosis from rapid fetal glucose demand). One ration cannot fit a mixed-condition flock — sort animals into feeding groups by BCS monthly." },
        { type: "paragraph", text: "Mineral supplementation is non-negotiable: loose minerals (not blocks — goats and sheep use their lips to manipulate loose minerals, cannot effectively lick blocks) formulated specifically for sheep or goats offered free-choice. Critical warning: sheep are extremely copper-sensitive — never feed goat, cattle, or sheep-and-goat combo minerals to sheep. Copper accumulates in the liver and causes acute hemolytic crisis at toxic levels (even 20-30 ppm over weeks can kill). Goats conversely often need more copper than multi-species mixes provide (10-20 ppm supplemental copper)." },
        { type: "paragraph", text: "Forage Quality Testing: Send hay samples to a forage lab before feeding ($15-25/test) to know what you are actually providing. Crude protein in hay ranges from 6% (poor) to 18% (premium alfalfa). If protein is below 10% for lactating animals, supplement with protein blocks (20-40% CP) or soybean meal (44% CP at $0.50-0.70/kg). Mineral supplementation should be based on forage test results, not guesswork." },
        { type: "note", tone: "info", text: "Forage is the cheapest feed: good pasture at $0.05–0.10/kg dry matter vs $0.25–0.50/kg grain. Body condition scoring (target 2.5–3.0 in goats, ~3 in ewes at breeding) tells you when to supplement — before problems are visible." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oregon State EC-1652 — Nutrition and Feeding for Sheep and Goats",
              url: "https://extension.oregonstate.edu/catalog/ec-1652-nutrition-feeding-sheep-goats",
              note: "The five essential nutrients and how to balance them for both species.",
            },
            {
              label: "Merck Vet Manual — Nutritional Requirements of Goats",
              url: "https://www.merckvetmanual.com/management-and-nutrition/nutrition-goats/nutritional-requirements-of-goats",
              note: "Body condition scoring (2.5–3.0 target) and nutrient needs by stage.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What BCS range should breeding females reach?", options: ["BCS does not matter", "0.5-1.0", "2.5-3.5", "5.0"], answerIndex: 2 },
          { question: "Which mineral rule protects sheep?", options: ["No minerals needed on grass", "Salt alone suffices", "Double all copper", "Never feed goat or cattle minerals to sheep due to copper toxicity"], answerIndex: 3 },
          { question: "Why should minerals be loose, not in block form?", options: ["Goats and sheep use their lips to manipulate loose minerals but cannot effectively lick blocks", "Blocks attract rodents", "Loose minerals dissolve faster", "Loose minerals are cheaper"], answerIndex: 0 },
          { question: "Why does pregnancy toxemia affect overly fat ewes?", options: ["Fat ewes eat less feed", "Rapid fetal glucose demand overwhelms fat ewes metabolic ability, causing ketosis", "Fat ewes cannot exercise", "The fetus is too large"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Parasite Control Done Right",
      objectives: [
        "Remember — describe the internal parasite lifecycle and its pasture phase.",
        "Understand — why blanket deworming accelerates resistance.",
        "Apply — use FAMACHA scoring and targeted selective treatment.",
        "Analyze — design grazing and rest periods that break the parasite cycle.",
      ],
      content: [
        { type: "paragraph", text: "Haemonchus contortus (barber pole worm) is the number one killer of sheep and goats worldwide, thriving in warm, humid conditions. A single female worm produces 5,000-10,000 eggs per day. The old calendar-deworming approach (treat every 4-6 weeks on schedule) created widespread drug resistance — many farms now face worms surviving all three available dewormer classes (benzimidazoles, levamisole, macrocyclic lactones). Resistance management IS parasite control now." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=PcgKxXB4txI",
          caption: "External parasite control in sheep and goats.",
          summary: "A video on external parasite control in sheep and goats. It covers diagnosis, prevention, and treatment of external parasites.",
        },
        { type: "code", text: "FAMACHA Eye Color Scoring:\n\nScore 1: Bright pink/red = Healthy (DO NOT deworm)\nScore 2: Pink-red = Mild anemia (DO NOT deworm)\nScore 3: Pink = Moderate (consider deworming)\nScore 4: Pale pink = Severe (DEWORM immediately)\nScore 5: White/paper = Critical (deworm + supportive care)\n\nFAMACHA protocol:\n  - Score every 2-4 weeks during warm season\n  - Only treat Score 3+ animals\n  - Use a combination dewormer (2 classes simultaneously)\n  - Wait 10-14 days, re-score and re-treat if still 4-5\n  - Record all treatments by animal ID\n\nFecal Egg Count (FEC) Monitoring:\n  - Collect fresh feces per rectum from 10-15 animals\n  - Send to lab or count with McMaster slide ($5-15/test)\n  - < 500 EPG = low burden (no treatment)\n  - 500-1000 EPG = moderate (treat if FAMACHA 3+)\n  - > 1000 EPG = high (treat and investigate)\n  - Post-treatment FEC reduction test:\n    Count again 10-14 days after deworming\n    If < 95% reduction = RESISTANCE confirmed\n\nREFUGIA CONCEPT:\n  Leave 20-30% of the flock UNDREATED\n  These susceptible worms dilute resistant genes\n  DO NOT move freshly dewormed animals to clean pasture\n  (they shed resistant eggs onto clean ground)\n  Instead, move them to moderately contaminated ground" },
        { type: "paragraph", text: "Pasture Management for Parasite Control: Most worm larvae live in the bottom 5-8 cm of pasture sward. Graze to 8-10 cm residual height and then rotate to new paddock. Avoid grazing below 5 cm where contamination is highest. Alternate species: cattle and horse parasites do not infect sheep/goats and vice versa. Grazing cattle or horses before small ruminants on the same pasture breaks the worm cycle. Sacrifice paddocks (where animals congregate around water/feeders) should be established and harrowed during hot, dry weather to desiccate eggs." },
        { type: "paragraph", text: "Targeted Selective Treatment (TST): Treat only animals that need it based on FAMACHA scores and body condition. This maintains a population of drug-susceptible worms in refugia (the untreated animals) that dilute resistant genes in the overall worm population. Combined with pasture rotation, genetic selection for parasite resistance, and nutritional management, TST can maintain effective dewormers for decades rather than the 5-10 years that calendar deworming provides. The economic savings from treating 20-40% of the flock instead of 100% are substantial." },
        { type: "note", tone: "warn", text: "Barber pole worm is the #1 killer of small ruminants — a single female lays 5,000–10,000 eggs a day. Calendar deworming breeds resistant worms; FAMACHA-based selective treatment (deworm only the anemic 10–20%) preserves drug effectiveness and cuts costs." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NCAT ATTRA — Managing Internal Parasites in Sheep and Goats",
              url: "https://www.ncat.org/publication/managing-internal-parasites-in-sheep-and-goats/",
              note: "FAMACHA anemia scoring and selective deworming for barber pole worm.",
            },
            {
              label: "Univ. of Rhode Island — Northeast Small Ruminant Parasite Control",
              url: "https://web.uri.edu/sheepngoat/",
              note: "Regional integrated parasite management for Haemonchus contortus.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does FAMACHA scoring measure?", options: ["Appetite", "Weight gain", "Eyelid color indicating anemia level from blood-feeding worms", "Wool quality"], answerIndex: 2 },
          { question: "Why graze cattle before sheep?", options: ["Sheep follow cattle naturally", "It doubles stocking rate", "Cattle mow the grass evenly", "Cattle parasites do not infect sheep, breaking the worm cycle"], answerIndex: 3 },
          { question: "What does a fecal egg count reduction below 95% after deworming indicate?", options: ["Drug resistance is present in the worm population", "The animal needs more food", "The test is wrong", "The dewormer worked well"], answerIndex: 0 },
          { question: "Why should freshly dewormed animals NOT be moved to clean pasture?", options: ["They are too weak to travel", "They shed resistant worm eggs onto the clean pasture, defeating the purpose", "Clean pasture lacks minerals", "The dewormer needs sunlight to work"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Breeding, Kidding and Lambing",
      objectives: [
        "Understand — the breeding calendar, gestation lengths, and kidding/lambing signals.",
        "Apply — prepare ewes/does and pens for a clean birthing season.",
        "Analyze — recognize when to intervene in a difficult birth.",
        "Create — a breeding and lambing season plan with health protocols.",
      ],
      content: [
        { type: "paragraph", text: "Plan breeding seasons around feed availability and market demand. Ewes are seasonally polyestrous — they cycle in fall (short days) and lamb in spring when pasture growth peaks. Does are generally not seasonal and can breed year-round, but many producers target spring or fall kidding to align with market windows. Flushing (increasing nutrition 2-3 weeks pre-breeding) increases ovulation rates by 15-30% in both species." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=E8pvks-yl7o",
          caption: "Pasture lambing vs shed lambing or kidding.",
          summary: "A video comparing pasture lambing with shed lambing or kidding. It covers the pros and cons of each system.",
        },
        { type: "code", text: "Breeding Management:\n\nRam/Buck Management:\n  Ratio: 1 male per 30-50 females (1:25 for young sires)\n  Breeding soundness exam: semen evaluation + physical\n    check (legs, teeth, feet, scrotal circumference)\n  Scrotal circumference > 30 cm = higher fertility\n  Marking harness with crayon: record breeding dates\n    Change color every 17-21 days (one estrous cycle)\n  Result: know expected lambing/kidding window\n\nEstrous Cycle:\n  Duration: 17 days in sheep, 18-21 days in goats\n  Heat duration: 24-48 hours\n  Signs: flagging tail, mounting others, restlessness,\n    vulvar swelling, clear mucus discharge\n\nGestation:\n  Sheep: 147 days (range: 142-152)\n  Goats: 150 days (range: 145-155)\n\nLate Gestation Management (final 4-6 weeks):\n  - Increase energy gradually (triple fetal growth)\n  - Watch for pregnancy toxemia (twins/triples in fat ewes)\n  - Signs: isolation, aimless walking, not eating, ketone\n    smell on breath, neurological signs\n  - Treatment: propylene glycol drench (60 mL 2x/day)\n  - Prevention: maintain BCS 3.0-3.5, sort thin animals\n    into higher-nutrition group\n  - Vaccinate CDT at 4-6 weeks pre-lambing/kidding\n\nKidding/Lambing Protocol:\n  1. Observe from distance (do not disturb)\n  2. Normal labor: active straining for 30-60 min,\n     followed by delivery within 1-2 hours\n  3. Intervene if: >60 min active straining with no\n     progress, or membrane visible >30 min without\n     delivery, or animal in extreme distress\n  4. Newborn: clear airway, verify breathing, ensure\n     colostrum within 2 HOURS (antibody absorption\n     window closes rapidly)\n  5. Dip navel in 7% iodine (prevents navel ill)\n  6. Tag/identify immediately (ear tag + breed from tag)\n  7. Weigh within 24 hours (birth weight predicts\n     survival: <3 kg lamb or <2 kg kid = at risk)" },
        { type: "paragraph", text: "Colostrum management is the single most important intervention at birth. The first milk contains concentrated immunoglobulins (IgG) that provide passive immunity — kids and lambs are born with no immune memory. They must ingest colostrum within 2 hours of birth (intestinal absorption of large antibody molecules closes rapidly). Target: 50 mL/kg body weight within 12 hours. If the mother will not nurse, bottle-feed stored colostrum or use a colostrum replacer (not supplement — replacer has enough IgG, supplement does not)." },
        { type: "paragraph", text: "Twin and triplet management: multiples are smaller, compete for teats, and are more vulnerable to hypothermia. Mark births and check that each lamb/kid is nursing within 4 hours. Ear-tag the heavier one first (bottom teat) and the lighter one on the upper teat — the heavier one will push up, giving the weaker one access. In cold weather, ensure multiples get supplemental colostrum and consider heat lamps for hypothermia prevention." },
        { type: "note", tone: "info", text: "Breed to the forage calendar: ewes lambing in spring when pasture peaks raise bigger lambs on less grain. Flush ewes 2–3 weeks before breeding, watch late-gestation nutrition (70% of lamb growth happens in the last 6 weeks), and be present at lambing — most losses are management, not genetics." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State — Preparing for Lambing Season",
              url: "https://extension.psu.edu/preparing-for-lambing-season",
              note: "Ewe nutrition, lambing facilities and neonatal care planning.",
            },
            {
              label: "Purdue — The Ideal Lambing Season (PDF)",
              url: "https://ag.purdue.edu/department/ansc/sheep/_docs/ideal_lambing_season.pdf",
              note: "Late-gestation nutrition by litter size for a successful lamb crop.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why vaccinate pregnant females for CDT pre-lambing?", options: ["Regulation requires it", "Protects the mother only", "Colostrum transfers protective antibodies to newborns", "Increases birth weight"], answerIndex: 2 },
          { question: "When should you intervene during delivery?", options: ["Never under any circumstance", "Only for valuable animals", "Immediately at first contraction", "After 30-60 minutes of active straining with no progress"], answerIndex: 3 },
          { question: "Within how many hours must a newborn ingest colostrum for adequate antibody absorption?", options: ["2 hours (absorption window closes rapidly)", "24 hours", "48 hours", "12 hours"], answerIndex: 0 },
          { question: "What is the first sign of pregnancy toxemia in ewes?", options: ["Weight gain", "Isolation from the flock, aimless walking, not eating", "Excessive appetite", "Bright pink eyelids"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Health, Housing and Daily Management",
      objectives: [
        "Remember — list the core health problems (foot rot, mastitis, respiratory disease) and vaccines.",
        "Understand — how housing, ventilation, and hygiene prevent disease.",
        "Apply — run daily health checks and quarantine protocols.",
        "Create — a daily management routine covering feed, water, shelter, and observation.",
      ],
      content: [
        { type: "paragraph", text: "Daily observation catches problems early: an animal standing apart, not coming to feed, droopy ears, or grinding teeth is already sick — by the time clinical signs are obvious, treatment is more expensive and less effective. Develop the habit of watching the flock for 10-15 minutes at every feeding, noting behavior, appetite, and body condition. Catching an issue at FAMACHA score 4 is easier than at score 5." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ueWOxWtnoWc",
          caption: "Best designed sheep and goat housing — a look at sheep and goat housing designs.",
          summary: "A look at sheep and goat housing designs. It shows what a good design needs for health and easy management.",
        },
        { type: "code", text: "Common Diseases and Treatment Protocols:\n\nBarber Pole Worm (Haemonchus contortus):\n  Signs: bottle jaw, pale mucous membranes, lethargy\n  Diagnosis: FAMACHA 4-5 + high FEC\n  Treatment: combination dewormer (BZ + levamisole)\n  Supportive: iron supplement, high-protein feed\n  Prevention: TST program + pasture rotation\n\nFoot Rot (Dichelobacter nodosus + Fusobacterium):\n  Signs: lameness, foul smell, swelling between toes\n  Treatment: foot trim + zinc sulfate foot bath (10%)\n  5-day consecutive foot bath for outbreak\n  Prevention: trim hooves every 6-8 weeks\n  Quarantine new arrivals for foot health\n\nOrf (Sore Mouth - contagious ecthyma):\n  Signs: scabs on lips, mouth, eyelids\n  Treatment: supportive (soft feed, keep clean)\n  Self-limiting in 3-4 weeks\n  Prevention: vaccination in endemic areas\n  ZOONOTIC - handle with gloves\n\nCaseous Lymphadenitis (CL):\n  Signs: abscesses on lymph nodes (jaw, shoulder, leg)\n  Treatment: lance, drain, iodine flush (CONTAGIOUS)\n  Isolate immediately - spreads through direct contact\n  Prevention: vaccination + biosecurity\n  One infected animal can infect entire flock\n\nEnterotoxemia (Pulpy Kidney):\n  Sudden death, often in best-conditioned animals\n  Caused by Clostridium perfringens type D\n  Prevention: CDT vaccine + avoid sudden feed changes\n  Treatment: rarely survives - prevention is critical\n\nPregnancy Toxemia:\n  Signs: not eating, isolation, neurological signs\n  Treatment: propylene glycol 60mL 2x/day + high energy\n  Prevention: manage BCS 3.0-3.5, separate thin/fat\n  Most common in late gestation with multiples" },
        { type: "paragraph", text: "Housing needs are modest: rain shelter and dry bedding matter more than enclosed barns in most climates. Goats are browsers and need browse access (brush, trees, shrubs) — they are not just grass eaters. Sheep are grazers and do better on open pasture. Both need: dry ground to rest on (mud breeds foot problems), wind protection in cold climates, shade in hot climates, and predator-proof night enclosure (woven wire or well-tensioned electric — goats test everything; a bored goat defeats lazy fencing)." },
        { type: "paragraph", text: "Biosecurity basics: quarantine new arrivals 3-4 weeks minimum (separate facility or at least separate pen with separate water/feed equipment). Test for CAE (caprine arthritis encephalitis), CL, and OPP (ovine progressive pneumonia) before introducing to the main flock. Separate sick animals immediately. Control visitor access to barn/pasture areas. Keep feed storage rodent-proof (rodents carry diseases and contaminate feed). The cheapest disease treatment remains the one prevented at the fence line." },
        { type: "note", tone: "info", text: "Observation is free medicine: the animal standing apart, not coming to feed, with droopy ears is your early-warning system. Vaccinate for CDT annually, trim hooves before they cause lameness, and house animals dry, draft-free, and clean." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Merck Vet Manual — General Management of Goats",
              url: "https://www.merckvetmanual.com/management-and-nutrition/preventative-health-care-and-husbandry-of-goats/general-management-of-goats",
              note: "Preventive care: vaccination, hoof trimming and kidding-season protocols.",
            },
            {
              label: "Alabama ACES — Herd Health Management: Dairy Goats and Sheep",
              url: "https://www.aces.edu/blog/topics/sheep-goats/herd-health-management-dairy-goats-and-sheep/",
              note: "Hoof trimming and lameness prevention for small ruminants.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "An animal standing apart and not feeding indicates:", options: ["Normal resting pattern", "Contentment", "Already-sick status needing prompt attention", "Dominance behavior"], answerIndex: 2 },
          { question: "What matters more than warm enclosed barns?", options: ["Heat lamps year-round", "Concrete floors", "Decorations", "Dry shelter, ventilation, and dry bedding"], answerIndex: 3 },
          { question: "Why is CL (caseous lymphadenitis) particularly dangerous to a flock?", options: ["It is highly contagious through abscess drainage and can infect the entire flock", "It is untreatable", "It only affects old animals", "It only affects one animal"], answerIndex: 0 },
          { question: "What is the minimum quarantine period for new animal introductions?", options: ["1 week", "3-4 weeks minimum", "No quarantine needed if animals look healthy", "6 months"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Marketing Meat, Milk and Fiber",
      objectives: [
        "Understand — how meat, milk, and fiber markets differ in channel and timing.",
        "Apply — calculate the price-quality relationship for your product.",
        "Analyze — match marketing channel to volume, season, and certification.",
        "Create — a marketing plan for meat, milk, or fiber from your flock or herd.",
      ],
      content: [
        { type: "paragraph", text: "Meat drives global demand — goat is the world's most-consumed red meat (70% of global sheep/goat production), and ethnic markets create reliable holiday-driven demand spikes (Easter, Eid al-Adha, Orthodox Christmas, Chinese New Year) that reward planned production calendars. Selling directly to these markets typically doubles returns versus auction barns ($3-6/kg live weight at auction vs $6-12/kg direct)." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=wprD8Vak1ng",
          caption: "Marketing your goats and sheep for meat.",
          summary: "A video on marketing goats and sheep for meat. It covers the options for selling animals for meat.",
        },
        { type: "code", text: "Marketing Channels Comparison:\n\nChannel              | Price/kg LW | Effort | Volume\n---------------------|-------------|--------|--------\nAuction barn          | $2-4        | Low    | High\nDirect to consumer    | $8-15       | High   | Low\nEthnic buyer direct   | $6-12       | Medium | Medium\nRestaurant supply     | $8-14       | Medium | Low-Med\nUSDA processor + retail| $6-10      | Medium | Medium\nFarmers market        | $10-18      | High   | Low\nOnline/pastured       | $10-16      | High   | Low\n\nBuyer Specifications:\n  Ethnic markets: 25-40 kg live weight (kids/lambs)\n    Clean appearance, intact males preferred\n    Halal/kosher processing required\n    Peak demand: Easter, Eid, Orthodox Christmas\n  Restaurant: consistent size, young (3-6 months)\n    Chef relationships essential, sample first\n  Farmers market: small cuts, value-added\n    (sausages, smoked, ready-to-cook)\n    Licensing requirements (cottage food, commercial\n    kitchen, USDA inspection)\n\nValue-Added Products:\n  Ground goat/sheep: $12-20/kg\n  Sausages: $15-25/kg\n  Smoked/cured: $20-35/kg\n  Jerky: $30-60/kg\n  Goat milk soap: $5-15/bar (10x raw milk value)\n  Goat cheese: $20-50/kg (15-40x raw milk value)\n  Mohair fiber: $15-25/kg raw\n  Cashmere fiber: $30-100/kg raw\n  Spun yarn: $40-120/kg (5x raw fiber value)\n  Hand-dyed yarn: $80-200/kg\n\nKey: Value-added processing multiplies revenue\nper unit of raw product." },
        { type: "paragraph", text: "Dairy products offer the highest per-animal returns but require licensing. A single dairy goat producing 4 liters/day at $4/liter in artisan cheese equals $5,840/year in revenue per animal — but requires milking infrastructure ($3,000-10,000), processing facilities, and regulatory compliance. Raw milk laws vary enormously by state/region — some allow farm-gate sales, others prohibit it entirely. Value-added processing (cheese, yogurt, soap, lotion) multiplies raw milk value by 15-40x." },
        { type: "paragraph", text: "Multiple Revenue Stacking: The most profitable small ruminant operations combine 3-4 revenue streams from the same animals: (1) Meat from surplus males and cull females. (2) Milk from dairy does (cheese, yogurt, soap). (3) Fiber from wool/mohair/cashmere breeds (raw to hand-dyed). (4) Breeding stock sales from documented genetics with performance records. (5) Grazing services (vegetation management contracts for municipalities, vineyards, solar farms, and orchards — $50-150/animal for a grazing season). Multiple modest streams beat one volatile stream." },
        { type: "note", tone: "info", text: "Direct sales capture the premium: a direct-market lamb at $8–10/lb carcass vs $3–4/lb at auction. Goat meat has year-round ethnic demand with holiday spikes (Eid, Easter, Chinese New Year) — plan breeding so supply meets those windows." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "SDSU — Direct Marketing Lamb: Selling Direct to Consumer",
              url: "https://extension.sdstate.edu/direct-marketing-lamb-selling-direct-consumer",
              note: "Carcass weight math and pricing for D2C lamb sales.",
            },
            {
              label: "NCAT ATTRA — Direct Meat Sales: Getting Started (PDF)",
              url: "https://www.ncat.org/wp-content/uploads/2026/05/direct-meat-sales-getting-started.pdf",
              note: "From commodity to direct-market meat: processing, pricing and customers.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When do ethnic meat markets show demand peaks?", options: ["They never vary", "Randomly", "Religious holidays such as Eid, Easter, and Orthodox Christmas", "Midsummer only"], answerIndex: 2 },
          { question: "Why do vegetation-management grazing contracts add value?", options: ["They replace fencing", "Government mandate", "Free publicity only", "Municipalities and vineyards pay for targeted browsing services at $50-150/animal"], answerIndex: 3 },
          { question: "How much can goat cheese multiply raw milk value?", options: ["15-40 times", "No multiplication possible", "2-3 times", "5-10 times"], answerIndex: 0 },
          { question: "What is the price difference between auction and direct-to-consumer goat meat?", options: ["Same price", "Direct is 2-4x higher than auction", "Auction is always better", "Direct is cheaper due to marketing costs"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
