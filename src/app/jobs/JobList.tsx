"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Search, Briefcase } from "lucide-react";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  salary: string | null;
  createdAt: Date;
};

export default function JobList({ initialJobs }: { initialJobs: Job[] }) {
  const [search, setSearch] = useState("");

  const filteredJobs = initialJobs.filter((job) => {
    const query = search.toLowerCase();
    return (
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query) ||
      job.category.toLowerCase().includes(query)
    );
  });

  return (
    <>
      {/* Search Bar */}
      <div className="mt-8 relative max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="block w-full pl-11 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
          placeholder="Search for roles, companies, categories, or locations..."
        />
      </div>

      {/* Job Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900">
              {initialJobs.length === 0 ? "No jobs available right now" : "No jobs match your search"}
            </h3>
            <p className="text-gray-500 mt-2">Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <Link key={job.id} href={`/jobs/${job.id}`} className="group block h-full">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all h-full flex flex-col">
                  <div className="flex-1">
                    <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full mb-4">
                      {job.category}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2">
                      {job.title}
                    </h3>
                    <div className="space-y-2 mt-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{job.location}</span>
                      </div>
                      {job.salary && (
                        <div className="flex items-center gap-2 font-medium text-gray-900 mt-2">
                          {job.salary}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-sm font-medium">
                    <span className="text-gray-500">{new Date(job.createdAt).toLocaleDateString()}</span>
                    <span className="text-blue-600 group-hover:translate-x-1 transition-transform inline-block">View Details &rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
