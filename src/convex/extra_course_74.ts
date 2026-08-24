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
        { type: "paragraph", text: "Key Players: Blue River Technology (John Deere) — See & Spray weed detection. Agrobot — strawberry harvesting. SwarmFarm — autonomous weeding. Monarch Tractor — electric autonomous tractors. Carbon Robotics — laser weeding." },
        { type: "paragraph", text: "Technology Stack: Computer vision (cameras + AI), GPS/RTK navigation (cm-level accuracy), LiDAR (3D environment mapping), robotic actuators (arms, grippers), and edge computing (on-robot processing for real-time decisions)." },
        { type: "paragraph", text: "ROI Analysis: Labor costs are 30-50% of farm operating expenses. A weeding robot replaces 2-3 seasonal workers. An autonomous sprayer reduces chemical use 60-90% through precision application. Payback periods range from 1-3 years depending on farm size." },
        { type: "note", tone: "info", text: "Open-Source Robotics: FarmBot (farm.bot) is an open-source precision farming robot for small-scale gardens. ROS Agriculture (GitHub) is an open-source community using Robot Operating System for farming robots. Fields2Cover provides autonomous coverage path planning." },
        { type: "video", caption: "Watch: Farm Robots in Action — How autonomous machines are transforming agriculture.", url: "https://example.com/robo/landscape" },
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
        { type: "paragraph", text: "Harvesting Approaches: Shake-and-catch (tree fruits — almonds, walnuts), pick-and-place arms (strawberries, tomatoes, peppers), and cut-and-collect (lettuce, herbs). Each crop requires specialized end-effectors (grippers) tuned to fruit delicacy." },
        { type: "paragraph", text: "Sorting & Grading: Post-harvest robots use computer vision to sort produce by size, color, ripeness, and defect detection. Optical sorting machines process thousands of items per minute with 99%+ accuracy — replacing manual grading lines." },
        { type: "paragraph", text: "Future Directions: Swarm robotics (many small robots cooperating), autonomous supply chains (farm-to-truck-to-store), digital twin farming (virtual simulation of entire operations), and humanoid farm workers (general-purpose robots for diverse tasks)." },
        { type: "note", tone: "info", text: "Get Started: Build a FarmBot kit ($3,000-5,000) to learn robotic farming hands-on. Use AgOpenGPS (open-source) for tractor auto-steer guidance. Join the ROS Agriculture community for support and shared code." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is harvesting the hardest task to automate?", options: ["It requires gentle handling and visual ripeness assessment", "It is too slow", "Robots cannot see", "Crops are too small"], answerIndex: 0 },
          { question: "How accurate are optical sorting machines?", options: ["70%", "85%", "99%+", "50%"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
