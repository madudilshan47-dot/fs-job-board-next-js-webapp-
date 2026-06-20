import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Building2, MapPin, ArrowLeft, CalendarDays, Banknote } from "lucide-react";
import ApplyButton from "./ApplyButton";

export default async function JobDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const session = await getSession();

  const job = await prisma.job.findUnique({
    where: { id },
  });

  if (!job) notFound();

  let hasApplied = false;
  if (session?.role === "CANDIDATE") {
    const application = await prisma.application.findUnique({
      where: {
        candidateId_jobId: {
          candidateId: session.id,
          jobId: job.id,
        },
      },
    });
    hasApplied = !!application;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/jobs" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to jobs
          </Link>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full mb-4">
                {job.category}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">{job.title}</h1>
              
              <div className="flex flex-wrap items-center gap-6 text-base text-gray-600">
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <Building2 className="w-5 h-5 text-gray-400" />
                  {job.company}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  {job.location}
                </div>
                {job.salary && (
                  <div className="flex items-center gap-2">
                    <Banknote className="w-5 h-5 text-gray-400" />
                    {job.salary}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-gray-400" />
                  Posted {new Date(job.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <ApplyButton 
                jobId={job.id} 
                hasApplied={hasApplied} 
                isCandidate={session?.role === "CANDIDATE"} 
                isLoggedIn={!!session} 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Job Description</h2>
          <div className="prose prose-blue max-w-none text-gray-600 whitespace-pre-wrap">
            {job.description}
          </div>
        </div>
      </div>
    </div>
  );
}
