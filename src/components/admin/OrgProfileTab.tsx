"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@/lib/convex-react-safe";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";

/**
 * Organization identity editor (gap #6, code side). What admins set here is
 * what employers read when they verify a certificate: issuer name,
 * description, contact details, accreditation line, and partnership
 * statements — flowing into /api/issuer, every Open Badges assertion, and
 * the public verify page.
 */
export function OrgProfileTab() {
  const org = useQuery(api.orgProfile.get, {});
  const save = useMutation(api.orgProfile.upsert);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [address, setAddress] = useState("");
  const [accreditation, setAccreditation] = useState("");
  const [partnerships, setPartnerships] = useState<string[]>([]);
  const [newPartnership, setNewPartnership] = useState("");
  const [saving, setSaving] = useState(false);

  // Hydrate the form once the profile (or its defaults) arrives.
  useEffect(() => {
    if (!org) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate form fields when profile data arrives
    setName(org.name);
    setDescription(org.description);
    setWebsiteUrl(org.websiteUrl ?? "");
    setEmail(org.email ?? "");
    setPhone(org.phone ?? "");
    setLogoUrl(org.logoUrl ?? "");
    setAddress(org.address ?? "");
    setAccreditation(org.accreditation ?? "");
    setPartnerships(org.partnerships ?? []);
  }, [org]);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await save({
        name,
        description,
        websiteUrl: websiteUrl || undefined,
        email: email || undefined,
        phone: phone || undefined,
        logoUrl: logoUrl || undefined,
        address: address || undefined,
        accreditation: accreditation || undefined,
        partnerships,
      });
      toast.success("Organization profile saved — badges and the verify page update immediately.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save the profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (!org) {
    return (
      <div className="flex items-center justify-center border border-border bg-muted/30 py-12 text-muted-foreground">
        <Loader2 className="mr-2 size-4 animate-spin" />
        loading profile…
      </div>
    );
  }

  const field =
    "h-9 rounded-none border-border bg-background font-mono text-xs";
  const label =
    "mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <div className="space-y-4">
      <p className="border border-term-green/30 bg-term-green/[0.06] px-3 py-2 text-xs text-term-green">
        [info] This identity appears on every certificate a student earns and
        on the public <span className="font-mono">/verify</span> page — keep it
        accurate and current.
      </p>

      <div className="border border-border bg-card">
        <div className="border-b border-border bg-muted px-4 py-2.5 text-xs font-semibold">
          issuer identity
        </div>
        <div className="grid gap-4 px-4 py-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label}>organization name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
              maxLength={120}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[72px] rounded-none border-border bg-background font-mono text-xs"
              maxLength={500}
            />
          </div>
          <div>
            <label className={label}>website</label>
            <Input
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://…"
              className={field}
            />
          </div>
          <div>
            <label className={label}>logo url</label>
            <Input
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://…/logo.png"
              className={field}
            />
          </div>
          <div>
            <label className={label}>contact email</label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className={field}
            />
          </div>
          <div>
            <label className={label}>contact phone</label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>public address line</label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={field}
            />
          </div>
        </div>
      </div>

      <div className="border border-border bg-card">
        <div className="border-b border-border bg-muted px-4 py-2.5 text-xs font-semibold">
          recognition
        </div>
        <div className="space-y-4 px-4 py-4">
          <div>
            <label className={label}>accreditation / registration</label>
            <Input
              value={accreditation}
              onChange={(e) => setAccreditation(e.target.value)}
              placeholder="e.g. Registered TVET provider — reg. no. NTVET/1234"
              className={field}
            />
          </div>

          <div>
            <label className={label}>partnerships & recognition</label>
            <div className="space-y-1.5">
              {partnerships.map((p, i) => (
                <div key={`${p}-${i}`} className="flex items-center gap-2">
                  <span className="flex-1 border border-border bg-muted/40 px-2.5 py-1.5 text-xs">
                    {p}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2"
                    onClick={() =>
                      setPartnerships((list) =>
                        list.filter((_, index) => index !== i),
                      )
                    }
                  >
                    <X className="size-3" />
                  </Button>
                </div>
              ))}
              <div className="flex gap-2">
                <Input
                  value={newPartnership}
                  onChange={(e) => setNewPartnership(e.target.value)}
                  placeholder="e.g. Curriculum aligned with FAO eLearning Academy"
                  className={field}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const value = newPartnership.trim();
                      if (value && partnerships.length < 10) {
                        setPartnerships((list) => [...list, value]);
                        setNewPartnership("");
                      }
                    }
                  }}
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 shrink-0"
                  disabled={
                    newPartnership.trim().length === 0 ||
                    partnerships.length >= 10
                  }
                  onClick={() => {
                    const value = newPartnership.trim();
                    if (value) {
                      setPartnerships((list) => [...list, value]);
                      setNewPartnership("");
                    }
                  }}
                >
                  <Plus className="mr-1 size-3" /> add
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving || name.trim().length === 0 || description.trim().length === 0}
          className="text-xs"
        >
          {saving ? (
            <Loader2 className="mr-2 size-3.5 animate-spin" />
          ) : (
            <Save className="mr-2 size-3.5" />
          )}
          save organization profile
        </Button>
      </div>
    </div>
  );
}
