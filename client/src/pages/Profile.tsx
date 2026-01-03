import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface User {
  name: string;
  email: string;
}

export default function Profile() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLocation("/login");
      return;
    }

    fetch("http://localhost:5000/api/users/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [setLocation]);

  if (!user) return <p className="p-10">Loading profile…</p>;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-semibold mb-4">My Profile</h1>

      <div className="border p-6 rounded">
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>
    </div>
  );
}
