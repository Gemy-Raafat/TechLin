import { useState } from "react";
import {
  LayoutDashboard, BookOpen, Users, BarChart2, Upload, Settings, LogOut,
  Bell, Search, ChevronRight, ChevronDown, Play, Download, CheckCircle,
  Circle, Plus, X, Edit2, Trash2, Filter, GraduationCap, Building2,
  TrendingUp, Award, Clock, FileText, Video, Menu, ArrowLeft, Eye,
  UserPlus, BookMarked, Star, AlertCircle
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

// ─── Types ─────────────────────────────────────────────────────────────────
type Role = "admin" | "student";
type View =
  | "login" | "signup"
  | "admin-dashboard" | "admin-users" | "admin-courses" | "admin-analytics"
  | "student-dashboard" | "student-courses" | "course-view" | "explore";

interface Course {
  id: string;
  title: string;
  instructor: string;
  university: string;
  department: string;
  enrolled: number;
  completion: number;
  duration: string;
  rating: number;
  image: string;
  description: string;
  sections: Section[];
  progress?: number;
}

interface Section {
  id: string;
  week: string;
  title: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: "video" | "pdf";
  done?: boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor";
  enrolled: number;
  joinDate: string;
  status: "active" | "inactive";
  avatar: string;
}

// ─── Data ───────────────────────────────────────────────────────────────────
const COURSES: Course[] = [
  {
    id: "c1",
    title: "Introduction to Machine Learning",
    instructor: "Dr. Sarah Chen",
    university: "MIT",
    department: "Computer Science",
    enrolled: 1240,
    completion: 78,
    duration: "12 weeks",
    rating: 4.8,
    image: "photo-1620712943543-bcc4688e7485",
    description:
      "A comprehensive introduction to the theory and practical applications of machine learning algorithms, covering supervised, unsupervised, and reinforcement learning paradigms.",
    sections: [
      {
        id: "s1",
        week: "Week 1",
        title: "Foundations of ML",
        lessons: [
          { id: "l1", title: "What is Machine Learning?", duration: "18:24", type: "video", done: true },
          { id: "l2", title: "Types of Learning Paradigms", duration: "22:10", type: "video", done: true },
          { id: "l3", title: "Course Readings — Chapter 1", duration: "PDF", type: "pdf", done: true },
        ],
      },
      {
        id: "s2",
        week: "Week 2",
        title: "Linear Regression",
        lessons: [
          { id: "l4", title: "Simple Linear Regression", duration: "25:45", type: "video", done: true },
          { id: "l5", title: "Multiple Regression & Regularization", duration: "31:02", type: "video", done: false },
          { id: "l6", title: "Lab Notebook — Regression", duration: "PDF", type: "pdf", done: false },
        ],
      },
      {
        id: "s3",
        week: "Week 3",
        title: "Classification Algorithms",
        lessons: [
          { id: "l7", title: "Logistic Regression Deep Dive", duration: "28:33", type: "video", done: false },
          { id: "l8", title: "Decision Trees & Random Forests", duration: "35:17", type: "video", done: false },
        ],
      },
      {
        id: "s4",
        week: "Week 4",
        title: "Neural Networks",
        lessons: [
          { id: "l9", title: "Perceptrons & Activation Functions", duration: "30:00", type: "video", done: false },
          { id: "l10", title: "Backpropagation Explained", duration: "42:15", type: "video", done: false },
        ],
      },
    ],
    progress: 55,
  },
  {
    id: "c2",
    title: "Advanced Structural Engineering",
    instructor: "Prof. James Okafor",
    university: "Stanford",
    department: "Engineering",
    enrolled: 890,
    completion: 62,
    duration: "10 weeks",
    rating: 4.6,
    image: "photo-1504307651254-35680f356dfd",
    description:
      "Covers advanced topics in structural analysis, load combinations, finite element methods, and seismic design for civil engineering professionals.",
    sections: [
      {
        id: "s1",
        week: "Week 1",
        title: "Review of Structural Mechanics",
        lessons: [
          { id: "l1", title: "Stress & Strain Fundamentals", duration: "20:00", type: "video", done: true },
          { id: "l2", title: "Structural Reference Manual", duration: "PDF", type: "pdf", done: false },
        ],
      },
      {
        id: "s2",
        week: "Week 2",
        title: "Finite Element Analysis",
        lessons: [
          { id: "l3", title: "Introduction to FEA", duration: "27:30", type: "video", done: false },
          { id: "l4", title: "Meshing & Boundary Conditions", duration: "33:15", type: "video", done: false },
        ],
      },
    ],
    progress: 30,
  },
  {
    id: "c3",
    title: "Behavioral Economics & Decision Theory",
    instructor: "Dr. Amara Diallo",
    university: "Harvard",
    department: "Economics",
    enrolled: 2100,
    completion: 91,
    duration: "8 weeks",
    rating: 4.9,
    image: "photo-1611532736597-de2d4265fba3",
    description:
      "Explores the psychology behind economic decisions, cognitive biases, nudge theory, and applications in policy design and market behavior.",
    sections: [
      {
        id: "s1",
        week: "Week 1",
        title: "Rationality & Its Limits",
        lessons: [
          { id: "l1", title: "The Rational Agent Model", duration: "16:40", type: "video", done: true },
          { id: "l2", title: "Cognitive Biases Overview", duration: "24:55", type: "video", done: true },
        ],
      },
      {
        id: "s2",
        week: "Week 2",
        title: "Prospect Theory",
        lessons: [
          { id: "l3", title: "Kahneman & Tversky", duration: "29:10", type: "video", done: true },
          { id: "l4", title: "Risk & Loss Aversion", duration: "22:00", type: "video", done: false },
        ],
      },
    ],
    progress: 75,
  },
  {
    id: "c4",
    title: "Modern Web Development with React",
    instructor: "Eng. Lucia Fernandez",
    university: "UC Berkeley",
    department: "Computer Science",
    enrolled: 3400,
    completion: 85,
    duration: "14 weeks",
    rating: 4.7,
    image: "photo-1461749280684-dccba630e2f6",
    description:
      "A project-based course covering React 18, TypeScript, state management, testing strategies, and deployment pipelines for modern full-stack web apps.",
    sections: [
      {
        id: "s1",
        week: "Week 1",
        title: "React Fundamentals",
        lessons: [
          { id: "l1", title: "JSX & Component Model", duration: "19:30", type: "video", done: false },
          { id: "l2", title: "Props, State & Lifecycle", duration: "26:00", type: "video", done: false },
        ],
      },
    ],
    progress: 10,
  },
];

const USERS: User[] = [
  { id: "u1", name: "Marcus Osei", email: "m.osei@mit.edu", role: "student", enrolled: 3, joinDate: "Jan 12, 2025", status: "active", avatar: "photo-1507003211169-0a1dd7228f2d" },
  { id: "u2", name: "Priya Nambiar", email: "p.nambiar@stanford.edu", role: "student", enrolled: 2, joinDate: "Feb 3, 2025", status: "active", avatar: "photo-1494790108377-be9c29b29330" },
  { id: "u3", name: "Dr. Sarah Chen", email: "s.chen@mit.edu", role: "instructor", enrolled: 0, joinDate: "Sep 1, 2024", status: "active", avatar: "photo-1580489944761-15a19d654956" },
  { id: "u4", name: "Leon Brückmann", email: "l.bruckmann@harvard.edu", role: "student", enrolled: 4, joinDate: "Mar 20, 2025", status: "inactive", avatar: "photo-1472099645785-5658abf4ff4e" },
  { id: "u5", name: "Prof. James Okafor", email: "j.okafor@stanford.edu", role: "instructor", enrolled: 0, joinDate: "Aug 15, 2024", status: "active", avatar: "photo-1500648767791-00dcc994a43e" },
  { id: "u6", name: "Yuki Tanaka", email: "y.tanaka@berkeley.edu", role: "student", enrolled: 1, joinDate: "Apr 5, 2025", status: "active", avatar: "photo-1544005313-94ddf0286df2" },
];

const analyticsData = [
  { month: "Jan", users: 820, completions: 310 },
  { month: "Feb", users: 940, completions: 380 },
  { month: "Mar", users: 1100, completions: 450 },
  { month: "Apr", users: 1050, completions: 520 },
  { month: "May", users: 1340, completions: 610 },
  { month: "Jun", users: 1580, completions: 740 },
];

const deptData = [
  { name: "Computer Science", value: 42 },
  { name: "Engineering", value: 24 },
  { name: "Economics", value: 19 },
  { name: "Business", value: 15 },
];

const DEPT_COLORS = ["#2563eb", "#10b981", "#f59e0b", "#8b5cf6"];
const DEPARTMENTS = ["All", "Computer Science", "Engineering", "Economics", "Business"];
const UNIVERSITIES = ["All", "MIT", "Stanford", "Harvard", "UC Berkeley"];

// ─── Helpers ────────────────────────────────────────────────────────────────
function Avatar({ src, name, size = "md" }: { src: string; name: string; size?: "sm" | "md" | "lg" }) {
  const sz = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-12 h-12" : "w-10 h-10";
  return (
    <img
      src={`https://images.unsplash.com/${src}?w=80&h=80&fit=crop&auto=format`}
      alt={name}
      className={`${sz} rounded-full object-cover ring-2 ring-white`}
    />
  );
}

function ProgressBar({ value, color = "bg-blue-600" }: { value: number; color?: string }) {
  return (
    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all duration-700`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function StatCard({ icon: Icon, label, value, delta }: { icon: any; label: string; value: string; delta?: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-blue-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-slate-900 mt-0.5">{value}</p>
        {delta && <p className="text-xs text-emerald-600 mt-1 font-medium">{delta}</p>}
      </div>
    </div>
  );
}

function CourseCard({ course, onEnroll, enrolled }: { course: Course; onEnroll?: () => void; enrolled?: boolean }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative h-40 bg-blue-50 overflow-hidden">
        <img
          src={`https://images.unsplash.com/${course.image}?w=400&h=200&fit=crop&auto=format`}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute bottom-2 left-3 text-xs text-white font-medium bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full">
          {course.department}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-sm font-semibold text-slate-900 leading-tight">{course.title}</h3>
          <span className="flex items-center gap-0.5 text-xs text-amber-500 font-semibold flex-shrink-0">
            <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
            {course.rating}
          </span>
        </div>
        <p className="text-xs text-slate-500 mb-3">
          {course.instructor} · {course.university}
        </p>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {course.enrolled.toLocaleString()}
          </span>
        </div>
        {enrolled && course.progress !== undefined && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Progress</span>
              <span>{course.progress}%</span>
            </div>
            <ProgressBar value={course.progress} />
          </div>
        )}
        {onEnroll && (
          <button
            onClick={onEnroll}
            className="w-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-colors"
          >
            {enrolled ? "Continue Learning" : "Enroll Now"}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
function AdminSidebar({ active, onNav }: { active: View; onNav: (v: View) => void }) {
  const items = [
    { icon: LayoutDashboard, label: "Dashboard", view: "admin-dashboard" as View },
    { icon: Users, label: "Users", view: "admin-users" as View },
    { icon: BookOpen, label: "Courses", view: "admin-courses" as View },
    { icon: BarChart2, label: "Analytics", view: "admin-analytics" as View },
    { icon: Settings, label: "Settings", view: "admin-dashboard" as View },
  ];
  return (
    <aside className="w-60 bg-[#1a3a6b] flex flex-col min-h-screen flex-shrink-0">
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-none">UniLearn</p>
            <p className="text-[10px] text-blue-300 mt-0.5">Admin Portal</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {items.map(({ icon: Icon, label, view }) => (
          <button
            key={view + label}
            onClick={() => onNav(view)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              active === view
                ? "bg-blue-600 text-white"
                : "text-blue-100/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 mb-1">
          <Avatar src="photo-1472099645785-5658abf4ff4e" name="Admin" size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Admin User</p>
            <p className="text-[10px] text-blue-300 truncate">admin@unilearn.edu</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-blue-200/70 hover:text-white hover:bg-white/10 transition-colors">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}

function StudentSidebar({ active, onNav }: { active: View; onNav: (v: View) => void }) {
  const items = [
    { icon: LayoutDashboard, label: "Dashboard", view: "student-dashboard" as View },
    { icon: BookOpen, label: "My Courses", view: "student-courses" as View },
    { icon: Search, label: "Explore", view: "explore" as View },
    { icon: Award, label: "Achievements", view: "student-dashboard" as View },
    { icon: Settings, label: "Settings", view: "student-dashboard" as View },
  ];
  return (
    <aside className="w-60 bg-[#1a3a6b] flex flex-col min-h-screen flex-shrink-0">
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-none">UniLearn</p>
            <p className="text-[10px] text-blue-300 mt-0.5">Student Portal</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {items.map(({ icon: Icon, label, view }) => (
          <button
            key={view + label}
            onClick={() => onNav(view)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              active === view
                ? "bg-blue-600 text-white"
                : "text-blue-100/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 mb-1">
          <Avatar src="photo-1507003211169-0a1dd7228f2d" name="Student" size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Marcus Osei</p>
            <p className="text-[10px] text-blue-300 truncate">m.osei@mit.edu</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-blue-200/70 hover:text-white hover:bg-white/10 transition-colors">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}

// ─── Topbar ──────────────────────────────────────────────────────────────────
function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="h-14 px-6 bg-white border-b border-slate-200 flex items-center justify-between flex-shrink-0">
      <div>
        <h1 className="text-base font-semibold text-slate-900 leading-none">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            placeholder="Search..."
            className="pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg w-48 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
          />
        </div>
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors">
          <Bell className="w-4 h-4 text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-600 rounded-full" />
        </button>
      </div>
    </header>
  );
}

// ─── Auth Pages ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin, onSwitch }: { onLogin: (role: Role) => void; onSwitch: () => void }) {
  const [role, setRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-[#1a3a6b] flex">
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 bg-gradient-to-br from-[#1a3a6b] to-[#0d2248] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-white"
              style={{
                width: `${(i + 1) * 120}px`,
                height: `${(i + 1) * 120}px`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
              }}
            />
          ))}
        </div>
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white" style={{ fontFamily: "'Roboto Slab', serif" }}>
            UniLearn
          </span>
        </div>
        <div className="relative">
          <p className="text-4xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Roboto Slab', serif" }}>
            The world-class<br />learning platform<br />for universities.
          </p>
          <p className="text-blue-200 text-sm leading-relaxed">
            Access 500+ courses from top institutions. Learn from world-class instructors, track your progress, and earn recognized certificates.
          </p>
          <div className="flex items-center gap-6 mt-8">
            {[["500+", "Courses"], ["120K+", "Students"], ["98%", "Satisfaction"]].map(([v, l]) => (
              <div key={l}>
                <p className="text-xl font-bold text-white">{v}</p>
                <p className="text-xs text-blue-300">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div />
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#1a3a6b] text-lg" style={{ fontFamily: "'Roboto Slab', serif" }}>
              UniLearn
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1" style={{ fontFamily: "'Roboto Slab', serif" }}>
            Welcome back
          </h2>
          <p className="text-sm text-slate-500 mb-6">Sign in to continue your learning journey</p>

          <div className="flex gap-2 p-1 bg-slate-200 rounded-lg mb-6">
            {(["student", "admin"] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
                  role === r ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === "admin" ? "admin@unilearn.edu" : "student@university.edu"}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                <input type="checkbox" className="rounded" /> Remember me
              </label>
              <button className="text-blue-600 hover:underline font-medium">Forgot password?</button>
            </div>
            <button
              onClick={() => onLogin(role)}
              className="w-full py-2.5 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Sign In as {role === "admin" ? "Administrator" : "Student"}
            </button>
          </div>
          <p className="text-center text-xs text-slate-500 mt-6">
            {"Don't have an account? "}
            <button onClick={onSwitch} className="text-blue-600 hover:underline font-semibold">
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function SignupPage({ onBack }: { onBack: () => void }) {
  const [role, setRole] = useState<Role>("student");
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to login
        </button>
        <h2 className="text-2xl font-bold text-slate-900 mb-1" style={{ fontFamily: "'Roboto Slab', serif" }}>
          Create account
        </h2>
        <p className="text-sm text-slate-500 mb-6">Join 120,000+ learners on UniLearn</p>

        <div className="flex gap-2 p-1 bg-slate-200 rounded-lg mb-6">
          {(["student", "admin"] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
                role === r ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">First name</label>
              <input
                placeholder="Marcus"
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">Last name</label>
              <input
                placeholder="Osei"
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Institutional email</label>
            <input
              type="email"
              placeholder="you@university.edu"
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">University</label>
            <select className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600">
              <option>MIT</option>
              <option>Stanford</option>
              <option>Harvard</option>
              <option>UC Berkeley</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Password</label>
            <input
              type="password"
              placeholder="Min. 8 characters"
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <button
            onClick={onBack}
            className="w-full py-2.5 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create {role === "admin" ? "Admin" : "Student"} Account
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Users" value="7,284" delta="↑ 12% this month" />
        <StatCard icon={BookOpen} label="Active Courses" value="124" delta="↑ 3 new this week" />
        <StatCard icon={TrendingUp} label="Avg Completion" value="76%" delta="↑ 4% vs last month" />
        <StatCard icon={Award} label="Certificates Issued" value="3,891" delta="↑ 8% this month" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">User Growth & Completions</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={analyticsData}>
              <defs>
                <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gComp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#5a6a80" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#5a6a80" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid rgba(0,0,0,0.1)" }} />
              <Area type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={2} fill="url(#gUsers)" name="Users" />
              <Area type="monotone" dataKey="completions" stroke="#10b981" strokeWidth={2} fill="url(#gComp)" name="Completions" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Enrollment by Department</h3>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={deptData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {deptData.map((_, i) => <Cell key={i} fill={DEPT_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {deptData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: DEPT_COLORS[i] }} />
                  <span className="text-slate-500">{d.name}</span>
                </div>
                <span className="font-semibold text-slate-900">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { user: "Priya Nambiar", action: "completed", target: "Week 3 — Machine Learning", time: "2 min ago", avatar: "photo-1494790108377-be9c29b29330" },
            { user: "Leon Brückmann", action: "enrolled in", target: "Advanced Structural Engineering", time: "14 min ago", avatar: "photo-1472099645785-5658abf4ff4e" },
            { user: "Yuki Tanaka", action: "submitted assignment for", target: "Behavioral Economics", time: "1 hr ago", avatar: "photo-1544005313-94ddf0286df2" },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3 text-xs">
              <Avatar src={a.avatar} name={a.user} size="sm" />
              <p className="flex-1 text-slate-500">
                <span className="font-semibold text-slate-900">{a.user}</span> {a.action}{" "}
                <span className="text-blue-600 font-medium">{a.target}</span>
              </p>
              <span className="text-slate-400 whitespace-nowrap">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Admin Users ──────────────────────────────────────────────────────────────
function AdminUsers() {
  const [users, setUsers] = useState<User[]>(USERS);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <UserPlus className="w-4 h-4" /> Add User
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">User</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Role</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Joined</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar src={u.avatar} name={u.name} size="sm" />
                    <div>
                      <p className="font-medium text-slate-900 text-sm">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${u.role === "instructor" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500 hidden md:table-cell">{u.joinDate}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${u.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setUsers((prev) => prev.filter((x) => x.id !== u.id))}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-slate-900">Add New User</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-lg hover:bg-slate-100 transition-colors">
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold block mb-1">First Name</label>
                  <input placeholder="First name" className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">Last Name</label>
                  <input placeholder="Last name" className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Email</label>
                <input type="email" placeholder="user@university.edu" className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Role</label>
                <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600">
                  <option>student</option>
                  <option>instructor</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Create User</button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
}

// ─── Admin Courses ────────────────────────────────────────────────────────────
function AdminCourses() {
  const [showUpload, setShowUpload] = useState(false);
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">{COURSES.length} courses total</p>
        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Upload className="w-4 h-4" /> Upload Content
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Course</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Instructor</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Enrolled</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Completion</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COURSES.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg overflow-hidden bg-blue-50 flex-shrink-0">
                      <img src={`https://images.unsplash.com/${c.image}?w=60&h=60&fit=crop&auto=format`} alt={c.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 text-sm leading-tight">{c.title}</p>
                      <p className="text-xs text-slate-500">{c.university} · {c.department}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500 hidden lg:table-cell">{c.instructor}</td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-sm font-semibold text-slate-900">{c.enrolled.toLocaleString()}</span>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${c.completion}%` }} />
                    </div>
                    <span className="text-xs text-slate-500 w-8 text-right">{c.completion}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showUpload && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-slate-900">Upload Course Content</h3>
              <button onClick={() => setShowUpload(false)} className="p-1 rounded-lg hover:bg-slate-100 transition-colors">
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold block mb-1">Content Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {[{ icon: Video, label: "Video Lecture" }, { icon: FileText, label: "PDF / Reading" }].map(({ icon: Icon, label }) => (
                    <button key={label} className="flex items-center gap-2 px-3 py-2.5 text-sm border border-slate-200 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
                      <Icon className="w-4 h-4" />{label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Course</label>
                <select className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600">
                  {COURSES.map((c) => <option key={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Title</label>
                <input placeholder="Lesson title" className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center hover:border-blue-600 transition-colors cursor-pointer">
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="text-xs text-slate-500">Drag & drop or <span className="text-blue-600 font-medium">browse files</span></p>
                <p className="text-[10px] text-slate-400 mt-1">MP4, PDF up to 2GB</p>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowUpload(false)} className="flex-1 py-2 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={() => setShowUpload(false)} className="flex-1 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Upload</button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowUpload(true)}
        className="fixed bottom-6 right-6 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
}

// ─── Admin Analytics ──────────────────────────────────────────────────────────
function AdminAnalytics() {
  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Active Users" value="5,128" delta="↑ 18% vs last month" />
        <StatCard icon={TrendingUp} label="Completion Rate" value="76%" delta="↑ 4% vs last month" />
        <StatCard icon={BookOpen} label="Lessons Watched" value="24,310" delta="This month" />
        <StatCard icon={Award} label="Certificates" value="3,891" delta="↑ 8% vs last month" />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Platform Usage — Past 6 Months</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={analyticsData}>
            <defs>
              <linearGradient id="gU2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gC2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#5a6a80" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#5a6a80" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid rgba(0,0,0,0.1)" }} />
            <Area type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={2} fill="url(#gU2)" name="Active Users" />
            <Area type="monotone" dataKey="completions" stroke="#10b981" strokeWidth={2} fill="url(#gC2)" name="Completions" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Top Performing Courses</h3>
          <div className="space-y-3">
            {[...COURSES].sort((a, b) => b.completion - a.completion).map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-900 truncate">{c.title}</p>
                  <ProgressBar value={c.completion} color="bg-blue-600" />
                </div>
                <span className="text-xs font-semibold text-slate-900">{c.completion}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Enrollment by Department</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={deptData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {deptData.map((_, i) => <Cell key={i} fill={DEPT_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {deptData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: DEPT_COLORS[i] }} />
                <span className="text-slate-500 truncate">{d.name}</span>
                <span className="font-semibold text-slate-900 ml-auto">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Student Dashboard ────────────────────────────────────────────────────────
function StudentDashboard({ onNavigateCourse }: { onNavigateCourse: (id: string) => void }) {
  const enrolled = COURSES.slice(0, 3);
  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-[#1a3a6b] to-[#1e4a8a] rounded-xl p-6 text-white">
        <p className="text-xs text-blue-200 font-medium uppercase tracking-wide mb-1">Good morning</p>
        <h2 className="text-xl font-bold" style={{ fontFamily: "'Roboto Slab', serif" }}>
          Welcome back, Marcus
        </h2>
        <p className="text-blue-200 text-sm mt-1">You have 2 lessons due this week. Keep it up!</p>
        <div className="flex items-center gap-6 mt-4">
          {[["3", "Enrolled Courses"], ["55%", "Avg Progress"], ["1", "Certificate Earned"]].map(([v, l]) => (
            <div key={l}>
              <p className="text-xl font-bold">{v}</p>
              <p className="text-xs text-blue-300">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Announcements</h3>
        <div className="space-y-2">
          {[
            { icon: AlertCircle, color: "text-amber-500 bg-amber-50", title: "Assignment Due — ML Week 2", body: "Your regression lab is due Friday, May 9 at 11:59 PM.", time: "Today" },
            { icon: BookMarked, color: "text-blue-600 bg-blue-50", title: "New content uploaded — Structural Engineering", body: "Week 2 FEA lectures are now available.", time: "Yesterday" },
          ].map((a, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 flex gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${a.color}`}>
                <a.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">{a.title}</p>
                  <span className="text-[10px] text-slate-400 flex-shrink-0">{a.time}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{a.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Continue Learning</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {enrolled.map((c) => (
            <CourseCard key={c.id} course={c} enrolled onEnroll={() => onNavigateCourse(c.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Explore Page ─────────────────────────────────────────────────────────────
function ExplorePage({ onNavigateCourse }: { onNavigateCourse: (id: string) => void }) {
  const [dept, setDept] = useState("All");
  const [uni, setUni] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = COURSES.filter(
    (c) =>
      (dept === "All" || c.department === dept) &&
      (uni === "All" || c.university === uni) &&
      (c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6">
      <div className="bg-gradient-to-r from-[#1a3a6b] to-[#1e4a8a] rounded-xl p-6 mb-6">
        <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Roboto Slab', serif" }}>
          Explore Courses
        </h2>
        <p className="text-blue-200 text-sm mb-4">Filter by university or department to find your next course</p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses, instructors..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-medium text-slate-500">University:</span>
          <div className="flex gap-1">
            {UNIVERSITIES.map((u) => (
              <button
                key={u}
                onClick={() => setUni(u)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                  uni === u ? "bg-[#1a3a6b] text-white" : "bg-white border border-slate-200 text-slate-500 hover:text-slate-700"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Department:</span>
          <div className="flex flex-wrap gap-1">
            {DEPARTMENTS.map((d) => (
              <button
                key={d}
                onClick={() => setDept(d)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                  dept === d ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-500 hover:text-slate-700"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500 mb-4">{filtered.length} courses found</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} onEnroll={() => onNavigateCourse(c.id)} />
        ))}
      </div>
    </div>
  );
}

// ─── Course View ──────────────────────────────────────────────────────────────
function CourseView({ courseId, onBack }: { courseId: string; onBack: () => void }) {
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  const [activeLesson, setActiveLesson] = useState(course.sections[0]?.lessons[0]);
  const [expandedSection, setExpandedSection] = useState<string>(course.sections[0]?.id);
  const [doneLessons, setDoneLessons] = useState<Set<string>>(
    new Set(course.sections.flatMap((s) => s.lessons.filter((l) => l.done).map((l) => l.id)))
  );
  const totalLessons = course.sections.flatMap((s) => s.lessons).length;
  const doneCount = doneLessons.size;
  const progress = Math.round((doneCount / totalLessons) * 100);

  const toggleDone = (lessonId: string) => {
    setDoneLessons((prev) => {
      const next = new Set(prev);
      next.has(lessonId) ? next.delete(lessonId) : next.add(lessonId);
      return next;
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col flex-shrink-0 overflow-y-auto">
        <div className="p-4 border-b border-slate-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-700 mb-3 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to courses
          </button>
          <h2 className="text-sm font-semibold text-slate-900 leading-tight mb-2">{course.title}</h2>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{doneCount}/{totalLessons} lessons</span>
            <span className="font-semibold text-slate-900">{progress}%</span>
          </div>
          <ProgressBar value={progress} />
        </div>

        <div className="flex-1 py-2">
          {course.sections.map((section) => (
            <div key={section.id}>
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? "" : section.id)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors text-left"
              >
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">{section.week}</p>
                  <p className="text-xs font-semibold text-slate-900 mt-0.5">{section.title}</p>
                </div>
                {expandedSection === section.id
                  ? <ChevronDown className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  : <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                }
              </button>

              {expandedSection === section.id && (
                <div className="pb-1">
                  {section.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLesson(lesson)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left ${
                        activeLesson?.id === lesson.id ? "bg-blue-50 border-r-2 border-blue-600" : ""
                      }`}
                    >
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleDone(lesson.id); }}
                        className="flex-shrink-0"
                      >
                        {doneLessons.has(lesson.id)
                          ? <CheckCircle className="w-4 h-4 text-emerald-500" />
                          : <Circle className="w-4 h-4 text-slate-300" />
                        }
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs leading-tight truncate ${activeLesson?.id === lesson.id ? "font-semibold text-blue-600" : "text-slate-700"}`}>
                          {lesson.title}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {lesson.type === "video"
                            ? <Play className="w-2.5 h-2.5 text-slate-400" />
                            : <FileText className="w-2.5 h-2.5 text-slate-400" />
                          }
                          <span className="text-[10px] text-slate-400">{lesson.duration}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-y-auto">
        <div className="bg-[#0f1c2e] aspect-video w-full relative flex items-center justify-center flex-shrink-0 max-h-[56vh]">
          {activeLesson?.type === "video" ? (
            <>
              <img
                src={`https://images.unsplash.com/${course.image}?w=1200&h=600&fit=crop&auto=format`}
                alt="Lecture preview"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 flex flex-col items-center gap-4">
                <button className="w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-xl transition-colors">
                  <Play className="w-7 h-7 text-[#1a3a6b] ml-1" />
                </button>
                <p className="text-white text-sm font-medium">{activeLesson.title}</p>
                <p className="text-white/60 text-xs">{activeLesson.duration}</p>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 text-white/80">
              <FileText className="w-12 h-12" />
              <p className="text-sm">{activeLesson?.title}</p>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900" style={{ fontFamily: "'Roboto Slab', serif" }}>
                {activeLesson?.title}
              </h2>
              <p className="text-sm text-slate-500 mt-1">{course.instructor} · {course.university}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {activeLesson?.type === "pdf" && (
                <button className="flex items-center gap-2 px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <Download className="w-4 h-4" /> Download
                </button>
              )}
              <button
                onClick={() => activeLesson && toggleDone(activeLesson.id)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  activeLesson && doneLessons.has(activeLesson.id)
                    ? "bg-emerald-500 text-white"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                {activeLesson && doneLessons.has(activeLesson.id) ? "Completed" : "Mark as Done"}
              </button>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">About this lesson</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{course.description}</p>
          </div>

          <div className="mt-4 border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900">Course Materials</h3>
              <button className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold hover:underline">
                <Download className="w-3.5 h-3.5" /> Download All
              </button>
            </div>
            <div className="space-y-1.5">
              {["Week Slides.pdf", "Lab Notebook.ipynb", "Reference Papers.zip"].map((f) => (
                <div key={f} className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-700">{f}</span>
                  </div>
                  <button className="text-xs text-blue-600 hover:underline font-medium">Download</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Student Courses ──────────────────────────────────────────────────────────
function StudentCourses({ onNavigateCourse }: { onNavigateCourse: (id: string) => void }) {
  return (
    <div className="p-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">All Enrolled Courses</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {COURSES.map((c) => (
          <CourseCard key={c.id} course={c} enrolled onEnroll={() => onNavigateCourse(c.id)} />
        ))}
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState<View>("login");
  const [role, setRole] = useState<Role>("student");
  const [activeCourse, setActiveCourse] = useState<string | null>(null);

  const handleLogin = (r: Role) => {
    setRole(r);
    setView(r === "admin" ? "admin-dashboard" : "student-dashboard");
  };

  if (view === "signup") return <SignupPage onBack={() => setView("login")} />;
  if (view === "login") return <LoginPage onLogin={handleLogin} onSwitch={() => setView("signup")} />;

  if (view === "course-view" && activeCourse) {
    return (
      <CourseView
        courseId={activeCourse}
        onBack={() => {
          setView(role === "admin" ? "admin-courses" : "student-courses");
          setActiveCourse(null);
        }}
      />
    );
  }

  const navigateToCourse = (id: string) => {
    setActiveCourse(id);
    setView("course-view");
  };

  if (role === "admin") {
    const adminViews: Record<string, { title: string; subtitle: string; content: React.ReactNode }> = {
      "admin-dashboard": { title: "Dashboard", subtitle: "Platform overview — May 2025", content: <AdminDashboard /> },
      "admin-users": { title: "User Management", subtitle: "Manage students and instructors", content: <AdminUsers /> },
      "admin-courses": { title: "Course Management", subtitle: "All active and draft courses", content: <AdminCourses /> },
      "admin-analytics": { title: "Analytics", subtitle: "Engagement and performance metrics", content: <AdminAnalytics /> },
    };
    const current = adminViews[view] || adminViews["admin-dashboard"];
    return (
      <div className="flex h-screen overflow-hidden bg-slate-50">
        <AdminSidebar active={view} onNav={setView} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Topbar title={current.title} subtitle={current.subtitle} />
          <main className="flex-1 overflow-y-auto">{current.content}</main>
        </div>
      </div>
    );
  }

  const studentViews: Record<string, { title: string; subtitle: string; content: React.ReactNode }> = {
    "student-dashboard": { title: "My Dashboard", subtitle: "Continue where you left off", content: <StudentDashboard onNavigateCourse={navigateToCourse} /> },
    "student-courses": { title: "My Courses", subtitle: "All enrolled courses", content: <StudentCourses onNavigateCourse={navigateToCourse} /> },
    "explore": { title: "Explore", subtitle: "Discover courses from top universities", content: <ExplorePage onNavigateCourse={navigateToCourse} /> },
  };
  const current = studentViews[view] || studentViews["student-dashboard"];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <StudentSidebar active={view} onNav={setView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={current.title} subtitle={current.subtitle} />
        <main className="flex-1 overflow-y-auto">{current.content}</main>
      </div>
    </div>
  );
}
