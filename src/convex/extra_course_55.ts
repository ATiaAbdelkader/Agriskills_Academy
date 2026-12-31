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

export const extraCourse55: ExtraCourse = {
  title: "Bee Products & Apitherapy",
  description: "Go beyond honey — master beekeeping for profit with propolis, royal jelly, beeswax, pollen, and venom therapy. Learn hive management, product harvesting, and how to build a diversified bee business.",
  category: "Innovative & Specialty Farming",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 45,
  order: 55,
  instructor: "Dr. Hannah Weber",
  instructorTitle: "Academy Instructor",
  tags: ["beekeeping", "apiculture", "honey", "propolis", "pollination"],
  modules: [
    {
      title: "Introduction to Beekeeping",
      objectives: [
        "Remember — describe the hive and the roles of the three castes.",
        "Understand — explain how bees produce honey, wax, and other products.",
        "Apply — assess the inputs needed to start an apiary.",
        "Evaluate — judge the claims made about beekeeping profitability.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Why Keep Bees?\nThe global honey market is worth $9+ billion annually, but the real value of beekeeping extends far beyond honey. A single well-managed hive can generate $150-500/year through multiple product streams, while providing essential pollination services worth $150-250/hive to nearby agriculture.\n\nThe Economics of Beekeeping:\n- Honey: $5-20/kg raw local, $50-200/kg Manuka premium\n- Beeswax: $10-30/kg (candles, cosmetics, food wraps)\n- Propolis: $100-300/kg (antibacterial resin, supplements)\n- Royal Jelly: $200-500/kg (premium supplement)\n- Bee Pollen: $30-100/kg (protein supplement)\n- Bee Venom: $50-100/gram (therapeutic use)\n- Pollination Services: $50-250/hive per season\n- Nuc Sales: $150-250 per nucleus colony\n\nBee Biology — The Superorganism:\nA honey bee colony is a single superorganism with 20,000-80,000 individuals:\n\n- Queen: One per colony, mates once (10-20 drones), stores sperm for life\n  - Lays 1,500-2,000 eggs/day at peak (one every 45 seconds)\n  - Lifespan: 3-5 years (productive for 1-2 years)\n  - Emits pheromones that maintain colony cohesion\n\n- Workers (Females): 95% of colony, do ALL the work\n  - Age-based task rotation (temporal polyethism):\n    - Days 1-2: Cell cleaners\n    - Days 3-5: Nurse bees (feed larvae royal jelly)\n    - Days 6-11: Wax producers and comb builders\n    - Days 12-17: Food receivers and processors\n    - Days 18-21: Guard bees (defend entrance)\n    - Days 22-42: Foragers (pollen, nectar, water, propolis)\n  - Lifespan: 6 weeks in summer (short due to work intensity), 4-6 months in winter\n\n- Drones (Males): 5-10% of colony, exist only to mate\n  - No stinger, no foraging ability, no wax glands\n  - Mating flight: Virgin queen flies to drone congregation area\n  - Die immediately after mating (reproductive organ torn out)\n  - Evicted from hive in fall (no longer needed)\n\nGlobal Importance:\n- 75% of leading global food crops depend on animal pollination\n- $15+ billion annually in pollination services in the US alone\n- Colony Collapse Disorder: 30-40% annual hive losses since 2006\n- Varroa destructor mite: #1 threat to managed honey bees worldwide\n- Beekeeping directly supports food security and biodiversity`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=S-nLvEjyApA",
          caption: "Beekeeping for beginners \u2014 hive types, equipment, and getting started.",
          summary: "A beginner's guide to beekeeping. It covers hive types, the equipment you need, and how to get started.",
        },
        {
          type: "paragraph",
          text: `Getting Started — Equipment & Setup\nEssential Equipment Checklist:\n1. Hive System: Langstroth (most common), Top Bar (simple), or Warré (natural)\n2. Bee Stock: Package bees ($120-180), nucleus colony/nuc ($150-250), or swarm (free)\n3. Protective Gear: Full suit + veil ($50-150), leather gloves ($20-40), boots\n4. Smoker: Stainless steel with fuel ($20-40) — calms bees by masking alarm pheromones\n5. Hive Tool: J-hook style ($8-15) — pries apart propolis-sealed frames\n6. Bee Brush: Soft-bristle ($5-10) — gently moves bees off frames\n7. Extractor: Manual ($100-300) or electric ($500-2,000) for honey extraction\n8. Uncapping Knife: Heated ($30-80) — slices wax cappings from honey frames\n9. Straining Sieve: 200-mesh ($15-30) — filters wax particles from honey\n10. Storage: 5-gallon food-grade buckets with lids ($5-10 each)\n\nSetup Cost Breakdown:\n- Starter (2 hives): $500-1,500 (hives, bees, gear, extractor)\n- Small apiary (10 hives): $3,000-8,000\n- Commercial (100+ hives): $30,000-100,000+\n\nSpace Requirements:\n- 2-3 hives: Backyard with fencing (10 m² minimum)\n- 10-50 hives: 0.5-2 hectares of land\n- 100+ hives: Migratory setup with trucks and pallet equipment\n\nSite Selection Criteria:\n- South or southeast-facing slope (morning sun warms hives)\n- Wind protection (hedgerow, building, or fence line)\n- Water source within 200m (pond, stream, birdbath)\n- 3+ km from neighbors (bees will forage 3-5 km radius)\n- Diverse floral resources within foraging range\n- Away from pesticide-sprayed fields and busy roads\n- Elevation: Well-drained, avoid frost pockets`,
        },
        {
          type: "note",
          tone: "info",
          text: "Start with 2-3 hives, not one. Two hives allow you to compare behavior, share resources (brood, honey, queen cells), and diagnose problems. A single colony with a failing queen or disease has no backup. The additional cost of a second hive is minimal compared to the learning advantage.",
        },
        {
          type: "code",
          text: `BEEKEEPING STARTUP REFERENCE
==============================

Hive System Comparison:
┌────────────────┬───────────┬───────────┬───────────┐
│ Type           │ Langstroth│ Top Bar   │ Warré     │
├────────────────┼───────────┼───────────┼───────────┤
│ Frames         │ Removable │ Top bars  │ Top bars  │
│ Inspection     │ Easy      │ Moderate  │ Minimal   │
│ Honey Yield    │ High      │ Moderate  │ Low       │
│ Cost (empty)   │ $150-300  │ $50-150   │ $100-200  │
│ Best For       │ Production│ Beginners │ Natural   │
│ Management     │ Active    │ Moderate  │ Passive   │
└────────────────┴───────────┴───────────┴───────────┘

Startup Budget (2 hives):
  2× Langstroth hives (boxes+frames):  $200-400
  2× Package bees or nucs:             $240-500
  Smoker + fuel:                        $25-40
  Hive tool (×2):                       $15-30
  Veil + gloves:                        $60-150
  Bee brush:                             $5-10
  Extractor (manual):                  $100-300
  Uncapping knife:                       $30-80
  Straining sieve:                       $15-30
  Bottles/jars:                          $20-50
  ─────────────────────────────────────
  Total Startup:                       $710-1,590

Revenue Projection (2 hives, Year 2+):
  Honey: 2 × 20kg × $12/kg =           $480
  Beeswax: 2 × 2kg × $15/kg =           $60
  Nuc sales (1/yr): 1 × $180 =         $180
  ─────────────────────────────────────
  Annual Revenue:                        $720
  Annual Operating Cost:                $300-500
  Net Profit:                           $220-420

Beekeeping Calendar (Temperate Climate):
  Jan-Feb:  Minimal — check food stores, plan year
  Mar:      First inspection — check queen, brood, food
  Apr:      Spring buildup — reverse boxes, add supers
  May:      Swarm management — check weekly for queen cells
  Jun-Jul:  Honey flow — add supers, super for production
  Aug:      Harvest honey — leave 18-20 kg for winter
  Sep:      Fall treatment — varroa mite control, feed
  Oct:      Winterize — reduce entrance, insulate if needed
  Nov-Dec:  Leave bees alone — check stores monthly`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Honeybee Health Coalition - Hive Health Best Management Practices",
              url: "https://honeybeehealthcoalition.org/resources/hive-health-best-management-practices/",
              note: "Comprehensive BMPs compiled from multiple authoritative sources.",
            },
            {
              label: "Penn State - Honey Bee Management Throughout the Seasons",
              url: "https://extension.psu.edu/honey-bee-management-throughout-the-seasons/",
              note: "Two-week inspection cycle and seasonal management calendar.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How many eggs does a healthy queen lay at peak production?",
              options: ["5,000+/day", "100-200/day", "500-800/day", "1,500-2,000/day"],
              answerIndex: 3,
            },
            {
              question: "Why should beginners start with two hives instead of one?",
              options: [
                "Two hives allow comparison, resource sharing, and backup if one fails",
                "One hive is illegal in most areas",
                "Two hives attract more foragers",
                "Two hives produce more honey",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the primary purpose of a smoker in beekeeping?",
              options: [
                "Killing mites",
                "Masking alarm pheromones to calm bees during inspection",
                "Heating the hive in winter",
                "Producing smoke for honey preservation",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the #1 threat to managed honey bee colonies worldwide?",
              options: [
                "Small hive beetle",
                "Lack of flowers",
                "Varroa destructor mite",
                "Climate change",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Hive Management",
      objectives: [
        "Remember — list the seasonal tasks of hive management.",
        "Understand — explain how inspection, feeding, and swarm control keep colonies strong.",
        "Apply — run an inspection and record colony condition.",
        "Analyze — diagnose a weak or failing colony from its frames and behaviour.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Seasonal Management Calendar\nBeekeeping follows the natural cycle of the colony and local floral bloom. Understanding this rhythm is critical for successful management.\n\nSpring (March-May) — Colony Buildup:\n- First inspection: Wait for 3 consecutive days above 15°C (60°F)\n- Check queen: Look for eggs (fresh, standing upright in cell bottom)\n- Check brood pattern: Solid pattern = healthy queen; spotty = problem\n- Reverse brood boxes: Move top box to bottom — queen moves up naturally\n- Add supers as colony expands (7-8 frames of bees = ready for super)\n- Swarm prevention: Remove queen cells weekly, ensure adequate space\n- Feed 1:1 sugar syrup if spring nectar flow hasn't started\n\nSummer (June-August) — Honey Production:\n- Add honey supers above queen excluder (queen can't lay in honey supers)\n- Monitor for swarm cells — peak swarm season is May-June\n- Ensure adequate ventilation — prop open inner cover, add entrance reducer removal\n- Check varroa mite levels (sugar roll or alcohol wash — threshold: 3 mites/100 bees)\n- Harvest honey from fully capped frames (>80% sealed cells)\n- Leave 18-20 kg honey for winter survival (approximately 2 deep frames)\n\nFall (September-November) — Winter Preparation:\n- Harvest remaining honey (leave winter stores)\n- Treat for varroa mites — oxalic acid vaporization or formic acid strips\n- Feed heavy syrup (2:1 sugar:water) if stores are light\n- Reduce entrance to prevent robbing by wasps and other colonies\n- Combine weak colonies — weak colonies don't survive winter\n- Install mouse guards (mice seek warm hives in fall)\n\nWinter (December-February) — Dormancy:\n- Minimal disturbance — opening hives in cold kills bees\n- Check food stores by hefting hive (should feel heavy)\n- Ensure ventilation to prevent moisture buildup (biggest winter killer)\n- Remove snow from entrance — bees need airflow\n- Plan equipment repairs and orders for spring`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=cJZ1wc6Zwh0",
          caption: "Proper hive inspection techniques — a University of Florida beekeeping guide.",
          summary: "A University of Florida beekeeping lesson on hive inspection. It shows how to open a hive and inspect frames without harming the colony.",
        },
        {
          type: "paragraph",
          text: `Hive Inspection Protocol\nInspection Frequency:\n- Spring/Summer: Every 7-14 days (weekly during swarm season)\n- Fall: Monthly\n- Winter: Only to check food stores (brief, don't remove frames)\n- Duration: 10-15 minutes per hive — longer inspections stress bees\n- Best conditions: Warm, sunny afternoon (10 AM - 3 PM), when foragers are out\n\nWhat to Check (in Order):\n1. Entrance Activity:\n   - Busy entrance = healthy colony\n   - Dead bees at entrance = normal (housekeeping)\n   - No activity on warm day = potential problem\n   - Robbing behavior (bees fighting at entrance) = emergency\n\n2. Brood Nest:\n   - Eggs present = queen was here within 3 days\n   - Solid capped brood pattern = healthy, productive queen\n   - Spotty pattern = failing queen, disease, or inbreeding\n   - Look for: Eggs → larvae (C-shaped) → capped brood → emerging bees\n\n3. Queen Cells:\n   - Peanut-shaped cells hanging from frame bottom = swarm cells\n   - If swarm cells found: Split colony immediately or remove cells\n   - Queen cups (empty cells) = queen-rearing preparation\n\n4. Food Stores:\n   - Honey frames: Need 8-10 frames full for winter\n   - Pollen: Present in cells (yellow/orange/brown granules) for brood rearing\n   - Feed if stores are light — 1:1 syrup spring, 2:1 fall\n\n5. Population Strength:\n   - Count frames of bees (not brood, actual adult bees)\n   - Strong: 8+ frames = production-ready\n   - Average: 5-7 frames = adequate\n   - Weak: <3 frames = needs help or combine\n\n6. Disease & Pests:\n   - Varroa mites: Sugar roll test (3 mites/100 bees = treat)\n   - Small hive beetle: Check bottom board, look for larvae in comb\n   - Wax moth: Destroyed comb, webbing, larvae\n   - American foulbrood: Ropy larvae, foul smell, sunken cappings\n   - Nosema: Dysentery spots on front of hive (microscopic confirmation)\n\nInspection Record Keeping:\n- Date, hive number, weather conditions\n- Queen seen? Eggs present? Brood pattern quality\n- Frame count: Honey, pollen, brood, empty\n- Population estimate (frames of bees)\n- Any signs of disease or pests\n- Actions taken (fed, treated, added super, etc.)`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Never inspect a hive during rain, strong wind, or when temperature is below 15°C. Cold, wet bees cannot regulate their cluster temperature and may die. If you must check food in winter, do it quickly — lift the hive from the back to gauge weight, don't open it.",
        },
        {
          type: "code",
          text: `HIVE INSPECTION QUICK-REFERENCE
==================================

Inspection Checklist:
  □ Entrance activity normal?
  □ Queen seen OR fresh eggs present?
  □ Brood pattern solid (not spotty)?
  □ Any queen cells (swarm cups/peanut cells)?
  □ Honey frames count: ___/10
  □ Pollen present for brood rearing?
  □ Frames of bees: ___ (strong=8+, weak=<3)
  □ Any signs of varroa, SHB, wax moth, foulbrood?
  □ Actions needed: feed / treat / add super / split

Varroa Mite Thresholds:
  Sugar roll or alcohol wash (1/2 cup bees ≈ 300 bees):
  ┌─────────────┬────────────┬──────────────────┐
  │ Mites/100bees│ Severity  │ Action           │
  ├─────────────┼────────────┼──────────────────┤
  │ 0-1         │ Low        │ Monitor monthly  │
  │ 2-3         │ Moderate   │ Monitor bi-weekly│
  │ 3+          │ THRESHOLD  │ Treat immediately│
  │ 5+          │ Critical   │ Treat + recheck  │
  └─────────────┴────────────┴──────────────────┘

Treatment Options:
  Oxalic acid:    Vaporization (3× at 5-day intervals)
  Formic acid:    Mite Away strips (7-10 day treatment)
  Apivar:         Amitraz strips (42-day treatment)
  HopGuard:       Natural option, 2 rounds, 2 weeks apart

Swarm Prevention Signs:
  □ Queen cells along bottom edge of frames
  □ Bees bearding outside hive on hot days
  □ Population outgrowing hive space
  □ Reduced egg-laying (queen restricting for prep)
  □ Action: Add space, split colony, or remove cells`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Mississippi State - Colony Growth and Seasonal Management",
              url: "https://extension.msstate.edu/publications/colony-growth-and-seasonal-management-honey-bees",
              note: "Swarming as the biggest March-April management challenge.",
            },
            {
              label: "Penn State - Honey Bee Management (swarm prevention)",
              url: "https://extension.psu.edu/honey-bee-management-throughout-the-seasons/",
              note: "Adding brood frames and space to prevent swarm preparation.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the varroa mite treatment threshold?",
              options: [
                "10 mites per 100 bees",
                "Varroa doesn't need treatment",
                "1 mite per 100 bees",
                "3 mites per 100 bees (from sugar roll or alcohol wash)",
              ],
              answerIndex: 3,
            },
            {
              question: "How much honey should be left in the hive for winter survival?",
              options: ["18-20 kg (about 2 deep frames)", "40 kg", "None — feed sugar syrup in winter", "5 kg"],
              answerIndex: 0,
            },
            {
              question: "What does a solid capped brood pattern indicate?",
              options: [
                "The queen is failing",
                "The queen is healthy and productive",
                "The colony is queenless",
                "The hive has disease",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is moisture the biggest winter killer of honey bee colonies?",
              options: [
                "Moisture dissolves the honey stores",
                "Bees can't fly in wet conditions",
                "Moisture from bee respiration condenses and chills the cluster, consuming honey stores faster",
                "Moisture causes wax moth infestations",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Honey Production & Harvesting",
      objectives: [
        "Remember — describe the steps from capped frames to bottled honey.",
        "Understand — explain how moisture, temperature, and hygiene set honey quality.",
        "Apply — harvest and process honey while protecting its quality.",
        "Evaluate — judge honey quality by moisture, colour, and taste.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Honey Harvesting — The Art and Science\nHarvesting honey correctly ensures product quality, bee colony health, and maximum profit. Timing, technique, and equipment all matter.\n\nWhen to Harvest:\n- Frames must be 80%+ capped (sealed with beeswax) — this means moisture content is below 18%\n- Uncapped honey has >20% moisture and will ferment — never harvest uncapped honey\n- Typically late summer/early fall in temperate climates\n- Always leave 18-20 kg of honey for the colony's winter survival\n- Rule of thumb: For every 2 supers of honey produced, leave 1 for the bees\n\nHarvesting Steps (Langstroth System):\n1. Remove honey supers from hive (use bee escape board 24 hours before)\n2. Brush bees gently off frames OR use fume board (Natural Honey Spray)\n3. Transport frames to a clean, bee-tight extraction room\n4. Uncap wax seals with heated uncapping knife or electric uncapping plane\n5. Place uncapped frames in extractor (tangential or radial)\n6. Spin frames — centrifugal force throws honey out\n7. Strain through 200-mesh sieve to remove wax particles\n8. Let honey settle in settling tank for 24-48 hours (air bubbles rise)\n9. Bottle in clean, food-grade jars\n10. Return wet frames to hive for bees to clean (saves cleanup)\n\nExtracting Methods:\n- Manual Extractor: $100-300, 2-4 frames at a time, hand-cranked\n- Electric Extractor: $500-2,000, 9-18 frames, motor-driven, faster\n- Crush and Strain: $0 cost, for top-bar hives, less honey recovered\n- Flow Hive: Self-harvesting system, $500-800, convenient but lower yield\n\nHoney Yield Expectations:\n- Average hive: 15-30 kg/year (depends on region and forage)\n- Strong hive, good location: 40-60 kg/year\n- Commercial operation target: 25-40 kg per hive\n- Pollination-focused: 10-20 kg (less emphasis on honey)\n\nPost-Harvest Processing:\n- Moisture check: Must be <18% (use refractometer, $25-50)\n- If >18%: Continue to let bees cap, or use dehumidifier\n- Strain through coarse then fine sieve\n- Let settle 24-48 hours (honey is viscous, takes time)\n- Bottle in clean jars — never add heat (destroys enzymes)\n- Store in cool, dark place — honey never spoils when sealed`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=liUwbNw2XIg",
          caption: "Harvesting honey — the crushing and straining method.",
          summary: "A demonstration of harvesting honey by crushing and straining. It shows how to extract honey without an extractor.",
        },
        {
          type: "paragraph",
          text: `Honey Varieties & Quality Standards\nMonofloral Honey (Single Floral Source):\n- Clover: Mild, light amber, most common in US/Europe, $8-15/kg\n- Wildflower: Complex flavor, varies by season and region, $10-20/kg\n- Lavender: Floral, purple-tinged, premium French/Spanish, $15-30/kg\n- Orange Blossom: Citrus, light, Florida/California, $12-25/kg\n- Manuka: Medicinal, dark, New Zealand/Australia, $50-200/kg\n  - UMF rating system: UMF 5+ to UMF 20+ (higher = more methylglyoxal)\n- Buckwheat: Dark, robust, high iron, $10-20/kg\n- Acacia: Very light, slow to crystallize, European premium, $12-25/kg\n- Tupelo: Light, floral, never crystallizes, Southeast US, $20-40/kg\n\nQuality Parameters:\n- Moisture Content: <18% (prevents fermentation, measured with refractometer)\n- HMF (Hydroxymethylfurfural): <40 mg/kg (freshness indicator, increases with heat/age)\n- Diastase Activity: >8 (enzyme activity, destroyed by heating)\n- Pollen Count: >25,000/g (indicates genuine unfiltered honey)\n- Color: Pfund scale 0-140+ mm (light to dark)\n- Purity: No adulteration (corn syrup detection via C4/C3 carbon isotope ratio)\n\nValue-Added Products:\n- Infused Honey: Add ginger, cinnamon, chili, vanilla ($15-30/jar premium)\n- Cut Comb Honey: Pure honeycomb in container ($8-15/box premium)\n- Creamed Honey: Controlled crystallization, smooth texture ($12-20/jar)\n- Honeycomb: Beeswax with honey ($15-30/comb)\n- Honey Vinegar: Fermented honey wine → vinegar ($8-15/bottle)\n- Mead: Honey wine ($15-40/bottle, requires brewing license)\n- Honey Skincare: Lip balm ($5-12), soap ($8-15), lotion ($12-25)\n\nCrystallization — Natural, Not Spoiled:\n- All raw honey crystallizes over time (glucose separating from fructose)\n- Fast crystallization (days) = high glucose (clover, canola)\n- Slow crystallization (months/years) = high fructose (acacia, tupelo)\n- To reliquify: Warm water bath at 45°C — NEVER microwave or boil\n- Crystallized honey is perfectly safe and many customers prefer it`,
        },
        {
          type: "note",
          tone: "info",
          text: "Never heat honey above 45°C (113°F). High temperatures destroy beneficial enzymes (diastase, invertase), increase HMF levels, and degrade the medicinal properties that premium buyers pay for. Raw, unheated honey commands 2-3× higher prices than processed honey.",
        },
        {
          type: "code",
          text: `HONEY PRODUCTION & QUALITY REFERENCE
=====================================

Yield by Hive Strength:
  Weak (<4 frames):   5-10 kg/year
  Average (5-7 frames): 15-30 kg/year
  Strong (8+ frames):   30-60 kg/year
  Excellent (overflow): 60+ kg/year

Value-Added Premium Pricing:
┌──────────────────┬───────────┬───────────┬──────────┐
│ Product          │ Bulk      │ Retail    │ Premium  │
├──────────────────┼───────────┼───────────┼──────────┤
│ Raw Honey        │ $3-5/kg   │ $10-20/kg │ $15-30/kg│
│ Infused Honey    │ $8-12/kg  │ $15-25/kg │ $20-35/kg│
│ Manuka Honey     │ $30-50/kg │ $50-100/kg│$100-200/kg│
│ Cut Comb Honey   │ $10-15/box│ $15-25/box│ $20-35   │
│ Creamed Honey    │ $8-12/kg  │ $12-20/kg │ $18-28/kg│
│ Beeswax          │ $5-10/kg  │ $10-20/kg │ $20-35/kg│
│ Lip Balm (2-pack)│ $3-5/unit │ $8-12/unit│ $10-15   │
│ Honey Gift Set   │ $15-25/set│ $25-50/set│ $40-75   │
└──────────────────┴───────────┴───────────┴──────────┘

Annual Revenue (20 hives, diversified):
  Honey sales (300kg × $15/kg):           $4,500
  Infused honey (50kg × $25/kg):         $1,250
  Beeswax candles (50 × $12):             $600
  Cut comb (20 boxes × $20):              $400
  Gift sets (40 × $35):                 $1,400
  Nuc sales (5 × $180):                   $900
  Pollination services (20 × $100):     $2,000
  ─────────────────────────────────────
  Gross Revenue:                        $11,050
  Operating Cost:                       $3,000-5,000
  Net Profit:                           $6,050-8,050

Quality Checkpoints:
  □ Moisture <18% (refractometer reading)
  □ No visible wax particles (strained through 200-mesh)
  □ No fermentation smell or bubbles
  □ Color consistent within batch
  □ Clean, food-grade packaging
  □ Labels: Source, date, weight, farm name`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oklahoma State - Honey Harvest Methods & Breakeven",
              url: "https://extension.okstate.edu/fact-sheets/beekeeping-honey-harvest-methods-costs-and-breakeven-calculations",
              note: "Extraction methods, filtering and cost-per-jar analysis.",
            },
            {
              label: "Honey moisture reduction and quality (open access)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6133847/",
              note: "Reducing moisture below 18% for shelf-stable honey.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of honeycomb must be capped before harvesting?",
              options: ["100%", "80%+", "65%", "50%"],
              answerIndex: 1,
            },
            {
              question: "Why should honey never be heated above 45°C?",
              options: [
                "It causes crystallization",
                "The color changes permanently",
                "It becomes toxic",
                "High heat destroys beneficial enzymes and medicinal properties",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the recommended moisture content for properly harvested honey?",
              options: ["<12%", "<18%", "<25%", "<30%"],
              answerIndex: 1,
            },
            {
              question: "Why does crystallized honey indicate quality rather than spoilage?",
              options: [
                "It means the honey is raw and unprocessed — crystallization is a natural process of glucose separating from fructose",
                "Crystallized honey has more sugar",
                "It indicates fermentation",
                "It means the beekeeper added sugar",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Bee Products & Apitherapy",
      objectives: [
        "Remember — list the hive products: honey, pollen, propolis, royal jelly, and venom.",
        "Understand — explain the evidence behind apitherapy claims.",
        "Apply — harvest and prepare a secondary hive product safely.",
        "Evaluate — separate evidence-based uses of bee products from marketing claims.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Bee Products Beyond Honey — A Complete Guide\nEach hive produces multiple valuable products beyond honey. Diversifying into bee products can increase revenue 2-5× while maximizing the value of every hive.\n\n1. Propolis (Bee Glue)\n- What: Antimicrobial resin bees collect from tree buds and plant saps\n- Harvest: Propolis traps (grid placed above top bars, bees fill gaps)\n- Yield: 50-200g per hive per year\n- Composition: 50% resin, 30% wax, 10% essential oils, 5% pollen, 5% other\n- Active compounds: Flavonoids, phenolic acids, terpenes\n- Properties: Antibacterial, antiviral, antifungal, anti-inflammatory, antioxidant\n- Uses: Tinctures, throat spray, wound healing, dental care, skincare\n- Price: $100-300/kg (raw), $10-30/bottle (tincture)\n\n2. Royal Jelly\n- What: Protein-rich secretion from nurse bee hypopharyngeal glands\n- Purpose: Exclusive food for developing queens (causes queen development)\n- Harvest: Queen cell cups, artificial queen rearing system\n- Yield: 100-500g per hive per year (only during queen rearing)\n- Composition: 60% water, 12% protein, 15% sugars, 3% lipids, vitamins, minerals\n- Active compounds: 10-HDA (unique fatty acid), royalactin, acetylcholine\n- Properties: Antibacterial, anti-aging, immune support, hormonal balance\n- Uses: Dietary supplements, anti-aging skincare, energy boost\n- Price: $200-500/kg fresh, $50-150/kg freeze-dried powder\n- Storage: Must be frozen or freeze-dried (degrades at room temperature)\n\n3. Bee Pollen\n- What: Flower pollen collected by foraging bees, mixed with nectar and enzymes\n- Harvest: Pollen traps at hive entrance (mesh that brushes pollen off legs)\n- Yield: 1-5 kg per hive per year\n- Composition: 25-30% protein (all essential amino acids), carbohydrates, lipids, vitamins\n- Nutritional profile: Contains nearly every nutrient the human body needs\n- Properties: Anti-inflammatory, antioxidant, liver-protective, energy-boosting\n- Uses: Dietary supplement, food ingredient, smoothies, energy bars\n- Allergy warning: Start with 1-3 grains, wait 24 hours for allergic reaction\n- Price: $30-100/kg (varies greatly by source and color)\n\n4. Beeswax\n- What: Wax secreted by worker bees' wax glands (8 wax glands on abdomen)\n- Harvest: Cappings from honey frames, old comb, burr comb\n- Yield: 200-800g per hive per year\n- Composition: Myricyl palmitate, hydrocarbons, fatty acids, esters\n- Properties: Emollient, waterproof, antibacterial surface coating\n- Uses: Candles, cosmetics, food wraps, leather care, encaustic art\n- Price: $10-30/kg (raw), $20-50/kg (filtered)\n- Important: Clean wax thoroughly — old comb contains pesticide residues\n\n5. Bee Venom\n- What: Clear, acidic liquid from honey bee sting apparatus\n- Harvest: Electric stimulation device (glass plate with mild current)\n- Yield: 100-200mg per hive per year\n- Active compound: Melittin (50% of venom dry weight)\n- Properties: Powerful anti-inflammatory, neuroprotective, antimicrobial\n- Uses: Apitherapy for arthritis, multiple sclerosis, chronic pain\n- Price: $50-100/gram (therapeutic grade)\n- Caution: Anaphylaxis risk — always supervised by trained practitioner`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=RJn_8fOQozg",
          caption: "How propolis is harvested — one of the valuable bee products beyond honey.",
          summary: "Beekeeper Tim Durham shows how propolis is harvested. It introduces propolis as a valuable bee product beyond honey.",
        },
        {
          type: "paragraph",
          text: `Apitherapy — Bee Product Medicine\nWhat is Apitherapy?\nThe use of honey bee products (honey, propolis, royal jelly, pollen, venom) for health and healing. Practiced for thousands of years in traditional Chinese, Egyptian, and Greek medicine. Modern research is validating many traditional uses.\n\nEvidence-Based Apitherapy Uses:\n\nPropolis Applications:\n- Oral health: Tincture gargle reduces plaque and gingivitis (clinical studies)\n- Wound healing: Accelerates healing of burns and surgical wounds\n- Upper respiratory: Throat spray reduces sore throat duration\n- Immune support: Daily 300-500mg supplementation\n- Skin care: Antimicrobial cream for acne and minor infections\n\nRoyal Jelly Applications:\n- Anti-aging: Collagen synthesis stimulation (published studies)\n- Menopausal support: Reduces hot flash severity (some clinical evidence)\n- Cholesterol: May improve lipid profiles (preliminary research)\n- Cognitive function: Neuroprotective properties (animal studies)\n- Dosage: 1-3g fresh or 100-300mg freeze-dried daily\n\nBee Pollen Applications:\n- Allergy relief: Local pollen desensitization (controversial, anecdotal)\n- Athletic performance: Iron content, B-vitamins, amino acids\n- Prostate health: May reduce BPH symptoms (limited studies)\n- Nutritional supplement: Complete amino acid profile\n- Dosage: Start with 1/4 tsp, gradually increase to 1-2 tbsp daily\n\nBee Venom Therapy (BVT):\n- Rheumatoid arthritis: Direct bee stings to affected joints\n- Multiple sclerosis: Venom injections in clinical trials\n- Chronic pain: Melittin blocks inflammatory pathways\n- Bell's palsy: Emerging treatment in some practices\n- MUST be administered by trained apitherapist\n- First session: Always test for venom allergy (tiny dose)\n\n⚠️ Safety Warnings:\n- Always introduce bee products gradually (small doses first)\n- Bee venom therapy requires allergy testing before first treatment\n- 1-2% of population has severe bee sting allergy (anaphylaxis risk)\n- Consult healthcare provider before starting apitherapy\n- Never replace prescribed medications without medical guidance\n- Pregnancy: Avoid bee pollen and royal jelly without doctor approval`,
        },
        {
          type: "note",
          tone: "warn",
          text: "Bee venom therapy must only be performed by trained practitioners in controlled settings. Anaphylaxis from bee venom can be fatal within minutes. All patients must undergo allergy testing before receiving bee stings. Keep epinephrine (EpiPen) available at all times during venom therapy sessions.",
        },
        {
          type: "code",
          text: `BEE PRODUCTS VALUE CHAIN
========================

Product Value Ladder (Price Increases with Processing):
┌─────────────┬─────────────┬─────────────┬──────────────┐
│ Raw Product │ Processed   │ Branded     │ Therapeutic  │
├─────────────┼─────────────┼─────────────┼──────────────┤
│ Propolis    │ Tincture    │ Premium     │ Clinical     │
│ $100-300/kg │ $10-30/btl  │ $25-50/btl  │ $50-100/btl  │
│             │ 10× markup  │ 25× markup  │ 50× markup   │
│             │             │             │              │
│ Royal Jelly │ Freeze-dried│ Supplement  │ Clinical     │
│ $200-500/kg │ $50-150/kg  │ $30-60/60ct │ $80-150/60ct│
│             │ 5× markup   │ 15× markup  │ 30× markup   │
│             │             │             │              │
│ Bee Pollen  │ Granules    │ Energy bars │ Supplement   │
│ $30-100/kg  │ $15-30/kg   │ $3-8/bar    │ $20-40/60ct  │
│             │ 3× markup   │ 10× markup  │ 20× markup   │
│             │             │             │              │
│ Beeswax     │ Filtered    │ Candles     │ Cosmetics    │
│ $10-30/kg   │ $20-50/kg   │ $10-30/candle│ $15-40/unit  │
│             │ 2× markup   │ 5× markup   │ 15× markup   │
│             │             │             │              │
│ Bee Venom   │ Freeze-dried│ Supplement  │ Clinical     │
│ $50-100/g   │ $80-150/g   │ $30-60/vial │ $100-200/vial│
│             │ 2× markup   │ 5× markup   │ 15× markup   │
└─────────────┴─────────────┴─────────────┴──────────────┘

Diversified Bee Revenue (50 hives):
  Honey sales (750kg × $15/kg):          $11,250
  Infused honey (100kg × $25/kg):        $2,500
  Propolis tincture (200 bottles × $25): $5,000
  Royal jelly supplement (50× $40):      $2,000
  Bee pollen (50kg × $50/kg):            $2,500
  Beeswax candles (200 × $15):           $3,000
  Lip balm & skincare (100 × $12):      $1,200
  Nuc sales (10 × $180):                $1,800
  Pollination services (50 × $120):     $6,000
  ─────────────────────────────────────
  Gross Revenue:                       $35,250
  Operating Cost:                      $8,000-15,000
  Net Profit:                          $20,250-27,250`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State - Bee Products: propolis, royal jelly, beeswax",
              url: "https://extension.psu.edu/honey-bee-management-throughout-the-seasons/",
              note: "Beyond honey: propolis, royal jelly, beeswax and pollen.",
            },
            {
              label: "Apitherapy overview (Honeybee Health Coalition)",
              url: "https://honeybeehealthcoalition.org/resources/hive-health-best-management-practices/",
              note: "Health applications of bee products in context of colony wellness.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the active compound in bee venom that gives it powerful anti-inflammatory properties?",
              options: ["Apamin", "Melittin", "Hyaluronidase", "Phospholipase A2"],
              answerIndex: 1,
            },
            {
              question: "Why must royal jelly be stored frozen or freeze-dried?",
              options: [
                "It attracts pests at room temperature",
                "It's illegal to store at room temperature",
                "Royal jelly degrades rapidly at room temperature due to its enzyme content",
                "Freezing increases its nutritional value",
              ],
              answerIndex: 2,
            },
            {
              question: "How much propolis does an average hive produce per year?",
              options: ["1-2 kg", "5-10 kg", "5-10g", "50-200g"],
              answerIndex: 3,
            },
            {
              question: "Why should new users start with only 1-3 grains of bee pollen?",
              options: [
                "To test for allergic reactions — even people without bee allergies can react to pollen",
                "Bee pollen is very expensive",
                "Too much pollen causes digestive upset",
                "It has a very strong flavor",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Pollination Services",
      objectives: [
        "Remember — define pollination services and their value to crops.",
        "Understand — explain how hive strength and placement decide pollination success.",
        "Apply — plan hive numbers and placement for a crop.",
        "Evaluate — judge fair contract terms between grower and beekeeper.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Commercial Pollination — The Most Lucrative Bee Product\nPollination services generate more revenue per hive than any other product. In the US alone, pollination services are worth over $15 billion annually.\n\nHow Commercial Pollination Works:\n1. Farmer contacts beekeeper (typically 3-6 months before bloom)\n2. Contract negotiated: number of hives, placement duration, colony strength requirements\n3. Beekeeper moves hives to farm at crop bloom stage (typically at 10-20% bloom)\n4. Hives placed in strategic locations throughout orchard/field\n5. Bees pollinate for 2-6 weeks (depending on crop bloom duration)\n6. Beekeeper monitors hives, ensures adequate forage\n7. After bloom, hives removed or moved to next contract\n\nCrops Requiring Managed Pollination:\n- Almonds: 100% dependent on honey bees (California alone requires 2M hives)\n  - Fee: $200-250/hive, 100% bee-dependent\n- Apples: 80-90% dependent, fee: $100-180/hive\n- Blueberries: 90% dependent (low pollen viability), fee: $75-150/hive\n- Cherries: 80-90% dependent, fee: $100-180/hive\n- Avocados: Highly bee-dependent, fee: $80-150/hive\n- Cucumbers: 80-90% dependent, fee: $50-100/hive\n- Watermelons: 80-90% dependent, fee: $50-100/hive\n- Canola: 60-70% dependent, fee: $40-80/hive\n- Sunflowers: 50-60% dependent, fee: $30-60/hive\n\nPollination Fee Range:\n- Premium (almonds): $200-250/hive\n- Tree fruits (apple, cherry): $100-180/hive\n- Berries (blueberry, strawberry): $75-150/hive\n- Vegetable crops: $50-100/hive\n- General forage crops: $30-60/hive\n- Wildflower/pollinator habitat: $0 (conservation value)\n\nMigratory Beekeeping:\n- Moving hives across the country following bloom calendar\n- Winter: California almonds (January-March)\n- Spring: Southeast fruits (March-April)\n- Late spring: Pacific Northwest cherries (May-June)\n- Summer: Northern plains sunflowers/canola (July-August)\n- Fall: Pacific Northwest apples (September-October)\n- Requires: Trucks, forklifts, pallets, 1,000+ hives, travel expenses\n- Revenue: $100,000-500,000+/year for large operations\n- The Almond Super Bloom: 2 million hives descend on California's Central Valley every February — the largest managed pollination event on Earth`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=JEyIihp9DX4",
          caption: "Providing a pollination service — a how-to guide from AgriFutures Australia.",
          summary: "An AgriFutures Australia guide to providing a pollination service. It shows how beekeepers work with farmers and manage hives for pollination.",
        },
        {
          type: "paragraph",
          text: `Pollination Business Operations\nGetting Started in Pollination:\n1. Build strong, healthy colonies (minimum 6 frames of bees per hive)\n2. Join your state beekeeping association for network contacts\n3. Establish relationships with local orchard and vegetable growers\n4. Get liability insurance ($500-2,000/year for 50-100 hives)\n5. Invest in proper transportation equipment\n6. Develop a reputation for reliable, strong colonies\n\nContract Elements:\n- Number of hives and colony strength requirement (frames of bees)\n- Placement location within farm\n- Duration of placement (2-6 weeks typical)\n- Access provisions for inspection\n- Water availability at placement site\n- Payment terms and timing\n- Liability clauses (crop damage, bee losses, third-party sting)\n- Insurance requirements\n\nPreparing Hives for Pollination:\n- Ensure strong, queen-right colonies (6+ frames of bees)\n- Treat for varroa mites before moving (spreads mites between apiaries)\n- Feed if necessary — colonies must arrive well-nourished\n- Check for diseases (American foulbrood is a deal-breaker)\n- Combine weak colonies — only strong colonies provide good pollination\n- Mark hives clearly with beekeeper identification\n\nTransport Logistics:\n- Move hives at night or very early morning (all foragers inside)\n- Stack hives on pallets (4 hives/pallet standard)\n- Secure with ratchet straps for transport\n- Provide water at destination immediately upon arrival\n- Place hives in morning sun, facing southeast\n- Place hives throughout orchard (not all in one corner)\n- Ensure adequate spacing: 1 hive per 2 acres for almonds\n\nRevenue Maximization Strategies:\n- Pollination + honey production on same hives (different seasons)\n- Multiple crop contracts per season (follow the bloom)\n- Diversify geographies to spread risk\n- Build reputation for strong colonies (farmers request specific beekeepers)\n- Offer year-round pollination services (greenhouses, berries, specialty crops)\n- Add value: Sell honey at farmers market in pollination area\n- Create pollinator-friendly habitat (hedges, wildflower strips)\n- Long-term contracts with preferred farmers (reliable income)`,
        },
        {
          type: "note",
          tone: "info",
          text: "Almond pollination in California pays $200-250/hive, but it requires 2M hives each February. This creates logistical challenges, disease spread risks, and colony stress. Consider diversifying beyond almonds — tree fruits, berries, and vegetables offer more consistent demand and less logistical strain.",
        },
        {
          type: "code",
          text: `POLLINATION SERVICES BUSINESS MODEL
====================================

Fee Structure by Crop:
┌─────────────────┬───────────┬──────────┬──────────────┐
│ Crop            │ Fee/Hive  │ Duration │ Colony Need  │
├─────────────────┼───────────┼──────────┼──────────────┤
│ Almonds         │ $200-250  │ 6-8 wks  │ 8+ frames    │
│ Apples          │ $100-180  │ 3-4 wks  │ 6+ frames    │
│ Cherries        │ $100-180  │ 2-3 wks  │ 6+ frames    │
│ Blueberries     │ $75-150   │ 3-4 wks  │ 6+ frames    │
│ Avocados        │ $80-150   │ 3-4 wks  │ 6+ frames    │
│ Cucumbers       │ $50-100   │ 3-4 wks  │ 5+ frames    │
│ Watermelons     │ $50-100   │ 3-4 wks  │ 5+ frames    │
│ Canola          │ $40-80    │ 3-4 wks  │ 5+ frames    │
│ Sunflowers      │ $30-60    │ 2-3 wks  │ 5+ frames    │
└─────────────────┴───────────┴──────────┴──────────────┘

Annual Revenue Model (100 hives, migratory):
  Almonds (100 × $220):              $22,000
  Apples (100 × $150):               $15,000
  Blueberries (80 × $100):            $8,000
  Honey sales (2,000kg × $12/kg):   $24,000
  Nuc sales (20 × $180):             $3,600
  ─────────────────────────────────────
  Gross Revenue:                    $72,600
  Operating Cost:                   $25,000-40,000
  Net Profit:                       $32,600-47,600

Transport Equipment Needed:
  Flatbed truck (1-ton):          $15,000-30,000
  Pallets (25):                   $500-1,000
  Ratchet straps (25):            $100-200
  Forklift (optional):            $5,000-15,000
  ─────────────────────────────────────
  Total transport investment:     $20,600-46,200

Hive Placement Guide:
  Almonds:     1 hive per 1-2 acres (8-frame minimum)
  Apples:      1 hive per 2-3 acres
  Blueberries: 1 hive per 1-2 acres (need 2+ visits)
  Cucumbers:   1 hive per 1-2 acres
  Watermelons: 1 hive per 1-2 acres`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UNH - What Growers Should Expect in Rented Colonies",
              url: "https://extension.unh.edu/resource/what-grower-should-expect-colonies-rented-pollination",
              note: "Colony strength, hive count and contract expectations.",
            },
            {
              label: "SARE - Pollination Costs and Benefits: Almonds",
              url: "https://www.sare.org/publications/managing-alternative-pollinators/chapter-one-the-business-of-pollination/pollination-costs-and-benefits-almonds/",
              note: "Per-acre rental costs and yield response data.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the minimum colony strength for almond pollination?",
              options: ["8+ frames of bees", "6+ frames of bees", "4 frames of bees", "2 frames of bees"],
              answerIndex: 0,
            },
            {
              question: "Why should hives be moved at night for pollination contracts?",
              options: [
                "Bees are more aggressive at night",
                "All forager bees are inside the hive at night, preventing loss during transport",
                "Night moves are legally required",
                "Farmers prefer night delivery",
              ],
              answerIndex: 1,
            },
            {
              question: "How much revenue can a 100-hive migratory pollination operation generate annually?",
              options: [
                "$10,000-20,000",
                "$30,000-50,000",
                "$50,000-80,000",
                "Over $100,000 with honey + pollination combined",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is varroa mite treatment essential BEFORE moving hives for pollination?",
              options: [
                "Varroa affects pollination behavior",
                "It's required by law",
                "Untreated hives spread mites to other apiaries and weaken colonies at the destination",
                "Farmers require it",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Business & Marketing Bee Products",
      objectives: [
        "Remember — list the revenue streams of a bee business.",
        "Understand — explain how quality, grading, and branding set honey prices.",
        "Apply — price products with full production cost and margin.",
        "Create — design a marketing plan for honey and hive products.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Diversified Bee Business — Building Multiple Revenue Streams\nThe most profitable bee operations don't rely on a single product. By diversifying across honey, value-added products, pollination, bees, and education, you maximize the income potential of every hive.\n\nRevenue Stream Analysis:\n1. Raw Honey Sales: $5,000-20,000/year (20 hives)\n   - Average yield: 20kg/hive × 20 hives = 400kg\n   - At $12-15/kg retail: $4,800-6,000\n   - Profit margin: 60-70% (direct sales)\n\n2. Value-Added Honey Products: $3,000-15,000/year\n   - Infused honey ($15-25/jar premium)\n   - Creamed honey ($12-20/jar)\n   - Cut comb honey ($15-30/box)\n   - Honey gift sets ($25-50/set)\n\n3. Pollination Services: $10,000-50,000/year (50 hives)\n   - At $100-200/hive: $5,000-10,000 per contract\n   - Multiple contracts per season possible\n\n4. Beeswax Products: $2,000-10,000/year\n   - Candles ($10-30 each, 300% markup)\n   - Food wraps ($15-25 each)\n   - Lip balm ($5-12 each)\n   - Cosmetics ($15-40 each)\n\n5. Nucleus Colony Sales: $3,000-10,000/year\n   - Produce 5-10 nucs per strong hive per year\n   - Sell at $150-250 each\n   - Spring demand often exceeds supply\n\n6. Education & Experience: $2,000-15,000/year\n   - Beginner beekeeping courses ($50-150/person)\n   - Hive tour experiences ($30-75/person)\n   - Consulting for new beekeepers ($75-150/hour)\n\nBusiness Scaling Plan:\n- Phase 1 (Year 1-2): 2-10 hives, learn skills, build local reputation\n- Phase 2 (Year 3-4): 10-50 hives, add value-added products, start pollination\n- Phase 3 (Year 5-7): 50-200 hives, commercial pollination, wholesale contracts\n- Phase 4 (Year 8+): 200+ hives, multiple apiaries, full-time bee business`,
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=OPLCdIa-_CQ",
          caption: "How I went from hobby beekeeper to self-employed beekeeper \u2014 building a bee business.",
          summary: "A beekeeper explains how he went from hobby beekeeping to self-employment. It covers the steps to build a beekeeping business.",
        },
        {
          type: "paragraph",
          text: `Marketing & Sales Strategy\nTarget Markets:\n- Farmers markets: Premium raw honey and value-added products\n- Health food stores: Propolis, pollen, royal jelly supplements\n- Restaurants: Specialty honey, honeycomb for cheese boards\n- Online sales: Nationwide shipping, subscription boxes\n- Local shops: Gift sets, candles, skincare\n- Farmers: Pollination services, nucleus colonies\n- Events: Craft fairs, holiday markets, food festivals\n\nBranding Keywords (Premium Pricing):\n- "Raw" and "unfiltered" — preserves enzymes and pollen\n- "Local" — within 100-mile radius, supports community\n- "Treatment-free" — no chemicals in hive management\n- "Single-origin" — specific floral source, terroir concept\n- "Certified organic" — if applicable, premium 20-50%\n- "Small-batch" — artisanal quality perception\n- "Pollinator-friendly" — environmental consciousness\n\nValue-Added Product Lines:\n- Infused Honey: Chili, lavender, citrus, vanilla, cinnamon ($15-30/jar)\n- Honey Gift Sets: Honey + candle + lip balm + pollen ($25-75/set)\n- Beeswax Crolls: Pillar, votive, tealight, rolled ($10-30 each)\n- Beeswax Food Wraps: Reusable, sustainable alternative to plastic ($15-25/pack)\n- Honey Skincare: Lip balm, soap, lotion, face cream ($5-40 each)\n- Propolis Tincture: Alcohol or glycerin base ($10-30/bottle)\n- Pollen Granules: Bulk or portioned ($15-30/bag)\n- Mead: Honey wine (requires brewing license, $15-40/bottle)\n\nPricing Strategy:\n- Direct sales (farm stand, market): Full retail price, highest margin\n- Online sales: Retail + shipping premium (customers pay for convenience)\n- Wholesale: 40-50% discount to retailers (volume compensates)\n- Bulk sales: 60-70% discount to packers/manufacturers\n- Seasonal premium: Winter prices 10-20% higher (lower supply)\n- Limited editions: Monofloral, single-hive, reserve batches ($30-50/jar)\n\nRegulatory Compliance:\n- Food safety certification (HACCP or equivalent for commercial)\n- Labeling: Weight, source, date, farm name, allergen warnings\n- Organic certification: $500-2,000/year (if claiming organic)\n- Cottage food laws: Check state/local (some exemptions for small producers)\n- Liability insurance: $500-2,000/year (essential for direct sales)\n- Sales tax: Collect and remit per state requirements`,
        },
        {
          type: "note",
          tone: "info",
          text: "The best bee product marketing happens at the farmers market where customers can taste honey, see the hive products, and hear your story. Invest in a visually appealing booth with honey tasting, product displays, and educational materials. Your personal story as a beekeeper is your strongest brand differentiator.",
        },
        {
          type: "code",
          text: `DIVERSIFIED BEE BUSINESS FINANCIALS
=====================================

Complete Revenue Model (50 hives):
┌────────────────────────┬───────────┬──────────┬─────────┐
│ Revenue Stream         │ Volume    │ Price    │ Revenue │
├────────────────────────┼───────────┼──────────┼─────────┤
│ Raw honey              │ 750 kg    │ $15/kg   │ $11,250 │
│ Infused honey          │ 100 kg    │ $25/kg   │ $2,500  │
│ Cut comb honey         │ 30 boxes  │ $20/box  │ $600    │
│ Creamed honey          │ 50 kg     │ $18/kg   │ $900    │
│ Propolis tincture      │ 200 btl   │ $25/btl  │ $5,000  │
│ Bee pollen             │ 50 kg     │ $50/kg   │ $2,500  │
│ Beeswax candles        │ 200 pcs   │ $15/ea   │ $3,000  │
│ Lip balm & skincare    │ 100 pcs   │ $12/ea   │ $1,200  │
│ Nuc sales              │ 10 nucs   │ $180/ea  │ $1,800  │
│ Pollination services   │ 50 hives  │ $120/hive│ $6,000  │
│ Beekeeping courses     │ 20 people │ $100/ea  │ $2,000  │
│ ───────────────────────│───────────│──────────│─────────│
│ GROSS REVENUE          │           │          │ $36,750 │
│ Operating costs        │           │          │$10,000- │
│                        │           │          │ 15,000  │
│ NET PROFIT             │           │          │$21,750- │
│                        │           │          │ 26,750  │
└────────────────────────┴───────────┴──────────┴─────────┘

Product Line Profit Margins:
  Raw honey:             60-70% margin
  Infused honey:         70-80% margin
  Beeswax candles:       65-75% margin
  Lip balm:              70-80% margin
  Propolis tincture:     75-85% margin
  Nuc sales:             50-60% margin
  Pollination:           40-60% margin
  Courses:               80-90% margin

Marketing Channel Performance:
  Farmers market:  Highest margin ($), medium volume
  Online store:    High margin ($$), growing volume
  Local retail:    Medium margin, steady volume
  Wholesale:       Lower margin, high volume
  Pollination:     High margin, seasonal
  Courses:         Highest margin, scalable`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oklahoma State - Honey Harvest Methods (business section)",
              url: "https://extension.okstate.edu/fact-sheets/beekeeping-honey-harvest-methods-costs-and-breakeven-calculations",
              note: "Revenue from honey, wax, splits and pollination combined.",
            },
            {
              label: "Honeybee Health Coalition - BMPs (management section)",
              url: "https://honeybeehealthcoalition.org/resources/hive-health-best-management-practices/",
              note: "Integrated approach to maximizing hive productivity and profit.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of operating costs does a diversified bee business typically spend on feed and supplies?",
              options: ["60-70%", "40-50%", "20-30%", "5-10%"],
              answerIndex: 2,
            },
            {
              question: "Why is 'raw and unfiltered' honey a premium selling point?",
              options: [
                "Unfiltered honey has more water",
                "Raw honey crystallizes faster",
                "It tastes stronger",
                "Raw honey preserves beneficial enzymes, pollen, and nutritional properties destroyed by heating",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the highest-margin revenue stream for a small beekeeping operation?",
              options: [
                "Beekeeping courses and experiences (80-90% margin)",
                "Beeswax candle sales",
                "Bulk honey sales",
                "Pollination services",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the recommended business scaling timeline for a new beekeeper?",
              options: [
                "Start with 100 hives immediately",
                "Start with 2-10 hives, expand to 50+ over 3-5 years as skills develop",
                "Wait 10 years before starting",
                "Buy a commercial operation from day one",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
