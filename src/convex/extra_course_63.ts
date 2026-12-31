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

export const extraCourse63: ExtraCourse = {
  title: "AI for Supply Chain & Post-Harvest",
  description: "Apply AI to reduce food waste, optimize supply chains, predict demand, and manage post-harvest quality—from farm gate to consumer table.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 40,
  instructor: "Dr. Michael Oduor",
  instructorTitle: "Supply Chain Analytics Expert",
  order: 63,
  modules: [
    {
      title: "The Agricultural Supply Chain",
      objectives: [
        "Remember — describe the stages of the agricultural supply chain.",
        "Understand — explain how perishability and seasonality complicate agri logistics.",
        "Apply — map a product’s chain and identify its risk points.",
        "Evaluate — judge where in the chain value and waste are created.",
      ],
      content: [
        { type: "paragraph", text: "The global agricultural supply chain is a $5.5 trillion system that transforms raw agricultural commodities into consumer-ready food products. Despite its scale, it loses 30-40% of all food produced—1.3 billion tons worth $1 trillion annually. AI targets every link in this chain to recover a fraction of these losses." },
        { type: "paragraph", text: "Supply Chain Architecture: Seven interconnected stages form the chain. (1) Farm gate: harvest, initial sorting, field cooling (precooling reduces produce temperature from 30°C field temperature to 4°C in 1-2 hours—critical for perishables). (2) Aggregation: collection points, cooperatives, wholesale markets where produce from multiple farms is consolidated. (3) Processing: washing, grading, packaging, and transformation (canning, freezing, juicing). (4) Cold storage: controlled atmosphere storage (2-5°C, 1-5% O₂, 1-5% CO₂) extends apple storage to 12 months. (5) Distribution: refrigerated trucking, container shipping (reefers maintain -1°C to 5°C for 30+ days). (6) Retail: display, inventory management, markdown optimization. (7) Consumer: home storage, meal preparation, disposal." },
        { type: "paragraph", text: "Food Loss Geography: Developing countries lose 40-50% of perishables before they reach consumers—primarily in production and post-harvest stages (lack of cold chain, poor handling, inadequate storage). Developed countries lose 20-30% at retail and consumer level (over-purchasing, cosmetic standards, confusion over date labels). The FAO estimates that if food waste were a country, it would be the third-largest emitter of greenhouse gases after the US and China." },
        { type: "paragraph", text: "Cold Chain Criticality: Temperature management is the single most impactful factor in perishable supply chains. Every 1°C above optimal reduces shelf life by 10-15% (Arrhenius equation for biological decay). Strawberries at 0°C last 10-14 days; at 10°C, only 3-5 days; at 20°C, less than 2 days. The 'cold chain break'—a temperature excursion during transport or handling—causes cumulative damage that AI can predict and quantify. A 2-hour break at 15°C during an otherwise 4°C journey reduces remaining shelf life by 20-30%." },
        { type: "paragraph", text: "Traceability Imperative: The FDA's Food Safety Modernization Act (FSMA) Rule 204 requires end-to-end traceability for high-risk foods (leafy greens, tomatoes, tropical fruits) by January 2026. EU Farm to Fork Strategy mandates digital traceability by 2030. Blockchain + AI provides the technology stack: immutable records of every transaction, location, temperature, and quality measurement—with AI anomaly detection that identifies potential contamination or fraud patterns across the entire chain." },
        { type: "paragraph", text: "Economic Impact of AI Solutions: McKinsey estimates that AI-driven supply chain optimization could recover $150-300 billion annually from food waste. Individual interventions: AI demand forecasting reduces overstock waste by 20-30% ($50B savings), cold chain monitoring prevents 15-20% of cold chain failures ($25B), dynamic pricing reduces retail waste by 30-40% ($40B), and traceability systems reduce recall costs by 40-70% ($10B). Combined impact: feeding 870 million hungry people while reducing food-related greenhouse gas emissions by 4.4 Gt CO₂e annually." },
        { type: "note", tone: "info", text: "The highest-impact AI intervention in the agricultural supply chain is demand forecasting. Accurate demand prediction prevents overproduction at the source—reducing waste before it enters the supply chain. A 10% improvement in forecast accuracy reduces inventory waste by 20-30%." },
        { type: "code", text: "AGRICULTURAL SUPPLY CHAIN LOSS MAP\n═══════════════════════════════════════════════════════\n\nStage              │ Loss %  │ Key Cause          │ AI Solution\n───────────────────┼─────────┼────────────────────┼─────────────\nFarm harvest       │ 5-10%   │ Mechanical damage  │ Robot harvest\nPost-harvest       │ 15-25%  │ No cold chain      │ IoT monitoring\nProcessing         │ 5-10%   │ Quality rejection  │ Vision grading\nCold storage       │ 3-8%    │ Temperature abuse  │ AI control\nTransport          │ 5-15%   │ Cold chain breaks  │ Real-time track\nRetail             │ 10-15%  │ Overstocking       │ Demand forecast\nConsumer           │ 15-25%  │ Over-purchasing    │ Smart packaging\n─────────────────────────────────────────────────────\nTotal (developing) │ 40-50%  │                    │\nTotal (developed)  │ 20-30%  │                    │\nGlobal average     │ 30-40%  │ = 1.3B tons/year   │\n\nCOLD CHAIN TEMPERATURE IMPACT\n──────────────────────────────\nProduce   │ Optimal │ Shelf Life │ Per °C Above\n──────────┼─────────┼────────────┼─────────────\nStrawberry│ 0°C     │ 10-14 days │ -12% shelf\nLeafy green│ 2°C    │ 7-10 days  │ -15% shelf\nTomato    │ 12°C    │ 7-14 days  │ -10% shelf\nBanana    │ 13°C    │ 14-21 days │ -8% shelf\nMango     │ 10°C    │ 14-21 days │ -11% shelf\n\nAI SUPPLY CHAIN INTERVENTION ROI\n─────────────────────────────────\nIntervention          │ Waste Reduction │ Annual Savings\n──────────────────────┼─────────────────┼────────────────\nDemand forecasting     │ 20-30%          │ $50 billion\nCold chain monitoring  │ 15-20%          │ $25 billion\nDynamic pricing       │ 30-40%          │ $40 billion\nTraceability/recall   │ 40-70% (recall) │ $10 billion\nTotal                 │                 │ $125 billion+" },
        { type: "video", caption: "From farm to fork — understanding the food supply chain.", url: "https://www.youtube.com/watch?v=fzpma5RbvCY", summary: "An explainer on the food supply chain from farm to fork. It covers each stage that moves food from the farm to the consumer." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Kearney AI Demand Forecasting in Supply Chain",
        url: "https://www.kearney.com/service/digital-analytics/article/the-role-of-artificial-intelligence-to-improve-demand-forecasting-in-supply-chain-management",
        note: "How AI transforms demand forecasting with diverse data.",
        },
        {
        label: "ResearchGate AI-Driven Forecasting for Food Security",
        url: "https://www.researchgate.net/publication/385136289",
        note: "Review of ML, DL and time-series for food security.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of food is lost between harvest and consumption globally?", options: ["10-15%", "20-25%", "30-40%—1.3 billion tons worth $1 trillion annually", "50-60%"], answerIndex: 2 },
          { question: "How does each 1°C above optimal temperature affect perishable shelf life?", options: ["No measurable effect", "Reduces shelf life by 1-5%", "Reduces shelf life by 10-15% following the Arrhenius equation for biological decay", "Reduces shelf life by 50%"], answerIndex: 2 },
          { question: "Which single AI intervention has the highest impact on reducing food waste in the supply chain?", options: ["Dynamic retail pricing", "Cold chain monitoring", "Blockchain traceability", "AI demand forecasting—preventing overproduction before food enters the chain"], answerIndex: 3 },
          { question: "What is the cold chain break effect?", options: ["A temperature excursion during transport that causes cumulative damage—reducing remaining shelf life by 20-30% even after temperature is restored", "A scheduled defrost cycle in cold storage", "A power outage lasting more than 1 hour", "A physical break in refrigeration equipment"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Post-Harvest Quality Monitoring with AI",
      objectives: [
        "Remember — list the quality indicators monitored after harvest.",
        "Understand — explain how AI vision and sensors grade produce objectively.",
        "Apply — design a quality-screening step for a packing line.",
        "Evaluate — judge when AI grading beats manual inspection.",
      ],
      content: [
        { type: "paragraph", text: "Post-harvest quality monitoring uses AI to assess produce condition non-destructively at commercial scale, enabling accurate sorting, grading, and spoilage prediction that minimizes waste while ensuring food safety." },
        { type: "paragraph", text: "Computer Vision Grading at Scale: Industrial sorting lines process 10-20 items per second using RGB cameras (5-20 megapixels, 60-120 fps) combined with ML classifiers. Apple grading systems detect bruises (2mm diameter minimum), skin defects (scab, russet, insect damage), size (±1mm accuracy), and color (hue angle matching to USDA standards). Tomato grading assesses ripeness stage (6-stage Breaker-to-Red scale), cracks, sunscald, and end rot. Classification accuracy: 95-99% for major defects, 85-92% for subtle defects. Throughput: 12-40 tons/hour for a single sorting line." },
        { type: "paragraph", text: "Hyperspectral Internal Quality Assessment: External appearance does not predict internal quality—apples with perfect skin may have internal browning, and misshapen mangoes may have superior sugar content. NIR hyperspectral imaging (900-1700nm, 100-200 spectral bands) penetrates 5-10mm into fruit tissue. Predicted properties: soluble solids content (Brix, R² 0.85-0.92), firmness (R² 0.80-0.88), internal browning (90-95% detection), watercore in apples (95%+ detection), dry matter in mangoes (R² 0.82-0.90). MIR spectroscopy (2500-25000nm) provides even richer information but requires contact measurement." },
        { type: "paragraph", text: "Dynamic Shelf Life Prediction: Instead of static 'best before' dates, AI models calculate remaining shelf life based on the produce's actual temperature history, ethylene exposure, humidity, and visual/chemical state at each point in the supply chain. Time-Temperature Indicator (TTI) integration: each pallet carries an inexpensive color-change sensor ($0.10-$0.50) that records cumulative thermal abuse. AI models ingest TTI data plus GPS location, storage conditions, and produce variety to predict remaining days of acceptable quality with ±1-2 day accuracy. This enables true FIFO (First In, First Out) management and reduces waste from premature disposal." },
        { type: "paragraph", text: "Ethylene Management Systems: Ethylene (C₂H₄) is the ripening hormone—at concentrations as low as 0.1 ppm it triggers ripening in climacteric fruits (banana, avocado, tomato, mango). AI-controlled storage systems continuously monitor ethylene levels using electrochemical sensors (0.01-100 ppm range) and manage it through: catalytic oxidation (ethylcellulose catalysts convert ethylene to CO₂ + H₂O), activated carbon scrubbing (adsorption, requires periodic replacement), potassium permanganate sachets (chemical absorption), and ventilation strategies. Predictive models time ethylene exposure for optimal ripening: bananas arrive at retail at exactly the right ripeness stage for 3-5 days of consumer shelf life." },
        { type: "paragraph", text: "Automated Sorting and Packing: Robotic arms with vision-guided suction grippers pick and sort produce at 120+ items per minute, placing each item in its optimal bin based on quality grade. Packing algorithms arrange produce in containers to maximize fill efficiency (85-95%) while minimizing damage from stacking pressure. Multi-spectral color sorters separate produce by ripeness for staggered market release—sending firm fruit to distant markets (7-14 day transit) and ripe fruit to local markets (1-3 day transit). This extends the effective marketing window by 50-100%." },
        { type: "note", tone: "warn", text: "Hyperspectral quality assessment models must be trained on produce from the same variety, growing region, and harvest season. Models trained on Washington State apples may predict Brix with R² 0.90 on Washington fruit but drop to R² 0.65 on New Zealand fruit due to different growing conditions. Always retrain or fine-tune with 50-100 local samples." },
        { type: "code", text: "POST-HARVEST AI QUALITY ASSESSMENT METHODS\n═══════════════════════════════════════════════════════\n\nMethod           │ Properties     │ Accuracy │ Speed    │ Cost\n─────────────────┼────────────────┼──────────┼──────────┼─────────\nRGB Vision       │ Size, color,   │ 95-99%   │ 20/sec   │ $5K-20K\n                 │ external defects│         │          │\nNIR hyperspectral│ Brix, firmness,│ 88-95%   │ 5-10/sec │ $30-80K\n                 │ internal browning│        │          │\nMIR spectroscopy │ All chemical   │ 90-97%   │ 1-2/sec  │ $15-30K\n                 │ properties     │          │ (contact)│\nX-ray imaging    │ Internal voids,│ 92-98%   │ 5-10/sec │ $50-150K\n                 │ insect damage  │          │          │\nElectronic nose  │ Volatile       │ 80-90%   │ 3-5/sec  │ $5K-15K\n                 │ compounds      │          │          │\n═══════════════════════════════════════════════════════\n\nSHELF LIFE PREDICTION MODEL INPUTS\n───────────────────────────────────\nInput Feature         │ Source          │ Impact\n──────────────────────┼────────────────┼─────────────\nTemperature history   │ IoT sensors     │ High (60%)\nProduce variety       │ Database        │ Medium (15%)\nHarvest maturity      │ Vision system   │ Medium (10%)\nEthylene exposure     │ Gas sensors     │ Medium (8%)\nHumidity              │ IoT sensors     │ Low (5%)\nPhysical damage score │ Vision system   │ Low (2%)\n\nETHYLENE MANAGEMENT STRATEGIES\n───────────────────────────────\nMethod               │ Removal Rate │ Cost      │ Best For\n─────────────────────┼──────────────┼───────────┼─────────────\nCatalytic oxidation  │ 95-99%       │ $5K-15K   │ Large storage\nActivated carbon     │ 80-90%       │ $2-5/kg   │ Medium rooms\nKMnO₄ sachets        │ 60-80%       │ $0.10-0.50│ Small lots\nVentilation          │ 30-50%       │ Minimal   │ Low ethylene\n1-MCP (SmartFresh)   │ 99%+ inhibit │ $0.02/kg  │ Pre-storage" },
        { type: "video", caption: "Raspberry quality assurance with AI after harvest — how AI checks the quality of soft fruit.", url: "https://www.youtube.com/watch?v=clV8kiHiv2w", summary: "A video on AI quality assurance for raspberries after harvest. It shows how AI checks the quality of soft fruit." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Liu 2025 AI+IoT+Blockchain Food Traceability (106 cit.)",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S0924224425000615",
        note: "Integration enhancing food traceability reliability.",
        },
        {
        label: "Yin 2025 AI-Powered Food Safety (55 cit.)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12154576/",
        note: "AI with detection, IoT and blockchain for food authenticity.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What can hyperspectral imaging detect that RGB cameras cannot?", options: ["Size and shape of produce", "Internal quality attributes like browning, sugar content (Brix), and firmness without cutting the fruit", "Number of items per bin", "Packaging integrity"], answerIndex: 1 },
          { question: "How accurate is AI-based dynamic shelf life prediction when incorporating temperature history and ethylene data?", options: ["±1 hour", "±1 week", "±1-2 days compared to static best-before dates", "±1 month"], answerIndex: 2 },
          { question: "Why must hyperspectral quality models be retrained when moving to a new growing region?", options: ["New regions use different produce varieties", "Wavelength ranges differ by region", "Hyperspectral cameras need recalibration", "Different growing conditions change spectral signatures—models trained on Washington apples may achieve R² 0.90 locally but drop to R² 0.65 on New Zealand fruit"], answerIndex: 3 },
          { question: "How does ethylene management at the storage facility impact retail quality?", options: ["AI-controlled ethylene timing ensures bananas and other climacteric fruits arrive at retail at the exact ripeness stage for 3-5 days of consumer shelf life", "Ethylene management eliminates the need for cold storage", "Ethylene only affects flowers, not food", "Ethylene has no effect on stored produce"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Demand Forecasting & Inventory Management",
      objectives: [
        "Remember — define demand forecasting and its inputs.",
        "Understand — explain why accurate forecasts cut waste and stock-outs.",
        "Apply — build a simple forecast for a perishable product.",
        "Evaluate — judge forecast error and its cost to the business.",
      ],
      content: [
        { type: "paragraph", text: "Accurate demand forecasting is the highest-impact AI application in the food supply chain because preventing overproduction eliminates waste before it enters the chain. A 10% improvement in forecast accuracy reduces inventory waste by 20-30% and improves service levels by 5-10%." },
        { type: "paragraph", text: "Demand Signal Hierarchy: (1) Historical sales data (strongest signal—retail patterns repeat weekly, annually, and across product lifecycles). (2) Weather forecasts (temperature drives 30-50% of fresh produce demand variation—ice cream sales double during heat waves, soup sales triple during cold snaps). (3) Calendar effects (holidays create 2-10× demand spikes—Thanksgiving turkey, Christmas strawberries, Super Bowl produce). (4) Promotions and pricing (promotional lifts vary from 1.5× to 5× depending on product, promotion type, and timing). (5) External events (pandemics, economic shifts, social media trends). AI models automatically learn which signals matter most for each product-location combination." },
        { type: "paragraph", text: "Model Selection Guide: ARIMA/SARIMA (classical statistical, handles seasonality with 1-3 year history, interpretable, limited to univariate). Prophet (Meta/Facebook, handles holidays and multiple seasonalities, robust to missing data, good baseline). XGBoost/LightGBM (gradient boosting, excellent with rich features, handles nonlinear interactions, state-of-the-art for tabular data). LSTM/GRU (deep learning, captures long-range temporal dependencies, requires 2+ years of daily data). Temporal Fusion Transformer (TFT, the current state-of-the-art, handles 100+ covariates, provides attention-based interpretability, quantile predictions for uncertainty). For most agricultural supply chains, TFT or LightGBM with weather + calendar features achieves the best accuracy." },
        { type: "paragraph", text: "Fresh Produce Forecasting Challenges: Short shelf life (3-14 days for most perishables) means forecast errors have immediate, irreversible consequences. Unlike durable goods where excess inventory can be sold next month, excess strawberries must be discounted or discarded within days. Seasonal availability creates 'cold start' problems—new produce items have no sales history. Weather sensitivity creates non-stationary demand patterns. Local events (farmers markets, food festivals) create un predictable spikes. Solution: hierarchical forecasting (aggregate category → specific product → store level) with reconciliation ensures consistency across levels." },
        { type: "paragraph", text: "Inventory Optimization for Perishables: Classical (Q,R) inventory models fail for perishables because they assume infinite shelf life. Perishable inventory models (newsvendor, (s,S) with expiration) incorporate shelf life constraints. AI dynamically adjusts safety stock levels based on: demand forecast uncertainty (prediction interval width), remaining shelf life of current inventory, supplier lead time variability, and promotion schedule. Dynamic safety stock for strawberries might be 2 days of average sales normally, increasing to 4 days before a holiday weekend, and decreasing to 0.5 days in the last third of shelf life." },
        { type: "paragraph", text: "Automated Replenishment Systems: AI generates purchase orders automatically based on: forecasted demand × forecast confidence interval, current inventory position (on-shelf + in-backroom + in-transit), supplier minimum order quantities and lead times, storage capacity constraints, and promotional commitments. Automation reduces manual ordering errors by 60-80% and out-of-stock events by 30-50%. The system also recommends substitutions when preferred products are unavailable." },
        { type: "note", tone: "info", text: "For perishable goods, forecast accuracy should be measured by WAPE (Weighted Absolute Percentage Error) rather than MAPE, because MAPE is distorted by low-volume items with small denominators. A WAPE of 15-20% is good for fresh produce; 25-30% is acceptable for highly seasonal items." },
        { type: "code", text: "DEMAND FORECASTING MODEL COMPARISON\n═══════════════════════════════════════════════════════\n\nModel          │ Min Data │ Accuracy │ Interpretable │ Best For\n───────────────┼──────────┼──────────┼───────────────┼──────────\nNaive/Seasonal │ 1 year   │ 25-35%   │ Yes           │ Stable items\nARIMA/SARIMA   │ 2 years  │ 18-25%   │ Yes           │ Univariate\nProphet        │ 1 year   │ 15-22%   │ Yes           │ Holiday effects\nLightGBM       │ 1 year   │ 12-18%   │ Yes (SHAP)    │ Rich features\nLSTM/GRU       │ 2 years  │ 12-20%   │ No            │ Long sequences\nTFT            │ 2 years  │ 10-16%   │ Yes (attn.)   │ Many covariates\n═══════════════════════════════════════════════════════\n  (WAPE values for fresh produce at store level)\n\nDEMAND SIGNAL IMPACT BY CATEGORY\n─────────────────────────────────\nSignal          │ Produce │ Dairy  │ Meat   │ Bread\n────────────────┼─────────┼────────┼────────┼───────\nHistorical base │ 40%     │ 60%    │ 50%    │ 55%\nWeather         │ 30%     │ 10%    │ 5%     │ 10%\nCalendar/holiday│ 10%     │ 15%    │ 25%    │ 15%\nPromotions      │ 10%     │ 10%    │ 10%    │ 10%\nExternal events │ 10%     │ 5%     │ 10%    │ 10%\n\nPERISHABLE INVENTORY RULES\n────────────────────────────\nShelf Life │ Safety Stock │ Reorder Point │ Markdown Start\n───────────┼──────────────┼────────────────┼───────────────\n3 days     │ 0.5 day avg  │ When stock < 1d│ 1 day before\n7 days     │ 1.5 day avg  │ When stock < 2d│ 2 days before\n14 days    │ 3 day avg    │ When stock < 3d│ 3 days before\n30+ days   │ 5 day avg    │ When stock < 5d│ 5 days before\n\nAUTOMATED REPLENISHMENT BENEFITS\n─────────────────────────────────\nMetric                  │ Before  │ After AI │ Improvement\n────────────────────────┼─────────┼──────────┼─────────────\nOut-of-stock rate       │ 8-12%   │ 3-6%     │ 50-60%\nFood waste (expired)    │ 10-15%  │ 5-8%     │ 40-50%\nManual ordering time    │ 4 hrs/day│ 30 min   │ 85-90%\nForecast accuracy (WAPE)│ 25-30%  │ 14-18%  │ 35-45%" },
        { type: "video", caption: "Introduction to demand forecasting — supply chain management explained.", url: "https://www.youtube.com/watch?v=LxYy_1I5eHk", summary: "An introduction to demand forecasting in supply chain management. It explains how forecasts help plan stock and reduce waste." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Concurrency AI Demand Planning Case Study",
        url: "https://concurrency.com/case-study/ai-demand-planning-helped-agriculture-supply-chain-company-forecast-commodity-availability-reduce-carrying-costs-improve-supply-chain-efficiency/",
        note: "LSTM deep neural networks for inventory optimization.",
        },
        {
        label: "Ahamed AI-Driven Food Supply Chain ML",
        url: "https://www.semanticscholar.org/paper/AI-Driven-Food-Supply-Chain-Management-with-Machine-Ahamed-P.Kanimozhi/a3aa5818be07592e58821b6a02443ba83a07a59f",
        note: "RF, SVM, KNN and XGBoost for demand and inventory.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which forecasting model is currently state-of-the-art for fresh produce demand prediction with many covariates?", options: ["Prophet", "Temporal Fusion Transformer (TFT)—handles 100+ covariates with attention-based interpretability", "Naive seasonal model", "Linear Regression"], answerIndex: 1 },
          { question: "How much can automated AI replenishment reduce out-of-stock events for fresh produce?", options: ["70-90%", "30-50%", "10-20%", "5-10%"], answerIndex: 1 },
          { question: "Why does weather account for 30-50% of fresh produce demand variation?", options: ["This is an overestimate", "Weather affects supply more than demand", "Temperature directly drives consumer choices—ice cream sales double during heat waves, soup sales triple during cold snaps", "Weather affects only outdoor farmers markets"], answerIndex: 2 },
          { question: "What should perishable inventory markdown timing be based on?", options: ["Supplier recommendations only", "Gut feeling of store managers", "Fixed expiration dates regardless of conditions", "Dynamic shelf life prediction incorporating temperature history—markdown starts 1-5 days before predicted quality loss depending on product shelf life"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Logistics Optimization with AI",
      objectives: [
        "Remember — describe the logistics decisions in an agri supply chain.",
        "Understand — explain how routing and scheduling models cut cost and spoilage.",
        "Apply — plan routes and loads for a distribution problem.",
        "Analyze — interpret an optimisation result and check its constraints.",
      ],
      content: [
        { type: "paragraph", text: "Transportation logistics account for 15-25% of food costs and directly impact freshness—every additional day in transit reduces remaining shelf life by 10-20%. AI optimizes route planning, load efficiency, cold chain management, and last-mile delivery for perishable goods." },
        { type: "paragraph", text: "Vehicle Routing for Perishables: The Vehicle Routing Problem with Time Windows (VRPTW) is NP-hard—AI meta-heuristics find near-optimal solutions. Constraints unique to perishables: temperature requirements (refrigerated vs. ambient zones), time windows (deliver before produce spoils), priority loading (most perishable loaded last, delivered first). Genetic algorithms and ant colony optimization solve instances with 100+ delivery points in minutes. Savings: 10-20% fuel reduction, 15-25% time savings, and 30-40% reduction in cold chain breaks compared to manual routing." },
        { type: "paragraph", text: "Cold Chain IoT Monitoring Architecture: Every pallet carries a temperature/humidity sensor ($5-$20, Bluetooth Low Energy transmitting to gateway every 15 minutes). Truck-mounted gateways aggregate pallet data and transmit via 4G/5G to cloud platforms. AI monitors continuously, comparing actual temperature profiles against product-specific requirements. Alerts trigger when: temperature deviates >2°C from target, rate of temperature change suggests door left open, or cumulative thermal abuse exceeds threshold for remaining shelf life. Real-time dashboards show cold chain status across entire distribution networks." },
        { type: "paragraph", text: "3D Load Optimization: Bin packing algorithms maximize truck utilization while respecting physical constraints. For refrigerated trucks: weight distribution (axle load limits), temperature zones (multi-temperature trucks with dividers), delivery order (LIFO—last loaded is first delivered), product fragility (heavier items below, delicate on top), and stack height limits (prevent crushing). AI packing algorithms achieve 85-95% volume utilization versus 65-75% for manual loading—effectively eliminating one truck in every four or five." },
        { type: "paragraph", text: "Last-Mile Delivery Optimization: The most expensive and time-sensitive segment—accounting for 40-50% of total logistics cost. AI solutions: dynamic delivery windows (2-hour slots optimized for driver route efficiency), consolidated drop-off points (community fridges, pickup lockers), demand prediction for delivery-day ordering patterns, and real-time traffic integration for delivery ETA updates. Emerging: autonomous delivery vehicles for rural routes, drone delivery for urgent high-value perishables, and sidewalk robots for dense urban areas." },
        { type: "paragraph", text: "Carbon Footprint Optimization: AI minimizes transportation emissions through: load consolidation (fewer half-empty trucks—current average utilization is only 65%), route optimization (shorter distances, less idling), vehicle type selection (electric for urban, biodiesel for long-haul, rail for cross-country), and empty return trip minimization (find backhaul cargo). Sustainable routing can reduce logistics carbon footprint by 15-30% while maintaining or improving delivery performance." },
        { type: "note", tone: "info", text: "The single most impactful logistics optimization is load consolidation. A refrigerated truck running at 65% capacity uses the same fuel as one at 95% capacity. Consolidating loads across three trucks into two saves 33% in fuel, emissions, and driver costs while delivering the same total volume." },
        { type: "code", text: "PERISHABLE LOGISTICS OPTIMIZATION\n═══════════════════════════════════════════════════════\n\nROUTING OPTIMIZATION\n────────────────────\nMetric              │ Manual │ AI-Optimized │ Savings\n────────────────────┼────────┼──────────────┼─────────\nFuel consumption     │ 100%   │ 80-90%       │ 10-20%\nDelivery time        │ 100%   │ 75-85%       │ 15-25%\nCold chain breaks    │ 100%   │ 60-70%       │ 30-40%\nOn-time delivery     │ 80%    │ 95%+         │ 15-20%\n\nLOAD OPTIMIZATION\n──────────────────\nTruck Type       │ Manual Load │ AI Load │ Extra Capacity\n─────────────────┼─────────────┼─────────┼───────────────\n20ft reefer      │ 65-70%      │ 85-92%  │ +20-25%\n40ft reefer      │ 70-75%      │ 88-95%  │ +15-20%\nMulti-temp truck │ 55-60%      │ 78-85%  │ +20-25%\n\nCOLD CHAIN MONITORING THRESHOLDS\n─────────────────────────────────\nAlert Level   │ Condition              │ Response\n──────────────┼────────────────────────┼─────────────\nInfo          │ ±1°C from target       │ Log only\nWarning       │ ±2°C for >15 min       │ Notify driver\nCritical      │ ±3°C for >5 min        │ Immediate fix\nEmergency     │ ±5°C or door open >10m │ Stop & inspect\n\nCOST BREAKDOWN (100-MILE REFRIGERATED DELIVERY)\n─────────────────────────────────────────────────\nComponent         │ Cost    │ AI Savings │ New Cost\n──────────────────┼─────────┼────────────┼──────────\nFuel              │ $120    │ 15%        │ $102\nDriver            │ $250    │ 10%        │ $225\nVehicle/depreciat.│ $180    │ 5%         │ $171\nCold chain energy │ $60     │ 20%        │ $48\nFood waste (spoil)│ $80     │ 50%        │ $40\nTotal             │ $690    │            │ $586\nNet savings per delivery: $104 (15%)" },
        { type: "video", caption: "What is a cold chain — temperature-controlled freight and logistics explained.", url: "https://www.youtube.com/watch?v=HQA3Tk09mWs", summary: "An explainer on the cold chain. It covers temperature-controlled freight and the logistics that keep perishable goods fresh." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "ReFED Three Ways AI Reduces Food Waste",
        url: "https://refed.org/articles/three-ways-ai-is-driving-reductions-in-food-loss-and-waste/",
        note: "Winnow AI tracking, shelf-life prediction, smarter ordering.",
        },
        {
        label: "Ever.AG Data Science for Food Waste",
        url: "https://ever.ag/blog/harnessing-the-power-of-data-science-to-combat-food-waste",
        note: "Data science platform for waste reduction.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of total food logistics cost does last-mile delivery typically account for?", options: ["5-10%", "15-25%", "40-50%", "70-80%"], answerIndex: 2 },
          { question: "How much can AI load optimization improve truck volume utilization compared to manual loading?", options: ["From 65-75% to 85-95%—effectively eliminating one in every four trucks", "From 90% to 100%", "No improvement possible", "From 50% to 60%"], answerIndex: 0 },
          { question: "Why is load consolidation the single most impactful logistics optimization for perishables?", options: ["Consolidated loads travel faster", "A truck at 65% capacity uses the same fuel as one at 95%—consolidating three trucks into two saves 33% in fuel, emissions, and driver costs", "Consolidation eliminates the need for cold chain monitoring", "Consolidation is required by law"], answerIndex: 1 },
          { question: "What cold chain alert requires immediate driver intervention?", options: ["Info level (±1°C from target)", "Warning level (±2°C for 15 minutes)", "Critical level (±3°C for >5 minutes or door open >10 minutes)", "Any temperature reading above 0°C"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Food Safety & Traceability Systems",
      objectives: [
        "Remember — state the purpose of traceability in food supply.",
        "Understand — explain how lot codes and data flows enable recalls.",
        "Apply — design a traceability system from farm to buyer.",
        "Evaluate — judge a recall scenario and the data needed to respond.",
      ],
      content: [
        { type: "paragraph", text: "AI-powered food safety systems protect consumers, reduce recall costs, and ensure regulatory compliance. The combination of blockchain for immutable records and AI for anomaly detection creates a supply chain where contamination is detected early, contained precisely, and traced instantly." },
        { type: "paragraph", text: "Contamination Risk Prediction: AI models analyze sensor data across the supply chain to predict contamination probability. Key risk factors: temperature abuse history (pathogen growth follows predictable models—e.g., Salmonella doubles every 20 minutes at 37°C), pH deviation (Listeria grows at pH 4.4+, most pathogenic bacteria at pH 6.0+), water activity (pathogens require aw >0.85), and cross-contamination indicators (co-storage with raw meat, shared equipment). Predictive models using these inputs achieve 85-92% accuracy in flagging high-risk lots before they reach consumers." },
        { type: "paragraph", text: "Blockchain Traceability Architecture: Each supply chain event creates an immutable record: farm GPS coordinates + harvest date + handler ID → processing facility + washing parameters + test results → transport temperature log + door-open events → retail receipt + shelf placement + sale date. Smart contracts automatically verify compliance (e.g., temperature never exceeded threshold, all safety tests passed). When a contamination event occurs, AI traces the affected product from consumer receipt back to the specific field, harvest date, and handler in minutes rather than days or weeks. The 2018 romaine lettuce E. coli outbreak took 3 months to trace—blockchain + AI reduces this to under 24 hours." },
        { type: "paragraph", text: "Dynamic Expiration Dating: Static 'best before' dates are conservative by design—they assume worst-case storage conditions. AI-driven dynamic dating uses actual conditions: a strawberry lot stored at 0°C throughout the supply chain may have 5+ days of remaining quality at retail, while one that experienced a 6-hour cold chain break may have only 2 days. Dynamic date labels (electronic ink or QR-linked apps) provide consumers with actual remaining quality, reducing premature disposal by 20-30% while maintaining food safety." },
        { type: "paragraph", text: "Recall Management AI: When contamination is identified, AI performs precise scope analysis: which lots were produced in the affected window, which distribution paths carried them, which retail outlets received them, and which consumers purchased them (via loyalty card data). This precision reduces recall scope by 40-70% compared to broad 'all products from this brand' recalls. AI also models consumer exposure risk, prioritizes notifications to high-risk consumers (immunocompromised, elderly), and estimates recall effectiveness based on notification method and timing." },
        { type: "paragraph", text: "Regulatory Compliance Automation: AI automates documentation for HACCP (Hazard Analysis Critical Control Points), FSMA (Food Safety Modernization Act), and organic/safety certifications. NLP systems extract requirements from regulatory text, map them to operational controls, generate compliance reports, and flag gaps. For organic certification: AI tracks inputs (seed sources, fertilizers, pest management) throughout the season, generates audit-ready documentation, and detects potential contamination events that could compromise organic status. Compliance labor reduction: 40-60%." },
        { type: "note", tone: "warn", text: "Blockchain traceability is only as reliable as the data entered at each node. 'Garbage in, garbage out' applies—blockchain ensures data immutability but not data accuracy. The most critical investment is at the farm gate and processing facility: accurate, automated data capture (IoT sensors, not manual entry) is essential for trustworthy traceability." },
        { type: "code", text: "FOOD SAFETY & TRACEABILITY SYSTEM ARCHITECTURE\n═══════════════════════════════════════════════════════\n\nBLOCKCHAIN TRACEABILITY DATA MODEL\n───────────────────────────────────\nEvent           │ Data Captured            │ Verification\n────────────────┼─────────────────────────┼─────────────\nFarm harvest    │ GPS, date, handler ID,   │ IoT sensors\n                │ variety, field conditions│\nProcessing      │ Wash params, test results│ Automated\n                │ facility ID, batch #     │ lab integration\nTransport       │ Temp log (15-min),       │ IoT gateway\n                │ door events, route GPS   │\nRetail receipt  │ Time, temp, condition    │ RFID scan\n                │ shelf placement          │\nConsumer sale   │ Date, dynamic shelf life │ POS + e-label\n\nRECALL PRECISION COMPARISON\n────────────────────────────\nMethod                │ Scope    │ Time    │ Cost\n──────────────────────┼──────────┼─────────┼──────────\nTraditional (no trace)│ All brand│ Weeks   │ $10-100M\nBatch-level trace     │ 1 batch  │ Days    │ $1-10M\nBlockchain + AI trace │ Specific │ Hours   │ $100K-1M\n  lots/pathways       │ lots     │         │\n\nPATHOGEN GROWTH MODELS\n────────────────────────\nPathogen    │ Min Temp │ Optimal  │ Doubling │ Key Risk\n────────────┼──────────┼──────────┼──────────┼──────────\nSalmonella  │ 6°C      │ 37°C     │ 20 min   │ Poultry\nE. coli O157│ 7°C      │ 37°C     │ 20 min   │ Leafy greens\nListeria    │ -0.4°C   │ 37°C     │ 60 min   │ Soft cheese\nClostridium │ 10°C     │ 37°C     │ 30 min   │ Vacuum-packed\n─────────────────────────────────────────────────────\n(At optimal temperature, 1 bacterium → 1 billion in 10 hrs)\n\nHACCP AUTOMATION WORKFLOW\n──────────────────────────\n1. Hazard identification → AI scans new products/ingredients\n2. Critical control points → IoT monitors continuously\n3. Monitoring procedures → Automated sensor readings\n4. Corrective actions → AI recommends + alerts when CCP exceeded\n5. Verification → AI cross-checks records vs. standards\n6. Record-keeping → Auto-generated compliance documentation" },
        { type: "video", caption: "Blockchain in the supply chain — how traceability works, with examples.", url: "https://www.youtube.com/watch?v=jMihd-gqb6I", summary: "An AIMS Education video on blockchain in the supply chain. It covers how traceability works and gives examples." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Ellahi 2023 Blockchain Food Traceability (292 cit.)",
        url: "https://www.mdpi.com/2304-8158/12/16/3026",
        note: "IoT layer with RFID and sensors for traceability data.",
        },
        {
        label: "TracEx Blockchain Food Traceability",
        url: "https://tracextech.com/blockchain-for-food-traceability/",
        note: "Immutable records for food safety and transparency.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How does blockchain + AI improve food safety recalls compared to traditional methods?", options: ["Only works for organic food products", "It prevents all contamination events", "Reduces recall tracing from weeks to hours by providing immutable records, and narrows recall scope by 40-70% through precise lot/pathway identification", "Eliminates the need for any recalls"], answerIndex: 2 },
          { question: "What does HACCP stand for?", options: ["Health and Crop Control Protocol", "Harvest Assessment and Certification Program", "High Accuracy Crop Classification Process", "Hazard Analysis Critical Control Points—a systematic preventive approach to food safety"], answerIndex: 3 },
          { question: "Why are static 'best before' dates often wasteful?", options: ["They assume worst-case storage conditions—AI dynamic dating using actual temperature history can show produce is safe 2-5 days longer", "They are too long for perishables", "They only apply to dairy products", "They are always too short"], answerIndex: 0 },
          { question: "What is the biggest vulnerability in blockchain-based food traceability?", options: ["Blockchain technology is unreliable", "Data accuracy at entry points—blockchain ensures immutability but not accuracy, making IoT sensors at farm/processing critical", "Blockchain cannot store temperature data", "Regulations prohibit blockchain in food supply chains"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Reducing Food Waste with AI",
      objectives: [
        "Remember — quantify where food loss happens in the chain.",
        "Understand — explain how forecasting, grading, and matching cut waste.",
        "Apply — identify the highest-leverage waste reduction point for a product.",
        "Create — design a waste-reduction plan using data already available.",
      ],
      content: [
        { type: "paragraph", text: "AI-driven food waste reduction operates across three levels: preventing waste at production (better forecasting), extending usable life through better management (dynamic pricing, redistribution), and enabling informed consumer behavior (smart packaging, freshness apps)." },
        { type: "paragraph", text: "Dynamic Pricing Optimization: AI-powered markdown systems adjust prices in real-time based on: remaining shelf life (exponential decay model), current inventory levels, demand patterns (time of day, day of week), competitor pricing, and store-specific waste history. Rules: at 50% shelf life remaining, begin gradual markdown (10-15%); at 30%, aggressive markdown (25-40%); at 20%, donation-first pricing ($0.99 or free to food banks). This approach reduces waste by 30-40% while maintaining 85-90% of full-price revenue through optimized pricing curves. Retailers using AI markdown report $50-200K annual savings per store." },
        { type: "paragraph", text: "Surplus Redistribution Networks: AI matches surplus food with consumer demand in real-time. Platforms like Too Good To Go ($2 meals for $6 value), Flashfood (produce bags at 50% off), and Karma use ML to: predict which items will become surplus 24-48 hours ahead, match surplus with nearby consumers based on preferences and location, optimize pickup logistics, and forecast donation recipients' capacity. These platforms have collectively rescued 200+ million meals from waste, with AI improving match rates by 40-60% over simple time-based markdowns." },
        { type: "paragraph", text: "Smart Packaging Technologies: AI-integrated packaging provides real-time freshness information to consumers and supply chain managers. Technologies: Time-Temperature Indicator (TTI) labels that change color based on cumulative temperature history ($0.10-$0.50 each), gas sensors that detect volatile compounds indicating spoilage ($0.50-$1.00), NFC-enabled labels that consumers tap with smartphones to see actual remaining shelf life, and QR codes linked to dynamic freshness data. Smart packaging reduces consumer-level waste by 15-25% by replacing conservative static dates with actual quality information." },
        { type: "paragraph", text: "Ugly Produce Marketplaces: AI grading identifies cosmetically imperfect produce that is nutritionally and taste-equivalent to 'perfect' produce. Misfits Market, Imperfect Foods, and similar platforms use AI-powered sorting to separate cosmetically imperfect from aesthetically perfect, creating a parallel sales channel for the 20-30% of produce that fails cosmetic standards. Farm-level impact: reduces waste by 15-25% and provides an additional revenue stream of $0.10-$0.30 per pound for produce that would otherwise be plowed under or sent to compost." },
        { type: "paragraph", text: "Waste Analytics and Continuous Improvement: Computer vision in waste bins, on sorting belts, and at disposal points quantifies food waste by type, source, and stage. AI analyzes patterns: which products generate the most waste ( strawberries: 12% waste rate vs. apples: 5%), which processes create avoidable waste (over-production during promotions), which stores or departments underperform, and which suppliers have quality issues. Actionable insights drive continuous improvement—retailers using waste analytics achieve 15-25% waste reduction within the first year of implementation." },
        { type: "note", tone: "info", text: "The most cost-effective food waste intervention is dynamic pricing—it generates positive ROI from day one through increased revenue on discounted items plus reduced waste disposal costs. A typical supermarket spends $50-100K/year on waste disposal; AI markdown systems reduce this by 30-40% while generating additional revenue from otherwise-wasted product." },
        { type: "code", text: "AI FOOD WASTE REDUCTION STRATEGIES\n═══════════════════════════════════════════════════════\n\nDYNAMIC PRICING MODEL\n─────────────────────\nShelf Life │ Discount │ Expected Sales │ Revenue Capture\n───────────┼──────────┼─────────────────┼─────────────────\n100-50%    │ 0%       │ 70-80%          │ Full price\n50-30%     │ 10-25%   │ 80-90%          │ 75-90% of full\n30-20%     │ 25-40%   │ 85-95%          │ 60-75% of full\n20-0%      │ 50-90%   │ 90-100%         │ 10-50% of full\n\nWASTE REDUCTION IMPACT BY INTERVENTION\n───────────────────────────────────────\nIntervention          │ Waste Red. │ ROI   │ Implementation\n──────────────────────┼────────────┼───────┼───────────────\nDynamic pricing       │ 30-40%     │ +$50K │ 3-6 months\nSurplus redistribution│ 10-20%     │ +$20K │ 1-3 months\nSmart packaging       │ 15-25%     │ -$5K  │ 6-12 months\nUgly produce channel  │ 15-25%     │ +$10K │ 3-6 months\nWaste analytics       │ 15-25%     │ +$30K │ 1-2 months\n\nANNUAL WASTE SAVINGS (SUPERMARKET)\n───────────────────────────────────\nMetric                │ Before AI │ After AI\n──────────────────────┼───────────┼──────────\nWaste (% of sales)    │ 8-12%     │ 4-7%\nDisposal costs        │ $80K/yr   │ $45K/yr\nRevenue from markdowns│ $20K/yr   │ $85K/yr\nDonation tax benefit  │ $5K/yr    │ $25K/yr\nNet improvement        │           │ +$35-55K\n\nIMPACT IF FULLY ADOPTED GLOBALLY\n──────────────────────────────────\n• Prevent 1.3 billion tons of food waste/year\n• Save $600 billion in economic value\n• Feed 2 billion people\n• Reduce food-related GHG by 20% (880 Mt CO₂e)\n• Free up 1.4 billion hectares of farmland" },
        { type: "video", caption: "Reducing food loss and waste through sustainable cold chains — a FAO explainer.", url: "https://www.youtube.com/watch?v=_DlIZ7GZtpQ", summary: "A FAO explainer on reducing food loss and waste through sustainable cold chains. It shows where cold chains prevent spoilage." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "SupplyChainBrain Three Ways AI Reduces Food Waste",
        url: "https://www.supplychainbrain.com/articles/43959-three-ways-that-ai-can-help-to-reduce-food-waste",
        note: "Smarter ordering, shelf-life and dynamic routing.",
        },
        {
        label: "TraxTech Prevents $250B Food Waste",
        url: "https://www.traxtech.com/ai-in-supply-chain/predictive-intelligence-prevents-250b-in-annual-food-waste",
        note: "AI for measurable waste reduction in food manufacturing.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can AI-powered dynamic pricing reduce retail food waste?", options: ["60-70%", "30-40% while maintaining 85-90% of full-price revenue through optimized pricing curves", "15-20%", "5-10%"], answerIndex: 1 },
          { question: "What is the global economic value of food that could be saved with full adoption of AI waste solutions?", options: ["$50 billion", "$150 billion", "$600 billion", "$1 trillion"], answerIndex: 2 },
          { question: "Why do ugly produce marketplaces benefit both farmers and consumers?", options: ["They eliminate quality standards entirely", "They only work in developing countries", "They only sell organic produce", "Farmers recover revenue on 20-30% of produce that fails cosmetic standards ($0.10-$0.30/lb extra), while consumers get nutritionally equivalent produce at 30-50% discount"], answerIndex: 3 },
          { question: "What makes dynamic pricing the most cost-effective food waste intervention?", options: ["It generates positive ROI from day one through increased revenue on discounted items plus reduced waste disposal costs—typical supermarket saves $35-55K/year", "It eliminates all food waste", "It is required by law", "It requires no technology"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    }
  ]
};
