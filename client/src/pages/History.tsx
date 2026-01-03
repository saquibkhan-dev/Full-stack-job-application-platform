import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface Analysis {
  optimizedResume: string;
  createdAt: string;
}

export default function History() {
  const [, setLocation] = useLocation();
  const [history, setHistory] = useState<Analysis[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLocation("/login");
      return;
    }

    fetch("http://localhost:5000/api/history", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setHistory(data));
  }, [setLocation]);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-semibold mb-6">My AI History</h1>

      {history.map((item, i) => (
        <div
          key={i}
          className="mb-4 p-4 border rounded bg-gray-100"
        >
          <div className="text-sm text-gray-500 mb-2">
            {new Date(item.createdAt).toLocaleString()}
          </div>

          <pre className="text-sm whitespace-pre-wrap">
            {item.optimizedResume}
          </pre>
        </div>
      ))}
    </div>
  );
}
