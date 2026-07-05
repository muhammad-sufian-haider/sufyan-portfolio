"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data?.error || "Login failed");
    }
  }

  return (
    <main className="min-h-screen grid place-items-center">
      <form onSubmit={onSubmit} className="w-[360px] p-6 bg-neutral-900 rounded">
        <h2 className="text-xl mb-4">Admin login</h2>
        <input
          type="password"
          className="w-full p-2 mb-3 bg-neutral-800 rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full p-2 bg-blue-600 rounded" type="submit">Sign in</button>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      </form>
    </main>
  );
}
