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
  category: "Crop Science",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Dr. Elena Kowalski",
  instructorTitle: "Plant Geneticist",
  order: 76,
  modules: [
    {
      title: "Traditional Breeding & Seed Science",
      content: [
        { type: "paragraph", text: "Seed technology is the foundation of agriculture — better seeds drive 50-60% of yield improvements. From Gregor Mendel's pea experiments to modern molecular breeding, seed improvement has increased global crop yields 4-5x since 1960." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Traditional Breeding: Selective crossing of plants with desirable traits (yield, disease resistance, drought tolerance). A single breeding cycle takes 6-12 years. Modern marker-assisted selection (MAS) uses DNA markers to accelerate this to 2-4 years." },
        { type: "paragraph", text: "Hybrid Vigor (Heterosis): Crossing two inbred parent lines produces offspring with superior performance — 15-50% yield increase over parents. Hybrid corn, rice, and vegetables dominate commercial agriculture. Farmers must buy new hybrid seed each year." },
        { type: "paragraph", text: "Seed Quality: Germination rate (aim >90%), purity (>99%), moisture content (<13% for most crops), and vigor (ability to germinate under stress). Proper storage (cool, dry, sealed) maintains seed viability for 2-10 years depending on species." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much of yield improvement comes from better seeds?", options: ["10-20%", "50-60%", "80-90%", "100%"], answerIndex: 1 },
          { question: "How much yield increase does hybrid vigor typically provide?", options: ["1-5%", "15-50%", "100-200%", "No increase"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Molecular Breeding & Biotechnology",
      content: [
        { type: "paragraph", text: "Marker-Assisted Selection (MAS): Instead of waiting for plants to grow and show traits, breeders analyze DNA markers linked to desired genes. This lets them select the best plants at the seedling stage, saving years and resources." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Genomic Selection: Uses genome-wide DNA markers to predict the breeding value of plants before field testing. Machine learning models trained on historical data predict yield, quality, and stress tolerance from genotype alone — reducing breeding cycles by 50%." },
        { type: "paragraph", text: "Transgenic (GMO) Crops: Inserting genes from other species into crops. Bt corn (insect resistance), Roundup Ready soybeans (herbicide tolerance), Golden Rice (vitamin A enrichment). Over 190 million hectares globally planted with GMO crops." },
        { type: "paragraph", text: "CRISPR Gene Editing: Precise modification of existing genes without inserting foreign DNA. Faster, cheaper, and more precise than traditional GMO. Can knock out disease susceptibility genes, improve drought tolerance, or enhance nutritional content." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does MAS allow breeders to do?", options: ["Wait for full plant growth before selecting", "Select plants at the seedling stage using DNA markers", "Grow plants 10x faster", "Eliminate the need for field trials"], answerIndex: 1 },
          { question: "How does CRISPR differ from traditional GMO?", options: ["CRISPR is slower", "CRISPR modifies existing genes precisely without inserting foreign DNA", "CRISPR is more expensive", "There is no difference"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Climate-Resilient Seeds & Seed Systems",
      content: [
        { type: "paragraph", text: "Climate-Resilient Traits: Drought tolerance (stays green longer under water stress), heat tolerance (maintains yield above 35°C), flood tolerance (survives 2+ weeks submerged), salinity tolerance (grows in salty soils), and disease resistance (fights emerging pathogens)." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Seed Banks: The Svalbard Global Seed Vault stores 1.1 million+ seed samples from every country — backup insurance for humanity's crop diversity. National seed banks maintain living collections for active breeding programs." },
        { type: "paragraph", text: "Seed Systems: Public breeding programs (CGIAR centers, universities) develop improved varieties for smallholder farmers. Private companies (Bayer, Corteva, Syngenta) serve commercial agriculture. Seed certification ensures quality and genetic purity." },
        { type: "paragraph", text: "Open Source Seeds: Growing movement to keep improved seeds freely available. Open Source Seed Initiative pledges that improved varieties remain free for all farmers to use, save, and reselect — preventing corporate control of food genetics." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many seed samples does the Svalbard Global Seed Vault store?", options: ["100,000", "500,000", "1.1 million+", "10 million+"], answerIndex: 2 },
          { question: "What is the Open Source Seed Initiative?", options: ["A seed company", "A movement to keep improved seeds freely available for all farmers", "A government program", "A seed testing lab"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Seed Testing, Quality Standards & Certification",
      content: [
        { type: "paragraph", text: "Four laboratory tests define seed quality worldwide: purity (what percentage is actually the labeled species), germination percentage (standard 400-seed tests under controlled conditions), vigor (speed and uniformity of emergence under stress), and health (seed-borne pathogen screening). A lot can germinate 90% in the lab yet fail in cold field soil — that is what vigor testing catches." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Certification systems create trust across borders: OECD and AOSCA schemes track generations from breeder seed through foundation, registered, and certified classes. Certified labels guarantee genetic identity and varietal purity — essential for export contracts and seed company royalties." },
        { type: "paragraph", text: "Practical grower checks without a lab: ragdoll tests (roll seeds in moist paper towels, count germination at day 5-7), float tests for density, and simple tetrazolium staining showing living tissue. Always test stored seed before committing a season to it." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does seed vigor measure beyond germination?", options: ["Seed color", "Speed and uniformity of emergence, especially under stress", "Package weight", "Price"], answerIndex: 1 },
          { question: "What does certified seed guarantee?", options: ["Highest yield forever", "Genetic identity and varietal purity through tracked generations", "Free shipping", "Organic status automatically"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Hybrid Seed Production & Breeding Techniques",
      content: [
        { type: "paragraph", text: "F1 hybrids exploit heterosis — hybrid vigor producing 20-50% yield gains over open-pollinated parents. Production relies on controlled crossing: male sterility systems, hand emasculation in crops like tomato, or spatial/temporal isolation in wind-pollinated maize. The cost: farmers cannot save hybrid seed (F2 segregates unpredictably), creating annual repurchase." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Modern breeding stacks techniques: marker-assisted selection (MAS) uses DNA markers to track genes without waiting for plant expression; doubled haploids deliver pure lines in one generation instead of six years of selfing; genomic selection predicts performance from genome-wide markers before field trials." },
        { type: "paragraph", text: "CRISPR editing now creates targeted improvements — disease-susceptibility genes knocked out, quality traits tuned — often indistinguishable from natural variation and regulated differently from transgenic GMOs in many jurisdictions. Understanding these tools lets growers evaluate variety claims intelligently." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why can't farmers replant F1 hybrid seed?", options: ["It is illegal everywhere", "The F2 generation segregates unpredictably, losing uniformity and vigor", "Seeds expire", "They can always replant it"], answerIndex: 1 },
          { question: "What advantage do doubled haploids offer breeders?", options: ["Bigger seeds", "Pure lines in one generation instead of ~6 years of selfing", "No field testing needed", "Automatic GMO status"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Seed Storage, Germplasm & Supply Resilience",
      content: [
        { type: "paragraph", text: "Seed longevity follows a rule of thumb: every 1% drop in moisture content doubles life; every 5°C drop in temperature roughly doubles it too. Orthodox seeds (most crops) store best dry and cold — 5-7% moisture at -18°C lasts decades. Recalcitrant seeds (cocoa, mango) die when dried and demand different strategies." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Gene banks safeguard diversity at scale: Svalbard Global Seed Vault holds over a million accessions as backup to national collections; CGIAR centers maintain crop-specific collections. Community seed banks add a local layer — preserving farmer varieties with their adaptation history intact." },
        { type: "paragraph", text: "Supply resilience matters increasingly: four companies control roughly half the global proprietary seed market, and consolidation narrows variety choices for minor crops. Grower networks, participatory breeding programs, and on-farm conservation rebuild regional independence — skills worth cultivating alongside any commercial system." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How does moisture affect orthodox seed storage life?", options: ["More moisture is better", "Each 1% reduction in moisture roughly doubles lifespan", "Moisture has no effect", "Wet seeds last longer than dry ones"], answerIndex: 1 },
          { question: "Why are community seed banks valuable alongside gene banks?", options: ["They are cheaper to visit", "They preserve farmer varieties together with their local adaptation knowledge", "They sell fertilizer", "Gene banks require them by law"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
