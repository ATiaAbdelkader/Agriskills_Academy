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

export const extraCourse77: ExtraCourse = {
  title: "Agricultural Economics & Market Strategy",
  description: "Master the business of farming — market analysis, pricing strategies, financial planning, risk management, and building sustainable agricultural enterprises that are both profitable and resilient.",
  category: "Farm Business",
  priceCents: 0,
  durationMinutes: 1800,
  instructor: "Prof. James Okonkwo",
  instructorTitle: "Agricultural Economist",
  order: 77,
  modules: [
    {
      title: "Farm Financial Management",
      content: [
        { type: "paragraph", text: "Farm profitability requires understanding both production economics and financial management. A farm can produce excellent crops and still fail financially if costs exceed revenue, cash flow is mismanaged, or risk is not properly mitigated." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Cost Analysis: Track all costs — fixed (land, equipment, insurance), variable (seed, fertilizer, fuel, labor), and opportunity costs (what your land/labor could earn elsewhere). Know your breakeven price per unit for every crop you grow." },
        { type: "paragraph", text: "Cash Flow Management: Agriculture is seasonal — expenses are front-loaded (spring inputs) and revenue is back-loaded (harvest sales). Line of credit, forward contracting, and crop insurance bridge the gap. Never commit 100% of expected revenue." },
        { type: "paragraph", text: "Key Metrics: Gross margin (revenue minus variable costs), net profit margin, return on assets, debt-to-asset ratio (<30% is healthy), operating expense ratio, and current ratio (>1.5 means you can cover short-term obligations)." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a healthy debt-to-asset ratio for a farm?", options: ["Over 80%", "Under 30%", "Exactly 50%", "It doesn't matter"], answerIndex: 1 },
          { question: "Why is cash flow management critical in farming?", options: ["It isn't important", "Expenses are front-loaded but revenue comes at harvest", "Farms don't have expenses", "Cash flow only matters for businesses"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Market Analysis & Pricing Strategy",
      content: [
        { type: "paragraph", text: "Market Research: Know your market before you plant. Who buys your product? What price do they pay? What quality do they need? What volume do they want? Direct marketing (farmers markets, CSAs) vs wholesale (commodity markets, processors) have very different economics." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Price Discovery: Use USDA Market News, local terminal market reports, and commodity futures prices to understand market levels. Basis (local cash price minus futures price) tells you your local market premium or discount." },
        { type: "paragraph", text: "Value-Added Products: Transform raw commodities into higher-value products. Fresh herbs → dried herb blends ($5/lb → $25/lb). Tomatoes → sauce ($1/lb → $8/lb). Milk → artisan cheese ($2/gal → $20/lb). Value addition captures more of the consumer dollar." },
        { type: "paragraph", text: "Marketing Channels: Farmers markets (highest margin, most labor), CSA subscriptions (predictable revenue), restaurant supply (consistent volume, premium pricing), wholesale (volume, lower margin), online sales (growing, requires logistics), and agritourism (experiential revenue)." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is 'basis' in agricultural markets?", options: ["The foundation of a building", "Local cash price minus futures price", "The weight of produce", "Soil quality"], answerIndex: 1 },
          { question: "Which marketing channel typically has the highest margin?", options: ["Wholesale", "Farmers markets", "Commodity exchanges", "Export markets"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Risk Management & Insurance",
      content: [
        { type: "paragraph", text: "Agricultural Risk Types: Production risk (weather, pests, disease), price risk (market volatility), financial risk (debt, cash flow), institutional risk (policy changes, trade), and personal risk (health, succession). Every farm faces all five." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Crop Insurance: Federal crop insurance programs subsidize 60-80% of premiums. Revenue Protection (RP) covers both yield loss and price decline. Whole Farm Revenue Protection covers total farm income. Insurance is not optional — it's essential risk management." },
        { type: "paragraph", text: "Marketing Risk Tools: Forward contracting (lock in prices before harvest), hedging on futures markets (protect against price declines), options (right to sell at a set price), and diversified marketing (sell across multiple channels and time periods)." },
        { type: "paragraph", text: "Diversification: Don't put all your eggs in one basket — or one crop, one market, or one income source. Diversify crops, markets, revenue streams (production + tourism + education), and even geographically if possible. Diversification is the best insurance." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of crop insurance premiums does the federal government subsidize?", options: ["10-20%", "30-40%", "60-80%", "100%"], answerIndex: 2 },
          { question: "What is the best overall risk management strategy?", options: ["Ignore risks", "Buy more equipment", "Diversification across crops, markets, and revenue sources", "Only grow one crop"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Financial Statements & Access to Credit",
      content: [
        { type: "paragraph", text: "Farmers who keep three statements control their future: a balance sheet (assets minus liabilities = net worth, tracked year-over-year), an income statement (revenue minus expenses = profit), and a cash flow statement (when money actually moves — the one that kills farms when ignored). Profitable farms fail from cash gaps all the time." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Lenders read ratios before they read narratives: current ratio (current assets ÷ current liabilities) above 1.5 signals liquidity; debt-to-asset below 40% shows solvency; rate of return on assets tells them whether your farm outperforms simply owning land. Know your numbers cold before any loan meeting." },
        { type: "paragraph", text: "Agricultural credit has unique channels: seasonal operating lines matched to production cycles, equipment financing against machinery value, and development programs (FSA-style microloans in many countries) for beginning farmers lacking collateral. Value-chain finance is rising — buyers and processors increasingly pre-finance inputs against delivery contracts." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which statement reveals when money actually moves?", options: ["Balance sheet", "Cash flow statement", "Income statement", "Tax return"], answerIndex: 1 },
          { question: "What does a current ratio above 1.5 indicate?", options: ["High profitability", "Good short-term liquidity to pay bills", "Too much land", "Low yields"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Value Chains & Export Market Access",
      content: [
        { type: "paragraph", text: "Value chain analysis maps every step from input supply to consumer — and shows where margin concentrates. In most commodity chains, farmers capture 20-40% of final retail price; moving into aggregation, processing, or direct branding shifts that split. The question is never just 'what do I grow' but 'which node do I own.'" },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Export readiness has hard requirements: phytosanitary certification, traceability documentation, residue testing against destination MRLs (maximum residue limits differ wildly — EU standards are strictest), packaging and labeling compliance, plus logistics reliability. GlobalG.A.P. certification opens supermarket doors across Europe; without it, exports stall at importer warehouses." },
        { type: "paragraph", text: "Practical entry paths for smaller producers: join or form producer organizations to reach export volume collectively, start with regional premium markets before jumping intercontinental, use export trading companies that handle compliance for a margin, and target diaspora markets where demand chains already exist." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What share of retail price do commodity farmers typically capture?", options: ["90%", "20-40%", "100%", "75%"], answerIndex: 1 },
          { question: "What makes residue limits tricky for exporters?", options: ["They are identical everywhere", "MRLs differ by country — EU standards are strictest", "Only organic matters", "Residues are never tested"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Policy, Subsidies & Strategic Positioning",
      content: [
        { type: "paragraph", text: "Government policy shapes farm economics more than weather in many regions: direct payments, price supports, subsidized crop insurance, conservation program payments, and trade tariffs. Ignoring available programs leaves real money on the table — conservation payments alone often fund practices you already wanted to adopt." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Strategic reading goes beyond claiming subsidies: anticipate where policy is heading. Carbon payment schemes, water-use restrictions, nitrogen regulations, and deforestation-linked import rules (like EU EUDR) are reshaping which production systems stay viable. Early movers capture compliance premiums; late movers pay penalties." },
        { type: "paragraph", text: "Position your farm for optionality: diversified market channels reduce exposure to any single policy shock; documented sustainability practices qualify you for emerging incentive programs; and financial reserves buy time to adapt rather than liquidate. The farms that survive volatility are built for it deliberately." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why track emerging policy like carbon schemes early?", options: ["Policies never change", "Early movers capture compliance premiums while late movers face penalties", "It fills free time", "Subsidies are always bad"], answerIndex: 1 },
          { question: "What gives farms resilience against policy shocks?", options: ["Single crop focus", "Diversified channels, documented practices, and financial reserves", "Ignoring regulations", "Maximum debt leverage"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
