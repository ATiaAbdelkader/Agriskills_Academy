#!/usr/bin/env node
/**
 * Adds quiz content blocks to course modules that don't have quizzes.
 * Reads each course file, finds modules without quizzes, and adds one.
 * Run: node src/lib/add-quizzes.js
 */

const fs = require('fs');
const path = require('path');

// Each course maps to an array of module quiz arrays
// Each inner array = questions for that module
const courseQuizzes = {
  44: [
    // Module 0: Aquaponics Fundamentals
    [
      { q: "What converts ammonia to nitrite in aquaponics?", o: ["Nitrobacter bacteria", "Nitrosomonas bacteria", "Plants", "Fish"], a: 1 },
      { q: "How much water does aquaponics use vs traditional farming?", o: ["50% less", "70% less", "90% less", "Same amount"], a: 2 },
      { q: "What is the optimal pH range for aquaponics?", o: ["5.0-5.5", "6.8-7.2", "8.0-9.0", "4.0-5.0"], a: 1 },
    ],
    // Module 1: System Design & Construction
    [
      { q: "What is the recommended ratio of fish tank to grow bed?", o: ["1:2", "1:1", "2:1", "1:3"], a: 1 },
      { q: "What is the cheapest common fish tank for DIY aquaponics?", o: ["Glass aquarium", "IBC tank", "Concrete pond", "Swimming pool"], a: 1 },
    ],
    // Module 2: Water Chemistry & Biology
    [
      { q: "What does nitrate serve as in aquaponics?", o: ["Fish food", "Plant fertilizer", "Bacteria food", "Pesticide"], a: 1 },
      { q: "At what pH does ammonia become most toxic to fish?", o: ["Below 6.0", "7.0", "Above 8.0", "pH does not affect ammonia toxicity"], a: 2 },
    ],
    // Module 3: Fish & Plant Management
    [
      { q: "What is the target stocking density for moderate aquaponics?", o: ["1kg per 5 liters", "1kg per 10 liters", "1kg per 50 liters", "1kg per 100 liters"], a: 1 },
      { q: "Which plants are EASIEST for aquaponics beginners?", o: ["Tomatoes and peppers", "Lettuce and herbs", "Carrots and potatoes", "Corn and wheat"], a: 1 },
    ],
    // Module 4: Common Problems & Troubleshooting
    [
      { q: "What causes pH to crash in aquaponics systems?", o: ["Too many plants", "Nitrification produces acid, consuming KH", "Too much light", "Fish eating too much"], a: 1 },
      { q: "How should you treat Ich (white spot disease)?", o: ["Remove all fish", "Raise temperature to 30C and add salt at 3 ppt", "Add more plants", "Stop feeding"], a: 1 },
    ],
    // Module 5: Commercial Aquaponics & Business
    [
      { q: "What percentage of revenue comes from vegetables in commercial aquaponics?", o: ["10%", "30%", "50%", "80%"], a: 2 },
      { q: "What is the key value proposition for restaurants?", o: ["Cheapest produce", "100% pesticide-free, ultra-local, year-round supply", "Exotic species", "Organic certification"], a: 1 },
    ],
  ],
  45: [
    [{ q: "What are mushrooms the fruiting bodies of?", o: ["Plants", "Fungi", "Bacteria", "Algae"], a: 1 }, { q: "Which mushroom is easiest for beginners?", o: ["Reishi", "Oyster mushrooms", "Morels", "Truffles"], a: 1 }],
    [{ q: "What is spawn in mushroom cultivation?", o: ["Fertilizer", "Fungal seed on grain", "Soil amendment", "Pesticide"], a: 1 }, { q: "What is the ideal substrate moisture content?", o: ["10-20%", "30-40%", "60-70%", "90-100%"], a: 2 }],
    [{ q: "What triggers mushroom fruiting?", o: ["More light", "Temperature drop and humidity increase", "More food", "Higher CO2"], a: 1 }, { q: "What CO2 level should be maintained during fruiting?", o: ["400 ppm", "800-1000 ppm", "5000+ ppm", "CO2 does not matter"], a: 1 }],
    [{ q: "When should mushrooms be harvested?", o: ["When fully dried", "Before or as cap edge uncurls", "After spore release", "Any time"], a: 1 }, { q: "How should fresh mushrooms be stored?", o: ["In direct sunlight", "In paper bags in the refrigerator", "In plastic bags at room temperature", "In water"], a: 1 }],
    [{ q: "What is the global mushroom market value?", o: ["$1 billion", "$15 billion", "$60+ billion", "$200 billion"], a: 2 }, { q: "What is the price range for gourmet oyster mushrooms?", o: ["$1-3/lb", "$8-15/lb", "$30-50/lb", "$100+/lb"], a: 1 }],
  ],
  46: [
    [{ q: "What is the primary role of worker bees?", o: ["Lay eggs", "Forage for nectar and pollen", "Fight predators", "Build queen chamber"], a: 1 }, { q: "What is colony collapse disorder?", o: ["Bees sleeping", "Mass disappearance of worker bees", "A type of honey", "Affects only drones"], a: 1 }],
    [{ q: "How many flowers must a bee visit for one pound of honey?", o: ["100", "2,000", "2 million", "10 million"], a: 2 }, { q: "What temperature range do bees maintain in the hive?", o: ["10-15C", "34-36C", "45-50C", "20-25C"], a: 1 }],
    [{ q: "What is propolis used for by bees?", o: ["Food storage", "Sealing cracks and antimicrobial protection", "Building honeycomb", "Attracting mates"], a: 1 }, { q: "How long does a worker bee live in summer?", o: ["1 day", "1 week", "6 weeks", "5 years"], a: 2 }],
    [{ q: "What is the optimal hive humidity for honey production?", o: ["20-30%", "40-50%", "60-80%", "90-100%"], a: 2 }, { q: "What is a nuc (nucleus colony)?", o: ["A large colony", "A small starter colony with 5 frames", "A dead hive", "A queen cell"], a: 1 }],
    [{ q: "What is the best time to harvest honey?", o: ["Spring only", "When frames are 80% capped with wax", "Winter", "Any time of year"], a: 1 }, { q: "What is queen excluder used for?", o: ["Killing queens", "Preventing queen from entering honey supers", "Keeping bees out", "Feeding bees"], a: 1 }],
  ],
  47: [
    [{ q: "What is the ideal C:N ratio for composting?", o: ["5:1", "30:1", "100:1", "1:1"], a: 1 }, { q: "What temperature indicates active composting?", o: ["10-20C", "40-65C", "80-100C", "Below 0C"], a: 1 }],
    [{ q: "Which is a nitrogen-rich green compost ingredient?", o: ["Dry leaves", "Cardboard", "Fresh grass clippings", "Sawdust"], a: 2 }, { q: "How long does composting typically take?", o: ["1 week", "1-3 months", "2 years", "10 years"], a: 1 }],
    [{ q: "What does worm composting (vermicomposting) use?", o: ["Chemicals", "Red wiggler worms", "Bacteria only", "Heat"], a: 1 }, { q: "What is compost tea?", o: ["Tea to drink", "Liquid extract used as fertilizer", "Compost for washing", "A type of bin"], a: 1 }],
    [{ q: "What is the most important factor for successful composting?", o: ["Expensive equipment", "Proper moisture, aeration, and C:N ratio", "Sunlight only", "Indoor location"], a: 1 }, { q: "What should you do if compost smells like ammonia?", o: ["Add more greens", "Add more browns (carbon material)", "Water it more", "Cover it tightly"], a: 1 }],
    [{ q: "What is biochar?", o: ["A type of charcoal used as soil amendment", "Living bacteria", "A composting bin", "Chemical fertilizer"], a: 0 }, { q: "What does mulching with compost improve?", o: ["Pest attraction", "Soil moisture retention and weed suppression", "Soil erosion", "Plant disease"], a: 1 }],
  ],
  48: [
    [{ q: "What does PTO stand for on a tractor?", o: ["Power Take-Off", "Primary Tire Output", "Pneumatic Transfer Operator", "Power Transfer Oxygen"], a: 0 }, { q: "What is the first step in tractor maintenance?", o: ["Change the oil", "Read the operator manual", "Paint it", "Buy new tires"], a: 1 }],
    [{ q: "What does a disc harrow do?", o: ["Plants seeds", "Breaks up and smooths soil", "Harvests crops", "Irrigates fields"], a: 1 }, { q: "What is a three-point hitch?", o: ["A type of plow", "Standard tractor attachment system", "A hitching post", "A seed drill"], a: 1 }],
    [{ q: "What should you check before every tractor operation?", o: ["The radio station", "Oil, coolant, tires, and lights", "The paint color", "The seat position"], a: 1 }, { q: "What is the most common cause of farm equipment accidents?", o: ["Equipment failure", "Operator error and lack of training", "Bad weather", "Old equipment"], a: 1 }],
    [{ q: "What is RTK GPS used for in farming?", o: ["Playing music", "Centimeter-level precision for auto-steer and mapping", "Taking photos", "Weather forecasting"], a: 1 }, { q: "What does a grain drill do?", o: ["Mills grain", "Plants seeds at precise depth and spacing", "Harvests grain", "Stores grain"], a: 1 }],
    [{ q: "What is the purpose of a seed drill?", o: ["Drilling holes in walls", "Planting seeds at uniform depth and spacing", "Watering plants", "Measuring land"], a: 1 }, { q: "What is auto-steer technology?", o: ["Driving for you", "GPS-guided tractor steering for precision farming", "Automatic braking", "Remote control"], a: 1 }],
  ],
  49: [
    [{ q: "What is drip irrigation's main advantage?", o: ["Uses most water", "Delivers water to roots, minimizing waste", "Only works outdoors", "Requires no electricity"], a: 1 }, { q: "What is a key rainwater harvesting component?", o: ["Solar panel", "Gutters and storage tank", "Windmill", "Tractor"], a: 1 }],
    [{ q: "What is the efficiency of drip vs flood irrigation?", o: ["Same", "30-50% more efficient", "50-70% more efficient", "10% less efficient"], a: 2 }, { q: "What does ET (evapotranspiration) measure?", o: ["Soil color", "Water loss from soil and plants", "Rainfall amount", "Wind speed"], a: 1 }],
    [{ q: "What is deficit irrigation?", o: ["Using no water", "Applying less than full crop requirement strategically", "Over-watering", "Using dirty water"], a: 1 }, { q: "What is the main benefit of mulching around crops?", o: ["Looks nice", "Reduces evaporation and suppresses weeds", "Attracts pests", "Increases soil temperature"], a: 1 }],
    [{ q: "What is a soil moisture sensor used for?", o: ["Measuring soil pH", "Monitoring soil water content to optimize irrigation", "Testing soil nutrients", "Counting earthworms"], a: 1 }, { q: "What is a weather-based irrigation controller?", o: ["Manual timer", "System that adjusts watering based on weather data", "A rain gauge", "A sprinkler head"], a: 1 }],
    [{ q: "What is the main challenge of flood irrigation?", o: ["Too expensive", "High water waste and uneven distribution", "Requires electricity", "Needs special soil"], a: 1 }, { q: "What is subsurface drip irrigation?", o: ["Drip tape above ground", "Buried drip lines that deliver water below soil surface", "Underground rivers", "Flood irrigation"], a: 1 }],
  ],
  50: [
    [{ q: "What is the most important factor in post-harvest storage?", o: ["Color of container", "Temperature and humidity control", "Size of facility", "Number of workers"], a: 1 }, { q: "What is cold chain management?", o: ["Using ice only", "Maintaining temperature from harvest to consumer", "Freezing everything", "Refrigerated trucks only"], a: 1 }],
    [{ q: "What causes post-harvest losses in developing countries?", o: ["Too much technology", "Poor handling, storage, and transport", "Overproduction", "Too many consumers"], a: 1 }, { q: "What is Controlled Atmosphere storage?", o: ["Storing in a cave", "Adjusting O2 and CO2 levels to slow ripening", "Freezing produce", "Storing in water"], a: 1 }],
    [{ q: "What is the purpose of pre-cooling harvested crops?", o: ["To freeze them", "Remove field heat quickly and slow deterioration", "To wash them", "To dry them"], a: 1 }, { q: "What is MAP (Modified Atmosphere Packaging)?", o: ["A new type of bag", "Altering gas composition inside packaging to extend shelf life", "A farming technique", "A type of fertilizer"], a: 1 }],
    [{ q: "What is the ideal temperature for storing most fruits?", o: ["0-2C", "10-15C", "25-30C", "40C+"], a: 0 }, { q: "What is ethylene gas's role in fruit ripening?", o: ["Prevents ripening", "Natural hormone that triggers ripening", "Kills bacteria", "Adds flavor"], a: 1 }],
    [{ q: "What is the biggest enemy of stored grain?", o: ["Sunlight", "Moisture and insects", "Cold temperatures", "Wind"], a: 1 }, { q: "What is hermetic storage?", o: ["Open-air drying", "Airtight storage that starves pests of oxygen", "Refrigerated storage", "Chemical treatment"], a: 1 }],
  ],
  51: [
    [{ q: "What is the core principle of organic farming?", o: ["Maximum chemical use", "Working with natural ecological processes", "Monoculture only", "Indoor growing only"], a: 1 }, { q: "What is crop rotation's primary benefit?", o: ["Makes farming easier", "Breaks pest/disease cycles, improves soil health", "Reduces water use", "Increases weed growth"], a: 1 }],
    [{ q: "How long does organic certification transition take?", o: ["1 month", "3 years", "10 years", "No waiting period"], a: 1 }, { q: "What is a cover crop?", o: ["A crop covering the whole field", "Planted to protect and enrich soil between main crops", "A greenhouse crop", "A crop on trees"], a: 1 }],
    [{ q: "What is green manure?", o: ["Manure from green animals", "Cover crops plowed into soil while still green", "Synthetic fertilizer", "Composted kitchen waste"], a: 1 }, { q: "What does organic mean in farming context?", o: ["Contains carbon", "Grown without synthetic chemicals, using natural methods", "From the ocean", "Genetically modified"], a: 1 }],
    [{ q: "What is companion planting?", o: ["Planting with friends", "Growing complementary plants together for mutual benefit", "Planting in pairs", "Planting only one crop"], a: 1 }, { q: "What is biodynamic farming?", o: ["Using biology labs", "Holistic approach using astronomical cycles and herbal preparations", "Hydroponic farming", "Genetic modification"], a: 1 }],
    [{ q: "What is the main challenge of organic farming?", o: ["Too much money", "Lower yields and higher labor initially", "No regulations", "Government support"], a: 1 }, { q: "What is integrated weed management?", o: ["Using only herbicides", "Combining cultural, mechanical, and biological weed control", "Hand-pulling all weeds", "Ignoring weeds"], a: 1 }],
  ],
  52: [
    [{ q: "What is the first step in IPM?", o: ["Spray pesticide", "Identify the pest accurately", "Remove all plants", "Burn the field"], a: 1 }, { q: "What is a biological control agent?", o: ["Chemical pesticide", "Natural predator or parasite of the pest", "Fertilizer", "Irrigation system"], a: 1 }],
    [{ q: "When should chemical pesticides be used in IPM?", o: ["Always first", "As last resort when other methods fail", "Every week", "Never"], a: 1 }, { q: "What is scouting in IPM?", o: ["Hiking in fields", "Regular monitoring of pest populations to make decisions", "Hunting animals", "Planting crops"], a: 1 }],
    [{ q: "What is an economic threshold in IPM?", o: ["Cheapest pesticide", "Pest level where control cost exceeds crop damage value", "Maximum pest count", "Temperature limit"], a: 1 }, { q: "What is crop scouting?", o: ["Walking aimlessly", "Systematic field monitoring for pests, diseases, and weeds", "Harvesting early", "Planting seeds"], a: 1 }],
    [{ q: "What is a pheromone trap?", o: ["A water trap", "Uses insect sex hormones to attract and catch pests", "A sticky card", "A light trap"], a: 1 }, { q: "What is cultural control in IPM?", o: ["Cultural festivals", "Using farming practices to prevent pest problems", "Spraying pesticides", "Biological control"], a: 1 }],
    [{ q: "What is integrated pest management?", o: ["Spraying chemicals regularly", "Combining biological, cultural, physical, and chemical tools to minimize pest damage", "Using only organic methods", "Ignoring pest problems"], a: 1 }, { q: "What is a pest monitoring program?", o: ["Watching TV about pests", "Systematic tracking of pest populations over time", "Counting dead insects", "Spraying on schedule"], a: 1 }],
  ],
  53: [
    [{ q: "What are the three main soil particles?", o: ["Rocks, sand, mud", "Sand, silt, clay", "Gravel, stone, dirt", "Carbon, hydrogen, oxygen"], a: 1 }, { q: "What does soil organic matter improve?", o: ["Soil color only", "Water retention, nutrients, and soil structure", "Pest attraction", "Soil hardness"], a: 1 }],
    [{ q: "What pH range do most crops prefer?", o: ["3.0-4.0", "5.5-7.5", "9.0-10.0", "12.0-14.0"], a: 1 }, { q: "What is soil texture?", o: ["How soft soil feels", "The relative proportion of sand, silt, and clay", "Soil color", "Soil temperature"], a: 1 }],
    [{ q: "What is the soil food web?", o: ["A spider web in soil", "Complex network of organisms that decompose organic matter", "Soil erosion pattern", "Root network"], a: 1 }, { q: "What does CEC measure?", o: ["Soil acidity", "Soils ability to hold and release nutrients", "Soil moisture", "Soil temperature"], a: 1 }],
    [{ q: "What is the purpose of a soil test?", o: ["To count worms", "Determine nutrient levels, pH, and organic matter content", "To measure soil depth", "To check for rocks"], a: 1 }, { q: "What is soil structure?", o: ["Soil color", "How soil particles are arranged into aggregates", "Soil depth", "Soil temperature"], a: 1 }],
    [{ q: "What is the role of earthworms in soil?", o: ["They damage roots", "They aerate soil and decompose organic matter", "They eat crops", "They compact soil"], a: 1 }, { q: "What is soil salinity?", o: ["Soil moisture", "Accumulation of salts that can harm plants", "Soil pH", "Soil temperature"], a: 1 }],
  ],
  54: [
    [{ q: "What is climate-smart agriculture?", o: ["Farming with AC", "Increases productivity while adapting to climate change", "Only climate-resistant crops", "Using drones for weather"], a: 1 }, { q: "Which practice sequesters carbon in soil?", o: ["Burning residue", "No-till farming and cover cropping", "Removing vegetation", "Flood irrigation"], a: 1 }],
    [{ q: "What is water-smart farming?", o: ["Use more water", "Maximize water productivity per drop", "Stop using water", "Only irrigate at night"], a: 1 }, { q: "What is a carbon credit?", o: ["A type of loan", "Tradeable permit allowing emission of one ton of CO2", "A soil test result", "A type of seed"], a: 1 }],
    [{ q: "What is conservation agriculture?", o: ["No farming at all", "Minimal soil disturbance, permanent cover, crop rotation", "Only organic farming", "Greenhouse farming"], a: 1 }, { q: "What is agroforestry?", o: ["Cutting down trees", "Integrating trees with crops and/or livestock", "Growing only trees", "Forest firefighting"], a: 1 }],
    [{ q: "What is the purpose of cover cropping in climate-smart agriculture?", o: ["Decoration", "Protects soil, sequesters carbon, reduces erosion", "Attracts pests", "Increases water use"], a: 1 }, { q: "What is a climate vulnerability assessment?", o: ["Weather forecast", "Evaluating how climate change affects farm operations", "Soil testing", "Crop insurance"], a: 1 }],
    [{ q: "What is crop diversification?", o: ["Growing one crop", "Growing multiple crop species to reduce risk", "Planting at different times", "Using different seeds"], a: 1 }, { q: "What is the main goal of climate-smart agriculture?", o: ["Maximize profit only", "Sustainably increase productivity and resilience", "Stop farming", "Use more chemicals"], a: 1 }],
  ],
  55: [
    [{ q: "What is the first step in a farm business plan?", o: ["Buy equipment", "Define mission, vision, and market analysis", "Hire workers", "Build a barn"], a: 1 }, { q: "What is a cash flow projection?", o: ["Predicting rainfall", "Forecasting money in and out over time", "Counting crops", "Measuring soil moisture"], a: 1 }],
    [{ q: "What does SWOT analysis stand for?", o: ["Soil, Water, Oil, Temperature", "Strengths, Weaknesses, Opportunities, Threats", "Seeds, Weeds, Output, Tillage", "Spring, Winter, Autumn, Summer"], a: 1 }, { q: "What is a breakeven analysis?", o: ["Breaking equipment", "Calculating when revenue equals total costs", "Splitting profits", "Dividing land"], a: 1 }],
    [{ q: "What is an enterprise budget?", o: ["A farm bank account", "Projected income and expenses for a specific enterprise/crop", "A government budget", "A grocery list"], a: 1 }, { q: "What is the most common reason farm businesses fail?", o: ["Bad weather", "Poor financial management and planning", "Too much land", "Too many employees"], a: 1 }],
    [{ q: "What is a mission statement?", o: ["A letter to employees", "A brief statement of the farm's purpose and values", "A crop plan", "A marketing plan"], a: 1 }, { q: "What is risk management in farming?", o: ["Taking no risks", "Identifying and mitigating potential threats to the farm business", "Ignoring problems", "Spending all money"], a: 1 }],
    [{ q: "What is gross margin?", o: ["Total revenue", "Revenue minus variable costs of production", "Total profit", "Total expenses"], a: 1 }, { q: "What is the purpose of a farm succession plan?", o: ["Planting new crops", "Planning transfer of the farm to the next generation", "Retiring early", "Expanding the farm"], a: 1 }],
  ],
  56: [
    [{ q: "What is the biggest challenge in agricultural marketing?", o: ["Too many buyers", "Perishability and price volatility", "Too much land", "Too many crops"], a: 1 }, { q: "What is a farmers market cooperative?", o: ["A single farmers shop", "Group of farmers sharing market space and costs", "A government program", "A type of fertilizer"], a: 1 }],
    [{ q: "What does value chain mean in agriculture?", o: ["Price of crops", "All activities from production to consumption that add value", "Weight of produce", "Length of a river"], a: 1 }, { q: "What is contract farming?", o: ["Farming without a plan", "Agreement between farmer and buyer on price, quality, quantity", "Working without payment", "Farming on rented land"], a: 1 }],
    [{ q: "What is post-harvest loss?", o: ["Crops left in field", "Loss from harvest to consumer due to handling, storage, transport", "A failed crop", "Weed growth"], a: 1 }, { q: "What is traceability in food supply chains?", o: ["Drawing lines on a map", "Ability to track food from farm to fork", "Tracing crop rows", "Measuring field size"], a: 1 }],
    [{ q: "What is a brand in agricultural marketing?", o: ["A type of cattle", "A name, term, or design that identifies and differentiates products", "A farming tool", "A crop variety"], a: 1 }, { q: "What is market segmentation?", o: ["Dividing land", "Identifying distinct groups of buyers with different needs", "Splitting crops", "Planting in rows"], a: 1 }],
    [{ q: "What is the key to successful agricultural marketing?", o: ["Lowest price always", "Understanding customer needs and delivering consistent quality", "Advertising only", "Growing more"], a: 1 }, { q: "What is agritourism?", o: ["Touring farms for free", "Revenue from visitors who come to farm for education, recreation, or entertainment", "Traveling to buy crops", "Importing produce"], a: 1 }],
  ],
};

// Process each course file
for (const [courseNum, moduleQuizzes] of Object.entries(courseQuizzes)) {
  const filePath = path.join(__dirname, '..', 'convex', `extra_course_${courseNum}.ts`);
  
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find all content array endings and insert quizzes before them
  // We look for patterns like: ],\n      ] or ],\n    }\n
  // Each module ends with: ],\n    },\n
  // Each module's content array ends with the last block followed by ],\n
  
  // Split content by module boundaries
  // Module pattern: { type: "paragraph", text: "..." } or similar blocks
  // followed by ] and then }, and then next module or end
  
  let quizIndex = 0;
  
  // Find each module's content array closing
  // Pattern: last content block before ] (end of content array)
  // We'll insert quiz after the last content block but before the ] of the content array
  
  const lines = content.split('\n');
  let inModule = false;
  let moduleDepth = 0;
  let contentArrayDepth = 0;
  let lastContentLine = -1;
  let insertions = [];
  
  // Simple approach: find all "]," that close content arrays and haven't been processed
  // We'll use a state machine
  
  for (let i = 0; i < lines.length && quizIndex < moduleQuizzes.length; i++) {
    const line = lines[i];
    
    // Detect when we enter a module's content array
    if (line.includes('content: [')) {
      contentArrayDepth++;
    }
    
    // When we see ], that might close a content array
    if (contentArrayDepth > 0 && line.trim() === '],') {
      // Check if this is closing a content array (depth 1 means it's the module's content array)
      if (contentArrayDepth === 1) {
        // This closes the module's content array
        // Check if this module already has a quiz in the preceding lines
        const precedingLines = lines.slice(Math.max(0, i - 20), i + 1).join('\n');
        if (!precedingLines.includes('"quiz"') && !precedingLines.includes('type: "quiz"')) {
          if (quizIndex < moduleQuizzes.length) {
            const quiz = moduleQuizzes[quizIndex];
            const questionsStr = quiz.map(q => {
              const opts = q.o.map(o => `"${o}"`).join(', ');
              return `          { question: "${q.q}", options: [${opts}], answerIndex: ${q.a} }`;
            }).join(',\n');
            
            const quizBlock = `        { type: "quiz", title: "Module Quiz", passPercent: 70, questions: [\n${questionsStr}\n        ] },`;
            
            insertions.push({ line: i, quiz: quizBlock });
            quizIndex++;
          }
        }
        contentArrayDepth--;
      } else {
        contentArrayDepth--;
      }
    }
  }
  
  // Apply insertions in reverse order (from bottom to top to preserve line numbers)
  for (let j = insertions.length - 1; j >= 0; j--) {
    const ins = insertions[j];
    lines.splice(ins.line, 0, ins.quiz);
  }
  
  if (insertions.length > 0) {
    fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
    console.log(`Enhanced course ${courseNum}: ${insertions.length} quizzes added`);
  } else {
    console.log(`Course ${courseNum}: No changes needed (already has quizzes or no modules found)`);
  }
}

console.log('\nDone!');
