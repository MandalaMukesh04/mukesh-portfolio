import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowDown,
  ArrowRight,
  FileText,
  Eye,
  ChevronDown,
  Sparkles,
  Code2,
  Database,
  BrainCircuit,
  ExternalLink,
  FolderGit2,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
  Activity,
  BarChart3,
  Brain,
  Braces,
  Globe,
  Terminal,
  Cpu,
  CreditCard,
  Home,
  Users,
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  ChevronRight,
  Mail,
  MapPin,
  Send,
  Loader2,
  ArrowUp,
  Award,
  BadgeCheck,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import profile from "./assets/profile.png";
import resume from "./assets/resume.pdf";
import logo from "./assets/logo.png";
import azureCertificate from "./assets/certificates/azure-ai-fundamentals.png";
import ibmCertificate from "./assets/certificates/ibm-python-data-science.png";
import awsCertificate from "./assets/certificates/aws-solutions-architecture-forage.png";
import accentureAnalyticsCertificate from "./assets/certificates/accenture-data-analytics.png";
import deloitteCertificate from "./assets/certificates/deloitte-data-analytics.png";
import ciscoCertificate from "./assets/certificates/cisco-introduction-data-science.png";
import sololearnCertificate from "./assets/certificates/sololearn-python-intermediate.png";
import tataCertificate from "./assets/certificates/tata-data-visualization.png";
import promptCertificate from "./assets/certificates/great-learning-prompt-engineering.png";
import sqlCertificate from "./assets/certificates/SQL.png";
import projectManagementCertificate from "./assets/certificates/accenture-project-management.png";
import introVideo from "./assets/Intro_video.mp4";


function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "experience", "certifications", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowScrollTop(scrollTop > 600);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const navItems = [
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Certifications", link: "#certifications" },
    { name: "Experience", link: "#experience" },
    { name: "Contact", link: "#contact" },
  ];

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div
      className={`min-h-screen overflow-x-hidden scroll-smooth transition-colors duration-500 ${
        darkMode
          ? "bg-[#060816] text-white"
          : "bg-[#f7f8fc] text-slate-900"
      }`}
    >
      {/* ================= PAGE LOADER ================= */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className={`fixed inset-0 z-[100] flex items-center justify-center ${
              darkMode ? "bg-[#060816]" : "bg-[#f7f8fc]"
            }`}
          >
            <div className="flex flex-col items-center gap-5">
              <motion.img
                src={logo}
                alt="Loading"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: [0.9, 1.08, 0.9], opacity: 1 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className={`h-20 w-20 object-contain ${darkMode ? "brightness-0 invert" : "brightness-0"}`}
              />
              <div className="h-1 w-32 overflow-hidden rounded-full bg-indigo-500/10">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= SCROLL PROGRESS ================= */}
      <div className="fixed left-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" style={{ width: `${scrollProgress}%` }} />

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[5%] top-[5%] h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[150px]" />

        <div className="absolute bottom-[5%] right-[5%] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

        <div
          className={`absolute inset-0 ${
            darkMode
              ? "bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)]"
              : "bg-[linear-gradient(rgba(0,0,0,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.025)_1px,transparent_1px)]"
          } bg-[size:52px_52px]`}
        />
      </div>

      {/* ================= NAVBAR ================= */}

      <nav
        className={`fixed top-0 z-50 w-full border-b backdrop-blur-2xl ${
          darkMode
            ? "border-white/[0.08] bg-[#060816]/80"
            : "border-slate-200 bg-white/80"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-6">
          {/* ================= MM LOGO ================= */}

          <a
            href="#home"
            className="group relative flex items-center justify-center transition-transform duration-300 hover:scale-110"
            aria-label="Home"
          >
            {/* Glow */}

            <div
              className={`absolute h-16 w-16 rounded-full blur-xl transition-all duration-500 ${
                darkMode
                  ? "bg-indigo-500/20 opacity-100 group-hover:bg-cyan-400/30"
                  : "bg-indigo-400/10 opacity-0 group-hover:opacity-100"
              }`}
            />

            {/* Logo */}

            <img
              src={logo}
              alt="MM Logo"
              className={`relative z-10 h-12 w-12 object-contain transition-all duration-500 sm:h-14 sm:w-14 ${
                darkMode
                  ? "brightness-0 invert drop-shadow-[0_0_10px_rgba(129,140,248,0.6)]"
                  : "brightness-0"
              }`}
            />
          </a>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => scrollToSection(item.link.replace("#", ""))}
                className={`relative text-sm font-medium transition duration-300 hover:text-indigo-400 ${
                  activeSection === item.link.replace("#", "")
                    ? "text-indigo-400"
                    : darkMode
                    ? "text-slate-300"
                    : "text-slate-600"
                } after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:rounded-full after:bg-indigo-400 after:transition-all after:duration-300 ${
                  activeSection === item.link.replace("#", "") ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* ================= CONTROLS ================= */}

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`rounded-full border p-2.5 transition-all duration-300 hover:scale-105 ${
                darkMode
                  ? "border-white/10 bg-white/5 hover:bg-white/10"
                  : "border-slate-200 bg-slate-100"
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Resume Desktop */}

            <div className="relative hidden sm:block">
              <button
                onClick={() => setResumeMenuOpen(!resumeMenuOpen)}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:scale-[1.03]"
              >
                Resume

                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    resumeMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {resumeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute right-0 top-14 z-50 w-52 overflow-hidden rounded-2xl border shadow-2xl ${
                      darkMode
                        ? "border-white/10 bg-[#101426]/95"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <a
                      href={resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setResumeMenuOpen(false)}
                      className={`flex items-center gap-3 px-5 py-4 text-sm transition ${
                        darkMode
                          ? "hover:bg-white/5"
                          : "hover:bg-slate-100"
                      }`}
                    >
                      <Eye size={17} className="text-cyan-400" />
                      Open Resume
                    </a>

                    <a
                      href={resume}
                      download="Mukesh_Mandala_Resume.pdf"
                      onClick={() => setResumeMenuOpen(false)}
                      className={`flex items-center gap-3 px-5 py-4 text-sm transition ${
                        darkMode
                          ? "hover:bg-white/5"
                          : "hover:bg-slate-100"
                      }`}
                    >
                      <ArrowDown size={17} className="text-indigo-400" />
                      Download Resume
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-2 md:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* ================= MOBILE NAVIGATION ================= */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`overflow-hidden border-t px-6 py-6 md:hidden ${
                darkMode
                  ? "border-white/10 bg-[#060816]"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex flex-col gap-5">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    onClick={() => scrollToSection(item.link.replace("#", ""))}
                    className={`rounded-xl px-3 py-2 text-base font-medium transition ${
                      activeSection === item.link.replace("#", "")
                        ? "bg-indigo-500/10 text-indigo-400"
                        : "hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </a>
                ))}

                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 px-5 py-3 text-indigo-400"
                >
                  <Eye size={18} />
                  Open Resume
                </a>

                <a
                  href={resume}
                  download="Mukesh_Mandala_Resume.pdf"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-white"
                >
                  <ArrowDown size={18} />
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ================= HERO SECTION ================= */}

      <main
        id="home"
        className="mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 lg:px-6 lg:pt-28"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1"
          >
            {/* Availability */}

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-indigo-400/20 bg-indigo-500/[0.07] px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="font-mono-custom text-[11px] tracking-wide text-indigo-400">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Intro */}

            <div className="mb-5 flex items-center gap-3">
              <div className="h-[1px] w-10 bg-gradient-to-r from-indigo-500 to-cyan-400" />

              <p
                className={`font-mono-custom text-xs uppercase tracking-[0.25em] ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Hello, I'm
              </p>
            </div>

            {/* Name */}

            <h1 className="leading-[0.85] tracking-[-0.04em]">
              <span
                className={`block font-display text-5xl font-bold sm:text-6xl lg:text-[82px] ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Mukesh
              </span>

              <span className="hero-gradient-text block font-serif text-6xl font-black italic sm:text-7xl lg:text-[88px]">
                Mandala.
              </span>
            </h1>

            {/* Decorative Line */}

            <div className="my-7 flex items-center gap-4">
              <div className="h-[1px] w-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-transparent" />

              <Sparkles size={18} className="text-indigo-400" />
            </div>

            {/* Role */}

            <div className="space-y-2">
              <p
                className={`font-display text-xl font-semibold tracking-tight sm:text-2xl ${
                  darkMode ? "text-slate-200" : "text-slate-800"
                }`}
              >
                Turning{" "}
                <span className="text-indigo-400">data into insights</span>
              </p>

              <p
                className={`font-display text-xl font-semibold tracking-tight sm:text-2xl ${
                  darkMode ? "text-slate-200" : "text-slate-800"
                }`}
              >
                and ideas into{" "}
                <span className="text-cyan-400">digital experiences.</span>
              </p>
            </div>

            {/* Description */}

            <p
              className={`mt-7 max-w-xl text-base leading-8 sm:text-lg ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              A Data Science enthusiast and Software Developer passionate about
              building intelligent systems, extracting meaningful insights, and
              creating modern digital solutions.
            </p>

            {/* Skill Tags */}

            <div className="mt-7 flex flex-wrap gap-3">
              <div
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] text-slate-300"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <Database size={14} className="text-indigo-400" />
                DATA
              </div>

              <div
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] text-slate-300"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <BrainCircuit size={14} className="text-purple-400" />
                AI / ML
              </div>

              <div
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] text-slate-300"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <Code2 size={14} className="text-cyan-400" />
                DEVELOPMENT
              </div>
            </div>

            {/* Buttons */}

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={scrollToProjects}
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-4 font-medium text-white shadow-xl shadow-indigo-500/20 transition duration-300 hover:scale-[1.03]"
              >
                Explore My Work

                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <div className="relative">
                <button
                  onClick={() => setResumeMenuOpen(!resumeMenuOpen)}
                  className={`flex items-center gap-3 rounded-full border px-7 py-4 font-medium transition duration-300 ${
                    darkMode
                      ? "border-white/10 bg-white/[0.03] hover:border-indigo-400/50 hover:bg-white/[0.06]"
                      : "border-slate-300 bg-white hover:border-indigo-400"
                  }`}
                >
                  <FileText size={18} />
                  Resume
                  <ChevronDown size={16} />
                </button>

                <AnimatePresence>
                  {resumeMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className={`absolute left-0 top-16 z-40 w-52 overflow-hidden rounded-2xl border shadow-2xl ${
                        darkMode
                          ? "border-white/10 bg-[#101426]"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <a
                        href={resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setResumeMenuOpen(false)}
                        className={`flex items-center gap-3 px-5 py-4 text-sm ${
                          darkMode
                            ? "hover:bg-white/5"
                            : "hover:bg-slate-100"
                        }`}
                      >
                        <Eye size={17} className="text-cyan-400" />
                        Open Resume
                      </a>

                      <a
                        href={resume}
                        download="Mukesh_Mandala_Resume.pdf"
                        onClick={() => setResumeMenuOpen(false)}
                        className={`flex items-center gap-3 px-5 py-4 text-sm ${
                          darkMode
                            ? "hover:bg-white/5"
                            : "hover:bg-slate-100"
                        }`}
                      >
                        <ArrowDown size={17} className="text-indigo-400" />
                        Download Resume
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Social Links */}

            <div className="mt-10 flex items-center gap-4">
              <a
                href="https://github.com/MandalaMukesh04"
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full border p-3.5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-400 ${
                  darkMode ? "border-white/10" : "border-slate-300"
                }`}
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/mandala-mukesh/"
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full border p-3.5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400 ${
                  darkMode ? "border-white/10" : "border-slate-300"
                }`}
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </motion.div>

          {/* ================= PROFILE ================= */}

          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="order-2 flex justify-center"
          >
            <div className="relative flex h-[330px] w-[330px] items-center justify-center sm:h-[430px] sm:w-[430px] lg:h-[520px] lg:w-[520px]">
              {/* Ambient Glow */}

              <div className="absolute h-[220px] w-[220px] rounded-full bg-indigo-600/25 blur-[80px] sm:h-[320px] sm:w-[320px] lg:h-[430px] lg:w-[430px]" />

              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.35, 0.7, 0.35],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-[240px] w-[240px] rounded-full bg-cyan-500/10 blur-[70px] sm:h-[360px] sm:w-[360px]"
              />

              {/* Outer Orbit */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-indigo-400/30 sm:h-[390px] sm:w-[390px] lg:h-[500px] lg:w-[500px]"
              >
                <div className="absolute left-1/2 top-[-5px] h-3 w-3 rounded-full bg-indigo-400 shadow-lg shadow-indigo-400/80" />
              </motion.div>

              {/* Inner Orbit */}

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[265px] w-[265px] rounded-full border border-cyan-400/20 sm:h-[360px] sm:w-[360px] lg:h-[455px] lg:w-[455px]"
              >
                <div className="absolute bottom-2 right-6 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/80" />
              </motion.div>

              {/* Gradient Ring */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[250px] w-[250px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 p-[3px] shadow-2xl shadow-indigo-500/30 sm:h-[340px] sm:w-[340px] lg:h-[430px] lg:w-[430px]"
              >
                <div
                  className={`h-full w-full rounded-full ${
                    darkMode ? "bg-[#060816]" : "bg-[#f7f8fc]"
                  }`}
                />
              </motion.div>

              {/* Profile Image */}

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 h-[235px] w-[235px] overflow-hidden rounded-full border border-white/10 shadow-2xl shadow-black/60 sm:h-[320px] sm:w-[320px] lg:h-[405px] lg:w-[405px]"
              >
                <img
                  src={profile}
                  alt="Mukesh Mandala"
                  className="h-full w-full object-cover"
                  style={{
                    objectPosition: "center top",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </motion.div>

              {/* Available Badge */}

              <motion.div
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute right-[-5px] top-[15%] z-30 flex items-center gap-2 rounded-full border px-3 py-2 shadow-lg backdrop-blur-xl sm:right-0 ${
                  darkMode
                    ? "border-emerald-400/30 bg-[#0b1b1d]/90"
                    : "border-emerald-300 bg-white/90"
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                <span className="text-xs font-semibold text-emerald-400">
                  Available
                </span>
              </motion.div>

              {/* Focus Card */}

              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute bottom-[-15px] left-1/2 z-30 w-[210px] -translate-x-1/2 rounded-xl border px-4 py-3 text-center shadow-xl backdrop-blur-xl sm:bottom-0 ${
                  darkMode
                    ? "border-white/10 bg-[#0d1222]/95"
                    : "border-slate-200 bg-white/95"
                }`}
              >
                <p className="font-mono-custom text-[9px] uppercase tracking-[0.18em] text-indigo-400">
                  Current Focus
                </p>

                <p
                  className={`mt-1 text-xs font-semibold ${
                    darkMode ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  Data • AI • Development
                </p>
              </motion.div>

              {/* Floating Particles */}

              <motion.div
                animate={{
                  y: [0, -12, 0],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute left-[8%] top-[28%] h-2 w-2 rounded-full bg-purple-400 shadow-lg shadow-purple-400"
              />

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute bottom-[22%] right-[6%] h-2 w-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400"
              />

              <motion.div
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
                className="absolute bottom-[15%] left-[15%] h-2 w-2 rounded-full bg-indigo-400"
              />
            </div>
          </motion.div>
        </div>
      </main>

            {/* ================= INTRO VIDEO SECTION ================= */}

      <section
        id="intro-video"
        className={`relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-6 ${
          darkMode ? "text-white" : "text-slate-900"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl"
        >
          {/* Video Heading */}

          <div className="mb-8 text-center">
            <p className="mb-4 font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
              Get To Know Me
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              My Introduction<span className="hero-gradient-text">.</span>
            </h2>

            <p
              className={`mx-auto mt-4 max-w-2xl text-base leading-7 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Get to know me, my journey, my skills, and my passion for
              technology.
            </p>
          </div>

          {/* Video Player */}

          <div
            className={`overflow-hidden rounded-3xl border shadow-2xl ${
              darkMode
                ? "border-white/10 bg-white/[0.03] shadow-indigo-500/10"
                : "border-slate-200 bg-white shadow-slate-300/40"
            }`}
          >
            <video
              controls
              playsInline
              preload="metadata"
              className="block aspect-video w-full bg-black object-contain"
              aria-label="Mukesh Mandala introduction video"
            >
              <source src={introVideo} type="video/mp4" />

              Your browser does not support HTML video playback.
            </video>
          </div>

          <p
            className={`mt-4 text-center text-sm ${
              darkMode ? "text-slate-500" : "text-slate-500"
            }`}
          >
            ▶ Click the play button to watch my introduction.
          </p>
        </motion.div>
      </section>

      {/* ================= END INTRO VIDEO SECTION ================= */}

      {/* ================= ABOUT SECTION ================= */}

      <section
        id="about"
        className={`relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-6 ${
          darkMode ? "text-white" : "text-slate-900"
        }`}
      >
        {/* Section Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-indigo-500 to-cyan-400" />

            <span className="font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
              Get To Know Me
            </span>
          </div>

          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            About <span className="hero-gradient-text">Me.</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* About Paragraphs */}

            <div className="space-y-6">
              <p
                className={`text-lg leading-8 ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                I'm{" "}
                <span className="font-semibold text-indigo-400">
                  Mukesh Mandala
                </span>
                , a passionate Computer Science student specializing in{" "}
                <span className="font-semibold text-cyan-400">
                  Data Science
                </span>
                . I enjoy transforming complex data into meaningful insights and
                building intelligent applications that solve real-world problems.
              </p>

              <p
                className={`text-lg leading-8 ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                My interests span across Data Analytics, Machine Learning,
                Artificial Intelligence, and Software Development. I believe
                technology becomes truly powerful when it is combined with
                creativity and a strong understanding of real-world problems.
              </p>

              <p
                className={`text-lg leading-8 ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                I constantly explore new technologies, work on practical
                projects, and improve my problem-solving skills. My goal is to
                build a career where I can contribute to impactful products while
                continuously learning and growing as a technology professional.
              </p>
            </div>

            {/* ================= PERSONAL INFO ================= */}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {/* Education */}

              <div
                className={`rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] hover:border-indigo-400/40"
                    : "border-slate-200 bg-white shadow-sm hover:border-indigo-400/40"
                }`}
              >
                <p className="font-mono-custom text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  Education
                </p>

                <p className="mt-3 font-display text-lg font-semibold">
                  B.Tech — CSE
                </p>

                <p
                  className={`mt-1 text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Data Science Specialization
                </p>
              </div>

              {/* Current Focus */}

              <div
                className={`rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
                    : "border-slate-200 bg-white shadow-sm hover:border-cyan-400/40"
                }`}
              >
                <p className="font-mono-custom text-[10px] uppercase tracking-[0.2em] text-cyan-400">
                  Current Focus
                </p>

                <p className="mt-3 font-display text-lg font-semibold">
                  Data & AI
                </p>

                <p
                  className={`mt-1 text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Building intelligent solutions
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT SIDE CARDS ================= */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Background Glow */}

            <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-[100px]" />

            <div className="relative grid grid-cols-2 gap-5">
              {/* Card 1 */}

              <motion.div
                whileHover={{ y: -8 }}
                className={`rounded-3xl border p-6 backdrop-blur-xl ${
                  darkMode
                    ? "border-white/10 bg-[#0d1222]/80"
                    : "border-slate-200 bg-white shadow-lg"
                }`}
              >
                <p className="font-display text-4xl font-bold text-indigo-400">
                  8+
                </p>

                <p
                  className={`mt-2 text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Projects Built
                </p>
              </motion.div>

              {/* Card 2 */}

              <motion.div
                whileHover={{ y: -8 }}
                transition={{ delay: 0.05 }}
                className={`mt-8 rounded-3xl border p-6 backdrop-blur-xl ${
                  darkMode
                    ? "border-white/10 bg-[#0d1222]/80"
                    : "border-slate-200 bg-white shadow-lg"
                }`}
              >
                <p className="font-display text-4xl font-bold text-cyan-400">
                  10+
                </p>

                <p
                  className={`mt-2 text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Technologies
                </p>
              </motion.div>

              {/* Card 3 */}

              <motion.div
                whileHover={{ y: -8 }}
                className={`rounded-3xl border p-6 backdrop-blur-xl ${
                  darkMode
                    ? "border-white/10 bg-[#0d1222]/80"
                    : "border-slate-200 bg-white shadow-lg"
                }`}
              >
                <p className="font-display text-4xl font-bold text-purple-400">
                  3+
                </p>

                <p
                  className={`mt-2 text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Data Projects
                </p>
              </motion.div>

              {/* Card 4 */}

              <motion.div
                whileHover={{ y: -8 }}
                className={`mt-8 rounded-3xl border p-6 backdrop-blur-xl ${
                  darkMode
                    ? "border-white/10 bg-[#0d1222]/80"
                    : "border-slate-200 bg-white shadow-lg"
                }`}
              >
                <p className="font-display text-4xl font-bold text-emerald-400">
                  100%
                </p>

                <p
                  className={`mt-2 text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Passion Driven
                </p>
              </motion.div>
            </div>

            {/* ================= BOTTOM INFO CARD ================= */}

            <div
              className={`mt-8 rounded-2xl border p-5 ${
                darkMode
                  ? "border-indigo-500/20 bg-indigo-500/[0.04]"
                  : "border-indigo-200 bg-indigo-50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-lg font-bold text-white">
                  MM
                </div>

                <div>
                  <p className="font-display font-semibold">
                    Always learning. Always building.
                  </p>

                  <p
                    className={`mt-1 text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Exploring ideas and transforming them into digital solutions.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}

<section
  id="skills"
  className={`relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
  {/* Background Glow */}

  <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[150px]" />

  {/* Section Header */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-16"
  >
    <div className="mb-5 flex items-center gap-4">
      <div className="h-[1px] w-12 bg-gradient-to-r from-indigo-500 to-cyan-400" />

      <span className="font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
        What I Work With
      </span>
    </div>

    <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      My <span className="hero-gradient-text">Skills.</span>
    </h2>

    <p
      className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
        darkMode ? "text-slate-400" : "text-slate-600"
      }`}
    >
      A combination of programming, data science, machine learning, and
      development technologies that I use to build intelligent and impactful
      digital solutions.
    </p>
  </motion.div>

  {/* Skills Grid */}

  <div className="grid gap-6 md:grid-cols-2">

    {/* Programming */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className={`group rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-white/[0.03] hover:border-indigo-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-indigo-400/40"
      }`}
    >
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
          <Braces size={24} />
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold">
            Programming
          </h3>

          <p
            className={`mt-1 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Languages & Core Concepts
          </p>
        </div>
      </div>

      <div className="space-y-5">

        {/* Python */}

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Python</span>
            <span className="text-indigo-400">90%</span>
          </div>

          <div
            className={`h-2 overflow-hidden rounded-full ${
              darkMode ? "bg-white/5" : "bg-slate-100"
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "90%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            />
          </div>
        </div>

        {/* Java */}

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Java</span>
            <span className="text-indigo-400">75%</span>
          </div>

          <div
            className={`h-2 overflow-hidden rounded-full ${
              darkMode ? "bg-white/5" : "bg-slate-100"
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "75%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            />
          </div>
        </div>

        {/* SQL */}

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>SQL</span>
            <span className="text-indigo-400">85%</span>
          </div>

          <div
            className={`h-2 overflow-hidden rounded-full ${
              darkMode ? "bg-white/5" : "bg-slate-100"
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "85%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            />
          </div>
        </div>

      </div>
    </motion.div>

    {/* Data Science */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ y: -6 }}
      className={`group rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-cyan-400/40"
      }`}
    >
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
          <BarChart3 size={24} />
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold">
            Data Science
          </h3>

          <p
            className={`mt-1 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Analytics & Visualization
          </p>
        </div>
      </div>

      <div className="space-y-5">

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Data Analysis</span>
            <span className="text-cyan-400">90%</span>
          </div>

          <div
            className={`h-2 overflow-hidden rounded-full ${
              darkMode ? "bg-white/5" : "bg-slate-100"
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "90%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Power BI</span>
            <span className="text-cyan-400">85%</span>
          </div>

          <div
            className={`h-2 overflow-hidden rounded-full ${
              darkMode ? "bg-white/5" : "bg-slate-100"
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "85%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Data Visualization</span>
            <span className="text-cyan-400">85%</span>
          </div>

          <div
            className={`h-2 overflow-hidden rounded-full ${
              darkMode ? "bg-white/5" : "bg-slate-100"
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "85%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />
          </div>
        </div>

      </div>
    </motion.div>

    {/* Machine Learning */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      whileHover={{ y: -6 }}
      className={`group rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-white/[0.03] hover:border-purple-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-purple-400/40"
      }`}
    >
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
          <BrainCircuit size={24} />
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold">
            Machine Learning
          </h3>

          <p
            className={`mt-1 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            AI & Predictive Models
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {[
          "Scikit-learn",
          "TensorFlow",
          "Pandas",
          "NumPy",
          "Regression",
          "Classification",
          "Random Forest",
          "LSTM",
        ].map((skill) => (
          <span
            key={skill}
            className={`rounded-full border px-4 py-2 text-sm transition duration-300 hover:scale-105 ${
              darkMode
                ? "border-purple-400/20 bg-purple-500/[0.05] text-slate-300 hover:border-purple-400/50"
                : "border-purple-200 bg-purple-50 text-slate-600"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>

    {/* Web Development */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      whileHover={{ y: -6 }}
      className={`group rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-white/[0.03] hover:border-emerald-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-emerald-400/40"
      }`}
    >
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
          <Globe size={24} />
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold">
            Web Development
          </h3>

          <p
            className={`mt-1 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Modern Web Technologies
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {[
          "React.js",
          "JavaScript",
          "HTML",
          "CSS",
          "Tailwind CSS",
          "Node.js",
          "Flask",
          "Git & GitHub",
        ].map((skill) => (
          <span
            key={skill}
            className={`rounded-full border px-4 py-2 text-sm transition duration-300 hover:scale-105 ${
              darkMode
                ? "border-emerald-400/20 bg-emerald-500/[0.05] text-slate-300 hover:border-emerald-400/50"
                : "border-emerald-200 bg-emerald-50 text-slate-600"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  </div>

  {/* Tools Section */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`mt-8 rounded-3xl border p-7 ${
      darkMode
        ? "border-white/10 bg-white/[0.03]"
        : "border-slate-200 bg-white shadow-sm"
    }`}
  >
    <div className="mb-6 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
        <Terminal size={24} />
      </div>

      <div>
        <h3 className="font-display text-xl font-semibold">
          Tools & Technologies
        </h3>

        <p
          className={`mt-1 text-sm ${
            darkMode ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Technologies I use to build and deploy projects
        </p>
      </div>
    </div>

    <div className="flex flex-wrap gap-3">
      {[
        "VS Code",
        "Jupyter Notebook",
        "Power BI",
        "MySQL",
        "MongoDB",
        "Git",
        "GitHub",
        "Streamlit",
        "Vercel",
        "Canva",
      ].map((tool) => (
        <motion.div
          key={tool}
          whileHover={{ y: -4, scale: 1.03 }}
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
            darkMode
              ? "border-white/10 bg-white/[0.03] text-slate-300 hover:border-indigo-400/40"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-400/40"
          }`}
        >
          <Cpu size={15} className="text-indigo-400" />

          {tool}
        </motion.div>
      ))}
    </div>
  </motion.div>
</section>


{/* ================= PROJECTS ================= */}

<section
  id="projects"
  className={`relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
  {/* Background Glow */}

  <div className="pointer-events-none absolute left-[10%] top-[20%] -z-10 h-[350px] w-[350px] rounded-full bg-indigo-500/5 blur-[150px]" />

  <div className="pointer-events-none absolute bottom-[10%] right-[10%] -z-10 h-[350px] w-[350px] rounded-full bg-cyan-500/5 blur-[150px]" />

  {/* ================= SECTION HEADER ================= */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-16"
  >
    <div className="mb-5 flex items-center gap-4">
      <div className="h-[1px] w-12 bg-gradient-to-r from-indigo-500 to-cyan-400" />

      <span className="font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
        Selected Work
      </span>
    </div>

    <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      Featured <span className="hero-gradient-text">Projects.</span>
    </h2>

    <p
      className={`mt-5 max-w-3xl text-base leading-7 sm:text-lg ${
        darkMode ? "text-slate-400" : "text-slate-600"
      }`}
    >
      A collection of projects demonstrating my experience across software
      development, authentication systems, machine learning, data analytics,
      and modern web applications.
    </p>
  </motion.div>

  {/* ================= PROJECTS GRID ================= */}

  <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">

    {/* ================================================= */}
    {/* PROJECT 1 - SECURE ID */}
    {/* ================================================= */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/80 hover:border-indigo-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-indigo-400/40"
      }`}
    >
      {/* Gradient Glow */}

      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl transition duration-500 group-hover:bg-indigo-500/20" />

      {/* Icon */}

      <div className="relative mb-6 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
          <ShieldCheck size={28} />
        </div>

        <span className="rounded-full border border-indigo-400/20 bg-indigo-500/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-indigo-400">
          Security
        </span>
      </div>

      <h3 className="relative font-display text-2xl font-bold">
        Mukesh SecureID
      </h3>

      <p
        className={`relative mt-4 text-sm leading-7 ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}
      >
        A secure authentication system featuring Email OTP, SMS OTP,
        Multi-Factor Authentication, and protected user dashboards.
      </p>

      {/* Tech */}

      <div className="relative mt-6 flex flex-wrap gap-2">
        {["JavaScript", "OTP", "MFA", "Security"].map((tech) => (
          <span
            key={tech}
            className={`rounded-full border px-3 py-1.5 text-xs ${
              darkMode
                ? "border-white/10 bg-white/[0.03] text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}

      <div className="relative mt-7 flex items-center gap-5">
        <a
          href="https://github.com/MandalaMukesh04/mukesh-secureid"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
        >
          <FaGithub size={17} />
          Code
        </a>
      </div>
    </motion.div>

    {/* ================================================= */}
    {/* PROJECT 2 - MEDICAL EQUIPMENT */}
    {/* ================================================= */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/80 hover:border-cyan-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-cyan-400/40"
      }`}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition duration-500 group-hover:bg-cyan-500/20" />

      <div className="relative mb-6 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
          <Activity size={28} />
        </div>

        <span className="rounded-full border border-cyan-400/20 bg-cyan-500/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-cyan-400">
          AI + Full Stack
        </span>
      </div>

      <h3 className="relative font-display text-2xl font-bold">
        Medical Equipment Failure
      </h3>

      <p
        className={`relative mt-4 text-sm leading-7 ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}
      >
        A machine learning system designed to predict potential medical
        equipment failures and support proactive maintenance decisions.
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {["Python", "ML", "React", "REST API", "SQL"].map((tech) => (
          <span
            key={tech}
            className={`rounded-full border px-3 py-1.5 text-xs ${
              darkMode
                ? "border-white/10 bg-white/[0.03] text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="relative mt-7 flex items-center gap-5">
        <a
          href="https://github.com/MandalaMukesh04/Medical-Equipment-Failure"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
        >
          <FaGithub size={17} />
          Code
        </a>
      </div>
    </motion.div>

    {/* ================================================= */}
    {/* PROJECT 3 - FRAUD DETECTION */}
    {/* ================================================= */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/80 hover:border-purple-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-purple-400/40"
      }`}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl transition duration-500 group-hover:bg-purple-500/20" />

      <div className="relative mb-6 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
          <CreditCard size={28} />
        </div>

        <span className="rounded-full border border-purple-400/20 bg-purple-500/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-purple-400">
          Machine Learning
        </span>
      </div>

      <h3 className="relative font-display text-2xl font-bold">
        Fraud Payment Detection
      </h3>

      <p
        className={`relative mt-4 text-sm leading-7 ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}
      >
        A machine learning based fraud detection system that handles
        imbalanced transaction data using SMOTE and predictive algorithms.
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {["Python", "Django", "Scikit-learn", "SMOTE", "MySQL"].map(
          (tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                darkMode
                  ? "border-white/10 bg-white/[0.03] text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              {tech}
            </span>
          )
        )}
      </div>

      <div className="relative mt-7 flex items-center gap-5">
        <a
          href="https://github.com/MandalaMukesh04/ONLINE-FRAUD-PAYMENT-DETECTION-USING-BALANCED-ML-ALGORITHMS"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-purple-400 transition hover:text-purple-300"
        >
          <FaGithub size={17} />
          Code
        </a>
      </div>
    </motion.div>

    {/* ================================================= */}
    {/* PROJECT 4 - PROPERTY POST MAKER */}
    {/* ================================================= */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/80 hover:border-emerald-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-emerald-400/40"
      }`}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl transition duration-500 group-hover:bg-emerald-500/20" />

      <div className="relative mb-6 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
          <Home size={28} />
        </div>

        <span className="rounded-full border border-emerald-400/20 bg-emerald-500/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-400">
          Web App
        </span>
      </div>

      <h3 className="relative font-display text-2xl font-bold">
        Property Post Maker
      </h3>

      <p
        className={`relative mt-4 text-sm leading-7 ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}
      >
        A modern web application that helps users create visually appealing
        property promotional posts with customizable information and layouts.
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {["React", "JavaScript", "CSS", "UI Design", "Vercel"].map(
          (tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                darkMode
                  ? "border-white/10 bg-white/[0.03] text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              {tech}
            </span>
          )
        )}
      </div>

      <div className="relative mt-7 flex items-center gap-5">
        <a
          href="https://github.com/MandalaMukesh04/property-post-maker"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
        >
          <FaGithub size={17} />
          Code
        </a>

        <a
          href="https://property-post-maker-chi.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
        >
          <ExternalLink size={17} />
          Live Demo
        </a>
      </div>
    </motion.div>

    {/* ================================================= */}
    {/* PROJECT 5 - ECOMMERCE */}
    {/* ================================================= */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/80 hover:border-pink-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-pink-400/40"
      }`}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-pink-500/10 blur-3xl transition duration-500 group-hover:bg-pink-500/20" />

      <div className="relative mb-6 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/10 text-pink-400">
          <ShoppingBag size={28} />
        </div>

        <span className="rounded-full border border-pink-400/20 bg-pink-500/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-pink-400">
          Frontend
        </span>
      </div>

      <h3 className="relative font-display text-2xl font-bold">
        E-Commerce Web App
      </h3>

      <p
        className={`relative mt-4 text-sm leading-7 ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}
      >
        A responsive e-commerce application featuring product browsing,
        structured categories, modern UI components, and an engaging shopping
        experience.
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {["React", "JavaScript", "CSS", "Responsive UI", "Vercel"].map(
          (tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                darkMode
                  ? "border-white/10 bg-white/[0.03] text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              {tech}
            </span>
          )
        )}
      </div>

      <div className="relative mt-7 flex items-center gap-5">
        <a
          href="https://github.com/MandalaMukesh04/ecommerce-web-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-pink-400 transition hover:text-pink-300"
        >
          <FaGithub size={17} />
          Code
        </a>

        <a
          href="https://ecommerce-web-app-blue-ten.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-pink-400 transition hover:text-pink-300"
        >
          <ExternalLink size={17} />
          Live Demo
        </a>
      </div>
    </motion.div>

    {/* ================================================= */}
    {/* PROJECT 6 - EMPLOYEE ATTRITION */}
    {/* ================================================= */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/80 hover:border-orange-400/40"
          : "border-slate-200 bg-white shadow-sm hover:border-orange-400/40"
      }`}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl transition duration-500 group-hover:bg-orange-500/20" />

      <div className="relative mb-6 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
          <Users size={28} />
        </div>

        <span className="rounded-full border border-orange-400/20 bg-orange-500/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-orange-400">
          Data Analytics
        </span>
      </div>

      <h3 className="relative font-display text-2xl font-bold">
        Employee Attrition Analysis
      </h3>

      <p
        className={`relative mt-4 text-sm leading-7 ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}
      >
        A data-driven employee attrition analysis and prediction system using
        machine learning to identify patterns and potential workforce risks.
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {["Python", "SQL", "Power BI", "Random Forest", "Analytics"].map(
          (tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                darkMode
                  ? "border-white/10 bg-white/[0.03] text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              {tech}
            </span>
          )
        )}
      </div>

      <div className="relative mt-7 flex items-center gap-5">
        <a
          href="https://github.com/MandalaMukesh04/Employee-Attrition-Risk-Analysis-and-Prediction-System"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-orange-400 transition hover:text-orange-300"
        >
          <FaGithub size={17} />
          Code
        </a>
      </div>
    </motion.div>

  </div>

  {/* ================= VIEW GITHUB CTA ================= */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mt-14 flex justify-center"
  >
    <a
      href="https://github.com/MandalaMukesh04"
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center gap-3 rounded-full border px-7 py-4 text-sm font-medium transition duration-300 hover:-translate-y-1 ${
        darkMode
          ? "border-white/10 bg-white/[0.03] hover:border-indigo-400/50 hover:bg-white/[0.06]"
          : "border-slate-300 bg-white hover:border-indigo-400 shadow-sm"
      }`}
    >
      <FaGithub size={19} />

      View More Projects on GitHub

      <ArrowRight
        size={17}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  </motion.div>
</section>



      {/* ================= CERTIFICATIONS ================= */}

<section
  id="certifications"
  className={`relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
  {/* Background Glow */}
  <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[160px]" />

  {/* ================= HEADER ================= */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-14 text-center"
  >
    <div className="mb-5 flex items-center justify-center gap-4">
      <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-indigo-500" />

      <span className="font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
        Continuous Learning
      </span>

      <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-400" />
    </div>

    <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      Professional{" "}
      <span className="hero-gradient-text">Certifications.</span>
    </h2>

    <p
      className={`mx-auto mt-5 max-w-2xl text-base leading-8 sm:text-lg ${
        darkMode ? "text-slate-400" : "text-slate-600"
      }`}
    >
      Industry-recognized credentials and practical learning experiences
      across cloud, AI, data science, analytics, and software development.
    </p>
  </motion.div>

  {/* ================= FEATURED CERTIFICATES ================= */}

  <div className="grid gap-7 lg:grid-cols-2">

    {/* AZURE */}

    <motion.div
      initial={{ opacity: 0, x: -35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      whileHover={{ y: -8 }}
      className={`group overflow-hidden rounded-3xl border transition duration-300 ${
        darkMode
          ? "border-indigo-400/20 bg-[#0d1222]/80 hover:border-indigo-400/50"
          : "border-slate-200 bg-white shadow-sm hover:border-indigo-400/50"
      }`}
    >
      <div className="grid sm:grid-cols-[0.85fr_1.15fr]">

        {/* IMAGE */}

        <button
          type="button"
          onClick={() =>
            setSelectedCertificate({
              image: azureCertificate,
              title: "Microsoft Azure AI Fundamentals",
            })
          }
          className="relative min-h-[220px] overflow-hidden bg-slate-950 text-left"
        >
          <img
            src={azureCertificate}
            alt="Microsoft Azure AI Fundamentals Certificate"
            className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1222]/70 via-transparent to-transparent" />

          <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/90 text-white shadow-lg">
            <Award size={22} />
          </div>

          {/* View Certificate */}

          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
            <Eye size={15} />
            Click to view
          </div>
        </button>

        {/* CONTENT */}

        <div className="flex flex-col justify-center p-7">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-indigo-400">
              Featured Credential
            </span>

            <BadgeCheck size={20} className="text-indigo-400" />
          </div>

          <p className="text-sm font-medium text-indigo-400">
            Microsoft / Certiport
          </p>

          <h3 className="mt-2 font-display text-2xl font-bold">
            Azure AI Fundamentals
          </h3>

          <p
            className={`mt-3 text-sm leading-7 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Demonstrates foundational knowledge of artificial intelligence
            concepts and cloud-based AI technologies.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Artificial Intelligence", "Azure", "Cloud"].map((item) => (
              <span
                key={item}
                className={`rounded-full border px-3 py-1.5 text-xs ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] text-slate-300"
                    : "border-slate-200 bg-slate-50 text-slate-600"
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setSelectedCertificate({
                image: azureCertificate,
                title: "Microsoft Azure AI Fundamentals",
              })
            }
            className="mt-6 flex items-center gap-2 text-sm font-medium text-indigo-400 transition hover:text-cyan-400"
          >
            View Certificate
            <ExternalLink size={15} />
          </button>
        </div>
      </div>
    </motion.div>

    {/* IBM */}

    <motion.div
      initial={{ opacity: 0, x: 35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay: 0.08 }}
      whileHover={{ y: -8 }}
      className={`group overflow-hidden rounded-3xl border transition duration-300 ${
        darkMode
          ? "border-cyan-400/20 bg-[#0d1222]/80 hover:border-cyan-400/50"
          : "border-slate-200 bg-white shadow-sm hover:border-cyan-400/50"
      }`}
    >
      <div className="grid sm:grid-cols-[0.85fr_1.15fr]">

        {/* IMAGE */}

        <button
          type="button"
          onClick={() =>
            setSelectedCertificate({
              image: ibmCertificate,
              title: "IBM Python for Data Science",
            })
          }
          className="relative min-h-[220px] overflow-hidden bg-slate-950 text-left"
        >
          <img
            src={ibmCertificate}
            alt="IBM Python for Data Science Certificate"
            className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1222]/70 via-transparent to-transparent" />

          <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/90 text-white shadow-lg">
            <Code2 size={22} />
          </div>

          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
            <Eye size={15} />
            Click to view
          </div>
        </button>

        {/* CONTENT */}

        <div className="flex flex-col justify-center p-7">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-cyan-400">
              Featured Credential
            </span>

            <BadgeCheck size={20} className="text-cyan-400" />
          </div>

          <p className="text-sm font-medium text-cyan-400">
            IBM / Cognitive Class
          </p>

          <h3 className="mt-2 font-display text-2xl font-bold">
            Python for Data Science
          </h3>

          <p
            className={`mt-3 text-sm leading-7 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Strengthens practical Python knowledge for data analysis,
            scientific computing, and data science workflows.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Python", "Data Science", "Analytics"].map((item) => (
              <span
                key={item}
                className={`rounded-full border px-3 py-1.5 text-xs ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03] text-slate-300"
                    : "border-slate-200 bg-slate-50 text-slate-600"
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setSelectedCertificate({
                image: ibmCertificate,
                title: "IBM Python for Data Science",
              })
            }
            className="mt-6 flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-indigo-400"
          >
            View Certificate
            <ExternalLink size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  </div>

  {/* ================= CERTIFICATE MARQUEE ================= */}

  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.15 }}
    className="mt-14"
  >
    <div className="mb-6 flex items-center justify-between gap-4">
      <div>
        <p className="font-mono-custom text-xs uppercase tracking-[0.2em] text-indigo-400">
          More Credentials
        </p>

        <h3 className="mt-2 font-display text-2xl font-bold">
          Learning beyond the classroom.
        </h3>
      </div>

      <div
        className={`hidden items-center gap-2 text-sm sm:flex ${
          darkMode ? "text-slate-500" : "text-slate-500"
        }`}
      >
        <Eye size={16} className="text-cyan-400" />
        Click certificate to view
      </div>
    </div>

    <div
      className={`relative overflow-hidden rounded-3xl border py-5 ${
        darkMode
          ? "border-white/10 bg-white/[0.025]"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <div className="certificate-marquee flex w-max gap-4 px-4">

        {[
          {
            title: "AWS Solutions Architecture",
            issuer: "AWS / Forage",
            image: awsCertificate,
          },
          {
            title: "Data Analytics & Visualization",
            issuer: "Accenture / Forage",
            image: accentureAnalyticsCertificate,
          },
          {
            title: "Data Analytics Job Simulation",
            issuer: "Deloitte / Forage",
            image: deloitteCertificate,
          },
          {
            title: "Data Visualisation",
            issuer: "Tata / Forage",
            image: tataCertificate,
          },
          {
            title: "Introduction to Data Science",
            issuer: "Cisco Networking Academy",
            image: ciscoCertificate,
          },
          {
            title: "Python Intermediate",
            issuer: "SoloLearn",
            image: sololearnCertificate,
          },
          {
            title: "Prompt Engineering",
            issuer: "Great Learning",
            image: promptCertificate,
          },
          {
            title: "Project Management",
            issuer: "Accenture / Forage",
            image: projectManagementCertificate,
          },
          {
            title: "SQL",
            issuer: "HackerRank",
            image: sqlCertificate,
          },

          /* Duplicate for infinite marquee */

          {
            title: "AWS Solutions Architecture",
            issuer: "AWS / Forage",
            image: awsCertificate,
          },
          {
            title: "Data Analytics & Visualization",
            issuer: "Accenture / Forage",
            image: accentureAnalyticsCertificate,
          },
          {
            title: "Data Analytics Job Simulation",
            issuer: "Deloitte / Forage",
            image: deloitteCertificate,
          },
          {
            title: "Data Visualisation",
            issuer: "Tata / Forage",
            image: tataCertificate,
          },
          {
            title: "Introduction to Data Science",
            issuer: "Cisco Networking Academy",
            image: ciscoCertificate,
          },
          {
            title: "Python Intermediate",
            issuer: "SoloLearn",
            image: sololearnCertificate,
          },
          {
            title: "Prompt Engineering",
            issuer: "Great Learning",
            image: promptCertificate,
          },
          {
            title: "Project Management",
            issuer: "Accenture / Forage",
            image: projectManagementCertificate,
          },
          {
            title: "SQL",
            issuer: "HackerRank",
            image: sqlCertificate,
          },
        ].map((certificate, index) => (
          <button
            type="button"
            key={`${certificate.title}-${index}`}
            onClick={() =>
              setSelectedCertificate({
                image: certificate.image,
                title: certificate.title,
              })
            }
            className={`group flex w-[285px] shrink-0 items-center gap-4 rounded-2xl border p-3 text-left transition duration-300 hover:-translate-y-1 ${
              darkMode
                ? "border-white/10 bg-[#0d1222]/80 hover:border-indigo-400/50"
                : "border-slate-200 bg-slate-50 hover:border-indigo-400/50"
            }`}
          >
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                <Eye size={18} className="text-white" />
              </div>
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {certificate.title}
              </p>

              <p
                className={`mt-1 truncate text-xs ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {certificate.issuer}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Gradient Edges */}

      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r ${
          darkMode ? "from-[#0b0f1e]" : "from-white"
        } to-transparent`}
      />

      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l ${
          darkMode ? "from-[#0b0f1e]" : "from-white"
        } to-transparent`}
      />
    </div>
  </motion.div>
</section>

{/* ================= CERTIFICATE MODAL ================= */}

<AnimatePresence>
  {selectedCertificate && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedCertificate(null)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 30 }}
        transition={{ type: "spring", stiffness: 250, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl border ${
          darkMode
            ? "border-white/15 bg-[#0d1222]"
            : "border-slate-200 bg-white"
        }`}
      >
        {/* Modal Header */}

        <div
          className={`flex items-center justify-between border-b px-5 py-4 ${
            darkMode
              ? "border-white/10 bg-white/[0.02]"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
              Certificate Preview
            </p>

            <h3 className="mt-1 font-display text-lg font-bold">
              {selectedCertificate.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCertificate(null)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
              darkMode
                ? "border-white/10 bg-white/[0.05] hover:bg-red-500/20 hover:text-red-400"
                : "border-slate-200 bg-white hover:bg-red-50 hover:text-red-500"
            }`}
            aria-label="Close certificate"
          >
            <X size={20} />
          </button>
        </div>

        {/* Certificate Image */}

        <div className="flex max-h-[75vh] items-center justify-center overflow-auto bg-black/20 p-4 sm:p-8">
          <img
            src={selectedCertificate.image}
            alt={selectedCertificate.title}
            className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
          />
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

{/* ================= EXPERIENCE ================= */}

<section
  id="experience"
  className={`relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
  {/* ================= SECTION HEADER ================= */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-20"
  >
    <div className="mb-5 flex items-center gap-4">
      <div className="h-[1px] w-12 bg-gradient-to-r from-indigo-500 to-cyan-400" />

      <span className="font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
        Professional Journey
      </span>
    </div>

    <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      Experience{" "}
      <span className="hero-gradient-text">Timeline.</span>
    </h2>

    <p
      className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
        darkMode ? "text-slate-400" : "text-slate-500"
      }`}
    >
      Building practical experience through internships, real-world projects,
      continuous learning, and professional growth.
    </p>
  </motion.div>

  {/* ================= TIMELINE ================= */}

  <div className="relative mx-auto max-w-6xl">
    {/* CENTER LINE - ONLY BETWEEN EXPERIENCE CARDS */}

    <div
      className={`absolute left-1/2 top-8 hidden h-[calc(100%-180px)] w-px -translate-x-1/2 lg:block ${
        darkMode
          ? "bg-gradient-to-b from-indigo-500 via-cyan-400 to-purple-500"
          : "bg-gradient-to-b from-indigo-300 via-cyan-400 to-purple-300"
      }`}
    />

    {/* ================= COGNIZANT ================= */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative mb-20 grid items-center gap-10 lg:grid-cols-2"
    >
      {/* LEFT CARD */}

      <div
        className={`relative rounded-3xl border p-6 transition duration-300 hover:-translate-y-2 sm:p-7 ${
          darkMode
            ? "border-white/10 bg-[#0d1222]/80 hover:border-indigo-400/40"
            : "border-slate-200 bg-white shadow-lg hover:border-indigo-300"
        }`}
      >
        {/* Current Badge */}

        <div className="mb-5 flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono-custom text-[9px] uppercase tracking-wider text-indigo-400">
              Current Journey
            </span>

            <span
              className={`text-sm ${
                darkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              2026 – Present
            </span>
          </div>
        </div>

        {/* Company */}

        <h3 className="font-display text-2xl font-bold sm:text-3xl">
          Cognizant
        </h3>

        <p className="mt-2 text-lg font-medium text-cyan-400">
          Programmer Analyst Trainee
        </p>

        {/* Description */}

        <p
          className={`mt-5 text-sm leading-7 sm:text-base ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Currently beginning my professional journey at Cognizant as a
          Programmer Analyst Trainee, focusing on strengthening my software
          engineering foundation and gaining exposure to enterprise-level
          technologies and collaborative development practices.
        </p>

        {/* Points */}

        <div className="mt-6 space-y-3">
          <div className="flex items-start gap-3">
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-indigo-400"
            />

            <p
              className={`text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Learning enterprise software development practices and
              industry-standard technologies.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-cyan-400"
            />

            <p
              className={`text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Developing technical skills through structured training and
              practical assignments.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-purple-400"
            />

            <p
              className={`text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Building a strong foundation for long-term professional growth.
            </p>
          </div>
        </div>

        {/* Skills */}

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Software Development",
            "Problem Solving",
            "Enterprise Systems",
            "Agile",
          ].map((skill) => (
            <span
              key={skill}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                darkMode
                  ? "border-indigo-400/20 bg-indigo-500/5 text-indigo-300"
                  : "border-indigo-200 bg-indigo-50 text-indigo-600"
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* CENTER DOT */}

      <div className="absolute left-1/2 top-10 z-20 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-indigo-400/40 bg-[#0d1222] shadow-lg shadow-indigo-500/30 lg:flex">
        <div className="h-3 w-3 rounded-full bg-indigo-400 shadow-lg shadow-indigo-400/80" />
      </div>

      {/* RIGHT SIDE STATUS */}

      <div className="flex justify-center lg:justify-start lg:pl-12">
        <div
          className={`max-w-sm rounded-2xl border p-6 ${
            darkMode
              ? "border-emerald-400/20 bg-emerald-400/[0.03]"
              : "border-emerald-200 bg-emerald-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
            </span>

            <span className="font-semibold text-emerald-400">
              Current Professional Journey
            </span>
          </div>

          <p
            className={`mt-4 text-sm leading-7 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Growing as a technology professional while gaining exposure to
            enterprise environments, modern development workflows, and
            industry practices.
          </p>
        </div>
      </div>
    </motion.div>

    {/* ================= PREVIOUS INTERNSHIP ================= */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative grid items-center gap-10 lg:grid-cols-2"
    >
      {/* LEFT SIDE INFO */}

      <div className="order-2 flex justify-center lg:order-1 lg:justify-end lg:pr-12">
        <div
          className={`max-w-sm rounded-2xl border p-6 ${
            darkMode
              ? "border-cyan-400/20 bg-cyan-400/[0.03]"
              : "border-cyan-200 bg-cyan-50"
          }`}
        >
          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono-custom text-[9px] uppercase tracking-wider text-cyan-400">
            Completed
          </span>

          <p
            className={`mt-4 text-sm leading-7 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            A valuable learning experience that strengthened my frontend
            development skills and understanding of responsive user interface
            design.
          </p>
        </div>
      </div>

      {/* CENTER DOT */}

      <div className="absolute left-1/2 top-10 z-20 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/40 bg-[#0d1222] shadow-lg shadow-cyan-500/30 lg:flex">
        <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/80" />
      </div>

      {/* RIGHT CARD */}

      <div
        className={`order-1 rounded-3xl border p-6 transition duration-300 hover:-translate-y-2 sm:p-7 lg:order-2 ${
          darkMode
            ? "border-white/10 bg-[#0d1222]/80 hover:border-cyan-400/40"
            : "border-slate-200 bg-white shadow-lg hover:border-cyan-300"
        }`}
      >
        {/* Badge */}

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono-custom text-[9px] uppercase tracking-wider text-cyan-400">
            Internship
          </span>

          <span
            className={`text-sm ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Previous Experience
          </span>
        </div>

        {/* Role */}

        <h3 className="font-display text-2xl font-bold sm:text-3xl">
          Web Development Internship
        </h3>

        <p className="mt-2 text-lg font-medium text-indigo-400">
          Junior Developer Intern
        </p>

        {/* Description */}

        <p
          className={`mt-5 text-sm leading-7 sm:text-base ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Gained hands-on experience in frontend development and responsive web
          design by working on practical interfaces and improving user-focused
          development skills.
        </p>

        {/* Points */}

        <div className="mt-6 space-y-3">
          <div className="flex items-start gap-3">
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-cyan-400"
            />

            <p
              className={`text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Developed responsive web interfaces using modern frontend
              technologies.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-indigo-400"
            />

            <p
              className={`text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Improved understanding of UI implementation and responsive design
              principles.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-purple-400"
            />

            <p
              className={`text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Strengthened frontend development skills through practical
              implementation and continuous learning.
            </p>
          </div>
        </div>

        {/* Skills */}

        <div className="mt-6 flex flex-wrap gap-2">
          {["HTML", "CSS", "Bootstrap", "Responsive Design"].map(
            (skill) => (
              <span
                key={skill}
                className={`rounded-full border px-3 py-1.5 text-xs ${
                  darkMode
                    ? "border-cyan-400/20 bg-cyan-500/5 text-cyan-300"
                    : "border-cyan-200 bg-cyan-50 text-cyan-600"
                }`}
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>
    </motion.div>
  </div>

  {/* ================= CAREER PROGRESSION ================= */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mx-auto mt-20 max-w-3xl"
  >
    <div
      className={`rounded-2xl border px-6 py-6 text-center backdrop-blur-xl sm:px-10 ${
        darkMode
          ? "border-indigo-400/30 bg-indigo-500/[0.04]"
          : "border-indigo-200 bg-indigo-50"
      }`}
    >
      <p className="font-mono-custom text-[10px] uppercase tracking-[0.3em] text-indigo-400">
        Career Progression
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm sm:gap-5 sm:text-base">
        <span
          className={darkMode ? "text-slate-300" : "text-slate-600"}
        >
          Junior Developer Intern
        </span>

        <ArrowRight size={18} className="text-indigo-400" />

        <span className="font-medium text-indigo-400">
          Programmer Analyst Trainee
        </span>

        <ArrowRight size={18} className="text-cyan-400" />

        <span
          className={darkMode ? "text-slate-300" : "text-slate-600"}
        >
          Growing Technology Professional
        </span>
      </div>
    </div>
  </motion.div>
</section>

{/* ================= CONTACT ================= */}

<section
  id="contact"
  className={`relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
  {/* Background Glow */}

  <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[140px]" />

  {/* Section Header */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-16 text-center"
  >
    <div className="mb-5 flex items-center justify-center gap-4">
      <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-indigo-500" />

      <span className="font-mono-custom text-xs uppercase tracking-[0.25em] text-indigo-400">
        Get In Touch
      </span>

      <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-400" />
    </div>

    <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      Let's Build Something{" "}
      <span className="hero-gradient-text">Amazing.</span>
    </h2>

    <p
      className={`mx-auto mt-5 max-w-2xl text-base leading-8 sm:text-lg ${
        darkMode ? "text-slate-400" : "text-slate-600"
      }`}
    >
      I'm always open to discussing new opportunities, interesting projects,
      and innovative ideas. Feel free to reach out and let's connect.
    </p>
  </motion.div>

  {/* Main Contact Grid */}

  <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr]">

    {/* ================= LEFT SIDE ================= */}

    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="space-y-5"
    >
      {/* Contact Intro Card */}

      <div
        className={`rounded-3xl border p-7 backdrop-blur-xl ${
          darkMode
            ? "border-white/10 bg-white/[0.03]"
            : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/20">
          <Mail size={24} />
        </div>

        <h3 className="font-display text-2xl font-bold">
          Let's connect
        </h3>

        <p
          className={`mt-3 leading-7 ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Whether you have an opportunity, project idea, or just want to
          connect, I'd love to hear from you.
        </p>
      </div>

      {/* Email */}

      <motion.a
        whileHover={{ y: -5 }}
        href="mailto:mandalamukesh70@gmail.com"
        className={`group flex items-center gap-5 rounded-2xl border p-5 transition-all duration-300 ${
          darkMode
            ? "border-white/10 bg-white/[0.03] hover:border-indigo-400/50 hover:bg-indigo-500/[0.05]"
            : "border-slate-200 bg-white hover:border-indigo-400/50 shadow-sm"
        }`}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 transition duration-300 group-hover:scale-110">
          <Mail size={21} />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Email
          </p>

          <p className="mt-1 font-medium">
            mandalamukesh70@gmail.com
          </p>
        </div>
      </motion.a>

      {/* Location */}

      <motion.div
        whileHover={{ y: -5 }}
        className={`flex items-center gap-5 rounded-2xl border p-5 transition-all duration-300 ${
          darkMode
            ? "border-white/10 bg-white/[0.03] hover:border-cyan-400/50 hover:bg-cyan-500/[0.05]"
            : "border-slate-200 bg-white hover:border-cyan-400/50 shadow-sm"
        }`}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
          <MapPin size={21} />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Location
          </p>

          <p className="mt-1 font-medium">
            Warangal, Telangana, India
          </p>
        </div>
      </motion.div>

      {/* Social Links */}

      <div className="grid grid-cols-2 gap-4">
        <motion.a
          whileHover={{ y: -5 }}
          href="https://github.com/MandalaMukesh04"
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-3 rounded-2xl border p-5 transition duration-300 ${
            darkMode
              ? "border-white/10 bg-white/[0.03] hover:border-indigo-400/50 hover:text-indigo-400"
              : "border-slate-200 bg-white hover:border-indigo-400/50 shadow-sm"
          }`}
        >
          <FaGithub size={20} />

          <span className="font-medium">GitHub</span>
        </motion.a>

        <motion.a
          whileHover={{ y: -5 }}
          href="https://www.linkedin.com/in/mandala-mukesh/"
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-3 rounded-2xl border p-5 transition duration-300 ${
            darkMode
              ? "border-white/10 bg-white/[0.03] hover:border-cyan-400/50 hover:text-cyan-400"
              : "border-slate-200 bg-white hover:border-cyan-400/50 shadow-sm"
          }`}
        >
          <FaLinkedinIn size={20} />

          <span className="font-medium">LinkedIn</span>
        </motion.a>
      </div>
    </motion.div>

    {/* ================= RIGHT SIDE CONTACT FORM ================= */}

    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`rounded-3xl border p-6 sm:p-8 ${
        darkMode
          ? "border-white/10 bg-[#0d1222]/70"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <div className="mb-8">
        <p className="font-mono-custom text-xs uppercase tracking-[0.2em] text-indigo-400">
          Send A Message
        </p>

        <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
          Start a conversation.
        </h3>

        <p
          className={`mt-3 leading-7 ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Fill out the form and I'll get back to you as soon as possible.
        </p>
      </div>

      {/* CONTACT FORM */}

      <form
        action="https://formsubmit.co/ajax/mandalamukesh70@gmail.com"
        method="POST"
        onSubmit={async (e) => {
          e.preventDefault();

          const form = e.target;
          const submitButton = form.querySelector("button[type='submit']");

          submitButton.disabled = true;
          submitButton.innerHTML = "Sending...";

          const formData = new FormData(form);

          try {
            const response = await fetch(form.action, {
              method: "POST",
              body: formData,
              headers: {
                Accept: "application/json",
              },
            });

            if (response.ok) {
              form.reset();

              submitButton.innerHTML = "Message Sent ✓";

              setTimeout(() => {
                submitButton.disabled = false;
                submitButton.innerHTML = `
                  Send Message
                `;
              }, 3000);
            } else {
              submitButton.disabled = false;
              submitButton.innerHTML = "Try Again";
            }
          } catch (error) {
            submitButton.disabled = false;
            submitButton.innerHTML = "Try Again";
          }
        }}
        className="space-y-5"
      >
        {/* FormSubmit Configuration */}

        <input
          type="hidden"
          name="_subject"
          value="New Portfolio Contact Message!"
        />

        <input
          type="hidden"
          name="_template"
          value="table"
        />

        <input
          type="hidden"
          name="_captcha"
          value="false"
        />

        {/* Name */}

        <div>
          <label
            className={`mb-2 block text-sm font-medium ${
              darkMode ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Your Name
          </label>

          <input
            type="text"
            name="name"
            required
            placeholder="Enter your name"
            className={`w-full rounded-xl border px-4 py-3.5 outline-none transition duration-300 ${
              darkMode
                ? "border-white/10 bg-white/[0.03] text-white placeholder:text-slate-500 focus:border-indigo-400/60 focus:bg-white/[0.05]"
                : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white"
            }`}
          />
        </div>

        {/* Email */}

        <div>
          <label
            className={`mb-2 block text-sm font-medium ${
              darkMode ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Email Address
          </label>

          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email"
            className={`w-full rounded-xl border px-4 py-3.5 outline-none transition duration-300 ${
              darkMode
                ? "border-white/10 bg-white/[0.03] text-white placeholder:text-slate-500 focus:border-indigo-400/60 focus:bg-white/[0.05]"
                : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white"
            }`}
          />
        </div>

        {/* Message */}

        <div>
          <label
            className={`mb-2 block text-sm font-medium ${
              darkMode ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Message
          </label>

          <textarea
            name="message"
            required
            rows="6"
            placeholder="Tell me about your project or opportunity..."
            className={`w-full resize-none rounded-xl border px-4 py-3.5 outline-none transition duration-300 ${
              darkMode
                ? "border-white/10 bg-white/[0.03] text-white placeholder:text-slate-500 focus:border-indigo-400/60 focus:bg-white/[0.05]"
                : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white"
            }`}
          />
        </div>

        {/* Submit Button */}

        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 font-medium text-white shadow-xl shadow-indigo-500/20 transition duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
        >
          Send Message

          <Send
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </button>
      </form>
    </motion.div>
  </div>

  {/* Bottom Availability */}

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className={`mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border px-6 py-5 sm:flex-row ${
      darkMode
        ? "border-emerald-400/15 bg-emerald-400/[0.03]"
        : "border-emerald-200 bg-emerald-50"
    }`}
  >
    <div className="flex items-center gap-3">
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
      </span>

      <div>
        <p className="font-semibold text-emerald-400">
          Open to opportunities
        </p>

        <p
          className={`mt-1 text-sm ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Available for exciting roles, collaborations, and projects.
        </p>
      </div>
    </div>

    <a
      href="#home"
      className="text-sm font-medium text-indigo-400 transition hover:text-cyan-400"
    >
      Back to top ↑
    </a>
  </motion.div>
</section>


      {/* ================= SCROLL TO TOP ================= */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => scrollToSection("home")}
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30 transition hover:-translate-y-1 hover:scale-105"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

{/* ================= FOOTER ================= */}

<footer
  className={`relative border-t ${
    darkMode
      ? "border-white/[0.08] bg-[#050713]"
      : "border-slate-200 bg-white"
  }`}
>
  {/* Top Glow */}
  <div className="pointer-events-none absolute left-1/2 top-0 h-[250px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/5 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-6">
    <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
      
      {/* ================= BRAND ================= */}

      <div>
        <a
          href="#home"
          className="group inline-flex items-center gap-3"
        >
          <div className="relative flex h-12 w-12 items-center justify-center">
            <img
              src={logo}
              alt="MM Logo"
              className={`h-10 w-10 object-contain transition duration-300 group-hover:scale-110 ${
                darkMode
                  ? "brightness-0 invert"
                  : "brightness-0"
              }`}
            />
          </div>

          <div>
            <h3 className="font-display text-xl font-bold tracking-tight">
              Mukesh Mandala
            </h3>

            <p className="mt-1 text-xs text-indigo-400">
              Data • AI • Development
            </p>
          </div>
        </a>

        <p
          className={`mt-5 max-w-sm leading-7 ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Passionate about transforming data into meaningful insights and
          building intelligent digital solutions that create real-world impact.
        </p>

        {/* Social Icons */}

        <div className="mt-6 flex items-center gap-3">
          <a
            href="https://github.com/MandalaMukesh04"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-400 ${
              darkMode
                ? "border-white/10 bg-white/[0.03]"
                : "border-slate-200 bg-slate-50"
            }`}
            aria-label="GitHub"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/mandala-mukesh/"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400 ${
              darkMode
                ? "border-white/10 bg-white/[0.03]"
                : "border-slate-200 bg-slate-50"
            }`}
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={19} />
          </a>

          <a
            href="mailto:mandalamukesh70@gmail.com"
            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition duration-300 hover:-translate-y-1 hover:border-violet-400 hover:text-violet-400 ${
              darkMode
                ? "border-white/10 bg-white/[0.03]"
                : "border-slate-200 bg-slate-50"
            }`}
            aria-label="Email"
          >
            <Mail size={19} />
          </a>
        </div>
      </div>

      {/* ================= NAVIGATION ================= */}

      <div>
        <p className="font-mono-custom text-xs uppercase tracking-[0.2em] text-indigo-400">
          Navigation
        </p>

        <div className="mt-6 flex flex-col gap-4">
          {[
            { name: "About Me", link: "#about" },
            { name: "Skills", link: "#skills" },
            { name: "Projects", link: "#projects" },
            { name: "Experience", link: "#experience" },
            { name: "Contact", link: "#contact" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.link}
              className={`group flex items-center gap-2 text-sm transition duration-300 hover:text-indigo-400 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              <ChevronRight
                size={15}
                className="text-indigo-400 transition-transform duration-300 group-hover:translate-x-1"
              />

              {item.name}
            </a>
          ))}
        </div>
      </div>

      {/* ================= CONTACT INFO ================= */}

      <div>
        <p className="font-mono-custom text-xs uppercase tracking-[0.2em] text-cyan-400">
          Let's Connect
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Email
            </p>

            <a
              href="mailto:mandalamukesh70@gmail.com"
              className={`mt-2 block text-sm font-medium transition hover:text-indigo-400 ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              mandalamukesh70@gmail.com
            </a>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Location
            </p>

            <p
              className={`mt-2 text-sm font-medium ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Warangal, Telangana, India
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Status
            </p>

            <div className="mt-2 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-sm font-medium text-emerald-400">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* ================= BOTTOM FOOTER ================= */}

    <div
      className={`mt-12 flex flex-col items-center justify-between gap-4 border-t pt-7 sm:flex-row ${
        darkMode ? "border-white/[0.08]" : "border-slate-200"
      }`}
    >
      <p
        className={`text-center text-sm ${
          darkMode ? "text-slate-500" : "text-slate-500"
        }`}
      >
        © {new Date().getFullYear()} Mukesh Mandala. All rights reserved.
      </p>

      <p
        className={`flex items-center gap-1 text-sm ${
          darkMode ? "text-slate-500" : "text-slate-500"
        }`}
      >
      </p>
    </div>
  </div>
</footer>
      {/* ================= PLACEHOLDER SECTIONS ================= */}
      
    </div>
  );
}

export default App;