import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import JobList from "./JobList";

export default async function JobsPage() {
  const session = await getSession();

  const jobs = await prisma.job.findMany({
    where: { status: "OPEN" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href={session ? (session.role === "CANDIDATE" ? "/candidate" : "/") : "/"} className="inline-flex items-center gap-2 text-blue-200 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold mb-4">Browse Jobs</h1>
          <p className="text-blue-100 text-lg max-w-2xl">Find your next career opportunity from our curated list of open positions.</p>
          
          <JobList initialJobs={jobs} />
        </div>
      </div>
    </div>
  );
}
