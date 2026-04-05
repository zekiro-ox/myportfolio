import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";

export interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  thumbnail: string;
  github: string;
  liveUrl: string;
  featured?: boolean;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 md:p-8"
          style={{ backgroundColor: "rgba(13,17,23,0.85)", backdropFilter: "blur(8px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-6xl rounded-2xl overflow-hidden"
            style={{
              backgroundColor: "#0D1117",
              border: "1px solid rgba(0,212,170,0.2)",
              maxHeight: "90vh",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className="flex items-center justify-between px-8 py-5 border-b"
              style={{ borderColor: "rgba(0,212,170,0.12)" }}
            >
              <div>
                <h3
                  className="text-white font-bold text-xl"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
                >
                  {project.title}
                </h3>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        backgroundColor: "rgba(245,166,35,0.1)",
                        border: "1px solid rgba(245,166,35,0.25)",
                        color: "#F5A623",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-[#8B9DB5] hover:text-white hover:bg-white/10 transition-all duration-150"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div
              className="grid md:grid-cols-3 gap-0 overflow-auto"
              style={{ maxHeight: "calc(90vh - 100px)" }}
            >
              {/* iframe / Preview */}
              <div
                className="md:col-span-2 bg-[#060A0F]"
                style={{ minHeight: "400px" }}
              >
                <iframe
                  src={project.liveUrl}
                  className="w-full h-full min-h-[400px]"
                  title={project.title}
                  style={{ border: "none" }}
                  allow="fullscreen"
                />
              </div>

              {/* Sidebar */}
              <div className="p-8 overflow-y-auto">
                <p
                  className="text-xs tracking-[0.2em] uppercase mb-4 font-medium"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    color: "#F5A623",
                  }}
                >
                  Project Overview
                </p>
                <p
                  className="text-[#8B9DB5] text-[14px] leading-relaxed mb-8"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {project.fullDescription}
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 justify-center px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-150 hover:shadow-lg hover:shadow-[#00D4AA]/20 hover:-translate-y-0.5"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      backgroundColor: "#00D4AA",
                      color: "#0D1117",
                    }}
                  >
                    <ExternalLink size={14} />
                    Open Live View
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 justify-center px-5 py-3 rounded-lg text-sm font-semibold text-white border transition-all duration-150 hover:-translate-y-0.5"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      borderColor: "rgba(255,255,255,0.15)",
                      backgroundColor: "rgba(255,255,255,0.05)",
                    }}
                  >
                    <Github size={14} />
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
