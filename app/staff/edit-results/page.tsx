import Link from "next/link";

export default function StaffEditResultsPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Academic Management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Edit student results</h1>
          </div>
          <Link href="/staff" className="rounded-full border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Back to Dashboard
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Update result entries when student marks need correction.</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">This section will show the latest grade records for review.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
