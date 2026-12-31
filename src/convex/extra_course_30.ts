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

export const extraCourse30: ExtraCourse = {
  title: "IoT Soil Sensing & Smart Data Collection",
  description:
    "Master the fundamentals of IoT-based soil monitoring using sensors, Modbus protocols, and real-time data pipelines. Learn to deploy sensor networks, collect soil parameters (NPK, pH, moisture, EC, temperature), and build dashboards for precision agriculture.",
  category: "AgTech & AI",
  duration: "6 weeks",
  difficulty: "Intermediate",
  priceCents: 0,
  durationMinutes: 36,
  order: 30,
  instructor: "Dr. Aniket Asawale",
  instructorTitle: "IoT & Smart Agriculture Researcher",
  modules: [
    {
      title: "Introduction to IoT in Agriculture",
      objectives: [
        "Remember — define IoT and name its parts: sensor, gateway, cloud, and dashboard.",
        "Understand — explain how IoT data improves soil and irrigation decisions.",
        "Apply — sketch an IoT loop that answers a farm question such as when to irrigate.",
        "Evaluate — judge which farm problems justify an IoT investment.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The Internet of Things (IoT) is transforming agriculture from intuition-based to data-driven management. An IoT agriculture system has four layers: (1) Perception layer — field-deployed sensors measuring soil moisture, temperature, pH, EC, and NPK at depths from 10-100 cm; (2) Network layer — wireless communication (LoRaWAN, Zigbee, NB-IoT, or cellular) connecting sensors to gateways; (3) Processing layer — cloud platforms that store, validate, and analyze incoming data streams; (4) Application layer — dashboards, mobile alerts, and automated irrigation controllers that translate data into field actions. Each layer adds specific value, and the system's power comes from the integration.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vrcu2HgMwOw",
          caption: "How IoT is revolutionising the agriculture industry.",
          summary: "An overview of how IoT is changing agriculture. It shows how connected devices and farm data work together.",
        },
        {
          type: "paragraph",
          text: "The economics of IoT in agriculture are compelling. A single manual soil test costs $15-50 and provides one snapshot in time. A network of 10 IoT sensors costs $500-2,000 upfront and provides continuous data for 3-5 years. The ROI comes from three sources: (1) Optimized irrigation — reducing water use by 20-40% while maintaining yield; (2) Precision fertilization — applying nutrients only where and when needed, reducing fertilizer costs by 15-30%; (3) Early stress detection — catching drought, salinity, or nutrient deficiency 5-14 days before visible symptoms, preventing 10-25% yield losses.",
        },
        {
          type: "paragraph",
          text: "The AgroAI framework demonstrates a complete IoT agriculture ecosystem with real-time soil sensors communicating via Modbus protocol to a PostgreSQL-backed API. This modular architecture separates concerns — sensing, data storage, recommendation, and visualization — making it scalable and maintainable. A smallholder farmer with 2 hectares can start with 3-5 sensors and expand as ROI is demonstrated. The key principle: start with the most expensive input (water or fertilizer) and measure what matters most.",
        },
        {
          type: "note",
          tone: "info",
          text: "Communication range determines network design. LoRaWAN reaches 2-15 km in open fields but requires gateways. Zigbee creates mesh networks with 100-300 m range but self-heals around obstacles. NB-IoT uses cellular infrastructure (10+ km range, monthly fees). WiFi is cheapest per node but limited to 50-100 m. Choose based on field size, terrain, and existing infrastructure.",
        },
        {
          type: "code",
          text: "IoT Agriculture Architecture:\n──────────────────────────────────────────────────────\nLayer          Components                Protocol\n──────────────────────────────────────────────────────\nPerception     Soil sensors (NPK,        Modbus RTU\n               pH, moisture, EC,         RS-485 wired\n               temperature)              or LoRa wireless\n\nNetwork        Gateway devices           LoRaWAN / Zigbee\n               Repeaters                 NB-IoT / LTE\n               Edge processors\n\nProcessing     Cloud database            HTTPS / MQTT\n               Data validation           REST API\n               ML recommendation engine  WebSocket\n\nApplication    Dashboard (Grafana)       HTTP\n               Mobile alerts             Push notification\n               Automated irrigation      GPIO / Relay\n──────────────────────────────────────────────────────\n\nROI Calculator (10-sensor network, 5 hectares):\nCost Item                     Year 1     Annual\n──────────────────────────────────────────\nSensors (10 × $100)          $1,000      $200 maint\nGateway                        $300       $50\nCloud platform                 $120       $120\nInstallation                   $200        $0\n──────────────────────────────────────────\nTotal                          $1,620      $370\n\nSavings:\nWater reduction (30%)         $600/year\nFertilizer savings (20%)      $400/year\nYield protection (15%)      $1,500/year\n──────────────────────────────────────────\nNet benefit                    $2,130/yr",
        },
        {
          type: "list",
          items: [
            "IoT has four layers: Perception (sensors), Network (gateways), Processing (cloud), Application (dashboards).",
            "A 10-sensor network costs $1,600 upfront and saves $2,100+/year through optimized water, fertilizer, and yield protection.",
            "Start with the most expensive input (water or fertilizer) and measure what matters most.",
            "Communication choice depends on field size: LoRa (2-15 km), Zigbee (100-300 m), NB-IoT (cellular).",
            "IoT catches crop stress 5-14 days before visible symptoms, preventing 10-25% yield losses.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "awesome-agriculture (GitHub) - Open-source agriculture index",
            url: "https://github.com/brycejohnston/awesome-agriculture",
            note: "Curated map of open farm software, sensors and data platforms - orient yourself in IoT ag.",
          },
          {
            label: "FAO - Digital Agriculture and AI",
            url: "https://www.fao.org/innovation/digital-agriculture-and-ai-innovation/en",
            note: "Why connected sensors and data pipelines are central to modern farm systems.",
          },
          ],
        },
        {
          type: "quiz",
          title: "IoT in Agriculture Basics",
          passPercent: 60,
          questions: [
            {
              question: "Which layer of the IoT agriculture stack is responsible for translating sensor data into actionable field decisions?",
              options: [
                "Network layer",
                "Processing layer",
                "Application layer",
                "Perception layer",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the typical payback period for a $1,600 IoT sensor network on a 5-hectare farm?",
              options: [
                "Never — it always costs more than it saves",
                "5-7 years",
                "10+ years",
                "Less than 1 year, given $2,100+ annual savings",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is starting with the most expensive input the recommended IoT deployment strategy?",
              options: [
                "The biggest cost savings come from optimizing the input that costs the most (water, fertilizer, or energy)",
                "Expensive inputs are the easiest to measure",
                "All inputs cost the same in agriculture",
                "Expensive inputs have the highest measurement accuracy",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the primary advantage of IoT-based soil monitoring over periodic manual testing?",
              options: [
                "It is always more accurate",
                "It provides continuous real-time data, catching stress 5-14 days before visible symptoms",
                "It requires no calibration",
                "It works without any power source",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Soil Sensor Types & Measurements",
      objectives: [
        "Remember — list the soil properties sensors measure: moisture, EC, temperature, and nutrients.",
        "Understand — explain the measurement principle behind each sensor and its limits.",
        "Apply — choose a sensor for a specific question and soil type.",
        "Analyze — interpret sensor readings against soil reality and spot errors.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Soil sensors are categorized into three functional groups: (1) Chemical sensors measure nutrient levels and soil solution properties — NPK (nitrogen, phosphorus, potassium) via ion-selective electrodes, pH via glass electrode or ISFET, and electrical conductivity (EC) via four-electrode cells; (2) Physical sensors measure the soil's structural and hydrological properties — volumetric water content via capacitive or TDR methods, temperature via thermistors or thermocouples, and compaction via penetrometers; (3) Biological sensors (emerging) measure organic carbon, microbial respiration rates, and enzyme activity — these are still largely laboratory-based but field-deployable versions are in development.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=UkJ1cks4ueA",
          caption: "Watch: Capacitive Soil Moisture Sensor Explained — how dielectric sensing works, with a live demo and calibration notes.",
          summary: "A demonstration and explanation of a capacitive soil moisture sensor. It shows how the sensor works and how to calibrate it.",
        },
        {
          type: "paragraph",
          text: "The seven core soil parameters form the foundation of precision agriculture: (1) Nitrogen (N) — the most yield-limiting nutrient; deficiency shows as yellowing of older leaves; optimal corn tissue N is 2.7-3.5%; (2) Phosphorus (P) — critical for root development and energy transfer; deficiency shows as purple leaf margins; Olsen P of 15-30 mg/kg is adequate for most crops; (3) Potassium (K) — regulates water balance and enzyme activation; deficiency shows as leaf edge browning; 150-250 mg/kg is adequate; (4) pH — the 'master variable' controlling nutrient availability; 6.0-7.5 suits most crops; below 5.5, aluminum toxicity begins; above 8.0, iron and zinc become unavailable; (5) Moisture — volumetric water content (VWC) expressed as percentage; 20-30% VWC is optimal for most loamy soils; (6) EC — electrical conductivity indicating salinity; <2 dS/m is safe for most crops; >4 dS/m causes salt stress in sensitive species; (7) Temperature — root activity doubles for every 10°C increase up to 30°C; soil temp determines planting dates.",
        },
        {
          type: "paragraph",
          text: "Sensor accuracy depends on three factors: calibration, soil type, and installation depth. Capacitive moisture sensors measure the soil's dielectric constant (which changes with water content) — but clay soils have higher baseline dielectric constants than sandy soils, requiring soil-specific calibration curves. A sensor reading 28% VWC in sandy soil may actually indicate 33% in clay soil at the same actual moisture level. Installation depth must match the crop's root zone: 10-20 cm for lettuce and shallow-rooted crops, 30-60 cm for corn and tomatoes, 60-100 cm for fruit trees. Multi-depth installations (3 depths per location) reveal water movement patterns and root water uptake zones.",
        },
        {
          type: "note",
          tone: "info",
          text: "Ion-selective electrodes (ISE) for NPK measurement are the breakthrough enabling field-deployable nutrient sensing. Traditional soil nutrient analysis requires laboratory extraction (Olsen for P, KCl for N) taking 24-48 hours and costing $15-50 per sample. ISE sensors provide real-time readings in 30-60 seconds but have ±10-15% accuracy compared to lab analysis — sufficient for irrigation and fertigation decisions but not for regulatory compliance.",
        },
        {
          type: "code",
          text: "Soil Sensor Comparison:\n──────────────────────────────────────────────────────────────────────\nSensor Type       Parameter    Accuracy    Cost      Lifespan\n──────────────────────────────────────────────────────────────────────\nCapacitive        Moisture     ±3% VWC     $10-50    3-5 years\nTDR               Moisture     ±1% VWC     $200-800  5-10 years\nThermistor        Temperature  ±0.5°C      $5-20     5+ years\nGlass electrode   pH           ±0.1 pH     $50-200   1-2 years\nFour-electrode    EC           ±5%         $30-100   3-5 years\nISE - Nitrate     Nitrogen     ±10-15%     $100-400  1-3 years\nISE - Potassium   Potassium    ±10-15%     $100-400  1-3 years\nISE - Phosphate   Phosphorus   ±10-15%     $150-500  1-2 years\n──────────────────────────────────────────────────────────────────────\n\nRecommended Installation Depths by Crop:\nCrop          Root Zone    Sensor Depth    Parameters\n──────────────────────────────────────────────────\nLettuce       0-20 cm      10, 15 cm       Moisture, EC\nTomato        0-60 cm      15, 30, 60 cm   Moisture, EC, Temp\nCorn          0-100 cm     15, 45, 75 cm   Moisture, Temp\nFruit trees   0-100+ cm    30, 60, 90 cm   Moisture, EC, Temp\nPasture       0-30 cm      10, 25 cm       Moisture, N",
        },
        {
          type: "list",
          items: [
            "Electrical conductivity (EC) indicates salinity and dissolved nutrient levels — <2 dS/m is safe for most crops.",
            "Most crops thrive at pH 6.0-7.5; below 5.5 causes aluminum toxicity, above 8.0 locks out iron and zinc.",
            "Capacitive moisture sensors are most popular for agriculture due to durability and low cost ($10-50).",
            "Soil-type-specific calibration is essential — clay and sand have different dielectric baselines.",
            "Multi-depth installations (3 depths per location) reveal water movement and root uptake patterns.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "UMN Extension - Soil Moisture Sensors for Irrigation Scheduling",
            url: "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/irrigation/soil-moisture-sensors-irrigation-scheduling",
            note: "Tensiometers vs capacitance vs granular sensors - measurement principles and placement.",
          },
          {
            label: "OSU Extension - Understanding Soil Water Content & Thresholds",
            url: "https://extension.okstate.edu/fact-sheets/understanding-soil-water-content-and-thresholds-for-irrigation-management",
            note: "Field capacity, wilting point and available water - the numbers your sensors report.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Soil Sensors & Measurements",
          passPercent: 60,
          questions: [
            {
              question: "Why might a capacitive moisture sensor reading 28% VWC in sandy soil actually indicate 33% in clay soil?",
              options: [
                "Sand absorbs more water",
                "The sensor malfunctions in clay",
                "Clay soil has a higher baseline dielectric constant, shifting the calibration curve",
                "Clay soil reflects more radar signals",
              ],
              answerIndex: 2,
            },
            {
              question: "At what EC level does salt stress begin to affect most field crops?",
              options: [
                "0.5 dS/m",
                "2 dS/m",
                "Above 4 dS/m",
                "Above 10 dS/m",
              ],
              answerIndex: 2,
            },
            {
              question: "Why are ion-selective electrodes (ISE) for NPK considered a breakthrough for field sensing?",
              options: [
                "They never need calibration",
                "They measure all nutrients simultaneously",
                "They are more accurate than laboratory analysis",
                "They provide real-time readings in 30-60 seconds, replacing 24-48 hour lab processing at $15-50 per sample",
              ],
              answerIndex: 3,
            },
            {
              question: "For deep-rooted fruit trees, what is the recommended sensor installation depth pattern?",
              options: [
                "30, 60, and 90 cm",
                "Surface level only",
                "5 cm only",
                "15 and 30 cm",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Modbus Communication Protocol",
      objectives: [
        "Remember — state what Modbus is and name its two main variants.",
        "Understand — explain how registers and addresses carry sensor data.",
        "Apply — wire and address a Modbus sensor chain to a data logger.",
        "Analyze — troubleshoot a sensor that returns no data or bad values.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Modbus is the de facto industry-standard communication protocol for industrial and agricultural sensors, created by Modicon (now Schneider Electric) in 1979. It uses a master-slave (client-server) architecture: one master device (typically a PLC, gateway, or microcontroller) initiates all communication, and up to 247 slave devices (sensors, actuators) respond when addressed. Modbus RTU (Remote Terminal Unit) uses binary data encoding over RS-485 serial connections, making it robust against electrical noise and capable of 1,200 m cable runs at 9,600 baud — ideal for agricultural field installations.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=WtBi7-IF9Fg",
          caption: "Watch: Beginner's Guide to Modbus RS-485 — master-slave polling, register maps, and wiring for long field runs.",
          summary: "A beginner guide to the Modbus RS-485 protocol. It covers master-slave polling, register maps, and wiring for long field runs.",
        },
        {
          type: "paragraph",
          text: "Modbus organizes data in registers — 16-bit memory locations that store sensor readings and configuration parameters. There are four register types: (1) Coils (read/write, 1-bit) — for on/off controls like relay switching; (2) Discrete inputs (read-only, 1-bit) — for digital sensor states; (3) Input registers (read-only, 16-bit) — for sensor measurements like temperature and moisture; (4) Holding registers (read/write, 16-bit) — for configurable parameters and extended data. Most soil sensors store their readings in holding registers, accessed via function code 03 (read) and function code 06 (write single register) or 16 (write multiple registers).",
        },
        {
          type: "paragraph",
          text: "A typical Modbus poll cycle for soil sensors: (1) Master sends a request frame containing: slave ID (1-247), function code (03 for read), starting register address, and number of registers to read; (2) The addressed slave processes the request and responds with a frame containing: slave ID, function code, byte count, and register values; (3) Master validates the response using CRC (Cyclic Redundancy Check) error detection. If the CRC fails, the master retries up to 3 times before logging a communication error. Typical polling intervals are 10-60 seconds for soil sensors (soil changes slowly — sub-second polling wastes energy).",
        },
        {
          type: "note",
          tone: "warn",
          text: "Modbus has no built-in security — no authentication, no encryption. In agricultural deployments, physical RS-485 bus access is usually sufficient protection, but when Modbus is tunneled over IP networks (Modbus TCP), implement network segmentation, VPN tunnels, and firewall rules to prevent unauthorized access. A compromised irrigation controller could flood or starve an entire field.",
        },
        {
          type: "code",
          text: "Modbus RTU Frame Structure:\n──────────────────────────────────────────────────────\nMaster Request (Read Holding Registers):\n[Slave ID][Function 03][Start Addr Hi][Start Addr Lo]\n[Num Regs Hi][Num Regs Lo][CRC Lo][CRC Hi]\n\nExample: Read 4 registers from slave 1, starting at address 0:\n[01][03][00][00][00][04][CRC][CRC]\n\nSlave Response:\n[Slave ID][Function 03][Byte Count][Reg1 Hi][Reg1 Lo]\n[Reg2 Hi][Reg2 Lo][Reg3 Hi][Reg3 Lo][Reg4 Hi][Reg4 Lo]\n[CRC Lo][CRC Hi]\n\nExample: Temp=25.3°C, Moisture=32.1%, EC=1.8, pH=6.5:\n[01][03][08][00][FD][01][41][00][12][00][42][CRC][CRC]\n\nRegister Map (typical NPK+Soil sensor):\nAddr  Parameter       Unit     Scale\n──────────────────────────────────────\n0000  Nitrogen (N)    mg/kg    ÷10\n0001  Phosphorus (P)  mg/kg    ÷10\n0002  Potassium (K)   mg/kg    ÷10\n0003  Soil Temp       °C       ÷10\n0004  Soil Moisture   %VWC     ÷10\n0005  EC              dS/m     ÷100\n0006  pH              pH       ÷100",
        },
        {
          type: "list",
          items: [
            "Modbus uses master-slave architecture — one master polls up to 247 slave devices sequentially.",
            "Function code 03 reads holding registers (sensor values), function code 06 writes configuration.",
            "RS-485 supports 1,200 m cable runs at 9,600 baud — ideal for agricultural field installations.",
            "Polling intervals of 10-60 seconds are standard — soil changes slowly, so sub-second polling wastes energy.",
            "Modbus has no built-in security — implement network segmentation when tunneled over IP.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Modbus Organization - Modbus Specifications",
            url: "https://www.modbus.org/modbus-specifications",
            note: "The official application protocol spec - function codes, registers and data framing.",
          },
          {
            label: "Modbus Organization - Introduction to Modbus",
            url: "https://www.modbus.org/introduction-to-modbus",
            note: "Master/slave request-response model and how sensor registers are read - beginner orientation.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Modbus Communication",
          passPercent: 60,
          questions: [
            {
              question: "Why is 10-60 second polling intervals recommended for soil sensors instead of sub-second polling?",
              options: [
                "Modbus cannot communicate faster than 10 seconds",
                "Soil changes slowly — sub-second polling wastes energy and network bandwidth without adding information",
                "Soil sensors need time to recharge between readings",
                "Faster polling reduces sensor accuracy",
              ],
              answerIndex: 1,
            },
            {
              question: "What are holding registers used for in Modbus soil sensor communication?",
              options: [
                "Buffering incoming network packets",
                "Only for on/off control signals",
                "Read/write 16-bit values — storing sensor measurements and configurable parameters",
                "Storing sensor serial numbers only",
              ],
              answerIndex: 2,
            },
            {
              question: "Why is CRC (Cyclic Redundancy Check) important in Modbus communication?",
              options: [
                "It compresses data for faster transmission",
                "It assigns slave IDs automatically",
                "It encrypts the data",
                "It detects communication errors — if CRC fails, the master retries up to 3 times",
              ],
              answerIndex: 3,
            },
            {
              question: "What security concern exists when Modbus is tunneled over IP networks?",
              options: [
                "Modbus has no built-in authentication or encryption — network segmentation and VPNs are required",
                "IP networks cannot carry Modbus data",
                "Modbus over IP is faster but less reliable",
                "Modbus TCP is always encrypted",
              ],
              answerIndex: 0,
            },
          ],
        },
      ],
    },
    {
      title: "Data Acquisition & Storage Pipelines",
      objectives: [
        "Remember — list the stages from sensor reading to stored data.",
        "Understand — explain why timestamps, calibration, and redundancy matter.",
        "Apply — set a logging interval and storage design that fit the question being asked.",
        "Evaluate — judge data quality and decide what is safe to act on.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Raw sensor data is noisy, incomplete, and often misleading without proper processing. A robust data pipeline transforms raw readings into trustworthy information through four stages: (1) Acquisition — polling sensors at configured intervals, handling timeouts and retries, timestamping each reading; (2) Validation — checking values against physical limits (soil moisture 0-100%, pH 0-14, temperature -40 to 60°C), flagging impossible readings; (3) Cleaning — detecting and handling outliers (Z-score filtering for values >3 standard deviations from the mean), smoothing noise (rolling median or moving average), and interpolating missing values; (4) Storage — writing clean data to a time-series database with appropriate indexing for fast queries.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=himpHeVBmP0",
          caption: "Watch: Designing a Time-Series Data Pipeline — from raw temperature-sensor readings to a queryable database.",
          summary: "A tutorial on designing a time-series data pipeline. It follows raw temperature readings from a sensor into a database you can query.",
        },
        {
          type: "paragraph",
          text: "Data quality challenges in agricultural IoT are unique and persistent: (1) Sensor drift — electronic components age and environmental exposure changes calibration; drift rates of 0.5-2% per year are common; (2) Environmental extremes — temperatures below -10°C or above 50°C cause electronic noise; (3) Power fluctuations — solar-powered systems produce voltage variations that affect ADC accuracy; (4) Communication dropouts — radio interference, gateway failures, or network congestion cause missing readings; (5) Biological interference — root growth around sensors, soil fauna burrowing, and biofilm formation on electrodes degrade accuracy over time. Each challenge requires a specific mitigation strategy.",
        },
        {
          type: "paragraph",
          text: "The AgroAI pipeline follows a proven architecture: Sensors → Modbus Gateway → Data Acquisition Service → Validation & Cleaning → PostgreSQL Database → API Layer → Dashboard/ML Models. PostgreSQL is chosen for its reliability, ACID compliance, and excellent time-series extensions (TimescaleDB). The data acquisition service handles timing precision, retry logic (3 attempts with exponential backoff), and local caching during network outages. The API layer provides both REST endpoints for dashboard queries and WebSocket connections for real-time streaming to dashboards.",
        },
        {
          type: "note",
          tone: "info",
          text: "For small deployments (<50 sensors), PostgreSQL with TimescaleDB extension is ideal — it handles time-series data natively, supports automatic partitioning, and handles millions of rows efficiently. For larger deployments (>500 sensors), consider InfluxDB (purpose-built for time-series) or Apache Kafka for real-time streaming with historical storage.",
        },
        {
          type: "code",
          text: "Data Pipeline Stages:\n──────────────────────────────────────────────────────\nStage          Process                     Tool/Method\n──────────────────────────────────────────────────────\nAcquisition    Poll sensors, timestamp     Python + pymodbus\n               Handle timeouts/retries     3 retries, exp. backoff\n               Cache during outages        SQLite local buffer\n\nValidation     Range checks                Physical limits per param\n               Type verification           Numeric vs string\n               Null handling               Flag or interpolate\n\nCleaning       Z-score outlier detection   threshold = 3σ\n               Rolling median smoothing     window = 5-15 readings\n               Missing data interpolation   linear or seasonal\n               Sensor drift correction      calibration curves\n\nStorage        Write to database           PostgreSQL + TimescaleDB\n               Index for time queries       hypertable by timestamp\n               Partition by sensor ID       automatic chunking\n──────────────────────────────────────────────────────\n\nZ-Score Outlier Detection Formula:\nz = (x - mean) / standard_deviation\nIf |z| > 3: flag as outlier\nReplace with: rolling_median(window=5)\nor interpolate from neighboring sensors",
        },
        {
          type: "list",
          items: [
            "Data validation checks values against physical limits — soil moisture 0-100%, pH 0-14, temperature -40 to 60°C.",
            "Z-score filtering flags values >3 standard deviations from the mean as outliers for replacement or interpolation.",
            "Sensor drift of 0.5-2% per year requires periodic recalibration against laboratory reference measurements.",
            "Local SQLite caching during network outages prevents data loss — readings are uploaded when connectivity returns.",
            "PostgreSQL with TimescaleDB handles time-series data natively for deployments under 500 sensors.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "farmOS (GitHub)",
            url: "https://github.com/farmos/farmos",
            note: "Open-source farm data platform: log sensor observations and export records via API/CSV.",
          },
          {
            label: "ThingsBoard (GitHub)",
            url: "https://github.com/thingsboard/thingsboard",
            note: "Open-source IoT platform for collecting, storing and forwarding device telemetry at scale.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Data Pipelines",
          passPercent: 60,
          questions: [
            {
              question: "What is the correct order of data pipeline stages from sensor to usable data?",
              options: [
                "Storage → Validation → Acquisition → Cleaning",
                "Acquisition → Validation → Cleaning → Storage",
                "Cleaning → Acquisition → Storage → Validation",
                "Validation → Acquisition → Cleaning → Storage",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is local SQLite caching important for field-deployed IoT systems?",
              options: [
                "It compresses data to save battery",
                "It replaces the cloud database entirely",
                "It prevents data loss during network outages — readings buffer locally and upload when connectivity returns",
                "It encrypts sensor data",
              ],
              answerIndex: 2,
            },
            {
              question: "What Z-score threshold typically indicates an outlier in sensor data?",
              options: [
                "|z| > 1",
                "|z| > 2",
                "|z| > 3",
                "|z| > 10",
              ],
              answerIndex: 2,
            },
            {
              question: "Which database is recommended for time-series agricultural IoT data under 500 sensors?",
              options: [
                "SQLite only",
                "Microsoft Excel",
                "MongoDB",
                "PostgreSQL with TimescaleDB extension",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Real-Time Dashboards & Visualization",
      objectives: [
        "Remember — list the elements of an effective farm dashboard.",
        "Understand — explain how visualization turns readings into alarms and decisions.",
        "Apply — build a simple dashboard with thresholds and alerts.",
        "Evaluate — judge which alerts deserve attention versus noise.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Real-time dashboards transform raw sensor data into actionable insights for farmers. An effective dashboard follows the 'glanceability' principle — a farmer should understand field status within 5 seconds of opening the dashboard. This requires clear visual hierarchy: critical alerts at the top (red/yellow/green status), current readings in the middle (gauges and sparklines), and historical trends at the bottom (line charts and seasonal comparisons). The dashboard must work on both desktop and mobile — 60-70% of farm dashboard access occurs on smartphones in the field.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0mluq0oJk7o",
          caption: "Build a real-time IoT dashboard — Node-RED, InfluxDB, Grafana and MQTT.",
          summary: "A tutorial on building a real-time IoT dashboard. It connects Node-RED, InfluxDB, Grafana, and MQTT to show live sensor data.",
        },
        {
          type: "paragraph",
          text: "Five essential dashboard components for agricultural IoT: (1) Status indicators — traffic-light system (green/amber/red) showing each sensor's health and whether readings are within configured thresholds; (2) Gauge charts — circular dials showing current values (soil moisture 28%, pH 6.5, EC 1.8 dS/m) with colored zones (green = optimal, yellow = caution, red = action needed); (3) Line charts — time-series plots showing 24-hour, 7-day, and 30-day trends, with crop-specific threshold lines overlaid; (4) Heat maps — spatial visualizations showing sensor readings across the field, enabling variable-rate application maps; (5) Alert panels — chronological list of threshold violations with recommended actions and acknowledgment tracking.",
        },
        {
          type: "paragraph",
          text: "Alert systems require careful configuration to avoid 'alarm fatigue' — the condition where so many alerts fire that farmers start ignoring them. Best practices: (1) Set thresholds at crop-specific levels, not generic defaults (tomato moisture alert at 15% VWC, not 20%); (2) Implement alert escalation — visual first, then push notification after 30 minutes if unacknowledged, then SMS after 2 hours; (3) Group related alerts — if three moisture sensors in the same zone are low, fire one zone alert, not three individual alerts; (4) Provide actionable context — not just 'Moisture low' but 'Soil moisture at Sensor 3 is 14.2% (threshold: 18%). Current crop stage: flowering. Recommended action: irrigate 15mm within 24 hours.'",
        },
        {
          type: "note",
          tone: "info",
          text: "Grafana is the most popular open-source dashboard platform for agricultural IoT — free, supports PostgreSQL natively, has mobile-responsive design, and offers 50+ visualization plugins. Commercial alternatives include ThingsBoard, PubNub, and AWS IoT SiteWise. For simple deployments, a custom React dashboard with Socket.io WebSocket connections provides maximum flexibility.",
        },
        {
          type: "code",
          text: "Dashboard Configuration Best Practices:\n──────────────────────────────────────────────────────\nComponent      Refresh Rate  Mobile     Alert Level\n──────────────────────────────────────────────────────\nStatus LEDs    5 seconds     Essential  Traffic light\nGauge charts   10 seconds    Essential  Zone coloring\nLine charts    30 seconds    Important  Threshold lines\nHeat maps      5 minutes     Helpful    Gradient scale\nAlert panels   Real-time     Critical   Escalation\n\nAlert Escalation Strategy:\nTime          Action                  Channel\n──────────────────────────────────────────\nT+0           Visual alert on         Dashboard\n              dashboard               (yellow/red)\nT+30 min      Push notification       Mobile app\n              (if unacknowledged)\nT+2 hours     SMS alert               Phone\n              (if unacknowledged)\nT+6 hours     Email + dashboard       Email\n              summary                 + dashboard\n\nGrouping Rule:\nIf ≥3 sensors in same zone show same alert\n→ Fire ONE zone alert, not N individual alerts",
        },
        {
          type: "list",
          items: [
            "The 'glanceability' principle: farmers should understand field status within 5 seconds of opening the dashboard.",
            "60-70% of farm dashboard access occurs on smartphones in the field — mobile responsiveness is essential.",
            "Alert fatigue is a real risk — implement escalation (visual → push → SMS) and zone-based grouping.",
            "Heat maps enable variable-rate application by showing spatial soil variability across the field.",
            "Grafana is the most popular free dashboard platform for agricultural IoT with native PostgreSQL support.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Grafana - AgriTech Success Story: Farm-wide Sensor Dashboards",
            url: "https://grafana.com/success/agritech/",
            note: "Real farm deployment: temperature, humidity and soil sensors visualized in one dashboard.",
          },
          {
            label: "Grafana Blog - Building an IoT Plant Monitoring System",
            url: "https://grafana.com/blog/how-i-built-a-monitoring-system-for-my-avocado-plant-with-arduino-and-grafana-cloud/",
            note: "End-to-end walkthrough: sensor, data collection and live dashboard - a template to copy.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Dashboards & Visualization",
          passPercent: 60,
          questions: [
            {
              question: "What is 'alarm fatigue' and how should it be prevented?",
              options: [
                "When so many alerts fire that farmers start ignoring them — prevented by escalation, grouping, and crop-specific thresholds",
                "When the dashboard loads too slowly",
                "When data validation fails",
                "When sensors run out of battery",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the recommended alert escalation sequence for an unacknowledged critical alert?",
              options: [
                "Email → SMS → Dashboard",
                "Dashboard visual → Push notification (30 min) → SMS (2 hours)",
                "SMS → Phone call → Email",
                "All channels simultaneously at T+0",
              ],
              answerIndex: 1,
            },
            {
              question: "Why should threshold alerts be set at crop-specific levels rather than generic defaults?",
              options: [
                "There is no difference between crop-specific and generic thresholds",
                "Generic defaults are always wrong",
                "Different crops at different growth stages have different stress thresholds — tomato flowering needs irrigation at 15% VWC, not 20%",
                "Crop-specific thresholds are easier to program",
              ],
              answerIndex: 2,
            },
            {
              question: "Which visualization type is best for showing spatial soil variability to support variable-rate application?",
              options: [
                "Text summary",
                "Pie chart",
                "Bar chart",
                "Heat map with gradient scale",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Deploying Field Sensor Networks",
      objectives: [
        "Remember — list the practical steps of a field sensor deployment.",
        "Understand — explain how power, connectivity, and protection decide reliability.",
        "Apply — deploy a small network covering placement, power, enclosures, and testing.",
        "Create — design a deployment plan for a farm with a connectivity map.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Field deployment transforms a laboratory prototype into a reliable agricultural tool. The four pillars of successful deployment are: (1) Placement strategy — sensors must represent the field's spatial variability, not just the most convenient or best-drained location; (2) Power architecture — reliable power for 3-5 years with minimal maintenance; (3) Environmental protection — surviving rain, flooding, UV exposure, temperature extremes, and animal interference; (4) Maintenance planning — scheduled calibration, battery replacement, and data quality audits.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=AuR45OUiO6U",
          caption: "Watch: Building a Solar-Powered Meshtastic Node — antenna mounting, weatherproof enclosures, and battery sizing for off-grid sensors.",
          summary: "A guide to building a solar-powered Meshtastic node. It covers antenna mounting, weatherproof enclosures, and battery sizing for off-grid sensors.",
        },
        {
          type: "paragraph",
          text: "Sensor placement strategies include: (1) Grid-based — uniform spacing (e.g., 1 sensor per 0.5 hectare) provides systematic coverage but may over-sample uniform areas; (2) Zone-based — divide the field into management zones based on soil type, topography, or historical yield maps, then place 1-2 sensors per zone (more efficient); (3) Targeted — place sensors at known problem areas (low spots, sandy patches, saline-alkali areas) for maximum information value; (4) Stratified random — combine zone delineation with random placement within zones for statistical validity. The optimal approach for most farms is zone-based with 1 sensor per management zone, totaling 5-15 sensors per 10-hectare field.",
        },
        {
          type: "paragraph",
          text: "Power management determines deployment longevity. Three options exist: (1) Grid power — reliable but limited to fields near electrical infrastructure (typically <100 m from a power source); (2) Solar with battery — the standard for remote deployments; a 10W solar panel with a 12V 7Ah battery can power a sensor node transmitting every 30 seconds for 3+ cloudy days; (3) Primary battery only — best for very low-duty-cycle sensors (1 reading/hour) with 5+ year battery life using lithium thionyl chloride cells. The critical calculation: Average current draw × hours between charges = battery capacity needed. A sensor node drawing 50 mA average with 72-hour autonomy needs 3,600 mAh minimum (use 50% safety margin → 5,400 mAh battery).",
        },
        {
          type: "paragraph",
          text: "Environmental protection requires IP67-rated enclosures (dustproof and waterproof to 1 m submersion for 30 minutes). Critical failure points are cable entry glands (use PG7/PG9 cable glands with silicone sealant), sensor burial depth (maintain specified depth to avoid surface drying), and UV degradation of cable insulation (use UV-rated conduit or bury cables). Seasonal maintenance includes: spring — check for frost damage and recalibrate; summer — clean solar panels and check battery voltage; autumn — inspect seals before wet season; winter — verify heating elements in extreme climates.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Rodent and insect damage to cables is the #1 cause of field deployment failure. Use armored conduit (stainless steel or HDPE with grit lining) for exposed cable runs. Bury cables at 30-45 cm depth with warning tape at 15 cm. Apply rodent repellent tape at entry points. Budget 10-15% of deployment cost for cable protection — it pays for itself in prevented failures.",
        },
        {
          type: "code",
          text: "Power Budget Calculator:\n──────────────────────────────────────────────────────\nComponent            Current     Duty     Energy/Day\n──────────────────────────────────────────────────────\nSoil sensor (read)   30 mA       0.1s     0.008 mAh\nMCU (active)         15 mA       2s       0.017 mAh\nMCU (sleep)          0.01 mA     86398s   0.240 mAh\nLoRa transmit        120 mA      0.5s     0.017 mAh\n──────────────────────────────────────────────────────\nTotal:                              ~0.28 mAh/day\n\nBattery sizing (72-hour autonomy, 50% safety margin):\n0.28 × 72 × 1.5 = 30.2 mAh minimum\nRecommended: 18650 Li-ion (3,400 mAh) = 120+ days autonomy\n\nSolar panel sizing (5 cloudy days autonomy):\n3,400 mAh ÷ 5 days ÷ 5V × 12V = ~1.6W panel minimum\nRecommended: 5-10W panel for reliable charging\n\nDeployment Checklist:\n□ Sensor placement mapped to management zones\n□ Enclosure IP67 rated or higher\n□ Cable glands sealed with silicone\n□ Solar panel angled to local latitude\n□ Rodent protection on exposed cables\n□ Warning tape at 15cm above buried cables\n□ Calibration against lab reference samples\n□ Initial data quality check (48-hour burn-in)",
        },
        {
          type: "list",
          items: [
            "Zone-based placement with 1 sensor per management zone is optimal for most farms (5-15 sensors per 10 ha).",
            "A 10W solar panel with 12V 7Ah battery powers a sensor node for 3+ cloudy days of continuous operation.",
            "IP67-rated enclosures are mandatory — dustproof and waterproof to 1 m submersion for 30 minutes.",
            "Rodent and cable damage is the #1 deployment failure — budget 10-15% of cost for armored conduit.",
            "Seasonal maintenance: spring recalibration, summer panel cleaning, autumn seal inspection, winter heating check.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Semtech - LoRa Applications for Smart Agriculture",
            url: "https://www.semtech.com/lora/lora-applications/smart-agriculture",
            note: "Why LoRaWAN fits field sensors: long range, low power and how farm networks are built.",
          },
          {
            label: "Wireless Sensor Network for Soil Moisture Monitoring (open access)",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8587686/",
            note: "Deployed low-cost soil-moisture sensor network - node design, range and field results.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Field Deployment",
          passPercent: 60,
          questions: [
            {
              question: "Why is zone-based sensor placement preferred over grid-based placement for most farms?",
              options: [
                "It provides more information per sensor by targeting areas with different soil types and management needs, rather than over-sampling uniform areas",
                "Grid-based placement is impossible in agriculture",
                "Zone-based requires fewer sensors per hectare",
                "Zone-based is cheaper",
              ],
              answerIndex: 0,
            },
            {
              question: "If a sensor node draws 50 mA average current and needs 72-hour autonomy, what battery capacity is needed with a 50% safety margin?",
              options: [
                "7,200 mAh",
                "5,400 mAh",
                "3,600 mAh",
                "1,800 mAh",
              ],
              answerIndex: 1,
            },
            {
              question: "What does IP67 rating mean for a sensor enclosure?",
              options: [
                "Indoor use only, splash-proof",
                "Dustproof and waterproof to 1 m submersion for 30 minutes",
                "Waterproof to 10 m depth",
                "Temperature rated to -40°C",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the #1 cause of field sensor deployment failure?",
              options: [
                "Software bugs",
                "Sensor calibration drift",
                "Rodent and insect damage to cables",
                "Cloud platform outages",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
