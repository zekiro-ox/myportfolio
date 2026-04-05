import { motion } from "framer-motion";
import { Download, ArrowDown } from "lucide-react";
import DataGridBackground from "./DataGridBackground";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0D1117" }}
    >
      <DataGridBackground />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,170,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <p
            className="text-sm tracking-[0.3em] uppercase mb-6 font-medium"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "#00D4AA",
            }}
          >
            Data Analyst
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.35 }}
          className="text-white leading-none mb-6"
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(56px, 10vw, 96px)",
            letterSpacing: "-0.03em",
          }}
        >
          Rendelle
          <br />
          <span style={{ color: "#00D4AA" }}>Bertes</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="text-[#8B9DB5] text-lg mb-12 max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Turning raw data into clear decisions — through visualization,
          modeling, and stories that stick.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.65 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <button
            onClick={() => scrollTo("projects")}
            onMouseDown={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
            }
            onMouseUp={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
            }
            className="flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-sm transition-all duration-150 hover:shadow-lg hover:shadow-[#00D4AA]/20 hover:-translate-y-0.5"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              backgroundColor: "#00D4AA",
              color: "#0D1117",
              transition: "transform 0.15s ease, box-shadow 0.15s ease, translate 0.15s ease",
            }}
          >
            <ArrowDown size={16} />
            View Projects
          </button>

          <a
            href="#"
            onMouseDown={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
            }
            onMouseUp={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
            }
            className="flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-sm text-white border transition-all duration-150 hover:-translate-y-0.5"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              borderColor: "rgba(255,255,255,0.15)",
              backgroundColor: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(8px)",
              transition: "transform 0.15s ease, translate 0.15s ease",
            }}
            download
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span
            className="text-xs tracking-widest text-[#8B9DB5]"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} className="text-[#00D4AA]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
