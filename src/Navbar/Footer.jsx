import React from "react";
import { motion } from "framer-motion";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import { CiLinkedin } from "react-icons/ci";
import { CgMail } from "react-icons/cg";
import { AiFillInstagram } from "react-icons/ai";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { useTheme } from "../ThemeContext";

function Footer() {
  const { theme } = useTheme();
  const scrollToSection = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const navLinks = [
    { id: "home", icon: <HomeOutlinedIcon fontSize="small" />, label: "Home" },
    { id: "about", icon: <PersonOutlineOutlinedIcon fontSize="small" />, label: "About Me" },
    { id: "contact", icon: <CallOutlinedIcon fontSize="small" />, label: "Contact" },
  ];

  const socialLinks = [
    { href: "mailto:faizan8021@gmail.com", icon: <CgMail />, label: "Email" },
    { href: "https://wa.me/923343132727", icon: <FaWhatsapp />, label: "WhatsApp" },
    { href: "https://github.com/netNinja-247", icon: <FaGithub />, label: "GitHub" },
    { href: "https://www.linkedin.com/in/faizankhan21/", icon: <CiLinkedin />, label: "LinkedIn" },
    { href: "https://www.instagram.com/chfaizikhan/", icon: <AiFillInstagram />, label: "Instagram" },
  ];

  return (
    <motion.footer
      id="footer"
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }} viewport={{ once: true }}
      className="w-full py-10 sm:py-14 flex flex-col items-center gap-6 sm:gap-8 relative overflow-hidden px-4"
      style={{
        background: `linear-gradient(135deg, ${theme.bg1} 0%, ${theme.bg2} 100%)`,
        borderTop: `1px solid ${theme.primary}33`,
      }}
    >
      <div className="absolute top-0 left-1/2 w-64 h-24 blur-3xl opacity-10 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, ${theme.primary}, transparent)`, transform: "translateX(-50%)" }} />



      <div className="flex flex-row items-center justify-center gap-4 sm:gap-6 text-slate-400 flex-wrap">
        {navLinks.map((link) => (
          <motion.div
            key={link.id} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300 }}
            className="flex items-center gap-1.5 cursor-pointer text-xs sm:text-sm transition-colors"
            onClick={() => scrollToSection(link.id)}
            style={{ color: theme.subtext }}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.accent)}
            onMouseLeave={(e) => (e.currentTarget.style.color = theme.subtext)}
          >
            {link.icon}
            <span>{link.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 flex-wrap">
        {socialLinks.map((social, idx) => (
          <motion.a
            key={idx} href={social.href}
            target={social.href === "#" ? undefined : "_blank"}
            rel="noopener noreferrer"
            onClick={social.href === "#" ? (e) => e.preventDefault() : undefined}
            whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.9 }}
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl transition-all duration-300"
            style={{
              background: `${theme.primary}1a`,
              border: `1px solid ${theme.primary}33`,
              color: theme.accent,
              cursor: social.href === "#" ? "default" : "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${theme.primary}40`;
              e.currentTarget.style.borderColor = `${theme.primary}80`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${theme.primary}1a`;
              e.currentTarget.style.borderColor = `${theme.primary}33`;
            }}
            aria-label={social.label}
          >
            {React.cloneElement(social.icon, { className: "w-3 h-3 sm:w-4 sm:h-4" })}
          </motion.a>
        ))}
      </div>

      <div className="w-full max-w-xs sm:max-w-md h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${theme.primary}4d, transparent)` }} />

      <div className="text-xs text-center leading-relaxed" style={{ color: theme.subtext }}>
        © {new Date().getFullYear()}{" "}
        <span className="font-medium" style={{ color: theme.text }}>Muhammad Faizan Khan</span> ·
        Frontend Developer · All Rights Reserved.
      </div>
    </motion.footer>
  );
}

export default Footer;
