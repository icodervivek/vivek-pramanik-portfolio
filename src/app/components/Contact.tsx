"use client";

import React from "react";
import { FaEnvelope, FaLinkedinIn, FaGithub } from "react-icons/fa";
import AdvCard from "./AdvCard";
import { DecryptingText } from "./DecryptingText";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#0a101f] to-[#111827] px-6 py-20 text-white font-sans"
    >
      <div className="w-full max-w-6xl flex flex-col items-center">
        {/* Heading */}
        <h2 className="text-5xl font-bold mb-10 text-center text-cyan-400 tracking-wide drop-shadow-md">
          Contact <span className="text-white">Me</span>
        </h2>

        {/* AdvCard + Blockquote side by side on large screens */}
        <div className="w-full max-w-5xl flex flex-col lg:flex-row items-stretch justify-center gap-10 mb-10">
          {/* AdvCard */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <AdvCard />
          </div>

          {/* Blockquote */}
          {/* <div className="w-full lg:w-1/2 flex items-center">
            <DecryptingText
              targetText="@icodervivek"
              speed={5}
            />
          </div> */}
        </div>

        {/* Contact Buttons inside Glassmorphism Card */}
        <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl flex flex-col lg:flex-row items-center justify-center gap-6 transition-all duration-300 mt-8">
          {/* Email */}
          <a
            href="mailto:vivekpramanik.dev@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full sm:w-48 px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-500 text-[#0a101f] font-semibold transition-transform transform hover:scale-105 shadow-lg"
          >
            <FaEnvelope size={22} /> Email
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/vivekpramanik/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full sm:w-48 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-transform transform hover:scale-105 shadow-lg"
          >
            <FaLinkedinIn size={22} /> LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/icodervivek"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full sm:w-48 px-6 py-3 rounded-lg bg-gray-800 hover:bg-gray-900 text-white font-semibold transition-transform transform hover:scale-105 shadow-lg"
          >
            <FaGithub size={22} /> GitHub
          </a>
        </div>

        {/* Caption */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Feel free to reach out for collaborations or just a friendly hello 👋
        </p>
      </div>
    </section>
  );
}
