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
  description: "Deploy AI and IoT sensors to monitor animal health in real-time — detecting disease early, tracking behavior patterns, and optimizing feed management for cattle, poultry, and swine operations.",
  category: "AI in Agriculture",
  priceCents: 0,
  durationMinutes: 1800,
  instructor: "Dr. Priya Sharma",
  instructorTitle: "Veterinary AI Researcher",
  order: 71,
  modules: [
    {
      title: "IoT Sensors & Wearables for Livestock",
      content: [
        { type: "paragraph", text: "Modern livestock monitoring uses wearable sensors (ear tags, collars, leg bands) and environmental sensors (cameras, microphones, floor sensors) to continuously track animal health and behavior. A single smart collar can monitor temperature, activity, rumination, and location 24/7." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Sensor Types: Accelerometers (movement patterns), temperature sensors (fever detection), GPS (location and grazing patterns), microphones (cough detection in poultry), and cameras (body condition scoring, lameness detection)." },
        { type: "paragraph", text: "Early Disease Detection: AI models detect subtle behavioral changes 24-72 hours before clinical symptoms appear. Reduced activity, changes in feeding patterns, social isolation, and altered vocalizations are all predictive signals that AI can identify in real-time." },
        { type: "paragraph", text: "ROI of Monitoring: Early disease detection reduces mortality 20-40%, decreases antibiotic use 30-50%, improves feed conversion ratios 5-15%, and reduces veterinary costs. A typical sensor system pays for itself within 1-2 production cycles." },
        { type: "note", tone: "info", text: "Open-Source Tools: Use ThingsBoard (thingsboard.io) with ESP32 sensors for custom livestock monitoring dashboards. The Farm-Data-Relay-System (GitHub) enables LoRa-based sensor networks for remote pastures without WiFi." },
        { type: "video", caption: "Watch: Smart Livestock — How IoT sensors and AI are revolutionizing animal health management.", url: "https://www.youtube.com/watch?v=qBZG3leMZMY" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How far in advance can AI detect disease before clinical symptoms?", options: ["1-2 hours", "24-72 hours", "1 week", "It cannot detect disease early"], answerIndex: 1 },
          { question: "What is the typical ROI period for livestock monitoring sensors?", options: ["5-10 years", "1-2 production cycles", "6 months", "They never pay for themselves"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "AI Behavior Analysis & Feed Optimization",
      content: [
        { type: "paragraph", text: "Behavior Analysis: AI tracks normal patterns for each animal — feeding times, rumination duration, social interactions, resting patterns, and movement. Deviations trigger alerts. A cow that stops ruminating may be developing acidosis or ketosis." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Computer Vision for Livestock: Cameras with AI vision count animals, assess body condition scores (BCS), detect lameness (gait analysis), monitor wound healing, and identify heat cycles in dairy cattle — all without human intervention." },
        { type: "paragraph", text: "Feed Optimization: AI analyzes feed consumption patterns, weight gain, and environmental conditions to recommend optimal feed formulations and timing. Precision feeding reduces feed waste 10-20% and improves weight gain 5-10%." },
        { type: "paragraph", text: "Estrus Detection: AI-powered heat detection in dairy cattle achieves 90-95% accuracy (vs 50-60% for visual detection). Accurate timing of artificial insemination improves conception rates 15-25% and reduces calving intervals." },
        { type: "note", tone: "info", text: "AI Framework: PlantCV (plantcv.readthedocs.io) is an open-source computer vision framework originally for plants but adaptable for livestock body condition scoring. AgML (GitHub) provides pre-trained models for agricultural image analysis." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How accurate is AI-powered estrus detection vs visual detection?", options: ["Similar accuracy", "AI achieves 90-95% vs 50-60% visual", "Visual is more accurate", "Neither works well"], answerIndex: 1 },
          { question: "How much can precision feeding reduce feed waste?", options: ["1-2%", "5-10%", "10-20%", "50%"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Data Integration & Herd Management",
      content: [
        { type: "paragraph", text: "Data Platforms: Centralize sensor data into farm management systems (e.g., Connecterra, Cainthus, Allflex). Dashboards show real-time herd health status, alerts, production metrics, and historical trends. Integration with veterinary records creates a complete health picture." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Predictive Analytics: Machine learning models predict disease outbreaks, optimize breeding schedules, forecast milk production, and estimate meat quality. Historical data trains models that improve accuracy over time — the more data, the better the predictions." },
        { type: "paragraph", text: "Privacy & Data Ownership: Farm data is valuable. Understand data ownership clauses in sensor contracts. Some platforms use your data to improve their models — negotiate terms. Consider local processing (edge computing) for sensitive data." },
        { type: "paragraph", text: "Implementation Roadmap: Start with a pilot group (20-50 animals), validate alerts against veterinary diagnosis, calibrate thresholds for your specific operation, then scale. Budget for sensor replacement (batteries last 2-5 years) and platform subscriptions." },
        { type: "note", tone: "info", text: "Farm Management: Use farmOS (farmOS.org) to integrate livestock health data with your existing farm records. It supports animal profiles, health events, and can connect to custom IoT sensors via API." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the recommended approach for implementing livestock AI monitoring?", options: ["Replace all animals at once", "Start with a pilot group of 20-50 animals", "Only use for sick animals", "Wait until the technology is perfect"], answerIndex: 1 },
          { question: "How long do typical livestock sensor batteries last?", options: ["1-3 months", "6 months", "2-5 years", "10+ years"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Computer Vision for Behavior & Lameness Detection",
      content: [
        { type: "paragraph", text: "Cameras see what tired stockpeople miss at 3 AM. Overhead 3D cameras (Microsoft Kinect-class depth sensors) track gait symmetry, back posture, and step count — lameness scoring that traditionally required a trained veterinarian walking each cow through a chute. Systems like Nedap Cowlar and Ida report locomotion shifts 2-4 days before human-visible limping." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Behavior classification extends to the herd level: feeding time deviations, lying bouts, mounting detection for estrus, and social isolation. A cow that suddenly lies down 3 hours more than her personal baseline is telling you something — models learn individual baselines, not just population averages." },
        { type: "paragraph", text: "Poultry applications run at scale: broiler house cameras estimate flock weight distribution, detect hock burn, and flag activity drops that precede disease outbreaks by days. Processing plants use vision grading for welfare compliance audits." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How early can vision systems flag lameness vs visible limping?", options: ["Months earlier", "2-4 days before humans notice", "After limping starts", "They cannot detect it"], answerIndex: 1 },
          { question: "Why do AI models track individual animal baselines?", options: ["To sell more data", "A sudden change from her own normal signals illness sooner than population averages", "It looks impressive", "Population averages are illegal"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Early Disease Prediction & Alert Systems",
      content: [
        { type: "paragraph", text: "Multimodal prediction beats any single sensor: rumination drop + elevated ear temperature + reduced feed bunk visits together predict mastitis or metritis with 85-90% sensitivity days before clinical signs. Models fuse wearable data with milking robot metrics and even milk-line sensors measuring conductivity and LDH enzymes." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "The alert design matters as much as the model: a system crying wolf daily gets ignored within weeks. Well-tuned platforms tier alerts — watch-list flags for mild deviation, action-required for compound signals — and route them with context: which pen, which animal, what changed, suggested protocol." },
        { type: "paragraph", text: "Respiratory disease in feedlots is the killer application: bovine respiratory disease costs the industry more than $1 billion yearly, and current visual checks catch only about 60% of cases at feeding. Ear-tag temperature and activity analytics catch cases earlier, cutting treatment cost and mortality." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What makes multimodal disease prediction stronger?", options: ["More colors on dashboards", "Combining multiple weak signals into a strong one", "Longer reports", "Fewer sensors"], answerIndex: 1 },
          { question: "Why must livestock alert systems be carefully tuned?", options: ["Regulations require it", "False alarms cause farmers to ignore the whole system", "Alerts are expensive", "Cows dislike notifications"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Edge Deployment, Connectivity & ROI",
      content: [
        { type: "paragraph", text: "Barns are connectivity deserts — steel roofing blocks cellular, and streaming video from hundreds of animals overwhelms rural broadband. The solution is edge computing: NVIDIA Jetson-class devices in the barn run inference locally and send only summaries (animal ID, event type, confidence) upstream." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Practical architecture: LoRaWAN or barn Wi-Fi links wearables to a local gateway; the gateway runs lightweight models and buffers data during outages; cloud sync happens opportunistically for model retraining. Design for the internet being down weekly, not never." },
        { type: "paragraph", text: "The ROI math for a 200-cow dairy: earlier mastitis detection saves $150-300 per case in discarded milk and treatment, estrus detection adds pregnancies worth $250+ each versus visual checking, and labor savings on health checks total 30-60 minutes daily. Payback typically lands in 18-30 months — build your own numbers before buying anything." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why run AI inference at the edge in barns?", options: ["Edge devices look modern", "Poor connectivity and bandwidth make local processing necessary", "Clouds melt near cows", "It avoids all software"], answerIndex: 1 },
          { question: "What does realistic payback look like for dairy monitoring?", options: ["1 week", "18-30 months depending on herd size and baseline losses", "10 years minimum", "There is never payback"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
