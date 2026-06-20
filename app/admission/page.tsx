"use client";

import { useState } from "react";

const programs = [
  "F.A Part 1",
  "F.A Part 2",
  "I.Com",
  "I.C.S",
];

export default function AdmissionPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    desiredProgram: "F.A Part 1",
    intake: "Fall 2026",
    address: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();
      if (!response.ok) {
        setStatus("error");
        setMessage(result.error || "Unable to submit the form.");
        return;
      }

      setStatus("success");
      setMessage("Your admission request has been saved successfully.");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        desiredProgram: "F.A Part 1",
        intake: "Fall 2026",
        address: "",
      });
    } catch (error) {
      setStatus("error");
      setMessage("Network error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-10 shadow-xl shadow-slate-200">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Admission Form</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">Intermediate admission application</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Complete the form below to register for F.A Part 1, F.A Part 2, I.Com, or I.C.S. Our admissions team will review your application and contact you with next steps.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-slate-700">
              Full Name
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-700">
              Email Address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </label>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-slate-700">
              Phone Number
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-700">
              Select Program
              <select
                name="desiredProgram"
                value={form.desiredProgram}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              >
                {programs.map((program) => (
                  <option key={program} value={program}>
                    {program}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-slate-700">
              Intake Session
              <select
                name="intake"
                value={form.intake}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              >
                <option>Fall 2026</option>
                <option>Spring 2027</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm text-slate-700">
              Address
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={4}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </label>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-800">What happens next?</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li>1. Admissions team reviews your application.</li>
              <li>2. You receive an email confirmation within 2 business days.</li>
              <li>3. Complete verification and secure your seat.</li>
            </ul>
          </div>

          {message ? (
            <div className={`rounded-3xl px-6 py-4 text-sm ${status === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
              {message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {status === "submitting" ? "Submitting..." : "Submit Admission Form"}
          </button>
        </form>
      </div>
    </div>
  );
}
