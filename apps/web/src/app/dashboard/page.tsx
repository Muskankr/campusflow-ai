
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Compass,
  Target,
  FileText,
  Bookmark,
  Settings,
  Search,
  Bell,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  CircleAlert,
  TrendingUp,
  Menu,
  X,
  GraduationCap,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { opportunities } from "@/lib/opportunities";


const applications = [
  { company: "Microsoft", role: "Software Engineering Intern", status: "Preparing", color: "bg-indigo-50 text-indigo-700" },
  { company: "Google", role: "Student Developer Program", status: "Saved", color: "bg-amber-50 text-amber-700" },
  { company: "Adobe", role: "Product Engineering Intern", status: "In progress", color: "bg-emerald-50 text-emerald-700" },
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard, href: "#overview" },
  { label: "Discover", icon: Compass, href: "#opportunities" },
  { label: "Eligibility AI", icon: Target, href: "#intelligence" },
  { label: "Applications", icon: FileText, href: "#applications" },
  { label: "Saved", icon: Bookmark, href: "#opportunities" },
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] =
  useState<(typeof opportunities)[number] | null>(null);

  const [search, setSearch] = useState("");

  const [studentName, setStudentName] = useState("");
const [course, setCourse] = useState("");
const [studyYear, setStudyYear] = useState("");
const [studentSkills, setStudentSkills] = useState("");
const [profileSaved, setProfileSaved] = useState(false);

const [notificationOpen, setNotificationOpen] = useState(false);
const [readNotifications, setReadNotifications] = useState<string[]>([]);

const notifications = [
  {
    id: "n1",
    title: "Complete your student profile",
    message: "Add your skills to prepare for opportunity matching.",
    time: "Profile reminder",
  },
  {
    id: "n2",
    title: "New demo opportunities available",
    message: "Explore the sample opportunities in your workspace.",
    time: "Workspace update",
  },
  {
    id: "n3",
    title: "Application tracker is ready",
    message: "You can explore the illustrative application statuses.",
    time: "Workspace update",
  },
];

const unreadCount = notifications.filter(
  (item) => !readNotifications.includes(item.id)
).length;

  const [savedIds, setSavedIds] = useState<string[]>([]);

const toggleSaved = (id: string) => {
  setSavedIds((current) =>
    current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id]
  );
};

  const filtered = opportunities.filter((item) => {
  const matchesSearch = `${item.company} ${item.role} ${item.tags.join(" ")}`
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesSaved =
    active !== "Saved" || savedIds.includes(item.id);

  return matchesSearch && matchesSaved;
});

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-800">

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
        menuOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
              <GraduationCap size={23} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight">
                CampusFlow<span className="text-indigo-600">.</span>
              </h1>
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-slate-400">
                Student workspace
              </p>
            </div>
          </Link>
          <button onClick={() => setMenuOpen(false)} className="lg:hidden">
            <X size={21} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[10px] font-extrabold tracking-[2px] text-slate-400">
            WORKSPACE
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActive(item.label);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active === item.label
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                  {item.label === "Discover" && (
                    <span className="ml-auto rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] text-indigo-700">
                      AI
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-9 px-5">
          <p className="mb-4 px-3 text-[10px] font-extrabold tracking-[2px] text-slate-400">
            PREFERENCES
          </p>
          <a href="#profile" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50">
            <Settings size={19} />
            Profile settings
          </a>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-[#17213b] p-5 text-white">
            <Sparkles size={22} className="text-indigo-300" />
            <h3 className="mt-4 text-sm font-bold">Make your next move count.</h3>
            <p className="mt-2 text-xs leading-5 text-slate-300">
              Build your profile to unlock more meaningful eligibility insights.
            </p>
            {!profileSaved && (
  <a
    href="#profile"
    className="mt-4 flex items-center gap-2 text-xs font-bold text-indigo-300"
  >
    Complete profile <ArrowRight size={14} />
  </a>
)}
          </div>
          <Link href="/" className="mt-5 block text-center text-xs font-semibold text-slate-400 hover:text-indigo-600">
            ← Back to homepage
          </Link>
        </div>
      </aside>

      {/* MAIN */}
      <div className="min-h-screen lg:pl-[260px]">

        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="lg:hidden">
              <Menu size={22} />
            </button>
            <div>
              <p className="text-xs text-slate-400">Workspace / Overview</p>
              <p className="text-sm font-bold text-slate-800">Student Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 md:flex">
              <Search size={16} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search opportunities..."
                className="w-44 bg-transparent text-xs outline-none"
              />
              <span className="text-[10px] text-slate-400">Search</span>
            </div>

            <div className="relative">
  <button
    onClick={() => setNotificationOpen((current) => !current)}
    aria-label="Open notifications"
    aria-expanded={notificationOpen}
    className="relative rounded-xl cursor-pointer  border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
  >
    <Bell size={19} />

    {unreadCount > 0 && (
      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
        {unreadCount}
      </span>
    )}
  </button>

  {notificationOpen && (
    <div className="absolute right-0 top-14 z-[100] w-[320px] max-w-[90vw] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-slate-800">Notifications</h3>

        <button
          onClick={() => setNotificationOpen(false)}
          aria-label="Close notifications"
          className="rounded-lg p-1  text-slate-400 hover:bg-slate-100"
        >
          <X size={18} />
        </button>
      </div>

      <p className="mt-1 text-xs text-slate-400">
        {unreadCount} unread notifications
      </p>

      <div className="mt-4 space-y-3">
        {notifications.map((item) => {
          const isRead = readNotifications.includes(item.id);

          return (
            <button
              key={item.id}
              onClick={() =>
                setReadNotifications((current) =>
                  current.includes(item.id)
                    ? current
                    : [...current, item.id]
                )
              }
              className={`w-full rounded-xl p-3 text-left transition ${
                isRead ? "bg-slate-50" : "bg-indigo-50 hover:bg-indigo-100"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-bold text-slate-800">
                  {item.title}
                </p>

                {!isRead && (
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-600" />
                )}
              </div>

              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                {item.message}
              </p>

              <p className="mt-2 text-[10px] text-slate-400">
                {item.time} · {isRead ? "Read" : "Tap to mark as read"}
              </p>
            </button>
          );
        })}
      </div>

      <button
        onClick={() =>
          setReadNotifications(notifications.map((item) => item.id))
        }
        className="mt-4 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-indigo-600 hover:bg-indigo-50"
      >
        Mark all as read
      </button>
    </div>
  )}
</div>

            <a
  href="#profile"
  aria-label="Open student profile"
  title={studentName || "Student profile"}
  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-indigo-100 text-sm font-extrabold text-indigo-700 transition hover:bg-indigo-200"
>
  {profileSaved && studentName
    ? studentName.trim().charAt(0).toUpperCase()
    : "S"}
</a>
          </div>
        </header>

        <main id="overview" className="mx-auto max-w-[1500px] space-y-8 p-5 sm:p-8">

          {/* WELCOME */}
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">
                <Sparkles size={15} />
                YOUR OPPORTUNITY COMMAND CENTER
              </div>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Welcome back, Student!
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Your next opportunity starts with your next informed decision.
              </p>
            </div>

            <a href="#opportunities" className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700">
              Explore opportunities <ArrowUpRight size={17} />
            </a>
          </section>

          {/* METRICS */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Opportunities", value: "24", desc: "Sample workspace data", icon: BriefcaseBusiness, color: "bg-indigo-50 text-indigo-600" },
              { label: "Strong skill overlap", value: "08", desc: "Demo matches, not predictions", icon: Target, color: "bg-emerald-50 text-emerald-600" },
              { label: "Applications", value: "06", desc: "Sample tracked applications", icon: FileText, color: "bg-violet-50 text-violet-600" },
              { label: "Upcoming deadlines", value: "03", desc: "Illustrative deadline count", icon: Clock3, color: "bg-amber-50 text-amber-600" },
            ].map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">{metric.label}</span>
                    <span className={`rounded-xl p-2.5 ${metric.color}`}>
                      <Icon size={20} />
                    </span>
                  </div>
                  <p className="mt-5 text-3xl font-black tracking-tight">{metric.value}</p>
                  <p className="mt-2 text-[10px] text-slate-400">{metric.desc}</p>
                </div>
              );
            })}
          </section>

          {/* AI INTELLIGENCE */}
          <section id="intelligence" className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#192344] to-[#34327a] p-6 text-white shadow-xl sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-indigo-200">
                  <Sparkles size={13} /> ELIGIBILITY INTELLIGENCE
                </div>
                <h3 className="mt-5 text-2xl font-black sm:text-3xl">
                  Understand your eligibility. Not just your score.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                  CampusFlow is designed to compare individual opportunity
                  requirements against your profile and explain matches,
                  gaps and missing information.
                </p>
                <a href="#opportunities" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50">
                  Explore intelligence <ArrowRight size={15} />
                </a>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <p className="text-xs font-bold text-indigo-200">HOW IT WORKS</p>
                <div className="mt-5 space-y-4">
                  {[
                    ["01", "Read opportunity requirements"],
                    ["02", "Compare student profile"],
                    ["03", "Explain matched and missing criteria"],
                  ].map(([n, label]) => (
                    <div key={n} className="flex items-center gap-3">
                      <span className="text-sm font-black text-indigo-300">{n}</span>
                      <span className="text-xs font-medium text-slate-200">{label}</span>
                      <CheckCircle2 size={15} className="ml-auto text-emerald-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* OPPORTUNITIES */}
          <section id="opportunities">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold tracking-[2px] text-indigo-600">
                  DISCOVER YOUR NEXT MOVE
                </p>
                <h3 className="mt-2 text-2xl font-black">Recommended opportunities</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Illustrative sample opportunities — not verified live listings.
                </p>
              </div>
              <span className="text-xs font-bold text-indigo-600">
                {filtered.length} sample results
              </span>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-3">
              {filtered.map((item) => (
                <article key={item.company} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
                  <div className="flex items-start justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black text-white ${item.color}`}>
                      {item.initials}
                    </div>
                    <button
  onClick={() => toggleSaved(item.id)}
  aria-label={
    savedIds.includes(item.id)
      ? `Unsave ${item.company} opportunity`
      : `Save ${item.company} opportunity`
  }
  aria-pressed={savedIds.includes(item.id)}
  className={`rounded-lg border p-2 transition ${
    savedIds.includes(item.id)
      ? "border-indigo-200 bg-indigo-50 text-indigo-600"
      : "border-slate-200 text-slate-400 hover:text-indigo-600"
  }`}
>
  <Bookmark
    size={17}
    fill={savedIds.includes(item.id) ? "currentColor" : "none"}
  />
</button>
                  </div>

                  <p className="mt-5 text-xs font-bold text-indigo-600">{item.company}</p>
                  <h4 className="mt-1 text-base font-extrabold">{item.role}</h4>
                  <p className="mt-2 text-xs text-slate-400">{item.location}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      {item.status === "Matched" ? (
                        <CheckCircle2 size={15} className="text-emerald-600" />
                      ) : (
                        <CircleAlert size={15} className="text-amber-600" />
                      )}
                      {item.match}
                    </div>
                    <p className="mt-2 text-[10px] text-slate-400">
                      Illustrative status, not an actual eligibility assessment.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-[10px] font-medium text-slate-400">{item.deadline}</span>
                    <button
  onClick={() => setSelectedOpportunity(item)}
  className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
>
  View details <ChevronRight size={15} />
</button>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <Search className="mx-auto text-slate-400" />
                <p className="mt-3 font-bold">No matching sample opportunities</p>
                <p className="mt-2 text-xs text-slate-400">Try another search term.</p>
              </div>
            )}
          </section>

          {/* APPLICATIONS */}
          <section id="applications" className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black">Application tracker</h3>
                  <p className="mt-1 text-xs text-slate-400">Illustrative sample application statuses</p>
                </div>
                <TrendingUp className="text-indigo-600" size={22} />
              </div>

              <div className="mt-6 space-y-4">
                {applications.map((app) => (
                  <div key={app.company} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
                    <div>
                      <p className="text-sm font-bold">{app.company}</p>
                      <p className="mt-1 text-xs text-slate-400">{app.role}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${app.color}`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Clock3 size={19} className="text-indigo-600" />
                <h3 className="text-lg font-black">Deadline planner</h3>
              </div>
              <p className="mt-1 text-xs text-slate-400">Illustrative dates for interface preview</p>

              <div className="mt-6 space-y-5">
                {[
                  ["15", "December", "Microsoft · Sample deadline"],
                  ["20", "December", "Google · Sample deadline"],
                  ["28", "December", "Adobe · Sample deadline"],
                ].map(([day, month, label]) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-12 rounded-xl bg-indigo-50 py-2 text-center">
                      <p className="text-lg font-black text-indigo-700">{day}</p>
                      <p className="text-[9px] font-bold text-indigo-500">{month}</p>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>


{/* OPPORTUNITY DETAILS MODAL */}
{selectedOpportunity && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    onClick={() => setSelectedOpportunity(null)}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="opportunity-title"
      className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Opportunity details
          </p>
          <h3
            id="opportunity-title"
            className="mt-2 text-2xl font-black text-slate-900"
          >
            {selectedOpportunity.role}
          </h3>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            {selectedOpportunity.company}
          </p>
        </div>

        <button
          onClick={() => setSelectedOpportunity(null)}
          aria-label="Close opportunity details"
          className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
        >
          <X size={20} />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-400">Opportunity type</p>
          <p className="mt-1 text-sm font-bold">{selectedOpportunity.type}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-400">Location</p>
          <p className="mt-1 text-sm font-bold">{selectedOpportunity.location}</p>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-bold text-slate-800">Relevant skills</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedOpportunity.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 p-4">
        <p className="text-xs text-slate-400">Illustrative deadline</p>
        <p className="mt-1 text-sm font-bold text-slate-800">
          {selectedOpportunity.deadline}
        </p>
      </div>

      <div className="mt-5 rounded-xl bg-amber-50 p-4">
        <p className="text-xs font-bold text-amber-800">
          Demo opportunity
        </p>
        <p className="mt-1 text-xs leading-5 text-amber-700">
          This is illustrative sample data for the CampusFlow prototype.
          It is not a verified live vacancy. Application links and eligibility
          information have not yet been verified.
        </p>
      </div>

      <button
        onClick={() => setSelectedOpportunity(null)}
        className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
      >
        Close details
      </button>
    </div>
  </div>
)}


          
{/* STUDENT PROFILE */}
<section id="profile" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div className="flex items-center gap-3">
    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
      <GraduationCap size={22} />
    </div>
    <div>
      <h3 className="font-black">Your student profile</h3>
      <p className="mt-1 text-xs text-slate-400">
        Add your academic details and skills to prepare for eligibility matching.
      </p>
    </div>
  </div>

  <form
    className="mt-6 grid gap-5 sm:grid-cols-2"
    onSubmit={(e) => {
      e.preventDefault();
      setProfileSaved(true);
    }}
  >
    <div>
      <label className="mb-2 block text-xs font-bold text-slate-600">
        Full name
      </label>
      <input
        value={studentName}
        onChange={(e) => {
          setStudentName(e.target.value);
          setProfileSaved(false);
        }}
        required
        placeholder="Enter your full name"
        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-xs font-bold text-slate-600">
        Course / Degree
      </label>
      <input
        value={course}
        onChange={(e) => {
          setCourse(e.target.value);
          setProfileSaved(false);
        }}
        required
        placeholder="e.g. B.Tech CSE (AI & ML)"
        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-xs font-bold text-slate-600">
        Current year of study
      </label>
      <select
        value={studyYear}
        onChange={(e) => {
          setStudyYear(e.target.value);
          setProfileSaved(false);
        }}
        required
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
      >
        <option value="">Select your year</option>
        <option value="1st Year">1st Year</option>
        <option value="2nd Year">2nd Year</option>
        <option value="3rd Year">3rd Year</option>
        <option value="4th Year">4th Year</option>
      </select>
    </div>

    <div>
      <label className="mb-2 block text-xs font-bold text-slate-600">
        Skills
      </label>
      <input
        value={studentSkills}
        onChange={(e) => {
          setStudentSkills(e.target.value);
          setProfileSaved(false);
        }}
        placeholder="Python, C++, React, SQL"
        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
      />
      <p className="mt-1 text-[10px] text-slate-400">
        Separate skills using commas.
      </p>
    </div>

    <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
      <button
        type="submit"
        className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
      >
        Save profile
      </button>

      {profileSaved && (
        <span className="text-sm font-semibold text-emerald-600">
          Profile saved for this session!
        </span>
      )}
    </div>
  </form>

  {profileSaved && (
    <div className="mt-6 rounded-xl bg-indigo-50 p-4">
      <p className="text-sm font-bold text-indigo-800">
        {studentName}
      </p>
      <p className="mt-1 text-xs text-indigo-600">
        {course} · {studyYear}
      </p>
      <p className="mt-2 text-xs text-slate-600">
        Skills: {studentSkills || "Not provided"}
      </p>
    </div>
  )}
</section>


          <footer className="flex flex-wrap justify-between gap-3 border-t border-slate-200 py-6 text-[10px] text-slate-400">
            <span>CampusFlow AI · Student Workspace</span>
            <span>Prototype preview · Sample data only</span>
          </footer>

        </main>
      </div>
    </div>
  );
}