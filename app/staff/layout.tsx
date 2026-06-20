import type { ReactNode } from "react";
import Link from "next/link";

const menuItems = [
  { label: "Dashboard", href: "/staff" },
  { label: "Profile", href: "/staff/profile" },
  { label: "Admissions Review", href: "/staff/admissions" },
  { label: "Add Result", href: "/staff/add-result" },
  { label: "Edit Results", href: "/staff/edit-results" },
  { label: "Take Attendance", href: "/staff/take-attendance" },
  { label: "Update Attendance", href: "/staff/update-attendance" },
  { label: "Add Books", href: "/staff/add-books" },
  { label: "Notifications", href: "/staff/notifications" },
  { label: "Apply for Leave", href: "/staff/apply-leave" },
  { label: "Feedback", href: "/staff/feedback" },
];

export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 flex-col border-r border-slate-200 bg-slate-950 px-6 py-8 text-slate-100 md:flex">
          <div className="mb-10">
            <div className="mb-4 inline-flex items-center gap-3 text-2xl font-semibold text-white">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500">ERP</span>
              College ERP
            </div>
            <p className="max-w-xs text-sm text-slate-400">Admissions management portal for Punjab College staff.</p>
          </div>

          <div className="mb-10 rounded-3xl bg-slate-900 p-5 shadow-lg shadow-slate-950/20">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-slate-700" />
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Staff Member</p>
                <p className="text-lg font-semibold">Admissions Officer</p>
              </div>
            </div>
            <p className="text-sm text-slate-400">Manage applications, attendance, results, and student services in one place.</p>
          </div>

          <nav className="space-y-2 text-sm font-medium">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 transition hover:bg-slate-800 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-10">
            <button className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-slate-700">
              Logout
            </button>
          </div>
        </aside>

        <div className="flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm shadow-slate-200/10 md:px-8">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Welcome back</p>
              <h1 className="text-2xl font-semibold text-slate-900">Punjab College Management</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                Dark Mode
              </button>
              <button className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
                Logout
              </button>
            </div>
          </header>
          <main className="px-6 py-8 md:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
