import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import ProfileForm from "./ProfileForm";

export default async function CandidateProfilePage() {
  const session = await getSession();
  if (!session || session.role !== "CANDIDATE") {
    redirect("/login");
  }

  const profile = await prisma.profile.findUnique({
    where: { userId: session.id },
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">Update your professional details to stand out to recruiters.</p>
      </div>

      <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 sm:p-10">
          <ProfileForm profile={profile} />
        </div>
      </div>
    </div>
  );
}
