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
  description: "Apply precision agriculture to vineyard management — from vine health monitoring and harvest timing to fermentation control and quality optimization using AI and sensor technology.",
  category: "Specialty Farming",
  priceCents: 0,
  durationMinutes: 1800,
  instructor: "Dr. Antoine Dubois",
  instructorTitle: "Viticulture & Enology Expert",
  order: 72,
  modules: [
    {
      title: "Vineyard Mapping & Remote Sensing",
      content: [
        { type: "paragraph", text: "Precision viticulture treats every vine as an individual. Using GPS mapping, drone imagery, and soil sensors, vineyards are divided into management zones — each receiving tailored irrigation, fertilization, and canopy management." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "NDVI Mapping: Normalized Difference Vegetation Index from drone or satellite imagery reveals vine vigor patterns. High NDVI zones have dense canopies (may need canopy management). Low NDVI zones may need irrigation or nutrition adjustment." },
        { type: "paragraph", text: "Soil Variability: Electrical conductivity (EC) mapping reveals soil texture and drainage differences across a vineyard. Sand zones drain fast (need more irrigation). Clay zones hold water (risk of waterlogging). Match rootstocks to soil zones." },
        { type: "paragraph", text: "Yield Mapping: GPS-tagged harvest data creates yield maps showing which zones produce the most and best fruit. Combine with quality data (Brix, pH, phenolics) to create management zones that balance quantity with quality." },
        { type: "video", caption: "Watch: Precision Viticulture — How technology is transforming vineyard management from guesswork to data-driven decisions.", url: "https://www.youtube.com/watch?v=PXjktKz9n3k" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does NDVI mapping reveal in a vineyard?", options: ["Water table depth", "Vine vigor patterns", "Insect populations", "Soil pH"], answerIndex: 1 },
          { question: "Why divide a vineyard into management zones?", options: ["It looks more organized", "To apply tailored treatments to each zone", "To reduce the number of vines", "Zones are required by law"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Harvest Timing & Quality Optimization",
      content: [
        { type: "paragraph", text: "Harvest Timing: The single most important winemaking decision. Sugar (Brix), acidity (pH/TA), tannin maturity, and flavor development don't always peak together. AI models analyze weather forecasts, historical data, and real-time sensor readings to predict optimal harvest windows." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Near-Infrared (NIR) Spectroscopy: Handheld or drone-mounted NIR sensors measure Brix, anthocyanins, and tannins non-destructively across the vineyard. This creates a 'maturity map' enabling block-by-block or even row-by-row harvest decisions." },
        { type: "paragraph", text: "Selective Harvesting: Instead of harvesting an entire block at once, use maturity data to pick only ripe rows or zones. Multiple passes over days or weeks produce higher quality wine. AI-powered harvest scheduling optimizes labor allocation." },
        { type: "paragraph", text: "Quality Metrics: Red wines: anthocyanins >400 mg/L, tannin maturity (seed browning), pH 3.4-3.6. White wines: aromatic precursor levels, acidity balance, phenylpyrazine reduction (no 'green' character). Style goals drive harvest timing." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the most important winemaking decision?", options: ["Which barrel to use", "Harvest timing", "Label design", "Distribution channel"], answerIndex: 1 },
          { question: "What does NIR spectroscopy measure in vineyards?", options: ["Soil temperature", "Brix, anthocyanins, and tannins non-destructively", "Water table depth", "Wind speed"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Fermentation Control & Winery Technology",
      content: [
        { type: "paragraph", text: "Fermentation Monitoring: Temperature-controlled fermentation is critical. Red wines: 22-28°C for color extraction. White wines: 12-16°C for aromatics. AI-controlled cooling systems maintain ±0.5°C precision, preventing stuck or volatile fermentations." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Yeast Management: AI analyzes sugar consumption curves, temperature profiles, and CO2 production rates to predict fermentation health. Early detection of stuck fermentation (yeast stress) allows intervention before problems develop." },
        { type: "paragraph", text: "Barrel Aging: Smart barrels with embedded sensors monitor temperature, humidity, oxygen exposure, and wine volume in real-time. AI models predict optimal racking times and predict when wine has reached its aging potential." },
        { type: "paragraph", text: "Blending Optimization: AI analyzes chemical profiles and sensory data from hundreds of barrels to recommend blends that achieve target flavor profiles. Machine learning models trained on past vintages suggest optimal assemblage ratios." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the ideal temperature range for red wine fermentation?", options: ["12-16°C", "22-28°C", "35-40°C", "0-5°C"], answerIndex: 1 },
          { question: "What do smart barrels monitor?", options: ["Only temperature", "Temperature, humidity, oxygen, and wine volume", "Nothing — they are traditional", "Only barrel age"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Zone Management & Variable-Rate Application",
      content: [
        { type: "paragraph", text: "Vineyards are naturally heterogeneous — soil depth, drainage, and slope create vigor zones within a single block. Management zones are built by layering NDVI imagery, soil electrical conductivity maps, and historical yield data, then clustering into 3-5 distinct zones per block. Each zone gets its own prescription." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Variable-rate application (VRA) puts inputs where they pay: high-vigor zones get more canopy thinning and less nitrogen; low-vigor zones receive targeted fertigation. Pruning weights calibrated by zone keep balance — over-vigorous vines shade grapes, delaying ripening and diluting flavor." },
        { type: "paragraph", text: "The economics are proven: growers report 15-25% input savings on fertilizer and water with no quality loss, plus improved uniformity at harvest because fruit across the block reaches target Brix closer together — fewer passes, cleaner sorting." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What data layers combine to define management zones?", options: ["Weather only", "NDVI, soil conductivity, and yield history", "Wine ratings", "Employee schedules"], answerIndex: 1 },
          { question: "What happens in over-vigorous vine zones?", options: ["Grapes ripen faster", "Shading delays ripening and dilutes flavor", "Nothing changes", "Roots die"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Water Stress & Irrigation Scheduling",
      content: [
        { type: "paragraph", text: "Controlled water stress is a quality tool in viticulture — mild deficit between veraison and harvest concentrates flavors, but crossing into real stress shuts down photosynthesis. The skill is holding the line, measured rather than guessed." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Tools and equipment.",
        },
        { type: "paragraph", text: "Sensing options: midday stem water potential (pressure chamber, the gold standard), dendrometers tracking trunk shrinkage, sap flow sensors, and thermal imaging from drones where canopy temperature elevation flags stress zones. Combine one ground-truth method with spatial imagery for full-block coverage." },
        { type: "paragraph", text: "Regulated Deficit Irrigation (RDI) schedules typically hold red varieties at 40-60% of crop evapotranspiration post-veraison in deep soils. White varieties generally avoid deficit before flowering — stress there costs yield and increases millerandage." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is controlled water deficit used after veraison?", options: ["To save labor", "It concentrates flavors in red varieties", "It kills pests", "It speeds up harvest"], answerIndex: 1 },
          { question: "What is the gold standard for measuring vine water status?", options: ["Guessing from leaf color", "Midday stem water potential via pressure chamber", "Rain gauge readings", "Soil color"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Harvest Zoning & Block-Level Quality Mapping",
      content: [
        { type: "paragraph", text: "The payoff of precision viticulture lands at the weighbridge: yield monitors on harvesters map kilograms per vine row-by-row, and when paired with must analysis (Brix, pH, TA) per load, you build a quality map of every block." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Selective harvesting follows: pick high-quality zones for reserve wines while lower-vigor or shaded sections go to entry-level lines — same vineyard, multiple price tiers. Machine harvesters with onboard sorting and zone-programmed routes execute this economically at scale." },
        { type: "paragraph", text: "Multi-year maps reveal patterns single seasons miss: consistently underperforming corners justify replanting decisions, rootstock trials, or drainage investment. Wineries increasingly pay premiums for zone-separated deliveries — data-literate growers capture it." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does selective harvesting enable?", options: ["Faster tractors", "Same vineyard producing multiple quality tiers", "Fewer employees only", "Skipping fermentation"], answerIndex: 1 },
          { question: "What do multi-year quality maps inform beyond harvest?", options: ["Label design", "Replanting, rootstock choice, and drainage investment", "Music playlists", "Nothing useful"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
