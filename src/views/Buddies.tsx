import type { Id } from "@/convex/_generated/dataModel";
import { useTranslation } from "@/lib/i18n/provider";
import { useQuery, useMutation } from "@/lib/convex-react-safe";
import { api } from "../convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";
import { Users, UserPlus, MessageCircle, Send, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

export default function Buddies() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const userId = user?._id;
  const buddies = useQuery(api.buddies.myBuddies);
  const requestBuddy = useMutation(api.buddies.requestBuddy);
  const sendMessage = useMutation(api.buddies.sendCheckIn);

  const [showForm, setShowForm] = useState(false);
  const [goals, setGoals] = useState("");
  const [level, setLevel] = useState("beginner");
  const [chatGroupId, setChatGroupId] = useState<string | null>(null);
  const [chatMsg, setChatMsg] = useState("");

  const messages = useQuery(
    api.buddies.getMessages,
    chatGroupId ? { groupId: chatGroupId as Id<"studyGroups"> } : "skip"
  );

  const handleRequest = async () => {
    if (!goals) { toast.error("Enter at least one goal"); return; }
    const result = await requestBuddy({
      goals: goals.split(",").map((g) => g.trim()),
      experienceLevel: level,
    });
    toast.success(result.message);
    setShowForm(false);
  };

  const handleSend = async () => {
    if (!chatGroupId || !chatMsg) return;
    await sendMessage({ groupId: chatGroupId as Id<"studyGroups">, message: chatMsg });
    setChatMsg("");
  };

  return (
    <div className="min-h-screen bg-background font-mono">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-6 h-6 text-agri-green" />
          <h1 className="text-2xl font-bold tracking-tight">{t("page.buddies.title")}</h1>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-agri-green text-white px-4 py-2 rounded text-sm font-bold hover:bg-agri-green/90 transition-colors mb-4"
        >
          <UserPlus className="w-4 h-4 inline mr-1" /> Find a Buddy
        </button>

        {showForm && (
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <div className="mb-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Learning Goals (comma-separated)</label>
              <input
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="w-full border border-border rounded px-3 py-2 text-sm font-mono focus:outline-none focus:border-agri-green"
                placeholder="e.g. Soil health, Crop rotation, Business planning"
              />
            </div>
            <div className="mb-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Experience Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full border border-border rounded px-3 py-2 text-sm font-mono focus:outline-none focus:border-agri-green"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <button onClick={handleRequest} className="bg-agri-green text-white px-4 py-2 rounded text-sm font-bold hover:bg-agri-green/90">
              Request Match
            </button>
          </div>
        )}

        {/* Buddy Pairs */}
        <div className="space-y-3">
          {buddies && buddies.length > 0 ? (
            buddies.map((b) => (
              <div key={b._id} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-agri-green" />
                    <span className="font-bold text-sm">{b.name}</span>
                    {b.memberCount < 2 && (
                      <span className="text-xs bg-agri-amber/10 text-agri-amber px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Waiting for match
                      </span>
                    )}
                  </div>
                  {b.memberCount >= 2 && (
                    <button
                      onClick={() => setChatGroupId(chatGroupId === b._id ? null : b._id)}
                      className="text-xs text-agri-sky hover:text-agri-sky/80 flex items-center gap-1"
                    >
                      <MessageCircle className="w-4 h-4" /> Check-in
                    </button>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">{b.description}</div>
                {b.buddyName && (
                  <div className="text-xs text-muted-foreground mt-1">Buddy: <strong>{b.buddyName}</strong></div>
                )}

                {/* Chat */}
                {chatGroupId === b._id && (
                  <div className="mt-3 border-t border-border pt-3">
                    <div className="max-h-48 overflow-y-auto space-y-2 mb-2">
                      {messages && messages.length > 0 ? messages.map((m) => (
                        <div key={m._id} className={`text-xs p-2 rounded ${m.userId === userId ? "bg-agri-green/10 ml-8" : "bg-muted mr-8"}`}>
                          <div className="font-bold">{m.authorName}</div>
                          <div className="text-foreground/80">{m.text}</div>
                          <div className="text-muted-foreground/70 mt-0.5">{new Date(m.createdAt).toLocaleTimeString()}</div>
                        </div>
                      )) : (
                        <div className="text-xs text-muted-foreground/70 text-center">No messages yet</div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        value={chatMsg}
                        onChange={(e) => setChatMsg(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        className="flex-1 border border-border rounded px-3 py-1.5 text-sm font-mono focus:outline-none focus:border-agri-green"
                        placeholder="How did your week go?"
                      />
                      <button onClick={handleSend} className="bg-agri-green text-white px-3 py-1.5 rounded text-sm">
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="bg-card border border-border rounded-lg p-8 text-center text-muted-foreground text-sm">
              No buddies yet. Click "Find a Buddy" to get matched with a learning partner!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
