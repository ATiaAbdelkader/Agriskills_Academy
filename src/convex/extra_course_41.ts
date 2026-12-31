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

export const extraCourse41: ExtraCourse = {
  title: "Irrigation Engineering & Design",
  description:
    "Design and implement efficient irrigation systems: drip, sprinkler, surface, and smart systems. Learn hydraulics, system sizing, scheduling, and water-use efficiency for any scale.",
  category: "Soil & Water",
  duration: "6 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 33,
  order: 41,
  instructor: "Eng. Water Flow",
  instructorTitle: "Irrigation Engineer",
  modules: [
    {
      title: "Irrigation Principles & Water Requirements",
      objectives: [
        "Remember — define evapotranspiration and the terms ET0, Kc, and ETc.",
        "Understand — explain how crop stage and soil type change water demand.",
        "Apply — compute a daily crop water requirement from ET0 and Kc.",
        "Analyze — schedule irrigations from allowable depletion and soil available water.",
      ],
      content: [
        { type: "heading", text: "Understanding Crop Water Needs" },
        {
          type: "paragraph",
          text: "Effective irrigation meets crop water requirements with maximum efficiency. This starts with understanding evapotranspiration (ET) — the combined water loss from soil evaporation and plant transpiration.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=e7pckUDQ9oI",
          caption: "Lecture 8 — crop water requirement.",
          summary: "Lecture 8 on crop water requirements. It explains how to estimate how much water a crop needs at different growth stages.",
        },
        {
          type: "paragraph",
          text: "Reference ET (ET0) is the water loss from a standard reference crop (grass or alfalfa) under ideal conditions. It is measured by weather stations or calculated using the Penman-Monteith equation. To get actual crop water use, multiply ET0 by a crop coefficient (Kc) that accounts for the specific crop's characteristics.",
        },
        {
          type: "paragraph",
          text: "Crop Coefficients (Kc) change through the season. For corn: Kc is 0.3 during initial growth (small plants, mostly bare soil evaporation), rises to 1.15-1.20 during mid-season (full canopy), and drops to 0.6 at maturity. This means a 50-hectare corn farm needs 3× more water during mid-season than at planting.",
        },
        {
          type: "paragraph",
          text: "Allowable Depletion (MAD): The maximum amount of soil water that can be depleted before the crop suffers stress. For most vegetables: MAD = 25-33% of available water. For field crops: MAD = 50-65%. If your soil holds 100 mm of available water per meter of root depth, and MAD is 30%, you irrigate when 30 mm has been depleted.",
        },
        {
          type: "code",
          text: "=== CROP WATER REQUIREMENT CALCULATION ===\n\nETc = ET0 × Kc\n\nExample: Mid-season corn in hot climate\n  ET0 = 6 mm/day (measured by weather station)\n  Kc = 1.15 (mid-season corn coefficient)\n  ETc = 6 × 1.15 = 6.9 mm/day\n\nFor 1 hectare: 6.9 mm × 10,000 m² = 69,000 liters/day\nFor 50 hectares: 3,450,000 liters/day = 3.45 ML/day\n\n=== CROP COEFFICIENTS (Kc) BY GROWTH STAGE ===\nCrop        Initial   Mid-Season   Late Season\nCorn:       0.3-0.5   1.15-1.20    0.50-0.60\nWheat:      0.3-0.4   1.05-1.15    0.40-0.50\nTomatoes:   0.4-0.6   1.05-1.25    0.70-0.80\nLettuce:    0.4-0.6   0.90-1.00    0.85-0.95\nSoybeans:   0.3-0.5   1.05-1.15    0.50-0.60\nCotton:     0.3-0.5   1.10-1.20    0.65-0.75\n\n=== SOIL WATER HOLDING CAPACITY ===\nSoil Type    Available Water (mm/m depth)\nSand:        50-80\nSandy loam:  100-150\nLoam:        150-200\nClay loam:   175-225\nClay:        150-200\n\nExample: 1m deep loam soil = 175 mm available water\nWith MAD 30%: Irrigate when 52.5 mm depleted\nAt 6.9 mm/day ET: Irrigation every 7.6 days\n\n=== IRRIGATION SCHEDULING METHODS ===\n1. Soil moisture monitoring (tensiometer, capacitance)\n   Trigger: -30 to -60 kPa for most crops\n2. ET-based calculation\n   Trigger: When cumulative ET = MAD threshold\n3. Calendar-based (least accurate)\n   Fixed schedule regardless of actual conditions\n4. Plant-based monitoring\n   Visual stress, pressure chamber, infrared thermometer",
        },
        {
          type: "note",
          tone: "info",
          text: "The Penman-Monteith equation (FAO-56) is the global standard for calculating ET0. Free online tools like FAO's CLIMWAT and CROPWAT allow you to calculate crop water requirements for any location using local weather data. This is the most scientifically rigorous approach to irrigation scheduling.",
        },
        {
          type: "list",
          items: [
            "ETc = ET0 × Kc (crop coefficient changes through the season)",
            "Allowable depletion: 25-33% for vegetables, 50-65% for field crops",
            "Mid-season corn needs 6.9 mm/day = 69,000 liters/ha/day",
            "Loam soil holds 150-200 mm of available water per meter depth",
            "Soil moisture monitoring (tensiometer) is more accurate than calendar scheduling",
            "FAO Penman-Monteith is the global standard for ET calculation",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "FAO Irrigation & Drainage Paper 56 - Crop Evapotranspiration",
              url: "https://www.fao.org/4/x0490e/x0490e00.htm",
              note: "The FAO-56 Penman-Monteith standard behind the ET0/Kc math in this module - global reference for computing crop water demand.",
            },
            {
              label: "CIMIS - California Irrigation Management Information System",
              url: "https://www.cimis.water.ca.gov/",
              note: "Free station-measured ETo data used to schedule irrigations from real local weather instead of calendar guesses.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Irrigation Principles Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What does evapotranspiration (ET) represent?",
              options: [
                "Combined water loss from soil evaporation and plant transpiration",
                "Water added to soil",
                "Water flowing through pipes",
                "Rainfall measurements",
              ],
              answerIndex: 0,
            },
            {
              question: "If ET0 is 6 mm/day and the crop coefficient (Kc) for mid-season corn is 1.15, what is the daily crop water requirement?",
              options: [
                "7.5 mm/day",
                "6.9 mm/day",
                "5.2 mm/day",
                "6.0 mm/day",
              ],
              answerIndex: 1,
            },
            {
              question: "What is Allowable Depletion (MAD) for most vegetables?",
              options: [
                "10-15% of available soil water",
                "80-90% of available soil water",
                "25-33% of available soil water",
                "50-65% of available soil water",
              ],
              answerIndex: 2,
            },
            {
              question: "Which method is the most accurate for irrigation scheduling?",
              options: [
                "Calendar-based fixed schedule",
                "Rainfall estimation by observation",
                "Watering when plants look wilted",
                "Soil moisture monitoring with tensiometers or capacitance probes",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Drip Irrigation Design",
      objectives: [
        "Remember — list the components of a drip system from source to emitter.",
        "Understand — explain how emitter spacing, flow, and pressure decide uniformity.",
        "Apply — design a drip block: pipe size, emitter rate, and filtration.",
        "Evaluate — judge system uniformity from pressure and flow measurements.",
      ],
      content: [
        { type: "heading", text: "Precision Water Delivery" },
        {
          type: "paragraph",
          text: "Drip irrigation delivers water directly to the plant root zone through emitters, minimizing waste. It is the most efficient irrigation method, achieving 90-95% water use efficiency when properly designed and maintained.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=U57oy5RXrz0",
          caption: "Lecture 24 — drip irrigation design.",
          summary: "Lecture 24 on drip irrigation design. It covers how to plan a drip system, including emitters, laterals, and flow rates.",
        },
        {
          type: "paragraph",
          text: "Emitter Types: Non-pressure-compensating (NPC) emitters deliver a fixed flow rate that varies with line pressure — cheaper but less uniform on slopes or long laterals. Pressure-compensating (PC) emitters maintain a constant flow rate (e.g., 2 L/hr) across a pressure range of 0.5-3.5 bar, ensuring uniform delivery on slopes and long runs. PC emitters cost 2-3× more but are essential for fields with elevation changes.",
        },
        {
          type: "paragraph",
          text: "Filtration is critical: drip emitters have tiny passages (0.5-1.2 mm) that clog easily. Sand media filters ($500-$5,000) are best for surface water (ponds, rivers). Disc filters ($100-$500) work well for cleaner well water. Screen filters ($50-$200) for municipal water. Never skip filtration — clogged emitters mean uneven irrigation, stressed crops, and costly replacements.",
        },
        {
          type: "paragraph",
          text: "System Sizing: The key hydraulic calculation is ensuring uniform flow across all emitters. Pressure variation along a lateral should stay within ±10% of the design pressure. This limits lateral length based on flow rate, diameter, and slope. For 16mm PE laterals with 2 L/hr emitters: maximum 80-100 m on flat ground, 40-60 m on moderate slopes.",
        },
        {
          type: "code",
          text: "=== DRIP SYSTEM COMPONENT SIZING ===\n\nStep 1: Calculate zone flow requirement\n  Emitter flow rate:    2 L/hr\n  Emitters per plant:   2\n  Plants per row:       100\n  Rows per zone:        10\n  Zone flow = 2 × 2 × 100 × 10 = 4,000 L/hr\n\nStep 2: Size mainline\n  Total flow (4 zones): 4 × 4,000 = 16,000 L/hr\n  Velocity limit: 1.5 m/s in mainline\n  Diameter needed: Q / (π × r² × 3600)\n  For 16,000 L/hr: 75mm (3\") mainline recommended\n\nStep 3: Size pump\n  Total flow: 16,000 L/hr\n  Pump efficiency: 85%\n  Pump capacity: 16,000 / 0.85 = 18,824 L/hr\n  Head: elevation + friction + emitter pressure\n  Typical: 20-40 m total dynamic head\n\nStep 4: Check lateral uniformity\n  16mm lateral, 2 L/hr emitters at 0.3 m spacing\n  Max lateral length (flat): 80-100 m\n  Max lateral length (slope): 40-60 m\n  Pressure variation: must be < ±10%\n\n=== FILTRATION BY WATER SOURCE ===\nSource              Filter Type       Mesh/Size   Cost\nWell water (clean): Disc or screen    120-200 mesh $50-$500\nRiver/pond water:   Sand media        150-200 mesh $500-$5,000\nMunicipal water:    Screen or disc    150 mesh     $50-$200\nRecycled water:     Sand + disc       200+ mesh   $1,000-$8,000\n\n=== DRIP SYSTEM MAINTENANCE SCHEDULE ===\nWeekly:  Check filter pressure differential (>0.5 bar = clean)\n         Verify system pressure and flow\nMonthly: Flush all laterals (open end caps, run clear water)\n         Check emitter flow with catch cans\n         Inspect and clean filters\nSeasonal: Inject acid flush (pH 2-3, 30 min) for mineral buildup\n          Chlorinate system (50 ppm, 30 min) for algae/bacteria\n          Replace clogged emitters\n          Full system pressure test",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never skip filtration on a drip system. Clogged emitters cause uneven irrigation — some plants get too much water, others too little. This leads to patchy crop growth, wasted water, and expensive emitter replacement. The $500-$5,000 filter investment protects a $5,000-$50,000 drip system.",
        },
        {
          type: "list",
          "items": [
            "Pressure-compensating emitters maintain constant flow on slopes and long runs",
            "Filtration is essential: sand media for surface water, disc for well water",
            "Maximum lateral length: 80-100 m flat, 40-60 m on slopes (16mm pipe)",
            "Pressure variation must stay within ±10% for uniform delivery",
            "Flush laterals monthly, acid flush seasonally, chlorinate annually",
            "System achieves 90-95% water use efficiency when properly maintained",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UF/IFAS HS388 - Drip-Irrigation Systems for Small Vegetable Farms",
              url: "https://ask.ifas.ufl.edu/publication/HS388",
              note: "Emitter spacing, tape flow rates and block layout worked out for real vegetable acreage - the sizing numbers this module teaches.",
            },
            {
              label: "Oregon State - An Introduction to Drip Irrigation",
              url: "https://agsci.oregonstate.edu/mes/irrigation/introduction-drip-irrigation",
              note: "How tape depth, line spacing and emitter flow must be matched to crop water needs and soil type.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Drip Irrigation Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is the water use efficiency of a well-designed drip system?",
              options: [
                "90-95%",
                "50-60%",
                "65-75%",
                "80-85%",
              ],
              answerIndex: 0,
            },
            {
              question: "Why are pressure-compensating (PC) emitters preferred on sloped fields?",
              options: [
                "They use less water per hour",
                "They maintain constant flow rate regardless of pressure variations from elevation changes",
                "They cost less than non-compensating emitters",
                "They require no filtration",
              ],
              answerIndex: 1,
            },
            {
              question: "How often should you flush all drip laterals?",
              options: [
                "Daily",
                "Never — the system is self-cleaning",
                "Monthly — open end caps and run clear water through the system",
                "Once per year",
              ],
              answerIndex: 2,
            },
            {
              question: "What filter type is best for surface water (ponds, rivers)?",
              options: [
                "Screen filters ($50-$200)",
                "No filtration needed for drip systems",
                "Coffee filter paper",
                "Sand media filters ($500-$5,000)",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Sprinkler & Micro-Irrigation Systems",
      objectives: [
        "Remember — compare sprinkler and micro-sprinkler systems.",
        "Understand — explain how pressure, spacing, and wind affect distribution.",
        "Apply — select sprinkler spacing and operating parameters for a crop.",
        "Analyze — diagnose non-uniform application and fix its cause.",
      ],
      content: [
        { type: "heading", text: "Overhead and Micro-Sprinkler Solutions" },
        {
          type: "paragraph",
          text: "Sprinkler systems simulate rainfall, spraying water over crops from above. They are ideal for large areas, turf, and crops that benefit from overhead water. Micro-sprinklers bridge the gap between sprinklers and drip.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=B2JkLOrNrzw",
          caption: "Micro-sprinkler irrigation for orchards.",
          summary: "A video on micro-sprinkler irrigation for orchards. It shows how micro-sprinklers are set up and used to water fruit trees.",
        },
        {
          type: "paragraph",
          text: "Center Pivot Irrigation: Covers 50+ million acres worldwide. A single pivot can irrigate 50-500 acres depending on arm length (130-400 m). Modern pivots use GPS guidance and variable-rate irrigation (VRI) to apply different water amounts across the field based on soil type and topography. Cost: $50,000-$200,000 per system.",
        },
        {
          type: "paragraph",
          text: "Sprinkler Efficiency: Solid-set sprinklers achieve 65-75% efficiency. Center pivots: 75-85%. Impact sprinklers are wind-sensitive — at 15+ km/h wind, efficiency drops to 50-60% due to drift and evaporation. Morning and evening irrigation (lower wind, less evaporation) improves efficiency by 10-20%.",
        },
        {
          type: "paragraph",
          text: "Micro-sprinklers deliver 20-200 L/hr through small sprinkler heads (1-3 m radius). They are ideal for orchards, nurseries, and tree crops where drip is impractical. Lower pressure requirements (0.8-1.5 bar) reduce energy costs compared to big sprinklers (2-4 bar).",
        },
        {
          type: "code",
          text: "=== SPRINKLER SYSTEM COMPARISON ===\n\nSystem              Efficiency  Coverage    Pressure  Best For\nSolid-set:          65-75%     Fixed area  2-4 bar   Gardens, turf\nTraveling gun:      60-70%     10-50 ac    4-6 bar   Temporary\nCenter pivot:       75-85%     50-500 ac   1-3 bar   Large fields\nLateral move:       70-80%     50-200 ac   2-3 bar   Rectangular\nMicro-sprinkler:    75-85%     1-3 m rad   0.8-1.5   Orchards\n\n=== CENTER PIVOT ECONOMICS ===\nSystem cost:          $50,000-$200,000\nCoverage:             50-500 acres\nAnnual operating:     $15-$30/acre\n  (energy, maintenance, labor)\nPayback period:       5-10 years\nLifespan:             20-30 years\n\nVariable-Rate Irrigation (VRI):\n  Uses soil maps + GPS to apply different\n  rates across the field\n  Water savings: 10-20% vs uniform application\n  Yield increase: 5-10% in variable soils\n  Cost add-on: $10,000-$30,000 per pivot\n\n=== WIND EFFECTS ON SPRINKLER EFFICIENCY ===\nWind Speed    Efficiency    Action\n0-5 km/h:    75-85%        Normal operation\n5-10 km/h:   70-75%        Monitor distribution\n10-15 km/h:  60-70%        Consider delaying\n15-20 km/h:  50-60%        Pause if possible\n>20 km/h:    <50%          DO NOT irrigate\n\nBest times: Early morning (5-9 AM) or\n  late evening (7-10 PM) — lowest wind,\n  lowest evaporation",
        },
        {
          type: "note",
          tone: "info",
          text: "Center pivot irrigation covers over 50 million acres worldwide and is the dominant system for large-scale row crops. Modern pivots with variable-rate irrigation (VRI) can save 10-20% water by applying different amounts based on soil variability within the field.",
        },
        {
          type: "list",
          items: [
            "Center pivot: 75-85% efficiency, covers 50-500 acres, $50K-$200K cost",
            "Wind above 15 km/h reduces sprinkler efficiency to 50-60%",
            "Micro-sprinklers: 20-200 L/hr, ideal for orchards and nurseries",
            "Variable-rate irrigation saves 10-20% water on variable soils",
            "Morning/evening irrigation improves efficiency 10-20% vs midday",
            "Sprinkler efficiency: solid-set 65-75%, pivot 75-85%, gun 60-70%",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "NDSU - Selecting a Sprinkler Irrigation System",
              url: "https://www.ndsu.edu/agriculture/extension/publications/selecting-sprinkler-irrigation-system",
              note: "System-type comparison (solid set, wheel line, center pivot) with water-application trade-offs.",
            },
            {
              label: "NC State - Stationary Sprinkler Irrigation Systems",
              url: "https://content.ces.ncsu.edu/stationary-sprinkler-irrigation-system-1",
              note: "Spacing, operating pressure and uniformity basics for stationary/micro-sprinkler layouts.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Sprinkler Systems Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How many acres can a single center pivot system cover?",
              options: [
                "50-500 acres",
                "5-10 acres",
                "20-30 acres",
                "1,000+ acres",
              ],
              answerIndex: 0,
            },
            {
              question: "At what wind speed should you pause sprinkler irrigation?",
              options: [
                "Above 15-20 km/h (efficiency drops below 50-60%)",
                "Wind does not affect sprinklers",
                "Only during thunderstorms",
                "Above 50 km/h",
              ],
              answerIndex: 0,
            },
            {
              question: "What is variable-rate irrigation (VRI)?",
              options: [
                "Alternating between drip and sprinkler",
                "Using GPS and soil maps to apply different water amounts across the field",
                "Using only variable water pressures",
                "Rotating sprinkler heads at different speeds",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the most efficient time of day to run sprinkler irrigation?",
              options: [
                "Any time — time of day does not matter",
                "Nighttime only (12-4 AM)",
                "Early morning (5-9 AM) or late evening (7-10 PM)",
                "Midday (12-2 PM)",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Surface Irrigation & Water Harvesting",
      objectives: [
        "Remember — describe surface irrigation methods and their layouts.",
        "Understand — explain how slope, soil, and stream size set basin or furrow design.",
        "Apply — design a border or furrow system with correct flow and duration.",
        "Evaluate — judge when surface irrigation efficiency can compete with pressurised systems.",
      ],
      content: [
        { type: "heading", text: "Traditional Methods & Rainwater Capture" },
        {
          type: "paragraph",
          text: "Surface irrigation (flood, furrow, basin) remains the most widely used method globally — over 80% of irrigated land uses surface methods. Combined with water harvesting techniques, these low-cost systems can be highly effective for smallholder farmers.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Ya5ikTKZgIo",
          caption: "Surface irrigation — how surface irrigation systems work.",
          summary: "A lesson on surface irrigation and how these systems work. It covers how water moves across a field and how to manage it.",
        },
        {
          type: "paragraph",
          text: "Furrow Irrigation Efficiency: Typical furrow irrigation is 40-60% efficient — significant water is lost to deep percolation at the head and runoff at the tail. Short furrows (60-120 m), proper slope (0.1-0.5%), and cutoff timing (stop inflow when water reaches 80% of furrow length) can improve efficiency to 60-70%.",
        },
        {
          type: "paragraph",
          text: "Basin Irrigation: Enclosed areas with levees that hold water. Level basins are ideal for rice and clay soils. The design is simple: level the basin, build a 15-30 cm levee, and flood to 5-10 cm depth. Basin size depends on available flow: larger basins need higher flow rates for uniform distribution.",
        },
        {
          type: "paragraph",
          text: "Rainwater Harvesting Potential: A 1,000 m² roof in a 600 mm rainfall region captures 480,000 liters/year (after 20% losses). That's enough to irrigate 0.5 hectares of vegetables for an entire season. Farm ponds ($2,000-$10,000 for 500,000-2,000,000 liters) provide water storage for dry periods.",
        },
        {
          type: "code",
          text: "=== SURFACE IRRIGATION COMPARISON ===\n\nMethod          Efficiency  Cost      Best For\nFlood:          30-50%      Very low  Rice, pasture\nFurrow:         40-60%      Low       Row crops\nBorder strip:   50-70%      Low       Alfalfa, grains\nLevel basin:    60-80%      Medium    Rice, clay soils\n\n=== FURROW IRRIGATION DESIGN ===\nFurrow length:    60-120 m (shorter = more uniform)\nFurrow spacing:   75-100 cm (matches crop row)\nSlope:            0.1-0.5% (too steep = erosion)\nFlow rate:        0.5-2.0 L/s per furrow\nCutoff timing:    Stop when water reaches 80% length\n\nImproved furrow techniques:\n  - Compact furrow (reduced infiltration at head)\n  - Surge flow (pulse irrigation reduces runoff)\n  - Straight furrows (uniform flow)\n  - Tailwater recovery (reuse runoff)\n\n=== RAINWATER HARVESTING CALCULATIONS ===\n1,000 m² roof × 600 mm rainfall = 600,000 liters\n  After losses (20%): 480,000 liters/year\n\n480,000 liters ÷ 5,000 L/ha/day = 96 irrigation days\n  On 0.5 ha: 48 irrigation days\n  On 0.25 ha: 96 irrigation days (full season)\n\n=== FARM POND ECONOMICS ===\nSize             Cost         Water Stored   Coverage\nSmall (500K L):  $2,000-$5K  500,000 L      0.5 ha\nMedium (1ML):     $5,000-$10K 1,000,000 L    1.0 ha\nLarge (5ML):      $15,000-$30K 5,000,000 L   5.0 ha\n\nPayback: Saves $200-$500/ha/year in pumping costs\n  and provides insurance against drought",
        },
        {
          type: "note",
          tone: "info",
          text: "Over 80% of irrigated land globally uses surface methods. While less efficient than drip or sprinkler, surface irrigation is the lowest-cost option and can be highly effective with proper design — short furrows, proper slope, and correct cutoff timing can improve efficiency from 40% to 70%.",
        },
        {
          type: "list",
          items: [
            "Over 80% of global irrigated land uses surface methods (flood, furrow, basin)",
            "Short furrows (60-120 m) and proper cutoff timing improve furrow efficiency to 60-70%",
            "Rainwater harvesting: 1,000 m² roof captures 480,000 liters/year in 600mm rainfall region",
            "Farm ponds provide drought insurance and reduce pumping costs $200-$500/ha/year",
            "Level basins (60-80% efficient) are ideal for rice and clay soils",
            "Surface irrigation is the lowest-cost option for smallholder farmers",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Oklahoma State - Surface Irrigation Systems",
              url: "https://extension.okstate.edu/fact-sheets/surface-irrigation-systems",
              note: "Furrow vs basin vs border: where each wins, and the management costs of each method.",
            },
            {
              label: "FAO - Surface Irrigation Design (chapter)",
              url: "https://www.fao.org/4/t0231e/t0231e04.htm",
              note: "Design variables that make surface irrigation efficient: stream size, field length, slope and cutoff time.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Surface Irrigation Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much water can a 1,000 m² roof harvest in a 600mm rainfall region?",
              options: [
                "60,000 liters",
                "1,000,000 liters",
                "600 liters",
                "480,000 liters (after 20% losses)",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the typical efficiency of furrow irrigation?",
              options: [
                "40-60% (improvable to 60-70% with good management)",
                "90-95%",
                "100%",
                "10-20%",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the correct cutoff timing for furrow irrigation?",
              options: [
                "Keep water running continuously",
                "Stop inflow when water reaches 80% of furrow length",
                "Run water until the entire furrow overflows",
                "Stop when water reaches 20% of furrow length",
              ],
              answerIndex: 1,
            },
            {
              question: "What slope range is optimal for furrow irrigation?",
              options: [
                "0% (perfectly level)",
                "15-20%",
                "0.1-0.5% (too steep causes erosion)",
                "5-10%",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Smart Irrigation & Automation",
      objectives: [
        "Remember — list the components of an automated irrigation controller.",
        "Understand — explain how sensors and weather data automate scheduling.",
        "Apply — configure a controller with soil-moisture or ET triggers.",
        "Evaluate — judge the reliability of automated decisions versus manual checks.",
      ],
      content: [
        { type: "heading", text: "Technology-Driven Water Management" },
        {
          type: "paragraph",
          text: "Smart irrigation uses sensors, weather data, and automation to apply the right amount of water at the right time. This precision approach can reduce water use by 20-40% while improving crop yields.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Ulf8E1XnhgI",
          caption: "Five smart irrigation systems for modern farming.",
          summary: "A roundup of five smart irrigation systems for modern farming. It shows the tools used to schedule and control irrigation automatically.",
        },
        {
          type: "paragraph",
          text: "Soil Moisture Sensors: Tensiometers measure soil water tension in kilopascals (kPa). -10 kPa = saturated, -30 kPa = field capacity (ideal for most crops), -60 kPa = moderate stress, -100 kPa = severe stress, -1,500 kPa = permanent wilting point. Capacitance sensors measure volumetric water content (VWC) — 20-30% VWC is ideal for most soils.",
        },
        {
          type: "paragraph",
          text: "ET-Based Controllers: These weather-driven systems calculate daily crop water use from temperature, humidity, wind, and solar radiation data. They automatically adjust irrigation schedules — watering less on cool, cloudy days and more during hot, windy periods. Studies show 15-30% water savings compared to timer-based schedules.",
        },
        {
          type: "paragraph",
          text: "IoT Automation: Remote valve control via smartphone, real-time pressure and flow monitoring, automatic leak detection, and integration with weather forecasts for predictive scheduling. A basic IoT system (valve controller + flow meter + soil sensor) costs $500-$2,000 and pays back in 1-2 seasons through water and labor savings.",
        },
        {
          type: "code",
          text: "=== SOIL MOISTURE SENSOR GUIDE ===\n\nTensiometer Readings (kPa):\n  0 to -10:    Saturated — too wet, risk of root rot\n  -10 to -30:  Field capacity — ideal for most crops\n  -30 to -60:  Moderate — acceptable, monitor closely\n  -60 to -100: Stress — irrigate soon\n  -100 to -300: Severe stress — irrigate immediately\n  -1,500:      Permanent wilting point — crop damage\n\nTrigger point for most vegetables: -30 to -50 kPa\nTrigger point for field crops:     -50 to -80 kPa\n\nCapacitance Sensor Readings (VWC%):\n  Sand:    5-10% dry, 15-20% optimal, >25% saturated\n  Loam:    15-20% dry, 25-35% optimal, >40% saturated\n  Clay:    25-30% dry, 35-45% optimal, >50% saturated\n\n=== SMART IRRIGATION ROI ===\nInvestment:\n  Soil sensors (4):        $200-$800\n  Valve controller:         $300-$1,000\n  Flow meter:               $100-$300\n  Weather station:          $200-$500\n  Total:                    $800-$2,600\n\nAnnual savings:\n  Water savings (25%):      $500-$2,000\n  Energy savings (pumping): $200-$800\n  Labor savings:            $300-$1,000\n  Yield improvement (5-10%): $500-$2,000\n  Total annual benefit:     $1,500-$5,800\n\nPayback period: 3-12 months\n\n=== EQIP COST-SHARE (US) ===\nProgram: Environmental Quality Incentives Program\n  Cost-share: 50-75% of installation cost\n  Eligible: Soil moisture sensors, smart controllers,\n    automated valves, weather-based systems\n  Max payment: $450,000 over contract life\n  Application: Through local NRCS office",
        },
        {
          type: "note",
          tone: "info",
          text: "The USDA EQIP program offers 50-75% cost-share for installing smart irrigation systems in the US. A $2,000 sensor system could cost you only $500-$1,000 after reimbursement. Contact your local NRCS office to apply.",
        },
        {
          type: "list",
          items: [
            "Tensiometer trigger: -30 to -50 kPa for vegetables, -50 to -80 kPa for field crops",
            "ET-based controllers save 15-30% water vs timer-based schedules",
            "Basic IoT irrigation system: $800-$2,600, pays back in 3-12 months",
            "Smart irrigation reduces water use 20-40% while improving yields",
            "USDA EQIP offers 50-75% cost-share for smart irrigation in the US",
            "Capacitance sensors measure VWC: 25-35% optimal for loam soils",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "UF/IFAS AE442 - Smart Irrigation Controllers",
              url: "https://ask.ifas.ufl.edu/publication/AE442",
              note: "How ET-based and soil-moisture controllers decide when to irrigate, with measured water savings.",
            },
            {
              label: "EPA WaterSense - Soil Moisture-Based Irrigation Controllers",
              url: "https://www.epa.gov/watersense/soil-moisture-based-irrigation-controllers",
              note: "How sensor-based controllers override schedules and earn WaterSense certification.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Smart Irrigation Quiz",
          passPercent: 70,
          questions: [
            {
              question: "How much can smart irrigation reduce water use?",
              options: [
                "5-10%",
                "10-15%",
                "60-80%",
                "20-40%",
              ],
              answerIndex: 3,
            },
            {
              question: "At what tensiometer reading should you irrigate most vegetables?",
              options: [
                "-30 to -50 kPa",
                "0 to -10 kPa",
                "-100 to -300 kPa",
                "-1,500 kPa",
              ],
              answerIndex: 0,
            },
            {
              question: "How quickly does a basic $2,000 smart irrigation system pay for itself?",
              options: [
                "Only after government subsidies are applied",
                "3-12 months through water, energy, labor, and yield savings",
                "10-15 years",
                "Never — it is a cost with no return",
              ],
              answerIndex: 1,
            },
            {
              question: "What percentage of smart irrigation installation costs does the USDA EQIP program cover?",
              options: [
                "100%",
                "EQIP does not cover irrigation systems",
                "50-75%",
                "10-20%",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Pumping, Energy & Whole-System Performance",
      objectives: [
        "Remember — list the components that consume energy in an irrigation system.",
        "Understand — explain how flow and total dynamic head set pump energy cost.",
        "Apply — compute the energy cost per cubic metre delivered for a system.",
        "Evaluate — judge where an audit would find the biggest savings on a farm.",
      ],
      content: [
        { type: "heading", text: "Where Irrigation Money Goes" },
        {
          type: "paragraph",
          text: "After labour, energy is usually the largest operating cost of a pumped irrigation scheme — and it is the cost most farmers never measure. Two numbers decide it. Flow is the volume the system must deliver in the peak week, which comes straight from your crop water requirement work. Total dynamic head (TDH) is the total resistance the pump must overcome: the vertical lift from water source to the highest point, plus friction losses in pipes, fittings, and filters, plus the operating pressure required at the emitters. Power needed in kilowatts is roughly flow (litres/second) × TDH (metres) divided by 102 × pump efficiency.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=S80ob2j41RA",
          caption: "How to calculate total dynamic head for a pump — lift, friction and pressure.",
          summary: "A tutorial on calculating total dynamic head for a pump. It explains lift, friction loss, and pressure and how they add up for a pumping system.",
        },
        {
          type: "paragraph",
          text: "Friction is the hidden tax. Losses grow with pipe length and with the square of the flow velocity — double the velocity and the friction loss quadruples. That makes undersized pipes the most common silent energy waste in irrigation: a 50 mm pipe pushing 3 L/s loses far more head per metre than a 63 mm pipe doing the same job. Practical rules: keep velocity below about 1.5 m/s in suction lines and 1.8-2.0 m/s in delivery mains, and count filter losses (screen 2-5 m, disc 3-7 m, media 5-10 m) in the head calculation. Match the pump to the system: a pump that runs far from its best-efficiency point wastes 10-30% of the energy it draws, and a single big pump idling to serve a small flow is the classic example.",
        },
        {
          type: "paragraph",
          text: "The whole-system audit is simple and pays for itself. Measure flow with a flow meter or bucket test, read pressure at the pump and at the far end of the line, and compute energy per cubic metre delivered (kWh/m³) — a useful benchmark for any scheme is roughly 0.2-0.4 kWh/m³ per 30 m of head at good efficiency. Then chase the gaps: a pressure drop between two points that should not exist points to a leak, a worn impeller, or a clogged filter; pressure that is too high at the emitters is wasted energy and causes misting losses. Typical audits find 10-30% savings through pipe upgrades, pump trimming or replacement, filter maintenance, pressure regulation, and pumping during off-peak tariff hours.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Never run a pump dry and never throttle a pump by partially closing its delivery valve for long periods — both damage the pump and waste energy. Size the pump to the system, protect it with a pressure switch or variable-speed drive, and log run hours and energy use so a failing pump announces itself on the electricity bill before it fails in the field.",
        },
        {
          type: "code",
          text: "=== PUMP SIZING QUICK CALCULATION ===\n\nPower (kW) = Flow (L/s) x TDH (m) / (102 x efficiency)\n\nExample:\n  Flow required: 20 L/s (peak week demand)\n  TDH:           40 m (lift 25 + friction 8 + filter 3 + pressure 4)\n  Pump efficiency: 65% (0.65)\n  Power = 20 x 40 / (102 x 0.65) = 12.1 kW\n\n  Run time: 1,800 hours/year\n  Energy:   12.1 kW x 1,800 h = 21,800 kWh/year\n  At $0.12/kWh: $2,600/year energy cost\n  At $0.08/kWh (off-peak): $1,740/year - save 33%\n\n=== SYSTEM AUDIT CHECKLIST ===\n[ ] Measure flow at pump and at field end\n[ ] Record pressure at pump, filter, and far end\n[ ] Compute kWh per m3 delivered - compare over time\n[ ] Check pipe velocities (<1.5 m/s suction, <2 m/s delivery)\n[ ] Clean or backflush filters and log the pressure drop\n[ ] Look for leaks, worn impellers, throttled valves\n[ ] Review tariff: can pumping move to off-peak hours?\n[ ] Confirm pump operates near its best-efficiency point\n\nTypical audit savings: 10-30% of energy cost",
        },
        {
          type: "list",
          items: [
            "Energy cost is set by flow, total dynamic head, and pump efficiency.",
            "Friction losses rise with the square of velocity - undersized pipes waste energy silently.",
            "Power (kW) = flow (L/s) x TDH (m) / (102 x efficiency).",
            "A pump running far from its best-efficiency point wastes 10-30% of energy.",
            "A whole-system audit typically finds 10-30% savings in pipes, pumps, and scheduling.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Nebraska CropWatch - Is Your Pumping Plant Doing All It Can?",
              url: "https://cropwatch.unl.edu/your-pumping-plant-doing-all-it-can/",
              note: "Field pump tests consistently find 14% average energy savings from simple adjustments.",
            },
            {
              label: "K-State MF2360 - Comparing Irrigation Energy Costs",
              url: "https://bookstore.ksre.ksu.edu/download/comparing-irrigation-energy-costs_MF2360",
              note: "The Nebraska Pumping Plant Criteria as the common yardstick for comparing energy sources and plants.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Pumping & Energy Quiz",
          passPercent: 70,
          questions: [
            {
              question: "What is total dynamic head (TDH)?",
              options: [
                "The depth of the well",
                "The maximum pressure a pipe can carry",
                "The height of the water tower only",
                "Vertical lift plus friction losses plus operating pressure at the emitters",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is an undersized delivery pipe an energy problem?",
              options: [
                "Friction loss rises with the square of velocity, wasting head and energy",
                "It makes the pump run slower",
                "It is cheaper to install but bursts often",
                "It restricts flow below the crop requirement",
              ],
              answerIndex: 0,
            },
            {
              question: "A 12 kW pump running 1,800 hours per year uses approximately how much energy?",
              options: [
                "2,180 kWh",
                "12,000 kWh",
                "21,800 kWh",
                "218,000 kWh",
              ],
              answerIndex: 2,
            },
            {
              question: "A pressure drop between two points where none should exist most likely indicates:",
              options: [
                "Higher than expected efficiency",
                "A leak, worn impeller, or clogged filter",
                "The pump is oversized",
                "Cooler water temperatures",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
