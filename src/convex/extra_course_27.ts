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
 * Course 27: Seed Science & Nursery Technology
 * Based on OpenFarm crop data (340 crops, CC0) and Plant Variety Database
 */

export const extraCourse27: ExtraCourse = {
  title: "Seed Science & Nursery Technology",
  description:
    "Master seed biology, germination optimization, nursery establishment, and transplanting techniques. Based on OpenFarm crop data covering 340 crop varieties.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 32,
  order: 27,
  instructor: "Jules Carver",
  instructorTitle: "Technical Documentation Lead",
  modules: [
    {
      title: "Seed Biology & Germination Science",
      objectives: [
        "Remember — describe the parts of a seed and the stages of germination.",
        "Understand — explain the conditions that trigger or block germination.",
        "Apply — set temperature, moisture, and light for a species’ germination.",
        "Analyze — troubleshoot poor germination from seed or environment causes.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A seed contains three main parts: (1) Embryo — the baby plant with radicle (root), hypocotyl (stem), and cotyledons (seed leaves); (2) Endosperm — stored food for the embryo; (3) Seed coat — protective outer covering that controls water absorption and gas exchange. The embryo sits in a state of suspended animation, with metabolic activity reduced to nearly zero — respiration rates drop to 0.1-0.5% of active growth levels. This dormancy can persist for years, decades, or in extreme cases like lotus seeds, over a thousand years.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=taaiH3XdSxw",
          caption: "Seeds and germination explained.",
          summary: "An explainer on seeds and germination. It shows the parts of a seed and the conditions it needs to sprout.",
        },
        {
          type: "paragraph",
          text: "Germination is a precisely choreographed sequence of events. Phase 1 (imbibition): water enters through the micropyle and seed coat within minutes, swelling the seed 50-200% in volume. Phase 2 (activation): enzymes activate — amylase breaks starch into glucose, protease breaks protein into amino acids, lipase breaks oils into fatty acids. Phase 3 (radicle emergence): the embryonic root breaks through the seed coat, typically within 24-72 hours of imbibition for most vegetable crops. The entire process requires four conditions: water, oxygen, temperature, and sometimes light.",
        },
        {
          type: "note",
          tone: "info",
          text: "Seeds contain their own emergency fuel: a single wheat grain holds enough starch to power root emergence for 3-5 days before the seedling must photosynthesize. This is why you can germinate seeds on a paper towel with zero soil.",
        },
        {
          type: "paragraph",
          text: "Temperature is the master regulator of germination speed. Cool-season crops (lettuce, spinach, peas) germinate optimally at 45-65°F (7-18°C), while warm-season crops (tomato, pepper, squash) need 65-85°F (18-29°C). Every 10°F increase roughly doubles the germination rate within the viable range — but exceeding the upper limit triggers thermodormancy, a protective mechanism where seeds refuse to germinate even when water and oxygen are available. This is why summer-planted lettuce often fails unless pre-chilled.",
        },
        {
          type: "code",
          text: "Germination Speed vs Temperature (Tomato):\n40°F (4°C) → No germination\n50°F (10°C) → 10% in 14 days\n60°F (15°C) → 50% in 7 days\n70°F (21°C) → 80% in 4 days\n80°F (27°C) → 90% in 3 days  ← optimal\n90°F (32°C) → Thermodormancy triggered\n95°F (35°C) → Viability drops below 50%",
        },
        {
          type: "list",
          items: [
            "Physical dormancy — hard seed coat prevents water absorption (common in legumes, morning glory).",
            "Chemical dormancy — inhibitors in seed coat prevent germination (wild tomato, some peppers).",
            "Cold stratification mimics winter to break physiological dormancy (lavender, echinacea need 4-6 weeks).",
            "Light-sensitive seeds contain phytochrome that triggers germination (lettuce: 0.1% red light sufficient).",
            "Seed longevity varies from months (onion: 1-2 years) to centuries (lotus: 1,000+ years viable).",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Seed Laboratory - Viability Seed Testing",
            url: "https://seedlab.oregonstate.edu/viability-seed-testing",
            note: "AOSA germination testing on 400 seeds - how labs measure the viability you rely on at planting.",
          },
          {
            label: "ISTA - International Rules for Seed Testing",
            url: "https://www.seedtest.org/en/publications/international-rules-seed-testing.html",
            note: "The global standard methods behind germination, purity and vigour testing.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Seed Biology",
          passPercent: 60,
          questions: [
            {
              question: "What happens during Phase 2 (activation) of germination?",
              options: [
                "The radicle breaks through the seed coat",
                "Photosynthesis begins immediately",
                "Water enters through the micropyle",
                "Enzymes break down stored starch, protein, and oils into usable forms",
              ],
              answerIndex: 3,
            },
            {
              question: "Why does summer-planted lettuce often fail to germinate?",
              options: [
                "Thermodormancy is triggered when temperatures exceed 80°F",
                "Insects eat the seeds",
                "UV light destroys seed enzymes",
                "Seeds are sterile in summer",
              ],
              answerIndex: 0,
            },
            {
              question: "A single wheat grain's starch reserves can power root emergence for approximately:",
              options: [
                "Hours only",
                "3-5 days before photosynthesis is needed",
                "2-3 weeks",
                "One full growing season",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary role of phytochrome in seed germination?",
              options: [
                "It stores food for the embryo",
                "It protects the seed from disease",
                "It detects light signals and triggers germination in light-sensitive species",
                "It hardens the seed coat",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Seed Treatment & Preparation",
      objectives: [
        "Remember — list common seed treatments and their purposes.",
        "Understand — explain the difference between treating, priming, and coating seed.",
        "Apply — prepare and treat seed for sowing at the correct rates.",
        "Evaluate — judge when a treatment is necessary rather than optional.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Scarification breaks physical dormancy through four mechanisms: (1) Mechanical — nick the seed coat with a file or rub with sandpaper until the white interior is visible (works for sweet pea, nasturtium, lupin); (2) Hot water — soak seeds in 170-212°F (77-100°C) water, let cool naturally for 12-24 hours (alder, acacia, honey locust); (3) Acid — concentrated sulfuric acid for 15-60 minutes, used commercially for large batches; (4) Natural — freeze-thaw cycles in soil, or passage through animal digestive tracts that dissolve the coat with gastric acids.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Dl9taMu-VG4",
          caption: "Seed germination — scarification, stratification, and soaking.",
          summary: "A guide to seed treatments that help germination. It explains scarification, stratification, and soaking and when to use each.",
        },
        {
          type: "paragraph",
          text: "Cold stratification mimics winter to break physiological dormancy. Mix seeds with damp (not wet) sand or vermiculite at a 3:1 ratio, seal in a plastic bag, and refrigerate at 35-40°F (2-4°C) for 1-16 weeks depending on species. Apple seeds need 60-90 days, lavender needs 21-30 days, milkweed needs 30 days. Check monthly for mold — if spotted, wash seeds, replace medium, and add a pinch of fungicide. The stratification clock resets if seeds warm above 50°F for extended periods.",
        },
        {
          type: "paragraph",
          text: "Seed priming is a commercial technique that partially hydrates seeds to the point of metabolic activation but stops before radicle emergence. Osmopriming uses polyethylene glycol (PEG) solutions to control water potential. Primed seeds germinate 2-5 days faster with 15-25% higher uniformity. The technique is standard for lettuce, tomato, and pepper in commercial production. Hydropriming (simple water soak-dry cycle) achieves similar results at lower cost for farm-scale use.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never use sulfuric acid scarification without proper PPE (splash goggles, acid-resistant gloves, apron) and ventilation. Acid-soaked seeds must be thoroughly washed in running water for 5 minutes before planting. Store acid in a glass container away from metals.",
        },
        {
          type: "code",
          text: "Scarification Method Selection Guide:\n\nMethod          Time        Best For                    Cost\n─────────────────────────────────────────────────────────\nMechanical      Minutes     Small batches, legumes      Free\nHot water       12-24 hrs   Medium seeds, fruit trees   Free\nAcid (H2SO4)    15-60 min   Commercial scale, hard-coat $0.02/seed\nNatural          Months      Field-sown seeds            Free\n\nCold Stratification Schedule:\nSpecies        Temp    Duration   Notes\n──────────────────────────────────────────\nLavender       35°F    21-30 d    Check for mold weekly\nApple          35°F    60-90 d    Needs full cold period\nMilkweed       38°F    30 d       Surface sow after\nEchinacea      35°F    30-45 d    Mix with damp sand",
        },
        {
          type: "list",
          items: [
            "Scarification breaks hard seed coats — essential for legumes, nasturtium, and lupin.",
            "Cold stratification requires 35-40°F for 1-16 weeks depending on species.",
            "Primed seeds germinate 2-5 days faster with 15-25% greater uniformity.",
            "Inoculate legume seeds with Rhizobium bacteria for nitrogen fixation (nodules fix 50-300 kg N/ha).",
            "Hot water treatment at 122°F for 25 minutes also kills many seed-borne pathogens.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Nebraska CropWatch - Safe Handling of Treated Seed",
            url: "https://cropwatch.unl.edu/2020/safe-handling-treated-seed/",
            note: "PPE, dust control and spill response when planting treated seed - protect yourself and pollinators.",
          },
          {
            label: "UMN Minnesota Crop News - Safe Handling of Treated Seed",
            url: "https://blog-crop-news.extension.umn.edu/2019/04/safe-handling-of-treated-seed.html",
            note: "Practical rules for handling insecticide- and fungicide-treated seed at planting time.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Seed Treatment",
          passPercent: 60,
          questions: [
            {
              question: "What is the stratification clock's critical vulnerability?",
              options: [
                "Seeds must be kept in complete darkness",
                "Extended warming above 50°F resets the cold accumulation",
                "Seeds cannot be checked during the process",
                "The temperature must fluctuate daily",
              ],
              answerIndex: 1,
            },
            {
              question: "How much faster do primed seeds germinate compared to untreated?",
              options: [
                "1-2 weeks faster",
                "No measurable difference",
                "12-24 hours faster",
                "2-5 days faster with 15-25% greater uniformity",
              ],
              answerIndex: 3,
            },
            {
              question: "What ratio of sand to seeds is recommended for cold stratification?",
              options: [
                "3:1 sand (or vermiculite) to seeds",
                "10:1 sand to seeds",
                "Pure sand with no seeds mixed in",
                "1:1 sand to seeds",
              ],
              answerIndex: 0,
            },
            {
              question: "At what temperature does hot water scarification typically begin?",
              options: [
                "100°F — just above body temperature",
                "122°F — pasteurization range",
                "170-212°F — near or at boiling",
                "250°F — commercial oven range",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Nursery Design & Management",
      objectives: [
        "Remember — list the components of a functional nursery.",
        "Understand — explain how the propagation environment drives success.",
        "Apply — lay out nursery zones for germination, growth, and hardening to match a crop plan.",
        "Create — plan nursery capacity to match a planting schedule.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A well-designed nursery follows the plant production flow: propagation area → growing area → hardening area → dispatch. Each zone has distinct environmental needs. The propagation zone needs high humidity (85-95%), bottom heat (70-75°F), and diffused light. The growing zone needs full light, moderate humidity (60-70%), and air movement. The hardening zone is outdoors with partial shade. Keeping these zones separate prevents cross-contamination and optimizes conditions at each stage.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=41Inu1NLKRQ",
          caption: "First steps to start a plant nursery \u2014 setup and planning.",
          summary: "A video on the first steps to start a plant nursery. It covers the setup and planning needed before you begin growing plants for sale.",
        },
        {
          type: "paragraph",
          text: "Growing media replace garden soil in containers because soil compacts in pots, starving roots of oxygen. A good seed-starting mix has three properties: moisture retention (peat or coir), aeration (perlite), and structure (vermiculite). The standard recipe is 60% peat or coir, 30% perlite, 10% vermiculite. Coco coir is more sustainable than peat (renewable harvest every 6 months vs peat bogs taking thousands of years to form) and has a naturally higher pH (6.0-6.8) compared to peat (3.5-4.5), reducing lime supplementation needs.",
        },
        {
          type: "paragraph",
          text: "Irrigation design determines disease pressure more than any other factor. Overhead watering keeps foliage wet for 6-12 hours — ideal for fungal spore germination. Bottom watering (ebb-and-flow benches or flood floors) keeps foliage dry and reduces leaf disease by 40-60%. Drip irrigation sits between the two. Water quality matters: alkaline water (pH >7.5) locks out iron and manganese; water with >200 ppm sodium damages sensitive seedlings; chlorine levels above 4 ppm can harm root tips.",
        },
        {
          type: "note",
          tone: "info",
          text: "A single 72-cell plug tray holds 72 plants in 1.5 square feet — that is 48 plants per square foot. A 10×20-foot greenhouse bay can hold 4,800 seedlings at the propagation stage, making small-scale nursery production surprisingly space-efficient.",
        },
        {
          type: "code",
          text: "Nursery Environment Targets by Stage:\n\nStage          Humidity   Temp (°F)   Light      Duration\n──────────────────────────────────────────────────────────\nPropagation    85-95%     70-75       Diffused   7-21 days\nEarly growth   70-80%     65-75       Full       2-4 weeks\nLate growth    60-70%     60-70       Full       1-3 weeks\nHardening      Ambient    Outdoor     Full       7-14 days\n\nIrrigation Water Quality Limits:\nParameter       Safe Range    Risk Above\n───────────────────────────────────────\npH              5.5-6.5       >7.5: iron lockout\nChlorine        <4 ppm        >4 ppm: root burn\nSodium          <50 ppm       >200 ppm: leaf burn\nEC (salts)      <0.5 mS/cm    >1.0: osmotic stress",
        },
        {
          type: "list",
          items: [
            "Bottom watering reduces leaf disease by 40-60% compared to overhead systems.",
            "Standard seed-starting mix: 60% peat/coir + 30% perlite + 10% vermiculite.",
            "Coco coir pH (6.0-6.8) requires less lime than peat (3.5-4.5).",
            "Fans strengthen stems mechanically and prevent damping-off fungal disease.",
            "A 10×20 ft greenhouse bay holds ~4,800 seedlings at propagation stage.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UF/IFAS EP034 - Layout and Design Considerations for a Wholesale Container Nursery",
            url: "https://ask.ifas.ufl.edu/publication/EP034",
            note: "Production-area layout, roads and irrigation zones - design the nursery before you build it.",
          },
          {
            label: "Virginia Tech - Nursery Production Options",
            url: "https://vtechworks.lib.vt.edu/bitstreams/5e8ca1e3-2713-4268-b4ea-2adc80c6b0de/download",
            note: "Field vs container production areas: beds, irrigation and drainage planning.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Nursery Design",
          passPercent: 60,
          questions: [
            {
              question: "Why does overhead irrigation increase disease risk more than bottom watering?",
              options: [
                "Overhead uses more water",
                "Wet foliage for 6-12 hours provides ideal conditions for fungal spore germination",
                "Overhead washes away beneficial bacteria",
                "Bottom watering is more expensive to install",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary reason garden soil is avoided in container growing?",
              options: [
                "It attracts insects",
                "It contains too many nutrients",
                "It compacts in pots, starving roots of oxygen",
                "It is too expensive",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is coco coir considered more sustainable than peat moss?",
              options: [
                "It holds more water",
                "It is lighter in weight",
                "It costs less to ship",
                "It can be harvested every 6 months, while peat bogs take thousands of years to form",
              ],
              answerIndex: 3,
            },
            {
              question: "At what chlorine level in irrigation water do root tips begin to suffer damage?",
              options: [
                "0.5 ppm",
                "4 ppm",
                "20 ppm",
                "100 ppm",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Propagation Techniques",
      objectives: [
        "Remember — compare seed, cuttings, grafting, and tissue culture.",
        "Understand — explain how each technique preserves or changes genetics.",
        "Apply — propagate a crop by the method that fits its biology and scale.",
        "Evaluate — choose between propagation routes by cost, speed, and uniformity.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Vegetative propagation creates genetic clones of parent plants through five primary methods: (1) Stem cuttings — the most versatile, used for tomatoes, herbs, shrubs, and fruit trees; (2) Leaf cuttings — works for succulents (each leaf produces a full plant), begonias, and African violets; (3) Root cuttings — for comfrey, blackberry, and fruit tree rootstock; (4) Division — splitting perennial clumps (hostas, daylilies, ornamental grasses) into sections each with roots and shoots; (5) Layering — pinning a stem to soil while still attached to the parent plant, which roots in 6-12 weeks.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_taBmwyRSyc",
          caption: "How to propagate any plant — multiply your plants for free.",
          summary: "A demonstration of how to propagate many kinds of plants. It shows simple methods to multiply your plants for free.",
        },
        {
          type: "paragraph",
          text: "Stem cutting success depends on seven factors: (1) Parent plant health — take cuttings from vigorous, disease-free stems; (2) Cutting size — 4-6 inches with 2-3 nodes; (3) Leaf area — reduce large leaves by half to cut transpiration; (4) Cutting angle — 45° below a node increases surface area for rooting; (5) Rooting hormone — IBA (indolebutyric acid) at 1,000-3,000 ppm for softwood, 8,000-10,000 ppm for hardwood; (6) Medium — perlite, vermiculite, or 50/50 perlite-peat; (7) Environment — 85-95% humidity, 70-75°F bottom heat, indirect light.",
        },
        {
          type: "paragraph",
          text: "Grafting joins two plants into one functional organism. The scion (desired variety) provides the fruit or flowers; the rootstock provides disease resistance, drought tolerance, or size control. Success requires cambium-to-cambium contact — the thin green layer between bark and wood where cell division occurs. Whip-and-tongue grafting works for dormant young stock under 1 cm diameter. Cleft grafting is used for top-working mature trees. Bud grafting (T-bud) is the commercial standard for fruit tree nurseries, allowing hundreds of trees from one parent's bud wood.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Tissue culture (micropropagation) produces thousands of identical plants from tiny tissue samples in sterile labs. It is the commercial standard for banana, strawberry, potato, and ornamental production. While powerful, it requires lab equipment ($5,000-$50,000 setup) and strict aseptic technique — contamination rates above 5% destroy entire batches.",
        },
        {
          type: "code",
          text: "Rooting Hormone Rates by Cutting Type:\n\nCutting Type    IBA (ppm)   Success Rate   Rooting Time\n─────────────────────────────────────────────────────────\nSoftwood        1,000-3,000   70-90%        2-4 weeks\nSemi-hardwood   3,000-5,000   60-80%        3-6 weeks\nHardwood        8,000-10,000  50-70%        6-12 weeks\n\nGrafting Methods by Use Case:\nMethod          Scion Size    Best For              Success Rate\n────────────────────────────────────────────────────────────────\nWhip & tongue   <1 cm dia     Young fruit trees      85-95%\nCleft            Any          Top-working mature     70-85%\nT-bud            Bud only     Commercial nurseries   90-95%\nChip bud         Bud + wood   Stone fruits           85-90%",
        },
        {
          type: "list",
          items: [
            "Stem cuttings are the most common propagation method — 4-6 inches with 2-3 nodes.",
            "Rooting hormones (IBA) increase success rates from 30-50% (untreated) to 70-90% (treated).",
            "Grafting requires aligning the cambium layers of scion and rootstock — this is the single most critical step.",
            "Tissue culture produces thousands of identical plants from tiny explants in sterile labs.",
            "Layering roots stems while attached to the parent — slow but nearly 100% success rate.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "NC State Extension Gardener Handbook - Ch. 13 Propagation",
            url: "https://content.ces.ncsu.edu/extension-gardener-handbook/13-propagation",
            note: "Seed, cuttings, division, grafting and layering - the full propagation methods reference.",
          },
          {
            label: "Purdue HO-37-W - New Plants From Cuttings",
            url: "https://www.purdue.edu/hla/sites/yardandgarden/extpub/new-plants-from-cuttings-text-only/",
            note: "Why cuttings fail or root - media, humidity, hormone and timing for vegetative propagation.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Propagation Techniques",
          passPercent: 60,
          questions: [
            {
              question: "Why is the 45° cutting angle below a node recommended?",
              options: [
                "It increases the surface area in contact with rooting medium, promoting more root initiation sites",
                "It prevents water from pooling on the cut",
                "It makes the cutting easier to label",
                "It looks more professional",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the cambium layer and why is it critical in grafting?",
              options: [
                "The innermost wood layer that stores water",
                "The thin layer between bark and wood where cell division occurs — scion and rootstock cambium must touch",
                "The pith at the center of the stem",
                "The outer bark that protects against weather",
              ],
              answerIndex: 1,
            },
            {
              question: "What IBA concentration is appropriate for hardwood cuttings?",
              options: [
                "100-500 ppm",
                "1,000-3,000 ppm",
                "8,000-10,000 ppm",
                "50,000 ppm or higher",
              ],
              answerIndex: 2,
            },
            {
              question: "Why are large leaves on stem cuttings reduced by half?",
              options: [
                "To prevent fungal infection on leaf tips",
                "To redirect nutrients to the stem",
                "To make the cutting fit in the tray",
                "To reduce transpiration (water loss) while the cutting has no roots to absorb water",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Transplanting & Field Establishment",
      objectives: [
        "Remember — state the conditions for successful transplanting.",
        "Understand — explain why hardening off decides field survival.",
        "Apply — run a hardening schedule and transplant at the right stage.",
        "Analyze — diagnose transplant shock and take corrective action.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Hardening off is the critical transition between controlled nursery conditions and the harsh outdoors. It takes 7-14 days and follows a graduated exposure schedule: Days 1-2: 1-2 hours in sheltered shade, bringing indoors at night. Days 3-4: 3-4 hours with some direct morning sun. Days 5-7: 5-6 hours with increasing sun exposure. Days 8-10: Full day outdoors in a sheltered location. Days 11-14: Leave outdoors overnight once no frost is expected. Skipping this process causes transplant shock — sunscald, wilting, and stunted growth that can delay harvest by 2-3 weeks.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=snrL4MS8EX8",
          caption: "How to harden off and transplant seedlings.",
          summary: "A practical guide to hardening off and transplanting seedlings. It shows how to prepare young plants for the garden and move them into the soil.",
        },
        {
          type: "paragraph",
          text: "Transplant timing and technique determine first-season performance. Soil temperature is the master trigger: cool-season crops (lettuce, spinach, peas) transplant when soil reaches 40-50°F; warm-season crops (tomato, pepper, cucumber) wait for 60-65°F minimum — cold soil stunts roots for weeks even if air temperatures are warm. Time of day matters: late afternoon transplanting gives 12-16 hours of cool recovery before the next day's sun stress. Always pre-water the planting hole, set the plant at the correct depth, water again to eliminate air pockets, and mulch within one hour.",
        },
        {
          type: "paragraph",
          text: "Tomato transplanting has a unique twist: bury two-thirds of the stem underground. Tomatoes produce adventitious roots along any buried stem, creating a root system 3-5× larger than surface-planted equivalents. This doubles drought tolerance and nutrient uptake capacity. Pepper, eggplant, and tomatillo should NOT be buried deep — they lack this root-producing ability and buried stems will rot. Each species has its own planting depth rule.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never fertilize transplants for 7-14 days after planting. Fresh roots are salt-sensitive — fertilizer salts at concentrations as low as 200 ppm can burn new root tips, causing the very stress you are trying to prevent. Wait until you see new growth, then begin at half the recommended rate.",
        },
        {
          type: "code",
          text: "Transplant Decision Matrix:\n\nCrop           Soil Temp   Depth        Spacing   Days to Harvest\n─────────────────────────────────────────────────────────────────\nLettuce        40-50°F     Same as pot   8-12 in    30-60\nTomato         60-65°F     2/3 stem buried 24-36 in  60-85\nPepper         65-70°F     Same as pot   18-24 in  60-90\nCucumber       65-70°F     Same as pot   36-48 in  50-65\nBroccoli       45-55°F     Same as pot   18-24 in  55-80\n\nHardening Off Schedule:\nDays   Exposure   Sun       Overnight    Action\n───────────────────────────────────────────────\n1-2    1-2 hrs    Shade     Indoor       Observe for stress\n3-4    3-4 hrs    Partial   Indoor       Increase gradually\n5-7    Full day   Mixed     Indoor       Monitor leaf turgor\n8-10   Full day   Full      Sheltered    Watch for wind\n11-14  Full day   Full      Outdoor      Ready to plant",
        },
        {
          type: "list",
          items: [
            "Hardening off takes 7-14 days of gradual exposure — skipping it delays harvest by 2-3 weeks.",
            "Transplant in late afternoon or on cloudy days to reduce transplant shock.",
            "Tomatoes: plant deep, burying 2/3 of the stem for 3-5× more root development.",
            "Wait 7-14 days before fertilizing — fresh roots are salt-sensitive and can be burned.",
            "Soil temperature (not air temperature) is the correct trigger for transplant timing.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Utah State - Starting Vegetable Seeds Indoors: Germination",
            url: "https://extension.usu.edu/yardandgarden/research/starting-vegetable-seeds-indoors-germination",
            note: "Temperature and light needs for germination - the first step to transplants that establish fast.",
          },
          {
            label: "Nebraska Extension - Hardening Off Transplants",
            url: "https://lancaster.unl.edu/hardening-transplants/",
            note: "The week-long hardening process that prevents transplant shock at field establishment.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Transplanting",
          passPercent: 60,
          questions: [
            {
              question: "Why is late afternoon preferred for transplanting over midday?",
              options: [
                "12-16 hours of cool darkness follows, allowing recovery before the next day's sun stress",
                "There are fewer insects in the afternoon",
                "Mulch adheres better in afternoon humidity",
                "The soil is warmer in the afternoon",
              ],
              answerIndex: 0,
            },
            {
              question: "Why are tomatoes buried deep but peppers are not?",
              options: [
                "Tomatoes need more shade on their stems",
                "Tomatoes produce adventitious roots along buried stems; peppers lack this ability and buried pepper stems rot",
                "Peppers grow taller and don't need deep planting",
                "Tomato seeds are larger",
              ],
              answerIndex: 1,
            },
            {
              question: "What concentration of fertilizer salts can burn new transplant root tips?",
              options: [
                "As low as 200 ppm",
                "Only above 1,000 ppm",
                "Only above 5,000 ppm",
                "Fertilizer never burns roots",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the correct soil temperature trigger for transplanting warm-season crops?",
              options: [
                "40-50°F",
                "50-55°F",
                "60-65°F minimum",
                "80°F or above",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Nursery Business Management",
      objectives: [
        "Remember — list the cost and revenue lines of a nursery business.",
        "Understand — explain how sale timing and quality set nursery prices.",
        "Apply — price a tray of seedlings with full costs and margin included.",
        "Evaluate — judge which crops make a nursery profitable at local scale.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Nursery businesses operate across five models, each with distinct economics: (1) Wholesale — sell plugs and liners at $0.15-0.50/unit to other nurseries or garden centers (high volume: 100,000+ units/year, 15-25% gross margin); (2) Retail — sell finished plants directly at $3-15/unit (lower volume: 10,000-50,000 units, 40-60% gross margin); (3) Specialty niche — heirloom vegetables, native plants, or rare cultivars ($5-25/unit, 50-70% margin, requires deep expertise); (4) Contract growing — produce specific plants to order for landscape companies (guaranteed sales, requires reliability); (5) Mail order — ship bare-root or dormant plants nationwide (zero retail overhead, but packaging and shipping costs 20-30% of revenue).",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=MvA2NzVr9cU",
          caption: "Starting a profitable plant nursery \u2014 what we learned.",
          summary: "A look at starting a profitable plant nursery and what the growers learned. It shares lessons on planning, costs, and sales.",
        },
        {
          type: "paragraph",
          text: "Production planning works backward from the target sales date. If you want tomato transplants ready for sale on April 15, start seeds indoors February 1 (6-7 weeks before last frost date). If you need 5,000 plugs, order 5,500 seeds (10% buffer for germination failure). Track every batch with a tag showing: variety, date sown, seed source, growing medium batch number, and germination rate. This data becomes invaluable for next year's planning — you will know exactly which varieties need more seed, which germinate fastest, and which have the best customer response.",
        },
        {
          type: "paragraph",
          text: "Pricing covers three cost layers: (1) Direct costs — seed, media, pots, tags, fertilizer (typically 15-20% of retail price); (2) Labour — seeding, transplanting, watering, pest management, packaging (typically 25-35% of retail); (3) Overhead — greenhouse space, utilities, equipment, insurance (typically 15-25% of retail). Total cost per plug is $0.50-1.50 for most vegetables. Retail at $3-5 each for 200-400% markup. Wholesale at $0.75-1.50 for 50-100% markup. The key mistake new nurseries make is underpricing labour — hand-seeding 5,000 plugs takes 20-30 hours at any wage rate.",
        },
        {
          type: "note",
          tone: "info",
          text: "FIFO (First In, First Out) is essential for perishable inventory. Tag every tray with the sowing date, and sell the oldest trays first. In a nursery, unsold seedlings do not improve with age — they become root-bound, leggy, and unmarketable. A 10% unsold rate is normal; above 20% signals overproduction or poor marketing timing.",
        },
        {
          type: "code",
          text: "Plug Tray Economics (72-cell, vegetable transplants):\n\nCost Item          Per Tray (72 plugs)   Per Plug\n──────────────────────────────────────────────────\nSeed               $0.50-2.00            $0.007-0.028\nGrowing medium     $0.80-1.20            $0.011-0.017\nTray + tag         $0.40-0.60            $0.006-0.008\nLabour (seeding)   $3.00-5.00            $0.042-0.069\nLabour (watering)  $1.50-2.50/week       $0.021-0.035/week\nOverhead share     $1.00-2.00            $0.014-0.028\n──────────────────────────────────────────────────\nTotal cost/tray:   $7.20-13.30           $0.10-0.19\n\nPricing:\nWholesale: $0.75-1.50/plug  →  50-100% margin\nRetail:    $3.00-5.00/plug  →  200-400% margin\nSpecialty: $5.00-15.00/plug →  400-1,000% margin",
        },
        {
          type: "list",
          items: [
            "Wholesale has highest volume (100K+ units) but lowest margin (15-25%).",
            "Retail offers 40-60% gross margin through direct sales to gardeners.",
            "FIFO (First In, First Out) prevents root-bound, unsaleable seedlings.",
            "Plan production backward from target sales dates — a 10% seed buffer covers germination losses.",
            "The #1 pricing mistake is underestimating labour — seeding 5,000 plugs takes 20-30 hours.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "NC State Nursery Crops - Management and Budget Templates",
            url: "https://nurserycrops.ces.ncsu.edu/nurserycrops-management/",
            note: "Budget worksheets and cost tracking for nursery crops - price plants on real costs.",
          },
          {
            label: "MSU - Nursery Cost of Production Calculator (25 Crops)",
            url: "https://www.canr.msu.edu/resources/nursery-cost-of-production-calculator-25-crops",
            note: "Workbook that builds per-crop production costs - the backbone of nursery pricing.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Nursery Business",
          passPercent: 60,
          questions: [
            {
              question: "If you need 5,000 ready plugs and expect 90% germination, how many seeds should you sow?",
              options: [
                "Exactly 5,000",
                "5,000 × 0.9 = 4,500",
                "5,000 ÷ 0.9 ≈ 5,556 (or 5,500 with a buffer)",
                "10,000 to be safe",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the biggest pricing mistake new nurseries make?",
              options: [
                "Using expensive growing media",
                "Offering too many varieties",
                "Charging too much for seeds",
                "Underestimating labour costs — hand-seeding 5,000 plugs takes 20-30 hours",
              ],
              answerIndex: 3,
            },
            {
              question: "What does FIFO accomplish in nursery inventory management?",
              options: [
                "First In, First Out — sells oldest stock first to prevent root-binding and unmarketable plants",
                "Fertilize Irrigate, Flush Out — a watering technique",
                "Full Inventory, Full Output — maximizes tray usage",
                "Farm Input, Farm Output — tracks production costs",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the typical total cost per vegetable plug (seed, media, labour, overhead)?",
              options: [
                "$2.00-5.00",
                "$0.50-1.00",
                "$0.10-0.19",
                "$0.01-0.05",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
