"use client";

export default function NetworkPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">My Network</h1>
      <p className="text-gray-500 mb-8">
        Manage connections with candidates and team members.
      </p>

      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <p className="text-gray-500">
          No connections yet — start growing your network.
        </p>
      </div>
    </div>
  );
}
