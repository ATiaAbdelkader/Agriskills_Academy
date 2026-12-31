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

export const extraCourse31: ExtraCourse = {
  title: "AI Crop Recommendation Systems",
  description:
    "Learn to build ML systems that recommend optimal crops based on soil parameters, weather data, and geographic conditions. Covers feature engineering, ensemble methods, conformal prediction, and deployment using the AgroAI Crop Recommendation Engine.",
  category: "AgTech & AI",
  duration: "8 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 38,
  order: 31,
  instructor: "Dr. Aniket Asawale",
  instructorTitle: "ML & Precision Agriculture Researcher",
  modules: [
    {
      title: "Introduction to Crop Recommendation AI",
      objectives: [
        "Remember — state what a crop recommendation system is and what inputs it uses.",
        "Understand — explain how soil, climate, and market data combine into a recommendation.",
        "Apply — trace one recommendation from field data to a suggested crop.",
        "Evaluate — judge when to trust a model recommendation versus local experience.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Crop recommendation is one of the most impactful applications of AI in agriculture — it transforms complex multi-variable agronomic decisions into data-driven suggestions. A crop recommendation system ingests soil parameters (NPK levels, pH, moisture, EC, organic carbon), weather data (temperature, humidity, rainfall, wind speed), and geographic features (latitude, elevation, soil type) to predict which crops will produce the highest yield under given conditions. For a smallholder farmer with limited resources, the difference between the right and wrong crop choice can mean 50-200% yield variation — making accurate AI recommendations a life-changing technology.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=1z2n7BZtmYg",
          caption: "Watch: Crop Recommendation System with ML — how soil NPK, pH, and climate features drive crop suggestions.",
          summary: "A machine learning project that recommends crops. It shows how soil NPK, pH, and climate data feed the model and shape its suggestions.",
        },
        {
          type: "paragraph",
          text: "The AgroAI Crop Recommendation Engine uses a multi-model architecture with four key components: (1) Baseline classifiers — Random Forest (robust to outliers, handles mixed feature types), XGBoost (gradient boosting with regularization), SVM (effective in high-dimensional spaces), and KNN (simple, interpretable); (2) Neural network — deep learning alternative that captures complex non-linear relationships; (3) Stacking ensemble — meta-learner that combines base model predictions for improved accuracy; (4) Uncertainty quantification — conformal prediction that provides coverage guarantees instead of single overconfident predictions. The system processes sensor data, weather feeds, and geographic context to produce recommendations with calibrated confidence scores.",
        },
        {
          type: "paragraph",
          text: "Four critical challenges make crop recommendation harder than typical classification problems: (1) Class imbalance — some crops (rice, wheat) have 10-50× more training examples than niche crops (quinoa, saffron), causing models to be biased toward majority classes; (2) Geographic bias — models trained on Indian soil data may fail for Brazilian conditions because soil mineralogy, climate patterns, and farming practices differ fundamentally; (3) Temporal variation — the same field produces different optimal crops in different seasons, and climate change shifts historical patterns; (4) Uncertainty quantification — farmers need to know when the model is guessing vs. when it is confident, because acting on a wrong recommendation can cost an entire season's income.",
        },
        {
          type: "note",
          tone: "info",
          text: "The Indian government's Crop Insurance Scheme (PMFBY) processes 50 million+ farmer applications annually. AI crop recommendations could reduce insurance claims by 15-25% by guiding farmers toward crops better suited to their specific conditions — a potential savings of $2-3 billion per year in government subsidies.",
        },
        {
          type: "code",
          text: "Crop Recommendation System Architecture:\n──────────────────────────────────────────────────────\nInput Features (17+):\n  Soil: N, P, K, pH, moisture, EC, organic carbon, soil type\n  Weather: temperature, humidity, rainfall, wind speed\n  Geo: latitude, elevation, drainage class, season\n\nProcessing Pipeline:\n  1. Input validation (physical bounds check)\n  2. Feature engineering (8 interaction features)\n  3. SMOTE class balancing\n  4. Model ensemble (RF + XGBoost + SVM + NN)\n  5. Calibrated probability output\n  6. OOD detection (Mahalanobis + ensemble disagreement)\n  7. Confidence-gated recommendation\n\nOutput:\n  High confidence (>80%): Single crop + probability\n  Medium confidence (60-80%): Top-3 crops + probabilities\n  Low confidence (<60%): Warning + expert consultation advised\n\nClass Distribution Challenge:\nRice:     5,000 samples  (majority)\nWheat:    3,200 samples\nMaize:    2,800 samples\nSaffron:    87 samples  (minority)\nQuinoa:    120 samples  (minority)\n→ SMOTE generates synthetic samples for minority classes",
        },
        {
          type: "list",
          items: [
            "Crop recommendation systems analyze NPK, pH, moisture, EC, temperature, humidity, and rainfall to predict optimal crops.",
            "Class imbalance (rice 5,000 samples vs saffron 87) causes biased models — SMOTE balances training data.",
            "Geographic bias means models trained in India may fail in Brazil — regional retraining is essential.",
            "Conformal prediction provides calibrated uncertainty instead of overconfident single predictions.",
            "AI crop recommendations could reduce insurance claims by 15-25%, saving $2-3B annually in subsidies.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "GitHub Topics - Crop Recommendation (project gallery)",
            url: "https://github.com/topics/crop-recommendation",
            note: "Reference implementations of crop recommendation systems - study their features, data and model choices.",
          },
          {
            label: "Mendeley Data - Crop Recommendation Using Soil Properties and Weather dataset",
            url: "https://data.mendeley.com/datasets/8v757rr4st",
            note: "A ready-to-use dataset of soil and weather factors for building your own recommendation model.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Crop Recommendation Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why is class imbalance a problem specific to agricultural ML datasets?",
              options: [
                "Class imbalance only affects neural networks",
                "It makes the model smaller",
                "All crops have equal training data",
                "Staple crops (rice, wheat) have 10-50× more data than niche crops (saffron, quinoa), biasing predictions toward majority classes",
              ],
              answerIndex: 3,
            },
            {
              question: "What makes crop recommendation harder than typical image or text classification?",
              options: [
                "The same input can produce different optimal outputs depending on season, climate trends, and farmer context",
                "It requires less training data",
                "It has fewer classes",
                "It uses fewer features",
              ],
              answerIndex: 0,
            },
            {
              question: "What confidence threshold triggers a warning and expert consultation recommendation?",
              options: [
                "Below 90%",
                "Below 80%",
                "Below 60%",
                "Below 40%",
              ],
              answerIndex: 2,
            },
            {
              question: "How could AI crop recommendations impact government agricultural insurance programs?",
              options: [
                "No impact",
                "By guiding farmers toward better-suited crops, reducing claims by 15-25% and saving $2-3B annually",
                "By increasing insurance premiums",
                "By eliminating the need for insurance",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Feature Engineering for Agriculture",
      objectives: [
        "Remember — list the feature types used in crop models: soil, weather, agronomic, and market.",
        "Understand — explain why feature quality matters more than model choice.",
        "Apply — prepare a clean feature set from raw farm and climate data.",
        "Analyze — spot data leakage and redundancy risks in a feature pipeline.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Feature engineering transforms raw sensor and weather readings into informative inputs that capture agronomic relationships. Raw NPK values alone tell part of the story — but the interactions between nutrients tell the full story. Nitrogen and phosphorus interact synergistically: high N with low P produces different crop responses than moderate N with moderate P. The AgroAI system creates 8 agronomic interaction features: N×P, N×K, P×K (NPK cross-products capturing nutrient balance), temperature×moisture (heat stress index), temperature×humidity (vapor pressure deficit proxy), rainfall×humidity (waterlogging risk), pH×EC (salt-alkaline interaction), and moisture-rain ratio (drainage efficiency indicator).",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=DkLQtGqQedo",
          caption: "Introduction to feature engineering in machine learning — turning raw data into model-ready inputs.",
          summary: "An introduction to feature engineering in machine learning. It explains how raw farm data becomes inputs that a model can use.",
        },
        {
          type: "paragraph",
          text: "Categorical features require careful encoding for ML models. Soil type (Sandy, Laterite, Red, Alluvial, Black) uses one-hot encoding — creating binary columns for each type — because soil types have no inherent ordering. Drainage class (Poor, Moderately Poor, Well Drained, Somewhat Excessive) uses label encoding because drainage has a natural ordinal relationship. Season (Kharif/monsoon, Rabi/winter, Zaid/summer) is critical because the same soil conditions support completely different crops depending on the season. Encoding season as a categorical feature allows the model to learn season-specific patterns.",
        },
        {
          type: "paragraph",
          text: "Input jitter augmentation addresses a fundamental agricultural reality: sensor readings have noise, but the model must be robust to it. The technique adds controlled Gaussian noise (3.5% of the feature range per feature) to continuous inputs during training, forcing the model to learn smooth decision boundaries rather than memorizing exact values. Critically, interaction features must be recomputed after jittering — if N gets noise added but N×P doesn't, the model receives physically inconsistent inputs that degrade performance. This recomputation step is often overlooked and causes subtle accuracy drops.",
        },
        {
          type: "note",
          tone: "info",
          text: "Soil drainage mapping is a powerful but underused feature. Black soils (Vertisols) retain water and have poor drainage — ideal for rice but disastrous for groundnut. Sandy soils drain rapidly — perfect for potato and carrot but requiring frequent irrigation for tomato. Linking soil texture to drainage class creates a compound feature that captures real agronomic constraints better than either feature alone.",
        },
        {
          type: "code",
          text: "Feature Engineering Pipeline:\n──────────────────────────────────────────────────────\nRaw Features (12)          Engineered Features (8+5)\n──────────────────────────────────────────────────────\nN, P, K                   → N×P, N×K, P×K\nTemperature               → Temperature × Moisture\nHumidity                  → Temperature × Humidity\nRainfall                  → Rainfall × Humidity\npH, EC                    → pH × EC\nMoisture, Rainfall        → Moisture / Rain Ratio\nSoil type (categorical)   → One-hot encoded (5 columns)\nDrainage (ordinal)        → Label encoded (1 column)\nSeason (categorical)      → One-hot encoded (3 columns)\n\nInput Jitter (3.5% of range):\nOriginal N = 90 kg/ha, Range = 0-140\nJitter = 3.5% × 140 = 4.9 kg/ha\nAugmented N = 90 ± 4.9 (Gaussian noise)\n→ Recompute N×P, N×K with jittered N\n\nSoil Drainage → Crop Mapping:\n──────────────────────────────────────────────────────\nSoil Type     Drainage    Best Crops\n──────────────────────────────────────────────────────\nBlack         Poor        Rice, Wheat\nRed           Moderate    Cotton, Groundnut\nAlluvial      Well        Sugarcane, Jute\nSandy         Excessive   Potato, Carrot\nLaterite      Moderate    Tea, Coffee",
        },
        {
          type: "list",
          items: [
            "NPK cross-product features (N×P, N×K, P×K) capture non-linear nutrient interactions that raw values miss.",
            "Interaction features must be recomputed after jitter augmentation — inconsistent features degrade model performance.",
            "Soil drainage mapping links texture to water behavior, capturing constraints like Black soil's poor drainage (ideal for rice, disastrous for groundnut).",
            "Moisture-rain ratio indicates drainage efficiency — high ratio means soil retains water well, low ratio means rapid drainage.",
            "One-hot encoding for unordered categories (soil type), label encoding for ordered categories (drainage class).",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "ISRIC - SoilGrids: Global gridded soil information",
            url: "https://soilgrids.org/",
            note: "Open 250 m soil-property maps (pH, texture, organic carbon) - a goldmine of input features.",
          },
          {
            label: "SoilGrids (GitHub)",
            url: "https://github.com/ISRICWorldSoil/SoilGrids",
            note: "Code and methodology behind the global soil data layers you can pull as features.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Feature Engineering",
          passPercent: 60,
          questions: [
            {
              question: "Why must interaction features (like N×P) be recomputed after input jitter augmentation?",
              options: [
                "To increase the total feature count",
                "To save computation time",
                "If only raw features get noise but interactions don't, the model receives physically inconsistent inputs",
                "Because the original values are deleted",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is the temperature×moisture interaction feature agronomically meaningful?",
              options: [
                "It measures soil pH",
                "It tracks GPS coordinates",
                "It measures soil compaction",
                "It acts as a heat stress index — high temperature with low moisture creates drought stress, high temperature with high moisture creates disease risk",
              ],
              answerIndex: 3,
            },
            {
              question: "Why should soil type use one-hot encoding while drainage class uses label encoding?",
              options: [
                "They should both use the same encoding",
                "Soil types have no inherent ordering, while drainage has a natural ordinal progression from poor to excessive",
                "Label encoding is always better",
                "One-hot encoding only works for binary features",
              ],
              answerIndex: 1,
            },
            {
              question: "What does a low moisture-rain ratio indicate about a field?",
              options: [
                "The soil drains rapidly — water runs off rather than being retained",
                "The field has high organic matter",
                "The field is ideal for rice",
                "The field floods easily",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Model Training & Evaluation",
      objectives: [
        "Remember — name the evaluation metrics for classification and regression models.",
        "Understand — explain the difference between training accuracy and real-world performance.",
        "Apply — split data correctly and read a confusion matrix or error report.",
        "Evaluate — judge whether a model generalises beyond the fields it trained on.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Model selection for crop recommendation requires balancing accuracy, interpretability, speed, and robustness. Random Forest is the workhorse — it handles mixed feature types (continuous + categorical), is robust to outliers, provides feature importance rankings, and rarely overfits with proper hyperparameters. XGBoost often achieves the highest raw accuracy through gradient boosting with L1/L2 regularization. SVM excels when the number of samples is small relative to features. KNN provides a simple baseline and is interpretable (the prediction is literally the most common crop among similar historical cases). The neural network captures complex non-linear patterns but requires more data and is harder to interpret.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=fSytzGwwBVw",
          caption: "Watch: Cross Validation Explained (StatQuest) — evaluating models honestly before trusting their accuracy.",
          summary: "A StatQuest lesson on cross-validation in machine learning. It explains how to evaluate models honestly before trusting their accuracy.",
        },
        {
          type: "paragraph",
          text: "Hyperparameter tuning uses Optuna with 30 trials and 3-fold cross-validation. Key hyperparameters and their typical ranges: Random Forest (n_estimators: 100-500, max_depth: 5-30, min_samples_split: 2-10); XGBoost (learning_rate: 0.01-0.3, max_depth: 3-10, n_estimators: 100-500, subsample: 0.6-1.0); SVM (C: 0.1-100, kernel: rbf/linear/poly, gamma: scale/auto); Neural network (hidden layers: 1-3, neurons: 32-256, dropout: 0.1-0.5, learning_rate: 0.001-0.01). The system enforces anti-overfitting gates: training-validation accuracy gap ≤6%, validation-test gap ≤4% — if exceeded, the model is rejected regardless of apparent accuracy.",
        },
        {
          type: "paragraph",
          text: "Evaluation metrics matter more than accuracy alone. Macro-F1 score is the primary metric because it treats all crop classes equally regardless of sample size — a model that correctly predicts rice 99% of the time but fails on saffron entirely would have high accuracy but low macro-F1. The metric calculates F1 (harmonic mean of precision and recall) for each class independently, then averages without weighting. Additional metrics: balanced accuracy (handles class imbalance), Cohen's kappa (accounts for chance agreement), and Matthews correlation coefficient (balanced even with skewed class distribution).",
        },
        {
          type: "paragraph",
          text: "Model calibration using isotonic regression ensures predicted probabilities match actual frequencies — a critical requirement for farmer trust. Without calibration, a model might say '80% confident about rice' but be correct only 60% of the time (overconfident). Isotonic regression fits a non-parametric mapping from raw model scores to calibrated probabilities using a pool-adjacent-violators algorithm. Platt scaling (logistic regression on model outputs) is an alternative for smaller datasets. Calibration quality is measured by Expected Calibration Error (ECE) — aim for ECE <0.05.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Overconfidence in crop recommendation can be devastating. A farmer who plants based on a 95% confident recommendation that is wrong loses an entire season's investment ($500-2,000 for smallholders). This is why conformal prediction and calibrated probabilities are essential — they honestly communicate uncertainty rather than hiding it behind false precision.",
        },
        {
          type: "code",
          text: "Model Comparison (typical results on AgroAI dataset):\n──────────────────────────────────────────────────────\nModel            Macro-F1  Accuracy  Speed    Interpretable\n──────────────────────────────────────────────────────\nRandom Forest    0.92      93.5%     Fast     Yes (feature imp.)\nXGBoost          0.94      94.8%     Fast     Partial (SHAP)\nSVM (RBF)        0.90      91.2%     Medium   No\nKNN (k=5)        0.87      88.4%     Slow     Yes (neighbor list)\nNeural Network   0.93      94.1%     Fast**   No\nStacking (RF+XGB+SVM) 0.95  95.2%   Slow     No\n──────────────────────────────────────────────────────\n** Fast at inference, slow to train\n\nAnti-Overfitting Gates:\nMetric                      Threshold   Action if exceeded\n──────────────────────────────────────────────────────\nTraining-Validation gap     ≤6%         Reject model\nValidation-Test gap         ≤4%         Reject model\nCross-val std deviation     ≤3%         Flag for review\nExpected Calibration Error  <0.05       Recalibrate\n\nOptuna Hyperparameter Search Space:\nRF:   n_estimators=[100-500], max_depth=[5-30]\nXGB:  lr=[0.01-0.3], depth=[3-10], subsample=[0.6-1.0]\nSVM:  C=[0.1-100], kernel=[rbf,linear,poly]\nNN:   layers=[1-3], neurons=[32-256], dropout=[0.1-0.5]",
        },
        {
          type: "list",
          items: [
            "Macro-F1 score treats all crop classes equally — critical when saffron (87 samples) matters as much as rice (5,000).",
            "Training-validation gap must be ≤6% and validation-test gap ≤4% — exceeded thresholds reject the model.",
            "Isotonic regression calibrates probabilities so '75% confident about rice' means correct 75% of the time.",
            "Expected Calibration Error (ECE) should be <0.05 — lower is better for farmer trust.",
            "Random Forest provides feature importance rankings, making it the most interpretable option for agronomists.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "scikit-learn - Cross-validation: evaluating estimator performance",
            url: "https://scikit-learn.org/stable/modules/cross_validation.html",
            note: "The canonical guide to splitting data and scoring models honestly.",
          },
          {
            label: "scikit-learn - Supervised learning user guide",
            url: "https://scikit-learn.org/stable/supervised_learning.html",
            note: "From linear models to trees and neighbors - the algorithms crop recommenders typically start from.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Model Training & Evaluation",
          passPercent: 60,
          questions: [
            {
              question: "Why is macro-F1 score preferred over simple accuracy for crop recommendation?",
              options: [
                "It computes faster",
                "It treats all classes equally regardless of sample size — a model guessing 'rice' every time would score 0 on macro-F1 despite high accuracy",
                "It always produces higher values",
                "It doesn't require test data",
              ],
              answerIndex: 1,
            },
            {
              question: "What happens if a model's training-validation accuracy gap exceeds 6%?",
              options: [
                "The model is recalibrated",
                "The model is deployed anyway",
                "The model is rejected regardless of its apparent accuracy — it has overfit",
                "More training data is automatically added",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is model calibration essential for farmer-facing recommendations?",
              options: [
                "Calibration makes the model faster",
                "Calibration is only needed for neural networks",
                "Farmers prefer high numbers",
                "Without calibration, '80% confident' predictions may only be correct 60% of the time — overconfidence costs farmers entire seasons",
              ],
              answerIndex: 3,
            },
            {
              question: "What is Expected Calibration Error (ECE) and what threshold should it meet?",
              options: [
                "ECE measures the gap between predicted probabilities and actual frequencies — should be <0.05",
                "ECE counts the number of features — should be <10",
                "ECE measures model file size — should be <1 MB",
                "ECE measures training speed — should be <1 second",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Ensemble Methods & Stacking",
      objectives: [
        "Remember — define ensemble learning and list common techniques.",
        "Understand — explain why combining models reduces prediction error.",
        "Apply — combine base models into an ensemble for a crop task.",
        "Analyze — compare a single model against an ensemble on the same validation data.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Ensemble methods exploit a fundamental machine learning principle: combining diverse models produces better predictions than any single model. The intuition is analogous to asking multiple experts with different specializations — a soil scientist, a meteorologist, and an agronomist will collectively make better crop decisions than any one of them alone. Random Forest achieves this through bagging (training each tree on a bootstrap sample with random feature subsets). XGBoost achieves it through sequential boosting (each tree corrects errors of the previous). But stacking goes further — it trains a completely new model (meta-learner) on the predictions of these base models, learning which model to trust for which types of inputs.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=gkXX4h3qYm4",
          caption: "Watch: What is Random Forest? — bagging, feature randomness, and why ensembles beat single trees.",
          summary: "An explainer on random forests. It covers bagging, feature randomness, and why ensembles of trees often beat a single tree.",
        },
        {
          type: "paragraph",
          text: "The AgroAI stacking architecture uses three base learners: Random Forest (captures non-linear interactions with bagging robustness), XGBoost (captures residual patterns through gradient boosting), and SVM (captures decision boundaries in high-dimensional projected space). Each base learner produces class probability vectors — for example, [0.82 rice, 0.12 wheat, 0.06 maize]. These probability vectors are concatenated into a meta-feature vector of length 3 × num_classes, which feeds into a logistic regression meta-learner. The meta-learner learns that Random Forest is more reliable for rice predictions, XGBoost is better for legumes, and SVM handles edge cases in temperature extremes.",
        },
        {
          type: "paragraph",
          text: "Stacking is adopted only if it improves validation macro-F1 by at least 0.5% over the best base model. This threshold exists because stacking adds complexity, training time, and maintenance overhead — the accuracy gain must justify the cost. In practice, stacking typically improves performance by 0.5-2% on crop recommendation tasks. If the improvement is below 0.5%, the system defaults to the best single model (usually XGBoost). The meta-learner is trained using 5-fold out-of-fold predictions from the base learners to prevent data leakage.",
        },
        {
          type: "paragraph",
          text: "Hierarchical classification mirrors agronomic reasoning: first predict the crop family (cereals, legumes, fruits, vegetables, spices), then predict the specific crop within that family. This reduces the number of classes at each decision point — instead of choosing between 22 crops simultaneously, the first classifier chooses between 5 families, and the second classifier chooses between 3-6 crops within the selected family. This approach typically improves accuracy by 1-3% because intra-family distinctions are easier to learn than inter-family distinctions. It also produces more interpretable reasoning: 'Your soil and climate conditions suggest legumes → specifically groundnut.'",
        },
        {
          type: "note",
          tone: "info",
          text: "Feature importance from the ensemble provides actionable agronomic insights. If N×P interaction is the top feature, it tells the farmer that nitrogen-phosphorus balance matters more than either nutrient alone. This actionable intelligence — 'your N is fine, your P is low, and the N:P ratio is suboptimal' — is more useful than just knowing the recommended crop.",
        },
        {
          type: "code",
          text: "Stacking Architecture:\n──────────────────────────────────────────────────────\nInput Features (17+ agronomic features)\n        │\n        ├─→ Random Forest    → P(RF): [0.82 rice, 0.12 wheat, 0.06 maize]\n        ├─→ XGBoost           → P(XGB): [0.78 rice, 0.15 wheat, 0.07 maize]\n        └─→ SVM               → P(SVM): [0.75 rice, 0.18 wheat, 0.07 maize]\n                │\n                ↓\n        Meta-Feature Vector: [0.82, 0.12, 0.06, 0.78, 0.15, 0.07, 0.75, 0.18, 0.07]\n                │\n                ↓\n        Logistic Regression Meta-Learner → Final: Rice (81%)\n\nHierarchical Classification:\n──────────────────────────────────────────────────────\nLevel 1: Family Classifier (5 classes)\n  Cereals (35%) → Legumes (25%) → Vegetables (20%)\n  → Fruits (12%) → Spices (8%)\n\nLevel 2: Crop Classifier within selected family\n  If Legumes → Groundnut (45%) → Soybean (30%) → Chickpea (25%)\n\nAccuracy Improvement:\nFlat classification: 93.5% macro-F1\nHierarchical: 95.2% macro-F1 (+1.7%)\n\nAdoption Gate:\nIf stacking_improvement < 0.5% → Use best single model\nIf stacking_improvement ≥ 0.5% → Deploy stacking ensemble",
        },
        {
          type: "list",
          items: [
            "Stacking trains a meta-learner on base model predictions, learning which model to trust for which input patterns.",
            "Stacking is adopted only if it improves validation macro-F1 by ≥0.5% over the best base model.",
            "Hierarchical classification first predicts crop family, then specific crop — typically improving accuracy by 1-3%.",
            "Feature importance from ensembles provides actionable agronomic insights (e.g., N:P ratio matters more than N alone).",
            "Out-of-fold predictions prevent data leakage during meta-learner training.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "scikit-learn - Ensembles: gradient boosting, forests, bagging, voting, stacking",
            url: "https://scikit-learn.org/stable/modules/ensemble.html",
            note: "The user-guide reference for the ensemble methods that win crop prediction contests.",
          },
          {
            label: "scikit-learn example - Combine predictors using stacking",
            url: "https://scikit-learn.org/stable/auto_examples/ensemble/plot_stack_predictors.html",
            note: "Worked stacking example: base models feeding a meta-model on out-of-fold predictions.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Ensemble Methods",
          passPercent: 60,
          questions: [
            {
              question: "Why does stacking typically outperform individual models?",
              options: [
                "It uses more training data",
                "The meta-learner learns which base model to trust for different input patterns, combining complementary strengths",
                "It runs models in parallel",
                "It uses simpler algorithms",
              ],
              answerIndex: 1,
            },
            {
              question: "Why must meta-learner training use out-of-fold predictions rather than in-sample predictions?",
              options: [
                "It produces higher accuracy on paper",
                "Out-of-fold is faster",
                "In-sample predictions would cause data leakage — the meta-learner would memorize base model outputs rather than learning generalizable patterns",
                "Out-of-fold requires less memory",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the practical benefit of hierarchical classification for a farmer?",
              options: [
                "It uses fewer features",
                "It eliminates the need for soil testing",
                "It trains faster",
                "It produces interpretable reasoning: 'Your conditions suggest legumes → specifically groundnut' instead of just 'groundnut'",
              ],
              answerIndex: 3,
            },
            {
              question: "What minimum improvement threshold must stacking meet to be adopted over a single model?",
              options: [
                "10% F1 improvement",
                "5% accuracy improvement",
                "0.5% macro-F1 improvement",
                "0.1% improvement",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Out-of-Distribution Detection",
      objectives: [
        "Remember — define out-of-distribution data in an agricultural context.",
        "Understand — explain why novel soils, climates, or practices break model assumptions.",
        "Apply — flag inputs outside the training distribution before recommending.",
        "Evaluate — judge when a model should abstain rather than guess.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Out-of-distribution (OOD) detection answers a critical question: 'Has the model seen data like this before?' In agriculture, OOD inputs arise from three common scenarios: (1) Geographic transfer — a farmer in Cambodia queries a model trained on Indian soil data; (2) Sensor malfunction — an ADC failure produces impossible readings (N=999, pH=-2); (3) Novel conditions — climate change creates temperature-moisture combinations that never existed in historical training data. Without OOD detection, the model will confidently make predictions on these inputs — predictions that are likely wrong and could cost the farmer a season's income.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=veYq6EWZyVc",
          caption: "Watch: MIT 6.S191 — Uncertainty in Deep Learning — knowing when a model doesn't know, and OOD robustness.",
          summary: "An MIT lecture on uncertainty in deep learning. It explains how models handle unfamiliar inputs and how to know when a model does not know.",
        },
        {
          type: "paragraph",
          text: "AgroAI uses two complementary OOD detection methods: (1) Mahalanobis distance — measures the statistical distance of a new sample from the centroid of the training distribution, accounting for correlations between features. Unlike Euclidean distance, Mahalanobis considers that N and P are correlated in real soil, so a sample with N=100, P=10 may be farther from training data than N=50, P=50 even though the Euclidean distances are similar. Samples with Mahalanobis distance above the 95th percentile of training distances are flagged as OOD. (2) Ensemble disagreement — measures variance across Random Forest trees. If trees disagree significantly (high entropy in the prediction distribution), the input is likely unfamiliar. A sample where 40% of trees say rice, 35% say wheat, and 25% say maize signals high uncertainty.",
        },
        {
          type: "paragraph",
          text: "Conformal prediction transforms point predictions into prediction sets with mathematical coverage guarantees. Instead of saying 'the crop is rice,' conformal prediction says 'the crop is in {rice, wheat} with 90% confidence.' The coverage guarantee: with significance level α=0.10, the prediction set contains the true crop with at least 90% probability, regardless of the data distribution or model used. This is remarkable because it works with ANY model — Random Forest, neural network, or even a human expert. The catch: wider sets (less certain predictions) are more likely to be correct, so the farmer sees both the recommended crops and the uncertainty level.",
        },
        {
          type: "note",
          tone: "info",
          text: "Conformal prediction has a beautiful property: the coverage guarantee is distribution-free. It works even if the test distribution differs from training distribution (within limits). This makes it ideal for agriculture where future conditions may differ from historical patterns due to climate change, new pest introductions, or changing farming practices.",
        },
        {
          type: "code",
          text: "OOD Detection Methods:\n──────────────────────────────────────────────────────\nMethod 1: Mahalanobis Distance\n  D_M(x) = sqrt((x - μ)ᵀ Σ⁻¹ (x - μ))\n  where μ = training mean, Σ = covariance matrix\n  Flag if D_M > 95th percentile of training distances\n\n  Example:\n  Training centroid: N=60, P=45, K=40\n  New sample: N=120, P=10, K=20\n  → Mahalanobis distance = 4.2 (flagged: above 95th percentile)\n  → OOD: This soil profile is unlike anything in training data\n\nMethod 2: Ensemble Disagreement\n  Random Forest with 200 trees:\n  Sample A: 185 trees say rice, 10 wheat, 5 maize → Low uncertainty\n  Sample B: 80 rice, 75 wheat, 45 maize → High uncertainty → OOD\n\nConformal Prediction Output:\n──────────────────────────────────────────────────────\nConfidence  Prediction Set              Recommendation\n──────────────────────────────────────────────────────\n>80%        {Rice}                      Plant rice\n60-80%      {Rice, Wheat, Maize}        Consider top 3\n<60%        {Rice, Wheat, Maize,        Consult agronomist\n             Groundnut, Cotton}          before deciding\n\nα = 0.10 → guaranteed 90% coverage",
        },
        {
          type: "list",
          items: [
            "OOD inputs arise from geographic transfer, sensor malfunction, and novel climate conditions — all common in agriculture.",
            "Mahalanobis distance accounts for feature correlations — N and P are correlated in real soil, so distance must reflect this.",
            "Ensemble disagreement (variance across Random Forest trees) flags uncertain predictions — high entropy = unfamiliar input.",
            "Conformal prediction at α=0.10 guarantees the true crop is in the prediction set with at least 90% probability.",
            "Wider prediction sets honestly communicate uncertainty — a set of 5 crops means 'I am not sure' in mathematical terms.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Generalized Out-of-Distribution Detection: A Survey (arXiv)",
            url: "https://arxiv.org/abs/2110.11334",
            note: "The reference survey - why models must know when an input is outside their training world.",
          },
          {
            label: "Awesome Out-of-Distribution Detection (GitHub)",
            url: "https://github.com/huytransformer/Awesome-Out-Of-Distribution-Detection",
            note: "Curated papers and methods for flagging novel crops, soils or conditions the model never saw.",
          },
          ],
        },
        {
          type: "quiz",
          title: "OOD Detection & Uncertainty",
          passPercent: 60,
          questions: [
            {
              question: "Why is Mahalanobis distance preferred over Euclidean distance for agricultural OOD detection?",
              options: [
                "Mahalanobis accounts for correlations between features — N and P are correlated in real soil, so distance must reflect this",
                "Euclidean distance cannot handle negative values",
                "Mahalanobis is always larger than Euclidean",
                "It is faster to compute",
              ],
              answerIndex: 0,
            },
            {
              question: "What does high ensemble disagreement (variance across Random Forest trees) indicate?",
              options: [
                "The model is very confident",
                "The input is likely unfamiliar to the model — trees disagree because they were not trained on similar patterns",
                "The model needs more features",
                "The input is from the training distribution",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is conformal prediction's distribution-free coverage guarantee particularly valuable for agriculture?",
              options: [
                "It works only for crop recommendation",
                "It makes training faster",
                "Future climate conditions may differ from historical patterns — conformal prediction still provides valid uncertainty estimates",
                "It eliminates the need for training data",
              ],
              answerIndex: 2,
            },
            {
              question: "If a conformal prediction set contains {Rice, Wheat, Maize, Groundnut, Cotton}, what should the farmer do?",
              options: [
                "Ignore the recommendation",
                "Plant all five crops simultaneously",
                "Plant the first crop in the list",
                "Consult an agronomist — the large set indicates high model uncertainty",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Deploying Crop Recommendation Models",
      objectives: [
        "Remember — list the components of a deployed recommendation service.",
        "Understand — explain how feedback loops improve or degrade deployed models.",
        "Apply — design a deployment with monitoring, rollback, and retraining triggers.",
        "Create — sketch an end-to-end deployment plan for a farm advisory service.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Production deployment transforms a trained model from a research artifact into a reliable agricultural service. The deployment stack consists of: (1) Model serving — FastAPI endpoint with input validation, feature engineering, model inference, and output formatting; (2) Containerization — Docker packaging for reproducible environments; (3) API gateway — authentication, rate limiting, and request routing; (4) Model registry — versioned storage of trained models with metadata (training date, features used, performance metrics); (5) Monitoring — real-time tracking of prediction distributions, latency, error rates, and data drift.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pJ_nCklQ65w",
          caption: "Watch: Deploying ML with FastAPI, Docker & AWS — packaging a trained crop-recommendation model as a live API.",
          summary: "A tutorial on deploying machine learning with FastAPI, Docker, and AWS. It shows how to package a trained model as a live API.",
        },
        {
          type: "paragraph",
          text: "The inference pipeline follows a strict sequence: (1) Input validation — physical bounds check (N: 0-140, P: 0-145, K: 0-205, pH: 3.5-9.5, temperature: -5 to 55°C); (2) Feature engineering — compute 8 interaction features and encode categoricals; (3) Model ensemble — run RF, XGBoost, SVM, neural network; (4) Calibrated probabilities — isotonic regression mapping; (5) OOD check — Mahalanobis distance and ensemble disagreement; (6) Confidence gating — high (>80%): single recommendation; medium (60-80%): top-3 with probabilities; low (<60%): warning with expert consultation advisory; (7) Response formatting — JSON with crop name, probability, confidence level, and key influencing features.",
        },
        {
          type: "paragraph",
          text: "Model retraining is scheduled quarterly as new sensor data accumulates. The temporal validation framework ensures models generalize across seasons — training data from January-March, validated on April-June, tested on July-September. Geographic grouping prevents data leakage — all samples from a single farm stay in the same split. Before deploying a retrained model, it must pass all anti-overfitting gates and improve macro-F1 by at least 0.3% over the current production model. This 'champion-challenger' approach prevents accidental accuracy regression.",
        },
        {
          type: "paragraph",
          text: "Graceful degradation handles the inevitable failures: if the model is down, return the last-known good recommendation for the field; if a single sensor is offline, impute from neighboring sensors; if the API times out (5-second limit), return a cached recommendation. The farmer should never see an error — they should always receive at least a conservative recommendation with appropriate caveats. Monitoring dashboards track prediction distribution shifts (if suddenly 80% of recommendations are one crop, something is wrong), latency percentiles (p95 <2 seconds), and data drift (input feature distributions shifting from training data).",
        },
        {
          type: "note",
          tone: "warn",
          text: "Model monitoring is not optional — ML models degrade silently in production. A sensor calibration drift of 5% can shift prediction distributions without triggering errors. Quarterly retraining, continuous monitoring of prediction distributions, and automatic alerts on distribution shifts (KL divergence >0.1) catch degradation before it affects farmers.",
        },
        {
          type: "code",
          text: "Production Deployment Architecture:\n──────────────────────────────────────────────────────\nFarmer App → API Gateway → FastAPI Inference Server\n                                  │\n                    ┌─────────────┼─────────────┐\n                    ↓             ↓              ↓\n              Input Validation  Feature Eng   Model Registry\n              (bounds check)    (8 features)  (versioned ML)\n                    │             │              │\n                    └─────────────┼─────────────┘\n                                  ↓\n                          Ensemble Inference\n                    ┌─────────────┼─────────────┐\n                    ↓             ↓              ↓\n                    RF           XGBoost         SVM\n                    │             │              │\n                    └─────────────┼─────────────┘\n                                  ↓\n                        Calibrated Probabilities\n                                  ↓\n                          OOD Detection\n                                  ↓\n                        Confidence Gating\n                    ┌─────────────┼─────────────┐\n                    ↓             ↓              ↓\n                  >80%          60-80%         <60%\n               Single crop    Top-3 crops    Warning +\n              + probability  + probabilities  expert advice\n──────────────────────────────────────────────────────\n\nRetraining Schedule:\nQuarterly: Retrain with accumulated data\nPre-deploy: Pass anti-overfitting gates + 0.3% improvement\nValidation: Temporal split (train Jan-Mar, test Apr-Jun)\n\nGraceful Degradation:\nModel down    → Last-known good recommendation\nSensor offline → Impute from neighboring sensors\nAPI timeout    → Return cached recommendation\nNever show error to farmer",
        },
        {
          type: "list",
          items: [
            "Physical bounds validation prevents impossible sensor readings (N: 0-140, pH: 3.5-9.5) from causing wrong recommendations.",
            "Quarterly retraining with temporal validation ensures models generalize across seasons.",
            "Champion-challenger approach: new models must improve macro-F1 by ≥0.3% to replace production models.",
            "Graceful degradation ensures farmers always receive at least a conservative recommendation — never an error.",
            "Prediction distribution monitoring catches silent model degradation — KL divergence >0.1 triggers alerts.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "MLflow (GitHub)",
            url: "https://github.com/mlflow/mlflow",
            note: "Open-source platform for tracking experiments, packaging models and running the model registry.",
          },
          {
            label: "MLflow - Open-source AI/ML platform",
            url: "https://mlflow.org/",
            note: "Docs and guides for moving a trained crop recommender from notebook to production service.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Model Deployment",
          passPercent: 60,
          questions: [
            {
              question: "Why must new models pass both anti-overfitting gates AND show ≥0.3% improvement before replacing the production model?",
              options: [
                "The champion-challenger approach prevents accidental accuracy regression while allowing genuine improvements",
                "It reduces deployment costs",
                "The 0.3% threshold is arbitrary",
                "To make training faster",
              ],
              answerIndex: 0,
            },
            {
              question: "What should happen if the crop recommendation API times out during a farmer's request?",
              options: [
                "Return an error message",
                "Return a cached recommendation with appropriate caveats — the farmer should never see an error",
                "Restart the server automatically",
                "Return a random crop recommendation",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is prediction distribution monitoring important for deployed models?",
              options: [
                "It saves storage space",
                "It improves model accuracy",
                "Models degrade silently — if 80% of recommendations suddenly become one crop, something is wrong (sensor drift, data shift)",
                "It reduces latency",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the correct sequence for the inference pipeline?",
              options: [
                "Feature Engineering → Input Validation → Output → Monitoring",
                "Model Ensemble → Input Validation → Feature Engineering → Output",
                "Inference → Validation → Feature Engineering → Output",
                "Input Validation → Feature Engineering → Model Ensemble → Calibrated Probabilities → OOD Check → Confidence Gating → Response",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
