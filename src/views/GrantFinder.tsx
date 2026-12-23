"use client";
import { useTranslation } from "@/lib/i18n/provider";
import { useState, useMemo } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import {
  Landmark,
  Search,
  MapPin,
  Calendar,
  DollarSign,
  Clock,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sprout,
  Banknote,
  Globe,
  Bookmark,
  Share2,
} from "lucide-react";

/* ── Types ──────────────────────────────────────────────────── */
interface Grant {
  id: string;
  title: string;
  organization: string;
  description: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  region: string[];
  category: string;
  status: "open" | "closing-soon" | "closed";
  url: string;
  tags: string[];
  minFarmSize?: string;
  applicationProcess: string;
}

/* ── Sample grants data ─────────────────────────────────────── */
const GRANTS: Grant[] = [
  {
    id: "g1",
    title: "Smallholder Farmer Resilience Fund",
    organization: "African Development Bank",
    description: "Supporting smallholder farmers with climate-resilient inputs, training, and market access. Focus on drought-prone regions and climate adaptation strategies.",
    amount: "$2,000 - $10,000",
    deadline: "2026-09-30",
    eligibility: ["Smallholder farmers", "Community cooperatives", "Farmers in climate-vulnerable zones"],
    region: ["Africa", "South Asia"],
    category: "Climate Adaptation",
    status: "open",
    url: "#",
    tags: ["climate", "smallholder", "resilience"],
    applicationProcess: "Online application with farm profile and climate vulnerability assessment",
  },
  {
    id: "g2",
    title: "Organic Transition Grant",
    organization: "Ministry of Agriculture",
    description: "Financial assistance for conventional farmers transitioning to organic farming practices. Covers certification costs and organic input subsidies for 3 years.",
    amount: "$5,000 - $25,000",
    deadline: "2026-08-15",
    eligibility: ["Conventional farmers", "Minimum 2 acres", "No prior organic certification"],
    region: ["Global"],
    category: "Organic Farming",
    status: "closing-soon",
    url: "#",
    tags: ["organic", "transition", "certification"],
    minFarmSize: "2 acres",
    applicationProcess: "Submit farm history, land assessment, and organic transition plan",
  },
  {
    id: "g3",
    title: "Agricultural Technology Innovation Fund",
    organization: "FAO / World Bank",
    description: "Grants for farmers adopting precision agriculture technologies including IoT sensors, drone monitoring, GPS-guided equipment, and data-driven farming platforms.",
    amount: "$10,000 - $50,000",
    deadline: "2026-12-01",
    eligibility: ["Medium to large farms", "AgTech cooperatives", "Research institutions"],
    region: ["Global"],
    category: "Technology",
    status: "open",
    url: "#",
    tags: ["technology", "precision-agriculture", "IoT", "drones"],
    applicationProcess: "Technology adoption proposal with ROI projections and implementation timeline",
  },
  {
    id: "g4",
    title: "Women in Agriculture Empowerment Grant",
    organization: "UN Women / IFAD",
    description: "Dedicated funding for women-led agricultural enterprises. Supports business development, training, and access to markets for women farmers and agri-entrepreneurs.",
    amount: "$3,000 - $15,000",
    deadline: "2026-10-31",
    eligibility: ["Women farmers", "Women-led cooperatives", "Female agri-entrepreneurs"],
    region: ["Africa", "South Asia", "Latin America"],
    category: "Social Impact",
    status: "open",
    url: "#",
    tags: ["women", "empowerment", "entrepreneurship"],
    applicationProcess: "Business plan, proof of women ownership/leadership, and market analysis",
  },
  {
    id: "g5",
    title: "Irrigation Infrastructure Subsidy",
    organization: "National Water Authority",
    description: "Subsidy covering up to 60% of irrigation system installation costs. Covers drip irrigation, sprinkler systems, solar-powered pumps, and water harvesting infrastructure.",
    amount: "$1,000 - $20,000 (60% subsidy)",
    deadline: "2026-11-15",
    eligibility: ["All registered farmers", "Agricultural cooperatives", "Irrigated farm projects"],
    region: ["National"],
    category: "Water & Irrigation",
    status: "open",
    url: "#",
    tags: ["irrigation", "water", "infrastructure", "solar"],
    applicationProcess: "Engineering plan, water source assessment, and cost estimate",
  },
  {
    id: "g6",
    title: "Youth Agripreneur Startup Fund",
    organization: "Youth Employment Initiative",
    description: "Seed funding for young farmers (18-35) starting agricultural businesses. Includes mentorship, incubation support, and 12-month business development program.",
    amount: "$5,000 - $30,000",
    deadline: "2026-09-15",
    eligibility: ["Age 18-35", "New or early-stage farm businesses", "Agri-entrepreneurs"],
    region: ["Africa", "Middle East"],
    category: "Youth & Startup",
    status: "open",
    url: "#",
    tags: ["youth", "startup", "entrepreneurship", "mentorship"],
    applicationProcess: "Business pitch deck, financial projections, and mentorship commitment",
  },
  {
    id: "g7",
    title: "Soil Health Restoration Program",
    organization: "UNCCD / GEF",
    description: "Funding for soil restoration projects including cover cropping, composting, biochar application, and land rehabilitation in degraded agricultural areas.",
    amount: "$5,000 - $40,000",
    deadline: "2026-12-31",
    eligibility: ["Farms on degraded land", "Conservation projects", "Community land restoration"],
    region: ["Africa", "Central Asia"],
    category: "Soil Health",
    status: "open",
    url: "#",
    tags: ["soil", "restoration", "conservation", "degradation"],
    applicationProcess: "Soil assessment report, restoration plan, and monitoring framework",
  },
  {
    id: "g8",
    title: "Post-Harvest Loss Reduction Grant",
    organization: "Rockefeller Foundation / AGRA",
    description: "Grants to reduce post-harvest losses through improved storage, cold chain infrastructure, processing facilities, and market linkage systems.",
    amount: "$3,000 - $25,000",
    deadline: "2026-10-01",
    eligibility: ["Farmers", "Cooperatives", "Food processors", "Value chain actors"],
    region: ["Sub-Saharan Africa", "South Asia"],
    category: "Post-Harvest",
    status: "closing-soon",
    url: "#",
    tags: ["post-harvest", "storage", "cold-chain", "value-chain"],
    applicationProcess: "Post-harvest loss assessment and proposed solution with cost-benefit analysis",
  },
  {
    id: "g9",
    title: "Beekeeping & Pollination Services Grant",
    organization: "Global Environment Facility",
    description: "Supporting beekeeping enterprises and pollination services. Covers beehive acquisition, training, honey processing equipment, and pollination service development.",
    amount: "$1,500 - $8,000",
    deadline: "2026-11-30",
    eligibility: ["Beekeepers", "Farmers seeking pollination", "Environmental cooperatives"],
    region: ["Global"],
    category: "Beekeeping",
    status: "open",
    url: "#",
    tags: ["beekeeping", "pollination", "honey", "biodiversity"],
    applicationProcess: "Apiary plan, environmental impact assessment, and training commitment",
  },
  {
    id: "g10",
    title: "Regenerative Agriculture Accelerator",
    organization: "Patagonia / Rodale Institute",
    description: "12-month accelerator program with funding for farmers adopting regenerative practices. Includes soil carbon sequestration training and carbon credit market access.",
    amount: "$10,000 - $50,000",
    deadline: "2026-08-30",
    eligibility: ["Farmers committed to regenerative practices", "Minimum 10 acres", "Carbon farming interest"],
    region: ["Global"],
    category: "Regenerative",
    status: "closing-soon",
    url: "#",
    tags: ["regenerative", "carbon", "soil-health", "accelerator"],
    minFarmSize: "10 acres",
    applicationProcess: "Regenerative transition plan, soil baseline assessment, and carbon sequestration goals",
  },
  {
    id: "g11",
    title: "Aquaculture Development Fund",
    organization: "WorldFish / IFAD",
    description: "Supporting sustainable aquaculture development including pond construction, fingerling procurement, feed systems, and water quality management training.",
    amount: "$5,000 - $35,000",
    deadline: "2026-12-15",
    eligibility: ["Aquaculture farmers", "Fish farming cooperatives", "Rural communities"],
    region: ["Sub-Saharan Africa", "Southeast Asia"],
    category: "Aquaculture",
    status: "open",
    url: "#",
    tags: ["aquaculture", "fish-farming", "tilapia", "sustainable"],
    applicationProcess: "Aquaculture feasibility study, water source analysis, and market demand assessment",
  },
  {
    id: "g12",
    title: "Smart Farming Data Platform Access",
    organization: "CGIAR / Digital Green",
    description: "Free access to satellite imagery, soil data analytics, and AI-powered crop advisory for smallholder farmers. Includes training on data-driven decision making.",
    amount: "Free (valued at $500/farm/year)",
    deadline: "Rolling",
    eligibility: ["Smallholder farmers", "Agricultural extension workers", "Cooperatives"],
    region: ["South Asia", "Sub-Saharan Africa"],
    category: "Data & Analytics",
    status: "open",
    url: "#",
    tags: ["data", "AI", "satellite", "analytics", "free"],
    applicationProcess: "Register through partner extension organizations or direct online signup",
  },
];

const CATEGORIES = [...new Set(GRANTS.map((g) => g.category))];
const REGIONS = [...new Set(GRANTS.flatMap((g) => g.region))];

const STATUS_CONFIG = {
  open: { label: "Open", color: "bg-agri-green/10 text-agri-green border-agri-green/30", icon: CheckCircle2 },
  "closing-soon": { label: "Closing Soon", color: "bg-agri-amber/10 text-agri-amber border-agri-amber/30", icon: AlertCircle },
  closed: { label: "Closed", color: "bg-muted text-muted-foreground border-border", icon: Clock },
};

/* ── Component ──────────────────────────────────────────────── */
export default function GrantFinder() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [expandedGrant, setExpandedGrant] = useState<string | null>(null);
  const [savedGrants, setSavedGrants] = useState<Set<string>>(new Set());

  const filteredGrants = useMemo(() => {
    let results = [...GRANTS];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.organization.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory) results = results.filter((g) => g.category === selectedCategory);
    if (selectedRegion) results = results.filter((g) => g.region.includes(selectedRegion));
    if (selectedStatus) results = results.filter((g) => g.status === selectedStatus);

    // Sort: closing soon first, then open, then closed
    const statusOrder = { "closing-soon": 0, open: 1, closed: 2 };
    results.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

    return results;
  }, [searchQuery, selectedCategory, selectedRegion, selectedStatus]);

  const toggleSaved = (id: string) => {
    setSavedGrants((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <AppHeader path="/grants" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-agri-green/10">
              <Landmark className="size-5 text-agri-green" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{t("page.grants.title")}</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Find funding opportunities for your farm. Browse grants, subsidies, and programs
            from international organizations, governments, and NGOs.
          </p>
        </div>

        {/* ── Stats Bar ───────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <Banknote className="w-5 h-5 text-agri-green mx-auto mb-1" />
            <p className="text-xl font-bold">{GRANTS.length}</p>
            <p className="text-xs text-muted-foreground">Available Grants</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <CheckCircle2 className="w-5 h-5 text-agri-green mx-auto mb-1" />
            <p className="text-xl font-bold">{GRANTS.filter((g) => g.status === "open").length}</p>
            <p className="text-xs text-muted-foreground">Currently Open</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <AlertCircle className="w-5 h-5 text-agri-amber mx-auto mb-1" />
            <p className="text-xl font-bold">{GRANTS.filter((g) => g.status === "closing-soon").length}</p>
            <p className="text-xs text-muted-foreground">Closing Soon</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <Globe className="w-5 h-5 text-agri-green mx-auto mb-1" />
            <p className="text-xl font-bold">{REGIONS.length}</p>
            <p className="text-xs text-muted-foreground">Regions Covered</p>
          </div>
        </div>

        {/* ── Search & Filters ────────────────────────────────────── */}
        <div className="rounded-2xl border border-border bg-card p-5 mb-6">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search grants by name, organization, or keyword..."
                className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-agri-green/20 focus:border-agri-green"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                value={selectedCategory ?? ""}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={selectedRegion ?? ""}
                onChange={(e) => setSelectedRegion(e.target.value || null)}
                className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="">All Regions</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>

              <div className="flex rounded-xl border border-border overflow-hidden">
                {(["open", "closing-soon"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(selectedStatus === status ? null : status)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedStatus === status
                        ? "bg-agri-green text-white"
                        : "bg-card text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {STATUS_CONFIG[status].label}
                  </button>
                ))}
              </div>

              {(selectedCategory || selectedRegion || selectedStatus || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedRegion(null);
                    setSelectedStatus(null);
                    setSearchQuery("");
                  }}
                  className="text-xs text-agri-green hover:underline px-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Grants List ─────────────────────────────────────────── */}
        {filteredGrants.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <Landmark className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">No grants match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredGrants.map((grant) => {
              const statusCfg = STATUS_CONFIG[grant.status];
              const isExpanded = expandedGrant === grant.id;
              const isSaved = savedGrants.has(grant.id);

              return (
                <div
                  key={grant.id}
                  className={`rounded-2xl border bg-card transition-all ${
                    grant.status === "closing-soon"
                      ? "border-agri-amber/30"
                      : "border-border"
                  }`}
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${statusCfg.color}`}>
                            {statusCfg.label}
                          </span>
                          <span className="rounded-full bg-agri-green/5 border border-agri-green/30 px-2 py-0.5 text-[10px] font-semibold text-agri-green">
                            {grant.category}
                          </span>
                        </div>

                        <h3
                          className="text-lg font-semibold cursor-pointer hover:text-agri-green transition-colors"
                          onClick={() => setExpandedGrant(isExpanded ? null : grant.id)}
                        >
                          {grant.title}
                        </h3>
                        <p className="text-sm text-agri-green font-medium mt-0.5">{grant.organization}</p>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{grant.description}</p>

                        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <DollarSign className="w-3.5 h-3.5 text-agri-green" />
                            <span className="font-semibold text-foreground">{grant.amount}</span>
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            Deadline: {grant.deadline === "Rolling" ? "Rolling" : new Date(grant.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {grant.region.join(", ")}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {grant.tags.map((tag) => (
                            <span key={tag} className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <button
                          onClick={() => toggleSaved(grant.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            isSaved
                              ? "bg-agri-green/10 text-agri-green"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                          title="Save grant"
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
                        </button>
                        <button className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors" title="Share">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t border-border bg-muted/20 p-5">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-semibold mb-2">Eligibility Requirements</h4>
                          <ul className="space-y-1.5">
                            {grant.eligibility.map((req, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-agri-green mt-0.5 shrink-0" />
                                {req}
                              </li>
                            ))}
                          </ul>

                          {grant.minFarmSize && (
                            <div className="mt-3 p-3 rounded-xl bg-agri-amber/10 border border-agri-amber/30">
                              <p className="text-xs text-agri-amber">
                                <strong>Minimum farm size:</strong> {grant.minFarmSize}
                              </p>
                            </div>
                          )}
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold mb-2">How to Apply</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {grant.applicationProcess}
                          </p>

                          <div className="mt-4 flex gap-3">
                            <Button asChild className="rounded-xl bg-agri-green hover:bg-agri-green/90">
                              <a href={grant.url} target="_blank" rel="noopener noreferrer">
                                Apply Now <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                              </a>
                            </Button>
                            <Button variant="outline" className="rounded-xl">
                              Learn More
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Tips Section ────────────────────────────────────────── */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-agri-green" />
            Grant Application Tips
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-1.5">📄 Prepare Documents Early</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Most grants require farm registration, land ownership documents, soil test reports,
                and financial statements. Start gathering these before the deadline.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-1.5">📊 Quantify Your Impact</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Include specific numbers: acreage, expected yield improvement, water savings,
                jobs created. Funders want measurable outcomes.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-1.5">🤝 Apply Through Cooperatives</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Group applications through cooperatives often have higher success rates and
                access larger funding pools. Connect with your local farming cooperative.
              </p>
            </div>
          </div>
        </div>

        {/* ── Links ───────────────────────────────────────────────── */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/courses">📚 Grant Writing Courses</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/farm-hub">🏭 Farm Dashboard</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
