"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/staff/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus("error");
        setMessage(result.error || "Login failed.");
        return;
      }

      setStatus("success");
      setMessage("Login successful. Redirecting to the management portal...");
      router.push("/staff");
    } catch (error) {
      setStatus("error");
      setMessage("Unable to reach the server. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-10 shadow-xl shadow-slate-200">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Staff access</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">College staff login</h1>
          <p className="mt-4 text-base leading-7 text-slate-600">Enter your staff credentials to review admissions and perform administrative actions.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <label className="grid gap-2 text-sm text-slate-700">
            Staff email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </label>

          <label className="grid gap-2 text-sm text-slate-700">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </label>

          {message ? (
            <div
              className={`rounded-3xl px-6 py-4 text-sm ${status === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}
            >
              {message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {status === "submitting" ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
