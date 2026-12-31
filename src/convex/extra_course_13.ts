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

export const extraCourse13: ExtraCourse = {
  category: "Agribusiness & Management",
  title: "Agribusiness Fundamentals",
  description:
    "Run the farm like a business: value chains, markets, enterprise budgets, risk, and the finance that lets an operation grow on purpose.",
  priceCents: 0,
  durationMinutes: 28,
  order: 13,
  instructor: "Grace Mensah",
  instructorTitle: "Agribusiness Development Lead",
  modules: [
    {
      title: "What agribusiness really is",
      objectives: [
        "Remember — define agribusiness and name its main segments.",
        "Understand — explain how farming connects to input supply, processing, and distribution.",
        "Apply — map a farm’s activities onto the agribusiness segments.",
        "Evaluate — judge where in the chain an operation captures or loses value.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agribusiness is not just farming. It is the whole chain that turns a seed into a product a customer pays for: input supply, production, processing, storage, distribution, and retail. The farm sits in the middle of that chain — and the strongest farms understand the links on both sides of them.",
        },
        {
          type: "paragraph",
          text: "Think of it as three concentric circles. The inner ring is production — what happens on the farm itself (planting, growing, harvesting, raising livestock). The middle ring is upstream and downstream support — input suppliers, transport, storage, and processing. The outer ring is the market environment — policy, finance, regulation, and consumer demand. A farmer who only understands the inner ring is operating blind to half the forces that determine whether the business succeeds.",
        },
        {
          type: "paragraph",
          text: "In sub-Saharan Africa, roughly 60–70% of the population depends on agriculture for their livelihood, yet most of that activity happens at the subsistence level. The difference between subsistence farming and agribusiness is not scale — it is intention. Agribusiness treats every activity as a deliberate economic decision with a measurable return. Even a smallholder with one hectare can apply agribusiness thinking by tracking costs, choosing markets, and reinvesting returns.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xZx5u8LDMvA",
          caption: "Everything you need to know about agribusiness — the Corporate Finance Institute explains.",
          summary: "The Corporate Finance Institute explains what agribusiness is. It covers the sectors and activities that bring farm products to market.",
        },
        {
          type: "note",
          tone: "info",
          text: "The term 'agribusiness' was coined in 1957 by Ray Goldberg and John Davis at Harvard. It was designed to shift thinking from the farm as an isolated unit to the farm as part of an integrated system.",
        },
        {
          type: "list",
          items: [
            "Input supply — seed, fertilizer, feed, machinery, and credit.",
            "Production — the crop or livestock enterprise itself.",
            "Post-harvest — handling, storage, processing, and packaging.",
            "Distribution & retail — transport, wholesale, and the final sale.",
            "Support services — insurance, extension, market information, and digital tools.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "agri-chain --overview\n[ok] upstream   input supply, credit, extension\n[ok] farm gate  production, harvesting, primary processing\n[ok] downstream storage, transport, processing, retail\n[ok] support    policy, finance, market info, insurance",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO - Developing Sustainable Food Value Chains: Guiding Principles",
              url: "https://openknowledge.fao.org/handle/20.500.14283/i4284e",
              note: "The systems view of agribusiness: input supply, production, processing, distribution and retail as one chain.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Agribusiness basics",
          passPercent: 60,
          questions: [
            {
              question: "What does agribusiness include beyond the farm gate?",
              options: [
                "The full chain from inputs to retail",
                "Only processing plants",
                "Just the farm machinery",
                "Only crop production",
              ],
              answerIndex: 0,
            },
            {
              question: "A farmer who only understands the inner ring of agribusiness is:",
              options: [
                "Already running a complete agribusiness",
                "Operating blind to market and policy forces",
                "More profitable than diversified farms",
                "Immune to price fluctuations",
              ],
              answerIndex: 1,
            },
            {
              question: "The difference between subsistence farming and agribusiness is primarily:",
              options: [
                "Access to modern machinery only",
                "The size of the farm",
                "Intentional economic decision-making with measurable returns",
                "The type of crops grown",
              ],
              answerIndex: 2,
            },
            {
              question: "Which support service helps farmers manage income volatility?",
              options: [
                "Faster tractors",
                "Larger storage sheds",
                "More land",
                "Crop insurance and financial planning",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "The value chain",
      objectives: [
        "Remember — list the links in a typical agri-food value chain.",
        "Understand — explain how value and margin accumulate at each link.",
        "Apply — trace one product from seed to shelf and find where costs concentrate.",
        "Analyze — identify the links where a small producer has real leverage.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Every step from field to customer adds value — and every step also adds cost and risk. Map your product's chain, write down who does each step, and see where the margin actually sits. Most operations discover that the biggest margins are earned off the farm, not on it.",
        },
        {
          type: "paragraph",
          text: "A value chain analysis asks five questions at each stage: (1) What transformation happens here? (2) What does it cost? (3) What risk does it carry? (4) Who controls the stage? (5) How could we capture more of the value ourselves? For a coffee farmer, for example, selling cherry at the farm gate earns $0.50/kg, while the same coffee roasted and packaged sells for $15–20/kg. The gap is not exploitation alone — it reflects real costs of processing, quality control, branding, and distribution. But some of that gap is capturable by the farmer through basic processing (washing, drying, hulling) and cooperative marketing.",
        },
        {
          type: "paragraph",
          text: "Value chain mapping is not a one-time exercise. Markets shift, new players enter, and technology changes what is possible. Digital platforms now allow smallholders to connect directly with buyers, compressing the chain and capturing more margin. But direct-to-buyer also means the farmer now carries the logistics, quality assurance, and payment risk that a middleman used to absorb. Always weigh the trade-offs.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=1ctigfy15Hw",
          caption: "Understanding the food supply chain — from the farm to the consumer.",
          summary: "Farm Traveler explains how the food supply chain works. It follows food from the farm through processing and transport to the consumer.",
        },
        {
          type: "note",
          tone: "warn",
          text: "The farm-gate price is rarely set by the farmer. It is set by the buyer's next-best alternative. If there are three sellers and one buyer, the buyer sets the price. If there are three buyers and one seller, the seller has leverage. Market structure determines who captures value.",
        },
        {
          type: "code",
          prompt: true,
          text: "chain map --crop maize --field-02\n[ok] production     12.4 ha · cost $2,180\n[ok] harvest & haul  cost $640\n[ok] storage         cost $310\n[ok] sale           revenue $4,900\n[ok] farm margin    $1,770 — 36% of sale price\n[warn] processor margin  $1,230 — 25% of sale price\n[info] retail margin     $1,900 — 39% of sale price",
        },
        {
          type: "list",
          items: [
            "Map every stage: who does what, what it costs, and who captures the margin.",
            "Identify 'value-add' opportunities — can you do more of the processing yourself?",
            "Understand buyer alternatives: they set your farm-gate price, not your costs.",
            "Re-map the chain annually — new technology and platforms shift the economics.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO - Value Chain Analysis Tool (VCA-Tool)",
              url: "https://www.fao.org/sustainable-food-value-chains/training-and-learning-center/details/en/c/327855/",
              note: "Software and guidance for mapping a chain and testing where the margin really sits.",
            },
            {
              label: "FAO - Selecting Value Chains for Sustainable Development",
              url: "https://openknowledge.fao.org/handle/20.500.14283/cb7623en",
              note: "Step-by-step method for comparing chains and choosing where to invest.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Value chain",
          passPercent: 60,
          questions: [
            {
              question: "Each step in the value chain adds what?",
              options: [
                "Value, cost, and risk",
                "Only value",
                "Only paperwork",
                "Only cost",
              ],
              answerIndex: 0,
            },
            {
              question: "In the coffee example, the biggest margin gap occurs between:",
              options: [
                "Seed and fertilizer costs",
                "Farm-gate cherry price and final retail roasted price",
                "Harvest and storage",
                "Transport and packaging",
              ],
              answerIndex: 1,
            },
            {
              question: "Going direct-to-buyer means the farmer now carries:",
              options: [
                "Just the marketing costs",
                "Only profit",
                "Logistics, quality assurance, and payment risk previously handled by middlemen",
                "Zero additional responsibility",
              ],
              answerIndex: 2,
            },
            {
              question: "What primarily determines the farm-gate price a seller receives?",
              options: [
                "How hard the farmer worked",
                "The total cost of production",
                "Government price controls alone",
                "The buyer's next-best alternative and market structure",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Markets, customers & pricing",
      objectives: [
        "Remember — distinguish the main market channels open to producers.",
        "Understand — explain how channel choice sets price, volume, and quality demands.",
        "Apply — compare two channels for one product using net price per unit.",
        "Evaluate — judge which channel fits a given farm’s scale and risk tolerance.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A crop with no buyer is a cost, not a revenue. Decide who you sell to before you plant: the spot market, a processor with a contract, a cooperative, or direct to consumers. Each buyer has different requirements — grade, timing, volume — and different prices. Price is set by the buyer's alternatives, not by your costs.",
        },
        {
          type: "paragraph",
          text: "There are four primary market channels for agricultural products. The spot market offers flexibility but zero price certainty — you sell what you have at whatever price prevails that day. Forward contracts lock in a price before harvest, transferring price risk to the buyer in exchange for certainty. Cooperative marketing aggregates small volumes into large lots, giving smallholders access to premium buyers who would not deal at individual farm scale. Direct-to-consumer (farmers' markets, CSA boxes, online sales) captures the highest margin but demands the most non-farming skills: marketing, packaging, customer service, and logistics.",
        },
        {
          type: "paragraph",
          text: "Pricing strategy is not just 'what does the market pay?' Smart operators layer multiple channels: sell 60% under contract for certainty, 25% on the spot market to capture upside, and 15% direct for margin and brand building. This 'market mix' approach reduces risk while preserving opportunity. The key is deciding the channel split before the season starts — not when you are desperate at harvest.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Z0jpyAuQlA4",
          caption: "Small Farm Marketing 101 — marketing strategies for a small farm.",
          summary: "Just a Few Acres Farm shares small farm marketing advice. It covers how to find customers, set prices, and sell farm products.",
        },
        {
          type: "note",
          tone: "info",
          text: "A contract that guarantees a floor price is often worth more than a higher spot price with no floor. Certainty is part of the price. Farmers who chase the top of the market often miss it entirely.",
        },
        {
          type: "code",
          prompt: true,
          text: "market plan --season 2026\n[ok] contract      60% of crop · price locked $240/t\n[ok] spot market   25% of crop · est. $220–260/t\n[ok] direct sales  15% of crop · est. $310/t\n[info] weighted avg  $252/t — better than 100% spot at $240/t\n[warn] risk         spot portion could fall to $190/t in oversupply",
        },
        {
          type: "list",
          items: [
            "Spot market: sell at prevailing price; maximum flexibility, zero certainty.",
            "Forward contract: lock price before harvest; reduces risk, limits upside.",
            "Cooperative: aggregate volume for access to premium buyers.",
            "Direct-to-consumer: highest margin, highest non-farming effort.",
            "Layer channels — never bet everything on one market route.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "AgMRC - Agricultural Marketing Resource Center",
              url: "https://www.agmrc.org/",
              note: "Commodity dashboards, market reports and pricing tools for independent producers.",
            },
            {
              label: "USDA AMS - Market News",
              url: "https://www.ams.usda.gov/market-news",
              note: "Free daily price and sales reports for livestock, grain and specialty crops - the market's own record.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Markets & pricing",
          passPercent: 60,
          questions: [
            {
              question: "When should you decide who you sell to?",
              options: [
                "Before you plant",
                "At the elevator",
                "Never — buyers find you",
                "After harvest when you see the quality",
              ],
              answerIndex: 0,
            },
            {
              question: "A forward contract trades upside potential for:",
              options: [
                "Higher volume",
                "Price certainty and reduced risk",
                "Better quality grades",
                "Longer storage life",
              ],
              answerIndex: 1,
            },
            {
              question: "The 'market mix' approach recommends:",
              options: [
                "Avoiding contracts entirely",
                "Selling 100% on the spot market",
                "Layering multiple channels to balance risk and opportunity",
                "Only using direct-to-consumer sales",
              ],
              answerIndex: 2,
            },
            {
              question: "Direct-to-consumer sales capture the highest margin because they:",
              options: [
                "Are tax-free",
                "Require no additional effort from the farmer",
                "Eliminate all production costs",
                "Remove intermediaries and sell at retail-equivalent prices",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "The farm as a business",
      objectives: [
        "Remember — list the core business functions a farm must run.",
        "Understand — explain the difference between revenue, margin, and profit.",
        "Apply — calculate the gross margin of one enterprise from real numbers.",
        "Analyze — find which enterprise or cost line drives overall profitability.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Treat each enterprise as its own business unit. An enterprise budget lists the revenue, the variable costs, and the fixed costs of one enterprise — and shows whether it earns its keep. Break-even is the point where revenue covers costs; anything below it is a loss even if the crop is 'fine'.",
        },
        {
          type: "paragraph",
          text: "The enterprise budget has three sections. Revenue is projected yield multiplied by expected price — and both should be conservative estimates, not best-case. Variable costs are those that change with scale: seed, fertilizer, chemicals, fuel, seasonal labour, and harvesting. Fixed costs are those that exist whether you plant or not: land rent or mortgage, permanent staff, insurance, depreciation, and interest on loans. The contribution margin is revenue minus variable costs — it tells you how much each hectare contributes to covering fixed costs and generating profit.",
        },
        {
          type: "paragraph",
          text: "Break-even analysis has two forms. Break-even yield is the minimum tonnes per hectare you need at a given price to cover costs. Break-even price is the minimum price you need at a given yield. Both matter: if the market price is below your break-even price, you lose money even at full yield. If your yield is below break-even, you lose money even at a good price. The danger zone is when both are against you — and that is when the cash buffer matters most.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=ScbrLHV_Q64",
          caption: "Enterprise budgets and operating expenses — how farm budgets work.",
          summary: "A lesson on enterprise budgets and operating expenses. It shows how to build a farm budget and track the costs of a farm enterprise.",
        },
        {
          type: "code",
          prompt: true,
          text: "enterprise-budget --maize --12.4ha\n[ok] revenue        yield 7.2 t/ha × $240/t = $21,312\n[ok] variable costs  $9,840 ($794/ha)\n[ok] contribution    $11,472 ($925/ha)\n[ok] fixed costs     $6,200 ($500/ha)\n[ok] net margin      $5,272 ($425/ha)\n[warn] break-even yield  4.1 t/ha at $240/t\n[warn] break-even price  $137/t at 7.2 t/ha",
        },
        {
          type: "note",
          tone: "warn",
          text: "A 'good crop' that does not cover its costs is still a loss. Many farms fail not because the farming is bad, but because the budgeting was never done honestly.",
        },
        {
          type: "list",
          items: [
            "Separate each enterprise's revenue and costs — never blend them.",
            "Know your break-even yield and break-even price.",
            "Fixed costs are shared across enterprises; allocate them honestly.",
            "Revisit the budget every season with real numbers, not estimates.",
            "The contribution margin shows what each hectare actually contributes to profit.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FINBIN - Farm Financial Database",
              url: "https://finbin.umn.edu/",
              note: "Benchmark whole-farm and enterprise financials against thousands of real operations.",
            },
            {
              label: "UMN Extension - Farm finance",
              url: "https://extension.umn.edu/agriculture/farm-operations-and-systems/agricultural-business-management/farm-finance",
              note: "Balance sheets, income statements and the financial measures behind enterprise budgets.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Enterprise budgets",
          passPercent: 60,
          questions: [
            {
              question: "What does an enterprise budget show?",
              options: [
                "Whether one enterprise earns its keep",
                "The weather forecast",
                "The market price history",
                "The total farm debt",
              ],
              answerIndex: 0,
            },
            {
              question: "The contribution margin equals:",
              options: [
                "Revenue minus fixed costs",
                "Revenue minus variable costs",
                "Total costs minus profit",
                "Fixed costs minus variable costs",
              ],
              answerIndex: 1,
            },
            {
              question: "If the market price falls below break-even price:",
              options: [
                "The government covers the difference",
                "You still make a profit at higher yields",
                "You lose money even at full yield",
                "Nothing changes because costs are fixed",
              ],
              answerIndex: 2,
            },
            {
              question: "Why should revenue projections use conservative estimates?",
              options: [
                "To pay less tax",
                "Because both yield and price may fall short of best-case",
                "Because optimists always over-estimate",
                "Conservative estimates are required by law",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Risk & resilience",
      objectives: [
        "Remember — name the main risk categories in farming.",
        "Understand — explain how price, weather, and biological risks interact.",
        "Apply — build a simple risk register with likelihood and impact ratings.",
        "Create — design mitigation actions for the top risks: diversification, contracts, insurance.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Farming is a risk business: prices move, weather breaks, pests arrive. The answer is not to avoid risk — it is to spread it. Diversify enterprises, stagger planting dates, lock in prices when they are good, and carry a cash buffer. The resilient farm is the one that survives the bad year, not the one that peaks in the good one.",
        },
        {
          type: "paragraph",
          text: "Agricultural risk falls into four categories. Production risk is weather, pests, and disease — it affects yield. Price risk is market volatility — it affects revenue per unit. Financial risk is debt obligations and cash flow — it affects survival. Institutional risk is policy changes, trade restrictions, and regulatory shifts — it affects the operating environment. Most farms face all four simultaneously, which is why single-variable fixes (like better seed) help but do not solve the whole problem.",
        },
        {
          type: "paragraph",
          text: "The resilience toolkit includes five practical strategies. Diversification spreads risk across enterprises, markets, and planting windows. Contracting locks in prices and buyers before the season. Insurance transfers catastrophic risk to a pooled fund. Cash reserves fund operations through down months when revenue is delayed or absent. Information — market data, weather forecasts, pest monitoring — reduces uncertainty and improves decision timing. No single strategy is sufficient; layer all five.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=eCiu0h8KvWY",
          caption: "An introduction to agricultural risk — the main risks a farm business faces.",
          summary: "An introduction to agricultural risk and the main risks a farm faces. It explains the types of risk and why a farm business must plan for them.",
        },
        {
          type: "code",
          prompt: true,
          text: "risk audit --farm\n[ok] price risk    high — single buyer, no contract\n[ok] weather risk  medium — irrigation covers 60%\n[ok] pest risk     low — rotation in place\n[warn] financial   medium — 3-month cash reserve only\n[info] action plan:\n  1. add a second buyer this season\n  2. extend cash reserve to 6 months\n  3. explore weather-indexed insurance",
        },
        {
          type: "note",
          tone: "info",
          text: "The farms that survive droughts are not the ones with the best crops — they are the ones with the best cash reserves and diversified income. Resilience is financial, not just agricultural.",
        },
        {
          type: "list",
          items: [
            "Diversify enterprises, markets, and planting windows.",
            "Lock in prices through forward contracts when markets are favourable.",
            "Transfer catastrophic risk through appropriate insurance products.",
            "Maintain a minimum 3–6 month cash reserve for working capital.",
            "Invest in information: market data, weather forecasts, pest monitoring.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA RMA - Risk Management Agency",
              url: "https://rma.usda.gov/",
              note: "How crop insurance works, policy fact sheets and managing farm risk - the federal safety net explained.",
            },
            {
              label: "USDA RMA - Tools & Reports",
              url: "https://rma.usda.gov/tools-reports",
              note: "Cost estimators and decision tools to compare coverage before you commit.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Risk management",
          passPercent: 60,
          questions: [
            {
              question: "Which category of risk does weather drought fall under?",
              options: [
                "Financial risk",
                "Price risk",
                "Institutional risk",
                "Production risk",
              ],
              answerIndex: 3,
            },
            {
              question: "The audit flagged price risk as high because of:",
              options: [
                "Single buyer with no contract",
                "Low production costs",
                "Strong brand loyalty",
                "Too many buyers competing",
              ],
              answerIndex: 0,
            },
            {
              question: "A cash reserve of 3–6 months of working capital helps survive:",
              options: [
                "Only pest outbreaks",
                "Delayed revenue or down months during bad seasons",
                "Only high input prices",
                "Nothing — it is wasted money",
              ],
              answerIndex: 1,
            },
            {
              question: "The farms that survive droughts are typically those with:",
              options: [
                "The most employees",
                "The highest crop yields",
                "The best cash reserves and diversified income",
                "The largest land area",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Growth, finance & partnerships",
      objectives: [
        "Remember — list the common financing options for farm growth.",
        "Understand — explain the trade-off between debt, equity, and partnership.",
        "Apply — compare financing options for an expansion using their cost of capital.",
        "Evaluate — judge when growth is worth the added financial risk.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Growth is a decision, not a wish. Reinvest profits first, then borrow only when the enterprise budget says the expansion pays for itself. Match the loan to the asset: long-term loans for land and equipment, short-term credit for inputs and working capital. Partnerships and cooperatives can buy the scale no single farm can afford.",
        },
        {
          type: "paragraph",
          text: "The financing ladder works in stages. Stage one is self-funding: reinvesting retained earnings from profitable seasons. This is the cheapest and safest capital. Stage two is trade credit: negotiating payment terms with input suppliers (pay after harvest, not before planting). Stage three is formal lending: bank loans, agricultural development funds, or microfinance — these require collateral, business plans, and financial records. Stage four is equity partners or investor debt: bringing in external capital for major expansion. Most farms should exhaust each stage before moving to the next.",
        },
        {
          type: "paragraph",
          text: "Loan matching is critical. A 20-year land loan should not be repaid in 3 years — the cash flow pressure will break the business. Short-term input credit (6–12 months) should not be stretched over 5 years — the interest cost becomes punitive. Always match the loan repayment period to the asset's productive life. A grain storage facility that generates income for 15 years can support a 10-year loan. Seed purchased for one season should be repaid within 12 months.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=heTxEsrPVdQ",
          caption: "How to start a small farm — a step-by-step guide.",
          summary: "A No-Till Growers step-by-step guide to starting a small farm. It covers planning, land, equipment, and finances for a new farm.",
        },
        {
          type: "code",
          prompt: true,
          text: "growth plan --farm\n[ok] current       12.4 ha · net margin $5,272/yr\n[ok] target        25 ha · net margin est. $11,400/yr\n[ok] capital needs  $18,000 (land lease + equipment)\n[ok] financing     stage 1 + stage 2: $8k retained + $10k supplier credit\n[info] break-even   expansion pays for itself in 2.1 years",
        },
        {
          type: "note",
          tone: "warn",
          text: "Borrowing against expected good seasons is the most common cause of farm insolvency. Loan repayment must be budgeted against average seasons, not best-case scenarios.",
        },
        {
          type: "list",
          items: [
            "Reinvest profits before taking on debt — self-funding is the cheapest capital.",
            "Match loan terms to the productive life of the asset.",
            "A cooperative can unlock volume discounts, shared infrastructure, and better buyer access.",
            "Say no to expansion that the enterprise budget does not support.",
            "Maintain financial records — they are your passport to formal financing.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "USDA FSA - Beginning Farmers and Ranchers Loans",
              url: "https://www.fsa.usda.gov/resources/beginning-farmers-and-ranchers-loans",
              note: "Direct and guaranteed loans sized for operators starting or expanding - down-payment help included.",
            },
            {
              label: "USDA FSA - Farm Operating Loans",
              url: "https://www.fsa.usda.gov/resources/loans/farm-operating-loans",
              note: "Seasonal operating credit: what it covers and how to apply when commercial credit is out of reach.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Growth & finance",
          passPercent: 60,
          questions: [
            {
              question: "What should come before borrowing for expansion?",
              options: [
                "Adding land",
                "Hiring more staff",
                "Buying new equipment",
                "Reinvesting retained earnings",
              ],
              answerIndex: 3,
            },
            {
              question: "A 20-year land purchase loan repaid in 3 years creates:",
              options: [
                "Cash flow pressure that can break the business",
                "Maximum tax deductions",
                "No impact on operations",
                "Healthy cash flow",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the most common cause of farm insolvency?",
              options: [
                "Weather disasters",
                "Borrowing against expected good seasons that do not materialise",
                "High input costs",
                "Too many enterprises",
              ],
              answerIndex: 1,
            },
            {
              question: "Why are financial records described as a 'passport to financing'?",
              options: [
                "They replace collateral requirements",
                "They reduce your tax bill",
                "Lenders require them to assess creditworthiness and loan eligibility",
                "They guarantee loan approval",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
