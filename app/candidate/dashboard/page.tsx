"use client";

import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function CandidateDashboard() {
  return (
    <>
      <SignedOut>
        <RedirectToSignIn redirectUrl="/candidate/dashboard" />
      </SignedOut>

      <SignedIn>
        <div className="max-w-4xl mx-auto px-6 py-10">
          <h1 className="text-3xl font-bold mb-2">Candidate Dashboard</h1>
          <p className="text-gray-500">
            View interviews and progress.
          </p>
        </div>
      </SignedIn>
    </>
  );
}
