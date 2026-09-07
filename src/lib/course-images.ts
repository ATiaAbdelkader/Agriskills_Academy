/**
 * Curated Unsplash stock photos for every course in the catalog.
 * Keys are the URL-safe slugs produced by the seed function.
 *
 * All photos are from Unsplash (https://unsplash.com) and free to use.
 * Format: https://images.unsplash.com/{id}?w=600&h=400&fit=crop&auto=format&q=80
 */

const W = "w=600&h=400&fit=crop&auto=format&q=80";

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

/** Look up the Unsplash image for a course slug, falling back to category then default. */
export function getCourseImage(
  slug: string,
  category?: string,
): string {
  return (
    courseImages[slug] ??
    (category ? categoryImages[category] : undefined) ??
    defaultCourseImage
  );
}
