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
        { type: "paragraph", text: "NDVI Mapping: Normalized Difference Vegetation Index from drone or satellite imagery reveals vine vigor patterns. High NDVI zones have dense canopies (may need canopy management). Low NDVI zones may need irrigation or nutrition adjustment." },
        { type: "paragraph", text: "Soil Variability: Electrical conductivity (EC) mapping reveals soil texture and drainage differences across a vineyard. Sand zones drain fast (need more irrigation). Clay zones hold water (risk of waterlogging). Match rootstocks to soil zones." },
        { type: "paragraph", text: "Yield Mapping: GPS-tagged harvest data creates yield maps showing which zones produce the most and best fruit. Combine with quality data (Brix, pH, phenolics) to create management zones that balance quantity with quality." },
        { type: "video", caption: "Watch: Precision Viticulture — How technology is transforming vineyard management from guesswork to data-driven decisions.", url: "https://example.com/viti/mapping" },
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
        { type: "paragraph", text: "Yeast Management: AI analyzes sugar consumption curves, temperature profiles, and CO2 production rates to predict fermentation health. Early detection of stuck fermentation (yeast stress) allows intervention before problems develop." },
        { type: "paragraph", text: "Barrel Aging: Smart barrels with embedded sensors monitor temperature, humidity, oxygen exposure, and wine volume in real-time. AI models predict optimal racking times and predict when wine has reached its aging potential." },
        { type: "paragraph", text: "Blending Optimization: AI analyzes chemical profiles and sensory data from hundreds of barrels to recommend blends that achieve target flavor profiles. Machine learning models trained on past vintages suggest optimal assemblage ratios." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the ideal temperature range for red wine fermentation?", options: ["12-16°C", "22-28°C", "35-40°C", "0-5°C"], answerIndex: 1 },
          { question: "What do smart barrels monitor?", options: ["Only temperature", "Temperature, humidity, oxygen, and wine volume", "Nothing — they are traditional", "Only barrel age"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
