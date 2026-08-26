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
  category: "Agribusiness",
  priceCents: 0,
  durationMinutes: 1200,
  instructor: "Laura Whitfield",
  instructorTitle: "Farm Business Consultant",
  order: 85,
  modules: [
    {
      title: "Why Records Are a Management Tool",
      content: [
        { type: "paragraph", text: "Most farm records fail for one reason: they are kept for someone else (the bank, the tax office) instead of the farmer. Reframe records as your decision dashboard — without them you cannot answer basic questions: which field made money? Which enterprise subsidizes another? What did that tractor really cost per hour?" },
        { type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "The minimum viable system tracks four streams: income by enterprise, expenses by category and enterprise, production data (yields, sales volumes), and asset records (purchases, hours, maintenance). Everything beyond this is optimization; everything less is guesswork." },
        { type: "paragraph", text: "Consistency beats sophistication. A shoebox of receipts reviewed monthly outperforms elaborate software abandoned in March. Choose the lightest system you will actually maintain daily or weekly — recording is a habit, not a project." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What question can good records answer?", options: ["Nothing useful", "Which enterprise makes money and which subsidizes others", "Tomorrow's weather", "Competitor prices"], answerIndex: 1 },
          { question: "What matters most in a record system?", options: ["Expensive software", "Consistency — maintained habitually at the simplest workable level", "Cloud storage", "Accountant approval"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Enterprise Tracking & Cost of Production",
      content: [
        { type: "paragraph", text: "An enterprise is any product line tracked separately: the egg business vs the vegetable stand vs the hay operation. Allocate shared costs honestly (fuel, labor, machinery time) across enterprises using reasonable drivers — hours, area, or head count. The allocation doesn't need perfection; it needs consistency." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Cost of production is the master metric: total costs divided by units sold. If tomatoes cost $1.20/kg to produce and market price averages $0.90, no volume fixes it. Many farms discover their flagship enterprise loses money while an afterthought pays the bills." },
        { type: "paragraph", text: "Separate variable from fixed costs when analyzing: variable costs (seed, feed, packaging) scale with production; fixed costs (land payments, insurance, machinery depreciation) persist regardless. An enterprise covering variable costs but not fixed may still be rational short-term — one covering neither should end immediately." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does cost of production tell you?", options: ["Tax owed", "Whether price covers cost per unit sold", "Soil fertility", "Employee satisfaction"], answerIndex: 1 },
          { question: "When must an enterprise stop immediately?", options: ["When it covers variable but not fixed costs", "When it covers neither variable nor fixed costs", "When competitors complain", "Never"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Cash Flow Planning for Seasonal Businesses",
      content: [
        { type: "paragraph", text: "Farms die from cash flow gaps, not unprofitability — profit arrives at harvest while expenses run all year. Build a monthly cash flow projection: opening balance, inflows (sales, grants, loans), outflows (inputs, wages, loan payments, living drawings), closing balance. Months going negative show where credit or sales timing must change." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Smooth the troughs deliberately: stagger enterprises with different cash calendars (spring vegetables + summer berries + winter storage crops), negotiate input credit aligned to harvest dates, pre-sell through CSAs or contracts, and keep a working capital reserve of 3-6 months' fixed costs." },
        { type: "paragraph", text: "Distinguish cash from profit explicitly. Depreciation is a real cost but not a cash outflow; loan principal repayment is a cash outflow but not an expense. Mixing these up makes profitable farms feel broke and broke farms feel profitable — track both statements separately." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do profitable farms still face cash crises?", options: ["Banks hide money", "Income concentrates at harvest while expenses run year-round", "Customers pay too fast", "They don't happen"], answerIndex: 1 },
          { question: "Is depreciation a cash outflow?", options: ["Yes, paid monthly", "No — it's a real cost but not a cash movement", "It's revenue", "Only for livestock"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Digital Tools & Data Workflow",
      content: [
        { type: "paragraph", text: "Match tools to scale honestly: a spreadsheet plus receipt photos suffices under ~$100k revenue; dedicated farm software (record-keeping platforms, accounting apps with bank feeds) earns its cost above that. The trap is tool-hopping — migrating systems annually destroys more information than poor software ever loses." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Design the capture workflow around reality: record transactions within 48 hours (memory decays fast), photograph receipts immediately, use bank feeds to auto-import transactions and categorize weekly, and reconcile monthly against bank statements. Field-side mobile entry beats evening reconstruction." },
        { type: "paragraph", text: "Back up ruthlessly: cloud-synced storage or automated backups, exported copies quarterly, and critical documents (deeds, certificates, insurance) scanned and stored off-device. One laptop theft should never erase five years of records." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Within how long should transactions be recorded?", options: ["End of year", "About 48 hours", "Only during tax season", "Whenever remembered"], answerIndex: 1 },
          { question: "What destroys more records than bad software?", options: ["Printers", "Annual tool-hopping migrations", "Spreadsheets", "Bank fees"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Taxes, Compliance & Using Data Decisively",
      content: [
        { type: "paragraph", text: "Clean records cut tax bills legally: categorized expenses capture every legitimate deduction; capital assets get scheduled depreciation correctly; enterprise separation supports income averaging where available. Meet your accountant twice yearly with organized books — their hourly rate buys advice, not archaeology through receipts." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Compliance overview.",
        },
        { type: "paragraph", text: "Grant and loan applications reward exactly what good records produce: three years of financials, production histories, and documented plans. Farmers lose funding opportunities on missing paperwork more often than on weak proposals." },
        { type: "paragraph", text: "Close the loop annually: review each enterprise's numbers against targets, ask what the data says to start/stop/change, and write next season's plan referencing this year's actuals. Records earn their keep only when they change decisions — otherwise they are expensive nostalgia." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How often should you meet your accountant with organized books?", options: ["Never", "Twice yearly", "Weekly", "Only when audited"], answerIndex: 1 },
          { question: "When do records truly pay off?", options: ["When stored beautifully forever", "When they change management decisions", "At audit only", "When impressing visitors"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
