/**
 * Course cover images.
 *
 * Local cover files listed in `public/course-images/manifest.json` take
 * priority. If a local file is missing, the UI falls back to the curated
 * Unsplash photos below (free to use, https://unsplash.com), then to the
 * category image and finally the default hero.
 */

const W = "w=600&h=400&fit=crop&auto=format&q=80";

/**
 * Local cover images for every seeded course, keyed by course slug. Files
 * live under `public/course-images/` (see manifest.json there).
 */
export const localCourseImages: Record<string, string> = {
  "welcome-to-agriskills-academy": "/course-images/01-welcome-to-agriskills-academy.png",
  "field-records-data-logging-with-your-products": "/course-images/02-field-records-and-data-logging-with-your-products.png",
  "reading-product-field-guides": "/course-images/03-reading-product-and-field-guides.png",
  "soil-health-essentials": "/course-images/04-soil-health-essentials.png",
  "reading-soil-tests-building-a-fertility-plan": "/course-images/05-reading-soil-tests-and-building-a-fertility-plan.png",
  "seasonal-scouting-pests-disease-thresholds": "/course-images/06-seasonal-scouting-pests-disease-and-thresholds.png",
  "irrigation-water-management": "/course-images/07-irrigation-and-water-management.png",
  "equipment-care-safety": "/course-images/08-equipment-care-and-safety.png",
  "harvest-storage-post-harvest-basics": "/course-images/09-harvest-storage-and-post-harvest-basics.png",
  "sprayer-calibration-safe-application": "/course-images/10-sprayer-calibration-and-safe-application.png",
  "greenhouse-protected-cropping": "/course-images/11-greenhouse-and-protected-cropping.png",
  "compost-cover-crops-building-soil-biology": "/course-images/12-compost-cover-crops-and-building-soil-biology.png",
  "agribusiness-fundamentals": "/course-images/13-agribusiness-fundamentals.png",
  "business-model-canvas-in-agriculture": "/course-images/14-business-model-canvas-in-agriculture.png",
  "managing-an-agriculture-project": "/course-images/15-managing-an-agriculture-project.png",
  "garden-design-layout": "/course-images/16-garden-design-and-layout.png",
  "plant-propagation-nursery-management": "/course-images/17-plant-propagation-and-nursery-management.png",
  "composting-soil-amendments": "/course-images/18-composting-and-soil-amendments.png",
  "beekeeping-pollination-services": "/course-images/19-beekeeping-and-pollination-services.png",
  "post-harvest-handling-storage": "/course-images/20-post-harvest-handling-and-storage.png",
  "farm-equipment-machinery-basics": "/course-images/21-farm-equipment-and-machinery-basics.png",
  "water-harvesting-irrigation-systems": "/course-images/22-water-harvesting-and-irrigation-systems.png",
  "crop-science-variety-selection": "/course-images/23-crop-science-and-variety-selection.png",
  "plant-disease-identification-management": "/course-images/24-plant-disease-identification-and-management.png",
  "organic-agriculture-practices": "/course-images/25-organic-agriculture-practices.png",
  "smart-farming-data-driven-agriculture": "/course-images/26-smart-farming-and-data-driven-agriculture.png",
  "seed-science-nursery-technology": "/course-images/27-seed-science-and-nursery-technology.png",
  "sustainable-pest-management": "/course-images/28-sustainable-pest-management.png",
  "agricultural-biotechnology-gmos": "/course-images/29-agricultural-biotechnology-and-gmos.png",
  "iot-soil-sensing-smart-data-collection": "/course-images/30-iot-soil-sensing-and-smart-data-collection.png",
  "ai-crop-recommendation-systems": "/course-images/31-ai-crop-recommendation-systems.png",
  "plant-disease-detection-with-deep-learning": "/course-images/32-plant-disease-detection-with-deep-learning.png",
  "smart-agriculture-system-architecture": "/course-images/33-smart-agriculture-system-architecture.png",
  "machine-learning-pipeline-for-agriculture": "/course-images/34-machine-learning-pipeline-for-agriculture.png",
  "ai-prompt-writing-for-agriculture": "/course-images/35-ai-prompt-writing-for-agriculture.png",
  "drone-technology-in-agriculture": "/course-images/36-drone-technology-in-agriculture.png",
  "agricultural-economics-market-analysis": "/course-images/37-agricultural-economics-and-market-analysis.png",
  "livestock-nutrition-feed-science": "/course-images/38-livestock-nutrition-and-feed-science.png",
  "climate-smart-agriculture": "/course-images/39-climate-smart-agriculture.png",
  "urban-farming-hydroponics": "/course-images/40-urban-farming-and-hydroponics.png",
  "irrigation-engineering-design": "/course-images/41-irrigation-engineering-and-design.png",
  "black-soldier-fly-farming": "/course-images/42-black-soldier-fly-farming.png",
  "tilapia-aquaculture": "/course-images/43-tilapia-aquaculture.png",
  "aquaponics-systems": "/course-images/44-aquaponics-systems.png",
  "mushroom-cultivation-mycology": "/course-images/45-mushroom-cultivation-and-mycology.png",
  "vertical-farming-controlled-environment-agriculture": "/course-images/46-vertical-farming-and-controlled-environment-agriculture.png",
  "regenerative-agriculture": "/course-images/47-regenerative-agriculture.png",
  "silvopasture-agroforestry": "/course-images/48-silvopasture-and-agroforestry.png",
  "agrivoltaics-solar-farming": "/course-images/49-agrivoltaics-solar-farming.png",
  "carbon-farming-climate-markets": "/course-images/50-carbon-farming-and-climate-markets.png",
  "seaweed-algae-farming": "/course-images/51-seaweed-and-algae-farming.png",
  "snail-farming-heliculture": "/course-images/52-snail-farming-heliculture.png",
  "rabbit-farming-cuniculture": "/course-images/53-rabbit-farming-cuniculture.png",
  "poultry-science-egg-production": "/course-images/54-poultry-science-and-egg-production.png",
  "bee-products-apitherapy": "/course-images/55-bee-products-and-apitherapy.png",
  "milk-dairy-processing": "/course-images/56-milk-and-dairy-processing.png",
  "ai-powered-crop-monitoring": "/course-images/57-ai-powered-crop-monitoring.png",
  "machine-learning-for-yield-prediction": "/course-images/58-machine-learning-for-yield-prediction.png",
  "smart-irrigation-with-iot-ai": "/course-images/59-smart-irrigation-with-iot-and-ai.png",
  "computer-vision-for-pest-disease-detection": "/course-images/60-computer-vision-for-pest-and-disease-detection.png",
  "ai-based-soil-analysis": "/course-images/61-ai-based-soil-analysis.png",
  "robotics-in-agriculture": "/course-images/62-robotics-in-agriculture.png",
  "ai-for-supply-chain-post-harvest": "/course-images/63-ai-for-supply-chain-and-post-harvest.png",
  "precision-agriculture-with-gis-ai": "/course-images/64-precision-agriculture-with-gis-and-ai.png",
  "natural-language-processing-for-agriculture": "/course-images/65-natural-language-processing-for-agriculture.png",
  "ai-driven-climate-adaptation-for-agriculture": "/course-images/66-ai-driven-climate-adaptation-for-agriculture.png",
  "vertical-farming-systems-indoor-climate-engineering": "/course-images/67-vertical-farming-systems-and-indoor-climate-engineering.png",
  "regenerative-agriculture-carbon-farming": "/course-images/68-regenerative-agriculture-and-carbon-farming.png",
  "agricultural-blockchain-supply-chain-traceability": "/course-images/69-agricultural-blockchain-and-supply-chain-traceability.png",
  "gourmet-medicinal-mushroom-farming": "/course-images/70-gourmet-and-medicinal-mushroom-farming.png",
  "ai-powered-livestock-health-monitoring": "/course-images/71-ai-powered-livestock-health-monitoring.png",
  "precision-viticulture-wine-production": "/course-images/72-precision-viticulture-and-wine-production.png",
  "urban-agriculture-rooftop-farming": "/course-images/73-urban-agriculture-and-rooftop-farming.png",
  "agricultural-robotics-automation": "/course-images/74-agricultural-robotics-and-automation.png",
  "sustainable-aquaponics-systems": "/course-images/75-sustainable-aquaponics-systems.png",
  "seed-technology-genetic-improvement": "/course-images/76-seed-technology-and-genetic-improvement.png",
  "agricultural-economics-market-strategy": "/course-images/77-agricultural-economics-and-market-strategy.png",
  "ai-for-agricultural-drone-fleet-management": "/course-images/78-ai-for-agricultural-drone-fleet-management.png",
  "smart-greenhouse-management": "/course-images/79-smart-greenhouse-management.png",
  "hydroponic-nutrient-solutions-water-chemistry": "/course-images/80-hydroponic-nutrient-solutions-and-water-chemistry.png",
  "farm-machinery-operation-safety": "/course-images/81-farm-machinery-operation-and-safety.png",
  "soil-testing-fertilizer-planning": "/course-images/82-soil-testing-and-fertilizer-planning.png",
  "good-agricultural-practices-food-safety": "/course-images/83-good-agricultural-practices-and-food-safety.png",
  "sheep-goat-production": "/course-images/84-sheep-and-goat-production.png",
  "farm-record-keeping-digital-accounting": "/course-images/85-farm-record-keeping-and-digital-accounting.png",
  "staple-crop-production-maize-rice-cereals": "/course-images/86-staple-crop-production-maize-rice-and-cereals.png",
  "cattle-dairy-herd-management": "/course-images/87-cattle-and-dairy-herd-management.png",
  "agrometeorology-weather-risk": "/course-images/88-agrometeorology-and-weather-risk.png",
  "agroecology-permaculture-design": "/course-images/89-agroecology-and-permaculture-design.png",
  "farmer-cooperatives-producer-organizations": "/course-images/90-farmer-cooperatives-and-producer-organizations.png",
};

export const courseImages: Record<string, string> = {
  // ── Core Foundations ────────────────────────────────────
  "crop-science-and-agronomy": `https://images.unsplash.com/photo-1625246333195-78d9c38ad449?${W}`,
  "soil-science-and-land-management": `https://images.unsplash.com/photo-1473973916745-60839aebd09c?${W}`,
  "plant-biology-and-physiology": `https://images.unsplash.com/photo-1501004318855-b174af8f498e?${W}`,
  "agricultural-economics-and-farm-management": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "sustainable-farming-practices": `https://images.unsplash.com/photo-1500382017468-9049fed747ef?${W}`,
  "pest-and-disease-management": `https://images.unsplash.com/photo-1416879595882-3373a0480b5b?${W}`,
  "water-management-and-irrigation": `https://images.unsplash.com/photo-1586771107445-b35a7c5f1e2c?${W}`,
  "agricultural-technology-agtech": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "livestock-and-animal-husbandry": `https://images.unsplash.com/photo-1500595046743-cd271d694d30?${W}`,
  "organic-farming-and-certification": `https://images.unsplash.com/photo-1574943320219-553eb213f72d?${W}`,
  "seed-science-and-technology": `https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?${W}`,
  "post-harvest-management": `https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?${W}`,

  // ── Garden & Landscape ──────────────────────────────────
  "garden-design-and-layout": `https://images.unsplash.com/photo-1416879595882-3373a0480b5b?${W}`,
  "plant-propagation-and-nursery-management": `https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?${W}`,
  "composting-and-soil-amendments": `https://images.unsplash.com/photo-1501004318855-b174af8f498e?${W}`,
  "beekeeping-and-pollination-services": `https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?${W}`,
  "post-harvest-handling-and-storage": `https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?${W}`,
  "farm-equipment-and-machinery-basics": `https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?${W}`,
  "water-harvesting-and-irrigation-systems": `https://images.unsplash.com/photo-1586771107445-b35a7c5f1e2c?${W}`,

  // ── Innovative / Specialized ────────────────────────────
  "black-soldier-fly-farming": `https://images.unsplash.com/photo-1610832958506-aa56368176cf?${W}`,
  "tilapia-aquaculture": `https://images.unsplash.com/photo-1518843875459-f738682238a6?${W}`,
  "vertical-farming-and-controlled-environment-agriculture": `https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?${W}`,
  "regenerative-agriculture-and-carbon-farming": `https://images.unsplash.com/photo-1625246333195-78d9c38ad449?${W}`,
  "agricultural-blockchain-and-supply-chain-traceability": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "mushroom-cultivation-and-mycology": `https://images.unsplash.com/photo-1610832958506-aa56368176cf?${W}`,
  "ai-powered-livestock-health-monitoring": `https://images.unsplash.com/photo-1500595046743-cd271d694d30?${W}`,
  "precision-viticulture-and-wine-production": `https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?${W}`,
  "urban-agriculture-and-rooftop-farming": `https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?${W}`,
  "agricultural-robotics-and-automation": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "sustainable-aquaponics-systems": `https://images.unsplash.com/photo-1518843875459-f738682238a6?${W}`,
  "seed-technology-and-genetic-improvement": `https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?${W}`,
  "agricultural-economics-and-market-strategy": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "ai-for-agricultural-drone-fleet-management": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "smart-greenhouse-management": `https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?${W}`,

  // ── AI in Agriculture ───────────────────────────────────
  "ai-for-crop-monitoring-and-disease-detection": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "machine-learning-for-yield-prediction": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "computer-vision-for-agricultural-robotics": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "ai-powered-soil-analysis-and-recommendations": `https://images.unsplash.com/photo-1473973916745-60839aebd09c?${W}`,
  "deep-learning-for-precision-agriculture": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "nlp-for-agricultural-knowledge-systems": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "ai-driven-weather-forecasting-for-farming": `https://images.unsplash.com/photo-1534088568595-a066f410bcda?${W}`,
  "reinforcement-learning-for-irrigation-optimization": `https://images.unsplash.com/photo-1586771107445-b35a7c5f1e2c?${W}`,
  "generative-ai-for-agricultural-content-creation": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "ai-for-supply-chain-and-market-analysis": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
};

/** Category-level fallback images keyed by category name. */
export const categoryImages: Record<string, string> = {
  Foundations: `https://images.unsplash.com/photo-1500382017468-9049fed747ef?${W}`,
  "Soil & Water": `https://images.unsplash.com/photo-1586771107445-b35a7c5f1e2c?${W}`,
  "Crops & Plant Health": `https://images.unsplash.com/photo-1501004318855-b174af8f498e?${W}`,
  "Livestock & Aquaculture": `https://images.unsplash.com/photo-1500595046743-cd271d694d30?${W}`,
  "Agribusiness & Management": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "Sustainable Agriculture": `https://images.unsplash.com/photo-1500382017468-9049fed747ef?${W}`,
  "Innovative & Specialty Farming": `https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?${W}`,
  "AgTech & AI": `https://images.unsplash.com/photo-1628352081506-83c43123ed6d?${W}`,
  "Post-Harvest & Food Safety": `https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?${W}`,
  "Practical Skills & Safety": `https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?${W}`,
};

/** Default hero image when no specific match is found. */
export const defaultCourseImage = `https://images.unsplash.com/photo-1500382017468-9049fed747ef?${W}`;

/** Look up the fallback image: Unsplash course photo, then category, then default. */
export function getFallbackCourseImage(
  slug: string,
  category?: string,
): string {
  return (
    courseImages[slug] ??
    (category ? categoryImages[category] : undefined) ??
    defaultCourseImage
  );
}

/** Look up a course cover: local file first, then the fallback chain. */
export function getCourseImage(
  slug: string,
  category?: string,
): string {
  return localCourseImages[slug] ?? getFallbackCourseImage(slug, category);
}

/** Swap a missing local cover for the fallback chain, once. */
export function handleCourseImageError(
  image: HTMLImageElement,
  slug: string,
  category?: string,
): void {
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "1";
  image.src = getFallbackCourseImage(slug, category);
}
