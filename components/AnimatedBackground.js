"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: [-300, 300, -300],
          y: [-200, 200, -200],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[-200px] left-[-200px] w-[700px] h-[700px] bg-purple-600 rounded-full blur-[180px] opacity-40"
      />

      {/* Blue Glow */}
      <motion.div
        animate={{
          x: [300, -300, 300],
          y: [200, -200, 200],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[-200px] right-[-200px] w-[700px] h-[700px] bg-blue-600 rounded-full blur-[180px] opacity-40"
      />

    </div>
  );
}