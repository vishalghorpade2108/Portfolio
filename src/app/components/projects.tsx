// components/Projects.js
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "Quizify - AI Generated Quiz App",
      description:
        "An AI-generated quiz app powered by Gemini using Next.js, Tailwind CSS, and TypeScript.",
      image: "/project1.png", 
      github: "#",
      live: "https://quizify-ai-pi.vercel.app/",
    },
    {
      name: "Hospital Management System",
      description: "A full-featured hospital management system with patient and doctor dashboards.",
      image: "/hms.png",
      github: "#",
      live: "https://www.pmthospital.info",
    },
    {
      name: "Weather Forecast",
      description: "A weather forecast app providing real-time weather updates using APIs.",
      image: "https://placehold.co/600x400",
      github: "#",
      live: "#",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div className="max-w-7xl mx-auto mt-36 px-6" id="projects">
      <h2 className="text-4xl font-bold text-white mb-12 text-center">My Projects</h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-black rounded-lg overflow-hidden border-2 border-gray-700 hover:border-cyan-600 hover:scale-105 transition-transform cursor-pointer shadow-lg"
            variants={item}
          >
            {/* Project Image */}
            <img src={project.image} alt={project.name} className="w-full h-48 object-cover" />

            {/* Project Info */}
            <div className="p-4">
              <h3 className="text-xl font-semibold text-cyan-500 mb-2">{project.name}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>

              {/* Links */}
              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-cyan-400 font-medium"
                  >
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-cyan-400 font-medium"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
