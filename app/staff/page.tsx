import Link from "next/link";

export default function StaffPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Staff Dashboard</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">College ERP overview</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/staff/admissions" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Review Applications
              </Link>
              <button className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Quick Reports
              </button>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { title: "New Admissions", value: "38", color: "bg-sky-500" },
              { title: "Pending Review", value: "12", color: "bg-emerald-500" },
              { title: "Attendance Alerts", value: "7", color: "bg-amber-500" },
              { title: "Messages", value: "21", color: "bg-violet-500" },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-slate-100 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{item.title}</p>
                <p className={`mt-4 text-4xl font-semibold ${item.color} text-white inline-flex rounded-full px-4 py-2`}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Admissions summary</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">Today's applications</h3>
          </div>
          <div className="grid gap-4">
            {[
              { label: "Submitted", value: "24", detail: "Fresh applications received" },
              { label: "Shortlisted", value: "9", detail: "Ready for review" },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-500">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Quick actions</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">Complete tasks faster</h3>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link href="/staff/add-result" className="rounded-3xl bg-slate-950 px-6 py-7 text-center text-sm font-semibold text-white transition hover:bg-slate-800">
              Add Result
            </Link>
            <Link href="/staff/take-attendance" className="rounded-3xl bg-emerald-500 px-6 py-7 text-center text-sm font-semibold text-white transition hover:bg-emerald-600">
              Take Attendance
            </Link>
            <Link href="/staff/notifications" className="rounded-3xl bg-sky-500 px-6 py-7 text-center text-sm font-semibold text-white transition hover:bg-sky-600">
              Send Notification
            </Link>
            <Link href="/staff/add-books" className="rounded-3xl bg-amber-500 px-6 py-7 text-center text-sm font-semibold text-slate-950 transition hover:bg-amber-600">
              Add Library Book
            </Link>
            <Link href="/staff/admissions" className="sm:col-span-2 rounded-3xl bg-violet-500 px-6 py-7 text-center text-sm font-semibold text-white transition hover:bg-violet-600">
              Review Admissions
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Activity feed</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">Recent admissions</h3>
          </div>
          <div className="mt-8 space-y-4">
            {[
              "New F.A Part 1 application submitted",
              "I.C.S application moved to review",
              "Result entry completed for I.Com batch",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">{item}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">View and manage application details from the admissions queue.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Attendance</p>
          <h3 className="mt-3 text-2xl font-semibold text-slate-900">Subject overview</h3>
          <div className="mt-8 space-y-4">
            {[
              { subject: "I.C.S", percent: 89 },
              { subject: "F.A Part 2", percent: 76 },
              { subject: "I.Com", percent: 92 },
            ].map((item) => (
              <div key={item.subject}>
                <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>{item.subject}</span>
                  <span>{item.percent}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-sky-500" style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Student metrics</p>
          <h3 className="mt-3 text-2xl font-semibold text-slate-900">Class strength</h3>
          <div className="mt-8 grid gap-4">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Active students</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">1,240</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">New registrations</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">68</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Support</p>
          <h3 className="mt-3 text-2xl font-semibold text-slate-900">Admissions team</h3>
          <div className="mt-8 space-y-4">
            {[
              "Admissions approval",
              "Interview scheduling",
              "Student counselling",
            ].map((item) => (
              <div key={item} className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
