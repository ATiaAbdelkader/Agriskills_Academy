"use client";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Camera,
  FileText,
  Video,
  Upload,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

type EvidenceType = "photo" | "video" | "document" | "text";

interface EvidenceUploadProps {
  courseTitle: string;
  competencyTitle: string;
  onSubmit: (evidence: {
    type: EvidenceType;
    content: string;
    fileName?: string;
  }) => void;
}

/**
 * Evidence Upload
 * 
 * Part of the Competence-Based Learning system.
 * Students upload evidence demonstrating they can DO something.
 * 
 * Evidence types:
 * - Photo: screenshot of completed work, field photo
 * - Video: demonstration of skill
 * - Document: written analysis, business plan
 * - Text: written reflection on what they learned
 */
export function EvidenceUpload({
  courseTitle: _courseTitle,
  competencyTitle,
  onSubmit,
}: EvidenceUploadProps) {
  const [evidenceType, setEvidenceType] = useState<EvidenceType>("text");
  const [textContent, setTextContent] = useState("");
  const [fileName, setFileName] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async () => {
    if (evidenceType === "text" && !textContent.trim()) {
      toast.error("Please write your reflection before submitting.");
      return;
    }
    if (evidenceType !== "text" && !fileName) {
      toast.error("Please select a file to upload.");
      return;
    }

    setIsUploading(true);
    // Simulate upload delay
    await new Promise((r) => setTimeout(r, 1000));

    onSubmit({
      type: evidenceType,
      content: textContent || `Uploaded: ${fileName}`,
      fileName,
    });

    setIsUploading(false);
    setSubmitted(true);
    toast.success("Evidence submitted for review!");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-agri-green/30 bg-agri-green/5 p-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 size-10 text-agri-green" />
        <h3 className="text-base font-semibold">Evidence Submitted</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Your evidence for &ldquo;{competencyTitle}&rdquo; has been submitted.
          It will be reviewed and used to assess your competency level.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4 rounded-xl"
          onClick={() => {
            setSubmitted(false);
            setTextContent("");
            setFileName("");
          }}
        >
          Submit More Evidence
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5">
      <h4 className="text-sm font-semibold">Submit Evidence</h4>
      <p className="mt-0.5 text-xs text-muted-foreground">
        Demonstrate your competency in &ldquo;{competencyTitle}&rdquo;
      </p>

      {/* Evidence type selector */}
      <div className="mt-4 flex gap-2">
        {[
          { type: "text" as EvidenceType, icon: FileText, label: "Reflection" },
          { type: "photo" as EvidenceType, icon: Camera, label: "Photo" },
          { type: "video" as EvidenceType, icon: Video, label: "Video" },
          { type: "document" as EvidenceType, icon: FileText, label: "Document" },
        ].map(({ type, icon: Icon, label }) => (
          <button
            key={type}
            onClick={() => setEvidenceType(type)}
            className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-2 text-xs transition-all ${
              evidenceType === type
                ? "border-agri-green/40 bg-agri-green/5 text-agri-green"
                : "border-border/40 text-muted-foreground hover:border-border/60"
            }`}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="mt-4">
        {evidenceType === "text" && (
          <textarea
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            placeholder={`Describe how you demonstrated "${competencyTitle}". Include:\n- What you did\n- What tools/techniques you used\n- What results you achieved\n- What you would do differently`}
            className="w-full rounded-xl border border-border/40 bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground/50 focus:border-agri-green/40 focus:outline-none focus:ring-1 focus:ring-agri-green/20"
            rows={5}
          />
        )}

        {evidenceType !== "text" && (
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept={
                evidenceType === "photo"
                  ? "image/*"
                  : evidenceType === "video"
                    ? "video/*"
                    : ".pdf,.doc,.docx"
              }
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFileName(file.name);
              }}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border/40 p-8 text-center transition-all hover:border-agri-green/40 hover:bg-agri-green/5"
            >
              <Upload className="size-8 text-muted-foreground/40" />
              <div>
                <p className="text-sm font-medium">
                  {fileName ? fileName : `Upload ${evidenceType}`}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {evidenceType === "photo" && "JPG, PNG — photos of your work in the field"}
                  {evidenceType === "video" && "MP4, WebM — demonstrate your skill"}
                  {evidenceType === "document" && "PDF, DOC — plans, reports, analyses"}
                </p>
              </div>
            </button>
            {fileName && (
              <div className="mt-2 flex items-center gap-2 text-sm">
                <CheckCircle2 className="size-4 text-agri-green" />
                <span>{fileName}</span>
                <button
                  onClick={() => setFileName("")}
                  className="ml-auto p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Submit */}
      <div className="mt-4 flex justify-end">
        <Button
          onClick={handleSubmit}
          disabled={isUploading}
          size="sm"
          className="gap-1.5 rounded-xl"
        >
          {isUploading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Upload className="size-3.5" />
          )}
          Submit Evidence
        </Button>
      </div>
    </div>
  );
}
