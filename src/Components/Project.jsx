import { useState } from "react";
import { FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useTheme } from "../ThemeContext";

const projects = [
  {
    title: "Gym Management System",
    description: "Web platform with React frontend for member management, class scheduling, and billing.",
    image: "https://gym-managment-system-drab.vercel.app/",
    liveUrl: "https://gym-managment-system-drab.vercel.app/",
    tag: "Web App",
    impact: ["Streamlined gym operations by 60%", "Automated member billing", "Real-time attendance tracking"],
  },
  {
    title: "Maxreminds Company System",
    description: "Enterprise management system with React dashboard for employee management and project tracking.",
    image: null, liveUrl: null, tag: "Enterprise",
    impact: ["Improved team productivity by 40%", "Centralized project management", "Real-time analytics dashboard"],
  },
  {
    title: "Online University Portal",
    description: "Educational platform with React frontend for course management and virtual classrooms.",
    image: null, liveUrl: null, tag: "Web App",
    impact: ["5,000+ concurrent students", "50% less admin workload", "95% student satisfaction"],
  },
];

function Project() {
  const [current, setCurrent] = useState(0);
  const { theme } = useTheme();
  const prev = () => setCurrent((c) => (c - 1 + projects.length) % projects.length);
  const next = () => setCurrent((c) => (c + 1) % projects.length);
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
              <iframe src={project.image} title={project.title} className="w-full h-full border-0" style={{ pointerEvents: "none" }} />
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
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-base sm:text-2xl font-bold leading-tight" style={{ color: theme.text }}>{project.title}</h3>
              <span className="text-xs px-2 py-1 rounded-full flex-shrink-0 font-medium"
                style={{ background: `${theme.primary}26`, color: theme.accent, border: `1px solid ${theme.primary}4d` }}>
                {project.tag}
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: theme.subtext }}>{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.impact.map((point, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs px-2 py-1.5 rounded-lg"
                  style={{ background: `${theme.primary}12`, border: `1px solid ${theme.primary}1f`, color: theme.subtext }}>
                  <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: theme.gradient }} />
                  {point}
                </div>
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
                    <button key={i} onClick={() => setCurrent(i)}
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
