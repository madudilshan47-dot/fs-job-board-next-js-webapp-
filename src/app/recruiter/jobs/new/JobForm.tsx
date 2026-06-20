"use client";

import { useActionState } from "react";
import { createJobAction } from "@/app/actions/recruiter";
import { useRouter } from "next/navigation";
import { PlusCircle, ArrowRight } from "lucide-react";

export default function JobForm({ company }: { company: string }) {
  const router = useRouter();
  const [state, action, isPending] = useActionState(createJobAction, null);

  if (state?.success) {
    router.push(`/recruiter/jobs/${state.jobId}`);
  }

  return (
    <form action={action} className="space-y-6">
      {state?.error && (
        <div className="bg-red-50 text-red-800 p-4 rounded-xl">
          <span className="font-medium">{state.error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            placeholder="e.g. Senior Frontend Engineer"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company</label>
          <input
            type="text"
            id="company"
            name="company"
            defaultValue={company}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            placeholder="e.g. Remote, New York, NY"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            id="category"
            name="category"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
          >
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Product">Product</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-2">Salary Range (Optional)</label>
          <input
            type="text"
            id="salary"
            name="salary"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            placeholder="e.g. $100k - $120k"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
          <textarea
            id="description"
            name="description"
            rows={8}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            placeholder="Describe the role, responsibilities, and requirements..."
          />
        </div>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium shadow-sm transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isPending ? "Publishing..." : "Publish Job"}
          {!isPending && <ArrowRight className="w-5 h-5" />}
        </button>
      </div>
    </form>
  );
}
