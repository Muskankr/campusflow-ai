
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
  Clock3,
  Menu,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Explainable Eligibility",
    description:
      "Understand exactly why you match an opportunity, which requirements you meet, and what you still need.",
    tag: "INTELLIGENCE ENGINE",
  },
  {
    icon: BrainCircuit,
    title: "AI Application Copilot",
    description:
      "Generate personalized application drafts and actionable preparation checklists using your actual profile.",
    tag: "AI-POWERED",
  },
  {
    icon: ShieldCheck,
    title: "Verified Opportunities",
    description:
      "Explore structured opportunities with source links, verification status and transparent requirements.",
    tag: "TRUST & SAFETY",
  },
  {
    icon: Clock3,
    title: "Deadline Intelligence",
    description:
      "Keep applications organized and stay informed about important upcoming deadlines.",
    tag: "SMART TRACKING",
  },
];

const steps = [
  ["01", "Build your profile", "Add your education, skills, projects and achievements."],
  ["02", "Discover opportunities", "Explore structured opportunities relevant to your goals."],
  ["03", "Understand your eligibility", "Get transparent requirement-by-requirement explanations."],
  ["04", "Prepare and apply", "Create application drafts and track your progress."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fafbff] text-[#17213b]">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <GraduationCap size={23} />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight">
                CampusFlow<span className="text-indigo-600">.</span>
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[2px] text-slate-400">
                Opportunity Intelligence
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-indigo-600">Features</a>
            <a href="#how-it-works" className="transition hover:text-indigo-600">How it works</a>
            <a href="#why-campusflow" className="transition hover:text-indigo-600">Our approach</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden text-sm font-semibold text-slate-600 hover:text-indigo-600 sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Explore platform <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 lg:px-10 lg:pb-28 lg:pt-28">
        <div className="pointer-events-none absolute -right-48 -top-40 h-[550px] w-[550px] rounded-full bg-indigo-100/60 blur-[110px]" />
        <div className="pointer-events-none absolute -left-48 top-60 h-72 w-72 rounded-full bg-violet-100/60 blur-[100px]" />

        <div className="relative grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm">
              <Sparkles size={14} />
              INTELLIGENCE FOR YOUR NEXT OPPORTUNITY
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-[-2.5px] text-[#17213b] sm:text-6xl lg:text-[68px]">
              Your next big
              <span className="block text-indigo-600">opportunity</span>
              starts here.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              Discover meaningful opportunities, understand your eligibility
              and prepare smarter applications with explainable AI assistance.
              Everything you need to move forward, in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="group flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Get started <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50"
              >
                Discover how it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-500" />
                Explainable matching
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-500" />
                Transparent requirements
              </span>
            </div>
          </div>

          {/* PRODUCT PREVIEW */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-indigo-100 via-violet-100 to-blue-100 opacity-70 blur-2xl" />

            <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-5 shadow-2xl shadow-indigo-100/70 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-semibold text-slate-400">STUDENT WORKSPACE</p>
                  <h3 className="mt-1 text-lg font-extrabold">Opportunity overview</h3>
                </div>
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <BrainCircuit size={22} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-indigo-50 p-4">
                  <Target size={19} className="text-indigo-600" />
                  <p className="mt-4 text-2xl font-black">AI</p>
                  <p className="mt-1 text-xs text-slate-500">Eligibility insights</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <BriefcaseBusiness size={19} className="text-emerald-600" />
                  <p className="mt-4 text-2xl font-black">Smart</p>
                  <p className="mt-1 text-xs text-slate-500">Opportunity discovery</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Eligibility insights</p>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold text-indigo-600">
                    SAMPLE PREVIEW
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    ["Technical skills", "Matched"],
                    ["Education requirements", "Matched"],
                    ["Experience requirements", "Needs review"],
                  ].map(([name, status]) => (
                    <div key={name} className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-600">{name}</span>
                      <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        status === "Matched"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                  Your requirements are evaluated individually, with explanations
                  and missing-information alerts.
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#17213b] p-4 text-white">
                <Sparkles size={19} className="text-indigo-300" />
                <div>
                  <p className="text-xs font-bold">Intelligence, not guesswork.</p>
                  <p className="mt-1 text-[10px] text-slate-300">
                    A transparent approach to opportunity discovery.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">Transparent by design</p>
                <p className="text-[10px] text-slate-400">Source-linked opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section id="why-campusflow" className="border-y border-slate-200 bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 text-center sm:grid-cols-3 lg:px-10">
          {[
            ["Discover", "Find relevant opportunities"],
            ["Understand", "Know where you stand"],
            ["Progress", "Manage your applications"],
          ].map(([title, desc]) => (
            <div key={title}>
              <p className="text-xl font-black text-indigo-600">{title}</p>
              <p className="mt-2 text-sm text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-[3px] text-indigo-600">BUILT FOR YOUR NEXT MOVE</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            More than an opportunity portal.
          </h2>
          <p className="mt-5 leading-8 text-slate-500">
            A connected intelligence layer that helps students and placement
            teams make more informed decisions.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-indigo-50 p-4 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={25} />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-slate-400">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-extrabold">{feature.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-indigo-600">
                  Explore capability <ArrowUpRight size={16} />
                </div>
                <span className="mt-5 block text-xs font-bold text-slate-300">
                  0{index + 1}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-[#17213b] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[3px] text-indigo-300">YOUR JOURNEY</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              From discovery to application.
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              A structured journey that transforms opportunity discovery
              into a more informed application process.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <div key={number} className="border-t border-slate-700 pt-7">
                <p className="text-4xl font-black text-indigo-400">{number}</p>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-indigo-600 px-8 py-16 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute -right-20 -top-36 h-80 w-80 rounded-full border-[50px] border-white/10" />
          <div className="relative">
            <Zap size={30} className="mx-auto text-indigo-200" />
            <h2 className="mt-6 text-3xl font-black sm:text-5xl">
              Your next opportunity is waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
              Start exploring a smarter way to discover, understand
              and manage opportunities.
            </p>
            <Link
              href="/dashboard"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1"
            >
              Explore CampusFlow <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-xs text-slate-400 sm:flex-row lg:px-10">
          <p className="font-bold text-slate-700">CampusFlow AI © 2026</p>
          <p>Discover smarter. Apply confidently. Stay ahead.</p>
          <p>Built for better opportunity intelligence.</p>
        </div>
      </footer>
    </main>
  );
}