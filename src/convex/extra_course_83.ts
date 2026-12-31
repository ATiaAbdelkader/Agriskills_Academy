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

export const extraCourse83: ExtraCourse = {
  title: "Good Agricultural Practices & Food Safety",
  description: "Implement GAP standards and food safety systems on the farm — contamination prevention, water testing, worker hygiene, traceability, and audit readiness.",
  category: "Post-Harvest & Food Safety",
  priceCents: 0,
  durationMinutes: 30,
  instructor: "Dr. Camille Rousseau",
  instructorTitle: "Food Safety & Certification Auditor",
  order: 83,
  modules: [
    {
      title: "Why Food Safety Starts on the Farm",
      objectives: [
        "Remember — name the major foodborne pathogens associated with produce (Salmonella, E. coli, norovirus).",
        "Understand — explain the contamination routes from field to fork.",
        "Apply — identify the critical control points on a farm where contamination enters.",
        "Evaluate — judge why preventing contamination on the farm beats correcting it later.",
      ],
      content: [
        { type: "paragraph", text: "Most foodborne illness outbreaks traced to fresh produce begin at production, not in kitchens. The CDC estimates 48 million Americans get foodborne illness annually, with 128,000 hospitalizations and 3,000 deaths. E. coli O157:H7 on leafy greens, Salmonella on melons and tomatoes, Listeria monocytogenes in packing facilities — all trace back to farm-level failures. Food safety is a system of habits, not a one-time cleanup." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=AFzueM1Qzro",
          caption: "Writing a farm food safety plan for a harmonized GAP audit.",
          summary: "An Iowa State Extension video on writing a farm food safety plan for a harmonized GAP audit. It shows what a food safety plan must include.",
        },
        { type: "code", text: "Hazard Categories and Sources:\n\nBIOLOGICAL (highest risk for fresh produce):\n  Bacteria: E. coli O157:H7, Salmonella, Listeria,\n    Campylobacter, Shigella, Yersinia\n  Viruses: Norovirus, Hepatitis A, Rotavirus\n  Parasites: Cyclospora, Cryptosporidium, Toxoplasma\n  Source: animal feces, contaminated water, infected\n    workers, wildlife, soil, manure\n\nCHEMICAL:\n  Pesticide residues above tolerance limits\n  Heavy metals (lead, cadmium) from contaminated soil\n  Lubricants from equipment drips\n  Cleaning chemical residues\n  Mycotoxins (aflatoxin, fumonisin)\n  Veterinary drug residues (livestock operations)\n\nPHYSICAL:\n  Glass fragments (from broken bottles/windows)\n  Metal fragments (from equipment, packaging)\n  Plastic pieces (bags, ties, wrapping)\n  Stones, wood splinters, insects\n  Jewelry, buttons, hair\n\nTop 5 Produce Outbreak Sources:\n  1. Leafy greens (lettuce, spinach) - 22% of outbreaks\n  2. Fruits (berries, melons) - 18%\n  3. Root vegetables - 12%\n  4. Sprouts - 10%\n  5. Tomatoes/peppers - 8%" },
        { type: "paragraph", text: "The regulatory landscape: In the US, the Food Safety Modernization Act (FSMA) Produce Safety Rule (21 CFR Part 112) establishes mandatory standards for farms selling more than $25,000/year. Requirements include agricultural water standards, biological soil amendment rules, worker training, equipment sanitation, and animal intrusion prevention. Exemptions exist for small farms (under $25,000) and direct-to-consumer sales, but voluntary GAP certification provides market access regardless." },
        { type: "paragraph", text: "Beyond ethics and health, certification is market access. Supermarket chains and exporters increasingly require GLOBALG.A.P. or equivalent; buyers ask for audit certificates before contracts. USDA GAP/GVP certification costs $500-5,000 depending on farm size and scope. GLOBALG.A.P. costs $1,500-8,000. The investment pays back through premium buyer access and reduced liability exposure — documented food safety programs are both protection and a sales asset." },
        { type: "note", tone: "info", text: "Foodborne illness is a brand killer: one outbreak traced to your farm can end the operation no matter how long you've farmed. Every practice in this course is cheaper than the first recall — and the CDC's 48 million illnesses a year show the stakes." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell — Produce Safety Alliance Grower Training",
              url: "https://cals.cornell.edu/produce-safety-alliance/training/grower-training-course",
              note: "The standard GAP + FSMA Produce Safety Rule training for growers.",
            },
            {
              label: "USDA AMS — Produce Safety Alliance Partnership",
              url: "https://www.ams.usda.gov/content/produce-safety-alliance-publicprivate-partnership-produce-industry",
              note: "Why GAPs and co-management underpin on-farm food safety.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which hazard category causes most produce-related illness?", options: ["Biological", "Chemical", "Radiological", "Physical"], answerIndex: 0 },
          { question: "Why do commercial buyers demand GAP certification?", options: ["Tradition", "Audit certificates are required for market access and liability protection", "It lowers their taxes", "It improves flavor"], answerIndex: 1 },
          { question: "Under FSMA, what annual sales threshold triggers mandatory produce safety standards?", options: ["$1,000", "$10,000", "$25,000", "$100,000"], answerIndex: 2 },
          { question: "Which produce category causes the most foodborne illness outbreaks?", options: ["Citrus", "Tomatoes", "Leafy greens (lettuce, spinach)", "Root vegetables"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Water Quality and Irrigation Safety",
      objectives: [
        "Remember — list the water tests required for irrigation and wash water.",
        "Understand — how water source (well, pond, municipal) changes risk level.",
        "Apply — set up a testing schedule matched to water use and source.",
        "Create — a water management plan with corrective actions for test failures.",
      ],
      content: [
        { type: "paragraph", text: "Water is the most common contamination vector because it touches everything: irrigation, spraying, washing, ice, and handwashing. The FSMA Produce Safety Rule sets a maximum of 126 CFU/100 mL for generic E. coli in agricultural water used for produce that will be consumed raw. Test sources at least seasonally (more often for surface water) and track trends over time." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=yLZ-vE7t0jA",
          caption: "Agricultural water quality parameters for post-harvest water.",
          summary: "A video on agricultural water quality parameters for post-harvest water. It covers what to test and why water quality matters for food safety.",
        },
        { type: "code", text: "Water Testing Requirements by Use:\n\nUse Category          | Test Organism  | Frequency     | Standard\n----------------------|----------------|---------------|----------\nSpray/foliar contact  | Generic E. coli| Seasonal min  | <126 CFU/100mL\n                      |                | (monthly ideal)|\nDrip irrigation       | Generic E. coli| Annual min    | <1,000 CFU/100mL\n(post-harvest tracker)|               |               |\nFlood/surface irrig.  | Generic E. coli| Monthly       | <126 CFU/100mL\nPost-harvest wash     | Total coliform | Monthly       | Non-detect\n                      | Generic E. coli|               |\nHandwashing           | Total coliform | Annual        | Non-detect\nIce for cooling       | Generic E. coli| Annual        | <126 CFU/100mL\n\nSampling Tips:\n  - Collect in sterile bags or bottles provided by lab\n  - Take from mid-stream, not the faucet\n  - Fill from bottom of bottle to avoid air bubbles\n  - Keep cold (4C) during transport\n  - Deliver to lab within 6-24 hours\n  - Record GPS coordinates of each sampling point\n  - Test at least 3 consecutive events per year" },
        { type: "paragraph", text: "Risk hierarchy by source: Municipal/deep well water (lowest risk — consistent chlorination, protected aquifer), shallow wells (moderate — may intersect surface water infiltration), surface water (rivers, ponds, canals — highest risk due to wildlife, livestock upstream, and agricultural runoff). Time irrigation to reduce risk: applying water to soil-contact crops (drip, furrow) days rather than hours before harvest allows natural die-off of waterborne pathogens through UV exposure, desiccation, and soil microbial competition." },
        { type: "paragraph", text: "Water Treatment Options: Chlorination (target 1-2 ppm residual at point of use, costs $0.01-0.05/m3), UV treatment (99.9% pathogen kill at 40 mJ/cm2, costs $0.02-0.10/m3), ozone (most effective but expensive, $0.05-0.15/m3), sand filtration (removes particulates that shield pathogens). Post-treatment verification is essential — test chlorine residual with DPD strips, UV intensity with a radiometer. A sanitizer system nobody monitors provides false confidence, which is worse than no system because it removes vigilance." },
        { type: "note", tone: "warn", text: "Water touches everything — irrigation, washing, ice, hands. The FSMA generic E. coli threshold (126 CFU/100 mL) is a floor, not a target: test well water at least annually and surface water more often, especially after floods." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FDA — FSMA Final Rule on Pre-Harvest Agricultural Water",
              url: "https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-pre-harvest-agricultural-water",
              note: "The systems-based water assessment now required under the PSR.",
            },
            {
              label: "Virginia Tech FST-350 — Agricultural Production Water Testing",
              url: "https://pubs.ext.vt.edu/FST/FST-350/FST-350.html",
              note: "What to test, when, and the generic E. coli criteria.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which water source carries the highest contamination risk?", options: ["Rainwater collected off clean roofs", "Municipal supply", "Deep wells", "Surface water such as rivers and ponds"], answerIndex: 3 },
          { question: "What organism indicates fecal contamination in water tests?", options: ["Generic E. coli", "Iron bacteria", "Amoebas", "Algae"], answerIndex: 0 },
          { question: "What is the FSMA maximum for generic E. coli in spray irrigation water?", options: ["12 CFU/100mL", "126 CFU/100mL", "1,260 CFU/100mL", "No limit exists"], answerIndex: 1 },
          { question: "Why is UV water treatment effective?", options: ["It filters particles", "It heats the water", "UV at 40 mJ/cm2 kills 99.9% of waterborne pathogens", "It adds chlorine"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Worker Hygiene and Facility Sanitation",
      objectives: [
        "Understand — how worker hygiene practices protect both staff and produce.",
        "Apply — run hand-washing and sanitation protocols that workers actually follow.",
        "Create — a facility sanitation schedule covering surfaces, tools, and harvest bins.",
        "Evaluate — assess training effectiveness and retention of hygiene rules.",
      ],
      content: [
        { type: "paragraph", text: "People are the second major contamination source after water. Norovirus alone causes 19-21 million foodborne illnesses annually in the US, primarily spread by infected food handlers. Handwashing stations must exist where workers need them: field edges near harvest crews, packing areas, restrooms — with soap, running water, single-use towels, and a covered waste bin. Signs must be in workers' actual languages." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=rHVcGyLoN_g",
          caption: "Worker health, hygiene and sanitation training.",
          summary: "Module three of a training series on worker health, hygiene, and sanitation. It covers the hygiene and sanitation practices farms need.",
        },
        { type: "code", text: "Worker Hygiene Program Requirements:\n\nILLNESS POLICY (written, posted, enforced):\n  Exclude workers with:\n    - Vomiting or diarrhea\n    - Jaundice (yellow skin/eyes)\n    - Infected wounds on hands/arms\n    - Fever above 38C (100.4F) with GI symptoms\n  Doctor clearance required before return\n  Document all exclusions in writing\n\nHANDWASHING STATION REQUIREMENTS:\n  Location: within 50m of all harvest/pack work areas\n  Minimum 3 per field during harvest\n  Must include: potable water, soap, single-use towels,\n    covered waste receptacle, sign in worker language\n  Portable units: hand-pump or foot-pump operated\n  Sanitizer alone (no soap/water) is NOT acceptable\n\nWOUND MANAGEMENT:\n  Cover all wounds with waterproof blue bandage\n  Apply glove over bandage\n  Blue color makes bandages visible if they fall into product\n  Change bandages minimum every 4 hours or after break\n\nSANITATION SCHEDULE:\n  Surfaces:  Clean → Rinse → Detergent → Rinse → Sanitize\n  Frequency: After each use for food-contact surfaces\n             Daily for non-food-contact surfaces\n  Sanitizer: Quaternary ammonium (200 ppm) or\n             Sodium hypochlorite (100-200 ppm)\n  Verify with test strips (not smell or feel)\n  Contact time: minimum 1 minute for most sanitizers\n\nTraining: At hiring + annual refresher\n  Document with: sign-in sheets, topics covered,\n  trainer name, date, language(s) used" },
        { type: "paragraph", text: "Facility sanitation follows a strict sequence: remove all organic debris first (organic load neutralizes sanitizers — a dirty surface cannot be sanitized), rinse with clean water, apply food-grade detergent where needed, rinse again, then apply approved sanitizer at the correct concentration verified with test strips. Clean-then-sanitize is the only correct order. Sanitizing a dirty surface wastes product and provides dangerous false security." },
        { type: "paragraph", text: "Pest Management in Packing Areas: Flies, cockroaches, rodents, and birds carry pathogens physically on their bodies and in their feces. Install air curtains at pack house entrances, screen all windows and vents, seal gaps in doors and walls (1/4 inch or less), remove standing water, and keep waste areas 50+ meters from packing. Use bait stations (not sprays) inside food areas — chemical residues on produce are a greater hazard than the pests. Document pest sightings and control actions." },
        { type: "note", tone: "info", text: "People are the second-biggest contamination vector: norovirus alone sickens 19–21 million Americans a year, mostly via infected handlers. Handwashing stations at field edge, packing area, and toilets — with soap, water, and signs — are the cheapest food safety investment you can make." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UC Davis — Worker Health and Hygiene Training",
              url: "https://ucsmallfarmfoodsafety.ucdavis.edu/worker-health-hygiene-training/worker-health-and-hygiene-training",
              note: "Posters, logs and training records for worker hygiene programs.",
            },
            {
              label: "UMass — Worker Health, Hygiene & Training",
              url: "https://www.umass.edu/agriculture-food-environment/resources/food-safety/for-farmers/general-food-safety-information/worker-health-hygiene-training",
              note: "Toilet and handwashing station requirements under FSMA and OSHA.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the correct sanitation order?", options: ["Rinse, sanitize, scrub later", "Just spray sanitizer", "Sanitize first, always", "Remove debris, rinse, detergent, rinse, sanitize"], answerIndex: 3 },
          { question: "How should worker training be documented?", options: ["Signed attendance records with topics, trainer, date, and language refreshed annually", "Only new hires need training", "Posters alone suffice", "Verbally is fine"], answerIndex: 0 },
          { question: "What color are food-safe wound bandages required to be?", options: ["Clear", "Blue (for visibility in food)", "Any color is acceptable", "White"], answerIndex: 1 },
          { question: "Why must organic debris be removed before sanitizing?", options: ["Regulations only require visual cleanliness", "It looks better", "Organic load neutralizes sanitizers, making them ineffective", "It smells bad"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Traceability and Record Keeping",
      objectives: [
        "Remember — define traceability terms: lot, batch, one-up, one-back.",
        "Understand — why rapid traceability limits outbreak scope and liability.",
        "Apply — build a traceability system from field label to customer delivery.",
        "Analyze — run a mock recall to find gaps in your records.",
      ],
      content: [
        { type: "paragraph", text: "Traceability means answering two questions fast: where did this lot come from, and where did it go? One-step-back, one-step-forward is the minimum standard. Lot codes linking harvest date, field, crew, and time turn a vague crisis into a precise recall — the difference between pulling 200 crates and destroying a whole season's inventory. In a foodborne illness investigation, every hour of recall delay increases liability and health damage." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=B87oIcW1ZUs",
          caption: "Traceability in the food supply chain.",
          summary: "A video on traceability in the food supply chain. It shows how food is tracked from farm to market.",
        },
        { type: "code", text: "Lot Code System Design:\n\nFormat Example: F12-H0328-A\n  F12  = Field 12\n  H    = Harvest date (month coded: A=Jan, H=Aug)\n  0328 = Day 03, hour 28 (8am = shift 1, 1pm = shift 2)\n  A    = Crew A\n\n  This code tells you: which field, when harvested,\n  which shift, which crew — in one stamp.\n\n  Put the lot code on: harvest containers, packing\n  bins, box labels, invoice, bill of lading.\n\nTRACEABILITY CHAIN:\n  Field/Harvest Log → Packing Log → Box Label →\n  Invoice/BOL → Customer Receiving Record\n\n  One Step BACK: Know your supplier\n    (seed, input, water, packaging provider)\n  One Step FORWARD: Know your buyer\n    (distributor, retailer, processor)\n\nRECORDS AUDITORS CHECK FIRST:\n  [ ] Planting/harvest logs (date, field, variety, qty)\n  [ ] Spray records (product, rate, date, PHI, operator)\n  [ ] Water test results (lab reports, GPS, dates)\n  [ ] Worker training logs (signatures, dates, topics)\n  [ ] Sanitation logs (who, when, what sanitizer)\n  [ ] Corrective action records (what, when, fixed how)\n  [ ] Cold chain temperature logs (continuous)\n  [ ] Pest monitoring records (sighting + action)\n\nMock Recall Protocol:\n  1. Pick random lot code from any month\n  2. Start timer\n  3. Trace backward: where did it grow? when? inputs?\n  4. Trace forward: who received it? how much?\n  5. Stop timer\n  6. Target: <4 hours for complete trace\n  7. Document results and fix gaps" },
        { type: "paragraph", text: "Minimum records that auditors check: planting and harvest logs with dates, field/zone identification, varieties, and quantities. Spray application records including product name and EPA registration number, rate, application date, pre-harvest interval (PHI), re-entry interval (REI), and operator name. Water test results from accredited laboratories. Training records with worker signatures, dates, topics covered, and trainer identification. Corrective actions from previous inspections showing problems identified, fixes implemented, and verification of effectiveness." },
        { type: "paragraph", text: "Modern traceability tools: Barcode/QR code systems ($50-500 for basic label printers) enable scan-to-trace in seconds. Mobile apps (FieldLOG, Croptracker, AgriWebb) replace paper logs with timestamped digital records synced to cloud. RFID tags on harvest containers automate tracking through packing and shipping. Blockchain-based systems (IBM Food Trust, TE-FOOD) provide immutable records for premium supply chains. Even a spreadsheet with consistent lot codes is infinitely better than no system." },
        { type: "note", tone: "info", text: "Traceability is an insurance policy you hope never to cash: one-step-back, one-step-forward with lot codes linking harvest date, field, and crew turns a recall from a guessing game into a 24-hour answer. FSMA 204 now requires it for high-risk foods." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FDA — FSMA Final Rule on Additional Traceability Records",
              url: "https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods",
              note: "The Food Traceability Rule (FSMA 204) and the Food Traceability List.",
            },
            {
              label: "Trustwell — What You Need to Know About FSMA 204",
              url: "https://www.trustwell.com/resources/fsma-204-the-food-traceability-final-rule/",
              note: "24-month records and 24-hour FDA response requirements.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does 'one step back, one step forward' mean?", options: ["Record only sales", "Track only your own fields", "A dance move", "Know your immediate supplier and immediate customer for each lot"], answerIndex: 3 },
          { question: "How often should you run a mock recall?", options: ["Once or twice per year", "Every week", "Only after outbreaks", "Never"], answerIndex: 0 },
          { question: "What is the target time for completing a mock recall trace?", options: ["Under 1 hour", "Under 4 hours", "Under 24 hours", "There is no target"], answerIndex: 1 },
          { question: "What information must a spray application record include?", options: ["Nothing - it is confidential", "Just the product name", "Product name, EPA number, rate, date, PHI, REI, and operator name", "Only the date"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Animal Intrusion Prevention and Environmental Controls",
      objectives: [
        "Understand — how animal and wildlife intrusion spreads pathogens to crops.",
        "Apply — use exclusion measures (fencing, netting, repellents) proportional to risk.",
        "Analyze — assess field adjacency and wildlife pressure on contamination risk.",
        "Evaluate — judge the right buffer strategy for each production area.",
      ],
      content: [
        { type: "paragraph", text: "Wildlife and domestic animals are the primary source of pathogen introduction to produce fields. Deer, feral pigs, birds, rodents, and stray dogs/cats deposit feces that can contain E. coli, Salmonella, and other pathogens. FSMA requires farms to take measures to assess and minimize the risk of animal intrusion into growing areas and identify areas where animals are likely to have been." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9VpOrZxv-OM",
          caption: "Risks to fresh produce safety from animal intrusions.",
          summary: "A video on the risks animal intrusions pose to fresh produce safety. It shows how to prevent animals from reaching crops and water.",
        },
        { type: "code", text: "Pre-Harvest Animal Intrusion Assessment:\n\nBEFORE EACH HARVEST, inspect fields for:\n  [ ] Visible animal feces (identify species if possible)\n  [ ] Animal tracks through growing/harvest areas\n  [ ] Damaged crops indicating animal feeding\n  [ ] Nesting or burrowing activity\n  [ ] Standing water attracting animals\n  [ ] Dead animals or evidence of predation\n  [ ] Feral pig rooting damage\n\nACTIONS IF ANIMAL INTRUSION FOUND:\n  1. Do NOT harvest the affected area\n  2. Mark affected zone on field map\n  3. Increase buffer: minimum 1 meter around any\n     visible fecal matter, expand to 3 meters if large\n  4. Document: date, GPS, species, extent\n  5. Notify QA/supervisor immediately\n  6. Increase monitoring frequency in affected area\n\nEXCLUSION STRATEGIES (layered approach):\n  Fencing: 8-foot deer fence ($2-5/m installed)\n           Electric fencing for pigs ($0.50-1.50/m)\n           Buried wire (30cm) for burrowing animals\n  Habitat management: Remove brush within 100m\n    of fields (denies cover for wildlife)\n  Water management: Eliminate standing water near\n    production areas (reduces rodent habitat)\n  Scare devices: Rotate types weekly (they habituate)\n    Propane cannons, reflective tape, motion-activated\n    lights, trained dogs\n  Predation: Encourage natural predators (owl boxes,\n    raptor perches for rodent control)" },
        { type: "paragraph", text: "Buffer Zones and Wildlife Corridors: Maintain a documented buffer between growing areas and known wildlife corridors (streams, wooded edges, wildlife trails). FSMA requires identifying these areas and taking measures to assess risk. A 30-meter buffer from wooded edges is a reasonable minimum for fresh produce. If animals are likely to have accessed a field, that area must be excluded from harvest for fresh produce or redirected to processing (cooking kills most pathogens)." },
        { type: "paragraph", text: "Livestock Adjacency: If livestock operations are adjacent to produce fields, additional precautions include: minimum 30-meter (100-foot) setback for leafy greens, runoff diversion away from produce fields, no manure application within 9 months of harvest of crops consumed raw (FSMA), and additional water testing upstream of the produce operation. These requirements are non-negotiable under FSMA and are among the most common audit findings." },
        { type: "note", tone: "warn", text: "You can't fence out every deer — and FSMA doesn't require you to. What it requires is monitoring: know where animals enter, assess the risk to crops, and intervene where the risk is real. Harvest-time contamination is far more dangerous than early-season browsing." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell GAPs — Wildlife & Animal Management Decision Tree",
              url: "https://cals.cornell.edu/national-good-agricultural-practices-program/resources/educational-materials/decision-trees/wildlife-animal-management",
              note: "Fencing, deterrents and risk assessment for animal intrusion.",
            },
            {
              label: "Virginia Tech FST-272 — Wildlife & Domesticated Animals under the PSR",
              url: "https://pubs.ext.vt.edu/FST/FST-272/FST-272.html",
              note: "Monitoring requirements without habitat destruction.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What must be done if animal feces are found in a produce field before harvest?", options: ["Apply sanitizer to the feces and harvest anyway", "Nothing if it is small", "Harvest around it", "Exclude the affected area from harvest, mark the zone, and document"], answerIndex: 3 },
          { question: "What is the minimum recommended buffer from wooded edges for fresh produce?", options: ["100 meters", "30 meters", "5 meters", "1 meter"], answerIndex: 1 },
          { question: "How long before harvest of raw-consumed crops must manure application cease under FSMA?", options: ["9 months (for crops in contact with soil)", "There is no restriction", "30 days", "90 days"], answerIndex: 0 },
          { question: "Why should scare devices be rotated weekly?", options: ["They break easily", "Animals habituate to the same deterrent, reducing effectiveness", "It looks more professional", "To save battery"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Audit Readiness and Continuous Improvement",
      objectives: [
        "Understand — how a GAP audit is conducted and what auditors verify.",
        "Apply — assemble the documents and records an auditor will request.",
        "Evaluate — use audit findings to prioritize corrective actions.",
        "Create — a continuous improvement plan that keeps the farm audit-ready year-round.",
      ],
      content: [
        { type: "paragraph", text: "Audits reward boring consistency: same procedures, done daily, written down. An auditor evaluates whether your food safety program operates every day, not just on audit day. The gap between your worst day and your best day must be small enough that the auditor sees the same system either way." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pPJ6DpwvoVA",
          caption: "GAP certification — the audit process.",
          summary: "A video on the GAP certification audit process. It covers the steps from preparing for an audit to the audit itself.",
        },
        { type: "code", text: "Audit Preparation Timeline:\n\n3 MONTHS BEFORE:\n  [ ] Select target standard (GLOBALG.A.P., USDA GAP,\n      SQF, BRC, or local equivalent)\n  [ ] Conduct internal gap analysis\n      (compare current practices vs standard)\n  [ ] Identify top 10 gaps\n  [ ] Create corrective action plan with deadlines\n  [ ] Assign responsible person for each gap\n\n2 MONTHS BEFORE:\n  [ ] Fix physical infrastructure gaps\n      (toilets, handwashing stations, lighting,\n       signage, pest control)\n  [ ] Complete all required training\n  [ ] Update all documentation and SOPs\n  [ ] Verify water testing is current\n\n1 MONTH BEFORE:\n  [ ] Assemble complete document file\n  [ ] Conduct mock audit with internal team\n  [ ] Fix any remaining gaps identified\n  [ ] Brief all workers on audit day protocol\n\n1 WEEK BEFORE:\n  [ ] Ensure all records are signed and current\n  [ ] Clean and organize all facilities\n  [ ] Verify all labels and signage are posted\n  [ ] Confirm auditor logistics\n\nAUDIT DAY:\n  [ ] Have food safety team leader escort auditor\n  [ ] Keep workers working normally (do not stage)\n  [ ] Answer questions honestly - do not bluff\n  [ ] Record all findings immediately\n  [ ] Note corrective action deadlines\n\nCOMMON AUDIT FAILURES:\n  - Missing signatures on records (30% of findings)\n  - Expired water test results (20%)\n  - Unlabeled chemical containers (15%)\n  - Broken/missing toilet facilities (10%)\n  - No corrective action follow-up (10%)\n  - Inadequate worker training documentation (15%)" },
        { type: "paragraph", text: "Assign one person clear ownership of food safety documentation. Shared responsibility reliably becomes no responsibility. The food safety coordinator should have authority to stop harvest, exclude workers, and halt shipments when safety is in question — this authority must be understood by management and workers alike. A food safety coordinator who cannot stop production is a decoration, not a safeguard." },
        { type: "paragraph", text: "Continuous Improvement Cycle: Every incident, near-miss, customer complaint, and audit finding feeds corrective actions that update procedures. The Plan-Do-Check-Act cycle: (1) Plan: identify risk and design control. (2) Do: implement the control. (3) Check: verify it works (monitor, test, audit). (4) Act: adjust and improve. Document each cycle — auditors love seeing that your system learns and evolves. Food safety culture shows when workers report problems without fear — audits measure paper, but culture prevents outbreaks. Build the culture and the certificate follows." },
        { type: "note", tone: "info", text: "Auditors grade your worst day, not your best: same procedures, done daily, written down. The farm that treats the checklist as its operating system passes audits without cramming — and runs a safer business in between." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA AMS — Harmonized GAP",
              url: "https://www.ams.usda.gov/services/auditing/gap-ghp/harmonized",
              note: "The combined harmonized standard used for USDA GAP audits.",
            },
            {
              label: "Virginia Tech — GAP Certification & Recertification",
              url: "https://ps.spes.vt.edu/producers/gapcert/",
              note: "From food safety plan to audit-ready documentation.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the most common cause of failed audits?", options: ["Bad luck", "Exotic pathogens", "Mundane documentation gaps like missing signatures and expired tests", "New regulations"], answerIndex: 2 },
          { question: "What signals genuine food safety culture?", options: ["Expensive equipment", "Long manuals nobody reads", "Framed certificates on the wall", "Workers reporting problems without fear of blame"], answerIndex: 3 },
          { question: "Why must one person own food safety documentation rather than sharing responsibility?", options: ["Shared responsibility reliably becomes no responsibility", "It reduces training costs", "Auditors prefer one name", "It is a legal requirement"], answerIndex: 0 },
          { question: "What is the correct order of the continuous improvement cycle?", options: ["Act-Check-Do-Plan", "Plan-Do-Check-Act", "Do-Plan-Act-Check", "Check-Act-Plan-Do"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
