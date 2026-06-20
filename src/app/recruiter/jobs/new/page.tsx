import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import JobForm from "./JobForm";

export default async function NewJobPage() {
  const session = await getSession();
  if (!session || session.role !== "RECRUITER") redirect("/login");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
        <p className="text-gray-600 mt-1">Fill out the details below to publish a new job opening.</p>
      </div>

      <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 sm:p-10">
          <JobForm company={session.name} />
        </div>
      </div>
    </div>
  );
}
