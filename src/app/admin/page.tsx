import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { Users, Briefcase, FileText } from "lucide-react";
import UsersTable from "./UsersTable";

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") redirect("/login");

  // Fetch Analytics
  const totalUsers = await prisma.user.count();
  const totalJobs = await prisma.job.count();
  const totalApplications = await prisma.application.count();

  // Fetch recent data
  const recentUsers = await prisma.user.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });

  const recentJobs = await prisma.job.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: {
      recruiter: { select: { name: true } }
    }
  });

  // Fetch all users for User Management Table
  const allUsers = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Platform Overview</h1>
        <p className="text-slate-500 mt-1">System-wide analytics and recent activity.</p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Users</p>
            <p className="text-3xl font-bold text-slate-900">{totalUsers}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <Briefcase className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Jobs Posted</p>
            <p className="text-3xl font-bold text-slate-900">{totalJobs}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Applications</p>
            <p className="text-3xl font-bold text-slate-900">{totalApplications}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Users */}
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-slate-400" />
              Newest Users
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {recentUsers.map(user => (
              <div key={user.id} className="p-4 px-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                    user.role === 'ADMIN' ? 'bg-red-100 text-red-700' :
                    user.role === 'RECRUITER' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {user.role}
                  </span>
                  <span className="text-xs text-slate-400 mt-1">{new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-slate-400" />
              Recent Job Posts
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {recentJobs.map(job => (
              <div key={job.id} className="p-4 px-6 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{job.title}</h3>
                  <span className={`shrink-0 ml-2 px-2 py-0.5 text-[10px] font-bold rounded ${
                    job.status === 'OPEN' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {job.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span className="truncate pr-4">{job.company} • By {job.recruiter.name}</span>
                  <span className="shrink-0">{new Date(job.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Management */}
      <UsersTable users={allUsers} currentUserId={session.id} />
    </div>
  );
}
