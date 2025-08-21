"use client"


import React, { useState, useEffect } from "react";
import { Database, Palette, Server, Code } from "lucide-react";
import {
  FaReact,
  FaVuejs,
  FaJs,
  FaNodeJs,
  FaPython,
  FaGlobe,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaFigma,
  FaBootstrap,
  FaCode,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiFastapi,
  SiGraphql,
  SiPostgresql,
  SiMongodb,
  SiFirebase,
  SiMysql,
  SiStreamlit,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiFirebase } from "react-icons/di";
import { RiFirebaseFill, RiFirebaseLine } from "react-icons/ri";

const Skills = () => {
  const [activeSkillCategory, setActiveSkillCategory] = useState("frontend");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const accentColor = "#3ba9ff";
  const gradient = `linear-gradient(to right, #420fd1a4, ${accentColor})`;

  const skills = {
    frontend: [
      { name: "React", level: 95, icon: <FaReact size={24} color={accentColor} /> },
    //   { name: "Next.js", level: 90, icon: <SiNextdotjs size={24} color={accentColor} /> },
    //   { name: "TypeScript", level: 88, icon: <SiTypescript size={24} color={accentColor} /> },
      { name: "Tailwind CSS", level: 92, icon: <SiTailwindcss size={24} color={accentColor} /> },
      { name: "Bootstrap", level: 85, icon: <FaBootstrap size={24} color={accentColor} /> },
      { name: "JavaScript", level: 95, icon: <FaJs size={24} color={accentColor} /> },
      { name: "Streamlit", level: 95, icon: <SiStreamlit size={24} color={accentColor} /> },
    ],
    backend: [
      { name: "Node.js", level: 90, icon: <FaNodeJs size={24} color={accentColor} /> },
      { name: "Python", level: 85, icon: <FaPython size={24} color={accentColor} /> },
      { name: "Express.js", level: 88, icon: <SiExpress size={24} color={accentColor} /> },
      { name: "Firebase", level: 88, icon: <SiFirebase size={24} color={accentColor} /> },
    //   { name: "FastAPI", level: 82, icon: <SiFastapi size={24} color={accentColor} /> },
    //   { name: "GraphQL", level: 80, icon: <SiGraphql size={24} color={accentColor} /> },
      { name: "REST APIs", level: 92, icon: <FaGlobe size={24} color={accentColor} /> },
    ],
    database: [
      { name: "MySQL", level: 88, icon: <SiMysql size={24} color={accentColor} /> },
      { name: "MongoDB", level: 85, icon: <SiMongodb size={24} color={accentColor} /> },
    //   { name: "Redis", level: 80, icon: <SiRedis size={24} color={accentColor} /> },
    //   { name: "Prisma", level: 85, icon: <SiPrisma size={24} color={accentColor} /> },
    //   { name: "Supabase", level: 82, icon: <SiSupabase size={24} color={accentColor} /> },
    //   { name: "Firebase", level: 78, icon: <SiFirebase size={24} color={accentColor} /> },
    ],
    tools: [
      { name: "Git", level: 95, icon: <FaGitAlt size={24} color={accentColor} /> },
      { name: "Docker", level: 85, icon: <FaDocker size={24} color={accentColor} /> },
      { name: "AWS", level: 80, icon: <FaAws size={24} color={accentColor} /> },
      { name: "VSCode", level: 90, icon: <VscVscode size={24} color={accentColor} /> },
      { name: "Figma", level: 75, icon: <FaFigma size={24} color={accentColor} /> },
    ],
  };

  const skillCategories = [
    { id: "frontend", name: "Frontend", icon: Palette },
    { id: "backend", name: "Backend", icon: Server },
    { id: "database", name: "Database", icon: Database },
    { id: "tools", name: "Tools", icon: Code },
  ];

  return (
    <div className="min-h-screen skill-section text-white overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="py-20">
          <div
            className={
              "transition-all duration-1000 delay-500 " +
              (isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")
            }
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                My{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: gradient }}
                >
                  Skills
                </span>
              </h2>
              <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
                Technologies and tools I use to bring ideas to life
              </p>
            </div>

            {/* Skill Categories */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveSkillCategory(category.id)}
                  className={
                    "flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 cursor-pointer " +
                    (activeSkillCategory === category.id
                      ? "text-white shadow-lg"
                      : "bg-neutral-900 border border-neutral-700 text-neutral-400 hover:border-[#420fd1a4] hover:text-[#420fd1]")
                  }
                  style={
                    activeSkillCategory === category.id
                      ? { backgroundImage: gradient }
                      : {}
                  }
                >
                  <category.icon className="w-5 h-5" />
                  <span>{category.name}</span>
                </button>
              ))}
            </div>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills[activeSkillCategory].map((skill) => (
                <div
                  key={skill.name}
                  className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 hover:border-[#420fd1a4] transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {skill.icon}
                      <span className="text-white font-semibold">{skill.name}</span>
                    </div>
                    <span className="font-bold" style={{ color: accentColor }}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${skill.level}%`,
                        backgroundImage: gradient,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Skills;
