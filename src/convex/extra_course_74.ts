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

export const extraCourse74: ExtraCourse = {
  title: "Agricultural Robotics & Automation",
  description: "Explore the latest agricultural robots -- autonomous tractors, weeding robots, harvesting arms, and drone swarms -- that are transforming labor-intensive farming into precision automated operations.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 41,
  instructor: "Dr. Ravi Patel",
  instructorTitle: "Agricultural Robotics Engineer",
  order: 74,
  modules: [
    {
      title: "The Agricultural Robotics Landscape & Market Drivers",
      objectives: [
        "Remember — list the main agricultural robot categories and their market drivers.",
        "Understand — explain why labor scarcity and precision drive adoption.",
        "Analyze — compare robot readiness across crop and task types.",
        "Evaluate — judge the market timing for a robotics investment.",
      ],
      content: [
        { type: "paragraph", text: "Agricultural labor shortages are driving rapid robot adoption across every farming sector. The global agricultural robot market reached $5.4 billion in 2024 and is projected to reach $20.6 billion by 2030, growing at 25% CAGR. In the US alone, 2.4 million farm jobs go unfilled each year, with average wages rising 15-20% annually as labor supply shrinks. Robots perform tasks 24/7 with consistent quality -- planting, weeding, spraying, harvesting, sorting, and packing -- eliminating the variability and recruitment challenges of seasonal labor." },
        { type: "paragraph", text: "Key Players and Products: (1) Blue River Technology (John Deere): See & Spray Ultimate -- camera-guided precision spraying that reduces herbicide use 60-90% by targeting individual weeds. $150,000-200,000 system. (2) Carbon Robotics: LaserWeeder -- CO2 laser-based weed elimination at 200,000 weeds/hour. No herbicide, no soil disturbance. $150,000-300,000. (3) Agrobot: SW6010 strawberry harvester with 24 robotic arms, picks alongside human workers. (4) SwarmFarm: Small autonomous weeding robots working in swarms of 10-20 units. (5) Monarch Tractor: Electric autonomous tractor with integrated spraying. $50,000-100,000. (6) Harvest CROO: Automated strawberry harvesting platform. (7) Naio Technologies: Small autonomous weeding robots for vineyards and market gardens." },
        { type: "paragraph", text: "Technology Stack: (1) Perception: computer vision (RGB cameras, multispectral, hyperspectral), LiDAR (3D environment mapping, 100m range, cm-level resolution), depth sensors (Intel RealSense, Microsoft Kinect). (2) Navigation: GPS/RTK (centimeter accuracy, $3,000-8,000 for base station + receiver), visual SLAM (Simultaneous Localization and Mapping for GPS-denied environments), inertial measurement units (IMU for orientation). (3) Processing: NVIDIA Jetson (edge AI at 15-275 TOPS), Intel Movidius (low-power vision processing). (4) Actuation: servo motors, pneumatic/hydraulic cylinders, soft robotic grippers. (5) Software: ROS (Robot Operating System), TensorFlow Lite/PyTorch Mobile for on-robot inference, OpenCV for image processing." },
        { type: "paragraph", text: "ROI Analysis by Robot Type: Labor costs represent 30-50% of farm operating expenses for specialty crops. (1) Weeding robot: replaces 2-3 seasonal workers ($15,000-25,000 each), payback 1-3 seasons. (2) Autonomous sprayer: reduces chemical use 60-90% ($5,000-15,000/year savings on 100 acres), plus reduces drift liability. (3) Harvesting robot: addresses acute labor shortage in hand-harvested crops (strawberry, tomato, apple), payback 2-5 seasons. (4) Autonomous tractor: operates 20+ hours/day, eliminates operator fatigue, GPS-guided precision reduces overlap waste 5-10%. (5) Sorting/grading robot: processes 10,000+ items/hour with 99%+ accuracy, eliminates manual grading line." },
        { type: "note", tone: "info", text: "Start with open-source tools before committing to expensive commercial robots. FarmBot ($3,000-5,000 kit) teaches robotic farming hands-on. AgOpenGPS (free) provides tractor auto-steer guidance using RTK GPS. ROS Agriculture (GitHub community) shares open-source farming robot code. These tools build internal expertise before scaling to commercial systems." },
        { type: "code", text: "AGRICULTURAL ROBOT MARKET LANDSCAPE\n\nMARKET SIZE & GROWTH\n─────────────────────\nYear │ Market Size │ Growth Rate\n─────┼─────────────┼─────────────\n2024 │ $5.4B       │ 25% CAGR\n2026 │ $8.5B       │\n2028 │ $13.3B      │\n2030 │ $20.6B      │\n\nKEY PLAYERS & PRODUCTS\n──────────────────────\nCompany          │ Product       │ Cost     │ Task\n─────────────────┼───────────────┼──────────┼─────────────\nBlue River/Deere │ See & Spray   │ $150-200K│ Precision spray\nCarbon Robotics   │ LaserWeeder   │ $150-300K│ Laser weeding\nAgrobot          │ SW6010        │ $200K+   │ Strawberry pick\nSwarmFarm        │ SwarmBot      │ $25-50K ea│ Weeding\nMonarch Tractor  │ MK-V          │ $50-100K │ Auto tractor\nHarvest CROO     │ Berry Picker  │ $250K+   │ Strawberry\nNaio             │ Oz/Dino       │ $30-80K  │ Garden weeding\n\nROI BY ROBOT TYPE (100-acre vegetable farm)\n────────────────────────────────────────────\nRobot Type      │ Cost     │ Annual Save│ Payback\n────────────────┼──────────┼────────────┼────────\nWeeding robot   │ $150K    │ $45-75K    │ 2-3 yrs\nLaser weeder    │ $200K    │ $50-90K    │ 2-3 yrs\nPrecision spray │ $150K    │ $30-60K    │ 3-5 yrs\nAuto tractor    │ $80K     │ $20-40K    │ 2-4 yrs\nSorting/grading │ $100K    │ $40-60K    │ 2-3 yrs\n\nTECHNOLOGY STACK\n─────────────────\nPerception: RGB + Multispectral + LiDAR\nNavigation: RTK-GPS + Visual SLAM + IMU\nProcessing: NVIDIA Jetson (15-275 TOPS)\nActuation: Servo + Pneumatic + Soft grippers\nSoftware: ROS + TensorFlow Lite + OpenCV" },
        { type: "video", caption: "How AI-powered robots help small farms fight labor shortages.", url: "https://www.youtube.com/watch?v=3M3s-VJ9r2g", summary: "A video on how AI-powered robots help small farms fight labor shortages. It shows robots carrying out farm tasks." },
        { type: "video", caption: "10 coolest agricultural robots — revolutionizing farming.", url: "https://www.youtube.com/watch?v=jBtZF8CB4HU", summary: "A roundup of 10 of the coolest agricultural robots. It shows robots that are changing farming." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MDPI — Systematic Review of 59 Field Robots for Agriculture",
              url: "https://www.mdpi.com/2073-4395/15/9/2185",
              note: "RTK-GNSS for accurate navigation and ultrasonic sensors for obstacle avoidance.",
            },
            {
              label: "UGA Extension — Agribots: Autonomous Ground Robots for Specialty Crops",
              url: "https://fieldreport.caes.uga.edu/publications/B1594/agribots-autonomous-ground-robots-for-specialty-crops/",
              note: "Agricultural robots providing support for in-field labor-intensive tasks.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the projected global agricultural robot market size by 2030?", options: ["$100 billion", "$20.6 billion -- growing at 25% CAGR driven by labor shortages and rising wages", "$5 billion", "$1 billion"], answerIndex: 1 },
          { question: "How much herbicide can See & Spray precision spraying reduce compared to broadcast application?", options: ["No reduction", "5-10%", "20-30%", "60-90% -- by targeting individual weeds with camera-guided precision"], answerIndex: 3 },
          { question: "What is the typical payback period for a commercial weeding robot on a 100-acre vegetable farm?", options: ["1-3 seasons -- replacing 2-3 seasonal workers at $15,000-25,000 each", "5-10 years", "Weeding robots never pay back", "1-3 months"], answerIndex: 0 },
          { question: "Why should new adopters start with open-source robotics before commercial systems?", options: ["Commercial systems are illegal", "Tools like FarmBot ($3-5K), AgOpenGPS, and ROS Agriculture build internal expertise at low cost before scaling to $150K+ commercial systems", "Open-source is always better", "Commercial systems do not exist"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Autonomous Navigation, GPS/RTK & Computer Vision",
      objectives: [
        "Understand — how GPS/RTK, odometry, and vision combine for autonomous navigation.",
        "Apply — plan a field-mapping session with RTK base station setup.",
        "Analyze — troubleshoot localization failures from sensor data.",
        "Evaluate — compare navigation accuracy needs for different tasks.",
      ],
      content: [
        { type: "paragraph", text: "GPS/RTK Navigation is the foundation of agricultural autonomy. Real-Time Kinematic GPS provides centimeter-level positioning by using a fixed base station to correct satellite signal errors in real-time. Robots navigate rows autonomously, avoiding obstacles, adjusting speed, and covering entire fields with centimeter precision -- even at night or in low visibility. RTK systems cost $3,000-8,000 for base station + receiver, with corrections broadcast via radio (2-10 km range) or cellular NTRIP service ($50-200/month)." },
        { type: "paragraph", text: "Navigation Modes for Agricultural Robots: (1) GPS-guided path following: pre-programmed row paths, centimeter accuracy. Works in open fields with clear row structure. Most common for row-crop operations. (2) Visual SLAM (Simultaneous Localization and Mapping): robot builds a map of its environment using cameras while simultaneously tracking its position within that map. Essential for GPS-denied environments (tunnels, barns, under canopy). (3) LiDAR SLAM: similar to visual SLAM but uses laser range finders for more reliable mapping in variable lighting. Range: 100m, accuracy: 1-2 cm. (4) Sensor fusion: combining GPS + IMU + wheel odometry + visual/LiDAR SLAM for robust localization. Fallback: if GPS signal is lost (under trees, near buildings), SLAM takes over seamlessly." },
        { type: "paragraph", text: "Computer Vision for Weeding: The core AI task is real-time crop-weed discrimination at the speed of travel. Architecture: (1) Camera captures frame at 30-60 FPS. (2) Object detection model (YOLO v8/v9, 30-50ms inference on Jetson) identifies bounding boxes around each plant. (3) Classification model determines crop vs weed (binary) or species identification (multi-class). (4) Segmentation model (Mask R-CNN, 50-100ms) provides pixel-level weed outlines for precise mechanical or chemical treatment. (5) Control system triggers actuator (spray nozzle, mechanical hoe, or laser) at the exact weed location. Total latency: 50-200ms from camera to action. Training data: 10,000-100,000 labeled images per crop-weed pair. Transfer learning from ImageNet reduces training data needs 80%." },
        { type: "paragraph", text: "LiDAR Mapping and 3D Perception: 3D laser scanning creates detailed maps of field topography, plant architecture, and canopy density. Applications: (1) Plant counting and stand establishment verification (detecting gaps in planted rows). (2) Growth measurement (plant height, canopy volume, leaf area index). (3) Fruit detection under canopy (LiDAR penetrates foliage where cameras cannot see). (4) Obstacle detection and avoidance (rocks, animals, equipment). (5) Terrain mapping for autonomous tractor path planning on slopes. LiDAR specifications: 16-128 scan lines, 100-300m range, 300,000 points/second, $1,000-8,000 per unit." },
        { type: "paragraph", text: "Edge Computing Architecture: On-robot processors must handle multiple AI models simultaneously (detection + classification + navigation + control) with sub-200ms latency. Hardware options: (1) NVIDIA Jetson Orin Nano ($250): 40 TOPS, suitable for single-task robots (weeding only). (2) NVIDIA Jetson AGX Orin ($1,000-2,000): 275 TOPS, handles multi-camera + LiDAR fusion for complex harvesting robots. (3) Intel NUC with Arc GPU: x86 compatibility for ROS-based systems. Power budget: 15-60W for Jetson modules, 4-8 hour battery life with 1-2 kWh battery packs. Operating temperature: -10C to 55C (fanless designs preferred for dusty farm environments)." },
        { type: "note", tone: "info", text: "The most common failure mode for agricultural computer vision is training data mismatch. A model trained on California lettuce fields may fail on Florida sandy soil. Always collect 500-1,000 images from YOUR specific field conditions (soil color, weed species, lighting) and fine-tune the base model before deployment. Data collection cost: $500-2,000 (student workers with phones + labeling tool)." },
        { type: "code", text: "AUTONOMOUS NAVIGATION TECH STACK\n\nGPS/RTK ACCURACY COMPARISON\n─────────────────────────────\nMode              │ Accuracy   │ Cost      │ Best For\n──────────────────┼────────────┼───────────┼──────────\nStandard GPS      │ 2-5 meters │ $200      │ Mapping\nDGPS              │ 30-50 cm   │ $500      │ Basic guidance\nRTK (radio)       │ 1-3 cm     │ $3-8K     │ Precision ag\nRTK (NTRIP/cell)  │ 1-3 cm     │ $200/mo   │ Mobile ops\nPPP (Satellite)   │ 5-10 cm    │ $3-5K     │ Remote areas\n\nVISION MODEL PERFORMANCE\n──────────────────────────\nModel        │ Speed   │ Accuracy │ Use Case\n─────────────┼─────────┼──────────┼─────────────\nYOLO v8 nano │ 30 FPS  │ 92% mAP  │ Real-time weed\nYOLO v8 large│ 15 FPS  │ 96% mAP  │ High accuracy\nMask R-CNN   │ 8 FPS   │ 94% mIoU  │ Pixel segmentation\nEfficientDet │ 20 FPS  │ 93% mAP  │ Balanced speed\n\nLIDAR SPECIFICATIONS\n─────────────────────\nScan lines: 16-128\nRange: 100-300m\nPoints/sec: 300,000+\nAccuracy: 1-2 cm\nCost: $1,000-8,000\nWeight: 0.5-2 kg\n\nEDGE COMPUTING OPTIONS\n────────────────────────\nDevice           │ TOPS  │ Power │ Cost\n─────────────────┼───────┼───────┼──────\nJetson Orin Nano │ 40    │ 15W   │ $250\nJetson AGX Orin  │ 275   │ 60W   │ $1-2K\nIntel NUC+Arc    │ 100+  │ 65W   │ $500\n\nBattery: 1-2 kWh = 4-8 hr runtime" },
        { type: "video", caption: "An autonomous plot sprayer with RTK GPS navigation.", url: "https://www.youtube.com/watch?v=iIs3KWgkyFY", summary: "A demonstration of an autonomous plot sprayer with RTK GPS navigation. It shows the sprayer driving and spraying without a driver." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Grand View Research — Agricultural Robots Market Report",
              url: "https://www.grandviewresearch.com/industry-analysis/agricultural-robots-market",
              note: "Market size estimated at 4.74B in 2024, projected to reach 8.06B by 2030.",
            },
            {
              label: "Gil 2023 — Why Low Adoption of Robotics in Farms? (ScienceDirect)",
              url: "https://www.sciencedirect.com/science/article/pii/S277237552200034X",
              note: "Critical aspects of field robot incorporation: design specs, economics, and adoption barriers.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How accurate is RTK GPS positioning compared to standard GPS?", options: ["RTK accuracy is 10 meters", "Standard GPS is more accurate", "RTK GPS achieves 1-3 cm accuracy vs 2-5 meters for standard GPS -- essential for autonomous row following", "They are the same"], answerIndex: 2 },
          { question: "Why is training data mismatch the most common computer vision failure mode on farms?", options: ["Farms have no weeds", "Cameras cannot see plants", "Models are always wrong", "A model trained on one region's soil, weed species, and lighting may fail in different conditions -- always collect 500-1,000 images from YOUR field"], answerIndex: 3 },
          { question: "What is Visual SLAM and when is it needed?", options: ["Simultaneous Localization and Mapping -- builds environment maps using cameras while tracking position, essential for GPS-denied environments like tunnels, barns, and under canopy", "A weed detection system", "A battery technology", "A type of GPS"], answerIndex: 0 },
          { question: "What hardware handles multi-camera and LiDAR fusion on complex harvesting robots?", options: ["Smartphone processor", "NVIDIA Jetson AGX Orin at 275 TOPS ($1,000-2,000) -- sufficient for multiple AI models running simultaneously with sub-200ms latency", "Arduino", "Desktop PC"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Weeding Robots, Precision Spraying & Laser Technology",
      objectives: [
        "Understand — the mechanisms of mechanical, spray, and laser weeding robots.",
        "Apply — match weeding technology to crop, row spacing, and weed pressure.",
        "Analyze — compare cost per hectare across weeding options.",
        "Evaluate — decide when precision weeding replaces broadcast herbicide.",
      ],
      content: [
        { type: "paragraph", text: "Weeding robots lead commercial agricultural robotics adoption because weeds are the costliest manual labor task in vegetable production, costing $1,500-4,000 per acre annually for hand weeding. Camera-guided hoes (Garford, Steketee, Essenaire) distinguish crop rows and cultivate at 3-5 km/h, cutting hand-weeding labor 70-90%. These robots work 24/7, don't complain about heat, and achieve 95%+ weed removal accuracy in row crops with uniform spacing." },
        { type: "paragraph", text: "Laser Weeding: Carbon Robotics' LaserWeeder represents a paradigm shift -- CO2 lasers at 150W vaporize individual weeds in 50-100 milliseconds, achieving 200,000+ weed kills per hour. No herbicide, no soil disturbance, works day or night (actually better at night when weed contrast against soil is highest). Cost: $150,000-300,000 system covering 100+ acres per season. Economics: at $50/acre service fee, revenue of $5,000/season. But ownership model on 200+ acres: $100/acre savings on herbicide + $500/acre labor savings = $120,000/year benefit. Payback: 1.5-2.5 seasons. Limitations: only effective on small weeds (<4 leaf stage), requires adequate contrast between weed and soil, cannot penetrate crop canopy." },
        { type: "paragraph", text: "Targeted Spraying (See & Spray): John Deere's See & Spray Ultimate uses 36 cameras per section to detect weeds in real time, triggering individual nozzle activation that targets only weed plants. Benefits: (1) Herbicide reduction: 60-90% less chemical vs broadcast spraying. (2) Resistance management: can vary herbicide chemistry plant-to-plant, preventing resistance buildup. (3) Crop safety: zero crop damage from herbicide drift. (4) Environmental: dramatically reduced soil and water contamination. Cost: $150,000-200,000 for retrofit system on existing sprayer. Economics: saves $10-25/acre in herbicide costs plus environmental compliance benefits. Integration with existing tractors keeps capital costs manageable." },
        { type: "paragraph", text: "Mechanical Weeding Options: (1) Camera-guided hoe: cultivator blades precisely placed between crop rows by AI vision. 70-90% weed reduction. $50,000-100,000. (2) Finger weeder: rubber fingers rotating between crop rows, uprooting small weeds. Simple, mechanical, low maintenance. $10,000-25,000. (3) Flame weeder: propane burners kill small weed seedlings. No soil disturbance, works in all weather. $5,000-15,000. (4) Brush weeder: rotating brushes uproot weeds between rows. $15,000-30,000. Each has ideal crop/soil combinations -- the most effective approach is often combining 2-3 methods in sequence (pre-emergence flame + post-emergence mechanical + targeted spot spray for escapes)." },
        { type: "paragraph", text: "Seeding and Transplanting Robots: Precision seeding automation achieves single-seed placement accuracy at field speed. (1) Vacuum belt seeders: singulate seeds from trays, place at exact spacing. 10-20x faster than hand seeding. (2) FarmBot: open-source gantry for garden-scale seed-by-seed placement with per-plant watering recipes. $3,000-5,000 kit. (3) Robotic transplanters: feed seedlings from trays at rates matching 10-15 human workers (5,000-10,000 transplants/hour). Products: Blackmore, Speedling automated systems. Cost: $50,000-200,000. ROI: 1-2 seasons replacing transplanting labor at $15-20/hour for 8-12 workers." },
        { type: "note", tone: "warn", text: "Laser weeding has a critical limitation: it only kills weeds smaller than the 4-leaf stage. If weeds grow larger before the robot passes, they survive. This requires precise scheduling -- the robot must pass every 7-10 days during the critical weed-free period. Missing a single pass allows weeds to outgrow the laser's capability, requiring herbicide fallback. Plan scheduling as carefully as herbicide application timing." },
        { type: "code", text: "WEEDING ROBOT TECHNOLOGY COMPARISON\n\nTechnology        │ Speed    │ Weed Size │ Cost      │ Herbicide\n──────────────────┼──────────┼───────────┼───────────┼───────────\nCamera hoe        │ 3-5 km/h │ Any       │ $50-100K  │ None\nLaser weeder      │ 8 km/h   │ <4 leaf   │ $150-300K │ None\nSee & Spray       │ 10 km/h  │ Any       │ $150-200K │ 60-90% less\nFinger weeder     │ 5 km/h   │ <2 inch   │ $10-25K   │ None\nFlame weeder      │ 3 km/h   │ Seedling  │ $5-15K    │ None\nBrush weeder      │ 4 km/h   │ Small     │ $15-30K   │ None\n\nLASER WEEDER ECONOMICS (Carbon Robotics)\n──────────────────────────────────────────\nSystem cost:        $150,000-300,000\nCapacity:           100+ acres/season\nWeed kills/hour:    200,000+\nHerbicide savings:  $10-25/acre\nLabor savings:      $500/acre\nTotal benefit/acre: $510-525\n\nOwnership (200 acres):\n  Benefit: $100,000-105,000/year\n  Payback: 1.5-2.5 seasons\n\nService model:\n  Fee: $50-100/acre\n  Profit: $25-50/acre\n\nMULTI-METHOD WEEDING STRATEGY\n───────────────────────────────\nStage          │ Method        │ Timing\n───────────────┼───────────────┼──────────\nPre-emergence │ Flame weeder  │ Before crop emergence\nPost-emerge #1│ Mechanical hoe│ 2-3 weeks after emergence\nPost-emerge #2│ Camera hoe    │ 4-5 weeks after emergence\nEscape control│ Targeted spray│ As needed\n\nCombining 2-3 methods achieves 95-99% weed control" },
        { type: "video", caption: "Ecobotix — a precision spraying and weeding robot.", url: "https://www.youtube.com/watch?v=YmsKJm6KCRE", summary: "A FIRA 2019 video on Ecobotix, a precision spraying and weeding robot. It shows the robot working in a field." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Agritecture — Robotics in Agriculture: Types, Uses & Examples",
              url: "https://www.agritecture.com/blog/exploring-the-future-of-agriculture-a-deep-dive-into-robots",
              note: "Robots autonomously gather crop info and complete tasks in farming.",
            },
            {
              label: "Springer — Soft Autonomous Mobile Manipulators in Agriculture",
              url: "https://www.emerald.com/ir/article/53/2/376/1301790/Soft-autonomous-mobile-manipulators-in",
              note: "Review of soft robots for harvesting and crop monitoring tasks.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the critical limitation of laser weeding technology?", options: ["It only works at night", "It requires sunlight", "It only kills weeds smaller than the 4-leaf stage -- requiring the robot to pass every 7-10 days or larger weeds survive", "It damages crops"], answerIndex: 2 },
          { question: "How does See & Spray achieve 60-90% herbicide reduction compared to broadcast application?", options: ["Sprays at night", "Uses organic herbicides", "Uses less water", "36 cameras per section detect individual weeds in real time, triggering individual nozzles to target only weed plants while leaving crops untouched"], answerIndex: 3 },
          { question: "What is the most effective weeding strategy for vegetable farms?", options: ["Combining 2-3 methods in sequence (flame + mechanical + targeted spray) achieving 95-99% weed control", "Only hand weeding", "No weeding needed", "Only chemical herbicides"], answerIndex: 0 },
          { question: "What is the payback period for robotic transplanting systems?", options: ["5-10 years", "1-2 seasons -- replacing 10-15 human transplanters at $15-20/hour for 8-12 hours/day", "Robots never pay back", "1 week"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Harvesting Robots, Soft Grippers & Post-Harvest Automation",
      objectives: [
        "Understand — how soft grippers and vision enable delicate crop harvesting.",
        "Apply — size a harvesting robot deployment to crop and season.",
        "Analyze — estimate harvest loss and throughput tradeoffs.",
        "Evaluate — build the ROI case for robotic harvest of a perishable crop.",
      ],
      content: [
        { type: "paragraph", text: "Harvesting is the hardest agricultural task to automate because it requires simultaneous perception (identifying ripe fruit in cluttered foliage), planning (navigating arm through branches without damage), gentle manipulation (grasping without bruising), and adaptive decision-making (harvesting only fruit at the right ripeness). Unlike weeding (binary crop/weed decision), harvesting involves continuous variation in fruit size, shape, position, and ripeness -- making it the 'holy grail' of agricultural robotics." },
        { type: "paragraph", text: "Soft Robotics and Gripper Technology: The key enabling technology for fruit harvesting is compliant grippers that conform to fruit shape without applying pressure points that cause bruising. Types: (1) Pneumatic soft grippers: silicone or rubber fingers inflated with air, conforming to any fruit shape. Maximum grip force: 5-15N (adjustable). Bruise-free for all fruits. Cost: $500-2,000 per gripper. (2) Vacuum grippers: suction cup picks fruit from above. Fast, simple, works for smooth-surfaced fruits (tomatoes, peppers, apples). Cannot pick clusters or irregular shapes. (3) Underwater/floating harvest: agitating water to detach strawberries, then collecting floating fruit. Novel approach avoiding grippers entirely. (4) Berry-Picker belts: fabric belts positioned under branches, trees shaken, fruit falls onto belts. Non-selective but efficient for blueberries, cherries." },
        { type: "paragraph", text: "Harvesting Robot State of the Art: (1) Agrobot SW6010: 24 dual-arm strawberry picker, harvests alongside human workers, 1.2 seconds per berry, 85%+ success rate. Uses multispectral cameras for ripeness detection. Cost: $200,000+. (2) Abundant Robotics (now Apple): vacuum-based apple harvester, 1 apple per second, 80%+ success rate. Discontinued but technology licensed to others. (3) Harvest CROO: strawberry platform with 24 picking heads, harvests an acre in 8 hours (vs 30+ human hours). (4) Dogtooth Technologies: soft gripper for tomato and pepper harvesting in greenhouses. (5) Root AI / AppHarvest: tomato harvesting robot for high-wire greenhouse production, reaching 90%+ success rates in structured environments." },
        { type: "paragraph", text: "Post-Harvest Automation: Sorting, grading, and packing are the most mature agricultural robotics applications. (1) Optical sorting machines: multispectral cameras grade produce by size, color, shape, ripeness, and defect detection at 10,000-40,000 items/hour with 99%+ accuracy. Companies: TOMRA, Key Technology, MafRoda. Cost: $100,000-1,000,000 depending on throughput. (2) Packing robots: delta robots (spider-like arms with 3 degrees of freedom) pick and place produce into punnets, trays, or bags at 120-150 picks/minute. (3) Vision-guided palletizing: robots stack boxes on pallets with optimal weight distribution and stability. (4) Quality inspection: hyperspectral imaging detects internal defects (hollow heart in lettuce, bruising in apples, browning in potatoes) invisible to the human eye." },
        { type: "paragraph", text: "Design Philosophy: Co-designing Crop Architecture with Robotics: The most successful harvesting robots work in structured environments (greenhouses, high-wire trellises) rather than trying to navigate traditional open-field crop layouts. Examples: (1) Greenhouse peppers trained on single-stem high-wire trellises create a single-layer canopy that machine vision can easily parse. (2) Tabletop raspberry systems position fruit at a consistent height for robot access. (3) Vertical growing towers for leafy greens present uniform, accessible plants. (4) Orchard training systems (tall spindle apple, V-trellis grape) create simplified canopies. This co-design approach produces 30-50% better robot performance than trying to automate in unstructured traditional field layouts." },
        { type: "paragraph", text: "Economics of Harvesting Robots: The primary economic driver is labor scarcity -- not labor cost. In sectors like strawberry, apple, and tomato harvesting, farms cannot find enough workers regardless of wages. Harvesting robot economics: (1) Strawberry: $200,000 robot replaces 8-12 seasonal workers ($15-18/hour, 10-12 hours/day, 3-4 months). Annual labor cost replaced: $120,000-200,000. Payback: 1-2 seasons. (2) Apple: $300,000 platform replaces 15-20 pickers. Payback: 2-3 seasons. (3) Tomato (greenhouse): $250,000 robot replaces 10-15 workers. Payback: 2-3 seasons. The catch: harvesting robots currently achieve 80-90% of human speed, so they supplement rather than fully replace human pickers in most operations." },
        { type: "note", tone: "info", text: "If you are considering a harvesting robot, start with the most structured environment possible. Greenhouse or high-wire production is 30-50% easier for robots than open-field. The robot industry is converging on 'field preparation' -- modifying crop architecture to suit machines -- as the path to commercial viability. Co-design your trellis and training system with your robot vendor before purchasing." },
        { type: "code", text: "HARVESTING ROBOT TECHNOLOGY\n\nGRIPPER TYPES\n──────────────\nType          │ Force    │ Best For        │ Cost\n──────────────┼──────────┼─────────────────┼─────────\nPneumatic soft│ 5-15N    │ All fruits      │ $500-2K\nVacuum        │ 5-10N    │ Smooth fruit    │ $200-500\nUnderwater     │ None     │ Strawberries    │ System\nBerry belt     │ None     │ Blueberry/cherry│ $10-30K\n\nHARVESTING ROBOT PERFORMANCE\n─────────────────────────────\nRobot            │ Crop       │ Speed    │ Success\n─────────────────┼────────────┼──────────┼─────────\nAgrobot SW6010   │ Strawberry │ 1.2s/berry│ 85%+\nHarvest CROO     │ Strawberry │ 1 acre/8hr│ 80%+\nDogtooth         │ Tomato     │ 1 fruit/3s│ 85%+\nAppHarvest       │ Tomato     │ 1 fruit/2s│ 90%+\nShake-and-catch  │ Almond     │ 100%/pass│ N/A\n\nPOST-HARVEST AUTOMATION\n────────────────────────\nMachine          │ Speed      │ Accuracy │ Cost\n─────────────────┼────────────┼──────────┼─────────\nOptical sorter   │ 10-40K/hr  │ 99%+     │ $100K-1M\nDelta packer     │ 120-150/min│ 98%+     │ $50-200K\nPalletizing robot│ 10-15/min  │ 99%+     │ $30-80K\nHyperspectral QC │ 5-10K/hr   │ 95%+     │ $50-300K\n\nECONOMICS (replacing hand harvest)\n───────────────────────────────────\nCrop       │ Robot Cost │ Labor Saved/yr │ Payback\n───────────┼────────────┼────────────────┼─────────\nStrawberry │ $200K      │ $120-200K      │ 1-2 yrs\nApple      │ $300K      │ $150-200K      │ 2-3 yrs\nTomato     │ $250K      │ $100-180K      │ 2-3 yrs\nLettuce    │ $150K      │ $80-120K       │ 1.5-2 yrs\n\nNote: robots achieve 80-90% of human speed,\nso they supplement rather than fully replace." },
        { type: "video", caption: "An autonomous fruit and vegetable harvester with a low-cost gripper.", url: "https://www.youtube.com/watch?v=TLmMTR3Nbsw", summary: "A video on an autonomous fruit and vegetable harvester with a low-cost gripper. It shows the robot finding and picking produce." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "ScienceDirect — Review of Robotic Approaches for Weed Management",
              url: "https://www.sciencedirect.com/science/article/pii/S2666154325008877",
              note: "Laser weeding robots reducing herbicide dependency with precise weed eradication.",
            },
            {
              label: "MDPI — UAV Swarm Control Methods for Agriculture",
              url: "https://www.mdpi.com/2073-4395/13/10/2499",
              note: "Comparative analysis of swarm control for crop monitoring and precision spraying.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is harvesting the hardest agricultural task to automate?", options: ["Fruit is too heavy for robots", "It is too slow", "It requires simultaneous perception, planning, gentle manipulation, and adaptive decision-making with continuous variation in fruit size, shape, position, and ripeness", "Robots cannot see fruit"], answerIndex: 2 },
          { question: "Why do greenhouse or high-wire environments produce 30-50% better robot performance than open-field?", options: ["Robots prefer indoor spaces", "There are no weeds in greenhouses", "Greenhouses are warmer", "Structured crop architecture (single-stem trellises, consistent height) simplifies machine vision and arm navigation versus unstructured open-field layouts"], answerIndex: 3 },
          { question: "What is the typical speed of current harvesting robots compared to human pickers?", options: ["Robots achieve 80-90% of human speed, supplementing rather than fully replacing human pickers in most operations", "Robots are 10x faster", "Robots cannot match human speed at all", "Robots are 2x faster"], answerIndex: 0 },
          { question: "What makes pneumatic soft grippers suitable for fruit harvesting?", options: ["They are rigid", "Silicone fingers inflate with air to conform to any fruit shape at 5-15N force, distributing grip without pressure points that cause bruising", "They use magnets", "They require GPS to operate"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Drone Swarms, Fleet Management & Autonomous Operations",
      objectives: [
        "Understand — how drone swarms coordinate for coverage and redundancy.",
        "Apply — design a fleet mission plan with battery and weather constraints.",
        "Analyze — manage comms, deconfliction, and failure recovery.",
        "Create — a fleet operations schedule for a season of field work.",
      ],
      content: [
        { type: "paragraph", text: "Drone swarms and multi-robot fleet management represent the frontier of agricultural automation. Instead of a single expensive robot, swarms of 10-50 smaller, cheaper robots cooperatively cover large areas. SwarmFarm (Australia) deploys 10-20 autonomous weeding robots that communicate via mesh networking, divide the field into assigned zones, and coordinate coverage without a central controller -- each robot is autonomous but aware of its neighbors." },
        { type: "paragraph", text: "Swarm Robotics Principles: (1) Decentralized control: no single point of failure. If one robot stops, others redistribute coverage. (2) Scalability: add robots proportionally to field size and time constraints. 10 robots cover 100 acres in the time 1 robot covers 10. (3) Heterogeneous swarms: mix robot types (weeding + monitoring + sampling) for multi-task coverage in a single pass. (4) Communication: mesh networking (LoRa, WiFi mesh) for robot-to-robot coordination, cellular for cloud connectivity. (5) Coverage path planning: algorithms (Boustrophedon, spiral, random) ensure complete field coverage with minimal overlap. Tools: Fields2Cover (open-source) generates optimal paths." },
        { type: "paragraph", text: "Autonomous Tractor Fleets: Large-scale operations (1,000+ acres) are deploying fleets of 3-5 autonomous tractors that operate 20+ hours/day, limited only by fuel and maintenance windows. GPS/RTK-guided with auto-steer (AgOpenGPS, John Deere StarFire). Fleet management software assigns tasks (plowing, planting, spraying, harvesting) based on field conditions, weather windows, and equipment availability. Human oversight shifts from driving to monitoring -- a single operator manages 3-5 machines from a control room, intervening only for edge cases." },
        { type: "paragraph", text: "Farm Management Integration: Robots generate enormous data volumes (10-100 GB/day per robot from cameras, LiDAR, and sensor logs). This data feeds into farm management platforms for: (1) Weed pressure mapping (where are the worst weed patches? why?). (2) Crop health visualization (NDVI from drone flights overlaid with robot observation data). (3) Yield prediction (plant counts, growth measurements from robot passes). (4) Input optimization (variable-rate herbicide, fertilizer, and irrigation prescriptions from robot-observed field conditions). (5) Compliance documentation (timestamped, GPS-tagged records of every spray application, cultivation pass, and harvest event for organic certification and food safety audits)." },
        { type: "paragraph", text: "Data-Driven Continuous Improvement: The most valuable output of agricultural robots is not labor replacement -- it is the data they generate. Every pass through the field produces millions of data points: weed locations, crop health observations, soil conditions, moisture levels, and pest pressure. Over multiple seasons, this data reveals: temporal weed patterns (when and where weeds emerge each year), spatial soil variability (which zones consistently underperform), and management effectiveness (which practices reduce weed pressure most). This data flywheel makes the robot more valuable every season -- and justifies the investment even when labor savings alone do not." },
        { type: "paragraph", text: "Open-Source Fleet Management: (1) AgOpenGPS: free auto-steer and guidance system using RTK GPS. Community of 10,000+ farmers. (2) FarmBot: open-source precision farming robot for garden-scale operations. (3) ROS Agriculture: community building farming robots on Robot Operating System with shared code libraries. (4) OpenCanopy: open-source orchard/vineyard monitoring using drones and ground robots. (5) PlantCV: open-source computer vision for plant phenotyping. These tools provide 70-80% of commercial functionality at 10-20% of the cost, enabling small and mid-size farms to build automation expertise." },
        { type: "note", tone: "info", text: "The biggest mistake in farm robotics adoption is trying to automate everything at once. Start with ONE task on ONE field: auto-steer for planting (easiest entry point), then camera-guided weeding on your most labor-intensive crop, then expand. Each phase teaches lessons about data infrastructure, operator training, and field preparation that make the next phase smoother." },
        { type: "code", text: "DRONE SWARM & FLEET MANAGEMENT\n\nSWARM ROBOTICS PRINCIPLES\n───────────────────────────\nPrinciple          │ Description\n───────────────────┼────────────────────────────\nDecentralized      │ No single point of failure\nScalable           │ Add robots linearly\nHeterogeneous      │ Mix task types per field\nMesh communication │ Robot-to-robot coordination\nCoverage planning  │ Boustrophedon/spiral paths\n\nFLEET SIZING GUIDE\n───────────────────\nFarm Size  │ Robots Needed │ Coverage Time\n───────────┼───────────────┼──────────────\n10 acres   │ 2-3           │ 1 day\n50 acres   │ 5-8           │ 1-2 days\n100 acres  │ 10-15         │ 1-2 days\n500 acres  │ 20-30         │ 2-3 days\n1,000+ acres│ 30-50        │ 3-5 days\n\nDATA VOLUME PER ROBOT\n───────────────────────\nSensor          │ Data/Day   │ Use\n────────────────┼────────────┼─────────────────\nRGB cameras     │ 50-100 GB  │ Weed/pest mapping\nLiDAR           │ 10-20 GB   │ Plant measurement\nGPS/IMU         │ 100 MB     │ Navigation logs\nSoil sensors    │ 1 MB       │ Moisture/nutrients\n────────────────┼────────────┼─────────────────\nTotal           │ 60-120 GB  │ After compression:\n                │            │ 1-5 GB summaries\n\nDATA FLYWHEEL VALUE\n─────────────────────\nSeason 1: Data collection + basic automation\nSeason 2: Pattern recognition (weed timing, zones)\nSeason 3: Predictive management (prescriptions)\nSeason 4+: Continuous optimization + ROI growth\n\nOPEN-SOURCE TOOLS\n──────────────────\nTool              │ Function        │ Cost\n──────────────────┼─────────────────┼──────\nAgOpenGPS         │ Auto-steer       │ Free\nFarmBot           │ Garden robot    │ $3-5K kit\nROS Agriculture   │ Robot framework  │ Free\nFields2Cover      │ Path planning   │ Free\nPlantCV           │ Plant vision    │ Free" },
        { type: "video", caption: "Monitoring crop health with drones — a farm case from Maryland Farm & Harvest.", url: "https://www.youtube.com/watch?v=wUBxcXSM6wc", summary: "Maryland Farm & Harvest shows how drones monitor crop health. It follows a farm using drones to check crops." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "ScienceDirect — AI-based Autonomous UAV Swarm for Weed Detection",
              url: "https://www.sciencedirect.com/science/article/pii/S2542660524003597",
              note: "Autonomous fleet management with multiple UAV swarms operating concurrently.",
            },
            {
              label: "Missouri DAREC — UAV Swarm Management for Smart Agriculture",
              url: "https://darec.missouri.edu/project-2/",
              note: "Intelligent scheduling and task management for massive drone swarms in agriculture.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the primary advantage of swarm robotics over single large robots?", options: ["Single robots are obsolete", "Swarms are cheaper per unit", "Decentralized control means no single point of failure, scalability is linear (10 robots cover 100 acres in the time 1 covers 10), and redundancy ensures continuous operation", "Swarms look more impressive"], answerIndex: 2 },
          { question: "Why is the data generated by farm robots often more valuable than the labor replacement?", options: ["Data replaces all farm inputs", "Robots generate free data", "Data is heavier", "Millions of data points per pass reveal temporal weed patterns, spatial soil variability, and management effectiveness -- creating a data flywheel that makes the robot more valuable every season"], answerIndex: 3 },
          { question: "What is the recommended first step for farm robotics adoption?", options: ["Start with ONE task on ONE field: auto-steer for planting, then expand to camera weeding, building expertise at each phase", "Build robots from scratch", "Wait until robots are free", "Buy 50 robots immediately"], answerIndex: 0 },
          { question: "How does a single operator manage an autonomous tractor fleet?", options: ["By driving each tractor manually", "From a control room monitoring 3-5 GPS/RTK-guided tractors operating 20+ hours/day, intervening only for edge cases", "By walking alongside each tractor", "Fleets cannot be managed by one person"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Deployment Economics, Robot-as-a-Service & Farm Integration",
      objectives: [
        "Understand — the Robot-as-a-Service (RaaS) model and total cost of ownership.",
        "Apply — compare buy vs lease vs RaaS for a farm operation.",
        "Analyze — model labor savings and uptime against service fees.",
        "Create — a phased farm-integration roadmap for robotics.",
      ],
      content: [
        { type: "paragraph", text: "Robotics pencils out where labor dominates costs: specialty crops spend $1,500-4,000 per acre on hand labor annually. A $150K laser weeder covering 100+ acres per season replaces roughly 300+ weeding hours per season -- payback in 2-3 seasons for most vegetable operations. But the economics vary dramatically by crop, farm size, and labor market. Row crops (corn, soy) with low per-acre labor requirements may never justify individual robot ownership -- Robot-as-a-Service (RaaS) fills this gap." },
        { type: "paragraph", text: "Robot-as-a-Service (RaaS) Model: Providers own and maintain the robots, charging per-acre fees for service delivery. Benefits: (1) No capital outlay -- convert CapEx to OpEx. (2) No maintenance, repair, or software update burden. (3) Professional operators ensure optimal performance. (4) Access to latest technology without upgrade cycles. Pricing: weeding $50-150/acre, spraying $15-30/acre, mapping/monitoring $5-15/acre. For a 200-acre vegetable farm: RaaS cost $10,000-30,000/year vs labor cost $300,000-800,000/year. Net savings: $270,000-770,000/year. This model is especially compelling for farms under 500 acres where robot ownership ROI is marginal." },
        { type: "paragraph", text: "Cooperative Equipment Sharing: Historical model of sharing expensive equipment (threshing rings in the 1800s, custom harvesters today) applies to robots. A cooperative of 10-20 farms within a 30-mile radius can share a single weeding robot or autonomous sprayer, splitting the cost and scheduling usage by crop stage. Software platforms (EquipmentShare, Farmacias Agricolas) enable booking and coordination. Cost per farm: $5,000-15,000/year (vs $150,000-300,000 ownership). This model works especially well for specialized equipment used only 2-4 weeks per season." },
        { type: "paragraph", text: "Integration Reality Check: Robots fail on farms that lack data discipline. Prerequisites: (1) GPS base station or NTRIP subscription for RTK corrections. (2) Consistent row spacing (within 5 cm tolerance for camera-guided systems). (3) Clean headlands (turning areas free of debris and obstacles). (4) Digital field maps with boundary coordinates. (5) Consistent planting dates (robots need predictable crop stages). (6) Staff training on robot operation, troubleshooting, and data management. (7) Maintenance infrastructure (charging stations, cleaning equipment, spare parts inventory). Budget $5,000-15,000 for farm preparation before first robot deployment." },
        { type: "paragraph", text: "Decision Framework: Should You Buy, RaaS, or Cooperate? (1) Buy outright: if you farm 200+ acres of labor-intensive specialty crops, need the robot >200 days/year, and have internal maintenance capability. ROI: 1-3 years. (2) RaaS: if you farm 50-500 acres, want to avoid capital outlay, prefer professional operation, or need only seasonal robot access. ROI: immediate (cost savings from day 1). (3) Cooperative sharing: if you farm 20-100 acres, have 5-20 neighboring farms, and need specialized equipment <60 days/year. ROI: 50-80% cost reduction vs ownership. (4) Wait: if you farm <20 acres of low-labor crops, current technology may not justify investment. Revisit annually as costs decrease 15-20% per year." },
        { type: "paragraph", text: "Total Cost of Ownership (5-Year): Example: 200-acre organic vegetable farm purchasing a weeding robot. Year 0: robot purchase ($150,000), farm preparation ($10,000), training ($3,000). Total: $163,000. Year 1-5 annual: maintenance ($5,000-8,000), software ($2,000-5,000), insurance ($1,000-2,000), electricity/fuel ($1,000-2,000). Total annual: $9,000-17,000. 5-year total cost: $208,000-248,000. 5-year benefit: $375,000-750,000 (herbicide savings $20-25/acre + labor savings $500/acre over 200 acres). 5-year net: $167,000-502,000. ROI: 80-200%. This example excludes appreciation of data value and capability improvements over the 5-year period." },
        { type: "note", tone: "info", text: "Robotics costs decrease 15-20% annually as technology matures and scale increases. If current economics do not justify investment, revisit annually. A system costing $150,000 today may cost $80,000 in 3 years with improved capabilities. Meanwhile, labor costs rise 5-10% annually, making the economics increasingly favorable over time." },
        { type: "code", text: "DEPLOYMENT DECISION FRAMEWORK\n\nBUY vs RaaS vs COOPERATIVE\n─────────────────────────────\nFactor          │ Buy       │ RaaS      │ Cooperative\n────────────────┼───────────┼───────────┼────────────\nFarm size       │ 200+ acres│ 50-500    │ 20-100\nAnnual use      │ 200+ days │ Seasonal  │ <60 days\nCapital needed  │ $100-300K │ $0        │ $5-15K/yr\nMaintenance     │ In-house  │ Provider  │ Shared\nExpertise needed│ High      │ Low       │ Medium\nROI timeline    │ 1-3 yrs   │ Immediate │ 1-2 yrs\n\n5-YEAR TCO EXAMPLE (200-acre organic vegetables)\n──────────────────────────────────────────────────\nCost Category          │ Year 0 │ Annual  │ 5-Year\n───────────────────────┼────────┼─────────┼────────\nRobot purchase         │ $150K  │ --      │ $150K\nFarm preparation       │ $10K   │ --      │ $10K\nTraining               │ $3K    │ --      │ $3K\nMaintenance            │ --     │ $5-8K   │ $25-40K\nSoftware               │ --     │ $2-5K   │ $10-25K\nInsurance              │ --     │ $1-2K   │ $5-10K\nEnergy                 │ --     │ $1-2K   │ $5-10K\n───────────────────────┼────────┼─────────┼────────\nTotal cost             │ $163K  │ $9-17K  │ $208-248K\n\n5-YEAR BENEFITS\n────────────────\nHerbicide savings      │ $20-25/acre x 200 = $20-25K/yr\nLabor savings          │ $500/acre x 200 = $100K/yr\n───────────────────────┼──────────────────┼─────────\nTotal annual benefit   │ $120-125K/yr     │\n5-year total benefit   │                   │ $600-625K\n\n5-YEAR NET: $352-417K  |  ROI: 170-200%\n\nCOST TREND\n───────────\nYear │ Robot Cost │ Labor Cost\n─────┼────────────┼───────────\n2024 │ $150K      │ $20K/yr\n2026 │ $100K (-33%)│ $24K (+20%)\n2028 │ $70K (-53%) │ $29K (+45%)\n2030 │ $50K (-67%) │ $35K (+75%)" },
        { type: "video", caption: "Farming-as-a-service — using AI and robotics as a service.", url: "https://www.youtube.com/watch?v=ZKuLmimwEzc", summary: "A video on farming-as-a-service with AI and robotics. It shows how small farms can use robots as a service." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "ScienceDirect — Low Adoption of Robotics: Design and Economics",
              url: "https://www.sciencedirect.com/science/article/pii/S277237552200034X",
              note: "Three critical aspects: design specs, economic analysis, and adoption barriers.",
            },
            {
              label: "Strategic Market Research — Agricultural Robotics and Farm Economics",
              url: "https://www.strategicmarketresearch.com/blogs/agricultural-robotics-farm-economics",
              note: "Capital-intensive investments with ROI driven by labor cost savings and productivity.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When should a farm choose Robot-as-a-Service over ownership?", options: ["Only for organic farms", "Always", "When farming 50-500 acres, wanting to avoid capital outlay, preferring professional operation, or needing seasonal robot access -- RaaS provides immediate cost savings with no CapEx", "Never -- ownership is always better"], answerIndex: 2 },
          { question: "What is the 5-year ROI for a $150K weeding robot on a 200-acre organic vegetable farm?", options: ["0% -- robots never pay back", "500%", "50%", "170-200% -- generating $352,417K net benefit through $20-25/acre herbicide savings and $500/acre labor savings"], answerIndex: 3 },
          { question: "Why do robots require farm preparation before deployment?", options: ["Prerequisites include consistent row spacing (within 5cm), clean headlands, GPS base stations, digital field maps, and staff training -- without these, robots fail", "Robots prepare farms themselves", "Farm preparation is optional", "Robots work on any terrain"], answerIndex: 0 },
          { question: "How are robotics costs trending relative to farm labor costs?", options: ["Both decreasing", "Robotics costs decrease 15-20% annually while labor costs rise 5-10% annually, making the economics increasingly favorable over time", "Robotics costs are increasing", "Labor costs are decreasing"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
