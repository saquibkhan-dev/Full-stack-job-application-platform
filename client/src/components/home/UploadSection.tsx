import { useState } from "react";

interface Job {
  role: string;
  company: string;
  jobDescription: string;
  matchScore: number;
}

export default function UploadSection() {
  const [resumeText, setResumeText] = useState("");
  const [optimizedResume, setOptimizedResume] =
    useState("");
  const [jobs, setJobs] = useState<Job[]>([]);

  const token = localStorage.getItem("token");

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;

    const formData = new FormData();
    formData.append("resume", file);

    const res = await fetch(
      "http://localhost:5000/api/resume/upload",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      }
    );

    const data = await res.json();
    setResumeText(data.extractedText);
    setOptimizedResume("");
    setJobs([]);
  };

  const optimizeResume = async () => {
    const res = await fetch(
      "http://localhost:5000/api/optimize",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resumeText }),
      }
    );

    const data = await res.json();
    setOptimizedResume(data.optimizedResume);
  };

  const matchJobs = async () => {
    const res = await fetch(
      "http://localhost:5000/api/jobs/match",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resumeText }),
      }
    );

    const data = await res.json();
    setJobs(data.jobs || []);
  };

  return (
    <div className="mt-10 p-6 rounded-2xl bg-white border border-blue-100 shadow-md">
      <h2 className="text-xl font-semibold text-blue-900 mb-4">
        Resume Assistant
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleUpload}
        className="block w-full text-sm text-slate-600
        file:mr-4 file:py-2 file:px-4
        file:rounded-lg file:border-0
        file:bg-blue-600 file:text-white
        hover:file:bg-blue-700"
      />

      <textarea
        value={resumeText}
        onChange={(e) =>
          setResumeText(e.target.value)
        }
        className="w-full h-40 mt-4 p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-300"
        placeholder="Paste resume text here"
      />

      <div className="flex gap-3 mt-4">
        <button
          onClick={optimizeResume}
          className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Optimize Resume
        </button>

        <button
          onClick={matchJobs}
          className="px-5 py-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
        >
          Match Jobs
        </button>
      </div>

      {optimizedResume && (
        <pre className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
          {optimizedResume}
        </pre>
      )}

      {jobs.map((job, i) => (
        <div
          key={i}
          className="mt-4 p-5 rounded-xl bg-white border border-blue-100"
        >
          <div className="font-semibold text-blue-900">
            {job.role}
          </div>
          <div className="text-sm text-blue-600">
            {job.company} • {job.matchScore}%
          </div>
          <p className="text-sm mt-2">
            {job.jobDescription}
          </p>
        </div>
      ))}
    </div>
  );
}
