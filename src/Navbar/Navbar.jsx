import { useState, useEffect, useRef } from "react";
import { useTheme } from "../ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const themeColors = {
  purple: { dot: "#8b5cf6", label: "Purple" },
  ocean: { dot: "#0ea5e9", label: "Ocean" },
  emerald: { dot: "#10b981", label: "Emerald" },
  sunset: { dot: "#f97316", label: "Sunset" },
  grey: { dot: "#94a3b8", label: "Grey" },
  rose: { dot: "#f43f5e", label: "Rose" },
  amber: { dot: "#f59e0b", label: "Amber" },
  light: { dot: "#6366f1", label: "Light", isLight: true },
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false); // eslint-disable-line
  const [showThemes, setShowThemes] = useState(false);
  const dropdownRef = useRef(null);
  const { theme, themeName, setThemeName } = useTheme();
  const sections = ["home", "about", "services", "projects", "contact"];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      setIsScrolled(window.scrollY > 20);
      for (let sec of sections) {
        const el = document.getElementById(sec);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(sec); break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowThemes(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (!element) return;
    window.scrollTo({ top: element.offsetTop - 100, behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-4 left-1/2 z-50 transition-all duration-500"
        style={{
          transform: "translateX(-50%)",
          width: "min(92%, 1100px)",
          borderRadius: "16px",
          border: `1.5px solid ${theme.primary}40`,
          background: theme.glass ?? `${theme.bg1}55`,
          backdropFilter: "blur(20px) saturate(200%) brightness(1.1)",
          WebkitBackdropFilter: "blur(20px) saturate(200%) brightness(1.1)",
          boxShadow: `0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(255,255,255,0.04)`,
        }}
        aria-label="Main Navigation"
      >
        <div className="px-5 h-16 flex justify-between items-center">
          {/* Logo */}
          <div>
            <div className="text-xl font-bold tracking-wide" style={{ color: theme.text }}>
              Muhammad Faizan <span className="gradient-text">Khan</span>
            </div>
            <div className="text-xs font-normal tracking-wider" style={{ color: theme.accent }}>
              Frontend Developer
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-1" style={{ overflow: "visible" }}>
            {sections.map((item) => (
              <li key={item} style={{ overflow: "visible" }}>
                <button
                  onClick={() => scrollToSection(item)}
                  className="relative transition-all duration-300 text-sm"
                  style={{
                    width: "80px",
                    height: "44px",
                    borderRadius: "12px",
                    border: "none",
                    background: activeSection === item ? `${theme.primary}18` : "transparent",
                    color: activeSection === item ? theme.primary : theme.subtext,
                    fontWeight: activeSection === item ? 700 : 400,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    padding: 0,
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== item) {
                      e.currentTarget.style.background = `${theme.primary}0d`;
                      e.currentTarget.style.color = theme.primary;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== item) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = theme.subtext;
                    }
                  }}
                >
                  {/* Bottom bar — attached to bottom edge, inside box */}
                  {activeSection === item && (
                    <span
                      style={{
                        position: "absolute",
                        bottom: "0px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "40%",
                        height: "3px",
                        borderRadius: "9999px 9999px 0 0",
                        background: theme.primary,
                      }}
                    />
                  )}
                  <span style={{ fontSize: "13px", fontWeight: activeSection === item ? 700 : 400, letterSpacing: "0.01em" }}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-3">
            <div className="relative" ref={dropdownRef}>
              <motion.button
                onClick={() => setShowThemes(!showThemes)}
                whileTap={{ scale: 0.88 }}
                className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-sm font-medium transition-all duration-300"
                style={{ border: `1px solid ${theme.primary}55`, color: theme.accent, background: `${theme.primary}11` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${theme.primary}28`;
                  e.currentTarget.style.borderColor = `${theme.primary}99`;
                  e.currentTarget.style.boxShadow = `0 0 12px ${theme.primary}44`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${theme.primary}11`;
                  e.currentTarget.style.borderColor = `${theme.primary}55`;
                  e.currentTarget.style.boxShadow = "none";
                }}
                aria-label="Change theme"
              >
                <SunIcon />
              </motion.button>
              {showThemes && (
                <div className="absolute right-0 top-11 rounded-xl p-2 flex flex-col gap-1 min-w-[130px]"
                  style={{ background: `${theme.bg2}f0`, border: `1px solid ${theme.primary}33`, backdropFilter: "blur(20px)", boxShadow: `0 8px 32px rgba(0,0,0,0.4)`, zIndex: 100 }}>
                  {Object.entries(themeColors).map(([key, val]) => (
                    <button key={key} onClick={() => { setThemeName(key); setShowThemes(false); }}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 text-left"
                      style={{ background: themeName === key ? `${theme.primary}22` : "transparent", color: themeName === key ? theme.accent : "#94a3b8", border: themeName === key ? `1px solid ${theme.primary}44` : "1px solid transparent" }}
                      onMouseEnter={(e) => {
                        if (themeName !== key) {
                          e.currentTarget.style.background = `${theme.primary}14`;
                          e.currentTarget.style.borderColor = `${theme.primary}33`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (themeName !== key) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.borderColor = "transparent";
                        }
                      }}
                    >
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: val.dot }} />
                      {val.label}
                      {themeName === key && <span className="ml-auto">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => scrollToSection("contact")}
              className="flex items-center gap-2 px-5 h-9 rounded-lg text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{ background: theme.gradient, boxShadow: `0 2px 15px ${theme.primary}66` }}>
              Hire Me
            </button>
          </div>

          {/* Hamburger */}
          <button className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            <motion.span animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block w-6 h-0.5 rounded-full origin-center"
              style={{ background: theme.accent }} />
            <motion.span animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="block w-6 h-0.5 rounded-full"
              style={{ background: theme.accent }} />
            <motion.span animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block w-6 h-0.5 rounded-full origin-center"
              style={{ background: theme.accent }} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-72 z-50 md:hidden flex flex-col"
              style={{
                background: `${theme.bg1}fd`,
                borderLeft: `1px solid ${theme.primary}33`,
                boxShadow: `-8px 0 40px rgba(0,0,0,0.5)`,
              }}
            >
              {/* Nav Links */}
              <nav className="flex flex-col px-4 pt-6 gap-1">
                {sections.map((item, i) => (
                  <motion.button
                    key={item}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 + 0.1, duration: 0.3 }}
                    onClick={() => scrollToSection(item)}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-200"
                    style={{
                      color: activeSection === item ? theme.accent : "#94a3b8",
                      background: activeSection === item ? `${theme.primary}18` : "transparent",
                      border: activeSection === item ? `1px solid ${theme.primary}33` : "1px solid transparent",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: activeSection === item ? theme.accent : "#475569" }} />
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </motion.button>
                ))}
              </nav>

              {/* Theme dropdown (shows above bottom bar) */}
              <AnimatePresence>
                {showThemes && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="px-4 pb-3"
                    style={{ borderTop: `1px solid ${theme.primary}22` }}
                  >
                    <p className="text-xs px-1 py-3" style={{ color: theme.accent }}>Choose Theme</p>
                    <div className="grid grid-cols-4 gap-2">
                      {Object.entries(themeColors).map(([key, val], i) => (
                        <motion.button
                          key={key}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.04 }}
                          onClick={() => { setThemeName(key); setShowThemes(false); }}
                          className="flex flex-col items-center gap-1.5 py-2 px-1 rounded-xl text-xs font-medium transition-all duration-200"
                          style={{
                            background: themeName === key ? `${theme.primary}25` : `${theme.primary}0a`,
                            border: `1px solid ${themeName === key ? theme.primary : theme.primary + "22"}`,
                            color: themeName === key ? theme.accent : "#64748b",
                          }}
                          onMouseEnter={(e) => {
                            if (themeName !== key) {
                              e.currentTarget.style.background = `${theme.primary}18`;
                              e.currentTarget.style.borderColor = `${theme.primary}55`;
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (themeName !== key) {
                              e.currentTarget.style.background = `${theme.primary}0a`;
                              e.currentTarget.style.borderColor = `${theme.primary}22`;
                            }
                          }}
                        >
                          <span className="w-4 h-4 rounded-full" style={{
                            background: val.dot,
                            boxShadow: themeName === key ? `0 0 8px ${val.dot}` : "none"
                          }} />
                          {val.label}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom row: Sun + Hire Me */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="px-4 pb-8 pt-3 flex gap-3"
                style={{ borderTop: `1px solid ${theme.primary}22` }}
              >
                {/* Sun / Theme toggle */}
                <button
                  onClick={() => setShowThemes(!showThemes)}
                  className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0 transition-all duration-300"
                  style={{
                    background: showThemes ? theme.gradient : `${theme.primary}18`,
                    border: `1px solid ${theme.primary}55`,
                    color: theme.accent,
                  }}
                  onMouseEnter={(e) => {
                    if (!showThemes) {
                      e.currentTarget.style.background = `${theme.primary}30`;
                      e.currentTarget.style.borderColor = `${theme.primary}99`;
                      e.currentTarget.style.boxShadow = `0 0 12px ${theme.primary}44`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!showThemes) {
                      e.currentTarget.style.background = `${theme.primary}18`;
                      e.currentTarget.style.borderColor = `${theme.primary}55`;
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}
                  aria-label="Change theme"
                >
                  <SunIcon />
                </button>

                {/* Hire Me */}
                <button
                  onClick={() => scrollToSection("contact")}
                  className="flex items-center justify-center gap-2 flex-1 h-11 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: theme.gradient, boxShadow: `0 4px 20px ${theme.primary}55` }}
                >
                  Hire Me
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
