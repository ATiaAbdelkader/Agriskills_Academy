"use client";
import { useTranslation } from "@/lib/i18n/provider";
import Link from "next/link";
import { useQuery, useMutation, useAction } from "@/lib/convex-react-safe";
import { api } from "../convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useRef, useState } from "react";
import { Camera, Search, AlertTriangle, CheckCircle, BookOpen, Stethoscope, ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

type DiagnosisResult = {
  diagnosis: string;
  confidence: number;
  severity: string;
  treatment: string;
  relatedCourseSlug: string;
  source?: "knowledge_base" | "vision_model";
};

/** Serving URL for one stored diagnosis photo (history thumbnails). */
function DiagnosisPhoto({ storageId }: { storageId: string }) {
  const url = useQuery(api.cropDoctor.photoUrl, { storageId } as never);
  if (!url) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt="Diagnosis photo" className="w-12 h-12 object-cover border border-border shrink-0" />;
}

export default function CropDoctor() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const userId = user?._id;
  const [symptoms, setSymptoms] = useState("");
  const [cropType, setCropType] = useState("tomato");
  const [diagnosing, setDiagnosing] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quickCheck = useQuery(api.cropDoctor.quickCheck, symptoms.length > 10 ? { symptoms } : "skip");
  const diagnose = useMutation(api.cropDoctor.diagnose);
  const analyzePhoto = useAction(api.cropDoctorVision.analyzePhoto);
  const generateUploadUrl = useMutation(api.cropDoctor.generatePhotoUploadUrl);
  const history = useQuery(api.cropDoctor.myDiagnoses, {});

  const [result, setResult] = useState<null | DiagnosisResult>(null);

  // Revoke the object URL when the photo changes or the page unmounts.
  useEffect(() => {
    if (!photoPreview) return;
    return () => URL.revokeObjectURL(photoPreview);
  }, [photoPreview]);

  const pickPhoto = (file: File | null | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      toast.error("Photo is too large — keep it under 5 MB.");
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDiagnose = async () => {
    if (!userId || (!symptoms && !photo)) {
      return toast.error("Describe the symptoms or add a photo first");
    }
    setDiagnosing(true);
    try {
      if (photo) {
        // Real photo path: upload to Convex storage, then run the vision model.
        const uploadUrl = await generateUploadUrl({});
        const uploadRes = await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": photo.type || "image/jpeg" },
          body: photo,
        });
        if (!uploadRes.ok) throw new Error(`Photo upload failed (${uploadRes.status})`);
        const { storageId } = (await uploadRes.json()) as { storageId: string };

        const res = await analyzePhoto({ photoStorageId: storageId, cropType, symptoms });
        if (!res || !res.ok) {
          toast.error((res as { error?: string })?.error ?? "Photo analysis failed. Try again.");
        } else if (res.diagnosis) {
          setResult({
            diagnosis: res.diagnosis.diagnosis,
            confidence: res.diagnosis.confidence,
            severity: res.diagnosis.severity,
            treatment: res.diagnosis.treatment,
            relatedCourseSlug: res.diagnosis.relatedCourseSlug,
            source: "vision_model",
          });
          toast.success("AI photo analysis complete!");
          clearPhoto();
        }
      } else {
        // Guided keyword path against the curated disease library.
        const res = await diagnose({ cropType, symptoms });
        if (res) {
          setResult({
            diagnosis: res.diagnosis,
            confidence: res.confidence,
            severity: res.severity,
            treatment: res.treatment,
            relatedCourseSlug: res.relatedCourseSlug,
            source: "knowledge_base",
          });
          toast.success("Diagnosis complete!");
        }
      }
    } catch {
      toast.error("Diagnosis failed. Try again.");
    }
    setDiagnosing(false);
  };

  const severityColors = { low: "text-amber-600 bg-amber-50 border-amber-200", medium: "text-orange-600 bg-orange-50 border-orange-200", high: "text-red-600 bg-red-50 border-red-200", info: "text-blue-600 bg-blue-50 border-blue-200" };
  const severityIcons = { low: AlertTriangle, medium: AlertTriangle, high: AlertTriangle, info: Search };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <p className="text-xs text-term-green font-mono">[ai] crop doctor</p>
          <h1 className="text-2xl font-bold mt-1">{t("page.cropdoctor.title")}</h1>
          <p className="text-muted-foreground font-mono text-sm">Guided symptom matching against a curated disease library — add a photo and a vision model assesses it too</p>
        </div>

        {/* Diagnosis Form */}
        <div className="border border-border bg-card p-4 mb-6">
          <h2 className="text-sm font-semibold flex items-center gap-2 mb-4"><Stethoscope className="w-4 h-4" />New Diagnosis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Crop Type</label>
              <select value={cropType} onChange={(e) => setCropType(e.target.value)} className="w-full border border-border bg-background px-3 py-2 text-sm font-mono">
                {["tomato", "maize", "beans", "potato", "cabbage", "rice", "cassava", "lettuce", "other"].map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Photo (optional, AI analyzed)</label>
              <input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} />
              {photoPreview ? (
                <div className="flex items-center gap-3 border border-border bg-background p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photoPreview} alt="Selected crop photo preview" className="w-12 h-12 object-cover border border-border" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-mono truncate">{photo?.name ?? "photo"}</p>
                    <p className="text-[10px] font-mono text-muted-foreground">{photo ? `${(photo.size / 1024).toFixed(0)} KB` : ""}</p>
                  </div>
                  <button type="button" onClick={clearPhoto} className="text-[10px] font-mono uppercase text-muted-foreground hover:text-foreground px-2 py-1 border border-border cursor-pointer">Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full border border-dashed border-border bg-background px-3 py-2 text-sm font-mono text-muted-foreground hover:text-foreground hover:border-term-green/50 flex items-center gap-2 cursor-pointer">
                  <ImageIcon className="w-4 h-4" />Add photo (leaf, stem or fruit)
                </button>
              )}
            </div>
          </div>
          <div className="mb-3">
            <label className="block text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Describe Symptoms</label>
            <textarea value={symptoms} onChange={(e) => setSymptoms(e.target.value)} rows={3} placeholder="e.g. Dark spots on lower leaves, yellowing around spots, leaf curling..." className="w-full border border-border bg-background px-3 py-2 text-sm font-mono resize-none" />
          </div>
          <button onClick={handleDiagnose} disabled={(!symptoms && !photo) || diagnosing} className="w-full py-2 bg-term-green text-white text-sm font-mono font-semibold hover:bg-term-green/90 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer">
            {diagnosing && <Loader2 className="w-4 h-4 animate-spin" />}
            {diagnosing ? (photo ? "Analyzing photo..." : "Diagnosing...") : photo ? "Analyze Photo with AI" : "Diagnose Now"}
          </button>
          <p className="text-[10px] text-muted-foreground font-mono mt-2">With a photo: a vision model assesses the image and the result is saved to your history. Without one: guided matching against the disease library.</p>
        </div>

        {/* Real-time quick check */}
        {quickCheck && symptoms.length > 10 && (
          <div className="border border-border bg-card p-4 mb-6">
            <h2 className="text-sm font-semibold flex items-center gap-2 mb-3"><Search className="w-4 h-4" />Quick Check Results</h2>
            <div className="space-y-2">
              {quickCheck.map((match, i) => {
                const SevIcon = severityIcons[match.severity as keyof typeof severityIcons] || AlertTriangle;
                return (
                  <div key={i} className={`border p-3 ${severityColors[match.severity as keyof typeof severityColors] || "border-border bg-card"}`}>
                    <div className="flex items-center gap-2">
                      <SevIcon className="w-4 h-4" />
                      <span className="text-sm font-bold font-mono">{match.name}</span>
                      <span className="text-[10px] font-mono uppercase">({match.severity})</span>
                    </div>
                    <p className="text-xs font-mono mt-1">{match.treatment}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="border border-border bg-card p-4 mb-6">
            <h2 className="text-sm font-semibold flex items-center gap-2 mb-3"><CheckCircle className="w-4 h-4 text-term-green" />Diagnosis Result</h2>
            <div className={`border p-4 ${severityColors[result.severity as keyof typeof severityColors] || "border-border"}`}>
              <div className="flex items-center gap-2 mb-2">
                <Stethoscope className="w-5 h-5" />
                <span className="text-lg font-bold font-mono">{result.diagnosis}</span>
              </div>
              <div className="flex flex-wrap gap-3 mb-3">
                <span className="text-xs font-mono">Confidence: {result.confidence}%</span>
                <span className="text-xs font-mono uppercase">Severity: {result.severity}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 border ${result.source === "vision_model" ? "text-term-green border-term-green/40 bg-term-green/5" : "text-muted-foreground border-border"}`}>
                  {result.source === "vision_model" ? "AI vision analysis" : "knowledge base match"}
                </span>
              </div>
              <div className="bg-white/50 p-3 rounded">
                <h3 className="text-xs font-bold font-mono mb-1">Treatment</h3>
                <p className="text-sm font-mono whitespace-pre-line">{result.treatment}</p>
              </div>
              {result.relatedCourseSlug && (
                <Link href={`/courses/${result.relatedCourseSlug}`} className="inline-flex items-center gap-1 mt-3 text-xs font-mono text-term-green hover:underline">
                  <BookOpen className="w-3 h-3" />Learn more in the related course
                </Link>
              )}
            </div>
          </div>
        )}

        {/* History */}
        <div className="border border-border bg-card p-4">
          <h2 className="text-sm font-semibold flex items-center gap-2 mb-3"><Camera className="w-4 h-4" />Recent Diagnoses</h2>
          {(!history || history.length === 0) ? (
            <p className="text-xs text-muted-foreground font-mono">No diagnoses yet. Describe your first plant problem or add a photo above.</p>
          ) : (
            <div className="space-y-2">
              {history.map((d) => (
                <div key={d._id} className="border border-border p-3 flex items-center gap-3">
                  {d.photoStorageId ? <DiagnosisPhoto storageId={d.photoStorageId} /> : null}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold font-mono truncate">{d.diagnosis}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      {d.cropType} · {d.confidence}% confidence · {new Date(d.createdAt).toLocaleDateString()}
                      {d.source === "vision_model" ? " · AI vision" : ""}
                    </p>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 border ${severityColors[d.severity as keyof typeof severityColors] || "border-border"}`}>{d.severity}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
