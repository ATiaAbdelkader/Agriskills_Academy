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
 * Course 29: Agricultural Biotechnology & GMOs
 * Based on GrowNextGen curriculum
 */

export const extraCourse29: ExtraCourse = {
  title: "Agricultural Biotechnology & GMOs",
  description:
    "Understand the science behind genetic engineering, GMO crops, and modern agricultural biotechnology. Explore evidence-based benefits and risks, regulatory frameworks, and future technologies.",
  category: "Crops & Plant Health",
  priceCents: 0,
  durationMinutes: 38,
  order: 29,
  instructor: "Dr. Amara Osei",
  instructorTitle: "Senior Agronomist",
  modules: [
    {
      title: "Introduction to Genetics & Biotechnology",
      objectives: [
        "Remember — recall the four eras of agricultural genetics and their key discoveries.",
        "Understand — explain the difference between traditional breeding, genetic engineering, and gene editing.",
        "Apply — compare the time, cost, and regulation of the three modification routes for a crop.",
        "Analyze — trace how a change in DNA becomes a change in trait through the central dogma.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agricultural genetics has progressed through four revolutionary eras: Mendel (1866) discovered that traits are inherited as discrete units (genes) through mathematical analysis of pea crosses — his work went unnoticed for 34 years until rediscovered in 1900. Watson and Crick (1953) revealed DNA's double-helix structure, explaining how genetic information is stored and copied. PCR technology (1983, Kary Mullis) enabled scientists to amplify specific DNA segments millions of times in hours, making gene identification possible. CRISPR-Cas9 (2012, Doudna and Charpentier) created precision gene editing tools that work in any organism, at a fraction of previous costs. Each breakthrough built on the last and transformed agricultural possibilities.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Q18B3Cg5cGY",
          caption: "Agricultural biotechnology \u2014 genetics and the path to sustainable farming.",
          summary: "An introduction to agricultural biotechnology and genetics. It shows how biotech tools can support more sustainable farming.",
        },
        {
          type: "paragraph",
          text: "The distinction between traditional breeding, genetic engineering, and gene editing is fundamental. Traditional breeding crosses thousands of genes randomly — when you cross two wheat varieties, you shuffle 30,000+ genes and select offspring with desirable combinations. This takes 5-15 years per variety because of backcrossing requirements. Genetic engineering transfers a single identified gene from one species to another with precision — but requires extensive regulatory review. CRISPR gene editing modifies existing genes within a species' own genome without introducing foreign DNA — this is faster (1-3 years), cheaper ($100-1,000 vs $100M+), and in many countries, not regulated as a GMO.",
        },
        {
          type: "paragraph",
          text: "DNA is a molecular alphabet with four letters: adenine (A), thymine (T), guanine (G), and cytosine (C). These always pair the same way — A with T, G with C — forming the rungs of the double helix. A gene is a sequence of thousands of these base pairs that encodes a specific protein. The human genome contains 3 billion base pairs across 20,000-25,000 genes. Crop genomes vary enormously: rice has 430 million base pairs, wheat has 17 billion (six copies of each chromosome), and potato has 840 million. The central dogma: DNA → RNA → protein → trait. Changing DNA changes proteins, which changes traits.",
        },
        {
          type: "note",
          tone: "info",
          text: "Genetic engineering has been used in agriculture since 1994, when the Flavr Savr tomato became the first commercially grown GMO food. It was engineered for delayed ripening by suppressing the polygalacturonase enzyme. The tomato was on the market for only 3 years before being withdrawn for commercial reasons (poor flavor, difficult harvest) — but the science was sound and opened the door for all subsequent GMO crops.",
        },
        {
          type: "code",
          text: "Timeline of Agricultural Genetics Milestones:\n──────────────────────────────────────────────────────\nYear  Milestone                          Impact\n──────────────────────────────────────────────────────\n1866  Mendel's pea experiments           Laws of inheritance\n1900  Rediscovery of Mendel              Birth of genetics\n1910  Morgan's fruit fly work            Chromosome theory\n1953  Watson & Crick: DNA structure      Molecular biology\n1966  Genetic code deciphered             DNA → protein\n1973  First recombinant DNA              Genetic engineering\n1983  PCR invention                      DNA amplification\n1994  Flavr Savr tomato                  First commercial GMO\n1996  Bt corn & Roundup Ready soybean    Trait stacking\n2012  CRISPR-Cas9                        Precision gene editing\n2020  Nobel Prize: Doudna & Charpentier   Gene editing recognition\n──────────────────────────────────────────────────────\n\nComparison of Modification Approaches:\nMethod           Genes Changed  Time    Cost       Regulation\n─────────────────────────────────────────────────────────────\nTraditional      1000s random   5-15y   Low        Light\nGen. Engineering 1-5 specific   10-15y  $100M+     Heavy\nCRISPR Editing   1-5 precise    1-3y    $100-1K    Variable*",
        },
        {
          type: "list",
          items: [
            "Mendel (1866) discovered inheritance patterns — his work was ignored for 34 years before rediscovery.",
            "Traditional breeding crosses thousands of genes randomly over 5-15 years per variety.",
            "Genetic engineering transfers specific genes between species in 10-15 years with $100M+ cost.",
            "CRISPR edits existing genes without foreign DNA in 1-3 years for $100-1,000.",
            "DNA's four base pairs (A-T, G-C) encode all traits through the DNA → RNA → protein pathway.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA - Agricultural Biotechnology FAQs",
            url: "https://www.usda.gov/farming-and-ranching/plants-and-crops/biotechnology/biotechnology-faqs",
            note: "Plain-language answers on what biotechnology is and how it differs from traditional breeding.",
          },
          {
            label: "USDA NIFA - Plant Breeding",
            url: "https://www.nifa.usda.gov/topics/plant-breeding",
            note: "How breeders maximize positive genetic traits - the foundation biotech builds on.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Genetics Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why did Mendel's work go unnoticed for 34 years after publication?",
              options: [
                "The scientific community was not yet ready to understand statistical inheritance patterns",
                "He deliberately hid his results",
                "His work was destroyed in a fire",
                "He published in a secret journal",
              ],
              answerIndex: 0,
            },
            {
              question: "What makes CRISPR fundamentally different from traditional GMO development?",
              options: [
                "CRISPR works only on plants, while GMO works on animals too",
                "CRISPR edits existing genes within a species' own genome without introducing foreign DNA",
                "CRISPR is always more effective than GMO",
                "CRISPR requires no laboratory equipment",
              ],
              answerIndex: 1,
            },
            {
              question: "Why does the wheat genome (17 billion base pairs) complicate genetic engineering compared to rice (430 million)?",
              options: [
                "Wheat cannot be grown in laboratories",
                "Wheat genes are arranged differently",
                "Wheat has six copies of each chromosome, making it harder to target specific genes",
                "Rice has more beneficial genes",
              ],
              answerIndex: 2,
            },
            {
              question: "What was the first commercially grown GMO food and why was it withdrawn?",
              options: [
                "Golden Rice — regulatory delays",
                "Roundup Ready soybean — farmer complaints",
                "Bt corn — safety concerns",
                "Flavr Savr tomato — poor flavor and difficult harvest led to commercial failure",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "GMO Crops: Development & Science",
      objectives: [
        "Remember — list the stages of the GMO development pipeline.",
        "Understand — explain the mechanism behind Bt safety and the function of each major trait class.",
        "Apply — match a commercial GMO trait to the problem it solves.",
        "Analyze — estimate why a single trait costs $100M+ and what that means for crop choice.",
      ],
      content: [
        {
          type: "paragraph",
          text: "GMO development is a 10-15 year pipeline with eight critical stages: (1) Gene discovery — identifying a beneficial gene through genomic research, often comparing related species that differ in a desired trait; (2) Gene isolation — extracting the specific DNA sequence using PCR amplification; (3) Gene construct design — building a cassette with the gene, a promoter (switch that controls when/where the gene is active), and a selectable marker; (4) Transformation — inserting the construct into plant cells using either Agrobacterium tumefaciens (a natural gene-transfer bacterium) or biolistics (gene gun firing gold particles coated with DNA); (5) Regeneration — growing transformed cells into whole plants through tissue culture; (6) Selection — testing which plants successfully express the new trait; (7) Backcrossing — crossing transformed plants into elite varieties over 4-6 generations to recover 99% of the elite genome; (8) Regulatory review — 3-7 years of safety data submission to multiple agencies.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=JtkhHIG3nx4",
          caption: "How to make a genetically modified plant \u2014 the science behind GMO crops.",
          summary: "An explainer on how a genetically modified plant is made. It covers the steps scientists use to add a new trait to a crop.",
        },
        {
          type: "paragraph",
          text: "Major commercialized GMO traits fall into five categories: (1) Herbicide tolerance — Roundup Ready crops (soybean, corn, cotton, canola) contain a modified EPSPS enzyme that is unaffected by glyphosate, allowing weed control without crop damage. Used on 90%+ of US soybean and cotton acres. (2) Insect resistance — Bt crops produce Cry proteins (from Bacillus thuringiensis) that form crystals in the insect gut, binding to specific receptors and creating pores that cause lethal gut rupture. Different Cry proteins target different insect orders: Cry1Ab for Lepidoptera (caterpillars), Cry3Bb1 for Coleoptera (beetles). (3) Virus resistance — papaya ringspot virus coat protein gene inserted into papaya, preventing viral replication through RNA interference. Saved Hawaii's $17M papaya industry from complete destruction. (4) Drought tolerance — DroughtGard maize with cspB gene from Bacillus subtilis, providing 5-7% yield advantage under moderate drought. (5) Nutritional enhancement — Golden Rice engineered with psy gene (daffodil) and crtI gene (bacterium) to produce beta-carotene (pro-vitamin A), addressing deficiency that blinds 250,000-500,000 children annually.",
        },
        {
          type: "paragraph",
          text: "Bt protein safety for humans rests on three scientific pillars: (1) Specificity — Cry proteins bind only to receptors found in specific insect midgut epithelial cells, which humans completely lack; (2) Digestibility — Bt proteins are rapidly broken down by human stomach acid (pH 1.5-3.5) within seconds, unlike the alkaline insect gut (pH 8-10) where they remain active; (3) Precedent — humans have consumed natural Bt on organic produce (sprayed since 1920s) and in soil bacteria for millennia without harm. Over 3,000 studies across 25+ years of commercial cultivation confirm no evidence of harm from approved GMO foods.",
        },
        {
          type: "note",
          tone: "warn",
          text: "The regulatory pipeline for GMO crops is deliberately rigorous — a single GM trait can cost $100-150M and take 10-15 years to reach market. This high barrier protects consumers but also means only major commodity crops (corn, soybean, cotton, canola) receive GMO treatment, leaving many specialty crops without access to the technology.",
        },
        {
          type: "code",
          text: "GMO Crop Development Pipeline:\n──────────────────────────────────────────────────────\nStage              Time       Cost         Key Challenge\n──────────────────────────────────────────────────────\n1. Gene discovery  1-3 years  $1-5M        Finding the right gene\n2. Gene isolation  6 months   $50-100K     PCR amplification\n3. Construct build 3 months   $25-50K      Promoter selection\n4. Transformation  6-12 months $500K-1M    Efficiency (1-5%)\n5. Regeneration    6-12 months $200-500K   Tissue culture\n6. Selection       1-2 years  $500K-1M    Trait confirmation\n7. Backcrossing    4-6 years  $5-10M       Genome recovery\n8. Regulatory      3-7 years  $50-100M     Safety data\n──────────────────────────────────────────────────────\nTotal: 10-15 years, $100-150M to market\n\nBt Protein Safety Mechanisms:\n──────────────────────────────────────────────────────\nFeature         Insect Gut        Human Gut\n──────────────────────────────────────────────────────\npH              8-10 (alkaline)   1.5-3.5 (acidic)\nReceptors       Present           Absent\nBt protein fate Active hours      Destroyed in seconds\nResult          Pore formation    Complete digestion",
        },
        {
          type: "list",
          items: [
            "Bt crops produce Cry proteins that bind only to specific insect gut receptors — humans lack these receptors entirely.",
            "Golden Rice addresses vitamin A deficiency that blinds 250,000-500,000 children annually.",
            "A single GMO trait costs $100-150M and takes 10-15 years from gene discovery to market.",
            "Hawaii's papaya industry was saved from ringspot virus destruction through GMO virus resistance.",
            "Over 3,000 studies across 25+ years confirm no evidence of harm from approved GMO foods.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Ohioline HYG-5058 - Understanding Genetically Modified Foods",
            url: "https://ohioline.osu.edu/factsheet/HYG-5058",
            note: "How a GMO is made - gene insertion, what traits exist and how it differs from breeding.",
          },
          {
            label: "FDA - How GMOs Are Regulated in the United States",
            url: "https://www.fda.gov/food/agricultural-biotechnology/how-gmos-are-regulated-united-states",
            note: "The coordinated FDA/EPA/USDA oversight each engineered crop passes before market.",
          },
          ],
        },
        {
          type: "quiz",
          title: "GMO Science",
          passPercent: 60,
          questions: [
            {
              question: "Why do Bt proteins kill insects but are harmless to humans?",
              options: [
                "Humans lack the specific midgut receptors that Bt Cry proteins bind to, and stomach acid destroys them in seconds",
                "Only organic Bt crops are safe",
                "Bt proteins only work at very high concentrations",
                "Bt proteins are removed before harvest",
              ],
              answerIndex: 0,
            },
            {
              question: "What role does Agrobacterium tumefaciens play in GMO development?",
              options: [
                "It is a pest that GMO crops are designed to resist",
                "It is a natural bacterium that transfers DNA into plant cells — scientists harness this ability for gene insertion",
                "It produces the Bt protein in soil",
                "It is used to test GMO safety",
              ],
              answerIndex: 1,
            },
            {
              question: "What specific problem does Golden Rice solve?",
              options: [
                "Rice blast fungal disease",
                "Rice yield losses from flooding",
                "Vitamin A deficiency that blinds 250,000-500,000 children annually in developing countries",
                "Herbicide-resistant weeds in rice paddies",
              ],
              answerIndex: 2,
            },
            {
              question: "Why did the Flavr Savr tomato fail commercially despite being scientifically sound?",
              options: [
                "The FDA banned it",
                "Farmers refused to grow it",
                "It caused allergic reactions",
                "Poor flavor, difficult harvest, and competition from conventional tomatoes led to market withdrawal after 3 years",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Benefits and Risks of GMO Technology",
      objectives: [
        "Remember — recall the quantified environmental and economic benefits of GMO cultivation.",
        "Understand — explain each legitimate concern: resistant weeds, consolidation, patents, and gene flow.",
        "Apply — weigh benefits and risks for a specific crop and region.",
        "Evaluate — judge a GMO claim against the evidence behind it.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Quantified GMO benefits span three decades of commercial cultivation (1996-2025). Environmental: global pesticide use reduced by 8.3% (771.4 million kg of active ingredient) due primarily to Bt crops; herbicide-tolerant crops enabled a 30% reduction in tillage, decreasing soil erosion by an estimated 685 million tonnes annually and reducing fuel use by 34.4 million litres per year. Economic: farmers gained $150.1 billion cumulative income (72% in developing countries), with an average yield increase of 22% for Bt crops and 17% for herbicide-tolerant crops. The yield benefit is greatest in developing countries where access to alternative pest management is limited.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=7TmcXYp8xu4",
          caption: "Are GMOs good or bad? Benefits and risks of genetic engineering in food.",
          summary: "A video that asks whether GMOs are good or bad. It explains the benefits and risks of genetic engineering in food.",
        },
        {
          type: "paragraph",
          text: "Legitimate concerns deserve serious engagement: (1) Herbicide-resistant weeds — over-reliance on glyphosate with Roundup Ready crops has driven evolution of 50+ glyphosate-resistant weed species, forcing farmers to use older, more toxic herbicides like 2,4-D and dicamba; (2) Corporate consolidation — four companies (Bayer/Monsanto, Corteva, Syngenta/ChemChina, BASF) control 60%+ of global seed sales, raising prices and reducing farmer choice; (3) Patent restrictions — farmers cannot save and replant patented GMO seeds, creating dependency; (4) Gene flow — transgenes can move to wild relatives through pollen, potentially creating 'superweeds'; (5) Monoculture risk — genetic uniformity across millions of acres increases vulnerability to novel diseases.",
        },
        {
          type: "paragraph",
          text: "The scientific consensus on GMO safety is robust and consistent. Major organizations supporting GMO safety include: World Health Organization, American Medical Association, National Academies of Sciences, European Commission (after 25 years of research), American Association for the Advancement of Science, and the Royal Society. The 2016 National Academies comprehensive review examined 900+ studies and concluded: 'No substantiated evidence that foods from GE crops were less safe than foods from non-GE crops.' The European Commission's 10-year, €300M research program (2001-2010) involving 500+ independent groups reached the same conclusion.",
        },
        {
          type: "note",
          tone: "info",
          text: "The farmer choice issue is more nuanced than often presented. While patents prevent seed saving, non-GMO and organic seed markets are growing at 10-15% annually. In India, Bt cotton increased yields 30-40% but also increased input costs — the net benefit depends heavily on local conditions, access to credit, and farming knowledge. Technology alone is never sufficient; it requires supportive infrastructure.",
        },
        {
          type: "code",
          text: "GMO Impact Data (1996-2025):\n──────────────────────────────────────────────────────\nMetric                          Value\n──────────────────────────────────────────────────────\nGlobal pesticide reduction      771.4 million kg AI\nTillage reduction               30% on GM cropland\nSoil erosion prevented          685 million tonnes/year\nFuel saved                      34.4 million litres/year\nFarmer income gained            $150.1 billion cumulative\nYield increase (developing)     22% average (Bt crops)\nYield increase (developed)      17% average\nGlyphosate-resistant weed sp.   50+\nSeed industry concentration     4 companies = 60%+\n──────────────────────────────────────────────────────\n\nScientific Organizations Supporting GMO Safety:\n• World Health Organization (WHO)\n• American Medical Association (AMA)\n• National Academies of Sciences (US)\n• European Commission (25-year program)\n• American Assoc. for Advancement of Science\n• Royal Society (UK)\n• Brazilian National Biosafety Council\n• CODEX Alimentarius (UN food standards)",
        },
        {
          type: "list",
          items: [
            "Bt crops provide 20-30% yield increase on average, greatest benefit in developing countries.",
            "Global pesticide use reduced 771.4 million kg of active ingredient since 1996 with GMOs.",
            "50+ glyphosate-resistant weed species have evolved from over-reliance on Roundup Ready system.",
            "Four companies control 60%+ of global seed sales, raising concerns about farmer choice.",
            "Major scientific organizations consistently conclude approved GMOs are as safe as conventional foods.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "National Academies - Genetically Engineered Crops: Experiences and Prospects",
            url: "https://www.nationalacademies.org/news/genetically-engineered-crops-experiences-and-prospects-new-report",
            note: "The landmark evidence review of GE crop benefits, risks and regulation gaps.",
          },
          {
            label: "FDA - How GMO Crops Impact Our World",
            url: "https://www.fda.gov/food/agricultural-biotechnology/how-gmo-crops-impact-our-world",
            note: "What today's GMO crops are engineered to do and how that reaches the food supply.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Benefits & Risks",
          passPercent: 60,
          questions: [
            {
              question: "Why has the yield benefit of Bt crops been greater in developing countries than in developed countries?",
              options: [
                "Developing countries have limited access to alternative pest management tools, so Bt provides a larger comparative advantage",
                "Bt crops are not sold in developed countries",
                "Developing countries use less pesticide",
                "Developing countries have better soil",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the 'gene flow' concern with GMO crops?",
              options: [
                "GMO genes escape into the atmosphere",
                "Transgenes can move to wild relatives through pollen, potentially creating herbicide-resistant weeds",
                "GMO genes degrade in soil",
                "Gene flow only happens in laboratories",
              ],
              answerIndex: 1,
            },
            {
              question: "How long and how much did the European Commission spend researching GMO safety before concluding they are safe?",
              options: [
                "1 year, €1M",
                "5 years, €50M",
                "10 years, €300M involving 500+ independent research groups",
                "20 years, €1B",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the cumulative farmer income benefit from GMO crops globally (1996-2025)?",
              options: [
                "$500 billion",
                "$150.1 billion, with 72% going to developing-country farmers",
                "$50 billion",
                "$10 billion",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Gene Editing & CRISPR Technology",
      objectives: [
        "Remember — describe how CRISPR-Cas9 works step by step.",
        "Understand — explain why gene editing differs from transgenesis in cost and regulation.",
        "Apply — compare how different countries classify the same gene-edited crop.",
        "Analyze — decide when a gene knockout rather than an insertion is the right approach.",
      ],
      content: [
        {
          type: "paragraph",
          text: "CRISPR-Cas9 is adapted from a natural bacterial immune system. Bacteria store fragments of invading viral DNA in CRISPR arrays (Clustered Regularly Interspaced Short Palindromic Repeats) as molecular memory. When the same virus attacks again, the bacterium produces a guide RNA (gRNA) matching the viral DNA sequence, which directs the Cas9 enzyme — a molecular scissors — to cut the viral genome at that exact location, destroying it. Scientists realized in 2012 that this system could be programmed to cut any DNA sequence in any organism, revolutionizing genetics.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=5Ylk9-zAeyE",
          caption: "CRISPR gene editing \u2014 what it is and how it works in agriculture.",
          summary: "A short explainer on CRISPR gene editing. It explains what CRISPR is and how it can be used in agriculture.",
        },
        {
          type: "paragraph",
          text: "CRISPR works in three steps: (1) Design — scientists design a 20-nucleotide guide RNA complementary to the target gene sequence; (2) Cut — the Cas9 enzyme, guided by the RNA, binds to and cuts both strands of the target DNA at the precise location; (3) Repair — the cell's natural DNA repair system activates. If researchers provide a DNA template, the cell incorporates it during repair (gene insertion). If no template is provided, the cell's error-prone repair often creates small insertions or deletions that disable the gene (gene knockout). This simplicity and versatility explain why CRISPR has been adopted in virtually every biology laboratory worldwide.",
        },
        {
          type: "paragraph",
          text: "CRISPR vs traditional GMO comparison reveals why gene editing is transforming agriculture: Traditional GMO requires inserting foreign DNA from another species (transgenesis), takes 10-15 years and $100M+, faces heavy regulation in all countries, and is limited to major commodity crops. CRISPR can edit a plant's own genes without introducing foreign DNA (cisgenesis), takes 1-3 years and $100-1,000, faces lighter regulation in many countries (US, Japan, Brazil, Argentina treat non-transgenic edits as conventional breeding), and is accessible to small labs and public universities. CRISPR applications already in development include: disease-resistant cacao (fighting frosty pod rot), low-gluten wheat (for celiac sufferers), non-browning mushrooms, high-oleic soybeans, compact tomato plants, and powdery mildew-resistant wheat.",
        },
        {
          type: "note",
          tone: "info",
          text: "Regulatory divergence on gene editing is reshaping global agriculture. The US, Japan, Brazil, Argentina, Australia, and Colombia regulate gene edits without foreign DNA as conventional breeding (no GMO labeling or approval required). The EU initially treated all gene edits as GMOs but is moving toward lighter regulation. China approved gene-edited soybeans for food use in 2022. This regulatory patchwork means the same gene-edited crop may be classified differently in different countries.",
        },
        {
          type: "code",
          text: "CRISPR Mechanism — Step by Step:\n──────────────────────────────────────────────────────\n1. DESIGN: Scientist writes 20-nt guide RNA sequence\n   Example: 5'-ATCGATCGATCGATCGATCG-3' (matches target gene)\n\n2. DELIVER: Cas9 protein + guide RNA introduced to plant cell\n   Methods: Agrobacterium, gene gun, or protoplast transfection\n\n3. FIND: Cas9 scans DNA for PAM sequence (NGG)\n   When found adjacent to guide RNA match → locks on\n\n4. CUT: Cas9 makes double-strand break at target site\n   Result: Both DNA strands severed precisely\n\n5. REPAIR:\n   a) With template → Gene insertion/modification\n   b) Without template → Gene knockout (frameshift mutation)\n\nCRISPR vs GMO Comparison:\n──────────────────────────────────────────────────────\nFeature        Traditional GMO     CRISPR Gene Edit\n──────────────────────────────────────────────────────\nDNA source     Foreign species     Same species\nForeign DNA    Yes                 No (if knockout only)\nTime           10-15 years         1-3 years\nCost           $100M+              $100-1,000\nRegulation     Heavy (all countries) Light (US, Japan, etc.)\nAccessibility  Corporate labs only  University labs too\nTechnique      Agrobacterium/gun   Multiple delivery methods",
        },
        {
          type: "list",
          items: [
            "CRISPR was adapted from a natural bacterial immune system that stores viral DNA as molecular memory.",
            "CRISPR costs $100-1,000 vs $100M+ for traditional GMO development — a 100,000× cost reduction.",
            "CRISPR can edit genes without introducing foreign DNA, qualifying for lighter regulation in many countries.",
            "US, Japan, Brazil, and others treat non-transgenic CRISPR edits as conventional breeding, not GMO.",
            "CRISPR applications include disease-resistant cacao, low-gluten wheat, and compact tomato plants.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UF/IFAS HS1334 - CRISPR-Cas9 in Crops: Research, Regulation and Future Status",
            url: "https://ask.ifas.ufl.edu/publication/HS1334",
            note: "How CRISPR gene editing works in plants and the patchwork of global regulation around it.",
          },
          {
            label: "UC Davis CLEAR Center - What CRISPR Can Do for Agriculture",
            url: "https://clear.ucdavis.edu/explainers/what-crispr-can-do-agriculture-and-livestock-production",
            note: "Plain-language explainer: editing traits like disease resistance and nutrition without foreign DNA.",
          },
          ],
        },
        {
          type: "quiz",
          title: "CRISPR Technology",
          passPercent: 60,
          questions: [
            {
              question: "What is the PAM sequence and why is it essential for CRISPR function?",
              options: [
                "PAM is the bacterial protein that protects Cas9",
                "PAM is the guide RNA that directs Cas9 to the target",
                "PAM (NGG) is a short DNA motif that Cas9 must find adjacent to the target before cutting — without it, no cut occurs",
                "PAM is the repair template inserted after cutting",
              ],
              answerIndex: 2,
            },
            {
              question: "What happens when CRISPR cuts DNA without providing a repair template?",
              options: [
                "Nothing happens — the cell ignores the cut",
                "The gene duplicates itself",
                "The cell dies immediately",
                "The cell's error-prone repair creates small insertions or deletions that typically disable (knock out) the gene",
              ],
              answerIndex: 3,
            },
            {
              question: "Why does the EU regulate CRISPR gene edits differently than the US?",
              options: [
                "The EU applies a precautionary principle, initially treating all gene edits as GMOs regardless of whether foreign DNA is present",
                "CRISPR does not work in European crops",
                "The US has no regulations on gene editing",
                "The EU has better scientists",
              ],
              answerIndex: 0,
            },
            {
              question: "What practical agricultural application of CRISPR is currently in development for cacao?",
              options: [
                "Faster-growing cacao trees",
                "Disease-resistant cacao to fight frosty pod rot, which destroys 30-40% of global production",
                "Cacao with higher caffeine content",
                "Cacao that grows in cold climates",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Future of Agricultural Biotechnology",
      objectives: [
        "Remember — name the emerging biotechnologies reshaping agriculture.",
        "Understand — explain the mechanism and potential of engineered nitrogen fixation in cereals.",
        "Apply — assess which emerging technology matters most for a given farming challenge.",
        "Evaluate — debate the ethics and governance questions raised by gene drives.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Five emerging technologies will reshape agriculture in the next 20 years: (1) Synthetic biology — designing entirely new biological functions from standardized genetic parts, like engineering microbes that produce nitrogen fertilizer from air, potentially eliminating the need for synthetic nitrogen in non-legume crops; (2) Gene drives — CRISPR-based systems that spread engineered traits through wild populations at super-Mendelian rates (>50%), offering tools to control invasive species and disease vectors (mosquitoes), but raising profound ethical questions about irreversibility and ecosystem effects; (3) RNA interference (RNAi) — spraying double-stranded RNA that silences essential genes in target pests, with species specificity far greater than any chemical pesticide; (4) Speed breeding — using extended photoperiods (22-hour days) and controlled environments to grow 6 generations of wheat per year instead of 1-2, collapsing variety development timelines; (5) Genomic selection — using genome-wide markers to predict breeding values without field trials, reducing selection cycles from years to weeks.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vnAjbc_Hxjo",
          caption: "Is gene editing the future of farming? CRISPR and the future of crop breeding.",
          summary: "A look at whether gene editing is the future of farming. It covers how CRISPR and new breeding tools could change crop breeding.",
        },
        {
          type: "paragraph",
          text: "Climate adaptation biotechnology is already producing results. The SUB1 gene, discovered in a traditional Indian rice variety, enables rice to survive complete submergence for up to 2 weeks — critical for 6 million hectares of flood-prone rice land in South and Southeast Asia. Water-efficient maize (WEMA) combining conventional breeding with transgenic drought tolerance has been released in 13 African countries. Salt-tolerant rice varieties using the SKC1 gene can grow in soils with 30% seawater salinity, potentially reclaiming 1 billion hectares of salt-affected land worldwide. Heat-tolerant wheat using the TaHsfA6f gene maintains yield at temperatures 3-4°C above current tolerance limits.",
        },
        {
          type: "paragraph",
          text: "The most transformative potential breakthrough is engineering nitrogen fixation in non-legume crops. Currently, only legumes (beans, peas, clover) host Rhizobium bacteria that convert atmospheric N₂ into plant-available ammonium. If cereal crops (corn, wheat, rice) could fix their own nitrogen, it would reduce the $80 billion global nitrogen fertilizer market, cut greenhouse gas emissions from fertilizer production (1.5% of global CO₂), and eliminate nitrate pollution of waterways. Research teams at UC Davis, MIT, and the John Innes Centre have made significant progress — transferring nitrogenase gene clusters into plant cells and engineering synthetic root nodules on cereal roots. Commercialization is likely 10-15 years away.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Gene drives present an unprecedented ethical dilemma: unlike all previous genetic technologies, gene drives are designed to spread through wild populations and cannot be recalled once released. A gene drive to eliminate malaria-carrying mosquitoes could save 600,000 lives annually, but could also disrupt ecosystems where mosquitoes serve as pollinators and food sources. International governance frameworks are still being developed — no country has yet approved an environmental release.",
        },
        {
          type: "code",
          text: "Emerging Ag Biotechnology Timeline:\n──────────────────────────────────────────────────────\nTechnology          Current Status     Potential Impact\n──────────────────────────────────────────────────────\nSynthetic biology   Research phase     N₂ fixation in cereals\nGene drives          Lab only           Invasive species control\nRNAi sprays          Commercializing    Species-specific pest mgmt\nSpeed breeding       Deployed           6 generations/year\nGenomic selection    Mainstream         50% faster breeding\nSUB1 flood rice      Released           6M ha protected\nDrought maize        Released (Africa)  13 countries\nSalt-tolerant rice   Advanced trials    1B ha potential\n──────────────────────────────────────────────────────\n\nClimate Adaptation Crops Already Released:\nCrop         Trait              Gene     Benefit\n──────────────────────────────────────────────────\nRice         Flood tolerance    SUB1     Survive 2 weeks submerged\nMaize        Drought tolerance  wcs120   5-7% yield advantage\nWheat        Heat tolerance     TaHsfA6f +3-4°C tolerance\nRice         Salt tolerance     SKC1     Grow in 30% seawater\nMaize        Nitrogen use       CspB     10-15% less N needed",
        },
        {
          type: "list",
          items: [
            "The SUB1 gene enables rice to survive 2 weeks underwater, protecting 6 million hectares of flood-prone farmland.",
            "Engineering nitrogen fixation in non-legumes could reduce the $80B global fertilizer market and cut 1.5% of global CO₂ emissions.",
            "Speed breeding enables 6 wheat generations per year instead of 1-2, collapsing variety development timelines.",
            "RNAi sprays offer species-specific pest control with specificity far greater than any chemical pesticide.",
            "Gene drives can spread traits through wild populations — saving 600,000 lives from malaria annually, but ecosystem effects are unknown.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "FAO - Agricultural Biotechnology to 2030",
            url: "https://www.fao.org/4/y4252e/y4252e13a.htm",
            note: "FAO outlook on biotechnology potential, risks and likely benefits over the coming decades.",
          },
          {
            label: "Agricultural Biotechnology for Sustainable Food Security (open access)",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9881846/",
            note: "Review of where genome editing, speed breeding and biotech are heading next.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Future Biotechnology",
          passPercent: 60,
          questions: [
            {
              question: "Why is engineering nitrogen fixation in cereal crops considered so transformative?",
              options: [
                "It would increase cereal protein content",
                "It would make cereals grow faster",
                "It could reduce the $80B fertilizer market, cut 1.5% of global CO₂ emissions, and eliminate nitrate water pollution",
                "It would make cereals taste better",
              ],
              answerIndex: 2,
            },
            {
              question: "What makes gene drives fundamentally different from all previous agricultural biotechnologies?",
              options: [
                "They are cheaper than CRISPR",
                "They have been approved for environmental release worldwide",
                "They work only in insects",
                "They are designed to spread through wild populations and cannot be recalled once released, unlike contained technologies",
              ],
              answerIndex: 3,
            },
            {
              question: "How does speed breeding accelerate crop improvement?",
              options: [
                "Extended photoperiods (22-hour days) and controlled environments enable 6 wheat generations per year instead of 1-2",
                "It uses genetic modification",
                "It eliminates the need for field trials",
                "It uses more fertilizer",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the potential global impact of salt-tolerant rice using the SKC1 gene?",
              options: [
                "Improved taste in coastal areas",
                "Reclaiming up to 1 billion hectares of salt-affected land worldwide for rice production",
                "Eliminating the need for irrigation",
                "Growing rice in desert climates",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Biotech on the Farm: Regulation, Labeling & Adoption Decisions",
      objectives: [
        "Remember — recall the regulatory bodies and approval steps a biotech crop faces in major markets.",
        "Understand — explain how labeling thresholds and segregation affect market access.",
        "Apply — run an adoption decision covering legality, market access, cost, refuge, and contracts.",
        "Evaluate — judge when a biotech or gene-edited variety is the right choice for a farm.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Regulatory routes differ sharply by country and by technology. In the United States, three agencies share oversight: USDA-APHIS regulates field trials and environmental release, EPA regulates pesticidal traits (such as Bt) and sets refuge requirements, and FDA handles food and feed safety. The European Union applies a single strict regime: every GMO must pass an EFSA risk assessment and receive Commission authorisation, valid for 10 years and renewable, with mandatory labeling for food containing more than 0.9% approved GMO ingredients. Japan, Brazil, Argentina, and Australia each authorise specific events through their own systems. The practical consequence for a farmer is that a trait approved in one market may be unapproved in another — variety choice must follow the destination market, not just agronomy.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=-RW5aRphVFw",
          caption: "GMOs and food safety — a guide from the U.S. Food and Drug Administration.",
          summary: "A U.S. FDA guide to GMOs and food safety for health educators. It explains how GM foods are regulated and assessed.",
        },
        {
          type: "paragraph",
          text: "Labeling and segregation define market access. Non-GMO and organic buyers require documented separation through identity-preservation (IP) contracts that specify testing, tolerance levels, and audit trails. Organic standards prohibit GMO seed entirely and require growers to show measures that prevent contamination: buffers, dedicated or cleaned equipment, and harvest records. A farmer supplying a premium non-GMO chain therefore forgoes GM traits completely, and the premium must exceed the yield or cost advantage the GM variety would bring. Meanwhile, conventional commodity buyers rarely care which event is planted as long as it is approved for their market — which is why commodity-scale farms and export-oriented growers face very different decisions.",
        },
        {
          type: "paragraph",
          text: "The adoption decision reduces to numbers plus obligations. Five questions decide it: (1) Legality — is the event approved in every market you actually sell to? (2) Fit — does the trait solve a real pest or weed problem on your farm, not a theoretical one? (3) Cost — does the seed premium plus technology fee pay back through yield gain, input savings, or labour saved? (4) Stewardship — can you plant and manage the required refuge and record-keeping? (5) Market — will any buyer reject the crop, and is the rejection risk priced in? Only when all five pass does the agronomic benefit survive contact with the market.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Refuge compliance is not optional — it is a legal stewardship condition of Bt seed. Skipping or under-planting the refuge accelerates resistance in target pests, which can invalidate the technology for every farmer in the region. Consequences include loss of access to the seed and, in some jurisdictions, regulatory penalties.",
        },
        {
          type: "code",
          text: "Adoption Decision Checklist:\n--------------------------------\n[1 legal]    Is the event approved in EVERY market you sell to?\n[2 fit]      Does the trait solve a real pest/weed problem here?\n[3 cost]     Seed premium + tech fee vs yield gain + input savings\n[4 refuge]   Can you plant and manage the required refuge?\n[5 market]   Will any buyer reject the crop (organic / non-GMO)?\n[6 records]  Can you keep the stewardship and segregation logs?\n\nIf ANY box is NO, stop and re-evaluate before buying seed.\n\nReference: EU labeling threshold = 0.9%\nBt cotton refuge (US bollworm regions) = 20% non-Bt",
        },
        {
          type: "list",
          items: [
            "US oversight is split: USDA-APHIS (release), EPA (Bt traits and refuge), FDA (food and feed).",
            "The EU requires EFSA risk assessment plus Commission authorisation, with 0.9% labeling threshold.",
            "Organic and identity-preserved chains require documented segregation, not just seed choice.",
            "A premium non-GMO channel must pay more than the GM variety's agronomic advantage.",
            "Refuge planting is a legal stewardship duty that protects the technology for everyone.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA AMS - Bioengineered (BE) Food Disclosure Standard",
            url: "https://www.ams.usda.gov/rules-regulations/be",
            note: "The national labeling standard for bioengineered foods - what must be disclosed and how.",
          },
          {
            label: "USDA - Regulation of Biotech Plants",
            url: "https://www.usda.gov/farming-and-ranching/plants-and-crops/biotechnology/regulation-biotech-plants",
            note: "How USDA APHIS, FDA and EPA divide oversight - the rules a farmer hits at adoption.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Regulation and adoption",
          passPercent: 60,
          questions: [
            {
              question: "In the EU, food containing more than what share of approved GMO ingredients must be labeled?",
              options: [
                "10%",
                "Any trace amount",
                "0.9%",
                "5%",
              ],
              answerIndex: 2,
            },
            {
              question: "Which US agency regulates Bt pesticidal traits and sets refuge requirements?",
              options: [
                "FDA",
                "FTC",
                "USDA-APHIS",
                "EPA",
              ],
              answerIndex: 3,
            },
            {
              question: "Why would a farmer plant non-GMO seed even when the GM variety yields more?",
              options: [
                "A premium non-GMO or organic channel pays more than the GM variety's yield advantage",
                "Non-GMO varieties always taste better",
                "Non-GMO seed is always cheaper",
                "GM seed is illegal in their state",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the purpose of planting a non-Bt refuge alongside Bt crops?",
              options: [
                "To comply with crop rotation rules",
                "To delay pest resistance by maintaining susceptible insects that dilute resistant genes",
                "To provide extra harvestable acres",
                "To harbour beneficial insects",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
