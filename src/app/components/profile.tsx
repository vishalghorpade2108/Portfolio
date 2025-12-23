// components/Profile.js
"use client";

import React from "react";
import { FaLinkedin, FaGithub, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

export default function Profile() {
  return (
    <div className="max-w-7.5xl mx-auto mt-52 px-6 flex flex-col gap-10">
      
      {/* Top Section: Profile Info + Social Icons */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-10">
        {/* Left Section: Profile Info */}
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold text-white">Vishal Ghorpade 😎</h1>
          <p className="text-7xl font-semibold text-gray-700">Full Stack Developer</p>
          <p className="font-medium text-cyan-600 text-4xl">MERN | Python | Java</p>
          <p className="text-gray-500 mt-4 leading-relaxed">
            I&apos;m Vishal, currently studying Master of Computer Application (MCA) at Pirens Institute of Business Management and Administration.
            I have a strong passion for coding and web development, using skills in HTML, CSS, JavaScript, React, and Node.js to create innovative web projects. I enjoy the challenge of learning new technologies and thrive on building user-friendly websites and web applications.
          </p>
        </div>

   {/* Right Section: Social Contacts */}
<div className="flex flex-col items-center space-y-6">
  <p className="text-gray-400 font-bold text-xl md:text-2xl">Social Contacts</p>
  <div className="flex flex-col items-center space-y-6 text-3xl md:text-4xl text-gray-700">
    <a href="https://linkedin.com/in/vishal-ghorpade-9g9g" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-600">
      <FaLinkedin />
    </a>
    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
      <FaGithub />
    </a>
    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
      <FaInstagram />
    </a>
  </div>
</div>

</div>

      {/* Bottom Section: Resume Button + Location */}
      <div className="flex flex-col items-start md:items-start space-y-2 mt-15">
        <a
          href="https://drive.google.com/file/d/1zcRA1vy4nQbP4miLq0TXsVrT3w-nn4Ia/view"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cyan-600 text-white px-6 py-2 rounded-md font-medium hover:bg-cyan-700 transition"
        >
          Resume
        </a>

        <div className="flex items-center text-gray-600 space-x-2">
          <FaMapMarkerAlt />
          <span>Maharashtra, India</span>
        </div>
      </div>
    </div>
  );
}
