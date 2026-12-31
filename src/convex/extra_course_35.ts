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

export const extraCourse35: ExtraCourse = {
  title: "AI Prompt Writing for Agriculture",
  description:
    "Master the art of writing effective AI prompts for farming decisions — from crop recommendation queries to soil analysis requests. Learn structured prompt frameworks that get precise, actionable answers from AI tools.",
  category: "AgTech & AI",
  duration: "4 weeks",
  difficulty: "Beginner",
  priceCents: 4900,
  durationMinutes: 32,
  order: 35,
  instructor: "Dr. Priya Sharma",
  instructorTitle: "AI & Precision Agriculture Specialist",
  modules: [
    {
      title: "Why Prompt Quality Matters in Agriculture",
      objectives: [
        "Remember — define a prompt and its role in AI output quality.",
        "Understand — explain why vague prompts produce unreliable agronomic advice.",
        "Apply — rewrite a vague farm question into a specific prompt.",
        "Evaluate — judge an AI answer and spot where a better prompt would have helped.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Every AI tool — ChatGPT, Claude, Gemini, specialized agronomy AI — is only as good as the prompt you give it. A vague prompt like 'help with my crops' gets a vague answer. A structured prompt with soil data, location, crop type, and growth stage gets a precise recommendation.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jC4v5AS4RIM",
          caption: "Master the perfect ChatGPT prompt formula in 8 minutes.",
          summary: "An 8-minute guide to writing better ChatGPT prompts. It presents a prompt formula and shows how to give clear instructions, context, and format.",
        },
        {
          type: "paragraph",
          text: "The key insight from prompt engineering research is: 'The best prompt is not the longest. It is the one where every word is load-bearing.' Most farmers waste AI interactions by being too general. This course teaches you to be specific, structured, and effective.",
        },
        {
          type: "paragraph",
          text: "Agricultural decisions are complex — they depend on soil type, climate zone, water availability, pest pressure, market conditions, and timing. AI can help with all of these, but only if you provide the right context in your prompt.",
        },
        {
          type: "paragraph",
          text: "Research from Microsoft and Google shows that prompt quality accounts for up to 80% of AI output quality. A well-crafted prompt can make a free model outperform a poorly prompted premium model. This is especially true in agriculture, where domain-specific context (soil pH, growing zone, pest history) transforms generic advice into actionable plans.",
        },
        {
          type: "paragraph",
          text: "The Prompt Quality Spectrum follows four levels: Level 1 — Vague ('help my crops'), Level 2 — Specific ('how to treat leaf spots on tomatoes'), Level 3 — Contextual ('I have Early Blight on Roma tomatoes in Zone 7, humidity 85%, what organic treatment?'), Level 4 — Prescriptive (includes all data, desired output format, constraints, and evaluation criteria). Most farmers operate at Level 1-2. This course moves you to Level 4.",
        },
        {
          type: "code",
          text: "=== LEVEL 1 (Vague) ===\n'What should I grow?'\n→ Generic list of common crops, no personalization\n\n=== LEVEL 2 (Specific) ===\n'What vegetables can I grow in clay soil?'\n→ Short list, still missing location, climate, market\n\n=== LEVEL 3 (Contextual) ===\n'I have heavy clay soil, pH 6.5, in Zone 6b (Ohio). I want vegetables for a 0.25-acre plot with full sun. What are the top 5 crops?'\n→ Targeted recommendations with variety suggestions\n\n=== LEVEL 4 (Prescriptive) ===\n'Role: You are a market gardener with 15 years experience in Zone 6b Ohio.\nTask: Recommend 5 vegetable crops for my first season.\nData: Clay soil, pH 6.5, 0.25 acres, full sun, 6 hours irrigation available per week, budget $500 for seeds/starts.\nOutput format: Table with columns — Crop, Variety, Expected yield, Revenue potential, Key challenges.\nConstraints: No crops requiring $1000+ infrastructure. Focus on quick returns (<60 days).\nReasoning: Explain WHY each crop suits my conditions.'\n→ Actionable plan with economic analysis",
        },
        {
          type: "note",
          tone: "info",
          text: "The 80/20 of Prompt Quality — Adding just three elements to any prompt (location, soil data, and desired output format) moves you from Level 1 to Level 3. These three elements account for roughly 80% of the improvement in AI response quality.",
        },
        {
          type: "paragraph",
          text: "Common mistakes that reduce prompt effectiveness include: asking multiple unrelated questions in one prompt, not specifying output format, forgetting to mention constraints (budget, organic-only, equipment available), and not providing numerical data when you have it.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OpenAI - Prompt engineering guide",
            url: "https://developers.openai.com/api/docs/guides/prompt-engineering",
            note: "Official best practices - clear instructions, structure and examples that change model output.",
          },
          {
            label: "DAIR.AI - Prompt Engineering Guide (web)",
            url: "https://www.promptingguide.ai/",
            note: "The community standard introduction: techniques, papers and worked prompt examples.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Prompt Quality Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why do most farmers get poor results from AI tools?",
              options: [
                "Farmers need expensive AI subscriptions",
                "Their prompts are too vague and lack context",
                "AI tools cannot help with farming",
                "AI tools only work for programmers",
              ],
              answerIndex: 1,
            },
            {
              question: "What accounts for roughly 80% of the improvement in AI response quality?",
              options: [
                "Writing prompts in all capital letters",
                "Asking as many questions as possible",
                "Adding location, soil data, and desired output format",
                "Using the most expensive AI model available",
              ],
              answerIndex: 2,
            },
            {
              question: "Which prompt level produces the most actionable farming advice?",
              options: [
                "Level 1 — Vague general question",
                "Level 2 — One specific question with no context",
                "Level 3 — Contextual but without output format",
                "Level 4 — Prescriptive with all data, format, constraints, and evaluation criteria",
              ],
              answerIndex: 3,
            },
            {
              question: "What is a common mistake when writing agricultural prompts?",
              options: [
                "Mentioning your budget constraints",
                "Asking multiple unrelated questions in one prompt",
                "Including soil test data",
                "Specifying desired output format",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "The 9-Dimension Intent Framework",
      objectives: [
        "Remember — list the nine dimensions of the intent framework.",
        "Understand — explain what each dimension does to focus the answer.",
        "Apply — write a prompt that sets role, context, constraints, and output format.",
        "Analyze — compare two prompts and identify which dimensions are missing.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Professional prompt engineers use a structured framework to extract maximum value from AI. The 9-Dimension Intent Framework covers: Task, Input, Output format, Constraints, Context, Audience, Memory/prior knowledge, Success criteria, and Examples.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=p09yRj47kNM",
          caption: "Google's AI prompt engineering course in 20 minutes.",
          summary: "A summary of Google's AI prompt engineering course. It covers core prompting ideas such as roles, context, examples, and output format.",
        },
        {
          type: "paragraph",
          text: "For agriculture, this translates to: What farming problem? (Task), What data do you have? (Input), What format do you want the answer in? (Output), What are your limitations like budget and equipment? (Constraints), What is your location, season, and soil type? (Context).",
        },
        {
          type: "paragraph",
          text: "The Audience dimension matters more than you think. A prompt for 'experienced farmer' gets different output than 'beginner gardener.' The AI adjusts terminology, detail level, and assumed knowledge. Specifying your audience prevents either overwhelming jargon or patronizing oversimplification.",
        },
        {
          type: "paragraph",
          text: "Memory/Prior Knowledge tells the AI what you already know, preventing redundant advice. If you say 'I already tested my soil and applied lime last month,' the AI won't waste your time recommending soil testing. This saves tokens and improves relevance.",
        },
        {
          type: "paragraph",
          text: "Success Criteria tell the AI what 'good' looks like. Instead of 'recommend a pest control plan,' say 'recommend a pest control plan where I spend under $200/acre, avoid synthetic pesticides, and achieve <5% crop damage.' This gives the AI a measurable target.",
        },
        {
          type: "code",
          text: "TASK: [What farming problem are you solving?]\nINPUT: [Your available data — soil tests, weather, crop info]\nOUTPUT FORMAT: [Table, step-by-step plan, checklist, schedule?]\nCONSTRAINTS: [Budget, organic-only, equipment, timeline]\nCONTEXT: [Location, zone, season, soil type, farm size]\nAUDIENCE: [Beginner farmer, experienced agronomist, student?]\nMEMORY: [What you already know or have already tried]\nSUCCESS CRITERIA: [What result would satisfy you?]\nEXAMPLES: [If available, show the format you prefer]\n\n=== EXAMPLE ===\nTASK: Create an integrated pest management plan for my greenhouse tomatoes.\nINPUT: 500 sq ft greenhouse, currently seeing whitefly and early blight, Zone 8a, organic certification required.\nOUTPUT FORMAT: Week-by-week action table with cost per action.\nCONSTRAINTS: Max $150/season budget, no synthetic chemicals, must maintain organic certification.\nCONTEXT: Year-round production, 400 plants, drip irrigation, vented greenhouse.\nAUDIENCE: Intermediate farmer with 3 years experience.\nMEMORY: Successfully controlled aphids last year with ladybugs. Never dealt with whitefly before.\nSUCCESS CRITERIA: Whitefly population under control within 3 weeks, blight prevented for remaining season.\nEXAMPLES: Like the weekly table in module 4 but adapted for IPM instead of fertilization.",
        },
        {
          type: "note",
          tone: "info",
          text: "You Don't Always Need All 9 Dimensions — For simple questions, 3-4 dimensions suffice. The full 9-dimension framework shines for complex decisions like annual planning, new crop selection, or pest outbreak response. Start with Task + Context + Output Format, and add dimensions as complexity increases.",
        },
        {
          type: "paragraph",
          text: "Example: Instead of 'What fertilizer should I use?', try: 'I am a smallholder farmer in [location] growing maize on clay soil with pH 5.8. My last soil test showed low nitrogen and adequate phosphorus. Budget is limited. Recommend a fertilization plan for the upcoming rainy season, formatted as a weekly schedule with quantities per hectare.'",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "dair-ai/Prompt-Engineering-Guide (GitHub)",
            url: "https://github.com/dair-ai/prompt-engineering-guide",
            note: "Comprehensive lessons on zero-shot, few-shot and structured prompting the framework builds on.",
          },
          {
            label: "OpenAI Help - Best practices for prompt engineering",
            url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-openai-api",
            note: "Concrete prompt recipes: role, goal, context, constraints - dimensions you will formalize.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Intent Framework",
          passPercent: 60,
          questions: [
            {
              question: "How many dimensions does the Intent Framework cover?",
              options: [
                "12 dimensions",
                "9 dimensions",
                "5 dimensions",
                "3 dimensions",
              ],
              answerIndex: 1,
            },
            {
              question: "Which dimension tells the AI what 'good' looks like for your farming problem?",
              options: [
                "Memory",
                "Output format",
                "Success criteria",
                "Task",
              ],
              answerIndex: 2,
            },
            {
              question: "What makes the maize fertilization prompt effective?",
              options: [
                "It is written in all caps",
                "It asks multiple unrelated questions",
                "It mentions the AI tool name",
                "It includes location, soil data, budget, and desired output format",
              ],
              answerIndex: 3,
            },
            {
              question: "Why does the Audience dimension matter in agricultural prompts?",
              options: [
                "It adjusts terminology and detail level to match your experience",
                "It changes which AI model is used",
                "It has no effect on AI output",
                "It only matters for academic research",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Crop Recommendation Prompts",
      objectives: [
        "Remember — list the data a crop recommendation prompt needs.",
        "Understand — explain why location, season, and market context change recommendations.",
        "Apply — compose a recommendation prompt with full field context.",
        "Evaluate — judge a model’s crop suggestion against local agronomy.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Crop recommendation is one of the most powerful AI use cases in agriculture. The key is providing environmental parameters: soil NPK levels, pH, temperature range, rainfall, altitude, and sunlight hours. AI models like those in the AgroAI system use these features to recommend optimal crops.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vXE4g1FqTMU",
          caption: "Top five AI tools you can use today for farming.",
          summary: "A roundup of five AI tools for farming. It shows what each tool does and how farmers can use it.",
        },
        {
          type: "paragraph",
          text: "A strong crop recommendation prompt includes: soil composition (N, P, K values), temperature range (min/max), humidity percentage, rainfall in mm, pH level, and sunlight hours. The more precise your data, the better the recommendation.",
        },
        {
          type: "paragraph",
          text: "Always ask for reasoning alongside the recommendation. A good AI response will explain WHY a crop suits your conditions — nutrient match, climate tolerance, market potential, and water requirements. This helps you evaluate the suggestion critically.",
        },
        {
          type: "paragraph",
          text: "The most common error in crop recommendation prompts is omitting economic context. AI might recommend saffron (highest value per gram) without noting it takes 3 years to produce. Always include your timeframe: 'I need income within 90 days' or 'I can invest for a 2-year return.'",
        },
        {
          type: "paragraph",
          text: "Advanced technique: ask for a crop portfolio, not just a single crop. A diversified selection of 5-7 crops reduces risk, extends harvest windows, and improves soil health through rotation. The prompt should ask for complementary crops that share similar input needs but different harvest timing.",
        },
        {
          type: "code",
          text: "=== BASIC CROP RECOMMENDATION ===\nWhat are the best crops for my land?\n\n=== INTERMEDIATE ===\nI am in Zone 7a (Virginia, USA), clay loam soil, pH 6.8,\n800mm annual rainfall, 240 frost-free days. Recommend 5\nvegetable crops for market farming.\n\n=== ADVANCED (Portfolio Approach) ===\nRole: Agronomist specializing in small-scale market farming.\nTask: Recommend a 6-crop portfolio for my first growing season.\nData:\n  Location: Zone 7a, central Virginia\n  Soil: Clay loam, pH 6.8, N: 45 ppm, P: 32 ppm, K: 180 ppm\n  Water: 800mm rainfall + drip irrigation available\n  Space: 0.5 acres cultivated, 20x100 ft high tunnel available\n  Timeline: Need first harvest within 8 weeks of planting\n  Market: Farmers market + 25 CSA members\n  Budget: $2,000 for seeds and amendments\nOutput format: Table with Crop, Variety, Days to harvest,\n  Expected yield, Revenue estimate, Planting window.\nConstraints:\n  - At least 2 crops under 45 days to harvest (cash flow)\n  - No crop requiring >$500 in infrastructure\n  - All must be sellable at farmers market\n  - Include succession planting schedule\nReasoning: For each crop, explain the soil/climate fit\n  and why it complements the other crops in the portfolio.",
        },
        {
          type: "note",
          tone: "info",
          text: "The Portfolio Approach — Experienced market farmers grow 5-10 crops, not 1. A portfolio extends your market season, reduces catastrophic loss risk, and improves soil health. Always ask AI for a complementary set rather than a single 'best crop.'",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Utah State Vegetable Guide - Varietal Selection",
            url: "https://extension.usu.edu/vegetableguide/production/varietal-selection",
            note: "The agronomic facts (day length, maturity, climate) a good recommendation prompt must ask about.",
          },
          {
            label: "USDA - Plant Hardiness Zone Map",
            url: "https://planthardiness.ars.usda.gov/home",
            note: "Zone data your prompts should request so the model recommends crops that survive local winters.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Crop Recommendation Prompts",
          passPercent: 60,
          questions: [
            {
              question: "What soil data is essential for AI crop recommendations?",
              options: [
                "The farm owner's name",
                "NPK levels, pH, temperature, rainfall, and sunlight",
                "Just the soil color",
                "Only the soil depth",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should you ask for reasoning alongside recommendations?",
              options: [
                "AI reasoning is always wrong",
                "It does not matter",
                "To evaluate the suggestion critically",
                "To make the response longer",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is economic context important in crop recommendation prompts?",
              options: [
                "Economic data is irrelevant to crop selection",
                "AI automatically includes economic analysis",
                "Only large farms need economic context",
                "It prevents AI from recommending crops with impractical timelines or costs",
              ],
              answerIndex: 3,
            },
            {
              question: "What does NPK stand for in soil science?",
              options: [
                "New Plant Kit",
                "Nutrient Processing Key",
                "Nitrogen, Phosphorus, Potassium",
                "Natural Product Knowledge",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Plant Disease Diagnosis Prompts",
      objectives: [
        "Remember — state what a good diagnosis prompt must describe.",
        "Understand — explain why symptom details and photos matter for accuracy.",
        "Apply — write a structured prompt for image-based disease diagnosis.",
        "Analyze — critique a diagnosis prompt that omits key symptoms.",
      ],
      content: [
        {
          type: "paragraph",
          text: "AI-powered plant disease detection uses image analysis and symptom description to identify problems. When using text-based AI, your prompt must describe symptoms precisely: leaf discoloration pattern, affected plant parts, progression timeline, and environmental conditions.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xo9Y4ugBKMQ",
          caption: "Top plant disease diagnosis apps — how image recognition helps diagnose plant disease.",
          summary: "A look at plant disease diagnosis apps and how image recognition helps identify plant disease. It shows how farmers can take a photo and get a diagnosis.",
        },
        {
          type: "paragraph",
          text: "Structure a disease diagnosis prompt with: Crop species and variety, affected part (leaf/stem/root/fruit), symptom description (spots, wilting, discoloration, growth abnormality), when symptoms appeared, recent weather conditions, and any treatments already applied.",
        },
        {
          type: "paragraph",
          text: "For image-based AI tools, include high-quality photos showing both affected and healthy tissue, close-up and full-plant views, and photos taken in natural light. The prompt should ask for: diagnosis confidence level, distinguishing similar diseases, and organic and chemical treatment options.",
        },
        {
          type: "paragraph",
          text: "The Differential Diagnosis Approach: Ask AI to list the 3 most likely causes with probability estimates and distinguishing features. This is far more useful than a single diagnosis. Many diseases look similar — Late Blight and Early Blight on tomatoes, for instance — and a differential diagnosis helps you confirm before treating.",
        },
        {
          type: "paragraph",
          text: "Always include what you've already tried. If you applied copper spray and it didn't help, that narrows the possibilities significantly. Past treatment failures are diagnostic information, not irrelevant details.",
        },
        {
          type: "code",
          text: "=== TEXT-BASED DIAGNOSIS ===\nRole: Plant pathologist with expertise in tropical vegetables.\nTask: Diagnose the problem with my tomatoes and recommend treatment.\nData:\n  Crop: Roma tomatoes, 8 weeks old, 150 plants\n  Symptoms: Brown spots with concentric rings on lower leaves,\n    progressing upward. Some stems show dark lesions.\n  Timeline: Started 10 days ago on oldest leaves, now on\n    60% of plants. Spots were dry at first, now some\n    lesions look wet/mushy.\n  Conditions: Rains every other day, temperature 25-30C,\n    humidity 85-90%, plants spaced 45cm apart.\n  Previous treatment: Baking soda spray (1 tbsp/L) applied\n    twice, no improvement.\n  Soil: pH 6.5, well-drained, drip irrigation.\nOutput format: Differential diagnosis (top 3 possibilities)\n  with probability estimates, distinguishing features,\n  and treatment plan with organic and chemical options.\n\n=== IMAGE-BASED DIAGNOSIS ===\nTask: Identify the disease on my tomato leaves.\nPhotos provided: (1) Close-up of affected leaf with ruler\n  for scale, (2) Full plant showing disease progression,\n  (3) Healthy leaf for comparison, (4) Stem close-up.\nContext: Zone 7a, rainy season, 80% humidity.\nOutput: Top 3 diagnoses with confidence levels,\n  visual distinguishing features I should look for,\n  and step-by-step treatment (organic first, chemical\n  as backup).",
        },
        {
          type: "note",
          tone: "warn",
          text: "AI Diagnosis Is Not a Substitute for Expert Confirmation — AI disease diagnosis can be 85-95% accurate for common diseases but struggles with rare conditions, mixed infections, and nutrient deficiencies that mimic disease. Use AI as a first-pass screening tool, then confirm with a local extension agent or lab test before applying expensive treatments to large areas.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Cornell Vegetables - General Tips on Identifying Plant Diseases",
            url: "https://www.vegetables.cornell.edu/pest-management/disease-factsheets/general-tips-on-identifying-plant-diseases/",
            note: "Symptom patterns (spots, wilts, rots) to instruct the model to collect before judging.",
          },
          {
            label: "APS - The Disease Triangle",
            url: "https://www.apsnet.org/edcenter/learningPP/Pages/DiseaseTriangle.aspx",
            note: "Host, pathogen, environment - the diagnostic dimensions a strong disease prompt must cover.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Disease Diagnosis Prompts",
          passPercent: 60,
          questions: [
            {
              question: "What information is critical for text-based disease diagnosis?",
              options: [
                "Your annual income",
                "Crop species, affected parts, symptoms, and conditions",
                "Only the crop name",
                "The size of the farm",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the Differential Diagnosis Approach?",
              options: [
                "Ignoring symptoms and applying preventive chemicals",
                "Only consulting a single AI tool",
                "Asking AI to list the 3 most likely causes with probability estimates",
                "Treating the most common disease first",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is past treatment failure diagnostic information?",
              options: [
                "It is irrelevant to diagnosis",
                "It proves the AI cannot help",
                "It means you should double the treatment dose",
                "It narrows down what the problem is NOT, reducing possible causes",
              ],
              answerIndex: 3,
            },
            {
              question: "For image-based AI, what photos should you provide?",
              options: [
                "Both affected and healthy tissue, close-up and full-plant views",
                "Only one blurry photo",
                "Photos taken at night",
                "Only photos of healthy plants",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Soil Analysis & Fertilization Prompts",
      objectives: [
        "Remember — list the soil test values a fertilization prompt requires.",
        "Understand — explain how pH, organic matter, and target crop change fertilizer advice.",
        "Apply — build a prompt that turns a soil report into a draft plan.",
        "Evaluate — verify a model’s fertilizer rate before applying it.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Soil analysis prompts should include raw test data and ask for specific interpretations. Instead of 'Is my soil good?', provide your lab results and ask: 'Interpret these soil test results for maize production. Identify deficiencies, excesses, and recommend amendments with exact application rates.'",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=__SLfLwDIW4",
          caption: "Understanding your soil report — fertilizer recommendations.",
          summary: "A video on understanding a soil report and its fertilizer recommendations. It explains what the report numbers mean and how they guide fertilizer choices.",
        },
        {
          type: "paragraph",
          text: "The feature engineering approach from machine learning applies to prompts too. Include derived parameters: NPK ratios, organic matter percentage, cation exchange capacity (CEC), and micronutrient levels. AI can calculate optimal amendment blends when given complete data.",
        },
        {
          type: "paragraph",
          text: "Always specify your cropping system, rotation plans, and sustainability goals. A prompt that asks for both productivity and soil health will generate balanced recommendations. Ask for short-term fixes AND long-term soil building strategies.",
        },
        {
          type: "paragraph",
          text: "Important: Include your existing amendment history. If you applied 2 tons/acre of lime 3 months ago, the AI needs to know. Soil pH doesn't change overnight, and recommendations must account for what's already in the system.",
        },
        {
          type: "paragraph",
          text: "For multi-year planning, structure your prompt as a conversation opener: 'I want to improve my soil over 3 years. Here is my current test. Give me Year 1 recommendations and outline what tests I should repeat and when to track progress.' This creates an ongoing dialogue rather than a one-shot answer.",
        },
        {
          type: "code",
          text: "=== BASIC INTERPRETATION ===\nHere are my soil test results:\n  pH: 5.8 | Organic Matter: 1.2% | CEC: 8.2 meq/100g\n  N: 28 ppm | P: 12 ppm | K: 95 ppm\n  Ca: 800 ppm | Mg: 120 ppm | S: 8 ppm\n  Zn: 0.8 ppm | Mn: 3.2 ppm | Fe: 45 ppm\n\nCrop: Sweet corn, then cover crop (crimson clover)\nLocation: Zone 6b, silt loam soil\nGoal: Improve organic matter and fix pH over 2 years.\n\nInterpret each value against optimal ranges for corn.\nRecommend specific amendments with rates per acre and\n  application timing. Include cost estimates.\n\n=== MULTI-YEAR SOIL BUILDING PLAN ===\nTask: Create a 3-year soil improvement plan.\nCurrent state: pH 5.5, OM 1.5%, low P, adequate K.\nRotation: Year 1 corn → Year 2 soybeans → Year 3 wheat+clover.\nConstraints: $800/acre annual amendment budget, organic approach.\nOutput: Year-by-year amendment schedule with expected\n  soil test targets at each annual test.\nInclude: Lime application timing (months needed for pH shift),\n  cover crop species for each rotation phase,\n  compost application rates for OM building (rule: 1 inch\n  applied OM raises ~0.1% OM per application).",
        },
        {
          type: "note",
          tone: "info",
          text: "Organic Matter Building Takes Time — A realistic target is 0.1-0.3% organic matter increase per year with consistent cover cropping and compost. At 1 inch of compost per application (roughly 2.5 tons/acre), you can expect about 0.1% OM increase. Plan AI prompts to reflect this multi-year reality.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "OSU Extension EC 1478 - Soil Test Interpretation Guide",
            url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
            note: "Give the model real interpretation logic: pH, CEC and nutrient ranges for soil prompts.",
          },
          {
            label: "Missouri Extension G9077 - How to Get a Good Soil Sample",
            url: "https://extension.missouri.edu/publications/g9077",
            note: "Sampling context (depth, timing, field zones) your soil prompts should request for valid answers.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Soil Analysis Prompts",
          passPercent: 60,
          questions: [
            {
              question: "What makes a soil analysis prompt effective?",
              options: [
                "Providing raw lab data and asking for specific interpretations",
                "Asking 'is my soil good?'",
                "Not sharing any data",
                "Using the most complex terms possible",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should you include amendment history in soil prompts?",
              options: [
                "Only organic amendments need to be mentioned",
                "Because soil changes slowly and AI must account for existing amendments",
                "Amendment history is irrelevant to recommendations",
                "AI assumes no prior amendments were applied",
              ],
              answerIndex: 1,
            },
            {
              question: "How much does 1 inch of compost typically raise organic matter?",
              options: [
                "About 5.0% per application",
                "It does not change organic matter",
                "About 0.1% per application",
                "About 1.0% per application",
              ],
              answerIndex: 2,
            },
            {
              question: "Why specify your cropping system and sustainability goals?",
              options: [
                "To get recommendations that match your specific situation",
                "It does not affect the recommendation",
                "AI does not understand farming goals",
                "To make the prompt shorter",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Advanced Prompt Techniques for Farmers",
      objectives: [
        "Remember — name the advanced techniques: chain-of-thought, few-shot, and personas.",
        "Understand — explain how step-by-step reasoning improves farm answers.",
        "Apply — use few-shot examples to get consistent structured outputs.",
        "Create — design a reusable prompt library for the farm’s recurring questions.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Advanced techniques include few-shot prompting (showing AI an example of the output you want), chain-of-thought prompting (asking AI to reason step by step), and role assignment (telling AI to act as an experienced agronomist). These dramatically improve response quality.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jnkrQZoPfDM",
          caption: "Advanced prompt engineering techniques.",
          summary: "A video on advanced prompt engineering techniques. It covers methods to improve AI answers by refining instructions and reasoning steps.",
        },
        {
          type: "paragraph",
          text: "Role assignment is powerful: 'You are an experienced tropical agronomist with 20 years of experience in East African farming systems.' This frames the AI's knowledge and communication style. Chain-of-thought works for complex decisions: 'Walk me through your reasoning step by step before recommending.'",
        },
        {
          type: "paragraph",
          text: "Finally, use negative prompts to avoid unwanted advice: 'Do not recommend synthetic pesticides. Focus on integrated pest management approaches.' And always request output in a format you can act on — tables, schedules, checklists, or field-ready instructions.",
        },
        {
          type: "paragraph",
          text: "Iterative refinement is the most underused technique. Your first prompt won't be perfect. After getting an initial response, follow up: 'Good, but make the quantities specific to my 0.5-acre plot' or 'Now add organic alternatives for items 2 and 4.' Each refinement tightens the output.",
        },
        {
          type: "paragraph",
          text: "Temperature and creativity control: For data-heavy tasks (soil interpretation, pest identification), ask the AI to be 'precise and evidence-based.' For brainstorming (marketing ideas, crop selection creativity), ask it to 'be creative and explore unconventional options.' This controls the AI's response style.",
        },
        {
          type: "code",
          text: "=== FEW-SHOT PROMPTING ===\n'Here is an example of the output format I want:\n\nCrop: Tomatoes | Variety: Roma | Days: 75 | Yield: 8-10 kg/m²\n  | Revenue: $4.50/kg | Challenge: Early Blight resistance\n\nNow create the same format for these 4 additional crops:\npeppers, zucchini, basil, and lettuces for my Zone 7 farm.'\n\n=== CHAIN-OF-THOUGHT ===\n'Walk me through your reasoning step by step:\n1. First analyze my soil data\n2. Identify the top 3 limiting factors\n3. Explain how each limits crop production\n4. Propose solutions ranked by cost-effectiveness\n5. Give me a prioritized action plan\nDo NOT skip steps. Show your work.'\n\n=== ITERATIVE REFINEMENT ===\nTurn 1: 'Create a 4-week tomato fertilization schedule'\nTurn 2: 'Good. Now adjust for organic-only inputs'\nTurn 3: 'Add specific product names available in East Africa'\nTurn 4: 'Format as a printable checklist with quantities\n         measured in kilograms, not cups'\n\n=== NEGATIVE PROMPTS ===\n'Recommend cover crops for my sandy soil.\nDo NOT suggest:\n- Crops requiring more than 600mm rainfall\n- Species not available in seed form locally\n- Anything requiring inoculant I cannot source\nFocus on: drought-tolerant, nitrogen-fixing, low-cost.'",
        },
        {
          type: "note",
          tone: "info",
          text: "The Iteration Mindset — Treat AI conversations like consultations with an agronomist — you wouldn't expect a perfect plan in one sentence. Start broad, then refine. Each follow-up prompt should narrow the output. Most farmers see dramatically better results by turn 3-4 of a conversation.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "dair-ai - Prompts Advanced Usage guide (GitHub)",
            url: "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/guides/prompts-advanced-usage.md",
            note: "Chain-of-thought, self-consistency and agents - next-level techniques beyond single prompts.",
          },
          {
            label: "DAIR.AI Academy - Introduction to Prompt Engineering (course)",
            url: "https://academy.dair.ai/courses/introduction-prompt-engineering",
            note: "Structured practice turning the techniques into dependable farm-facing assistants.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Advanced Techniques",
          passPercent: 60,
          questions: [
            {
              question: "What is few-shot prompting?",
              options: [
                "Showing AI an example of the output you want",
                "Asking AI to guess the answer",
                "Using only one word in your prompt",
                "Avoiding all examples",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the most underused prompt technique among farmers?",
              options: [
                "Using the default prompt without editing",
                "Iterative refinement across multiple turns",
                "Using very long prompts",
                "Asking in a foreign language",
              ],
              answerIndex: 1,
            },
            {
              question: "When should you ask AI to 'be creative and explore unconventional options'?",
              options: [
                "Never — AI should always be precise",
                "Only for writing code",
                "For brainstorming tasks like marketing ideas or crop selection",
                "For data-heavy soil interpretation tasks",
              ],
              answerIndex: 2,
            },
            {
              question: "What does role assignment do?",
              options: [
                "Only works for coding tasks",
                "Frames the AI's knowledge and communication style",
                "Changes the AI model being used",
                "Has no effect on responses",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
