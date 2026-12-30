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

export const extraCourse71: ExtraCourse = {
  title: "AI-Powered Livestock Health Monitoring",
  description: "Deploy AI and IoT sensors to monitor animal health in real-time -- detecting disease early, tracking behavior patterns, and optimizing feed management for cattle, poultry, and swine operations.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 43,
  instructor: "Dr. Priya Sharma",
  instructorTitle: "Veterinary AI Researcher",
  order: 71,
  modules: [
    {
      title: "IoT Sensors, Wearables & Monitoring Architecture",
      objectives: [
        "Remember — list the main sensor and wearable types used in livestock monitoring.",
        "Understand — explain how an on-farm IoT architecture moves data from collar to dashboard.",
        "Apply — design a sensor layout and alert workflow for a target species and goal.",
        "Evaluate — judge which monitoring investments pay back for a given herd size.",
      ],
      content: [
        { type: "paragraph", text: "Modern livestock monitoring uses wearable sensors (ear tags, collars, leg bands, rumen boluses) and environmental sensors (cameras, microphones, floor load cells) to continuously track animal health and behavior. A single smart collar can monitor temperature, activity, rumination, and location 24/7. The global smart livestock farming market reached $4.2 billion in 2024 and is projected to reach $9.8 billion by 2030, driven by rising labor costs, antibiotic resistance concerns, and growing demand for animal welfare compliance." },
        { type: "paragraph", text: "Wearable Sensor Technologies by Animal: (1) Cattle: Rumen boluses (ingested, measure pH and temperature continuously, 3-5 year battery), ear tags (accelerometer + temperature + GPS, 2-3 year battery), neck collars (accelerometer for rumination, activity, feeding time), leg bands (step counters for lameness). (2) Poultry: Leg bands (accelerometer for activity), breast-mounted sensors (body temperature), environmental sensors dominate (cameras, microphones, floor load cells for flock weight). (3) Swine: Ear tags (temperature + activity), collar sensors (feeding behavior), floor load cells (individual weight tracking in group housing)." },
        { type: "paragraph", text: "Sensor Comparison Table: (1) Rumen bolus (cattle): temperature + pH, accuracy +/-0.1C, battery 3-5 years, cost $50-100/animal, best for metabolic disease detection. (2) Smart ear tag (cattle/pig): accelerometer + temp + GPS, accuracy +/-0.3C, battery 2-3 years, cost $25-50/animal, best for general health + estrus. (3) Neck collar (cattle): accelerometer + microphone, rumination accuracy 95%, battery 3-5 years, cost $30-60/animal, best for nutrition monitoring. (4) Leg band (poultry): accelerometer, activity accuracy 90%, battery 6-12 months, cost $5-15/bird (broilers) or reusable $30 (layers). (5) Camera (all species): visual + thermal, body condition accuracy 85-95%, no battery (wired), cost $200-1,000/camera, best for behavioral analysis at scale." },
        { type: "paragraph", text: "Communication Protocols: (1) LoRaWAN: 2-10 km range, 1 kbps, ideal for pasture cattle. One gateway covers 500+ animals. (2) Bluetooth Low Energy (BLE): 10-50m range, 1 Mbps, ideal for barn environments. (3) Zigbee: 10-100m range, 250 kbps, mesh networking for barn density. (4) NB-IoT/4G: cellular connectivity for remote monitoring, $2-5/month per device. (5) Wi-Fi: high bandwidth for camera systems, limited range in barns due to metal roofing. Most operations use hybrid architecture: BLE from sensors to barn gateway, then LoRaWAN or cellular to cloud." },
        { type: "paragraph", text: "Data Volume and Bandwidth Planning: A 200-cow dairy with smart collars generates: temperature (1 reading/10 min = 28,800/day), rumination (1 count/hour = 4,800/day), activity (1 acceleration sample/min = 288,000/day), location (1 GPS fix/15 min = 1,920/day). Total raw: approximately 50 MB/day wearable data + 500 MB/day camera data. Edge processing reduces this to 1-5 MB/day of summaries (alerts, aggregates, compressed features) that upload via cellular. Design your pipeline to process locally and transmit summaries -- never stream raw sensor data to the cloud." },
        { type: "note", tone: "info", text: "Start with rumen boluses for cattle (most diagnostic value per dollar) or thermal cameras for poultry (non-invasive, no per-animal hardware). Avoid the mistake of buying every sensor type at once. Pilot one sensor modality on 30-50 animals for one production cycle, validate alerts against veterinary diagnosis, then expand." },
        { type: "code", text: "LIVESTOCK SENSOR COMPARISON\n\nSensor Type       │ Metrics          │ Battery  │ Cost/Animal │ Best For\n──────────────────┼──────────────────┼──────────┼─────────────┼──────────\nRumen bolus       │ Temp + pH        │ 3-5 yrs  │ $50-100     │ Metabolic\nSmart ear tag     │ Accel + temp +GPS│ 2-3 yrs  │ $25-50      │ General\nNeck collar       │ Accel + mic      │ 3-5 yrs  │ $30-60      │ Rumination\nLeg band (poultry)│ Accelerometer    │ 6-12 mo  │ $5-15       │ Activity\nCamera (thermal)  │ Visual + thermal │ N/A      │ $200-1,000  │ Behavior\n\nCOMMUNICATION PROTOCOLS\n───────────────────────\nProtocol  │ Range   │ Speed   │ Power   │ Best For\n──────────┼─────────┼─────────┼─────────┼─────────────\nLoRaWAN   │ 2-10 km │ 1 kbps  │ Ultra-low│ Pastures\nBLE       │ 10-50m  │ 1 Mbps  │ Low     │ Barns\nZigbee    │ 10-100m │ 250 kbps│ Low     │ Dense barns\nNB-IoT    │ Cellular│ 100 kbps│ Medium  │ Remote areas\nWi-Fi     │ 50-100m │ 50 Mbps │ High    │ Cameras\n\nDATA VOLUME (200-cow dairy)\n────────────────────────────\nData Type    │ Raw/day    │ After Edge │ Reduction\n─────────────┼────────────┼────────────┼───────────\nWearable     │ 50 MB      │ 1 MB       │ 98%\nCamera       │ 500 MB     │ 4 MB       │ 99%\nTotal        │ 550 MB     │ 5 MB       │ 99%\n\nUpload via cellular (5 MB/day) = $2-5/month" },
        { type: "video", caption: "What is an IoT-based livestock monitoring system? Sensors, tracking and health alerts.", url: "https://www.youtube.com/watch?v=TydfT1uF9_M" },
        { type: "video", caption: "Watch: Smart Livestock -- How IoT sensors and AI are revolutionizing animal health management.", url: "https://www.youtube.com/watch?v=qBZG3leMZMY" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMC — Wearable device for real-time cattle health monitoring",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11617366/",
              note: "Design and evaluation of a wearable continuous health monitoring device for cattle.",
            },
            {
              label: "Ferreira 2025 — Emerging sensors for livestock",
              url: "https://www.sciencedirect.com/science/article/pii/S1751731125001107",
              note: "Review of collars, ear tags, and miniaturized electronic systems for cattle health.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must livestock monitoring systems process data at the edge rather than streaming raw data to the cloud?", options: ["Edge devices are faster", "Cloud processing is illegal for farm data", "Clouds are too expensive", "A 200-cow dairy generates 550 MB/day of raw data; edge processing reduces this to 5 MB of summaries, making cellular upload feasible at $2-5/month"], answerIndex: 3 },
          { question: "Which sensor provides the most diagnostic value per dollar for cattle metabolic disease monitoring?", options: ["Rumen bolus -- measures pH and temperature continuously with 3-5 year battery life at $50-100 per animal", "Thermal camera", "GPS collar", "Smart ear tag"], answerIndex: 0 },
          { question: "What communication protocol is best for pasture cattle that roam across several kilometers?", options: ["Bluetooth", "LoRaWAN -- 2-10 km range, one gateway covers 500+ animals with ultra-low power consumption", "USB cable", "Wi-Fi"], answerIndex: 1 },
          { question: "What is the recommended pilot strategy before full-scale livestock sensor deployment?", options: ["Wait until sensors become free", "Buy all sensor types immediately", "Start with one sensor modality on 30-50 animals for one production cycle, validate alerts against veterinary diagnosis, then expand", "Replace all animals with sensor-equipped ones"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "AI Behavior Analysis, Estrus Detection & Feed Optimization",
      objectives: [
        "Remember — name the behavioral signs of heat, illness, and stress in herd animals.",
        "Apply — configure activity-based estrus detection alerts with the right thresholds.",
        "Analyze — interpret activity and rumination patterns to time insemination.",
        "Create — build a feed-optimization loop from intake and weight data.",
      ],
      content: [
        { type: "paragraph", text: "Animal behavior is the earliest and most reliable indicator of health status. A healthy cow ruminates 400-500 minutes per day, visits the feed bunk 10-14 times, lies down 10-14 times for 45-75 minutes each, and walks 2-4 km. Any significant deviation from an individual's personal baseline -- not the herd average -- signals potential illness 24-72 hours before clinical symptoms appear." },
        { type: "paragraph", text: "Behavioral Baselines and Individual Variability: Every animal has unique behavioral patterns influenced by genetics, lactation stage, age, and social rank. A high-producing Holstein naturally ruminates less than a Jerseys. A first-lactation heifer lies down differently than a mature cow. AI systems must learn individual baselines over a 14-21 day adaptation period, then flag deviations of more than 15-20% from personal norms. Population averages miss sick high producers (who may still be average) and false-alarm on naturally low-producing animals." },
        { type: "paragraph", text: "Computer Vision Applications: (1) Body Condition Scoring (BCS): cameras with depth sensors assess fat coverage on a 1-5 scale with 85-95% accuracy matching veterinary assessment. Weekly BCS monitoring catches negative energy balance before ketosis develops. (2) Lameness Detection: overhead 3D cameras analyze gait symmetry, head bob, back posture, and step length. Systems detect lameness 2-4 days before human-visible limping. Locomotion scoring accuracy: 85-92% (vs 70-80% for trained observers). (3) Heat Detection: mounting behavior, activity spikes, and restlessness patterns detected by cameras or accelerometers. AI achieves 90-95% accuracy (vs 50-60% visual, 70-80% activity monitors alone). (4) Cough Detection: acoustic sensors in poultry houses analyze vocalization patterns. Respiratory disease coughs have distinct spectral signatures detectable 3-5 days before mortality events." },
        { type: "paragraph", text: "Estrus Detection Deep Dive: The economic impact of accurate heat detection is enormous. Each missed heat costs $20-30 in extended calving interval (days open x daily feed cost + lost milk). A 200-cow dairy with 65% visual detection misses approximately 35% of heats, costing $50,000-100,000/year. AI-powered detection at 90-95% accuracy captures 30-35 additional heats per year, worth $250+ each in improved conception and reduced days open. Multi-sensor fusion (activity + rumination + mounting + milk progesterone) achieves the highest accuracy." },
        { type: "paragraph", text: "Precision Feed Management: Feed represents 60-70% of livestock production costs. AI-driven precision feeding analyzes: (1) Individual animal requirements based on weight, production stage, and metabolic status. (2) Feed bunk residual analysis (cameras measure leftover feed, indicating preference and satiety). (3) Feed conversion efficiency tracking (intake vs weight gain or milk production). (4) Environmental factors (temperature, humidity affect feed requirements). Results: 10-20% reduction in feed waste, 5-10% improvement in feed conversion ratio (FCR), and 3-8% reduction in feed costs per unit of production. For a 1,000-head feedlot, this translates to $50,000-150,000/year in savings." },
        { type: "paragraph", text: "Rumination Monitoring as Health Dashboard: Rumination is the cow's vital sign. Normal: 400-500 min/day across 10-14 bouts of 30-45 min each. Decreased rumination (<350 min/day) predicts: ketosis (1-3 days before clinical signs), acidosis (acute drop to <200 min), fever/infection (gradual decline), and stress (social disruption, environmental change). Increased rumination (>550 min) may indicate: ruminal impaction or transition to higher-fiber diet. Bolus sensors measure rumination at 1-minute resolution, enabling real-time detection of metabolic emergencies." },
        { type: "note", tone: "info", text: "The single most common mistake in AI livestock monitoring is setting static thresholds instead of learning individual baselines. A threshold of 'alert if rumination drops below 350 minutes' will miss a high-producing cow whose normal is 480 and alert on a Jerseys cow whose normal is 380. Always use individual baselines with percentage-based deviation thresholds (e.g., alert if rumination drops 20% below individual average for 2+ consecutive days)." },
        { type: "code", text: "BEHAVIORAL BASELINES AND ALERT THRESHOLDS\n\nHEALTHY CATTLE BEHAVIORAL NORMS\n─────────────────────────────────\nBehavior        │ Normal Range    │ Alert Threshold\n────────────────┼─────────────────┼────────────────────\nRumination      │ 400-500 min/day │ <350 or >550 min\nFeed bunk visits│ 10-14 times/day │ <7 or >18 times\nLying time      │ 10-14 hrs/day   │ <8 or >16 hrs\nLying bouts     │ 10-14 bouts/day │ <7 or >18 bouts\nStanding time   │ 10-14 hrs/day   │ <8 or >16 hrs\nSteps           │ 2,000-4,000/day │ <1,000 or >6,000\n\nNOTE: Always learn individual baselines over 14-21 days,\nthen alert on 15-20% deviation from personal norms.\n\nESTRUS DETECTION ACCURACY\n──────────────────────────\nMethod               │ Accuracy  │ Cost/Year\n─────────────────────┼───────────┼─────────────\nVisual observation   │ 50-60%    │ $2,000-5,000\nPedometer/activity   │ 70-80%    │ $5,000-10,000\nAI camera + accel    │ 90-95%    │ $8,000-15,000\nMulti-sensor fusion  │ 93-97%    │ $12,000-20,000\n\nECONOMIC IMPACT (200-cow dairy)\n────────────────────────────────\nMetric                │ Visual   │ AI (95%)\n──────────────────────┼──────────┼──────────\nHeats detected        │ 130/yr   │ 185/yr\nMissed heats          │ 55/yr    │ 10/yr\nCost of missed heats  │ $55,000  │ $10,000\nCost of AI system     │ $0       │ $12,000/yr\nNet benefit           │ baseline │ +$33,000/yr\n\nFEED CONVERSION EFFICIENCY\n───────────────────────────\nLivestock   │ Average FCR │ With AI Precision\n────────────┼─────────────┼──────────────────\nBeef cattle │ 6-8:1       │ 5.5-7:1 (-8%)\nDairy       │ 1.4-1.6:1   │ 1.2-1.4:1 (-12%)\nBroilers    │ 1.8-2.0:1   │ 1.6-1.8:1 (-10%)\nSwine       │ 2.8-3.2:1   │ 2.5-2.9:1 (-10%)" },
        { type: "video", caption: "Multi-modal AI for livestock behavior and estrus detection.", url: "https://www.youtube.com/watch?v=1TBAVossRHk" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "arXiv — LoRa-IoT Framework with ML for Remote Livestock",
              url: "https://arxiv.org/html/2510.07322v1",
              note: "Modular scalable IoT design for both small farms and large-scale livestock operations.",
            },
            {
              label: "Semtech LoRa Smart Agriculture",
              url: "https://www.semtech.com/lora/lora-applications/smart-agriculture",
              note: "Low power consumption and extended battery life for IoT sensors in agriculture.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do AI livestock monitoring systems need to learn individual baselines rather than using population averages?", options: ["Population averages are illegal", "Individual baselines look more impressive", "Computers are lazy", "A high-producing Holstein naturally ruminates less than a Jersey; individual baselines catch deviations that population averages miss, reducing false alerts by 40-60%"], answerIndex: 3 },
          { question: "How much can accurate AI estrus detection improve economics for a 200-cow dairy?", options: ["$33,000/year through 30-35 additional detected heats at $250+ each minus $12,000 system cost", "Nothing -- heat detection is free", "$500,000/year", "About $100/year"], answerIndex: 0 },
          { question: "What does a rumination drop below 200 minutes per day typically indicate in cattle?", options: ["The cow is resting", "Acute acidosis -- a metabolic emergency requiring immediate intervention", "The sensor is broken", "The cow is pregnant"], answerIndex: 1 },
          { question: "How does computer vision for lameness compare to human observation?", options: ["Camera systems cannot detect lameness", "Human observation is always better", "AI vision detects lameness 2-4 days before visible limping with 85-92% accuracy vs 70-80% for trained observers", "They are exactly the same"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Data Integration, Predictive Analytics & Herd Management",
      objectives: [
        "Understand — explain how separate data streams (sensors, scales, milk meters) are integrated.",
        "Apply — merge datasets into a single herd-management view.",
        "Analyze — use predictive analytics to flag at-risk animals before clinical signs appear.",
        "Create — design a herd dashboard with the metrics a manager acts on.",
      ],
      content: [
        { type: "paragraph", text: "Raw sensor data is noise until it becomes actionable intelligence. The data integration layer connects wearable sensors, milking robots, feed systems, veterinary records, and environmental monitors into a unified platform. This single source of truth enables AI models to cross-reference signals across subsystems -- correlating rumination drops with milk conductivity changes, or activity spikes with pen-mate health events." },
        { type: "paragraph", text: "Data Platform Architecture: (1) Edge layer: barn gateway aggregates sensor data, runs lightweight inference, and buffers during connectivity loss. (2) Integration layer: API middleware connects diverse data sources (different sensor brands, milking systems, ERP software) into a standardized format (common data models like ICAR for dairy). (3) Analytics layer: machine learning models process integrated data for predictions. (4) Presentation layer: dashboards, mobile alerts, and reports for farm managers and veterinarians. Open-source stack: ThingsBoard (IoT platform), InfluxDB (time-series storage), Grafana (dashboards), TensorFlow Lite (edge ML)." },
        { type: "paragraph", text: "Predictive Analytics Use Cases: (1) Disease outbreak prediction: historical disease events correlated with environmental factors (temperature, humidity, stocking density) and animal metrics (group rumination averages, feed consumption). Model predicts outbreak probability 3-7 days ahead. (2) Milk production forecasting: regression models predict individual cow yield based on lactation stage, BCS, rumination, and feed intake. Enables proactive nutrition adjustments. (3) Mortality risk scoring: multi-sensor fusion assigns each animal a mortality risk score updated hourly. High-risk animals flagged for veterinary attention. (4) Feed efficiency optimization: ML models identify the optimal feed formulation and timing for each production group, adjusting for environmental conditions." },
        { type: "paragraph", text: "Data Privacy and Ownership: Livestock data is commercially valuable -- aggregated data reveals herd genetics, management practices, and production capabilities. Key considerations: (1) Read data ownership clauses carefully. Some platforms claim rights to use your data for model training and sell insights to feed companies, genetics firms, or insurers. (2) Negotiate data usage terms before signing contracts. (3) Prefer platforms offering local data storage or federated learning (models improve without raw data leaving your farm). (4) Consider edge computing for sensitive health data -- process locally, transmit only anonymized summaries. (5) Emerging farm data cooperatives allow farmers to pool data while retaining control and sharing revenue from aggregated insights." },
        { type: "paragraph", text: "Integration with Veterinary Workflows: AI monitoring systems should augment, not replace, veterinary expertise. Best practice integration: (1) Alerts include context (which animal, what changed, duration, severity) and suggested diagnostic protocol. (2) Veterinarians can adjust sensitivity thresholds for different conditions and seasons. (3) Treatment records flow back into the AI system to improve future predictions (supervised learning loop). (4) Post-treatment monitoring tracks recovery -- if metrics do not improve within expected timeframes, escalated alerts trigger. (5) Antibiotic stewardship: AI recommendations include withdrawal period calculations and resistance risk assessments." },
        { type: "paragraph", text: "Implementation Roadmap for Data Systems: Phase 1 (Months 1-3): Deploy 30-50 wearable sensors, establish baseline data collection, validate alert accuracy against veterinary diagnosis. Phase 2 (Months 4-6): Add camera monitoring for BCS and lameness, integrate milking robot data, build farm-specific dashboards. Phase 3 (Months 7-12): Train custom ML models on accumulated data, implement predictive analytics, integrate feed management system. Phase 4 (Year 2+): Full-scale deployment, automated response systems (automatic feed adjustment, veterinary scheduling), and data-driven genetic selection." },
        { type: "note", tone: "warn", text: "Never fully automate treatment decisions based on AI alerts alone. AI excels at detection and recommendation, but final treatment decisions must involve qualified veterinary judgment. The goal is faster, better-informed human decisions -- not replacing the veterinarian. Document AI-assisted diagnoses to build a validation dataset that improves model accuracy over time." },
        { type: "code", text: "DATA INTEGRATION ARCHITECTURE\n\nLAYER 1: EDGE (Barn)\n─────────────────────\nSensors -> Gateway -> Edge ML Inference\n  - Process locally (NVIDIA Jetson / Raspberry Pi)\n  - Buffer during outages (72+ hours)\n  - Send summaries only (1-5 MB/day)\n  - Detect anomalies in real-time (<1 second)\n\nLAYER 2: INTEGRATION\n─────────────────────\nMultiple data sources -> Standardized format\n  - Wearables (sensor brand API)\n  - Milking robots (ICAR data model)\n  - Feed systems (bunk sensors)\n  - Environmental (weather station)\n  - Veterinary records (digital SOAP notes)\n\nLAYER 3: ANALYTICS\n───────────────────\nStandardized data -> ML Models -> Predictions\n  - Disease risk scoring (hourly update)\n  - Production forecasting (daily)\n  - Feed optimization (real-time)\n  - Mortality risk (hourly)\n\nLAYER 4: PRESENTATION\n──────────────────────\nPredictions -> Dashboards + Alerts\n  - Manager dashboard (herd overview)\n  - Individual animal cards\n  - Mobile push alerts (critical)\n  - Veterinary interface\n\nPREDICTIVE ANALYTICS PERFORMANCE\n─────────────────────────────────\nUse Case            │ Prediction Window │ Accuracy\n────────────────────┼───────────────────┼──────────\nMastitis detection  │ 2-3 days before   │ 85-90%\nMetritis detection  │ 1-2 days before   │ 80-85%\nKetosis prediction  │ 1-3 days before   │ 82-88%\nLameness detection  │ 2-4 days before   │ 85-92%\nEstrus detection    │ 12-24 hours before│ 90-95%\nMortality risk      │ 24-48 hours before│ 78-85%\n\nIMPLEMENTATION PHASES\n──────────────────────\nPhase │ Timeline │ Scope              │ Budget\n──────┼──────────┼────────────────────┼────────\n1     │ Months 1-3  │ 30-50 sensors,   │ $15-30K\n      │             │ baseline data     │\n2     │ Months 4-6  │ Add cameras,      │ $20-40K\n      │             │ milking integration│\n3     │ Months 7-12 │ Custom ML models,  │ $25-50K\n      │             │ predictive analytics│\n4     │ Year 2+     │ Full scale,        │ $30-60K\n      │             │ automated response │" },
        { type: "video", caption: "Precision agriculture for livestock farming.", url: "https://www.youtube.com/watch?v=DaMY3fZkfRA" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Frontiers — Estrus detection in dairy cattle: updated review",
              url: "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2026.1807199/full",
              note: "AI-aided data analyses with biomarker-based chemical sensors and activity-based wearables.",
            },
            {
              label: "Schmeling 2021 — ML Model for Estrus Detection (Animals)",
              url: "https://www.mdpi.com/2076-2615/11/9/2660",
              note: "Training and validating ML models for automated estrus detection in dairy cows.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why should AI livestock monitoring augment rather than replace veterinary decisions?", options: ["AI cannot make treatment decisions", "Veterinarians refuse to use AI", "Veterinarians are too expensive to replace", "AI excels at detection and recommendation, but treatment decisions require qualified clinical judgment -- the goal is faster, better-informed human decisions"], answerIndex: 3 },
          { question: "What is the most important principle for livestock data privacy?", options: ["Read data ownership clauses carefully -- some platforms claim rights to use your data commercially, so negotiate terms and prefer local storage or federated learning", "Data privacy does not matter for farms", "Always use the cheapest platform", "Share all data freely"], answerIndex: 0 },
          { question: "How does a multi-sensor disease prediction system improve over single-sensor monitoring?", options: ["It uses more colors on dashboards", "Combining rumination drop + elevated temperature + reduced feeding provides 85-90% sensitivity, significantly stronger than any single signal alone", "More sensors always means better data", "Single sensors are banned by regulation"], answerIndex: 1 },
          { question: "What should the first phase of livestock data system implementation focus on?", options: ["Install cameras before any sensors", "Deploy sensors on every animal immediately", "Deploy 30-50 wearable sensors, establish baseline data collection over 14-21 days, and validate alert accuracy against veterinary diagnosis", "Build custom ML models first"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Computer Vision for Behavior, Lameness & Body Condition",
      objectives: [
        "Understand — describe how computer-vision models score behavior, gait, and body condition.",
        "Apply — set up camera-based body condition scoring for routine checks.",
        "Analyze — distinguish true lameness signals from normal variation.",
        "Evaluate — compare vision-based scoring against manual scoring for accuracy and cost.",
      ],
      content: [
        { type: "paragraph", text: "Cameras see what tired stockpeople miss at 3 AM. Overhead 3D depth cameras (Microsoft Kinect-class or Intel RealSense) track gait symmetry, back posture, step count, and lying position -- lameness scoring that traditionally required a trained veterinarian walking each cow through a chute. Systems like Nedap Cowlar and Ida report locomotion shifts 2-4 days before human-visible limping, enabling early hoof trimming that prevents progression to clinical lameness (which costs $300-500 per case in lost production + treatment)." },
        { type: "paragraph", text: "Lameness Detection Architecture: (1) Camera placement: overhead 3D cameras at walkways, water troughs, and feed bunks where cows walk naturally (no chute required). Coverage: 1 camera per 50-100 cows. (2) Gait analysis: AI extracts 20+ features per step -- step length, stride symmetry, head bob amplitude, back curvature angle, hip height variation, turning radius. (3) Locomotion scoring: 1-5 scale matching ICAR standards. AI achieves 85-92% agreement with expert veterinarians (vs 70-80% for trained farm staff). (4) Individual tracking:RFID or facial recognition links each gait assessment to the specific animal's record, enabling trend analysis over time." },
        { type: "paragraph", text: "Body Condition Scoring (BCS) via Computer Vision: Traditional BCS requires trained observers physically examining fat cover over the spine and tailhead on a 1-5 scale. Camera-based systems use depth sensors to measure angular changes in the rump and spine area, achieving 85-95% agreement with manual scoring. Weekly automated BCS monitoring catches: negative energy balance before ketosis (BCS drop >0.5 points in 2 weeks), over-conditioning (BCS >3.5 in dry cows increases calving difficulties), and nutritional adequacy across the herd." },
        { type: "paragraph", text: "Poultry Vision Applications at Scale: Broiler house cameras achieve remarkable precision: (1) Flock weight estimation: top-down cameras measure bird silhouette area, correlating to body weight with R-squared >0.92. Weight estimation accuracy: +/-5% of actual flock average. (2) Activity monitoring: activity drops of more than 15% from baseline predict disease outbreaks 2-5 days before mortality events. (3) Hock burn scoring: cameras on processing lines automatically grade foot pad dermatitis for welfare compliance (EU requires B score or better). (4) Thermal imaging: detects temperature asymmetry in individual birds indicating inflammation or infection before behavioral signs appear." },
        { type: "paragraph", text: "Wound and Health Monitoring: AI vision systems track wound healing over time, photographing lesions at regular intervals and measuring area, inflammation color, and tissue regeneration. Applications include: post-surgical monitoring (castration, dehorning), pressure sore detection in confined animals, and mastitis-related udder swelling quantification. Visual documentation also creates legal compliance records for animal welfare audits." },
        { type: "paragraph", text: "Practical Deployment Considerations: (1) Lighting: consistent, non-flickering LED lighting is essential for camera accuracy. Avoid natural light variation (sunlight/shadow patterns confuse depth sensors). Budget: $50-200 per camera for adequate barn lighting. (2) Camera durability: IP67-rated enclosures for wash-down environments. Budget: $300-1,000 per camera with mounting hardware. (3) Processing: edge computing (NVIDIA Jetson Nano, $150) runs inference locally at 5-15 FPS per camera. (4) Storage: video retention of 7-30 days for incident investigation. Cloud storage: $10-50/month per camera for continuous recording." },
        { type: "note", tone: "info", text: "The highest-ROI computer vision application for most dairy farms is automated lameness detection. Early hoof trimming ($50-100 per case) prevents clinical lameness ($300-500 per case), and a single camera system monitoring 100 cows detects 20-30 additional cases per year that would otherwise be missed -- saving $6,000-15,000 annually on a $3,000-5,000 investment." },
        { type: "code", text: "COMPUTER VISION FOR LIVESTOCK\n\nLAMENESS DETECTION FEATURES\n─────────────────────────────\nGait Feature       │ Normal          │ Lameness Indication\n───────────────────┼─────────────────┼──────────────────────\nStep length        │ Symmetric       │ Shortened on affected\nHead bob           │ Minimal         │ Increased amplitude\nBack curvature     │ Flat/mild arch  │ Pronounced hunch\nHip height         │ Even            │ Uneven, dropping\nTurning radius     │ Smooth          │ Wide, cautious\nLying transitions  │ Frequent        │ Reluctant, delayed\n\nBCS MONITORING VIA DEPTH CAMERAS\n─────────────────────────────────\nBCS Score │ Body Description           │ Camera Signal\n──────────┼────────────────────────────┼────────────────\n1.0       │ Emaciated, prominent spine  │ High depth angle\n2.0       │ Thin, visible transverse    │ Moderate angle\n2.5       │ Ideal for most dairy cows   │ Flat rump profile\n3.0       │ Moderate cover              │ Rounded rump\n3.5+      │ Over-conditioned            │ Bulging rump\n\nWeekly BCS drops >0.5 points in 2 weeks = KETOSIS RISK\n\nPOULTRY FLOCK WEIGHT ESTIMATION\n─────────────────────────────────\nMethod         │ Accuracy    │ Speed    │ Cost\n───────────────┼─────────────┼──────────┼─────────\nManual sample  │ +/-10%      │ 30 min   │ Labor\nCamera (top)   │ +/-5%       │ Real-time│ $300-500/cam\nLoad cells     │ +/-2%       │ Real-time│ $500-1,500\n\nCAMERA DEPLOYMENT SPECIFICATIONS\n──────────────────────────────────\nComponent          │ Specification     │ Cost\n───────────────────┼───────────────────┼──────────\n3D depth camera    │ Intel RealSense   │ $300-500\nHousing            │ IP67, wash-down   │ $100-200\nMounting           │ Overhead, 3m high │ $50-100\nLighting           │ LED, consistent   │ $50-200\nEdge computer      │ NVIDIA Jetson Nano│ $150-300\nStorage            │ 7-30 day retention│ $10-50/mo\nCoverage           │ 1 per 50-100 cows │ Total: $700-1,350\n\nROI: Early detection saves $250-400/case" },
        { type: "video", caption: "Computer vision for precision livestock farming.", url: "https://www.youtube.com/watch?v=QjoZD4QLE9k" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Yu 2024 — Intelligent wearable device for real-time cattle monitoring",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11617366/",
              note: "Comprehensive sensor fusion approach for continuous herd health data streams.",
            },
            {
              label: "SARE — Early Prediction of Heat Stress Using AI",
              url: "https://projects.sare.org/sare_project/gnc22-354/",
              note: "Precise personalized cattle monitoring using AI and computer vision for early heat stress detection.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How early can 3D camera systems detect lameness compared to human observation?", options: ["Months before", "Cameras cannot detect lameness", "The same day", "2-4 days before human-visible limping, enabling preventive hoof trimming that saves $250-400 per case"], answerIndex: 3 },
          { question: "What BCS change over 2 weeks should trigger a ketosis risk alert?", options: ["A drop of more than 0.5 points from individual baseline indicates negative energy balance", "Only if BCS drops below 1.0", "BCS changes do not predict ketosis", "Any change at all"], answerIndex: 0 },
          { question: "Why is consistent lighting essential for camera-based livestock monitoring?", options: ["Animals prefer bright light", "Natural light variation (sunlight/shadow patterns) confuses depth sensors and reduces scoring accuracy by 15-25%", "Cameras need UV light", "Lighting has no effect on accuracy"], answerIndex: 1 },
          { question: "What accuracy do camera-based body condition scoring systems achieve compared to manual veterinary assessment?", options: ["Cameras cannot assess body condition", "50-60%", "85-95% agreement with manual scoring on the ICAR 1-5 scale", "100% -- cameras are perfect"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Disease Prediction, Alert Design & Clinical Integration",
      objectives: [
        "Understand — how early disease prediction models combine sensor and health records.",
        "Apply — design alert thresholds that minimize false alarms while catching real cases.",
        "Analyze — integrate prediction outputs into veterinary treatment workflows.",
        "Evaluate — balance sensitivity against alert fatigue on a real farm.",
      ],
      content: [
        { type: "paragraph", text: "Multimodal prediction beats any single sensor: rumination drop + elevated ear temperature + reduced feed bunk visits together predict mastitis or metritis with 85-90% sensitivity days before clinical signs. Models fuse wearable data with milking robot metrics and even milk-line sensors measuring conductivity and LDH (lactate dehydrogenase) enzymes. The key insight: no single metric is definitive, but combinations of subtle shifts across multiple systems create reliable diagnostic signatures." },
        { type: "paragraph", text: "Disease Prediction Models by Condition: (1) Mastitis: milk conductivity increase >2% + rumination drop >15% + activity increase (restlessness) = 88% sensitivity, 92% specificity. Predicts clinical mastitis 1-3 days before visible udder changes. Early detection enables targeted treatment before milk quality degrades, saving $150-300 per case in discarded milk. (2) Metritis: reduced rumination + fever (rumen temp >39.5C) + decreased feed intake 24-48 hours post-calving = 85% sensitivity. (3) Ketosis: BCS drop + milk fat-to-protein ratio increase + rumination decline in early lactation = 82% sensitivity. (4) Respiratory disease (feedlot): ear temperature spike + activity drop + cough detection = 87% sensitivity, predicting BRD 2-4 days before nasal discharge appears." },
        { type: "paragraph", text: "Alert Design Principles: The alert system is where AI meets human behavior. Poorly designed alerts destroy trust faster than any model limitation. (1) Tiered alerts: Green (normal), Yellow (watch -- mild deviation, monitor closely), Orange (action recommended -- compound signals, suggest diagnostic protocol), Red (urgent -- immediate veterinary attention). (2) Context-rich: every alert includes animal ID, pen location, specific metrics that triggered it, comparison to baseline, duration of deviation, and suggested next step. (3) Suppression logic: do not alert on known conditions (cow already being treated), during expected transitions (fresh cow period), or during voluntary waiting period post-insemination. (4) Frequency management: max 3 alerts per animal per day; batch less urgent alerts into daily summary. Alert fatigue is the #1 killer of AI adoption -- a system that cries wolf daily gets ignored within weeks." },
        { type: "paragraph", text: "Respiratory Disease in Feedlots: Bovine Respiratory Disease (BRD) costs the global cattle industry more than $1 billion annually in treatment costs, mortality, and reduced feed efficiency. Current visual detection at feeding catches only about 60% of cases at first observation, meaning 40% are detected only after severe progression. AI ear-tag temperature and activity analytics catch cases 2-4 days earlier, reducing treatment costs by $50-100 per case and mortality by 15-25%. For a 5,000-head feedlot, earlier detection saves $150,000-300,000 annually." },
        { type: "paragraph", text: "Building a Supervised Learning Loop: AI predictions improve with feedback. After each alert: (1) Farm staff or veterinarian confirms or dismisses the alert (true positive/false positive). (2) If confirmed, treatment and outcome are recorded. (3) The confirmed/denied label feeds back into the model as training data. (4) Models retrain monthly or quarterly on accumulated labeled data. Over 12-18 months, alert accuracy typically improves 10-15% as the system learns farm-specific patterns. This supervised learning loop is the single most important factor in long-term system value -- without it, model accuracy plateaus and eventually degrades as herd dynamics change." },
        { type: "paragraph", text: "Integration with Veterinary Workflows: (1) Alerts include suggested diagnostic protocol (e.g., for mastitis alert: check udder, take milk sample, measure SCC, begin treatment if indicated). (2) Veterinarians can remotely review alerts and adjust sensitivity thresholds. (3) Treatment records flow back into the AI system. (4) Post-treatment monitoring tracks recovery -- if metrics do not improve within expected timeframes (e.g., rumination does not return to baseline within 3 days of mastitis treatment), escalated alerts trigger. (5) Antibiotic stewardship: AI includes withdrawal period calculations and alerts if treatment timing conflicts with milk sales schedule." },
        { type: "note", tone: "warn", text: "Alert fatigue is the most common cause of livestock AI system abandonment. If farmers receive more than 5-8 actionable alerts per day, they stop checking the system within 2-4 weeks. Design alerts with strict suppression logic: batch non-urgent notifications into daily summaries, suppress alerts on animals already under treatment, and calibrate sensitivity to achieve a maximum of 3-5 actionable alerts per day across the entire herd." },
        { type: "code", text: "DISEASE PREDICTION MODELS\n\nMULTI-MODAL FUSION ACCURACY\n─────────────────────────────\nCondition    │ Best Single │ Multi-Modal │ Predict Window\n─────────────┼─────────────┼─────────────┼───────────────\nMastitis     │ 72%         │ 88-92%      │ 1-3 days\nMetritis     │ 68%         │ 85%         │ 1-2 days\nKetosis      │ 70%         │ 82-88%      │ 1-3 days\nLameness     │ 75%         │ 85-92%      │ 2-4 days\nBRD (feedlot)│ 60%         │ 87%         │ 2-4 days\nEstrus       │ 70%         │ 90-95%      │ 12-24 hrs\n\nALERT TIER SYSTEM\n──────────────────\nTier   │ Criteria                    │ Action Required\n───────┼─────────────────────────────┼──────────────────\nGreen  │ All metrics normal          │ None\nYellow │ Single metric deviation     │ Monitor closely\nOrange │ Compound signal deviation   │ Diagnostic protocol\nRed    │ Multiple critical deviations│ Immediate vet\n\nALERT DESIGN RULES\n───────────────────\n1. Max 3-5 actionable alerts/day per farm\n2. Include: animal ID, metrics, baseline comparison,\n   suggested protocol\n3. Suppress: known treatments, transitions, VWP\n4. Batch less urgent into daily summary\n5. Track false positive rate -- target <20%\n\nSUPERVISED LEARNING LOOP\n─────────────────────────\nAlert -> Staff confirms/denies -> Label recorded\n-> Monthly retrain on accumulated labels\n-> Accuracy improves 10-15% over 12-18 months\n\nBRD ECONOMIC IMPACT (5,000-head feedlot)\n─────────────────────────────────────────\nMetric              │ Without AI │ With AI\n────────────────────┼────────────┼─────────\nDetection rate      │ 60%        │ 87%\nDetection timing    │ Late       │ 2-4 days early\nTreatment cost/case │ $200-300   │ $100-200\nMortality           │ 8-12%      │ 5-8%\nAnnual savings      │ baseline   │ $150-300K" },
        { type: "video", caption: "Artificial intelligence can predict which cows will get sick.", url: "https://www.youtube.com/watch?v=HqGxj99S8Bs" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Nature — Cattle lameness detection using depth image and deep learning",
              url: "https://www.nature.com/articles/s41598-026-40780-4",
              note: "End-to-end deep learning framework for 24/7 lameness monitoring using top-down depth images.",
            },
            {
              label: "MDPI — Keypoint Tracking-Based Cow Lameness Scoring",
              url: "https://www.mdpi.com/2306-7381/12/3/218",
              note: "Novel cow lameness scoring method based on keypoint localization and temporal information.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why does multi-sensor fusion outperform any single sensor for disease prediction?", options: ["Single sensors are banned", "Multi-sensor systems are cheaper", "More sensors means more data volume", "No single metric is definitive, but combinations of subtle shifts across rumination, temperature, activity, and feeding create reliable diagnostic signatures with 85-92% accuracy"], answerIndex: 3 },
          { question: "What is alert fatigue and why does it kill AI adoption?", options: ["Farmers receiving more than 5-8 actionable alerts per day stop checking the system within 2-4 weeks -- strict suppression logic is essential to maintain trust", "Sensors running out of battery", "Software bugs in alert systems", "Animals becoming tired of alerts"], answerIndex: 0 },
          { question: "How does the supervised learning loop improve AI predictions over time?", options: ["It does not improve predictions", "Staff confirmations/denials become training labels; monthly retraining on accumulated labels improves accuracy 10-15% over 12-18 months", "The loop makes predictions worse", "Monthly retraining is automatic and requires no human input"], answerIndex: 1 },
          { question: "What is the annual economic impact of AI-powered BRD detection for a 5,000-head feedlot?", options: ["No measurable impact", "About $10,000", "$150,000-300,000 through earlier detection, lower treatment costs ($100-200 vs $200-300 per case), and reduced mortality (5-8% vs 8-12%)", "About $1 million"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Edge Deployment, Connectivity, Scalability & ROI",
      objectives: [
        "Understand — the connectivity options (LoRaWAN, 5G, Wi-Fi, satellite) for farm deployments.",
        "Apply — choose edge vs cloud processing for latency- and cost-sensitive tasks.",
        "Analyze — estimate bandwidth, power, and scalability limits of a deployment.",
        "Evaluate — build an ROI model for a precision-livestock rollout.",
      ],
      content: [
        { type: "paragraph", text: "Barns are connectivity deserts -- steel roofing blocks cellular signals, concrete walls attenuate Wi-Fi, and streaming video from hundreds of animals overwhelms rural broadband (often 5-25 Mbps shared). The solution is edge computing: NVIDIA Jetson-class devices or Raspberry Pi clusters in the barn run AI inference locally and send only summaries (animal ID, event type, confidence score) upstream via cellular. Design for the internet being down weekly, not never." },
        { type: "paragraph", text: "Edge Computing Architecture: (1) Sensor layer: wearables transmit via BLE or LoRaWAN to barn gateway. (2) Edge gateway: industrial PC or NVIDIA Jetson Orin ($200-500) runs TensorFlow Lite inference. Processes accelerometer data, classifies behavior, detects anomalies. Latency: <1 second for critical alerts. (3) Local storage: SQLite or InfluxDB on the edge device stores 30-90 days of data. (4) Sync manager: opportunistically uploads summaries when connectivity available. Falls back to USB data transfer if no connectivity. (5) Cloud: receives processed summaries for long-term storage, model retraining, and cross-farm analytics. Total edge setup cost: $500-2,000 per barn." },
        { type: "paragraph", text: "Resilience Design Patterns: (1) Store-and-forward: edge device caches all data locally during outages (typically 72+ hours). When connectivity returns, uploads in priority order (alerts first, then hourly summaries, then raw data). (2) Graceful degradation: if edge device fails, sensors continue recording locally (wearable memory: 7-30 days). When gateway returns, backfills the gap. (3) Watchdog monitoring: secondary sensor (e.g., simple temperature logger) verifies edge device is functioning. If edge device crashes, a hardware watchdog reboots it automatically. (4) Redundant connectivity: primary cellular + backup satellite (Starlink, Swarm) for critical operations. Monthly cost: $50-100 for primary, $10-20 for satellite backup." },
        { type: "paragraph", text: "Scalability from Pilot to Full Deployment: (1) Pilot (30-50 animals, 1 barn): 1 edge device, 30-50 sensors, basic dashboards. Total investment: $5,000-15,000. Duration: 3-6 months to validate. (2) Expand (200-500 animals, 2-3 barns): 3-5 edge devices, centralized dashboard, custom alert rules. Investment: $15,000-40,000. (3) Full scale (1,000+ animals): distributed edge network, cloud analytics, automated response systems (automatic feed adjustment, scheduling). Investment: $40,000-100,000. (4) Enterprise (multi-farm): federated learning across farms, shared model improvements, centralized management. Investment: $100,000-250,000." },
        { type: "paragraph", text: "ROI Analysis for a 200-Cow Dairy: Annual cost of AI monitoring system: sensors ($7,500 amortized over 3 years) + edge computing ($1,500/year) + platform subscription ($3,000/year) + connectivity ($600/year) = $12,600/year. Annual benefits: earlier mastitis detection (30 cases x $200 savings = $6,000) + improved estrus detection (25 additional pregnancies x $250 = $6,250) + feed optimization (8% waste reduction on $80,000 feed bill = $6,400) + labor savings (30 min/day x $20/hr x 365 = $3,650) = $22,300/year. Net benefit: $9,700/year. Payback period: 15-18 months. 3-year ROI: 135%. Note: these are conservative estimates -- operations with higher disease incidence or larger herds see proportionally greater returns." },
        { type: "paragraph", text: "Common Failure Modes and Prevention: (1) Sensor loss: ear tags fall off (5-10% annual attrition). Prevention: check tags during routine handling, budget for replacements. (2) Alert fatigue: too many false positives. Prevention: calibrate thresholds using 30-day baseline period, suppress known conditions. (3) Connectivity failure: data loss during outages. Prevention: edge caching with store-and-forward, regular connectivity audits. (4) Staff resistance: workers distrust AI alerts. Prevention: involve staff in validation, show them how alerts confirm their instincts, celebrate catches. (5) Model drift: accuracy degrades over seasons. Prevention: quarterly model retraining with farm-specific data." },
        { type: "note", tone: "info", text: "The ROI math varies enormously by operation. A 200-cow dairy with high mastitis incidence (15-20 cases/month) sees payback in 8-12 months. A 50-cow low-intensity beef operation may never justify the investment. Calculate your own numbers: count your annual disease events, multiply by cost-per-case, add feed waste reduction and labor savings, and compare to system costs. If the total benefit exceeds system cost by 2x within 18 months, proceed with a pilot." },
        { type: "code", text: "ROI ANALYSIS: 200-COW DAIRY\n\nANNUAL COSTS\n─────────────\nComponent           │ Year 1  │ Year 2-3 (annual)\n────────────────────┼─────────┼───────────────────\nSensors (amortized) │ $7,500  │ $2,500\nEdge computing      │ $2,000  │ $1,500\nPlatform/subscription│ $3,000  │ $3,000\nConnectivity (cell) │ $600    │ $600\nReplacement sensors │ $500    │ $1,000\n────────────────────┼─────────┼───────────────────\nTotal annual cost   │ $13,600 │ $8,600\n\nANNUAL BENEFITS\n───────────────\nBenefit                     │ Value\n────────────────────────────┼──────────\nMastitis early detection    │ $6,000\n(30 cases x $200 saved)     │\nImproved estrus detection   │ $6,250\n(25 pregnancies x $250)     │\nFeed waste reduction        │ $6,400\n(8% of $80,000 feed bill)   │\nLabor savings               │ $3,650\n(30 min/day x $20/hr x 365)│\n────────────────────────────┼──────────\nTotal annual benefit        │ $22,300\n\nNET BENEFIT\n────────────\nYear 1:  $22,300 - $13,600 = $8,700\nYear 2:  $22,300 - $8,600  = $13,700\nYear 3:  $22,300 - $8,600  = $13,700\n\n3-Year Total: $36,100 net benefit\nPayback: 15-18 months\n3-Year ROI: 135%\n\nFAILURE MODE PREVENTION\n─────────────────────────\nFailure Mode      │ Impact │ Prevention\n──────────────────┼────────┼────────────────────\nSensor loss        │ 5-10%  │ Check during handling\nAlert fatigue      │ High   │ Calibrate baselines\nConnectivity loss  │ Medium │ Edge caching\nStaff resistance   │ High   │ Involve in validation\nModel drift        │ Medium │ Quarterly retraining" },
        { type: "video", caption: "Wearable IoT devices for livestock health monitoring.", url: "https://www.youtube.com/watch?v=gwpiGv0Fpjs" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMC — AI-Driven Multimodal Sensing for Early Health Detection",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12896773/",
              note: "Multimodal AI framework for real-time health monitoring in dairy cows integrating physiological data.",
            },
            {
              label: "MDPI — AI-Powered Early Detection of Cattle Diseases",
              url: "https://www.mdpi.com/2673-2688/7/4/137",
              note: "Integrated image classification approach for early detection of cattle diseases.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why must livestock AI systems be designed for weekly internet outages rather than assuming constant connectivity?", options: ["Outages are illegal", "Edge devices cannot store data", "Internet is always reliable on farms", "Steel roofing blocks cellular, rural broadband is shared and limited, and edge computing with store-and-forward caching handles 72+ hours of outage gracefully"], answerIndex: 3 },
          { question: "What is the 3-year ROI for a 200-cow dairy AI monitoring system?", options: ["135% -- generating $36,100 in net benefits over 3 years against $13,600 first-year cost declining to $8,600/year", "0% -- it never pays back", "500%", "50%"], answerIndex: 0 },
          { question: "What is the most common failure mode that causes AI livestock systems to be abandoned?", options: ["Hardware failure", "Alert fatigue -- too many false positives causes farmers to stop checking within 2-4 weeks", "Internet connectivity", "Sensor battery death"], answerIndex: 1 },
          { question: "How should a farm evaluate whether AI monitoring is worth the investment?", options: ["Wait until the technology is free", "Buy the most expensive system", "Count annual disease events, multiply by cost-per-case, add feed waste reduction and labor savings, compare to system costs -- proceed if benefit exceeds cost by 2x within 18 months", "Ask neighbors what they use"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
