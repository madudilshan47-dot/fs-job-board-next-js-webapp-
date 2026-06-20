import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Users, FileText, CheckCircle2 } from "lucide-react";
import StatusUpdater from "./StatusUpdater";

export default async function RecruiterJobDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const session = await getSession();
  
  if (!session || session.role !== "RECRUITER") redirect("/login");

  const job = await prisma.job.findUnique({
    where: { id },
    include: {
      applications: {
        include: {
          candidate: {
            include: { profile: true }
          }
        },
        orderBy: { appliedAt: 'desc' }
      }
    }
  });

  if (!job || job.recruiterId !== session.id) notFound();

  const statuses = ["APPLIED", "SHORTLISTED", "INTERVIEW", "OFFERED", "REJECTED"];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-4">
        <Link href="/recruiter" className="p-2 bg-white rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
          <p className="text-gray-500 text-sm">Manage applications for this role</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Pipeline Column */}
        <div className="lg:col-span-3 space-y-6">
          {statuses.map(status => {
            const appsInStatus = job.applications.filter(a => a.status === status);
            if (appsInStatus.length === 0 && status !== "APPLIED") return null;

            return (
              <div key={status} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">{status}</h3>
                  <span className="bg-white text-gray-600 px-3 py-1 rounded-full text-xs font-bold border border-gray-200">
                    {appsInStatus.length}
                  </span>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {appsInStatus.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 text-sm">No candidates in this stage yet.</div>
                  ) : (
                    appsInStatus.map(app => (
                      <div key={app.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold shrink-0">
                            {app.candidate.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">{app.candidate.name}</h4>
                            <p className="text-sm text-gray-500 mb-2">{app.candidate.email}</p>
                            
                            <div className="flex flex-wrap gap-2 text-xs">
                              {app.candidate.profile?.cvUrl && (
                                <a href={app.candidate.profile.cvUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">
                                  <FileText className="w-3 h-3" /> View CV
                                </a>
                              )}
                              <span className="text-gray-500 bg-gray-100 px-2 py-1 rounded">Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="md:w-48 shrink-0">
                          <StatusUpdater applicationId={app.id} currentStatus={app.status} />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Job Details</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Status</p>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">{job.status}</span>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Location</p>
                <p className="font-medium text-gray-900">{job.location}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Category</p>
                <p className="font-medium text-gray-900">{job.category}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Total Applicants</p>
                <p className="font-medium text-gray-900 flex items-center gap-1">
                  <Users className="w-4 h-4 text-gray-400" /> {job.applications.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
