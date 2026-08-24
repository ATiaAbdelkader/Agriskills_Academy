"use client";
import { useTranslation } from "@/lib/i18n/provider";
import { useState, useMemo } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Search,
  MapPin,
  Clock,
  DollarSign,
  Users,
  ArrowRight,
  Bookmark,
  Share2,
  Filter,
  Building2,
  Sprout,
  Wrench,
  BarChart3,
  GraduationCap,
  ExternalLink,
  CheckCircle2,
  Leaf,
  Tractor,
  Bug,
} from "lucide-react";

/* ── Types ──────────────────────────────────────────────────── */
interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Seasonal" | "Internship";
  remote: boolean;
  salary: string;
  posted: string;
  deadline: string;
  description: string;
  requirements: string[];
  benefits: string[];
  category: string;
  tags: string[];
  logo: string;
}

const JOBS: Job[] = [
  {
    id: "j1",
    title: "Farm Manager",
    company: "GreenFields Cooperative",
    location: "Nairobi, Kenya",
    type: "Full-time",
    remote: false,
    salary: "$2,500 - $4,000/mo",
    posted: "2d ago",
    deadline: "2026-09-30",
    description: "Manage 50-acre mixed crop farm. Oversee planting schedules, irrigation, harvest operations, and a team of 12 farm workers. Implement precision agriculture techniques.",
    requirements: ["3+ years farm management", "Crop science degree preferred", "Team leadership", "Budget management", "Pest management knowledge"],
    benefits: ["Housing provided", "Health insurance", "Annual bonus", "Training budget"],
    category: "Management",
    tags: ["farm-management", "leadership", "crops"],
    logo: "🌾",
  },
  {
    id: "j2",
    title: "Agricultural Data Analyst",
    company: "AgriTech Solutions",
    location: "Remote / Lagos, Nigeria",
    type: "Full-time",
    remote: true,
    salary: "$3,000 - $5,000/mo",
    posted: "1d ago",
    deadline: "2026-10-15",
    description: "Analyze farm data from IoT sensors, satellite imagery, and weather stations. Build dashboards and predictive models to optimize crop yields for partner farms.",
    requirements: ["Python/R proficiency", "SQL & data visualization", "Agricultural domain knowledge", "Machine learning basics"],
    benefits: ["Fully remote", "Flexible hours", "Learning budget", "Equipment stipend"],
    category: "AgTech",
    tags: ["data", "analytics", "IoT", "remote"],
    logo: "📊",
  },
  {
    id: "j3",
    title: "Irrigation Engineer",
    company: "AquaFarm Systems",
    location: "Cairo, Egypt",
    type: "Full-time",
    remote: false,
    salary: "$2,800 - $4,500/mo",
    posted: "5d ago",
    deadline: "2026-11-01",
    description: "Design and install drip irrigation and solar-powered water systems for commercial farms. Conduct site assessments and train farmers on system maintenance.",
    requirements: ["Engineering degree", "Irrigation system design", "Solar panel installation", "2+ years field experience"],
    benefits: ["Travel opportunities", "Project bonuses", "Professional development", "Company vehicle"],
    category: "Engineering",
    tags: ["irrigation", "engineering", "solar", "water"],
    logo: "💧",
  },
  {
    id: "j4",
    title: "Organic Farm Intern",
    company: "Sunrise Organic Farm",
    location: "Marrakech, Morocco",
    type: "Internship",
    remote: false,
    salary: "$800/mo + housing",
    posted: "3d ago",
    deadline: "2026-08-31",
    description: "6-month hands-on internship learning organic farming practices including composting, cover cropping, integrated pest management, and market garden management.",
    requirements: ["Passion for organic farming", "Physical fitness", "Willingness to learn", "No prior experience needed"],
    benefits: ["Free housing", "Meals included", "Certificate on completion", "Mentorship"],
    category: "Farming",
    tags: ["organic", "internship", "beginner", "hands-on"],
    logo: "🌱",
  },
  {
    id: "j5",
    title: "Beekeeping Technician",
    company: "Honeybee Alliance",
    location: "Addis Ababa, Ethiopia",
    type: "Contract",
    remote: false,
    salary: "$1,500 - $2,200/mo",
    posted: "4d ago",
    deadline: "2026-10-30",
    description: "Manage beehives across 3 apiaries. Monitor colony health, harvest honey and beeswax, and provide pollination services to nearby farms.",
    requirements: ["Beekeeping experience", "Knowledge of bee diseases", "Physical ability to lift hive boxes", "Valid driver's license"],
    benefits: ["Performance bonus", "Equipment provided", "Training opportunities"],
    category: "Beekeeping",
    tags: ["beekeeping", "honey", "pollination", "contract"],
    logo: "🐝",
  },
  {
    id: "j6",
    title: "Precision Agriculture Specialist",
    company: "CropView Technologies",
    location: "Johannesburg, South Africa",
    type: "Full-time",
    remote: false,
    salary: "$3,500 - $5,500/mo",
    posted: "1d ago",
    deadline: "2026-11-15",
    description: "Deploy and manage drone monitoring, satellite analysis, and GPS-guided equipment for large-scale farms. Train farm managers on data-driven decisions.",
    requirements: ["Drone pilot certification", "GIS proficiency", "Remote sensing knowledge", "3+ years in precision ag"],
    benefits: ["Competitive salary", "Drone equipment provided", "Travel opportunities", "Stock options"],
    category: "AgTech",
    tags: ["precision-agriculture", "drones", "GIS", "technology"],
    logo: "🛸",
  },
  {
    id: "j7",
    title: "Livestock Health Officer",
    company: "Pastoral Veterinary Services",
    location: "Dar es Salaam, Tanzania",
    type: "Full-time",
    remote: false,
    salary: "$2,000 - $3,500/mo",
    posted: "6d ago",
    deadline: "2026-10-15",
    description: "Provide veterinary services for cattle, goats, and poultry operations. Conduct health assessments, vaccinations, and disease management programs.",
    requirements: ["Veterinary degree", "Livestock experience", "Field work capable", "Community engagement skills"],
    benefits: ["Housing allowance", "Vehicle provided", "Continuing education", "Health insurance"],
    category: "Livestock",
    tags: ["veterinary", "livestock", "health", "animals"],
    logo: "🐄",
  },
  {
    id: "j8",
    title: "Agricultural Extension Officer",
    company: "Ministry of Agriculture",
    location: "Kampala, Uganda",
    type: "Full-time",
    remote: false,
    salary: "$1,800 - $2,800/mo",
    posted: "1w ago",
    deadline: "2026-11-30",
    description: "Train smallholder farmers on modern techniques. Conduct field demonstrations, distribute improved seeds, and provide advisory services across 5 districts.",
    requirements: ["Agriculture degree", "Extension training", "Local language fluency", "Community mobilization"],
    benefits: ["Government benefits", "Pension", "Job security", "Rural allowance"],
    category: "Extension",
    tags: ["extension", "training", "government", "community"],
    logo: "👨‍🏫",
  },
  {
    id: "j9",
    title: "Hydroponic Systems Designer",
    company: "UrbanGrow Co.",
    location: "Dubai, UAE",
    type: "Full-time",
    remote: false,
    salary: "$4,000 - $6,500/mo",
    posted: "3d ago",
    deadline: "2026-12-01",
    description: "Design and build commercial hydroponic and vertical farming systems. Select crops, optimize nutrient solutions, and manage environmental controls.",
    requirements: ["Horticulture or engineering degree", "Hydroponic system design", "Climate control knowledge", "2+ years experience"],
    benefits: ["Tax-free salary", "Housing allowance", "Annual flights home", "Health insurance"],
    category: "Technology",
    tags: ["hydroponics", "vertical-farming", "design", "urban"],
    logo: "🥬",
  },
  {
    id: "j10",
    title: "Agricultural Finance Analyst",
    company: "Rural Credit Bank",
    location: "Dakar, Senegal",
    type: "Full-time",
    remote: false,
    salary: "$2,200 - $3,800/mo",
    posted: "5d ago",
    deadline: "2026-10-30",
    description: "Evaluate agricultural loan applications. Assess farm viability, crop insurance needs, and develop financing packages for small and medium-scale farmers.",
    requirements: ["Finance or agriculture degree", "Risk assessment skills", "Financial modeling", "Bilingual (French/English)"],
    benefits: ["Performance bonus", "Professional development", "Health insurance", "Retirement plan"],
    category: "Finance",
    tags: ["finance", "banking", "loans", "insurance"],
    logo: "💰",
  },
  {
    id: "j11",
    title: "Tilapia Farm Technician",
    company: "AquaNile Fishery",
    location: "Cairo, Egypt",
    type: "Full-time",
    remote: false,
    salary: "$1,200 - $2,000/mo",
    posted: "2d ago",
    deadline: "2026-09-15",
    description: "Manage tilapia ponds and tank systems. Monitor water quality, feeding schedules, breeding cycles, and harvest operations.",
    requirements: ["Aquaculture knowledge", "Water quality testing", "Fish health monitoring", "Physical fitness"],
    benefits: ["Training provided", "Housing", "Fish for personal use", "Growth opportunities"],
    category: "Aquaculture",
    tags: ["aquaculture", "tilapia", "fish-farming", "technician"],
    logo: "🐟",
  },
  {
    id: "j12",
    title: "Sustainable Agriculture Consultant",
    company: "GreenConsult International",
    location: "Remote / Accra, Ghana",
    type: "Contract",
    remote: true,
    salary: "$3,500 - $6,000/mo",
    posted: "4d ago",
    deadline: "2026-11-15",
    description: "Provide advisory services to farms transitioning to sustainable practices. Conduct audits, develop sustainability plans, and guide carbon credit certification.",
    requirements: ["5+ years sustainable agriculture", "Certification experience", "Report writing", "Client management"],
    benefits: ["Flexible schedule", "International travel", "High daily rate", "Impact-driven work"],
    category: "Consulting",
    tags: ["consulting", "sustainability", "carbon", "remote"],
    logo: "🌍",
  },
];

const CATEGORIES = [...new Set(JOBS.map((j) => j.category))];
const JOB_TYPES = [...new Set(JOBS.map((j) => j.type))];

/* ── Component ──────────────────────────────────────────────── */
export default function JobBoard() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());

  const filteredJobs = useMemo(() => {
    let results = [...JOBS];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q) ||
          j.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory) results = results.filter((j) => j.category === selectedCategory);
    if (selectedType) results = results.filter((j) => j.type === selectedType);
    if (remoteOnly) results = results.filter((j) => j.remote);

    return results;
  }, [searchQuery, selectedCategory, selectedType, remoteOnly]);

  const toggleSaved = (id: string) => {
    setSavedJobs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const TYPE_COLORS: Record<string, string> = {
    "Full-time": "bg-green-100 text-green-700",
    "Part-time": "bg-blue-100 text-blue-700",
    "Contract": "bg-purple-100 text-purple-700",
    "Seasonal": "bg-amber-100 text-amber-700",
    "Internship": "bg-cyan-100 text-cyan-700",
  };

  return (
    <main className="min-h-screen bg-background">
      <AppHeader path="/jobs" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-green-500/10">
              <Briefcase className="size-5 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{t("page.jobs.title")}</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Find career opportunities in agriculture. From farm management to AgTech,
            from field work to consulting — grow your career in agriculture.
          </p>
        </div>

        {/* ── Stats ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <Briefcase className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <p className="text-xl font-bold">{JOBS.length}</p>
            <p className="text-xs text-muted-foreground">Open Positions</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <Building2 className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <p className="text-xl font-bold">{new Set(JOBS.map((j) => j.company)).size}</p>
            <p className="text-xs text-muted-foreground">Companies</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <MapPin className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <p className="text-xl font-bold">{new Set(JOBS.map((j) => j.location.split(", ").pop())).size}</p>
            <p className="text-xs text-muted-foreground">Countries</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-center">
            <Sprout className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <p className="text-xl font-bold">{JOBS.filter((j) => j.remote).length}</p>
            <p className="text-xs text-muted-foreground">Remote Jobs</p>
          </div>
        </div>

        {/* ── Search & Filters ────────────────────────────────────── */}
        <div className="rounded-2xl border border-border bg-card p-5 mb-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jobs by title, company, or keyword..."
              className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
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
              value={selectedType ?? ""}
              onChange={(e) => setSelectedType(e.target.value || null)}
              className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="">All Types</option>
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <button
              onClick={() => setRemoteOnly(!remoteOnly)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                remoteOnly
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-card text-muted-foreground border-border hover:bg-muted"
              }`}
            >
              🏠 Remote Only
            </button>

            {(selectedCategory || selectedType || remoteOnly || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedType(null);
                  setRemoteOnly(false);
                  setSearchQuery("");
                }}
                className="text-xs text-green-600 hover:underline px-2"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* ── Job Listings ────────────────────────────────────────── */}
        {filteredJobs.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <Briefcase className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">No jobs match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => {
              const isExpanded = expandedJob === job.id;
              const isSaved = savedJobs.has(job.id);

              return (
                <div key={job.id} className="rounded-2xl border border-border bg-card transition-all hover:border-green-200">
                  <div className="p-5">
                    <div className="flex items-start gap-4">
                      {/* Company logo */}
                      <div className="hidden sm:flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl">
                        {job.logo}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${TYPE_COLORS[job.type]}`}>
                            {job.type}
                          </span>
                          {job.remote && (
                            <span className="rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-[10px] font-semibold">
                              🏠 Remote
                            </span>
                          )}
                        </div>

                        <h3
                          className="text-lg font-semibold cursor-pointer hover:text-green-600 transition-colors"
                          onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                        >
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5" />
                            {job.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {job.location}
                          </span>
                        </div>

                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{job.description}</p>

                        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <DollarSign className="w-3.5 h-3.5 text-green-600" />
                            <span className="font-semibold text-foreground">{job.salary}</span>
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            Posted {job.posted}
                          </span>
                          <span className="flex items-center gap-1.5">
                            Deadline: {new Date(job.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {job.tags.map((tag) => (
                            <span key={tag} className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <button
                          onClick={() => toggleSaved(job.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            isSaved
                              ? "bg-green-100 text-green-600"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                          title="Save job"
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
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            Requirements
                          </h4>
                          <ul className="space-y-1.5">
                            {job.requirements.map((req, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
                            <Leaf className="w-4 h-4 text-green-500" />
                            Benefits
                          </h4>
                          <ul className="space-y-1.5">
                            {job.benefits.map((benefit, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-5 flex gap-3">
                        <Button asChild className="rounded-xl bg-green-600 hover:bg-green-700">
                          <a href="#" target="_blank" rel="noopener noreferrer">
                            Apply Now <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                          </a>
                        </Button>
                        <Button variant="outline" className="rounded-xl">
                          Contact Employer
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Career Tips ─────────────────────────────────────────── */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-green-600" />
            Career Tips for Agricultural Professionals
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-1.5">📜 Get Certified</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Complete our courses and earn verified certificates. Employers in agriculture
                increasingly value formal training credentials.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-1.5">🔧 Build Practical Skills</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Use our farm simulator, field journal, and virtual labs to build hands-on
                experience before entering the job market.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-1.5">🌐 Network Actively</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Join our community forum, study groups, and buddy system. Many agricultural
                jobs are filled through professional networks.
              </p>
            </div>
          </div>
        </div>

        {/* ── Links ───────────────────────────────────────────────── */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/courses">📚 Upskill with Courses</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/portfolio">📋 My Portfolio</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/certificates">🏆 My Certificates</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
