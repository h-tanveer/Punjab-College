import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xl font-semibold tracking-tight text-slate-900">Punjab College</p>
            <p className="text-sm text-slate-500">Inspiring leaders and scholars since 1985</p>
          </div>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
            <a href="#about" className="transition hover:text-slate-900">About</a>
            <a href="#programs" className="transition hover:text-slate-900">Programs</a>
            <a href="#admissions" className="transition hover:text-slate-900">Admissions</a>
            <a href="#campus" className="transition hover:text-slate-900">Campus Life</a>
            <a href="#contact" className="transition hover:text-slate-900">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/admission"
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Apply Now
            </Link>
            <a
              href="#contact"
              className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Visit Us
            </a>
            <Link
              href="/login"
              className="rounded-full border border-slate-300 bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.12),_transparent_40%),linear-gradient(180deg,#ffffff,rgba(241,245,249,0.86))]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-200">
                Welcome to Punjab College
              </div>
              <div className="space-y-6">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  A modern college experience rooted in academic excellence and community impact.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                  Punjab College offers industry-aligned programs, experienced faculty, and a vibrant campus for students who want to build strong careers and lead with integrity.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link
                  href="/admission"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Start Your Application
                </Link>
                <a
                  href="#programs"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Explore Programs
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold text-slate-900">70+</p>
                  <p className="mt-2 text-sm text-slate-500">Academic programs</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold text-slate-900">1200+</p>
                  <p className="mt-2 text-sm text-slate-500">Students enrolled</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold text-slate-900">95%</p>
                  <p className="mt-2 text-sm text-slate-500">Placement success rate</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/70 sm:p-10">
              <div className="rounded-3xl bg-slate-950/95 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Admissions Open</p>
                <h2 className="mt-4 text-2xl font-semibold">Fall 2026 intake</h2>
                <p className="mt-3 text-sm leading-6 text-slate-200">
                  Apply now for undergraduate, diploma, and professional certificate programs across engineering, business, arts, and sciences.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-800/90 px-4 py-4">
                    <p className="text-sm text-slate-300">Last date</p>
                    <p className="mt-2 text-lg font-semibold">30 Aug 2026</p>
                  </div>
                  <div className="rounded-2xl bg-slate-800/90 px-4 py-4">
                    <p className="text-sm text-slate-300">Campus tours</p>
                    <p className="mt-2 text-lg font-semibold">Daily at 10 AM</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Faculty</p>
                  <p className="mt-4 text-lg font-semibold text-slate-900">Industry experts</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">Experienced faculty members mentor every student with career-oriented guidance.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Campus</p>
                  <p className="mt-4 text-lg font-semibold text-slate-900">Modern facilities</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">Labs, libraries, auditorium and sports infrastructure designed for active learning.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">About Punjab College</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">A trusted college for academic success and strong community values.</h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">Punjab College delivers a balanced education with focused career development, real-world internships, and a supportive student experience. Our alumni work in top organizations and continue to contribute to social progress.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">Student success</p>
              <p className="mt-4 text-xl font-semibold text-slate-900">Personal coaching and placement support for every student.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">Reputation</p>
              <p className="mt-4 text-xl font-semibold text-slate-900">Recognized for quality education across Punjab and neighboring regions.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="border-t border-slate-200 bg-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">Programs</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Programs designed for today's goals.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Engineering</p>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Computer Science</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Software development, AI, networking and modern computing foundations for future technologists.</p>
            </article>
            <article className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Management</p>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Business Administration</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Leadership, finance, marketing and entrepreneurship training for ambitious business students.</p>
            </article>
            <article className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Humanities</p>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Social Sciences</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Communication, research, and policy-focused programs for thoughtful, socially engaged students.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="admissions" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">Admissions</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Simple steps to join Punjab College.</h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">Review eligibility, submit your application online, and schedule a campus visit. Our admissions team is ready to support you from inquiry through enrollment.</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Contact Admissions
              </a>
              <a href="#programs" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                View Full Catalog
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-slate-500">Next intake</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">Fall 2026</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-5">
                  <p className="text-sm text-slate-500">Application deadline</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">30 Aug 2026</p>
                </div>
                <div className="rounded-3xl bg-white p-5">
                  <p className="text-sm text-slate-500">Interview schedule</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">First week of Sept</p>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-600">Support</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Our admissions advisors answer questions, review applications, and help you find the right pathway.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="campus" className="border-t border-slate-200 bg-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">Campus Life</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">A safe, supportive campus with student-led energy.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">From clubs and sports to research labs and mentorship programs, Punjab College fosters a strong sense of belonging and academic growth.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Campus clubs</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">Choose from student clubs for arts, technology, debate, and community service.</p>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Sports & wellness</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">Fitness facilities, indoor courts, and wellness programs support healthy student life.</p>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Student support</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">Academic advising, career counseling, and tutoring services are available year-round.</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-5">
              <p className="text-xl font-semibold text-white">Get in touch with Punjab College</p>
              <p className="max-w-xl text-sm leading-7 text-slate-300">Visit campus, speak with our admissions team, or request program information. We are here to help every prospective student take the next step.</p>
            </div>
            <div className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-lg shadow-slate-950/40">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Location</p>
                <p className="mt-3 text-base leading-7 text-slate-200">123 College Avenue, Lahore, Punjab, Pakistan</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Phone</p>
                <p className="mt-3 text-base leading-7 text-slate-200">+92 42 1234 5678</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Email</p>
                <p className="mt-3 text-base leading-7 text-slate-200">admissions@punjabcollege.edu.pk</p>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-800 pt-8 text-sm text-slate-500">© 2026 Punjab College. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
