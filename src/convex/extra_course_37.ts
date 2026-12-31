import type { CourseModule } from "./schema";

export type ExtraCourse = {
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse37: ExtraCourse = {
  title: "Agricultural Economics & Market Analysis",
  description:
    "Master the economics of farming: market analysis, commodity pricing, value chains, farm financial management, and strategies for maximizing profitability.",
  category: "Agribusiness & Management",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 33,
  order: 37,
  instructor: "Dr. Economic Fields",
  instructorTitle: "Agricultural Economist",
  modules: [
    {
      title: "Introduction to Agricultural Economics",
      objectives: [
        "Remember — define agricultural economics and its core questions.",
        "Understand — explain why food supply and demand are inelastic.",
        "Apply — use the Cobweb model to anticipate a price cycle.",
        "Analyze — interpret a price change through supply and demand.",
      ],
      content: [
        { type: "heading", text: "Understanding Farm Economics" },
        {
          type: "paragraph",
          text: "Agricultural economics applies economic theory to the production and distribution of food and fiber. Understanding these principles helps farmers make better business decisions, from what to grow to when to sell.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=STLMbzI3g48",
          caption: "Introduction to agricultural economics and its core concepts — Agri Eco lecture 1.",
          summary: "Lecture 1 of an agricultural economics course. It introduces the core concepts of agricultural economics and how they apply to farming.",
        },
        {
          type: "paragraph",
          text: "Unlike other industries, agriculture faces unique economic challenges: perishable products, weather-dependent supply, seasonal production cycles, and biological growth periods that cannot be accelerated. A farmer who planted corn in April cannot suddenly switch to soybeans in July when soybean prices spike.",
        },
        {
          type: "paragraph",
          text: "Supply and Demand in Agriculture: The price elasticity of demand for food is low (0.2-0.4) — people buy roughly the same amount regardless of price. Supply elasticity is also low in the short run because crops take months to grow. This means small supply changes (a drought reducing harvest by 10%) can cause large price swings (30-50% price increase). Understanding this 'inelastic equilibrium' is fundamental to agricultural economics.",
        },
        {
          type: "paragraph",
          text: "The Cobweb Model explains why agricultural prices cycle. If corn prices are high this year, farmers plant more next year, causing oversupply and price drops, then plant less the following year, causing shortages and high prices again. This 3-5 year price cycle is predictable and exploitable by farmers who understand it.",
        },
        {
          type: "code",
          text: "=== AGRICULTURAL ECONOMICS KEY CONCEPTS ===\n\nPrice Elasticity of Demand (food): 0.2-0.4\n  Meaning: 10% price increase → only 2-4% demand decrease\n  Impact: Small supply changes = large price swings\n\nPrice Elasticity of Supply (short run): 0.1-0.3\n  Meaning: Takes months to adjust production\n  Impact: Cannot respond quickly to price signals\n\nThe Cobweb Model (3-5 year price cycles):\nYear 1: High prices → Farmers plant more\nYear 2: Oversupply → Prices crash\nYear 3: Low prices → Farmers plant less\nYear 4: Shortage → Prices spike again\nYear 5: Cycle repeats\n\nFarmers who understand this cycle can:\n- Buy land/equipment during downturns (cheap)\n- Lock in prices during peaks (hedge)\n- Diversify to smooth income across cycles\n\n=== PRICE DISCOVERY HIERARCHY ===\nLevel 1: Farm gate price (lowest — no marketing costs)\nLevel 2: Local elevator/processor price\nLevel 3: Regional market price\nLevel 4: National commodity exchange price\nLevel 5: International benchmark (CBOT, ICE)\n\nEach level adds marketing costs but provides more\ntransparency and price competition.",
        },
        {
          type: "note",
          tone: "info",
          text: "The FAO reports that global food demand will increase by 60% by 2050, creating enormous economic opportunities for efficient producers. Understanding agricultural economics today positions you to capture this growing demand.",
        },
        {
          type: "list",
          items: [
            "Supply and demand dynamics in agriculture",
            "Price elasticity of agricultural products (0.2-0.4 for demand)",
            "The Cobweb Model explaining 3-5 year price cycles",
            "Market structures: perfect competition vs. oligopoly",
            "International trade and global food markets",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA ERS - Farm Sector Income & Finances",
            url: "https://www.ers.usda.gov/topics/farm-economy/farm-sector-income-finances",
            note: "The big picture: national and state farm income, costs and the forces behind them.",
          },
          {
            label: "AgMRC - Agricultural Marketing Resource Center",
            url: "https://www.agmrc.org/",
            note: "Commodity-by-commodity economics, margins and market structure reference.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Agricultural Economics Basics",
          passPercent: 70,
          questions: [
            {
              question: "What makes agricultural economics unique compared to other industries?",
              options: [
                "Perishable products, weather-dependent supply, and seasonal cycles that cannot be accelerated",
                "Government involvement",
                "High profit margins",
                "Low labor requirements",
              ],
              answerIndex: 0,
            },
            {
              question: "Why do small supply changes cause large price swings in agriculture?",
              options: [
                "Both supply and demand have low price elasticity (inelastic equilibrium)",
                "Farmers cooperate to fix prices",
                "The government sets all food prices",
                "Only one farmer produces each crop",
              ],
              answerIndex: 0,
            },
            {
              question: "According to the Cobweb Model, what happens after a year of high crop prices?",
              options: [
                "Nothing changes",
                "Farmers plant more, causing oversupply and price drops the following year",
                "Farmers plant less because costs are high",
                "Prices stay high permanently",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the approximate price elasticity of demand for food?",
              options: [
                "1.0 (unit elastic)",
                "10.0 (perfectly elastic)",
                "0.2-0.4 (highly inelastic)",
                "2.0-4.0 (highly elastic)",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Commodity Markets & Pricing",
      objectives: [
        "Remember — name the main commodity markets and their benchmarks.",
        "Understand — explain how futures, basis, and cash prices relate.",
        "Apply — read a commodity quote and compute a local expected price.",
        "Evaluate — judge when to sell at harvest versus store for later.",
      ],
      content: [
        { type: "heading", text: "How Commodity Prices Are Set" },
        {
          type: "paragraph",
          text: "Commodity markets determine the prices farmers receive for their products. Understanding how these markets work — including futures contracts, options, and spot markets — is essential for managing price risk.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=EtqVmE2U4Xo",
          caption: "How commodity markets work.",
          summary: "A Wall Street Journal explainer on how commodity markets work. It covers how prices are set and how traders buy and sell commodities.",
        },
        {
          type: "paragraph",
          text: "Major commodity exchanges include the Chicago Board of Trade (CBOT) for grains, the Intercontinental Exchange (ICE) for cotton and coffee, and local markets that set regional prices based on supply-demand conditions.",
        },
        {
          type: "paragraph",
          text: "Futures Contracts Explained: A corn futures contract on CBOT is for 5,000 bushels (≈127 metric tons). If a farmer expects to harvest 10,000 bushels in October, they can sell 2 October corn futures contracts now at $4.50/bushel, locking in a guaranteed price regardless of what happens to the market. If October corn drops to $3.80, the farmer still receives $4.50. If it rises to $5.20, the farmer still receives $4.50 — but can profit from the price increase on their unhedged bushels.",
        },
        {
          type: "paragraph",
          text: "Options give the right, but not the obligation, to buy (call) or sell (put) a commodity at a specified price. A put option acts like crop insurance — if prices fall below your strike price, the option pays you the difference. The cost (premium) is like an insurance premium. Many farmers use options when they want downside protection but also want to benefit if prices rise.",
        },
        {
          type: "paragraph",
          text: "Basis: The difference between the local cash price and the futures price. Strong basis (local price close to futures) means good local demand. Weak basis means oversupply locally. Basis is often more predictable than futures prices, making it a powerful tool for marketing decisions.",
        },
        {
          type: "code",
          text: "=== FUTURES CONTRACT EXAMPLE ===\nCorn futures: 5,000 bushels per contract\nCurrent December futures price: $4.50/bushel\nFarmer's expected harvest: 10,000 bushels\n\nStrategy: Sell 2 December corn contracts at $4.50\nGuaranteed revenue: 10,000 × $4.50 = $45,000\n\nScenario A (prices drop to $3.80):\n  Cash market: 10,000 × $3.80 = $38,000\n  Futures profit: 2 × (4.50-3.80) × 5,000 = $7,000\n  Net: $38,000 + $7,000 = $45,000 ✓\n\nScenario B (prices rise to $5.20):\n  Cash market: 10,000 × $5.20 = $52,000\n  Futures loss: 2 × (4.50-5.20) × 5,000 = -$7,000\n  Net: $52,000 - $7,000 = $45,000 ✓\n\n=== OPTIONS STRATEGY (PUT OPTION) ===\nBuy put option: $4.00 strike price, premium = $0.25/bu\nCost: 10,000 × $0.25 = $2,500\n\nIf price drops to $3.50:\n  Option payoff: (4.00 - 3.50) × 10,000 = $5,000\n  Net gain: $5,000 - $2,500 = $2,500 protection\n\nIf price rises to $5.00:\n  Option expires worthless (you sell at $5.00 cash)\n  Net cost: $2,500 premium (like insurance)\n  You keep the upside: $5.00 vs $4.00 strike\n\n=== BASIS TRADING ===\nFutures price (Dec corn):     $4.50\nLocal basis (your elevator):  -$0.30\nCash price you receive:       $4.20\n\nStrong basis (< -$0.10): Sell now, basis is favorable\nWeak basis (> -$0.50): Store grain, wait for basis to strengthen\n\nBasis typically strengthens as harvest approaches\nbecause local supply pressure eases.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never speculate with money you cannot afford to lose. Futures trading can amplify both gains and losses. The $45,000 guarantee above works both ways — if you sell futures at $4.50 and prices rise to $5.20, you still receive only $4.50. Many farmers hedge only 50-75% of expected production to balance protection with upside potential.",
        },
        {
          type: "list",
          items: [
            "Spot markets (immediate delivery) vs. futures markets (future delivery)",
            "How futures contracts hedge price risk with guaranteed revenue",
            "Options (puts for downside protection, calls for upside participation)",
            "Basis trading: local price = futures ± basis",
            "Price discovery through auction systems and electronic exchanges",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA AMS - Market News",
            url: "https://www.ams.usda.gov/market-news",
            note: "Official daily and weekly prices for grains, livestock, produce and more.",
          },
          {
            label: "USDA ERS - Farm & Commodity Policy",
            url: "https://www.ers.usda.gov/topics/farm-economy/farm-commodity-policy",
            note: "How markets, reference prices and government programs interact.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Commodity Markets Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is a futures contract in agriculture?",
              options: [
                "A promise to grow crops in the future",
                "A loan for farming equipment",
                "An insurance policy for crops",
                "An agreement to buy/sell a commodity at a set price on a future date",
              ],
              answerIndex: 3,
            },
            {
              question: "Why do many farmers use options instead of futures for hedging?",
              options: [
                "Options provide downside protection while allowing upside participation if prices rise",
                "Options are always cheaper than futures",
                "Options guarantee higher profits",
                "Options do not cost anything",
              ],
              answerIndex: 0,
            },
            {
              question: "What does a 'strong basis' ($-0.05) indicate?",
              options: [
                "The farmer should store grain",
                "Good local demand — the local price is close to the futures price",
                "Oversupply in the local market",
                "Futures prices are falling",
              ],
              answerIndex: 1,
            },
            {
              question: "How many bushels are in one CBOT corn futures contract?",
              options: [
                "50,000 bushels",
                "100 bushels",
                "5,000 bushels",
                "1,000 bushels",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Farm Financial Management",
      objectives: [
        "Remember — list the core farm financial statements.",
        "Understand — explain the difference between profit and cash flow.",
        "Apply — build a simple budget for one enterprise.",
        "Analyze — use ratios to judge the financial health of a farm.",
      ],
      content: [
        { type: "heading", text: "Managing Your Farm's Finances" },
        {
          type: "paragraph",
          text: "Sound financial management is the backbone of a successful farming operation. This module covers budgeting, cash flow management, record-keeping, and financial analysis tools every farmer needs.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9ACrufWH8Io",
          caption: "Introduction to farm business management and records.",
          summary: "An introduction to farm business management and records. It covers the records a farm needs and how they support business decisions.",
        },
        {
          type: "paragraph",
          text: "The Three Financial Statements every farm needs: Balance Sheet (what you own vs. what you owe at a point in time), Income Statement (revenue minus expenses over a period), and Cash Flow Statement (actual cash in and out, critical because profits on paper don't pay bills).",
        },
        {
          type: "paragraph",
          text: "Break-Even Analysis is the most important calculation for farm decision-making. It tells you the minimum price you need to cover all costs. If the market price is above break-even, you profit. If below, you lose money on every bushel. Always calculate break-even for each crop separately, including both variable costs (seed, fertilizer, chemicals) and fixed costs (land, equipment, insurance, overhead).",
        },
        {
          type: "paragraph",
          text: "Cash Flow Timing: Unlike a factory that sells daily, farmers spend heavily for months before earning anything. A corn farmer might spend $600/acre from March through August but not receive revenue until October. Managing this 6-7 month cash gap requires careful planning — lines of credit, pre-harvest marketing, and operating loans.",
        },
        {
          type: "code",
          text: "=== BREAK-EVEN ANALYSIS ===\n\nBreak-Even Price = Total Costs / Expected Yield\n\nExample:\nTotal Costs: $5,000/acre\n  Variable costs: $3,200/acre\n    Seed:           $120\n    Fertilizer:     $180\n    Chemicals:      $95\n    Fuel/Labor:     $200\n    Equipment:      $280\n    Drying/Hauling: $125\n    Crop insurance:  $50\n  Fixed costs: $1,800/acre\n    Land (rent/taxes): $350\n    Equipment (depreciation+interest): $150\n    Overhead:         $100\n\nExpected Yield: 180 bushels/acre\nBreak-Even Price: $5,000 / 180 = $27.78/bushel\n\n=== CASH FLOW CALENDAR (Corn) ===\nMonth     Expenses    Revenue    Net Cash\nJan:      -$500       $0         -$500\nFeb:      -$1,200     $0         -$1,200\nMar:      -$2,800     $0         -$2,800\nApr:      -$3,500     $0         -$3,500\nMay:      -$1,800     $0         -$1,800\nJun:      -$1,200     $0         -$1,200\nJul:      -$800       $0         -$800\nAug:      -$600       $0         -$600\nSep:      -$400       $0         -$400\nOct:      -$200       +$48,000   +$47,800\nNov:      -$100       $0         -$100\nDec:      -$200       $0         -$200\n\nTotal annual cash need before harvest:\n  $13,200 in expenses with zero income\n  = Line of credit needed: $13,200 minimum\n\n=== KEY FINANCIAL RATIOS ===\nCurrent Ratio:       Current Assets / Current Liabilities\n  Healthy: > 2.0\n  Danger:  < 1.2\n\nDebt-to-Asset:       Total Debt / Total Assets\n  Healthy: < 0.30\n  Danger:  > 0.60\n\nOperating Expense Ratio: Operating Expenses / Gross Revenue\n  Healthy: < 0.70\n  Danger:  > 0.85\n\nReturn on Assets:    Net Income / Total Assets\n  Good: > 5%\n  Excellent: > 10%",
        },
        {
          type: "note",
          tone: "info",
          text: "Farm profitability correlates more strongly with cost control than with revenue maximization. The most profitable farmers in any region typically have the lowest per-unit costs, not the highest yields. Focus on reducing break-even rather than just chasing higher yields.",
        },
        {
          type: "list",
          items: [
            "The three financial statements: Balance Sheet, Income Statement, Cash Flow",
            "Break-even analysis for different crops and scenarios",
            "Cash flow timing: 6-7 months of expenses before harvest revenue",
            "Financial ratios: Current ratio, debt-to-asset, operating expense ratio",
            "Working capital and managing operating lines of credit",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "FINBIN - Farm Financial Database",
            url: "https://finbin.umn.edu/",
            note: "Benchmark whole-farm financials from thousands of real farms - compare your numbers.",
          },
          {
            label: "farmdoc daily - University of Illinois",
            url: "https://farmdocdaily.illinois.edu/",
            note: "Weekly research-based analysis of farm financial health, margins and management.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Farm Finance Quiz",
          passPercent: 70,
          questions: [
            {
              question: "If total costs are $8,000/acre and expected yield is 200 bushels/acre, what is the break-even price?",
              options: [
                "$25/bushel",
                "$30/bushel",
                "$50/bushel",
                "$40/bushel",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is cash flow management critical for farms?",
              options: [
                "Farms spend heavily for 6-7 months before receiving any harvest revenue",
                "Banks do not lend to farmers",
                "Farm expenses are always paid in cash",
                "Revenue comes every month evenly",
              ],
              answerIndex: 0,
            },
            {
              question: "What does a current ratio below 1.2 signal?",
              options: [
                "Your yields are too low",
                "Financial danger — you may not be able to pay short-term obligations",
                "The farm is highly profitable",
                "You should invest in more equipment",
              ],
              answerIndex: 1,
            },
            {
              question: "What correlates most strongly with farm profitability?",
              options: [
                "Growing the most expensive crops",
                "Buying the newest equipment",
                "Cost control and low per-unit costs",
                "Having the highest yields in the region",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Value Chain Analysis",
      objectives: [
        "Remember — define a value chain and name its stages.",
        "Understand — explain how margins divide across chain players.",
        "Apply — map a product’s chain and find margin opportunities.",
        "Evaluate — judge where adding value on-farm actually pays.",
      ],
      content: [
        { type: "heading", text: "From Farm to Fork: The Value Chain" },
        {
          type: "paragraph",
          text: "The agricultural value chain encompasses every step from input supply to final consumer sale. Understanding where value is created — and captured — helps farmers negotiate better prices and identify new business opportunities.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zBtnKPEo1mM",
          caption: "How an agricultural value chain should work.",
          summary: "A video on how an agricultural value chain should work. It explains the stages from production to the final consumer and where value is added.",
        },
        {
          type: "paragraph",
          text: "Farmers typically receive only 15-30% of the final retail price of food. A consumer paying $4.00 for a loaf of bread sees only $0.40-$0.60 go to the wheat farmer. The rest goes to milling, packaging, distribution, retail, and marketing. By adding value through processing, packaging, or direct marketing, producers can capture a larger share of the consumer dollar.",
        },
        {
          type: "paragraph",
          text: "Value Addition Tiers: Tier 1 — Raw commodity (lowest price, highest competition): selling grain at the elevator. Tier 2 — Basic processing: cleaning, grading, packaging. Tier 3 — Value-added products: flour, juice, dried fruit. Tier 4 — Branded specialty: artisan bread, organic preserves, farm-branded products. Each tier captures more value but requires more investment and marketing skill.",
        },
        {
          type: "paragraph",
          text: "Direct Marketing Channels: Farmers markets capture 80-100% of retail value. CSA (Community Supported Agriculture) captures 100% with upfront payment. Online sales with home delivery capture 70-90%. Wholesale to restaurants captures 40-60%. Wholesale to grocery stores captures 25-40%. The elevator/commodity buyer captures only 15-25%. Choose channels based on your market access, volume, and willingness to handle marketing.",
        },
        {
          type: "code",
          text: "=== VALUE CHAIN PRICE COMPARISON ===\nWheat: Consumer pays $4.00/loaf bread\n  Wheat farmer receives:     $0.40 (10%)\n  Mill receives:             $0.60 (15%)\n  Baker receives:            $1.20 (30%)\n  Distributor receives:      $0.40 (10%)\n  Retailer receives:         $1.40 (35%)\n\n=== FARMER'S SHARE BY CHANNEL ===\nChannel                    Farmer Share   Effort\nCommodity elevator:        15-25%         Low\nWholesale to grocery:      25-40%         Low-Med\nWholesale to restaurants:  40-60%         Medium\nFarmers market:            80-100%        High\nCSA (pre-season sales):    100%           High\nOnline direct:             70-90%         High\nOn-farm retail:            80-100%        High\n\n=== VALUE ADDITION ECONOMICS (Tomatoes) ===\nRaw tomato at market:       $1.00/lb\nWashed + packed:           $2.00/lb\nFresh salsa (recipe):      $4.00/lb\nBranded artisan salsa:     $6.00/lb\n\nProcessing investment:\n  Commercial kitchen rental: $50/hour\n  Labels + packaging:        $0.50/unit\n  Food safety certification: $500/year\n  Marginal cost per jar:     $1.50\n  Sale price per jar:        $5.00-$8.00\n  Gross margin:              $3.50-$6.50 per jar",
        },
        {
          type: "note",
          tone: "info",
          text: "Community Supported Agriculture (CSA) models allow farmers to capture 100% of the retail price by selling directly to consumers. CSA members pay upfront before the season begins, providing critical cash flow for spring planting.",
        },
        {
          type: "list",
          items: [
            "Input suppliers (seeds, fertilizer, equipment)",
            "Production (the farm itself)",
            "Post-harvest handling and storage",
            "Processing and manufacturing (value addition)",
            "Distribution, retail, and direct-to-consumer channels",
            "Consumer markets and willingness to pay premiums",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "FAO - Developing Sustainable Food Value Chains: Guiding Principles",
            url: "https://openknowledge.fao.org/handle/20.500.14283/i4284e",
            note: "The FAO framework for mapping chain actors, margins and upgrading opportunities.",
          },
          {
            label: "AgMRC - Value Added Agriculture",
            url: "https://www.agmrc.org/value-added-agriculture",
            note: "Where margins accumulate - and how farms capture more of the chain.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Value Chain Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of the retail food price do farmers typically receive?",
              options: [
                "50-70%",
                "30-50%",
                "5-10%",
                "15-30%",
              ],
              answerIndex: 3,
            },
            {
              question: "Which value addition tier captures the most value per unit?",
              options: [
                "Tier 4 — Branded specialty products ($6.00/lb vs $1.00/lb raw)",
                "Tier 1 — Raw commodity at the elevator",
                "Tier 2 — Basic cleaning and grading",
                "All tiers capture equal value",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the main financial advantage of a CSA model?",
              options: [
                "No food safety requirements",
                "Upfront payment before the season provides critical cash flow for planting",
                "Lower production costs",
                "Less marketing effort",
              ],
              answerIndex: 1,
            },
            {
              question: "Which direct marketing channel typically captures the highest percentage of retail value?",
              options: [
                "Commodity elevator (15-25%)",
                "Wholesale to restaurants (40-60%)",
                "CSA or on-farm retail (80-100%)",
                "Wholesale to grocery stores (25-40%)",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Agricultural Policy & Subsidies",
      objectives: [
        "Remember — name the main policy tools that affect farms.",
        "Understand — explain how subsidies and trade rules shift farm decisions.",
        "Apply — assess how a policy change affects a specific enterprise.",
        "Evaluate — judge the trade-offs of subsidy dependence.",
      ],
      content: [
        { type: "heading", text: "Government Policies Affecting Farm Income" },
        {
          type: "paragraph",
          text: "Government agricultural policies — from price supports and subsidies to trade agreements and environmental regulations — profoundly impact farm profitability. Understanding these policies helps farmers plan strategically.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=fcaHIn3AKPk",
          caption: "Agricultural subsidies — what is the Common Agricultural Policy?",
          summary: "A video that explains agricultural subsidies through the Common Agricultural Policy. It covers what subsidies are and how the policy supports farmers.",
        },
        {
          type: "paragraph",
          text: "In the US, the Farm Bill (renewed every 5 years) governs agricultural policy, allocating billions in subsidies, crop insurance, nutrition programs, and conservation initiatives. The 2018 Farm Bill authorized $428 billion over 5 years, with 76% going to nutrition programs (SNAP), 9% to crop insurance, 7% to conservation, and 8% to commodity programs.",
        },
        {
          type: "paragraph",
          text: "Crop Insurance: The Federal Crop Insurance Program subsidizes 60-68% of premiums, making it affordable for farmers. Coverage options include yield protection (covers yield losses), revenue protection (covers price × yield losses), and whole-farm revenue protection (covers total farm income). Most commercial farmers purchase at least revenue protection.",
        },
        {
          type: "paragraph",
          text: "Trade Policy Impact: Tariffs and trade agreements directly affect farm income. The 2018-2019 US-China trade war reduced US agricultural exports by $27 billion, devastating soybean farmers who lost their largest export market. Conversely, the USMCA (replacing NAFTA) secured $2 billion in new dairy access to Canada. Understanding trade policy is essential for export-dependent commodities.",
        },
        {
          type: "paragraph",
          text: "Conservation Policy: Programs like CRP (Conservation Reserve Program) pay farmers $50-$300/acre to take environmentally sensitive land out of production. EQIP (Environmental Quality Incentives Program) provides cost-share payments (50-75%) for conservation practices like cover cropping, waterways, and nutrient management. These programs can add significant income while improving environmental outcomes.",
        },
        {
          type: "code",
          text: "=== US FARM BILL ALLOCATION (2018) ===\nTotal authorized: $428 billion over 5 years\n\nNutrition (SNAP):        76% ($325B)\nCommodity Programs:       8% ($34B)\nConservation:             7% ($30B)\nCrop Insurance:           9% ($38B)\nResearch/Trade/Other:     (remaining)\n\n=== CROP INSURANCE OPTIONS ===\nType                   Coverage              Subsidy\nYield Protection:     Yield loss only       60-62%\nRevenue Protection:   Price × yield loss    60-68%\nWhole-Farm Revenue:   Total farm income     80% (new farmers)\n\nCost example (Revenue Protection):\n  Premium rate: 8% of coverage value\n  Coverage value: $800/acre × 180 bu × $4.50 = $648,000\n  Total premium: $51,840\n  Farmer pays (35%): $18,144\n  Government pays (65%): $33,696\n\n=== CONSERVATION PROGRAM PAYMENTS ===\nCRP (Conservation Reserve Program):\n  Annual rental payment: $50-$300/acre\n  Contract length: 10-15 years\n  Best for: Erodible land, wetland buffers\n\nEQIP (Environmental Quality Incentives):\n  Cost-share: 50-75% of practice cost\n  Max payment: $450,000 over contract life\n  Practices: Cover crops, waterways, nutrient mgmt\n\n=== TRADE IMPACT EXAMPLE (2018-2019) ===\nUS-China trade war:\n  Soybean exports to China: -75%\n  Total ag export loss: $27 billion\n  Farmer relief payments: $28 billion (MFP)\n  Long-term market share lost: permanent damage\n\nLesson: Diversify export markets to reduce\n  dependence on any single buyer.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Government subsidies should supplement — not replace — sound business planning. Markets can change, policies can be restructured, and direct payments can disappear. Build a business that is profitable without subsidies; treat any government support as a bonus, not a business model.",
        },
        {
          type: "list",
          items: [
            "Direct payments vs. price support programs",
            "Crop insurance programs with 60-68% subsidized premiums",
            "Conservation reserve programs (CRP) paying $50-$300/acre",
            "Trade agreements and tariff impacts (e.g., $27B loss in trade war)",
            "Environmental regulations and compliance costs",
            "Farm Bill allocation: 76% nutrition, 9% crop insurance, 7% conservation",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA ERS - Farm Bill Spending",
            url: "https://www.ers.usda.gov/topics/farm-economy/farm-commodity-policy/farm-bill-spending",
            note: "How commodity programs, crop insurance and conservation split farm bill outlays.",
          },
          {
            label: "USDA ERS - Title I Crop Commodity Program Provisions",
            url: "https://www.ers.usda.gov/topics/farm-economy/farm-commodity-policy/title-i-crop-commodity-program-provisions",
            note: "PLC/ARC mechanics - payment yields, reference prices and how support reaches farms.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Farm Policy Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What percentage of the US Farm Bill goes to nutrition programs (SNAP)?",
              options: [
                "9%",
                "8%",
                "50%",
                "76%",
              ],
              answerIndex: 3,
            },
            {
              question: "What does crop insurance revenue protection cover?",
              options: [
                "Losses from both price declines AND yield losses combined",
                "Only yield losses from weather",
                "Only price declines in the market",
                "Equipment damage from natural disasters",
              ],
              answerIndex: 0,
            },
            {
              question: "How much did the 2018-2019 US-China trade war cost in agricultural exports?",
              options: [
                "$27 billion",
                "$5 billion",
                "$100 billion",
                "$1 billion",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should government subsidies not be the foundation of a farm business plan?",
              options: [
                "The government never changes agricultural policy",
                "Policies change, markets shift, and subsidies can be restructured or eliminated",
                "Subsidies are illegal for most farmers",
                "Subsidies are too small to matter",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Price Risk Management & the Marketing Plan",
      objectives: [
        "Remember — list the price-risk tools: cash, forward, futures, and options.",
        "Understand — explain basis and how it sets the local price you receive.",
        "Apply — build a marketing plan with price targets and staggered sales.",
        "Evaluate — choose the right risk tool for a farm’s cost structure.",
      ],
      content: [
        { type: "heading", text: "Locking in Prices Without Guessing" },
        {
          type: "paragraph",
          text: "Price risk is the second great risk of farming after production risk. Because food demand is inelastic, a small surplus or shortage can swing prices 30-50%, and the Cobweb cycle means the market price at your harvest may have little to do with the price when you planted. The goal of a marketing plan is not to predict prices but to remove the gamble: decide in advance what prices are acceptable and use the tools available to lock them in.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=W6NfmAulzBI",
          caption: "Understanding commodity futures and options for farm price risk management.",
          summary: "A Farms.com Market School lesson on commodity futures and options. It explains how these tools help farms manage price risk.",
        },
        {
          type: "paragraph",
          text: "The price-risk ladder starts at the simplest tool. A cash sale at harvest pays today’s price with no obligation beyond delivery. A forward contract agrees a price and quantity with a buyer before harvest — you give up upside for certainty, and the buyer takes the risk of supply. Deferred pricing delivers the crop now but prices it later, useful when you believe prices will rise. Futures contracts standardise delivery at an exchange; hedging with futures locks a price by taking an opposite position. Options are the flexible tool: buying a put option sets a price floor while leaving the upside open — you pay a premium for that insurance.",
        },
        {
          type: "paragraph",
          text: "Basis is the bridge between futures and your farm gate: local cash price = futures price − basis. Basis is normally negative (your local price sits below the exchange) and reflects freight, handling, and local supply and demand. It widens at harvest when supply floods in and narrows later in the season. A farmer who understands basis can decide whether to store: if futures are flat but basis is expected to narrow by $0.15, storing for three months can add that margin. A simple example: futures at $4.50, expected basis −$0.30 gives an expected cash price of $4.20. Buying a $4.20 put at a $0.15 premium sets a floor of $4.05 while keeping any rally above the strike.",
        },
        {
          type: "note",
          tone: "info",
          text: "A marketing plan does not have to use futures at all. Many small farms manage risk with forward contracts to a local buyer, staggered sales, and a written price floor they refuse to sell below. The tools should fit the farm — a plan you will not follow is worse than no plan.",
        },
        {
          type: "code",
          text: "MARKETING PLAN TEMPLATE\n------------------------\n1. Know your breakeven (from your enterprise budget)\n   Minimum acceptable price = breakeven + required margin\n2. Set three targets per crop:\n   [floor]  below this you store or forward-contract\n   [target] covers costs + planned profit — sell a third here\n   [dream]  exceptional price — sell another third if reached\n3. Sell in 3-5 tranches, not all at once\n4. Write the triggers and dates on a calendar\n5. Review monthly and after every major market move\n\nBASIS EXAMPLE\n-------------\nFutures (harvest month)      $4.50/bu\nExpected basis               -$0.30/bu\nExpected local cash price    $4.20/bu\nPut option strike $4.20      premium $0.15\nPrice floor after premium    $4.05/bu (upside open)\n\nTool          Certainty   Upside     Complexity\nCash sale     Full        None       Lowest\nForward       Full        None       Low\nFutures hedge Full        None       Medium\nPut option    Floor only  Open       Medium\nDeferred      None        Open       Low",
        },
        {
          type: "list",
          items: [
            "Price risk is managed by locking acceptable prices, not by predicting markets.",
            "Forward contracts and cash sales trade upside for certainty.",
            "A put option sets a floor while leaving upside open — you pay a premium for it.",
            "Basis (futures minus local price) decides whether storing grain pays.",
            "A written plan with price targets and staggered sales removes emotional selling.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "USDA RMA - Risk Management Agency",
            url: "https://rma.usda.gov/",
            note: "Crop insurance products that anchor a farm's price and yield risk strategy.",
          },
          {
            label: "farmdoc daily - University of Illinois",
            url: "https://farmdocdaily.illinois.edu/",
            note: "Marketing, crop-insurance decision and price-analysis articles to ground a written plan.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Price Risk Management Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is basis?",
              options: [
                "The government support price",
                "The premium paid for organic grain",
                "The difference between local cash price and futures price",
                "The cost of growing a crop",
              ],
              answerIndex: 2,
            },
            {
              question: "A put option protects a farmer by:",
              options: [
                "Eliminating the need to deliver the crop",
                "Removing all production risk",
                "Guaranteeing the highest price of the season",
                "Setting a price floor while leaving upside open",
              ],
              answerIndex: 3,
            },
            {
              question: "Why would a farmer sell in tranches rather than all at once?",
              options: [
                "It averages the price across the season and avoids selling everything at one low point",
                "It reduces storage costs automatically",
                "It guarantees the highest possible price",
                "It is required by the exchange",
              ],
              answerIndex: 0,
            },
            {
              question: "If futures are $4.50 and your basis is -$0.30, your expected local price is:",
              options: [
                "$3.90",
                "$4.20",
                "$4.50",
                "$4.80",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
