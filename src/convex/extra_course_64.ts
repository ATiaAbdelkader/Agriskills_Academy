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

export const extraCourse64: ExtraCourse = {
  title: "Precision Agriculture with GIS & AI",
  description: "Master Geographic Information Systems combined with AI for spatial analysis, zone management, variable rate application, and data-driven field management decisions.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 43,
  instructor: "Dr. Anton Petrov",
  instructorTitle: "GIS & Spatial Analytics Specialist",
  order: 64,
  modules: [
    {
      title: "GIS Fundamentals for Agriculture",
      objectives: [
        "Remember — define GIS and its core data types: vector and raster.",
        "Understand — explain how spatial data supports farm decisions.",
        "Apply — load and view field layers in a GIS.",
        "Analyze — interpret a layered map to answer a farm question.",
      ],
      content: [
        { type: "paragraph", text: "Geographic Information Systems (GIS) are the spatial brain of precision agriculture—integrating field boundaries, soil properties, yield data, satellite imagery, and weather into unified spatial databases that enable site-specific management decisions. Without GIS, precision agriculture is impossible; with it, every input can be optimized at sub-field resolution." },
        { type: "paragraph", text: "Data Models: Vector data represents discrete features as points (soil sampling locations, GPS-tagged observations), lines (drainage ditches, fence rows, tramlines), and polygons (field boundaries, soil map units, management zones). Each feature has attribute data (e.g., a soil polygon has pH, texture, OM). Raster data represents continuous surfaces as regular grid cells—elevation (DEM), satellite reflectance (NDVI), yield (tons/ha at each point), soil EC. Raster resolution determines management precision: 10m Sentinel-2 pixels cover 100m² per pixel; 1m drone imagery covers 1m²." },
        { type: "paragraph", text: "Coordinate Reference Systems (CRS): GPS devices output WGS84 latitude/longitude (angular coordinates, unsuitable for distance/area calculations). UTM (Universal Transverse Mercator) projects onto metric grids—accurate to within 0.01% for areas <100km². State Plane coordinates provide even higher accuracy (<0.001%) for specific regions. CRS choice matters: a 100-hectare field measured in WGS84 may appear 2-5% larger or smaller than its true metric area depending on latitude and projection. Always convert to a metric CRS (UTM) before calculating application rates, yields, or areas." },
        { type: "paragraph", text: "Essential GIS Layers for Precision Agriculture: (1) Field boundaries (vector polygons, often from digitized Google Earth or GPS-guided boundary mapping). (2) Soil maps (NRCS Web Soil Survey for regional, grid-sampled maps for field-specific—pH, OM, P, K, CEC at 1-2.5 acre grids). (3) Topography (DEM from LiDAR at 1-5m resolution—free from USGS 3DEP program, generating slope, aspect, curvature, TWI). (4) Yield history (3-5 years of combine yield maps, averaged for zone stability). (5) Satellite/drone imagery (Sentinel-2 free at 10m/5-day; Planet Labs at 3m/daily; drones at 2-5cm resolution). (6) EC maps (Veris or EM38 soil conductivity at 10-15mph). (7) Drainage networks (derived from DEM). (8) Infrastructure (roads, buildings, waterways, power lines). (9) Application records (as-applied maps from VRT equipment). (10) Weather data (rainfall, temperature, ET from weather stations or NOAA gridded data)." },
        { type: "paragraph", text: "Open-Source GIS Stack for Agriculture: QGIS (free desktop GIS with 1,000+ plugins—'Raster Calculator' for NDVI, 'Profile Tool' for transects, 'TimeManager' for animation). Python ecosystem: GeoPandas (vector operations), Rasterio (raster I/O), scikit-learn (spatial ML), GDAL (data conversion). PostGIS (spatial database for large-scale operations). Google Earth Engine (cloud-based satellite analysis at planetary scale). R spatial packages: sf, terra, stars for advanced analysis. Commercial alternatives: ArcGIS Pro ($3,500/year), Trimble Ag Software ($500-$5,000/year), John Deere Operations Center (free with equipment)."},
        { type: "paragraph", text: "Spatial Data Standards and Interoperability: ISO 11783 (ISOBUS/ISOXML) is the international standard for agricultural data exchange—prescription maps, as-applied data, and yield data all use this format. ADAPT (Agricultural Data Application Programming Toolkit) enables conversion between proprietary formats (John Deere, AGCO, CNH). OGC standards (WMS, WFS, GeoJSON) enable web-based sharing. The Open Ag Data Alliance promotes open data standards for farm data portability. Understanding these standards ensures your data flows between GIS software, equipment controllers, and farm management platforms." },
        { type: "note", tone: "info", text: "QGIS is the most powerful free GIS tool available. For precision agriculture, install the 'Processing' toolbox and the 'Raster' menu plugins. Key agricultural plugins: 'Digitizing Tools' for field boundaries, 'Profile Tool' for terrain cross-sections, and 'TimeManager' for temporal yield analysis. QGIS can read Shapefiles, GeoTIFFs, KML, and connect directly to PostGIS databases." },
        { type: "code", text: "PRECISION AGRICULTURE GIS DATA STACK\n═══════════════════════════════════════════════════════\n\nData Layer       │ Format      │ Resolution │ Source        │ Cost\n─────────────────┼─────────────┼────────────┼──────────────┼──────\nField boundaries │ Shapefile   │ 1cm-1m     │ GPS/digitize │ Free\nSoil survey      │ Polygon     │ 1:24000    │ NRCS WebSS   │ Free\nGrid soil sample │ Point       │ 1-2.5 acre │ Lab analysis │ $15-30/pt\nTopography (DEM) │ GeoTIFF     │ 1-5m       │ USGS 3DEP    │ Free\nYield map        │ ISOXML/SHV  │ 2-10m      │ Combine      │ Equipment\nSentinel-2 NDVI  │ GeoTIFF     │ 10m/5-day  │ ESA/Copernicus│ Free\nPlanet imagery   │ GeoTIFF     │ 3m/daily   │ Planet Labs  │ $0.10-0.50/mo\nDrone imagery    │ GeoTIFF     │ 2-5cm      │ DJI/senseFly │ $500-2K/flight\nEC map           │ Shapefile   │ 10-15ft    │ Veris/EM38   │ $8-12K/scan\nWeather (grid)   │ NetCDF      │ 4km/daily  │ NOAA/PRISM   │ Free\n\nCOORDINATE REFERENCE SYSTEMS\n─────────────────────────────\nCRS              │ Accuracy   │ Best For          │ Units\n─────────────────┼────────────┼───────────────────┼──────────\nWGS84            │ ±5-10m     │ GPS global pos.   │ Degrees\nUTM Zone         │ ±0.01%     │ Field analysis    │ Meters\nState Plane NAD83│ ±0.001%    │ Regional survey   │ Meters/ft\n──────────────────────────────────────────────────────────────\nAlways convert to UTM before calculating areas, rates, or yields\n\nOPEN-SOURCE GIS TOOLKIT\n────────────────────────\nTask              │ Tool              │ Cost\n──────────────────┼───────────────────┼──────────\nDesktop mapping   │ QGIS              │ Free\nVector analysis   │ GeoPandas + Python│ Free\nRaster analysis   │ Rasterio + numpy  │ Free\nSpatial ML        │ scikit-learn      │ Free\nDatabase          │ PostGIS           │ Free\nCloud analysis    │ Google Earth Eng. │ Free*\nData conversion   │ GDAL/OGR CLI      │ Free\n*Free for research; commercial use requires license" },
        { type: "video", caption: "What is GIS? A guide to geographic information systems.", url: "https://www.youtube.com/watch?v=Hau_ZCmN8eU", summary: "An introduction to geographic information systems (GIS). It explains what GIS is and what it is used for." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "QGIS Open Source GIS",
        url: "https://qgis.org/",
        note: "Free GIS platform for spatial analysis and mapping.",
        },
        {
        label: "McGill QGIS Precision Agriculture Tutorial",
        url: "https://adamchukpa.mcgill.ca/qgis/index.html",
        note: "Step-by-step open-source GIS for agriculture.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does vector data represent in agricultural GIS?", options: ["Continuous surfaces like elevation and NDVI", "Discrete features like field boundaries, soil sampling points, and drainage ditches", "Time-series weather data only", "Crop yield trends over decades"], answerIndex: 1 },
          { question: "Why must agricultural spatial data be converted from WGS84 to a metric CRS (UTM) before analysis?", options: ["WGS84 cannot store attribute data", "WGS84 is more accurate than UTM", "WGS84 uses angular coordinates (degrees) that produce inaccurate distance and area measurements—UTM provides metric results accurate to 0.01%", "UTM is required by all government regulations"], answerIndex: 2 },
          { question: "What is the ISO 11783 (ISOBUS/ISOXML) standard and why does it matter for precision agriculture?", options: ["A GPS accuracy standard", "A soil sampling protocol standard", "A fertilizer formulation standard", "An international data exchange standard ensuring prescription maps, yield data, and as-applied data flow between GIS software and equipment controllers from different manufacturers"], answerIndex: 3 },
          { question: "What is the minimum essential GIS data stack for a precision agriculture operation?", options: ["Field boundaries, soil maps, 3-5 years of yield history, topography (DEM), and satellite/drone imagery", "Only GPS coordinates", "Just weather data and crop rotation plans", "Just satellite imagery"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Yield Mapping & Variability Analysis",
      objectives: [
        "Remember — describe how yield maps are produced.",
        "Understand — explain what yield variability reveals about a field.",
        "Apply — read a yield map and identify stable high and low zones.",
        "Analyze — investigate the causes behind yield patterns.",
      ],
      content: [
        { type: "paragraph", text: "Yield maps are the most valuable dataset in precision agriculture—they reveal the spatial distribution of productivity across a field, explain why certain areas underperform, and guide every subsequent management decision from soil sampling to fertilizer application." },
        { type: "paragraph", text: "Yield Monitor Technology: Modern combines use mass flow sensors (impact plate measuring grain impact force ±2% accuracy, or optical sensors using infrared beam interruption) paired with moisture sensors (capacitance-based, ±0.5% moisture accuracy). GPS (RTK ±2cm) tags each data point. Sampling rate: 1-2 readings/second at 5-10 mph produces 1 reading per 2-4 meters. A 100-hectare field generates 25,000-50,000 raw data points per harvest. Grain moisture correction is critical: uncorrected yield can be off by 10-15% when moisture varies across the field." },
        { type: "paragraph", text: "Data Cleaning Protocol: Raw yield data contains systematic errors that must be corrected before analysis. (1) Start/end-of-row artifacts: the first and last 5-10 seconds of each pass show elevated/depressed readings as the header engages/disengages—remove or cap at ±2 standard deviations. (2) Gap filling: during headland turns, the header is empty but the sensor may register—interpolate from adjacent data. (3) Moisture calibration: verify monitor moisture against lab-dried samples (at least 10 samples per field). (4) GPS errors: remove points outside field boundaries. (5) Equipment stops: stationary readings create yield spikes—filter by minimum speed threshold (>1 mph). AI-assisted cleaning (isolation forest, local outlier factor) removes 5-15% of erroneous points while preserving genuine spatial variation." },
        { type: "paragraph", text: "Variability Analysis Methods: (1) Descriptive statistics: mean yield, coefficient of variation (CV—fields with CV >20% are strong VRT candidates), range (max-min). (2) Heatmaps: inverse distance weighting (IDW, fast but assumes uniform density) or ordinary kriging (accounts for spatial structure, provides prediction uncertainty). (3) Semivariogram analysis: plots variance versus distance—reveals the range (distance over which yield is correlated), sill (total variance), and nugget (measurement error). Range = 50-200m is typical for yield, indicating meaningful spatial structure. (4) Hot spot analysis: Getis-Ord Gi* statistic identifies statistically significant high-yield and low-yield clusters with p-values." },
        { type: "paragraph", text: "Spatial Statistics for Yield: Moran's I measures global spatial autocorrelation: I > 0.3 indicates strong clustering (yield patterns are non-random, VRT justified). I near 0 indicates randomness (VRT may not help). Local Indicators of Spatial Association (LISA) classify each location as: High-High (productive cluster), Low-Low (unproductive cluster), High-Low or Low-High (outliers indicating local anomalies like drainage issues or soil compaction). LISA maps are the most actionable output for management zone delineation." },
        { type: "paragraph", text: "Multi-Year Yield Analysis: Single-year yield maps reflect a combination of true spatial productivity and year-specific weather effects. Averaging 3-5 years of yield maps separates signal from noise. Stable zones (consistently high or low across all years) are the strongest VRT targets—management changes in these zones have predictable outcomes. Variable zones (high one year, low the next) indicate weather-sensitive areas—may need drainage or variety changes rather than nutrient adjustments. The zone stability index (correlation between year pairs) should exceed 0.6 to justify zone-specific management." },
        { type: "note", tone: "warn", text: "Never use a single year of yield data for management decisions. Research shows that 40-60% of yield variability in any single year is due to weather, not spatial factors. A minimum of 3 years of yield data is needed to identify stable management zones. Two years is the absolute minimum, but zone reliability drops significantly." },
        { type: "code", text: "YIELD DATA ANALYSIS PIPELINE\n═══════════════════════════════════════════════════════\n\n1. DATA COLLECTION\n──────────────────\nSensors:  Impact plate ±2% (grain flow)\n          Capacitance ±0.5% (moisture)\n          RTK-GPS ±2cm (position)\nRate:     1-2 readings/sec = 1 per 2-4m\nVolume:   25,000-50,000 points per 100 ha\n\n2. DATA CLEANING\n──────────────────\n□ Remove start/end of row artifacts\n□ Filter stationary readings (speed <1 mph)\n□ Moisture calibration (10+ lab samples)\n□ Remove out-of-bound GPS points\n□ AI outlier detection (Isolation Forest)\n→ Typically removes 5-15% of raw points\n\n3. INTERPOLATION\n──────────────────\nMethod        │ Speed │ Accuracy │ Uncertainty\n──────────────┼───────┼──────────┼─────────────\nIDW (power=2) │ Fast  │ Moderate │ No\nOrdinary Kriging│ Med │ High     │ Yes\nUniversal Kriging│ Slow│ Highest  │ Yes\nGaussian Process│ Very slow│ Highest│ Yes\n→ Grid resolution: 5-10m for most applications\n\n4. STATISTICAL ANALYSIS\n──────────────────\nMetric              │ Threshold │ Implication\n────────────────────┼───────────┼───────────────\nCV > 20%            │ Yes       │ Strong VRT candidate\nMoran's I > 0.3     │ Yes       │ Non-random spatial pattern\nZone stability > 0.6│ Yes       │ Stable zones for VRT\n\n5. MANAGEMENT ZONE OUTPUT\n──────────────────\nHigh-yield zones: Optimize for maximum production\n  → Higher seeding rates, full fertility\nMedium-yield zones: Balance input vs. return\n  → Moderate rates, standard management\nLow-yield zones: Diagnose cause before investing\n  → Soil test, drainage assessment, root zone analysis\n\nYIELD VARIABILITY BENCHMARKS\n─────────────────────────────\nCrop     │ Avg Yield │ CV (typical) │ VRT Savings\n─────────┼───────────┼──────────────┼─────────────\nCorn     │ 10-12 t/ha│ 12-20%       │ $30-80/ha\nSoybean  │ 3-4 t/ha  │ 10-18%       │ $20-50/ha\nWheat    │ 4-6 t/ha  │ 8-15%        │ $15-40/ha\nCotton   │ 1.5-2 t/ha│ 15-25%       │ $25-60/ha\nRice     │ 8-10 t/ha │ 10-20%       │ $20-50/ha" },
        { type: "video", caption: "Reading yield maps — guidelines for extracting data from precision agriculture trials.", url: "https://www.youtube.com/watch?v=zYfK-pF_zK8", summary: "A video on reading yield maps from precision agriculture trials. It gives guidelines for extracting data from a yield map to study variability." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Precision Zones QGIS Plugin (MDPI)",
        url: "https://www.mdpi.com/2624-7402/7/12/420",
        note: "Reproducible workflow bridging spatial analysis and PA.",
        },
        {
        label: "Piccoli 2023 Open-source GIS for Soil Data",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10143508/",
        note: "Collection, visualization and spatial analysis of soil data.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is multi-year yield averaging (3-5 years) critical before making management zone decisions?", options: ["It saves data storage space", "40-60% of yield variability in any single year is due to weather, not spatial factors—averaging separates true productivity patterns from year-specific weather noise", "It increases GPS accuracy", "It is required by federal law"], answerIndex: 1 },
          { question: "What does Moran's I statistic tell you about yield patterns in a field?", options: ["The soil organic matter content", "The total yield per hectare", "Whether yield patterns are clustered (I > 0.3 = non-random, VRT justified) or randomly distributed (I near 0 = VRT may not help)", "The optimal seeding rate"], answerIndex: 2 },
          { question: "What is a LISA (Local Indicators of Spatial Association) map used for in yield analysis?", options: ["Measuring rainfall distribution", "Calculating fertilizer application rates", "Showing the field's global average yield", "Classifying each location as High-High, Low-Low, High-Low, or Low-High cluster/outlier for targeted management"], answerIndex: 3 },
          { question: "What should you do with a low-yield zone identified from yield maps?", options: ["Diagnose the cause through soil testing and drainage assessment before investing—low yield may indicate compaction, poor drainage, or low organic matter", "Ignore it if the zone is small", "Convert it to a different crop immediately", "Immediately increase fertilizer to boost yield"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Management Zone Delineation",
      objectives: [
        "Remember — define a management zone.",
        "Understand — explain how soil, yield, and elevation data define zones.",
        "Apply — delineate management zones from multiple layers.",
        "Evaluate — judge whether zone-based management pays for a field.",
      ],
      content: [
        { type: "paragraph", text: "Management zones divide fields into spatially contiguous areas of similar characteristics for site-specific management. Well-designed zones enable variable rate application that matches inputs to local productivity potential—applying more where returns are highest and reducing where returns are low." },
        { type: "paragraph", text: "Data Sources for Zone Delineation: (1) Yield history (3-5 year average—most important single layer, captures 40-60% of zone variability). (2) Soil EC maps (Veris 3100 measures EC at 0-30cm and 0-90cm—correlates with texture, OM, CEC; rapid 10-15mph field scanning). (3) Topographic position (elevation, slope, TWI from LiDAR DEM—correlates with water accumulation, erosion, and depth). (4) Satellite NDVI (early-season NDVI correlates with yield potential before canopy closure—Sentinel-2 at 10m resolution). (5) Soil grid sampling (pH, P, K, OM at 2.5-acre grids—direct measurement, gold standard for nutrient zones). (6) Appearer/history (crop rotation, previous applications, drainage tiles)."},
        { type: "paragraph", text: "Unsupervised Clustering Methods: K-means partitions field pixels into K groups by minimizing within-cluster variance across all input layers. Optimal K determined by: silhouette analysis (maximize within-cluster similarity, minimize between-cluster similarity), gap statistic (compare to random null), and practical constraint (3-6 zones are manageable; >8 creates operational complexity). Fuzzy c-means assigns each pixel a probability of belonging to each zone—useful when zone boundaries are gradual rather than sharp. Self-Organizing Maps (SOM) handle high-dimensional data and preserve topological relationships—useful when integrating >10 data layers." },
        { type: "paragraph", text: "Supervised Classification: When you have ground truth data (soil samples from representative locations within each zone), supervised methods achieve higher accuracy. Random Forest classifiers trained on multi-layer raster data classify entire fields based on labeled training points. Advantages: handles non-linear relationships, provides feature importance (which layers matter most for each zone), and outputs probability maps showing classification confidence. SVM (Support Vector Machine) excels when training data is limited (<50 samples) by finding optimal decision boundaries in high-dimensional space." },
        { type: "paragraph", text: "Zone Optimization Principles: Too few zones (1-2) misses real variability—wastes inputs in low-need areas and under-applies in high-need areas. Too many zones (>8) creates operational complexity without meaningful management differences—equipment cannot change rates frequently enough. Sweet spot: 3-6 zones per field for most operations. Zone size constraint: must exceed the minimum controllable unit of the application equipment (typically 10-30 feet wide forVRT controllers). Zone boundaries should follow natural features (soil type changes, topographic breaks) when possible—they are more stable over time and easier to manage operationally." },
        { type: "paragraph", text: "Zone Validation and Maintenance: After delineation, collect 5-15 soil samples per zone to verify homogeneity. Within-zone variability (CV <15%) should be significantly less than between-zone variability (CV 20-40%). If within-zone CV exceeds 25%, the zone needs to be subdivided. Zone stability: re-evaluate every 3-5 years using updated yield data. Most zones are 70-85% stable over 5-year periods—gradual boundary adjustments are normal; wholesale changes indicate the delineation was poor." },
        { type: "note", tone: "info", text: "The simplest zone delineation approach often performs nearly as well as complex AI clustering: overlay 3-5 year average yield maps and divide into high (top 33%), medium (middle 34%), and low (bottom 33%) tertiles. This 'yield tertile' approach captures 70-80% of the benefit of sophisticated multi-layer clustering and requires no specialized GIS skills." },
        { type: "code", text: "MANAGEMENT ZONE DELINEATION METHODS\n═══════════════════════════════════════════════════════\n\nMETHOD COMPARISON\n──────────────────\nMethod           │ Zones │ Accuracy │ Skill  │ Best For\n─────────────────┼───────┼──────────┼────────┼──────────\nYield tertiles   │ 3     │ Good     │ Low    │ Quick start\nYield quartiles  │ 4     │ Good     │ Low    │ Simple VRT\nEC-based         │ 3-5   │ Good     │ Medium │ Texture/OM\nMulti-layer K-means│3-6  │ High     │ Medium │ Comprehensive\nSupervised RF    │ 3-8   │ Highest  │ High   │ With ground truth\nFuzzy c-means    │ 3-6   │ High     │ High   │ Gradual boundaries\n═══════════════════════════════════════════════════════\n\nZONE OPTIMALITY GUIDELINES\n───────────────────────────\nZones │ Operational │ Precision │ Recommendation\n──────┼─────────────┼───────────┼─────────────────\n1-2   │ Very easy    │ Low       │ Minimum viable\n3-4   │ Easy         │ Good      │ Most farms\n5-6   │ Moderate     │ High      │ Complex fields\n7-8   │ Difficult    │ Very high │ Only with auto-RT\n9+    │ Impractical  │ Diminishing│ Not recommended\n\nMULTI-LAYER WEIGHTING GUIDE\n───────────────────────────\nLayer             │ Weight Range │ Rationale\n──────────────────┼──────────────┼─────────────────\nYield history (3yr)│ 30-50%      │ Strongest predictor\nSoil EC            │ 15-25%      │ Texture/OM proxy\nTopography (TWI)   │ 10-20%      │ Water dynamics\nSatellite NDVI     │ 10-20%      │ Current crop vigor\nSoil grid samples  │ 10-20%      │ Direct measurement\n─────────────────────────────────────────────────────\nWeights vary by field—use Random Forest feature importance\nfor data-driven weight optimization\n\nZONE VALIDATION PROTOCOL\n─────────────────────────\nStep 1: Collect 5-15 soil samples per zone (stratified random)\nStep 2: Measure pH, OM, P, K, texture for each sample\nStep 3: Calculate within-zone CV (target <15%)\nStep 4: Calculate between-zone CV (target >20%)\nStep 5: ANOVA test: between-zone variation must be significant\nStep 6: If within-zone CV >25%, subdivide the zone\nStep 7: Document zone boundaries and update every 3-5 years" },
        { type: "video", caption: "Precision agriculture lesson 6: site-specific management — grid versus zone approaches.", url: "https://www.youtube.com/watch?v=4mUzKSwIAbk", summary: "Lesson six of a precision agriculture series on site-specific management. It compares grid and zone approaches to managing field variability." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "McGill QGIS Tutorial (zones)",
        url: "https://adamchukpa.mcgill.ca/qgis/index.html",
        note: "Yield map processing and variability zone identification.",
        },
        {
        label: "Melo 2025 Precision Zones Plugin",
        url: "https://www.mdpi.com/2624-7402/7/12/420",
        note: "Management zone delineation from yield data.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the recommended number of management zones per field for most agricultural operations?", options: ["1-2 zones", "3-6 zones—balancing precision with operational practicality", "10-15 zones", "20-30 zones"], answerIndex: 1 },
          { question: "How often should management zones be re-evaluated with updated data?", options: ["Every year", "Every 3-5 years—zones are typically 70-85% stable over 5-year periods", "Every 10-15 years", "Never once established"], answerIndex: 1 },
          { question: "What is the quickest zone delineation method that captures 70-80% of the benefit?", options: ["Manual zone drawing based on visual inspection", "Multi-layer K-means clustering with 10 data layers", "Yield tertile method: overlay 3-5 year average yield and divide into high/medium/low thirds", "Random Forest supervised classification"], answerIndex: 2 },
          { question: "What should you do if within-zone variability (CV) exceeds 25% after soil sampling?", options: ["Combine it with an adjacent zone", "Increase sampling density without changing zones", "Ignore it—the zones are still useful", "Subdivide the zone—high within-zone variability indicates the zone is not homogeneous enough for targeted management"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Variable Rate Technology (VRT)",
      objectives: [
        "Remember — describe variable rate application and its inputs.",
        "Understand — explain how zone maps drive variable seeding, fertiliser, and sprays.",
        "Apply — build a prescription map for one input.",
        "Evaluate — judge the economic response to variable rate application.",
      ],
      content: [
        { type: "paragraph", text: "Variable Rate Technology (VRT) is where precision agriculture delivers ROI—translating spatial analysis into actual input savings. VRT applies seed, fertilizer, lime, and chemicals at zone-specific rates using GPS-guided controllers that read prescription maps in real time." },
        { type: "paragraph", text: "VRT System Architecture: Three components must work together. (1) Prescription map: zone map with target rates per zone, formatted as ISOXML, Shapefile, or proprietary format. (2) GPS/RTK receiver: provides position with ±2cm accuracy to determine which zone the equipment is in. (3) Rate controller: adjusts application rate within 1-2 seconds of zone change (Typically hydraulic drive for granular products, PWM solenoids for liquid sprayers). ISO 11783 (ISOBUS) enables equipment from different manufacturers to communicate—the prescription map created in QGIS can be loaded into John Deere, AGCO, or CNH equipment." },
        { type: "paragraph", text: "VRT Seeding: Variable rate seeding adjusts plant population based on yield potential—higher populations in high-productivity zones (32,000-36,000 seeds/acre for corn in >180 bu/acre zones) and lower populations in drought-prone or low-fertility zones (24,000-28,000 seeds/acre in <120 bu/acre zones). The economic logic: in low-productivity zones, additional seeds cannot overcome the limiting factor (drought, poor soil), so extra seed is wasted money. In high-productivity zones, higher populations capture additional yield potential. Typical savings: $5-15/acre through reduced seed waste plus 2-5 bu/acre yield increase in optimized zones.ROI: $10-25/acre." },
        { type: "paragraph", text: "VRT Nitrogen Fertilizer: The highest-value VRT application. AI-optimized nitrogen prescription considers: soil nitrate test levels (grid sampled or sensor-predicted), yield removal (previous crop yield × 1.2 lb N/bu corn), organic matter mineralization (0.5-2% of OM N released per year), legume credit (40-150 lb N/acre from previous soybeans), weather forecast (rainfall prediction affects leaching risk), and crop growth stage (in-season topdress timing). AI models optimize for economic return (maximize profit, not yield) or environmental impact (minimize nitrate leaching). Typical savings: 15-30% on nitrogen ($20-60/acre) while maintaining yield." },
        { type: "paragraph", text: "VRT Lime Application: Soil pH varies significantly across fields—pH 5.5 in one zone and pH 7.2 in another is common within a single 100-acre field. Uniform liming over-applies in high-pH zones (wasting $20-40/acre) and under-applies in low-pH zones (losing $50-100/acre in yield). Variable rate lime uses soil grid sampling data or EM38 EC mapping (correlated with buffering capacity) to apply the exact tonnage needed per zone. Results visible in 1-2 seasons: more uniform crop color and stand. Savings: 20-40% compared to uniform application." },
        { type: "paragraph", text: "VRT Chemical Application: Targeted spraying applies herbicides, fungicides, and insecticides at variable rates based on zone-specific needs. Weed maps from scouting robots or drone imagery guide herbicide VRT—high weed pressure zones receive full rates, clean zones receive reduced rates or no application. Fungicide VRT uses disease risk maps (weather-based models + crop canopy sensors) to apply only where disease probability exceeds threshold. Savings: 20-40% on chemical costs ($10-30/acre) plus reduced environmental impact." },
        { type: "note", tone: "info", text: "VRT investment follows a priority order: (1) Lime VRT first—cheapest to implement, fastest visible results, biggest pH correction benefit. (2) Nitrogen VRT second—highest dollar value per acre of savings. (3) Seeding VRT third—moderate savings but operational benefits. (4) Chemical VRT last—requires real-time sensing infrastructure." },
        { type: "code", text: "VARIABLE RATE TECHNOLOGY COMPARISON\n═══════════════════════════════════════════════════════\n\nVRT Application │ Data Source       │ Savings/Acre │ ROI\n────────────────┼───────────────────┼──────────────┼─────────\nLime             │ Soil pH grid      │ $20-40       │ 3-5×\nNitrogen         │ Soil NO₃⁻ + yield │ $20-60       │ 4-8×\nPhosphorus       │ Soil P grid       │ $10-30       │ 3-6×\nPotassium        │ Soil K grid       │ $8-25        │ 3-5×\nSeeding          │ Yield history     │ $5-15        │ 2-4×\nHerbicide        │ Weed maps/sensors │ $10-30       │ 2-5×\nFungicide        │ Disease risk maps │ $8-25        │ 2-4×\n═══════════════════════════════════════════════════════\n\nVRT PRESCRIPTION MAP WORKFLOW\n──────────────────────────────\n1. Data collection (yield, soil, imagery, EC)\n   ↓\n2. Zone delineation (3-6 zones)\n   ↓\n3. Zone-specific target rates\n   (AI optimization: soil test × yield goal × economics)\n   ↓\n4. Prescription map generation\n   (QGIS/Trimble/Deere Operations Center)\n   ↓\n5. Format conversion (ISOXML for ISOBUS compatibility)\n   ↓\n6. Load to equipment controller via USB/network\n   ↓\n7. Auto-steer + rate controller applies in-field\n   ↓\n8. As-applied map recorded for compliance/analysis\n\nVRT EQUIPMENT REQUIREMENTS\n────────────────────────────\nComponent               │ Cost       │ Essential?\n────────────────────────┼────────────┼───────────\nRTK GPS receiver        │ $3-5K      │ Yes\nRate controller (liquid)│ $3-8K      │ Yes for spray\nRate controller (granular)│ $5-12K   │ Yes for seed\nISOBUS terminal         │ $2-5K      │ Yes\nField computer          │ $2-5K      │ Recommended\nWireless data transfer  │ $1-2K      │ Optional\n─────────────────────────────────────────────────────\nTotal VRT retrofit: $15-35K (payback in 1-3 years)" },
        { type: "video", caption: "Watch: 3D Soil Nutrient Mapping Technology — how it shows soil fertility and nutrient distribution, and why it could change agriculture.", url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", summary: "A video on 3D soil nutrient mapping technology. It shows how the map displays soil fertility and nutrient distribution, and why it could change agriculture." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "UF/IFAS AE607 Variable Rate Technology",
        url: "https://ask.ifas.ufl.edu/publication/AE607",
        note: "Map-based and sensor-based VRT methods.",
        },
        {
        label: "PTX Understanding VRA and VRT",
        url: "https://www.ptxag.com/us/en/resources/articles/understanding-VRA-and-VRT.html",
        note: "VRT decisions based on GPS, sensors and prescription maps.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much can VRT nitrogen application save compared to uniform rates while maintaining yield?", options: ["50-70%", "15-30% ($20-60/acre) through soil test + yield-based optimization", "5-10%", "1-5%"], answerIndex: 1 },
          { question: "What is the recommended priority order for adopting VRT applications on a farm?", options: ["Lime first (cheapest, fastest results), then nitrogen (highest value), then seeding, then chemicals", "All applications simultaneously", "Start with the most expensive technology", "Chemicals first, then fertilizer, then seeding"], answerIndex: 0 },
          { question: "Why does VRT seeding reduce seeds in low-yield zones?", options: ["Low-yield zones are not suitable for any crop", "In low-yield zones, the limiting factor (drought, poor soil) prevents additional seeds from producing yield—extra seed is wasted money", "Seeds are more expensive in low-yield zones", "Equipment cannot plant at high populations in poor soil"], answerIndex: 1 },
          { question: "What format ensures prescription maps work across different equipment manufacturers?", options: ["CSV files", "PDF format", "ISOXML (ISO 11783/ISOBUS) standard format", "Microsoft Excel"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Spatial Data Integration & Analysis",
      objectives: [
        "Remember — list the spatial data sources used in precision farming.",
        "Understand — explain how data layers are aligned and combined.",
        "Apply — integrate soil, yield, and imagery layers for analysis.",
        "Analyze — check data quality and alignment before trusting an overlay.",
      ],
      content: [
        { type: "paragraph", text: "The power of GIS in agriculture emerges from overlaying multiple spatial data layers to reveal relationships invisible in any single dataset. This module covers advanced spatial analysis techniques that combine terrain, soil, yield, satellite, and management data for comprehensive field understanding." },
        { type: "paragraph", text: "Terrain Analysis from DEMs: High-resolution LiDAR DEMs (1-5m) from USGS 3DEP or state programs are the foundation for terrain-derived management layers. Key derivatives: slope (steepness of incline—influences erosion, runoff, equipment access), aspect (slope direction—affects solar radiation, snow melt, frost risk), curvature (concave areas accumulate water and nutrients; convex areas lose them), Topographic Wetness Index (TWI = ln(flow accumulation / tan(slope))—predicts where water accumulates, values >10 indicate wet spots), and Stream Power Index (erosion energy). In a 100-hectare field, TWI explains 30-50% of yield variability in rainfed conditions." },
        { type: "paragraph", text: "Drainage Analysis: Flow direction algorithms (D8, D-infinity) trace water paths across the field surface. Flow accumulation identifies drainage channels, concentration points, and watershed boundaries. Combined with soil permeability data, AI predicts which areas are waterlogged after rainfall events (critical for spring planting decisions) and where drainage tile installation would have the highest ROI. Tile drainage ROI mapping: fields with TWI >12 in >10% of their area typically justify $800-$1,500/acre tile drainage investment with 5-8 year payback." },
        { type: "paragraph", text: "Proximity and Buffer Analysis: Distance-to features creates management gradients. Buffer zones: 30m from waterways (regulatory requirement in many regions, plus nutrient management zones), 10-20m from field edges (compaction and weed pressure zones), 50-100m from tree lines (shading reduces yield 10-40% at edge, gradually decreasing with distance). Distance from road/field entrance: compaction zones where heavy equipment repeatedly travels—the first 50-100m from field entrances often show 10-20% lower yield from compaction." },
        { type: "paragraph", text: "Time-Series Spatial Analysis: Tracking spatial patterns over years reveals dynamic processes. Change detection: NDVI difference maps between years show where vegetation is declining (potential soil degradation, salinization, or compaction) or improving (management intervention effects). Trend analysis: Mann-Kendall test on pixel-level yield time series detects statistically significant increasing or decreasing yield trends. Acceleration analysis: areas where yield decline is accelerating may indicate emerging problems (water table rise, salt accumulation, pest resistance). Change detection maps guide targeted investigation before problems become widespread." },
        { type: "paragraph", text: "Spatial Correlation and Causation: Overlay analysis reveals why yield varies. Correlation matrix between yield and environmental layers: yield vs. TWI (r = 0.45), yield vs. elevation (r = -0.32), yield vs. OM (r = 0.58), yield vs. EC (r = 0.41). Multiple regression with spatial features (Geographically Weighted Regression) captures how these relationships change across the field—rainfall may be positively correlated with yield on well-drained hilltops but negatively correlated in low-lying waterlogged areas. This spatial non-stationarity is why global models often fail and local AI models succeed." },
        { type: "note", tone: "info", text: "The USGS 3DEP program provides free high-resolution LiDAR DEMs for most of the contiguous US at 1-3m resolution. Access via the National Map (tnmaccess.nationalmap.gov). These DEMs are accurate enough for precision agriculture terrain analysis without purchasing expensive survey-grade data." },
        { type: "code", text: "SPATIAL ANALYSIS TECHNIQUES FOR AGRICULTURE\n═══════════════════════════════════════════════════════\n\nTERRAIN ANALYSIS FROM DEM\n──────────────────────────\nLayer              │ What It Reveals      │ VRT Use\n───────────────────┼──────────────────────┼─────────────\nSlope              │ Erosion risk         │ Cover crop priority\nAspect             │ Solar radiation      │ Variety selection\nCurvature          │ Water accumulation   │ Drainage needs\nTWI                │ Wet spots            │ Tile drainage ROI\nStream Power Index │ Erosion energy       │ Buffer placement\n\nPROXIMITY ANALYSIS\n──────────────────\nFeature            │ Buffer Distance      │ Management\n───────────────────┼──────────────────────┼─────────────\nWaterway           │ 30m (regulatory)     │ No-spray zone\nTree line          │ 50-100m              │ Shade-adjusted rates\nRoad/entrance      │ 50-100m              │ Compaction relief\nNeighboring field  │ 10-20m               │ Drift prevention\n\nTIME-SERIES CHANGE DETECTION\n─────────────────────────────\nMethod              │ What It Detects      │ Action Trigger\n───────────────────┼──────────────────────┼─────────────\nNDVI difference map │ Vegetation decline   │ Field investigation\nYield trend (MK)    │ Long-term direction  │ Management change\nAcceleration test   │ Accelerating decline │ Urgent intervention\nAnomaly detection   │ Unusual years        │ Weather vs. management\n\nSPATIAL CORRELATION MATRIX (TYPICAL CORN FIELD)\n─────────────────────────────────────────────────\nVariable  │ Yield │ TWI  │ Elev │ OM   │ EC   │ Slope\n──────────┼───────┼──────┼──────┼──────┼──────┼──────\nYield     │ 1.00  │ 0.45 │-0.32 │ 0.58 │ 0.41 │-0.38\nTWI       │ 0.45  │ 1.00 │-0.72 │ 0.35 │ 0.28 │-0.55\nElevation │-0.32  │-0.72 │ 1.00 │-0.20 │-0.15 │ 0.68\nOrganic M.│ 0.58  │ 0.35 │-0.20 │ 1.00 │ 0.62 │-0.25\nEC        │ 0.41  │ 0.28 │-0.15 │ 0.62 │ 1.00 │-0.18\nSlope     │-0.38  │-0.55 │ 0.68 │-0.25 │-0.18 │ 1.00\n\nGWR vs GLOBAL REGRESSION\n─────────────────────────\nApproach        │ R²   │ Captures Spatial Non-Stationarity\n────────────────┼──────┼──────────────────────────────────\nGlobal OLS      │ 0.55 │ No (single coefficient for entire field)\nGlobal Ridge    │ 0.62 │ No (regularized, still global)\nGWR             │ 0.78 │ Yes (local coefficients vary across field)\nRF with spatial │ 0.82 │ Yes (handles non-linear, interactions)\nTFT (spatial)   │ 0.85 │ Yes (attention + temporal + spatial)" },
        { type: "video", caption: "Predicting crop yield using Google Earth Engine.", url: "https://www.youtube.com/watch?v=uCxY6iGVcFc", summary: "A Google Earth Engine tutorial on predicting crop yield. It shows how to combine satellite and field data to estimate yield." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Farmonaut NDVI in QGIS",
        url: "https://farmonaut.com/remote-sensing/ndvi-imaging-in-qgis-top-7-satellite-agriculture-trends",
        note: "Satellite NDVI integration with QGIS for crop monitoring.",
        },
        {
        label: "QGIS for Precision Agriculture",
        url: "https://www.bio-conferences.org/articles/bioconf/full_html/2018/01/bioconf_wipie2018_01018/bioconf_wipie2018_01018.html",
        note: "Yield mapping and spatial analysis in GIS.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does the Topographic Wetness Index (TWI) predict in agricultural fields?", options: ["Wind speed at field edges", "Crop height based on terrain", "Soil temperature at different elevations", "Where water accumulates—TWI >10 indicates wet spots that may need drainage, explaining 30-50% of yield variability in rainfed conditions"], answerIndex: 3 },
          { question: "Why does Geographically Weighted Regression (GWR) outperform global regression for yield prediction?", options: ["GWR allows coefficients to vary spatially—capturing how relationships (e.g., rainfall effect on yield) differ between hilltops and valleys", "GWR requires less computation", "GWR only works with categorical data", "GWR uses more data points"], answerIndex: 0 },
          { question: "How can time-series NDVI difference maps help identify emerging field problems?", options: ["They predict next year's yield exactly", "Comparing NDVI between years reveals areas with declining vegetation that may indicate soil degradation, salinization, or compaction before yield impacts appear", "They measure soil organic matter directly", "They identify individual weed species"], answerIndex: 1 },
          { question: "Why are the first 50-100m from field entrances often lower-yielding areas?", options: ["Pesticide drift is higher near field entrances", "Seed quality is lower near entrances", "Heavy equipment traffic causes repeated compaction in access zones, reducing yield 10-20%", "Entrance areas receive less rainfall"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "AI-Powered Decision Support & Precision Management",
      objectives: [
        "Remember — describe how AI turns spatial data into recommendations.",
        "Understand — explain the role of models in zone and prescription decisions.",
        "Apply — design a decision workflow from data to field action.",
        "Create — propose a precision management plan for a field.",
      ],
      content: [
        { type: "paragraph", text: "This final module integrates all GIS analysis and spatial data into AI-powered decision support systems that generate actionable prescriptions for precision field management—from nutrient recommendations to equipment integration to ROI measurement." },
        { type: "paragraph", text: "Spatial AI Models: Geographically Weighted Regression (GWR) captures how predictor-response relationships vary across the field—for example, the effect of rainfall on yield differs between well-drained hilltops (positive correlation) and waterlogged depressions (negative correlation). Random Forest with spatial coordinates as features achieves 10-20% better prediction accuracy than non-spatial models because it automatically learns location-dependent patterns. Gradient Boosting with spatial cross-validation prevents overfitting to nearby training points. Deep learning approaches (U-Net for spatial prediction, CNN-LSTM for spatio-temporal forecasting) achieve highest accuracy with 5+ years of data." },
        { type: "paragraph", text: "Real-Time Spatial Decision Support: Combining field sensor networks, weather radar, and satellite imagery in real-time enables dynamic management. AI generates spatially explicit alerts delivered via mobile app with interactive maps: irrigation need by zone (soil moisture sensor data + weather forecast + crop ET model), disease risk by area (weather-based disease models + crop canopy sensors), harvest readiness by section (NDVI senescence mapping + grain moisture sensors). Farmers receive push notifications: 'Zone 3 (NE corner, 15 ha) irrigation recommended within 48 hours—soil moisture at 45% depletion, next rain not until Thursday.'"},
        { type: "paragraph", text: "Precision Nutrient Management with 4R Framework: Right source (match nutrient form to soil pH and crop preference—ammonium vs. nitrate vs. urea), Right rate (AI-optimized per zone using soil tests + yield goals + economic analysis), Right time (in-season adjustments based on weather forecast, crop growth stage, and sensor readings), Right place (variable rate application based on management zones). AI-driven 4R achieves 15-30% reduction in total nutrient costs while maintaining yield—equivalent to $30-80/acre savings on nitrogen alone." },
        { type: "paragraph", text: "Equipment Integration Pipeline: The digital workflow from analysis to action: GIS analysis (QGIS/Python) → prescription map (ISOXML format) → data transfer (USB or wireless via John Deere Operations Center / AGCO Fuse / CNH AFS / Trimble Ag) → equipment controller (RTK GPS determines zone, rate controller adjusts within 1-2 seconds of zone boundary) → as-applied map recorded (verify actual vs. planned, document for compliance and future analysis). This closed-loop system enables continuous improvement: compare as-applied maps to yield outcomes to refine future prescriptions." },
        { type: "paragraph", text: "ROI Measurement and Documentation: Prove the value of precision agriculture through rigorous comparison. Method: paired zone analysis—compare yield and input costs in zones where VRT was applied versus control zones with uniform rates. Metrics: input cost savings per zone ($/acre), yield change per zone (bushels/acre), net economic benefit (savings + yield value - VRT costs), environmental benefit (nutrient runoff reduction, pesticide reduction), and payback period for technology investment. Document in annual precision ag report for continuous improvement and future technology investment decisions." },
        { type: "paragraph", text: "Future of Precision Agriculture GIS: (1) Real-time AI analysis of drone imagery for in-season adjustments (detecting crop stress before it affects yield). (2) Digital twin field simulations for scenario planning ('What if I switch to no-till?'). (3) Autonomous equipment integration—self-driving tractors following GIS-optimized paths with real-time prescription adjustment. (4) Carbon credit verification through spatial monitoring (satellite + soil sampling + AI). (5) Farm-to-fork traceability linking spatial production data to consumer transparency. (6) AI-powered crop insurance assessment using yield maps and weather data." },
        { type: "note", tone: "info", text: "Start measuring ROI from day one of precision agriculture adoption. Install control strips (uniform management) in at least 10% of each field to provide baseline comparison. Without controls, it is impossible to prove that precision management actually improved outcomes versus natural variability." },
        { type: "code", text: "AI PRECISION AGRICULTURE DECISION SUPPORT\n═══════════════════════════════════════════════════════\n\nDIGITAL WORKFLOW: ANALYSIS → ACTION\n───────────────────────────────────\n1. GIS Analysis (QGIS/Python)\n   → Yield analysis, zone delineation, layer integration\n   ↓\n2. Prescription Map (ISOXML)\n   → Zone + rate per zone + crop + field ID\n   ↓\n3. Data Transfer (USB / Cloud)\n   → JD Operations Center, AGCO Fuse, Trimble Ag\n   ↓\n4. Equipment Controller (RTK + Rate)\n   → Position determines zone → rate adjusted in <2 sec\n   ↓\n5. As-Applied Map Recorded\n   → Verify actual vs. planned\n   ↓\n6. Outcome Analysis\n   → Yield map vs. prescription map → refine next year\n\nSPATIAL AI MODEL ACCURACY COMPARISON\n─────────────────────────────────────\nModel              │ R² (yield) │ Spatial Features │ Training Data\n───────────────────┼────────────┼──────────────────┼─────────────\nGlobal OLS         │ 0.50-0.55  │ None             │ Any\nGlobal Ridge       │ 0.55-0.62  │ None             │ Any\nGWR                │ 0.70-0.78  │ Local coords     │ 200+ points\nRF (spatial)       │ 0.75-0.82  │ XY + terrain     │ 500+ points\nXGBoost (spatial)  │ 0.78-0.85  │ XY + terrain     │ 500+ points\nU-Net CNN          │ 0.80-0.88  │ Full raster      │ 1000+ points\nCNN-LSTM           │ 0.82-0.90  │ Spatio-temporal  │ 5+ years\n\n4R NUTRIENT MANAGEMENT ECONOMICS\n─────────────────────────────────\nInput    │ Uniform Cost │ VRT Cost  │ Savings │ Yield Impact\n─────────┼──────────────┼───────────┼─────────┼─────────────\nN (corn) │ $120/acre    │ $85-100   │ $20-35  │ +2-5 bu/acre\nP (soy)  │ $40/acre     │ $30-35    │ $5-10   │ +0.5-1 bu\nK (general│ $50/acre    │ $38-45    │ $5-12   │ Maintained\nLime      │ $30/acre    │ $18-25    │ $5-12   │ +3-8 bu (2yr)\n──────────────────────────────────────────────────────\nTotal VRT savings: $35-60/acre/year\nTechnology cost: $15-35K (one-time) + $5K/year maintenance\nPayback: 1-3 years at 500+ acres\n\nROI DOCUMENTATION TEMPLATE\n───────────────────────────\nField: _________ Year: _____ Hectares: _____\n\nZone    │ VRT Rate │ Uniform Rate │ Cost Diff │ Yield Diff\n────────┼──────────┼──────────────┼───────────┼───────────\nHigh    │          │              │           │\nMedium  │          │              │           │\nLow     │          │              │           │\nControl │ uniform  │ uniform      │ baseline  │ baseline\n──────────────────────────────────────────────────────\nTotal input savings:      $____/ha\nTotal yield change:       ____ bu/ha × $____ = $____\nTechnology cost:          $____/ha\nNET BENEFIT:              $____/ha\nROI: ____%  Payback: ____ years" },
        { type: "video", caption: "What is precision agriculture — precision farming explained.", url: "https://www.youtube.com/watch?v=WhAfZhFxHTs", summary: "An explainer on precision agriculture. It explains what precision farming means and how it helps manage fields." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "DSSAT Decision Support",
        url: "https://dssat.net/",
        note: "Crop growth simulation for management decisions.",
        },
        {
        label: "APSIM Agricultural Production Systems",
        url: "https://www.apsim.info/",
        note: "Research platform for crop production and climate risk.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does the 4R nutrient management approach stand for?", options: ["Right field, Right farmer, Right market, Right price", "Right pH, Right NPK, Right organic matter, Right moisture", "Right seed, Right water, Right sun, Right soil", "Right source, Right rate, Right time, Right place—the AI-optimized framework for precision nutrient application"], answerIndex: 3 },
          { question: "How much can spatial AI models (GWR, Random Forest with spatial features) outperform non-spatial global regression models for yield prediction?", options: ["1-2%", "5-10%", "10-20% improvement in R² (e.g., global R² 0.55 → spatial R² 0.78)", "30-50%"], answerIndex: 2 },
          { question: "Why is installing control strips (uniform management) essential for measuring precision agriculture ROI?", options: ["Without controls, it is impossible to prove that precision management actually improved outcomes versus natural spatial variability—controls provide the baseline comparison", "Control strips increase yield in surrounding zones", "They reduce equipment fuel consumption", "Control strips are required by organic certification"], answerIndex: 0 },
          { question: "What is the estimated payback period for a precision agriculture VRT technology investment on a 500+ acre farm?", options: ["Less than 6 months", "1-3 years at $35-60/acre annual savings minus $5K/year maintenance", "5-8 years", "Never—precision agriculture does not generate positive ROI"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
