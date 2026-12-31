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

export const extraCourse14: ExtraCourse = {
  category: "Agribusiness & Management",
  title: "Business Model Canvas in Agriculture",
  description:
    "Put any agri project on one page: customers, value, channels, revenue, costs, and the partners who make it work — then test it before you spend.",
  priceCents: 0,
  durationMinutes: 30,
  order: 14,
  instructor: "Imani Wanjiku",
  instructorTitle: "Business Model Strategist",
  modules: [
    {
      title: "Why the canvas works",
      objectives: [
        "Remember — name the nine building blocks of the Business Model Canvas.",
        "Understand — explain why a one-page canvas beats a long business plan in the early stages.",
        "Apply — sketch the nine blocks for a familiar farm example.",
        "Evaluate — judge which block is weakest in an example business.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A business plan is a document; the Business Model Canvas is a thinking tool. Nine blocks on one page force you to answer who you serve, what you give them, how you reach them, and how the money flows — before you write a single detailed plan. For an agri project, it turns a good idea into a testable model.",
        },
        {
          type: "paragraph",
          text: "The traditional 40-page business plan has a fatal flaw for agriculture: it takes weeks to write and months to become obsolete. Farming operates in seasonal cycles where conditions change fast — a drought, a price spike, a new buyer appears. The canvas is designed for this reality. It takes an afternoon to complete, can be redrawn in an hour, and is cheap enough to discard when assumptions prove wrong. That disposability is a feature, not a weakness.",
        },
        {
          type: "paragraph",
          text: "The nine blocks divide into two halves. The right side is the customer — segments, value proposition, channels, relationships, and revenue. This is the 'demand' story. The left side is the operation — resources, activities, partners, and costs. This is the 'supply' story. The value proposition sits in the middle, connecting what you do to what someone will pay for. Most failed agri projects have a strong left side (they can grow) and a weak right side (they cannot sell). The canvas forces you to build both halves equally.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QoAOzMTLP5s",
          caption: "The Business Model Canvas explained in two minutes — Strategyzer.",
          summary: "Strategyzer explains the Business Model Canvas in two minutes. It introduces the nine building blocks and how they fit together.",
        },
        {
          type: "note",
          tone: "info",
          text: "Alexander Osterwalder invented the Business Model Canvas in 2008. It has since been used by over 5 million businesses worldwide, from Silicon Valley startups to smallholder cooperatives in East Africa.",
        },
        {
          type: "list",
          items: [
            "One page — everyone can see the whole model at once.",
            "Nine blocks cover customers, value, delivery, and money.",
            "The canvas is a draft to test, not a promise to defend.",
            "Start with the customer side, not with your product.",
            "Redraw it every season as you learn what works.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "canvas --new --project smallholder-tomato\n[ok] right side (demand): 3 customer segments, 2 channels, 1 value prop\n[ok] left side (supply): 4 resources, 6 activities, 3 partners\n[warn] gap: no revenue model yet — pricing undefined\n[info] next step: interview 5 buyers before filling revenue block",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Strategyzer - Business Model Canvas (official template)",
              url: "https://www.strategyzer.com/library/the-business-model-canvas",
              note: "Download the original one-page canvas and the 9-block guide - the thinking tool behind this course.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Canvas basics",
          passPercent: 60,
          questions: [
            {
              question: "What is the canvas best used for?",
              options: [
                "Keeping tax records",
                "Publishing a crop report",
                "Writing a legal contract",
                "Thinking through the whole model on one page",
              ],
              answerIndex: 3,
            },
            {
              question: "The right side of the canvas covers:",
              options: [
                "Customer segments, value proposition, channels, relationships, and revenue",
                "Only the production process",
                "Only the financial projections",
                "Resources, activities, and costs",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is the canvas better than a 40-page business plan for farming?",
              options: [
                "It is cheaper to print",
                "It takes an afternoon to complete and can be redrawn quickly as conditions change",
                "Banks prefer it over all other formats",
                "It guarantees funding approval",
              ],
              answerIndex: 1,
            },
            {
              question: "Most failed agri projects have a weak:",
              options: [
                "Left side — they cannot produce",
                "Right side — they cannot sell what they produce",
                "Both sides equally",
                "Canvas — they never completed one",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Customer segments & value propositions",
      objectives: [
        "Remember — define customer segment and value proposition.",
        "Understand — explain the fit between what buyers need and what a farm offers.",
        "Apply — write a value proposition for a specific customer segment.",
        "Analyze — compare two segments and choose which one to serve first.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Who actually pays, and why would they switch to you? Customer segments are distinct groups with different needs — a processor buying volume is not the same customer as a supermarket shelf or a family at the market. The value proposition is the concrete reason each segment chooses you: fresher, cheaper, more reliable, traceable, or available when others are not.",
        },
        {
          type: "paragraph",
          text: "Segmentation is not about your product — it is about the buyer's problem. A hotel chef needs 50 kg of uniform tomatoes every Tuesday at 6am. A street vendor needs 10 kg of mixed sizes at the cheapest price. A school feeding programme needs 500 kg of any grade at the lowest cost per child. Each buyer has a different 'job to be done', and your value proposition must match their job, not your convenience.",
        },
        {
          type: "paragraph",
          text: "The value proposition canvas (a companion tool) maps the buyer's pains, gains, and desired outcomes against your product's pain relievers, gain creators, and features. For example: a hotel chef's pain is inconsistent supply; your gain creator is a guaranteed weekly delivery schedule. A school feeding programme's gain is lowest cost per meal; your feature is selling grade-B tomatoes at half the retail price. The fit between what the buyer needs and what you offer is called 'product-market fit' — and it is the single most important concept in the entire canvas.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=I8nwNcCfyig",
          caption: "Introduction to the Business Model Canvas.",
          summary: "An introduction to the Business Model Canvas from Optima Training. It explains the blocks and how they help you describe a business model.",
        },
        {
          type: "code",
          prompt: true,
          text: "canvas --block customers --project avocado-grove\n[ok] segment A   exporter — needs volume + traceability\n[ok] segment B   local hotels — needs weekly delivery\n[ok] segment C   market stall — needs small lots, credit\n[warn] pick one primary segment for season one\n[info] value prop fit:\n  exporter  → gap: no traceability system yet\n  hotels    → fit: weekly delivery schedule confirmed\n  market    → fit: small lots, but low margin",
        },
        {
          type: "note",
          tone: "warn",
          text: "Serving all three segments from day one spreads resources too thin. Pick the segment where your value proposition is strongest and your cost-to-serve is lowest. Expand to others only after the first segment is profitable.",
        },
        {
          type: "list",
          items: [
            "Each segment has different needs, buying behaviour, and price tolerance.",
            "Map the buyer's 'job to be done' — not your product features.",
            "Use the value proposition canvas: pains, gains, and desired outcomes.",
            "Product-market fit means the buyer's need and your offer align perfectly.",
            "Start with one primary segment; expand after proving profitability.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Strategyzer - Value Proposition Canvas (official template)",
              url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
              note: "The customer-profile side of the canvas: jobs, pains and gains matched to your offer.",
            },
            {
              label: "Strategyzer - Value proposition explained",
              url: "https://www.strategyzer.com/value-proposition",
              note: "How to design value propositions that fit what customers actually need - before you price anything.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Customers & value",
          passPercent: 60,
          questions: [
            {
              question: "Why split customers into segments?",
              options: [
                "It lowers production costs",
                "To make the canvas look fuller",
                "Each group has different needs and buying behaviour",
                "Because banks require it",
              ],
              answerIndex: 2,
            },
            {
              question: "The hotel chef's primary pain point is:",
              options: [
                "Too much variety",
                "Excess packaging",
                "Low prices",
                "Inconsistent supply that disrupts kitchen operations",
              ],
              answerIndex: 3,
            },
            {
              question: "What is 'product-market fit'?",
              options: [
                "When the buyer's need and your value proposition align perfectly",
                "When you have the most products in your range",
                "When you match your competitor's price exactly",
                "When your product is the cheapest on the market",
              ],
              answerIndex: 0,
            },
            {
              question: "The canvas exercise recommends for season one:",
              options: [
                "Serving all three segments equally",
                "Picking one primary segment where your value proposition is strongest",
                "Skipping customer research entirely",
                "Only selling to the highest-paying buyer",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Channels & customer relationships",
      objectives: [
        "Remember — list the channel types: direct, wholesale, retail, and digital.",
        "Understand — explain how channels shape margin and customer contact.",
        "Apply — pick channels that fit a product’s perishability and volume.",
        "Evaluate — decide how much relationship investment each segment justifies.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Channels are how you reach and deliver to each segment — direct at a market stall, through a cooperative, or via a contract with a processor. Relationships are how you keep them: a standing weekly order, a membership, a loyalty price, or simply reliable delivery. The cheapest channel is not always the best one; the best channel is the one your segment already uses.",
        },
        {
          type: "paragraph",
          text: "Channels have two functions: communication and delivery. Communication is how the buyer learns you exist — word of mouth, market days, social media, or a WhatsApp group. Delivery is how the product reaches them — your truck, a transporter, a shared cold chain, or the buyer's own collection. Many agri businesses focus only on delivery and forget communication. But if the hotel chef does not know you exist, the best cold chain in the world does not help.",
        },
        {
          type: "paragraph",
          text: "Customer relationships exist on a spectrum from self-service (the buyer picks up at the market and handles everything) to dedicated personal service (you deliver, grade, package, and invoice on their terms). The more personal the relationship, the higher the cost to serve — but also the higher the switching cost for the buyer. A farmer who delivers custom-packed orders every Tuesday at 6am has built a relationship that a spot-market seller cannot easily replicate.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=CakUeC1sCSs",
          caption: "The nine blocks explained with real business examples.",
          summary: "A walkthrough of the Business Model Canvas with real examples. It explains the nine blocks and shows how to fill them in with a business case.",
        },
        {
          type: "note",
          tone: "info",
          text: "Sell where your customer already buys. Building a new market from zero is a project of its own — and it should be on the canvas, not assumed.",
        },
        {
          type: "code",
          prompt: true,
          text: "canvas --block channels --project avocado-grove\n[ok] communication: market days, WhatsApp group (82 members)\n[ok] delivery:      own truck (50 km radius), transporter (long distance)\n[ok] relationships: hotels — weekly standing order; market — spot sales\n[warn] gap: no communication channel to exporters yet\n[info] cost to serve: direct delivery $0.12/kg vs transporter $0.08/kg",
        },
        {
          type: "list",
          items: [
            "Channels have two jobs: communication (awareness) and delivery (physical reach).",
            "Choose the channel your buyer already uses — do not force new habits.",
            "Relationships range from self-service to dedicated personal service.",
            "More personal relationships cost more but create higher switching costs for the buyer.",
            "Track cost-to-serve per channel — it determines which segments are profitable.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "AgMRC - Direct Markets",
              url: "https://www.agmrc.org/foodsystems/direct-markets",
              note: "A guide to market stalls, CSAs and direct channels - reach and relationship models that work for farms.",
            },
            {
              label: "NCAT - Direct Marketing",
              url: "https://www.ncat.org/publication/direct-marketing/",
              note: "Benefits and risks of selling direct - the channel and relationship trade-offs in one place.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Channels & relationships",
          passPercent: 60,
          questions: [
            {
              question: "What are the two functions of a channel?",
              options: [
                "Production and storage",
                "Communication (awareness) and delivery (physical reach)",
                "Pricing and discounting",
                "Hiring and training",
              ],
              answerIndex: 1,
            },
            {
              question: "Why might a more personal customer relationship be worth the higher cost?",
              options: [
                "It eliminates the need for contracts",
                "It requires less effort from the farmer",
                "It creates higher switching costs for the buyer, making them harder to lose",
                "It always costs less in the long run",
              ],
              answerIndex: 2,
            },
            {
              question: "A standing weekly order is an example of:",
              options: [
                "A key resource",
                "A revenue stream",
                "A cost structure",
                "A customer relationship",
              ],
              answerIndex: 3,
            },
            {
              question: "The gap identified in the avocado channel analysis was:",
              options: [
                "No communication channel to exporters yet",
                "Too many customers to serve",
                "Cost-to-serve was too low",
                "No delivery vehicle available",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Revenue streams & cost structure",
      objectives: [
        "Remember — distinguish fixed, variable, and one-off costs.",
        "Understand — explain how revenue streams map onto cost structure for breakeven.",
        "Apply — compute the breakeven volume for a given price and cost scenario.",
        "Analyze — find which cost block most threatens profitability.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The money side has two blocks. Revenue streams are every way money comes in: product sales, premiums for quality or timing, fees for services, or leases of equipment. Cost structure is what it takes to deliver: inputs, labour, fuel, storage, and overhead. The model only works when the streams cover the costs — and the canvas makes that arithmetic visible.",
        },
        {
          type: "paragraph",
          text: "Revenue streams in agriculture are more varied than most farmers realise. Beyond the obvious (selling the crop), there are quality premiums (certified organic, Fairtrade, GlobalGAP), timing premiums (early-season or off-season delivery), service revenues (leasing cold storage to neighbours, offering transport, providing agronomic advice), and residual revenues (selling crop residue as animal feed, composting waste). A farm with three revenue streams is more resilient than one with a single stream — even if the main crop is the same.",
        },
        {
          type: "paragraph",
          text: "The cost structure block forces you to separate fixed costs (exist whether you plant or not — land, permanent labour, insurance, depreciation) from variable costs (scale with production — seed, fertilizer, fuel, seasonal labour). This distinction matters for two reasons. First, it reveals your true break-even point. Second, it shows which costs you can reduce by scaling and which are locked in. A farm with low variable costs and high fixed costs needs volume to survive. A farm with high variable costs and low fixed costs can survive on small volume but earns less per unit at scale.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=AChUEMWAeh8",
          caption: "How revenue streams and costs show up on a real canvas (Uber).",
          summary: "A tutorial that uses Uber to explain revenue streams and costs on a canvas. It shows how a real business fills in those two blocks.",
        },
        {
          type: "list",
          items: [
            "List every revenue stream, not just the main crop sale.",
            "Quality premiums, timing premiums, and service fees are real revenue.",
            "Separate fixed costs from variable costs — the ratio determines your break-even.",
            "A farm with three revenue streams survives when one fails.",
            "If costs exceed revenue on paper, fix the model — do not ignore it.",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "revenue analysis --avocado-grove\n[ok] stream 1    exporter sales    $18,400  (72%)\n[ok] stream 2    hotel deliveries   $4,200  (16%)\n[ok] stream 3    cold room lease    $1,800   (7%)\n[ok] stream 4    compost sales        $740   (3%)\n[warn] total      $25,140\n[ok] fixed costs  $8,200  (33%)\n[ok] variable     $12,900 (51%)\n[warn] net margin   $4,040  (16%)\n[info] break-even  6.1 t/ha at $240/t or $122/t at 8.2 t/ha",
        },
        {
          type: "note",
          tone: "warn",
          text: "The most dangerous cost mistake in agriculture is treating fixed costs as 'already paid' and only counting variable costs when pricing. If your fixed costs are $8,200 and you only count variable costs in your price, you are operating at a loss while thinking you are profitable.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "AgMRC - Value Added Agriculture",
              url: "https://www.agmrc.org/value-added-agriculture",
              note: "Premium revenue streams past the farm gate and the investment profile of value-added enterprises.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Money blocks",
          passPercent: 60,
          questions: [
            {
              question: "A premium for early-season delivery is what?",
              options: [
                "A cost structure",
                "A revenue stream",
                "A key partner",
                "A channel",
              ],
              answerIndex: 1,
            },
            {
              question: "A farm with low variable costs and high fixed costs needs what to survive?",
              options: [
                "Lower quality products",
                "Higher prices per unit",
                "Volume — lots of units to spread fixed costs across",
                "Fewer customers",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the danger of only counting variable costs when setting prices?",
              options: [
                "Your competitors will undercut you",
                "Banks will refuse your loan application",
                "You might price too high",
                "You may be operating at a loss while thinking you are profitable",
              ],
              answerIndex: 3,
            },
            {
              question: "Why are multiple revenue streams more resilient than a single stream?",
              options: [
                "When one stream fails, the others keep the business alive",
                "They always cost less to maintain",
                "They attract more investors automatically",
                "They look better on the canvas",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Key resources, activities & partners",
      objectives: [
        "Remember — name the key resources and activities of a farm business.",
        "Understand — explain why partners such as suppliers, buyers, and services matter.",
        "Apply — list the resources and partnerships a planned venture requires.",
        "Create — draft a full canvas for a new farm venture from scratch.",
      ],
      content: [
        {
          type: "paragraph",
          text: "What must you own or control — land, water rights, cold storage, licences, skilled labour — and what must you do repeatedly, like planting, harvesting, cooling, and delivering? Partners supply what you should not build yourself: a packhouse, a transporter, an agronomist, or a lender. The canvas asks what you truly need versus what you can rent, buy, or borrow.",
        },
        {
          type: "paragraph",
          text: "Key resources fall into four categories. Physical resources are land, buildings, equipment, and infrastructure. Intellectual resources are knowledge, brands, patents, and proprietary processes (yes, a farmer's reputation for consistent quality is intellectual capital). Human resources are the skills and labour that cannot be replaced by machines — an experienced agronomist, a reliable harvest crew, a driver who knows every delivery point. Financial resources are the working capital and credit lines that keep the operation flowing between planting and payment.",
        },
        {
          type: "paragraph",
          text: "Key activities are the things you must do repeatedly and well. For a crop farm, these are land preparation, planting, crop management, harvest, post-harvest handling, and delivery. For a processing business, they are procurement, production, quality control, packaging, and distribution. The canvas forces you to rank these activities by importance — because the one you do least well is the one most likely to fail. If your harvest handling is weak, all the growing skill in the world does not save the product.",
        },
        {
          type: "paragraph",
          text: "Key partners are organisations or individuals who provide resources or activities you cannot or should not do yourself. The test is: 'Could I build this myself, and should I?' A packhouse might cost $48,000 to build — or you could partner with an existing one for a per-kg fee. An agronomist might cost $2,000/month as a full-time hire — or you could share one with three neighbouring farms. Partnerships reduce capital requirements but introduce dependency. Always ask: 'What happens if this partner leaves?'",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=wlKP-BaC0jA",
          caption: "Visualizing your business model with the canvas.",
          summary: "Strategyzer shows how to visualize a business model with the canvas. It covers key resources, activities, and partners and how they connect.",
        },
        {
          type: "code",
          prompt: true,
          text: "canvas --block resources --project avocado-grove\n[ok] physical      8 ha land, drip irrigation, pack shade\n[ok] intellectual  5-year buyer relationships, quality reputation\n[ok] human         2 permanent staff, 8 seasonal harvesters\n[ok] financial     $12,000 working capital, $8,000 credit line\n\n[ok] key activities: orchard care, harvest, cooling, dispatch\n[ok] key partners:  packhouse ($0.15/kg), trucking co-op, agronomist\n[warn] decision: cold room — rent at $200/mo or build at $48k?\n[info] recommendation: rent for 2 years, build only if volume sustains it",
        },
        {
          type: "note",
          tone: "info",
          text: "The 'build vs partner' test: if the asset does not generate revenue on its own (like a cold room that could also serve neighbours), rent first. If it is core to your competitive advantage (like a proprietary grading system), build and own.",
        },
        {
          type: "list",
          items: [
            "Physical resources: land, buildings, equipment, infrastructure.",
            "Intellectual resources: knowledge, brands, reputation, proprietary processes.",
            "Human resources: skills and labour that machines cannot replace.",
            "Financial resources: working capital and credit lines that bridge planting to payment.",
            "Partners reduce capital needs but introduce dependency — always assess the risk.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Strategyzer - Business models: the toolkit",
              url: "https://www.strategyzer.com/business-models-the-toolkit-to-design-a-disruptive-company",
              note: "The infrastructure blocks - resources, activities and partners - and how they support the value proposition.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Resources & partners",
          passPercent: 60,
          questions: [
            {
              question: "A farmer's reputation for consistent quality is an example of:",
              options: [
                "A physical resource",
                "An intellectual resource",
                "A financial resource",
                "A partner relationship",
              ],
              answerIndex: 1,
            },
            {
              question: "The 'build vs partner' test asks:",
              options: [
                "Does my neighbour have one?",
                "Can I afford it now?",
                "Could I build this myself, and should I?",
                "Is this cheaper than last year?",
              ],
              answerIndex: 2,
            },
            {
              question: "Key activities should be ranked by:",
              options: [
                "How many staff they require",
                "How often they appear on the canvas",
                "How expensive they are",
                "How important they are — the weakest activity is most likely to fail",
              ],
              answerIndex: 3,
            },
            {
              question: "The avocado grove's cold room decision recommends:",
              options: [
                "Rent for 2 years, build only if volume sustains it",
                "Skip cold storage entirely",
                "Partner with a competitor's cold room",
                "Build immediately at $48,000",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Filling & validating your canvas",
      objectives: [
        "Remember — recall the order in which the canvas blocks should be validated.",
        "Understand — explain why assumptions must be tested before investment.",
        "Apply — design small tests such as interviews and pilot sales for the riskiest assumptions.",
        "Evaluate — revise a canvas based on what a market test revealed.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The canvas is finished when it is wrong in the cheapest way possible. Test the riskiest assumption first — usually that someone will actually pay. Talk to buyers before you build, run a small pilot, and update the canvas with what you learn. A validated canvas is the strongest pitch you can carry to a lender, a partner, or your own family meeting.",
        },
        {
          type: "paragraph",
          text: "Validation follows a strict hierarchy: cheapest test first. Level 1 is a conversation — talk to 5–10 potential buyers and ask: 'Would you buy this, at this price, on this schedule?' Their answers cost nothing and often reveal fatal flaws before you spend a shilling. Level 2 is a minimum viable product — grow 0.5 hectares instead of 5, deliver to 2 customers instead of 20, test the cold chain with 100 kg instead of 10 tonnes. Level 3 is a pilot season — run the full model at small scale, track every cost and revenue, and compare against the canvas. Only after levels 1–2 confirm the basics should you invest in level 3.",
        },
        {
          type: "paragraph",
          text: "Most assumptions that fail are on the customer side, not the production side. Farmers almost always overestimate demand and underestimate how hard it is to sell. The canvas protects against this by forcing you to write down who will pay, how much, and when — before you write a single line about how to grow. If the buyer conversations in level 1 do not support the revenue assumptions, rewrite the canvas. If they do, proceed with confidence.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=IP0cUBWTgpY",
          caption: "Nine steps to creating a successful business model.",
          summary: "A guide to building a business model in nine steps. It walks through each step and explains how to complete your own canvas.",
        },
        {
          type: "note",
          tone: "warn",
          text: "A canvas that has never been tested is just a wish list. Lenders, partners, and investors know the difference. 'I talked to 12 buyers and 8 confirmed they would order' is infinitely stronger than 'I think there is demand.'",
        },
        {
          type: "code",
          prompt: true,
          text: "validation log --avocado-grove\n[ok] level 1: 10 conversations → 7 confirmed interest, 3 said price too high\n[ok] level 2: pilot 0.5 ha → delivered 420 kg to 2 hotels over 8 weeks\n[ok] result:  avg price $1.80/kg · revenue $756 · cost $420\n[ok] margin   $336 on pilot — 44% gross margin confirmed\n[warn] adjustment: raise price 8% to $1.95/kg based on pilot demand\n[info] ready for level 3: full season on 2 ha with pre-confirmed orders",
        },
        {
          type: "list",
          items: [
            "Level 1: Conversations — ask buyers directly; cost is zero.",
            "Level 2: Minimum viable product — grow small, deliver small, test everything.",
            "Level 3: Pilot season — run the full model at small scale with real numbers.",
            "Most failed assumptions are on the customer side, not the production side.",
            "Update the canvas after each validation level — it is a living document.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Strategyzer - Value Proposition Canvas: what customers really want",
              url: "https://www.strategyzer.com/library/value-proposition-canvas-a-tool-to-understand-what-customers-really-want",
              note: "Interview and testing guidance for validating the riskiest assumption - that someone will actually pay.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Validation",
          passPercent: 60,
          questions: [
            {
              question: "What should you test first, and why?",
              options: [
                "Production methods — they are the most expensive",
                "That someone will actually pay — it is usually the riskiest assumption",
                "Your branding — it takes the longest to develop",
                "The loan terms — they affect every other decision",
              ],
              answerIndex: 1,
            },
            {
              question: "Level 1 validation (buyer conversations) costs:",
              options: [
                "Your entire marketing budget",
                "$5,000–10,000 in consulting fees",
                "Nothing — and often reveals fatal flaws before you spend money",
                "A full season of production",
              ],
              answerIndex: 2,
            },
            {
              question: "Where do most failed canvas assumptions actually fall?",
              options: [
                "On the partner side — partners always leave",
                "On the cost side — costs are always higher than expected",
                "On the production side — farmers cannot grow the crop",
                "On the customer side — farmers overestimate demand and underestimate sales difficulty",
              ],
              answerIndex: 3,
            },
            {
              question: "The pilot validation for avocado grove confirmed:",
              options: [
                "44% gross margin and readiness for a full-season expansion",
                "That production was impossible at small scale",
                "No buyers existed in the market",
                "Costs were too high to continue",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
