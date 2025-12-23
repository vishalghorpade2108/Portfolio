// components/Footer.tsx
"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand / Name */}
        <div className="text-xl font-bold">Vishal Ghorpade</div>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <Link href="#home" className="hover:text-purple-500 transition-colors">
            Home
          </Link>
          <Link href="#skills" className="hover:text-purple-500 transition-colors">
            Skills
          </Link>
          <Link href="#projects" className="hover:text-purple-500 transition-colors">
            Projects
          </Link>
          <Link href="#contact" className="hover:text-purple-500 transition-colors">
            Contact
          </Link>
        </div>

        {/* Contact Info & Social Icons */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-xl">
          {/* Mobile Number */}
          <a
            href="tel:+919022146933"
            className="flex items-center gap-2 hover:text-purple-500 transition-colors"
          >
            <FaPhone /> 9022146933
          </a>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition-colors"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Vishal Ghorpade. All rights reserved.
      </div>
    </footer>
  );
}
