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

export const extraCourse87: ExtraCourse = {
  title: "Cattle & Dairy Herd Management",
  description:
    "Run a profitable cattle herd — breed and system selection, rumen-first feeding, heat detection and breeding calendars, colostrum-to-weaning calf care, mastitis and biosecurity, and the records that turn milk into margin.",
  category: "Livestock & Aquaculture",
  priceCents: 0,
  durationMinutes: 28,
  instructor: "Sarah Nduati",
  instructorTitle: "Dairy & Livestock Systems Instructor",
  order: 87,
  modules: [
    {
      title: "Breeds, Systems & Herd Goals",
      objectives: [
        "Remember — list the major dairy and beef breeds and their production traits.",
        "Understand — explain how the production system (free-stall, grazing, mixed) must match climate, capital and labor.",
        "Apply — score a farm's resources against breed and system requirements.",
        "Create — a herd goal statement with measurable targets.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The breed and system you choose is a business decision, not a fashion statement. Holstein-Friesians set the milk-yield standard (8,000–12,000 kg/lactation) but need high-quality feed and cooling; Jerseys give less milk but richer fat and protein, eat less, and thrive in hotter, harder conditions; crossbreds (e.g. Holstein × Jersey) trade peak yield for fertility, longevity and survival. For beef, continental breeds (Angus, Hereford, Simmental) grow faster on grain, while indigenous breeds (Boran, N'Dama, zebu types) survive drought, heat, and disease with minimal inputs — often the right choice where inputs are scarce. Match the system to what you can actually deliver every day of the year, not to the maximum the breed can do under perfect management.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=qO_3pnlWtmE",
          caption: "Different cattle breeds every farmer should know — dairy and beef traits.",
          summary: "A video on cattle breeds every farmer should know. It covers dairy and beef breeds and their traits.",
        },
        {
          type: "code",
          text: "SYSTEM FIT SCORE (1–5, 5 = excellent)\n\n                    Grazing   Free-stall   Mixed (tied+pasture)\nLand availability       _          _            _\nClimate (heat/rain)     _          _            _\nFeed quality we can make _          _            _\nLabor available         _          _            _\nCapital for housing     _          _            _\nMilk market access      _          _            _\nTOTAL (/30)            __         __            __\n\nHERD GOAL SHEET (write yours):\n  Milk per cow per year:   ______ kg\n  Calving interval:        ______ days (target 365–400)\n  Somatic cell count:      ______ (target < 200,000)\n  Culling rate:            ______ %/year (target 20–30)\n  Cost of production:      ______ per litre",
        },
        {
          type: "note",
          tone: "info",
          text: "One animal at a time: every cow costs roughly the same to keep (feed, labor, housing, vet) regardless of what she produces. A low producer can quietly lose you more money than a dead one — the herd goal sheet forces you to name the numbers before you invest.",
        },
        {
          type: "paragraph",
          text: "Start small and prove the system before scaling. A 10–20-cow herd run well beats a 100-cow herd run badly: calving rate, mastitis and feeding mistakes all multiply with herd size. The two numbers that predict long-term dairy success are calving interval (the factory that makes the milk makers) and cost per litre — both improve with management long before they improve with scale.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension — Dairy Farm Management (metrics & planning)",
              url: "https://extension.psu.edu/animals-and-livestock/dairy/business-management/",
            },
            {
              label: "USDA ARS — US Dairy Forage Research Center (ruminant basics)",
              url: "https://www.ars.usda.gov/midwest-area/madison-wi/us-dairy-forage-research-center/resources/general-resources/",
            },
          ],
        },
        {
          type: "quiz",
          title: "Breeds & goals",
          passPercent: 70,
          questions: [
            {
              question: "Which breed sets the milk-yield standard at 8,000–12,000 kg per lactation?",
              options: [
                "Jersey",
                "Holstein-Friesian",
                "Boran",
                "N'Dama",
              ],
              answerIndex: 1,
            },
            {
              question: "Which breed gives less milk but richer fat and protein, eats less, and handles hot, hard conditions?",
              options: [
                "Holstein-Friesian",
                "Simmental",
                "Jersey",
                "Angus",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the target calving interval?",
              options: [
                "180–200 days",
                "240–280 days",
                "500–600 days",
                "365–400 days",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the target culling rate per year?",
              options: [
                "20–30%",
                "50–60%",
                "0%",
                "80%",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Ruminant Nutrition & Feed Management",
      objectives: [
        "Remember — describe the four-compartment ruminant stomach and why forage comes first.",
        "Understand — explain how dry matter intake, energy and protein balance, and the TMR concept drive milk and health.",
        "Apply — build a simple daily ration for a lactating cow from available feeds.",
        "Create — a seasonal feed budget that carries the herd through the dry season.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Cows are ruminants: a four-compartment stomach lets them turn grass and crop residues — things humans cannot digest — into milk and meat. The rumen is a fermentation vat run by microbes; feed the microbes well (steady forage, gradual changes, no starving) and they return energy, protein and B-vitamins. Every ration starts from forage: quality silage or hay provides the fiber that keeps the rumen healthy, and concentrates (maize, oilseed cakes, brans) fill the energy and protein gap. The golden rules: never change feeds abruptly (2–3 week transitions), keep dry matter intake steady around 3–4% of body weight, and let body condition tell you if energy is short before production drops.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=GedC1WjJEnM",
          caption: "Ruminant nutrition — a symbiotic relationship between the cow and its microbes.",
          summary: "A video on ruminant nutrition. It explains the relationship between the cow and its rumen microbes and how they digest feed.",
        },
        {
          type: "code",
          text: "SIMPLE DAILY RATION SHEET (lactating cow, ~600 kg, 20 L/day)\n\nFeed               kg as-fed   DM (kg)   Energy  Protein\nMaize silage        25          8.5       +++     +\nGood hay            5           4.2       +       +\nDairy concentrate   8           7.0       +++     +++\nMinerals + salt     0.15        –         –       +\n\nCheckpoints:\n  [ ] Forage first — fiber never below ~35% of ration DM\n  [ ] Protein: 16–18% of ration DM for fresh cows\n  [ ] Water: 80–120 L/day — the cheapest 'feed' you buy\n  [ ] Body condition 3.0–3.5 (1–5 scale) at mid-lactation\n  [ ] Sudden feed changes?  Never — 14–21 day transition\n\nSeasonal feed budget: plan for 4 months of\n  conserved forage (silage/hay) + a concentrate reserve\n  BEFORE the dry season starts, not after.",
        },
        {
          type: "note",
          tone: "warn",
          text: "The rumen punishes inconsistency: feeding twice a day at set times, always after milking, and keeping the feed bunk clean prevents the digestive upsets (bloat, acidosis, displaced abomasum) that top the list of costly fresh-cow diseases.",
        },
        {
          type: "paragraph",
          text: "Body condition scoring (BCS on a 1–5 scale) is the cheapest nutritional test you own: a cow calving too thin (BCS < 2.5) lacks energy reserves for the milk surge; a cow calving too fat (BCS > 3.75) risks ketosis and fatty liver. Score the whole herd monthly, especially in late lactation and the dry period, and adjust the ration in the direction the scores move — not in the direction of the last milk-price rumor.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison Dairy Extension — Feed & Nutrition library",
              url: "https://dairy.extension.wisc.edu/article-topic/feed-and-nutrition/",
            },
            {
              label: "USDA ARS — US Dairy Forage Research Center resources",
              url: "https://www.ars.usda.gov/midwest-area/madison-wi/us-dairy-forage-research-center/resources/general-resources/",
            },
          ],
        },
        {
          type: "quiz",
          title: "Ration check",
          passPercent: 70,
          questions: [
            {
              question: "Fiber (forage) should never fall below what share of ration dry matter?",
              options: [
                "5%",
                "10%",
                "About 35%",
                "90%",
              ],
              answerIndex: 2,
            },
            {
              question: "How much water does a lactating cow drink per day?",
              options: [
                "20–30 L",
                "80–120 L",
                "200–300 L",
                "5–10 L",
              ],
              answerIndex: 1,
            },
            {
              question: "What body condition score (1–5 scale) is the target at mid-lactation?",
              options: [
                "2.0–2.5",
                "4.5–5.0",
                "3.0–3.5",
                "1.0–1.5",
              ],
              answerIndex: 2,
            },
            {
              question: "How long should a feed change take?",
              options: [
                "1 day",
                "2 hours",
                "Feeds should never change",
                "2–3 weeks",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Reproduction, Breeding & Calving",
      objectives: [
        "Remember — state the estrus cycle length and the target calving interval.",
        "Understand — explain why heat-detection rate is the single biggest lever on herd economics.",
        "Apply — run a twice-daily heat-detection routine with records.",
        "Create — a 12-month breeding calendar with AI and bull strategy.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Reproduction is the engine of the dairy herd: every calf (and every lactation) starts with a pregnancy. Cows cycle every ~21 days and stand to be mounted for a short window — detect standing heat within 12 hours and breed within 12–18 hours of onset for best conception. The economics are brutal and simple: each extra day of calving interval costs the value of that day's milk plus the heifer-rearing cost spread across the herd. Cows that are not pregnant by 100 days in milk are on borrowed money. Heat detection is the bottleneck: herds that check twice daily, morning and evening, with a written tail-chalking or activity-monitor system, get 60–80% detection; herds that 'keep an eye out' get 30%.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vDIghmEiVW4",
          caption: "Step-by-step artificial insemination of cattle — what happens inside the animal.",
          summary: "A Mizzou Repro video on artificial insemination of cattle, step by step. It shows what happens inside the animal during the procedure.",
        },
        {
          type: "code",
          text: "BREEDING CALENDAR (12 months, per cow)\n\nMonth 1–2   Observe for heat after calving; record every cycle\nMonth 2     First AI at 45–60 days in milk (fresh cows)\nMonth 3–4   Re-breed each cycle; pregnancy check at 35–42 days\n            (ultrasound or palpation)\nMonth 10    Dry off 60 days before due date\nMonth 12    Calve; target interval 365–400 days\n\nHEAT-DETECTION ROUTINE (daily)\n  [ ] AM and PM checks, 20–30 min each, same time daily\n  [ ] Chalk/paint tail-head or use activity monitors\n  [ ] Record every heat + every breeding on one sheet\n  [ ] Herd bull?  Put him with cows only 45+ days in milk,\n      and remove him at breeding deadline — don't let him\n      own the calendar\n\nCALVING CHECKLIST:\n  [ ] Clean, dry calving pen, observation every 2–4 h\n  [ ] Assisted only if: 2h no progress (cow) / 4h (heifer)\n  [ ] Colostrum within 2 h — see Module 4",
        },
        {
          type: "note",
          tone: "warn",
          text: "Missing a heat costs 21 days of milk and the feed that goes with it. If conception is low, check the bull/ semen handling and the timing of AI — but most herds find the leak is in detection, not conception: assume you are missing half the heats until your records prove otherwise.",
        },
        {
          type: "paragraph",
          text: "Timed AI protocols (synchronization with prostaglandins and CIDRs) remove the human bottleneck and lift submission rates on farms that struggle with detection. They cost a little in drugs and labor and pay for themselves in fewer open days — but only where records are kept well enough to know which cow is where in the program. Whatever your strategy — AI, clean-up bull, or both — one breeding sheet per cow, updated the same day, is non-negotiable.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison Dairy Extension — Estrus detection & aids",
              url: "https://dairy.extension.wisc.edu/articles/estrus-detection-estrus-detection-aids/",
            },
            {
              label: "Penn State Extension — Dairy cattle health & care",
              url: "https://extension.psu.edu/animals-and-livestock/dairy/health-and-care",
            },
          ],
        },
        {
          type: "quiz",
          title: "Breeding check",
          passPercent: 70,
          questions: [
            {
              question: "Cows cycle about every how many days?",
              options: [
                "365 days",
                "60 days",
                "21 days",
                "7 days",
              ],
              answerIndex: 2,
            },
            {
              question: "When is the best time to breed after standing heat starts?",
              options: [
                "Within 12–18 hours",
                "3–4 days later",
                "Immediately at calving",
                "Never",
              ],
              answerIndex: 0,
            },
            {
              question: "Herds that check for heat twice daily get what detection rate?",
              options: [
                "5–10%",
                "20–30%",
                "60–80%",
                "100% every time",
              ],
              answerIndex: 2,
            },
            {
              question: "How long before the due date should a cow be dried off?",
              options: [
                "120 days",
                "60 days",
                "1 day",
                "7 days",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Calf Rearing & Youngstock",
      objectives: [
        "Remember — state the colostrum rules: 10–12% of body weight within 2 hours of birth.",
        "Understand — explain passive immunity transfer and why it decides calf survival.",
        "Apply — score colostrum quality and check for failed transfer.",
        "Create — a calf-rearing protocol from birth to weaning.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Colostrum management is the single most important factor in calf health and survival — every extension program says the same thing for the same reason: calves are born with no immunity of their own, and the antibodies in first-milking colostrum are the only protection they get until their own system matures. The window is short: the gut can absorb antibodies for roughly the first 12–24 hours, and absorption is best in the first 2 hours. The standard: feed 3–4 litres (10–12% of birth weight) of good-quality colostrum within 2 hours of birth, a second feeding within 12 hours, and test transfer of immunity with a blood test at 24–48 hours — calves with serum IgG below 10 g/L have failed transfer and are the ones that die of scours and pneumonia.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=tiL1JAfjVRw",
          caption: "Colostrum feeding for calves — why quantity, quality and speed matter.",
          summary: "An AHDB Dairy video on colostrum feeding for calves. It explains why quantity, quality, and speed matter for newborn calves.",
        },
        {
          type: "code",
          text: "COLOSTRUM PROTOCOL\n\nStep 1  Milk the dam within 1 hour of calving\n        (or use a tested frozen/colostrum-replacer bank)\nStep 2  QUALITY: golden, thick, ≥ 50 g/L IgG\n        — use a colostrometer or refractometer\nStep 3  Feed 3–4 L within 2 HOURS (stomach tube if\n        the calf won't suckle)\nStep 4  Feed another 2 L within 12 hours\nStep 5  Test: blood IgG ≥ 10 g/L at 24–48 h\n        (below = failed transfer, act on the calf NOW)\n\nCALF CARE TO WEANING:\n  [ ] Clean, dry, draft-free but ventilated hutch\n  [ ] Milk or milk replacer 2x daily, same times\n  [ ] Fresh calf starter + water from day 4\n  [ ] Wean when starter intake ≥ 1 kg/day for 3 days\n      (roughly when birth weight doubles)\n  [ ] Vaccinate per local vet schedule; deworm\n      only after checking burden",
        },
        {
          type: "note",
          tone: "warn",
          text: "Do not bank on 'the calf seemed fine': 60% of scours and pneumonia deaths happen to calves with failed passive transfer, and most of them looked fine at birth. The 24–48 hour blood test is the cheapest insurance policy in calf rearing.",
        },
        {
          type: "paragraph",
          text: "The heifer born today is the milker of two years from now — and she costs more to rear well than a replacement is worth if she arrives late, small, or sick. Keep the youngstock pipeline visible: heifers should calve at 22–24 months at 85% of mature body weight. Every month past that is a month of feed with no milk. Group calves by age, keep hutches between calves, and treat scours and pneumonia fast with fluids and vet advice — the first 60 days decide whether the calf pays you back or bills you twice.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison Dairy Extension — Colostrum management",
              url: "https://dairy.extension.wisc.edu/article-topic/colostrom-management/",
            },
            {
              label: "AHDB — Colostrum management for dairy calves",
              url: "https://ahdb.org.uk/knowledge-library/colostrum-management-for-dairy-calves",
            },
          ],
        },
        {
          type: "quiz",
          title: "Calf check",
          passPercent: 70,
          questions: [
            {
              question: "How much colostrum should a calf get within 2 hours of birth?",
              options: [
                "No colostrum is needed",
                "0.5 L",
                "3–4 L (10–12% of birth weight)",
                "10 L",
              ],
              answerIndex: 2,
            },
            {
              question: "A blood IgG level below what value means failed transfer of immunity?",
              options: [
                "50 g/L",
                "100 g/L",
                "1 g/L",
                "10 g/L",
              ],
              answerIndex: 3,
            },
            {
              question: "When can a calf be weaned?",
              options: [
                "When starter intake is at least 1 kg/day for 3 days",
                "After 12 months",
                "At birth",
                "At 3 days old",
              ],
              answerIndex: 0,
            },
            {
              question: "At what age should heifers calve?",
              options: [
                "36 months",
                "22–24 months",
                "12 months",
                "15 months",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Health, Disease Prevention & Biosecurity",
      objectives: [
        "Remember — list the big four herd-health problems: mastitis, lameness, pneumonia, and metabolic disease.",
        "Understand — explain how mastitis spreads and why somatic cell count is the early alarm.",
        "Apply — run a clean milking routine and a farm biosecurity checklist.",
        "Create — a herd health calendar covering dry-off, vaccination and foot care.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Mastitis — inflammation of the udder — is the dairy farmer's biggest health bill, and it is almost entirely preventable with routine. It spreads mostly during milking: from cow to cow through contaminated liners, hands and towels. The five-point plan is proven worldwide: (1) teat dip after every milking, (2) dry all quarters at drying-off with dry-cow therapy, (3) treat clinical cases promptly and record them, (4) cull chronic carriers, and (5) monitor somatic cell count (SCC) monthly — milk from an infected quarter is high in white blood cells. Bulk-tank SCC under 200,000 cells/mL signals a clean herd; every doubling above that is lost production, lost milk price, and a rising bill.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=a9ZhUNU3hso",
          caption: "Mastitis in dairy cows — prevention and treatment explained.",
          summary: "A video on mastitis in dairy cows. It covers how to prevent mastitis and how to treat it.",
        },
        {
          type: "code",
          text: "SCC ACTION TABLE (bulk tank, cells/mL)\n\n< 150,000   Excellent — keep the routine consistent\n150–200k    Watch — review milking routine & liners\n200–400k    Act — identify high-SCC cows, re-check routine\n> 400k      Emergency — full audit: liners, vacuum,\n            teat dips, dry-cow therapy, cull chronically\n            infected cows\n\nBULK-TANK CULTURE: sample monthly to know WHICH\nbacteria you are fighting (contagious vs environmental)\n— the fix is different for each.\n\nMILKING ROUTINE (every milking, every cow):\n  [ ] Pre-dip, 30 s contact, wipe dry with single-use towel\n  [ ] Check foremilk for flakes/clots (flag the cow)\n  [ ] Attach units straight and level; remove gently\n  [ ] Post-dip all teats; keep cows standing 30–60 min\n  [ ] Wash hands between suspect cows\n\nBIOSECURITY MINIMUM:\n  [ ] Quarantine new arrivals 30 days (test: TB, brucella,\n      mastitis pathogens) before joining the herd\n  [ ] One-way farm entry for visitors; clean boots/clothes\n  [ ] Rodents and birds under control (feed stores sealed)",
        },
        {
          type: "note",
          tone: "info",
          text: "Lameness costs more than it looks: a lame cow eats less, cycles later, and loses 300–500 kg of milk per lactation. Prevention is flooring, foot bathing and a hoof-trimming schedule — treat it as routine maintenance, not an emergency.",
        },
        {
          type: "paragraph",
          text: "Heat stress is the silent fourth killer in warm climates: above 24–26°C with humidity, cows eat less, milk drops, and fertility collapses. Shade, ventilation, sprinklers, and moving feeding to cooler hours are cheaper than any treatment for the reproduction wreckage that follows. For metabolic disease — milk fever, ketosis, retained placenta — the fight is won in the dry period: keep dry cows at moderate condition, low calcium risk managed with proper dry-cow diets, and a clean calving pen. Finally, disease is regional: your vaccination schedule (and testing for TB, brucellosis, FMD where endemic) must come from your local veterinarian, not from a book — this module gives you the questions to ask, not the answers to assume.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension — Dairy Cattle Health and Care",
              url: "https://extension.psu.edu/animals-and-livestock/dairy/health-and-care",
            },
            {
              label: "UW–Madison Dairy Extension — feed & nutrition library",
              url: "https://dairy.extension.wisc.edu/article-topic/feed-and-nutrition/",
            },
          ],
        },
        {
          type: "quiz",
          title: "Herd health check",
          passPercent: 70,
          questions: [
            {
              question: "A bulk-tank somatic cell count under what value signals a clean herd?",
              options: [
                "2,000,000 cells/mL",
                "500,000 cells/mL",
                "200,000 cells/mL",
                "1,000 cells/mL",
              ],
              answerIndex: 2,
            },
            {
              question: "How long should new arrivals be quarantined before joining the herd?",
              options: [
                "1 year",
                "0 days",
                "3 days",
                "30 days",
              ],
              answerIndex: 3,
            },
            {
              question: "What does heat stress above 24–26°C with humidity cause?",
              options: [
                "Lower feed intake, lower milk, and collapsed fertility",
                "Better reproduction",
                "No effect on cows",
                "Higher milk yield",
              ],
              answerIndex: 0,
            },
            {
              question: "How much milk does a lame cow lose per lactation?",
              options: [
                "300–500 kg",
                "50 kg",
                "10 kg",
                "0 kg",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Herd Records, Economics & Benchmarks",
      objectives: [
        "Remember — list the key herd KPIs: milk per cow, SCC, calving interval, culling rate, cost per litre.",
        "Understand — explain cost of production and why margin beats price.",
        "Apply — calculate a herd's cost per litre and milk-price breakeven.",
        "Create — a monthly KPI dashboard and a 12-month herd cash plan.",
      ],
      content: [
        {
          type: "paragraph",
          text: "You cannot manage what you do not measure: the farms that survive milk-price crashes are not the ones with the best price — they are the ones with the lowest cost per litre and the cleanest records. Five numbers tell the whole dairy story: milk per cow per year, calving interval, somatic cell count, culling rate, and cost of production. Track them monthly on one sheet; a single number drifting off-target is a diagnosis long before it is a loss. Milk recording (individual cow production, ideally monthly) turns bulk-tank averages into cow-level decisions: cull the chronic mastitis carrier, dry off the low producer early, feed the fresh cow that is milking above her ration.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=A4gzIL_hqfY",
          caption: "A 1,700-litre-per-day dairy farm benchmark — what a profitable dairy farm needs.",
          summary: "A video on a 1,700-litre-per-day dairy farm benchmark. It shows what it takes to run a profitable dairy farm.",
        },
        {
          type: "code",
          text: "HERD KPI DASHBOARD (fill monthly)\n\nMetric                 Target        This month\nMilk/cow/year          8,000+ kg     ________\nCalving interval       365–400 days  ________\nSCC                   < 200,000      ________\nCulling rate           20–30%/year   ________\nCost per litre         < 65% of price ________\n\nCOST OF PRODUCTION (per litre):\n  feed + labor + vet + energy + depreciation\n  ───────────────────────────────────────────\n                  litres sold\n\nBreakeven price = total annual cost ÷ litres sold\n\nDECISION RULES:\n  Cow milking < feed cost × 2 → dry off or cull\n  SCC > 400k for 2 months → culture, treat, then cull\n  Calving interval > 420 days → fix heat detection first\n  Heifer calving > 26 months → reduce rearing cost",
        },
        {
          type: "note",
          tone: "warn",
          text: "Culling is a decision, not a failure: 20–30% of the herd should turn over each year, and the cull list should be written monthly — chronic mastitis, poor fertility, and low production are cheaper to replace than to carry.",
        },
        {
          type: "paragraph",
          text: "Records also unlock the market: a documented low-SCC, well-managed herd earns premium prices from processors and, increasingly, access to contracts that demand exactly the traceability you have been writing down. Even in small herds, one ledger page per cow — calving date, heats, breedings, treatments, milk — becomes your herd's memory and your banker's evidence. The habit is the tool: record the day it happens, review monthly, decide with the dashboard.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension — Dairy Farm Management (metrics, cash-flow)",
              url: "https://extension.psu.edu/animals-and-livestock/dairy/business-management/",
            },
            {
              label: "Penn State Extension — Dairy Cattle Health and Care",
              url: "https://extension.psu.edu/animals-and-livestock/dairy/health-and-care",
            },
          ],
        },
        {
          type: "quiz",
          title: "Records & margin",
          passPercent: 70,
          questions: [
            {
              question: "Which set of numbers is the herd KPI dashboard?",
              options: [
                "Feed price, diesel price, labor, weather, milk price",
                "Milk per cow per year, calving interval, somatic cell count, culling rate, cost of production",
                "Herd size, land area, workers, tractors, loans",
                "Farmer age, breed, region, month, weather",
              ],
              answerIndex: 1,
            },
            {
              question: "How do you calculate the breakeven milk price?",
              options: [
                "Total annual cost minus litres sold",
                "Cost per litre times herd size",
                "Total annual cost divided by litres sold",
                "Milk price minus feed cost",
              ],
              answerIndex: 2,
            },
            {
              question: "What should you do when a cow's somatic cell count stays above 400,000 for two months?",
              options: [
                "Ignore it until next year",
                "Raise the milk price",
                "Add more concentrate",
                "Culture, treat, then cull",
              ],
              answerIndex: 3,
            },
            {
              question: "How often should the cull list be written, and on what basis?",
              options: [
                "Monthly: chronic mastitis, poor fertility, low production",
                "Only when the bank asks",
                "Daily, based on weather",
                "Never written",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};