// components/Navbar.js
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Navbar() {
  const gradients = [
    "bg-gradient-to-r from-gray-900 via-purple-900 to-black",
    "bg-gradient-to-r from-indigo-900 via-purple-800 to-gray-900",
    "bg-gradient-to-r from-cyan-900 via-blue-900 to-gray-900",
    "bg-gradient-to-r from-gray-900 via-teal-900 to-black",
    "bg-gradient-to-r from-gray-800 via-pink-900 to-black",
    "bg-gradient-to-r from-gray-900 via-sky-900 to-gray-800",
  ];

  const [gradientIndex, setGradientIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGradientIndex((prevIndex) => (prevIndex + 1) % gradients.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 shadow-lg transition-all duration-1000 ${gradients[gradientIndex]}`}
    >
      <div className="px-6 py-6 flex items-center justify-between h-28 w-full mx-auto">
        {/* Profile Photo */}
        <div className="flex items-center space-x-3">
          <Image
            src="/profilepic.png"
            alt="Profile"
            width={85}
            height={85}
            className="rounded-full border-2 border-gray-400"
          />
          <span className="font-bold text-gray-100 text-2xl md:text-4xl">
            Vishal Ghorpade
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 ml-auto">
          <Link href="/" className="text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Home
          </Link>
          <Link href="#skills" className="text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Skills
          </Link>
          <Link href="#projects" className="text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Projects
          </Link>
          <Link href="#contact" className="text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden ml-auto">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-200 focus:outline-none"
          >
            {menuOpen ? <HiOutlineX size={30} /> : <HiOutlineMenu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 w-full px-6 py-4 space-y-4">
          <Link href="/" className="block text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Home
          </Link>
          <Link href="/skills" className="block text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Skills
          </Link>
          <Link href="/projects" className="block text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Projects
          </Link>
          <Link href="/contact" className="block text-gray-200 hover:text-cyan-400 font-medium text-lg">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
