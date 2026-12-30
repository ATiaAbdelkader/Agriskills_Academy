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

export const extraCourse72: ExtraCourse = {
  title: "Precision Viticulture & Wine Production",
  description: "Apply precision agriculture to vineyard management -- from vine health monitoring and harvest timing to fermentation control and quality optimization using AI and sensor technology.",
  category: "Innovative & Specialty Farming",
  priceCents: 0,
  durationMinutes: 50,
  instructor: "Dr. Antoine Dubois",
  instructorTitle: "Viticulture & Enology Expert",
  order: 72,
  modules: [
    {
      title: "Vineyard Mapping, Remote Sensing & Terroir Analysis",
      objectives: [
        "Remember — name the main satellite and proximal sensing sources used in vineyards.",
        "Understand — explain how NDVI and vigor maps relate to canopy and terroir variation.",
        "Apply — create a vineyard vigor map and translate it into management zones.",
        "Analyze — connect soil, elevation, and microclimate layers to quality patterns.",
      ],
      content: [
        { type: "paragraph", text: "Precision viticulture treats every vine as an individual. Using GPS mapping, drone imagery, soil sensors, and historical yield data, vineyards are divided into management zones -- each receiving tailored irrigation, fertilization, and canopy management. The global precision viticulture market reached $1.8 billion in 2024, driven by labor shortages, climate volatility, and premium wine consumers demanding consistent quality. A single management zone approach wastes 20-40% of inputs on areas that do not need them while under-serving areas that do." },
        { type: "paragraph", text: "NDVI and Vegetation Indices: Normalized Difference Vegetation Index (NDVI = (NIR - Red) / (NIR + Red)) from drone or satellite imagery reveals vine vigor patterns across the vineyard. NDVI ranges: 0.2-0.4 (bare soil/sparsely vegetated), 0.4-0.6 (moderate vigor -- ideal for quality wine), 0.6-0.8 (high vigor -- may need canopy management), 0.8+ (excessive vigor -- shading risk). Additional indices: NDRE (Red Edge) for chlorophyll content, CWSI (Crop Water Stress Index) for irrigation scheduling, and GNDVI (Green NDVI) for early-season canopy assessment when NDVI saturates." },
        { type: "paragraph", text: "Soil Mapping Technologies: (1) Electrical Conductivity (EC) mapping: reveals soil texture and drainage differences. High EC = clay/organic matter (water-holding, potential waterlogging). Low EC = sand/gravel (fast drainage, drought-prone). Resolution: 1-5 meter grid using Veris or EM38 sensors. Cost: $15-30/acre. (2) LiDAR-derived topography: 1-meter resolution DEMs reveal micro-topography affecting frost pockets, water flow, and sun exposure. (3) Soil nutrient grids: grid-sampled at 0.5-1 hectare resolution for pH, organic matter, N-P-K, and micronutrients. Cost: $8-15/sample. (4) Rootzone depth mapping: ground-penetrating radar or soil pits reveal rooting depth variation (0.5-3m), directly affecting irrigation strategy." },
        { type: "paragraph", text: "Management Zone Construction: Layer NDVI (current + 3-year average), soil EC, topography, historical yield maps, and soil nutrient data in GIS software. Use k-means clustering or supervised classification to identify 3-5 distinct zones per block. Zone boundaries should be practical (follow row breaks, access roads). Each zone receives: variable-rate irrigation prescriptions, targeted fertilizer applications, differentiated canopy management, and zone-specific harvest timing. The goal: every vine in a zone produces fruit at the same maturity level, regardless of its position in the block." },
        { type: "paragraph", text: "Yield Mapping and Spatial Analysis: GPS-tagged harvest data (from mechanical harvesters with flow sensors or bin weigh-stations) creates yield maps showing kilograms per vine across the block. Combine yield data with quality metrics (Brix, pH, total phenolics) per load to build a quality map. Multi-year maps reveal persistent patterns: consistently low-yielding corners may need replanting; high-yielding zones may need aggressive canopy management. Spatial autocorrelation analysis (Moran's I) identifies whether variability is random or structured -- structured variability is manageable, random is not." },
        { type: "paragraph", text: "Terroir Quantification: Terroir -- the complete natural environment in which wine grapes are produced -- is traditionally described qualitatively. Precision tools quantify it: soil depth and water-holding capacity (from EC and texture maps), solar radiation receipt (from slope/aspect analysis and LiDAR-derived shade maps), temperature accumulation (GDD from weather station data interpolated across terrain), and water availability (soil moisture sensors + weather data). Quantified terroir data enables objective block classification and vintage-independent management decisions." },
        { type: "note", tone: "info", text: "Start with NDVI mapping and soil EC -- these two data layers explain 60-80% of vineyard variability in most operations. Add soil sampling and yield mapping in year 2, then build management zones from accumulated data. Do not wait for perfect data to begin managing zones -- even a coarse 3-zone system outperforms uniform block management by 15-25% in input efficiency." },
        { type: "code", text: "VINEYARD MAPPING DATA STACK\n\nDATA LAYER       │ Source              │ Resolution │ Cost/Acre\n─────────────────┼─────────────────────┼────────────┼───────────\nNDVI vigor       │ Drone/satellite     │ 0.5-5m     │ $3-15\nSoil EC texture  │ Veris/EM38          │ 1-5m       │ $15-30\nTopography/LiDAR │ Drone/survey        │ 0.5-1m     │ $10-25\nSoil nutrients   │ Grid sampling       │ 0.5-1 ha   │ $8-15\nYield map        │ Harvester GPS       │ Per row    │ Included\nHistorical yield │ 3-5 year average    │ Per row    │ Free\n\nNDVI INTERPRETATION FOR VINEYARDS\n──────────────────────────────────\nNDVI Range │ Vigor Level     │ Action Required\n───────────┼─────────────────┼───────────────────────\n0.2-0.3    │ Bare soil       │ Planting/investigate\n0.3-0.4    │ Very low vigor  │ Fertigation, review\n0.4-0.6    │ Moderate (ideal)│ Standard management\n0.6-0.8    │ High vigor      │ Canopy thinning\n0.8+       │ Excessive       │ Aggressive management\n\nMANAGEMENT ZONE CONSTRUCTION\n─────────────────────────────\nStep 1: Collect 3+ years NDVI, soil EC, yield data\nStep 2: Layer in GIS (QGIS, free or ArcGIS)\nStep 3: K-means cluster into 3-5 zones\nStep 4: Verify zones against visual inspection\nStep 5: Create VRA prescriptions per zone\nStep 6: Revisit zones every 3-5 years\n\nZONE MANAGEMENT RESULTS\n────────────────────────\nMetric                │ Uniform Mgmt │ Zone Mgmt\n──────────────────────┼───────────────┼──────────\nInput waste           │ 20-40%        │ 5-10%\nHarvest uniformity    │ +/-3 Brix     │ +/-1 Brix\nQuality tier captures │ 1 tier        │ 2-3 tiers\nAnnual input savings  │ baseline      │ +$50-200/acre" },
        { type: "video", caption: "Soil mapping and precision farming in the vineyard — how a winery maps terroir.", url: "https://www.youtube.com/watch?v=l2EU8fZAUJg" },
        { type: "video", caption: "Watch: Precision agriculture masterclass -- drone mapping, GPS accuracy and PIX4D for agriculture.", url: "https://www.youtube.com/watch?v=PXjktKz9n3k" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MDPI — Sustainable and Precision Viticulture: Systematic Insights",
              url: "https://www.mdpi.com/2077-0472/16/13/1370",
              note: "NDVI and remote sensing for monitoring vine vigor and water status.",
            },
            {
              label: "Bramley 2020 — Precision Viticulture Approaches to Terroir",
              url: "https://oeno-one.eu/article/view/3858",
              note: "Quantitative spatial analysis methods for terroir analysis at regional scale.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What NDVI range is ideal for quality wine grape production?", options: ["0.1-0.2 -- stressed vines produce best wine", "NDVI is not useful for vineyards", "0.8-1.0 -- maximum vigor", "0.4-0.6 -- moderate vigor where flavor concentration is balanced"], answerIndex: 3 },
          { question: "How much input waste does zone-based management reduce compared to uniform block management?", options: ["20-40% reduction in wasted inputs by applying treatments only where needed", "Zone management wastes more inputs", "There is no difference", "About 5%"], answerIndex: 0 },
          { question: "What does soil electrical conductivity (EC) mapping primarily reveal?", options: ["Nutrient levels", "Soil texture and drainage differences -- high EC indicates clay/water-holding, low EC indicates sand/fast drainage", "Soil temperature", "Root depth"], answerIndex: 1 },
          { question: "How many years of NDVI and yield data are recommended before constructing management zones?", options: ["No historical data is needed", "1 year is sufficient", "3+ years to distinguish persistent patterns from seasonal noise", "10 years minimum"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Harvest Timing, NIR Spectroscopy & Quality Prediction",
      objectives: [
        "Remember — list the berry chemistry indicators that define ripeness.",
        "Understand — how NIR spectroscopy estimates sugar, acid, and phenolic maturity.",
        "Apply — run a block-level sampling protocol to time harvest.",
        "Evaluate — judge when machine pick vs hand pick serves the wine style.",
      ],
      content: [
        { type: "paragraph", text: "Harvest timing is the single most consequential winemaking decision -- it determines the balance between sugar accumulation (potential alcohol), acid retention (freshness), tannin maturity (mouthfeel), and aromatic precursor development (complexity). These four dimensions rarely peak simultaneously, forcing winemakers to choose a style. AI models that analyze weather forecasts, historical vintage data, and real-time sensor readings now predict optimal harvest windows 7-14 days in advance with 85-90% accuracy." },
        { type: "paragraph", text: "The Ripening Timeline: Berry development follows a double-sigmoid curve. Phase 1 (set to veraison, 30-50 days): berry growth, acid accumulation (malic acid peaks), hard seeds. Veraison (color change): sugar import accelerates, acid degradation begins, anthocyanin synthesis starts. Phase 2 (veraison to harvest, 30-60 days): sugar rises 1-2 Brix/week, pH increases (0.01-0.02/week), anthocyanins peak (2-4 weeks post-veraison for many varieties), tannin polymerization continues. Optimal harvest: when multiple quality dimensions align with the desired wine style." },
        { type: "paragraph", text: "Near-Infrared (NIR) Spectroscopy: Handheld (F-750, Vinexpert) or drone-mounted NIR sensors measure Brix, anthocyanins, and tannins non-destructively across the vineyard at 1-2 second per reading. This creates a maturity map enabling block-by-block or row-by-row harvest decisions. Technology specs: handheld accuracy +/-0.5 Brix, +/-20 mg/L anthocyanins, 900-1700nm wavelength range. Drone-mounted: 50-100 readings/minute, 2m resolution. Cost: $15,000-30,000 (handheld) or $40,000-80,000 (drone-mounted with processing software). ROI: typically achieved within 2-3 vintages through improved wine quality tier allocation." },
        { type: "paragraph", text: "Selective Harvesting Protocol: Instead of harvesting an entire block at once: (1) Use NIR maturity maps to identify zones within the block at different maturity levels. (2) Harvest the most mature zone first for reserve wine. (3) Return 5-10 days later for the next zone (premium table wine). (4) Final pass for entry-level wine. Multiple passes over 2-3 weeks produce 2-3 quality tiers from the same block. Economic impact: reserve tier ($25-50/bottle) from 20% of block, premium tier ($12-20/bottle) from 50%, entry tier ($8-12/bottle) from 30%. Weighted average revenue per ton increases 30-60% compared to single-pass harvesting." },
        { type: "paragraph", text: "Quality Metrics by Wine Style: (1) Red Bordeaux style: anthocyanins >400 mg/L, tannin >3.0 AU (absorbance units), pH 3.4-3.6, Brix 24-26, seed browning >80%. Harvest at physiological maturity (tannin seed maturity alignment). (2) Red Burgundy style: anthocyanins >350 mg/L, moderate tannin, pH 3.3-3.5, Brix 23-25. Earlier harvest for elegance over power. (3) White (Chardonnay): aromatic precursor peaks (monoterpenes, norisoprenoids), low phenylpyrazine (no green character), Brix 21-23, pH 3.1-3.3. Harvest timing is aroma-driven, not sugar-driven. (4) Sparkling base: high acidity (TA >7 g/L), low sugar (Brix 17-19), pH <3.1. Harvest earliest of any style." },
        { type: "paragraph", text: "AI Harvest Prediction Models: Machine learning models trained on 5-10 years of vintage data (weather, soil moisture, vine water status, NDVI, and historical maturity curves) predict Brix and pH at harvest date with +/-0.5 Brix and +/-0.05 pH accuracy 7-14 days out. Inputs: daily max/min temperature, solar radiation, vine water potential, and current NDVI. Output: predicted Brix/pH trajectory with confidence intervals. Winemakers use this to schedule labor, equipment, and tank availability 2 weeks before harvest -- eliminating the chaos of reactive harvest decisions." },
        { type: "note", tone: "info", text: "The most common harvest timing mistake is chasing sugar alone. Brix 25 does not guarantee quality if tannins are green, anthocyanins have degraded, or acids are too low. Always measure at least three quality dimensions (sugar, pH/TA, and one phenolic metric) before making harvest decisions. NIR spectroscopy makes multi-dimensional assessment practical at commercial scale." },
        { type: "code", text: "HARVEST TIMING DECISION FRAMEWORK\n\nRIPENING TIMELINE (post-veraison)\n──────────────────────────────────\nWeek  │ Brix  │ pH    │ Anthocyanins │ Tannin Maturity\n──────┼───────┼───────┼──────────────┼────────────────\n1     │ +2    │ +0.02 │ Rising       │ Seeds green\n2     │ +2    │ +0.02 │ Peak         │ Seeds browning\n3     │ +1    │ +0.01 │ Stable       │ Polymerizing\n4     │ +1    │ +0.01 │ Declining    │ Fully mature\n\nNote: Anthocyanins peak 2-4 weeks post-veraison,\nthen decline. Harvesting too late loses color.\n\nQUALITY METRICS BY WINE STYLE\n──────────────────────────────\nStyle         │ Brix  │ pH    │ Anthocyanins │ Tannin\n──────────────┼───────┼───────┼──────────────┼────────\nRed Bordeaux  │ 24-26 │ 3.4-3.6│ >400 mg/L  │ >3.0 AU\nRed Burgundy │ 23-25 │ 3.3-3.5│ >350 mg/L  │ Moderate\nWhite Chard.  │ 21-23 │ 3.1-3.3│ N/A        │ N/A\nSparkling base│ 17-19 │ <3.1  │ N/A        │ N/A\n\nNIR SPECTROSCOPY SPECS\n───────────────────────\nDevice       │ Accuracy  │ Speed      │ Cost\n─────────────┼───────────┼────────────┼──────────\nHandheld     │ +/-0.5 Bx │ 1-2 sec/pt │ $15-30K\nDrone-mounted│ +/-0.8 Bx │ 50-100/min │ $40-80K\nSatellite    │ +/-2 Bx   │ 5-day rev  │ $2-5K/yr\n\nSELECTIVE HARVEST ECONOMICS (per acre)\n───────────────────────────────────────\nTier      │ % of Block │ Price/Ton │ Revenue/Acre\n──────────┼────────────┼───────────┼─────────────\nReserve   │ 20%        │ $4,000-6K │ $800-1,200\nPremium   │ 50%        │ $2,000-3K │ $1,000-1,500\nEntry     │ 30%        │ $800-1.5K │ $240-450\n──────────┼────────────┼───────────┼─────────────\nTotal     │ 100%       │           │ $2,040-3,150\nvs Single-pass (all entry): $1,200-1,800/acre\n\nImprovement: +30-60% revenue per acre" },
        { type: "video", caption: "Low-cost portable Vis/NIR spectroscopy for predicting tomato quality.", url: "https://www.youtube.com/watch?v=N8l7fPqfs80" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Elements — Remote Sensing Applications for Viticultural Terroir",
              url: "https://pubs.geoscienceworld.org/msa/elements/article/14/3/185/531530",
              note: "Spatial variability in environmental conditions drives significant quality differences.",
            },
            {
              label: "EOSDA — Remote Sensing Technologies in Viticulture",
              url: "https://eos.com/blog/how-remote-sensing-technologies-help-in-viticulture/",
              note: "Benefits of remote sensing for grape growers and winemakers.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why should winemakers not harvest based on Brix alone?", options: ["Brix measurement is unreliable", "Sugar does not affect wine", "Brix does not matter", "Brix 25 does not guarantee quality if tannins are green, anthocyanins have degraded, or acids are too low -- always measure at least three quality dimensions"], answerIndex: 3 },
          { question: "How much more revenue per acre does selective multi-pass harvesting generate compared to single-pass?", options: ["30-60% more by allocating 20% of the block to reserve tier ($4,000-6,000/ton) while capturing premium and entry tiers from the rest", "The same revenue", "Selective harvesting generates less revenue", "About 5% more"], answerIndex: 0 },
          { question: "When do anthocyanins (red color compounds) typically peak after veraison?", options: ["At harvest", "2-4 weeks post-veraison, then decline -- harvesting too late loses color", "Before veraison", "They do not change after veraison"], answerIndex: 1 },
          { question: "What accuracy does NIR handheld spectroscopy achieve for Brix measurement?", options: ["NIR cannot measure Brix", "+/-5 Brix", "+/-0.5 Brix, enabling non-destructive block-by-block maturity mapping at 1-2 seconds per reading", "+/-0.01 Brix"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fermentation Control, Yeast Management & Smart Winemaking",
      objectives: [
        "Remember — recall the key fermentation parameters (temperature, Brix, yeast health).",
        "Understand — how yeast management and nutrient timing shape aroma and completion.",
        "Apply — monitor fermentations and correct deviations in real time.",
        "Analyze — diagnose stuck or sluggish fermentation causes from data.",
      ],
      content: [
        { type: "paragraph", text: "Fermentation is the transformation of grape must into wine through yeast metabolism of sugar into ethanol and CO2. This seemingly simple biochemical process involves hundreds of intermediate reactions producing flavor compounds, aromatic precursors, and textural elements that define wine quality. Temperature control during fermentation is the most critical variable: red wines fermented too warm lose aromatic complexity; white wines fermented too hot produce flat, oxidative characters; and temperature excursions of even 3C during active fermentation can produce off-flavors that no amount of post-fermentation correction can fix." },
        { type: "paragraph", text: "Temperature Management by Wine Style: (1) Red wines: 22-28C during fermentation (warm enough for color extraction from skins, cool enough to preserve fruit character). Cold soak at 5-10C for 3-5 days pre-fermentation extracts color without tannin. Peak fermentation temperature should not exceed 30C (yeast stress, volatile acidity production). (2) White wines: 12-16C for aromatic preservation. Cool fermentation preserves thiols (tropical fruit aromas in Sauvignon Blanc) and esters (floral notes in Riesling). (3) Sparkling base: 10-14C for delicate acidity retention. (4) Rosé: 14-18C, brief skin contact (2-6 hours) at controlled temperature." },
        { type: "paragraph", text: "Yeast Selection and Management: (1) Commercial active dry yeast (ADY): reliable, consistent, selected for specific temperature ranges and flavor profiles. Cost: $2-5/hL. Top brands: Lalvin, Enartis, Christophe. (2) Indigenous/wild yeast: naturally present on grape skins and in the winery. Produces complex, terroir-expressive wines but with higher risk of stuck fermentation, off-flavors (barnyard, volatile acidity), and unpredictable timing. (3) Sequential inoculation: start with commercial yeast for reliable fermentation completion, then indigenous yeasts contribute during the final slow phase. Best of both worlds. Yeast nutrients: diammonium phosphate (DAP, 250 mg/L at 1/3 sugar depletion), organic nitrogen (Fermaid-O, 200 mg/L in two additions). Deficiency causes stuck fermentation and hydrogen sulfide (rotten egg) production." },
        { type: "paragraph", text: "AI-Controlled Fermentation: Modern fermentation vessels (stainless steel, concrete eggs, or temperature-controlled barrels) integrate temperature sensors, CO2 flow meters, and density probes connected to AI control systems. The AI maintains: temperature precision of +/-0.5C (vs +/-2-3C manual control), real-time sugar consumption curve analysis (detecting sluggish fermentation 12-24 hours before it stalls), automated cooling system adjustment, and nutrient dosing based on actual yeast metabolic demand rather than fixed schedules. Results: stuck fermentation rate drops from 5-8% (manual) to <1% (AI-controlled), and wine quality consistency improves measurably." },
        { type: "paragraph", text: "Stuck and Sluggish Fermentation: Fermentation that stops before all sugar is consumed (residual sugar >2 g/L for dry wines) or slows dramatically (<1 Brix drop per day). Causes: (1) Temperature extremes (<10C or >35C -- yeast becomes dormant or dies). (2) Nutrient deficiency (nitrogen, vitamins, sterols). (3) Excessive sulfur dioxide (SO2 >50 mg/L at inoculation). (4) High sugar must (>26 Brix -- alcohol toxicity to yeast). (5) Competition from wild yeast or bacteria. Recovery: re-inoculate with a fresh yeast culture, add nutrients, adjust temperature to 20-25C. Prevention: proper nutrition protocol, temperature monitoring, and must analysis before fermentation." },
        { type: "paragraph", text: "Malolactic Fermentation (MLF): The secondary fermentation converting sharp malic acid to softer lactic acid, reducing acidity and adding buttery (diacetyl) and creamy notes. Essential for red wines, optional for whites (common in Chardonnay, avoided in aromatic whites like Riesling and Sauvignon Blanc). Conducted by Oenococcus oeni bacteria at 18-22C, pH >3.2. MLF typically completes in 4-8 weeks. AI monitoring tracks L-malic acid degradation in real-time, predicting completion date within 3-5 days. Preventing premature MLF in whites requires sulfiting to 25-30 mg/L free SO2 immediately after primary fermentation." },
        { type: "note", tone: "warn", text: "The most expensive fermentation mistake is temperature excursions during active fermentation. A red wine fermented at 32C instead of 26C produces elevated volatile acidity (vinegar character), cooked fruit aromas, and reduced aging potential. These faults cannot be corrected post-fermentation. Invest in reliable temperature control -- jacketed tanks with glycol cooling ($5,000-20,000 per tank) pay for themselves in quality preservation." },
        { type: "code", text: "FERMENTATION MANAGEMENT GUIDE\n\nTEMPERATURE RANGES BY WINE STYLE\n──────────────────────────────────\nStyle           │ Primary Temp │ Cold Soak  │ Peak Allowed\n─────────────────┼──────────────┼────────────┼──────────────\nRed Bordeaux     │ 25-28C       │ 5-10C 3-5d │ 30C maximum\nRed Burgundy    │ 22-25C       │ 5-10C 3-5d │ 28C maximum\nWhite Chardonnay │ 12-16C       │ None       │ 18C maximum\nSauvignon Blanc  │ 10-14C       │ None       │ 16C maximum\nRosé             │ 14-18C       │ Brief      │ 20C maximum\nSparkling base   │ 10-14C       │ None       │ 16C maximum\n\nAI FERMENTATION CONTROL BENEFITS\n─────────────────────────────────\nMetric              │ Manual    │ AI-Controlled\n────────────────────┼───────────┼───────────────\nTemperature precision│ +/-2-3C  │ +/-0.5C\nStuck fermentation  │ 5-8%      │ <1%\nNutrient dosing     │ Schedule  │ Demand-based\nQuality consistency │ Variable  │ Measurably improved\n\nYEAST NUTRITION PROTOCOL\n─────────────────────────\nAddition        │ Timing           │ Rate\n────────────────┼──────────────────┼─────────────\nDAP              │ 1/3 sugar depletion│ 250 mg/L\nFermaid-O (orgN) │ 1/3 + 2/3         │ 200 mg/L total\nYeast hulls      │ At inoculation   │ 250 mg/L\nThiamine         │ At inoculation   │ 30 mg/L\n\nSTUCK FERMENTATION RECOVERY\n─────────────────────────────\n1. Verify temperature (adjust to 20-25C)\n2. Add yeast nutrient (DAP 200 mg/L)\n3. Re-inoculate with fresh ADY (1.5x normal rate)\n4. Aerate must gently (introduce 5-8 mg/L O2)\n5. Monitor daily (Brix drop, CO2 evolution)\n\nMLF MONITORING\n───────────────\nL-malic target: <0.1 g/L (complete)\nOptimal temp: 18-22C\nOptimal pH: >3.2\nTimeline: 4-8 weeks\nPrevent in whites: sulfite to 25-30 mg/L free SO2" },
        { type: "video", caption: "Wine fermentation the right way — tricks to make your wine better.", url: "https://www.youtube.com/watch?v=r-M6jFFpUgw" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Spectroscopy Online — Prediction of Harvest Time Using NIR",
              url: "https://www.spectroscopyonline.com/view/prediction-of-the-harvest-time-of-cabernet-sauvignon-grapes-using-near-infrared-spectroscopy",
              note: "Identification of harvest time of grape clusters using NIR spectroscopy.",
            },
            {
              label: "Power 2019 — From Lab to Vineyard: NIR Evolution (PMC)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6966591/",
              note: "NIR spectroscopy as screening tool for rapid analysis of glycosylated compounds.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How does AI-controlled fermentation improve on manual temperature management?", options: ["AI is less accurate than manual control", "Temperature does not matter for fermentation", "It eliminates the need for temperature control", "AI maintains +/-0.5C precision (vs +/-2-3C manual), reducing stuck fermentation from 5-8% to <1% and improving wine quality consistency"], answerIndex: 3 },
          { question: "What is the most expensive fermentation mistake in red winemaking?", options: ["Using the wrong yeast strain", "Temperature excursions above 30C during active fermentation produce volatile acidity and cooked fruit aromas that cannot be corrected post-fermentation", "Fermenting too slowly", "Using stainless steel tanks"], answerIndex: 1 },
          { question: "Why is malolactic fermentation prevented in aromatic white wines?", options: ["MLF converts malic acid to lactic acid and adds buttery character that masks the delicate thiol and ester aromatics that define Sauvignon Blanc and Riesling", "MLF makes whites too acidic", "White wine yeast cannot perform MLF", "MLF is illegal for whites"], answerIndex: 0 },
          { question: "What is the primary cause of stuck fermentation that winemakers can prevent?", options: ["Nutrient deficiency (nitrogen, vitamins) -- proper DAP and organic nitrogen additions at 1/3 sugar depletion prevent most stuck fermentations", "Overcleaning equipment", "Using oak barrels", "Using glass carboys"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Zone Management, Variable-Rate Application & Canopy Optimization",
      objectives: [
        "Understand — how variable-rate application adjusts inputs by zone.",
        "Apply — build zone maps from vigor, soil, and yield data.",
        "Analyze — compare uniform vs variable-rate economics for a block.",
        "Evaluate — decide which canopy interventions justify precision input.",
      ],
      content: [
        { type: "paragraph", text: "Vineyards are naturally heterogeneous -- soil depth, drainage, slope aspect, and microclimate create vigor zones within a single block. Management zones are built by layering NDVI imagery, soil electrical conductivity maps, historical yield data, and topographic analysis, then clustering into 3-5 distinct zones per block. Each zone receives its own prescription for irrigation, fertilization, canopy management, and harvest timing. The goal: every vine in a zone produces fruit at the same maturity, enabling zone-by-zone harvesting and consistent quality." },
        { type: "paragraph", text: "Variable-Rate Application (VRA) in Viticulture: GPS-guided equipment adjusts input rates on-the-fly as it moves through different zones. (1) Fertigation: high-vigor zones receive reduced nitrogen (excess N promotes vegetative growth over fruit quality), low-vigor zones receive targeted micro-nutrient injections (zinc, boron, iron). Savings: 15-25% of fertilizer cost. (2) Irrigation: sand zones (low water-holding) receive 20-40% more water; clay zones receive less. Savings: 20-30% of water with no yield loss. (3) Canopy management: high-vigor rows receive aggressive hedging and leaf removal; low-vigor rows get minimal intervention. Cost savings: 10-15% of vineyard labor." },
        { type: "paragraph", text: "Pruning Weight as a Management Tool: Winter pruning weight (grams of one-year-old cane per vine) is the most reliable indicator of vine balance. Target: 35-45 grams per vine for quality production. Above 50g: excessive vigor -- over-cropped, shaded fruit, delayed ripening. Below 30g: declining vine health, inadequate leaf area. Pruning weight by zone reveals whether the vineyard is balanced overall or if specific zones need fertility adjustment. AI vision systems now automate pruning weight measurement using cameras in the dormant season, building multi-year vigor trend data per vine." },
        { type: "paragraph", text: "Canopy Management for Quality: Canopy microclimate directly determines fruit quality: (1) Leaf removal in the fruit zone: exposes berries to sunlight (increases anthocyanin synthesis 20-40%), improves air circulation (reduces Botrytis risk 30-50%), and enables better spray coverage. Timing: 2-3 weeks post-veraison for reds (exposes fruit while avoiding sunburn). (2) Hedging/topping: controls shoot length and lateral growth. Target: final canopy 1.0-1.2m above fruit zone wire. Excessive hedging triggers lateral growth that densifies the canopy. (3) Shoot thinning: remove double shoots, non-fruitful shoots, and shoots in shaded positions. Target: 6-8 shoots per foot of cordon (VSP system). (4) Catch wires: position shoots vertically for even light distribution." },
        { type: "paragraph", text: "Precision Canopy Assessment: Traditional canopy assessment requires walking every row -- subjective and impractical for large vineyards. Drone or ground-robot-mounted hyperspectral cameras measure: (1) Canopy volume (3D reconstruction from stereo imaging). (2) Leaf area index (LAI, from PAR sensors or NDVI). (3) Fruit zone light exposure (transmitted light sensors at fruit level). (4) Disease risk (thermal + visual indicators of moisture retention). AI analyzes these inputs and generates per-row canopy management prescriptions: which rows need leaf removal, which need hedging, and which need no intervention. Labor savings: 25-40% compared to walking every row." },
        { type: "paragraph", text: "Economics of Zone Management: Case study: 100-acre Napa Cabernet vineyard, 5 management zones. Benefits: 15-25% fertilizer savings ($15-25/acre), 20-30% water savings ($10-20/acre), 10-15% labor savings on canopy management ($20-30/acre), plus 30-60% revenue improvement from selective harvesting ($200-400/acre additional). Total benefit: $245-525/acre/year. Investment: zone mapping ($5-15/acre/year), VRA equipment subscription ($3-8/acre/year), management software ($2-5/acre/year). Net benefit: $219-497/acre/year. Payback: immediate (year 1). 100-acre vineyard total annual improvement: $21,900-49,700." },
        { type: "note", tone: "info", text: "The single most impactful canopy management practice for most vineyards is fruit zone leaf removal 2-3 weeks post-veraison. The cost is $50-100/acre (manual) or $30-50/acre (mechanical), and the return is 20-40% improvement in anthocyanin content, 30-50% reduction in Botrytis risk, and measurably higher wine quality scores. This is the highest-ROI canopy practice in viticulture." },
        { type: "code", text: "ZONE MANAGEMENT ECONOMICS (100-acre vineyard)\n\nVRA INPUT SAVINGS\n─────────────────\nInput        │ Uniform │ VRA Zone    │ Savings\n─────────────┼─────────┼─────────────┼─────────\nFertilizer   │ $25/ac  │ $15-20/ac   │ 15-25%\nWater/irrig. │ $50/ac  │ $35-40/ac   │ 20-30%\nCanopy labor │ $200/ac │ $170-180/ac │ 10-15%\n\nSELECTIVE HARVEST REVENUE GAIN\n──────────────────────────────\nTier      │ % Block │ $/Ton    │ Revenue/Acre\n──────────┼─────────┼──────────┼─────────────\nReserve   │ 20%     │ $5,000   │ $1,000\nPremium   │ 50%     │ $2,500   │ $1,250\nEntry     │ 30%     │ $1,200   │ $360\n──────────┼─────────┼──────────┼─────────────\nTotal     │ 100%    │          │ $2,610\nvs Single-pass: $1,600/acre\nGain: +$1,010/acre\n\nCANOPY MANAGEMENT PRESCRIPTIONS\n─────────────────────────────────\nZone Vigor │ Leaf Removal │ Hedging  │ Shoot Thin\n───────────┼──────────────┼──────────┼───────────\nLow        │ Skip         │ None     │ Minimal\nModerate   │ Fruit zone   │ Standard │ Standard\nHigh       │ Full fruit + │ Aggressive│ Aggressive\n           │ upper canopy │          │\n\nFRUIT ZONE LEAF REMOVAL ROI\n────────────────────────────\nCost:        $30-100/acre\nBenefit:     +20-40% anthocyanins\n             -30-50% Botrytis risk\n             +$200-500/acre quality\nROI:         200-500%\nHighest-ROI canopy practice" },
        { type: "video", caption: "Data-driven vineyard precision management with VINPREC.", url: "https://www.youtube.com/watch?v=n3vL5yPQllg" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MDPI — Winnie: Sensor-Based System for Real-Time Wine Monitoring",
              url: "https://www.mdpi.com/2076-3417/15/21/11317",
              note: "Modular low-cost IoT system for remote monitoring of wine fermentation parameters.",
            },
            {
              label: "PMC — SmartBarrel System for Wine Fermentation Monitoring",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12252443/",
              note: "IoT-based sensory system that monitors and forecasts wine fermentation processes.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the target winter pruning weight for quality wine grape production?", options: ["10-20 grams per vine", "35-45 grams per vine -- below 30g indicates declining health, above 50g indicates excessive vigor", "100+ grams per vine", "Pruning weight does not matter"], answerIndex: 1 },
          { question: "Why is fruit zone leaf removal the highest-ROI canopy practice?", options: ["It is required by regulation", "It is free", "At $30-100/acre cost, it delivers 20-40% anthocyanin improvement, 30-50% Botrytis risk reduction, and $200-500/acre quality gain (200-500% ROI)", "It reduces yield the most"], answerIndex: 2 },
          { question: "How much net annual benefit does zone management generate for a 100-acre Napa vineyard?", options: ["$500,000", "Zone management costs more than it saves", "About $1,000", "$21,900-49,700 through input savings ($15-30/acre) and selective harvest revenue ($1,010/acre) minus management costs"], answerIndex: 3 },
          { question: "When should leaf removal be performed on red wine grape varieties?", options: ["2-3 weeks post-veraison -- exposes fruit to light for anthocyanin synthesis while avoiding early-season sunburn risk", "During harvest", "In winter during dormancy", "At bud break"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Water Stress Monitoring, RDI & Precision Irrigation",
      objectives: [
        "Understand — how water stress indicators (leaf water potential, trunk sensors, thermal) guide irrigation.",
        "Apply — schedule regulated deficit irrigation by growth stage.",
        "Analyze — interpret stress thresholds without harming yield or quality.",
        "Create — a season-long precision irrigation plan for a vineyard.",
      ],
      content: [
        { type: "paragraph", text: "Controlled water stress is a quality tool in viticulture -- mild deficit between veraison and harvest concentrates flavors by reducing berry size and increasing skin-to-juice ratio, but crossing into severe stress shuts down photosynthesis, halts ripening, and can kill fruiting buds for next year. The skill is holding the line at the edge of beneficial stress, measured precisely rather than guessed. AI irrigation systems that integrate soil moisture, vine water status, weather data, and crop models make this precision achievable at commercial scale." },
        { type: "paragraph", text: "Measuring Vine Water Status: (1) Midday stem water potential (SWP): the gold standard. Measure with a pressure chamber (Scholander bomb) on bagged leaves at solar noon. Values: -0.2 to -0.4 MPa (well-watered), -0.4 to -0.6 MPa (mild stress -- optimal for quality reds post-veraison), -0.6 to -0.8 MPa (moderate stress), <-0.8 MPa (severe stress -- damage occurring). Cost: $500-1,500 per pressure chamber. (2) Dendrometers: measure trunk diameter changes (shrinkage = water stress). Continuous, automated, but require species-specific calibration. (3) Sap flow sensors: measure transpiration rate per vine. Installed on 5-10 representative vines per zone. (4) Thermal imaging: canopy temperature elevation above air temperature indicates stomatal closure (stress). Drone-mounted thermal cameras at 2-5m resolution cover entire vineyards." },
        { type: "paragraph", text: "Regulated Deficit Irrigation (RDI) Protocols: RDI deliberately under-irrigates vines during specific growth stages to control vigor and concentrate flavors. Standard protocol for quality reds: (1) Budbreak to fruit set: full irrigation (maintain soil at field capacity). Vines need water for canopy establishment. (2) Fruit set to veraison: mild deficit (50-70% of ETc). Controls excessive canopy growth. (3) Veraison to harvest: controlled deficit (40-60% of ETc in deep soils, 60-80% in shallow/sandy soils). Concentrates flavors. Monitor SWP weekly -- do not exceed -0.7 MPa for Cabernet Sauvignon, -0.6 MPa for Pinot Noir. (4) Post-harvest: moderate irrigation to maintain vine health and bud fruitfulness for next year." },
        { type: "paragraph", text: "Precision Irrigation Technology: (1) Drip irrigation: standard in modern vineyards. Pressure-compensating emitters ensure uniform delivery across slopes and long rows. Flow rate: 0.5-2.0 L/hour per emitter. Emitter spacing: 0.5-1.0m along the row. (2) Variable-rate drip: zone-controlled valves adjust flow to each management zone independently. Controlled by AI based on real-time SWP and soil moisture data. (3) Soil moisture sensors: capacitance probes (Sentek, EnviroSCAN) at 2-3 depths per zone measure volumetric water content. Target: 50-70% available water capacity (AWC) in the rootzone. (4) ET-based scheduling: calculate daily crop evapotranspiration from weather data (Penman-Monteith equation) and crop coefficient (Kc, typically 0.3-0.5 for vines). Apply irrigation to replace actual ET deficit." },
        { type: "paragraph", text: "AI-Integrated Irrigation Decision Support: The most advanced systems integrate: (1) Real-time SWP from automated pressure chambers or thermal-estimated SWP. (2) Soil moisture profile from capacitance probes. (3) Weather forecast (next 7-10 days) for predicted ET and rainfall. (4) Crop model (growth stage, crop coefficient, root zone depth). (5) Vine response model (learned from historical SWP-yield-quality relationships). Output: daily irrigation prescription (mm per zone) with predicted SWP outcome. Winemakers set quality targets (e.g., maintain SWP at -0.5 MPa from veraison to harvest), and the AI achieves it within +/-0.05 MPa accuracy." },
        { type: "paragraph", text: "Economics of Precision Irrigation: Case study: 200-acre Cabernet vineyard in Napa Valley. Traditional irrigation: 24-36 acre-inches/year, uniform application. Precision RDI: 16-24 acre-inches/year, zone-variable. Water savings: 30-40% (8-12 acre-inches, at $500-800 per acre-inch = $4,000-9,600/year). Quality improvement: SWP-controlled fruit produces wines scoring 2-4 points higher on 100-point scales, translating to $5-15/bottle wholesale premium on 200 tons = $200,000-600,000/year additional revenue. Total benefit: $204,000-609,600/year. Investment: sensors ($20,000), zone valves ($15,000), AI software ($5,000/year). Payback: under 6 months." },
        { type: "note", tone: "warn", text: "The danger of RDI is overshooting the stress threshold. Once SWP drops below -0.8 MPa (for most varieties), stomata close completely, photosynthesis stops, and the vine begins cannibalizing stored carbohydrates. Recovery requires 2-3 weeks of full irrigation, and the damage to current fruit quality and next year's bud fruitfulness is irreversible. Always irrigate proactively when approaching the stress threshold -- it is far cheaper to maintain mild stress than to recover from severe stress." },
        { type: "code", text: "WATER STRESS MONITORING GUIDE\n\nSTEM WATER POTENTIAL (SWP) SCALE\n──────────────────────────────────\nSWP (MPa)  │ Stress Level      │ Action\n───────────┼────────────────────┼─────────────\n-0.2 to -0.4│ Well-watered      │ Reduce irrig\n-0.4 to -0.6│ Mild stress       │ Ideal (reds post-V)\n-0.6 to -0.8│ Moderate stress   │ Monitor closely\n< -0.8     │ Severe stress     │ Irrigate immediately\n< -1.2     │ Lethal            │ Permanent damage\n\nRDI PROTOCOL (Quality Red Wine)\n─────────────────────────────────\nStage          │ Duration       │ Irrigation\n───────────────┼────────────────┼────────────\nBudbreak-set   │ 4-6 weeks      │ 100% ETc\nSet-veraison   │ 6-8 weeks      │ 50-70% ETc\nVeraison-harv  │ 4-6 weeks      │ 40-60% ETc\nPost-harvest   │ 4-8 weeks      │ 60-80% ETc\n\nETc = Crop evapotranspiration\nTarget SWP: -0.4 to -0.6 MPa (never <-0.7)\n\nPRECISION IRRIGATION ECONOMICS\n───────────────────────────────\nMetric               │ Traditional │ Precision RDI\n─────────────────────┼─────────────┼──────────────\nWater use            │ 24-36 ac-in │ 16-24 ac-in\nWater cost/ac        │ $500-800    │ $500-800\nWater savings        │ baseline    │ 30-40%\nWine quality premium │ baseline    │ +$5-15/bottle\nRevenue impact (200t)│ baseline    │ +$200-600K/yr\nTotal annual benefit │ baseline    │ +$204-610K\nInvestment           │ $0          │ $40K + $5K/yr\nPayback              │             │ <6 months" },
        { type: "video", caption: "Vineyard irrigation with a limited supply of water.", url: "https://www.youtube.com/watch?v=qogREDtQRgw" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "MDPI — Grape Quality Zoning and Selective Harvesting",
              url: "https://www.mdpi.com/2077-0472/12/6/852",
              note: "Economic efficiency of selective harvesting for small wineries producing super-premium wines.",
            },
            {
              label: "Finco 2022 — Precision Viticulture and Irrigation (MDPI)",
              url: "https://www.mdpi.com/2073-4441/14/9/1493",
              note: "Decision-oriented vine water balance model for optimizing precision irrigation.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What stem water potential (SWP) range is ideal for quality red wine production post-veraison?", options: ["-0.1 to -0.2 MPa -- well-watered vines produce best wine", "-0.4 to -0.6 MPa -- mild stress concentrates flavors without halting photosynthesis", "-0.8 to -1.0 MPa -- stressed vines always produce better wine", "SWP does not matter for wine quality"], answerIndex: 1 },
          { question: "Why is it critical never to let SWP drop below -0.8 MPa?", options: ["The soil becomes too dry to measure", "The vine looks ugly", "Stomata close completely, photosynthesis stops, and recovery requires 2-3 weeks of full irrigation with permanent damage to current fruit and next year's bud fruitfulness", "It wastes water"], answerIndex: 2 },
          { question: "What is the total annual benefit of precision RDI for a 200-acre Napa Cabernet vineyard?", options: ["$1 million", "Precision irrigation costs more than it saves", "About $5,000", "$204,000-609,600 through 30-40% water savings ($4,000-9,600) plus wine quality premium ($200,000-600,000 on 200 tons)"], answerIndex: 3 },
          { question: "When should vines receive full irrigation during the growing season?", options: ["Budbreak to fruit set for canopy establishment, then reduce to deficit irrigation for quality", "Only after harvest", "Vines never need irrigation", "Throughout the entire season"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Smart Barrels, Wine Aging Analytics & Blending Optimization",
      objectives: [
        "Understand — how wine aging chemistry changes in barrel and tank.",
        "Apply — use barrel sensors and analytics to track oxygen and temperature.",
        "Analyze — compare lots to guide blending decisions.",
        "Create — design a blending trial with measurable quality targets.",
      ],
      content: [
        { type: "paragraph", text: "Barrel aging is where wine develops complexity -- micro-oxygenation through oak staves polymerizes tannins (smoothing astringency), vanillin and lactones from the wood add flavor, and slow evaporation concentrates the wine. But barrel aging is also the highest-cost phase of winemaking ($400-1,200 per barrel per 18-24 months) with the most uncertainty. Smart barrels with embedded sensors and AI aging models are transforming this from art to precision science." },
        { type: "paragraph", text: "Smart Barrel Technology: (1) Embedded sensors: temperature, humidity, oxygen ingress rate, wine volume (ullage), and liquid density sensors inside the barrel stave. Data transmitted via BLE to a barrel-ring reader. Cost: $200-400 per instrumented barrel (vs $400-1,200 for the barrel itself). (2) Oxygen management: different barrel treatments (heavy toast, medium toast, light toast,American vs French oak) transmit oxygen at different rates. Smart barrels measure actual oxygen transmission rate (OTR), enabling precise aging management. Target OTR: 2-5 mg O2/L/month for most reds. (3) Ullage monitoring: evaporation (angel's share, 2-5% per year) reduces wine volume. Smart barrels alert when ullage exceeds threshold, preventing oxidation from excessive headspace." },
        { type: "paragraph", text: "AI Aging Prediction: Machine learning models trained on chemical analysis data from thousands of barrel samples predict: (1) Optimal racking time (when lees should be separated from clear wine). (2) Peak aging duration (when oak integration, tannin polymerization, and aromatic development reach their optimum before decline begins). (3) Barrel-to-barrel variation (some barrels develop faster than others -- AI identifies which are ready early and which need more time). Models use: barrel age, toast level, wine chemistry at filling, temperature history, and OTR data. Prediction accuracy: +/-2 months for peak drinking window (validated against expert panels)."},
        { type: "paragraph", text: "Blending Optimization: The final blend determines wine style and price. Traditional blending: winemaker tastes dozens of trial blends over weeks, adjusting ratios by intuition. AI-assisted blending: (1) Chemical profiles of each lot (50-200 individual measurements: phenolics, aromatics, structural compounds). (2) Historical data on which chemical profiles produce which sensory outcomes. (3) Target wine style (e.g., 'rich, full-bodied with vanilla notes and smooth finish'). (4) AI recommends optimal assemblage ratios achieving the target profile at minimum cost. Results: blending time reduced from weeks to days, consistency across vintages improves (critical for brand reliability), and reserve wine allocation is optimized (highest-value use of each lot)."},
        { type: "paragraph", text: "Oak Selection Intelligence: Not all oak is equal. French oak (Quercus robur/petraea): tighter grain, more subtle tannins, higher cost ($800-1,200/barrel). American oak (Quercus alba): wider grain, stronger vanilla/coconut character, lower cost ($400-700/barrel). Hungarian, Slavonian, and other origins offer intermediate profiles. AI blending models can recommend oak origin, toast level, and barrel age for each wine style. Premium Bordeaux: 60% French, new to 2-year-old, medium-plus toast. Fruit-forward Pinot Noir: 30% French, 1-year-old, medium toast. Value Cabernet: 40% American, neutral, light toast." },
        { type: "paragraph", text: "Financial Impact: A 5,000-barrel winery using smart barrel technology and AI blending: barrel cost optimization (right barrel for right wine = 10-15% better oak utilization, saving $30,000-60,000/year), reduced over-aging waste (5-8% of barrels are over-aged each vintage = $10,000-25,000 saved), blending efficiency (2-3 days vs 2-3 weeks = labor savings + faster time-to-market), and quality premium (consistent blend = $2-5/bottle premium on 5,000 cases = $120,000-300,000/year). Total benefit: $160,000-385,000/year. Investment: $100,000-200,000 in instrumented barrels + $10,000-20,000/year software. Payback: 8-18 months." },
        { type: "note", tone: "info", text: "For wineries not yet ready for smart barrels, start with one simple investment: a $300 digital density meter (Anton Paar DMA35 or equivalent) for regular must and wine density measurements. Accurate density tracking (which correlates to sugar/alcohol) during fermentation and aging provides 60% of the analytical value at 5% of the smart barrel investment." },
        { type: "code", text: "SMART BARREL & BLENDING GUIDE\n\nSMART BARREL SENSOR SPECS\n───────────────────────────\nSensor         │ Measurement    │ Accuracy   │ Cost/Barrel\n───────────────┼────────────────┼────────────┼────────────\nTemperature    │ Wine temp      │ +/-0.2C    │ $50-100\nOxygen (OTR)   │ O2 ingress     │ +/-0.5 mg/L│ $80-150\nUllage         │ Wine volume    │ +/-5mm     │ $40-80\nDensity        │ Sugar/alcohol  │ +/-0.5 g/L │ $30-60\nHumidity       │ Ambient RH     │ +/-2%      │ $20-40\n               │                │ Total      │ $200-400\n\nOAK SELECTION BY WINE STYLE\n─────────────────────────────\nStyle           │ Origin   │ Age    │ Toast  │ Cost\n────────────────┼──────────┼────────┼────────┼──────\nBordeaux reserve │ French   │ New-2yr│ Med-Hi │ $1,000+\nPinot Noir      │ French   │ 1yr    │ Medium │ $800-1K\nFruit Cabernet  │ American │ Neutral│ Light  │ $400-600\nValue red       │ Mixed    │ 2yr+   │ Light  │ $300-500\n\nBLENDING OPTIMIZATION\n──────────────────────\nTraditional:  2-3 weeks, intuition-based\nAI-assisted:  2-3 days, data-driven\nImprovement:  +$2-5/bottle consistency premium\n              +10-15% better oak utilization\n              -5-8% over-aging waste\n\nFINANCIAL IMPACT (5,000-barrel winery)\n──────────────────────────────────────\nBenefit                    │ Annual Value\n───────────────────────────┼─────────────\nOak utilization savings    │ $30,000-60K\nReduced over-aging waste   │ $10,000-25K\nBlending labor efficiency  │ $15,000-30K\nQuality premium ($2-5/btl) │ $120,000-300K\n───────────────────────────┼─────────────\nTotal annual benefit       │ $160,000-385K\nInvestment                 │ $100-200K + $10-20K/yr\nPayback                    │ 8-18 months" },
        { type: "video", caption: "How oak barrel aging transforms wine.", url: "https://www.youtube.com/watch?v=zfNDiIFBIsU" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "ScienceDirect — CWSI-Based IoT Decision Support for Wine Grape",
              url: "https://www.sciencedirect.com/science/article/pii/S2772375523000321",
              note: "IoT DSS for precision irrigation of wine grape in commercial vineyards under semiarid conditions.",
            },
            {
              label: "CropX — AI-Powered Vision: Measuring Vineyard Water Stress",
              url: "https://cropx.com/2026/03/24/ai-powered-cropx-vision-measuring-vineyard-water-stress/",
              note: "Monitor vine water stress more frequently and across larger areas than traditional methods.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the optimal oxygen transmission rate (OTR) for most red wine barrel aging?", options: ["0 mg/L -- completely sealed", "2-5 mg O2 per liter per month, providing controlled micro-oxygenation that polymerizes tannins and develops complexity", "20-30 mg/L -- high oxygen for fast aging", "OTR does not matter for barrel aging"], answerIndex: 1 },
          { question: "How does AI blending optimization improve on traditional trial blending?", options: ["Traditional blending is always superior", "AI cannot blend wine", "AI reduces blending time from weeks to days, improves vintage-to-vintage consistency, and optimizes reserve allocation, translating to $2-5/bottle premium", "AI eliminates the need for tasting"], answerIndex: 2 },
          { question: "What is the typical payback period for smart barrel technology in a 5,000-barrel winery?", options: ["Smart barrels never pay back", "1 month", "5-10 years", "8-18 months through $160,000-385,000 annual benefit vs $110,000-220,000 investment"], answerIndex: 3 },
          { question: "What is the simplest first investment for wineries not yet ready for smart barrels?", options: ["A $300 digital density meter providing 60% of the analytical value at 5% of smart barrel cost", "Install cameras in the barrel room", "Hire a consulting enologist", "Buy all new French barrels"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Harvest Zoning, Multi-Tier Pricing & Vineyard Business Strategy",
      objectives: [
        "Understand — how harvest zoning and quality mapping segment a vineyard's output.",
        "Apply — grade blocks by quality potential before harvest.",
        "Analyze — map quality tiers to revenue under multi-tier pricing.",
        "Create — a harvest-and-pricing business strategy for the vintage.",
      ],
      content: [
        { type: "paragraph", text: "The payoff of precision viticulture lands at the weighbridge: yield monitors on harvesters map kilograms per vine row-by-row, and when paired with must analysis (Brix, pH, total phenolics) per load, you build a quality map of every block that reveals which areas consistently produce premium fruit and which are better suited for entry-level wine. This data transforms a vineyard from a single-price commodity supplier into a multi-tier value extractor." },
        { type: "paragraph", text: "Selective Harvesting Economics: Instead of harvesting an entire block at once, use maturity and quality zone data to sort fruit by quality tier as it is picked: (1) Reserve tier (top 15-25% of block): highest anthocyanins, optimal Brix and pH, from the most favorable micro-zones. Sells at $4,000-6,000/ton or bottled at $40-80/bottle. (2) Premium tier (40-50% of block): good quality but not exceptional. Sells at $2,000-3,000/ton or bottled at $15-30/bottle. (3) Entry tier (25-35% of block): lower concentration, higher yields. Sells at $800-1,500/ton or bottled at $8-15/bottle. Same vineyard, same vintage, three price tiers. Weighted revenue per acre improves 30-60% compared to uniform single-pass harvesting." },
        { type: "paragraph", text: "Multi-Year Quality Mapping and Decision Support: Single-season maps show current performance; multi-year maps (3-5+ years) reveal persistent patterns that justify capital investment: (1) Consistently underperforming corners (low yield, poor quality year after year): justify replanting with different rootstock suited to that soil type, or conversion to a different block boundary. (2) Persistent high-quality zones: identify candidates for reserve wine designation and premium pricing. (3) Increasing variability over time: may indicate declining soil health, irrigation system failure, or rootstock incompatibility -- triggering targeted investigation before major losses. (4) Vintage-independent zone rankings: some zones perform well in wet years, others in dry years -- blending from complementary zones stabilizes production across vintages." },
        { type: "paragraph", text: "Machine Harvesting with Zone Intelligence: Modern mechanical harvesters (Gregoire, Pellenc, New Holland) with GPS, yield monitoring, and zone-programmed routes execute selective harvesting economically at scale. Technology enables: (1) Zone-specific harvest timing (the harvester is dispatched to zone A on Monday, zone B on Thursday). (2) Real-time Brix measurement (NIR sensors on the harvester measure incoming fruit quality, diverting loads to different receiving bins). (3) Yield recording per row (building the quality map for next year's management). (4) GPS-guided routes optimized for minimal soil compaction. Cost of mechanical selective harvesting: $200-300/acre (vs $500-800/acre for hand harvesting selective passes)." },
        { type: "paragraph", text: "Contract and Pricing Strategy: Data-literate growers capture premium pricing from wineries that increasingly value documented quality. (1) Zone-separated contracts: sell fruit from specific management zones at tiered prices, with quality documentation (NIR analysis, yield data, vine water status history). (2) Quality guarantees: if historical data shows consistent performance, offer guaranteed minimum Brix, pH, or phenolic levels -- wineries pay 10-20% premium for this certainty. (3) Custom clone/rootstock programs: use zone data to justify investing in premium clones (Dijon Pinot Noir, Bordeaux Cabernet selections) in the highest-performing zones, commanding top-tier pricing. (4) Vineyard-to-bottle partnerships: share quality data with partner wineries for co-branded single-vineyard wines at retail prices ($30-100/bottle) where the grower receives $5-15/bottle royalty." },
        { type: "paragraph", text: "Technology Stack ROI Summary: For a 200-acre premium wine vineyard: NDVI mapping + soil EC ($3-15/acre/year), zone soil sampling ($8-15/acre/year), yield mapping (included with harvest), NIR spectroscopy ($15,000-30,000 amortized), precision irrigation ($10-20/acre/year), smart barrels ($200-400/barrel). Total technology investment: $15,000-40,000/year. Returns: input savings ($20-50/acre = $4,000-10,000) + selective harvest premium ($500-1,500/acre = $100,000-300,000) + quality premium contracts ($20-50/ton = $4,000-10,000). Total return: $108,000-320,000/year. Net ROI: 270-800%." },
        { type: "note", tone: "info", text: "Wine quality maps are intellectual property. Multi-year data showing consistent quality zones, vine water status history, and yield patterns are valuable negotiating tools when discussing grape contracts with wineries. Treat your vineyard data as a business asset -- document it, store it, and leverage it in pricing discussions. Growers who provide data command 10-20% price premiums over those who sell on variety and appellation alone." },
        { type: "code", text: "SELECTIVE HARVEST ECONOMICS\n\nTIER REVENUE COMPARISON (per acre, 4-ton yield)\n──────────────────────────────────────────────────\nTier     │ % Yield │ $/Ton   │ $/Acre  │ Bottles/Acre\n─────────┼─────────┼─────────┼─────────┼─────────────\nReserve  │ 20%     │ $5,000  │ $400    │ 53 (at $60)\nPremium  │ 50%     │ $2,500  │ $500    │ 167 (at $20)\nEntry    │ 30%     │ $1,200  │ $144    │ 60 (at $12)\n─────────┼─────────┼─────────┼─────────┼─────────────\nTotal    │ 100%    │         │ $1,044  │ 280 bottles\n\nvs Single-pass (all at $1,800/ton): $720/acre\nImprovement: +45% revenue per acre\n\nMULTI-YEAR MAP DECISIONS\n──────────────────────────\nPattern                 │ Decision\n────────────────────────┼──────────────────────\nConsistently low yield  │ Replant with new rootstock\nConsistently high qual. │ Designate reserve zone\nIncreasing variability  │ Investigate soil/irrigation\nVintage-stable zones    │ Blend for consistency\n\nTECHNOLOGY STACK ROI (200-acre premium vineyard)\n──────────────────────────────────────────────────\nInvestment (annual)     │ Returns (annual)\n───────────────────────┼──────────────────────────\nNDVI/soil EC: $1-3K    │ Input savings: $4-10K\nZone sampling: $2-3K   │ Selective harvest: $100-300K\nNIR amortized: $5-10K  │ Quality contracts: $4-10K\nPrecision irrig: $2-4K │\nSmart barrels: $5-10K  │\n───────────────────────┼──────────────────────────\nTotal: $15-40K/yr      │ Total: $108-320K/yr\nNet ROI: 270-800%" },
        { type: "video", caption: "Wine business strategy — the bottle price formula.", url: "https://www.youtube.com/watch?v=ZIjdYOYPKYg" },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "PMC — SmartBarrel for Wine Fermentation Monitoring",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12252443/",
              note: "IoT-based sensory system for wine fermentation process monitoring and forecasting.",
            },
            {
              label: "NCD.io — IoT in the Barrel-Aged Spirits Industry",
              url: "https://ncd.io/blog/iot-in-the-barrel-aged-spirits-industry/",
              note: "Sensors for measuring temperature, humidity, pressure, and air quality in barrels.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much additional revenue per acre does selective multi-tier harvesting generate compared to single-pass harvesting?", options: ["About 5% more", "30-60% more by sorting fruit into reserve ($5,000/ton), premium ($2,500/ton), and entry ($1,200/ton) tiers from the same block", "Selective harvesting generates less revenue", "The same revenue"], answerIndex: 1 },
          { question: "What do multi-year quality maps reveal that single-season maps cannot?", options: ["Soil type only", "Nothing additional", "Persistent patterns that justify capital investment: consistently underperforming zones needing replanting, high-quality zones for reserve designation, and vintage-independent zone rankings", "Current weather conditions"], answerIndex: 2 },
          { question: "How do data-literate growers capture premium pricing from wineries?", options: ["Data has no impact on pricing", "By refusing to share any information", "By charging more without documentation", "By providing zone-separated quality documentation (NIR analysis, yield data, water status history) that justifies 10-20% price premiums over unsubstantiated sales"], answerIndex: 3 },
          { question: "What is the net ROI of a full precision viticulture technology stack for a 200-acre premium vineyard?", options: ["270-800% -- $108,000-320,000 annual returns against $15,000-40,000 investment", "0% -- technology costs exceed returns", "2,000%", "50%"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    }
  ]
};
