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

export const extraCourse76: ExtraCourse = {
  title: "Seed Technology & Genetic Improvement",
  description: "Understand modern seed science — from traditional breeding to CRISPR gene editing — and how improved genetics drive crop yields, disease resistance, and climate adaptation.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 37,
  instructor: "Dr. Elena Kowalski",
  instructorTitle: "Plant Geneticist",
  order: 76,
  modules: [
    {
      title: "Traditional Breeding & Seed Science",
      objectives: [
        "Remember — describe the fundamentals of plant breeding and key seed science terms.",
        "Understand — explain how selection, crossing, and field trials create varieties.",
        "Apply — design a simple breeding scheme for a target trait.",
        "Evaluate — compare conventional breeding timelines against biotech routes.",
      ],
      content: [
        { type: "paragraph", text: "Seed technology is the single most impactful input in agriculture — improved genetics account for 50-60% of all yield gains since the Green Revolution. From Gregor Mendel's foundational pea experiments (1866) to the International Rice Research Institute's IR8 miracle rice (1966), which doubled Asian rice yields in a decade, seed improvement has been humanity's most powerful tool for food security. The global seed market is worth $65+ billion annually." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=gDFBnz3mz1c",
          caption: "Plant breeding and genetics — understanding the basics.",
          summary: "An introduction to plant breeding and genetics. It covers the basic ideas of how traits pass from one plant generation to the next.",
        },
        { type: "paragraph", text: "Traditional breeding follows a systematic process: select parent plants with complementary traits, cross them to combine desirable genes, then select and evaluate offspring over multiple generations until a stable, uniform variety emerges. A single breeding cycle from initial cross to released variety takes 8-12 years using conventional methods, costs $1-5 million for a major crop, and requires evaluating thousands of candidates across multiple environments." },
        { type: "code", text: "TRADITIONAL BREEDING PIPELINE\n==============================\n\nYear 1-2:  Parent selection + controlled cross-pollination\n           (Hand-pollinate flowers, tag, harvest F1 seed)\n\nYear 2-3:  F1 generation — uniform hybrid, all identical\n           (Plant F1 seed, confirm expected hybrid traits)\n\nYear 3-5:  F2-F4 generation — segregation and selection\n           (Thousands of different genotypes segregate;\n            breeders select best 1-5% each generation)\n\nYear 5-7:  F5-F6 generation — line stabilization\n           (Self-pollination until 95%+ homozygous;\n            doubled haploid accelerates this to 1 year)\n\nYear 7-9:  Multi-location yield trials\n           (Test top 10-50 lines across 10-30 environments;\n            compare against commercial check varieties)\n\nYear 9-11: Registration, seed multiplication, release\n           (Produce breeder > foundation > certified seed;\n            regulatory approval in each country)\n\nYear 10-12: Commercial availability to farmers" },
        { type: "paragraph", text: "Hybrid Vigor (Heterosis): When two genetically distinct inbred parent lines are crossed, the F1 hybrid often outperforms both parents by 15-50% in yield, vigor, and stress tolerance. This heterosis effect is caused by masking of harmful recessive alleles and overdominance at key gene loci. Hybrid corn (maize) was the first major hybrid crop — by 1940, virtually all US corn was hybrid, increasing yields from 20 to 100+ bushels per acre." },
        { type: "code", text: "SEED QUALITY STANDARDS\n=======================\n\nParameter        | Standard          | Why It Matters\n-----------------|-------------------|-----------------------------\nGermination      | >90% (label claim)| Determines stand establishment\nPurity           | >99%              | No off-types or weed seeds\nMoisture         | <13% (most crops) | Prevents mold, preserves viability\n                 | <8% (corn)        | Corn needs extra dryness\nVigor            | >80% under stress | Predicts field performance\nSeed health      | Free of pathogens | Prevents disease carryover\n\nSeed Storage Life by Temperature:\n  Room temp (25C):  1-3 years (most crops)\n  Cool room (15C):  3-5 years\n  Fridge (5C):      5-10 years\n  Freezer (-18C):   10-30+ years (orthodox seeds)\n\nViability test before planting:\n  Ragdoll test: 100 seeds in moist paper towel\n  Count at 3-5 days (fast crops) or 7-10 days (slow)\n  If <80% germination, increase seeding rate proportionally\n  or purchase new seed." },
        { type: "note", tone: "info", text: "The single most cost-effective practice for any farmer is to test seed germination before planting. A $5 ragdoll test can prevent thousands of dollars in replanting costs. Test at least 100 seeds, repeat twice for statistical confidence." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Iowa State Pressbooks — Crop Improvement (open textbook)",
              url: "https://iastate.pressbooks.pub/cropimprovement/",
              note: "Full textbook on cultivar development in self-pollinating crops — the core of traditional breeding.",
            },
            {
              label: "Learn.Genetics Utah — Crop Improvement Methods",
              url: "https://learn.genetics.utah.edu/content/cotton/crop/",
              note: "Visual comparison of traditional vs marker-assisted breeding pipelines.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much of global yield improvement since 1960 is attributed to improved seed genetics?", options: ["Over 80% from synthetic fertilizers", "50-60% from better seeds and genetics", "30-40% from irrigation improvements", "10-20% from breeding"], answerIndex: 1 },
          { question: "How much yield increase does hybrid vigor (heterosis) typically provide over inbred parents?", options: ["15-50% — significant commercial advantage", "100-200% — doubling of yield", "No measurable increase in modern hybrids", "1-5% — barely noticeable"], answerIndex: 0 },
          { question: "What is the recommended moisture content for storing most crop seeds long-term?", options: ["18-20% for flexibility", "Below 13% to prevent mold and preserve viability", "Moisture content does not matter for storage", "25-30% moisture for freshness"], answerIndex: 1 },
          { question: "How long does a single conventional breeding cycle from initial cross to commercial variety typically take?", options: ["1-2 years with modern shortcuts", "3-5 years with marker assistance", "8-12 years using conventional methods", "20+ years regardless of method"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Molecular Breeding & Biotechnology",
      objectives: [
        "Understand — how markers, genomics, and gene editing accelerate breeding.",
        "Analyze — decide when molecular tools are worth their cost.",
        "Apply — interpret marker data in a selection decision.",
        "Evaluate — weigh regulatory and consumer considerations of biotech varieties.",
      ],
      content: [
        { type: "paragraph", text: "Marker-Assisted Selection (MAS) revolutionized breeding by replacing phenotype-based selection (wait for plant to grow, then evaluate) with genotype-based selection (test DNA at the seedling stage). Breeders identify DNA markers (typically SNPs — single nucleotide polymorphisms) that are physically located near genes controlling traits of interest. When the marker is present, the gene is almost certainly present too — allowing selection without waiting months or years for trait expression." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=XA74dlImd3w",
          caption: "Using nuclear science in marker-assisted plant breeding.",
          summary: "A video on using nuclear science in marker-assisted plant breeding. It shows how markers help breeders select plants.",
        },
        { type: "code", text: "MOLECULAR BREEDING TECHNIQUES COMPARISON\n==========================================\n\nTechnique              | Timeline | Cost/Plant | Precision | Best For\n---------------------- |----------|------------|-----------|------------------\nTraditional breeding   | 8-12 yr  | $0.10      | Low       | New environments\nMAS (Marker-Assisted)  | 2-4 yr   | $5-15      | High      | Known genes\nGenomic Selection       | 1-3 yr   | $30-80     | High      | Complex traits\nDoubled Haploid (DH)   | 1-2 yr   | $50-100    | Complete  | Inbred lines\nTransgenic (GMO)       | 5-10 yr  | $1-13M dev | Very High | Novel genes\nCRISPR Gene Editing    | 1-3 yr   | $5K-50K    | Precise   | Targeted edits\n\nKey insight: MAS and genomic selection don't add foreign\ngenetic material — they simply accelerate the selection\nof naturally occurring variation. Most countries regulate\nthem the same as conventional breeding (no GMO labeling)." },
        { type: "paragraph", text: "Genomic Selection (GS) goes beyond single markers — it uses genome-wide marker data (thousands to millions of SNPs) to predict the total genetic merit of a plant through statistical models trained on historical breeding data. Machine learning algorithms (ridge regression BLUP, random forests, deep learning) calculate a genomic estimated breeding value (GEBV) for each individual before any field trial. This is particularly powerful for complex traits like yield, which are controlled by hundreds of small-effect genes rather than a few major genes." },
        { type: "paragraph", text: "Transgenic (GMO) Crops involve inserting genes from different species to introduce novel traits. Bt crops (Bacillus thuringiensis toxin genes) provide built-in insect resistance — Bt cotton reduced insecticide use by 50% in India. Roundup Ready crops tolerate glyphosate herbicide, enabling weed control without crop damage. Golden Rice expresses beta-carotene genes to address vitamin A deficiency in developing countries. Currently, 190+ million hectares globally are planted with GMO crops — 75% of US corn and 94% of US soybeans are GMO varieties." },
        { type: "code", text: "CRISPR-CAS9 GENE EDITING IN AGRICULTURE\n=========================================\n\nHow it works:\n  1. Design guide RNA matching target gene sequence\n  2. Cas9 protein + guide RNA complex finds target DNA\n  3. Cas9 cuts both DNA strands at precise location\n  4. Cell repairs the break — repair can:\n     a) Knock out gene (insertion/deletion disrupts function)\n     b) Edit gene (swap specific DNA bases)\n     c) Insert new sequence at cut site\n\nAgricultural applications (released or in development):\n  - Disease resistance: powdery mildew-resistant wheat\n    (knockout of MLO susceptibility gene)\n  - Improved quality: high-oleic soybeans (Calyxt, 2019)\n    — healthier oil profile without trans fat\n  - Reduced browning: Arctic apples and Innate potatoes\n    — less food waste from oxidation\n  - Enhanced nutrition: GABA-enriched tomatoes (Japan, 2021)\n  - Drought tolerance: editing transcription factors\n  - Herbicide tolerance: targeted edits mimicking natural\n    mutations found in wild relatives\n\nRegulatory landscape:\n  USA: Gene-edited crops WITHOUT foreign DNA generally\n       unregulated (USDA SECURE rule, 2020)\n  EU: Currently regulated as GMO (2018 ECJ ruling),\n       but new proposal (2023) would exempt some edits\n  Japan: Gene-edited crops reviewed case-by-case\n  Brazil, Argentina, Australia: Product-based regulation\n       (assess the edit, not the technique)" },
        { type: "note", tone: "info", text: "CRISPR gene editing is fundamentally different from traditional GMO: it modifies the plant's own genes without introducing foreign DNA. A CRISPR-edited tomato that removes a browning gene produces the same result as a natural mutation — but achieves it in one generation instead of decades of random mutation screening." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Collard & Mackill 2007 — Marker-Assisted Selection (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2610170/",
              note: "Landmark review of how DNA markers make plant breeding faster and more precise.",
            },
            {
              label: "Frontiers 2024 — Genomics-Assisted Speed Breeding",
              url: "https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2024.1383302/full",
              note: "Combining genomic selection with speed breeding to cut breeding cycles.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What advantage does Marker-Assisted Selection (MAS) provide over traditional breeding?", options: ["It eliminates the need for any field trials", "It waits for full plant growth before selecting", "It lets breeders select plants at the seedling stage using DNA markers linked to desired genes", "It grows plants 10x faster in the greenhouse"], answerIndex: 2 },
          { question: "How does CRISPR gene editing differ from traditional transgenic GMO technology?", options: ["CRISPR requires regulatory approval in fewer countries", "There is no functional difference between the two", "CRISPR is slower and more expensive", "CRISPR modifies the plant's own genes precisely without inserting foreign DNA from other species"], answerIndex: 3 },
          { question: "What is genomic selection and why is it important for complex traits like yield?", options: ["It uses genome-wide marker data and statistical models to predict genetic merit before field testing", "It only works for single-gene traits", "It replaces the need for any DNA analysis", "It selects plants by visual inspection of seed size"], answerIndex: 0 },
          { question: "How many hectares globally are currently planted with genetically modified (GMO) crops?", options: ["500+ million hectares", "190+ million hectares", "50 million hectares", "5 million hectares"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Climate-Resilient Seeds & Seed Systems",
      objectives: [
        "Understand — how climate stress (heat, drought, salinity) shapes seed demand.",
        "Apply — match resilient varieties to regional stress profiles.",
        "Analyze — assess the role of seed systems in adapting farms to climate change.",
        "Create — a variety-testing and seed-replacement plan for a farm.",
      ],
      content: [
        { type: "paragraph", text: "Climate change is reshaping which crop varieties succeed — rising temperatures, shifting rainfall patterns, increased salinity, and new pest/disease pressures demand continuous genetic improvement. Drought-tolerant maize varieties developed by CIMMYT's Drought Tolerant Maize for Africa (DTMA) project deliver 20-30% yield advantage under drought stress compared to conventional varieties. Heat-tolerant wheat lines maintain yield above 35°C where conventional varieties lose 5-8% yield per degree above optimal. Flood-tolerant rice (Sub1 gene) survives 2+ weeks of complete submergence — critical for 20+ million hectares of flood-prone rice land." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KZp3URWX_cY",
          caption: "The role of climate-resilient seed systems in a changing climate.",
          summary: "A video on climate-resilient seed systems in a changing climate. It shows how seed systems can help food systems adapt.",
        },
        { type: "code", text: "CLIMATE-RESILIENT TRAIT CATALOG\n================================\n\nTrait             | Mechanism              | Yield Advantage | Target Regions\n------------------|------------------------|-----------------|---------------\nDrought tolerance | Stay-green, deep roots | 20-30% under    | Sub-Saharan\n                  | osmotic adjustment     | drought stress  | Africa, S Asia\nHeat tolerance    | Heat shock proteins,   | Maintain yield   | South Asia,\n                  | modified membranes     | above 35C       | Middle East\nFlood tolerance   | Sub1 gene (quiescence  | Survive 14-21    | Bangladesh,\n                  | response)              | days submerged  | SE Asia\nSalinity tolerance| Na+ exclusion, tissue  | 30-50% yield in | Coastal areas,\n                  | tolerance              | EC >8 dS/m      | delta regions\nBiofortification  | Enhanced micronutrient | 30-60% more Fe,  | Deficiency\n                  | accumulation           | Zn, or provit A  | hotspots\n\nSelection method: Screen in target stress environment,\nnot in optimal lab conditions. A drought-tolerant variety\nthat yields well under irrigation but fails under stress\nis not drought-tolerant — it is heat-tolerant or adapted\nto high inputs. Environment matching is everything." },
        { type: "paragraph", text: "Seed Banks preserve crop genetic diversity as insurance against catastrophic losses. The Svalbard Global Seed Vault in Norway stores over 1.1 million seed samples from virtually every country — backed up from duplicate collections at national and international gene banks. When conflict destroyed seed collections in Aleppo, Syria (2015), duplicates from Svalbard were retrieved and used to rebuild ICARDA's breeding programs — proving the system works. CGIAR centers maintain the world's largest active crop gene banks: IRRI (rice — 132,000 accessions), CIMMYT (maize/wheat — 170,000+), ICRISAT (sorghum/millet — 128,000)." },
        { type: "code", text: "GLOBAL SEED INFRASTRUCTURE\n===========================\n\nType                    | Function              | Key Players\n------------------------|-----------------------|--------------------------\nGlobal seed vault       | Permanent backup      | Svalbard (Norway)\nInternational gene bank | Active breeding       | CGIAR centers (IRRI,\n                        | collections           | CIMMYT, ICRISAT, etc.)\nNational seed bank      | Country-specific      | USDA-GRIN, INRA (France),\n                        | collections           | NBPGR (India)\nCommunity seed bank     | Local varieties +     | Navdanya (India),\n                        | farmer knowledge      | SEARICE (Philippines)\nPrivate seed company    | Commercial varieties  | Bayer, Corteva, Syngenta,\n                        |                       | KWS, BASF\n\nSeed certification classes (from foundation outward):\n  Breeder Seed (breeder's original, purest)\n    -> Foundation Seed (multiplication 1)\n      -> Registered Seed (multiplication 2)\n        -> Certified Seed (commercial sale)\n  Each generation increases volume but risks genetic drift.\n  Certified seed must meet germination, purity, and\n  varietal identity standards for legal sale." },
        { type: "paragraph", text: "Open Source Seeds: The Open Source Seed Initiative (OSSI, founded 2012) applies copyleft principles to plant genetics — improved varieties are free for any farmer to use, save, reselect, and share. This prevents patent-encumbered seeds from restricting farmer seed-saving rights. The Open Source Seed License has been applied to tomatoes, lettuce, carrots, brassicas, and grains — over 100 varieties released. The Participatory Plant Breeding (PPB) model involves farmers directly in selection, ensuring adapted varieties for specific local conditions that formal breeding programs often miss." },
        { type: "note", tone: "warn", text: "Four companies (Bayer/Monsanto, Corteva, Syngenta/ChemChina, BASF) control approximately 60% of the global proprietary seed market. This consolidation narrows variety choices for minor crops and increases farmer dependence on annual seed purchases. Supporting public breeding programs and community seed banks maintains genetic diversity and farmer autonomy." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "CGIAR — Cultivating Resilience with Climate-Smart Seeds",
              url: "https://www.cgiar.org/news-events/news/cultivating-resilience-in-east-and-southern-africa-through-climate-smart-seeds",
              note: "Field evidence that climate-smart seeds boost resilience and cut chemical inputs.",
            },
            {
              label: "ICARDA — Climate Smart Crops",
              url: "https://icarda.org/research/climate-smart-crops",
              note: "Drought/heat-tolerant wheat, barley and legume varieties for stressed environments.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many seed samples does the Svalbard Global Seed Vault store as of 2024?", options: ["500,000 samples covering major crops only", "1.1 million+ samples from virtually every country", "10 million+ including all wild plant species", "100,000 samples from a few countries"], answerIndex: 1 },
          { question: "What is the Open Source Seed Initiative and why does it matter?", options: ["A laboratory seed testing standard", "A seed company competing with major corporations", "A movement keeping improved seed varieties freely available for all farmers to use, save, and share", "A government seed certification program"], answerIndex: 2 },
          { question: "How does the Sub1 flood-tolerant rice gene help farmers in flood-prone regions?", options: ["It repels floodwater through root action", "It only works in greenhouses", "It makes rice grow faster to avoid flooding season", "It enables rice to survive 2+ weeks of complete submergence"], answerIndex: 3 },
          { question: "What percentage of the global proprietary seed market is controlled by the top four companies?", options: ["About 20%", "About 40%", "About 60%", "About 80%"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Seed Testing, Quality Standards & Certification",
      objectives: [
        "Remember — the standard seed-quality tests (germination, purity, vigor).",
        "Understand — how certification standards protect buyers.",
        "Apply — sample and submit seed for testing correctly.",
        "Evaluate — read a lab report and decide whether to accept a seed lot.",
      ],
      content: [
        { type: "paragraph", text: "Four laboratory tests define seed quality worldwide: purity analysis (separating seed lot into pure seed, other crop seed, weed seed, and inert matter), germination percentage (standardized 400-seed test on blotted paper at controlled temperature — results reported as percent normal seedlings), vigor testing (accelerated aging, cold test, or electrical conductivity — predicting field performance under stress), and health testing (blotter or agar plate methods detecting seed-borne pathogens like Fusarium, Alternaria, or Phoma)."},
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=72We3Bck0PA",
          caption: "OECD Seed Schemes explained — seed certification and the global seed trade.",
          summary: "An explainer on the OECD Seed Schemes for seed certification. It covers how certified seed moves in the global seed trade.",
        },
        { type: "code", text: "SEED TESTING PROTOCOLS\n=======================\n\n1. PURITY ANALYSIS (ISTA Method)\n   Sample: 10-25g (depends on seed size)\n   Sort into 4 fractions:\n   - Pure seed: normal, whole seeds of labeled species\n   - Other crop seed: different crop species\n   - Weed seed: any weed species\n   - Inert matter: chaff, stones, broken seeds\n   Report: % purity (e.g., 99.2% pure seed)\n\n2. GERMINATION TEST (Standard Paper Method)\n   Sample: 4 x 100 seeds = 400 seeds total\n   Substrate: moist blotted paper or agar\n   Temperature: species-specific (20-30C)\n   Duration: 5-14 days (by species)\n   Count: normal, abnormal, dead, dormant\n   Report: % normal seedlings (e.g., 94%)\n\n3. VIGOR TESTS\n   Accelerated Aging: 41C, 100% RH for 48-72 hrs\n     then germinate — simulates poor storage\n   Cold Test: 10C for 5-7 days then 25C for 3 days\n     — simulates cold planting conditions\n   Electrical Conductivity: soak seeds 24 hrs,\n     measure water conductivity — high EC =\n     membrane damage = low vigor\n\n4. HEALTH TEST\n   Blotter Method: 400 seeds on moist blotters,\n     incubate 5-7 days, examine for fungal growth\n   Agar Plating: seed placed on PDA or WA medium,\n     colonies identified by morphology or PCR\n   Report: % infected seeds per pathogen species" },
        { type: "paragraph", text: "Certification systems create trust across international borders. The OECD Seed Schemes harmonize seed certification across 60+ member countries, enabling seed trade while maintaining varietal integrity. The seed class chain — breeder → foundation → registered → certified — ensures traceability. Each generation multiplies volume (1 kg breeder seed becomes 500+ kg certified seed) but increases genetic drift risk, so quality monitoring tightens at each multiplication step." },
        { type: "code", text: "SEED CERTIFICATION CLASS CHAIN\n==============================\n\nBreeder Seed (class 0)\n  Source: Original variety developer\n  Purity: >99.9%\n  Volume: grams to kilograms\n  Use: Multiply to foundation\n\nFoundation Seed (class 1)\n  Source: Licensed grower from breeder seed\n  Purity: >99.5%\n  Volume: 10s of kg to tons\n  Use: Multiply to registered\n\nRegistered Seed (class 2)\n  Source: Licensed grower from foundation\n  Purity: >99.0%\n  Volume: tons to 100s of tons\n  Use: Multiply to certified\n\nCertified Seed (class 3) — SOLD TO FARMERS\n  Source: Licensed grower from registered\n  Purity: >98.0%\n  Volume: 100s of tons\n  Use: Direct planting\n\nEach generation adds cost ($0.50-2.00/kg increase)\nbut maintains genetic identity through field inspections,\nDNA fingerprinting, and grow-out verification." },
        { type: "paragraph", text: "Practical grower checks without a laboratory: The ragdoll test (roll 100 seeds in moist paper towels, count germination at day 5-7) costs virtually nothing and gives reliable results. The float test (place seeds in saltwater — 1 tbsp salt per cup water) separates dense, viable seeds from hollow, non-viable ones. Tetrazolium staining (soak seeds in 1% TZ solution — living tissue turns red, dead stays white) reveals embryo viability within 24 hours. Always test stored seed before committing a growing season to it." },
        { type: "note", tone: "info", text: "The most common cause of poor field emergence despite high germination test results is low vigor. A seed lot can test 95% germination in the warm, moist lab but only 60% emerge in cold, wet field soil. Always request vigor test results (accelerated aging or cold test) in addition to standard germination for planning planting rates." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA AMS — Seed Testing Program (ISTA accreditation)",
              url: "https://www.ams.usda.gov/services/seed-testing/apply",
              note: "Official path to ISTA-accredited seed testing labs.",
            },
            {
              label: "ISTA — International Rules for Seed Testing",
              url: "https://www.seedtest.org/en/publications/international-rules-seed-testing.html",
              note: "The global standard behind germination, purity and sampling rules (also used in Course 27).",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does seed vigor measure that standard germination tests do not?", options: ["Speed and uniformity of emergence, especially under environmental stress conditions", "Whether the seed is organic or conventional", "The expected market price of the crop", "Seed color and size"], answerIndex: 0 },
          { question: "What does certified seed guarantee to farmers?", options: ["The highest possible yield in all conditions", "Genetic identity and varietal purity through a tracked multiplication chain", "Organic certification and pesticide-free status", "Lifetime seed supply from the same variety"], answerIndex: 1 },
          { question: "What is the most practical seed viability test a farmer can perform without laboratory equipment?", options: ["Burning seeds and observing flame color", "DNA sequencing of each seed", "The ragdoll test — 100 seeds in moist paper towels, counting germination at day 5-7", "Microscopic examination of seed embryo"], answerIndex: 2 },
          { question: "Why can a seed lot test 95% germination in the lab but only 60% emerge in cold field soil?", options: ["Cold soil kills all seeds equally", "The farmer planted the seeds upside down", "The lab test is always wrong", "Lab germination measures potential under ideal conditions, while field emergence depends on vigor under stress"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Hybrid Seed Production & Breeding Techniques",
      objectives: [
        "Understand — the biology and logistics of hybrid seed production.",
        "Apply — plan pollination control (isolation, emasculation, male sterility).",
        "Analyze — troubleshoot low hybrid seed set and purity.",
        "Create — a production schedule for a hybrid seed crop.",
      ],
      content: [
        { type: "paragraph", text: "F1 hybrid seed production is one of agriculture's most precise operations. The goal: cross two genetically distinct inbred parent lines to produce F1 hybrid seed with maximum heterosis (hybrid vigor). The constraint: female parent lines must not self-pollinate — so breeders use three systems: cytoplasmic male sterility (CMS, using a non-functional pollen gene inherited through the mother), genetic male sterility (GMS, a nuclear gene causing pollen abortion), or hand emasculation (removing anthers by hand in crops like tomato and rice). Each system has tradeoffs in cost, reliability, and genetic constraints." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=If8OspxeqjU",
          caption: "Hybrid seed production basics.",
          summary: "A video on hybrid seed production basics. It explains how hybrid seed is produced.",
        },
        { type: "code", text: "HYBRID SEED PRODUCTION SYSTEMS\n================================\n\nSystem          | Mechanism        | Cost   | Reliability | Crops\n----------------|------------------|--------|-------------|---------------\nCMS (Cytoplasmic| Mitochondrial    | Low    | High        | Rice, maize,\nMale Sterility) | gene + restorer  |        |             | sorghum, sunflower\nGMS (Genetic    | Nuclear recessive| Low    | Medium      | Rice, onion,\nMale Sterility) | gene             |        | (segregates)| tomato\nHand Emasculation| Manual removal  | High   | Very High   | Tomato, rice,\n                | of anthers       |        | (but slow)  | peppers\nSTA (Staminate  | Genetic male     | Medium | High        | Hybrid lettuce,\nApetalous)      | sterility + no   |        |             | brassicas\npollen parents  | petals on male   |        |             |\n\nF2 Segregation Problem:\n  F1 hybrid = uniform, high vigor, predictable\n  F2 (saved seed) = all different, 25-50% yield loss\n  Example: F1 corn yields 120 bu/acre\n           F2 from saved seed yields 60-85 bu/acre\n  This is why hybrid seed companies sell new seed yearly\n  and farmers cannot economically replant saved hybrid seed." },
        { type: "paragraph", text: "Modern breeding stacks multiple techniques to accelerate improvement: Marker-assisted backcrossing (MABC) transfers a single gene (like disease resistance) from a donor parent into an elite variety in 2-3 generations instead of 6-8. Doubled haploid (DH) technology produces completely homozygous lines in one generation by doubling chromosomes of haploid tissue — eliminating 5-6 years of self-pollination. Speed breeding uses extended photoperiods (22 hours light) and controlled environments to achieve 4-6 generations per year instead of 1-2, compressing the breeding cycle dramatically." },
        { type: "code", text: "SPEED BREEDING PROTOCOL\n========================\n\nEnvironment:\n  Light period: 22 hours light / 2 hours dark\n  Light intensity: 400-600 umol/m2/s (LED panels)\n  Temperature: 22C day / 17C night\n  Humidity: 50-70%\n  CO2: ambient or enriched to 800-1000 ppm\n\nGenerations per year by crop:\n  Wheat:      6 generations (vs 1-2 field)\n  Barley:     6 generations\n  Chickpea:   4 generations\n  Canola:     4-5 generations\n  Rice:       4-5 generations\n\nImpact on breeding timeline:\n  Traditional: 10-12 years to release variety\n  Speed breeding + MAS: 3-4 years to release\n  Speed breeding + MAS + DH: 2-3 years\n\nEnergy cost: ~$2,000-5,000/year for LED growth room\nROI: Breeding cycle shortened by 60-75%\n     = $500K-2M savings per variety development" },
        { type: "paragraph", text: "CRISPR editing is accelerating trait improvement by enabling precise, targeted modifications without linkage drag (unwanted genes near the target gene that come along in conventional crossing). Disease-susceptibility genes can be knocked out in months rather than years of backcrossing. Quality traits (oil profile, starch composition, allergen removal) can be fine-tuned at single-nucleotide resolution. The key regulatory distinction: gene-edited crops without foreign DNA inserts are increasingly exempt from GMO regulation in the US, Brazil, Argentina, Japan, and Australia — though the EU currently classifies them as GMO pending regulatory reform." },
        { type: "note", tone: "warn", text: "Farmers saving F1 hybrid seed for replanting will experience 25-50% yield loss in the F2 generation due to genetic segregation. This is not a marketing claim — it is Mendelian genetics. The uniformity and vigor of F1 hybrids disappear when their inbred parent genes separate and recombine unpredictably in the next generation." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Vasupalli 2025 — Advances in Male Sterility for Hybrid Seed (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11835859/",
              note: "How CMS and other male-sterility systems make commercial F1 hybrids possible.",
            },
            {
              label: "Iowa State — Cytoplasmic Male Sterility Review (hybrid seed)",
              url: "https://dr.lib.iastate.edu/bitstreams/e927a1ad-cd75-49d1-b546-3cc6614c5389/download",
              note: "Comprehensive review of CMS in hybrid seed production and heterosis.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why cannot farmers economically save and replant F1 hybrid seed?", options: ["The F2 generation segregates unpredictably, losing the uniformity and hybrid vigor of the F1", "Hybrid seeds have a chemical coating that prevents replanting", "The seeds physically cannot germinate a second time", "It is illegal in all countries"], answerIndex: 0 },
          { question: "What advantage do doubled haploid (DH) techniques offer in breeding programs?", options: ["They produce larger seeds with more nutrients", "They create completely homozygous pure breeding lines in one generation instead of 5-6 years of selfing", "They automatically create hybrid varieties", "They eliminate the need for DNA analysis"], answerIndex: 1 },
          { question: "How does speed breeding compress the crop improvement timeline?", options: ["By genetically modifying plants to grow faster", "By using stronger fertilizers in the field", "By using extended photoperiods (22 hours light) and controlled environments to achieve 4-6 generations per year", "By skipping field trials entirely"], answerIndex: 2 },
          { question: "What is the key regulatory distinction between CRISPR-edited crops and traditional transgenic GMOs?", options: ["There is no regulatory difference anywhere in the world", "CRISPR crops are always classified as organic", "CRISPR is always more strictly regulated", "CRISPR edits without foreign DNA inserts are increasingly exempt from GMO regulation in many countries"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Seed Storage, Germplasm & Supply Resilience",
      objectives: [
        "Remember — the conditions that preserve seed viability (moisture, temperature, oxygen).",
        "Understand — why genebanks and farmer varieties matter for resilience.",
        "Apply — store seed with correct moisture and temperature protocols.",
        "Evaluate — design a germplasm conservation strategy for a community or region.",
      ],
      content: [
        { type: "paragraph", text: "Seed longevity follows two fundamental equations: Harrington's rule of thumb states that seed life doubles for every 1% decrease in moisture content (within the 5-25% range) and doubles for every 5°C decrease in storage temperature. The ellipse equation (Ellis and Roberts) provides more precise modeling of seed survival curves. Orthodox seeds (most crop species) tolerate drying and cold storage — rice wheat, maize, beans, tomato. Recalcitrant seeds (cocoa, mango, avocado, coconut) lose viability when dried below 20-30% moisture and cannot survive freezing — requiring fundamentally different conservation strategies." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=MFp5xMXOL30",
          caption: "Inside the IITA genebank — seed storage and germplasm.",
          summary: "A look inside the IITA genebank. It shows how seeds are stored and how germplasm is kept for future use.",
        },
        { type: "code", text: "SEED LONGEVITY BY STORAGE CONDITIONS\n=====================================\n\nHarrington's Rule of Thumb:\n  Seed life doubles for every 1% decrease in moisture\n  Seed life doubles for every 5C decrease in temperature\n\nApproximate storage life by conditions (wheat example):\n\nStorage Condition        | Moisture | Temp  | Expected Life\n------------------------|----------|-------|----------------\nBarn (hot, humid)       | 14%      | 30C   | 6-12 months\nFarm shed               | 12%      | 20C   | 2-4 years\nCool room               | 10%      | 15C   | 5-8 years\nFridge                   | 8%       | 5C    | 15-25 years\nGene bank freezer        | 5-7%     | -18C  | 50-100+ years\nSvalbard vault           | 5-7%     | -18C  | Centuries?\n\nMoisture-Temperature Interaction:\n  At 14% moisture + 30C: VERY short life (mold risk)\n  At 14% moisture + 5C: Moderate life (slow aging)\n  At 7% moisture + 30C: Moderate life (slow aging)\n  At 7% moisture + 5C: VERY long life (optimal)\n\nRecalcitrant seeds (mango, cocoa, avocado):\n  Cannot dry below 20-30% moisture without death\n  Cannot freeze without ice crystal damage\n  Solution: Store moist at 15-20C (weeks to months)\n  Or cryopreserve embryonic axes in liquid nitrogen" },
        { type: "paragraph", text: "Gene banks operate on three scales: global backup (Svalbard Seed Vault — 1.1 million+ accessions from 100+ countries, stored at -18°C in permafrost for centuries of security), international active collections (CGIAR centers maintaining 750,000+ crop accessions for immediate use in breeding programs), and national collections (USDA-GRIN with 600,000+ accessions, INRA France, NBPGR India — each maintaining country-specific diversity). The key principle: duplicate, duplicate, duplicate. Every important accession is stored in at least three geographically separated locations to protect against war, natural disaster, or equipment failure." },
        { type: "code", text: "GLOBAL GERMPLASM INFRASTRUCTURE\n=================================\n\nLocation/Network          | Accessions | Crops Focus    | Status\n--------------------------|------------|----------------|----------\nSvalbard Global Vault     | 1,150,000+ | All crops      | Backup only\nIRRI (Philippines)        | 132,768    | Rice           | Active\nCIMMYT (Mexico)           | 170,000+   | Maize, Wheat   | Active\nICRISAT (India)           | 128,472    | Sorghum, Millet| Active\nCIFOR/ICRAF (Kenya)      | 50,000+    | Forest trees   | Active\nCIAT (Colombia)           | 65,000+    | Cassava, Bean  | Active\nUSDA-GRIN (USA)           | 600,000+   | All US crops   | Active\nNBPGR (India)             | 500,000+   | Indian crops   | Active\n\nConservation methods:\n  Ex situ (gene banks):  Dry seeds in freezers\n  In situ (on-farm):     Farmer-maintained populations\n  Community seed banks:  Local preservation + knowledge\n  DNA banks:             Extracted DNA for genomics\n  Cryopreservation:      Liquid nitrogen for recalcitrant\n                         species (embryonic axes, pollen)" },
        { type: "paragraph", text: "Supply chain resilience is increasingly important as seed industry consolidation narrows variety choices. Four companies (Bayer, Corteva, Syngenta, BASF) control approximately 60% of global proprietary seed sales. This consolidation means fewer varieties adapted to minor crops, marginal environments, and smallholder farming systems. Resilience strategies include: supporting public breeding programs at land-grant universities, participating in Participatory Plant Breeding (PPB) programs where farmers co-select varieties for local conditions, maintaining on-farm seed saving networks for open-pollinated varieties, and engaging with community seed banks that preserve locally adapted landraces alongside modern varieties." },
        { type: "note", tone: "info", text: "The most practical step any farmer can take for seed supply resilience is to learn proper seed saving for open-pollinated varieties. Saving seed from your best plants each year creates locally adapted populations over 3-5 generations — a form of on-farm breeding that formal programs cannot replicate because they lack your specific microclimate and soil conditions." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Genebank Standards for Plant Genetic Resources",
              url: "https://www.fao.org/agriculture/crops/thematic-sitemap/theme/seeds-pgr/gbs/en/",
              note: "The reference for orthodox-seed drying, storage, viability monitoring and regeneration.",
            },
            {
              label: "Center for Plant Conservation — Orthodox, Intermediate & Recalcitrant Seed",
              url: "https://saveplants.org/best-practices/difference-between-orthodox-intermediate-and-recalcitrant-seed/",
              note: "Clear explanation of the three seed-storage behavior categories.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "According to Harrington's rule of thumb, how does reducing seed moisture content affect storage life?", options: ["Each 1% reduction in moisture content roughly doubles the seed's storage lifespan", "Moisture content has no effect on storage life", "Seeds store better at higher moisture content", "Only temperature matters for seed storage"], answerIndex: 0 },
          { question: "What is the critical difference between orthodox and recalcitrant seeds for conservation?", options: ["Orthodox seeds are larger than recalcitrant seeds", "Orthodox seeds tolerate drying and cold storage; recalcitrant seeds die when dried below 20-30% moisture", "Recalcitrant seeds last longer in storage", "There is no meaningful difference between the two types"], answerIndex: 1 },
          { question: "Why do gene banks store important seed accessions in at least three geographically separated locations?", options: ["To speed up distribution to farmers", "To keep seeds fresher through better climate control", "To protect against catastrophic loss from war, natural disaster, or equipment failure at any single site", "Because different locations have different storage laws"], answerIndex: 2 },
          { question: "What is the most practical step a farmer can take for seed supply resilience?", options: ["Store all seeds in the freezer regardless of species", "Buy new certified seed from a different company each year", "Import all seeds from international companies", "Learn proper seed saving for open-pollinated varieties and maintain locally adapted populations"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    }
  ]
};
