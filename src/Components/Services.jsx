import { FaDatabase, FaCode, FaCloud, FaReact } from "react-icons/fa";
import { useTheme } from "../ThemeContext";

const serviceList = [
  { title: "Web App Development", description: "Responsive, high-performance web apps using React, Next.js, and TypeScript.", icon: <FaReact size={24} /> },
  { title: "UI/UX Implementation", description: "Pixel-perfect, accessible interfaces with Tailwind CSS and Framer Motion.", icon: <FaCode size={24} /> },
  { title: "Component Architecture", description: "Scalable, reusable component libraries with clean and maintainable code.", icon: <FaReact size={24} /> },
  { title: "Performance Optimization", description: "Fast load times, lazy loading, and smooth animations for the best UX.", icon: <FaCloud size={24} /> },
  { title: "State Management", description: "Efficient app state handling with Redux Toolkit and React Context.", icon: <FaDatabase size={24} /> },
];

function Services() {
  const { theme } = useTheme();

  return (
    <section
      id="services"
      className="py-16 sm:py-24 px-4 sm:px-6 text-slate-200 relative overflow-hidden"
      style={{ background: theme.gradientBg }}
    >
      <div className="absolute top-0 left-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.primary}0f, transparent)`, transform: "translateX(-50%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-3"
            style={{ background: `${theme.primary}1a`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
            What I Offer
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold" style={{ color: theme.text }}>
            Frontend{" "}
            <span className="gradient-text">
              Services
            </span>
          </h2>
          <p className="text-xs sm:text-sm mt-2 max-w-xl mx-auto" style={{ color: theme.subtext }}>
            Comprehensive development services from concept to deployment
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {serviceList.map((service) => (
            <div
              key={service.title}
              className="group p-4 sm:p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden"
              style={{ background: `${theme.bg2}cc`, border: `1px solid ${theme.primary}26` }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${theme.primary}80`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${theme.primary}26`)}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(circle at top left, ${theme.primary}20, transparent 60%)` }} />

              <div className="relative z-10">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${theme.primary}33`, color: theme.primary }}>
                  {service.icon}
                </div>
                <h3 className="text-sm sm:text-base font-semibold mb-2" style={{ color: theme.text }}>{service.title}</h3>
                <p className="text-xs leading-relaxed group-hover:transition-colors duration-300" style={{ color: theme.subtext }}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
