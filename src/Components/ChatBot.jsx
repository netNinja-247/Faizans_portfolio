import { useState, useRef, useEffect } from "react";
import { useTheme } from "../ThemeContext";
import { FaTimes, FaPaperPlane } from "react-icons/fa";
import { motion } from "framer-motion";

const responses = [
  { keys: ["hello", "hi", "hey", "salam", "assalam"], reply: "Hi there! 👋 I'm Muhammad Faizan Khan, Frontend Developer. How can I help you?" },
  { keys: ["skill", "tech", "stack", "know", "use"], reply: "I work with React, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, and Framer Motion." },
  { keys: ["project", "work", "built", "app"], reply: "I've built Gym Management System, Guffpuff Social App, Dating App, LittleReminds, Online University Portal and more!" },
  { keys: ["experience", "year", "exp"], reply: "I have 1+ year of experience in frontend web development." },
  { keys: ["hire", "available", "freelance", "job"], reply: "Yes, I'm available for new projects! Reach me at faizan8021@gmail.com or WhatsApp +92 334 3132727." },
  { keys: ["contact", "email", "whatsapp", "reach"], reply: "📧 faizan8021@gmail.com\n📱 +92 334 3132727\n💼 linkedin.com/in/faizankhan21" },
  { keys: ["price", "cost", "rate", "charge"], reply: "Rates depend on project scope. Let's discuss — email me at faizan8021@gmail.com!" },
  { keys: ["mobile", "react native", "android", "ios"], reply: "I focus on web development with React and Next.js. Feel free to ask about my web projects!" },
  { keys: ["location", "where", "city", "country"], reply: "I'm based in Dera Ghazi Khan, Pakistan — but I work with clients worldwide remotely." },
  { keys: ["github", "code", "portfolio"], reply: "Check my work at github.com/netNinja-247 and my portfolio here!" },
];

function getReply(input) {
  const lower = input.toLowerCase();
  for (const r of responses) {
    if (r.keys.some((k) => lower.includes(k))) return r.reply;
  }
  return "Thanks for reaching out! For detailed queries, email me at faizan8021@gmail.com 😊";
}

export default function ChatBot({ onClose }) {
  const { theme } = useTheme();
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm Muhammad Faizan Khan 👋 Ask me anything about my skills, projects or availability!" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    const updated = [...messages, { from: "user", text }];
    setMessages(updated);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: getReply(text) }]);
    }, 500);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col rounded-2xl overflow-hidden"
      style={{
        width: "min(320px, 90vw)",
        height: "420px",
        background: `${theme.bg2}f5`,
        border: `1px solid ${theme.primary}44`,
        boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 flex-shrink-0"
        style={{ background: theme.gradient }}>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white/30">
            <img src="/favicon.png" alt="Areez" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight" style={{ color: "#ffffff" }}>Muhammad Faizan Khan</div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/70 text-xs">Online</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
          <FaTimes size={13} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-2"
        style={{ scrollbarWidth: "thin", scrollbarColor: `${theme.primary}33 transparent` }}>
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
            <div className="px-3 py-2 rounded-2xl text-xs leading-relaxed max-w-[80%] whitespace-pre-line"
              style={msg.from === "user"
                ? { background: theme.gradient, color: "#fff", borderBottomRightRadius: "4px" }
                : { background: `${theme.primary}18`, color: theme.text, border: `1px solid ${theme.primary}22`, borderBottomLeftRadius: "4px" }
              }>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-3 py-3 flex gap-2 items-center flex-shrink-0"
        style={{ borderTop: `1px solid ${theme.primary}22` }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type a message..."
          className="flex-1 rounded-xl px-3 py-2 text-xs focus:outline-none"
          style={{
            background: `${theme.primary}14`,
            border: `1px solid ${theme.primary}33`,
            color: theme.text,
          }}
        />
        <button onClick={send} disabled={!input.trim()}
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all hover:scale-110 disabled:opacity-40"
          style={{ background: theme.gradient }}>
          <FaPaperPlane size={11} color="#fff" />
        </button>
      </div>
    </motion.div>
  );
}
