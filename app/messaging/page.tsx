"use client";

export default function MessagingPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Messaging</h1>
      <p className="text-gray-500 mb-8">
        Chat with candidates and recruiters.
      </p>

      <div className="bg-white rounded-2xl border shadow-sm p-6">
        <p className="text-gray-500">
          You don’t have any conversations yet.
        </p>
      </div>
    </div>
  );
}
