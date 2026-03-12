"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ repo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group bg-gray-900/60 backdrop-blur-lg border border-white/10 rounded-xl p-6 transition hover:border-indigo-500/40 hover:shadow-xl"
    >
      {/* Project Title */}
      <h3 className="text-xl font-semibold mb-2 capitalize group-hover:text-indigo-400 transition">
        {repo.name.replace(/-/g, " ")}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4">
        {repo.description || "No description provided"}
      </p>

      {/* Language Badge */}
      {repo.language && (
        <span className="inline-block text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-md mb-4">
          {repo.language}
        </span>
      )}

      {/* Buttons */}
      <div className="flex items-center gap-5 mt-4">

        {/* GitHub */}
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm hover:text-indigo-400 transition"
        >
          <Github size={18} />
          Code
        </a>

        {/* Live Demo (if available) */}
        {repo.homepage && (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm hover:text-indigo-400 transition"
          >
            <ExternalLink size={18} />
            Live
          </a>
        )}

      </div>
    </motion.div>
  );
}