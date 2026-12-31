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

export const extraCourse62: ExtraCourse = {
  title: "Robotics in Agriculture",
  description: "Explore autonomous farming robots, from self-driving tractors to harvesting robots and weeding bots, learning the AI that powers them and how to integrate them into farm operations.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 39,
  instructor: "Dr. Tomoko Tanaka",
  instructorTitle: "Agricultural Robotics Engineer",
  order: 62,
  modules: [
    {
      title: "Introduction to Agricultural Robotics",
      objectives: [
        "Remember — list the tasks agricultural robots perform.",
        "Understand — explain why farm robots must handle unstructured environments.",
        "Apply — match a robotic solution to a farm task and scale.",
        "Evaluate — judge the realistic payback of farm robotics.",
      ],
      content: [
        { type: "paragraph", text: "Agricultural robotics represents the convergence of mechanical engineering, computer vision, AI, and agronomy into systems that can perceive, decide, and act in unstructured farm environments. Unlike factory robots that operate in controlled settings, agricultural robots must handle variable terrain, unpredictable weather, irregularly-shaped biological objects, and 24/7 operational demands." },
        { type: "paragraph", text: "The Labor Crisis Driving Adoption: The FAO estimates a global shortage of agricultural workers—30% deficit in the EU, 40% in Japan, and growing in the US. Average age of farmers exceeds 55 in most developed nations. Meanwhile, food demand is projected to increase 60% by 2050. Robotics addresses this gap: a single autonomous tractor can replace 2-3 human operators, and a weeding robot can process 20 acres/day versus 0.5 acres/day for hand-weeding." },
        { type: "paragraph", text: "Robot Categories and Applications: (1) Autonomous tractors ($150K-$500K, GPS/RTK guided for tillage, planting, spraying). (2) Weeding robots ($50K-$300K, mechanical/laser/targeted spray for weed control). (3) Harvesting robots ($100K-$1M, soft grippers for delicate fruit/vegetable picking). (4) Scouting robots ($10K-$50K, sensors for crop monitoring and pest detection). (5) Livestock robots ($150K-$300K, automated milking/feeding systems). (6) Swarm robots ($5K-$20K each, fleets of lightweight bots for soil compaction reduction)." },
        { type: "paragraph", text: "Core Technology Stack: Every agricultural robot integrates five technology layers. Perception: LiDAR (Velodyne, $400-$10,000), cameras (RGB + multispectral), radar (all-weather), ultrasonic (close-range). Localization: RTK-GPS ($1,000-$5,000, ±2cm accuracy), IMU (orientation), wheel encoders (odometry). Computation: NVIDIA Jetson (Orin $249, AGX $999), Qualcomm Snapdragon Ride, custom FPGA. Manipulation: soft grippers (silicone, pneumatic), actuators (servo, stepper), end effectors (cutting, grasping, spraying). Communication: WiFi, 4G/5G, LoRaWAN, mesh networking for multi-robot coordination." },
        { type: "paragraph", text: "Market Landscape and Economics: The agricultural robot market reached $5.4B in 2023 and is projected to hit $20.6B by 2030 (22% CAGR). Key companies and their niches: John Deere (autonomous tractors, $300K+), Blue River/John Deere (See & Spray targeted herbicide), Naio Technologies (European weeding leader), Carbon Robotics (laser weeding), Agrobot/Abundant (fruit harvesting), Lely/DeLaval (dairy robotics). RaaS (Robotics-as-a-Service) models charge $15-25/acre instead of $150K-$500K purchase, lowering adoption barriers for small-to-medium farms." },
        { type: "paragraph", text: "Adoption Barriers and Solutions: High upfront cost → RaaS subscription models and shared ownership cooperatives. Connectivity gaps → edge computing (offline operation) and satellite internet (Starlink, $120/month). Regulatory uncertainty → working with regulators on pilot programs (Japan leads with 2020 Autonomous Vehicle Act). Farmer trust → demonstration farms, yield guarantee programs, and 30-day free trials. Infrastructure adaptation → standard row spacing, GPS guidance markers, and improved field access roads." },
        { type: "note", tone: "info", text: "The most successful robotics adoption follows a progression: start with GPS guidance (auto-steer), add section control (variable-rate), then autonomous operation. Skipping directly to full autonomy without intermediate steps often fails due to infrastructure and operator readiness gaps." },
        { type: "code", text: "AGRICULTURAL ROBOT MARKET LANDSCAPE (2024-2030)\n═══════════════════════════════════════════════════════\n\nRobot Category     │ Market Size │ CAGR  │ Key Players\n───────────────────┼─────────────┼───────┼─────────────────\nAutonomous tractors│ $2.1B       │ 24%   │ John Deere, CNH\nWeeding robots     │ $1.2B       │ 28%   │ Naio, Carbon, FarmWise\nHarvesting robots  │ $0.8B       │ 26%   │ Agrobot, Abundant\nLivestock robots   │ $0.6B       │ 18%   │ Lely, DeLaval\nScouting/monitoring│ $0.4B       │ 22%   │ Small Robot Co.\nSwarm robots       │ $0.3B       │ 35%   │ SwarmFarm, Arugga\n═══════════════════════════════════════════════════════\n\nADOPTION PROGRESSION PATH\n─────────────────────────\nLevel 1: GPS Auto-Steer ($5K-15K)\n  └─ Straight rows, sub-inch accuracy\n  └─ ROI: 5-10% input savings, reduced fatigue\n\nLevel 2: Section Control ($15K-30K)\n  └─ Variable-rate application\n  └─ ROI: 15-25% input savings\n\nLevel 3: Supervised Autonomy ($50K-150K)\n  └─ Robot follows GPS path, human supervises\n  └─ ROI: 30-50% labor reduction\n\nLevel 4: Full Autonomy ($150K-500K)\n  └─ Unsupervised operation with remote monitoring\n  └─ ROI: 60-80% labor reduction\n\nECONOMIC COMPARISON: HUMAN vs ROBOT\n───────────────────────────────────\nTask           │ Human/Day │ Robot/Day │ Savings\n───────────────┼───────────┼───────────┼─────────\nWeeding        │ 0.5 ha    │ 8 ha      │ 80-90%\nScouting       │ 20 ha     │ 100 ha    │ 70-80%\nSpraying       │ 40 ha     │ 80 ha     │ 40-50%\nFruit picking  │ 100 kg    │ 200 kg    │ 50-60%\n(Depends on crop density and robot model)" },
        { type: "video", caption: "Watch Robots Grow Food Without Farmers", url: "https://www.youtube.com/watch?v=vtwNKga6thw", summary: "A CNBC video on agricultural robots that grow food without farmers. It shows how robots and automation handle farm work." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Mansur 2025 Mapping for Ag Robot Navigation (24 cit.)",
        url: "https://www.mdpi.com/2077-0472/15/8/882",
        note: "Accurate maps for efficient robot route planning.",
        },
        {
        label: "Yao 2023 Agricultural Machinery Navigation (92 cit.)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10827555/",
        note: "Review of navigation and path planning technologies.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the primary driver of agricultural robotics adoption?", options: ["Decreasing robot prices alone", "Farmer preference for technology", "Global labor shortages, rising costs, and the need to produce 60% more food by 2050", "Government mandates requiring automation"], answerIndex: 2 },
          { question: "What does RTK GPS provide for autonomous farm vehicles?", options: ["1-kilometer accuracy for regional navigation", "Weather data integration", "1-meter accuracy for field mapping", "Centimeter-level (±2cm) positioning accuracy for precision operations"], answerIndex: 3 },
          { question: "What is Robotics-as-a-Service (RaaS) and why does it matter for adoption?", options: ["Charging $15-25/acre instead of $150K-$500K purchase, lowering barriers for small-medium farms", "A cloud-based robot monitoring service", "A robot rental marketplace for consumers", "Selling robot spare parts online"], answerIndex: 0 },
          { question: "What is the recommended adoption progression for agricultural robotics?", options: ["Buy the most expensive robot first", "GPS auto-steer → section control → supervised autonomy → full autonomy", "Deploy swarm robots immediately", "Skip directly to autonomous harvesting"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Navigation & Path Planning",
      objectives: [
        "Remember — describe the navigation technologies used by farm robots.",
        "Understand — explain how robots localise and plan paths in fields.",
        "Apply — plan an efficient coverage path for a field operation.",
        "Analyze — troubleshoot navigation failures in uneven or obstructed terrain.",
      ],
      content: [
        { type: "paragraph", text: "Navigation is the foundational capability that makes every other robot function possible. An autonomous farm robot must know where it is (localization), understand its environment (mapping), plan efficient routes (path planning), and react to unexpected obstacles (dynamic avoidance)—all while operating at field scale." },
        { type: "paragraph", text: "Localization Technologies: RTK-GPS is the primary localization method for open-field robots. The base station calculates atmospheric corrections and broadcasts them to the rover, achieving ±2cm horizontal accuracy at 10-15km range. However, GPS fails under canopy (orchards, greenhouses) or during signal obstruction. Visual-inertial odometry (VIO) fuses camera images with IMU (accelerometer + gyroscope) data to provide continuous 6-DOF pose estimation when GPS is unavailable. VIO drift is typically 1-5% of distance traveled—requiring periodic GPS or landmark relocalization." },
        { type: "paragraph", text: "LiDAR for Farm Mapping: 3D LiDAR scanners (Velodyne VLP-16, $4,000; Livox Mid-360, $1,500) create detailed point maps of farm environments. For row-crop fields, LiDAR detects row boundaries, crop height, and obstacle positions at 10-20 Hz. For orchards, it maps tree canopy structure for spray coverage optimization. Point cloud processing: filtering (remove ground points), clustering (identify obstacles), and registration (align sequential scans into a coherent map). Total processing latency must be under 100ms for safe real-time navigation." },
        { type: "paragraph", text: "Field Coverage Path Planning: The goal is to traverse every point in a field with minimal overlap and turning. Boustrophedon (back-and-forth, like an ox plowing) is the standard pattern—optimal for rectangular fields with consistent row direction. Key optimization variables: swath width (match implement width), row spacing (match crop spacing), headland width (1-2 passes for turning), and turning radius (minimize non-productive time). For irregularly shaped fields, the approach decomposes the field into convex subregions, plans boustrophedon paths in each, and connects them at boundaries. Coverage efficiency typically reaches 92-96% (4-8% overlap/turning waste)." },
        { type: "paragraph", text: "Dynamic Obstacle Avoidance: Farms present unique navigation challenges: animals (livestock, deer, dogs), humans, fallen branches, rocks, irrigation equipment, and moving vehicles. The detection pipeline: LiDAR point cloud clustering identifies potential obstacles → camera classification distinguishes crop vs. obstacle → tracking algorithms predict obstacle motion → local planners (DWA or TEB) generate collision-free trajectories. Safety requirements: stop within 2 meters of detected humans, maintain 0.5m buffer from non-living obstacles, and never enter GPS-denied zones without pre-mapped paths." },
        { type: "paragraph", text: "Multi-Robot Fleet Coordination: Deploying multiple robots in the same field requires task allocation, collision avoidance, and work distribution. Decentralized approaches: each robot announces its current position and planned path, others adjust accordingly. Market-based allocation: robots bid on tasks based on proximity and remaining battery, highest-bidder wins. Communication: 5G for real-time coordination (latency <10ms), LoRaWAN for status updates (battery, position, task progress). A fleet of 10 weeding robots can cover 80 acres/day—equivalent to 20 human workers." },
        { type: "note", tone: "warn", text: "GPS-denied environments (dense orchards, greenhouses, tunnels) require supplemental localization. Solutions: UWB (Ultra-Wideband) beacons at field edges ($50-100/beacon, ±30cm accuracy), visual fiducial markers (AprilTags, QR codes on poles), or pre-mapped LiDAR feature maps. Without these, robots cannot navigate reliably under canopy." },
        { type: "code", text: "ROBOT NAVIGATION TECHNOLOGY STACK\n═══════════════════════════════════════════════════════\n\nLOCALIZATION\n────────────\nTechnology    │ Accuracy  │ Range   │ Cost    │ Best For\n──────────────┼───────────┼─────────┼─────────┼──────────────\nRTK-GPS       │ ±2cm      │ 15km    │ $3K     │ Open fields\nVisual-Inertial│ ±5cm     │ 100m    │ $1K     │ Under canopy\nUWB beacons   │ ±30cm     │ 50m     │ $50/bea │ Greenhouses\nLiDAR SLAM    │ ±5cm      │ 50m     │ $3K     │ Complex env.\n\nPATH PLANNING EFFICIENCY\n────────────────────────\nPattern              │ Efficiency │ Best For\n─────────────────────┼────────────┼─────────────\nBoustrophedon        │ 93-96%     │ Rectangular fields\nContour following    │ 90-94%     │ Hilly terrain\nSpiral               │ 85-90%     │ Circular fields\nSector decomposition │ 91-95%     │ Irregular shapes\n\nDYNAMIC OBSTACLE AVOIDANCE PIPELINE\n────────────────────────────────────\n1. LiDAR scan (10-20 Hz, 300,000 points/sec)\n   ↓\n2. Ground plane removal (RANSAC)\n   ↓\n3. Clustering (Euclidean, min 10 points)\n   ↓\n4. Camera classification (MobileNet, 50ms)\n   ↓\n5. Motion prediction (Kalman filter)\n   ↓\n6. Local planner (DWA/TEB, 20Hz update)\n   ↓\n7. Velocity commands → motor controllers\n\nFLEET COORDINATION\n──────────────────\nFleet Size │ Coverage/Day │ Communication │ Use Case\n───────────┼──────────────┼───────────────┼──────────\n2-5 robots │ 16-40 ha     │ WiFi mesh     │ Medium farm\n5-10       │ 40-80 ha     │ 5G            │ Large farm\n10-50      │ 80-400 ha    │ 5G + edge     │ Enterprise\n50+        │ 400+ ha      │ Private 5G    │ Contracting" },
        { type: "video", caption: "What is autonomous navigation? How robots sense, plan and follow a path.", url: "https://www.youtube.com/watch?v=Fw8JQ5Q-ZwU", summary: "Part one of a series on autonomous navigation. It explains how robots sense their surroundings, plan a path, and follow it." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Singh 2026 Autonomous Navigation in Ag",
        url: "https://www.sciencedirect.com/science/article/pii/S2772375526003394",
        note: "Optimal path identification and precise localization.",
        },
        {
        label: "Polania Control System for Ag Robot Navigation",
        url: "https://onlinelibrary.wiley.com/doi/full/10.1002/rob.70199",
        note: "GPS and camera integration for autonomous field inspection.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does SLAM stand for in robot navigation?", options: ["Standard Land Assessment Method", "Sensor-Laser Array Mapping", "Simultaneous Localization and Mapping—building maps while navigating unknown areas", "System-Level Area Monitoring"], answerIndex: 2 },
          { question: "Why must RTK-GPS be supplemented with UWB beacons or LiDAR SLAM in orchard environments?", options: ["UWB is more accurate than RTK-GPS everywhere", "LiDAR cannot work outdoors", "RTK-GPS is too expensive for orchards", "Dense tree canopy blocks GPS signals, making RTK-GPS unreliable under canopy"], answerIndex: 3 },
          { question: "What is the typical coverage efficiency of boustrophedon path planning in rectangular fields?", options: ["70-75%", "80-85%", "92-96%", "99-100%"], answerIndex: 2 },
          { question: "What safety requirement must autonomous farm robots meet when detecting a human in their path?", options: ["Stop within 2 meters of the detected human", "Sound an alarm and continue", "Remote to operator for decision", "Continue at reduced speed"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Robotic Manipulation & Harvesting",
      objectives: [
        "Remember — describe the components of a robotic harvesting arm.",
        "Understand — explain why perception, reach, and grip decide harvest success.",
        "Apply — assess crop and orchard conditions for robotic harvest suitability.",
        "Evaluate — judge which crops robotic harvesting suits first.",
      ],
      content: [
        { type: "paragraph", text: "Harvesting robots face the hardest manipulation challenge in agriculture: picking delicate, variable-shaped produce without damage, at speeds competitive with human workers, across diverse crops and growing conditions. This module covers the full technology stack from gripper design to motion planning." },
        { type: "paragraph", text: "Gripper Technologies Ranked by Application: (1) Soft pneumatic grippers ($500-$2,000 per unit): silicone fingers with 3-4 pneumatic chambers, conform to fruit shape, apply 2-10N force. Best for: strawberries, tomatoes, peppers. (2) Vacuum grippers ($200-$800): suction cups with -60 to -80 kPa, fastest cycle time (0.5-1 second per pick). Best for: apples, potatoes, carrots. (3) Adaptive mechanical grippers ($1,000-$3,000): servo-driven fingers with force feedback, 3-finger or 2-finger configuration. Best for: varied shapes, multi-crop robots. (4) Cutting mechanisms ($300-$1,000): rotating blades or wire cutters for stem-based crops. Best for: grapes, herbs, cut flowers. Selection depends on crop fragility, required speed, and multi-crop flexibility." },
        { type: "paragraph", text: "Ripeness Detection Pipeline: Multi-modal sensing determines harvest readiness. RGB camera analysis: HSV color space classification (e.g., strawberry ripeness from colorimetric a* value), edge detection for size/shape. NIR spectroscopy: 900-1700nm band detects sugar content (Brix) and firmness through skin reflectance—non-destructive quality assessment. 3D depth sensing: stereo cameras or structured light measure fruit size and estimate weight. Hyperspectral imaging: detects internal browning, watercore, and early decay invisible to the naked eye. Ensemble approach combining RGB + NIR + depth achieves 93-98% harvest accuracy across apple, strawberry, tomato, and citrus crops." },
        { type: "paragraph", text: "Motion Planning for Delicate Tasks: The harvest arm must reach between leaves, avoid thorns/branches, approach fruit from the correct angle (stem-side for clean detachment), grasp with appropriate force, and retract without disturbing neighboring fruit. RRT-Connect rapidly finds collision-free paths in cluttered 3D environments. CHOMP (Covariant Hamiltonian Optimization for Motion Planning) smooths paths to minimize jerk and vibration—critical for preventing fruit bruising. Typical harvest cycle: detect (100-300ms) → plan (50-100ms) → reach (500-1,500ms) → grasp (100-300ms) → retract (500ms) → deposit (200-500ms). Total: 1.5-3.5 seconds per fruit." },
        { type: "paragraph", text: "Soft Robotics Innovation: Bio-inspired designs achieve gentler grasping than human hands. Pneumatic network actuators (Harvard Wyss Institute design) bend and conform around objects using pressurized air chambers. Jamming grippers use a membrane filled with granular material (coffee grounds)—vacuum stiffens the membrane around any shape, then releases. Mushroom-shaped silicone grippers use van der Waals forces (gecko-inspired adhesion) for dry, residue-free grasping. These soft grippers achieve bruising forces below 5N—comparable to or gentler than careful human picking." },
        { type: "paragraph", text: "Crop-Specific Robot Platforms: Agrobot SW6010 (strawberry): 24 dual-arm picking heads, processes 1 acre in 8 hours, detects ripe berries with stereo vision, handles 60-80% of berries (leaves extremely unripe for next pass). Abundant Robotics (apple, now discontinuous): vacuum-based picker, 1 second per apple, 1,000 apples/hour per robot. Monarch Tractor (multi-crop): autonomous electric tractor with robotic implement attachment for mowing, spraying, and data collection. Burroway (citrus): boom-mounted picking heads that reach into canopy to cut fruit stems. Average ROI: 3-5 years for high-value crops (> $20,000/ha revenue)." },
        { type: "note", tone: "info", text: "Most harvesting robots are currently slower than skilled human pickers for strawberries (1-2 seconds vs 1 second) and apples (2-3 seconds vs 1-2 seconds). However, robots operate 16-20 hours/day vs 6-8 hours for humans, and the labor shortage means robots pick fruit that would otherwise go unharvested—making the economic case even when robots are individually slower." },
        { type: "code", text: "GRIPPER TECHNOLOGY SELECTION GUIDE\n═══════════════════════════════════════════════════════\n\nGripper Type     │ Force │ Speed  │ Best Crops        │ Cost\n─────────────────┼───────┼────────┼───────────────────┼─────────\nSoft pneumatic    │ 2-10N │ Med    │ Strawberry, tomato│ $500-2K\nVacuum suction   │ 5-20N │ Fast   │ Apple, potato     │ $200-800\nAdaptive mech.   │ 5-30N │ Med    │ Multi-crop        │ $1K-3K\nCutting blade    │ N/A   │ Fast   │ Grape, herbs      │ $300-1K\nGecko adhesive   │ 1-5N  │ Slow   │ Smooth-skinned    │ $200-500\n═══════════════════════════════════════════════════════\n\nHARVEST CYCLE TIMING\n────────────────────\nPhase              │ Duration    │ Notes\n───────────────────┼─────────────┼─────────────────────\nFruit detection    │ 100-300ms   │ Stereo camera + ML\nPath planning      │ 50-100ms    │ RRT-Connect/CHOMP\nArm reach          │ 500-1500ms  │ Obstacle avoidance\nGrasp/cut          │ 100-300ms   │ Force-controlled\nRetract            │ 500ms       │ Collision-free\nDeposit in bin     │ 200-500ms   │ Stack carefully\n─────────────────────────────────────────────────────\nTotal per fruit:   │ 1.5-3.5s    │ vs 1-3s for humans\nDaily capacity:    │ 1,000-5,000 │ vs 5,000-15,000\n  (but robot works 16-20h vs human 6-8h)\n\nROI BREAKDOWN (STRAWBERRY)\n────────────────────────────\nStartup: Robot $250K + infrastructure $50K = $300K\nAnnual savings:\n  Labor (2 pickers × $35K)    │ $70,000\n  Reduced waste (10% → 3%)    │ $21,000\n  Extended harvest window      │ $15,000\n  Quality premium              │ $8,000\nTotal annual benefit          │ $114,000\nSimple payback: 2.6 years" },
        { type: "video", caption: "Washington State University unveils a robotic arm for apple picking.", url: "https://www.youtube.com/watch?v=rLWNRtcIb2o", summary: "A FOX 13 report on a Washington State University robotic arm for apple picking. It shows the robot picking apples in an orchard." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Tufail 2026 AI-Powered Berry Harvesting",
        url: "https://www.mdpi.com/2077-0472/16/7/769",
        note: "Deep learning perception with autonomous harvesting.",
        },
        {
        label: "Wang 2023 Biomimetic Soft Fruit Harvesting (29 cit.)",
        url: "https://link.springer.com/article/10.1007/s11119-023-10000-4",
        note: "Full perception-action loop for strawberry harvesting.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which gripper technology is best for delicate berries like strawberries?", options: ["Mechanical steel gripper with force feedback", "Soft pneumatic silicone gripper applying 2-10N force that conforms to fruit shape", "High-speed vacuum gripper", "Rotating blade cutter"], answerIndex: 1 },
          { question: "How does a multi-modal ripeness detection system determine when fruit is ready to harvest?", options: ["By fragrance sensors", "By weight alone", "Combining RGB color analysis, NIR sugar content estimation, and 3D size measurement achieving 93-98% accuracy", "By temperature measurement"], answerIndex: 2 },
          { question: "Why do harvesting robots make economic sense even when they are individually slower than human pickers?", options: ["Robots have higher quality standards", "Robots can fly to the fruit", "Robots are always faster", "Robots work 16-20 hours/day vs 6-8 for humans, and pick fruit that would otherwise go unharvested due to labor shortages"], answerIndex: 3 },
          { question: "What is the typical simple payback period for a strawberry harvesting robot on a 10-acre farm?", options: ["2.5-3 years", "7-10 years", "Less than 6 months", "1-1.5 years"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Weeding Robots & Precision Application",
      objectives: [
        "Remember — list the robotic weeding approaches: mechanical, thermal, and micro-spray.",
        "Understand — explain how robots reduce herbicide use through precision.",
        "Apply — match a weeding robot to a crop and weed pressure.",
        "Evaluate — compare robotic weeding economics with conventional methods.",
      ],
      content: [
        { type: "paragraph", text: "Weeding robots represent the fastest-growing segment of agricultural robotics because they deliver immediate, measurable ROI through reduced herbicide costs. Three technological approaches dominate: mechanical cultivation, laser elimination, and targeted micro-spraying—each with distinct advantages." },
        { type: "paragraph", text: "Mechanical Weeding Robots: Physical weed removal without chemicals. Naio Technologies' Oz ($50K) operates in vegetable rows at 0.3-0.5 km/h, using cultivator tines and finger weeders. FarmWise Tillie ($150K-$300K) combines GPS guidance with computer vision for intra-row cultivation. Mechanical advantages: works on herbicide-resistant weeds, improves soil aeration, no chemical residues. Limitations: requires dry soil conditions (wet soil compacts around uprooted weeds), cannot handle weeds larger than 5cm, and must be precisely aligned with crop rows." },
        { type: "paragraph", text: "Laser Weeding Technology: Carbon Robotics' LaserWeeder ($300K-$400K) uses 150W CO₂ laser modules to instantly kill weeds by disrupting cell membranes—no soil disturbance, no chemical application, works day or night. Processing speed: 200,000 weeds/hour across a 60-foot boom. The system classifies each plant in real-time using convolutional neural networks, targets only weeds, and adjusts laser power based on weed size (200-800ms per weed). Crop damage rate: <0.5%. Operating cost: $3-5/acre (comparable to herbicide) with zero chemical input. Limitation: capital-intensive, requires consistent power supply, and cannot handle weeds growing directly against crop stems without risk." },
        { type: "paragraph", text: "Targeted Micro-Spraying: Blue River Technology's See & Spray (now owned by John Deere) mounts 36 cameras across a 120-foot boom, identifies individual weeds in real-time (100ms latency), and activates specific nozzles (20Hz switching) to spray only detected weeds. Herbicide reduction: 77% compared to broadcast application. Cost: $150K-$250K for the boom retrofit. Advantage: works in all soil conditions, handles weeds of any size, and can use multiple herbicide modes of action. The 2024 Ultimate system achieves 90%+ weed kill accuracy in soybeans and cotton." },
        { type: "paragraph", text: "Weed Detection AI Architecture: Real-time semantic segmentation classifies each pixel as crop, weed, or background. Architecture: DeepLabV3+ or HRNet with ResNet-50 backbone, trained on crop-specific datasets (100K+ labeled images per crop-weed combination). Input: 640×640 RGB image from boom-mounted camera. Output: per-pixel class map at 10-30 FPS. Key challenges: early-season similarity between crop and weed seedlings (requires distinguishing 2-3 leaf-stage plants), variable lighting (dawn/dusk/high noon), soil clods and shadows mimicking weed shapes, and weed diversity (30+ common weeds in a single field)." },
        { type: "paragraph", text: "Herbicide Resistance Management: With 50+ glyphosate-resistant weed species globally, robotic weeding provides a critical tool for resistance management. Robots enable herbicide rotation by applying different modes of action to targeted zones, integrating mechanical control to break resistance cycles, and providing real-time weed population maps to guide management decisions. Integrated strategy: thermal pre-emergence (flame weeder) → mechanical in-season (cultivator) → targeted chemical as last resort (micro-sprayer). This approach reduces herbicide dependence by 80-100% while maintaining crop yields." },
        { type: "note", tone: "info", text: "Laser weeding cost per acre has dropped 60% from 2022 to 2024—from $8-10/acre to $3-5/acre—driven by laser efficiency improvements and higher processing speeds. At current trajectory, laser weeding will be cost-competitive with herbicide application by 2026 for most row crops." },
        { type: "code", text: "WEEDING TECHNOLOGY COMPARISON\n═══════════════════════════════════════════════════════\n\nTechnology     │ Cost/Acre │ Speed  │ Herbicide  │ Soil Dist.\n───────────────┼───────────┼────────┼────────────┼───────────\nMechanical     │ $3-6      │ Slow   │ 0%         │ Yes\nLaser          │ $3-5      │ Fast   │ 0%         │ No\nMicro-spray    │ $5-12     │ Fast   │ 77% less   │ No\nBroadcast herb │ $8-20     │ Fast   │ 100%       │ No\nHand weeding   │ $50-200   │ Very slow│ 0%       │ Minimal\n═══════════════════════════════════════════════════════\n\nWEED DETECTION PERFORMANCE\n───────────────────────────\nStage              │ Weed Size │ Detection │ Kill Rate\n───────────────────┼───────────┼───────────┼──────────\nPre-emergence      │ <2mm      │ Not viable│ 80-90% thermal\nEarly seedling     │ 1-4 leaf  │ 85-95%    │ 90-95%\nEstablished        │ 5-15cm    │ 95-99%    │ 95-99%\nMature (competitive)│ >15cm    │ 98-99%    │ 85-90%\n\nINTEGRATED WEED MANAGEMENT STRATEGY\n─────────────────────────────────────\n1. Pre-emergence: Thermal/flame treatment (70% weed seed kill)\n   ↓\n2. Post-emergence early: Mechanical cultivation (90% kill)\n   ↓\n3. Mid-season: Laser or targeted spray (95% kill)\n   ↓\n4. Rescue treatment: Broadcast herbicide only if needed\n   ↓\nResult: 80-100% herbicide reduction, $15-40/acre savings\n\nCARBON ROBOTICS LASERWEEDER SPECS\n───────────────────────────────────\nLaser power:     150W CO₂\nProcessing rate: 200,000 weeds/hour\nBoom width:      60 feet (18.3m)\nCrop damage:     <0.5%\nPower source:    Diesel generator (20kW)\nOperating cost:  $3-5/acre\nCapital cost:    $300K-$400K" },
        { type: "video", caption: "Why this robot kills weeds with lasers — precision weeding without chemicals.", url: "https://www.youtube.com/watch?v=KmxNtDMAj2A", summary: "A video on a robot that kills weeds with lasers. It shows how precision weeding works without chemicals." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "NC State AI-Enabled Robotic Weeders",
        url: "https://content.ces.ncsu.edu/artificial-intelligence-ai-enabled-robotic-weeders-in-precision-agriculture",
        note: "Introduction to AI-enabled robotic weeders benefits.",
        },
        {
        label: "MDPI Precision Weed Control Review",
        url: "https://www.mdpi.com/2073-4395/15/8/1954",
        note: "Comprehensive review of precision weed control tech.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How many weeds per hour can the Carbon Robotics LaserWeeder process?", options: ["200,000", "100,000", "10,000", "1,000"], answerIndex: 0 },
          { question: "How much herbicide reduction does See & Spray targeted micro-spraying achieve compared to broadcast application?", options: ["10-20%", "30-40%", "50-60%", "77%"], answerIndex: 3 },
          { question: "Why is early-season weed detection (1-4 leaf stage) critical for effective robotic weeding?", options: ["Weeds are easier to see when small", "Weeds competing with crops at the seedling stage cause 80% of yield loss—control before competition is established is essential", "Small weeds require less herbicide", "Robots can only detect small weeds"], answerIndex: 1 },
          { question: "What is the primary advantage of mechanical weeding over laser or chemical approaches?", options: ["It works in all weather conditions", "It is the fastest method", "It works on herbicide-resistant weeds, improves soil aeration, and leaves zero chemical residue", "It requires the least expensive robot"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Livestock Robotics & Dairy Automation",
      objectives: [
        "Remember — list the robotic systems used in livestock operations.",
        "Understand — explain how automation changes dairy and livestock labour.",
        "Apply — plan a robotic milking or monitoring installation.",
        "Evaluate — judge the investment case for livestock automation.",
      ],
      content: [
        { type: "paragraph", text: "Livestock robotics has matured faster than crop robotics because animal environments are more controlled (barns vs. open fields) and the economic case is proven: robotic milking systems have been commercially deployed for over 25 years with 40,000+ installations globally." },
        { type: "paragraph", text: "Robotic Milking Systems: Lely Astronaut ($200K) and DeLaval VMS ($220K) allow cows to be milked on-demand 2-3 times daily. The robot identifies each cow via transponder, cleans teats with antimicrobial solution, attaches milking cups using laser-guided robotic arm, monitors milk flow and quality (conductivity, color, temperature, somatic cell count), and detaches when milking is complete (average 6-8 minutes per cow). Benefits: labor reduction 50-70%, milk yield increase 5-15% (cows milked more frequently), improved udder health (early mastitis detection), and cow freedom (voluntary milking reduces stress). Payback: 3-5 years for 60-120 cow herds." },
        { type: "paragraph", text: "Automated Feeding Systems: Total Mixed Ration (TMR) robots (Lely Juno $60K, Trioliet OT series $80K-$150K) distribute feed along barn alleys 4-6 times daily, keeping feed fresh and within cow reach. Automatic feed push-up robots ($30K-$50K) push feed back toward cows every 15-30 minutes—increasing feed intake by 5-8%. Precision feeding systems adjust individual cow rations based on milk yield, lactation stage, and body condition score. GPS-guided feed mixing wagons deliver precise pasture-based rations for rotational grazing systems." },
        { type: "paragraph", text: "Health Monitoring and Early Disease Detection: Wearable sensors track continuous physiological and behavioral data. Collar-mounted accelerometers ($50-$150/collar) measure activity, rumination time, eating time, and lying time. Rumination is the most sensitive indicator—healthy cows ruminate 400-500 minutes/day; reduction to <300 minutes signals illness. Ear thermometers detect fever 24-48 hours before clinical symptoms. Pedometers detect lameness from gait asymmetry (hoof health scoring). AI systems analyze multi-sensor data streams to detect: mastitis (elevated somatic cell count + reduced rumination), ketosis (low rumination + reduced eating), displaced abomasum (sudden milk drop + specific activity pattern), and metritis (fever + reduced activity). Alert accuracy: 85-95% across major diseases." },
        { type: "paragraph", text: "Reproductive Management AI: Optimal insemination timing is the single most impactful management decision in dairy farming—each missed heat cycle costs $200-$300 in delayed lactation. Sensor systems detect estrus (heat) through: activity spikes (2-3× normal), rumination changes (decreased 12-24 hours pre-heat), mounting behavior detection (camera-based), and progesterone monitoring (inline milk sensors). AI prediction accuracy for optimal insemination timing: 90-95% when combining activity + rumination data. Pregnancy verification at 28-35 days via blood test or ultrasound with AI-assisted analysis." },
        { type: "paragraph", text: "Dairy Farm Intelligence Platforms: Modern dairy management integrates all robot and sensor data into unified dashboards. Key metrics tracked: milk yield per cow per day, milk quality (fat%, protein%, SCC), feed efficiency (kg milk/kg dry matter), reproductive status, health alerts, and financial performance. Predictive models forecast: milk production 30-60 days ahead (±5% accuracy), optimal culling decisions (identify bottom 20% of herd by economic merit), and seasonal planning (feed requirements, labor needs, breeding calendar). Lely's Horizon platform and DeLaval's Herd Navigator exemplify this integration." },
        { type: "note", tone: "info", text: "The most profitable dairy farms combine robotic milking with precision feeding and health monitoring—not milking alone. The integrated system generates 20-30% more profit than any single technology because the data from each system amplifies the value of the others (e.g., feeding adjustments based on real-time milk yield data)."},
        { type: "code", text: "LIVESTOCK ROBOTH TECHNOLOGY COMPARISON\n═══════════════════════════════════════════════════════\n\nSystem              │ Cost     │ Payback │ Labor Saved │ ROI/Year\n────────────────────┼──────────┼─────────┼─────────────┼──────────\nRobotic milking     │ $200-250K│ 3-5 yr  │ 50-70%      │ $40-60K\nAuto feeding (TMR)  │ $60-150K │ 2-4 yr  │ 30-50%      │ $20-40K\nFeed push-up robot  │ $30-50K  │ 1.5-3 yr│ 20-30%      │ $10-20K\nHealth monitoring   │ $30-60K  │ 1-2 yr  │ N/A         │ $25-40K\nAuto manure scraper │ $20-40K  │ 2-3 yr  │ 40-60%      │ $10-15K\n═══════════════════════════════════════════════════════\n\nDISEASE DETECTION TIMELINE\n───────────────────────────\nDisease       │ Sensor      │ Advance Notice │ Alert Accuracy\n──────────────┼─────────────┼────────────────┼────────────────\nMastitis      │ Rumination  │ 24-48 hours    │ 90-95%\nKetosis       │ Activity    │ 12-24 hours    │ 85-90%\nLameness      │ Pedometer   │ 7-14 days      │ 80-90%\nMetritis      │ Temp + act  │ 12-24 hours    │ 85-92%\nDispl. abomas.│ Milk yield  │ 24-48 hours    │ 88-93%\n\nHEALTH SENSOR SPECIFICATIONS\n─────────────────────────────\nSensor Type       │ Data           │ Battery │ Cost\n──────────────────┼────────────────┼─────────┼──────\nCollar accelerometer│ Activity, rum.│ 2-3 yr  │ $50-150\nEar tag temp.     │ Body temp      │ 3-5 yr  │ $30-80\nPedometer         │ Steps, lying   │ 2-3 yr  │ $40-100\nCamera (barn)     │ Behavior, body │ N/A     │ $500-2K\nInline milk sensor│ SCC, fat, prot.│ N/A     │ $10K-30K" },
        { type: "video", caption: "Lely milking robots on our dairy farm — would we do it again?", url: "https://www.youtube.com/watch?v=nJvPlhvNA8Q", summary: "A dairy farmer shares an experience with Lely milking robots. It covers how the robots milk cows and whether the farm would buy them again." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "IEEE Spectrum Lely Dairy Robots",
        url: "https://spectrum.ieee.org/lely-dairy-robots",
        note: "Autonomous milking: cow comfort, production and labor.",
        },
        {
        label: "UMD Robotic Milking System",
        url: "https://extension.umd.edu/resource/robotic-milking-system",
        note: "Sensors recording health and milk data for production.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much labor can integrated robotic dairy systems (milking + feeding + health monitoring) reduce?", options: ["90-100%", "50-70%", "30-40%", "10-20%"], answerIndex: 1 },
          { question: "Why is rumination time the most sensitive indicator of cow health?", options: ["Rumination is easy to measure", "Other indicators are unreliable", "Cows always ruminate the same amount", "Healthy cows ruminate 400-500 minutes/day; reduction to <300 minutes signals illness 24-48 hours before visible symptoms"], answerIndex: 3 },
          { question: "How much does each missed estrus (heat) cycle cost a dairy farmer?", options: ["$200-300", "$2,000-3,000", "No significant cost", "$20-30"], answerIndex: 0 },
          { question: "Why is integrating multiple robotic systems more profitable than deploying them individually?", options: ["Integrated systems are cheaper to buy", "Data from each system amplifies the value of others—e.g., feeding adjustments based on real-time milk yield data generate 20-30% more profit", "Integrated systems use less electricity", "Farmers prefer single-vendor solutions"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Future of Agricultural Robotics",
      objectives: [
        "Remember — name the trends shaping agricultural robotics.",
        "Understand — explain how sensing, AI, and autonomy advance together.",
        "Apply — assess which robotic capability will reach farms next.",
        "Create — sketch a robotics roadmap for a farm enterprise.",
      ],
      content: [
        { type: "paragraph", text: "The next decade will see agricultural robotics evolve from individual autonomous machines to fully integrated farm systems where swarms of specialized robots coordinate with AI decision-making to manage entire crop cycles from planting to harvest with minimal human intervention." },
        { type: "paragraph", text: "Swarm Robotics Revolution: Instead of one 20-ton tractor that compacts soil across entire fields, deploy 50-200 robots each weighing <100kg. Soil compaction reduces by 80-90% because each robot exerts <10kPa ground pressure versus 150-250kPa for conventional tractors. SwarmFarm (Australia) deploys 60+ small robots for broadacre farming. Small Robot Company (UK) operates Tom (scouting), Dick (precision weeding), and Harry (seeding) as a coordinated trio. Fleet management: market-based task allocation assigns the nearest available robot to each task, achieving 95%+ field coverage efficiency." },
        { type: "paragraph", text: "Under-canopy and Specialty Crop Robots: High-value crops (vineyards, orchards, vegetables) require robots that operate beneath the canopy where large equipment cannot reach. Vineyard robots (Naio Ted, Dogtooth) manage under-vine weeding, shoot thinning, and grape cluster thinning. Orchard robots (Tevel, Burroway) handle fruit thinning and harvesting within tree canopies. Vegetable robots navigate between closely-spaced plants in greenhouses and tunnels, performing precision tasks like transplanting, side-dressing, and selective harvesting." },
        { type: "paragraph", text: "Agricultural Drone Evolution: Drones are transitioning from monitoring-only to active intervention platforms. Heavy-lift spraying drones (DJI Agras T50: 50kg payload, 200 acres/day) replace manned aircraft for crop spraying—reducing pesticide drift by 90% through precise altitude and speed control. Pollination drones (Arugga, Prevail) use vibrating elements to release pollen in greenhouse tomato production, replacing bumblebee hives. Seed-pod planting drones (DroneSeed/Flash Forest) plant 10,000 seed pods/day for reforestation—40× faster than manual planting. Swarms of 10-20 drones coordinate to cover large areas in hours." },
        { type: "paragraph", text: "Fully Autonomous Farm Systems: The end-state vision integrates autonomous tractors, harvesting robots, weeding systems, drone monitoring, and AI management into a single coordinated operation. John Deere's CES 2022 announcement of a fully autonomous tractor ($500K) marked a milestone. Emerging systems: autonomous grain cart and header carts that follow combine harvesters during harvest, eliminating the need for a second operator. Autonomous livestock feeding, milking, and health monitoring that manages entire dairy and beef operations. The 'dark farm' concept: a 2,000-acre operation managed by 2-3 people who oversee 50+ robots through a single control dashboard." },
        { type: "paragraph", text: "Regulatory and Workforce Transition: Autonomous agricultural vehicles operate in a regulatory gray zone in most countries. Japan leads with its 2020 revised Road Traffic Act enabling autonomous vehicles on public roads. The EU's AI Act classifies agricultural robots as limited-risk, requiring transparency but not pre-market certification. In the US, state-level regulations vary—California and Arizona lead in autonomous vehicle legislation. Critical transition challenge: an estimated 2.4 million agricultural jobs will be displaced by robotics in the US alone by 2035. Solutions: retraining programs (robot technicians, AI supervisors, data analysts), shared economy models (robot cooperatives), and new roles in precision agriculture management." },
        { type: "paragraph", text: "Emerging Technologies to Watch: (1) Soft robotics 2.0—self-healing materials and electroadhesion for universal gripping. (2) Aerial manipulation—drones that can pick fruit, not just survey. (3) Soil-interaction robots—micro-tillers that aerate soil at plant-level scale. (4) Bio-hybrid robots—living organisms integrated with mechanical systems for sensing and actuation. (5) Quantum-enhanced AI—faster optimization for multi-robot coordination and crop management decisions." },
        { type: "note", tone: "info", text: "The agricultural robotics industry estimates that by 2030, 50% of broadacre crop operations in developed nations will involve at least one autonomous robot. Full autonomy (no human in the field) is projected for 10-15% of operations by 2035, concentrated in large-scale grain and dairy farms." },
        { type: "code", text: "FUTURE OF AGRICULTURAL ROBOTICS ROADMAP\n═══════════════════════════════════════════════════════\n\n2024-2026: INTEGRATION ERA\n───────────────────────────\n• Autonomous tractors at $300K-500K (mainstream adoption)\n• Laser weeding cost drops to $2-3/acre\n• Dairy robots achieve 95%+ health detection accuracy\n• RaaS models cover 30% of robot deployment\n\n2026-2030: SWARM ERA\n───────────────────────────\n• 100+ robot fleets per farm (swarm coordination)\n• Under-canopy robots for 80% of specialty crops\n• Drone sprayers replace 50% of manned aircraft\n• Autonomous harvest for strawberry, apple, citrus\n\n2030+: AUTONOMY ERA\n───────────────────────────\n• Dark farms: 2000-acre operations with 2-3 human overseers\n• Self-repairing robot networks (predictive maintenance)\n• Bio-hybrid sensing systems\n• Quantum-optimized multi-robot coordination\n\nCAREER TRANSITION PATHWAYS\n───────────────────────────\nDisplaced Role          │ New Role              │ Training\n────────────────────────┼───────────────────────┼─────────────\nFarm laborer            │ Robot technician       │ 6-12 months\nTractor operator        │ Fleet supervisor       │ 3-6 months\nDairy milker            │ Precision dairy analyst│ 3-6 months\nManual weeder           │ AI data annotator      │ 1-3 months\nField scout             │ Drone pilot + analyst  │ 2-4 months\n\nGLOBAL ROBOT ADOPTION PROJECTIONS\n──────────────────────────────────\nYear │ Broadacre Autonomy │ Dairy Automation │ Specialty\n─────┼────────────────────┼──────────────────┼──────────\n2024 │ 5-10%              │ 20-25%           │ 2-5%\n2027 │ 20-30%             │ 40-50%           │ 10-15%\n2030 │ 40-50%             │ 60-70%           │ 25-35%\n2035 │ 60-70%             │ 80-90%           │ 45-55%" },
        { type: "video", caption: "How robots and AI are changing farming.", url: "https://www.youtube.com/watch?v=A4WUNvwqxIs", summary: "A video on how robots and AI are changing farming. It shows examples of automation on modern farms." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Xia 2026 Fruit/Veg Harvesting Robots Review",
        url: "https://www.sciopen.com/article/10.11975/j.issn.1002-6819.202509297",
        note: "Systematic review of harvesting robot trends.",
        },
        {
        label: "Harvest CROO Robotics",
        url: "https://www.harvestcroorobotics.com/",
        note: "Commercial autonomous harvesting and packing service.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the key advantage of swarm robotics over single large tractors for soil health?", options: ["Better weather resistance", "Lower AI requirements", "Each small robot exerts <10kPa ground pressure vs 150-250kPa for tractors, reducing soil compaction by 80-90%", "Simpler mechanical design"], answerIndex: 2 },
          { question: "What does 'RaaS' stand for and how does it accelerate adoption?", options: ["Remote Access and Sync—cloud-based control", "Robot Autonomous System—self-driving package", "Robotics as a Sensor—sensor-only robots are cheaper", "Robotics as a Service—charging $15-25/acre instead of $150K-$500K purchase removes cost barriers"], answerIndex: 3 },
          { question: "How many agricultural jobs are estimated to be displaced by robotics in the US by 2035?", options: ["2.4 million", "10 million", "100,000", "500,000"], answerIndex: 0 },
          { question: "What is the 'dark farm' concept in agricultural robotics?", options: ["Farms that only operate at night", "Large-scale operations managed by 2-3 people overseeing 50+ autonomous robots through a control dashboard", "Farms using only infrared sensors", "Solar-powered robot charging stations"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
