import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Briefcase, UserCircle, LayoutDashboard, LogOut } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";

export default async function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session || session.role !== "CANDIDATE") {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Briefcase className="w-6 h-6 text-blue-600 mr-2" />
          <span className="text-xl font-bold text-gray-900">WebJob</span>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            <Link href="/candidate" className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-900 bg-gray-100 hover:bg-gray-200 transition-colors">
              <LayoutDashboard className="w-5 h-5 mr-3 text-gray-500" />
              Dashboard
            </Link>
            <Link href="/candidate/profile" className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <UserCircle className="w-5 h-5 mr-3 text-gray-400" />
              My Profile
            </Link>
            <Link href="/jobs" className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <Briefcase className="w-5 h-5 mr-3 text-gray-400" />
              Browse Jobs
            </Link>
          </nav>
        </div>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
              {session.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{session.name}</p>
              <p className="text-xs text-gray-500 truncate">{session.email}</p>
            </div>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="flex w-full items-center px-3 py-2 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 transition-colors">
              <LogOut className="w-5 h-5 mr-3 text-red-500" />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
