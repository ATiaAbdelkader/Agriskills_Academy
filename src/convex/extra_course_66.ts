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

export const extraCourse66: ExtraCourse = {
  title: "AI-Driven Climate Adaptation for Agriculture",
  description: "Use AI to predict droughts, floods, and extreme weather impacts on crops, enabling climate-smart farming decisions and building resilient agricultural systems.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 33,
  instructor: "Dr. Amara Diallo",
  instructorTitle: "Climate Scientist & Agroecologist",
  order: 66,
  modules: [
    {
      title: "Climate Change & Agricultural Impact",
      objectives: [
        "Remember — recall the quantified yield sensitivities of major crops per degree of warming (wheat 6%, maize 7.4%, rice 3.2%, soybean 3.1%).",
        "Understand — explain the IPCC AR6 projections (temperature, precipitation, extremes) and why regional impacts vary.",
        "Apply — estimate how projected local climate shifts would change a given farm's yield outlook and input budget.",
        "Analyze — separate adaptation actions from mitigation actions and identify which are decision-relevant for a farm plan.",
        "Evaluate — assess which climate risk (drought, flood, heat) dominates for a specific agro-ecosystem.",
      ],
      content: [
        { type: "paragraph", text: "Climate change is the greatest threat to global food security. Rising temperatures, shifting rainfall patterns, and increasing extreme weather events are already reducing crop yields. AI provides the tools to predict, adapt, and build resilience." },
        { type: "paragraph", text: "Current Impacts: Global crop yields declining 2-6% per decade due to climate change. Each 1 degree C increase reduces wheat yields by 6%, rice by 3.2%, maize by 7.4%, and soybeans by 3.1%. These losses compound with extreme events." },
        { type: "paragraph", text: "Extreme Weather Events: Increased frequency and intensity of droughts, floods, heat waves, cold snaps, hailstorms, and cyclones. Agricultural losses from extreme weather: $5 billion/year and rising. AI helps predict and prepare for these events." },
        { type: "paragraph", text: "Climate Projections (IPCC AR6): By 2050: +1.5-2.5 degrees C global warming, 10-30% change in precipitation patterns, sea level rise threatening coastal farmland, more frequent El Nino/La Nina events. Regional impacts vary -- some areas gain, most lose." },
        { type: "paragraph", text: "Adaptation vs. Mitigation: Adaptation = adjusting farming to survive changed conditions (this course). Mitigation = reducing agriculture's greenhouse gas emissions (cover crops, reduced tillage, efficient inputs). Both are essential." },
        { type: "paragraph", text: "AI's Role: (1) Predict climate impacts at field scale, (2) Recommend adaptation strategies, (3) Optimize water and input use under stress, (4) Model crop-climate interactions, (5) Support climate-smart agriculture decision-making." },
        { type: "video", caption: "How climate change could make our food less nutritious — Kristie Ebi at TED.", url: "https://www.youtube.com/watch?v=wzjVT07bcYA", summary: "A TED talk by Kristie Ebi on how climate change could make our food less nutritious. It explains how higher CO2 can lower nutrient levels in crops." },
        { type: "note", tone: "info", text: "Climate change is a multiplier of existing farm risk: every 1°C of warming cuts global wheat yields by ~6% and maize by ~7%. AI adaptation is not optional — it is the difference between a farm that anticipates change and one that reacts to disaster." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Adikari 2021 AI Flood/Drought Forecasting (163 cit.)",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S1364815221001791",
        note: "Three AI approaches compared for flood and drought prediction.",
        },
        {
        label: "Climate Smart Farming Tools",
        url: "http://climatesmartfarming.org/",
        note: "Growing Degree Days and climatological context for farming.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "By how much does each 1 degree C temperature increase reduce wheat yields?", options: ["1-2%", "3-4%", "6%", "10-15%"], answerIndex: 2 },
          { question: "What is the difference between climate adaptation and mitigation?", options: ["They are the same thing", "Adaptation adjusts farming to survive changes; mitigation reduces greenhouse gas emissions", "Mitigation is more important", "Adaptation only applies to animals"], answerIndex: 1 },
          { question: "How much are global crop yields declining per decade due to climate change?", options: ["No measurable decline yet", "About 1%", "2-6% per decade", "10-15% per decade"], answerIndex: 2 },
          { question: "Which of the following is climate ADAPTATION rather than mitigation?", options: ["Reducing nitrogen fertilizer use", "Sequestering carbon in soil", "Installing solar panels", "Switching to drought-tolerant crop varieties"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "AI Weather Prediction for Agriculture",
      objectives: [
        "Remember — name the leading AI weather models (GenCast, Pangu-Weather, FourCastNet, AIFS) and their typical forecast horizons.",
        "Understand — explain why global 10-25 km models must be downscaled to field scale (1 km or less) before they guide farm decisions.",
        "Apply — use seasonal and ensemble outlooks to make a crop-selection or planting-timing decision under quantified uncertainty.",
        "Analyze — compare AI vs numerical weather prediction skill on the events that matter to farming (frost, rain windows, growing degree days).",
        "Evaluate — judge when a forecast is reliable enough to trigger a high-stakes action such as frost protection.",
      ],
      content: [
        { type: "paragraph", text: "Accurate weather prediction at field scale is essential for climate adaptation. AI weather models now outperform traditional numerical weather prediction for specific agricultural applications." },
        { type: "paragraph", text: "AI Weather Models: Google DeepMind's GenCast, Huawei's Pangu-Weather, NVIDIA's FourCastNet, and ECMWF's AIFS. These ML models predict global weather patterns 10x faster than traditional models with comparable or better accuracy for 1-10 day forecasts." },
        { type: "paragraph", text: "Agricultural Weather Needs: (1) High resolution (1km or less, not 25km), (2) Microclimate prediction (field-level shelter, slope, aspect effects), (3) Growing degree day forecasts, (4) Frost risk prediction, (5) Disease-conducive weather windows, (6) Evapotranspiration forecasts." },
        { type: "paragraph", text: "Downscaling: Global models (10-25km resolution) to regional models (1-5km) to field-scale estimates (100m-1km). AI statistical downscaling uses terrain, land use, and local station data to create hyper-local forecasts. Critical for field-specific decisions." },
        { type: "paragraph", text: "Seasonal Forecasting: Extended outlooks (1-6 months) using climate models, ocean temperatures (ENSO, IOD), and ML pattern recognition. Seasonal forecasts guide: crop selection, planting timing, water allocation, and input purchasing decisions months in advance." },
        { type: "paragraph", text: "Frost Prediction: AI models combining temperature, humidity, wind, cloud cover, and terrain data predict frost probability at field level. Alert systems with 6-12 hour lead time enable protective measures: irrigation, covers, smudge pots, wind machines." },
        { type: "video", caption: "Weather forecasting — how farmers manage and make decisions around weather conditions.", url: "https://www.youtube.com/watch?v=cMiSgXrThd0", summary: "A video on weather forecasting for farmers. It shows how farmers use forecasts to manage and plan decisions around weather." },
        { type: "note", tone: "info", text: "AI weather models shine at the scales farmers need — field-level, 1–15 day outlooks. A 12-hour head start on a frost or spray-window event is worth more than a perfect 30-day forecast. Treat AI forecasts as decision support, not certainty: always pair them with on-farm sensors." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "UChicago AI Weather for Farmers",
        url: "https://innovationcommission.uchicago.edu/entities/weather/",
        note: "AI revolution in weather forecasting for agriculture.",
        },
        {
        label: "The Conversation AI Weather Forecasting",
        url: "https://theconversation.com/ai-is-transforming-weather-forecasting-and-that-could-be-a-game-changer-for-farmers-around-the-world-263030",
        note: "AI impacts on planting, fertilizer and farm decisions.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much faster are AI weather models compared to traditional numerical weather prediction?", options: ["100x faster", "10x faster", "5x faster", "2x faster"], answerIndex: 1 },
          { question: "Why is downscaling important for agricultural weather forecasting?", options: ["Global models have 10-25km resolution, but farming decisions need field-level (1km or less) resolution", "It's required by regulation", "It only works for rain forecasts", "It makes forecasts cheaper"], answerIndex: 0 },
          { question: "What resolution do farmers need weather forecasts for field-level decisions?", options: ["25 km or coarser (global models)", "1 km or finer", "Resolution does not matter", "100 km"], answerIndex: 1 },
          { question: "Which of the following is an AI weather prediction model?", options: ["CHIRPS", "HEC-RAS", "Pangu-Weather", "SPI"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Drought Prediction & Water Management",
      objectives: [
        "Remember — list the standard drought indices (SPI, SPEI, PDSI) and the data each one consumes.",
        "Understand — explain how AI fuses multiple precursors (soil moisture, snowpack, ENSO, NDVI anomaly, groundwater) into a 2-6 month early warning.",
        "Apply — build a deficit-irrigation schedule that prioritizes critical crop growth stages under a predicted water cap.",
        "Analyze — compare full, deficit, and regulated-deficit irrigation strategies across drought severity scenarios.",
        "Evaluate — decide when a seasonal drought forecast should change crop choice, planted area, or insurance cover.",
      ],
      content: [
        { type: "paragraph", text: "Drought is the most damaging climate hazard for agriculture. AI-powered drought prediction and water management help farmers prepare, adapt, and minimize losses during water scarcity." },
        { type: "paragraph", text: "Drought Indices: SPI (Standardized Precipitation Index), SPEI (Standardized Precipitation-Evapotranspiration Index), PDSI (Palmer Drought Severity Index), soil moisture deficit indices. AI combines these with satellite data for comprehensive drought assessment." },
        { type: "paragraph", text: "Early Warning Systems: AI monitors multiple drought precursors: declining soil moisture, reduced snowpack, ocean temperature patterns (ENSO, PDO), vegetation stress (NDVI anomalies), and groundwater levels. Provides 2-6 month drought forecasts." },
        { type: "paragraph", text: "Drought-Resilient Crop Selection: AI recommends crop varieties with specific drought tolerance traits based on: expected drought severity, timing, soil water-holding capacity, and available irrigation. Dynamic variety recommendations that change with seasonal forecasts." },
        { type: "paragraph", text: "Deficit Irrigation Strategy: During drought, AI optimizes limited water allocation: prioritize highest-value crops, target critical growth stages, schedule irrigation for minimum evaporation loss (night/early morning), and implement regulated deficit irrigation." },
        { type: "paragraph", text: "Water Banking: AI identifies opportunities for underground water storage during wet periods (managed aquifer recharge) and optimal extraction timing during dry periods. Models balance current needs with long-term aquifer sustainability." },
        { type: "video", caption: "How farmers reshaped a region and solved drought — a 45-year water harvesting project in Rajasthan.", url: "https://www.youtube.com/watch?v=79VUAFq2rbg", summary: "A video on how farmers in Rajasthan reshaped a region and solved drought. It covers a 45-year water harvesting project." },
        { type: "note", tone: "warn", text: "Drought is a slow emergency — by the time leaves wilt, yield loss is already locked in. Trigger irrigation decisions from soil-moisture thresholds and seasonal outlooks instead of visual symptoms, and you cut water use 20–40% while protecting yield." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Adikari 2021 AI Drought Prediction",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S1364815221001791",
        note: "Fluvial flood and drought prediction using AI.",
        },
        {
        label: "Salient Predictions AI for Agriculture",
        url: "https://www.salientpredictions.com/blog/embracing-ai-powered-predictive-technologies-for-agriculture-in-an-era-of-volatile-weather",
        note: "ML for seasonal drought prediction.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What lead time can AI drought early warning systems provide?", options: ["1-2 years", "1-2 days", "1-2 weeks", "2-6 months"], answerIndex: 3 },
          { question: "When is the optimal time to irrigate during drought conditions to minimize water loss?", options: ["Night or early morning", "Evening", "Midday", "Afternoon"], answerIndex: 0 },
          { question: "Which index classifies drought severity using precipitation alone?", options: ["SPEI", "SPI", "NDVI", "PDSI"], answerIndex: 1 },
          { question: "Which early-warning signal do AI drought models monitor?", options: ["Tractor fuel consumption", "Soil color alone", "Ocean temperature patterns such as ENSO", "Crop price fluctuations"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Flood Risk Assessment & Management",
      objectives: [
        "Remember — list the inputs of an AI flood forecast (rainfall, terrain, soil saturation, river levels) and the accuracy of 24-72 hour models.",
        "Understand — explain how inundation models translate a forecast into field-level water depth, duration, and recession timing.",
        "Apply — select flood-resilient practices (raised beds, Sub1 rice, controlled drainage, buffers) for a given flood regime.",
        "Analyze — interpret post-flood NDVI damage maps to prioritize salvage, replanting, and soil recovery actions.",
        "Evaluate — design a field-level flood early-warning and response plan with clear action thresholds.",
      ],
      content: [
        { type: "paragraph", text: "Flooding causes $5 billion in agricultural losses annually. AI predicts flood risk, models inundation extent, and recommends adaptation strategies for flood-prone agricultural areas." },
        { type: "paragraph", text: "Flood Prediction: AI models combining rainfall forecasts, terrain analysis (DEM), soil saturation, river levels, and land use data to predict flood probability at field scale. Random Forest and LSTM models achieve 85-95% accuracy for 24-72 hour flood forecasts." },
        { type: "paragraph", text: "Inundation Modeling: Hydrological models (HEC-RAS, SWAT) enhanced with AI predict which fields will flood, water depth, duration, and recession timing. Critical for: emergency harvest decisions, post-flood damage assessment, and insurance claims." },
        { type: "paragraph", text: "Flood-Resilient Practices: (1) Raised bed farming, (2) Flood-tolerant crop varieties (Sub1 rice survives 2 weeks submerged), (3) Controlled drainage, (4) Constructed wetlands for water retention, (5) Agroforestry buffers along waterways." },
        { type: "paragraph", text: "Post-Flood Recovery: AI assesses crop damage from satellite imagery (NDVI drop analysis), recommends salvage operations (emergency harvesting, replanting), estimates economic losses for insurance, and plans soil recovery (compaction remediation, nutrient replenishment)." },
        { type: "paragraph", text: "Climate-Smart Drainage: AI optimizes drainage system design for changing precipitation patterns. Models balance drainage speed (flood prevention) with water retention (drought buffer). Controlled drainage structures adjust outlet levels based on AI recommendations." },
        { type: "video", caption: "How AI can help communities understand flood risk — a TEDx talk.", url: "https://www.youtube.com/watch?v=7Iu_lvcxK0w", summary: "A TEDx talk by Amir Behzadan on how AI can help communities understand flood risk. It shows how data models map flood risk." },
        { type: "note", tone: "warn", text: "Flood damage is decided before the rain: field drainage, crop stage, and forecast confidence. Farmers who act on 72-hour flood warnings — moving livestock, opening drainage, harvesting early — recover weeks faster than those who wait." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Adikari 2021 AI Flood Assessment",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S1364815221001791",
        note: "Three AI approaches for fluvial flood forecasting.",
        },
        {
        label: "UChicago AI Weather Risk Management",
        url: "https://innovationcommission.uchicago.edu/entities/weather/",
        note: "Empowering farmers to prepare for weather risks.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the Sub1 rice variety?", options: ["An organic variety", "A cold-tolerant variety", "A fast-growing variety", "A flood-tolerant variety that survives 2 weeks submerged"], answerIndex: 3 },
          { question: "How do AI flood models achieve prediction accuracy?", options: ["By combining rainfall forecasts, terrain analysis, soil saturation, and river levels with ML algorithms", "By counting clouds", "By measuring wind speed only", "By tracking individual raindrops"], answerIndex: 0 },
          { question: "What inputs does AI combine to predict flood risk?", options: ["Wind speed and cloud cover only", "Rainfall forecasts, terrain (DEM), soil saturation and river levels", "Crop prices and labor availability", "Livestock counts only"], answerIndex: 1 },
          { question: "Which hydrological model is commonly enhanced with AI for inundation mapping?", options: ["SPEI", "APSIM", "HEC-RAS", "DSSAT"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Heat Stress Management with AI",
      objectives: [
        "Remember — state the livestock THI stress threshold (72) and the yield loss per heat day during crop flowering (1-3%).",
        "Understand — explain the heat-stress physiology: pollen sterility, night respiration consuming grain fill, and canopy temperature.",
        "Apply — sequence protective actions (overhead cooling, kaolin film, shade, ventilation, timing) as a 3-7 day heat event approaches.",
        "Analyze — compare the cost-effectiveness of crop cooling vs livestock cooling options for a specific operation.",
        "Evaluate — judge when to accept heat risk vs spend on protection, given forecast confidence and crop stage.",
      ],
      content: [
        { type: "paragraph", text: "Extreme heat events are increasing in frequency and intensity. AI helps predict heat stress impacts on crops and livestock and recommends protective strategies." },
        { type: "paragraph", text: "Heat Stress Impacts: Above critical thresholds, crops suffer: pollen sterility (corn above 35 degrees C during tasseling), reduced photosynthesis, accelerated senescence, and fruit drop. Each heat day during flowering can reduce yield by 1-3%." },
        { type: "paragraph", text: "Heat Prediction: AI combines weather forecasts, historical heat patterns, urban heat island effects, and terrain data to predict field-level heat stress events 3-7 days in advance. Critical threshold alerts trigger protective action planning." },
        { type: "paragraph", text: "Protective Strategies: (1) Overhead irrigation for evaporative cooling (5-8 degrees C reduction), (2) Kaolin particle film application (reflects sunlight), (3) Shade structures for high-value crops, (4) Adjusted planting dates to avoid peak heat, (5) Heat-tolerant variety selection." },
        { type: "paragraph", text: "Livestock Heat Stress: Temperature-Humidity Index (THI) above 72 causes stress in dairy cattle. AI monitors barn conditions, recommends ventilation adjustments, and triggers cooling systems (fans, misters). Reduces heat-related mortality and maintains milk production." },
        { type: "paragraph", text: "Night Temperature Importance: High nighttime temperatures (above 20 degrees C for rice, 25 degrees C for corn) increase respiration, reducing grain fill. AI models that predict nighttime temperature minima help farmers optimize irrigation timing for evaporative cooling during critical nights." },
        { type: "video", caption: "How heat stress affects your plants and more.", url: "https://www.youtube.com/watch?v=D7U6NWo7Qqg", summary: "A video on how heat stress affects plants. It explains the signs of heat stress and what it does to crops." },
        { type: "note", tone: "info", text: "Heat stress costs are invisible until the invoice arrives: 30°C+ at flowering can cut yields 10–25%. Shade, timed irrigation, and heat-tolerant varieties are cheap insurance once AI flags an event 5–7 days out." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "IJECC Integrated AI Weather Forecasting",
        url: "https://journalijecc.com/index.php/IJECC/article/view/5137",
        note: "AI for rainfall, temperature and extreme events.",
        },
        {
        label: "Climate Prediction Systems with AI",
        url: "https://en.engormix.com/feed-machinery/feed-industry/climate-prediction-systems-artificial_a56411/",
        note: "AI climate forecasts in precision farming platforms.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can overhead irrigation reduce canopy temperature during heat events?", options: ["1-2 degrees C", "3-4 degrees C", "5-8 degrees C", "15-20 degrees C"], answerIndex: 2 },
          { question: "Why do high nighttime temperatures reduce grain fill?", options: ["They attract pests", "They reduce soil moisture", "They prevent pollination", "Increased respiration at night consumes stored carbohydrates that would go to grain"], answerIndex: 3 },
          { question: "Above what temperature does pollen sterility occur in corn during tasseling?", options: ["40 C", "35 C", "30 C", "25 C"], answerIndex: 1 },
          { question: "Which protective action can an AI heat alert trigger?", options: ["Timed irrigation cooling", "Increasing fertilizer rates", "Removing shade cloth", "Delaying harvest by weeks"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Building Climate-Resilient Farming Systems",
      objectives: [
        "Remember — restate the three pillars of Climate-Smart Agriculture (productivity, resilience, emissions).",
        "Understand — explain how diversification, carbon farming, and financial instruments interact to buffer climate shocks.",
        "Apply — draft a scenario-informed diversification plan (crop mixes, agroforestry, water) for a model farm using 30-year simulations.",
        "Analyze — critique a resilience plan's blind spots (finance, community access, equity) through the CSA lens.",
        "Create — synthesize an integrated climate-resilience roadmap combining AI tools, policy support, and infrastructure investment.",
      ],
      content: [
        { type: "paragraph", text: "This final module integrates AI tools into comprehensive climate resilience strategies, building farming systems that can withstand and adapt to changing climate conditions." },
        { type: "paragraph", text: "Climate-Smart Agriculture (CSA) Framework: (1) Sustainably increase productivity, (2) Enhance resilience to climate shocks, (3) Reduce greenhouse gas emissions where possible. AI supports all three pillars through precision management and decision support." },
        { type: "paragraph", text: "Diversification Strategies: AI recommends optimal crop mixes, intercropping combinations, and agroforestry layouts that spread climate risk. Models simulate 30-year climate scenarios to identify resilient farming system designs for specific locations." },
        { type: "paragraph", text: "Carbon Farming: AI measures and verifies soil carbon sequestration through: cover cropping, reduced tillage, agroforestry, and compost application. Supports carbon credit market participation ($20-50/ton CO2e) that provides additional income while building soil resilience." },
        { type: "paragraph", text: "Climate-Smart Variety Selection: AI matches crop varieties to projected future conditions. Models consider: heat tolerance, drought resistance, flood tolerance, disease resistance under warmer conditions, and yield stability across variable weather." },
        { type: "paragraph", text: "Financial Resilience: AI optimizes farm financial planning under climate uncertainty: insurance product selection, forward contracting strategies, diversified income streams, and contingency fund management. Monte Carlo simulations model 1000+ weather scenarios." },
        { type: "paragraph", text: "Community Resilience: AI-powered early warning systems serve farming communities, not just individual farms. Shared infrastructure (community weather stations, cooperative water management), knowledge sharing networks, and collective insurance schemes all benefit from AI coordination." },
        { type: "video", caption: "Climate-resilient agriculture technology — also known as climate-smart agriculture technology.", url: "https://www.youtube.com/watch?v=g0wkT3mf80U", summary: "A video on climate-resilient agriculture technology, also called climate-smart agriculture technology. It shows tools that help farms adapt to climate change." },
        { type: "paragraph", text: "The Path Forward: AI alone won't solve climate change in agriculture. It must be combined with policy support (subsidies for adaptation, climate insurance), infrastructure investment (irrigation, storage, connectivity), farmer training, and equitable technology access. AI is a tool -- people make the difference." },
        { type: "note", tone: "info", text: "Resilience is a portfolio, not a single fix: diversification, soil organic matter, water storage, and early-warning tools compound. Each 1% of soil organic matter stores roughly 20,000 gallons of plant-available water per acre — your first line of defense against both drought and flood." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Climate Smart Farming Adaptation",
        url: "http://climatesmartfarming.org/",
        note: "GDD prediction and climatological context.",
        },
        {
        label: "Salient Predictions Predictive Technologies",
        url: "https://www.salientpredictions.com/blog/embracing-ai-powered-predictive-technologies-for-agriculture-in-an-era-of-volatile-weather",
        note: "Seasonal drought prediction for proactive management.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What are the three pillars of Climate-Smart Agriculture (CSA)?", options: ["Profit, productivity, popularity", "Increase productivity, enhance resilience, reduce emissions", "Soil, water, air", "Seeds, fertilizer, water"], answerIndex: 1 },
          { question: "How much can carbon credits earn farmers through climate-smart practices?", options: ["$1-5/ton", "$10-15/ton", "$20-50/ton CO2e", "$100+/ton"], answerIndex: 2 },
          { question: "What are the three pillars of the Climate-Smart Agriculture (CSA) framework?", options: ["Water, soil and air", "Seeds, fertilizer and machinery", "Productivity, resilience and emissions reduction", "Yield, price and labor"], answerIndex: 2 },
          { question: "How does crop diversification spread climate risk?", options: ["By reducing variety to simplify management", "By eliminating intercropping", "By concentrating investment in one high-yield crop", "By combining crops with different stress tolerances and maturity dates"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Satellite-Based Climate Monitoring for Farms",
      objectives: [
        "Remember — match key missions (MODIS, Sentinel-2, Landsat, SMAP, GRACE) to their resolution, revisit time, and measured variable.",
        "Understand — explain how satellite indices (NDVI anomaly, LST, SPI/SPEI) expose crop stress ahead of visible symptoms.",
        "Apply — design an Earth Engine pipeline (atmospheric correction → cloud masking → compositing → anomaly detection) for drought alerts.",
        "Analyze — interpret a satellite-based drought warning against ground-truth checks before taking action.",
        "Evaluate — recommend the free data stack that fits a smallholder advisory service vs a commercial monitoring product.",
      ],
      content: [
        { type: "paragraph", text: "Satellite remote sensing provides the most powerful tool for monitoring climate impacts on agriculture at field, regional, and global scales. NASA's Earth Observation System, ESA's Copernicus program, and commercial providers offer free or low-cost access to decades of continuous climate data that, when processed through AI pipelines, reveal crop stress, drought progression, and extreme weather impacts invisible to ground-based monitoring alone." },
        { type: "paragraph", text: "Key Satellite Data Sources for Climate Adaptation: (1) MODIS (NASA, free) — 250m-1km resolution, daily revisit since 2000, 20+ years of continuous vegetation indices (NDVI, EVI, LST), essential for long-term trend analysis; (2) Sentinel-2 (ESA, free) — 10m resolution, 5-day revisit, 13 spectral bands including red-edge for precise crop health mapping; (3) Landsat 8/9 (NASA/USGS, free) — 30m resolution, thermal band for surface temperature and evapotranspiration estimation; (4) SMAP (NASA, free) — soil moisture at 9km resolution, critical for drought monitoring and irrigation scheduling; (5) GRACE/GRACE-FO (NASA, free) — measures groundwater storage changes, essential for monitoring aquifer depletion in irrigated agriculture." },
        { type: "paragraph", text: "Climate Indices from Satellite Data: SPI (Standardized Precipitation Index) from CHIRPS precipitation data — classifies drought severity from D0 (abnormally dry) to D4 (exceptional drought); SPEI (Standardized Precipitation-Evapotranspiration Index) — combines precipitation and temperature for more accurate drought assessment under warming conditions; NDVI Anomaly — compares current vegetation health against 20-year average, detecting crop stress before visible symptoms appear; Land Surface Temperature (LST) anomalies — identify heat stress zones where daytime temperatures exceed crop tolerance thresholds." },
        { type: "paragraph", text: "AI Processing Pipeline for Climate Data: Raw satellite scenes → Atmospheric correction (sen2cor, LaSRC) → Cloud masking (Fmask, s2cloudless) → Vegetation index calculation → Temporal compositing (16-day or monthly) → Anomaly detection against historical baseline → ML prediction of yield impact → Integration with ground weather station data. Google Earth Engine handles steps 1-6 server-side with 2-3 lines of code, making production-grade climate monitoring accessible to any agricultural AI system." },
        { type: "paragraph", text: "Practical Application: Drought Early Warning. Combine SMAP soil moisture (daily), CHIRPS precipitation (daily), MODIS NDVI (16-day), and ERA5 temperature (hourly) in an ML model trained on historical yield data. The model predicts yield impact 2-6 months before harvest, enabling preemptive decisions: switch to drought-tolerant varieties, reduce planting area, secure emergency irrigation, or activate crop insurance claims. Systems using satellite-based early warning have reduced drought-related losses by 20-40% in pilot programs across Sub-Saharan Africa and South Asia." },
        { type: "paragraph", text: "Open Data Platforms: (1) Google Earth Engine — server-side processing of petabytes, free for research and non-commercial use; (2) Microsoft Planetary Computer — STAC-compliant access to petabytes of environmental data with Python API; (3) FAO SEPAL — cloud-based platform specifically designed for forest and agricultural monitoring in developing countries; (4) NASA Earthdata — unified access to all NASA Earth science data with free account registration. These platforms eliminate the need for local data storage and processing infrastructure." },
        { type: "video", caption: "Satellite-based remote sensing of soil moisture — soil moisture 101.", url: "https://www.youtube.com/watch?v=vvR4EqKzcWc", summary: "A soil moisture 101 lesson on satellite-based remote sensing. It shows how satellites measure soil moisture across a field." },
        { type: "note", tone: "info", text: "Satellites are free weather stations you already own: NDVI time series from Sentinel-2 catch crop stress 2–3 weeks before the eye can. Combine coarse climate models with field-level satellite data and you get resilience monitoring at near-zero marginal cost." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "NASA Earth Observatory NDVI & EVI",
        url: "https://science.nasa.gov/earth/earth-observatory/measuring-vegetation-ndvi-evi/",
        note: "Satellite vegetation monitoring for climate assessment.",
        },
        {
        label: "ESA Copernicus Sentinel Data Access",
        url: "https://sentinels.copernicus.eu/sentinel-data-access",
        note: "Free satellite data for climate monitoring at field scale.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is SMAP soil moisture data critical for drought monitoring?", options: ["SMAP provides direct measurements of root-zone soil moisture at 9km resolution — the water actually available to crops, not just surface precipitation", "It tracks cloud cover", "It measures wind speed", "It measures rainfall"], answerIndex: 0 },
          { question: "What advantage does SPEI have over SPI for drought assessment under climate change?", options: ["SPEI is faster to compute", "SPEI combines precipitation AND temperature, capturing the effect of warming on crop water demand — SPI only uses precipitation", "SPEI uses satellite data", "SPEI is required by law"], answerIndex: 1 },
          { question: "How much have satellite-based early warning systems reduced drought-related losses in pilot programs?", options: ["50-60%", "20-40%", "10-15%", "5-10%"], answerIndex: 1 },
          { question: "What does GRACE/GRACE-FO measure that is critical for irrigated agriculture?", options: ["Soil pH", "Surface temperature", "Groundwater storage changes — essential for monitoring aquifer depletion when irrigation exceeds recharge rates", "Crop yields"], answerIndex: 2 },
          { question: "Which satellite dataset provides 250m-1km resolution with daily revisit since 2000?", options: ["SPOT-6", "QuickBird", "WorldView-4", "MODIS (NASA)"], answerIndex: 3 },
          { question: "What does the SPI index classify from satellite precipitation data?", options: ["Drought severity", "Soil organic matter", "Heat stress hours", "Flood depth"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    }
  ]
};
