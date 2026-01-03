import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface Application {
  role: string;
  company: string;
  matchScore: number;
  status: string;
  createdAt: string;
}

export default function Applications() {
  const [, setLocation] = useLocation();
  const [apps, setApps] = useState<Application[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLocation("/login");
      return;
    }

    fetch("http://localhost:5000/api/applications", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setApps(data));
  }, [setLocation]);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-semibold mb-6">
        My Applications
      </h1>

      {apps.map((app, i) => (
        <div
          key={i}
          className="mb-4 p-4 border rounded bg-gray-100"
        >
          <div className="font-medium">{app.role}</div>
          <div className="text-sm">
            {app.company} • Match {app.matchScore}%
          </div>
          <div className="text-sm mt-1">
            Status: <b>{app.status}</b>
          </div>
          <div className="text-xs text-gray-500">
            Applied on {new Date(app.createdAt).toLocaleDateString()}
          </div>
        </div>
      ))}
    </div>
  );
}
