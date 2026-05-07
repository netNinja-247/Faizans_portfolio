import { FaCheckCircle } from "react-icons/fa";
import { useTheme } from "../ThemeContext";

const points = [
  "Frontend Expertise (Web)", "React & Next.js Specialist",
  "Clean & Scalable Component Architecture", "Production-Ready Code",
  "Smooth Animations & Interactions", "Responsive & Mobile-First Design",
  "Performance Optimization", "Accessible UI (WCAG)",
  "TypeScript Best Practices", "State Management (Redux Toolkit)",
  "Clear Communication", "Agile Development Process",
  "On-Time Delivery", "Post-Launch Support",
];

function WhyWorkWithMe() {
  const { theme } = useTheme();

  return (
    <section
      id="why-me"
      className="text-slate-200 py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{ background: theme.gradientBg }}
    >
      <div className="absolute top-1/2 left-1/2 w-64 h-64 sm:w-[600px] sm:h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.primary}, transparent)`, transform: "translate(-50%,-50%)" }} />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-3"
          style={{ background: `${theme.primary}1a`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
          Why Choose Me
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold" style={{ color: theme.text }}>
          Why Work{" "}
          <span className="gradient-text">
            With Me?
          </span>
        </h2>

        <p className="mt-3 max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed" style={{ color: theme.subtext }}>
          Specialized frontend solutions with deep expertise in React, Next.js, and modern UI
          development — delivering fast, beautiful, and accessible user experiences.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mt-8 sm:mt-12 text-left">
          {points.map((point, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all duration-300 hover:-translate-y-1 group cursor-default"
              style={{ background: `${theme.bg2}cc`, border: `1px solid ${theme.primary}1f` }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${theme.primary}66`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${theme.primary}1f`)}
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${theme.primary}26` }}>
                <FaCheckCircle style={{ color: theme.primary }} size={13} />
              </div>
              <span className="text-xs sm:text-sm group-hover:transition-colors duration-300" style={{ color: theme.subtext }}>
                {point}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyWorkWithMe;
