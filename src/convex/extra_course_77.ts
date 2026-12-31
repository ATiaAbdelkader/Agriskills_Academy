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
  category: "Agribusiness & Management",
  priceCents: 0,
  durationMinutes: 39,
  instructor: "Prof. James Okonkwo",
  instructorTitle: "Agricultural Economist",
  order: 77,
  modules: [
    {
      title: "Farm Financial Management",
      objectives: [
        "Remember — list the core farm financial statements and their purpose.",
        "Apply — prepare an income statement, balance sheet, and cash-flow budget.",
        "Analyze — compute and interpret key financial ratios.",
        "Evaluate — judge the financial health of a farm from its records.",
      ],
      content: [
        { type: "paragraph", text: "Farm profitability sits at the intersection of production excellence and financial discipline. The USDA Economic Research Service reports that only 43% of US farms are operationally profitable before government payments — meaning 57% of farms lose money on operations and survive only through off-farm income, asset appreciation, or subsidies. Understanding your true cost of production for every crop, every livestock unit, and every value-added product is the non-negotiable foundation of farm business survival." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=DtcywIVhZnI",
          caption: "An introduction to farm financial analysis.",
          summary: "An introduction to farm financial analysis. It explains how to read farm finances and judge a farm business.",
        },
        { type: "code", text: "FARM COST CLASSIFICATION\n========================\n\nFIXED COSTS (exist whether you farm or not):\n  Land:           mortgage/lease payments, property taxes\n  Equipment:      depreciation, insurance, registration\n  Overhead:       management labor, accounting, legal\n  Debt service:   principal + interest on farm loans\n\nVARIABLE COSTS (change with production level):\n  Inputs:         seed, fertilizer, chemicals, feed\n  Applied labor:  seasonal workers, custom hire\n  Fuel & repair:  tractor, irrigation, drying\n  Hauling:        transport to market or elevator\n\nOPPORTUNITY COSTS (often ignored but real):\n  Land:           what cash rent would pay you\n  Labor:          what off-farm employment would earn\n  Capital:        what invested savings would return\n\nExample: 1,000-acre corn operation\n  Total fixed costs:       $180,000/year\n  Total variable costs:    $400,000/year\n  Total opportunity cost:  $120,000/year\n  TOTAL ECONOMIC COST:     $700,000/year\n  At $4.50/bu and 180 bu/acre yield:\n  Revenue = 1,000 x 180 x $4.50 = $810,000\n  Accounting profit = $810K - $580K = $230,000\n  Economic profit = $810K - $700K = $110,000\n  (Many farms show accounting profit but economic loss)" },
        { type: "paragraph", text: "Breakeven analysis is the most powerful planning tool in farming. Calculate the breakeven price (minimum price to cover all costs) and breakeven yield (minimum yield to cover costs at expected price) for every crop. This tells you exactly when to sell, when to hold, and when to switch crops. A farm growing corn with $700 total cost per acre and 180 bu/acre expected yield has a breakeven price of $3.89/bu — selling below this means economic loss regardless of how good the crop looks." },
        { type: "code", text: "BREAKEVEN CALCULATION FRAMEWORK\n================================\n\nBreakeven Price = Total Cost per Acre / Expected Yield\n  = $700 / 180 bu = $3.89/bu\n  => Sell above $3.89 for profit\n\nBreakeven Yield = Total Cost per Acre / Expected Price\n  = $700 / $4.50 = 156 bu/acre\n  => Need at least 156 bu/acre for profit\n\nSensitivity Table (1,000-acre corn):\n\nYield (bu/ac) | $3.50/bu  | $4.00/bu  | $4.50/bu  | $5.00/bu\n---------------|-----------|-----------|-----------|----------\n150            | -$175,000 | -$100,000 | -$25,000  | $50,000\n170            | -$115,000 | -$30,000  | $55,000   | $140,000\n180            | -$85,000  | $10,000   | $110,000  | $200,000\n200            | -$25,000 | $90,000   | $200,000  | $310,000\n220            | $35,000  | $170,000  | $290,000  | $420,000\n\nKey insight: Yield variance matters more than price\nvariance because farmers control yield but not price." },
        { type: "paragraph", text: "Cash flow management is where most farm failures originate. Agriculture is brutally seasonal: 60-70% of annual expenses occur in spring (March-May) while 70-80% of revenue arrives at harvest (September-November). A 6-month cash gap requires careful planning: operating lines of credit ($200-400/acre pre-harvest), forward contracting 30-50% of expected production at profitable prices, maintaining a cash reserve equal to 3 months of fixed costs, and timing input purchases to capture early-order discounts without overcommitting capital." },
        { type: "code", text: "KEY FINANCIAL RATIOS FOR FARMS\n==============================\n\nLIQUIDITY (Can you pay bills today?):\n  Current Ratio = Current Assets / Current Liabilities\n    Healthy: >1.5 | Warning: <1.2 | Danger: <1.0\n\n  Working Capital = Current Assets - Current Liabilities\n    Healthy: >$1,000/acre | Warning: <$500/acre\n\nSOLVENCY (Could you survive a total loss?):\n  Debt-to-Asset = Total Debt / Total Assets\n    Healthy: <30% | Warning: 30-50% | Danger: >60%\n\n  Equity-to-Asset = Total Equity / Total Assets\n    Healthy: >70% | Warning: <50% | Danger: <40%\n\nPROFITABILITY (Are you actually making money?):\n  Net Farm Income = Gross Revenue - Total Expenses\n    Track year-over-year trend\n\n  Return on Assets = Net Income / Total Assets\n    Healthy: >4% | Average: 2-4% | Poor: <2%\n\n  Operating Expense Ratio = Operating Exp / Gross Revenue\n    Efficient: <70% | Marginal: 70-85% | Poor: >85%\n\nEFFICIENCY:\n  Asset Turnover = Gross Revenue / Total Assets\n    Efficient: >0.5 | Average: 0.3-0.5\n\nReview these ratios quarterly and compare against\nUSDA benchmarks for your state and enterprise type." },
        { type: "note", tone: "info", text: "The single most valuable financial exercise any farmer can do is calculate their true breakeven price per bushel (or per unit) for every crop they grow. Print it on a card and keep it in the truck. When the elevator offers a price below your breakeven, you know exactly what you are losing — and that knowledge prevents emotionally selling at a loss." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Mississippi State — Farm Financial Analysis: Cash Flow Statement",
              url: "https://extension.msstate.edu/publications/farm-financial-analysis-series-cash-flow-statement",
              note: "Cash flow statement alongside balance sheet and income statement — the financial trio.",
            },
            {
              label: "Iowa State AgDM C3-56 — Farm Financial Statements",
              url: "https://www.extension.iastate.edu/agdm/wholefarm/html/c3-56.html",
              note: "Four key statements that summarize farm financial position and performance.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a healthy debt-to-asset ratio for a farm operation?", options: ["Under 30% shows solid solvency", "Exactly 50% is the industry standard", "The ratio has no impact on farm viability", "Over 80% indicates strong leveraging"], answerIndex: 0 },
          { question: "Why is cash flow management critical in farming?", options: ["It is not important for small farms", "Expenses are front-loaded in spring but revenue arrives at harvest months later, creating dangerous cash gaps", "Farms do not have real expenses", "Cash flow only matters for businesses, not farms"], answerIndex: 1 },
          { question: "A 1,000-acre corn farm has $700/acre total cost and expects 180 bu/acre yield. What is the breakeven price?", options: ["$7.00 per bushel", "$5.00 per bushel", "$3.89 per bushel", "$2.50 per bushel"], answerIndex: 2 },
          { question: "Why do many farms show accounting profit but economic loss?", options: ["Accounting profit is always higher than economic profit", "Accounting profit counts government subsidies", "Accounting profit ignores opportunity costs of land, labor, and capital that could earn returns elsewhere", "Economic loss is always due to bad weather"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Market Analysis & Pricing Strategy",
      objectives: [
        "Understand — how supply, demand, and seasonality shape farm prices.",
        "Apply — run a simple market analysis for a product line.",
        "Analyze — position a product against competitors on price and value.",
        "Create — a pricing strategy for the coming season.",
      ],
      content: [
        { type: "paragraph", text: "Market research is the most underinvested activity in farming. Most producers know their cost of production but have no systematic understanding of who buys their product, what price the buyer needs, what quality specifications apply, what volume they require, and what alternatives the buyer has. This knowledge gap leaves enormous value on the table — producers sell to the first buyer at the first price offered instead of negotiating from informed strength." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xTngu__KiGU",
          caption: "Agricultural marketing, trade and prices — market structure.",
          summary: "An agricultural economics lecture on marketing, trade, and prices. It covers market structure and how agricultural markets work.",
        },
        { type: "code", text: "MARKETING CHANNEL COMPARISON\n=============================\n\nChannel            | Margin  | Volume   | Labor  | Risk    | Best For\n-------------------|---------|----------|--------|---------|---------------\nFarmers Market     | 80-100% | Low      | High   | Low     | Specialty crops\nCSA Subscription   | 60-80%  | Medium   | Medium | Low     | Mixed vegetables\nRestaurant Supply  | 50-70%  | Medium   | Medium | Medium  | Premium produce\nFarm Stand (U-Pick)| 70-90%  | Low-Med  | Low    | Low     | Fruits, berries\nOnline/Delivery    | 40-70%  | Medium   | High   | Medium  | Niche products\nWholesale/Commodity| 15-30%  | High     | Low    | High    | Staple crops\nExport Market       | 20-40%  | Very High| High   | High    | Quality certified\n\nExample revenue comparison (tomatoes, 1 acre):\n  Wholesale:    800 bu x $15/bu    = $12,000\n  Farmers Mkt:  600 bu x $30/bu   = $18,000\n  Restaurant:   400 bu x $40/bu   = $16,000\n  Value-added:  200 bu -> sauce   = $12,000\n                ($60/bu equivalent)\n\n  Multi-channel blend: $18-22K/acre\n  (best risk-adjusted return)" },
        { type: "paragraph", text: "Price discovery requires understanding three layers: the global commodity price (set by futures markets — CBOT for corn, soybeans, wheat), the local basis (the difference between your local cash price and the futures price, reflecting local supply/demand, transportation, and storage), and the premium or discount your specific product commands (quality, freshness, organic certification, brand recognition). A farmer selling organic heirloom tomatoes at a farmers market operates in a completely different pricing universe than a commodity corn grower — and both strategies can be profitable." },
        { type: "code", text: "PRICE DISCOVERY FRAMEWORK\n=========================\n\nLayer 1: Global Price (Futures)\n  CBOT Corn:    Set by supply/demand globally\n  CBOT Soybeans: Set by global crush demand\n  ICE Cotton:   Set by global textile demand\n  Source: CME Group, USDA WASDE reports\n\nLayer 2: Basis (Local Premium/Discount)\n  Basis = Local Cash Price - Futures Price\n  Example: Local corn bid $4.30, Dec futures $4.50\n  Basis = -$0.20 (local discount of 20 cents)\n\n  Strong basis (closer to 0 or positive):\n    = Local demand exceeds local supply\n    = Good time to sell from storage\n\n  Weak basis (more negative):\n    = Local surplus, limited demand\n    = Consider storing or transporting to stronger market\n\nLayer 3: Product Premium/Discount\n  Grade A organic:     +50-200% over commodity price\n  Specialty/heirloom:  +100-500% over commodity price\n  Local/fresh:         +20-80% over shipped product\n  Certified (GAP, etc): +10-30% over uncertified\n\nStrategy: Capture premium on what you can;\n          minimize basis loss on what you cannot." },
        { type: "paragraph", text: "Value-added products transform commodity margins into specialty margins. The critical requirement is understanding what transformation step captures the most value per unit of additional labor and capital. Fresh herbs to dried herb blends: 1 lb fresh ($5) becomes 4 oz dried ($25) — a 5x value increase. Tomatoes to sauce: 10 lbs fresh ($10) becomes 12 jars sauce ($48) — nearly 5x. Milk to artisan cheese: 10 gallons ($30) becomes 10 lbs aged cheese ($120) — 4x. The pattern: dehydration, fermentation, and aging consistently multiply value 3-8x." },
        { type: "note", tone: "warn", text: "Value-added products require food safety compliance: cottage food laws (limited sales), commercial kitchen licensing, HACCP plans for certain products, FDA registration for interstate sales, and liability insurance. Start by understanding your state's cottage food laws — they typically allow $25,000-75,000 in annual sales without commercial kitchen requirements." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA AMS — Market News",
              url: "https://www.ams.usda.gov/market-news",
              note: "Official daily/weekly prices for grains, livestock, dairy and produce (shared with Course 37).",
            },
            {
              label: "farmdoc daily — Univ. of Illinois",
              url: "https://farmdocdaily.illinois.edu/",
              note: "Market analysis, grain price outlook and farm management research (shared with Course 37).",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is 'basis' in agricultural commodity markets?", options: ["The weight measurement of harvested produce", "The soil quality classification system", "The foundation structure of a farm building", "The difference between local cash price and futures price, reflecting local supply/demand conditions"], answerIndex: 3 },
          { question: "Which marketing channel typically offers the highest profit margin per unit sold?", options: ["Direct-to-consumer farmers markets at 80-100% margin", "Export markets with volume contracts", "Commodity exchange sales", "Wholesale commodity markets"], answerIndex: 0 },
          { question: "When is a strong local basis (closer to zero) an advantage for farmers with stored grain?", options: ["When they want to buy grain from other farmers", "When selling from storage — a strong basis means local prices are favorable relative to futures", "When planting new crops", "When applying for crop insurance"], answerIndex: 1 },
          { question: "What is the typical value multiplication when transforming fresh tomatoes into artisan sauce?", options: ["1.5x the fresh price", "2x the fresh price", "Nearly 5x the fresh price", "Over 10x the fresh price"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Risk Management & Insurance",
      objectives: [
        "Remember — name the main risk categories in farming (price, yield, weather, credit).",
        "Understand — how insurance products transfer risk.",
        "Apply — build a risk matrix and rank exposures.",
        "Evaluate — choose between insurance, diversification, and contracting.",
      ],
      content: [
        { type: "paragraph", text: "Agriculture is the most risk-exposed major industry — facing production risk (weather, pests, disease), price risk (commodity volatility), financial risk (debt and cash flow), institutional risk (policy changes, trade disputes), and personal risk (health, succession). The USDA reports that average annual yield variability for major US crops ranges from 15-25%, and commodity prices can swing 30-50% in a single season. Unmanaged, these risks compound into bankruptcy — managed, they become competitive advantages as risk-resilient farms capture market share from risk-averse competitors who exit during downturns." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=iAzhH0W-0LA",
          caption: "A beginner's guide to crop insurance.",
          summary: "A beginner's guide to crop insurance. It explains what crop insurance covers and how it protects farmers.",
        },
        { type: "code", text: "FARM RISK MANAGEMENT TOOLKIT\n==============================\n\n1. CROP INSURANCE (Essential, not optional)\n   Federal crop insurance subsidizes 60-80% of premiums.\n   \n   Types:\n   - Yield Protection (YP): Covers yield loss only\n   - Revenue Protection (RP): Covers yield loss AND\n     price decline — most popular (80% of acres)\n   - Whole Farm Revenue Protection: Covers total farm\n     income — best for diversified operations\n   - Supplemental Coverage Option (SCO): Extra coverage\n     above individual policy at county level\n   \n   Subsidy rates (RP at 75% coverage):\n   - Premium subsidy: 75-80%\n   - Farmer pays: 20-25% of premium\n   - Example: $15/acre premium -> farmer pays $3-4/acre\n   \n   Deadlines: Spring crops by March 15 (most states)\n              Fall/winter crops vary by region\n\n2. FORWARD CONTRACTING (Price risk management)\n   Lock in sale price before harvest at profitable level.\n   Pros: Guaranteed price, budget certainty\n   Cons: Cannot benefit if prices rise further\n   Rule: Never commit more than 50-60% of expected\n         production to forward contracts\n\n3. FUTURES & OPTIONS (Advanced price risk tools)\n   Futures: Obligation to sell at set price\n   Options: Right to sell at set price (premium cost)\n   Use: Hedge against price decline while retaining\n        upside through put options\n\n4. DIVERSIFICATION (Natural risk management)\n   Multiple crops, markets, revenue streams\n   Reduces correlation between risk sources\n   Example: Corn + soybeans + hay + agri-tourism\n   = lower variance than any single enterprise" },
        { type: "paragraph", text: "Revenue Protection (RP) insurance is the cornerstone of US farm risk management — covering not just yield losses from drought, flood, or hail, but also revenue declines from falling commodity prices. Coverage levels range from 50% to 85% of expected revenue. At 75% coverage with 80% premium subsidy, a farmer pays approximately $3-4/acre to protect against the first 25% of revenue loss. The decision framework: calculate your breakeven revenue, then select coverage that protects your fixed costs and debt service at minimum." },
        { type: "code", text: "INSURANCE DECISION FRAMEWORK\n==============================\n\nStep 1: Calculate total fixed costs per acre\n  = $180,000 / 1,000 acres = $180/acre\n\nStep 2: Calculate expected revenue per acre\n  = 180 bu x $4.50 = $810/acre\n\nStep 3: Determine minimum revenue to survive\n  = Fixed costs + debt service = $220/acre\n  (Below this, you cannot survive a second bad year)\n\nStep 4: Calculate coverage level needed\n  = $220 / $810 = 27% (minimum)\n  = Protect 75-85% for comfortable margin\n  At 75% coverage: protects revenue down to $607/acre\n  At 85% coverage: protects revenue down to $688/acre\n\nStep 5: Compare premium cost vs protection value\n  RP at 75%: ~$4/acre (80% subsidized)\n  RP at 85%: ~$12/acre (64% subsidized)\n  \n  Value calculation:\n  If revenue drops 30% (yield loss or price decline):\n  Loss without insurance: $810 x 0.30 = $243/acre\n  Loss with 75% RP: $243 - ($607 retained) = $103/acre\n  Net benefit: $140/acre protection for $4 premium\n  = 35:1 benefit-cost ratio\n\nRule: ALWAYS insure at least to your breakeven point.\nOptional: higher coverage for additional margin." },
        { type: "paragraph", text: "Diversification is the only risk management strategy that costs nothing in premiums and provides permanent protection. The principle is mathematical: combining enterprises with imperfectly correlated returns reduces total portfolio variance without reducing expected returns. A farm growing only corn faces 100% of corn's price and production risk. Adding soybeans reduces portfolio variance by 25-35%. Adding hay and livestock reduces it further. The optimal diversification depends on your resources, skills, and market access — but virtually every farm benefits from at least 3-4 distinct enterprises or revenue streams." },
        { type: "note", tone: "info", text: "The most common risk management mistake in farming is underinsurance — buying the minimum coverage to save premium dollars, then facing catastrophic loss without adequate protection. The federal subsidy makes crop insurance extraordinarily cost-effective: at 75% coverage, you pay $0.20-0.40 for every $1.00 of protection. Refusing this is like refusing a 60-80% discount on car insurance." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA RMA — Crop Insurance",
              url: "https://rma.usda.gov/",
              note: "Federal crop insurance products, coverage options and premium tools (shared with Courses 14/37).",
            },
            {
              label: "CME Group — Self-Study Guide to Hedging with Grain & Oilseed Futures",
              url: "https://www.cmegroup.com/trading/agricultural/files/pm255_self-study-guide_hedging_en_2019.pdf",
              note: "Step-by-step introduction to futures hedging as a price-risk management tool.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of crop insurance premiums does the federal government subsidize for typical Revenue Protection policies?", options: ["100% — fully government-funded", "60-80% — making it extremely cost-effective for farmers", "30-40% — moderate help", "10-20% — minimal government support"], answerIndex: 1 },
          { question: "What is the most effective natural risk management strategy that costs nothing in premiums?", options: ["Ignoring all risks and hoping for the best", "Buying the most expensive equipment available", "Diversification across crops, markets, and revenue streams", "Growing only one high-value crop"], answerIndex: 2 },
          { question: "Why should a farmer never forward contract more than 50-60% of expected production?", options: ["It is illegal to contract more", "To retain upside if prices rise after contracting and to avoid delivery obligations if yields fall short", "Buyers refuse contracts above 60%", "The IRS limits contract percentages"], answerIndex: 1 },
          { question: "What makes Revenue Protection (RP) insurance more valuable than Yield Protection (YP) for most farmers?", options: ["RP is cheaper than YP", "RP covers both yield losses AND price declines, protecting total revenue", "RP has no deductible", "RP is required by law"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Financial Statements & Access to Credit",
      objectives: [
        "Understand — what lenders look for in farm borrowers.",
        "Apply — prepare a complete loan package with projections.",
        "Analyze — assess creditworthiness using collateral, history, and cash flow.",
        "Create — a repayment plan that keeps the operation liquid.",
      ],
      content: [
        { type: "paragraph", text: "Three financial statements separate professional farm operators from hobby farmers: the balance sheet (a snapshot of everything you own versus everything you owe — tracking net worth growth over time), the income statement (revenue minus expenses = profit or loss for a specific period — the performance scorecard), and the cash flow statement (tracking when money actually enters and leaves the farm — the survival document). Profitable farms fail from cash gaps all the time. A farm can show $200,000 profit on the income statement while being unable to make a $50,000 loan payment because the cash is locked in unsold inventory." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=g2kOfPfXPq4",
          caption: "Farm financial statements, part 1.",
          summary: "Part one of a Farm Credit East series on financial statements. It explains the main farm financial statements and what they show.",
        },
        { type: "code", text: "SAMPLE FARM BALANCE SHEET\n==========================\n\n                    Year 1        Year 2        Year 3\nASSETS\n  Current:\n  Cash               $45,000      $38,000      $62,000\n  Accounts Receivable $12,000      $15,000      $18,000\n  Crops Inventory     $85,000     $120,000      $95,000\n  Livestock Inventory $40,000      $45,000      $52,000\n  Prepaid Expenses    $28,000      $32,000      $35,000\n  Total Current      $210,000     $250,000     $262,000\n\n  Non-Current:\n  Land               $800,000     $850,000     $900,000\n  Buildings/Improv   $350,000     $365,000     $380,000\n  Machinery/Equip    $280,000     $260,000     $245,000\n  Total Non-Current $1,430,000   $1,475,000   $1,525,000\n\n  TOTAL ASSETS     $1,640,000   $1,725,000   $1,787,000\n\nLIABILITIES\n  Current (due <1 yr):\n  Accounts Payable    $15,000      $18,000      $16,000\n  Operating Line      $85,000     $110,000      $75,000\n  Current Debt Pmt    $48,000      $52,000      $55,000\n  Total Current      $148,000     $180,000     $146,000\n\n  Non-Current (due >1 yr):\n  Mortgage            $320,000     $295,000     $270,000\n  Equipment Loans     $125,000      $95,000      $70,000\n  Total Non-Current  $445,000     $390,000     $340,000\n\n  TOTAL LIABILITIES  $593,000     $570,000     $486,000\n\n  NET WORTH (Equity)$1,047,000   $1,155,000   $1,301,000\n\nKEY RATIOS:\n  Current Ratio:    1.42         1.39         1.79\n  Debt-to-Asset:    36.2%        33.0%        27.2%\n  Equity-to-Asset:  63.8%        67.0%        72.8%\n\nTrend: Improving solvency and liquidity each year." },
        { type: "paragraph", text: "Lenders evaluate farm creditworthiness using the Five Cs of Credit: Character (track record of meeting obligations), Capacity (cash flow to service new debt), Capital (equity cushion — net worth relative to debt), Collateral (assets that can secure the loan), and Conditions (market outlook and weather risk). Agricultural lenders typically require: 3 years of tax returns, current balance sheet, cash flow projections for the coming year, and a crop/livestock production history. Organized farms that provide these documents promptly receive faster approvals and better terms." },
        { type: "code", text: "FARM CREDIT CHANNELS\n=====================\n\nChannel               | Best For          | Typical Terms\n----------------------|-------------------|------------------\nFarm Credit System    | Long-term land    | 15-30 yr, competitive\n  (cooperative)       | + major equipment | rates, patronage\n                      |                   | dividends\nFSA (govt direct)     | Beginning farmers | 5-7 yr operating,\n                      | + underserved     | below-market rate\n                      |                   | up to $400K operating\nCommercial Banks      | General farming   | 1-5 yr operating,\n                      |                   | 5-15 yr equipment\n  (Farm Credit ag)    |                   | variable/fixed rates\nLife Insurance Cos    | Large land deals  | 10-30 yr, fixed,\n                      |                   | no prepay penalty\n  (Farm Credit adj)   |                   |\nSeller Financing      | Land purchases    | Negotiable terms,\n                      |                   | flexible structure\nValue-Chain Finance   | Input financing   | Buyer pre-finances\n                      | + working capital | inputs against\n                      |                   | delivery contract\n\nTip: Build relationship with 2-3 lenders.\nCompare terms annually — rates vary 1-3% between\nlenders for identical risk profiles." },
        { type: "paragraph", text: "Cash flow statement preparation is the most important financial exercise for farm survival. Build monthly projections 12 months ahead, showing every expected inflow (crop sales, livestock sales, government payments, off-farm income) and outflow (loan payments, input purchases, insurance premiums, taxes, family living expenses). Identify the tightest months and arrange credit lines accordingly. The goal: never have a month where obligations exceed available cash by more than your credit line capacity." },
        { type: "note", tone: "warn", text: "Never sign a loan without understanding the cash flow impact month by month. A $500,000 equipment loan at 6% for 7 years creates approximately $7,300/month payments — that is $87,600/year of cash outflow before a single seed is planted. Calculate whether your operation can absorb this payment during the worst-case revenue scenario, not the best case." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA FSA — Farm Loan Programs",
              url: "https://www.fsa.usda.gov/about-fsa/structure-organization/farm-loan-programs",
              note: "Direct and guaranteed loans for beginning farmers and ranchers.",
            },
            {
              label: "Oklahoma State AGEC-753 — Developing an Income Statement",
              url: "https://extension.okstate.edu/fact-sheets/print-publications/agec/developing-an-income-statement-agec-753.pdf",
              note: "Accrual-adjusted income statement guidance per the Farm Financial Standards Council.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which financial statement reveals when money actually moves in and out of the farm?", options: ["The income statement showing annual profit", "The tax return filed with the IRS", "The balance sheet showing assets and liabilities", "The cash flow statement tracking timing of actual inflows and outflows"], answerIndex: 3 },
          { question: "What does a current ratio above 1.5 indicate to a farm lender?", options: ["Good short-term liquidity — the farm can comfortably cover its near-term obligations", "Too much land relative to production", "Low operational efficiency", "High profitability and strong yields"], answerIndex: 0 },
          { question: "Why can a farm show $200,000 profit on its income statement but still be unable to make a $50,000 loan payment?", options: ["The income statement is always inaccurate", "Profit is an accounting concept but cash flow reflects actual money available — inventory and receivables may not yet be cash", "Banks do not accept income statements as proof", "The farmer must have made an accounting error"], answerIndex: 1 },
          { question: "What are the Five Cs of Credit that agricultural lenders evaluate?", options: ["Climate, Crop, Country, Currency, Community", "Crop, Cattle, Cash, Conservation, Certification", "Character, Capacity, Capital, Collateral, Conditions", "Cost, Coverage, Credit, Cash, Commitment"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Value Chains & Export Market Access",
      objectives: [
        "Understand — how value chains and margins are distributed from farm to export.",
        "Apply — map a product's value chain and identify margin opportunities.",
        "Analyze — assess export readiness (standards, logistics, certification).",
        "Create — a market-access plan for a target export channel.",
      ],
      content: [
        { type: "paragraph", text: "Value chain analysis maps every step from input supply through production, aggregation, processing, distribution, and retail — revealing where margin concentrates and who captures it. In most commodity chains, farmers capture only 20-40% of the final retail price: a consumer paying $4 for a loaf of bread sees the wheat farmer receive roughly $0.25-0.50. The strategic question is not just what to grow but which value chain node to own — shifting from raw commodity production into aggregation, processing, branding, or direct retail can multiply your share of the consumer dollar." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=DChZsUDZ-s4",
          caption: "FAO policy series: sustainable agribusiness and food value chains.",
          summary: "An FAO policy series video on sustainable agribusiness and food value chains. It shows how value chains support sustainable food systems.",
        },
        { type: "code", text: "VALUE CHAIN MARGIN DISTRIBUTION\n================================\n\nExample: Wheat to Bread Value Chain\n\nNode            | Share of $4 retail | Farmer share?\n----------------|-------------------|---------------\nFarm production | $0.25-0.50 (6-12%)| YES\nElevator/storage| $0.15-0.25 (4-6%) | No\nFlour mill      | $0.40-0.60 (10-15%)| No\nBaker           | $0.80-1.20 (20-30%)| No\nDistributor     | $0.40-0.60 (10-15%)| No\nRetailer        | $0.80-1.20 (20-30%)| No\n\nFarmer gets 6-12 cents of every bread dollar.\n\nExample: Tomato Value Chain Comparison\n\nNode            | Wholesale   | Farmers Mkt | Restaurant\n----------------|-------------|-------------|------------\nFarm share      | 25% ($0.75) | 85% ($2.55) | 70% ($2.80)\nAggregation     | 15%         | --          | --\nTransport       | 10%         | --          | --\nProcessing      | 20%         | --          | --\nRetail          | 30%         | 15%         | 30%\n\nKey: Direct channels capture 3-4x more margin\nthan commodity chains for the same product." },
        { type: "paragraph", text: "Export readiness requires meeting hard compliance requirements that differ by destination market. Phytosanitary certification (pest-free treatment and inspection) is mandatory — treatment options include fumigation (methyl bromide being phased out, replaced by phosphine or heat treatment), cold treatment (maintaining specific temperatures for required durations), and irradiation. Traceability documentation must track product from field to container. Residue testing against destination Maximum Residue Limits (MRLs) is critical — EU MRLs are typically 10-100x stricter than US or Codex Alimentarius standards for the same pesticide-crop combination." },
        { type: "code", text: "EXPORT COMPLIANCE CHECKLIST\n=============================\n\n1. FOOD SAFETY CERTIFICATION\n   [ ] GlobalG.A.P. (required for EU supermarkets)\n   [ ] PrimusGFS or SQF (required for US buyers)\n   [ ] HACCP plan documented and audited\n   [ ] Traceability system (field to shipping container)\n\n2. PHYTOSANITARY\n   [ ] Pest risk analysis for destination country\n   [ ] Pre-shipment treatment (fumigation/cold/heat)\n   [ ] Government inspection certificate\n   [ ] Phytosanitary certificate from NPPO\n\n3. RESIDUE COMPLIANCE\n   [ ] Test against destination country MRLs\n   [ ] EU: strictest globally — check each active ingredient\n   [ ] Maintain spray records with REI (re-entry intervals)\n   [ ] Buffer zones documented for drift prevention\n\n4. PACKAGING & LABELING\n   [ ] Grade standards for destination market\n   [ ] Country of origin labeling\n   [ ] Net weight in metric units\n   [ ] Lot/batch coding for traceability\n\n5. LOGISTICS\n   [ ] Cold chain maintained (reefer container)\n   [ ] Loading plan for optimal air circulation\n   [ ] Temperature monitoring devices in container\n   [ ] Insurance for transit loss/damage\n\nTimeline: Budget 3-6 months for first export.\nCost: $5,000-15,000 for initial certification.\nOngoing: $2,000-5,000/year for maintenance audits." },
        { type: "paragraph", text: "Practical entry paths for smaller producers: Join or form a producer organization (cooperative or marketing group) to aggregate volume needed for export contracts — most buyers require minimum container loads (15-20 metric tons). Start with regional premium markets before attempting intercontinental exports. Use export trading companies that handle compliance for a 5-15% margin — they absorb the certification complexity. Target diaspora markets where demand chains and cultural preferences already exist — African specialty produce in European markets, Asian vegetables in North American cities, Latin American products in US Hispanic communities." },
        { type: "note", tone: "info", text: "The fastest path to premium export revenue is obtaining GlobalG.A.P. certification — it is the de facto standard for European supermarket procurement and increasingly required by major buyers in Asia and the Middle East. The investment ($5,000-15,000 initial, $2,000-5,000/year maintenance) typically pays back within the first export season through 15-30% price premiums." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agribusiness and Value Chains (SADC)",
              url: "https://openknowledge.fao.org/handle/20.500.14283/i6811en",
              note: "How strengthening value chains improves market access for smallholders.",
            },
            {
              label: "Lee et al. 2010 — Global Value Chains & Agrifood Standards (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3411970/",
              note: "How value-chain structure drives food safety and quality standards.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What share of the final retail price do commodity farmers typically capture?", options: ["100% — farmers set final retail prices", "About 75% because farming is highly profitable", "90% or more goes to the farmer", "20-40% — meaning most margin accrues to processors and retailers"], answerIndex: 3 },
          { question: "Why are residue limits (MRLs) a critical challenge for agricultural exporters?", options: ["MRLs differ significantly by country — EU standards are often 10-100x stricter than US or Codex standards for the same pesticide", "MRLs only apply to organic products", "Residue testing is never required for exports", "MRLs are identical in every country worldwide"], answerIndex: 0 },
          { question: "What is the most practical first step for a small producer wanting to access export markets?", options: ["Build a private port facility", "Join or form a producer organization to aggregate the volume needed for export contracts", "Immediately start exporting to the most distant markets", "Stop selling domestically and focus only on exports"], answerIndex: 1 },
          { question: "What certification is the de facto standard for European supermarket procurement?", options: ["USDA Organic only", "ISO 9001 quality management", "GlobalG.A.P. — required by most EU supermarket chains", "Fair Trade certification"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Policy, Subsidies & Strategic Positioning",
      objectives: [
        "Understand — how agricultural policy, subsidies, and trade rules affect farm decisions.",
        "Analyze — evaluate how a policy change would shift a farm's margins.",
        "Evaluate — weigh compliance costs against program benefits.",
        "Create — a strategic positioning plan that uses policy to advantage.",
      ],
      content: [
        { type: "paragraph", text: "Government policy shapes farm economics more than weather in many regions — and more consistently. Direct payments, price support programs, subsidized crop insurance, conservation program payments (EQIP, CSP, CRP in the US), trade tariffs, and environmental regulations collectively represent 20-40% of net farm income in many developed countries. Ignoring available programs is equivalent to leaving $50-200 per acre on the table annually. The farms that thrive are run by operators who treat policy engagement as a core business function, not an afterthought." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=kRuXXuI2-uI",
          caption: "How farm subsidies work.",
          summary: "A video on how farm subsidies work. It explains what farm subsidies are and how they support farmers.",
        },
        { type: "code", text: "US FARM PROGRAM LANDSCAPE (2024-2028)\n=======================================\n\nSAFETY NET PROGRAMS:\n  ARC-CO (Agriculture Risk Coverage - County):\n    Triggers payments when county revenue falls below\n    86% of benchmark. No premiums. Good for:\n    widespread yield loss or price decline.\n  PLC (Price Loss Coverage):\n    Triggers when market price falls below reference price.\n    No premiums. Good for: price-focused protection.\n  Choice: ARC-CO or PLC (annual election, some counties\n  favor one over the other based on local yield history).\n\nCONSERVATION PROGRAMS (often better than safety net):\n  EQIP (Environmental Quality Incentives Program):\n    Cost-share 50-75% of conservation practice costs.\n    Covers: cover crops, no-till equipment, waterways,\n    nutrient management, irrigation efficiency.\n    Payment: $30-50/acre for cover crops,\n             $15,000-300,000 for practice installation.\n  CSP (Conservation Stewardship Program):\n    Annual payments for adopting/enhancing practices.\n    $15-30/acre annual payment for 5-year contracts.\n    Total: $75-150/acre over contract term.\n  CRP (Conservation Reserve Program):\n    Annual rental payments for retiring marginal land.\n    $50-200/acre/year depending on land capability.\n    10-15 year contracts.\n\nTRADE PROGRAMS:\n  MFP (Market Facilitation Program): Ad hoc tariffs\n    responses — unpredictable but historically substantial.\n  GSM (Generalized System of Preferences): Tariff\n    reductions for developing country exports.\n  FTA preferences: Reduced tariffs under free trade\n    agreements (USMCA, EU-Mercosur, etc.)." },
        { type: "paragraph", text: "Strategic reading goes beyond claiming current subsidies — anticipate where policy is heading. Carbon payment schemes (Indigo Ag, Nori, Bayer Carbon Program) are offering $15-30/ton for verified soil carbon sequestration. Water-use restrictions in western US states and Mediterranean regions are making irrigation efficiency investments eligible for 50-75% cost-share. Nitrogen regulations (EU Nitrates Directive, potential US nutrient management rules) are creating demand for precision application technology. The EU Deforestation Regulation (EUDR) requires proof that imports did not cause deforestation — reshaping global supply chains." },
        { type: "code", text: "EMERGING POLICY OPPORTUNITIES\n==============================\n\nCarbon Markets:\n  Indigo Ag Carbon:     $15-20/ton for sequestration\n  Nori:                 $15-25/ton (tonne CO2 removed)\n  Bayer Carbon Program:  $6-15/acre for practices\n  Verra VCS:            $10-200/ton (voluntary market)\n  \n  Eligible practices:\n  - No-till/minimum tillage:    0.3-0.8 tC/ha/yr\n  - Cover cropping:             0.2-0.5 tC/ha/yr\n  - Rotational grazing:         0.5-1.5 tC/ha/yr\n  - Agroforestry:               2.0-8.0 tC/ha/yr\n\nWater Policy:\n  - EQIP irrigation efficiency: 50-75% cost-share\n  - Water market participation (sell surplus rights)\n  - Deficit irrigation optimization for compliance\n\nNutrient Regulation:\n  - 4R Nutrient Stewardship certification\n  - Precision variable-rate application\n  - Manure management plan compliance\n  - Buffer strips for nutrient runoff\n\nDeforestation-Free Supply Chains:\n  EU EUDR (effective Dec 2024):\n  - Proves production did not cause deforestation\n  - Affects: soy, palm oil, beef, cocoa, coffee, rubber\n  - GPS coordinates of production required\n  - Creates premium for compliant exporters" },
        { type: "paragraph", text: "Position your farm for optionality: diversified market channels reduce exposure to any single policy shock (a tariff change hurts commodity exporters but not direct-market farmers). Documented sustainability practices qualify you for emerging incentive programs before they become competitive. Financial reserves buy time to adapt rather than being forced to liquidate assets at distressed prices. The farms that survive policy volatility are built for it deliberately — they do not wait for the next Farm Bill to start planning." },
        { type: "note", tone: "info", text: "The most profitable government programs for most farmers are conservation cost-shares (EQIP, CSP), not commodity safety net payments. EQIP covers 50-75% of costs for practices you probably want to adopt anyway (cover crops, no-till, waterways). Apply annually — the application window is typically October-November, and under-application means money goes unclaimed." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA ERS — Farm & Commodity Policy",
              url: "https://www.ers.usda.gov/topics/farm-economy/farm-commodity-policy",
              note: "Overview of commodity programs and farm bill provisions (shared with Course 37).",
            },
            {
              label: "USDA ERS — Title I Crop Commodity Program Provisions",
              url: "https://www.ers.usda.gov/topics/farm-economy/farm-commodity-policy/title-i-crop-commodity-program-provisions",
              note: "How ARC/PLC payments work — essential for subsidy-aware positioning.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why should farmers track emerging policy trends like carbon payment schemes early rather than waiting?", options: ["Tracking policies is required by law for all farmers", "Subsidy programs always decline over time", "Policies never change so early tracking is unnecessary", "Early movers capture compliance premiums and program payments while late movers face penalties and miss opportunities"], answerIndex: 3 },
          { question: "What gives farms the most resilience against policy shocks and market volatility?", options: ["Diversified market channels, documented sustainability practices, and financial reserves", "Ignoring government regulations entirely", "Taking on maximum debt to expand quickly", "Single-crop focus for maximum efficiency"], answerIndex: 0 },
          { question: "Which government programs typically provide the best return on investment for most farmers?", options: ["Commodity price support payments", "Conservation cost-share programs like EQIP and CSP that cover 50-75% of practice costs", "Trade tariff payments", "Farm loan interest rate subsidies only"], answerIndex: 1 },
          { question: "How does the EU Deforestation Regulation (EUDR) affect global agricultural supply chains?", options: ["It eliminates all tariffs on agricultural imports", "It has no impact on farming practices", "It requires proof that imported commodities did not cause deforestation, reshaping supply chains and creating premiums for compliant exporters", "It only affects European farmers"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
