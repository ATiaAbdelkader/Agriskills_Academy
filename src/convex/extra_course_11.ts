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

export const extraCourse11: ExtraCourse = {
  category: "Innovative & Specialty Farming",
  title: "Greenhouse & Protected Cropping",
  description:
    "Run a greenhouse like a control system: climate, water, light and pests under one roof — and a plan for each.",
  priceCents: 0,
  durationMinutes: 26,
  order: 11,
  instructor: "Dr. Nia Okonkwo",
  instructorTitle: "Protected Cropping Specialist",
  modules: [
    {
      title: "Why grow under cover",
      objectives: [
        "Remember — list the main types of protected structures and what each one protects against.",
        "Understand — explain how a cover changes temperature, light, and humidity compared with open field.",
        "Apply — choose a structure type for a given crop, climate, and budget.",
        "Evaluate — judge when the extra cost of a cover is repaid by yield, quality, and season gains.",
      ],
      content: [
        {
          type: "paragraph",
          text: "A greenhouse is a machine for making the season longer and the weather smaller. Structure, covering, vents, heating and irrigation work as one system — and the operator is the control loop. Understand the system, and every module after this one is a dial you can turn.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=peKuQovaL2E",
          caption: "Why greenhouse growers automate climate — JM Fortier.",
          summary: "A market gardener explains why greenhouse growers automate climate control. It shows how a controlled environment protects crops and improves quality.",
        },
        {
          type: "paragraph",
          text: "Protected cropping pays for itself through three mechanisms: season extension (harvesting weeks or months ahead of field competitors), quality control (uniform size, colour, and shelf life command premium prices), and yield intensity (higher plant density with controlled nutrition delivers 3-10× the yield per square metre compared to open field production of the same crop).",
        },
        {
          type: "paragraph",
          text: "The trade-off is complexity. Outside, the atmosphere handles ventilation, rain, and temperature naturally. Inside, every one of those services costs money — structure depreciation, heating fuel, fans, shade cloth, sensors, and labour. The operator's job is making sure each input delivers more value than its cost.",
        },
        {
          type: "list",
          items: [
            "Protected cropping extends the growing season and compresses weather risk.",
            "Everything — climate, water, light — is one interdependent system.",
            "The operator is the control loop: observe, decide, adjust, repeat.",
            "Small mistakes under cover compound faster than outside because conditions concentrate.",
            "Payback comes from season extension, quality premium, and yield intensity.",
          ],
        },
        {
          type: "note",
          tone: "info",
          text: "Start with the simplest structure you can run well: a well-managed polytunnel beats a neglected glasshouse every time. Scale up only after the basics are routine.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Penn State Extension - High Tunnel Production",
              url: "https://extension.psu.edu/high-tunnel-production/",
              note: "Why covered growing pays: season extension, quality premiums, structure types and single- versus double-layer coverings.",
            },
            {
              label: "eOrganic - Introduction to High Tunnels",
              url: "https://eorganic.org/pages/18358/introduction-to-high-tunnels",
              note: "The low-tech end of the protected-cropping spectrum - ventilation, covering and what a structure can and cannot control.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Under cover",
          passPercent: 70,
          questions: [
            {
              question: "What does a greenhouse fundamentally do?",
              options: [
                "Makes the season longer and the weather smaller",
                "Replaces the sun",
                "Removes all pests automatically",
                "Grows plants without water",
              ],
              answerIndex: 0,
            },
            {
              question: "Who is the control loop in a greenhouse?",
              options: [
                "No one — it runs itself",
                "The operator — observe, decide, adjust, repeat",
                "The thermostat alone",
                "The crop itself",
              ],
              answerIndex: 1,
            },
            {
              question: "Why do small mistakes compound faster under cover?",
              options: [
                "Only in winter does this happen",
                "The covering amplifies mistakes magically",
                "Conditions concentrate and pathogens spread without weather break",
                "They do not — greenhouses are forgiving",
              ],
              answerIndex: 2,
            },
            {
              question: "Which of these is NOT a payback mechanism for protected cropping?",
              options: [
                "Season extension and early harvest premium",
                "Higher yield per square metre",
                "Uniform quality commanding premium prices",
                "Eliminating all labour costs",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Temperature & humidity",
      objectives: [
        "Remember — state the target day and night temperature ranges for common greenhouse crops.",
        "Understand — explain how humidity drives disease pressure under cover.",
        "Apply — use ventilation and heating to hold a target temperature–humidity window.",
        "Analyze — diagnose why condensation forms on the crop and which diseases follow it.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Plants transpire, and transpiration fills the air with water. Temperature and humidity move together: heat the air and humidity drops, vent and it drops further. Keep the two in balance — hot and humid is the fastest route to disease under cover.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mjuNOhciJ1Q",
          caption: "Greenhouse climate controls: temperature and humidity.",
          summary: "An overview of greenhouse climate controls for temperature and humidity. It shows how sensors and vents work together to keep conditions stable.",
        },
        {
          type: "paragraph",
          text: "Vapour Pressure Deficit (VPD) is the real metric, not raw humidity. VPD measures the drying power of the air — it integrates temperature and humidity into one number that predicts transpiration. Target 0.8-1.2 kPa during the day for most crops: below 0.6 the air is too still (disease risk), above 1.4 plants close stomata and stop growing.",
        },
        {
          type: "paragraph",
          text: "Day-night temperature differential (DIF) controls plant stretch: positive DIF (warm day, cool night) stretches internodes; negative DIF (cool day, warm night) compresses them. Many growers use a morning temperature drop (DROP) — cooling the house for the first two hours of light — to control height without chemical growth regulators.",
        },
        {
          type: "paragraph",
          text: "Condensation forms when surface temperature drops below the dew point of the air inside. The covering is the coldest surface at dawn — if it drips, overnight ventilation was insufficient. Fixes: improve ridge ventilation, install thermal screens that stay closed at night (reducing the cold surface area), or heat slightly during the coldest hours.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Hot plus humid is the disease recipe. If condensation forms on the covering at dawn, yesterday's ventilation was not enough. Botrytis and powdery mildew both exploit this window.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "e-GRO - Electronic Grower Resources Online",
              url: "https://www.e-gro.org/",
              note: "Free alerts and articles from 20+ universities on greenhouse climate, humidity and crop response - sign up and read the archive.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Climate",
          passPercent: 70,
          questions: [
            {
              question: "What is VPD and why does it matter more than raw humidity?",
              options: [
                "Vapour Pressure Deficit — integrates temp and humidity into one transpiration-driving number",
                "Ventilation Pressure Device — measures fan speed",
                "Variable Plant Density — counts plants per m²",
                "Very Precise Dosing — measures nutrient concentration",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the fastest route to disease under cover?",
              options: [
                "Dark and cool conditions",
                "Hot and humid conditions with poor ventilation",
                "Cold and dry conditions",
                "Bright and well-ventilated conditions",
              ],
              answerIndex: 1,
            },
            {
              question: "Condensation on the covering at dawn means:",
              options: [
                "Heating is operating correctly",
                "Nothing at all — it is normal",
                "Overnight ventilation was insufficient — disease risk is elevated",
                "The crop is perfectly healthy",
              ],
              answerIndex: 2,
            },
            {
              question: "What does a negative DIF (cool day, warm night) do to plant growth?",
              options: [
                "Stretches plants taller",
                "Has no effect on growth",
                "Kills the crop",
                "Compresses internodes — controls height",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Water & fertigation",
      objectives: [
        "Remember — recall how fertigation differs from plain irrigation.",
        "Understand — explain why growing media need more frequent feeding than field soil.",
        "Apply — schedule fertigation events by crop stage and drain percentage.",
        "Evaluate — interpret EC and pH readings and decide whether to adjust the feed.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Under cover, every drop is scheduled. Drip lines deliver water and nutrients together — fertigation — and the crop reads the EC and pH of that mix all day long. Measure EC and pH of the feed at least daily, and flush the lines when salts climb.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9515Gge54qg",
          caption: "Automating the environment — the control loop behind watering and feeding.",
          summary: "A look at how a grower automates the greenhouse environment. It explains the control loop behind watering and feeding plants.",
        },
        {
          type: "paragraph",
          text: "Drain percentage tells you whether you are over- or under-watering: collect drain water from the base of the growing medium. 10-30% drain is healthy — it flushes accumulated salts below the root zone. Below 5% means salts are building; above 40% wastes water and nutrients through leaching.",
        },
        {
          type: "paragraph",
          text: "Growing media matter enormously in controlled environments. Coco coir holds water well but buffers pH poorly; rockwool is inert and precise but offers zero buffering; perlite drains fast and suits high-frequency irrigation. Match the medium to your irrigation capacity: drip systems with rockwool need frequent small pulses; flood-and-drain suits coco coir.",
        },
        {
          type: "code",
          prompt: true,
          text: "fertigation --bay-2 --morning\n[ok] ec      1.8 mS/cm (target 1.6–2.0)\n[ok] ph      6.1     (target 5.8–6.3)\n[ok] feed    04:00–06:30 · drip\n[warn] ec rising — flush lines tonight",
        },
        {
          type: "note",
          tone: "info",
          text: "Recirculating systems save 30-50% of water but concentrate pathogens and sodium over time. Run UV sterilization on the return line and replace the reservoir every 2-4 weeks in small systems.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Ohio CEA Center - Fertigation",
              url: "https://ohceac.osu.edu/CEBPI-Fertigation",
              note: "Fertilizer injectors, drip systems and the EC, pH and drain-volume checks that keep the feed on target.",
            },
            {
              label: "Purdue Extension HO-251 - Commercial Greenhouse and Nursery Production",
              url: "https://extension.purdue.edu/extmedia/HO/HO-251-W.pdf",
              note: "Greenhouse production basics including the pH and EC tracking routine that prevents nutrient problems before they show.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Fertigation",
          passPercent: 70,
          questions: [
            {
              question: "What does fertigation deliver?",
              options: [
                "Water and nutrients together through a drip system",
                "Only water through overhead sprinklers",
                "Only fertilizer as a dry broadcast",
                "Carbon dioxide to the leaf surface",
              ],
              answerIndex: 0,
            },
            {
              question: "The sample readout flags rising EC. What does this indicate?",
              options: [
                "Nothing — rising EC is always good",
                "Salt accumulation — flush the lines to prevent root damage",
                "Nutrient depletion — add more fertilizer immediately",
                "The pump is broken",
              ],
              answerIndex: 1,
            },
            {
              question: "What is a healthy drain percentage range for drip-irrigated media?",
              options: ["Drain percentage is not measured", "0-2%", "10-30%", "50-70%"],
              answerIndex: 2,
            },
            {
              question: "Which growing medium offers the least pH buffering?",
              options: [
                "All media buffer equally",
                "Coco coir",
                "Perlite",
                "Rockwool — it is inert",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Light & season planning",
      objectives: [
        "Remember — recall the light-limiting seasons for crops under cover.",
        "Understand — explain how light levels set the crop calendar under cover.",
        "Apply — plan a planting calendar that matches crops to the natural light curve.",
        "Analyze — compare two crops and decide which fits the low-light window best.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Light drives everything: photosynthesis, temperature, and what the crop is willing to flower or fruit. Plan the season around the light curve, not the calendar — sow for the light that will arrive, and shade or screen when summer light tops what the crop can use.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=y_INtqeIRtc",
          caption: "Walking through a full greenhouse climate setup.",
          summary: "A walkthrough of a full greenhouse climate control setup. It shows the equipment and settings used to manage temperature, humidity, and light.",
        },
        {
          type: "paragraph",
          text: "Daily Light Integral (DLI) measures total photons received per day in mol/m² — this determines yield potential. Tomatoes need 20-30+ mol/m²/day for high production; lettuce tolerates 12-17 mol; herbs manage 10-14 mol. Below these thresholds, growth slows, fruit quality drops, and days to harvest lengthen dramatically.",
        },
        {
          type: "paragraph",
          text: "Supplemental lighting makes economic sense when DLI falls below crop thresholds for extended periods. LED fixtures deliver 2.5-3.0 µmol/joule — roughly double the efficiency of HPS. The payback math: compare the electricity cost per mol delivered against the value of additional production during the dark months.",
        },
        {
          type: "list",
          items: [
            "Daily Light Integral (DLI) determines yield potential — measure it, do not guess.",
            "Sow for the light that will arrive at flowering, not the light today.",
            "Summer light above the crop's capacity needs shading or screening.",
            "Long-day and short-day crops respond to photoperiod — plan accordingly.",
            "LEDs at 2.5-3.0 µmol/joule offer the best supplemental lighting payback.",
          ],
        },
        {
          type: "note",
          tone: "warn",
          text: "Shade cloth rated by percentage of light blocked: 30% for heat-sensitive crops in peak summer, 50% for shade-loving species. Remove or retract shade in winter when every photon counts.",
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MSU Floriculture - Daily light integral defined",
              url: "https://www.canr.msu.edu/resources/daily_light_integral_defined",
              note: "What DLI is, the 10-12 mol·m-2·d-1 target minimum inside a greenhouse, and why quality tracks average light.",
            },
            {
              label: "MSU Floriculture - Increasing the daily light integral",
              url: "https://www.canr.msu.edu/resources/increasing-dli",
              note: "How to raise delivered light - glazing, cleaning, spacing and supplemental lighting - for darker-season crops.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Light",
          passPercent: 70,
          questions: [
            {
              question: "What unit measures total daily photon delivery to the crop?",
              options: [
                "Daily Light Integral (DLI) in mol/m²/day",
                "Lux — for human eye comfort",
                "Kelvin — colour temperature of bulbs",
                "Pascals — atmospheric pressure",
              ],
              answerIndex: 0,
            },
            {
              question: "When summer light exceeds the crop's capacity:",
              options: [
                "Do nothing — extra light never hurts",
                "Apply shade cloth and retract it in winter",
                "Remove the greenhouse covering entirely",
                "Add more fertilizer to compensate",
              ],
              answerIndex: 1,
            },
            {
              question: "Why plan sowing around the light curve?",
              options: [
                "Light does not actually matter for growth",
                "To confuse competing growers",
                "To ensure adequate light arrives at the crop's critical flowering stage",
                "Because the calendar is always wrong about dates",
              ],
              answerIndex: 2,
            },
            {
              question: "At what DLI range do tomatoes begin to produce well commercially?",
              options: ["DLI does not affect tomatoes", "5-8 mol/m²/day", "10-12 mol/m²/day", "20-30+ mol/m²/day"],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Pests & disease under cover",
      objectives: [
        "Remember — list the pests and diseases that thrive under cover.",
        "Understand — explain why an enclosed space accelerates pest build-up.",
        "Apply — run a weekly scouting and biocontrol routine inside the structure.",
        "Evaluate — choose between biocontrol and chemical control for a specific outbreak.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Under cover, a pest population doubles faster than outside — warmth and no rain give it a head start. Walk the crop twice a week, check the undersides of leaves, and act on the first hotspot. Integrated pest management means beneficials first, sprays only when thresholds say so.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=vQGp9HPdTvU",
          caption: "Greenhouse pest exclusion — scouting and insect monitoring to catch pests early.",
          summary: "A University of Florida IFAS video on greenhouse pest exclusion. It shows how scouting and insect monitoring catch pests early.",
        },
        {
          type: "paragraph",
          text: "Prevention beats treatment: screen vents with insect mesh (22×22 mesh stops thrips and whitefly; 16×16 mesh is adequate for larger pests), install sticky traps at canopy height (one per 20 m² as a monitoring baseline), and quarantine new plant material for a week before introducing it to the main house.",
        },
        {
          type: "paragraph",
          text: "Common greenhouse pests and their biological controls: whitefly → Encarsia formosa parasitic wasp; two-spotted spider mite → Phytoseiulus persimilis predatory mite; thrips → Amblyseius cucumeris predatory mite plus Steinernema feltiae nematode for larvae in the substrate; aphids → Aphidius colemani parasitic wasp plus ladybird larvae.",
        },
        {
          type: "paragraph",
          text: "Disease management under cover depends on humidity control above all else. Botrytis (grey mould) requires free moisture or very high humidity to infect — keep VPD above 0.6 kPa and remove dead plant material promptly. Powdery mildew thrives at high humidity but dry leaf surfaces — it paradoxically benefits from occasional leaf wetting to wash spores off.",
        },
        {
          type: "list",
          items: [
            "Warmth and shelter let pests multiply faster under cover than in open fields.",
            "Walk twice a week and check leaf undersides — early detection is everything.",
            "Act on the first hotspot immediately — do not wait for the whole house.",
            "Beneficials first; chemical sprays only when monitoring thresholds are exceeded.",
            "Screen all vents and quarantine new material before introduction.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "OSU Extension - IPM: Scouting and Monitoring for Pests in Commercial Greenhouses",
              url: "https://extension.okstate.edu/fact-sheets/ipm-scouting-and-monitoring-for-pests-in-commercial-greenhouses",
              note: "Sticky-trap placement, checking cadence and the record-keeping that turns a walk into a decision.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Pests under cover",
          passPercent: 70,
          questions: [
            {
              question: "Why do pests multiply faster under cover?",
              options: [
                "Warmth, shelter, and absence of rain accelerate reproduction",
                "They are attracted to plastic by colour",
                "They do not — it is a myth",
                "The greenhouse lights confuse predators instead",
              ],
              answerIndex: 0,
            },
            {
              question: "How often should you walk the crop for pest scouting?",
              options: [
                "Never — beneficial insects handle everything",
                "Twice a week — check undersides of leaves",
                "Once per season during harvest",
                "Only when visible damage appears",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the biological control for whitefly?",
              options: [
                "Increasing temperature to 40°C",
                "Removing all plants temporarily",
                "Encarsia formosa parasitic wasp",
                "Rotenone dusting",
              ],
              answerIndex: 2,
            },
            {
              question: "Botrytis (grey mould) requires which condition to infect?",
              options: [
                "Dry, well-ventilated conditions",
                "UV light exposure",
                "Soil-borne bacteria present",
                "Free moisture or very high humidity on plant surfaces",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Structures & maintenance",
      objectives: [
        "Remember — list the structural parts that need seasonal checks.",
        "Understand — explain how a failing cover or vent undermines climate control.",
        "Apply — complete a pre-season inspection and fix list for the structure.",
        "Create — design a seasonal maintenance calendar for the greenhouse.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The structure is the climate machine's housing, and it needs a routine. Clean the covering for light, check vents and fans, calibrate sensors, and fix small leaks before they become big ones. A well-maintained house is cheaper to run and easier to control.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NtnV_gviDfY",
          caption: "DIY smart greenhouse control unit — the essential components explained.",
          summary: "A DIY guide to building a smart greenhouse control unit. It explains the main components and what each one does.",
        },
        {
          type: "paragraph",
          text: "Light transmission drops 1-2% per month of uncleaned covering in dusty climates. Over a six-month summer, that accumulates to 6-12% less light — equivalent to losing an entire hour of midday sun. Clean polyethylene with mild soapy water and a soft brush; glass houses benefit from annual external wash. The investment in cleaning consistently pays for itself in yield.",
        },
        {
          type: "paragraph",
          text: "Ventilation hardware has failure modes that are invisible until they are catastrophic: bent louvers that do not close fully, fan belts that slip under load, insect screens that block airflow when clogged with dust. Inspect every mechanical component at the start of each season with the same discipline you would inspect a vehicle before a long journey.",
        },
        {
          type: "paragraph",
          text: "Sensor calibration is the hidden maintenance task that most operators skip until the crop tells them something is wrong — by which time weeks of decisions were based on incorrect data. Budget two calibration checks per season minimum: early spring before the main crop goes in, and mid-season after the house has been running hot and humid for months.",
        },
        {
          type: "note",
          tone: "info",
          text: "Calibrate sensors at least twice a season — a drifting temperature sensor quietly rewrites your whole climate strategy, and the crop pays for it with inconsistent growth and disease pressure.",
        },
        {
          type: "list",
          items: [
            "Clean the covering regularly — 1-2% light loss per month of dust accumulation.",
            "Inspect vents, fans, and louvers mechanically at the start of each season.",
            "Check insect screens for dust buildup that blocks airflow.",
            "Calibrate temperature, humidity, and EC/pH sensors at least twice per season.",
            "Fix small leaks and structural damage immediately — they worsen under weather load.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "OSU Extension - High Tunnels",
              url: "https://extension.okstate.edu/fact-sheets/high-tunnels",
              note: "Structure types, siting and the seasonal maintenance routine that keeps the covering and frame sound.",
            },
          ],
        },
        {
          type: "quiz",
          title: "Maintenance",
          passPercent: 70,
          questions: [
            {
              question: "How much light transmission can be lost to an uncleaned covering over six months?",
              options: [
                "6-12% — equivalent to losing an hour of midday sun",
                "50% — covering becomes opaque",
                "Zero — dirt does not block light",
                "1-2% total — negligible",
              ],
              answerIndex: 0,
            },
            {
              question: "What does a drifting sensor do to greenhouse management?",
              options: [
                "Only matters in winter — irrelevant in summer",
                "Quietly rewrites climate decisions based on incorrect data",
                "Beeps loudly to alert the operator",
                "Fixes itself over time",
              ],
              answerIndex: 1,
            },
            {
              question: "When should sensors be calibrated?",
              options: [
                "Never — factory calibration is permanent",
                "Only after a visible crop failure",
                "At least twice a season — spring and mid-season",
                "Once a decade during major renovations",
              ],
              answerIndex: 2,
            },
            {
              question: "Why inspect fan belts and vent louvers mechanically?",
              options: [
                "They rarely break — inspection is optional",
                "Only the electrician needs to check them",
                "They self-adjust automatically",
                "They fail silently and compromise climate control under load",
              ],
              answerIndex: 3,
            },
          ],
        },
      ],
    },
  ],
};
