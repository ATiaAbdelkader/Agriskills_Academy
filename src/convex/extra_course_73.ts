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
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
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
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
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
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Educational Programming: Urban farms serve as outdoor classrooms. School partnerships, workforce training programs, and farm-to-table events create revenue streams while building community food literacy and agricultural skills." },
        { type: "paragraph", text: "Revenue Diversification: CSA subscriptions ($25-40/week), restaurant sales (30-50% markup over wholesale), value-added products (pestos, pickles, dried herbs), farm events/workshops ($50-100/person), and agritourism tours." },
        { type: "paragraph", text: "Policy & Zoning: Many cities now support urban agriculture with favorable zoning, tax incentives, and grants. Research your city's urban farming policies — New York, Detroit, Los Angeles, and Chicago all have dedicated urban agriculture programs." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a food desert?", options: ["A desert with no water", "An area without grocery stores within 1 mile", "A type of soil", "A farming technique"], answerIndex: 1 },
          { question: "What is one revenue stream for urban farms beyond produce sales?", options: ["CSA subscriptions", "Mining", "Manufacturing cars", "None — urban farms only sell vegetables"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Site Assessment, Soil Safety & Regulations",
      content: [
        { type: "paragraph", text: "Urban soils carry industrial history: lead from old paint and gasoline, arsenic from pesticides, PAHs from coal and asphalt. Test before you plant — a standard heavy-metals panel ($30-80) per site. Above 400 ppm lead, grow in raised beds or containers with imported clean media, never in native ground." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Site evaluation checklist: 6+ hours of direct sun for fruiting crops (4 hours sustains greens), water access with backflow prevention, vehicle access for deliveries, all-season drainage, and security. Map microclimates — brick walls radiate stored heat that extends shoulder seasons by weeks." },
        { type: "paragraph", text: "Navigate the paperwork early: zoning codes increasingly include urban agriculture provisions, but composting rules, structure permits (greenhouses, hoophouses), water connection approvals, and business licensing vary wildly. Cities like Detroit and Chicago publish urban ag policy guides — read yours before signing any lease." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Above what lead level should urban growers avoid native soil?", options: ["10 ppm", "400 ppm", "5,000 ppm", "Lead never matters"], answerIndex: 1 },
          { question: "How much sun do fruiting crops need?", options: ["1 hour", "6+ hours daily", "24 hours of shade", "Sun is optional"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Controlled Environment Growing in the City",
    	content: [
        { type: "paragraph", text: "Space-constrained urban sites favor intensity over acreage: vertical hydroponic towers produce 20-40 plants per square meter; container farms retrofit 40-ft shipping boxes into full climate-controlled growing rooms producing the equivalent of an acre of leafy greens." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Indoor systems trade land for electricity — LED lighting at 16-18 hours/day becomes your biggest cost after rent. Toronto's vertical farm economics show leafy greens profitable at $0.10-0.15/kWh; energy auditing belongs in every site decision. Rooftop greenhouses split the difference using free sunlight plus supplemental HID/LED." },
        { type: "paragraph", text: "Waste-stream synergies make urban CEA distinctive: restaurants provide coffee grounds for mushroom substrate, food scraps feed vermicompost systems, and captured rainwater offsets utility costs. The circular story also sells — customers pay premiums for closed-loop city-grown produce." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is typically the largest operating cost in indoor vertical farms?", options: ["Seeds", "Electricity for lighting", "Packaging", "Marketing"], answerIndex: 1 },
          { question: "Why do rooftop greenhouses reduce lighting costs?", options: ["They use candles", "Free sunlight covers most light needs with only supplementation", "Plants glow themselves", "They skip lighting entirely always"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Urban Farm Business Models & Revenue Stacking",
      content: [
        { type: "paragraph", text: "Land costs force urban farms to stack revenue streams rather than rely on one crop line: production sales (CSA shares, restaurant contracts, market stands), education (workshops, school partnerships, summer camps), agritourism events, value-added products, and space rental for community gatherings." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Restaurant supply is the classic urban advantage: chef relationships built on hyper-fresh specialty crops (microgreens, unusual herbs, edible flowers) command 2-3x wholesale prices with zero food miles. A single strong restaurant account can anchor a small operation's cash flow." },
        { type: "paragraph", text: "Mission-aligned models unlock capital that pure-market farms miss: food-justice nonprofits access grants and land trusts; social-enterprise structures blend revenue with workforce-training funding; community-supported models pre-sell shares to fund season startup. Brooklyn Grange runs ~2.5 acres across NYC roofs on exactly this stacked model." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do urban farms stack multiple revenue streams?", options: ["It looks busy", "High land costs require diversified income", "Crops sell poorly otherwise", "Banks demand it universally"], answerIndex: 1 },
          { question: "What premium do chefs typically pay for hyper-fresh specialty crops?", options: ["Half wholesale", "2-3x wholesale prices", "Exactly retail price", "Nothing extra"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
