import { useEffect, useRef, useState } from "react";
import { useTheme } from "../ThemeContext";

const skills = [
  "React & Next.js", "TypeScript & JavaScript",
  "Redux Toolkit", "Responsive UI/UX", "Tailwind CSS & Styled Components",
  "Framer Motion & Animations", "Component Architecture", "Performance Optimization",
  "State Management", "Git & Version Control",
];

function Aboutme() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="text-slate-200 px-4 sm:px-6 md:px-12 py-16 sm:py-24 min-h-screen flex flex-col justify-center relative overflow-hidden"
      style={{ background: theme.gradientBg }}
    >
      <div className="absolute top-10 right-10 w-48 h-48 sm:w-80 sm:h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.primary}14, transparent)` }} />
      <div className="absolute bottom-10 left-10 w-40 h-40 sm:w-64 sm:h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.secondary}14, transparent)` }} />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 sm:gap-16 relative z-10">
        <div className={`flex-1 transition-all duration-1000 ease-out ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: `${theme.primary}1a`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
            About Me
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: theme.text }}>
            Frontend{" "}
            <span className="gradient-text">
              Development Expertise
            </span>
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: theme.subtext }}>
            Frontend developer with strong expertise in building modern, responsive web
            applications. Specialized in React, Next.js, and TypeScript to deliver
            pixel-perfect, high-performance user interfaces.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {skills.map((skill) => (
              <div key={skill}
                className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 hover:scale-105"
                style={{ background: `${theme.primary}12`, border: `1px solid ${theme.primary}26` }}>
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: theme.gradient }} />
                <span className="text-xs font-medium" style={{ color: theme.subtext }}>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`flex-1 flex justify-center transition-all duration-1000 ease-out ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl blur-2xl opacity-25"
              style={{ background: theme.gradient }} />
            <div className="relative p-[3px] rounded-2xl" style={{ background: theme.gradient }}>
              <img
                src="https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?w=500&q=80"
                alt="Frontend Development"
                className="rounded-xl shadow-2xl object-cover"
                style={{ background: theme.bg2, width: "clamp(220px, 60vw, 320px)", height: "clamp(220px, 60vw, 320px)" }}
              />
            </div>
            <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-xl text-xs font-semibold text-white"
              style={{ background: theme.gradient, boxShadow: `0 4px 20px ${theme.primary}80` }}>
              1+ Year Experience
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Aboutme;
