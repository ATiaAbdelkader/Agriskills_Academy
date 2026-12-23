import { useTranslation } from "@/lib/i18n/provider";
import { useQuery, useMutation } from "@/lib/convex-react-safe";
import { api } from "../convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";
import { ClipboardCheck, Star, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function Assessments() {
  const { t } = useTranslation();
  useAuth();
  const types = useQuery(api.assessments.listTypes);
  const mySubmissions = useQuery(api.assessments.mySubmissions);
  const submitAssessment = useMutation(api.assessments.submit);

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", description: "", mediaUrl: "" });

  const handleSubmit = async () => {
    if (!form.title || !form.description || !selectedType) {
      toast.error("Please fill in all fields");
      return;
    }
    await submitAssessment({
      type: selectedType,
      title: form.title,
      description: form.description,
      mediaUrl: form.mediaUrl || undefined,
    });
    toast.success("Assessment submitted for review!");
    setSelectedType(null);
    setForm({ title: "", description: "", mediaUrl: "" });
  };

  const statusColor = (s: string) => {
    if (s === "graded") return "bg-agri-green/10 text-agri-green";
    if (s === "under_review") return "bg-agri-amber/10 text-agri-amber";
    return "bg-agri-sky/10 text-agri-sky";
  };

  return (
    <div className="min-h-screen bg-background font-mono">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <ClipboardCheck className="w-6 h-6 text-agri-green" />
          <h1 className="text-2xl font-bold tracking-tight">{t("page.assessments.title")}</h1>
        </div>

        {selectedType ? (
          <div className="bg-card border border-border rounded-lg p-6 max-w-2xl">
            <button onClick={() => setSelectedType(null)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
              <ArrowLeft className="w-4 h-4" /> Back to types
            </button>
            <h2 className="font-bold text-lg mb-4">Submit Assessment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2 text-sm font-mono focus:outline-none focus:border-agri-green"
                  placeholder="e.g. My Soil Test Results"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Description / Analysis</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2 text-sm font-mono h-32 focus:outline-none focus:border-agri-green"
                  placeholder="Describe your findings, methodology, and conclusions..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Media URL (optional)</label>
                <input
                  value={form.mediaUrl}
                  onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2 text-sm font-mono focus:outline-none focus:border-agri-green"
                  placeholder="https://..."
                />
              </div>
              <button
                onClick={handleSubmit}
                className="bg-agri-green text-white px-4 py-2 rounded text-sm font-bold hover:bg-agri-green/90 transition-colors"
              >
                Submit for Review
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Assessment Types Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
              {types?.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className="bg-card border border-border rounded-lg p-4 text-left hover:border-agri-green/50 hover:shadow-sm transition-all"
                >
                  <div className="text-2xl mb-2">{t.icon}</div>
                  <div className="font-bold text-sm">{t.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{t.description}</div>
                </button>
              ))}
            </div>

            {/* My Submissions */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-border bg-muted">
                <h2 className="font-bold text-sm uppercase tracking-wider">My Submissions</h2>
              </div>
              <div className="divide-y divide-border">
                {mySubmissions && mySubmissions.length > 0 ? (
                  mySubmissions.map((s) => (
                    <div key={s._id} className="px-4 py-3 flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{s.title}</div>
                        <div className="text-xs text-muted-foreground">{new Date(s.createdAt).toLocaleDateString()}</div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(s.status)}`}>
                        {s.status}
                      </span>
                      {s.grade != null && (
                        <div className="flex items-center gap-1 text-sm font-bold text-agri-amber">
                          <Star className="w-4 h-4" /> {s.grade}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-8 text-center text-muted-foreground text-sm">
                    No submissions yet. Choose an assessment type above!
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
