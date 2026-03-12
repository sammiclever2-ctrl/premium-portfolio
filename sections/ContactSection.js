"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-black text-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          Contact Me
        </motion.h2>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="space-y-6"
        >

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
          />

          {/* Message */}
          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
          >
            Send Message
          </button>

        </motion.form>

      </div>
    </section>
  );
}