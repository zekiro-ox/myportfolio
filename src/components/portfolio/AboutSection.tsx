import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  "Python",
  "SQL",
  "Power BI",
  "Tableau",
  "Excel",
  "R",
  "pandas",
  "NumPy",
  "scikit-learn",
  "dbt",
  "Snowflake",
  "BigQuery",
  "Looker",
  "Spark",
  "Airflow",
];

const SkillBadge = ({ skill, index }: { skill: string; index: number }) => {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      whileHover={{
        scale: 1.08,
        boxShadow: "0 0 16px rgba(0,212,170,0.4)",
      }}
      className="px-3 py-1.5 text-xs font-medium rounded-full cursor-default transition-colors duration-150"
      style={{
        fontFamily: "JetBrains Mono, monospace",
        backgroundColor: "rgba(0,212,170,0.08)",
        border: "1px solid rgba(0,212,170,0.25)",
        color: "#00D4AA",
        backdropFilter: "blur(8px)",
      }}
    >
      {skill}
    </motion.span>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6"
      style={{ backgroundColor: "#0D1117" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-xs tracking-[0.3em] uppercase mb-12 font-medium"
          style={{ fontFamily: "JetBrains Mono, monospace", color: "#F5A623" }}
        >
          01 / About Me
        </motion.p>

        <div
          className="rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-start"
          style={{
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(0,212,170,0.12)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <h2
              className="text-white mb-6 leading-tight"
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(28px, 4vw, 42px)",
                letterSpacing: "-0.02em",
              }}
            >
              Precision over
              <br />
              <span style={{ color: "#00D4AA" }}>noise.</span>
            </h2>
            <p
              className="text-[#8B9DB5] leading-relaxed mb-6 text-[15px]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              I'm a data analyst who lives at the intersection of curiosity and
              rigor. With 4+ years of experience turning messy datasets into
              actionable insights, I specialize in building dashboards that
              people actually use — and analyses that answer the real question.
            </p>
            <p
              className="text-[#8B9DB5] leading-relaxed text-[15px]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              My work spans e-commerce analytics, financial modeling, and
              operational intelligence. I believe good data work is 20%
              technical and 80% asking the right questions.
            </p>

            <div className="mt-8 flex gap-6">
              {[
                { value: "4+", label: "Years Experience" },
                { value: "30+", label: "Projects Delivered" },
                { value: "12", label: "Tools Mastered" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-2xl font-bold"
                    style={{
                      fontFamily: "Syne, sans-serif",
                      color: "#00D4AA",
                      fontWeight: 800,
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-xs text-[#8B9DB5]"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
          >
            <p
              className="text-xs tracking-[0.2em] uppercase mb-5 font-medium"
              style={{
                fontFamily: "JetBrains Mono, monospace",
                color: "#F5A623",
              }}
            >
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, i) => (
                <SkillBadge key={skill} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
