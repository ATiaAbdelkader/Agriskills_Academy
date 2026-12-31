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

export const extraCourse90: ExtraCourse = {
  title: "Farmer Cooperatives & Producer Organizations",
  description:
    "Organize for market power — understand the cooperative advantage, form and govern a group, manage its money and business, aggregate produce into gradeable volumes, and grow services that keep members loyal and the enterprise solvent.",
  category: "Agribusiness & Management",
  priceCents: 0,
  durationMinutes: 29,
  instructor: "Amara Koné",
  instructorTitle: "Agribusiness & Cooperative Development Instructor",
  order: 90,
  modules: [
    {
      title: "Why Organize: The Cooperative Advantage",
      objectives: [
        "Remember — list the concrete benefits of farmer organization: input prices, output prices, risk, services.",
        "Understand — explain how aggregation changes bargaining power for smallholders.",
        "Apply — estimate the price gap your group could close on one product.",
        "Create — a one-page case for organizing written for your fellow farmers.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A lone farmer selling two tons of maize takes the price the buyer offers; a group selling two hundred tons negotiates the grade, the timing and the terms. That is the entire cooperative advantage in one sentence — aggregation converts smallholder weakness into market power. The benefits stack: inputs bought in bulk cost 10–30% less; produce sold in volume earns better grades and prices; services (credit, insurance, transport, storage) become affordable only at group scale; and risk spreads — a failed season for one member does not end the group. Organization is not an act of faith; it is an economic calculation, and the calculation is what this module teaches you to run before you recruit a single member.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=M6HEU-01Diw",
          caption: "Co-op 101 — the economic benefits of farmer cooperatives.",
          summary: "A Co-op 101 video on the economic benefits of farmer cooperatives. It explains why farmers organize into co-ops.",
        },
        {
          type: "code",
          text: "THE AGGREGATION MATH (fill in your numbers)\n\nProduct: ____________  Volume per member: ______ kg\n\nALONE:\n  Price at farm gate          ______ /kg\n  minus transport & losses    ______ /kg\n  = net per kg                ______\n\nORGANIZED (volume + grading + timing):\n  Wholesale price             ______ /kg\n  minus pooled transport      ______ /kg\n  minus storage/processing    ______ /kg\n  minus management levy       ______ /kg\n  = net per kg                ______\n\nGap per kg: ______  × volume = extra income\n\nBreak-even membership: number of members needed\n  to fill one truck/container: ______ members\n\nIf the gap is positive, the case writes itself.\nIf it is zero, organize for services (credit,\ninsurance, training) instead of price.",
        },
        {
          type: "note",
          tone: "info",
          text: "Cooperatives fail when they organize for everything at once. Pick ONE product, ONE market, and ONE service to start — the price gap in the table above is your pilot. Prove the loop on a small scale, then expand the portfolio.",
        },
        {
          type: "paragraph",
          text: "There are also real costs and risks to naming honestly: members must trust the leadership with their produce and money, management takes skill (not just goodwill), and a poorly run group can lose more than individuals would have. The mitigation is the same as for any enterprise — clear rules, transparent books, and competence over friendship in management. Organize because the numbers say so, govern so the numbers stay true.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agrodok 38: Starting a cooperative (farmer group guide)",
              url: "https://cgspace.cgiar.org/bitstreams/07357d51-e2ae-41af-a776-001c5aa2adb5/download",
            },
            {
              label: "FAO — Establishing and strengthening farmer organizations",
              url: "https://www.fao.org/4/w5830e/w5830e0n.htm",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "In one sentence, what is the cooperative advantage?", options: ["Lower taxes for groups", "Free land from the state", "Government subsidies", "Aggregation converts smallholder weakness into market power"], answerIndex: 3 },
          { question: "How much cheaper can bulk-bought inputs be?", options: ["10–30%", "60–80%", "Inputs cost the same", "1–2%"], answerIndex: 0 },
          { question: "If the aggregation-math price gap comes out at zero, what should the group do?", options: ["Give up entirely", "Organize for services — credit, insurance, training — instead of price", "Raise members' fees anyway", "Register immediately regardless"], answerIndex: 1 },
          { question: "Why organize for ONE product, ONE market, ONE service at first?", options: ["To avoid paying taxes", "To keep the books secret", "To prove the loop on a small scale before expanding", "Because multiple products are illegal"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Types of Farmer Organizations & Cooperative Principles",
      objectives: [
        "Remember — describe the main organization types: marketing, supply, service, and credit cooperatives.",
        "Understand — explain the seven cooperative principles and why they protect members.",
        "Apply — match the right organization type to a given farmer need.",
        "Create — a mission and member-profile statement for a chosen organization type.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Not every farmer group is a cooperative, and not every cooperative is the same kind. The main types: marketing cooperatives (pool, grade and sell members' produce — the classic and usually the first), supply cooperatives (bulk-buy inputs: seed, fertilizer, feed, fuel), service cooperatives (shared machinery, storage, transport, processing), and credit/savings cooperatives (member savings and loans — often the financial engine that makes the others work). A common progression is: start as an informal group (a marketing club), formalize into a registered cooperative, then add services one at a time. The seven cooperative principles — voluntary and open membership, democratic member control (one member, one vote), member economic participation, autonomy and independence, education/training/information, cooperation among cooperatives, and concern for community — are what make the structure different from an investor-owned company: the members own it, control it, and benefit from it.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KJTf4PuTy64",
          caption: "The seven principles of co-operation explained.",
          summary: "A video on the seven principles of cooperation. It explains each principle and how it applies to cooperatives.",
        },
        {
          type: "code",
          text: "ORGANIZATION TYPE SELECTOR\n\nMembers' need            Type to start\nSell produce together    Marketing cooperative\nCheaper inputs           Supply cooperative\nShare machinery/        Service cooperative\nstorage/processing\nAccess loans & savings   Savings & credit (SACCO)\nTraining & advice        Farmers' association /\n                          extension group (informal)\n\nPROGRESSION PATH:\n  informal group → pilot marketing deal →\n  register cooperative → add supply → add credit\n\nCOOPERATIVE PRINCIPLES (the 7, quick form):\n  1. Open & voluntary membership\n  2. Democratic control — 1 member, 1 vote\n  3. Member economic participation\n  4. Autonomy & independence\n  5. Education & training\n  6. Cooperation between cooperatives\n  7. Concern for community\n\nMISSION TEMPLATE:\n  'We, the ______ farmers of ______, organize to\n  (sell/ buy / access) ______ at better terms, and\n  to (service) our members, governed democratically.'",
        },
        {
          type: "note",
          tone: "warn",
          text: "One member, one vote is the soul of the cooperative — the moment the largest farmer buys more votes, or the founding family treats it as their business, members stop trusting and the enterprise hollows out. Protect the principle in the bylaws and in practice.",
        },
        {
          type: "paragraph",
          text: "Before registering, write the mission in one sentence and the member profile in one paragraph: who is this for (smallholders? a commodity group? a valley?), what do they commit (produce volume? fees? labor?), and what do they receive (price premium? inputs? services?). Groups that skip this step recruit members who expect different things and then spend years reconciling the difference — groups that write it down recruit people who already agree.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agrodok 38: Starting a cooperative",
              url: "https://cgspace.cgiar.org/bitstreams/07357d51-e2ae-41af-a776-001c5aa2adb5/download",
            },
            {
              label: "FAO — Cooperatives and their environment (types & structure)",
              url: "https://www.fao.org/4/y5469e/y5469e04.htm",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which organization type should a group start with when members' main need is selling produce together?", options: ["SACCO", "Service cooperative", "Supply cooperative", "Marketing cooperative"], answerIndex: 3 },
          { question: "Which cooperative principle is the soul of member control?", options: ["One member, one vote", "Autonomy", "Education", "Concern for community"], answerIndex: 0 },
          { question: "What is the common progression path for farmer organizations?", options: ["Register first, recruit later", "Informal group → pilot marketing deal → registered cooperative → add supply → add credit", "Start with processing", "Start with credit"], answerIndex: 1 },
          { question: "What should the mission statement fix before registration?", options: ["Nothing — missions are optional", "The manager's salary", "Who the group is for, what they commit, and what they receive", "The logo colors"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Forming a Cooperative: Steps & Governance",
      objectives: [
        "Remember — list the formation steps: core group, feasibility, bylaws, registration, capital, launch.",
        "Understand — explain the governance structure: general assembly, board, and manager — and who does what.",
        "Apply — draft a governance calendar and a first-year action plan.",
        "Create — a formation checklist with a 6-month timeline for your group.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Forming a cooperative is a project with steps, not a meeting that happens by itself. The path: (1) a core group of 5–15 committed farmers — not the whole village, just the believers; (2) a feasibility check using the aggregation math from Module 1; (3) drafting bylaws — the constitution that fixes membership, voting, capital, board powers and profit sharing; (4) registration with the government cooperative authority (and any sector regulator); (5) raising initial capital (registration fees, share capital, small member levies); and (6) launching with one pilot activity. Most countries have a cooperative act, registration support and, often, subsidized technical assistance — find the office and use it; the paperwork is standard and the officials are paid to help.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=CkNWx6WS4Pc",
          caption: "Steps to starting a cooperative — from the first meeting to registration.",
          summary: "A video on the steps to starting a cooperative. It covers the process from the first meeting to registration.",
        },
        {
          type: "code",
          text: "FORMATION CHECKLIST (6-month timeline)\n\nMonth 1  Core group of 5–15 committed farmers;\n         run the aggregation math\nMonth 2  Draft bylaws (use the national cooperative\n         act template); agree mission & membership\nMonth 3  Feasibility: one buyer interview, one price\n         quotation, one transport quote\nMonth 4  Register; open a bank account in the\n         cooperative's name (two signatories,\n         never one)\nMonth 5  Raise share capital; recruit founding members;\n         elect provisional board\nMonth 6  First general assembly; adopt bylaws;\n         launch pilot activity\n\nGOVERNANCE STRUCTURE (who does what):\n  General assembly — all members, meets yearly,\n     decides big things (bylaws, board, profit share)\n  Board of directors — elected members, meets\n     monthly, oversees strategy and the manager\n  Manager / committee — hired or elected, runs\n     day-to-day business, reports to the board\n\nGOLDEN RULE: the manager manages, the board\n  governs, the assembly decides — never merge\n  the three hats in one person.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Two classic formation failures: registering before anyone understands the commitment (a paper cooperative with no business), and keeping the books in the chairperson's head. Register only after the pilot deal is real, and open the bank account with two unrelated signatories on day one.",
        },
        {
          type: "paragraph",
          text: "Governance is a calendar as much as a structure: a yearly general assembly (with audited accounts presented), monthly board meetings with minutes, and quarterly member information sessions keep trust alive between elections. The first assembly is also the first test — if the founders cannot present a clean financial statement and a clear plan, the trust the enterprise depends on has not yet been earned. Run that first meeting as if the future of the cooperative depends on it, because it does.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agrodok 38: Starting a cooperative (formation steps)",
              url: "https://cgspace.cgiar.org/bitstreams/07357d51-e2ae-41af-a776-001c5aa2adb5/download",
            },
            {
              label: "FAO — Establishing and strengthening farmer organizations",
              url: "https://www.fao.org/4/w5830e/w5830e0n.htm",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "How many committed farmers form the core group at formation?", options: ["100+", "2", "The whole village", "5–15"], answerIndex: 3 },
          { question: "What is the golden rule of cooperative governance?", options: ["The manager manages, the board governs, the assembly decides — never merge the three hats", "The chairperson does everything", "Buyers set the rules", "Decisions happen by acclamation"], answerIndex: 0 },
          { question: "When should the bank account be opened and how?", options: ["After the first profit, one signatory", "At registration — with two unrelated signatories", "Only when audited", "In a member's personal name"], answerIndex: 1 },
          { question: "Register only after…", options: ["The newspaper announcement", "All members pay 10 years of dues", "The pilot deal is real", "Ten years of meetings"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Running the Business: Management & Finance",
      objectives: [
        "Remember — distinguish the manager's duties from the board's duties.",
        "Understand — explain why transparent books are the cooperative's trust capital.",
        "Apply — build a simple monthly income/expense statement and a member ledger.",
        "Create — a financial control checklist: signatories, audits, stock counts, member statements.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A cooperative is a business owned by its members, and the discipline is the same as any business: competent management, honest books, and separation of roles. The manager (elected or hired) handles daily operations — collecting produce, dealing with buyers, running the store or the aggregation point — while the board governs: approves budgets, hires and supervises the manager, and reports to the assembly. The treasurer keeps the books, but the board reviews them monthly and an independent audit (or at least an external review) happens yearly. The single most fragile asset is trust, and trust is built in one way: the numbers are public, the money moves through the bank, and every member can see what happened to their produce and their fees.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=acUAUHGyn-U",
          caption: "Co-op 101 — ownership and governance in a cooperative.",
          summary: "A Co-op 101 video on ownership and governance in a cooperative. It explains who owns a co-op and how it is governed.",
        },
        {
          type: "code",
          text: "MONTHLY FINANCIAL DISCIPLINE\n\nINCOME: sales of pooled produce / levies / fees\nEXPENSES: purchases, transport, storage, salaries,\n  repairs, meetings\nPROFIT → decide by rule (written in bylaws):\n  X% to reserve fund · Y% to member rebates\n  (patronage) · Z% to services\n\nFINANCIAL CONTROL CHECKLIST:\n  [ ] Bank account with 2 unrelated signatories\n  [ ] Every expense receipted; every income banked\n  [ ] Member ledger: what each member delivered,\n      sold, and is owed (updated monthly)\n  [ ] Stock counts: produce in store vs ledger,\n      monthly\n  [ ] Board reviews financials at every meeting\n  [ ] Year-end external audit or independent review\n  [ ] Member statements issued at least yearly\n\nRED FLAGS (act immediately):\n  • cash not banked / receipts missing\n  • one person controls money + records\n  • member deliveries not recorded\n  • loans to members without rules",
        },
        {
          type: "note",
          tone: "info",
          text: "The patronage refund — profits returned to members in proportion to what they sold through the cooperative — is the economic heart of the model: it is what makes members loyal when a private buyer offers a slightly better price. Write the sharing rule in the bylaws before the first profit exists.",
        },
        {
          type: "paragraph",
          text: "Run the numbers on services before adding them: a savings-and-credit arm needs a licensed manager and capital adequacy rules; a processing unit needs throughput that justifies its fixed costs; a truck needs a utilization plan. For each proposed service, write one page: the need, the capital, the operating cost, and the member fee or margin that pays for it. The cooperative that grows by adding services it can actually manage grows for decades; the one that adds services because they sound good grows for one season.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agricultural cooperatives development (management guidance)",
              url: "https://openknowledge.fao.org/bitstreams/107cac12-224f-49d9-9b23-3260e9b9f76e/download",
            },
            {
              label: "FAO — Agrodok 38: Starting a cooperative",
              url: "https://cgspace.cgiar.org/bitstreams/07357d51-e2ae-41af-a776-001c5aa2adb5/download",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Who runs daily operations, and who governs?", options: ["The assembly manages the store", "The buyer supervises the manager", "The board runs daily operations", "The manager handles daily operations while the board governs and reports to the assembly"], answerIndex: 3 },
          { question: "How is the cooperative's trust capital built?", options: ["Public numbers, banked money, and every member can see what happened to their produce and fees", "Keeping books private", "Long speeches", "Gifts to members"], answerIndex: 0 },
          { question: "What is the patronage refund?", options: ["A government grant", "Profits returned to members in proportion to what they sold through the cooperative", "A bank loan", "The manager's bonus"], answerIndex: 1 },
          { question: "Before adding any new service, write one page covering…", options: ["The competitor's name", "Only the marketing plan", "The need, the capital, the operating cost, and the member fee or margin that pays for it", "Only the logo"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Aggregation, Grading & Market Access",
      objectives: [
        "Remember — list the aggregation steps: collection, cleaning, grading, bulking, storage, transport, sale.",
        "Understand — explain how grading and volume unlock contracts and premiums.",
        "Apply — design a collection point and a grading standard for one product.",
        "Create — a buyer-readiness sheet: volume, grade, timing, documents.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Aggregation is logistics plus trust: members deliver to a collection point, the cooperative cleans, grades, bulks, stores and transports the produce, and sells it as one gradeable lot. The market power comes from the lot: a buyer who needs 10 tonnes of grade-A maize in March cannot buy it from two-ton farmers, but can from your cooperative — and pays for the convenience. Grading is the lever: the same coffee or grain sells at 10–40% more graded and certified than farm-mixed. Standards are set by the buyer or the market (moisture, size, defects, purity), and the cooperative's job is to make the standard predictable — which is exactly what turns a one-off sale into a contract.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xcH8_AlHW_U",
          caption: "Aggregation centres connect farmers to markets — how collective marketing works.",
          summary: "A video on aggregation centres in Cox's Bazar, Bangladesh. It shows how collective marketing connects farmers to markets.",
        },
        {
          type: "code",
          text: "COLLECTION POINT DESIGN\n\nLocation: on a road, near the most members\nSchedules: fixed days per week (posted)\nScale: calibrated and checked\nShelter: dry, ventilated, off the ground\nLedger: member deliveries recorded on the spot\nPayment: within a written period (e.g. 7 days)\n\nGRADING STANDARD (write for YOUR product):\n  Product: ______________\n  Moisture max: ______   Foreign matter max: ______\n  Size/grade classes: ______________________\n  Defect limits: __________________________\n  Bag/container spec: ______________________\n  Test method: ____________________________\n\nBUYER-READINESS SHEET:\n  [ ] Volume we can deliver: ______ tonnes by ______\n  [ ] Grade we can guarantee: ______________\n  [ ] Packaging: __________________________\n  [ ] Documents: cooperative registration,\n      certificates, invoices\n  [ ] Payment terms we will accept: ________\n  [ ] Backup buyer (never negotiate with one\n      buyer only)",
        },
        {
          type: "note",
          tone: "warn",
          text: "The fastest way to destroy a market relationship is an inconsistent lot: 9 clean tonnes mixed with 1 bad tonne fails the whole contract. Grade at the collection point, reject at the gate (politely, with the standard in hand), and let the standard — not the relationship — do the rejecting.",
        },
        {
          type: "paragraph",
          text: "Market access compounds: the first contract proves the volume and grade, the second contract adds a premium, and the third opens the next buyer. Aggregation also enables the timing play from the staple-crops course — storing at harvest and selling on the price upswing, which the cooperative can do with capital and storage that no single member has. And never stop courting buyers: two or three active buyers keep the cooperative's bargaining position real, and the buyer-readiness sheet above is the document that turns a conversation into a contract.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Agrodok 38: Starting a cooperative (marketing chapters)",
              url: "https://cgspace.cgiar.org/bitstreams/07357d51-e2ae-41af-a776-001c5aa2adb5/download",
            },
            {
              label: "FAO — Agricultural cooperatives, responsible sourcing and risk",
              url: "https://openknowledge.fao.org/server/api/core/bitstreams/a33b508d-9429-4f01-b6a2-eba1be940f79/content",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "What is the fastest way to destroy a market relationship?", options: ["Paying too fast", "Having three buyers", "Answering letters slowly", "An inconsistent lot — 9 clean tonnes mixed with 1 bad tonne fails the whole contract"], answerIndex: 3 },
          { question: "Graded, certified produce can sell for how much more than farm-mixed?", options: ["10–40%", "0%", "90–100%", "It always sells for less"], answerIndex: 0 },
          { question: "How many active buyers should a cooperative keep?", options: ["Exactly one loyal one", "Two or three, to keep bargaining real", "As many as possible", "None — wait for buyers to call"], answerIndex: 1 },
          { question: "What turns a one-off sale into a contract?", options: ["Verbal promises", "Friendship with the buyer", "A predictable standard the buyer can rely on", "Selling below cost"], answerIndex: 2 }
        ] },
      ],
    },
    {
      title: "Growth, Services & Staying Member-Owned",
      objectives: [
        "Remember — list the services a mature cooperative can add: credit, insurance, inputs, training, processing.",
        "Understand — explain how member trust and financial strength decide which services are safe to add.",
        "Apply — run a one-page feasibility for one new service.",
        "Create — a 3-year growth roadmap that keeps ownership and control with members.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A mature cooperative grows in services, not just volume: savings and credit (the SACCO model) gives members working capital and breaks the loan-shark cycle; group insurance (including index-based weather products) spreads the risks this academy teaches elsewhere; bulk inputs cut costs; and processing — drying, milling, roasting, grading — captures the margin that raw sales leave on the table. Each service is a new business with its own capital, its own risk and its own management skill, and the order matters: credit usually comes first (it funds everything else), then inputs and insurance, then processing as volumes justify it. The growth test is never 'can we borrow the money' but 'can we manage this service without breaking the trust that runs the core business'.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=4nCJRrNTlus",
          caption: "The case for co-ops, the invisible giant of the economy — Anu Puusa at TED.",
          summary: "A TED talk by Anu Puusa on the case for co-ops. She explains why cooperatives are a major part of the economy.",
        },
        {
          type: "code",
          text: "ONE-PAGE SERVICE FEASIBILITY (fill for ONE service)\n\nService: ______________________\n\n1. Member need (evidence, not opinion):\n   ____________________________________\n2. Capital required: ______  Sources: ______\n3. Operating cost per year: ______\n4. Revenue per year (fees/margins): ______\n5. Management: who runs it, with what training?\n   ____________________________________\n6. Risk if it fails (worst case):\n   ____________________________________\n7. Go / no-go rule: break-even in __ months\n\n3-YEAR GROWTH ROADMAP:\n  Year 1  Core marketing business, clean books,\n          first audit\n  Year 2  Add one service from the feasibility\n          sheet (usually credit or inputs)\n  Year 3  Add a second service OR expand volume\n          — never both at once\n\nSTAY MEMBER-OWNED:\n  [ ] Share ownership rules in bylaws (outsiders\n      capped / excluded)\n  [ ] One member, one vote, always\n  [ ] Profits return as patronage refunds\n  [ ] Annual assembly elects the board\n  [ ] Education budget: train members AND leaders\n      every year (principle 5)",
        },
        {
          type: "note",
          tone: "info",
          text: "The biggest threat to a successful cooperative is success: private capital offers to buy in, a charismatic leader offers to 'simplify' governance, or growth outruns management skill. The bylaws — share caps, one-member-one-vote, patronage refunds, annual elections — are the constitutional protections that keep the enterprise member-owned through exactly that success.",
        },
        {
          type: "paragraph",
          text: "Education is the quiet multiplier: cooperatives that train their members (financial literacy, grading, new practices) and their leaders (governance, management) consistently outperform those that do not — it is principle five for a reason, and it compounds like interest. Measure growth honestly: members, volume, margin per tonne, member retention, and the audit result. A cooperative that grows its numbers while keeping its trust is a small miracle of rural economics — and it is exactly the tool this academy exists to help farmers build.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO — Establishing and strengthening farmer organizations",
              url: "https://www.fao.org/4/w5830e/w5830e0n.htm",
            },
            {
              label: "FAO — Agrodok 38: Starting a cooperative",
              url: "https://cgspace.cgiar.org/bitstreams/07357d51-e2ae-41af-a776-001c5aa2adb5/download",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [
          { question: "Which service usually comes first in a cooperative's growth?", options: ["Export", "Retail shops", "Processing", "Credit — it funds everything else"], answerIndex: 3 },
          { question: "The real growth test for a new service is…", options: ["Can we manage it without breaking the trust that runs the core business", "Does it sound good", "Can we copy a rival", "Can we borrow the money"], answerIndex: 0 },
          { question: "Which constitutional protections keep a cooperative member-owned through success?", options: ["Lifetime chairs", "Share caps, one-member-one-vote, patronage refunds, annual elections", "A single owner's decision", "Outsider majority ownership"], answerIndex: 1 },
          { question: "Why does education compound like interest in cooperatives?", options: ["It replaces audits", "It lowers taxes", "Trained members and leaders keep improving decisions and governance — principle five", "It is required by law"], answerIndex: 2 }
        ] },
      ],
    },
  ],
};