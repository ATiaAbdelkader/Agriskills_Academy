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

export const extraCourse34: ExtraCourse = {
  title: "Machine Learning Pipeline for Agriculture",
  description:
    "Build end-to-end ML pipelines for agricultural applications. Covers data preprocessing, feature engineering, model selection, hyperparameter tuning with Optuna, evaluation methodology, production inference, and continuous retraining.",
  category: "AgTech & AI",
  duration: "8 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 46,
  order: 34,
  instructor: "Dr. Aniket Asawale",
  instructorTitle: "Machine Learning Engineer & Agricultural Data Scientist",
  modules: [
    {
      title: "ML Pipeline Overview for Agriculture",
      objectives: [
        "Remember — name the seven stages of a production agricultural ML pipeline and the data artifacts that flow between them.",
        "Understand — explain why temporal non-stationarity makes farm models degrade and why monitoring beats one-time training.",
        "Apply — map a farm question (e.g. \"when will rust appear in this field?\") onto a concrete pipeline architecture.",
        "Analyze — compare batch retraining vs event-triggered retraining for slowly drifting crop and weather conditions.",
        "Evaluate — judge whether a pipeline is production-ready by its reproducibility, modularity, and rollback story.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A production ML pipeline for agriculture connects raw sensor data to actionable farmer recommendations through automated, reproducible stages. Unlike research notebooks where data scientists manually explore and iterate, production pipelines must handle new data continuously, run reliably at scale, and produce consistent results that farmers can trust with their livelihoods. The pipeline has seven stages: (1) Data ingestion — collecting sensor readings, weather data, and soil tests from distributed field nodes; (2) Preprocessing — handling missing values, outliers, and format inconsistencies; (3) Feature engineering — creating agronomic interaction features; (4) Model training — benchmarking multiple algorithms; (5) Evaluation — temporal and geographic validation; (6) Deployment — serving predictions via API; (7) Monitoring — tracking model performance over time and triggering retraining.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=777Qb0gHuJU",
          caption: "Machine learning pipelines in Python — a step-by-step guide with scikit-learn.",
          summary: "A step-by-step guide to machine learning pipelines in Python with scikit-learn. It shows how to chain preprocessing and model steps in one workflow.",
        },
        {
          type: "paragraph",
          text: "The AgroAI ML pipeline processes data from IoT sensors and weather stations through 6 automated stages. The pipeline ingests raw CSV files from the sensor module, preprocesses them with type validation and missing value handling, engineers 8 agronomic interaction features (N×P, N×K, temperature×moisture, etc.), trains and compares 4+ algorithms (Random Forest, XGBoost, SVM, Neural Network), validates with temporal and geographic splits to prevent data leakage, and deploys via FastAPI with confidence-gated recommendations. Each stage is independently testable and replaceable — you can swap the model without changing preprocessing, or upgrade the feature engineering without retraining.",
        },
        {
          type: "paragraph",
          text: "Four principles govern production ML pipelines: (1) Reproducibility — fixed random seeds (numpy, torch, random, CUDA), versioned datasets (DVC or S3 versioning), and deterministic algorithms ensure identical results across runs; (2) Modularity — each stage is an independent module with defined inputs/outputs, enabling A/B testing of components; (3) Monitoring — track prediction distributions, confidence scores, and feature drift to detect silent model degradation; (4) Automation — scheduled retraining (quarterly) or event-triggered retraining (when monitoring detects drift) keeps the model current as conditions change.",
        },
        {
          type: "note",
          tone: "info",
          text: "Agricultural ML pipelines are uniquely challenging because of temporal non-stationarity — the same field produces different optimal crops in different years due to weather variation, soil changes, and evolving pest patterns. This means model performance naturally degrades over time, making monitoring and retraining more critical than in many other ML domains.",
        },
        {
          type: "code",
          text: "AgroAI ML Pipeline Architecture:\n──────────────────────────────────────────────────────\nStage 1: INGESTION\n  Input:  Raw CSV (sensor readings, weather, soil tests)\n  Output: Validated DataFrame (N rows × M columns)\n  Tools:  pandas, SQLAlchemy\n\nStage 2: PREPROCESSING\n  Input:  Raw DataFrame\n  Output: Clean DataFrame (no nulls, no outliers)\n  Steps:  Type validation → Range check → Imputation → Dedup\n\nStage 3: FEATURE ENGINEERING\n  Input:  Clean DataFrame\n  Output: Feature DataFrame (12 raw + 8 engineered = 20 features)\n  Steps:  NPK interactions → Climate interactions → Encoding\n\nStage 4: MODEL TRAINING\n  Input:  Feature DataFrame + labels\n  Output: Trained models (RF, XGB, SVM, NN)\n  Tools:  scikit-learn, XGBoost, PyTorch\n\nStage 5: EVALUATION\n  Input:  Trained models + held-out test set\n  Output: Metrics report (F1, accuracy, confusion matrix)\n  Method: Temporal split + geographic grouping\n\nStage 6: DEPLOYMENT\n  Input:  Best model + calibration data\n  Output: FastAPI endpoint with confidence gating\n  Tools:  FastAPI, Docker, ONNX\n\nStage 7: MONITORING\n  Input:  Production predictions + farmer feedback\n  Output: Drift alerts + retraining triggers\n  Tools:  Prometheus, Grafana, custom drift detector",
        },
        {
          type: "list",
          items: [
            "Production ML pipelines differ from research notebooks — they must handle continuous new data and produce trustworthy results.",
            "Seven pipeline stages: Ingestion → Preprocessing → Feature Engineering → Training → Evaluation → Deployment → Monitoring.",
            "Modularity enables A/B testing — swap the model without changing preprocessing, or upgrade features without retraining.",
            "Agricultural models degrade naturally due to temporal non-stationarity — monitoring and retraining are essential.",
            "Reproducibility requires fixed random seeds, versioned datasets, and deterministic algorithms across all stages.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Kedro - open-source framework for data and ML pipelines",
            url: "https://kedro.org/",
            note: "Reproducible, modular pipeline structure - loading, cleaning, modelling and catalog in one project.",
          },
          {
            label: "Kedro (GitHub)",
            url: "https://github.com/kedro-org/kedro",
            note: "Source, examples and templates for production-ready data science pipelines.",
          },
          ],
        },
        {
          type: "quiz",
          title: "ML Pipeline Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why is temporal non-stationarity particularly challenging for agricultural ML pipelines?",
              options: [
                "It makes training faster",
                "The same field produces different outcomes each year due to weather, soil changes, and pest evolution — causing natural model degradation",
                "It only affects image data",
                "It is easily solved with more training data",
              ],
              answerIndex: 1,
            },
            {
              question: "Why must agricultural ML pipelines be modular rather than monolithic?",
              options: [
                "Modularity is always required by regulations",
                "Modular pipelines use less memory",
                "Each stage is independently testable and replaceable — enabling A/B testing of components without affecting the rest of the pipeline",
                "Monolithic pipelines don't work",
              ],
              answerIndex: 2,
            },
            {
              question: "What makes a production ML pipeline different from a research notebook?",
              options: [
                "Research notebooks are more accurate",
                "There is no difference",
                "Production pipelines are shorter",
                "Production pipelines handle continuous new data, run reliably at scale, and produce consistent results farmers can trust",
              ],
              answerIndex: 3,
            },
            {
              question: "What four principles govern agricultural ML pipelines?",
              options: [
                "Reproducibility, modularity, monitoring, and automation",
                "Accuracy, precision, recall, F1",
                "Python, R, SQL, JavaScript",
                "Speed, size, cost, aesthetics",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Data Preprocessing & Quality",
      objectives: [
        "Remember — list the common quality defects in farm data (missing values, outliers, bias, mislabels, duplication).",
        "Understand — explain how sensor drift, weather-station gaps, and GPS jitter corrupt features in different ways.",
        "Apply — choose imputation vs exclusion for missing values based on the missingness proportion and mechanism.",
        "Analyze — diagnose label noise in a crop-disease image set using agreement heuristics and confident-learning signals.",
        "Evaluate — set a minimum per-feature quality bar that a farm dataset must clear before training begins.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Agricultural sensor data is inherently noisy — a reality that every ML pipeline must address aggressively before training. Common data quality issues: (1) Sensor drift — calibration shifts over months, causing readings to gradually drift 2-5% from true values; (2) Power failures — solar-powered sensors produce corrupted readings during low-light periods; (3) Communication dropouts — missing time periods when radios fail; (4) Physical damage — rodent-chewed cables produce random spike readings; (5) Environmental extremes — temperatures below -10°C or above 50°C push electronics beyond operating specs. A preprocessing pipeline that handles these issues robustly is more valuable than a sophisticated model trained on dirty data.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=HmneufrBDuY",
          caption: "Data preprocessing in machine learning.",
          summary: "A video on data preprocessing in machine learning. It covers the cleaning and preparation steps that make data ready for a model.",
        },
        {
          type: "paragraph",
          text: "The AgroAI preprocessing pipeline includes five stages: (1) Data type validation — ensure numeric fields are actually numeric (catch string corruption from communication errors); (2) Range checking — N: 0-500 mg/kg, P: 0-200 mg/kg, K: 0-500 mg/kg, pH: 3.0-10.0, temperature: -40 to 60°C, moisture: 0-100% VWC, EC: 0-20 dS/m; values outside these physical bounds are flagged as outliers; (3) Missing value imputation — median for numeric features (robust to skew), mode for categorical features (preserves most common category), and forward-fill for time-series gaps (carries last known value forward up to 4 hours); (4) Duplicate removal — exact duplicates from communication retries are removed, keeping the first occurrence; (5) Temporal alignment — syncing sensor readings to common timestamps using nearest-neighbor interpolation.",
        },
        {
          type: "paragraph",
          text: "The preprocessing report is an essential debugging tool that documents every transformation: number of rows before/after each step, percentage of values imputed per feature, number of outliers detected and how they were handled, and distribution statistics (mean, median, std, min, max) before and after cleaning. This audit trail enables tracing any model error back through the entire preprocessing chain to the raw data. For example, if the model recommends an unusually high nitrogen application, the preprocessing report reveals whether the input N value was imputed, which could explain the unusual recommendation.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never delete outlier rows without investigation — a reading of N=500 mg/kg might be a sensor error (delete) or genuinely high-nitrogen soil from recent fertilizer application (keep and investigate). The preprocessing report should flag outliers for human review, not automatically discard them. In agriculture, the unusual readings often contain the most valuable information.",
        },
        {
          type: "code",
          text: "Preprocessing Pipeline Report Example:\n──────────────────────────────────────────────────────\nInput: 10,000 rows × 12 columns\n\nStage 1 — Type Validation:\n  47 rows with string values in numeric columns → converted or flagged\n\nStage 2 — Range Checking:\n  N: 23 outliers (0.23%) — 18 imputed, 5 flagged for review\n  P: 12 outliers (0.12%) — all imputed\n  pH: 3 outliers (0.03%) — 1 impossible (< 0), 2 extreme but valid\n  Temperature: 8 outliers (0.08%) — all from winter sensor malfunction\n\nStage 3 — Missing Value Imputation:\n  N: 156 missing (1.56%) → median imputation (median=62.3)\n  P: 89 missing (0.89%) → median imputation (median=48.7)\n  Moisture: 234 missing (2.34%) → forward-fill (max gap: 3.5 hours)\n\nStage 4 — Duplicate Removal:\n  312 exact duplicates removed (3.12%)\n\nStage 5 — Temporal Alignment:\n  15-minute intervals, nearest-neighbor interpolation\n  0 gaps remaining\n\nOutput: 9,389 rows × 20 features (12 raw + 8 engineered)\n──────────────────────────────────────────────────────\n\nRange Checking Rules:\nParameter   Min    Max    Unit     Action if exceeded\n──────────────────────────────────────────────────\nN           0      500    mg/kg    Flag + review\nP           0      200    mg/kg    Flag + review\nK           0      500    mg/kg    Flag + review\npH          3.0    10.0   —        Flag (pH < 0 = impossible)\nTemperature -40    60     °C       Flag (electronics range)\nMoisture    0      100    %VWC     Flag (> 100 = impossible)\nEC          0      20     dS/m     Flag + review",
        },
        {
          type: "list",
          items: [
            "Sensor data issues include drift (2-5%), power failure corruption, communication dropouts, rodent damage, and environmental extremes.",
            "Range checking catches physically impossible readings — pH < 0 is always an error, but N=500 might be valid high-fertilizer soil.",
            "Forward-fill for time-series gaps carries last known value forward up to 4 hours — beyond that, flag as missing.",
            "The preprocessing audit trail enables tracing any model error back through every transformation to the raw data.",
            "Never auto-delete outliers — unusual readings often contain the most valuable agricultural information.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "scikit-learn - Preprocessing data",
            url: "https://scikit-learn.org/stable/modules/preprocessing.html",
            note: "Scaling, encoding and missing-value handling - the standard preprocessing toolbox.",
          },
          {
            label: "pandas - official documentation",
            url: "https://pandas.pydata.org/",
            note: "Data cleaning and quality checks - the first stop for messy field and sensor records.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Data Preprocessing",
          passPercent: 60,
          questions: [
            {
              question: "Why shouldn't preprocessing automatically delete outlier rows?",
              options: [
                "Outliers are always correct",
                "A high nitrogen reading might be genuine high-fertilizer soil, not a sensor error — unusual readings often contain the most valuable agricultural information",
                "Deleting rows slows down the pipeline",
                "Outliers improve model accuracy",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is forward-fill used for time-series gaps instead of median imputation?",
              options: [
                "Forward-fill uses less memory",
                "Forward-fill is faster",
                "Soil conditions change gradually — the last known value is a better estimate than the overall median for gaps up to 4 hours",
                "Median imputation doesn't work for time series",
              ],
              answerIndex: 2,
            },
            {
              question: "What would the preprocessing report reveal if the model recommends unusually high nitrogen application?",
              options: [
                "The model's training time",
                "The server's CPU usage",
                "Nothing useful",
                "Whether the input N value was imputed from missing data, which could explain the unusual recommendation — enabling the agronomist to verify",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is rodent-chewed cable damage a common data quality issue in agricultural IoT?",
              options: [
                "Field-deployed cables are exposed to wildlife — rodent damage produces random spike readings that look like valid extreme values",
                "Rodents are attracted to electrical signals",
                "Cables degrade from UV exposure only",
                "Cables are always underground",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Model Selection & Comparison",
      objectives: [
        "Remember — recall the strengths and limits of linear baselines, gradient boosting, CNNs, and sequence models for ag data.",
        "Understand — explain the bias-variance and data-efficiency trade-offs behind model choice at small farm-dataset scale.",
        "Apply — pick a baseline plus a candidate set for a tabular yield-prediction problem with strong domain priors.",
        "Analyze — read learning curves and residual plots to identify underfitting or overfitting before final selection.",
        "Evaluate — compare models by agronomic usefulness (cost of an actionable error) rather than RMSE or AUC alone.",
      ],
      content: [
        {
          type: "paragraph",
          text: "No single ML algorithm is best for all agricultural problems — the no free lunch theorem applies. AgroAI benchmarks five model families, each with distinct strengths: Random Forest handles mixed feature types (continuous + categorical), is robust to outliers, and provides feature importance rankings — making it the most interpretable option. XGBoost achieves highest raw accuracy through gradient boosting with L1/L2 regularization, and handles missing data natively. SVM excels in high-dimensional spaces with clear decision boundaries. KNN provides an interpretable baseline (prediction = most common class among K nearest neighbors). Neural networks capture complex non-linear patterns but require more data and are harder to interpret.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KcClHR3b1JA",
          caption: "Which machine learning algorithm should you use for your data science project?",
          summary: "A guide to choosing a machine learning algorithm for a data project. It compares common algorithms and the kinds of problems they suit.",
        },
        {
          type: "paragraph",
          text: "Model comparison uses macro-F1 score as the primary metric because agricultural datasets are typically imbalanced. If a dataset has 1,000 rice samples but only 50 cashew samples, accuracy is deeply misleading — a model that always predicts rice achieves 95% accuracy but is completely useless for cashew. Macro-F1 calculates F1 (harmonic mean of precision and recall) for each class independently, then averages without class-size weighting. This means the model is equally evaluated on rice (1,000 samples) and cashew (50 samples), rewarding models that perform well across all classes regardless of representation.",
        },
        {
          type: "paragraph",
          text: "The model selection process follows a disciplined six-step protocol: (1) Train all five candidates with default hyperparameters on the training set; (2) Compare on the validation set using macro-F1; (3) Select top 3 for hyperparameter tuning; (4) Apply anti-overfitting gates — training-validation gap must be ≤6%, validation-test gap must be ≤4%, cross-validation standard deviation must be ≤3%; (5) Benchmark ensemble combinations (RF+XGB, RF+XGB+SVM stacking); (6) Deploy the winner with calibration (isotonic regression) and confidence thresholds. If stacking doesn't improve macro-F1 by ≥0.5% over the best single model, it is not adopted.",
        },
        {
          type: "note",
          tone: "info",
          text: "XGBoost's native handling of missing data is a significant advantage in agriculture. When sensor readings are missing, most models require imputation before training. XGBoost learns the optimal split direction for missing values during training — if N is missing, it decides whether to send that sample left or right at each tree node based on what produces the best outcome. This often outperforms median imputation because it uses the label information.",
        },
        {
          type: "code",
          text: "Model Comparison Results (typical):\n──────────────────────────────────────────────────────\nModel            Macro-F1  Accuracy  Train Time  Interpretable\n──────────────────────────────────────────────────────\nRandom Forest    0.92      93.5%     12s         Yes (feature imp.)\nXGBoost          0.94      94.8%     18s         Partial (SHAP)\nSVM (RBF)        0.90      91.2%     45s         No\nKNN (k=5)        0.87      88.4%     2s          Yes (neighbor list)\nNeural Network   0.93      94.1%     120s        No\nStacking (RF+XGB) 0.95    95.2%     180s        No\n──────────────────────────────────────────────────────\n\nAnti-Overfitting Gates:\nGate                        Threshold    Action if exceeded\n──────────────────────────────────────────────────────\nTraining-Validation gap     ≤6%          Reject model\nValidation-Test gap         ≤4%          Reject model\nCross-validation std        ≤3%          Flag for review\nStacking improvement        ≥0.5%        Use single model\n──────────────────────────────────────────────────────\n\nModel Selection Decision Tree:\nSmall dataset (<500 samples)?  → KNN or SVM\nNeed interpretability?          → Random Forest\nNeed maximum accuracy?          → XGBoost or Stacking\nHave GPU + large data?          → Neural Network\nNeed fast inference?            → KNN or Random Forest\nSensor data has missing values? → XGBoost (native handling)",
        },
        {
          type: "list",
          "items": [
            "No single algorithm wins for all agricultural problems — benchmark 5+ families and let data decide.",
            "Macro-F1 treats all classes equally regardless of sample size — critical when saffron (87 samples) matters as much as rice (5,000).",
            "Anti-overfitting gates (≤6% train-val gap, ≤4% val-test gap) reject models that memorize rather than generalize.",
            "XGBoost handles missing values natively — often outperforms median imputation because it uses label information.",
            "Stacking is adopted only if it improves macro-F1 by ≥0.5% — the complexity must justify the accuracy gain.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "scikit-learn - Cross-validation: evaluating estimator performance",
            url: "https://scikit-learn.org/stable/modules/cross_validation.html",
            note: "Honest comparison protocol: splits, scoring and the pitfalls of data leakage.",
          },
          {
            label: "scikit-learn - Ensemble examples gallery",
            url: "https://scikit-learn.org/stable/auto_examples/ensemble/index.html",
            note: "Side-by-side worked examples comparing forests, boosting and related models.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Model Selection",
          passPercent: 60,
          questions: [
            {
              question: "Why is a model that always predicts rice with 95% accuracy actually problematic for a crop recommendation system?",
              options: [
                "95% accuracy is too low for any application",
                "The model completely fails on minority classes like cashew (50 samples) — it provides zero value for the 5% of farmers who need cashew recommendations",
                "Rice is the most important crop",
                "Accuracy is irrelevant for agriculture",
              ],
              answerIndex: 1,
            },
            {
              question: "How does XGBoost handle missing sensor data differently from other models?",
              options: [
                "It requires complete data like all other models",
                "It deletes rows with missing data",
                "XGBoost learns the optimal split direction for missing values during training — often outperforming median imputation because it uses label information",
                "It replaces missing values with zeros",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the decision criteria for adopting a stacking ensemble over a single best model?",
              options: [
                "Stacking is never worth the cost",
                "Stacking always improves by 10%+",
                "Always adopt stacking — more models are better",
                "Stacking is adopted only if it improves macro-F1 by ≥0.5% — the accuracy gain must justify the added complexity",
              ],
              answerIndex: 3,
            },
            {
              question: "When would KNN or SVM be preferred over XGBoost for agricultural ML?",
              options: [
                "When the dataset is small (<500 samples) — KNN and SVM perform better with limited data, while XGBoost needs more samples to learn effective splits",
                "When missing data is common",
                "When maximum accuracy is needed",
                "When the dataset is very large",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Hyperparameter Tuning with Optuna",
      objectives: [
        "Remember — define hyperparameters vs model parameters and name Optuna's core objects (study, trial, sampler).",
        "Understand — explain why Bayesian optimization (TPE) beats random and grid search on costly agricultural pipelines.",
        "Apply — define a sensible search space for a gradient-boosting model with early stopping and a bounded budget.",
        "Analyze — inspect the trial history to detect overfitting of the search itself (e.g. tuning on the test set).",
        "Create — design a tuning budget that fits the farm's compute constraints and retraining schedule.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Hyperparameter tuning searches for the optimal model configuration — the settings that maximize generalization rather than memorization. AgroAI uses Optuna with 30 trials and 3-fold cross-validation. Optuna uses Tree-structured Parzen Estimator (TPE) Bayesian optimization — it builds probability models of which hyperparameter values tend to produce good results, then samples from those models to suggest increasingly better configurations. This is fundamentally more efficient than random search (which ignores past results) or grid search (which exhaustively tries all combinations, wasting time on poor regions).",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=t-INgABWULw",
          caption: "Mastering hyperparameter tuning with Optuna.",
          summary: "A tutorial on hyperparameter tuning with Optuna. It shows how to set up a search and find better model settings.",
        },
        {
          type: "paragraph",
          text: "Key hyperparameters and their search spaces for each model: Random Forest — n_estimators (100-500, integer), max_depth (5-30, integer), min_samples_split (2-10, integer), min_samples_leaf (1-5, integer); XGBoost — learning_rate (0.01-0.3, log-uniform), max_depth (3-10, integer), n_estimators (100-500, integer), subsample (0.6-1.0, uniform), colsample_bytree (0.6-1.0, uniform); SVM — C (0.1-100, log-uniform), kernel (rbf, linear, poly, sigmoid), gamma (scale, auto); Neural Network — hidden_layers (1-3, integer), neurons_per_layer (32-256, categorical), dropout_rate (0.1-0.5, uniform), learning_rate (0.001-0.01, log-uniform).",
        },
        {
          type: "paragraph",
          text: "Best practices for reliable tuning: (1) Fixed random seeds — numpy, torch, random, and CUDA seeds set to the same value across all trials for reproducibility; (2) Early stopping trials — if no improvement after 10 consecutive trials, stop the study (saves compute); (3) Pruning unpromising trials — Optuna's MedianPruner evaluates intermediate results and stops trials that are clearly underperforming; (4) Consistent validation set — never change the validation split during tuning, and absolutely never tune on the test set (the test set must remain completely unseen until final evaluation); (5) Logging — every trial's hyperparameters, scores, and training duration are logged for analysis and debugging.",
        },
        {
          type: "note",
          tone: "info",
          text: "Log-uniform distributions are used for learning rate and regularization parameters because optimal values span orders of magnitude. Learning rate 0.001 is fundamentally different from 0.01 (10× difference), but 0.001 vs 0.002 is barely different. Log-uniform sampling gives equal probability to each order of magnitude, exploring the space more efficiently than uniform sampling.",
        },
        {
          type: "code",
          text: "Optuna Hyperparameter Search Spaces:\n──────────────────────────────────────────────────────\nRandom Forest:\n  n_estimators:       [100, 500]     int, uniform\n  max_depth:          [5, 30]        int, uniform\n  min_samples_split:  [2, 10]        int, uniform\n  min_samples_leaf:   [1, 5]         int, uniform\n\nXGBoost:\n  learning_rate:      [0.01, 0.3]    float, log-uniform\n  max_depth:          [3, 10]        int, uniform\n  n_estimators:       [100, 500]     int, uniform\n  subsample:          [0.6, 1.0]     float, uniform\n  colsample_bytree:   [0.6, 1.0]     float, uniform\n\nSVM:\n  C:                  [0.1, 100]     float, log-uniform\n  kernel:             [rbf, linear, poly, sigmoid]  categorical\n  gamma:              [scale, auto]   categorical\n──────────────────────────────────────────────────────\n\nTuning Protocol:\n1. Set fixed random seeds (numpy, torch, random, CUDA)\n2. Run 30 Optuna trials with TPE Bayesian optimization\n3. Each trial: 3-fold cross-validation on training set\n4. MedianPruner stops unpromising trials early\n5. Early stopping if no improvement for 10 consecutive trials\n6. Best trial → final model → evaluate on held-out test set\n7. Log all trial results for analysis\n\nWhy Log-Uniform for Learning Rate:\n  Uniform: P(0.001-0.01) = P(0.01-0.1) ← wrong!\n  Log-uniform: Equal probability per order of magnitude ← right!\n  Because 0.001→0.01 is a 10× change (significant)\n  while 0.01→0.02 is a 2× change (less significant)",
        },
        {
          type: "list",
          "items": [
            "Optuna uses TPE Bayesian optimization — learns from past trials to suggest better hyperparameters than random search.",
            "Log-uniform distributions for learning rate and C — equal probability per order of magnitude, not per value.",
            "MedianPruner stops unpromising trials early — a trial performing below median at epoch 10 is unlikely to improve.",
            "Never tune on the test set — it must remain completely unseen for unbiased final evaluation.",
            "Early stopping after 10 consecutive non-improving trials saves compute without sacrificing result quality.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Optuna (GitHub)",
            url: "https://github.com/optuna/optuna",
            note: "Automatic hyperparameter optimization with define-by-run search spaces.",
          },
          {
            label: "Optuna - official site",
            url: "https://optuna.org/",
            note: "Installation, quickstart and best practices for efficient trial-based tuning.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Hyperparameter Tuning",
          passPercent: 60,
          questions: [
            {
              question: "Why does Optuna use log-uniform distributions for learning rate instead of uniform?",
              options: [
                "Log-uniform is faster to compute",
                "Learning rate 0.001 vs 0.01 is a 10× change (significant), while 0.01 vs 0.02 is barely different — log-uniform gives equal probability to each order of magnitude",
                "Uniform distributions don't work in Python",
                "Log-uniform is the default setting",
              ],
              answerIndex: 1,
            },
            {
              question: "What is MedianPruner and why does it save significant compute time?",
              options: [
                "It compresses the model",
                "It removes bad hyperparameters permanently",
                "It evaluates intermediate results during training and stops trials that are clearly underperforming the median — avoiding wasting hours on hopeless configurations",
                "It prunes the decision tree",
              ],
              answerIndex: 2,
            },
            {
              question: "Why must the validation split remain identical throughout all tuning trials?",
              options: [
                "It speeds up training",
                "It is required by Optuna",
                "It doesn't matter as long as you get good results",
                "Changing the validation split between trials makes scores incomparable — you cannot tell if improvement came from better hyperparameters or an easier validation set",
              ],
              answerIndex: 3,
            },
            {
              question: "How does TPE Bayesian optimization differ from grid search?",
              options: [
                "Grid search exhaustively tries all combinations (wasting time on poor regions), while TPE builds probability models of good/bad regions and samples intelligently from promising areas",
                "TPE is always slower",
                "Grid search uses machine learning",
                "They are identical",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Temporal & Geographic Validation",
      objectives: [
        "Remember — restate why random K-fold is invalid when samples share fields, seasons, or weather events.",
        "Understand — explain the leakage paths in agriculture data: temporal autocorrelation, spatial proximity, and duplicated imagery.",
        "Apply — implement group and time-based splits (train 2015-2021, test 2022) in an evaluation plan.",
        "Analyze — compare block CV vs leave-location-out error estimates on a multi-season, multi-field trial dataset.",
        "Evaluate — judge the generalization claims of ag ML papers or repos by the strength of their validation protocol.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Standard random train-test splits can produce dangerously misleading performance estimates for agricultural ML. Two forms of data leakage inflate apparent accuracy: (1) Geographic leakage — nearby locations share soil type, climate, and farming practices. If sensor readings from the same field appear in both training and test sets, the model memorizes location-specific patterns instead of learning generalizable agronomic relationships. A model with 98% accuracy on random splits might achieve only 85% on truly unseen locations. (2) Temporal leakage — consecutive time periods are autocorrelated (today's soil moisture is highly predictive of tomorrow's). Using future data to predict past conditions is impossible in deployment and inflates validation metrics.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=1rZpbvSI26c",
          caption: "Cross-validation for time series forecasting — Python tutorial.",
          summary: "A Python tutorial on cross-validation for time series forecasting. It shows how to test a forecast model without using future data.",
        },
        {
          type: "paragraph",
          text: "AgroAI's validation strategy uses geographic grouping: all sensor readings from a given location are assigned to the same split. With 300 locations: 210 for training (70%), 45 for validation (15%), and 45 for testing (15%). This ensures the test set contains only readings from locations the model has never seen — mimicking real deployment where a new farmer in a new region queries the system. Geographic grouping typically reveals a 5-15% accuracy drop compared to random splits — this is the honest performance estimate.",
        },
        {
          type: "paragraph",
          text: "Temporal validation uses chronological splitting: 2023-2024 data for training, 2025 data for testing. This simulates real-world deployment where the model must predict for future growing seasons. The temporal split reveals whether the model captures stable agronomic relationships (performance maintained) or overfits to year-specific weather patterns (performance drops). Combined with geographic grouping (temporal split within each location group), this produces the most honest estimate of real-world performance. The key metric: if temporal-geographic validation shows macro-F1 ≥0.85, the model is production-ready; if 0.75-0.85, the model needs improvement; if <0.75, fundamental changes are required.",
        },
        {
          type: "note",
          tone: "info",
          text: "The gap between random-split and temporal-geographic validation accuracy is itself informative. A small gap (1-3%) suggests the model generalizes well. A large gap (10-15%) indicates the model was relying on location-specific memorization rather than learning agronomic principles. This gap is often called the 'leakage premium' and should be reported alongside all other metrics.",
        },
        {
          type: "code",
          text: "Validation Strategy Comparison:\n──────────────────────────────────────────────────────\nMethod              Leakage Risk    Honest?   Recommended?\n──────────────────────────────────────────────────────\nRandom split        High            No        Never for production\nGrouped by location Medium          Mostly    Yes (minimum standard)\nTemporal split      Low             Yes       Yes (when data available)\nTemp + Geo grouped  Very low        Yes       Best practice\n──────────────────────────────────────────────────────\n\nGeographic Grouping (300 locations):\n  Train: 210 locations (70%) — diverse soil, climate, practices\n  Val:    45 locations (15%) — unseen locations\n  Test:   45 locations (15%) — truly held-out locations\n\nTemporal Split (within geographic groups):\n  Train: 2023-2024 data from training locations\n  Val:   2023-2024 data from validation locations\n  Test:  2025 data from all test locations (future prediction)\n\nLeakage Premium Example:\n  Random split macro-F1:     0.948  (94.8%)\n  Temporal-Geo macro-F1:     0.873  (87.3%)\n  Leakage premium:           7.5%\n  → Model was memorizing 7.5% of accuracy from location/time patterns\n\nProduction Readiness Thresholds:\n  Macro-F1 ≥ 0.85  → Production-ready\n  Macro-F1 0.75-0.85 → Needs improvement\n  Macro-F1 < 0.75  → Fundamental redesign required",
        },
        {
          type: "list",
          "items": [
            "Random splits inflate accuracy by 5-15% through geographic and temporal data leakage — never use for production evaluation.",
            "Geographic grouping ensures all readings from one location stay in one split — prevents memorizing location-specific patterns.",
            "Temporal validation uses 2023-2024 for training, 2025 for testing — simulates real deployment on future seasons.",
            "The 'leakage premium' (random minus temporal-geographic accuracy) reveals how much memorization was occurring.",
            "Production-ready threshold: macro-F1 ≥0.85 on temporal-geographic validation.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "scikit-learn - TimeSeriesSplit",
            url: "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html",
            note: "The temporal splitter that keeps future data out of training - essential for time-ordered ag data.",
          },
          {
            label: "scikit-learn - Cross-validation module (time-series section)",
            url: "https://scikit-learn.org/stable/modules/cross_validation.html",
            note: "Why shuffling time series leaks information, and the split patterns that avoid it.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Validation Strategy",
          passPercent: 60,
          questions: [
            {
              question: "Why might a model showing 98% accuracy on random splits achieve only 85% on temporal-geographic validation?",
              options: [
                "The test set is corrupted",
                "Random splits allow geographic/temporal leakage — nearby locations and consecutive time periods leak information, inflating accuracy by 5-15%",
                "The model was trained incorrectly",
                "Temporal validation uses different features",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the 'leakage premium' and why should it be reported?",
              options: [
                "The premium paid for better validation",
                "The cost of preventing data leakage",
                "The gap between random-split and temporal-geographic accuracy — it quantifies how much memorization (rather than genuine learning) was occurring",
                "The price of data augmentation",
              ],
              answerIndex: 2,
            },
            {
              question: "If temporal-geographic validation shows macro-F1 of 0.78, what should the team do?",
              options: [
                "Retrain with more epochs",
                "Switch to random splits for better numbers",
                "Deploy immediately",
                "The model needs improvement — 0.75-0.85 is below production-ready threshold (0.85), requiring feature engineering or model architecture changes",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is geographic grouping more important than random splitting for agricultural ML?",
              options: [
                "Soil type, climate, and farming practices are location-correlated — random splits let the model memorize rather than learn generalizable agronomic principles",
                "Random splitting doesn't work in Python",
                "Geographic grouping always produces higher accuracy",
                "It is faster",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Production Inference & Monitoring",
      objectives: [
        "Remember — list the serving components: input validation, feature store, model registry, prediction logging, and alerts.",
        "Understand — explain why concept and covariate drift appear with seasons, new varieties, and changing farm practices.",
        "Apply — define drift detectors (PSI/KS on predictions, distribution checks on features) with concrete alert thresholds.",
        "Analyze — trace a bad prediction back through features, model version, and pipeline stages to find the failure point.",
        "Create — design a retraining trigger policy that balances accuracy, compute cost, and farm-season risk.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Production inference is a seven-step pipeline that transforms a trained model into a reliable farmer-facing service: (1) Input validation — physical bounds check (N: 0-140, pH: 3.5-9.5, temperature: -5 to 55°C); (2) Feature engineering — compute 8 interaction features and encode categoricals; (3) Model ensemble — run RF, XGBoost, SVM, and neural network; (4) Calibrated probabilities — isotonic regression mapping raw scores to calibrated probabilities; (5) OOD detection — Mahalanobis distance and ensemble disagreement flag unfamiliar inputs; (6) Confidence gating — threshold-based response selection; (7) Response formatting — JSON with crop, probability, confidence, and key influencing features. Each step is logged for debugging and monitoring.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=eQoKK5KNGLY",
          caption: "Machine learning monitoring in production with Grafana and Prometheus.",
          summary: "A guide to monitoring machine learning models in production with Grafana and Prometheus. It shows how to track model health and spot problems.",
        },
        {
          type: "paragraph",
          text: "Confidence-based graduated responses respect model uncertainty: high confidence (>75%) returns a single crop recommendation with probability and top influencing features — the farmer can act immediately. Medium confidence (60-75%) returns top-3 crop options with probabilities and their key differentiating factors — the farmer or agronomist makes the final choice. Low confidence (<60%) returns a warning explaining the uncertainty (likely OOD input, unusual soil conditions, or conflicting sensor data) and recommends consulting an agronomist before planting. This graduated approach prevents farmers from acting on overconfident wrong predictions while still providing maximum information when the model is confident.",
        },
        {
          type: "paragraph",
          text: "Production monitoring tracks four distribution signals: (1) Prediction distribution — if 80% of recommendations suddenly become one crop, something is wrong (sensor calibration drift, data pipeline error, or seasonal change); (2) Confidence score distribution — if mean confidence drops from 85% to 70% over a month, the model is encountering more unfamiliar inputs; (3) Input feature distributions — if temperature readings shift from normal range, a sensor may be malfunctioning; (4) Farmer feedback — tracking 'Was this recommendation helpful?' responses correlates predicted confidence with actual outcomes. Monitoring uses KL divergence (>0.1 triggers alert) and PSI (Population Stability Index >0.2 triggers retraining) as quantitative drift metrics.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Model degradation is silent and inevitable in production. Unlike software bugs that cause crashes, ML model degradation produces gradually less accurate predictions with no error messages. A sensor calibration drift of 5% shifts input distributions slowly, and the model continues producing predictions — just worse ones. Without monitoring, this degradation accumulates for months before anyone notices through increased farmer complaints. Quarterly retraining and continuous drift monitoring are not optional — they are essential for maintaining farmer trust.",
        },
        {
          type: "code",
          text: "Production Inference Pipeline:\n──────────────────────────────────────────────────────\nStep 1: Input Validation\n  N: 0-140 ✓   P: 0-145 ✓   K: 0-205 ✓\n  pH: 3.5-9.5 ✓   Temp: -5 to 55°C ✓\n  → If ANY fails: return error with specific bounds violated\n\nStep 2: Feature Engineering\n  Compute: N×P, N×K, P×K, Temp×Moisture, Temp×Humidity,\n           Rain×Humidity, pH×EC, Moisture/Rain ratio\n\nStep 3: Model Ensemble\n  RF probability:  [0.82 rice, 0.12 wheat, 0.06 maize]\n  XGB probability: [0.78 rice, 0.15 wheat, 0.07 maize]\n  SVM probability: [0.75 rice, 0.18 wheat, 0.07 maize]\n  NN probability:  [0.80 rice, 0.13 wheat, 0.07 maize]\n\nStep 4: Calibrated Probabilities (isotonic regression)\n  Average: [0.79 rice, 0.14 wheat, 0.07 maize]\n\nStep 5: OOD Detection\n  Mahalanobis distance: 1.8 (below 95th percentile) → OK\n  Ensemble entropy: 0.62 (low disagreement) → OK\n\nStep 6: Confidence Gating\n  0.79 > 0.75 → HIGH confidence → Single recommendation\n\nStep 7: Response\n  {crop: \"Rice\", probability: 0.79, confidence: \"high\",\n   top_features: [\"N×P balance optimal\", \"Season: Kharif\",\n                   \"Rainfall adequate\"]}\n──────────────────────────────────────────────────────\n\nMonitoring Metrics:\nMetric              Normal Range   Alert Threshold\n──────────────────────────────────────────────────\nMean confidence     >80%           <70% → Warning\nPrediction entropy  <0.5           >1.0 → Review\nKL divergence       <0.05          >0.1  → Alert\nPSI (feature drift) <0.1           >0.2  → Retrain\nFarmer satisfaction >85%           <75%  → Review",
        },
        {
          type: "list",
          "items": [
            "Confidence gating: >75% single recommendation, 60-75% top-3 options, <60% expert consultation warning.",
            "KL divergence >0.1 or PSI >0.2 triggers alerts — quantitative metrics for detecting silent model degradation.",
            "Each inference step is logged — enabling debugging of any incorrect recommendation back through the pipeline.",
            "Model degradation is silent — without monitoring, accuracy drops accumulate for months before anyone notices.",
            "Quarterly retraining and continuous drift monitoring are essential, not optional, for maintaining farmer trust.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "MLflow (GitHub)",
            url: "https://github.com/mlflow/mlflow",
            note: "Track models from experiment to registry, then serve or deploy them consistently.",
          },
          {
            label: "MLflow - Model Registry docs",
            url: "https://mlflow.org/docs/latest/ml/model-registry/",
            note: "Versioning, staging and monitoring models in production through the registry.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Production Inference",
          passPercent: 60,
          questions: [
            {
              question: "Why does the system return top-3 options at medium confidence instead of a single 'best' recommendation?",
              options: [
                "It is faster to compute",
                "When the model is uncertain, providing multiple well-calibrated options lets the farmer or agronomist make the informed final decision — a single wrong prediction could waste an entire season",
                "Top-3 is always more accurate",
                "It requires less calibration",
              ],
              answerIndex: 1,
            },
            {
              question: "What is KL divergence and why is >0.1 a meaningful alert threshold?",
              options: [
                "KL divergence is a hardware metric",
                "KL divergence measures training speed",
                "KL divergence measures how much the production prediction distribution has drifted from the training distribution — >0.1 indicates significant shift that may require retraining",
                "KL divergence counts features",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is model degradation silent in production unlike software bugs?",
              options: [
                "Software bugs are always loud",
                "Monitoring prevents all degradation",
                "ML models never degrade",
                "ML models produce gradually less accurate predictions with no error messages — unlike crashes, accuracy drops accumulate silently for months",
              ],
              answerIndex: 3,
            },
            {
              question: "What information does the response include when confidence is high (>75%)?",
              options: [
                "The crop name, probability, confidence level, and the top 2-3 influencing features — enabling the farmer to understand WHY the recommendation was made",
                "A detailed soil analysis",
                "The model's training history",
                "Just the crop name",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Hands-On Agricultural Datasets & Exercises",
      objectives: [
        "Remember — name the benchmark datasets used in this module (PlantVillage, OpenSourceAgriculture, ISRIC SoilGrids, FAOSTAT) and their scale and license.",
        "Understand — explain how each dataset's structure (image folders, CSV tables, NetCDF rasters) maps onto a modeling task.",
        "Apply — run the guided exercises: a small leaf-disease classifier, a soil-property regressor, and a yield explorer.",
        "Analyze — compare your model's error profile on held-out locations and classes against the published benchmark.",
        "Create — propose a dataset collection plan (photos, sensors, logbooks) that avoids the failure modes seen in public ag datasets.",
      ],
      content: [
        {
          type: "paragraph",
          text: "This module provides hands-on exercises using real-world agricultural datasets from open-source repositories. Learning ML pipelines is most effective when applied to actual agricultural data — not toy datasets. These exercises progress from simple classification to production-grade pipelines, using datasets that the global agricultural AI community has validated and benchmarked against."
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=jJmyfiyNv04",
          caption: "Plant disease detection with Python and Streamlit — a hands-on TensorFlow tutorial.",
          summary: "A hands-on TensorFlow tutorial that builds a plant disease detection app with Python and Streamlit. It shows how to load leaf images, train a model, and display the result.",
        },
        {
          type: "paragraph",
          text: "Dataset 1: PlantVillage (54,306 images, 38 classes). The most widely-used crop disease dataset in agricultural ML research. Contains high-resolution images of healthy and diseased leaves across 14 crop species: apple, blueberry, cherry, corn, grape, orange, peach, pepper, potato, raspberry, soybean, squash, strawberry, and tomato. Each image is labeled by crop species, disease type, and severity. Available on Kaggle and GitHub. Use cases: disease detection model training, transfer learning benchmarking, data augmentation testing."
        },
        {
          type: "paragraph",
          text: "Dataset 2: OpenSourceAgriculture Weeds (30+ datasets). The largest curated collection of weed detection datasets for precision agriculture. Key datasets include: DeepWeeds (8 classes, 17,509 images from Australian rangelands), Broadleaf Detection (1,200 images, 6 species), Sugar Beet Weed (4,387 images, organic farm conditions), and Rice Weeds (multi-season, multi-variety). These datasets enable building weed detection models for targeted herbicide application — reducing chemical use by 60-90% compared to broadcast spraying."
        },
        {
          type: "paragraph",
          text: "Dataset 3: Crop Recommendation (Kaggle, 2,200 samples, 7 features). Simple tabular dataset for learning classification pipelines: N (nitrogen), P (phosphorus), K (potassium), temperature, humidity, pH, and rainfall predict the optimal crop from 22 species. Ideal for practicing the full AgroAI pipeline: preprocessing, feature engineering, model comparison, hyperparameter tuning, and evaluation. Small enough for rapid iteration, representative enough to demonstrate real challenges (class imbalance, feature correlation, seasonal variation)."
        },
        {
          type: "paragraph",
          text: "Dataset 4: ISRIC SoilGrids (global, 250m resolution). Open global soil property maps providing 15 soil characteristics (clay, sand, silt, organic carbon, pH, CEC, nitrogen, bulk density, etc.) at 6 standard depths (0-5cm through 100-200cm). Available via REST API or Python package (soilgrids). Use cases: soil-based crop recommendation features, site-specific fertilizer planning, soil health monitoring over time. Integration with ground-truth soil tests improves model accuracy by 15-25%."
        },
        {
          type: "paragraph",
          text: "Dataset 5: FAOSTAT (50+ years, 200+ countries). FAO's global agricultural database with annual time series for crop production, yields, area harvested, trade, and food supply. Available as CSV downloads or via the faostat Python package. Use cases: training yield prediction models, analyzing long-term production trends, benchmarking regional performance against global averages, building price forecasting features."
        },
        {
          type: "code",
          text: "Hands-On Exercise Guide:\n──────────────────────────────────────────────────────\nExercise 1: Crop Disease Classification (PlantVillage)\n  Goal: Build a CNN classifier achieving >90% accuracy\n  Steps:\n    1. Download PlantVillage from Kaggle\n    2. Split: 70% train, 15% val, 15% test (stratified by crop)\n    3. Apply data augmentation (rotation, flip, brightness)\n    4. Train ResNet-50 with transfer learning (ImageNet weights)\n    5. Evaluate: confusion matrix, per-class F1, top-3 accuracy\n  Benchmark: State-of-the-art = 99.4% (EfficientNet-B7 ensemble)\n\nExercise 2: Weed Detection (OpenSourceAgriculture)\n  Goal: Build object detection for targeted spraying\n  Steps:\n    1. Download DeepWeeds (17,509 images, 8 classes)\n    2. Convert to COCO format for YOLO/Mask R-CNN\n    3. Train YOLOv8-nano (fastest) and YOLOv8-medium (best balance)\n    4. Evaluate: mAP@0.5, inference speed, model size\n  Benchmark: mAP@0.5 > 0.85 for production deployment\n\nExercise 3: Crop Recommendation Pipeline\n  Goal: Full ML pipeline on tabular data\n  Steps:\n    1. Download Kaggle Crop Recommendation dataset\n    2. Preprocessing: range check, missing value handling\n    3. Feature engineering: NPK ratios, climate interactions\n    4. Model comparison: RF, XGB, SVM, KNN\n    5. Hyperparameter tuning with Optuna (30 trials)\n    6. Production inference with confidence gating\n  Benchmark: Macro-F1 > 0.95, inference < 1ms\n\nExercise 4: Soil-Crop Integration\n  Goal: Combine SoilGrids with crop recommendation\n  Steps:\n    1. Extract SoilGrids data for training locations\n    2. Merge soil properties with crop recommendation data\n    3. Compare model accuracy: with vs without soil data\n    4. Feature importance analysis: which soil properties matter\n  Expected: 15-25% accuracy improvement with soil features\n\nExercise 5: Yield Trend Analysis (FAOSTAT)\n  Goal: Build time-series yield prediction\n  Steps:\n    1. Download 30 years of country-level yield data\n    2. Engineer features: 3-year moving avg, trend, seasonality\n    3. Train ARIMA, Prophet, and LSTM models\n    4. Evaluate: RMSE, MAE, MAPE on held-out years\n  Benchmark: MAPE < 5% for 1-year-ahead prediction",
        },
        {
          type: "list",
          items: [
            "PlantVillage (54K images, 38 classes) is the benchmark dataset for crop disease detection — state-of-the-art achieves 99.4%.",
            "OpenSourceAgriculture provides 30+ weed datasets — enabling targeted herbicide application that reduces chemical use by 60-90%.",
            "ISRIC SoilGrids provides global soil properties at 250m resolution — adding soil features improves crop models by 15-25%.",
            "FAOSTAT offers 50+ years of global production data — essential for training time-series yield prediction models.",
            "The Crop Recommendation dataset (2,200 samples) is ideal for practicing the full ML pipeline from preprocessing to production.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Kaggle - Datasets (agriculture ML)",
            url: "https://www.kaggle.com/datasets",
            note: "Public datasets to practise on: crop yields, soil properties, weather and disease images.",
          },
          {
            label: "TensorFlow Datasets - plant_village",
            url: "https://www.tensorflow.org/datasets/catalog/plant_village",
            note: "A ready-to-load leaf disease benchmark for end-to-end pipeline exercises.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Hands-On Datasets",
          passPercent: 70,
          questions: [
            {
              question: "Why is PlantVillage the most widely-used dataset in agricultural disease detection?",
              options: [
                "It is the only available dataset",
                "It covers 14 crop species with 38 disease classes and 54K labeled images — providing sufficient diversity for training robust classifiers",
                "It is proprietary and exclusive",
                "It has the highest resolution images",
              ],
              answerIndex: 1,
            },
            {
              question: "How much can targeted herbicide application (using weed detection models) reduce chemical use compared to broadcast spraying?",
              options: [
                "10-20% reduction",
                "30-40% reduction",
                "60-90% reduction",
                "No reduction",
              ],
              answerIndex: 2,
            },
            {
              question: "What accuracy improvement does adding ISRIC SoilGrids data typically provide to crop recommendation models?",
              options: [
                "No improvement",
                "1-5% improvement",
                "5-10% improvement",
                "15-25% improvement",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the recommended train/val/test split for the PlantVillage disease classification exercise?",
              options: [
                "70/15/15 stratified by crop",
                "80/10/10",
                "60/20/20",
                "50/25/25",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
  ],
};
