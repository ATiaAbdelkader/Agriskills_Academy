"use client";
import { useTranslation } from "@/lib/i18n/provider";
import { useState, useMemo } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import {
  MessageSquare,
  ThumbsUp,
  MessageCircle,
  Clock,
  Filter,
  Search,
  Plus,
  ChevronRight,
  Tag,
  TrendingUp,
  Bookmark,
  Share2,
  Sprout,
  Wrench,
  Leaf,
  Bug,
  Droplets,
  Sun,
  Users,
  Award,
  HelpCircle,
  Lightbulb,
  Megaphone,
} from "lucide-react";
import { toast } from "sonner";

/* ── Forum categories ───────────────────────────────────────── */
const FORUM_CATEGORIES = [
  { id: "general", label: "General Discussion", icon: MessageSquare, color: "text-gray-600 bg-gray-100" },
  { id: "soil", label: "Soil Health", icon: Sprout, color: "text-amber-700 bg-amber-100" },
  { id: "pest", label: "Pest & Disease", icon: Bug, color: "text-red-600 bg-red-100" },
  { id: "irrigation", label: "Irrigation & Water", icon: Droplets, color: "text-blue-600 bg-blue-100" },
  { id: "equipment", label: "Equipment & Tools", icon: Wrench, color: "text-gray-600 bg-gray-100" },
  { id: "organic", label: "Organic Farming", icon: Leaf, color: "text-green-600 bg-green-100" },
  { id: "market", label: "Market & Business", icon: TrendingUp, color: "text-purple-600 bg-purple-100" },
  { id: "ai", label: "AgTech & AI", icon: Lightbulb, color: "text-cyan-600 bg-cyan-100" },
  { id: "help", label: "Help & Questions", icon: HelpCircle, color: "text-orange-600 bg-orange-100" },
  { id: "showcase", label: "Show & Tell", icon: Award, color: "text-yellow-600 bg-yellow-100" },
];

/* ── Sample posts ───────────────────────────────────────────── */
interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  upvotes: number;
  commentCount: number;
  createdAt: string;
  pinned: boolean;
  solved: boolean;
  comments: ForumComment[];
}

interface ForumComment {
  id: string;
  content: string;
  author: string;
  authorAvatar: string;
  upvotes: number;
  createdAt: string;
  isSolution: boolean;
}

const SAMPLE_POSTS: ForumPost[] = [
  {
    id: "1",
    title: "Best practices for composting in tropical climates?",
    content: "I've been composting for 6 months but the heat is making the pile dry out too fast. Anyone in tropical zones have tips for keeping moisture levels right? Currently using a 3-bin system with mostly kitchen scraps and dried leaves.",
    author: "Maria Santos",
    authorAvatar: "👩‍🌾",
    category: "soil",
    tags: ["composting", "tropical", "soil-health"],
    upvotes: 47,
    commentCount: 12,
    createdAt: "2h ago",
    pinned: false,
    solved: false,
    comments: [
      { id: "c1", content: "Try adding a layer of banana leaves on top — it acts as mulch and retains moisture. I'm in Thailand and this works great.", author: "Chai Wongsuwan", authorAvatar: "🧑‍🌾", upvotes: 23, createdAt: "1h ago", isSolution: false },
      { id: "c2", content: "Cover the bin with a tarp that has small air holes. Also, water it every 2-3 days if rainfall is low. The key is maintaining 50-60% moisture — squeeze test should feel like a wrung-out sponge.", author: "James Okello", authorAvatar: "👨‍🔬", upvotes: 31, createdAt: "45min ago", isSolution: false },
    ],
  },
  {
    id: "2",
    title: "How I reduced water usage by 40% with drip irrigation",
    content: "After taking the Irrigation & Water Systems course, I built a simple drip system using PVC pipes and emitters. Here's my setup and results over 3 months.",
    author: "Ahmed Hassan",
    authorAvatar: "👨‍🌾",
    category: "irrigation",
    tags: ["drip-irrigation", "water-saving", "DIY"],
    upvotes: 89,
    commentCount: 24,
    createdAt: "1d ago",
    pinned: true,
    solved: false,
    comments: [],
  },
  {
    id: "3",
    title: "Identifying this pest on my tomato leaves — photos included",
    content: "Found these small holes and yellow patches on my tomato leaves. The damage seems to be spreading. Can anyone help identify what's causing this? I'm in a subtropical zone, daytime temps around 30°C.",
    author: "Priya Sharma",
    authorAvatar: "👩‍🌾",
    category: "pest",
    tags: ["tomatoes", "pest-identification", "help-needed"],
    upvotes: 32,
    commentCount: 8,
    createdAt: "3h ago",
    pinned: false,
    solved: true,
    comments: [],
  },
  {
    id: "4",
    title: "My organic farm's first year — lessons learned",
    content: "After completing the Regenerative Agriculture course, I started a 2-acre organic farm. Here's an honest breakdown of what worked, what failed, and what I'd do differently.",
    author: "Grace Njeri",
    authorAvatar: "👩‍🌾",
    category: "organic",
    tags: ["organic", "beginner", "farm-journey"],
    upvotes: 156,
    commentCount: 31,
    createdAt: "3d ago",
    pinned: false,
    solved: false,
    comments: [],
  },
  {
    id: "5",
    title: "Using AI to detect early blight — my experiment",
    content: "I trained a simple image classifier using photos from my field. The model can detect early blight with 87% accuracy from just leaf photos. Sharing my approach and the dataset.",
    author: "David Chen",
    authorAvatar: "🧑‍💻",
    category: "ai",
    tags: ["AI", "crop-disease", "machine-learning", "computer-vision"],
    upvotes: 203,
    commentCount: 42,
    createdAt: "5d ago",
    pinned: false,
    solved: false,
    comments: [],
  },
  {
    id: "6",
    title: "Market prices are dropping — how are you adapting?",
    content: "Maize prices in my region dropped 25% this season. Looking for strategies from other farmers. Are you diversifying crops? Adding value? Going direct to consumer?",
    author: "Samuel Ochieng",
    authorAvatar: "🧑‍🌾",
    category: "market",
    tags: ["market-prices", "diversification", "strategy"],
    upvotes: 67,
    commentCount: 19,
    createdAt: "2d ago",
    pinned: false,
    solved: false,
    comments: [],
  },
  {
    id: "7",
    title: "What oil press do you recommend for small-scale peanut processing?",
    content: "Looking to buy my first oil press for peanut oil production. Budget is around $500. Manual or electric? What brands have you used and liked?",
    author: "Fatima Al-Hassan",
    authorAvatar: "👩‍🌾",
    category: "equipment",
    tags: ["equipment", "peanut", "processing", "recommendation"],
    upvotes: 38,
    commentCount: 11,
    createdAt: "4d ago",
    pinned: false,
    solved: false,
    comments: [],
  },
  {
    id: "8",
    title: "🎯 Showcase: My greenhouse automation setup",
    content: "Built an automated greenhouse using Arduino, soil moisture sensors, and a relay-controlled irrigation system. Total cost was under $150. Happy to share the schematics and code!",
    author: "Lucas Ferreira",
    authorAvatar: "🧑‍🔧",
    category: "showcase",
    tags: ["greenhouse", "automation", "Arduino", "DIY"],
    upvotes: 312,
    commentCount: 56,
    createdAt: "1w ago",
    pinned: false,
    solved: false,
    comments: [],
  },
];

/* ── Component ──────────────────────────────────────────────── */
export default function CommunityForum() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "solved">("recent");
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState("general");
  const [newTags, setNewTags] = useState("");
  const [commentText, setCommentText] = useState("");
  const [votedPosts, setVotedPosts] = useState<Set<string>>(new Set());

  const filteredPosts = useMemo(() => {
    let posts = [...SAMPLE_POSTS];

    if (selectedCategory) {
      posts = posts.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === "popular") posts.sort((a, b) => b.upvotes - a.upvotes);
    else if (sortBy === "solved") posts = posts.filter((p) => p.solved);
    else posts.sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));

    return posts;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleVote = (postId: string) => {
    setVotedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  };

  const handleNewPost = () => {
    if (!newTitle.trim() || !newContent.trim()) {
      toast.error("Please fill in title and content");
      return;
    }
    toast.success("Post created! 🌱");
    setNewTitle("");
    setNewContent("");
    setNewTags("");
    setShowNewPost(false);
  };

  return (
    <main className="min-h-screen bg-background">
      <AppHeader path="/community" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex size-10 items-center justify-center rounded-xl bg-green-500/10">
                <MessageSquare className="size-5 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">{t("page.community.title")}</h1>
            </div>
            <p className="text-muted-foreground max-w-xl">
              Ask questions, share knowledge, and connect with fellow farmers and agricultural learners.
            </p>
          </div>
          <Button
            onClick={() => setShowNewPost(!showNewPost)}
            className="rounded-xl bg-green-600 hover:bg-green-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </div>

        {/* ── New Post Form ───────────────────────────────────────── */}
        {showNewPost && (
          <div className="mb-8 rounded-2xl border border-green-200 bg-green-50/50 p-6">
            <h3 className="font-semibold mb-4">Create a New Post</h3>
            <div className="space-y-3">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="What's your question or topic?"
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
              />
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Describe your question, share your experience, or start a discussion..."
                rows={4}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
              />
              <div className="flex flex-wrap gap-3">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="rounded-xl border border-border bg-card px-3 py-2 text-sm"
                >
                  {FORUM_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
                <input
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="Tags (comma-separated)"
                  className="flex-1 min-w-[200px] rounded-xl border border-border bg-card px-3 py-2 text-sm"
                />
                <Button onClick={handleNewPost} className="rounded-xl bg-green-600 hover:bg-green-700">
                  Post
                </Button>
                <Button variant="outline" onClick={() => setShowNewPost(false)} className="rounded-xl">
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          {/* ── Sidebar: Categories ─────────────────────────────────── */}
          <div className="lg:w-64 shrink-0">
            <div className="rounded-2xl border border-border bg-card p-4 sticky top-4">
              <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Categories</h3>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-left transition-colors ${
                    !selectedCategory ? "bg-green-600 text-white" : "hover:bg-muted text-foreground"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  All Posts
                </button>
                {FORUM_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-left transition-colors ${
                      selectedCategory === cat.id ? "bg-green-600 text-white" : "hover:bg-muted text-foreground"
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-6 pt-4 border-t border-border">
                <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Forum Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Posts</span>
                    <span className="font-semibold">{SAMPLE_POSTS.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Comments</span>
                    <span className="font-semibold">{SAMPLE_POSTS.reduce((s, p) => s + p.commentCount, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Solved</span>
                    <span className="font-semibold text-green-600">{SAMPLE_POSTS.filter((p) => p.solved).length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Main Content ───────────────────────────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Search & Sort */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search posts, tags, or topics..."
                  className="w-full rounded-xl border border-border bg-card pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
                />
              </div>
              <div className="flex rounded-xl border border-border overflow-hidden">
                {(["recent", "popular", "solved"] as const).map((sort) => (
                  <button
                    key={sort}
                    onClick={() => setSortBy(sort)}
                    className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      sortBy === sort
                        ? "bg-green-600 text-white"
                        : "bg-card text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {sort === "popular" ? "🔥 Popular" : sort === "solved" ? "✅ Solved" : "🕐 Recent"}
                  </button>
                ))}
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {filteredPosts.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-12 text-center">
                  <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground">No posts found. Try a different filter or create the first post!</p>
                </div>
              ) : (
                filteredPosts.map((post) => {
                  const cat = FORUM_CATEGORIES.find((c) => c.id === post.category);
                  const isExpanded = expandedPost === post.id;
                  const hasVoted = votedPosts.has(post.id);

                  return (
                    <div
                      key={post.id}
                      className={`rounded-2xl border bg-card transition-all ${
                        post.pinned ? "border-green-300 ring-1 ring-green-100" : "border-border"
                      }`}
                    >
                      {/* Post Header */}
                      <div className="p-5">
                        <div className="flex items-start gap-3">
                          {/* Vote column */}
                          <div className="flex flex-col items-center gap-1 pt-1">
                            <button
                              onClick={() => handleVote(post.id)}
                              className={`p-1.5 rounded-lg transition-colors ${
                                hasVoted
                                  ? "bg-green-100 text-green-600"
                                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
                              }`}
                            >
                              <ThumbsUp className="w-4 h-4" />
                            </button>
                            <span className="text-sm font-semibold">{post.upvotes + (hasVoted ? 1 : 0)}</span>
                          </div>

                          {/* Post content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                              {post.pinned && (
                                <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                                  📌 Pinned
                                </span>
                              )}
                              {post.solved && (
                                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                                  ✅ Solved
                                </span>
                              )}
                              {cat && (
                                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${cat.color}`}>
                                  {cat.label}
                                </span>
                              )}
                            </div>

                            <h3
                              className="font-semibold text-lg leading-snug cursor-pointer hover:text-green-600 transition-colors"
                              onClick={() => setExpandedPost(isExpanded ? null : post.id)}
                            >
                              {post.title}
                            </h3>

                            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                              {post.content}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mt-3">
                              {post.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1.5">
                                <span className="text-lg">{post.authorAvatar}</span>
                                <span className="font-medium text-foreground">{post.author}</span>
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {post.createdAt}
                              </span>
                              <button
                                onClick={() => setExpandedPost(isExpanded ? null : post.id)}
                                className="flex items-center gap-1 hover:text-foreground transition-colors"
                              >
                                <MessageCircle className="w-3 h-3" />
                                {post.commentCount} comments
                              </button>
                              <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                                <Bookmark className="w-3 h-3" />
                                Save
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expanded: Comments */}
                      {isExpanded && (
                        <div className="border-t border-border bg-muted/20 p-5">
                          {post.comments.length > 0 ? (
                            <div className="space-y-4">
                              {post.comments.map((comment) => (
                                <div key={comment.id} className="flex gap-3">
                                  <span className="text-lg mt-0.5">{comment.authorAvatar}</span>
                                  <div className="flex-1 rounded-xl bg-card border border-border p-3">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-sm font-semibold">{comment.author}</span>
                                      {comment.isSolution && (
                                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                                          ✓ Solution
                                        </span>
                                      )}
                                      <span className="text-[10px] text-muted-foreground">{comment.createdAt}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{comment.content}</p>
                                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                      <button className="flex items-center gap-1 hover:text-foreground">
                                        <ThumbsUp className="w-3 h-3" />
                                        {comment.upvotes}
                                      </button>
                                      <button className="hover:text-foreground">Reply</button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground text-center py-4">
                              No comments yet. Be the first to respond!
                            </p>
                          )}

                          {/* Comment input */}
                          <div className="mt-4 flex gap-3">
                            <div className="flex-1">
                              <textarea
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="Write your response..."
                                rows={2}
                                className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
                              />
                            </div>
                            <Button
                              className="rounded-xl bg-green-600 hover:bg-green-700 self-end"
                              onClick={() => {
                                toast.success("Comment posted!");
                                setCommentText("");
                              }}
                            >
                              Reply
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
