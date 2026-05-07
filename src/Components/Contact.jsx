import { useState } from "react";
import { motion } from "framer-motion";
import SendIcon from "@mui/icons-material/Send";
import { useTheme } from "../ThemeContext";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "8285363f-21e2-4629-a363-f2a4a119d738";

function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const { theme } = useTheme();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ ok: false, msg: "Please fill all fields." }); return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus({ ok: false, msg: "Please enter a valid email." }); return false;
    }
    return true;
  };

  const sendMessage = async (e) => {
    e?.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setStatus(null);

    try {
      const body = new FormData();
      body.append("access_key", WEB3FORMS_KEY);
      body.append("name", formData.name);
      body.append("email", formData.email);
      body.append("message", formData.message);
      body.append("subject", `New message from ${formData.name}`);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({ ok: true, msg: "Message sent successfully!" });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ ok: false, msg: data.message || "Something went wrong." });
      }
    } catch {
      setStatus({ ok: false, msg: "Something went wrong. Please try again." });
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="w-full py-16 sm:py-20 px-4 sm:px-6 min-h-screen relative overflow-hidden"
      style={{ background: theme.gradientBg }}
    >
      <div className="absolute top-10 left-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.primary}12, transparent)` }} />
      <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.secondary}12, transparent)` }} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-3"
            style={{ background: `${theme.primary}1a`, border: `1px solid ${theme.primary}4d`, color: theme.accent }}>
            Get In Touch
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight" style={{ color: theme.text }}>
            Need a Reliable{" "}
            <span className="gradient-text">Frontend Developer?</span>
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed mt-3 max-w-xl mx-auto" style={{ color: theme.subtext }}>
            Building a web app or need a modern frontend solution? Let's talk.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 sm:gap-12">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }} viewport={{ once: true }}
            className="w-full lg:flex-1 lg:max-w-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&q=80"
              alt="Contact Visual"
              className="w-full max-w-xs mx-auto lg:mx-0 rounded-2xl object-cover float-animation"
              style={{ height: "160px", border: `1px solid ${theme.primary}4d` }}
            />
            <div className="mt-4 space-y-3">
              {[
                { label: "Email", value: "faizan8021@gmail.com" },
                { label: "WhatsApp", value: "+92 334 3132727" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: `${theme.primary}12`, border: `1px solid ${theme.primary}26` }}>
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: theme.gradient }} />
                  <span className="text-xs" style={{ color: theme.subtext }}>{item.label}:</span>
                  <span className="text-xs font-medium" style={{ color: theme.text }}>{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }} viewport={{ once: true }}
            className="w-full lg:flex-1 p-4 sm:p-8 rounded-2xl"
            style={{ background: `${theme.bg2}e6`, border: `1px solid ${theme.primary}33` }}
          >
            <form onSubmit={sendMessage} className="flex flex-col gap-3">
              {[
                { type: "text", name: "name", placeholder: "Your Name", value: formData.name },
                { type: "email", name: "email", placeholder: "Your Email", value: formData.email },
              ].map((field) => (
                <input
                  key={field.name} type={field.type} name={field.name}
                  value={field.value} onChange={handleChange} placeholder={field.placeholder}
                  required
                  className="rounded-xl px-4 h-10 sm:h-12 focus:outline-none text-xs sm:text-sm"
                  style={{ background: `${theme.primary}14`, border: `1px solid ${theme.primary}33`, color: theme.text }}
                />
              ))}
              <textarea
                name="message" value={formData.message} onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                className="rounded-xl px-4 py-3 h-24 sm:h-32 resize-none focus:outline-none text-xs sm:text-sm"
                style={{ background: `${theme.primary}14`, border: `1px solid ${theme.primary}33`, color: theme.text }}
              />

              {status && (
                <p className={`text-xs text-center font-medium ${status.ok ? "text-green-400" : "text-red-400"}`}>
                  {status.msg}
                </p>
              )}

              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="h-10 sm:h-12 text-white font-semibold rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-70"
                style={{ background: theme.gradient, boxShadow: `0 4px 20px ${theme.primary}66` }}
              >
                {loading ? "Sending..." : "Send Message"}
                <SendIcon style={{ fontSize: 16 }} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
