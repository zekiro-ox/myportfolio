import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Linkedin, Github, Mail, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "rendelle-bertes",
    href: "linkedin.com/in/rendelle-bertes-56ba3a205/",
    color: "#0A66C2",
  },
  {
    icon: Github,
    label: "GitHub",
    handle: "rendelle-bertes",
    href: "https://github.com/zekiro-ox",
    color: "#ffffff",
  },
  {
    icon: Mail,
    label: "Email",
    handle: "rendellebertes24@gmail.com",
    href: "mailto:rendellebertes24@gmail.com",
    color: "#00D4AA",
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 px-6"
      style={{
        backgroundColor: "#0D1117",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-xs tracking-[0.3em] uppercase mb-4 font-medium"
          style={{ fontFamily: "JetBrains Mono, monospace", color: "#F5A623" }}
        >
          03 / Contact
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <h2
              className="text-white leading-tight mb-6"
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(32px, 5vw, 56px)",
                letterSpacing: "-0.03em",
              }}
            >
              Let's <span style={{ color: "#00D4AA" }}>connect.</span>
            </h2>
            <p
              className="text-[#8B9DB5] text-[15px] leading-relaxed max-w-sm"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Open to full-time analyst roles, freelance projects, and
              collaborations. If you have interesting data to make sense of —
              reach out.
            </p>

            <motion.a
              href="mailto:rendelle@databertes.io"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-lg text-sm font-semibold transition-all duration-150 hover:shadow-lg hover:shadow-[#00D4AA]/20"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                backgroundColor: "#00D4AA",
                color: "#0D1117",
              }}
            >
              Say Hello
              <ArrowUpRight size={15} />
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
            className="flex flex-col gap-4"
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: 0.3 + i * 0.1,
                  duration: 0.5,
                  ease: "easeOut",
                }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 p-5 rounded-xl group cursor-pointer transition-all duration-200"
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: `${link.color}15`,
                    border: `1px solid ${link.color}30`,
                  }}
                >
                  <link.icon size={18} style={{ color: link.color }} />
                </div>
                <div className="flex-1">
                  <p
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {link.label}
                  </p>
                  <p
                    className="text-[#8B9DB5] text-xs"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    {link.handle}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#8B9DB5] group-hover:text-[#00D4AA] transition-colors duration-150"
                />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Footer bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 pt-8 flex items-center justify-between flex-wrap gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span
            className="text-xs text-[#8B9DB5]"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            © 2024 Rendelle Bertes — Built with precision
          </span>
          <span
            className="text-xs"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "#00D4AA",
            }}
          >
            data → insight → impact
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
