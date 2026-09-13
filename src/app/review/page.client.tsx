"use client";
import { RequireAuth } from "@/components/RequireAuth";
import ReviewPage from "@/pages/Review";

export default function Page() {
  return (
    <RequireAuth>
      <ReviewPage />
    </RequireAuth>
  );
}
