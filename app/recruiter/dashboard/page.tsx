"use client";

import Header from "@/app/_component/Header";
import { RedirectToSignIn, SignedIn, SignedOut } from "@clerk/nextjs";
import React, { useState } from "react";

export default function RecruiterDashboard() {
  const [interviews] = useState([
    {
      id: "1",
      title: "Frontend Developer Interview",
      passkey: "FRD123",
      status: "RESULT_READY",
      candidateName: "Rahul Singh",
      questions: [1, 2, 3],
      type: "JOB",
    },
    {
      id: "2",
      title: "Backend Engineer Screening",
      passkey: "BKD789",
      status: "IN_PROGRESS",
      candidateName: "N/A",
      questions: [1, 2],
      type: "RESUME",
    },
  ]);

  const statusColors: Record<string, string> = {
    CREATED: "bg-blue-100 text-blue-700",
    INVITED: "bg-yellow-100 text-yellow-700",
    IN_PROGRESS: "bg-purple-100 text-purple-700",
    COMPLETED: "bg-green-100 text-green-700",
    EVALUATING: "bg-orange-100 text-orange-700",
    RESULT_READY: "bg-teal-100 text-teal-700",
    EXPIRED: "bg-gray-100 text-gray-700",
  };

  return (
    <>
    <SignedOut>
      <RedirectToSignIn redirectUrl="/recruiter/dashboard"/>
    </SignedOut>

    <SignedIn>

    
    <Header/>
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Recruiter Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your AI-automated interviews and screenings.
          </p>
        </div>

      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
          <i className="fas fa-plus" />
          Create Interview
        </button>
      </div>

      {/* Interview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {interviews.map((i) => (
          <div
            key={i.id}
            className="bg-white rounded-2xl border shadow-sm hover:shadow-lg transition p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-indigo-50 p-3 rounded-xl">
                <i
                  className={`fas ${
                    i.type === "RESUME" ? "fa-file-alt" : "fa-briefcase"
                  } text-indigo-600`}
                />
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  statusColors[i.status] || "bg-gray-100 text-gray-700"
                }`}
              >
                {i.status}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-1 truncate">{i.title}</h3>
            <p className="text-sm text-gray-500 mb-5">
              ID: {i.passkey}
            </p>

            <div className="space-y-2 text-sm text-gray-600 mb-6">
              <div className="flex">
                <span className="w-24 font-medium">Candidate:</span>
                <span>{i.candidateName}</span>
              </div>

              <div className="flex">
                <span className="w-24 font-medium">Questions:</span>
                <span>{i.questions.length}</span>
              </div>
            </div>

            <button
              className="w-full bg-gray-900 text-white py-2 rounded-lg text-sm font-medium"
            >
              View Feedback
            </button>
          </div>
        ))}
      </div>
    </div>
    </SignedIn>
    </>
  );
}
