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
  description: "Explore the latest agricultural robots — autonomous tractors, weeding robots, harvesting arms, and drone swarms — that are transforming labor-intensive farming into precision automated operations.",
  category: "AgriTech",
  priceCents: 0,
  durationMinutes: 1800,
  instructor: "Dr. Ravi Patel",
  instructorTitle: "Agricultural Robotics Engineer",
  order: 74,
  modules: [
    {
      title: "The Agricultural Robotics Landscape",
      content: [
        { type: "paragraph", text: "Agricultural labor shortages are driving rapid adoption of robots. The global ag robot market is projected to reach $20.3 billion by 2025. Robots perform tasks 24/7 with consistent quality — planting, weeding, spraying, harvesting, and sorting." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Key Players: Blue River Technology (John Deere) — See & Spray weed detection. Agrobot — strawberry harvesting. SwarmFarm — autonomous weeding. Monarch Tractor — electric autonomous tractors. Carbon Robotics — laser weeding." },
        { type: "paragraph", text: "Technology Stack: Computer vision (cameras + AI), GPS/RTK navigation (cm-level accuracy), LiDAR (3D environment mapping), robotic actuators (arms, grippers), and edge computing (on-robot processing for real-time decisions)." },
        { type: "paragraph", text: "ROI Analysis: Labor costs are 30-50% of farm operating expenses. A weeding robot replaces 2-3 seasonal workers. An autonomous sprayer reduces chemical use 60-90% through precision application. Payback periods range from 1-3 years depending on farm size." },
        { type: "note", tone: "info", text: "Open-Source Robotics: FarmBot (farm.bot) is an open-source precision farming robot for small-scale gardens. ROS Agriculture (GitHub) is an open-source community using Robot Operating System for farming robots. Fields2Cover provides autonomous coverage path planning." },
        { type: "video", caption: "Watch: Farm Robots in Action — How autonomous machines are transforming agriculture.", url: "https://www.youtube.com/watch?v=t_vRkzAjt5Q" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of farm operating expenses do labor costs typically represent?", options: ["5-10%", "30-50%", "70-80%", "90%+"], answerIndex: 1 },
          { question: "How much chemical use can precision spraying reduce?", options: ["5-10%", "20-30%", "60-90%", "No reduction"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Autonomous Navigation & Computer Vision",
      content: [
        { type: "paragraph", text: "GPS/RTK Navigation: Real-Time Kinematic GPS provides centimeter-level positioning accuracy. Robots navigate rows autonomously, avoiding obstacles, adjusting speed, and covering the entire field with centimeter precision — even at night." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Computer Vision for Weeding: AI models trained on millions of images distinguish crops from weeds in real-time. Selective application targets only weeds — reducing herbicide use 90% or eliminating it entirely with mechanical or laser weeding." },
        { type: "paragraph", text: "LiDAR Mapping: 3D laser scanning creates detailed maps of field topography, plant structure, and canopy density. Robots use this data for path planning, plant counting, growth measurement, and obstacle avoidance in complex environments." },
        { type: "paragraph", text: "Edge Computing: On-robot processors (NVIDIA Jetson, Intel Movidius) run AI models locally for real-time decision-making. No internet connection needed. A weeding robot makes 20+ decisions per second as it moves through the field." },
        { type: "code", prompt: true, text: "Autonomous Robot Tech Stack\n───────────────────────────\nNavigation: GPS/RTK (centimeter accuracy)\nSensors: LiDAR + stereo cameras + IMU\nProcessing: NVIDIA Jetson (on-robot AI)\nFramework: ROS (Robot Operating System)\nAI Models: YOLO (object detection), Mask R-CNN (segmentation)\nActuators: Servo motors, pneumatic grippers\nPower: Lithium batteries (4-8 hour runtime)\nCommunication: LoRa (field) + WiFi (barn) + 4G (remote)" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How accurate is GPS/RTK positioning?", options: ["Meter-level", "Centimeter-level", "Kilometer-level", "10-meter accuracy"], answerIndex: 1 },
          { question: "How many decisions per second does a weeding robot make?", options: ["1-2", "5-10", "20+", "1000+"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Harvesting Robots & Future Directions",
      content: [
        { type: "paragraph", text: "Harvesting is the hardest task to automate — it requires gentle handling, visual ripeness assessment, and adaptability to unstructured environments. Breakthroughs in soft robotics (compliant grippers) and AI vision are making fruit-picking robots viable." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Harvesting Approaches: Shake-and-catch (tree fruits — almonds, walnuts), pick-and-place arms (strawberries, tomatoes, peppers), and cut-and-collect (lettuce, herbs). Each crop requires specialized end-effectors (grippers) tuned to fruit delicacy." },
        { type: "paragraph", text: "Sorting & Grading: Post-harvest robots use computer vision to sort produce by size, color, ripeness, and defect detection. Optical sorting machines process thousands of items per minute with 99%+ accuracy — replacing manual grading lines." },
        { type: "paragraph", text: "Future Directions: Swarm robotics (many small robots cooperating), autonomous supply chains (farm-to-truck-to-store), digital twin farming (virtual simulation of entire operations), and humanoid farm workers (general-purpose robots for diverse tasks)." },
        { type: "note", tone: "info", text: "Get Started: Build a FarmBot kit ($3,000-5,000) to learn robotic farming hands-on. Use AgOpenGPS (open-source) for tractor auto-steer guidance. Join the ROS Agriculture community for support and shared code." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is harvesting the hardest task to automate?", options: ["It requires gentle handling and visual ripeness assessment", "It is too slow", "Robots cannot see", "Crops are too small"], answerIndex: 0 },
          { question: "How accurate are optical sorting machines?", options: ["70%", "85%", "99%+", "50%"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Weeding, Seeding & Spraying Robots",
      content: [
        { type: "paragraph", text: "Weeding robots lead commercial adoption because weeds are the costliest manual task in vegetables. Camera-guided hoes (Garford, Steketee) distinguish crop rows and cultivate at 3-5 km/h, cutting hand-weeding labor 70-90%. Laser weeders (Carbon Robotics) vaporize individual weeds with CO2 lasers — no herbicide, no soil disturbance, working day or night." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Seeding automation goes beyond precision: FarmBot's open-source gantry handles seed-by-seed placement with per-plant watering recipes in gardens; commercial vacuum belt seeders achieve single-seed accuracy at field speed. Robotic transplanters feed seedlings from trays at rates matching 10-15 human workers." },
        { type: "paragraph", text: "Targeted spraying closes the loop: See & Spray systems detect weeds in real time and blast only those plants, cutting herbicide volume 60-80% while managing resistance by varying chemistry plant-to-plant. Integration with existing tractors keeps capital costs manageable." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can camera-guided cultivation reduce hand-weeding?", options: ["5%", "70-90%", "It increases it", "Zero effect"], answerIndex: 1 },
          { question: "What advantage do laser weeders have over chemical spraying?", options: ["They are slower", "No herbicide use and no soil disturbance", "They only work in daylight", "They cannot target weeds"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Manipulation & Soft-Grip Harvesting",
      content: [
        { type: "paragraph", text: "Picking is harder than weeding — fruit hangs in cluttered foliage, varies endlessly in size and ripeness, and bruises under force. The enabling technologies are soft robotics (pneumatic grippers that conform to fruit without pressure points), force-torque sensing for gentle touch, and ripeness estimation from multispectral cameras." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Field results show the state of the art: strawberry harvesters (Agrobot, Harvest CROO) pick alongside humans using 8-16 robotic arms; apple platforms use vacuum-assist picking aids today while full autonomy matures; sweet pepper harvesting robots reach ~85% success rates in greenhouses where structure simplifies vision." },
        { type: "paragraph", text: "Design insight: successful systems restructure the environment rather than perfecting the robot. Greenhouse pepper growers train plants on high-wire trellises partly because single-layer canopies suit machine vision. Co-designing crop architecture with robotics beats forcing robots into century-old orchards." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why do harvest robots use soft grippers?", options: ["They look friendly", "To conform to fruit shape without bruising", "They are cheaper", "Grip strength does not matter"], answerIndex: 1 },
          { question: "What design philosophy makes agricultural robots practical?", options: ["Perfecting robots for unchanged fields", "Adapting crop architecture to suit machines", "Removing all sensors", "Slowing everything down"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Deployment Economics & Farm Integration",
      content: [
        { type: "paragraph", text: "Robotics pencils out where labor dominates costs: specialty crops spend $1,500-4,000 per acre on hand labor annually. A $150K laser weeder covering 100+ acres per season replaces roughly 300+ weeding hours — payback in 2-3 seasons for most vegetable operations." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Robot-as-a-Service models remove the capital barrier: providers charge per acre ($50-150) including maintenance, software updates, and operator training. For smallholders, shared equipment cooperatives split costs across member farms — the same logic as historical threshing rings." },
        { type: "paragraph", text: "Integration reality check: robots fail on farms that lack data discipline. GPS base stations, consistent row spacing, clean headlands, and digital record-keeping are prerequisites. Start with one task on one field, measure relentlessly against your manual baseline, then scale what works." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is Robot-as-a-Service?", options: ["Renting movies about robots", "Paying per-acre fees instead of buying equipment outright", "Free government robots", "Building robots yourself"], answerIndex: 1 },
          { question: "What farm condition must exist before robots work well?", options: ["Perfect weather", "Data discipline: GPS, uniform rows, clean headlands", "Robots need nothing", "Organic certification"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
