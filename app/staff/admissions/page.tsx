"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Admission {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  desired_program: string;
  intake: string;
  address: string;
  submission_at: string;
  status?: string;
}

export default function StaffAdmissionsPage() {
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchAdmissions();
  }, []);

  const fetchAdmissions = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/staff/admissions");
      const data = await response.json();
      if (data.success) {
        setAdmissions(data.admissions);
      }
    } catch (error) {
      console.error("Failed to fetch admissions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: number, status: string) => {
    try {
      const response = await fetch("/api/staff/admissions", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (response.ok) {
        fetchAdmissions();
      }
    } catch (error) {
      console.error("Failed to update admission:", error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Admissions Management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Review applications</h1>
          </div>
          <Link href="/staff" className="rounded-full border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Back to Dashboard
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
              filter === "all" ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
            }`}
          >
            All Applications
          </button>
          <button
            onClick={() => setFilter("F.A Part 1")}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
              filter === "F.A Part 1" ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
            }`}
          >
            F.A Part 1
          </button>
          <button
            onClick={() => setFilter("F.A Part 2")}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
              filter === "F.A Part 2" ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
            }`}
          >
            F.A Part 2
          </button>
          <button
            onClick={() => setFilter("I.Com")}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
              filter === "I.Com" ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
            }`}
          >
            I.Com
          </button>
          <button
            onClick={() => setFilter("I.C.S")}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
              filter === "I.C.S" ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
            }`}
          >
            I.C.S
          </button>
        </div>
      </div>

      {loading ? (
        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50 text-center">
          <p className="text-slate-600">Loading admissions...</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[2rem] bg-white shadow-lg shadow-slate-200/50">
          <table className="w-full">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Phone</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Program</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Intake</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {admissions
                .filter((app) => filter === "all" || app.desired_program === filter)
                .map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 text-sm text-slate-900 font-semibold">{app.full_name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{app.email}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{app.phone}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{app.desired_program}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{app.intake}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleStatusUpdate(app.id, "approved")}
                          className="rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(app.id, "rejected")}
                          className="rounded-full bg-rose-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {admissions.filter((app) => filter === "all" || app.desired_program === filter).length === 0 && (
            <div className="px-6 py-12 text-center text-slate-600">
              <p>No applications found for the selected filter.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
