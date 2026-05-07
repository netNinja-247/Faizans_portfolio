import { useState, useEffect, useRef } from "react";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import profileImg from "../assets/mypic.png";
import { FaGithub, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { CgMail } from "react-icons/cg";
import { useTheme } from "../ThemeContext";

const skills = [
  "React & Next.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "Redux Toolkit",
  "Framer Motion",
  "Responsive UI",
  "Component Design",
  "Performance",
  "Git & CI/CD",
  "Figma to Code",
  "Accessibility",
  "UI/UX",
];

const socialIcons = [
  {
    icon: <FaGithub size={13} />,
    href: "https://github.com/netNinja-247",
    label: "GitHub",
    color: "#6366f1",
  },
  {
    icon: <FaWhatsapp size={13} />,
    href: "https://wa.me/923343132727",
    label: "WhatsApp",
    color: "#25d366",
  },
  {
    icon: <FaLinkedin size={13} />,
    href: "https://www.linkedin.com/in/faizankhan21/",
    label: "LinkedIn",
    color: "#0077b5",
  },
  {
    icon: <AiFillInstagram size={13} />,
    href: "https://www.instagram.com/chfaizikhan/",
    label: "Instagram",
    color: "#e1306c",
  },
  {
    icon: <CgMail size={13} />,
    href: "mailto:faizan8021@gmail.com",
    label: "Email",
    color: "#a78bfa",
  },
];

// OrbitIcons removed (unused)

export default function Home() {
  const { theme } = useTheme();
  const scrollToSection = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="text-slate-200 scroll-mt-20 relative overflow-hidden"
      style={{
        paddingTop: "80px",
        paddingBottom: "40px",
        background: theme.gradientBg,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.primary}, transparent)` }}
      />
      <div
        className="absolute bottom-20 right-10 w-56 h-56 sm:w-96 sm:h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.secondary}, transparent)` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:flex lg:items-center lg:justify-between gap-12 py-6 relative z-10 w-full">
        {/* Text */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4 border"
            style={{
              background: `${theme.primary}1a`,
              borderColor: `${theme.primary}4d`,
              color: theme.accent,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            Available for new projects
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.15] tracking-tight"
            style={{ color: theme.text }}>
            Frontend Developer
            <br />
            <span className="gradient-text">Building Modern</span>
            <br />
            <span style={{ color: theme.subtext }}>Web Applications</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base font-medium" style={{ color: theme.accent }}>
            React & Next.js Specialist | Frontend Engineer
          </p>

          <p className="mt-3 max-w-xl text-xs sm:text-sm leading-relaxed" style={{ color: theme.subtext }}>
            I help businesses build modern, scalable web applications with React,
            Next.js, and TypeScript — focused on performance and great user experience.
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4 justify-center lg:justify-start">
            {skills.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-full text-xs font-medium cursor-default"
                style={{
                  background: `${theme.primary}1a`,
                  border: `1px solid ${theme.primary}40`,
                  color: theme.accent,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-row gap-3">
            <button
              onClick={() => scrollToSection("projects")}
              className="text-white font-semibold px-5 sm:px-8 h-10 sm:h-12 rounded-xl text-xs sm:text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: theme.gradient,
                boxShadow: `0 4px 20px ${theme.primary}66`,
              }}
            >
              View Projects
            </button>
            <a
              href="/resume.pdf"
              download="Muhammad_Faizan_Khan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 px-4 sm:px-6 h-10 sm:h-12 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 hover:scale-105"
              style={{
                border: `1px solid ${theme.primary}66`,
                color: theme.accent,
                background: `${theme.primary}0d`,
              }}
            >
              Resume <SaveAltIcon style={{ fontSize: 14 }} />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 sm:gap-8 justify-center lg:justify-start">
            {[
              { num: "1+", label: "Years Exp." },
              { num: "10+", label: "Projects Built" },
              { num: "15+", label: "React Projects" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <h3 className="gradient-text text-lg sm:text-2xl font-bold">
                  {stat.num}
                </h3>
                <p className="text-xs mt-0.5" style={{ color: theme.subtext }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Image with Orbit */}
        <div className="flex-1 flex justify-center mt-10 lg:mt-0">
          <div
            className="relative flex items-center justify-center"
            style={{ width: "min(300px, 80vw)", height: "min(300px, 80vw)" }}
          >
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: "100%",
                height: "100%",
                border: `1.5px dashed ${theme.primary}40`,
                animation: "spin 20s linear infinite",
              }}
            />
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: "80%",
                height: "80%",
                border: `1px solid ${theme.secondary}33`,
              }}
            />

            <OrbitIconsResponsive theme={theme} />

            <div className="relative z-20 float-animation">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{ background: theme.gradient }}
              />
              <div
                className="relative p-[3px] rounded-full"
                style={{ background: `${theme.gradient}, ${theme.accent}` }}
              >
                <div className="rounded-full overflow-hidden" style={{ background: theme.bg2 }}>
                  <img
                    src={profileImg}
                    alt="Muhammad Faizan Khan"
                    className="rounded-full object-cover"
                    style={{
                      width: "clamp(140px, 35vw, 200px)",
                      height: "clamp(140px, 35vw, 200px)",
                      transform: "scale(1.3)",
                      transformOrigin: "center center",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

function OrbitIconsResponsive({ theme }) {
  const [angle, setAngle] = useState(0);
  const [radius, setRadius] = useState(130);
  const [paused, setPaused] = useState(false);
  const [pressedIndex, setPressedIndex] = useState(null);
  const angleRef = useRef(angle);
  angleRef.current = angle;

  useEffect(() => {
    const updateRadius = () => {
      const size = Math.min(300, window.innerWidth * 0.8);
      setRadius(size * 0.45);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(
      () => setAngle((prev) => (prev + 0.3) % 360),
      16,
    );
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10 }}
    >
      {socialIcons.map((social, i) => {
        const deg = (angle + (i * 360) / socialIcons.length) * (Math.PI / 180);
        const x = Math.cos(deg) * radius;
        const y = Math.sin(deg) * radius;
        const isPressed = pressedIndex === i;
        return (
          <a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => { setPaused(false); setPressedIndex(null); }}
            onMouseDown={() => setPressedIndex(i)}
            onMouseUp={() => setPressedIndex(null)}
            className="pointer-events-auto absolute flex items-center justify-center rounded-full"
            style={{
              width: 30,
              height: 30,
              left: `calc(50% + ${x}px - 15px)`,
              top: `calc(50% + ${y}px - 15px)`,
              background: `${social.color}22`,
              border: `1.5px solid ${social.color}88`,
              color: social.color,
              backdropFilter: "blur(8px)",
              boxShadow: `0 0 8px ${social.color}44`,
              cursor: "pointer",
              transform: isPressed ? "scale(0.85)" : "scale(1.2)",
              transition: "transform 0.15s ease",
            }}
          >
            {social.icon}
          </a>
        );
      })}
    </div>
  );
}
