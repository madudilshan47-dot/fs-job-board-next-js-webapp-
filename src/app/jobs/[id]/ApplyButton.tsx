"use client";

import { useTransition, useState } from "react";
import { applyForJobAction } from "@/app/actions/candidate";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function ApplyButton({ 
  jobId, 
  hasApplied, 
  isCandidate, 
  isLoggedIn 
}: { 
  jobId: string, 
  hasApplied: boolean, 
  isCandidate: boolean, 
  isLoggedIn: boolean 
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  if (!isLoggedIn) {
    return (
      <button 
        onClick={() => router.push("/login")}
        className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium shadow-sm transition-all"
      >
        Sign in to Apply
      </button>
    );
  }

  if (!isCandidate) {
    return null; // Only candidates can apply
  }

  if (hasApplied) {
    return (
      <div className="flex items-center justify-center gap-2 bg-green-50 text-green-700 px-8 py-4 rounded-xl font-medium border border-green-200">
        <CheckCircle2 className="w-5 h-5" />
        Applied
      </div>
    );
  }

  const handleApply = () => {
    startTransition(async () => {
      setError(null);
      const result = await applyForJobAction(jobId);
      if (result.error) {
        setError(result.error);
      }
    });
  };

  return (
    <div className="flex flex-col items-end gap-2">
      <button 
        onClick={handleApply}
        disabled={isPending}
        className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium shadow-sm transition-all disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isPending ? "Submitting..." : "Apply Now"}
        {!isPending && <ArrowRight className="w-5 h-5" />}
      </button>
      {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
    </div>
  );
}
