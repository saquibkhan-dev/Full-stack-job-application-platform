import { useEffect, useState } from "react";

interface Job {
  _id: string;
  role: string;
  company: string;
  status: string;
  createdAt: string;
}

export default function AppliedJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/applications", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">
        Applied Jobs
      </h1>

      {jobs.map((job) => (
        <div
          key={job._id}
          className="p-5 mb-4 rounded-xl bg-white border border-blue-100 shadow-sm"
        >
          <div className="font-semibold text-blue-900">
            {job.role}
          </div>
          <div className="text-sm text-blue-600">
            {job.company}
          </div>
          <div className="text-sm mt-1">
            Status:{" "}
            <b className="text-blue-700">
              {job.status}
            </b>
          </div>
        </div>
      ))}
    </div>
  );
}
