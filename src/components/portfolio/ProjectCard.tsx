import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { type Project } from "./ProjectModal";

interface ProjectCardProps {
  project: Project;
  index: number;
  onLiveView: (project: Project) => void;
}

const ProjectCard = ({ project, index, onLiveView }: ProjectCardProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-xl overflow-hidden cursor-pointer group"
      style={{
        backgroundColor: "rgba(255,255,255,0.04)",
        border: hovered
          ? "1px solid rgba(0,212,170,0.5)"
          : "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        boxShadow: hovered
          ? "0 0 30px rgba(0,212,170,0.12), 0 20px 60px rgba(0,0,0,0.4)"
          : "0 4px 20px rgba(0,0,0,0.2)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition:
          "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
      }}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden" style={{ height: "200px" }}>
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.4s ease",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(13,17,23,0) 40%, rgba(13,17,23,0.9) 100%)",
          }}
        />
        {project.featured && (
          <span
            className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-medium"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              backgroundColor: "rgba(0,212,170,0.2)",
              border: "1px solid rgba(0,212,170,0.4)",
              color: "#00D4AA",
            }}
          >
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="text-white font-bold text-lg mb-2 leading-tight"
          style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
        >
          {project.title}
        </h3>
        <p
          className="text-[#8B9DB5] text-sm leading-relaxed mb-4 line-clamp-2"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                fontFamily: "JetBrains Mono, monospace",
                backgroundColor: "rgba(245,166,35,0.08)",
                border: "1px solid rgba(245,166,35,0.2)",
                color: "#F5A623",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex gap-2"
        >
          <button
            onClick={() => onLiveView(project)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 hover:shadow-md hover:shadow-[#00D4AA]/20"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              backgroundColor: "#00D4AA",
              color: "#0D1117",
            }}
          >
            <ExternalLink size={12} />
            Live View
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white border transition-all duration-150"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              borderColor: "rgba(255,255,255,0.15)",
              backgroundColor: "rgba(255,255,255,0.06)",
            }}
          >
            <Github size={12} />
            GitHub
          </a>
        </motion.div>

        {/* Show buttons faintly even when not hovered */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: hovered ? 0 : 0.5 }}
          className="flex gap-2 absolute"
          style={{ bottom: "24px", left: "24px" }}
        >
          <div
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              backgroundColor: "rgba(0,212,170,0.15)",
              color: "#00D4AA",
            }}
          >
            <ExternalLink size={12} />
            Live View
          </div>
          <div
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#8B9DB5] border"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              borderColor: "rgba(255,255,255,0.1)",
              backgroundColor: "rgba(255,255,255,0.04)",
            }}
          >
            <Github size={12} />
            GitHub
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
