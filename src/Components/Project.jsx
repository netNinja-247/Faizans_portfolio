import { useState, useEffect } from "react";
import { FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useTheme } from "../ThemeContext";

const projects = [
  {
    title: "Restaurant Operating System (ROS)",
    role: "Frontend Developer · Collaborative Project",
    description:
      "Co-developed the comprehensive frontend for a high-performance Restaurant Operating System designed to optimize day-to-day hospitality workflows, streamline order tracking, and enhance administrative restaurant management.",
    image: "https://ros-fe.vercel.app/",
    liveUrl: "https://ros-fe.vercel.app/",
    tag: "Web App",
    techStack: ["React.js", "JavaScript", "Redux Toolkit", "Tailwind CSS", "React Router"],
    impact: [
      "Interactive Operational Dashboard for live orders & table layouts",
      "Advanced Analytics & Sales Reporting",
      "AI-Driven Workflow Integration for stock reporting",
      "Role-Based Views: Admin, Kitchen & Billing",
      "State-Driven multi-step ordering forms",
    ],
  },
  {
    title: "OmniBus – Smart Transport Management",
    role: "Frontend Developer · Collaborative Project",
    description:
      "Co-developed the frontend for an advanced web-based transit and fleet operational portal designed to centralize vehicle schedules, ticketing workflows, and terminal tracking for modern logistics and transport systems.",
    image: "https://omni-bus.vercel.app/",
    liveUrl: "https://omni-bus.vercel.app/",
    tag: "Web App",
    techStack: ["React.js", "JavaScript", "Zustand", "Tailwind CSS", "React Router"],
    impact: [
      "Fleet & Route Planner with real-time timetables",
      "Unified Ticketing Dashboard for reservations & seat allocation",
      "Operational Metrics Analytics across terminals",
      "Complex client-side sorting & filtering for large-scale route tables",
    ],
  },
  {
    title: "Gym Management System (GMS)",
    role: "Frontend Developer · Collaborative Project",
    description:
      "Developed in a 2-person team, this responsive web application streamlines fitness center operations, member tracking, and membership management. Focused on modern frontend architecture and seamless UX.",
    image: "https://gym-managnment-system.vercel.app/",
    liveUrl: "https://gym-managnment-system.vercel.app/",
    tag: "Web App",
    techStack: ["React.js", "JavaScript", "Redux Toolkit", "Material UI", "React Router"],
    impact: [
      "Member profile management interfaces",
      "Membership package display & navigation",
      "Responsive design for seamless UX",
    ],
  },
];

function Project() {
  const [current, setCurrent] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(false);
  const { theme } = useTheme();

  const prev = () => {
    setIframeLoading(true);
    setCurrent((c) => (c - 1 + projects.length) % projects.length);
  };
  const next = () => {
    setIframeLoading(true);
    setCurrent((c) => (c + 1) % projects.length);
  };
  const goTo = (i) => {
    if (i !== current) setIframeLoading(true);
    setCurrent(i);
  };

  // Reset loading state when project changes
  useEffect(() => {
    setIframeLoading(true);
  }, [current]);

  const project = projects[current];

  return (
    <section
      id="projects"
      className="text-slate-200 py-16 sm:py-28 px-4 sm:px-6 scroll-mt-20 relative overflow-hidden"
      style={{ background: theme.gradientBg }}
    >
      <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.secondary}12, transparent)` }} />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-3"
            style={{ background: `${theme.primary}1a`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
            My Work
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold" style={{ color: theme.text }}>
            Frontend{" "}
            <span className="gradient-text">
              Projects
            </span>
          </h2>
          <p className="max-w-xl mx-auto mt-2 text-xs sm:text-sm" style={{ color: theme.subtext }}>
            Web applications built with React, Next.js, TypeScript, and modern frontend tools.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden"
          style={{ background: `${theme.bg2}e6`, border: `1px solid ${theme.primary}33` }}>

          {/* Preview */}
          <div className="relative w-full overflow-hidden" style={{ height: "clamp(180px, 45vw, 300px)" }}>
            {project.image ? (
              <>
                {/* Circular loading spinner */}
                {iframeLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10"
                    style={{ background: `linear-gradient(135deg, ${theme.primary}1a, ${theme.secondary}1a)` }}>
                    <div className="relative w-14 h-14">
                      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                        <circle cx="28" cy="28" r="24" fill="none" stroke={`${theme.primary}33`} strokeWidth="4" />
                        <circle
                          cx="28" cy="28" r="24" fill="none"
                          stroke="url(#spinnerGrad)" strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray="150.8"
                          strokeDashoffset="113"
                          style={{ animation: "spin 1s linear infinite" }}
                        />
                        <defs>
                          <linearGradient id="spinnerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={theme.primary} />
                            <stop offset="100%" stopColor={theme.secondary} />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-lg">🌐</span>
                    </div>
                    <p className="text-xs mt-3" style={{ color: theme.subtext }}>Loading preview...</p>
                  </div>
                )}
                <iframe
                  key={current}
                  src={project.image}
                  title={project.title}
                  className="w-full h-full border-0"
                  style={{ pointerEvents: "none", opacity: iframeLoading ? 0 : 1, transition: "opacity 0.3s ease" }}
                  onLoad={() => setIframeLoading(false)}
                />
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2"
                style={{ background: `linear-gradient(135deg, ${theme.primary}1a, ${theme.secondary}1a)` }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: `${theme.primary}33`, border: `1px solid ${theme.primary}4d` }}>
                  <span className="text-xl">🚀</span>
                </div>
                <p className="text-slate-500 text-xs">Preview coming soon</p>
              </div>
            )}
            <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium"
              style={{ background: `${theme.bg1}d9`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
              {current + 1} / {projects.length}
            </div>
          </div>

          {/* Info */}
          <div className="p-4 sm:p-8">
            <div className="flex items-start justify-between gap-3 mb-1">
              <h3 className="text-base sm:text-2xl font-bold leading-tight" style={{ color: theme.text }}>{project.title}</h3>
              <span className="text-xs px-2 py-1 rounded-full flex-shrink-0 font-medium"
                style={{ background: `${theme.primary}26`, color: theme.accent, border: `1px solid ${theme.primary}4d` }}>
                {project.tag}
              </span>
            </div>

            {/* Role */}
            <p className="text-xs mb-2 font-medium" style={{ color: theme.accent }}>{project.role}</p>

            <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: theme.subtext }}>{project.description}</p>

            {/* Key Features */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.impact.map((point, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs px-2 py-1.5 rounded-lg"
                  style={{ background: `${theme.primary}12`, border: `1px solid ${theme.primary}1f`, color: theme.subtext }}>
                  <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: theme.gradient }} />
                  {point}
                </div>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.techStack.map((tech, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded-md font-medium"
                  style={{ background: `${theme.secondary}1a`, color: theme.secondary, border: `1px solid ${theme.secondary}33` }}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button onClick={prev}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ background: `${theme.primary}26`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
                  <FaChevronLeft size={12} />
                </button>
                <button onClick={next}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ background: `${theme.primary}26`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
                  <FaChevronRight size={12} />
                </button>
                <div className="flex gap-1 ml-1">
                  {projects.map((_, i) => (
                    <button key={i} onClick={() => goTo(i)}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: i === current ? "16px" : "5px",
                        height: "5px",
                        background: i === current ? theme.gradient : `${theme.primary}4d`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 sm:px-5 h-8 sm:h-10 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                  style={{ background: theme.gradient, boxShadow: `0 4px 15px ${theme.primary}66` }}>
                  Live Demo <FaExternalLinkAlt size={10} />
                </a>
              ) : (
                <span className="text-xs text-slate-600 italic">Link coming soon</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Project;
