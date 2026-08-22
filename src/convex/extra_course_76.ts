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
        { type: "paragraph", text: "Seed Banks: The Svalbard Global Seed Vault stores 1.1 million+ seed samples from every country — backup insurance for humanity's crop diversity. National seed banks maintain living collections for active breeding programs." },
        { type: "paragraph", text: "Seed Systems: Public breeding programs (CGIAR centers, universities) develop improved varieties for smallholder farmers. Private companies (Bayer, Corteva, Syngenta) serve commercial agriculture. Seed certification ensures quality and genetic purity." },
        { type: "paragraph", text: "Open Source Seeds: Growing movement to keep improved seeds freely available. Open Source Seed Initiative pledges that improved varieties remain free for all farmers to use, save, and reselect — preventing corporate control of food genetics." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many seed samples does the Svalbard Global Seed Vault store?", options: ["100,000", "500,000", "1.1 million+", "10 million+"], answerIndex: 2 },
          { question: "What is the Open Source Seed Initiative?", options: ["A seed company", "A movement to keep improved seeds freely available for all farmers", "A government program", "A seed testing lab"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
