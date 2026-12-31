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

export const extraCourse85: ExtraCourse = {
  title: "Farm Record Keeping & Digital Accounting",
  description: "Build a record system that actually gets used — enterprise tracking, cash flow, digital tools, tax readiness, and turning data into management decisions.",
  category: "Agribusiness & Management",
  priceCents: 0,
  durationMinutes: 32,
  instructor: "Laura Whitfield",
  instructorTitle: "Farm Business Consultant",
  order: 85,
  modules: [
    {
      title: "Why Records Are a Management Tool",
      objectives: [
        "Understand — reframe records as a management dashboard, not an obligation.",
        "Apply — set up the four streams: income, expenses, production, assets.",
        "Evaluate — choose the lightest record level you will actually maintain.",
        "Create — a simple capture routine for daily entries.",
      ],
      content: [
        { type: "paragraph", text: "Most farm records fail for one reason: they are kept for someone else (the bank, the tax office, the auditor) instead of the farmer. Reframe records as your decision dashboard. Without them you cannot answer basic questions: which field made money? Which enterprise subsidizes another? What did that tractor really cost per hour? What was the true cost of that bumper crop year? Good records transform gut feelings into informed decisions." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0_VHPBu7GKc",
          caption: "Five essential benefits of farm record keeping.",
          summary: "A video on five benefits of farm record keeping. It covers why records help management and shares best practices and tools.",
        },
        { type: "code", text: "The Four Streams Every Farm Must Track:\n\n1. INCOME BY ENTERPRISE\n   - Which products/services generate revenue\n   - Amount, date received, customer, lot/batch\n   - Separate cash sales from credit/account sales\n\n2. EXPENSES BY CATEGORY AND ENTERPRISE\n   - Category: seed, feed, fertilizer, fuel, labor,\n     equipment, insurance, rent, utilities, vet, etc.\n   - Enterprise allocation: which product line\n     consumed this cost\n   - Date, vendor, payment method\n\n3. PRODUCTION DATA\n   - Yields (kg/hectare, liters/cow, eggs/hen)\n   - Sales volumes and prices per unit\n   - Input rates (seed kg/ha, fertilizer kg/ha)\n   - Weather data (rainfall, temperature)\n   - Breeding records, health events\n\n4. ASSET RECORDS\n   - Equipment: purchase date, cost, hours used,\n     maintenance log, depreciation schedule\n   - Land: ownership/lease terms, soil test history\n   - Livestock: purchase/birth date, breed, cost of\n     ownership, production records, cull/sale date\n   - Buildings: construction cost, condition, use\n\nEverything beyond is optimization.\nEverything less is guesswork." },
        { type: "paragraph", text: "Consistency beats sophistication. A shoebox of receipts reviewed monthly outperforms elaborate software abandoned in March. Choose the lightest system you will actually maintain daily or weekly — recording is a habit, not a project. Start with three notebooks (income, expenses, field/production) if that is what you will use. Upgrade to digital tools only when the volume of data demands it." },
        { type: "paragraph", text: "The Farm Record-Keeping Hierarchy: Level 1 (entry): shoebox + calendar + one annual spreadsheet. Works for < $50K revenue. Level 2 (growing): categorized spreadsheet or basic accounting app + field notebook. Works for $50K-200K. Level 3 (established): farm-specific software (FarmLogs, FieldView, Granular) + bookkeeping software (QuickBooks, Xero) with bank feeds. Works for $200K-1M. Level 4 (commercial): integrated ERP with enterprise modules, GPS-linked cost allocation, and consultant-reviewed financials. Works for $1M+. Move up only when your current level cannot answer the questions you need answered." },
        { type: "note", tone: "info", text: "Records kept for the bank are chores; records kept for decisions are power. Without them you can't answer the three questions that matter: What did it cost? What did it return? Which enterprise actually pays?" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison — Recordkeeping for Your Food or Farm Business",
              url: "https://farms.extension.wisc.edu/articles/recordkeeping-for-your-food-or-farm-business/",
              note: "Why records drive profit/loss, planning, loans and grants.",
            },
            {
              label: "Cornell Small Farms — Enterprise Analysis & Class Tracking with QuickBooks",
              url: "https://smallfarms.cornell.edu/2014/04/keeping-records-enterprise-analysis-and-class-tracking-with-quick-books/",
              note: "Turning raw records into per-enterprise profit signals.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What question can good records answer?", options: ["Competitor prices", "Nothing useful", "Which enterprise makes money and which subsidizes others", "Tomorrow's weather"], answerIndex: 2 },
          { question: "What matters most in a record system?", options: ["Cloud storage", "Accountant approval", "Expensive software", "Consistency - maintained habitually at the simplest workable level"], answerIndex: 3 },
          { question: "At what revenue level should a farm move from spreadsheets to dedicated farm software?", options: ["Any revenue", "Under $10K", "Above $200K", "Only at $10M+"], answerIndex: 2 },
          { question: "Why do most farm record systems fail?", options: ["They are designed for auditors instead of the farmer's daily decisions", "Software is too expensive", "Farms do not generate enough data", "Too much data"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Enterprise Tracking and Cost of Production",
      objectives: [
        "Remember — define an enterprise and its purpose.",
        "Apply — build an enterprise budget with revenue, direct costs, and allocated costs.",
        "Analyze — separate variable from fixed costs in go/no-go decisions.",
        "Apply — compute break-even price and volume for a product line.",
      ],
      content: [
        { type: "paragraph", text: "An enterprise is any product line tracked separately: the egg business vs the vegetable stand vs the hay operation vs the agritourism activity. Each enterprise has its own costs, revenues, and margins. Without separation, a profitable enterprise can mask a money-losing one, leading to expansion decisions that actually reduce overall farm income." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=59DKsj9tXFA",
          caption: "Record keeping and cost management — a step-by-step guide.",
          summary: "A step-by-step guide to record keeping and cost management. It shows how to track costs and use records to manage a farm business.",
        },
        { type: "code", text: "Enterprise Budget Example: 1-Acre Tomatoes\n\nREVENUE:\n  8,000 kg x $2.00/kg average          $16,000\n  Seconds/processor 1,500 kg x $0.50     $750\n  Total Revenue                          $16,750\n\nDIRECT (VARIABLE) COSTS:\n  Seed/transplants                         $800\n  Fertilizer and lime                      $600\n  Pesticides and spray costs               $400\n  Irrigation (water + electricity)         $500\n  Mulch and row cover                      $350\n  Harvest labor (80 hrs x $15)          $1,200\n  Packing materials (boxes, labels)       $600\n  Marketing and transport                  $400\n  Direct subtotal                        $4,850\n\nCONTRIBUTION MARGIN:                    $11,900\n  (Revenue - Direct Costs)\n\nINDIRECT (ALLOCATED) COSTS:\n  Land rent (1 acre share)              $1,200\n  Machinery (tractor hours x rate)        $800\n  Farm labor (management share)           $600\n  Insurance (allocated)                   $200\n  Water infrastructure (depreciation)     $300\n  Indirect subtotal                     $3,100\n\nNET ENTERPRISE PROFIT:                  $8,800\n  Per kg: $1.10/ kg profit margin\n  Per hour of labor: $73/ hr\n\nCOST OF PRODUCTION:\n  Total Costs / Total Units Sold\n  $7,950 / 8,000 kg = $0.99/ kg\n  (must be below market price to be profitable)" },
        { type: "paragraph", text: "Cost of production is the master metric: total costs divided by units sold. If tomatoes cost $0.99/kg to produce and market price averages $2.00/kg, you have a $1.01/kg margin. But if your cost is $2.20/kg and market price is $2.00, no volume fixes it — you lose $0.20 on every kilogram sold. Many farms discover their flagship enterprise loses money while an afterthought (perhaps a small herb garden or value-added jam) pays the bills." },
        { type: "paragraph", text: "Separate variable from fixed costs when analyzing decisions: Variable costs (seed, feed, packaging, seasonal labor) scale directly with production volume. Fixed costs (land payments, insurance, machinery depreciation, permanent labor) persist regardless of whether you produce 1 unit or 10,000. An enterprise covering variable costs but not fixed may still be rational short-term (it contributes to overhead that would exist anyway). An enterprise covering neither variable nor fixed costs should end immediately — every unit produced loses more money." },
        { type: "paragraph", text: "Break-Even Analysis: Calculate the minimum production volume or price needed to cover all costs. Break-even price = Total costs / Units produced. Break-even volume = Total costs / Price per unit. Example: if total costs are $7,950 and you sell at $2.00/kg, you need 3,975 kg to break even. If you produce 8,000 kg, you can break even at $0.99/kg. Run this analysis for every enterprise annually and compare against realistic market price projections." },
        { type: "note", tone: "info", text: "Enterprises hide winners and losers: the vegetable stand may subsidize the hay operation for years without anyone knowing. Track each product line's costs and revenue separately and you can drop, fix, or scale with evidence instead of opinion." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison — Enterprise Budgeting",
              url: "https://farms.extension.wisc.edu/articles/enterprise-budgeting/",
              note: "Estimating income, expenses and profit for a single enterprise.",
            },
            {
              label: "Oklahoma State — Using Enterprise Budgets in Farm Financial Planning",
              url: "https://extension.okstate.edu/fact-sheets/using-enterprise-budgets-in-farm-financial-planning",
              note: "How enterprise budgets feed whole-farm planning.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does cost of production tell you?", options: ["Tax owed", "Whether price covers cost per unit sold, determining profitability", "Soil fertility", "Employee satisfaction"], answerIndex: 1 },
          { question: "When must an enterprise stop immediately?", options: ["Never", "When it covers variable but not fixed costs", "When it covers neither variable nor fixed costs", "When competitors complain"], answerIndex: 2 },
          { question: "What is the contribution margin?", options: ["Gross revenue", "Tax deduction", "Total profit", "Revenue minus direct (variable) costs, showing what is available to cover fixed costs"], answerIndex: 3 },
          { question: "If break-even volume is 3,975 kg and you produce 8,000 kg, what is your margin of safety?", options: ["4,025 kg (8,000 minus 3,975)", "8,000 kg", "Zero", "3,975 kg"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Cash Flow Planning for Seasonal Businesses",
      objectives: [
        "Understand — why profitable farms still fail on cash flow.",
        "Apply — build a monthly cash flow projection for the farm year.",
        "Analyze — distinguish cash flow from profit on real transactions.",
        "Create — a cash-flow smoothing strategy (staggered enterprises, CSA presales, reserves).",
      ],
      content: [
        { type: "paragraph", text: "Farms die from cash flow gaps, not unprofitability. A farm can be highly profitable on paper yet go bankrupt if income concentrates at harvest while expenses run year-round. Building a monthly cash flow projection is the single most important financial exercise for any farming operation." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=nFcD5rDBrzo",
          caption: "Cash flow and production planning for beginner farmers.",
          summary: "A beginner farmer video on cash flow and production planning. It shows how to plan cash flow for a seasonal farm business.",
        },
        { type: "code", text: "Monthly Cash Flow Projection (example: vegetable farm):\n\nMonth   Income    Expenses   Net       Balance\nJan     $0       -$8,500   -$8,500   $12,500\nFeb     $0       -$6,200   -$6,200    $6,300\nMar     $500     -$7,800   -$7,300   -$1,000  **\nApr     $2,000   -$4,500   -$2,500   -$3,500\nMay     $5,000   -$3,200    $1,800   -$1,700\nJun     $12,000  -$2,800    $9,200    $7,500\nJul     $18,000  -$2,500   $15,500   $23,000\nAug     $16,000  -$2,800   $13,200   $36,200\nSep     $10,000  -$2,200    $7,800   $44,000\nOct     $4,000   -$3,500     $500    $44,500\nNov     $1,000   -$4,200   -$3,200   $41,300\nDec     $0       -$8,000   -$8,000   $33,300\n\n** Cash crisis point: $1,000 deficit in March\n   Solutions: line of credit, pre-season CSA sales,\n   delayed input purchases, or income smoothing\n\nWorking Capital Reserve Rule:\n  Keep 3-6 months fixed costs in reserve\n  ($25,000-50,000 for a $100K operation)" },
        { type: "paragraph", text: "Smooth the troughs deliberately: (1) Stagger enterprises with different cash calendars — spring vegetables + summer berries + winter storage crops + holiday wreaths spread income across 12 months. (2) Negotiate input credit aligned to harvest dates — ask suppliers for 30-60 day terms that match your cash generation. (3) Pre-sell through CSAs (Community Supported Agriculture), contract growing, or futures to collect cash before production costs hit. (4) Keep a working capital reserve of 3-6 months' fixed costs." },
        { type: "paragraph", text: "Distinguish cash from profit explicitly and always. Depreciation is a real cost but not a cash outflow (no check is written). Loan principal repayment is a cash outflow but not an expense (it builds equity). Mixing these up makes profitable farms feel broke (high depreciation, high principal payments) and broke farms feel profitable (low depreciation, deferred payments). Track both a cash flow statement and an income statement separately." },
        { type: "code", text: "Cash Flow vs Profit — Key Differences:\n\nTransaction               | Cash Flow    | Profit Impact\n--------------------------|--------------|------------------\nCash crop sale            | +$10,000     | +$10,000 revenue\n  (same day)              |              |\nEquipment purchase $30K   | -$30,000     | -$3,000/yr depreciation\n  (10-year life)          | (full amount)| (spread over 10 years)\nLoan principal payment    | -$12,000     | $0 (builds equity)\n  ($12,000 this year)     |              | (not an expense)\nLoan interest payment     | -$3,000      | -$3,000 expense\n  ($3,000 this year)      |              |\nAccounts receivable       | $0           | +$5,000 revenue\n  (crop delivered,        | (not received| (earned but not\n   not yet paid)           | until next   |   received)\n                          |   month)     |\nPrepaid insurance        | -$2,400      | -$200 this month\n  ($2,400 annual policy)  | (full amount)| (1/12 per month)\n\nTakeaway: A farm can show $30K profit but have\nnegative cash flow if $30K was spent on equipment.\nBOTH statements matter." },
        { type: "note", tone: "warn", text: "Farms die from cash flow gaps, not unprofitability: profitable on paper, bankrupt by August. A monthly cash flow projection — with operating credit arranged for the trough — is the difference between a seasonal business and a failed one." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison — Cash Flow Budgeting",
              url: "https://farms.extension.wisc.edu/articles/cash-flow-budgeting/",
              note: "Excel tools for projecting monthly cash in/out for seasonal farms.",
            },
            {
              label: "Nebraska CropWatch — Cash Flow Budgeting for Farms and Ranches",
              url: "https://cropwatch.unl.edu/2018/cash-flow-budgeting-farms-and-ranches/",
              note: "Planning borrowing around cash shortfalls.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do profitable farms still face cash crises?", options: ["Banks hide money", "Income concentrates at harvest while expenses run year-round", "Customers pay too fast", "They do not happen"], answerIndex: 1 },
          { question: "Is depreciation a cash outflow?", options: ["Only for livestock", "Yes, paid monthly", "No - it is a real cost but not a cash movement", "It is revenue"], answerIndex: 2 },
          { question: "How many months of fixed costs should be held as working capital reserve?", options: ["12 months", "No reserve needed", "1 month", "3-6 months"], answerIndex: 3 },
          { question: "What is the main benefit of pre-selling through a CSA?", options: ["Collecting cash before production costs are incurred, smoothing cash flow", "Less paperwork", "Government tax break", "Higher prices only"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Digital Tools and Data Workflow",
      objectives: [
        "Understand — how tool choice scales with revenue and complexity.",
        "Apply — pick software against selection criteria that answer your questions.",
        "Create — a capture workflow: 48-hour entry, receipt photos, weekly categorization.",
        "Create — a backup routine covering cloud, physical, and off-site copies.",
      ],
      content: [
        { type: "paragraph", text: "Match tools to scale honestly: a spreadsheet plus receipt photos suffices under approximately $100K revenue; dedicated farm software (record-keeping platforms, accounting apps with bank feeds) earns its cost above that. The trap is tool-hopping — migrating systems annually destroys more information than poor software ever loses. Choose once, commit for at least 3 years, and customize within the tool rather than switching." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=a1sFOvXaAIo",
          caption: "FarmCloud — smart farm record keeping and management software.",
          summary: "A video on FarmCloud smart farm record-keeping and management software. It shows how the software helps farmers keep and use records.",
        },
        { type: "code", text: "Farm Software Comparison:\n\nFREE/LOW-COST TOOLS:\n  Google Sheets / Excel: $0-15/mo\n    Best for: <$100K revenue, simple tracking\n    Pros: flexible, no learning curve, works offline\n    Cons: no bank feeds, manual entry, no automation\n\n  FarmLogs: Free basic / $10/mo premium\n    Best for: field mapping, yield tracking, scouting\n    Pros: field-level data, yield maps, weather\n    Cons: limited financial tracking\n\n  Granular (now part of Corteva): $300-1,500/yr\n    Best for: enterprise budgeting, field profitability\n    Pros: enterprise-level analysis, breakeven calc\n    Cons: complex for simple operations\n\n  Traction: $15-45/mo\n    Best for: integrated field + financial records\n    Pros: GPS-linked costs, field-level profitability\n    Cons: mobile-first, desktop limited\n\nMID-RANGE TOOLS:\n  QuickBooks Online: $30-200/mo\n    Best for: general accounting with bank feeds\n    Pros: bank integration, invoicing, reports\n    Cons: not farm-specific, needs customization\n\n  Xero: $13-78/mo\n    Best for: cloud-based accounting, multi-user\n    Pros: clean interface, bank feeds, mobile app\n    Cons: not farm-specific\n\n  CenterPoint Accounting for Agriculture: $300-800/yr\n    Best for: full farm accounting with enterprise tracking\n    Pros: enterprise budgets, crop/livestock integration\n    Cons: steeper learning curve\n\nENTERPRISE-GRADE:\n  Farm Management Information Systems (FMIS)\n    $1,000-10,000/yr\n    Best for: >$500K operations with complex enterprises\n    Integrates: GPS, yield monitors, financials, weather\n    Examples: Trimble Ag, Ag Leader, CNH Industrial\n\nSELECTION CRITERIA:\n  1. Does it answer YOUR key questions?\n  2. Can you maintain it weekly without help?\n  3. Does it integrate with your bank?\n  4. Can you export your data if you switch?\n  5. Is support available in your language?" },
        { type: "paragraph", text: "Design the capture workflow around reality: record transactions within 48 hours (memory decays fast — you forget the details of a $47 fuel purchase within days), photograph receipts immediately using your phone camera, use bank feeds to auto-import transactions and categorize weekly, and reconcile monthly against bank statements. Field-side mobile entry beats evening reconstruction — enter the fertilizer application while standing in the field, not from memory at the kitchen table." },
        { type: "paragraph", text: "Back up ruthlessly: cloud-synced storage or automated backups (Google Drive, Dropbox, iCloud), exported copies quarterly to a physical drive, and critical documents (deeds, insurance policies, certification certificates, contracts) scanned and stored both digitally and physically off-site. One laptop theft, house fire, or hard drive failure should never erase five years of records. The cost of backup ($100/year for cloud storage) is negligible compared to the cost of recreation." },
        { type: "note", tone: "info", text: "Match tool to scale: a spreadsheet plus receipt photos is honest up to roughly $100K revenue; dedicated farm software with bank feeds earns its cost above that. The best system is the one you'll still use in February — pick for maintenance, not features." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UW–Madison — Find a Good Farm Accounting Software System",
              url: "https://farms.extension.wisc.edu/articles/find-a-good-farm-accounting-software-system/",
              note: "Feature-by-feature comparison criteria for farm accounting software.",
            },
            {
              label: "Illinois Extension — Choosing Your Farm Financial Records Software",
              url: "https://extension.illinois.edu/news-releases/choosing-your-farm-financial-records-software",
              note: "What to look for, including bank feed integration.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Within how long should transactions be recorded?", options: ["End of year", "Within 48 hours while memory is fresh", "Only during tax season", "Whenever remembered"], answerIndex: 1 },
          { question: "What destroys more records than bad software?", options: ["Bank fees", "Printers", "Annual tool-hopping migrations that lose historical data", "Spreadsheets"], answerIndex: 2 },
          { question: "What is the minimum backup strategy every farm should follow?", options: ["USB stick in the barn", "Print everything", "Nothing - digital is safe", "Cloud sync + quarterly export to physical drive + off-site document copies"], answerIndex: 3 },
          { question: "How long should you commit to a software platform before switching?", options: ["At least 3 years to build meaningful historical data", "6 months", "Switch whenever a new tool appears", "1 month"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Taxes, Compliance and Using Data Decisively",
      objectives: [
        "Remember — list farm tax strategies: income averaging, Section 179, depreciation options.",
        "Apply — organize books so an accountant can give advice, not do archaeology.",
        "Analyze — compute the key farm financial ratios and read them.",
        "Create — an annual review and tax-prep routine with fixed dates.",
      ],
      content: [
        { type: "paragraph", text: "Clean records cut tax bills legally: categorized expenses capture every legitimate deduction, capital assets get scheduled depreciation correctly, enterprise separation supports income averaging where available, and home office or vehicle deductions are documented properly. Meet your accountant twice yearly with organized books — their hourly rate buys advice, not archaeology through unsorted receipts." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=FvLTwyds3nc",
          caption: "Farm start-up decisions for taxes.",
          summary: "A video on farm start-up decisions for taxes. It covers the tax choices a new farm must consider.",
        },
        { type: "code", text: "Key Tax Strategies for Farms:\n\nINCOME AVERAGING (Section 1301, US):\n  Allows farmers to average current year income\n  over prior 3 years when income spikes\n  (e.g., land sale, bumper crop, insurance payout)\n  Can reduce marginal tax rate significantly\n  Requires 3+ years of farm income history\n\nDEPRECIATION OPTIONS:\n  Section 179: Deduct full cost of equipment in\n    purchase year (up to $1,160,000 in 2023)\n    Best when income is high\n  Bonus Depreciation: 60% first-year (2024 rate)\n    Phasing down 20% per year\n  MACRS Standard: Spread over useful life\n    (5-yr for equipment, 7-yr for livestock)\n    Best for spreading deductions\n  Compare: which option minimizes lifetime taxes?\n\nFARM-SPECIFIC DEDUCTIONS:\n  - Seed and feed costs\n  - Fertilizer and lime\n  - Pesticides and herbicides\n  - Fuel and lubricants\n  - Equipment repair and maintenance\n  - Irrigation costs (energy + water rights)\n  - Veterinary and livestock expenses\n  - Crop insurance premiums\n  - Storage and warehousing\n  - Marketing and transportation\n  - Farm roads and tile drainage (10-15 yr life)\n  - Soil and water conservation expenses\n  - Charitable contributions of donated crops\n\nHOME OFFICE (if applicable):\n  Must be regular and exclusive use\n  Simplified: $5/sqft, max 300 sqft = $1,500\n  Regular: actual expenses (mortgage interest,\n    insurance, utilities, repairs x sqft %)\n  Document with photos and floor plan" },
        { type: "paragraph", text: "Grant and loan applications reward exactly what good records produce: three years of financial statements (balance sheet, income statement, cash flow statement), production histories, and documented business plans with supporting data. Farmers lose funding opportunities on missing paperwork more often than on weak proposals. Keep a 'grant-ready' folder with current financials updated quarterly, farm maps, and a one-page business summary." },
        { type: "paragraph", text: "Close the loop annually: (1) Review each enterprise's actual numbers against targets set the previous year. (2) Calculate key ratios: return on assets (net income / total assets), return on equity (net income / equity), operating profit margin ratio, and debt-to-asset ratio. (3) Ask what the data says to start, stop, or change. (4) Write next season's plan referencing this year's actuals with specific, measurable goals. (5) Update the balance sheet and compare year-over-year. Records earn their keep only when they change decisions — otherwise they are expensive nostalgia." },
        { type: "code", text: "Key Financial Ratios for Farms:\n\nReturn on Assets (ROA):\n  Net Income / Total Assets x 100\n  Target: >5% (good), >10% (excellent)\n  Tells you: how efficiently assets generate profit\n\nReturn on Equity (ROE):\n  Net Income / Owner Equity x 100\n  Target: >10% (good), >20% (excellent)\n  Tells you: return on your invested capital\n\nOperating Profit Margin:\n  (Revenue - Operating Costs) / Revenue x 100\n  Target: >20% (good)\n  Tells you: profitability before financing costs\n\nDebt-to-Asset Ratio:\n  Total Liabilities / Total Assets x 100\n  Target: <30% (low risk), >50% (high risk)\n  Tells you: solvency and financial risk level\n\nCurrent Ratio:\n  Current Assets / Current Liabilities\n  Target: >2.0 (healthy)\n  Tells you: can you pay bills due this year?\n\nWorking Capital:\n  Current Assets - Current Liabilities\n  Target: >20% of annual gross revenue\n  Tells you: financial cushion for unexpected costs\n\nAnnual Review Checklist:\n  [ ] Update balance sheet\n  [ ] Review each enterprise P&L\n  [ ] Calculate all ratios above\n  [ ] Compare to prior 3 years\n  [ ] Identify top 3 improvements for next year\n  [ ] Set specific targets for next season\n  [ ] Meet accountant with organized records\n  [ ] File all tax documents" },
        { type: "note", tone: "info", text: "Clean records are the cheapest tax reduction: categorized expenses capture every legitimate deduction, correct depreciation spreads capital costs fairly, and enterprise separation supports income averaging. What you can't document, you can't deduct." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Cornell CCE — Financial Recordkeeping and Taxes",
              url: "https://ccelewis.org/agriculture/farm-business-management/farm-business-planning-and-management-resources/financial-recordkeeping-and-taxes",
              note: "How organized records support Schedule F and tax decisions.",
            },
            {
              label: "MSU — Farm Records Book for Management (E1144)",
              url: "https://www.canr.msu.edu/resources/farm_records_book_for_management_e1144",
              note: "Paper-and-pen record system that also feeds spreadsheets and software.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How often should you meet your accountant with organized books?", options: ["Never", "Twice yearly - once for planning, once for tax filing", "Weekly", "Only when audited"], answerIndex: 1 },
          { question: "When do records truly pay off?", options: ["When impressing visitors", "When stored beautifully forever", "When they change management decisions and improve profitability", "At audit only"], answerIndex: 2 },
          { question: "What does a debt-to-asset ratio above 50% indicate?", options: ["Low tax liability", "Strong cash flow", "Excellent performance", "High financial risk - more than half of assets are financed by debt"], answerIndex: 3 },
          { question: "What is income averaging and when is it most valuable?", options: ["Averaging income over 3 prior years to reduce taxes in spike-income years", "Averaging crop yields", "Splitting income between family members", "Spreading expenses evenly"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
{
      title: "Benchmarking and the Roadmap to Top-Quartile Performance",
      objectives: [
        "Understand — how external benchmarks reveal gaps your own history hides.",
        "Apply — gather benchmark data matched to region, scale, and enterprise mix.",
        "Analyze — run a gap analysis and rank improvements by value and feasibility.",
        "Create — a written improvement roadmap with targets and review dates.",
      ],
      content: [
        { type: "paragraph", text: "Your own history tells you whether you improved; benchmarks tell you how you compare. A farm producing tomatoes at $0.99/kg may celebrate a good year — until it learns top-quartile growers produce at $0.60/kg. Benchmarking compares your yields, costs, and ratios against comparable operations, exposes the gap, and points to exactly which enterprises and practices to fix first. Farms that benchmark against external data improve faster than those that only track themselves." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zDMhRWUsLvw",
          caption: "Data driven decision making.",
          summary: "A video on data-driven decision making. It shows how farm data can guide management and improve performance.",
        },
        { type: "code", text: "Where Benchmark Data Comes From:\n\nPUBLIC DATABASES (US examples):\n  FINBIN (Univ. of Minnesota): 4,000+ farms,\n    30+ years of enterprise financial benchmarks\n  FBFM (Illinois): whole-farm + crop benchmarks\n  Ag Census + NASS: yields, prices, costs by region\n  University extension budgets: enterprise costs\n     by state and crop\n\nCO-OP / INDUSTRY GROUPS:\n  Marketing co-ops publish member averages\n  Commodity boards: cost-of-production studies\n  Dairy Herd Improvement (DHI): milk per cow,\n    somatic cell counts by herd size\n\nWHAT TO COMPARE (choose 5-8 metrics):\n  - Yield per hectare / per animal\n  - Cost per unit produced (the master metric)\n  - Revenue per hectare / per hour of labor\n  - Return on Assets (ROA) and Return on Equity\n  - Operating profit margin\n  - Labor efficiency (hours per hectare / animal)\n  - Feed cost per kg of gain or liter of milk\n  - Overhead as % of gross revenue\n\nREQUIREMENTS FOR HONEST COMPARISON:\n  1. Same units and accounting method\n  2. Comparable region and scale band\n  3. Same enterprise mix (do not compare a\n     vegetable farm to a grain farm)\n  4. Your data must be as complete as theirs" },
        { type: "paragraph", text: "Run the gap analysis once a year: (1) Rank your metrics against the benchmark distribution (bottom quartile, median, top quartile). (2) Pick the three largest gaps where improvement is realistic — a grain farm cannot quickly fix a yield gap caused by rainfall, but it can fix an overhead-cost gap caused by machinery duplication. (3) Estimate the value of closing each gap: a 15% yield gap on 100 hectares of $2,000/ha gross revenue is worth $30,000 a year. (4) Prioritize by value times feasibility, not by what is easiest to measure." },
        { type: "paragraph", text: "Beware benchmark traps: comparing across regions with different climates and land costs, comparing different accounting treatments (cash vs accrual, owned vs rented land), and comparing one bad year against a five-year average. Use 3-5 year averages of your own numbers, match enterprise and scale as closely as possible, and treat benchmarks as a diagnostic — they show where to look, not what the answer must be. A low ROA on young, high-cost land is not the same problem as a low ROA on old, paid-off land." },
        { type: "paragraph", text: "Close the loop with a written improvement roadmap: for each chosen gap, state the current number, the benchmark target, the practices that close it, the expected financial gain, and a review date. Example: Feed cost per liter of milk is $0.31 vs $0.24 top-quartile — implement ration balancing and forage testing this season, target $0.27, worth $8 per cow per month, review at dry-off. Review the roadmap every quarter, not once a year, and let each season's actuals sharpen the next benchmark comparison." },
        { type: "note", tone: "info", text: "Benchmarks turn opinion into targets: top-quartile growers produce tomatoes at $0.60/kg while average farms spend $0.99. FINBIN and peer groups tell you where the gap is — your records tell you whether you're closing it." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FINBIN — Farm Financial Database (UMN)",
              url: "https://finbin.umn.edu/",
              note: "Benchmark reports comparing your farm to thousands of peers (shared with Courses 14/37).",
            },
            {
              label: "Purdue — Operating Profit Margin Benchmarks",
              url: "https://ag.purdue.edu/commercialag/home/resource/2020/10/operating-profit-margin-benchmarks/",
              note: "Top-quartile farms average 21.8% operating profit margin — the target to beat.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does benchmarking add beyond tracking your own history?", options: ["Nothing", "External comparison that reveals gaps your own trend hides", "Tax deductions", "More paperwork"], answerIndex: 1 },
          { question: "Which gap should you prioritize?", options: ["All gaps equally", "The easiest to measure", "The largest realistic gap by value times feasibility", "The one the neighbor mentions"], answerIndex: 2 },
          { question: "Why use 3-5 year averages when benchmarking?", options: ["Labs require it", "To hide problems", "Averages are easier", "One bad weather year distorts a single-year comparison"], answerIndex: 3 },
          { question: "What should a written improvement roadmap contain per gap?", options: ["Current number, benchmark target, practices, expected gain, and a review date", "A chart", "Only the cost", "Just a goal"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    }
  ]
};
