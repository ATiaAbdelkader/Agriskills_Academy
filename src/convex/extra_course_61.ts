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

export const extraCourse61: ExtraCourse = {
  title: "AI-Based Soil Analysis",
  description: "Use AI and spectroscopic analysis to assess soil health, predict nutrient availability, and generate precision management recommendations without traditional lab testing.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 41,
  instructor: "Dr. Sarah Kim",
  instructorTitle: "Soil Scientist & Spectroscopist",
  order: 61,
  modules: [
    {
      title: "Soil Science Fundamentals for AI",
      objectives: [
        "Remember — list the soil properties that matter for analysis and modelling.",
        "Understand — explain how soil sampling and lab data relate to sensor data.",
        "Apply — describe a soil property in the terms an AI model needs.",
        "Evaluate — judge which soil measurements deserve lab versus sensor treatment.",
      ],
      content: [
        { type: "paragraph", text: "Soil is not dirt—it is a living ecosystem comprising mineral particles (45%), organic matter (5%), water (25%), and air (25%) that supports all terrestrial agriculture. AI soil analysis systems must understand the physical, chemical, and biological properties that determine soil health and crop productivity." },
        { type: "paragraph", text: "Physical Properties That AI Predicts: Texture is the foundational property—sand (>0.05mm), silt (0.002-0.05mm), and clay (<0.002mm) percentages define the soil textural triangle and determine water-holding capacity, drainage, and root penetration. Bulk density (1.0-1.8 g/cm³) indicates compaction—values >1.6 g/cm³ in clay soils restrict root growth. Porosity (40-60%) controls air-water balance. Water-holding capacity ranges from 100mm/m in sandy soils to 250mm/m in clay soils. Infiltration rate determines runoff risk: sandy soils absorb 25-250mm/hr while compacted clay may absorb <5mm/hr." },
        { type: "paragraph", text: "Chemical Properties That Matter: pH is the master variable—most nutrients are optimally available at pH 6.0-7.5. Below pH 5.5, aluminum becomes toxic and phosphorus is locked; above pH 8.0, iron, zinc, and manganese become deficient. Cation Exchange Capacity (CEC) measures nutrient-holding capacity: sand has CEC of 1-5 cmol/kg, silt 10-20, clay 20-60, and organic matter 100-300 cmol/kg. Organic matter is the cornerstone: 1% increase adds approximately 1,000 kg/ha of nitrogen (mineralized slowly), improves water-holding by 20,000 liters/hectare, and increases CEC by 2-3 cmol/kg." },
        { type: "paragraph", text: "Macronutrient Targets (mg/kg for most crops): Nitrogen (25-50 NO₃⁻-N), Phosphorus (20-40 Olsen-P), Potassium (120-200 exchangeable K), Calcium (1,000-3,000), Magnesium (100-300), Sulfur (10-30). Micronutrients matter at much lower concentrations but cause severe deficiency: Iron (4.5-10), Manganese (2-20), Zinc (1-10), Copper (0.2-1), Boron (0.5-2.5), Molybdenum (0.1-1). AI models must predict these from spectral signatures that correspond to specific molecular bonds and mineral structures." },
        { type: "paragraph", text: "Biological Properties—the Living Soil: A single teaspoon of healthy soil contains 1 billion bacteria, 200 meters of fungal hyphae, 10,000 protozoa, and 20-30 nematodes. Microbial biomass carbon (200-600 mg/kg) indicates biological activity level. Enzyme activities (dehydrogenase, urease, phosphatase) reflect nutrient cycling capacity. Soil respiration (10-40 mg CO₂/g/day) measures overall metabolic activity. The soil food web mineralizes organic nutrients into plant-available forms—without it, fertilizer efficiency drops 30-50%." },
        { type: "paragraph", text: "Why AI Transforms Soil Analysis: Traditional soil lab analysis costs $15-50 per sample, takes 3-14 days, and requires skilled interpretation. Spectroscopic + AI analysis costs $1-5 per sample (after instrument investment), provides results in 30 seconds, and can predict 15-20 properties simultaneously. At a sampling density of 1 sample per hectare across a 500-hectare farm, AI analysis saves $7,000-22,500 per sampling event while enabling 4-6× more frequent monitoring." },
        { type: "note", tone: "info", text: "The relationship between soil organic matter and CEC is approximately: CEC = mineral CEC + (organic matter% × 2.5). This means adding 1% organic matter increases CEC by ~2.5 cmol/kg, substantially improving nutrient retention in sandy soils." },
        { type: "code", text: "SOIL PROPERTY TARGETS FOR AI MODELS\n═══════════════════════════════════════════════════════\n\nPHYSICAL PROPERTIES\n───────────────────\nProperty              │ Optimal Range     │ AI Predictability\n──────────────────────┼───────────────────┼──────────────────\nClay content (%)      │ 10-35%            │ R² 0.85-0.95\nSand content (%)      │ 20-60%            │ R² 0.85-0.95\nBulk density (g/cm³)  │ 1.0-1.4 (topsoil) │ R² 0.75-0.85\nWater-holding (mm/m)  │ 150-250           │ R² 0.80-0.90\nInfiltration (mm/hr)  │ 25-100            │ R² 0.70-0.80\n\nCHEMICAL PROPERTIES\n───────────────────\npH                    │ 6.0-7.5           │ R² 0.90-0.97\nOrganic matter (%)     │ 2-5%              │ R² 0.85-0.95\nCEC (cmol/kg)         │ 10-30             │ R² 0.80-0.92\nAvailable P (mg/kg)   │ 20-40             │ R² 0.70-0.85\nExchangeable K (mg/kg)│ 120-200           │ R² 0.75-0.88\n\nBIOLOGICAL PROPERTIES\n───────────────────\nMicrobial biomass C   │ 200-600 mg/kg     │ R² 0.60-0.75\nSoil respiration       │ 10-40 mg CO₂/g/d │ R² 0.55-0.70\n\nECONOMIC IMPACT OF AI SOIL ANALYSIS\n────────────────────────────────────\nCost per sample: Traditional $15-50 | AI+spectral $1-5\nResult time:     Traditional 3-14 days | AI 30 seconds\nProperties:      Traditional 8-12 | AI 15-20 simultaneously\nFrequency:       Traditional 1-2×/year | AI 4-6×/year\n\n500-hectare farm, 1 sample/ha:\n  Traditional: $7,500-25,000/year (2×)\n  AI+spectral: $1,000-5,000/year (4×)\n  Savings: $6,500-20,000/year with better data" },
        { type: "video", caption: "Watch: Agriculture Soil Testing — Laboratory Methods for pH, EC, N, P, K and micronutrients.", url: "https://www.youtube.com/watch?v=L6EtmGMJflI", summary: "A video on laboratory methods for testing agricultural soil. It covers testing pH, EC, N, P, K, and micronutrients." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "ISRIC SoilGrids 2.0",
        url: "https://soil.copernicus.org/articles/7/217/2021/",
        note: "250m global soil property maps using state-of-the-art ML.",
        },
        {
        label: "Hengl 2017 SoilGrids250m (5148 cit.)",
        url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0169748",
        note: "Foundational paper on global digital soil mapping with ML.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does CEC (Cation Exchange Capacity) measure?", options: ["Soil water content", "Soil depth", "Soil temperature", "Soil's ability to hold and exchange nutrient cations, determined by clay type and organic matter content"], answerIndex: 3 },
          { question: "Which soil property most directly affects nutrient availability across the widest range of elements?", options: ["Soil pH", "Sand content", "Infiltration rate", "Bulk density"], answerIndex: 0 },
          { question: "How much does 1% increase in soil organic matter improve water-holding capacity?", options: ["2,000 liters/hectare", "20,000 liters/hectare", "200,000 liters/hectare", "It has no effect on water-holding"], answerIndex: 1 },
          { question: "What is the primary economic advantage of AI-based soil analysis over traditional lab testing?", options: ["AI only works for organic farms", "AI is more accurate than lab testing", "AI costs $1-5/sample vs $15-50, provides results in 30 seconds vs 3-14 days, and predicts 15-20 properties simultaneously", "AI eliminates the need for soil sampling"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Spectroscopic Soil Sensing",
      objectives: [
        "Remember — describe the spectroscopy methods used on soil: NIR, MIR, and XRF.",
        "Understand — explain how spectral signatures relate to soil properties.",
        "Apply — calibrate a spectroscopic reading against lab results.",
        "Analyze — interpret spectra and spot interference from moisture or organic matter.",
      ],
      content: [
        { type: "paragraph", text: "Spectroscopic soil sensing measures how soil interacts with electromagnetic radiation across different wavelengths. Each wavelength corresponds to specific molecular vibrations—O-H bonds (water, organic matter), C-H bonds (organic carbon), N-H bonds (nitrogen), Si-O bonds (minerals). AI models learn to translate these complex spectral patterns into quantitative soil property predictions." },
        { type: "paragraph", text: "NIR Spectroscopy (780-2500nm): Primarily detects overtone and combination bands of O-H, C-H, and N-H bonds. Excellent for organic carbon (R² 0.85-0.92), moisture (R² 0.95+), and nitrogen (R² 0.75-0.85). Limited for mineral-specific predictions because NIR bands are broad and overlapping. Portable instruments ($2,000-10,000) like the SCiO (Consumer Physics, $500) and METER SoilCares ($8,000) enable field deployment. Measurement time: 30 seconds per sample. Limitations: sensitive to moisture content, requires consistent sample preparation (air-dried, <2mm particle size)." },
        { type: "paragraph", text: "MIR Spectroscopy (2500-25,000nm / 4000-400 cm⁻¹): Captures fundamental molecular vibrations with much richer spectral information than NIR. Can distinguish clay mineralogy (kaolinite vs. montmorillonite vs. illite), organic matter quality (humic vs. fulvic acids), and carbonate forms. Prediction accuracy typically 5-15% better than NIR for most soil properties. Instruments: Bruker Alpha II ($25,000), Thermo Fisher Nicolet ($15,000). Trade-off: higher instrument cost but lower sample preparation requirements—MIR can analyze wet soils and thin pastes." },
        { type: "paragraph", text: "Vis-NIR (350-2500nm): Combines visible light information (soil color correlates with organic matter and iron oxide content) with NIR chemical information. The most versatile range for field work because it captures both physical and chemical properties in a single measurement. The ASD FieldSpec 4 ($35,000) is the research standard; the PSI FieldSpec ($12,000) offers excellent field portability. Integration with drone-mounted sensors enables rapid field-scale mapping at 1-5m resolution." },
        { type: "paragraph", text: "Spectral Preprocessing Pipeline: Raw spectra contain noise, scatter effects, and baseline drift that obscure the soil signal. Standard preprocessing: (1) Savitzky-Golay smoothing (window 11, polynomial 2nd order) removes high-frequency noise while preserving spectral peaks. (2) Standard Normal Variate (SNV) corrects for particle size and light scattering effects. (3) First derivative (2nd-order polynomial, gap 10) resolves overlapping peaks and removes baseline drift. (4) Continuum removal normalizes absorption features for mineral identification. (5) MSC (Multiplicative Scatter Correction) aligns spectra to the mean spectrum. Optimal combination varies by property: raw + SNV for OM, first derivative + SNV for clay minerals." },
        { type: "paragraph", text: "Sample Preparation Standards: Consistency is critical for model generalization. Standard protocol: collect 200g soil, air-dry at 35°C for 48 hours, grind to <2mm, sub-sample 50g, grind further to <0.2mm for MIR (optional for NIR). Measure at consistent moisture (air-dried) or develop moisture correction models. For field-deployable instruments, prepare wet paste (1:2 soil:water ratio) and measure directly—eliminates drying step but requires moisture correction algorithms. Instrument calibration: daily white-reference measurement, monthly wavelength verification with polystyrene filter." },
        { type: "note", tone: "info", text: "The same soil looks different spectroscopically when wet versus dry. If field measurements are taken on moist soil, develop a separate moisture correction model or use the instrument's built-in moisture normalization. MIR is less sensitive to moisture than NIR because fundamental vibrations are stronger than overtone bands." },
        { type: "code", text: "SPECTROSCOPIC METHOD COMPARISON\n═══════════════════════════════════════════════════════════\n\nMethod │ Range        │ Cost     │ Best Properties    │ Field?\n───────┼──────────────┼──────────┼────────────────────┼────────\nNIR    │ 780-2500nm   │ $2-10K   │ OM, moisture, N    │ Yes\nMIR    │ 2500-25000nm │ $15-25K  │ Clay minerals, OM  │ Lab\nVis-NIR│ 350-2500nm   │ $12-35K  │ All-purpose        │ Yes\nHypers.│ 350-2500nm   │ $30-80K  │ Spatial mapping    │ Drone\n═══════════════════════════════════════════════════════════\n\nSPECTRAL PREPROCESSING DECISION GUIDE\n──────────────────────────────────────\nProperty         │ Recommended Pipeline\n─────────────────┼─────────────────────\nOrganic carbon   │ Raw → SNV → 1st derivative\nClay content     │ Raw → SNV → Continuum removal\npH               │ Raw → MSC → 2nd derivative\nAvailable P      │ Raw → SNV → 1st derivative\nMoisture         │ Raw (minimal preprocessing)\nCEC              │ Raw → SNV → 1st derivative\n\nSAMPLE PREPARATION PROTOCOL\n────────────────────────────\n1. Collect 200g from 0-20cm depth (5 subsamples mixed)\n2. Air-dry at 35°C for 48h (not oven-dry—preserves OM)\n3. Grind to <2mm (remove roots, stones, debris)\n4. Sub-sample 50g for fine grinding (<0.2mm for MIR)\n5. Store in airtight container (prevents moisture reabsorption)\n6. Measure within 30 days (degradation after 60 days)" },
        { type: "video", caption: "Watch: NIR Spectroscopy for Soil Characterization \u2014 how near-infrared sensing measures soil properties.", url: "https://www.youtube.com/watch?v=zq4gmQKGxHw", summary: "A video on near-infrared spectroscopy for soil characterization. It shows how NIR sensing measures soil properties." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Shin 2025 Vis-NIR SOC prediction (41 cit.)",
        url: "https://www.mdpi.com/1424-8220/25/16/5045",
        note: "Improving SOC prediction accuracy with ML on spectral data.",
        },
        {
        label: "Bulan 2022 Vis-NIR + ML soil prediction (36 cit.)",
        url: "https://www.sciencedirect.com/science/article/pii/S2666016422000901",
        note: "Near-infrared spectroscopy with chemometric methods for soil.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is NIR spectroscopy particularly useful for predicting soil organic matter?", options: ["It counts soil organisms", "It measures soil depth", "It measures soil temperature directly", "NIR detects C-H and O-H bond vibrations from organic carbon and moisture"], answerIndex: 3 },
          { question: "What is the purpose of Standard Normal Variate (SNV) correction in spectral preprocessing?", options: ["To correct for particle size and light scattering effects that obscure the true soil signal", "To change the wavelength range", "To calibrate the instrument", "To increase spectral resolution"], answerIndex: 0 },
          { question: "Why is MIR spectroscopy generally more accurate than NIR for soil mineral identification?", options: ["MIR uses shorter wavelengths", "MIR captures fundamental molecular vibrations (stronger, sharper peaks) versus NIR's overtone bands", "MIR is cheaper than NIR", "MIR works better on wet soils"], answerIndex: 1 },
          { question: "Why must soil samples be air-dried at 35°C rather than oven-dried at 105°C for spectroscopic analysis?", options: ["Air drying produces finer particles", "Oven drying is slower", "High temperatures destroy organic matter and alter mineral structures, changing the spectral signature", "Oven drying costs more energy"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Machine Learning for Soil Property Prediction",
      objectives: [
        "Remember — name the model types used to predict soil properties.",
        "Understand — explain how calibration data sets model accuracy.",
        "Apply — train and validate a model on a soil dataset.",
        "Evaluate — judge when a predicted value is accurate enough to act on.",
      ],
      content: [
        { type: "paragraph", text: "The core task of AI soil analysis is building regression models that map spectral data to measured soil properties. This module covers the full algorithm spectrum—from interpretable classical methods to state-of-the-art deep learning—and the validation strategies that ensure real-world reliability." },
        { type: "paragraph", text: "PLSR (Partial Least Squares Regression): The gold standard for spectral soil analysis, used in 60%+ of published studies. PLSR decomposes high-dimensional spectra (700-2,000 wavelength variables) into 5-20 latent variables that maximize covariance with the target soil property. Advantages: handles multicollinearity between adjacent wavelengths, works with small datasets (50-200 samples), interpretable regression coefficients reveal which wavelengths drive predictions. Limitation: assumes linear relationships—misses nonlinear effects of mineral-organic interactions." },
        { type: "paragraph", text: "Random Forest for Soil: Ensemble of 500-1,000 decision trees, each trained on a bootstrap sample with random feature subsets. Excels at capturing nonlinear relationships and interactions between wavelength regions. Feature importance scores identify the spectral regions most predictive of each property—enabling feature selection for simpler models. Typical improvement over PLSR: 5-15% RMSE reduction for organic carbon, 10-20% for clay minerals. Random Forest is robust to outliers and requires minimal hyperparameter tuning (n_estimators=500, max_features='sqrt')."},
        { type: "paragraph", text: "Gradient Boosting (XGBoost/LightGBM): Sequentially builds trees that correct errors of previous trees. XGBoost achieves state-of-the-art results on tabular spectral data with careful tuning: learning_rate=0.01-0.1, max_depth=4-8, n_estimators=500-2000, subsample=0.8. LightGBM is 5-10× faster for large datasets (>10,000 samples) with leaf-wise growth. Both provide SHAP values for spectral feature interpretation—revealing which wavelengths contributed to each individual prediction." },
        { type: "paragraph", text: "Deep Learning Approaches: 1D-CNN treats the spectrum as a 1D signal sequence. Convolutional layers learn hierarchical features: early layers detect individual absorption peaks, middle layers combine peaks into spectral patterns, deep layers recognize complex multi-component signatures. Typical architecture: Conv1D(64, kernel=11) → BN → ReLU → Conv1D(128, kernel=7) → BN → ReLU → GlobalAvgPool → Dense(64) → Dense(1). Autoencoders compress 2,000 wavelengths to 50-100 latent features while preserving information—useful for dimensionality reduction before regression. Deep learning outperforms PLSR and RF when training data exceeds 500-1,000 samples." },
        { type: "paragraph", text: "Validation Framework: R² (coefficient of determination) indicates explained variance—values >0.80 are good, >0.90 excellent. RMSE (Root Mean Square Error) indicates prediction error in original units. RPD (Ratio of Performance to Deviation = SD/SEP) is the standard quality metric: RPD >2.0 = excellent (quantitative predictions), 1.5-2.0 = good (qualitative classification), 1.0-1.5 = fair (screening only), <1.0 = poor. Cross-validation strategy: Leave-one-out for small datasets (<100 samples), 10-fold for medium (100-1,000), spatial block cross-validation for large datasets to prevent spatial autocorrelation leakage." },
        { type: "paragraph", text: "Transfer Learning Across Regions: Models trained in the Midwest US may underperform on African soils due to different mineralogy, organic matter quality, and climate effects on spectral properties. Domain adaptation approaches: (1) Global calibration library (e.g., LUCAS database: 20,000 European soils) provides baseline. (2) Local calibration with 20-50 samples adapts the global model to regional conditions. (3) CORAL (Correlation Alignment) aligns spectral distributions between source and target domains without labeled target data. (4) Domain-adversarial training learns region-invariant spectral features. Most practical: build on a global library, fine-tune with 30-50 local samples—achieves 80-90% of the accuracy of a full local calibration." },
        { type: "note", tone: "warn", text: "Never evaluate model performance on the same samples used for training. Spectral autocorrelation (nearby samples have similar spectra) inflates apparent accuracy by 10-25% if random cross-validation is used on spatially clustered data. Always use spatial block cross-validation with blocks ≥500m apart." },
        { type: "code", text: "ML ALGORITHM COMPARISON FOR SOIL SPECTRAL ANALYSIS\n═══════════════════════════════════════════════════════════\n\nAlgorithm  │ Min Data │ OM R²  │ Clay R² │ Speed  │ Interpretable\n───────────┼──────────┼────────┼─────────┼────────┼──────────────\nPLSR       │ 50       │ 0.82   │ 0.85    │ Fast   │ Yes\nSVR        │ 100      │ 0.85   │ 0.87    │ Medium │ Partial\nRandom For.│ 100      │ 0.89   │ 0.91    │ Medium │ Yes (FI)\nXGBoost    │ 100      │ 0.91   │ 0.92    │ Medium │ Yes (SHAP)\n1D-CNN     │ 500      │ 0.93   │ 0.94    │ Slow   │ No\nAutoencoder│ 300      │ 0.90   │ 0.91    │ Slow   │ Partial\n═══════════════════════════════════════════════════════════\n\nRPD QUALITY CLASSIFICATION\n───────────────────────────\nRPD Range │ Quality   │ Use Case\n──────────┼───────────┼─────────────────────────────────\n> 2.0     │ Excellent │ Quantitative property prediction\n1.5-2.0   │ Good      │ Qualitative classification\n1.0-1.5   │ Fair      │ Screening / high/low grouping\n< 1.0     │ Poor      │ Model needs improvement\n\nXGBOOST HYPERPARAMETER GUIDE\n─────────────────────────────\nParameter      │ Range         │ Soil Spectral Default\n───────────────┼───────────────┼───────────────────────\nlearning_rate  │ 0.01-0.3      │ 0.05\nmax_depth      │ 3-10          │ 6\nn_estimators   │ 100-2000      │ 800\nsubsample      │ 0.6-1.0       │ 0.8\ncolsample_bytree│ 0.6-1.0      │ 0.8\nreg_alpha      │ 0-10          │ 1\nreg_lambda     │ 0-10          │ 5\n\nTRANSFER LEARNING PROTOCOL\n───────────────────────────\nStep 1: Start with global library (LUCAS 20K, or ISRIC)\nStep 2: Collect 30-50 local calibration samples\nStep 3: Fine-tune global model on local data (10-20 epochs)\nStep 4: Evaluate with spatial block CV on local validation set\nResult: 80-90% of full local calibration accuracy" },
        { type: "video", caption: "Watch: Soil Analysis and Crop Recommendation Using Machine Learning \u2014 building soil property prediction models.", url: "https://www.youtube.com/watch?v=xp0rUV9R0dk", summary: "A deep learning project on soil analysis and crop recommendation using machine learning. It shows how soil data is used to predict suitable crops." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Hosseini 2024 Vis-NIR for soil biology",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11423984/",
        note: "Spectral reflectance for biological soil attributes.",
        },
        {
        label: "Tagore 2026 Soil property prediction Vis-NIR+ML",
        url: "https://www.tandfonline.com/doi/full/10.1080/10106049.2026.2656536",
        note: "Estimating pH, EC and SOC using spectroscopy with ML.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does RPD > 2.0 indicate in soil spectral prediction?", options: ["The model is overfitting", "Poor prediction quality", "Good prediction for classification only", "Excellent prediction quality suitable for quantitative analysis"], answerIndex: 3 },
          { question: "Which algorithm is the recommended first choice for new soil spectroscopy laboratories with fewer than 200 samples?", options: ["PLSR (Partial Least Squares Regression)", "XGBoost", "Convolutional Autoencoder", "Deep Neural Network"], answerIndex: 0 },
          { question: "Why must spatial block cross-validation be used instead of random cross-validation for soil spectral models?", options: ["Spatial CV is faster to compute", "Nearby samples have similar spectra, so random splits cause data leakage inflating accuracy by 10-25%", "Random CV cannot handle regression problems", "Spatial CV requires fewer samples"], answerIndex: 1 },
          { question: "What is the most practical approach for deploying soil spectral models to a new geographic region?", options: ["Buy a new spectroscopic instrument", "Collect 1,000+ local samples and train from scratch", "Start with a global calibration library and fine-tune with 30-50 local samples", "Use the same model without any adaptation"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Digital Soil Mapping",
      objectives: [
        "Remember — define digital soil mapping and its inputs.",
        "Understand — explain how terrain, climate, and legacy data predict soil across a landscape.",
        "Apply — produce a soil property map for a field from sample points.",
        "Analyze — interpret map uncertainty and decide where more samples are needed.",
      ],
      content: [
        { type: "paragraph", text: "Digital Soil Mapping (DSM) creates continuous spatial predictions of soil properties across landscapes by combining point measurements with environmental covariates and spatial statistics. AI dramatically improves prediction accuracy and enables mapping at resolutions impossible with traditional methods." },
        { type: "paragraph", text: "Environmental Covariates—the Spatial Context: Digital Elevation Model (DEM) derivatives are the most powerful predictors: elevation (correlates with soil depth, drainage, temperature), slope (correlates with erosion, thickness), curvature (concave = deposition, convex = erosion), Topographic Wetness Index (TWI = ln(a/tanβ), predicts water accumulation zones), Terrain Ruggedness Index (TRI = erosion energy). Vegetation indices (NDVI, EVI from Sentinel-2) indicate biological productivity and organic matter input. Climate data (precipitation, temperature from WorldClim at 1km resolution) drives weathering and organic matter decomposition rates. Geological maps indicate parent material mineralogy." },
        { type: "paragraph", text: "Spatial Prediction Algorithms: Ordinary Kriging interpolates between sample points using a semivariogram that models spatial autocorrelation—best for smoothly varying properties (pH, CEC). Random Forest with spatial features (elevation, slope, coordinates) captures complex nonlinear relationships—best for heterogeneous landscapes. The RF-kriging hybrid (residual kriging after RF prediction) combines ML accuracy with spatial smoothing—typically reduces RMSE by 5-15% over either method alone. Bayesian approaches (Gaussian processes) provide uncertainty estimates naturally but scale poorly beyond 5,000 points." },
        { type: "paragraph", text: "Sampling Strategy Design: The number and placement of samples determines map accuracy. Grid sampling (1 sample per 1-5 ha) provides uniform coverage but wastes samples in homogeneous areas. Stratified random sampling by soil type and land use improves efficiency. Conditioned Latin hypercube sampling (cLHS) selects sample locations that represent the full environmental covariate space—most efficient when budget is limited. Adaptive sampling increases density in high-variability zones identified by preliminary mapping. Rule of thumb: 20 samples per covariate class for reliable prediction. A 500-ha farm with 5 major soil zones needs approximately 100 samples." },
        { type: "paragraph", text: "Resolution vs. Accuracy Trade-off: Traditional soil maps (1:250,000 scale) predict 6-8 soil classes. Precision agriculture needs property-specific maps at 5-30m resolution. At 10m resolution from Sentinel-2 + soil sampling, prediction R² is typically 0.5-0.7. At 1m resolution from drone + intensive sampling, R² reaches 0.7-0.9. Higher resolution requires exponentially more samples. The optimal strategy: medium resolution (10-30m) for management zone delineation, high resolution (1-5m) for variable rate application in high-value crops." },
        { type: "paragraph", text: "Uncertainty Quantification: Every prediction should include a confidence interval. High-uncertainty zones trigger additional sampling before making management decisions. Ensemble methods (training 100 RF models with different random seeds) provide prediction variance estimates. Quantile regression forests predict the full distribution at each location. Reporting the 90% prediction interval (P10-P90) alongside the mean prediction gives farmers actionable information about confidence. Locations with prediction intervals wider than the management-relevant range should be resampled." },
        { type: "note", tone: "info", text: "The most common error in digital soil mapping is overfitting to the training area. Always validate with an independent test set from locations not used in model development. Leave-location-out cross-validation (holding out entire fields or farms) provides the most realistic accuracy estimate." },
        { type: "code", text: "DIGITAL SOIL MAPPING WORKFLOW\n═══════════════════════════════════════════════════════\n\n1. DATA COLLECTION\n──────────────────\n• Soil samples: 100-500 per project (1-5 per ha)\n• DEM: 1-30m resolution (SRTM 30m free, LiDAR 1m)\n• Climate: WorldClim 1km, or local station data\n• Vegetation: Sentinel-2 NDVI (10m, 5-day)\n• Geology: National geological survey maps\n\n2. FEATURE ENGINEERING (from DEM)\n──────────────────\n• Elevation (m)\n• Slope (degrees)\n• Plan/Profile curvature\n• TWI = ln(flow accumulation / tan(slope))\n• TRI (Terrain Ruggedness Index)\n• Distance to river/stream\n• Hillshade (solar radiation proxy)\n\n3. MODEL SELECTION\n──────────────────\nSamples    │ Best Method              │ Expected R²\n< 100      │ PLSR + Kriging            │ 0.5-0.7\n100-500    │ RF + residual kriging     │ 0.7-0.85\n500-2000   │ XGBoost + spatial CV      │ 0.8-0.92\n> 2000     │ Deep learning + ensemble  │ 0.85-0.95\n\n4. VALIDATION PROTOCOL\n──────────────────\n□ Spatial block CV (blocks >500m apart)\n□ Leave-location-out CV (hold entire fields)\n□ Independent test set (20% of samples)\n□ Report: R², RMSE, RPD, bias\n□ Include uncertainty layer\n\n5. OUTPUT PRODUCTS\n──────────────────\n• Continuous property maps (pH, OM, clay, P, K)\n• Management zone maps (3-5 zones per property)\n• Uncertainty/confidence maps\n• Variable rate prescription maps\n• Annual monitoring comparison maps" },
        { type: "video", caption: "Watch: Introduction to Digital Soil Mapping \u2014 from field sampling to continuous soil property maps.", url: "https://www.youtube.com/watch?v=-9ZkK8TOAkA", summary: "The first module of an introduction to digital soil mapping. It explains the process from field sampling to continuous soil property maps." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "SoilGrids Documentation",
        url: "https://docs.isric.org/globaldata/soilgrids/",
        note: "API access for global 250m soil property predictions.",
        },
        {
        label: "Nozari 2024 Digital soil mapping ML",
        url: "http://swr.agriculturejournals.cz/artkey/swr-202401-0003",
        note: "ML algorithms with environmental covariates for SOC maps.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is spatial cross-validation critical for digital soil mapping accuracy assessment?", options: ["It requires fewer samples than random CV", "It only works for clay content prediction", "It is computationally faster", "Nearby soil samples are spatially correlated, so random splits cause data leakage inflating accuracy by 10-25%"], answerIndex: 3 },
          { question: "What does TWI (Topographic Wetness Index) predict in soil mapping?", options: ["Water accumulation zones that correlate with soil moisture and organic matter content", "Soil temperature throughout the year", "Root zone depth for crop selection", "Soil color from satellite imagery"], answerIndex: 0 },
          { question: "What is the rule of thumb for minimum sampling density per covariate class in digital soil mapping?", options: ["100 samples per class", "20 samples per class", "5 samples per class", "2 samples per class"], answerIndex: 1 },
          { question: "Why are prediction uncertainty layers important for precision agriculture management zones?", options: ["They make maps look more professional", "High-uncertainty zones should be resampled before making expensive variable-rate application decisions", "Uncertainty layers reduce the number of samples needed", "They are required by law"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Real-Time Soil Monitoring & IoT",
      objectives: [
        "Remember — list the sensors used for real-time soil monitoring.",
        "Understand — explain how continuous readings differ from periodic lab tests.",
        "Apply — place sensors and interpret live soil data streams.",
        "Evaluate — judge which decisions benefit from real-time soil data.",
      ],
      content: [
        { type: "paragraph", text: "While spectroscopic analysis provides snapshot soil health assessments, continuous IoT monitoring captures the dynamic changes in soil conditions that affect daily crop management decisions. AI interprets sensor streams to predict irrigation needs, nutrient events, and stress conditions in real time." },
        { type: "paragraph", text: "In-Situ Sensor Technologies: Capacitance/TDR moisture sensors (METER TEROS 12, $275) measure volumetric water content at ±2% accuracy using dielectric permittivity. Ion-Selective Electrodes (ISE) for nitrate (resolution 0.5 mg/L NO₃⁻-N, response time 30-120 seconds), potassium, and pH (±0.05 pH accuracy). Electrical conductivity sensors indicate salinity (threshold >2 dS/m = salt stress for most crops). Temperature sensors at multiple depths track soil thermal dynamics and predict frost risk. Emerging: MIR probes for continuous organic matter and nutrient monitoring (research prototypes)."},
        { type: "paragraph", text: "Sensor Network Architecture: A complete soil monitoring network consists of: (1) Sensor nodes (3-10 sensors per zone, measuring at 15-60 minute intervals). (2) Edge gateway (aggregates data from 10-50 nodes, performs local anomaly detection, manages cellular/LoRaWAN communication). (3) Cloud platform (stores time series, runs AI models, generates recommendations). (4) Farmer interface (mobile app with dashboard, alerts, and prescription maps). Communication: LoRaWAN (2-15km range, 10-year battery life for sensors) for remote fields; WiFi for greenhouse/urban settings; NB-IoT (cellular) for medium-range with guaranteed connectivity." },
        { type: "paragraph", text: "Sensor Fusion Algorithms: Kalman filters optimally combine noisy measurements from multiple sensors into a best estimate with quantified uncertainty. For soil moisture: combining capacitance probe (2% accuracy, every 15 min) with satellite soil moisture (5% accuracy, every 5 days) and weather station rainfall (measured hourly) provides a continuous moisture estimate with <1% uncertainty. Bayesian networks handle missing data—when a sensor fails, the system infers conditions from correlated sensors (moisture from rainfall + temperature + EC)."},
        { type: "paragraph", text: "AI-Driven Nutrient Management: Machine learning models take continuous sensor data (moisture, temperature, EC) plus periodic lab/spectral measurements and weather forecasts to predict: (1) Nitrogen mineralization rate (g N/ha/day) based on temperature and moisture. (2) Optimal fertilizer timing (days when uptake efficiency exceeds 60%). (3) Leaching risk (when rainfall > field capacity triggers nitrate loss below root zone). (4) Variable-rate prescription maps updated weekly based on real-time conditions. Example: a 200-hectare corn farm reduces nitrogen fertilizer by 20% ($4,000 savings) while maintaining yield by applying 4 smaller doses timed to sensor-predicted uptake windows instead of 2 broadcast applications." },
        { type: "paragraph", text: "Soil Health Scoring Systems: Composite indices aggregate multiple indicators into a single score. Cornell's Comprehensive Assessment of Soil Health (CASH) scores 0-100 combining physical (aggregate stability, available water), chemical (pH, P, K, Mg), and biological (organic matter, respiration, active carbon) indicators. The NRCS Soil Health Assessment uses similar framework. AI can optimize indicator weighting for local conditions—what matters most varies by region and crop. A soil scoring 60/100 may be adequate for wheat but insufficient for high-value vegetables requiring 80+." },
        { type: "note", tone: "warn", text: "Soil sensors drift over time—typically 5-10% per year for EC sensors and 2-5% for moisture sensors. Schedule annual field calibration: compare sensor readings with laboratory analysis of co-located samples. Unaddressed drift leads to systematically wrong recommendations within 2-3 years." },
        { type: "code", text: "IOT SOIL MONITORING NETWORK DESIGN\n═══════════════════════════════════════════════════════\n\nSENSOR SELECTION BY PROPERTY\n────────────────────────────\nProperty  │ Sensor           │ Cost   │ Accuracy  │ Interval\n──────────┼──────────────────┼────────┼───────────┼──────────\nMoisture  │ TEROS 12         │ $275   │ ±2% VWC   │ 15 min\nTemperature│ 107 Thermistor  │ $50    │ ±0.2°C    │ 15 min\nEC (salin.)│ TEROS 12 EC     │ $275   │ ±3%       │ 15 min\npH        │ Skye PH1         │ $400   │ ±0.05 pH  │ 60 min\nNO₃⁻     │ NO₃⁻ ISE         │ $600   │ ±0.5 mg/L │ 30 min\nNitrogen  │ POGO Portable    │ $3,000 │ ±2 mg/kg  │ On-demand\n\nNETWORK ARCHITECTURE\n────────────────────\n┌─────────────────────────────────────────────────┐\n│ SENSOR NODES (3-10 per management zone)         │\n│  Moisture + Temp + EC at 3 depths (10/30/60cm)  │\n│  → LoRaWAN transmission every 15 min           │\n├─────────────────────────────────────────────────┤\n│ EDGE GATEWAY (1 per 50 nodes)                  │\n│  Aggregation + anomaly detection + cellular     │\n│  → Cloud sync every 1 hour (or real-time)      │\n├─────────────────────────────────────────────────┤\n│ CLOUD PLATFORM                                 │\n│  Time series DB + AI models + recommendation   │\n│  → Predictions updated every 6 hours           │\n├─────────────────────────────────────────────────┤\n│ FARMER INTERFACE                               │\n│  Mobile dashboard + alerts + prescription maps │\n│  → Push alerts for critical conditions         │\n└─────────────────────────────────────────────────┘\n\nAI NUTRIENT MANAGEMENT DECISIONS\n─────────────────────────────────\nInput Data              │ AI Output              │ Action\n────────────────────────┼────────────────────────┼─────────\nMoisture trend + rain   │ Leaching risk score    │ Skip fert.\nTemp + moisture + OM    │ N mineralization rate  │ Adjust rate\nEC spike + moisture     │ Salt accumulation      │ Leach/flush\n3-day weather forecast  │ Application window    │ Schedule app\nSensor drift detected   │ Calibration alert      │ Field check\n\nANNUAL SENSOR MAINTENANCE CALENDAR\n────────────────────────────────────\nMonth │ Task\n──────┼───────────────────────────────────\nJan   │ Download annual data, assess drift\nMar   │ Field calibration (compare to lab)\nApr   │ Pre-season: check all connections\nJul   │ Mid-season: verify sensor placement\nOct   │ Post-season: remove/protect for winter\nNov   │ Lab analysis: 1 sample per sensor zone" },
        { type: "video", caption: "Watch: Smart Soil Sensors \u2014 how real-time soil monitoring works in precision farming.", url: "https://www.youtube.com/watch?v=T1534lUt1XE", summary: "A video on smart soil sensors and real-time soil monitoring in precision farming. It shows how tiny sensors improve crop yields and farming efficiency." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "InSoil MRV Technology",
        url: "https://insoil.com/mrv-technology/",
        note: "Remote sensing and sampling for field-level SOC estimation.",
        },
        {
        label: "Piccoli 2023 Open-source GIS for soil data",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10143508/",
        note: "Software for collecting, visualizing and analyzing soil data.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is sensor fusion important for soil monitoring?", options: ["It only works for moisture monitoring", "It reduces the number of sensors needed", "Kalman filters combine measurements with different accuracies and time resolutions into a best estimate with quantified uncertainty", "It eliminates the need for field calibration"], answerIndex: 2 },
          { question: "What factors does an AI nutrient recommendation engine consider beyond basic soil test results?", options: ["Only fertilizer price and crop value", "Only the farmer's preference", "Only soil test results and crop type", "Real-time moisture/temperature trends, weather forecasts, mineralization rates, leaching risk, and application timing"], answerIndex: 3 },
          { question: "How often should soil sensors be field-calibrated against laboratory analysis to prevent management errors?", options: ["Annually", "Only when sensors break", "Calibration is not needed for IoT sensors", "Every 5 years"], answerIndex: 0 },
          { question: "What is the primary benefit of using LoRaWAN for soil sensor communication in remote agricultural fields?", options: ["Highest data transfer speed", "2-15km range with 10-year battery life, ideal for remote sensors with low-power requirements", "Works without any infrastructure", "Supports video streaming"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Advanced Soil AI & Future Technologies",
      objectives: [
        "Remember — name the emerging technologies in soil analysis.",
        "Understand — explain how on-the-go sensing and satellite data converge.",
        "Apply — assess a new soil technology for a farm use case.",
        "Create — design an integrated soil intelligence workflow for a farm.",
      ],
      content: [
        { type: "paragraph", text: "This final module explores frontier technologies that will transform soil science in the coming decade—from foundation models that learn general soil-landscape relationships to digital twins that simulate soil processes in real time." },
        { type: "paragraph", text: "Foundation Models for Soil: Inspired by large language models, soil foundation models are pre-trained on massive multi-source datasets (satellite time series, spectral libraries, climate data, topography) to learn general soil-landscape patterns. IBM/NASA's Prithvi model (pre-trained on 1.4TB of Harmonized Landsat-Sentinel data) can be fine-tuned for soil organic carbon prediction with as few as 50 local samples. The European Soil Digital Backbone initiative aims to build continent-scale soil models. These foundation models reduce the calibration burden: instead of 200-500 samples for a new region, 30-50 samples suffice for fine-tuning." },
        { type: "paragraph", text: "Soil Carbon Monitoring for Climate Markets: Accurate soil organic carbon (SOC) measurement is the bottleneck for the $50B+ agricultural carbon credit market. Current methods: (1) Lab dry combustion (gold standard, $15/sample, destructive). (2) Mid-infrared spectroscopy ($1-3/sample, non-destructive, R² 0.85-0.92). (3) Sentinel-2 satellite + ML (10m resolution, free, R² 0.60-0.75 at landscape scale). (4) Eddy covariance towers ($100K+ setup, continuous flux measurement). AI combines all four: spectral measurements provide point-level accuracy, satellite provides spatial coverage, towers provide temporal continuity, and lab analysis calibrates the system. Verra's VM0042 methodology accepts this integrated approach for carbon credit verification." },
        { type: "paragraph", text: "Soil Microbiome AI: The soil microbiome contains 10,000-100,000 species per gram, performing functions invisible to traditional analysis. Metagenomic sequencing (16S rRNA for bacteria, ITS for fungi) reveals community composition. AI analyzes: (1) Functional prediction—what metabolic pathways are active (PICRUSt2, Tax4Fun2). (2) Beneficial microbe identification—mycorrhizal fungi increase P uptake 20-80%, rhizobia fix 50-300 kg N/ha, PGPR (plant growth-promoting rhizobacteria) produce phytohormones. (3) Inoculant recommendation—matching microbial products to soil conditions. (4) Disease suppression—soils with diverse Trichoderma populations suppress Fusarium root rot by 40-70%. Companies like Biome Makers and Trace Genomics provide commercial microbiome analysis with AI interpretation." },
        { type: "paragraph", text: "Digital Twin Soils: A digital twin is a real-time virtual replica of a physical soil system that simulates processes and predicts responses to management changes. Components: (1) Physical model—Richard's equation for water flow, heat equation for temperature dynamics. (2) Chemical model—nutrient cycling, pH buffering, CEC dynamics. (3) Biological model—organic matter decomposition (RothC or CENTURY model), microbial growth/decline, enzyme kinetics. (4) AI overlay—calibrates process models to local conditions, corrects for unmeasured processes, enables real-time updating. Scenario testing: 'What happens to my soil carbon if I add 5 tonnes/ha of compost annually for 10 years?' The twin simulates 10 years in seconds, showing SOC increase from 2.1% to 3.4%, with annual carbon sequestration of 1.2 tonnes C/ha." },
        { type: "paragraph", text: "Autonomous Soil Robots: Small field robots (TerraSentia by EarthSense, $150K; FarmWise precision weeder, lease model) autonomously navigate fields collecting soil data. Capabilities: on-the-go soil EC mapping, NDVI spectroscopy, temperature profiling, soil resistance measurement (penetrometer), and selective soil sampling. AI coordinates fleet operations—optimizing paths to cover the field in minimum time while ensuring representative sampling. Output: continuous soil property maps at 1-5m resolution, updated weekly during the growing season. Integration with autonomous tractors enables real-time variable-rate application based on robot-collected data." },
        { type: "paragraph", text: "The UN 4 per 1000 Initiative and Global Soil Monitoring: The initiative (launched COP21, 2015) aims to increase global soil organic carbon stocks by 0.4% annually—enough to offset 4.3 Gt CO₂/year (equivalent to 10% of global fossil fuel emissions). AI-powered soil monitoring is essential for tracking this goal: combining spectroscopic field measurements with satellite observations and process models creates a global soil carbon monitoring system. The Global Soil Information System (GloSIS) and SoilGrids 250m provide baseline maps; annual monitoring detects changes. At the farm level, this translates to: measure baseline SOC, implement carbon-building practices (cover crops, reduced tillage, compost), monitor annually with spectroscopy, and verify for carbon credit markets." },
        { type: "note", tone: "info", text: "The biggest near-term commercial opportunity in soil AI is carbon credit verification. Farmers can earn $15-50/tonne CO₂e for verified soil carbon increases. AI + spectroscopy provides the cost-effective measurement that makes small-farm carbon credits economically viable at $1-3/tonne verification cost versus $15-30 for traditional methods." },
        { type: "code", text: "FUTURE SOIL AI TECHNOLOGY ROADMAP\n═══════════════════════════════════════════════════════\n\n2024-2026: CURRENT FRONTIER\n─────────────────────────────\n• Foundation models for soil (Prithvi, SoilNet)\n• Commercial spectral soil analysis ($1-3/sample)\n• Carbon credit verification via AI + spectroscopy\n• Real-time IoT sensor networks with AI interpretation\n\n2026-2030: NEAR FUTURE\n─────────────────────────────\n• Digital twin soils for scenario planning\n• Microbiome-based soil health scoring\n• Autonomous soil sampling robots ($50K target)\n• Hyperspectral drone mapping at 1m resolution\n• Global soil carbon monitoring (4 per 1000)\n\n2030+: VISION\n─────────────────────────────\n• Self-calibrating sensor networks\n• Predictive soil models (10-year forecasts)\n• Synthetic biology for soil restoration\n• Soil-plant-microbiome co-optimization\n• Carbon-negative agriculture at scale\n\nTECHNOLOGY IMPACT PROJECTION\n─────────────────────────────\nTechnology         │ Year  │ Impact on Farm Profit\n───────────────────┼───────┼──────────────────────\nSpectral AI        │ Now   │ +$5-15/ha (precise fert.)\nIoT monitoring     │ Now   │ +$20-60/ha (water savings)\nCarbon credits     │ 2025  │ +$15-50/tonne CO₂e\nDigital twins      │ 2027  │ +$10-30/ha (risk reduction)\nMicrobiome scoring │ 2028  │ +$15-40/ha (reduced inputs)\nAutonomous sampling│ 2030  │ -70% monitoring costs\n\nSOIL HEALTH SCORE INTERPRETATION\n─────────────────────────────────\nScore Range │ Rating     │ Action Required\n────────────┼────────────┼─────────────────────\n80-100      │ Excellent  │ Maintain current practices\n60-79       │ Good       │ Minor improvements\n40-59       │ Fair       │ Significant intervention\n20-39       │ Poor       │ Major restoration needed\n0-19        │ Critical   │ Emergency rehabilitation" },
        { type: "video", caption: "Artificial intelligence in agriculture — a documentary on the future of farming.", url: "https://www.youtube.com/watch?v=Vpchh74tU3U", summary: "A DW Documentary on artificial intelligence in agriculture and the future of farming. It shows real uses of AI on farms." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "de Sousa 2020 SoilGrids 2.0 (125 cit.)",
        url: "https://soil.copernicus.org/articles/7/217/2021/",
        note: "Global soil information with quantified spatial uncertainty.",
        },
        {
        label: "Lilburne 2024 Evaluating SoilGrids 2.0 (41 cit.)",
        url: "https://www.sciencedirect.com/science/article/pii/S0016706124002817",
        note: "Evaluation of global soil mapping accuracy.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a Digital Twin of soil?", options: ["A soil classification database", "A photograph of soil profile", "A real-time virtual replica simulating physical, chemical, and biological soil processes for scenario testing", "A soil museum exhibit with digital labels"], answerIndex: 2 },
          { question: "How does the 4 per 1000 initiative relate to AI soil monitoring?", options: ["It's an AI startup company", "It focuses on soil temperature monitoring only", "It doesn't—it's unrelated to technology", "AI monitoring provides cost-effective measurement to track the goal of increasing global soil organic carbon by 0.4% annually"], answerIndex: 3 },
          { question: "What is the biggest near-term commercial opportunity in soil AI?", options: ["Carbon credit verification using AI + spectroscopy at $1-3/tonne versus $15-30 for traditional methods", "Building digital twin platforms", "Selling IoT sensors", "Selling spectroscopic instruments"], answerIndex: 0 },
          { question: "How does a soil foundation model like Prithvi reduce the calibration burden for a new region?", options: ["It eliminates the need for any local samples", "Pre-training on massive datasets learns general soil-landscape patterns, requiring only 30-50 local samples to fine-tune versus 200-500 from scratch", "It uses satellite data instead of soil samples", "It only works in the region where it was trained"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
