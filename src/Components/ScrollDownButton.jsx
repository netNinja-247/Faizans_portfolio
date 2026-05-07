import { useState } from "react";
import { FaWhatsapp, FaChevronDown, FaTimes, FaLinkedin, FaCommentDots } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../ThemeContext";
import ChatBot from "./ChatBot";

export default function ScrollDownButton() {
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const { theme } = useTheme();

  const options = [
    {
      label: "Chat on WhatsApp",
      sub: "+92 334 3132727",
      href: "https://wa.me/923343132727",
      icon: <FaWhatsapp size={18} />,
      color: "#25d366",
    },
    {
      label: "View LinkedIn Profile",
      sub: "Muhammad Faizan Khan",
      href: "https://www.linkedin.com/in/faizankhan21/",
      icon: <FaLinkedin size={18} />,
      color: "#0077b5",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Chatbot window */}
      <AnimatePresence>
        {chatOpen && (
          <ChatBot onClose={() => setChatOpen(false)} />
        )}
      </AnimatePresence>

      {/* Contact options popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-2"
          >
            {options.map((opt, i) => (
              <a
                key={i}
                href={opt.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105"
                style={{
                  background: `${theme.bg2}f2`,
                  border: `1px solid ${theme.primary}4d`,
                  boxShadow: `0 8px 30px rgba(0,0,0,0.4)`,
                  minWidth: "200px",
                  color: theme.text,
                }}
              >
                <span className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${opt.color}22`, color: opt.color }}>
                  {opt.icon}
                </span>
                <div>
                  <div className="text-sm font-semibold" style={{ color: theme.text }}>{opt.label}</div>
                  <div className="text-xs" style={{ color: theme.subtext }}>{opt.sub}</div>
                </div>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buttons row */}
      <div className="flex items-center gap-3">

        {/* Chat with AI button */}
        <motion.button
          onClick={() => { setChatOpen(!chatOpen); setOpen(false); }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
          style={{
            background: chatOpen ? theme.gradient : `${theme.bg2}f0`,
            border: `2px solid ${theme.primary}88`,
            boxShadow: `0 4px 20px ${theme.primary}55`,
            color: chatOpen ? "#ffffff" : theme.primary,
          }}
          title="Chat with Faizan AI"
        >
          <FaCommentDots size={18} />
        </motion.button>

        {/* Main contact button */}
        <motion.button
          onClick={() => { setOpen(!open); setChatOpen(false); }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300"
          style={{
            background: theme.gradient,
            boxShadow: `0 4px 20px ${theme.primary}80`,
          }}
        >
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
            {open ? <FaTimes size={18} /> : <FaChevronDown size={18} />}
          </motion.div>
        </motion.button>

      </div>
    </div>
  );
}
