"use client";

import { motion } from "framer-motion";

const skills = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "Python",
  "SQL",
  "Git",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12"
        >
          About Me
        </motion.h2>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-16"
        >
          I am a passionate developer who enjoys building modern web
          applications that are fast, scalable, and user-friendly.
          My focus is creating elegant solutions that combine great
          user experience with powerful backend systems.
        </motion.p>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-900 p-6 rounded-xl text-center hover:bg-gray-800 transition"
            >
              {skill}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}