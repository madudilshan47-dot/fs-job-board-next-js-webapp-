"use client";

import { useState, useActionState } from "react";
import { registerAction } from "@/app/actions/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, User, ShieldCheck, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [state, action, isPending] = useActionState(registerAction, null);
  const [role, setRole] = useState("CANDIDATE");

  if (state?.success) {
    if (state.role === "ADMIN") router.push("/admin");
    else if (state.role === "RECRUITER") router.push("/recruiter");
    else router.push("/candidate");
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div>
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900 tracking-tight">Create an account</h2>
            <p className="mt-2 text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Sign in here
              </Link>
            </p>
          </div>

          <div className="mt-8">
            <form action={action} className="space-y-6">
              
              {/* Role Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-700">I am a...</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("CANDIDATE")}
                    className={`flex items-center justify-center gap-2 p-3 border rounded-xl text-sm font-medium transition-all ${
                      role === "CANDIDATE" 
                        ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600" 
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <User className="w-4 h-4" /> Candidate
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("RECRUITER")}
                    className={`flex items-center justify-center gap-2 p-3 border rounded-xl text-sm font-medium transition-all ${
                      role === "RECRUITER" 
                        ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600" 
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <Building2 className="w-4 h-4" /> Recruiter
                  </button>
                </div>
                <input type="hidden" name="role" value={role} />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <div className="mt-1">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <div className="mt-1">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {state?.error && (
                <div className="rounded-lg bg-red-50 p-4">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">{state.error}</h3>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? "Creating account..." : "Create account"}
                  {!isPending && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Right side: Decorative */}
      <div className="hidden lg:block relative w-0 flex-1 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 h-full w-full bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-700 via-blue-900 to-gray-900"></div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-md text-center">
            <ShieldCheck className="w-20 h-20 text-blue-400 mx-auto mb-8" />
            <h2 className="text-3xl font-bold text-white mb-4">Your Next Big Opportunity</h2>
            <p className="text-blue-200 text-lg">Join thousands of professionals finding their dream jobs and top companies hiring the best talent.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
