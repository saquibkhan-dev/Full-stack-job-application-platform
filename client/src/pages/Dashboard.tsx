import { useEffect, useState } from "react";
import { Link } from "wouter";
import UploadSection from "../components/home/UploadSection";

interface Analytics {
  stats: {
    total: number;
    applied: number;
    interview: number;
    offer: number;
    rejected: number;
  };
  interviewRate: number;
  offerRate: number;
  recent: {
    role: string;
    company: string;
    status: string;
  }[];
}

export default function Dashboard() {
  const [analytics, setAnalytics] =
    useState<Analytics | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:5000/api/applications/analytics", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setAnalytics(data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-blue-900">
          Dashboard
        </h1>

        <Link
          href="/applied-jobs"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Applied Jobs
        </Link>
      </div>

      {/* ANALYTICS */}
      {analytics && (
        <>
          {/* STAT CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {Object.entries(analytics.stats).map(
              ([key, value]) => (
                <div
                  key={key}
                  className="p-5 rounded-xl bg-white border border-blue-100 shadow-sm"
                >
                  <p className="text-sm text-blue-600 capitalize">
                    {key}
                  </p>
                  <h2 className="text-3xl font-semibold text-blue-900">
                    {value}
                  </h2>
                </div>
              )
            )}
          </div>

          {/* INSIGHTS */}
          <div className="mb-8 p-5 rounded-xl bg-blue-100 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">
              Insights
            </h3>
            <p className="text-blue-800">
              Interview Conversion:{" "}
              <b>{analytics.interviewRate}%</b>
            </p>
            <p className="text-blue-800">
              Offer Conversion:{" "}
              <b>{analytics.offerRate}%</b>
            </p>
          </div>

          {/* RECENT */}
          <div className="mb-10 p-5 rounded-xl bg-white border border-blue-100 shadow-sm">
            <h3 className="font-semibold text-blue-900 mb-3">
              Recent Applications
            </h3>

            {analytics.recent.map((r, i) => (
              <div
                key={i}
                className="py-2 border-b last:border-b-0 text-sm"
              >
                <b>{r.role}</b> – {r.company}{" "}
                <span className="text-blue-600">
                  ({r.status})
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* UPLOAD SECTION */}
      <UploadSection />
    </div>
  );
}
