import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Briefcase, Building2, MapPin, CalendarDays, ArrowRight } from "lucide-react";

export default async function CandidateDashboard() {
  const session = await getSession();
  if (!session || session.role !== "CANDIDATE") redirect("/login");

  const profile = await prisma.profile.findUnique({
    where: { userId: session.id }
  });

  const applications = await prisma.application.findMany({
    where: { candidateId: session.id },
    include: {
      job: true
    },
    orderBy: {
      appliedAt: 'desc'
    }
  });

  const isProfileComplete = profile && (profile.skills || profile.education || profile.experience);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Welcome & Profile Status */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {session.name.split(' ')[0]}! 👋</h1>
          <p className="text-gray-600 mt-2 text-lg">You have applied for {applications.length} jobs so far.</p>
        </div>
        
        {!isProfileComplete && (
          <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl max-w-sm">
            <h3 className="font-semibold text-amber-800 mb-1">Complete your profile</h3>
            <p className="text-sm text-amber-700 mb-3">Recruiters are 3x more likely to notice complete profiles.</p>
            <Link href="/candidate/profile" className="text-sm font-medium text-amber-900 bg-amber-200/50 hover:bg-amber-200 px-4 py-2 rounded-lg transition-colors inline-block">
              Update Profile
            </Link>
          </div>
        )}
      </div>

      {/* Applications List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Applications</h2>
          <Link href="/jobs" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-sm">
            Find more jobs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
            <p className="text-gray-500 mb-6">Start your career journey by browsing our available jobs.</p>
            <Link href="/jobs" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-sm shadow-blue-500/20">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {applications.map((app) => (
                <li key={app.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{app.job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" /> {app.job.company}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {app.job.location}</span>
                        <span className="flex items-center gap-1.5"><CalendarDays className="w-4 h-4" /> Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div>
                      <StatusBadge status={app.status} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    APPLIED: "bg-blue-50 text-blue-700 border-blue-200",
    SHORTLISTED: "bg-purple-50 text-purple-700 border-purple-200",
    INTERVIEW: "bg-amber-50 text-amber-700 border-amber-200",
    OFFERED: "bg-green-50 text-green-700 border-green-200",
    REJECTED: "bg-red-50 text-red-700 border-red-200",
  };

  const css = styles[status] || "bg-gray-50 text-gray-700 border-gray-200";

  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${css}`}>
      {status}
    </span>
  );
}
