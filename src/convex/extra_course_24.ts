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
 * Course 24: Plant Disease Identification & Management
 * Based on the PlantVillage Dataset (54,306 images of healthy/diseased leaves)
 * Source: github.com/spmohanty/PlantVillage-Dataset
 * Covers 14 crop species and 26 diseases with visual identification.
 */

export const extraCourse24: ExtraCourse = {
  title: "Plant Disease Identification & Management",
  description:
    "Learn to identify and manage 26 plant diseases across 14 crop species using visual diagnosis, integrated pest management, and organic solutions. Based on the PlantVillage dataset of 54,306 plant leaf images.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 36,
  order: 24,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Senior Agronomist",
  modules: [
    {
      title: "Introduction to Plant Pathology",
      objectives: [
        "Remember — define plant pathology and name the main pathogen groups.",
        "Understand — explain the disease triangle: host, pathogen, and environment.",
        "Apply — use the disease triangle to predict when a disease is likely to strike.",
        "Analyze — classify a disease by its causal group from symptoms and signs.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Plant disease requires three conditions to occur simultaneously — known as the disease triangle: (1) A susceptible host plant that lacks resistance genes for the specific pathogen, (2) A virulent pathogen present in sufficient quantity (the inoculum load), and (3) A favorable environment (temperature, humidity, leaf wetness duration). Remove any one element, and disease cannot develop. This is the most important concept in plant pathology because every management strategy targets at least one side of the triangle.",
        },
        {
          type: "paragraph",
          text: "Plant diseases split into two broad categories. Biotic diseases are caused by living organisms — fungi (70-80% of all plant diseases), bacteria, viruses, nematodes, and phytoplasmas. Abiotic disorders are caused by non-living factors — nutrient deficiencies, toxicities, drought stress, heat/cold damage, herbicide drift, and mechanical injury. Correctly distinguishing biotic from abiotic is critical: treating a nutrient deficiency with fungicide wastes money and time, while ignoring a fungal infection because you think it is sun scorch allows the pathogen to spread unchecked.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zdf1viBhw5k",
          caption: "The disease triangle \u2014 host, pathogen, and environment.",
          summary: "A UW Plant Disease Diagnostics Clinic lesson on the disease triangle. It explains how host, pathogen, and environment interact to cause plant disease.",
        },
        {
          type: "paragraph",
          text: "Disease development follows a predictable cycle: inoculation (pathogen lands on host) -> penetration (enters through wounds, stomata, or direct cuticle penetration) -> colonization (pathogen grows inside plant tissue) -> sporulation (new pathogen propagules produced) -> dissemination (wind, water, insects spread spores to new hosts). Understanding this cycle reveals intervention points: prevention stops inoculation, resistant varieties block colonization, and sanitation removes sporulation sources.",
        },
        {
          type: "code",
          text: "DISEASE TRIANGLE - INTERVENTION POINTS\n\n1. HOST (remove susceptibility):\n   - Plant resistant varieties (most effective single strategy)\n   - Maintain plant health through proper nutrition and watering\n   - Avoid planting in known disease-favorable microclimates\n\n2. PATHOGEN (reduce inoculum):\n   - Crop rotation (3-4 year minimum for soilborne pathogens)\n   - Seed treatment and certified disease-free seed\n   - Remove and destroy infected plant material (do not compost)\n   - Disinfect tools between plants (10% bleach or 70% alcohol)\n\n3. ENVIRONMENT (make conditions unfavorable):\n   - Water at base of plants, not overhead (reduce leaf wetness)\n   - Space plants for air circulation (dries foliage faster)\n   - Time irrigation for early morning (leaves dry by midday)\n   - Manage humidity in greenhouses (ventilation, dehumidifiers)",
        },
        {
          type: "note",
          tone: "info",
          text: "Fungi cause 70-80% of all plant diseases. The next most common are bacteria (10-15%), viruses (5-10%), and nematodes (5%). Knowing this ratio helps prioritize your scouting and prevention efforts.",
        },
        {
          type: "list",
          items: [
            "The disease triangle requires all three elements: susceptible host + virulent pathogen + favorable environment.",
            "Remove any one side of the triangle and disease cannot develop.",
            "Biotic diseases (fungi, bacteria, viruses) must be distinguished from abiotic disorders (nutrient, heat, chemical).",
            "Fungi are the most common pathogen, responsible for 70-80% of plant diseases.",
            "Early detection during incubation or early infection gives the best management chance.",
            "Every disease management strategy targets at least one side of the disease triangle.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "APS - The Disease Triangle: A Plant Pathological Paradigm",
            url: "https://www.apsnet.org/edcenter/learningPP/Pages/DiseaseTriangle.aspx",
            note: "Host x pathogen x environment - the mental model every disease decision starts from.",
          },
          {
            label: "OSU Ohioline PLPATH-GEN-1 - Plants Get Sick Too!",
            url: "https://ohioline.osu.edu/factsheet/plpath-gen-1",
            note: "Symptoms vs signs, abiotic vs biotic causes, and the basic disease triangle for beginners.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Plant Pathology Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why is the disease triangle concept important for farmers?",
              options: [
                "It determines which pesticide to use",
                "It only applies to fungal diseases",
                "It predicts the exact date a disease will appear",
                "It reveals multiple intervention points — any one removed prevents disease",
              ],
              answerIndex: 3,
            },
            {
              question: "A farmer notices yellow leaves after applying herbicide to a nearby field. Is this biotic or abiotic?",
              options: [
                "Biotic — the yellowing is caused by a pathogen",
                "Abiotic — herbicide drift is a chemical/environmental factor, not a living organism",
                "Both — herbicide weakens the plant so pathogens invade",
                "Neither — yellow leaves are always normal aging",
              ],
              answerIndex: 1,
            },
            {
              question: "Which step in the disease cycle can be interrupted by crop rotation?",
              options: [
                "Inoculum buildup — rotation starves soilborne pathogens of their host",
                "Sporulation — rotation changes humidity levels",
                "Penetration — rotation prevents spores from landing",
                "Dissemination — rotation stops wind spread",
              ],
              answerIndex: 0,
            },
            {
              question: "A farmer sprays fungicide on a crop that actually has iron deficiency. What is the likely outcome?",
              options: [
                "The fungicide cures both the deficiency and any hidden disease",
                "The deficiency worsens because fungicide binds iron in soil",
                "Money is wasted, the deficiency persists, and the real problem goes untreated",
                "The fungicide prevents future disease but does not fix current symptoms",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Visual Disease Diagnosis",
      objectives: [
        "Remember — list the observation steps in a field diagnosis.",
        "Understand — explain why symptoms alone can mislead.",
        "Apply — follow a diagnosis key from symptom to likely cause.",
        "Evaluate — judge when a diagnosis needs laboratory confirmation.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Plant disease symptoms fall into six diagnostic categories. Spots are localized dead tissue, often circular or angular. Blight is rapid, widespread tissue death affecting large areas. Wilt is loss of turgor due to vascular infection blocking water transport. Rot is soft, decaying tissue, often with foul smell (bacterial) or fuzzy growth (fungal). Mildew is powdery or downy fungal growth on leaf surfaces. Mosaic is mottled light and dark green patterns caused by viral infection disrupting chlorophyll production.",
        },
        {
          type: "paragraph",
          text: "Colour and pattern are diagnostic clues. Concentric rings (target-board pattern) suggest Alternaria (early blight). Yellow halos around spots indicate bacterial pathogens producing toxins that kill tissue ahead of infection. Angular spots bounded by leaf veins suggest bacterial leaf spot (the veins act as physical barriers). White powdery coating is powdery mildew. Dark, water-soaked lesions that rapidly expand suggest late blight (Phytophthora). Red/brown streaking in vascular tissue when you cut a stem open indicates Fusarium or Verticillium wilt.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=7HnLVYhvars",
          caption: "Guidelines for diagnosing plant problems from visual symptoms.",
          summary: "UNH Extension gives guidelines for diagnosing plant problems from visual symptoms. It shows what to look for in leaves, stems, and roots.",
        },
        {
          type: "paragraph",
          text: "The PlantVillage dataset covers disease identification across 14 crop species: Apple, Blueberry, Cherry, Corn, Grape, Orange, Peach, Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato. For each crop, the dataset includes images of healthy leaves plus leaves affected by specific diseases, enabling pattern-based identification. The key principle: always examine multiple leaves and multiple plants before diagnosing. A single leaf can be misleading — look for patterns across the field.",
        },
        {
          type: "code",
          text: "SYMPTOM DIAGNOSIS FLOWCHART\n\nStep 1: WHERE are symptoms?\n  Leaves only -> likely foliar pathogen (fungus, virus)\n  Stems + leaves -> possibly systemic (bacterial, vascular wilt)\n  Roots only -> soilborne pathogen (Fusarium, Pythium, nematode)\n  Fruit only -> post-harvest or pollination issue\n\nStep 2: WHAT do symptoms look like?\n  Circular spots with concentric rings -> Alternaria (early blight)\n  Angular spots bounded by veins -> Bacterial leaf spot\n  White powdery surface coating -> Powdery mildew\n  Dark water-soaked rapidly spreading lesions -> Late blight\n  Mottled light/dark green patches -> Viral mosaic\n  Yellowing starting at leaf margins -> Potassium deficiency\n  Uniform yellowing of older leaves -> Nitrogen deficiency\n\nStep 3: WHAT is the pattern across the field?\n  Scattered random plants -> Soilborne pathogen or variable resistance\n  Rows or sections affected -> Drainage pattern or spray skip\n  Edges of field -> Wind-driven inoculum or drift damage\n  Uniform across field -> Abiotic (nutrition, water, chemical)",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never diagnose from a single leaf or a single photo. Always examine multiple plants, check roots and stems, and consider recent weather and management history. Many nutrient deficiencies mimic disease symptoms and vice versa.",
        },
        {
          type: "list",
          items: [
            "Spots (localized dead tissue), blight (rapid widespread death), and wilt (vascular blockage) are distinct symptom types.",
            "Concentric ring spots suggest Alternaria (early blight) — a classic fungal diagnostic marker.",
            "Angular spots bounded by veins indicate bacterial pathogens — veins act as physical barriers.",
            "White powdery coating on leaves is powdery mildew — the most recognizable fungal symptom.",
            "Mosaic patterns (mottled light/dark green) signal viral infection — no cure exists.",
            "Always examine multiple plants across the field before confirming a diagnosis.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Cornell Vegetables - General Tips on Identifying Plant Diseases",
            url: "https://www.vegetables.cornell.edu/pest-management/disease-factsheets/general-tips-on-identifying-plant-diseases/",
            note: "Pattern-matching guide: leaf spots, wilts, rots and the questions that separate look-alikes.",
          },
          {
            label: "NC State Plant Disease & Insect Clinic - How to Submit a Sample",
            url: "https://pdic.ces.ncsu.edu/how-to-submit/",
            note: "Collecting and packaging a sample correctly - the step that decides whether a lab can help you.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Visual Diagnosis",
          passPercent: 60,
          questions: [
            {
              question: "A farmer sees angular spots on tomato leaves, with each spot stopping at a leaf vein. What type of pathogen is most likely?",
              options: [
                "Viral — mosaic virus",
                "Bacterial — the veins act as barriers that bacteria cannot easily cross",
                "Nematode — root feeding causes leaf spotting",
                "Fungal — powdery mildew",
              ],
              answerIndex: 1,
            },
            {
              question: "You cut open a wilted tomato stem and see brown discoloration inside the vascular tissue. What does this indicate?",
              options: [
                "Physical damage from wind",
                "Nitrogen deficiency affects stems first",
                "Fusarium or Verticillium wilt — vascular pathogens blocking water transport",
                "Herbicide damage always discolors stems",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is it important to examine multiple plants before diagnosing a disease?",
              options: [
                "Diseases only affect every other plant in a row",
                "You need at least 50 plants to take a statistical sample",
                "Single leaves always show multiple diseases simultaneously",
                "A single leaf can be misleading — field patterns reveal the true cause",
              ],
              answerIndex: 3,
            },
            {
              question: "Dark, water-soaked lesions that spread rapidly across potato leaves within days are characteristic of which disease?",
              options: [
                "Late blight (Phytophthora infestans)",
                "Bacterial speck",
                "Early blight (Alternaria)",
                "Powdery mildew",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Fungal Diseases: Identification & Control",
      objectives: [
        "Remember — name common fungal diseases and the signs they produce.",
        "Understand — explain why humidity and leaf wetness drive fungal epidemics.",
        "Apply — use cultural controls such as spacing, airflow, and rotation to reduce fungal pressure.",
        "Analyze — compare fungicide timing options for a specific disease cycle.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Fungal diseases account for 70-80% of all plant diseases. The five most economically damaging fungal genera are: Alternaria (early blight — concentric ring spots, starts on older leaves), Phytophthora (late blight — dark water-soaked lesions, can destroy entire fields in days), Fusarium (wilt and root rot — vascular browning, progressive wilting), Septoria (leaf spot — small circular spots with dark borders and gray centers), and Botrytis (gray mold — fuzzy gray growth on fruits, flowers, and wounded tissue).",
        },
        {
          type: "paragraph",
          text: "Each fungal pathogen has specific environmental requirements. Phytophthora thrives in cool, wet conditions (15-22°C, >90% humidity, 6+ hours leaf wetness). Alternaria prefers warmer temperatures (25-30°C) and alternating wet/dry periods. Fusarium persists in soil for 15-20 years as chlamydospores (survival structures), making crop rotation alone insufficient — you need resistant rootstocks and soil solarization. Botrytis exploits wounded or senescing tissue and thrives in high humidity with poor air circulation.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Z9cEkin1q84",
          caption: "Managing fungal plant diseases \u2014 common mistakes and control options.",
          summary: "The Rusted Garden covers common mistakes in managing fungal plant diseases. It also reviews six basic fungicides and how to use them.",
        },
        {
          type: "paragraph",
          text: "Organic fungal control has six main tools, each targeting different pathogens. Copper-based fungicides (Bordeaux mixture: copper sulfate + lime) provide broad-spectrum protection but can accumulate in soil with repeated use. Neem oil disrupts fungal cell membranes and also deters feeding insects. Bacillus subtilis is a beneficial bacterium that colonizes root surfaces and outcompetes pathogens. Sulfur is the classic treatment for powdery mildew (does not work on downy mildew). Potassium bicarbonate (baking soda solution at 1 tablespoon per gallon + a few drops of soap as surfactant) provides quick knockdown of powdery mildew. Bacillus amyloliquefaciens provides both disease suppression and plant growth promotion.",
        },
        {
          type: "code",
          text: "FUNGAL DISEASE MANAGEMENT TOOLKIT\n\nEARLY BLIGHT (Alternaria solani):\n  Environment: 25-30C, alternating wet/dry\n  Prevention: 3-year rotation, mulch to reduce soil splash\n  Organic control: Copper spray every 7-10 days after first symptoms\n  Resistant varieties: 'Defiant', 'Mountain Magic' (tomato)\n\nLATE BLIGHT (Phytophthora infestans):\n  Environment: 15-22C, >90% humidity, 6+ hours leaf wetness\n  Prevention: Resistant varieties (essential — this disease destroys fields)\n  Organic control: Copper spray at first sign; remove infected plants immediately\n  Warning: Can spread 10+ miles on wind in a single night\n\nPOWDERY MILDEW:\n  Environment: 20-30C, high humidity but NO free water on leaves\n  Prevention: Space plants for air circulation, choose resistant varieties\n  Organic control: Sulfur dust, neem oil, or potassium bicarbonate spray\n  Note: Unlike most fungi, powdery mildew spores germinate WITHOUT leaf wetness\n\nFUSARIUM WILT:\n  Environment: Warm soil (24-28C), acidic conditions favor\n  Prevention: Resistant rootstocks (most important), raise soil pH to 6.5-7.0\n  Organic control: No effective organic spray — prevention is everything\n  Warning: Chlamydospores persist 15-20 years in soil",
        },
        {
          type: "note",
          tone: "info",
          text: "Timing matters as much as product choice. Apply fungicides BEFORE disease appears (preventive) for best results. Once infection is established, fungicides slow spread but cannot cure already-infected tissue. A copper spray on a dry day before rain is far more effective than spraying after symptoms appear.",
        },
        {
          type: "list",
          items: [
            "Fungal diseases account for 70-80% of all plant diseases — prioritize fungal prevention.",
            "Phytophthora (late blight) can destroy entire fields in days under cool, wet conditions.",
            "Fusarium chlamydospores persist in soil 15-20 years — resistant rootstocks are essential.",
            "Powdery mildew is unique: spores germinate WITHOUT free water on leaves.",
            "Apply fungicides preventively, not reactively — they slow spread but cannot cure infected tissue.",
            "Combine resistant varieties with crop rotation and good sanitation for layered defense.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "MSU Extension - Signs and Symptoms of Plant Disease: Is It Fungal, Viral or Bacterial?",
            url: "https://www.canr.msu.edu/news/signs_and_symptoms_of_plant_disease_is_it_fungal_viral_or_bacterial",
            note: "Quick keys to tell fungal problems (~85% of plant disease) from bacterial and viral ones.",
          },
          {
            label: "University of Maryland - Fungal and Bacterial Diseases of Vegetables",
            url: "https://extension.umd.edu/resource/fungal-and-bacterial-diseases-vegetables",
            note: "How foliar diseases progress plus practical cultural and product controls for each group.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Fungal Diseases",
          passPercent: 60,
          questions: [
            {
              question: "Why does Fusarium wilt require resistant rootstocks rather than just crop rotation?",
              options: [
                "Fusarium does not survive in soil",
                "Fusarium chlamydospores persist in soil for 15-20 years, making rotation alone insufficient",
                "Rotation only works for bacterial diseases",
                "Resistant rootstocks are cheaper than rotating crops",
              ],
              answerIndex: 1,
            },
            {
              question: "What makes powdery mildew unique compared to most other fungal diseases?",
              options: [
                "It only infects roots, not leaves",
                "It only affects tropical crops",
                "Its spores germinate WITHOUT free water on leaves — humidity alone is sufficient",
                "It cannot be controlled by any organic method",
              ],
              answerIndex: 2,
            },
            {
              question: "When is the most effective time to apply a copper fungicide spray?",
              options: [
                "Only after 50% of the crop is visibly infected",
                "During heavy rain when the pathogen is most active",
                "After all leaves have fallen off",
                "Preventively on a dry day before expected rain or disease-favorable weather",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is Bordeaux mixture (copper sulfate + lime) preferred over copper sulfate alone?",
              options: [
                "Lime neutralizes the acidity of copper sulfate, reducing plant damage and improving adhesion",
                "Copper sulfate alone does not kill fungi",
                "Lime adds essential nutrients to the crop",
                "It costs less to produce",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Bacterial & Viral Diseases",
      objectives: [
        "Remember — distinguish bacterial from viral disease symptoms.",
        "Understand — explain how these pathogens spread through water, insects, and tools.",
        "Apply — apply sanitation and vector-control measures against them.",
        "Evaluate — judge when roguing and removal beat trying to treat a crop.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Bacterial diseases present as water-soaked spots, angular leaf spots bounded by veins, sudden wilting (bacterial wilt), soft rot with foul smell, or cankers on stems and branches. Key bacterial pathogens include Pseudomonas (bacterial speck and spot), Xanthomonas (bacterial spot on pepper and tomato), Erwinia (bacterial soft rot and fire blight in pome fruits), and Agrobacterium (crown gall). Bacteria enter through wounds, stomata, or natural openings and multiply rapidly in warm, wet conditions.",
        },
        {
          type: "paragraph",
          text: "Bacterial diseases are harder to treat than fungal diseases for three reasons: (1) No systemic bactericides exist for food crops — copper provides only surface protection; (2) Bacteria multiply exponentially, doubling every 20-30 minutes under optimal conditions; (3) Once inside vascular tissue, bacteria are unreachable by any spray. Management therefore focuses entirely on prevention: use certified disease-free seed, avoid working with wet plants (bacteria spread in water splash), disinfect tools, and choose resistant varieties when available.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=rIT0WnQBdAY",
          caption: "Fungal, bacterial, and viral plant diseases explained.",
          summary: "An Agricultural Microbiology lesson on fungal, bacterial, and viral plant diseases. It explains the differences between them and how they spread.",
        },
        {
          type: "paragraph",
          text: "Viral diseases cause mosaic patterns (mottled light/dark green), leaf curling, stunting, ring spots, and yellowing. No cure exists for any viral infection in plants — once a cell is infected, the virus replicates within it permanently. Management focuses exclusively on prevention: control insect vectors (aphids, whiteflies, thrips spread most plant viruses), remove infected plants immediately (roguing), use virus-free certified seed and transplants, disinfect tools between plants (sap transmission), and plant resistant varieties. Some viruses are seed-borne, making seed selection critical.",
        },
        {
          type: "code",
          text: "BACTERIAL vs VIRAL DISEASE COMPARISON\n\nBACTERIAL DISEASES:\n  Symptoms: Water-soaked spots, angular lesions, soft rot, wilting\n  Spread: Water splash, contaminated tools, infected seed, insects\n  Treatment: Copper sprays (surface protection only)\n  Prevention: Disease-free seed, drip irrigation, tool disinfection\n  Key diseases: Bacterial speck, bacterial wilt, fire blight, soft rot\n  Environmental trigger: Warm (25-35C) + wet conditions\n\nVIRAL DISEASES:  Symptoms: Mosaic, leaf curling, stunting, ring spots\n  Spread: Insect vectors (aphids, whiteflies, thrips), sap transmission\n  Treatment: NONE — no cure exists for plant viruses\n  Prevention: Vector control, roguing, virus-free seed, resistant varieties\n  Key diseases: TMV, CMV, TYLCV, CMV, PVY\n  Environmental trigger: Insect vector population peaks\n\nIMMEDIATE ACTION WHEN EITHER IS SUSPECTED:\n  1. Isolate affected plants (bag and remove if viral)\n  2. Disinfect all tools (10% bleach, 70% alcohol, or commercial disinfectant)\n  3. Do NOT compost infected material (viable in compost if temp < 55C)\n  4. Note location, weather, and recent activities for future reference",
        },
        {
          type: "note",
          tone: "warn",
          text: "If you suspect a viral disease, remove and bag the infected plant immediately. Unlike fungal diseases, you cannot spray your way out of a virus. The plant will never recover, and every day it remains in the field it serves as a virus source that insects spread to healthy neighbours.",
        },
        {
          type: "list",
          items: [
            "Bacterial diseases are harder to manage than fungal because no systemic bactericides exist for food crops.",
            "Bacteria multiply exponentially — doubling every 20-30 minutes under warm, wet conditions.",
            "No cure exists for any viral infection in plants — prevention and removal are the only options.",
            "Insect vectors (aphids, whiteflies, thrips) spread most plant viruses between plants.",
            "Use drip irrigation to keep foliage dry and reduce bacterial spread via water splash.",
            "Remove and destroy infected plants immediately — especially suspected viral infections.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Missouri Extension MG13 - Preventing and Managing Plant Diseases",
            url: "https://extension.missouri.edu/publications/mg13",
            note: "Prevention-first management: clean stock, sanitation and rotation before any treatment.",
          },
          {
            label: "APS - Plant Disease Management Strategies",
            url: "https://www.apsnet.org/edcenter/sites/EpidemiologyTemporal/Pages/ManagementStrategies.aspx",
            note: "The classic four strategies - avoidance, exclusion, eradication, protection - applied to disease.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Bacterial & Viral Diseases",
          passPercent: 60,
          questions: [
            {
              question: "Why are bacterial diseases fundamentally harder to treat than fungal diseases?",
              options: [
                "Bacteria are smaller than fungi",
                "No systemic bactericides exist for food crops, and bacteria multiply exponentially inside plant tissue",
                "Fungicides also kill bacteria effectively",
                "Bacteria only affect tropical crops where treatments are limited",
              ],
              answerIndex: 1,
            },
            {
              question: "A farmer finds a tomato plant with mosaic-patterned leaves. What should be the FIRST action?",
              options: [
                "Wait two weeks to see if symptoms improve on their own",
                "Apply a copper spray to the entire field",
                "Remove and bag the infected plant immediately — viruses have no cure and spread via insect vectors",
                "Increase watering to help the plant recover",
              ],
              answerIndex: 2,
            },
            {
              question: "Which of these is the most effective way to prevent bacterial spread between plants?",
              options: [
                "Planting in full shade to reduce temperature",
                "Increasing fertilizer application",
                "Spraying with copper sulfate after symptoms appear",
                "Using drip irrigation instead of overhead sprinklers to keep foliage dry",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should you NEVER compost plants infected with viral diseases?",
              options: [
                "Viral particles can survive in compost if temperatures do not reach 55C, and infected material inoculates the compost pile",
                "Composting makes the virus stronger",
                "Viral plants produce toxic compost that kills garden beds",
                "The compost will smell bad",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Integrated Pest Management (IPM)",
      objectives: [
        "Remember — state the IPM decision levels: monitoring, thresholds, and action.",
        "Understand — explain why prevention and monitoring precede any treatment.",
        "Apply — build an IPM plan for a crop and its main diseases.",
        "Create — design a season-long disease management calendar.",
      ],
      content: [
        {
          type: "paragraph",
          text: "IPM uses a tiered approach arranged as a pyramid, with prevention at the base (most important, used most) and chemical control at the peak (least important, used least). The five tiers in order of priority are: (1) Prevention — resistant varieties, crop rotation, sanitation, healthy soil; (2) Monitoring — regular scouting with recorded observations, trapping, weather monitoring; (3) Biological control — beneficial insects, microbial agents (Bt, Trichoderma); (4) Cultural control — planting timing, spacing, irrigation management, trap crops; (5) Chemical control — targeted, least-toxic options used only as a last resort.",
        },
        {
          type: "paragraph",
          text: "The economic threshold concept is central to IPM: do not spray based on calendar schedules. Instead, monitor pest and disease levels, and begin treatment only when the cost of damage exceeds the cost of treatment. For most foliar diseases, this threshold is approximately 10% of plants showing symptoms. For soilborne diseases, the threshold is lower because treatment options are more limited. For insect vectors of viruses, any detection during the critical window (flowering and fruit set) may warrant immediate action.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=7UlKUleJWeE",
          caption: "Integrated pest management — how IPM controls pests with fewer chemicals.",
          summary: "The Ontario Pesticide Education Program explains integrated pest management. It shows how IPM controls pests with fewer chemicals.",
        },
        {
          type: "paragraph",
          text: "Biological control agents are living organisms that suppress pathogens and pests. Trichoderma fungi colonize the rhizosphere and attack disease-causing soilborne fungi through mycoparasitism (physically wrapping around and digesting pathogen hyphae) and antibiosis (producing compounds that inhibit pathogen growth). Bacillus thuringiensis (Bt) produces crystal proteins toxic only to caterpillars — it is harmless to humans, bees, and beneficial insects. Predatory mites (Phytoseiulus persimilis) consume spider mites at a rate of 5-7 prey per day. Ladybugs and lacewing larvae consume 50-100 aphids per day.",
        },
        {
          type: "code",
          text: "IPM PRIORITY PYRAMID (base = highest priority, most used)\n\nTier 1 — PREVENTION (always do this first):\n  Plant resistant varieties (biggest single impact)\n  Crop rotation on 3-4 year cycle\n  Sanitation: remove debris, disinfect tools\n  Healthy soil: compost, correct pH, balanced nutrition\n\nTier 2 — MONITORING (know what is happening):\n  Scout fields 2-3 times per week during growing season\n  Use yellow sticky traps for flying insect monitoring\n  Record temperature, humidity, rainfall daily\n  Keep a written scouting log with location and severity\n\nTier 3 — BIOLOGICAL CONTROL (let nature help):\n  Trichoderma for soilborne fungal diseases\n  Bacillus thuringiensis (Bt) for caterpillar pests\n  Predatory mites for spider mite infestations\n  Ladybugs and lacewings for aphid control\n\nTier 4 — CULTURAL CONTROL (modify your practices):\n  Time planting to avoid peak disease pressure\n  Space plants for air circulation (reduces humidity)\n  Use drip irrigation (keeps foliage dry)\n  Plant trap crops to divert pests from main crop\n\nTier 5 — CHEMICAL CONTROL (last resort only):\n  Choose least-toxic option (horticultural oil, insecticidal soap)\n  Target application to affected area, not whole field\n  Rotate chemical classes to prevent resistance\n  Follow pre-harvest intervals (PHI) strictly",
        },
        {
          type: "note",
          tone: "info",
          text: "IPM saves money. A university study showed farms using full IPM spent 40-60% less on pest management inputs while maintaining equivalent or higher yields, because prevention and biological control are far cheaper than repeated chemical applications.",
        },
        {
          type: "list",
          items: [
            "IPM is a tiered pyramid: prevention at the base, chemical control as the last resort at the peak.",
            "Begin treatment when approximately 10% of plants show disease symptoms — this is the economic threshold.",
            "Trichoderma fungi attack soilborne pathogens through mycoparasitism and antibiosis.",
            "Bacillus thuringiensis (Bt) is toxic ONLY to caterpillars — harmless to humans and beneficial insects.",
            "Keep written scouting records with location, severity, and weather conditions for trend analysis.",
            "IPM farms spend 40-60% less on pest management than calendar-spray farms.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UC IPM - University of California Statewide IPM Program",
            url: "https://ipm.ucanr.edu/",
            note: "Monitoring, thresholds and decision guides - the reference IPM framework for nearly every crop.",
          },
          {
            label: "US EPA - Integrated Pest Management (IPM) Principles",
            url: "https://www.epa.gov/safepestcontrol/integrated-pest-management-ipm-principles",
            note: "The official IPM staircase: prevention, monitoring, thresholds, then least-risk control.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Integrated Pest Management",
          passPercent: 60,
          questions: [
            {
              question: "In the IPM pyramid, where does chemical pesticide use rank?",
              options: [
                "Foundation — used first and most frequently",
                "Second tier — used after prevention fails",
                "Last resort — used only when all lower-tier methods are insufficient",
                "It replaces all other tiers in commercial farming",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is the economic threshold concept important in IPM?",
              options: [
                "It tells you exactly which pesticide to buy",
                "It prevents unnecessary spraying by requiring that damage cost exceed treatment cost",
                "It guarantees zero pest damage to the crop",
                "It is only relevant for organic farms",
              ],
              answerIndex: 1,
            },
            {
              question: "How does Trichoderma protect plants from soilborne fungal diseases?",
              options: [
                "It attracts beneficial insects that eat pathogen spores",
                "It releases a chemical that sterilizes all soil organisms",
                "It colonizes the root zone and attacks pathogens through mycoparasitism and antibiosis",
                "It grows taller than the crop and shades out pathogens",
              ],
              answerIndex: 2,
            },
            {
              question: "A farmer sprays Bt (Bacillus thuringiensis) to control caterpillars. Should they be concerned about harming bees?",
              options: [
                "Yes — but only if spraying during peak bee foraging hours",
                "Yes — Bt is highly toxic to all pollinators",
                "Yes — Bt kills all insects indiscriminately",
                "No — Bt produces crystal proteins toxic only to caterpillars, not to bees or beneficial insects",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Disease-Resistant Variety Selection",
      objectives: [
        "Remember — explain what resistance ratings on a seed label mean.",
        "Understand — distinguish resistance, tolerance, and immunity.",
        "Apply — select resistant varieties for the diseases present on a farm.",
        "Evaluate — judge how resistance fits with rotations and other controls.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Disease resistance is the most effective and economical single strategy in plant disease management. Resistance varies in degree: (1) Complete immunity — the pathogen cannot infect the variety at all (rare, but highly valuable); (2) Partial resistance — reduced symptom severity and slower disease development, but infection still occurs; (3) Tolerance — the plant becomes infected but maintains normal yield and growth despite the disease; (4) Field resistance — effective under real-world conditions but may not show up in controlled laboratory tests. Understanding these distinctions matters: a variety with partial resistance still needs monitoring, while a tolerant variety may look healthy but still harbour and spread the pathogen.",
        },
        {
          type: "paragraph",
          text: "Many resistance genes have been identified and named. Vf protects apple varieties against apple scab (Venturia inaequalis). Ph genes protect potato and tomato against late blight (Phytophthora infestans). Tm-2 protects tomato against tobacco mosaic virus. Pto provides bacterial speck resistance in tomato. Bs2 gives pepper resistance to bacterial spot. These are single-gene resistances (R-genes) that trigger a rapid immune response when the pathogen's avirulence gene product is recognized. However, single R-genes can be overcome by new pathogen races — hence the importance of stacking multiple resistance genes (gene pyramiding).",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=YZkrTA4hhyM",
          caption: "Variety selection for disease resistance \u2014 choosing resistant crops.",
          summary: "Alabama Extension explains variety selection for disease resistance. It covers how to choose crop varieties that resist common diseases.",
        },
        {
          type: "paragraph",
          text: "The practical approach to resistance-based selection follows four steps. First, identify the 2-3 diseases most common and damaging in YOUR specific region — local extension services, farm advisors, and neighbouring farmers are the best sources. Second, search seed catalogs for varieties with documented resistance to those specific diseases. Third, evaluate the trade-off between resistance and other traits (yield, flavour, maturity date, market requirements). Fourth, combine resistant varieties with cultural practices (rotation, sanitation, irrigation management) for a layered defense that no single strategy provides alone.",
        },
        {
          type: "code",
          text: "RESISTANCE GENE REFERENCE (common examples)\n\nTOMATO:\n  Tm-2  -> Tobacco mosaic virus (TMV)\n  Pto   -> Bacterial speck (Pseudomonas syringae)\n  Ph    -> Late blight (Phytophthora infestans)\n  Ty-1, Ty-2, Ty-3 -> Tomato yellow leaf curl virus\n\nPOTATO:\n  Ph    -> Late blight (Phytophthora infestans)\n  Rx    -> Potato virus X (PVX)\n  Gpa   -> Potato cyst nematode\n\nAPPLE:\n  Vf    -> Apple scab (Venturia inaequalis)\n  Pl    -> Fire blight (Erwinia amylovora)\n\nPEPPER:\n  Bs2   -> Bacterial spot (Xanthomonas campestris)\n  Tsw   -> Tomato spotted wilt virus\n\nCORN:\n  Ht    -> Northern corn leaf blight\n  Rp    -> Common rust\n\nSELECTION PROCESS:\n  1. Identify top 2-3 diseases in YOUR region\n  2. Find varieties with resistance to those diseases\n  3. Balance resistance against yield, flavour, and market needs\n  4. Combine resistance with rotation and sanitation for layered defense",
        },
        {
          type: "note",
          tone: "warn",
          text: "A single resistance gene can be overcome by new pathogen races evolving to evade detection. Gene pyramiding (combining multiple R-genes in one variety) provides more durable resistance. When selecting varieties, look for those with resistance to multiple diseases rather than just one.",
        },
        {
          type: "list",
          items: [
            "Resistance is the most effective and economical single strategy for disease management.",
            "Partial resistance reduces symptoms but does not prevent infection — monitoring is still needed.",
            "Tolerant plants maintain yield despite infection but can still harbour and spread the pathogen.",
            "Match resistance genes to the 2-3 diseases most common in YOUR specific region.",
            "Single R-genes can be overcome — gene pyramiding (multiple R-genes) provides more durable protection.",
            "Always combine resistant varieties with crop rotation and sanitation for layered defense.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Cornell Vegetables - Disease-Resistant Vegetable Varieties",
            url: "https://www.vegetables.cornell.edu/pest-management/disease-factsheets/disease-resistant-vegetable-varieties/",
            note: "Crop-by-crop list of varieties and the diseases each is bred to resist.",
          },
          {
            label: "Nebraska Extension G1896 - Selected Vegetable Cultivars",
            url: "https://extensionpubs.unl.edu/publication/g1896/na/html/view",
            note: "Cultivar tables with disease-resistance codes (e.g. VF, PM) - learn to read the letters on seed packs.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Disease Resistance",
          passPercent: 60,
          questions: [
            {
              question: "What is the difference between a tolerant variety and a resistant variety?",
              options: [
                "They are the same thing — both prevent disease",
                "Resistant varieties reduce or prevent infection; tolerant varieties get infected but still maintain yield",
                "Tolerant varieties are always more productive than resistant ones",
                "Resistant varieties cannot be infected at all under any circumstances",
              ],
              answerIndex: 1,
            },
            {
              question: "Why can relying on a single resistance gene be risky over multiple seasons?",
              options: [
                "Pathogen populations can evolve new races that overcome single-gene resistance",
                "Single genes only work in certain soil types",
                "Resistance genes are only effective in greenhouse conditions",
                "Resistance genes degrade in quality over time",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the correct four-step process for selecting disease-resistant varieties?",
              options: [
                "Buy the cheapest seeds, plant them, spray if disease appears, replace with a different brand",
                "Identify local diseases, find varieties with matching resistance, evaluate trait trade-offs, combine with cultural practices",
                "Choose the highest-yielding variety regardless of disease profile",
                "Plant every available variety and see which survives",
              ],
              answerIndex: 1,
            },
            {
              question: "A farmer plants an apple variety with the Vf resistance gene. Which disease will it protect against?",
              options: [
                "Late blight in potatoes",
                "Apple scab",
                "Tobacco mosaic virus",
                "Bacterial speck",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
