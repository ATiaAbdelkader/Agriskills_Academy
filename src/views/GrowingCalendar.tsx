"use client";
import { useTranslation } from "@/lib/i18n/provider";
import { useState } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  Sun,
  Droplets,
  Sprout,
  Leaf,
  Cloud,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";

/* ── Planting data ──────────────────────────────────────────── */
const ZONES = ["Tropical", "Subtropical", "Temperate", "Arid"] as const;
type Zone = (typeof ZONES)[number];

interface CropSchedule {
  crop: string;
  category: string;
  icon: string;
  sowMonths: number[]; // 0-11
  transplantMonths: number[];
  harvestMonths: number[];
  daysToGermination: number;
  daysToHarvest: number;
  spacing: string;
  depth: string;
  sun: "full" | "partial" | "shade";
  water: "low" | "medium" | "high";
  notes: string;
  zones: Zone[];
}

const CROP_SCHEDULES: CropSchedule[] = [
  // Vegetables
  { crop: "Tomatoes", category: "Vegetables", icon: "🍅", sowMonths: [1, 2], transplantMonths: [3, 4], harvestMonths: [5, 6, 7, 8, 9], daysToGermination: 7, daysToHarvest: 80, spacing: "24-36 inches", depth: "1/4 inch", sun: "full", water: "high", notes: "Stake or cage for support. Prune suckers for larger fruit.", zones: ["Subtropical", "Temperate"] },
  { crop: "Lettuce", category: "Vegetables", icon: "🥬", sowMonths: [2, 3, 8, 9], transplantMonths: [], harvestMonths: [4, 5, 6, 10, 11], daysToGermination: 5, daysToHarvest: 45, spacing: "6-12 inches", depth: "1/8 inch", sun: "partial", water: "medium", notes: "Cool-season crop. Bolts in heat. Succession plant every 2 weeks.", zones: ["Temperate", "Subtropical"] },
  { crop: "Peppers", category: "Vegetables", icon: "🌶️", sowMonths: [1, 2], transplantMonths: [3, 4], harvestMonths: [6, 7, 8, 9], daysToGermination: 10, daysToHarvest: 75, spacing: "18-24 inches", depth: "1/4 inch", sun: "full", water: "medium", notes: "Start indoors 8-10 weeks before last frost. Warm soil needed.", zones: ["Tropical", "Subtropical", "Temperate"] },
  { crop: "Carrots", category: "Vegetables", icon: "🥕", sowMonths: [2, 3, 7, 8], transplantMonths: [], harvestMonths: [5, 6, 10, 11], daysToGermination: 14, daysToHarvest: 70, spacing: "2-3 inches", depth: "1/4 inch", sun: "full", water: "medium", notes: "Direct sow. Loose, sandy soil for straight roots. Thin early.", zones: ["Temperate"] },
  { crop: "Cucumbers", category: "Vegetables", icon: "🥒", sowMonths: [2, 3], transplantMonths: [3, 4], harvestMonths: [5, 6, 7, 8, 9], daysToGermination: 7, daysToHarvest: 60, spacing: "36-60 inches", depth: "1 inch", sun: "full", water: "high", notes: "Trellis for vertical growth. Harvest regularly to encourage production.", zones: ["Tropical", "Subtropical", "Temperate"] },
  { crop: "Beans (Green)", category: "Vegetables", icon: "🫘", sowMonths: [3, 4, 5], transplantMonths: [], harvestMonths: [6, 7, 8, 9], daysToGermination: 6, daysToHarvest: 55, spacing: "4-6 inches", depth: "1 inch", sun: "full", water: "medium", notes: "Nitrogen fixer — great rotation crop. Direct sow after frost.", zones: ["Subtropical", "Temperate"] },
  { crop: "Squash", category: "Vegetables", icon: "🎃", sowMonths: [2, 3], transplantMonths: [3, 4], harvestMonths: [6, 7, 8, 9], daysToGermination: 7, daysToHarvest: 65, spacing: "36-60 inches", depth: "1 inch", sun: "full", water: "high", notes: "Needs lots of space. Watch for powdery mildew.", zones: ["Tropical", "Subtropical", "Temperate"] },
  { crop: "Spinach", category: "Vegetables", icon: "🍃", sowMonths: [2, 3, 8, 9], transplantMonths: [], harvestMonths: [4, 5, 10, 11], daysToGermination: 7, daysToHarvest: 40, spacing: "4-6 inches", depth: "1/2 inch", sun: "partial", water: "medium", notes: "Fast growing cool-season green. Harvest outer leaves for continuous yield.", zones: ["Temperate"] },
  { crop: "Onions", category: "Vegetables", icon: "🧅", sowMonths: [0, 1], transplantMonths: [2, 3], harvestMonths: [5, 6, 7], daysToGermination: 10, daysToHarvest: 100, spacing: "4-6 inches", depth: "1/2 inch", sun: "full", water: "medium", notes: "Long growing season. Start from sets or transplants for best results.", zones: ["Temperate", "Subtropical"] },
  { crop: "Cabbage", category: "Vegetables", icon: "🥬", sowMonths: [1, 2, 7, 8], transplantMonths: [3, 4, 9], harvestMonths: [5, 6, 11], daysToGermination: 7, daysToHarvest: 80, spacing: "18-24 inches", depth: "1/4 inch", sun: "full", water: "high", notes: "Cool-season brassica. Watch for cabbage worms. Row covers help.", zones: ["Temperate"] },

  // Herbs
  { crop: "Basil", category: "Herbs", icon: "🌿", sowMonths: [2, 3, 4], transplantMonths: [3, 4], harvestMonths: [5, 6, 7, 8, 9], daysToGermination: 5, daysToHarvest: 30, spacing: "12-18 inches", depth: "1/4 inch", sun: "full", water: "medium", notes: "Pinch flowers for bushier growth. Companion plant with tomatoes.", zones: ["Tropical", "Subtropical", "Temperate"] },
  { crop: "Mint", category: "Herbs", icon: "🌱", sowMonths: [2, 3], transplantMonths: [3, 4], harvestMonths: [4, 5, 6, 7, 8, 9], daysToGermination: 10, daysToHarvest: 30, spacing: "18-24 inches", depth: "1/4 inch", sun: "partial", water: "high", notes: "Invasive — grow in containers. Harvest regularly for bushy growth.", zones: ["Tropical", "Subtropical", "Temperate"] },
  { crop: "Cilantro", category: "Herbs", icon: "🌿", sowMonths: [2, 3, 8, 9], transplantMonths: [], harvestMonths: [4, 5, 10, 11], daysToGermination: 7, daysToHarvest: 25, spacing: "6-8 inches", depth: "1/4 inch", sun: "partial", water: "medium", notes: "Bolts quickly in heat. Succession plant every 3 weeks.", zones: ["Temperate", "Subtropical"] },
  { crop: "Rosemary", category: "Herbs", icon: "🌿", sowMonths: [1, 2], transplantMonths: [3, 4], harvestMonths: [5, 6, 7, 8, 9, 10], daysToGermination: 21, daysToHarvest: 90, spacing: "24-36 inches", depth: "Surface sow", sun: "full", water: "low", notes: "Drought-tolerant perennial. Excellent drainage essential.", zones: ["Tropical", "Subtropical", "Temperate", "Arid"] },

  // Fruits
  { crop: "Strawberries", category: "Fruits", icon: "🍓", sowMonths: [], transplantMonths: [1, 2, 9, 10], harvestMonths: [3, 4, 5, 6], daysToGermination: 0, daysToHarvest: 60, spacing: "12-18 inches", depth: "Crown at soil level", sun: "full", water: "medium", notes: "Plant crowns, not seeds. Mulch well. Renovate beds after harvest.", zones: ["Temperate", "Subtropical"] },
  { crop: "Watermelon", category: "Fruits", icon: "🍉", sowMonths: [2, 3], transplantMonths: [3, 4], harvestMonths: [6, 7, 8], daysToGermination: 10, daysToHarvest: 85, spacing: "60-90 inches", depth: "1 inch", sun: "full", water: "high", notes: "Needs warm soil and long season. Reduce water before harvest for sweetness.", zones: ["Tropical", "Subtropical"] },
  { crop: "Papaya", category: "Fruits", icon: "🥭", sowMonths: [0, 1, 2, 3], transplantMonths: [2, 3, 4], harvestMonths: [7, 8, 9, 10, 11], daysToGermination: 10, daysToHarvest: 270, spacing: "8-10 feet", depth: "1/2 inch", sun: "full", water: "medium", notes: "Tropical fruit. Frost-sensitive. Produces in 6-12 months.", zones: ["Tropical", "Subtropical"] },

  // Grains & Cover Crops
  { crop: "Maize (Corn)", category: "Grains", icon: "🌽", sowMonths: [2, 3, 4], transplantMonths: [], harvestMonths: [6, 7, 8, 9], daysToGermination: 7, daysToHarvest: 90, spacing: "12 inches", depth: "1-2 inches", sun: "full", water: "high", notes: "Plant in blocks for pollination. Heavy feeder — needs nitrogen.", zones: ["Tropical", "Subtropical", "Temperate"] },
  { crop: "Sorghum", category: "Grains", icon: "🌾", sowMonths: [3, 4, 5], transplantMonths: [], harvestMonths: [8, 9, 10], daysToGermination: 7, daysToHarvest: 120, spacing: "8-12 inches", depth: "1 inch", sun: "full", water: "low", notes: "Drought-tolerant grain. Great for arid regions.", zones: ["Tropical", "Subtropical", "Arid"] },
  { crop: "Millet", category: "Grains", icon: "🌾", sowMonths: [3, 4, 5], transplantMonths: [], harvestMonths: [7, 8, 9], daysToGermination: 5, daysToHarvest: 90, spacing: "4-8 inches", depth: "1/2 inch", sun: "full", water: "low", notes: "Short-season, drought-tolerant. Good cover crop and bird feed.", zones: ["Tropical", "Arid"] },

  // Legumes
  { crop: "Soybeans", category: "Legumes", icon: "🫛", sowMonths: [3, 4, 5], transplantMonths: [], harvestMonths: [8, 9, 10], daysToGermination: 7, daysToHarvest: 100, spacing: "2-4 inches", depth: "1-1.5 inches", sun: "full", water: "medium", notes: "Nitrogen fixer. Excellent rotation crop. Inoculate seeds in new fields.", zones: ["Subtropical", "Temperate"] },
  { crop: "Cowpeas", category: "Legumes", icon: "🫘", sowMonths: [2, 3, 4, 5], transplantMonths: [], harvestMonths: [6, 7, 8, 9], daysToGermination: 5, daysToHarvest: 60, spacing: "4-6 inches", depth: "1 inch", sun: "full", water: "low", notes: "Heat-tolerant legume. Fixes nitrogen. Great cover crop.", zones: ["Tropical", "Subtropical", "Arid"] },
  { crop: "Groundnuts", category: "Legumes", icon: "🥜", sowMonths: [2, 3, 4], transplantMonths: [], harvestMonths: [6, 7, 8], daysToGermination: 10, daysToHarvest: 120, spacing: "8-12 inches", depth: "2 inches", sun: "full", water: "medium", notes: "Needs loose soil. Harvest when leaves yellow. Uproot entire plant.", zones: ["Tropical", "Subtropical"] },

  // Cash Crops
  { crop: "Cassava", category: "Root Crops", icon: "🥔", sowMonths: [0, 1, 2, 3], transplantMonths: [], harvestMonths: [9, 10, 11], daysToGermination: 14, daysToHarvest: 300, spacing: "3 feet", depth: "6 inches (stem cutting)", sun: "full", water: "low", notes: "Staple root crop. Highly drought-tolerant. Harvest after 8-12 months.", zones: ["Tropical", "Subtropical"] },
  { crop: "Sweet Potatoes", category: "Root Crops", icon: "🍠", sowMonths: [2, 3], transplantMonths: [3, 4], harvestMonths: [6, 7, 8, 9], daysToGermination: 0, daysToHarvest: 120, spacing: "12 inches", depth: "Slips 6 inches deep", sun: "full", water: "medium", notes: "Plant slips, not seeds. Vine growth — needs space. Harvest before frost.", zones: ["Tropical", "Subtropical"] },
  { crop: "Yams", category: "Root Crops", icon: "🥔", sowMonths: [2, 3, 4], transplantMonths: [], harvestMonths: [8, 9, 10, 11], daysToGermination: 21, daysToHarvest: 240, spacing: "3 feet", depth: "6 inches", sun: "full", water: "high", notes: "Needs rich soil and support stakes. Long growing season.", zones: ["Tropical"] },

  // Industrial
  { crop: "Sunflower", category: "Oilseeds", icon: "🌻", sowMonths: [3, 4, 5], transplantMonths: [], harvestMonths: [8, 9], daysToGermination: 7, daysToHarvest: 100, spacing: "12-18 inches", depth: "1 inch", sun: "full", water: "medium", notes: "Heliotropic — follows the sun. Harvest when seeds are plump and backs turn brown.", zones: ["Temperate", "Subtropical"] },
  { crop: "Sesame", category: "Oilseeds", icon: "🌱", sowMonths: [3, 4, 5], transplantMonths: [], harvestMonths: [8, 9, 10], daysToGermination: 5, daysToHarvest: 100, spacing: "6-12 inches", depth: "1/4 inch", sun: "full", water: "low", notes: "Drought-tolerant oilseed. Harvest when lower capsules begin to open.", zones: ["Tropical", "Subtropical", "Arid"] },

  // Spices
  { crop: "Turmeric", category: "Spices", icon: "🟠", sowMonths: [2, 3, 4], transplantMonths: [], harvestMonths: [10, 11], daysToGermination: 21, daysToHarvest: 300, spacing: "12-18 inches", depth: "2 inches", sun: "partial", water: "high", notes: "Tropical rhizome. Needs 8-10 months. Harvest when leaves yellow.", zones: ["Tropical", "Subtropical"] },
  { crop: "Ginger", category: "Spices", icon: "🫚", sowMonths: [2, 3, 4], transplantMonths: [], harvestMonths: [10, 11], daysToGermination: 21, daysToHarvest: 280, spacing: "10-12 inches", depth: "2 inches", sun: "partial", water: "high", notes: "Plant rhizome pieces. Shade-tolerant. Harvest after 8-10 months.", zones: ["Tropical", "Subtropical"] },
  { crop: "Black Pepper", category: "Spices", icon: "🫙", sowMonths: [2, 3, 4, 5], transplantMonths: [3, 4, 5], harvestMonths: [8, 9, 10, 11], daysToGermination: 14, daysToHarvest: 730, spacing: "6 feet", depth: "1 inch", sun: "partial", water: "high", notes: "Vine crop — needs support trees or poles. Takes 2-3 years to establish.", zones: ["Tropical"] },

  // Livestock Feed
  { crop: "Napier Grass", category: "Fodder", icon: "🌾", sowMonths: [2, 3, 4], transplantMonths: [3, 4, 5], harvestMonths: [6, 7, 8, 9, 10, 11], daysToGermination: 14, daysToHarvest: 60, spacing: "3 feet", depth: "Stem cuttings 6 inches", sun: "full", water: "medium", notes: "Perennial fodder grass. High yielding. Cut every 6-8 weeks.", zones: ["Tropical", "Subtropical"] },
  { crop: "Moringa", category: "Fodder", icon: "🌳", sowMonths: [0, 1, 2, 3], transplantMonths: [2, 3, 4], harvestMonths: [5, 6, 7, 8, 9, 10, 11], daysToGermination: 14, daysToHarvest: 60, spacing: "10 feet", depth: "1/2 inch", sun: "full", water: "low", notes: "Fast-growing miracle tree. Leaves are high-protein livestock feed and human food.", zones: ["Tropical", "Subtropical", "Arid"] },
];

/* ── Weather tips per month ─────────────────────────────────── */
const MONTHLY_TIPS: Record<number, { title: string; icon: string; tip: string }[]> = {
  0: [{ title: "New Year Planning", icon: "📋", tip: "Plan your crop calendar. Order seeds early for best selection." }],
  1: [{ title: "Seed Starting", icon: "🌱", tip: "Start tomato, pepper, and eggplant seeds indoors under grow lights." }],
  2: [{ title: "Soil Prep", icon: "🪴", tip: "Test soil pH and nutrients. Add compost and amendments before planting." }],
  3: [{ title: "Spring Planting", icon: "☀️", tip: "Warm-season crops go in after last frost. Prepare transplant beds." }],
  4: [{ title: "Transplant Time", icon: "🪴", tip: "Move seedlings outdoors. Harden off gradually over 7-10 days." }],
  5: [{ title: "Summer Growth", icon: "☀️", tip: "Mulch deeply. Water early morning. Monitor for pests and diseases." }],
  6: [{ title: "Peak Season", icon: "🌡️", tip: "Harvest regularly. Succession plant fall crops. Manage heat stress." }],
  7: [{ title: "Fall Planning", icon: "🍂", tip: "Start fall brassicas. Order cover crop seeds. Assess season results." }],
  8: [{ title: "Fall Planting", icon: "🍂", tip: "Plant cool-season crops. Collect and save seeds from best performers." }],
  9: [{ title: "Harvest Season", icon: "🌾", tip: "Preserve the harvest. Cure root crops. Plant garlic for next year." }],
  10: [{ title: "End of Season", icon: "🍂", tip: "Clean up beds. Add mulch. Review what worked and plan improvements." }],
  11: [{ title: "Winter Planning", icon: "❄️", tip: "Review seed catalogs. Maintain equipment. Take online courses." }],
};

/* ── Helpers ────────────────────────────────────────────────── */
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL_MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const CATEGORY_COLORS: Record<string, string> = {
  "Vegetables": "bg-agri-green/10 text-agri-green border-agri-green/30",
  "Herbs": "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  "Fruits": "bg-destructive/10 text-destructive border-destructive/30",
  "Grains": "bg-agri-amber/10 text-agri-amber border-agri-amber/30",
  "Legumes": "bg-lime-500/10 text-lime-600 border-lime-500/30",
  "Root Crops": "bg-agri-earth/10 text-agri-earth border-agri-earth/30",
  "Oilseeds": "bg-yellow-500/10 text-yellow-600 border-yellow-500/30",
  "Spices": "bg-rose-500/10 text-rose-600 border-rose-500/30",
  "Fodder": "bg-teal-500/10 text-teal-600 border-teal-500/30",
};

function SunIcon({ level }: { level: "full" | "partial" | "shade" }) {
  if (level === "full") return <Sun className="w-4 h-4 text-agri-amber" />;
  if (level === "partial") return <Sun className="w-4 h-4 text-amber-300" />;
  return <Cloud className="w-4 h-4 text-sky-400" />;
}

function WaterIcon({ level }: { level: "low" | "medium" | "high" }) {
  const color = level === "high" ? "text-agri-sky" : level === "medium" ? "text-blue-400" : "text-blue-300";
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: level === "high" ? 3 : level === "medium" ? 2 : 1 }).map((_, i) => (
        <Droplets key={i} className={`w-3.5 h-3.5 ${color}`} />
      ))}
    </span>
  );
}

function MonthBar({ months, label, color }: { months: number[]; label: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span className="w-20 text-right text-muted-foreground">{label}</span>
      <div className="flex flex-1 gap-px">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`h-4 flex-1 rounded-sm ${months.includes(i) ? color : "bg-muted/40"}`}
            title={MONTH_NAMES[i]}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Main Component ─────────────────────────────────────────── */
export default function GrowingCalendar() {
  const { t } = useTranslation();
  const [selectedZone, setSelectedZone] = useState<Zone>("Temperate");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"calendar" | "list" | "timeline">("calendar");
  const [expandedCrop, setExpandedCrop] = useState<string | null>(null);

  const categories = Array.from(new Set(CROP_SCHEDULES.map((c) => c.category)));

  const filteredCrops = CROP_SCHEDULES.filter((c) => {
    if (!c.zones.includes(selectedZone)) return false;
    if (selectedCategory && c.category !== selectedCategory) return false;
    return true;
  });

  const activeCrops = filteredCrops.filter((c) => {
    return (
      c.sowMonths.includes(selectedMonth) ||
      c.transplantMonths.includes(selectedMonth) ||
      c.harvestMonths.includes(selectedMonth)
    );
  });

  return (
    <main className="min-h-screen bg-background">
      <AppHeader path="/calendar" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-agri-green/10">
              <CalendarDays className="size-5 text-agri-green" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{t("page.calendar.title")}</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Know exactly what to plant, when, and how. Plan your entire growing season with
            crop-specific timelines, planting guides, and monthly tips.
          </p>
        </div>

        {/* ── Controls ────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Month navigator */}
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
            <button
              onClick={() => setSelectedMonth((m) => (m - 1 + 12) % 12)}
              className="p-1 rounded hover:bg-muted"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="w-32 text-center text-sm font-semibold">
              {FULL_MONTH_NAMES[selectedMonth]}
            </span>
            <button
              onClick={() => setSelectedMonth((m) => (m + 1) % 12)}
              className="p-1 rounded hover:bg-muted"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Zone selector */}
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value as Zone)}
            className="rounded-xl border border-border bg-card px-3 py-2 text-sm"
          >
            {ZONES.map((z) => (
              <option key={z} value={z}>{z} Climate</option>
            ))}
          </select>

          {/* View mode */}
          <div className="flex rounded-xl border border-border overflow-hidden">
            {(["calendar", "list", "timeline"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  viewMode === mode
                    ? "bg-agri-green text-white"
                    : "bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* ── Category filters ────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              !selectedCategory
                ? "bg-agri-green text-white"
                : "bg-card border border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            All Crops
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                selectedCategory === cat
                  ? "bg-agri-green text-white border-agri-green"
                  : `bg-card text-muted-foreground hover:bg-muted border-border`
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Monthly Tip ─────────────────────────────────────────── */}
        <div className="mb-8 rounded-2xl border border-agri-green/30 bg-agri-green/5 p-5">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-agri-green/10 text-lg">
              {MONTHLY_TIPS[selectedMonth]?.[0]?.icon ?? "🌱"}
            </div>
            <div>
              <h3 className="font-semibold text-agri-green">
                {MONTHLY_TIPS[selectedMonth]?.[0]?.title ?? "Growing Season"}
              </h3>
              <p className="text-sm text-agri-green mt-1">
                {MONTHLY_TIPS[selectedMonth]?.[0]?.tip ?? "Check your local frost dates and plan accordingly."}
              </p>
            </div>
          </div>
        </div>

        {/* ── Calendar View ───────────────────────────────────────── */}
        {viewMode === "calendar" && (
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            {/* Month grid header */}
            <div className="grid grid-cols-[200px_1fr] border-b border-border">
              <div className="px-4 py-3 text-xs font-semibold text-muted-foreground border-r border-border">
                Crop
              </div>
              <div className="grid grid-cols-12 gap-px">
                {MONTH_NAMES.map((m, i) => (
                  <div
                    key={m}
                    className={`py-3 text-center text-xs font-semibold ${
                      i === selectedMonth
                        ? "bg-agri-green text-white"
                        : "text-muted-foreground"
                    }`}
                  >
                    {m}
                  </div>
                ))}
              </div>
            </div>

            {/* Crop rows */}
            {filteredCrops.length === 0 ? (
              <div className="px-5 py-12 text-center text-muted-foreground text-sm">
                No crops found for {selectedZone} climate. Try a different zone.
              </div>
            ) : (
              filteredCrops.map((crop) => {
                const isExpanded = expandedCrop === crop.crop;
                return (
                  <div key={crop.crop}>
                    <div
                      className="grid grid-cols-[200px_1fr] border-b border-border/50 last:border-b-0 hover:bg-muted/30 cursor-pointer transition-colors"
                      onClick={() => setExpandedCrop(isExpanded ? null : crop.crop)}
                    >
                      <div className="flex items-center gap-2 px-4 py-3 border-r border-border">
                        <span className="text-lg">{crop.icon}</span>
                        <div className="min-w-0">
                          <span className="block text-sm font-medium truncate">{crop.crop}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${CATEGORY_COLORS[crop.category] ?? "bg-muted text-muted-foreground border-border"}`}>
                            {crop.category}
                          </span>
                        </div>
                      </div>
                      <div className="px-3 py-2 space-y-1">
                        <MonthBar months={crop.sowMonths} label="Sow" color="bg-green-500" />
                        {crop.transplantMonths.length > 0 && (
                          <MonthBar months={crop.transplantMonths} label="Transplant" color="bg-blue-500" />
                        )}
                        <MonthBar months={crop.harvestMonths} label="Harvest" color="bg-amber-500" />
                      </div>
                    </div>

                    {/* Expanded details */}
                    {isExpanded && (
                      <div className="grid grid-cols-[200px_1fr] border-b border-border/50">
                        <div className="border-r border-border" />
                        <div className="px-4 py-4 bg-agri-green/5">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Germination</p>
                              <p className="text-sm font-semibold">{crop.daysToGermination} days</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Days to Harvest</p>
                              <p className="text-sm font-semibold">{crop.daysToHarvest} days</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Spacing</p>
                              <p className="text-sm font-semibold">{crop.spacing}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Depth</p>
                              <p className="text-sm font-semibold">{crop.depth}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 mb-3">
                            <div className="flex items-center gap-1.5">
                              <SunIcon level={crop.sun} />
                              <span className="text-xs text-muted-foreground capitalize">{crop.sun} sun</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <WaterIcon level={crop.water} />
                              <span className="text-xs text-muted-foreground capitalize">{crop.water} water</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{crop.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ── List View ───────────────────────────────────────────── */}
        {viewMode === "list" && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCrops.map((crop) => {
              const isActive =
                crop.sowMonths.includes(selectedMonth) ||
                crop.transplantMonths.includes(selectedMonth) ||
                crop.harvestMonths.includes(selectedMonth);

              return (
                <div
                  key={crop.crop}
                  className={`rounded-2xl border bg-card p-5 transition-all hover:shadow-md ${
                    isActive ? "border-agri-green/40" : "border-border"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{crop.icon}</span>
                      <div>
                        <h3 className="font-semibold">{crop.crop}</h3>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${CATEGORY_COLORS[crop.category] ?? ""}`}>
                          {crop.category}
                        </span>
                      </div>
                    </div>
                    {isActive && (
                      <span className="rounded-full bg-agri-green/10 px-2 py-0.5 text-[10px] font-semibold text-agri-green">
                        Active
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 mb-3">
                    <MonthBar months={crop.sowMonths} label="Sow" color="bg-green-500" />
                    {crop.transplantMonths.length > 0 && (
                      <MonthBar months={crop.transplantMonths} label="Transplant" color="bg-blue-500" />
                    )}
                    <MonthBar months={crop.harvestMonths} label="Harvest" color="bg-amber-500" />
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <SunIcon level={crop.sun} />
                      <span className="capitalize">{crop.sun}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <WaterIcon level={crop.water} />
                    </div>
                    <span>{crop.daysToHarvest}d to harvest</span>
                  </div>

                  {isActive && (
                    <div className="mt-3 rounded-lg bg-agri-green/5 border border-agri-green/30 px-3 py-2">
                      <p className="text-xs text-agri-green">{crop.notes}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Timeline View ───────────────────────────────────────── */}
        {viewMode === "timeline" && (
          <div className="space-y-3">
            {Array.from({ length: 12 }).map((_, monthIdx) => {
              const cropsThisMonth = filteredCrops.filter(
                (c) =>
                  c.sowMonths.includes(monthIdx) ||
                  c.transplantMonths.includes(monthIdx) ||
                  c.harvestMonths.includes(monthIdx)
              );

              if (cropsThisMonth.length === 0) return null;

              return (
                <div
                  key={monthIdx}
                  className={`rounded-2xl border bg-card overflow-hidden ${
                    monthIdx === selectedMonth ? "border-agri-green/50 ring-1 ring-agri-green/20" : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{FULL_MONTH_NAMES[monthIdx]}</h3>
                      <span className="text-xs text-muted-foreground">{cropsThisMonth.length} crops</span>
                    </div>
                    <button
                      onClick={() => setSelectedMonth(monthIdx)}
                      className="text-xs text-agri-green hover:underline"
                    >
                      View details →
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 p-4">
                    {cropsThisMonth.map((crop) => {
                      const isSow = crop.sowMonths.includes(monthIdx);
                      const isTransplant = crop.transplantMonths.includes(monthIdx);
                      const isHarvest = crop.harvestMonths.includes(monthIdx);
                      return (
                        <div
                          key={crop.crop}
                          className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2"
                        >
                          <span>{crop.icon}</span>
                          <span className="text-sm font-medium">{crop.crop}</span>
                          <div className="flex gap-1">
                            {isSow && <span className="rounded bg-agri-green/10 px-1.5 py-0.5 text-[10px] font-semibold text-agri-green">Sow</span>}
                            {isTransplant && <span className="rounded bg-agri-sky/10 px-1.5 py-0.5 text-[10px] font-semibold text-agri-sky">Transplant</span>}
                            {isHarvest && <span className="rounded bg-agri-amber/10 px-1.5 py-0.5 text-[10px] font-semibold text-agri-amber">Harvest</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Quick Stats ─────────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <Sprout className="w-6 h-6 text-agri-green mx-auto mb-2" />
            <p className="text-2xl font-bold">{filteredCrops.length}</p>
            <p className="text-xs text-muted-foreground">Crops for {selectedZone}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <CalendarDays className="w-6 h-6 text-agri-green mx-auto mb-2" />
            <p className="text-2xl font-bold">{activeCrops.length}</p>
            <p className="text-xs text-muted-foreground">Active in {MONTH_NAMES[selectedMonth]}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <Leaf className="w-6 h-6 text-agri-green mx-auto mb-2" />
            <p className="text-2xl font-bold">{categories.length}</p>
            <p className="text-xs text-muted-foreground">Crop categories</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <Sun className="w-6 h-6 text-agri-amber mx-auto mb-2" />
            <p className="text-2xl font-bold">{ZONES.length}</p>
            <p className="text-xs text-muted-foreground">Climate zones</p>
          </div>
        </div>

        {/* ── Legend ───────────────────────────────────────────────── */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Info className="w-4 h-4 text-muted-foreground" />
            Legend
          </h3>
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-green-500" /> Sow / Direct Seed
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-blue-500" /> Transplant
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-amber-500" /> Harvest Window
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-muted/40" /> Inactive
            </span>
          </div>
        </div>

        {/* ── Links ───────────────────────────────────────────────── */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/courses">📚 Related Courses</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/field-journal">📓 Field Journal</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/crop-doctor">🔬 Crop Doctor</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
