"use client";

export default function JobsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Jobs</h1>
      <p className="text-gray-500 mb-8">
        Explore open positions and manage job postings.
      </p>

      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <p className="text-gray-500">
          No jobs available yet — add your first posting soon.
        </p>
      </div>
    </div>
  );
}
