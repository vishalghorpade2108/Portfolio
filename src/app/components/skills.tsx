// components/Skills.js
"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaJava } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiExpress, SiNextdotjs, SiAwsamplify } from "react-icons/si";

export default function Skills() {
  const categories = [
    {
      name: "Frontend Stack",
      skills: [
        { name: "HTML", icon: <FaHtml5 className="text-orange-500" />, color: "border-orange-500" },
        { name: "CSS", icon: <FaCss3Alt className="text-blue-500" />, color: "border-blue-500" },
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, color: "border-yellow-400" },
        { name: "React", icon: <FaReact className="text-cyan-400" />, color: "border-cyan-400" },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" />, color: "border-cyan-500" },
        { name: "Next.js", icon: <SiNextdotjs className="text-white" />, color: "border-white" },
      ],
    },
    {
      name: "Backend Stack",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, color: "border-green-500" },
        { name: "Express.js", icon: <SiExpress className="text-gray-300" />, color: "border-gray-300" },
        { name: "Python", icon: <FaPython className="text-blue-400" />, color: "border-blue-400" },
        { name: "Java", icon: <FaJava className="text-red-500" />, color: "border-red-500" },
      ],
    },
    {
      name: "Other Stack",
      skills: [
        { name: "MongoDB", icon: <SiMongodb className="text-green-600" />, color: "border-green-600" },
        { name: "AWS", icon: <SiAwsamplify className="text-orange-400" />, color: "border-orange-400" },
      ],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-6" >
      <h2 className="text-4xl font-bold text-white mb-12 text-center" id="skills">My Skills</h2>

      {categories.map((category, idx) => (
        <div key={idx} className="mb-10">
          <h3 className="text-2xl font-semibold text-cyan-500 mb-6">{category.name}</h3>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            {category.skills.map((skill, index) => (
              <motion.div
                key={index}
                className={`flex items-center gap-3 bg-black text-white font-semibold text-lg py-3 px-4 rounded-lg border-2 hover:bg-cyan-600 hover:scale-105 transition-transform cursor-pointer ${skill.color}`}
                variants={item}
              >
                {skill.icon}
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
