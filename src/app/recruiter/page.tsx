import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import { PlusCircle, Users, MapPin, Briefcase } from "lucide-react";

export default async function RecruiterDashboard() {
  const session = await getSession();
  if (!session || session.role !== "RECRUITER") redirect("/login");

  const jobs = await prisma.job.findMany({
    where: { recruiterId: session.id },
    include: {
      _count: {
        select: { applications: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  const totalApplications = jobs.reduce((sum, job) => sum + job._count.applications, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Active Jobs</p>
            <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Applicants</p>
            <p className="text-2xl font-bold text-gray-900">{totalApplications}</p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl shadow-sm flex items-center justify-between text-white">
          <div>
            <p className="text-sm font-medium text-blue-100 mb-1">Looking for talent?</p>
            <p className="font-semibold">Create a new posting</p>
          </div>
          <Link href="/recruiter/jobs/new" className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors">
            <PlusCircle className="w-6 h-6" />
          </Link>
        </div>
      </div>

      {/* Jobs List */}
      <div className="bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900">Your Job Postings</h2>
          <Link href="/recruiter/jobs/new" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            <PlusCircle className="w-4 h-4" /> Post New
          </Link>
        </div>
        
        {jobs.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs posted yet</h3>
            <p className="text-gray-500 mb-6">Create your first job posting to start receiving applications.</p>
            <Link href="/recruiter/jobs/new" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
              Post a Job
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {jobs.map((job) => (
              <li key={job.id} className="hover:bg-gray-50 transition-colors">
                <Link href={`/recruiter/jobs/${job.id}`} className="block p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                        <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                          job.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {job.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                        <span className="flex items-center gap-1 text-blue-600 font-medium">
                          <Users className="w-4 h-4" /> {job._count.applications} Applicants
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-gray-400">
                      Posted {new Date(job.createdAt).toLocaleDateString()} &rarr;
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
