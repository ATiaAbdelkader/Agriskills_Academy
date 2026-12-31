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

export const extraCourse15: ExtraCourse = {
  category: "Agribusiness & Management",
  title: "Managing an Agriculture Project",
  description:
    "Take an agri idea from scope to handover: goals, plans, budgets, tracking, risk, and the lessons that make the next project cheaper.",
  priceCents: 0,
  durationMinutes: 30,
  order: 15,
  instructor: "Dr. Paulo Ferreira",
  instructorTitle: "Project Management Specialist",
  modules: [
    {
      title: "Projects versus operations",
      objectives: [
        "Remember — define a project and its key characteristics.",
        "Understand — explain how project work differs from routine farm operations.",
        "Apply — classify farm activities as project or operations work.",
        "Evaluate — judge whether an initiative should run as a project or a process.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A project is a temporary effort with a start, an end, and a defined result — a new irrigation system, a packhouse, a certification rollout. Operations are the ongoing work that keeps the farm running. The mistake is managing a project like a routine and a routine like a project. Know which one you are in before you start.",
        },
        {
          type: "paragraph",
          text: "The distinction matters because each demands different management. Operations need standard operating procedures, performance metrics, and continuous improvement — the same tasks done better each season. Projects need a clear scope, a timeline, a budget, and a finish line. When a project is managed like an operation, it never ends: scope creeps, budgets drift, and 'just one more thing' becomes the norm. When an operation is managed like a project, people burn out chasing a finish line that does not exist.",
        },
        {
          type: "paragraph",
          text: "Most farms contain both simultaneously. Growing crops is an operation — it repeats every season. Building a new packhouse is a project — it has a start, an end, and a deliverable. The skill is recognising which mode you are in at any given moment. A good test: if you can write a completion date and a definition of 'done', it is a project. If 'done' means 'the season is over', it is an operation.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=bw-NvGvLHtM",
          caption: "What project management is — explained in ten minutes.",
          summary: "An explainer on what project management is and how a project differs from routine operations. It covers the main stages of a project.",
        },
        {
          type: "note",
          tone: "info",
          text: "The Project Management Institute estimates that organisations waste 11.4% of investment due to poor project management — roughly $1 in every $9 spent. In agriculture, where margins are thin, this waste can be the difference between profit and loss.",
        },
        {
          type: "list",
          items: [
            "Projects have a start date, an end date, and a deliverable.",
            "Operations repeat and never 'finish'.",
            "A project needs a single owner and a clear scope.",
            "Routine tasks inside a project are still project work.",
            "The test: can you write a completion date and a definition of 'done'?",
          ],
        },
        {
          type: "code",
          prompt: true,
          text: "classify --task\n[ok] planting season          → operation (repeats annually)\n[ok] build packhouse          → project (start, end, deliverable)\n[ok] weekly irrigation check  → operation (routine)\n[ok] install drip system      → project (fixed scope, deadline)\n[warn] organic certification   → project (with ongoing operation after)",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMI - What is a Project?",
              url: "https://www.pmi.org/about/what-is-a-project",
              note: "The definition that separates a temporary project from ongoing operations - with examples and the project lifecycle.",
            },
            {
              label: "FAO - The FAO Project Cycle (self-paced course)",
              url: "https://www.fao.org/in-action/fao-campus/training-activities/self-paced-courses/fao-project-cycle/en",
              note: "Free FAO course on the phases of an agricultural development project - identification to evaluation.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Project vs operation",
          passPercent: 60,
          questions: [
            {
              question: "What defines a project?",
              options: [
                "Work that repeats weekly",
                "A temporary effort with a defined result",
                "Anything done on the farm",
                "Only construction work",
              ],
              answerIndex: 1,
            },
            {
              question: "When a project is managed like an operation, what typically happens?",
              options: [
                "Nothing changes — they are the same thing",
                "It finishes early and under budget",
                "Scope creeps, budgets drift, and it never truly ends",
                "It becomes more efficient over time",
              ],
              answerIndex: 2,
            },
            {
              question: "Growing crops is best classified as:",
              options: [
                "A one-time deliverable",
                "A temporary effort",
                "A project with a fixed end date",
                "An operation that repeats each season",
              ],
              answerIndex: 3,
            },
            {
              question: "The Project Management Institute estimates organisations waste what percentage of investment due to poor project management?",
              options: [
                "1.4%",
                "5.2%",
                "11.4%",
                "25.0%",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Scope, goals & success criteria",
      objectives: [
        "Remember — state the elements of a project charter.",
        "Understand — explain why measurable success criteria matter on a farm project.",
        "Apply — write SMART goals and success measures for a farm project.",
        "Analyze — spot scope-creep risks in a project description.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Start with the finish line. Write the goal in one sentence, list what is in scope and — just as important — what is out of scope, and define how you will know it worked. Success criteria are measurable: hectares irrigated, tonnes through the packhouse, days to market. If you cannot measure it, you cannot manage it.",
        },
        {
          type: "paragraph",
          text: "Scope is the boundary of the project — everything inside it is your responsibility, everything outside is not. Defining 'out of scope' is not optional; it is the single most effective defence against scope creep. Without it, every stakeholder will add 'just one small thing' until the project is unrecognisable. A clear scope statement says: 'This project will irrigate Block 4. It will not upgrade the borehole, expand to Block 5, or replace the pump house roof.'",
        },
        {
          type: "paragraph",
          text: "Success criteria must pass the SMART test: Specific (what exactly will be delivered), Measurable (how you will prove it), Achievable (realistic given resources), Relevant (aligned to the farm's strategy), and Time-bound (when it must be done). 'Improve irrigation' is not a success criterion. 'Deliver 90% of Block 4 under irrigation by 1 November at a cost not exceeding $31,000' is. The specificity protects you from subjective arguments about whether the project 'succeeded'.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=UTSKQe8aJXQ",
          caption: "The essential steps every project beginner needs.",
          summary: "A project management training video for beginners. It covers the essential steps to define a project and set clear goals.",
        },
        {
          type: "code",
          prompt: true,
          text: "project init --name drip-block-4\n[ok] goal       irrigate block 4 (14 ha) by season start\n[ok] in scope   mainline, laterals, pump, controller\n[ok] out        block 5 and the borehole upgrade\n[ok] success    90% of block irrigated on schedule, ≤ $31k\n[info] SMART check: specific ✓ measurable ✓ achievable ✓ relevant ✓ time-bound ✓",
        },
        {
          type: "note",
          tone: "warn",
          text: "The most common scope failure in agriculture is the 'while we're at it' syndrome: 'While we're installing the drip system, let's also upgrade the pump and expand to Block 5.' Each addition sounds small but multiplies cost, time, and risk. Resist it until the original scope is delivered.",
        },
        {
          type: "list",
          items: [
            "Write the goal in one sentence — if you cannot, it is not clear enough.",
            "Define 'out of scope' explicitly — it prevents silent scope creep.",
            "Success criteria must be SMART: Specific, Measurable, Achievable, Relevant, Time-bound.",
            "Quantify everything: hectares, tonnes, days, dollars.",
            "Get the scope signed off by all stakeholders before work begins.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMI - What Is Project Management?",
              url: "https://www.pmi.org/about/what-is-project-management",
              note: "How goals, scope and success criteria are turned into requirements, plans and deliverables.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Scope & success",
          passPercent: 60,
          questions: [
            {
              question: "Why is defining 'out of scope' items critical?",
              options: [
                "So the project does not quietly grow through scope creep",
                "They are always included anyway",
                "It is a bank requirement only",
                "To make the document longer",
              ],
              answerIndex: 0,
            },
            {
              question: "Which of these is a properly SMART success criterion?",
              options: [
                "Improve irrigation on the farm",
                "Deliver 90% of Block 4 under irrigation by 1 November at ≤ $31,000",
                "Make the farm more productive",
                "Finish the project as soon as possible",
              ],
              answerIndex: 1,
            },
            {
              question: "The 'while we're at it' syndrome refers to:",
              options: [
                "Underestimating project budgets",
                "Efficient project execution",
                "Adding scope creep items that multiply cost, time, and risk",
                "Completing tasks ahead of schedule",
              ],
              answerIndex: 2,
            },
            {
              question: "The sample project lists block 5 as:",
              options: [
                "The success metric",
                "The project owner",
                "The main deliverable",
                "Out of scope",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Planning: time, budget & resources",
      objectives: [
        "Remember — list the parts of a project plan.",
        "Understand — explain how a work breakdown drives the schedule and budget.",
        "Apply — build a task list with durations, dependencies, and costs.",
        "Create — produce a milestone schedule with a budget for a real project.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The plan is a promise you make to yourself before the money moves. Break the work into tasks, order them, and estimate time and cost for each. Budget for the weather — literally: a wet week stalls earthworks, a dry one delays planting. Add a contingency of ten to fifteen percent and treat it as part of the budget, not a surprise.",
        },
        {
          type: "paragraph",
          text: "Task sequencing follows a simple logic: which tasks must finish before the next can start? This creates a critical path — the longest sequence of dependent tasks that determines the minimum project duration. If you delay any task on the critical path, the entire project delays. In a drip irrigation project, the mainline must be laid before laterals connect, and laterals must connect before the pump can be tested. Understanding the critical path tells you where to focus management attention and where you have flexibility.",
        },
        {
          type: "paragraph",
          text: "Budgeting for agriculture requires a weather contingency of 15–20% — higher than the 10% typical in construction. A single week of heavy rain can halt earthworks and delay planting by a month. A dry spell during establishment can double water costs. The contingency is not 'extra money' — it is allocated budget for known uncertainty. Track it separately, report on it, and do not spend it on scope additions. When the project finishes under budget, the contingency is returned. When weather strikes, it absorbs the blow without breaking the budget.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_FRIhI28OpU",
          caption: "How to create a farm business plan — from the University of Maine.",
          summary: "The University of Maine explains how to create a farm business plan. It covers market analysis, operations, and the financial plan.",
        },
        {
          type: "code",
          prompt: true,
          text: "project plan --drip-block-4\n[ok] task 1  site survey       5 days   $800\n[ok] task 2  mainline install  10 days  $8,400\n[ok] task 3  lateral connect   8 days   $6,200\n[ok] task 4  pump install      3 days   $4,800\n[ok] task 5  commissioning     2 days   $600\n[ok] critical path: 1 → 2 → 3 → 4 → 5 = 28 days\n[warn] contingency 15% = $3,060 (weather reserve)\n[info] total budget = $23,860 + $3,060 = $26,920",
        },
        {
          type: "note",
          tone: "info",
          text: "A plan is not a prediction — it is your best estimate with explicit assumptions. The assumptions matter as much as the numbers: 'These estimates assume normal weather and supplier delivery within 5 days.' When assumptions change, the plan changes.",
        },
        {
          type: "list",
          items: [
            "Break the work into tasks small enough to estimate and track.",
            "Sequence tasks: identify the critical path — the longest dependency chain.",
            "Budget the calendar — agricultural seasons set non-negotiable deadlines.",
            "Hold a 15–20% weather contingency; treat it as allocated budget, not a surplus.",
            "Document assumptions alongside estimates — when assumptions change, plans change.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMI - PMBOK Guide",
              url: "https://www.pmi.org/standards/pmbok",
              note: "The global standard for planning: work breakdown, sequencing, estimating and baselining.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Planning",
          passPercent: 60,
          questions: [
            {
              question: "What is the critical path?",
              options: [
                "The longest sequence of dependent tasks that determines minimum project duration",
                "The most expensive tasks",
                "The tasks assigned to the most experienced workers",
                "The shortest set of tasks",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is the weather contingency higher for agricultural projects than construction?",
              options: [
                "Agriculture has lower total costs",
                "A single week of rain can halt earthworks and delay planting by a month",
                "Farmers are more optimistic",
                "Weather never affects construction",
              ],
              answerIndex: 1,
            },
            {
              question: "The weather contingency should be treated as:",
              options: [
                "A sign the budget was wrong",
                "Extra money to spend on scope additions",
                "Allocated budget for known uncertainty that is tracked separately",
                "An estimate to ignore if weather is good",
              ],
              answerIndex: 2,
            },
            {
              question: "A plan's assumptions are important because:",
              options: [
                "They are only needed for bank submissions",
                "Assumptions are always correct",
                "They make the document look professional",
                "When assumptions change, the plan and estimates must change too",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Executing & tracking",
      objectives: [
        "Remember — name the core tracking tools: task board, progress report, and log.",
        "Understand — explain why early variance signals need a fast response.",
        "Apply — track a project weekly against plan and record deviations.",
        "Analyze — interpret schedule and budget variance and choose corrective action.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A plan you never look at is a wish. Track progress weekly against the plan: tasks done, money spent, days used. One simple rule keeps projects honest — when reality differs from the plan, update the plan and tell the owner. Small weekly corrections beat one large rescue at the end.",
        },
        {
          type: "paragraph",
          text: "Weekly tracking has three dimensions: schedule (are we on time?), budget (are we on cost?), and quality (does the deliverable meet specifications?). A project can be on schedule and on budget but off quality — the laterals are installed on time and within cost but the connections leak. Quality failures discovered late are the most expensive to fix because rework compounds: you must dig up laterals, reconnect, re-test, and replant disturbed areas. Catching a leak at the weekly walk costs $20 to fix; catching it at commissioning costs $2,000.",
        },
        {
          type: "paragraph",
          text: "The simplest tracking tool is a traffic-light dashboard: green (on track), amber (at risk, action needed), red (off track, intervention required). Green means no action. Amber means the owner has identified a risk and is implementing a response. Red means the owner needs help — escalate immediately, do not wait for the next meeting. Most projects fail not because problems arise (they always do) but because amber signals are ignored until they turn red.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=tSr0PKRgU0Y",
          caption: "Farm recordkeeping tools — how records support tracking and budgets.",
          summary: "Ohio State AgEcon looks at farm recordkeeping tools. It shows how records help you track farm operations and budgets.",
        },
        {
          type: "code",
          prompt: true,
          text: "project status --drip-block-4\n[ok] week 3/6 · tasks 58% · budget 61% · on pace\n[ok] mainline  complete — green\n[ok] laterals  on schedule — green\n[warn] pump     delivery delayed 4 days — amber\n[info] action   re-sequence laterals before pump arrives\n[info] forecast completion: day 30 (2 days over original 28-day plan)",
        },
        {
          type: "note",
          tone: "warn",
          text: "The most dangerous phrase in project tracking is 'it's fine, we'll catch up.' If you are behind at week 3, you will be further behind at week 4 unless you change something. Catch-up requires action, not optimism.",
        },
        {
          type: "list",
          items: [
            "Track three dimensions weekly: schedule, budget, and quality.",
            "Use traffic-light status: green (on track), amber (at risk), red (off track).",
            "Escalate red signals immediately — do not wait for the next meeting.",
            "Catch quality failures early: a $20 fix at the walk becomes $2,000 at commissioning.",
            "Update the plan when reality differs — and tell the owner every time.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO - Project Cycle Management Technical Guide",
              url: "https://openknowledge.fao.org/handle/20.500.14283/ak211e",
              note: "Monitoring and evaluation in the project cycle - the practical guide for agriculture and development projects.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Tracking",
          passPercent: 60,
          questions: [
            {
              question: "What are the three dimensions of weekly tracking?",
              options: [
                "Schedule, budget, and quality",
                "Staff, equipment, and weather",
                "Inputs, outputs, and waste",
                "Cost, speed, and appearance",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is catching a quality failure at the weekly walk much cheaper than at commissioning?",
              options: [
                "Materials cost less during construction",
                "Rework compounds: re-digging, reconnecting, re-testing, and replanting multiply costs",
                "The contractor gives discounts during the build",
                "Weather is always better during construction",
              ],
              answerIndex: 1,
            },
            {
              question: "An amber traffic-light status means:",
              options: [
                "The project has failed and must restart",
                "The project is finished",
                "At risk — the owner has identified a risk and is implementing a response",
                "Everything is perfect, no action needed",
              ],
              answerIndex: 2,
            },
            {
              question: "The most dangerous phrase in project tracking is:",
              options: [
                "Let's add scope",
                "The weather was bad",
                "We need more budget",
                "'It's fine, we'll catch up' — optimism without action",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Risk & change management",
      objectives: [
        "Remember — define a project risk and a change request.",
        "Understand — explain why changes should go through control rather than happen informally.",
        "Apply — log and score risks and route requested changes through a simple approval step.",
        "Evaluate — judge which risks to accept, mitigate, or avoid.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Every project has a short list of risks that could actually stop it: a late input, a price collapse, a contractor no-show, a permit delay. Write them down at the start, score them, and give each one an owner and a response. When things change — and they will — route the change through a simple rule: does it change scope, time, or budget? If yes, the owner decides, in writing.",
        },
        {
          type: "paragraph",
          text: "Risk scoring uses two dimensions: likelihood (how probably is this?) and impact (how bad if it happens?). A risk that is 'almost certain' and 'high impact' demands immediate mitigation. A risk that is 'unlikely' and 'low impact' can be accepted. The standard scoring grid is 5×5: likelihood 1–5 (rare to almost certain) multiplied by impact 1–5 (negligible to catastrophic). Scores of 1–6 are low (accept), 8–12 are medium (monitor and mitigate), and 15–25 are high (immediate action required).",
        },
        {
          type: "paragraph",
          text: "Change management sounds formal but is actually simple. When someone requests a change — 'Can we also add a valve here?' or 'The pump supplier wants to substitute a different model' — ask three questions: Does this change scope? Does it change time? Does it change budget? If the answer to any is yes, the project owner must approve it in writing before work proceeds. This prevents 'silent changes' where small additions accumulate into major overruns. The written record also protects both parties if questions arise later.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=x7A9idByPA4",
          caption: "What Is Risk Management In Projects?",
          summary: "A ProjectManager explainer on risk management in projects. It covers how to identify risks and plan responses.",
        },
        {
          type: "code",
          prompt: true,
          text: "risk register --drip-block-4\n[high]  R1: pump delivery delay     L:4 I:4 = 16  owner: James   response: order 2 weeks early\n[med]   R2: price increase (pipes)  L:3 I:3 = 9   owner: Grace   response: lock price in contract\n[med]   R3: heavy rain during works  L:3 I:4 = 12  owner: Paulo   response: 15% time contingency\n[low]   R4: staff illness            L:2 I:2 = 4   owner: Amina   response: cross-train 2 workers\n[info] total risk exposure: 41 · mitigated target: ≤ 20",
        },
        {
          type: "note",
          tone: "warn",
          text: "An unmanaged change is a new project hiding inside your project. Scope, time, and budget move together — never change one silently. A $200 valve addition today becomes a $3,000 overrun by project end when multiplied across dependencies.",
        },
        {
          type: "list",
          items: [
            "Write risks down at the start — do not wait for them to happen.",
            "Score each risk by likelihood × impact; focus on high scores first.",
            "Assign every risk an owner — 'everyone' is not an owner.",
            "Route all changes through scope/time/budget check — approve in writing.",
            "Keep a change log: it protects both parties and tracks cumulative impact.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMI - Risk Management",
              url: "https://www.pmi.org/learning/library/risk-management-9096",
              note: "Identifying, scoring and responding to project risks - from the source that defined the discipline.",
            },
            {
              label: "PMI - Risks vs. Issues",
              url: "https://www.pmi.org/learning/library/risks-vs-issues-project-failure-2328",
              note: "The difference between a risk you planned for and an issue you must manage now - and how projects fail without both.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Risk & change",
          passPercent: 60,
          questions: [
            {
              question: "A risk scored as likelihood 4 × impact 4 = 16 is classified as:",
              options: [
                "High — immediate action required",
                "Negligible — ignore it",
                "Low — accept and monitor",
                "Medium — mitigate but do not escalate",
              ],
              answerIndex: 0,
            },
            {
              question: "When a pump supplier wants to substitute a different model, what should you do?",
              options: [
                "Accept immediately to save time",
                "Ask: does this change scope, time, or budget? If yes, approve in writing",
                "Refuse all substitutions automatically",
                "Ask the bank for permission",
              ],
              answerIndex: 1,
            },
            {
              question: "The risk register shows the highest-scoring risk as:",
              options: [
                "Staff illness (score 4)",
                "Heavy rain during works (score 12)",
                "Pump delivery delay (score 16)",
                "Price increase on pipes (score 9)",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is 'everyone' not a valid risk owner?",
              options: [
                "The bank does not accept shared ownership",
                "Risk registers only allow single words",
                "Too many people cannot coordinate a response",
                "When everyone owns a risk, no one is accountable for acting on it",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Closing, handover & lessons",
      objectives: [
        "Remember — list the steps to close a project properly.",
        "Understand — explain why capturing lessons matters for future projects.",
        "Apply — run a close-out review and handover checklist.",
        "Create — write lessons learned that improve the next project.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A project ends twice: when the work stops, and when the records close. Sign off the deliverable against the success criteria, hand over the operation — who runs the new irrigation, who keeps the packhouse records — and write the lessons before everyone forgets. The next project is cheaper because this one was documented.",
        },
        {
          type: "paragraph",
          text: "Handover is the most neglected phase in agricultural projects. The contractor finishes, the crew moves on, and the farm team inherits a system they did not build and may not fully understand. A proper handover includes three things: a trained operator who can run and maintain the system, documentation (as-built drawings, equipment manuals, warranty information), and a maintenance schedule with named responsibilities. Without these, the new irrigation system degrades within two seasons because no one knows how to flush the laterals or replace the filter.",
        },
        {
          type: "paragraph",
          text: "The lessons-learned session is the project's final gift to the next one. Hold it within two weeks of completion, while memories are fresh. Ask three questions: What went well that we should repeat? What went wrong that we should prevent? What surprised us that we should prepare for next time? Document the answers in a format the next project manager can actually use — not a 20-page report, but a one-page checklist of 'do's and 'don'ts' specific to this type of project on this farm.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=OyrKGopOGpQ",
          caption: "Project management basics, terminology, and the full lifecycle.",
          summary: "A Coursera video on project management basics and terminology. It covers the phases of the project lifecycle from start to close.",
        },
        {
          type: "code",
          prompt: true,
          text: "project close --drip-block-4\n[ok] success criteria   90% irrigated ✓ · budget $26,920 ✓\n[ok] handover           operator trained (James) ✓ · manuals delivered ✓\n[ok] maintenance        quarterly filter flush · annual line inspection\n[warn] lessons           pump supplier delay — order 3 weeks early next time\n[info] final status      30 days (2 over plan) · $26,180 (under budget by $740)",
        },
        {
          type: "note",
          tone: "info",
          text: "The true measure of a project's success is not whether it finished on time and budget — it is whether the deliverable is still performing well two years later. A well-handled close ensures the investment keeps paying returns.",
        },
        {
          type: "list",
          items: [
            "Close against the success criteria, not the calendar.",
            "Hand over operations to a named, trained owner with documentation.",
            "Provide as-built drawings, manuals, warranties, and a maintenance schedule.",
            "Capture lessons within two weeks — ask: what went well, what went wrong, what surprised us?",
            "Archive the plan, the budget, and the change log for the next project.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMI - Lessons Learned",
              url: "https://www.pmi.org/learning/library/lessons-learned-next-level-Communicating-7991",
              note: "How to capture lessons from a finished project and make the next one cheaper.",
            },
            {
              label: "PMI - Applying Lessons Learned",
              url: "https://www.pmi.org/learning/library/applying-lessons-learned-implement-project-8344",
              note: "Turning documented lessons into actual changes - closing the loop after handover.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Closing",
          passPercent: 60,
          questions: [
            {
              question: "Why is proper handover critical for agricultural projects?",
              options: [
                "Without a trained operator and documentation, the system degrades within two seasons",
                "It is only needed for expensive projects",
                "Banks require it for future loans",
                "It makes the contractor look professional",
              ],
              answerIndex: 0,
            },
            {
              question: "The three questions for a lessons-learned session are:",
              options: [
                "How much did we spend? When did we finish? Who was responsible?",
                "What went well? What went wrong? What surprised us?",
                "What did the bank say? What did the weather do? What did the market pay?",
                "Who worked hardest? Who made mistakes? Who should be promoted?",
              ],
              answerIndex: 1,
            },
            {
              question: "The lessons-learned session should be held:",
              options: [
                "At the start of the next project",
                "Six months after project completion",
                "Within two weeks of completion while memories are fresh",
                "Only when problems occurred",
              ],
              answerIndex: 2,
            },
            {
              question: "The true measure of a project's success is:",
              options: [
                "How many pages the final report contains",
                "The number of team members involved",
                "Finishing exactly on the planned date",
                "Whether the deliverable is still performing well two years later",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
