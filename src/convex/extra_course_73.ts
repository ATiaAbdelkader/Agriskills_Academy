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

export const extraCourse73: ExtraCourse = {
  title: "Urban Agriculture & Rooftop Farming",
  description: "Design and operate productive urban farms — rooftop gardens, container farms, community plots, and hydroponic systems — bringing fresh food production into cities.",
  category: "Urban Farming",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Maria Gonzalez",
  instructorTitle: "Urban Agriculture Consultant",
  order: 73,
  modules: [
    {
      title: "Urban Farming Models & Opportunities",
      content: [
        { type: "paragraph", text: "Urban agriculture produces food within city boundaries — on rooftops, vacant lots, in containers, vertical farms, and even basements. It reduces food miles, creates jobs, improves food access in underserved communities, and makes cities more resilient." },
        { type: "paragraph", text: "Models: Rooftop greenhouses (Brooklyn Grange), container farms (Freight Farms), community gardens (Detroit urban farms), aquaponic systems (Baltimore), balcony/terrace gardens, and vertical hydroponic towers for restaurants and homes." },
        { type: "paragraph", text: "Economic Opportunity: Urban farmers sell premium produce at farmers markets ($15-30/lb for specialty greens), supply restaurants directly (zero food miles = premium pricing), run community-supported agriculture (CSA) subscriptions, and offer farm tours and workshops." },
        { type: "paragraph", text: "Challenges: Limited space, zoning regulations, water access, soil contamination (lead in urban soil), and higher costs than rural farming. Solutions include raised beds with clean soil, hydroponics (no soil needed), and community-shared infrastructure." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is one key advantage of urban farming?", options: ["Larger land area", "Reduced food miles and premium pricing", "Lower labor costs", "More water availability"], answerIndex: 1 },
          { question: "Why might urban soil need to be avoided?", options: ["It is too sandy", "It may be contaminated with lead", "It is too cold", "It has too many nutrients"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Rooftop Farm Design & Structural Considerations",
      content: [
        { type: "paragraph", text: "Structural Assessment: Before farming on a roof, hire a structural engineer to assess load capacity. Growing media, water, plants, and equipment can weigh 80-150 lbs/sq ft when saturated. Most roofs need reinforcement for intensive green roofs." },
        { type: "paragraph", text: "Growing Systems for Roofs: Lightweight containers (fabric pots, plastic raised beds), modular green roof trays (LiveWall, GreenGrid), hydroponic systems (lighter than soil), and lightweight growing media (expanded shale, perlite mix at 40% weight of soil)." },
        { type: "paragraph", text: "Water Management: Rooftop farms need reliable water access — plan for irrigation infrastructure from the start. Rainwater harvesting from adjacent roofs, drip irrigation with timers, and growing media with good water retention reduce water waste 40-60%." },
        { type: "paragraph", text: "Wind & Sun: Rooftops are windier and sunnier than ground level. Wind breaks (netting, plant selection), shade cloth for heat-sensitive crops, and secure anchoring for all structures are essential. South-facing roofs get maximum sun in the northern hemisphere." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can saturated growing media weigh per square foot?", options: ["10-20 lbs", "80-150 lbs", "200-300 lbs", "500 lbs"], answerIndex: 1 },
          { question: "How much can good water management reduce water waste on rooftop farms?", options: ["5-10%", "40-60%", "90-95%", "No reduction possible"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Community Impact & Scaling Urban Farms",
      content: [
        { type: "paragraph", text: "Food Justice: Urban farms in food deserts (areas without grocery stores within 1 mile) provide fresh produce to communities that need it most. Community garden plots give residents agency over their food supply and build neighborhood social connections." },
        { type: "paragraph", text: "Educational Programming: Urban farms serve as outdoor classrooms. School partnerships, workforce training programs, and farm-to-table events create revenue streams while building community food literacy and agricultural skills." },
        { type: "paragraph", text: "Revenue Diversification: CSA subscriptions ($25-40/week), restaurant sales (30-50% markup over wholesale), value-added products (pestos, pickles, dried herbs), farm events/workshops ($50-100/person), and agritourism tours." },
        { type: "paragraph", text: "Policy & Zoning: Many cities now support urban agriculture with favorable zoning, tax incentives, and grants. Research your city's urban farming policies — New York, Detroit, Los Angeles, and Chicago all have dedicated urban agriculture programs." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a food desert?", options: ["A desert with no water", "An area without grocery stores within 1 mile", "A type of soil", "A farming technique"], answerIndex: 1 },
          { question: "What is one revenue stream for urban farms beyond produce sales?", options: ["CSA subscriptions", "Mining", "Manufacturing cars", "None — urban farms only sell vegetables"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    }
  ]
};
