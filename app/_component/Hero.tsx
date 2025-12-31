"use client";
import React from "react";
import { useRouter } from "next/navigation";

function Hero() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <div className="max-w-4xl text-center">

        <div className="flex items-center justify-center mb-6">
          <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-200">
            <i className="fas fa-robot text-white text-4xl" />
          </div>
        </div>

        <h1 className="text-6xl font-black text-gray-900 mb-6 tracking-tight">
          HireAI <span className="text-indigo-600">Pro</span>
        </h1>

        <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
          AI-powered voice-first hiring platform for modern teams.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => router.push("/recruiter/dashboard")}
            className="bg-white p-8 rounded-3xl border shadow-xl hover:shadow-2xl text-left"
          >
            <h3 className="text-2xl font-bold mb-2">Recruiter Portal</h3>
            <p className="text-gray-500">Manage interviews and feedback.</p>
          </button>

          <button
            onClick={() => router.push("/candidate/login")}
            className="bg-indigo-600 p-8 rounded-3xl shadow-xl text-left text-white"
          >
            <h3 className="text-2xl font-bold mb-2">Candidate Room</h3>
            <p className="text-indigo-100">
              Join your interview using ID & passkey.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
