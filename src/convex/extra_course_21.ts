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

export const extraCourse21: ExtraCourse = {
  category: "Practical Skills & Safety",
  title: "Farm Equipment & Machinery Basics",
  description:
    "Select, operate, and maintain the machinery that multiplies your labor. From hand tools to tractors — the right equipment at the right scale.",
  priceCents: 0,
  durationMinutes: 31,
  order: 21,
  instructor: "James Mwangi",
  instructorTitle: "Agricultural Mechanization Specialist",
  modules: [
    {
      title: "Right-sizing equipment to your farm",
      objectives: [
        "Remember — list the key factors that determine the right equipment size for a farm.",
        "Understand — explain how field size, timeliness windows, and budget interact in machine choice.",
        "Apply — estimate annual usage and cost per hour for a machine at a given farm size.",
        "Evaluate — judge whether to buy, hire, or share a machine using real utilisation numbers.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The biggest equipment mistake is buying too much too soon. A 2-acre farm does not need a 100 HP tractor — it needs a two-wheel walk-behind and good hand tools. Match equipment to your scale, your crop, and your cash flow. Leasing and sharing are often smarter than owning.",
        },
        {
          type: "paragraph",
          text: "The economics of equipment ownership follow a curve: too little equipment means high labour costs and missed windows; too much equipment means high capital costs, maintenance, and depreciation sitting idle. The sweet spot is where the cost of the equipment is justified by the labour hours saved and the income enabled. A two-wheel tractor at $1,500 that saves 200 hours of hand labour per season at $5/hour saves $1,000/year — payback in 18 months. A $30,000 compact tractor on a 2-acre farm generates $500/year in equivalent labour savings — payback in 60 years. The numbers speak clearly.",
        },
        {
          type: "paragraph",
          text: "Equipment sharing cooperatives are the most underused strategy in small-scale agriculture. Three neighbouring farms sharing a compact tractor each use it for 30–40 days per year — the tractor is productive 90–120 days instead of sitting idle 300+ days. The shared cost of $30,000 divided three ways is $10,000 per farm, and each farm pays only for the days they use it. This model is proven across East Africa and is expanding globally through platforms like FarmEd and TractorShare.",
        },
        {
          type: "list",
          items: [
            "Under 1 acre: quality hand tools, broadfork, stirrup hoe.",
            "1–5 acres: two-wheel tractor (walk-behind) with attachments.",
            "5–20 acres: compact tractor (25–40 HP) with loader and PTO.",
            "20+ acres: utility tractor (50–80 HP) with full implement suite.",
            "Equipment sharing cooperatives reduce cost 40–60% for small farms.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=tF8wc5tDBoM",
          caption: "What equipment to buy first on a small farm or homestead.",
          summary: "A guide to choosing the first equipment for a small farm or homestead. It covers how to match tools to your scale and needs.",
        },
        {
          type: "code",
          prompt: true,
          text: "right-sizing-guide\n[farm <1 acre]   hand tools · broadfork · stirrup hoe\n[farm 1–5 acres] two-wheel tractor · $1,500 · saves 200 hrs/yr\n[farm 5–20 acres] compact 25–40 HP · $15–25k · loader + PTO\n[farm 20+ acres]  utility 50–80 HP · $30–60k · full implement suite\n\nco-op-economics\n[3 farms] share one $30k tractor · $10k each\n[usage]   30–40 days/farm · 90–120 days total productivity\n[cost]    $33/day vs $5/hr hand labour = instant payback",
        },
        {
          type: "note",
          tone: "info",
          text: "The total cost of tractor ownership (TCO) includes purchase price, fuel, maintenance, insurance, and depreciation. A $25,000 compact tractor costs approximately $3,500/year to own and operate — that is $290/month or $9.50/day whether you use it or not.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Iowa State Ag Decision Maker - Farm Machinery Selection (A3-28)",
            url: "https://www.extension.iastate.edu/agdm/crops/html/a3-28.html",
            note: "Decision tool for matching tractor and implement size to acreage - the classic extension reference for right-sizing.",
          },
          {
            label: "UKY Ag Econ - Machinery Costs Are Climbing: Is Your Equipment Strategy Keeping Pace?",
            url: "https://agecon.mgcafe.uky.edu/articles/machinery-costs-are-climbing-your-equipment-strategy-keeping-pace",
            note: "Breaks machinery costs into operating vs ownership (fixed) categories - the framework for sizing decisions.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Right-sizing",
          passPercent: 60,
          questions: [
            {
              question: "Why does a $30,000 compact tractor on a 2-acre farm represent poor economics?",
              options: [
                "Tractors cannot operate on small farms",
                "Tractors are always a bad investment",
                "The payback period exceeds 60 years — labour savings are only $500/year",
                "Two-acre farms do not need any equipment",
              ],
              answerIndex: 2,
            },
            {
              question: "How do equipment sharing cooperatives improve tractor productivity?",
              options: [
                "Co-ops provide free maintenance",
                "Sharing has no measurable benefit",
                "They make tractors faster",
                "Three farms using 30–40 days each means 90–120 productive days instead of 30",
              ],
              answerIndex: 3,
            },
            {
              question: "The total cost of owning a $25,000 compact tractor is approximately:",
              options: [
                "$3,500/year including fuel, maintenance, insurance, and depreciation",
                "$0 if you maintain it yourself",
                "Only the purchase price, paid once",
                "$100/year",
              ],
              answerIndex: 0,
            },
            {
              question: "A two-wheel tractor at $1,500 saves 200 hours of hand labour per season. At $5/hour, the payback period is:",
              options: [
                "60 years",
                "18 months",
                "1 week",
                "10 years",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Hand tools and manual equipment",
      objectives: [
        "Remember — name the essential hand tools for small-scale production.",
        "Understand — explain how tool quality and ergonomics affect output and injury risk.",
        "Apply — select the right tool for a task and maintain it correctly.",
        "Evaluate — compare hand labour versus mechanisation costs for a given task.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Hand tools are not primitive — they are precise. A sharp hoe in skilled hands outperforms a poorly used machine. The broadfork aerates without inverting soil layers. The stirrup hoe cuts weeds at the soil surface in one pass. Invest in quality; a cheap tool breaks when you need it most.",
        },
        {
          type: "paragraph",
          text: "The broadfork is the centerpiece of no-till hand farming. Its 30 cm tines penetrate compacted soil and break up hardpan without inverting the soil layers — preserving the fungal networks, microbial habitat, and soil stratification that tillage destroys. A single broadfork operator can prepare 100 m² of bed in 15 minutes, compared to 45 minutes with a spade and 2 hours with hand digging. The broadfork is also a fitness investment: the pushing/pulling motion engages core and leg muscles, making soil preparation a full-body workout rather than a back-breaking chore.",
        },
        {
          type: "paragraph",
          text: "Tool quality is determined by steel grade, handle material, and joint construction. High-carbon steel blades hold an edge 3–5× longer than mild steel and can be re-sharpened hundreds of times. Ash or hickory handles absorb shock and flex without breaking; fiberglass handles are virtually indestructible but transmit more vibration. The ferrule (metal band connecting handle to blade) should be seamless — a riveted ferrule is a failure point. Quality tools cost 2–3× more than cheap imports but last 20+ years versus one season, making them dramatically cheaper per year of use.",
        },
        {
          type: "list",
          items: [
            "Broadfork: deep aeration without tilling — preserves soil structure.",
            "Stirrup hoe: cuts weeds at the surface, fast and efficient.",
            "Wheel hoe: covers more ground with less fatigue — essential for row crops.",
            "Dibber: precise hole spacing for transplanting — saves time and seeds.",
            "Quality hand tools last 20+ years; cheap tools last one season.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vMQiVsZL83M",
          caption: "30 must-have tools for small regenerative farms and market gardens.",
          summary: "A list of 30 must-have tools for small regenerative farms and market gardens. It shows what each tool does and where it helps.",
        },
        {
          type: "note",
          tone: "info",
          text: "A sharp tool is a safe tool. Dull blades require more force, leading to more injuries. Sharpen hand tools weekly during active use. A flat file and 5 minutes per tool keeps edges working properly.",
        },
        {
          type: "code",
          prompt: true,
          text: "tool-quality-guide\n[steel]     high-carbon · holds edge 3–5× longer · re-sharpenable\n[handle]    ash/hickory (shock-absorbing) or fiberglass (indestructible)\n[ferrule]   seamless metal band · riveted = failure point\n[cost]      quality 2–3× more · lasts 20+ yrs → cheaper per year\n\nbroadfork-performance\n[area]      100 m² in 15 minutes\n[vs spade]  45 min for same area (3× slower)\n[vs dig]    2 hrs by hand (8× slower)\n[benefit]   no-till · preserves fungal networks · full-body workout",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "NCAT ATTRA - Equipment and Tools for Small-Scale Intensive Crop Production",
            url: "https://www.ncat.org/publication/equipment-and-tools-for-small-scale-intensive-crop-production/",
            note: "Field-by-field tool kit: broadforks, hoes, harvest tools and when each pays for itself on a small farm.",
          },
          {
            label: "The Market Gardener - 30+ Must-Have Small Farm Tools",
            url: "https://themarketgardener.com/tools/30-must-have-tools-for-small-regenerative-farms-and-market-gardens/",
            note: "Practical list of hand and manual tools for biointensive market gardens, with use notes per tool.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Hand tools",
          passPercent: 60,
          questions: [
            {
              question: "Why is the broadfork superior to a rototiller for soil preparation?",
              options: [
                "It requires no physical effort",
                "It is faster than a motorised tiller",
                "It aerates without inverting soil layers, preserving fungal networks and microbial habitat",
                "It costs less to purchase",
              ],
              answerIndex: 2,
            },
            {
              question: "What makes high-carbon steel blades better than mild steel?",
              options: [
                "They never need sharpening",
                "They are cheaper to produce",
                "They are lighter",
                "They hold an edge 3–5× longer and can be re-sharpened hundreds of times",
              ],
              answerIndex: 3,
            },
            {
              question: "A seamless ferrule on a hand tool is important because:",
              options: [
                "A riveted ferrule is a failure point that will break under stress",
                "It makes the tool heavier",
                "Ferrules are purely decorative",
                "It looks more professional",
              ],
              answerIndex: 0,
            },
            {
              question: "How much area can a broadfork operator prepare in 15 minutes?",
              options: [
                "10 m²",
                "100 m²",
                "1,000 m²",
                "1 m²",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Two-wheel tractors and walk-behind equipment",
      objectives: [
        "Remember — state the capabilities and limits of two-wheel tractors.",
        "Understand — explain why power, gearing, and attachments decide what a walk-behind machine can do.",
        "Apply — match an implement to a two-wheel tractor for a specific operation.",
        "Analyze — estimate the working width and speed needed to finish a job within its weather window.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The two-wheel tractor is the Swiss Army knife of small farms. One engine powers a rototiller, mower, plow, seeder, and wood chipper. For 1–5 acres, this single investment replaces 5 separate machines. European-made two-wheel tractors (BCS, Grillo) outlast cheap imports by 10×.",
        },
        {
          type: "paragraph",
          text: "The engineering advantage of European two-wheel tractors is the gear-driven transmission versus the belt-driven system in cheap imports. Gear-driven units transfer power directly through meshing gears — no belts to slip, stretch, or break. This means consistent power delivery to attachments even under heavy load (rocky soil, thick grass, wet conditions). BCS and Grillo tractors use all-gear drives with grease-packed gearboxes that last 20–30 years with basic maintenance. Cheap belt-drive units fail within 2–3 seasons because belts slip when stressed and replacements are often unavailable.",
        },
        {
          type: "paragraph",
          text: "Attachment versatility is the real value proposition. A single BCS 739 engine (8–10 HP) can power: a rotary tiller for bed preparation, a sickle bar mower for hay and cover crops, a flail mower for brush clearing, a mouldboard plow for primary tillage, a precision seeder for row crops, a wood chipper for mulch production, and a snow thrower for winter access. This one-engine system replaces 7 dedicated machines, each of which would cost $300–2,000 individually. The total attachment investment of $3,000–5,000 creates a complete mechanisation platform for 1–5 acres.",
        },
        {
          type: "list",
          items: [
            "Rototiller attachment: bed preparation in one pass.",
            "Sickle bar mower: cuts hay, cover crops, and tall grass cleanly.",
            "Plow attachment: primary tillage for heavy clay soils.",
            "Seeder attachment: precision row planting for small seeds.",
            "PTO-driven: power wood chippers, flail mowers, and more.",
          ],
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=n3x5HAzrBak",
          caption: "Can a BCS walk-behind tractor do it all on a small farm? A full year demo.",
          summary: "A year-long demonstration of a BCS walk-behind tractor on a small farm. It shows which tasks the machine can do and where it has limits.",
        },
        {
          type: "code",
          prompt: true,
          text: "two-wheel-comparison\n[gear-driven] BCS/Grillo · all-gear transmission · 20–30 yr lifespan\n[belt-driven] cheap imports · belts slip under load · 2–3 season life\n\nattachment-platform (BCS 739, 8–10 HP)\n[rotary tiller]    bed preparation · one pass\n[sickle bar]       hay/cover crop cutting\n[flail mower]      brush clearing\n[mouldboard plow]  primary tillage · clay soils\n[precision seeder]  row crop planting\n[wood chipper]      mulch production\n[snow thrower]      winter access\n[tot] 7 attachments · replaces 7 machines · $3–5k total investment",
        },
        {
          type: "note",
          tone: "warn",
          text: "Cheap belt-drive two-wheel tractors may seem like a bargain at $300–500, but replacement belts are often unavailable after the manufacturer discontinues the model. A $1,500 gear-driven BCS with available parts for 30+ years is cheaper per year of service.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UMN Fruit & Vegetable News - Walk-Behind Tractors: A Low-Cost Way to Mechanize",
            url: "https://blog-fruit-vegetable-ipm.extension.umn.edu/2024/11/walk-behind-tractors-low-cost-way-to.html",
            note: "Real grower economics on walk-behind tractors for tillage, cultivation and transport on small farms.",
          },
          {
            label: "OSU Ohioline AEX-79036 - Rototillers and Two-Wheeled Tractors",
            url: "https://ohioline.osu.edu/factsheet/aex-79036",
            note: "Types, capabilities and safe operation of walk-behind machines from small tillers to larger two-wheel tractors.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Two-wheel tractors",
          passPercent: 60,
          questions: [
            {
              question: "Why are gear-driven transmissions superior to belt-drive in two-wheel tractors?",
              options: [
                "Gear-driven units require more maintenance",
                "Gear-driven units are lighter",
                "Gears transfer power directly without slipping, even under heavy load in rocky or wet conditions",
                "Belt-drive units produce more horsepower",
              ],
              answerIndex: 2,
            },
            {
              question: "How many dedicated machines does a single two-wheel tractor with attachments replace?",
              options: [
                "None — each task needs a dedicated machine",
                "1",
                "3",
                "7+ (tiller, mower, plow, seeder, chipper, etc.)",
              ],
              answerIndex: 3,
            },
            {
              question: "The real value of a two-wheel tractor is:",
              options: [
                "Attachment versatility — one engine powers 7+ different implements",
                "It requires no maintenance",
                "It looks impressive at market",
                "It is the fastest machine available",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should you avoid cheap belt-drive imports?",
              options: [
                "They are too powerful",
                "Belts slip under stress and replacement parts are often unavailable after the model is discontinued",
                "They are made from inferior materials only",
                "They cost too much",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Compact tractors and PTO implements",
      objectives: [
        "Remember — list the key specifications to compare when choosing a compact tractor.",
        "Understand — explain how PTO power, hydraulics, and three-point lift set implement options.",
        "Apply — match PTO implements to a tractor’s rated horsepower.",
        "Evaluate — judge whether a compact tractor earns its cost on a given farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A compact tractor (25–40 HP) is the workhorse of mid-scale farming. The Power Take-Off (PTO) transfers engine power to implements: mowers, tillers, post-hole diggers, and generators. The three-point hitch lifts and lowers implements. Hydraulics do the heavy lifting.",
        },
        {
          type: "paragraph",
          text: "Understanding PTO basics is essential for safe and efficient operation. The PTO shaft spins at 540 RPM (standard) or 1,000 RPM (high-speed) and transfers 25–40 HP directly to implements. Every PTO-driven implement has a shear bolt or slip clutch — a deliberate weak point that breaks when the implement hits an obstruction (rock, stump, buried pipe). This protects the tractor's transmission from catastrophic damage. Never replace a shear bolt with a regular bolt of the same size — it is intentionally designed to break under excess load.",
        },
        {
          type: "paragraph",
          text: "Ballast and traction management separate safe operators from dangerous ones. When using a heavy front implement (loader full of gravel), the tractor's centre of gravity shifts forward, lifting the rear wheels and reducing traction. Adding rear ballast (wheel weights, suitcase weights, or loaded tyres) keeps all four wheels grounded. Conversely, when using a heavy rear implement (disc harrow), front ballast may be needed. The rule: the implement should not lift any wheels off the ground during operation. If it does, add counterweight immediately.",
        },
        {
          type: "list",
          items: [
            "25–40 HP compact tractors handle 90% of tasks on farms up to 20 acres.",
            "PTO speed: 540 RPM is standard for most implements.",
            "Three-point hitch: Category 1 for compact tractors, Category 2 for utility.",
            "Loader attachment: front-end loader moves soil, gravel, and feed efficiently.",
            "Ballast: add weight to the rear when using heavy front implements.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "tractor-specs\n[HP]        25–40 HP — compact class\n[PTO]       540 RPM standard · 1,000 RPM high-speed\n[hitch]     Category 1 three-point · Category 2 utility\n[loader]    front-end, bucket 1.2 m\n[ballast]   counterweight when using front implements\n[shear bolt] deliberate weak point · NEVER replace with regular bolt\n\ntraction-rule\n[front loader] → add rear ballast · keeps rear wheels grounded\n[rear implement] → add front ballast if needed\n[test]  implement should not lift any wheels during operation",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=sGDBWiO4Nbo",
          caption: "Five must-have implements — compact tractor buyers guide part 3.",
          summary: "Part three of a compact tractor buyer guide. It covers five must-have implements and what each one is used for.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never replace a shear bolt with a standard bolt of the same size. The shear bolt is intentionally designed to break under excess load to protect the tractor's transmission from catastrophic damage. A $2 bolt replacement prevents $5,000+ in transmission repairs.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Ohioline AEX-79032 - Compact Utility Tractor Safety",
            url: "https://ohioline.osu.edu/factsheet/aex-79032",
            note: "Setup, rollover protection, and PTO shielding for compact tractors - the safety baseline before hitching up.",
          },
          {
            label: "Penn State Extension - Power Take-Off (PTO) Safety",
            url: "https://extension.psu.edu/power-take-off-pto-safety/",
            note: "How to position the drawbar, guard drivelines and work safely around rotating PTO shafts and implements.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Tractor basics",
          passPercent: 60,
          questions: [
            {
              question: "Why should you never replace a shear bolt with a regular bolt?",
              options: [
                "Shear bolts are decorative only",
                "Regular bolts are more expensive",
                "The shear bolt is designed to break under excess load, protecting the transmission from catastrophic damage",
                "Regular bolts do not fit the hole",
              ],
              answerIndex: 2,
            },
            {
              question: "When using a front loader full of gravel, you should add:",
              options: [
                "More fuel",
                "Rear ballast to keep all four wheels grounded and maintain traction",
                "A faster engine",
                "Nothing — tractors are always balanced",
              ],
              answerIndex: 1,
            },
            {
              question: "Standard PTO speed for most implements is:",
              options: [
                "10,000 RPM",
                "10 RPM",
                "100 RPM",
                "540 RPM",
              ],
              answerIndex: 3,
            },
            {
              question: "What should you check before operating any PTO-driven implement?",
              options: [
                "The master shield is in place and the shear bolt is the correct specification",
                "The fuel colour",
                "Nothing — PTOs are self-monitoring",
                "The weather forecast",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Equipment maintenance and safety",
      objectives: [
        "Remember — list the daily and seasonal maintenance tasks for common machines.",
        "Understand — explain how skipped maintenance escalates into breakdowns and injuries.",
        "Apply — run a pre-start check and log maintenance for a machine.",
        "Create — design a maintenance and safety calendar for the farm’s equipment fleet.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Maintenance is cheaper than repair, and repair is cheaper than replacement. A 15-minute pre-operation check prevents most breakdowns. Change oil every 100–200 hours. Grease fittings weekly. Check tire pressure monthly. Clean air filters daily in dusty conditions.",
        },
        {
          type: "paragraph",
          text: "The pre-operation check is a non-negotiable habit. Before every use, walk around the machine and check: oil level (dipstick), coolant level (reservoir), tire pressure and condition, loose bolts or nuts, hydraulic leaks (puddles under the machine), PTO shield integrity, and belt tension. This 15-minute ritual catches 80% of potential failures before they happen. A machine that loses oil pressure mid-operation can destroy its engine in seconds — a $10,000 loss that a 30-second dipstick check would have prevented.",
        },
        {
          type: "paragraph",
          text: "Seasonal maintenance follows a calendar. Spring: change oil and filter, replace air filter, check battery, inspect tyres, grease all fittings, sharpen mower blades. Summer: check cooling system, clean radiator screen, monitor tyre pressure (heat increases pressure), check belt tension. Autumn: treat fuel for winter storage, change oil, disconnect battery, cover exhaust, inflate tyres to maximum. Winter: start engine monthly for 15 minutes (keep oil circulating), check battery charge, lubricate exposed metal to prevent rust. This cycle extends machine life by 30–50% versus 'use until it breaks' maintenance.",
        },
        {
          type: "list",
          items: [
            "Pre-operation check: oil, coolant, tire pressure, loose bolts, PTO shield.",
            "Oil change: every 100–200 hours or annually, whichever comes first.",
            "Grease all fittings weekly — dry bearings fail without warning.",
            "Air filter: clean daily in dusty conditions, replace every 300 hours.",
            "Safety: always shut off engine before servicing, disconnect PTO.",
          ],
        },
        {
          type: "note",
          tone: "warn",
          text: "Never operate a PTO without the master shield in place. PTO shafts spin at 540 RPM and can entangle clothing and limbs in a fraction of a second. PTO-related injuries are among the most severe in agriculture — amputations and fatalities occur annually from unshielded PTOs.",
        },
        {
          type: "code",
          prompt: true,
          text: "pre-operation-check (15 min before every use)\n[oil]       dipstick · correct level · no milky contamination\n[coolant]   reservoir · correct level · no leaks\n[tyres]     pressure correct · no cuts or bulges\n[bolts]     tight · no loose fasteners\n[hydraulic] no puddles · no leaking hoses\n[PTO]       shield in place · shear bolt intact\n[belts]     correct tension · no cracks\n\nseasonal-calendar\n[spring]    oil+filter · air filter · battery · tyres · grease · sharpen blades\n[summer]    cooling system · radiator screen · tyre pressure · belt tension\n[autumn]    treat fuel · change oil · disconnect battery · cover exhaust\n[winter]    start monthly 15 min · check battery · lubricate metal",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=UMG5Wmskswc",
          caption: "Tractor safety — 10 principles of safe tractor operation.",
          summary: "University of Maine Extension gives 10 principles of safe tractor operation. It covers the habits that reduce accidents and injury.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Penn State Extension - Farm and Equipment Maintenance",
            url: "https://extension.psu.edu/business-and-operations/land-and-equipment/maintenance/",
            note: "Maintenance hub: daily checks, service intervals and repair-vs-replace for farm equipment.",
          },
          {
            label: "OSHA Standard 1928.51 - Rollover Protective Structures (ROPS)",
            url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1928/1928.51",
            note: "The federal ROPS requirement that protects operators when machines roll - know what your tractor must carry.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Maintenance and safety",
          passPercent: 60,
          questions: [
            {
              question: "What percentage of potential failures does a 15-minute pre-operation check prevent?",
              options: [
                "10%",
                "50%",
                "80% — the check catches most issues before they become failures",
                "100% — no failures are ever possible",
              ],
              answerIndex: 2,
            },
            {
              question: "A machine that loses oil pressure mid-operation can:",
              options: [
                "Run more efficiently",
                "Destroy its engine in seconds — a $10,000 loss a dipstick check would have prevented",
                "Automatically shut down safely",
                "Nothing — oil pressure is not critical",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should you start the engine monthly during winter storage?",
              options: [
                "Winter starting has no benefit",
                "To keep the battery fully charged",
                "To keep oil circulating and prevent seals from drying out",
                "To use up old fuel",
              ],
              answerIndex: 2,
            },
            {
              question: "PTO-related injuries in agriculture are characterised by:",
              options: [
                "No injuries occur from PTOs",
                "Only hearing damage",
                "Minor scratches only",
                "Among the most severe — amputations and fatalities from unshielded PTOs",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Emerging technology: drones and precision tools",
      objectives: [
        "Remember — name the emerging precision tools available to small farms.",
        "Understand — explain what each tool measures and which decisions it supports.",
        "Apply — compare the cost and benefit of a drone or sensor system for a real farm.",
        "Evaluate — judge which emerging technology pays back first at small scale.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agricultural drones cost less than a good tractor and can do things no tractor can: aerial scouting, precise spray application, and crop health mapping. GPS-guided auto-steer reduces overlap and waste. The future of farm machinery is smart, not just big.",
        },
        {
          type: "paragraph",
          text: "NDVI (Normalized Difference Vegetation Index) imaging is the killer app for scout drones. NDVI measures the difference between near-infrared light (which healthy vegetation reflects strongly) and visible red light (which stressed vegetation absorbs). The resulting map shows plant health in colour: green = healthy, yellow = mild stress, red = severe stress or bare soil. This data is available before visible symptoms appear — typically 7–14 days before yellowing becomes visible to the naked eye. Early detection of drought stress, nutrient deficiency, or pest damage allows targeted intervention that saves 30–50% on inputs compared to blanket applications.",
        },
        {
          type: "paragraph",
          text: "The precision agriculture technology stack works in layers. Layer 1 is data collection: drones (aerial), soil sensors (ground), and weather stations (atmospheric). Layer 2 is analysis: GIS software that maps variability across the field. Layer 3 is prescription: variable-rate application maps that tell the sprayer or seeder to apply different rates in different zones. Layer 4 is execution: GPS-guided equipment that follows the prescription. A smallholder does not need all four layers — starting with Layer 1 (a $200 drone or $50 soil sensor) provides actionable data immediately. The other layers become valuable as scale and complexity increase.",
        },
        {
          type: "list",
          items: [
            "Spray drones: $3,000–$15,000, apply 10–20 acres per hour.",
            "Scout drones: NDVI imaging reveals stress before it is visible.",
            "GPS auto-steer: reduces overlap from 10% to under 2%.",
            "Soil sensors: real-time moisture and nutrient data per zone.",
            "Phone-based tools: pH testing, pest identification, market prices.",
          ],
        },
        {
          type: "note",
          tone: "info",
          text: "Start with phone-based precision tools before investing in drones. A smartphone soil test kit costs $50 and gives actionable data immediately. A $200 drone with a standard camera provides basic aerial scouting. The $3,000–15,000 investment in a spray drone is justified only when labour costs or crop value support it.",
        },
        {
          type: "code",
          prompt: true,
          text: "precision-ag-stack\n[layer 1] data collection: drones · soil sensors · weather stations\n[layer 2] analysis: GIS software · variability mapping\n[layer 3] prescription: variable-rate application maps\n[layer 4] execution: GPS-guided equipment following prescriptions\n\nentry-points\n[phone]     $50 soil test kit · pH, moisture · immediate data\n[drone]      $200 basic camera drone · aerial scouting · field overview\n[spray drone] $3–15k · 10–20 acres/hr · justified by labour savings\n[auto-steer]  $5–15k · reduces overlap 10% → <2% · saves seed and chemical",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=WeDvNscRRPE",
          caption: "DJI Mavic 3 Multispectral — a drone for precision agriculture.",
          summary: "A look at the DJI Mavic 3 Multispectral drone for precision agriculture. It shows how the drone and its sensors support field scouting and mapping.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Iowa State Crop News - Legally Operating a Drone in the Agriculture Industry",
            url: "https://crops.extension.iastate.edu/cropnews/2020/03/legally-operating-drone-agriculture-industry",
            note: "Key FAA Part 107 rules every farmer-pilot must follow before flying a drone over the farm.",
          },
          {
            label: "University of Arizona - Drone Safety on Farms and Ranches",
            url: "https://extension.arizona.edu/publication/drone-safety-farms-and-ranches",
            note: "Agricultural drone uses, certification, registration and safe operating practices on working land.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Emerging technology",
          passPercent: 60,
          questions: [
            {
              question: "NDVI imaging detects crop stress how far before it becomes visible to the naked eye?",
              options: [
                "7–14 days before visible symptoms appear",
                "Only at the same time as visible symptoms",
                "6 months before",
                "1 day before",
              ],
              answerIndex: 0,
            },
            {
              question: "How does GPS auto-steer reduce input waste?",
              options: [
                "It eliminates the need for inputs entirely",
                "It reduces overlap from 10% to under 2%, saving seed and chemical",
                "It applies more inputs evenly",
                "It has no effect on input waste",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the most cost-effective entry point into precision agriculture?",
              options: [
                "Precision tools are too expensive for smallholders",
                "A $50,000 satellite imaging subscription",
                "A $50 smartphone soil test kit that provides immediate actionable data",
                "A $100,000 GPS-guided tractor",
              ],
              answerIndex: 2,
            },
            {
              question: "How many layers does the precision agriculture technology stack contain?",
              options: [
                "7",
                "1 (drones only)",
                "2 (data and action)",
                "4 (data collection, analysis, prescription, execution)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
