// components/Projects.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "HireMentis",
    description:
      "Connecting Coders with Opportunities. The platform that helps developers prepare for technical interviews and organizations find the perfect talent.",
    image: "", // replace with your image
    tags: ["Next.js", "Firebase", "Multi Agents flow", "AI Agents Support"],
  },
  {
    title: "Chhaya Persona",
    description:
      "Conversations with the Greatest Minds, Powered by AI. Chhaya Persona uses cutting-edge AI to bring famous figures to life, allowing for conversations and insights like never before.",
    image: "",
    tags: ["Next.js", "Supabase", "Multi Agents flow", "AI Agents Support"],
  },
  {
    title: "SpeakinResearch",
    description:
      "Find the expert mentors with AI powered Search. Accelerate your professional growth with 1:1 expert guidance of 14,585+ mentors in our community.",
    image: "",
    tags: [
      "Freelancing",
      "Next.js",
      "Firebase",
      "Multi Agents flow",
      "AI Agents Support",
    ],
  },
];

export default function Projects() {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-4  text-center">My Projects</h2>
        <p className="text-gray-400 mb-12 text-center">
          Here are some of the projects I&apos;ve worked on. Each represents my
          dedication to quality and attention to detail.
        </p>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 8px 30px rgba(0,0,0,0.5)",
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="bg-gray-900 rounded-2xl overflow-hidden flex flex-col cursor-pointer"
            >
              {/* Project Image */}
              <div className="h-48 relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 flex-1">{project.description}</p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 text-sm rounded-md ${
                        tag === "Freelancing"
                          ? "bg-green-600 text-white"
                          : "bg-gray-800 text-gray-300"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
