"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-10 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mb-6"
        >

          <a
            href="https://github.com/sammiclever2-ctrl"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition"
          >
            <Github size={22} />
          </a>

          <a
            href="https://x.com/nifty_sam?s=21"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition"
          >
            <Twitter size={22} />
          </a>

          <a
            href="mailto:Isaiahsamuelseth@gmail.com"
            className="hover:text-gray-400 transition"
          >
            <Mail size={22} />
          </a>

        </motion.div>

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Isaiah Samuel. All rights reserved.
        </p>

      </div>
    </footer>
  );
}