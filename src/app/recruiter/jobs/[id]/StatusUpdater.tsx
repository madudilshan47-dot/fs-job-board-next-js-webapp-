"use client";

import { useTransition } from "react";
import { updateApplicationStatusAction } from "@/app/actions/recruiter";

export default function StatusUpdater({ 
  applicationId, 
  currentStatus 
}: { 
  applicationId: string, 
  currentStatus: string 
}) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    startTransition(async () => {
      await updateApplicationStatusAction(applicationId, newStatus);
    });
  };

  return (
    <div className="relative">
      <select
        value={currentStatus}
        onChange={handleStatusChange}
        disabled={isPending}
        className={`w-full appearance-none px-4 py-2 pr-8 rounded-lg text-sm font-bold border cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-colors
          ${currentStatus === 'APPLIED' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}
          ${currentStatus === 'SHORTLISTED' ? 'bg-purple-50 text-purple-700 border-purple-200' : ''}
          ${currentStatus === 'INTERVIEW' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
          ${currentStatus === 'OFFERED' ? 'bg-green-50 text-green-700 border-green-200' : ''}
          ${currentStatus === 'REJECTED' ? 'bg-red-50 text-red-700 border-red-200' : ''}
        `}
      >
        <option value="APPLIED">APPLIED</option>
        <option value="SHORTLISTED">SHORTLISTED</option>
        <option value="INTERVIEW">INTERVIEW</option>
        <option value="OFFERED">OFFERED</option>
        <option value="REJECTED">REJECTED</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
        </svg>
      </div>
    </div>
  );
}
