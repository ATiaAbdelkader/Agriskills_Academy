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

export const extraCourse58: ExtraCourse = {
  title: "Machine Learning for Yield Prediction",
  description: "Learn to build ML models that predict crop yields using weather data, soil sensors, satellite imagery, and historical records — enabling better planning and risk management.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 46,
  instructor: "Dr. Marcus Chen",
  instructorTitle: "Agricultural Data Scientist",
  order: 58,
  modules: [
    {
      title: "Foundations of Yield Prediction",
      objectives: [
        "Remember — define yield prediction and its uses.",
        "Understand — explain why yield is hard to predict: weather, soil, and management interact.",
        "Apply — state the data needed for a yield model.",
        "Evaluate — judge the accuracy claims of yield models.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Why Predict Yield?\nYield prediction is one of the highest-value applications of ML in agriculture. Accurate forecasts transform farming from reactive to proactive — enabling better marketing, financing, storage planning, and risk management.\n\nThe Business Case for Yield Prediction:\n- Marketing: Sell forward contracts with confidence when you know your expected yield\n- Cash flow: Accurate income projections improve financing terms and reduce interest costs\n- Storage: Plan storage needs before harvest — avoid last-minute premium storage costs\n- Labor: Hire harvest crews based on predicted volume, not guesswork\n- Insurance: Better crop insurance decisions with quantified risk\n- Logistics: Arrange transport, drying, and processing capacity in advance\n\nFinancial Impact:\n- A 10% improvement in yield forecast accuracy can improve farm revenue 3-5% through better marketing\n- On a 1,000-acre corn farm ($5/bushel, 180 bu/acre), 5% better marketing timing = $45,000/year\n- Storage optimization saves $0.10-0.30/bushel in avoided premium storage and drying costs\n\nData Sources for Yield Prediction:\n1. Historical yield records: Field-level yield monitor data (combine GPS + yield sensor), county-level USDA NASS data\n2. Weather data: Temperature (min/max), precipitation, solar radiation, humidity, wind, growing degree days (GDD)\n3. Soil data: Texture, pH, organic matter, nutrients (N/P/K), drainage, water-holding capacity\n4. Remote sensing: Satellite NDVI/EVI time series (Sentinel-2, Landsat), drone multispectral imagery\n5. Management records: Planting date, hybrid/variety, seeding rate, fertilizer applications, irrigation\n\nModeling Approaches:\n- Statistical: Linear regression, ANOVA, panel data models — interpretable, limited accuracy\n- Process-based (crop models): DSSAT, APSIM, WOFOST — simulate crop physiology, require detailed parameters\n- Machine Learning: Random Forest, XGBoost, Neural Networks — data-driven, high accuracy, less interpretable\n- Hybrid: ML-enhanced crop models — combine mechanistic understanding with data-driven correction\n- ML approaches now outperform traditional methods in most comparative studies`,
        },
        {
          type: "video",
          caption: "Crop yield prediction with satellite data and linear regression in Google Earth Engine.",
          summary: "A tutorial on crop yield prediction with satellite data and linear regression in Google Earth Engine. It shows how to build a yield prediction map.",
          url: "https://www.youtube.com/watch?v=2aUz0mRYEEA",
        },
        {
          type: "paragraph",
          text: `Evaluation Metrics — How to Measure Success\nChoosing the right metric depends on the decision being made. A model that's "accurate" on average may still fail catastrophically on individual fields.\n\nKey Metrics:\n- RMSE (Root Mean Square Error): Average prediction error in original units\n  - RMSE = sqrt(mean((predicted - actual)²))\n  - Penalizes large errors more than small errors\n  - Example: RMSE = 15 bu/acre means typical error is ±15 bu/acre\n\n- MAE (Mean Absolute Error): Average absolute prediction error\n  - MAE = mean(|predicted - actual|)  - Less sensitive to outliers than RMSE\n  - More intuitive: "Average error is 12 bu/acre"\n\n- R² (Coefficient of Determination): Proportion of variance explained\n  - R² = 1 - (SS_res / SS_tot)\n  - Range: 0 (no explanation) to 1 (perfect prediction)\n  - R² > 0.7 is good for field-level yield prediction\n\n- MAPE (Mean Absolute Percentage Error): Percentage error\n  - MAPE = mean(|(actual - predicted)/actual|) × 100\n  - Most intuitive for farmers: "Model is typically within 8% of actual yield"\n  - Target: MAPE < 10% for field-level, <5% for county-level\n\nBenchmark Performance by Scale:\n┌──────────────┬────────┬────────┬──────────┐\n│ Scale        │ RMSE   │ MAPE   │ R²       │\n├──────────────┼────────┼────────┼──────────┤\n│ Field-level  │ 10-25  │ 8-15%  │ 0.65-0.85│\n│ County-level │ 5-15   │ 5-10%  │ 0.75-0.92│\n│ State-level  │ 3-10   │ 3-8%   │ 0.85-0.95│\n│ National     │ 2-5    │ 2-5%   │ 0.90-0.97│\n└──────────────┴────────┴────────┴──────────┘\n\nCommon Pitfalls:\n- Reporting R² without RMSE (high R² with large errors is misleading)\n- Evaluating on random splits instead of temporal splits (overestimates accuracy)\n- Not accounting for spatial autocorrelation (nearby fields are similar)\n- Ignoring calibration (model may be biased high or low)`,
        },
        {
          type: "note",
          tone: "info",
          text: "Always report BOTH R² and RMSE (or MAPE) together. A model with R²=0.9 but RMSE=30 bu/acre may be less useful than R²=0.75 with RMSE=12 bu/acre, depending on the crop and decision context. Context determines which metric matters most.",
        },
        {
          type: "code",
          text: `YIELD PREDICTION — FOUNDATIONS REFERENCE
==========================================

Modeling Approaches Comparison:
┌──────────────┬────────────┬──────────┬───────────┬──────────┐\n│ Approach     │ Accuracy   │ Data Need│Interpret. │ Cost     │\n├──────────────┼────────────┼──────────┼───────────┼──────────┤\n│ Linear Reg.  │ Low-Medium │ Low      │ High      │ Low      │\n│ Random Forest│ Medium-High│ Medium   │ Medium    │ Low      │\n│ XGBoost      │ High       │ Medium   │ Medium    │ Low      │\n│ LSTM/Deep    │ High       │ High     │ Low       │ High     │\n│ Crop Model   │ Medium     │ Very High│ Very High │ Medium   │\n│ Hybrid ML+CM │ Very High  │ High     │ Medium    │ High     │\n└──────────────┴────────────┴──────────┴───────────┴──────────┘

Data Requirements by Source:
  Historical yield:    5+ years field data, 10+ years county data
  Weather:             Daily data for full growing season, multiple stations
  Soil:                Grid-sampled or EC-mapped, lab analysis
  Satellite:           20+ cloud-free observations per season
  Management:          planting date, hybrid, rates, timing

Metrics Interpretation Guide:
  MAPE < 5%:   Excellent — suitable for marketing decisions
  MAPE 5-10%:  Good — useful for planning and budgeting
  MAPE 10-15%: Acceptable — adequate for risk assessment
  MAPE > 15%:  Poor — not reliable for individual field decisions
  R² > 0.85:   Strong — model explains most yield variation
  R² 0.7-0.85: Moderate — useful but has significant uncertainty
  R² < 0.7:    Weak — improve features or collect more data`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UF/IFAS AE571 - AI For Crop Yield Forecasting",
              url: "https://ask.ifas.ufl.edu/publication/AE571",
              note: "Field surveys, crop models, remote sensing and ML approaches compared.",
            },
            {
              label: "Crop yield prediction using ML: systematic literature review",
              url: "https://www.sciencedirect.com/science/article/pii/S2772375524003228",
              note: "Quick developments in ML and sensing for affordable yield estimation.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is a good target MAPE for field-level yield prediction?",
              options: ["<1%", "<10%", "<30%", "<50%"],
              answerIndex: 1,
            },
            {
              question: "Which data source is NOT commonly used for ML yield prediction?",
              options: ["Satellite imagery", "Social media posts", "Soil sensor data", "Weather data"],
              answerIndex: 1,
            },
            {
              question: "Why should RMSE and MAPE be reported together?",
              options: [
                "They measure the same thing",
                "R² can be misleading without knowing the actual error magnitude — both context and scale matter",
                "It's a regulatory requirement",
                "RMSE is always more important than MAPE",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the financial benefit of a 5% improvement in yield forecast accuracy for a 1,000-acre corn farm?",
              options: [
                "$500/year",
                "$5,000/year",
                "$45,000/year through better marketing timing",
                "$500,000/year",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Weather Data & Climate Features",
      objectives: [
        "Remember — list the weather features that drive yield.",
        "Understand — explain how growing degree days and stress indices capture weather effects.",
        "Apply — engineer weather features from daily climate records.",
        "Analyze — identify the weather window that matters most for a crop.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Weather: The Dominant Factor in Crop Yield\nWeather accounts for 50-70% of year-to-year yield variation. Understanding how to collect, process, and engineer weather features for ML models is the single most important step in building accurate yield predictions.\n\nEssential Weather Variables:\n- Temperature: Daily maximum and minimum (°C)\n- Precipitation: Daily total (mm), frequency, and intensity\n- Solar radiation: Daily total (MJ/m²/day) — drives photosynthesis\n- Relative humidity: Daily average (%) — affects disease risk and ET\n- Wind speed: Daily average (m/s) — affects ET and lodging risk\n- Growing Degree Days (GDD): Temperature accumulation tracking crop development\n- Reference evapotranspiration (ET₀): Calculated from weather — indicates water demand\n\nGrowing Degree Days (GDD) — The Biological Clock:\n- Formula: GDD = Σ max(0, (Tmax + Tmin)/2 - Tbase)\n- Base temperature: 10°C for corn, wheat, soybeans; 5°C for cool-season crops\n- Example: If Tmax=28°C and Tmin=15°C → GDD = (28+15)/2 - 10 = 11.5°C·days\n- GDD tracks crop development more accurately than calendar days\n- Corn requires ~2,700 GDD from planting to maturity (varies by hybrid)\n- Wheat requires ~2,100 GDD from planting to harvest\n\nCritical Period Analysis — When Weather Matters Most:\nDifferent growth stages have dramatically different weather sensitivities:\n- Corn: Most sensitive during tasseling/silking (V14-R2) — 1 day of 35°C+ during pollination can reduce yield 1-3%\n- Soybeans: Most sensitive during pod fill (R3-R6) — drought during this period reduces seed size\n- Wheat: Most sensitive during grain fill (anthesis to maturity) — heat stress causes shriveled grain\n- Rice: Most sensitive during flowering — nighttime temperatures >27°C reduce pollination\n\nWeather Feature Engineering:\n1. Cumulative GDD at each growth stage (tracks development rate)\n2. Drought stress index: Σ(max(0, ET₀ - precipitation)) during critical period\n3. Frost days during sensitive periods (days with Tmin < 0°C)\n4. Days above threshold (e.g., days >35°C during pollination)\n5. Wet/dry spell lengths (consecutive days with/without rain)\n6. Weather variability: Standard deviation of daily temperature within month\n7. Heat unit accumulation rate (GDD per day — faster = more stress)\n8. Last frost date and first frost date (growing season length)\n\nWeather Data Sources:\n- NOAA ISD/NCEI: US weather stations, hourly/daily, free\n- ERA5 (ECMWF): Global reanalysis, 0.25° resolution, 1979-present, free\n- Open-Meteo: Free API, global coverage, multiple models\n- NASA POWER: Global, daily/monthly, solar radiation + meteorological\n- National services: Met Office (UK), DWD (Germany), etc.\n- On-farm: Personal weather stations ($200-2,000) for hyperlocal data`,
        },
        {
          type: "video",
          caption: "Machine learning models for weather-based yield prediction.",
          summary: "A lesson on machine learning models for weather-based yield prediction. It shows which weather features matter and how models use them.",
          url: "https://www.youtube.com/watch?v=ujGxmYP9JXM",
        },
        {
          type: "paragraph",
          text: `Weather Data Processing\nData Quality Challenges:\n- Missing data: Stations go offline, sensors fail — need interpolation or neighbor station data\n- Inconsistent records: Station moves, instruments change, observer changes\n- Microclimate variation: Valley floors, hillsides, near water — weather varies across a farm\n- Reanalysis vs. observed: ERA5 is gap-free but smoothed; station data is accurate but patchy\n\nProcessing Steps:\n1. Download daily data for all stations within 50km of field\n2. Quality control: Flag extreme values (>50°C, negative precipitation), fill gaps\n3. Interpolate to field location using inverse distance weighting or kriging\n4. Calculate derived variables: GDD, ET₀, stress indices\n5. Aggregate to weekly or bi-weekly means (reduce noise, capture trends)\n6. Create lag features: Weather from 1, 2, 3 weeks prior (crop response delay)\n7. Create critical-period features: Weather during V6-R2 for corn, etc.\n\nLag Effects — Crops Don't Respond Instantly:\n- Drought today affects yield 2-4 weeks later (during grain fill)\n- Heat stress during pollination reduces yield immediately\n- Rainfall has cumulative effects over weeks, not just daily\n- Feature engineering should include 1-4 week lags for temperature and precipitation\n\nSpatial Resolution Matters:\n- On-farm weather station: Most accurate for that specific location\n- Gridded reanalysis (ERA5, 25km): Captures regional patterns, misses local variation\n- Blending approaches: Use reanalysis for gaps, on-farm for calibration\n- Key insight: A 5km difference in weather station location can mean 20-30mm different rainfall in convective storms`,
        },
        {
          type: "note",
          tone: "info",
          text: "For field-level yield prediction, on-farm weather data is always superior to gridded reanalysis. A $200 weather station with daily logging pays for itself immediately in prediction accuracy. If you must use gridded data, ERA5 is the gold standard for global coverage with consistent quality.",
        },
        {
          type: "code",
          text: `WEATHER FEATURE ENGINEERING REFERENCE
=======================================

GDD Calculation Examples (Corn, Tbase = 10°C):
  Day 1: Tmax=28°C, Tmin=15°C → GDD = (28+15)/2-10 = 11.5
  Day 2: Tmax=32°C, Tmin=18°C → GDD = (32+18)/2-10 = 15.0
  Day 3: Tmax=25°C, Tmin=12°C → GDD = (25+12)/2-10 = 8.5
  3-day cumulative: 35.0 GDD

Corn Development by GDD (Hybrid 110-day):
  V6 (6-leaf):       475 GDD
  V12 (12-leaf):     1,135 GDD
  VT (tassel):       1,465 GDD
  R1 (silking):      1,585 GDD   ← CRITICAL PERIOD
  R3 (milk):         1,985 GDD
  R5 (dent):         2,445 GDD
  R6 (maturity):     2,700 GDD

Critical Weather Stress Thresholds:
  Corn pollination:    >35°C for 1+ days → 1-3% yield loss per day
  Corn grain fill:     >32°C for 3+ days → reduced test weight
  Soybean pod fill:    Drought (<5mm/week for 2+ weeks) → 10-20% loss
  Wheat grain fill:    >35°C for 2+ days → shriveled grain, 5-15% loss
  Rice flowering:      >27°C night → reduced pollination, 10-25% loss

Drought Stress Index:
  CWSI = Σ(max(0, ET₀ - Precipitation)) during critical period
  CWSI = 0-10:   No stress
  CWSI = 10-30:  Mild stress (5-10% yield reduction)
  CWSI = 30-60:  Moderate stress (10-25% yield reduction)
  CWSI > 60:     Severe stress (>25% yield reduction)

Feature Importance for Corn Yield Prediction:
  1. Weather during silking (R1):     25-35% importance
  2. NDVI at reproductive stage:      20-30%
  3. Cumulative GDD:                  10-15%
  4. Soil organic matter:              5-10%
  5. Planting date:                    5-8%
  6. Total season precipitation:       5-10%
  7. Previous year yield:              3-5%`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Agu Advisor - ML Crop Yield Models Based on Meteorological Features",
              url: "https://journals.ametsoc.org/view/journals/aies/1/4/AIES-D-22-0002.1.xml",
              note: "Combining in-season imageries with meteorological and survey data.",
            },
            {
              label: "EOS - Satellite Time Series: Detecting Trend and Seasonal Change",
              url: "https://eos.com/blog/satellite-time-series/",
              note: "Using time series of satellite images for agricultural monitoring.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is Growing Degree Days (GDD) and why is it used in yield prediction?",
              options: [
                "A measure of soil moisture content",
                "The number of sunny days during the growing season",
                "A measure of total rainfall during the season",
                "Temperature accumulation that tracks crop development stages more accurately than calendar days",
              ],
              answerIndex: 3,
            },
            {
              question: "For corn, which growth stage is MOST sensitive to weather stress?",
              options: [
                "Tasseling/Silking (V14-R2) — 1 day of 35°C+ during pollination can reduce yield 1-3%",
                "Maturity (R6) — last two weeks before harvest",
                "Leaf development (V6) — early vegetative growth",
                "Emergence (VE) — first two weeks after planting",
              ],
              answerIndex: 0,
            },
            {
              question: "Why should weather features include 1-4 week lag effects?",
              options: [
                "Crops respond to weather instantly with no delay",
                "Crops show delayed responses to weather — drought today affects yield 2-4 weeks later during grain fill",
                "Lag effects are purely statistical artifacts",
                "Lag features reduce model training time",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the primary advantage of on-farm weather stations over gridded reanalysis data?",
              options: [
                "Gridded data is always inaccurate",
                "On-farm stations are cheaper",
                "On-farm stations capture hyperlocal conditions — a 5km difference in location can mean 20-30mm different rainfall",
                "On-farm stations have better historical records",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Soil Data & Field Characteristics",
      objectives: [
        "Remember — list the soil properties used in yield models.",
        "Understand — explain how soil and terrain modulate weather effects.",
        "Apply — prepare soil and terrain features for a model.",
        "Analyze — interpret which soil features explain yield variation.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Soil: The Yield Potential Foundation\nSoil determines the maximum yield potential for a field. Weather and management determine how much of that potential is realized. Incorporating soil data into ML models provides essential baseline context that explains field-to-field yield differences.\n\nKey Soil Properties for Yield Prediction:\n- Texture (sand/silt/clay %): Determines water-holding capacity, drainage, and root growth\n- Organic matter (OM): 1% increase = 20,000 gallons more available water per acre\n- pH: Affects nutrient availability — most crops optimal at 6.0-7.0\n- Cation Exchange Capacity (CEC): Soil's ability to hold and release nutrients\n- Available Water Capacity (AWC): Plant-available water between field capacity and wilting point\n- Bulk density: Indicates compaction — >1.6 g/cm³ restricts root growth\n- Drainage class: Well-drained, moderately well, somewhat poorly, poorly drained\n- Nutrient levels: Nitrogen (N), Phosphorus (P), Potassium (K), and micronutrients\n\nSoil Data Sources:\n- USDA SSURGO/gSSURGO: US field-level soil maps, free, 1:12,000-1:24,000 scale\n- ISRIC SoilGrids: Global 250m resolution, machine learning predictions, free\n- EC (Electrical Conductivity) surveys: Within-field variability maps, 1-5m resolution\n  - EC maps correlate with texture, OM, moisture — excellent predictor of yield zones\n  - Equipment: Veris 3100 ($30,000-50,000) or contracted service ($5-10/acre)\n- Laboratory analysis: Gold standard accuracy, $15-50 per sample\n  - Grid sampling: 1 sample per 2-5 acres for precision management\n  - Zone sampling: 1 sample per management zone\n- Proximal sensing: NIR/MIR spectroscopy ($3-8/sample, 2,000+ samples/day)\n\nSpatial Variability — Within-Field Differences:\n- Soil properties can vary dramatically across a single field\n- Within-field yield variation: 30-60% coefficient of variation is common\n- Sources: Topography, drainage patterns, historical management, geological deposits\n- High-resolution soil maps (EC, grid sampling) capture this variation\n- ML models with spatial soil features predict yield 15-25% more accurately than models using only field-average soil data\n\nSoil-Weather Interaction — The Key Insight:\n- Sandy soils: Low AWC, need frequent rain — vulnerable to short droughts\n- Clay soils: High AWC, buffer short droughts but may waterlog\n- Loam soils: Best balance — moderate AWC, good drainage\n- Same rainfall event produces very different outcomes depending on soil type\n- Modeling this interaction (soil × weather features) dramatically improves predictions`,
        },
        {
          type: "video",
          caption: "Crop yield prediction with Python using crop, soil and weather data.",
          summary: "Part two of a crop yield prediction tutorial with Python. It combines crop, soil, and weather data with AquaCrop, Google Earth Engine, and machine learning.",
          url: "https://www.youtube.com/watch?v=IeRz9hfpd8Q",
        },
        {
          type: "paragraph",
          text: `Feature Engineering from Soil Data\nTransforming raw soil measurements into predictive features for ML models:\n\n1. Available Water Capacity (AWC) = Field Capacity - Wilting Point\n   - Sandy loam: 100-150mm/m, Silty clay: 150-200mm/m\n   - Higher AWC = more drought tolerance = higher yield stability\n\n2. Root Zone Depth: Maximum depth where roots can access water/nutrients\n   - Shallow (<60cm): Limited drought tolerance\n   - Deep (>120cm): Good drought buffering\n\n3. Soil Fertility Index: Composite score combining N, P, K, pH, and CEC\n   - Normalize each to 0-1 scale, then average\n   - Captures overall nutrient availability\n\n4. Drainage Score: Ordinal encoding (1=poorly drained to 5=excessively drained)\n   - Poor drainage = waterlogging risk, delayed planting\n   - Excessive drainage = leaching risk, drought vulnerability\n\n5. Organic Matter Trend: Increasing, stable, or decreasing OM over time\n   - Increasing OM improves water-holding capacity and fertility\n   - Declining OM signals degradation and reduced yield potential\n\n6. Soil-Weather Interaction Features:\n   - AWC × Drought Index: How soil buffers or amplifies weather stress\n   - Drainage × Precipitation: Waterlogging risk during wet periods\n   - Texture × Temperature: Sandy soils heat up faster, clay soils retain cold\n\n7. Compaction Risk: Bulk density >1.5 g/cm³ (sandy) or >1.4 g/cm³ (clay)\n   - Restricts root growth, reduces water/nutrient uptake\n   - Often correlates with yield-limiting zones in fields\n\nPractical Soil Sampling Strategy:\n- Minimum: 1 composite sample per 5 acres (15-20 cores per sample)\n- Better: Grid sampling at 2.5-acre resolution ($15-25/sample)\n- Best: Zone sampling based on EC map + historical yield ($10-15/sample)\n- Frequency: Every 3-4 years for nutrients, every 5-7 years for texture/OM`,
        },
        {
          type: "note",
          tone: "info",
          text: "EC (Electrical Conductivity) mapping is the single most cost-effective tool for understanding within-field soil variability. A $5-10/acre EC survey reveals texture, drainage, and OM patterns that explain 40-60% of yield variability — making it an invaluable input for ML yield models.",
        },
        {
          type: "code",
          text: `SOIL DATA & FIELD CHARACTERISTICS REFERENCE
=============================================

Soil Texture & Water-Holding Capacity:
┌────────────────┬───────────┬───────────┬───────────┐\n│ Texture        │ AWC (mm/m)│ Drainage  │Drought Tol│\n├────────────────┼───────────┼───────────┼───────────┤\n│ Sand           │ 50-100    │ Excessive │ Very Low  │\n│ Sandy loam     │ 100-150   │ Well      │ Low-Medium│\n│ Loam           │ 150-200   │ Well      │ Medium    │\n│ Silt loam      │ 175-225   │ Mod. well │ Medium-High│\n│ Clay loam      │ 175-225   │ Mod. poor │ High      │\n│ Silty clay     │ 150-200   │ Poor      │ High      │\n│ Clay           │ 125-175   │ Very poor │ Medium    │\n└────────────────┴───────────┴───────────┴───────────┘

SSURGO Data Properties Available:
  sandtotal_r:    Total sand percentage
  silttotal_r:    Total silt percentage
  claytotal_r:    Total clay percentage
  om_r:           Organic matter percentage
  ph1to1h2o_r:    pH (1:1 water)
  cec7_r:         Cation exchange capacity
  awctotal_r:     Available water capacity (cm/cm)
  defaultclasses: Drainage class (1-6)
  muaggatt:       Map unit aggregate attributes

Feature Engineering from Soil Data:
  fertility_index = normalize(N) × normalize(P) × normalize(K) × normalize(pH)
  drought_tolerance = awc × drainage_score
  compaction_risk = 1 if bulk_density > threshold else 0
  soil_x_drought = awc × (ET0 - precipitation)  ← interaction feature

EC Survey Cost-Benefit:
  EC survey cost:           $5-10/acre (contracted)
  EC survey cost:           $30,000-50,000 (own Veris 3100)
  Yield zone accuracy:      40-60% of variability explained
  VRA prescription value:   $15-40/acre savings
  ROI:                      2-5× first year for 500+ acres`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "SoilWeb - UC Davis",
              url: "https://soilweb.ucdavis.edu/",
              note: "Soil series and texture lookup for field characterization.",
            },
            {
              label: "ISRIC/SoilGrids - Global 250m soil property maps",
              url: "https://soilgrids.org/",
              note: "Open global soil data for feature engineering in yield models.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why is within-field soil variability important for yield prediction?",
              options: [
                "It makes predictions less accurate",
                "Only soil texture varies within fields",
                "It isn't important — field-average values are sufficient",
                "Different parts of a field have different yield potentials based on soil properties — within-field variability often exceeds between-field variability",
              ],
              answerIndex: 3,
            },
            {
              question: "What does Available Water Capacity (AWC) represent?",
              options: [
                "Plant-available water between field capacity and wilting point — determines drought tolerance",
                "Annual rainfall at the field location",
                "Irrigation water applied during the season",
                "Total water in the soil",
              ],
              answerIndex: 0,
            },
            {
              question: "Why is EC (Electrical Conductivity) mapping considered the most cost-effective soil survey tool?",
              options: [
                "It measures all soil properties simultaneously",
                "A $5-10/acre survey reveals texture, drainage, and OM patterns that explain 40-60% of yield variability",
                "EC maps are required by law",
                "EC is the only measurement that matters for yield",
              ],
              answerIndex: 1,
            },
            {
              question: "How does the soil-weather interaction improve yield prediction accuracy?",
              options: [
                "Soil-weather interactions only matter for irrigated farms",
                "It eliminates the need for weather data",
                "Sandy soils amplify drought while clay soils buffer it — the same rainfall event produces very different outcomes depending on soil type",
                "Soil interactions reduce model complexity",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Remote Sensing Features for Yield Models",
      objectives: [
        "Remember — describe the remote sensing inputs to yield models.",
        "Understand — explain how vegetation indices track crop development.",
        "Apply — compute seasonal index summaries for model input.",
        "Evaluate — judge when remote sensing adds predictive value.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Remote Sensing: Real-Time Crop Health Data\nSatellite and drone imagery provides spatially explicit crop health data throughout the growing season — the most dynamic input for yield prediction models. While soil sets the potential and weather drives growth, remote sensing captures the actual crop response in real time.\n\nVegetation Index Time Series — The Growth Curve:\n- NDVI trajectory over the season captures crop growth dynamics\n- Each observation = one data point in the temporal profile\n- Key features extracted from time series:\n  1. Maximum NDVI value (peak vigor indicator)\n  2. Rate of green-up (spring growth speed)\n  3. Peak timing (days from planting to peak NDVI)\n  4. Rate of senescence (how quickly crop yellows/dies)\n  5. Area under the NDVI curve (AUC — total photosynthetic activity)\n  6. NDVI at specific growth stages (vegetative, reproductive, grain fill)\n  7. NDVI stability (standard deviation — consistent growth vs variable)\n\nSeasonal Decomposition:\n- Break NDVI time series into three components:\n  - Trend: Overall vigor direction (up = healthy, down = stressed)\n  - Seasonal: Normal growth pattern for that crop/region\n  - Residuals: Anomalies — where actual differs from expected\n- Residual analysis reveals stress events invisible in raw NDVI\n- Large negative residual = something unusual happened (disease, drought, pest)\n\nCritical Window Features:\n- Extract NDVI statistics during agronomically important periods:\n  - Vegetative growth (V6-V12 for corn): canopy development rate\n  - Reproductive stage (R1-R3): often HIGHEST correlation with final yield\n  - Grain fill (R3-R5): late-season health determines kernel weight\n- NDVI during reproductive stage typically has 0.7-0.9 correlation with yield\n\nTexture Features from Imagery:\n- Gray-Level Co-occurrence Matrix (GLCM) captures spatial patterns:\n  - Contrast: Variation in pixel intensity (heterogeneity indicator)\n  - Correlation: Linear dependency of pixel pairs (structure regularity)\n  - Entropy: Randomness/disorder (canopy gap indicator)\n  - Homogeneity: Closeness of distribution to diagonal (uniformity)\n- These features capture plant density, canopy gaps, and stress patterns not visible in spectral indices alone\n\nMulti-Source Fusion:\n- Satellite: Large area coverage, moderate resolution (10-30m), regular revisit\n- Drone: Small area coverage, high resolution (1-5cm), on-demand\n- Ground sensors: Point data, continuous measurement, highest accuracy\n- Fusion strategies:\n  - Early fusion: Combine raw data before analysis\n  - Late fusion: Analyze each source separately, combine predictions\n  - Attention-based fusion: Learn optimal weighting of each source\n- Fusion typically improves accuracy 5-15% over single-source models`,
        },
        {
          type: "video",
          caption: "Watch: Crop Yield Prediction with Remote Sensing Data in Google Earth Engine \u2014 building remote-sensing features for yield models.",
          summary: "A Google Earth Engine tutorial on building remote-sensing features for yield models. It shows how satellite data is turned into model inputs.",
          url: "https://www.youtube.com/watch?v=ycCHcvHs2kw",
        },
        {
          type: "paragraph",
          text: `Practical Remote Sensing Feature Engineering\nBuilding a Complete NDVI Feature Set:\n1. Raw NDVI values at each observation date (10-20 features)\n2. Maximum NDVI across the season (1 feature)\n3. Mean NDVI during vegetative stage (1 feature)\n4. Mean NDVI during reproductive stage (1 feature — often most important)\n5. Mean NDVI during grain fill (1 feature)\n6. NDVI at planting + 30 days (1 feature — early vigor)\n7. NDVI rate of change (slope of green-up) (1 feature)\n8. Days to peak NDVI from planting (1 feature)\n9. Area under NDVI curve (AUC) (1 feature)\n10. NDVI standard deviation (variability measure) (1 feature)\n11. Early-season NDVI (first 3 observations) (1 feature)\n12. Late-season NDVI (last 3 observations) (1 feature)\n13. NDVI at silking specifically (if growth stage data available) (1 feature)\n14. NDVI residual from 3-year baseline (anomaly measure) (1 feature)\n15-20. Same features for NDRE, EVI, or NDWI if multispectral data available\n\nCloud Gap-Filling Strategies:\n- Median compositing: Take median NDVI across 30-day window\n- Savitzky-Golay smoothing: Fit polynomial to observations, interpolate gaps\n- Whittaker smoother: Balance fidelity and smoothness\n- Gaussian process regression: Probabilistic interpolation with uncertainty\n- Linear interpolation: Simple but loses curve shape information\n\nData Source Selection by Scale:\n- Field-level (<100 acres): Drone multispectral (1-5cm GSD)\n- Farm-level (100-5,000 acres): Sentinel-2 (10m) + Planet (3m)\n- Regional (5,000-100,000 acres): Sentinel-2 (10m) or Landsat (30m)\n- National/Global: MODIS (250m) or Landsat (30m)`,
        },
        {
          type: "note",
          tone: "info",
          text: "NDVI during the reproductive stage (silking for corn, flowering for soybeans) consistently shows the highest correlation with final yield (r = 0.7-0.9). If you can only extract one remote sensing feature, make it NDVI during the reproductive period.",
        },
        {
          type: "code",
          text: `REMOTE SENSING FEATURES FOR YIELD MODELS
===========================================

NDVI Feature Extraction (Corn Example):
┌───────────────────────┬──────────────┬────────────┐\n│ Feature               │ Growth Stage │ Correlation│\n│                       │              │ with Yield │\n├───────────────────────┼──────────────┼────────────┤\n│ Max NDVI              │ Any          │ 0.65-0.80  │\n│ NDVI at V6            │ Vegetative   │ 0.40-0.55  │\n│ NDVI at VT (tassel)   │ Reproductive │ 0.70-0.85  │\n│ NDVI at R1 (silk)     │ Reproductive │ 0.75-0.90  │← BEST\n│ NDVI at R3 (milk)     │ Grain fill   │ 0.65-0.80  │\n│ NDVI at R5 (dent)     │ Late grain   │ 0.50-0.65  │\n│ NDVI green-up rate    │ Early season │ 0.35-0.50  │\n│ Days to peak NDVI     │ Any          │ 0.30-0.45  │\n│ AUC (area under curve)│ Full season  │ 0.70-0.85  │\n│ NDVI variability      │ Full season  │ 0.25-0.40  │\n│ NDVI anomaly (vs 3yr) │ Any          │ 0.55-0.70  │\n└───────────────────────┴──────────────┴────────────┘

Cloud Gap-Filling Comparison:
  Median composite:    Simple, robust, loses temporal detail
  Savitzky-Golay:      Best for preserving curve shape
  Whittaker smoother:  Good balance of fidelity and smoothness
  Gaussian process:    Probabilistic, provides uncertainty estimates
  Linear interpolation: Fastest, least accurate for curved data

Multi-Source Data Fusion Benefits:
  Satellite only:                    R² = 0.72-0.80
  Drone only:                        R² = 0.78-0.85
  Satellite + drone fusion:          R² = 0.82-0.88
  All sources (sat+drone+ground):    R² = 0.85-0.92
  → Fusion improves 5-15% over single source

Remote Sensing Feature Engineering Pipeline:
  1. Download Sentinel-2 imagery (5-day intervals)
  2. Apply cloud mask (s2cloudless)
  3. Calculate NDVI, NDRE, EVI for each date
  4. Smooth time series (Savitzky-Golay)
  5. Extract features at growth stages (if available)
  6. Calculate AUC, max, mean, std across season
  7. Compute residuals vs 3-year baseline
  8. Add all features to ML model feature matrix`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Planet - Satellite Data Time Series for Agriculture",
              url: "https://www.planet.com/pulse/seeing-signal-through-the-noise-using-satellite-data-time-series-for-agriculture/",
              note: "High-frequency observations as yield-prediction features.",
            },
            {
              label: "Karmakar 2024 - Crop monitoring by multimodal remote sensing",
              url: "https://www.sciencedirect.com/science/article/pii/S2352938523001751",
              note: "Optical-radar fusion for cropland features in prediction models.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Which NDVI feature often has the highest correlation with final crop yield?",
              options: [
                "NDVI after harvest",
                "NDVI at planting date",
                "Maximum NDVI during vegetative stage",
                "NDVI during reproductive stage (silking/flowering) — r = 0.75-0.90",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the benefit of fusing satellite and drone imagery for yield prediction?",
              options: [
                "Combines large-area satellite coverage with high-resolution drone detail — improves R² by 5-15% over single source",
                "Eliminates the need for ground truth data",
                "Fusion only works in clear weather",
                "Reduces the cost of data collection",
              ],
              answerIndex: 0,
            },
            {
              question: "What does the 'Area Under the NDVI Curve' (AUC) represent?",
              options: [
                "The maximum height of the crop",
                "Total cumulative photosynthetic activity over the entire growing season",
                "The date when NDVI peaked",
                "The number of cloud-free observations",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is seasonal decomposition of NDVI time series useful?",
              options: [
                "It converts NDVI to temperature data",
                "It increases spatial resolution of imagery",
                "It separates normal growth patterns from anomalies — residuals reveal stress events invisible in raw NDVI",
                "It reduces the number of satellite images needed",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Building ML Yield Prediction Models",
      objectives: [
        "Remember — list the model families used for yield prediction.",
        "Understand — explain how validation prevents overconfident yield forecasts.",
        "Apply — train and validate a simple yield model on real data.",
        "Analyze — read error metrics and feature importance.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Building Practical ML Yield Models\nThis module covers the end-to-end implementation of ML models for yield prediction — from data preparation through model selection, training, validation, and deployment.\n\nData Preparation Pipeline:\n1. Data merging: Join weather, soil, remote sensing, and management data by location (lat/lon) and time (date/GDD)\n2. Missing value handling:\n   - <5% missing: Drop rows (minimal impact)\n   - 5-20% missing: Impute with median/mean or KNN imputation\n   - >20% missing: Consider dropping feature or using models that handle missing data (XGBoost)\n3. Feature normalization: StandardScaler for distance-based models (KNN, SVM); not needed for tree-based models\n4. Temporal train/test split: Train on years 1-N, test on year N+1 (never random splits!)\n5. Spatial cross-validation: Leave-one-field-out or leave-one-region-out to prevent spatial leakage\n\nModel Selection Guide:\n- Random Forest:\n  - Pros: Robust, handles non-linearity, feature importance built-in, resistant to outliers\n  - Cons: Can overfit with deep trees, limited extrapolation\n  - Best for: Starting point, interpretability, small-medium datasets\n  - Hyperparameters: n_estimators (100-500), max_depth (5-20), min_samples_leaf (5-50)\n\n- XGBoost/LightGBM:\n  - Pros: State-of-the-art for tabular data, fast training, handles missing data natively\n  - Cons: Prone to overfitting with too many iterations, requires careful tuning\n  - Best for: Maximum accuracy on structured/tabular data\n  - Hyperparameters: learning_rate (0.01-0.3), max_depth (3-10), subsample (0.6-1.0)\n\n- Neural Networks (MLP, LSTM):\n  - Pros: Captures complex interactions, works well with sequential data (LSTM)\n  - Cons: Needs more data, less interpretable, longer training time\n  - Best for: Large datasets (>10,000 samples), temporal patterns, multi-source fusion\n\n- Ensemble (Stacking/Blending):\n  - Pros: Most robust, combines strengths of multiple models\n  - Cons: More complex to deploy and maintain\n  - Best for: Production systems where accuracy is critical\n\nHyperparameter Tuning:\n- Bayesian optimization (Optuna, Hyperopt): Most efficient search\n- Random search: Better than grid search for same budget\n- Key principle: Tune fewer parameters first (learning_rate, n_estimators), then fine-tune\n\nValidation Strategy — Critical for Agriculture:\n- NEVER use random train/test splits (temporal/spatial autocorrelation causes leakage)\n- Time-series CV: Train on years 1-N, test on year N+1, roll forward\n- Spatial CV: Leave one field/region out, test on held-out geography\n- Combined: Leave-one-year-and-region-out for robust evaluation`,
        },
        {
          type: "video",
          caption: "Watch: Project 23 \u2014 Crop Yield Prediction Using Machine Learning, an end-to-end walkthrough.",
          summary: "An end-to-end walkthrough of a crop yield prediction project using machine learning. It covers data, model building, and results.",
          url: "https://www.youtube.com/watch?v=LEnjAR6AwOo",
        },
        {
          type: "paragraph",
          text: `Model Interpretability — Building Trust with Farmers\nSHAP (SHapley Additive exPlanations) Values:\n- Show how much each feature contributes to each individual prediction\n- Positive SHAP value: Feature pushed yield prediction higher\n- Negative SHAP value: Feature pushed yield prediction lower\n- Global importance: Average absolute SHAP value across all predictions\n- Local explanation: Why THIS field got THIS prediction\n\nExample Interpretation:\n- "This field is predicted to yield 185 bu/acre (above average)"\n- SHAP analysis shows:\n  - NDVI at silking: +12 bu (healthy crop during critical period)\n  - Precipitation: +8 bu (adequate rainfall during grain fill)\n  - Soil OM: +5 bu (high organic matter, good water holding)\n  - Late planting: -8 bu (planted 2 weeks late, shorter growing season)\n  - High temperature: -6 bu (heat stress during pollination)\n- This level of explanation builds farmer trust and provides agronomic insights\n\nLIME (Local Interpretable Model-agnostic Explanations):\n- Explains individual predictions by approximating the model locally\n- Shows which features matter most for a SPECIFIC field's prediction\n- Useful for troubleshooting: "Why did the model predict low yield for this field?"\n\nDeployment Architecture:\n1. Package trained model (pickle, ONNX, or SavedModel format)\n2. Create REST API (FastAPI or Flask) for real-time predictions\n3. Schedule batch predictions (weekly or at key growth stages)\n4. Build farmer-facing dashboard (Streamlit, React, or mobile app)\n5. Integrate with farm management software (export predictions)\n6. Set up monitoring: data drift detection, performance degradation alerts\n7. Annual retraining with new season's data\n\nFarmer Dashboard Features:\n- Field-level yield predictions with confidence intervals\n- Historical yield comparison (predicted vs actual for previous years)\n- Feature importance: "Why this prediction?" (SHAP-based)\n- Scenario analysis: "What if we had planted 2 weeks earlier?"\n- Risk assessment: Probability of yield below/above threshold`,
        },
        {
          type: "note",
          tone: "warn",
          text: "The most common ML mistake in yield prediction is using random train/test splits. Because adjacent years and nearby fields are correlated, random splits leak information and overestimate model accuracy by 10-20%. Always use temporal or spatial cross-validation for honest evaluation.",
        },
        {
          type: "code",
          text: `ML YIELD MODEL BUILDING REFERENCE
====================================

Model Selection Decision Tree:
  Small dataset (<500 samples) → Random Forest or XGBoost
  Medium dataset (500-5,000) → XGBoost/LightGBM
  Large dataset (>5,000) → Try Neural Networks + XGBoost ensemble
  Temporal patterns → LSTM or Transformer
  Need interpretability → Random Forest + SHAP
  Maximum accuracy → Stacking ensemble (RF + XGBoost + NN)

XGBoost Hyperparameter Tuning Spaces:
  learning_rate:    0.01-0.3 (log uniform)
  max_depth:        3-10 (int uniform)
  n_estimators:     100-1000 (int)
  subsample:        0.6-1.0 (uniform)
  colsample_bytree: 0.6-1.0 (uniform)
  min_child_weight: 1-10 (int uniform)
  gamma:            0-5 (uniform)

Validation Strategy Comparison:
┌──────────────────┬────────────┬────────────┬──────────┐\n│ Method           │ Leakage    │ Realism    │ Best For │\n│                  │ Risk       │            │          │\n├──────────────────┼────────────┼────────────┼──────────┤\n│ Random split     │ HIGH ⚠️    │ Low        │ Never    │\n│ Temporal CV      │ None       │ High       │ Standard │\n│ Spatial CV       │ None       │ High       │ Multi-   │\n│                  │            │            │ field    │\n│ Leave-one-year   │ None       │ Very high  │ Robust   │\n│ Combined (spatio │ None       │ Highest    │ Production│\n│ +temporal)       │            │            │          │\n└──────────────────┴────────────┴────────────┴──────────┘

SHAP Interpretation Guide:
  Feature: NDVI at silking
    SHAP = +15 bu/acre → Healthy crop during critical period
    SHAP = -10 bu/acre → Stressed crop during critical period

  Feature: Precipitation (grain fill)
    SHAP = +8 bu/acre → Adequate moisture during kernel fill
    SHAP = -12 bu/acre → Drought stress during grain fill

  Feature: Planting date
    SHAP = +5 bu/acre → Early planting (optimal window)
    SHAP = -8 bu/acre → Late planting (shortened season)

Deployment Checklist:
  □ Model serialized (pickle/ONNX/SavedModel)
  □ REST API endpoint functional (FastAPI/Flask)
  □ Batch prediction scheduler running (weekly/daily)
  □ Farmer dashboard deployed (Streamlit/React)
  □ Confidence intervals on all predictions
  □ SHAP explanations available for each field
  □ Data drift monitoring active
  □ Annual retraining pipeline scheduled`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UF/IFAS AE571 - AI approaches to yield prediction",
              url: "https://ask.ifas.ufl.edu/publication/AE571",
              note: "ML model selection and evaluation for yield forecasting.",
            },
            {
              label: "GitHub - Crop yield prediction using weather and NDVI",
              url: "https://github.com/abhiwagh95/Crop-yield-prediction-using-weather-data-and-NDVI-time-series",
              note: "End-to-end pipeline: historical production + weather + NDVI + ML.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why should you NEVER use random train/test splits for agricultural yield prediction?",
              options: [
                "Random splits require more memory",
                "Models don't work with random splits",
                "Random splits are too slow to compute",
                "Temporal and spatial autocorrelation causes data leakage — nearby years/fields are correlated, inflating apparent accuracy by 10-20%",
              ],
              answerIndex: 3,
            },
            {
              question: "What tool provides both global and local explanations for individual yield predictions?",
              options: [
                "SHAP values show how each feature contributes to each prediction",
                "Matplotlib for visualization only",
                "Pandas for data manipulation",
                "NumPy for numerical computation",
              ],
              answerIndex: 0,
            },
            {
              question: "For tabular agricultural data (weather, soil, management), which model typically achieves the highest accuracy?",
              options: [
                "Linear regression",
                "XGBoost or LightGBM — state-of-the-art for structured/tabular data",
                "K-Nearest Neighbors",
                "Naive Bayes",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is SHAP analysis valuable for farmer-facing yield prediction tools?",
              options: [
                "It's required by regulations",
                "It makes models run faster",
                "It explains WHY the model makes each prediction, building trust and revealing agronomic insights farmers can act on",
                "It eliminates the need for validation",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Advanced Techniques & Real-World Deployment",
      objectives: [
        "Remember — list the advanced approaches: ensembles, deep learning, and hybrids.",
        "Understand — explain how forecast updates improve through the season.",
        "Apply — design a deployment that updates forecasts as the season unfolds.",
        "Create — propose a yield forecasting service with its uncertainty communicated.",
      ],
      content: [
        {
          type: "paragraph",
          text: `Advanced Modeling Techniques\nDeep Learning for Yield Prediction:\n- LSTM (Long Short-Term Memory): Processes NDVI time series directly, learning temporal patterns without manual feature engineering\n  - Input: Sequence of NDVI/weather values over time\n  - Learns: Growth rate changes, stress responses, seasonal patterns\n  - Advantage: No need to hand-craft features — model discovers them\n  - Disadvantage: Needs more data (1,000+ field-years), less interpretable\n\n- Convolutional LSTM: Handles spatio-temporal satellite data\n  - Processes sequences of satellite image patches\n  - Captures both spatial patterns and temporal changes\n  - Application: Predict yield from multi-date satellite image stacks\n\n- Vision Transformers (ViT): Process satellite image patches as "tokens"\n  - Attention mechanism learns which image regions are most predictive\n  - State-of-the-art for image-based yield prediction\n  - Requires large datasets for training\n\nTransfer Learning — Leveraging Knowledge from Data-Rich Regions:\n- Pre-train model on large dataset (e.g., US Corn Belt: 100,000+ fields)\n- Fine-tune on target region with limited data (e.g., East Africa: 500 fields)\n- Benefits: Accurate predictions with 10-20 labeled fields instead of 1,000+\n- Foundation models: SatCLIP, Prithvi — pre-trained on massive satellite archives\n- Few-shot learning: Prototypical networks for yield prediction with minimal data\n\nUncertainty Quantification — Knowing What You Don't Know:\n- Farmers need confidence intervals, not just point predictions\n- Techniques:\n  - Bayesian neural networks: Weight distributions instead of point estimates\n  - Monte Carlo dropout: Run inference multiple times with dropout active\n  - Quantile regression: Predict median, 10th, and 90th percentiles\n  - Ensemble disagreement: Disagreement between models = uncertainty\n- Critical for risk management: "Yield will be 170-190 bu/acre with 80% confidence"\n\nMulti-Crop and Multi-Region Models:\n- Single model architecture predicting yields for multiple crops and regions\n- Architecture: Shared feature extraction layers + crop-specific/regional heads\n- Benefits: Better generalization, reduced training cost, cross-crop insights\n- Challenge: Different crops have very different growth patterns and sensitivities`,
        },
        {
          type: "video",
          caption: "Crop yield prediction with deep learning — from design to deployment.",
          summary: "A video on crop yield prediction with deep learning, from design to deployment. It shows how to build and deploy a yield model.",
          url: "https://www.youtube.com/watch?v=DFpJGZ3-rTs",
        },
        {
          type: "paragraph",
          text: `Production Deployment & Monitoring\nML Model Lifecycle:\n1. Data pipeline: Automated ingestion, cleaning, and feature engineering (Airflow, Prefect)\n2. Training pipeline: Scheduled retraining with new season's data\n3. Model serving: REST API for real-time predictions (TensorFlow Serving, ONNX Runtime)\n4. Monitoring: Track prediction accuracy, data drift, and model degradation\n5. Feedback loop: Compare predictions to actual yields, feed back for improvement\n\nData Drift Detection:\n- Monitor input feature distributions for changes over time\n- Alert if current weather/soil data distribution differs significantly from training data\n- Tools: Evidently AI, NannyML, Alibi Detect\n- Drift indicates model may need retraining or recalibration\n\nModel Performance Monitoring:\n- Track MAPE/RMSE on newly harvested fields each season\n- Alert if performance degrades >10% from baseline\n- Compare model version A vs version B (A/B testing)\n- Maintain prediction logs for auditing and debugging\n\nFarmer Feedback Integration:\n- Collect actual yield data from farmers using the system\n- Compare predictions vs actuals — identify systematic biases\n- Use feedback to retrain and improve models annually\n- Build trust through transparency: show prediction history and accuracy\n\nEmerging Trends:\n- Foundation models for agriculture: Large pre-trained models fine-tuned for specific crops/regions\n- Federated learning: Train models across farms without sharing raw data (privacy-preserving)\n- Self-supervised pre-training: Learn from millions of unlabeled satellite images\n- Climate model integration: Combine weather forecasts with crop models for seasonal outlooks\n- Real-time yield updates: Continuous yield prediction refinement throughout the season\n- Digital twins: Virtual farm models simulating management scenarios before implementation\n- Edge deployment: Run yield models directly on farm equipment for real-time decisions`,
        },
        {
          type: "note",
          tone: "info",
          text: "The most important production lesson: models degrade over time. Climate patterns shift, farming practices change, new varieties emerge. Plan for annual retraining with the latest season's data. A model trained in 2022 may lose 5-15% accuracy by 2025 without retraining.",
        },
        {
          type: "code",
          text: `ADVANCED YIELD PREDICTION REFERENCE
======================================

Model Architecture Comparison:
┌──────────────────┬───────────┬───────────┬──────────┐\n│ Architecture     │ Accuracy  │ Data Need │Latency   │\n├──────────────────┼───────────┼───────────┼──────────┤\n│ XGBoost          │ High      │ Medium    │ <1ms     │\n│ LSTM             │ High      │ High      │ 5-20ms   │\n│ ConvLSTM         │ Very High │ Very High │ 50-200ms │\n│ Vision Transf.   │ Very High │ Very High │ 100-500ms│\n│ Ensemble (stack) │ Highest   │ High      │ 10-50ms  │\n└──────────────────┴───────────┴───────────┴──────────┘

Transfer Learning Data Requirements:
  Source domain (US Corn Belt): 100,000+ field-years
  Target domain (small region): 10-50 labeled fields
  → Transfer learning: 90%+ accuracy with 50× less target data
  → Without transfer: 60-70% accuracy with limited data

Uncertainty Quantification Methods:
  Bayesian NN:        Most principled, 2-5× training cost
  MC Dropout:         Simple, 5-10× inference cost
  Quantile Regression: Efficient, predicts intervals directly
  Ensemble Disagreement: Most intuitive, train N models

Production Monitoring Metrics:
  Prediction MAPE:     Track quarterly, alert if >15%
  Data drift score:    Monitor feature distributions monthly
  Prediction latency:  Alert if >500ms for real-time
  Model version A/B:   Compare new vs old on held-out data
  Farmer feedback:     Actual vs predicted yield each season

Deployment Architecture:
  Airflow/Prefect → Data pipeline (daily/weekly)
  FastAPI/Flask → REST API for predictions
  Redis → Cache recent predictions
  PostgreSQL → Store predictions + actuals
  React/Streamlit → Farmer dashboard
  Grafana → Model monitoring dashboard
  Docker/Kubernetes → Container orchestration`,
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Hybrid Deep Learning Model for Crop Yield Prediction (open access)",
              url: "https://www.mdpi.com/2071-1050/18/8/3806",
              note: "LSTM-CNN architecture combining temporal and spatial features.",
            },
            {
              label: "Knowledge-guided ML model with soil moisture for corn yield",
              url: "https://arxiv.org/html/2503.16328v1",
              note: "Integrating APSIM simulation with deep transfer learning.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Module Quiz",
          passPercent: 70,
          questions: [
            {
              question: "Why is uncertainty quantification important for yield prediction?",
              options: [
                "It reduces training data requirements",
                "It eliminates the need for validation entirely",
                "It makes models run faster",
                "Farmers need to know the range of likely outcomes — not just a single number — for risk management and decision-making",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the key advantage of transfer learning for yield prediction in data-scarce regions?",
              options: [
                "It enables accurate predictions with 10-50 labeled fields by leveraging knowledge from data-rich regions with 100,000+ field-years",
                "It only works for corn yield prediction",
                "It requires more computing resources than training from scratch",
                "It eliminates the need for any local data",
              ],
              answerIndex: 0,
            },
            {
              question: "Why must yield prediction models be retrained annually?",
              options: [
                "Computer hardware degrades each year",
                "Climate patterns shift, farming practices change, and new varieties emerge — models degrade 5-15% without retraining",
                "Annual retraining is a legal requirement",
                "Old data becomes completely useless",
              ],
              answerIndex: 1,
            },
            {
              question: "What is 'data drift' and why should it be monitored in production yield models?",
              options: [
                "Data drift is caused by software updates",
                "Data drift is when files move to different folders on the computer",
                "Data drift occurs when input feature distributions change over time — it indicates the model may be making predictions on data different from its training distribution",
                "Data drift only affects image data",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
