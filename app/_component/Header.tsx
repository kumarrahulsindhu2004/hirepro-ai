"use client";

import { SignedIn, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const { signOut } = useClerk();

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <button onClick={() => router.push("/")} className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-md">
            <i className="fas fa-robot text-white text-lg" />
          </div>
          <span className="text-xl font-bold">
            HireAI <span className="text-indigo-600">Pro</span>
          </span>
        </button>

        <nav className="flex items-center gap-8 text-sm font-medium">
          <button onClick={() => router.push("/jobs")}>Jobs</button>
          <button onClick={() => router.push("/messaging")}>Messaging</button>
          <button onClick={() => router.push("/network")}>My Network</button>

          {/* sign out button (no deprecated props) */}
          <SignedIn>
            <button
              onClick={() => signOut(() => router.push("/"))}
              className="px-4 py-1.5 rounded-lg bg-gray-900 text-white text-sm"
            >
              Sign out
            </button>
          </SignedIn>
        </nav>
      </div>
    </header>
  );
}
