"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { useAuth } from "@/hooks/use-auth";
import { useTranslation } from "@/lib/i18n/provider";
import {
  ArrowRight,
  Leaf,
  Loader2,
  Lock,
  Mail,
  UserRound,
  UserX,
} from "lucide-react";
import { Suspense, useEffect, useState } from "react";

interface AuthProps {
  redirectAfterAuth?: string;
}

function resolveRedirectAfterAuth(
  returnTo: string | null,
  fallback = "/dashboard",
) {
  if (returnTo?.startsWith("/") && !returnTo.startsWith("//")) {
    return returnTo;
  }
  return fallback;
}

function friendlyAuthError(raw: unknown, mode: "signIn" | "signUp"): string {
  const message = raw instanceof Error ? raw.message : String(raw ?? "");
  if (/invalid credentials/i.test(message)) {
    return "Incorrect email or password.";
  }
  if (/already exists/i.test(message)) {
    return "An account with this email already exists. Sign in instead.";
  }
  if (/password/i.test(message) && mode === "signUp") {
    return "Password must be at least 8 characters.";
  }
  if (/missing `email`|invalid email/i.test(message)) {
    return "Please enter a valid email address.";
  }
  return message || "Something went wrong. Please try again.";
}

function Auth({ redirectAfterAuth }: AuthProps = {}) {
  const { t } = useTranslation();
  const { isLoading: authLoading, isAuthenticated, signIn } = useAuth();
  const navigate = useRouter();
  const searchParams = useSearchParams() ?? new URLSearchParams();
  const redirect = resolveRedirectAfterAuth(
    searchParams.get("returnTo"),
    redirectAfterAuth,
  );
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate.push(redirect);
    }
  }, [authLoading, isAuthenticated, navigate, redirect]);

  const handlePasswordSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData(event.currentTarget);
      const email = String(formData.get("email") ?? "").trim().toLowerCase();
      const password = String(formData.get("password") ?? "");
      const name = String(formData.get("name") ?? "").trim();

      await signIn("password", {
        email,
        password,
        // Captured on sign-up and stored as the display name via the
        // provider's `profile` function; ignored by the sign-in flow.
        ...(name ? { name } : {}),
        flow: mode === "signUp" ? "signUp" : "signIn",
      });
      navigate.push(redirect);
    } catch (err) {
      setError(friendlyAuthError(err, mode));
      setIsLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signIn("anonymous");
      navigate.push(redirect);
    } catch (err) {
      console.error("Guest login error:", err);
      setError(
        `Failed to sign in as guest: ${err instanceof Error ? err.message : "Unknown error"}`,
      );
      setIsLoading(false);
    }
  };

  const isSignUp = mode === "signUp";

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-40 -right-40 size-96 rounded-full bg-agri-green/6 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-80 rounded-full bg-agri-amber/6 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[32rem] rounded-full bg-agri-leaf/4 blur-3xl" />

      {/* ── Top bar ─────────────────────────────────────────────── */}
      <header className="relative z-10 border-b border-border/30">
        <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-agri-green">
              <Leaf className="size-4 text-white" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              AgriSkills
              <span className="ml-1 font-normal text-muted-foreground">
                Academy
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to home
          </Link>
        </div>
      </header>

      {/* ── Auth card ────────────────────────────────────────────── */}
      <div className="relative z-10 flex min-h-[calc(100vh-4rem)] items-center justify-center px-5 py-16">
        <div className="w-full max-w-[420px]">
          <Card className="overflow-hidden rounded-3xl border border-border/40 bg-card/80 backdrop-blur-xl shadow-2xl shadow-black/[0.06]">
            {/* gradient accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-agri-green via-agri-leaf to-agri-amber" />

            <CardHeader className="text-center">
              <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl bg-agri-green/10 shadow-sm">
                {isSignUp ? (
                  <UserRound className="size-6 text-agri-green" />
                ) : (
                  <Lock className="size-6 text-agri-green" />
                )}
              </div>
              <CardTitle className="text-xl font-bold tracking-tight">
                {isSignUp ? "Create your account" : t("auth.card.title")}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                {isSignUp
                  ? "Join the academy with your email and a password. No verification email needed."
                  : "Sign in with your email and password to continue learning."}
              </CardDescription>
            </CardHeader>
            <form onSubmit={handlePasswordSubmit}>
              <CardContent className="space-y-4">
                {isSignUp && (
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Full name
                    </label>
                    <div className="relative">
                      <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="name"
                        name="name"
                        placeholder="Amina Farmer"
                        type="text"
                        autoComplete="name"
                        className="h-11 rounded-xl border-border/40 pl-10 text-sm bg-background/50"
                        disabled={isLoading}
                        maxLength={60}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    {t("auth.email.label")}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      name="email"
                      placeholder="name@example.com"
                      type="email"
                      autoComplete="email"
                      className="h-11 rounded-xl border-border/40 pl-10 text-sm bg-background/50"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    {t("auth.password")}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      name="password"
                      placeholder={
                        isSignUp ? "At least 8 characters" : "Your password"
                      }
                      type="password"
                      autoComplete={
                        isSignUp ? "new-password" : "current-password"
                      }
                      className="h-11 rounded-xl border-border/40 pl-10 text-sm bg-background/50"
                      disabled={isLoading}
                      required
                      minLength={isSignUp ? 8 : undefined}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full rounded-xl text-sm font-medium shadow-md hover:shadow-lg transition-shadow"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowRight className="mr-2 h-4 w-4" />
                  )}
                  {isSignUp ? "Create account" : "Sign in"}
                </Button>

                {error && (
                  <p className="text-center text-sm text-agri-amber">
                    {error}
                  </p>
                )}

                <p className="text-center text-sm text-muted-foreground">
                  {isSignUp ? (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        className="font-medium text-agri-green hover:underline"
                        onClick={() => {
                          setMode("signIn");
                          setError(null);
                        }}
                        disabled={isLoading}
                      >
                        Sign in
                      </button>
                    </>
                  ) : (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        className="font-medium text-agri-green hover:underline"
                        onClick={() => {
                          setMode("signUp");
                          setError(null);
                        }}
                        disabled={isLoading}
                      >
                        Sign up
                      </button>
                    </>
                  )}
                </p>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border/40" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-card px-3 text-muted-foreground">
                      or
                    </span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full rounded-xl text-sm font-medium"
                  onClick={handleGuestLogin}
                  disabled={isLoading}
                >
                  <UserX className="mr-2 h-4 w-4 text-muted-foreground" />
                  Continue as guest
                </Button>
              </CardContent>
            </form>

            <CardFooter className="justify-center border-t border-border/40 py-4 text-xs text-muted-foreground">
              Secured by{" "}
              <a
                href="https://freebuff.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-medium text-agri-green transition-colors hover:underline"
              >
                freebuff.com
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage(props: AuthProps) {
  return (
    <Suspense>
      <Auth {...props} />
    </Suspense>
  );
}
