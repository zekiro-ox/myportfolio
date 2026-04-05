import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import ProjectCard from "./ProjectCard";
import ProjectModal, { type Project } from "./ProjectModal";

const projects: Project[] = [
  {
    id: 1,
    title: "Sales Performance Dashboard",
    description:
      "Interactive Power BI dashboard tracking $12M in annual revenue across 8 regions with real-time KPI alerts.",
    fullDescription:
      "A comprehensive sales analytics dashboard built in Power BI that consolidates data from Salesforce, ERP systems, and regional databases. Features drill-through capabilities, predictive trend lines, and automated anomaly detection that reduced reporting time by 70%.",
    tags: ["Power BI", "SQL", "DAX", "Salesforce"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    github: "https://github.com",
    liveUrl: "https://www.google.com/webhp?igu=1",
    featured: true,
  },
  {
    id: 2,
    title: "Customer Churn Prediction",
    description:
      "ML pipeline predicting customer churn with 91% accuracy using XGBoost and feature engineering on 500K users.",
    fullDescription:
      "End-to-end machine learning pipeline built with Python, scikit-learn, and XGBoost. Analyzed behavioral patterns across 500K+ customers to predict churn 30 days in advance. Deployed as a Streamlit app integrated with Snowflake for real-time scoring.",
    tags: ["Python", "XGBoost", "Snowflake", "Streamlit"],
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    github: "https://github.com",
    liveUrl: "https://www.google.com/webhp?igu=1",
  },
  {
    id: 3,
    title: "E-Commerce Funnel Analysis",
    description:
      "End-to-end funnel visualization uncovering $2.3M in recoverable revenue from abandoned cart patterns.",
    fullDescription:
      "Deep-dive funnel analysis using dbt, BigQuery, and Looker to map the complete customer journey. Identified key drop-off points and seasonality patterns that informed product decisions. The analysis directly led to A/B tests that increased conversion by 18%.",
    tags: ["dbt", "BigQuery", "Looker", "Python"],
    thumbnail: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&q=80",
    github: "https://github.com",
    liveUrl: "https://www.google.com/webhp?igu=1",
    featured: true,
  },
  {
    id: 4,
    title: "Financial KPI Tracker",
    description:
      "Automated Tableau dashboard connecting 6 data sources for real-time P&L, cash flow, and variance reporting.",
    fullDescription:
      "Multi-source financial dashboard built in Tableau Server that consolidates data from QuickBooks, banking APIs, and internal Excel models via Alteryx workflows. Features rolling 13-month views, budget vs. actuals, and drill-down to transaction level.",
    tags: ["Tableau", "Alteryx", "SQL", "Excel"],
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    github: "https://github.com",
    liveUrl: "https://www.google.com/webhp?igu=1",
  },
  {
    id: 5,
    title: "Supply Chain Optimization",
    description:
      "Demand forecasting model using time-series analysis reducing inventory costs by 23% across 40 SKUs.",
    fullDescription:
      "Time-series forecasting project using Prophet and ARIMA models to predict demand across 40 SKUs. Integrated with the ERP system to auto-generate purchase orders. The model reduced excess inventory by 23% and stockouts by 34% in the first quarter.",
    tags: ["Python", "Prophet", "R", "Spark"],
    thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    github: "https://github.com",
    liveUrl: "https://www.google.com/webhp?igu=1",
  },
  {
    id: 6,
    title: "Marketing Attribution Model",
    description:
      "Multi-touch attribution analysis revealing true channel ROI and reallocating $500K in ad spend.",
    fullDescription:
      "Custom multi-touch attribution model built using Google Analytics 4 data in BigQuery. Compared last-click, linear, and data-driven attribution to reveal true channel performance. The analysis enabled the marketing team to reallocate budget and improve blended ROAS by 31%.",
    tags: ["BigQuery", "Python", "GA4", "Looker"],
    thumbnail: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80",
    github: "https://github.com",
    liveUrl: "https://www.google.com/webhp?igu=1",
  },
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-6"
      style={{ backgroundColor: "#0D1117" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-xs tracking-[0.3em] uppercase mb-4 font-medium"
          style={{ fontFamily: "JetBrains Mono, monospace", color: "#F5A623" }}
        >
          02 / Projects
        </motion.p>

        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-white leading-tight"
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(28px, 4vw, 44px)",
              letterSpacing: "-0.02em",
            }}
          >
            Selected Work
          </motion.h2>

          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm text-[#8B9DB5]"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {projects.length} projects
          </motion.span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onLiveView={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
