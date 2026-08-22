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
        { type: "paragraph", text: "Crop Insurance: Federal crop insurance programs subsidize 60-80% of premiums. Revenue Protection (RP) covers both yield loss and price decline. Whole Farm Revenue Protection covers total farm income. Insurance is not optional — it's essential risk management." },
        { type: "paragraph", text: "Marketing Risk Tools: Forward contracting (lock in prices before harvest), hedging on futures markets (protect against price declines), options (right to sell at a set price), and diversified marketing (sell across multiple channels and time periods)." },
        { type: "paragraph", text: "Diversification: Don't put all your eggs in one basket — or one crop, one market, or one income source. Diversify crops, markets, revenue streams (production + tourism + education), and even geographically if possible. Diversification is the best insurance." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of crop insurance premiums does the federal government subsidize?", options: ["10-20%", "30-40%", "60-80%", "100%"], answerIndex: 2 },
          { question: "What is the best overall risk management strategy?", options: ["Ignore risks", "Buy more equipment", "Diversification across crops, markets, and revenue sources", "Only grow one crop"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
