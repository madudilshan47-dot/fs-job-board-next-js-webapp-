"use client";

import { useActionState } from "react";
import { updateProfileAction } from "@/app/actions/candidate";
import { Save, CheckCircle2 } from "lucide-react";

export default function ProfileForm({ profile }: { profile: any }) {
  const [state, action, isPending] = useActionState(updateProfileAction, null);

  return (
    <form action={action} className="space-y-6">
      {state?.success && (
        <div className="bg-green-50 text-green-800 p-4 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-500" />
          <span className="font-medium">{state.message}</span>
        </div>
      )}

      {state?.error && (
        <div className="bg-red-50 text-red-800 p-4 rounded-xl">
          <span className="font-medium">{state.error}</span>
        </div>
      )}

      <div>
        <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">Skills (comma separated)</label>
        <input
          type="text"
          id="skills"
          name="skills"
          defaultValue={profile?.skills || ""}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          placeholder="e.g. React, Node.js, TypeScript"
        />
      </div>

      <div>
        <label htmlFor="education" className="block text-sm font-medium text-gray-700 mb-2">Education</label>
        <textarea
          id="education"
          name="education"
          rows={3}
          defaultValue={profile?.education || ""}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          placeholder="e.g. BSc Computer Science, University of Technology (2018-2022)"
        />
      </div>

      <div>
        <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">Work Experience</label>
        <textarea
          id="experience"
          name="experience"
          rows={4}
          defaultValue={profile?.experience || ""}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          placeholder="e.g. Frontend Developer at Tech Corp (2022-Present)..."
        />
      </div>

      <div>
        <label htmlFor="cvUrl" className="block text-sm font-medium text-gray-700 mb-2">Portfolio / CV Link</label>
        <input
          type="url"
          id="cvUrl"
          name="cvUrl"
          defaultValue={profile?.cvUrl || ""}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          placeholder="https://yourportfolio.com or Google Drive link"
        />
        <p className="text-sm text-gray-500 mt-2">Provide a link to your online CV, LinkedIn, or Portfolio.</p>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-sm transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isPending ? "Saving..." : "Save Profile"}
          {!isPending && <Save className="w-5 h-5" />}
        </button>
      </div>
    </form>
  );
}
