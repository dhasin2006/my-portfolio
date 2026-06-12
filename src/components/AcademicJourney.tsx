/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { School, Award, Briefcase, Sparkles, TrendingUp } from "lucide-react";
import { Experience } from "../types";

export default function AcademicJourney() {
  const experiences: Experience[] = [
    {
      year: "2021 - Present",
      role: "BE in Computer Science & Engineering",
      company: "Institution of Engineering, CSE Track",
      description: "Focusing deep energies on Core System Architecture, Advanced Data Structures, Full-stack web technologies, and Machine Learning algorithms. Active participant in coding challenges and innovation labs.",
      skills: ["Data Structures", "Java", "C++", "System Design"],
    },
    {
      year: "2023 Summer",
      role: "Web Development Intern",
      company: "Fintech Growth Startup",
      description: "Engineered responsive full-stack transactional UIs, utilizing customized React hooks and modular performance optimizations under the guidance of core developers. Improved asset loading parameters by 20%.",
      skills: ["React (Vite)", "Tailwind CSS", "REST APIs", "State Management"],
    },
    {
      year: "2022 - 2023",
      role: "Technical Team Lead",
      company: "College Developer Society",
      description: "Spearheaded technical bootcamps, organized hackathons, and managed team builds for student portals, bringing interactive systems to over 500+ student profiles.",
      skills: ["Git & GitHub", "Technical Writing", "Interactive Media", "Team Leadership"],
    }
  ];

  return (
    <section className="py-[120px] px-6 max-w-[1280px] mx-auto relative z-10" id="experience">
      {/* Title */}
      <div className="text-center mb-20 space-y-4">
        <div className="inline-flex items-center gap-1.5 bg-surface-container-high/60 px-4 py-1.5 rounded-full border border-outline/10">
          <TrendingUp className="w-3.5 h-3.5 text-secondary animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-[#ecb2ff] uppercase">ACADEMIC JOURNEY</span>
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight">
          Evolutionary <span className="text-secondary neon-glow-text-purple">Timeline</span>
        </h2>
        <p className="text-on-surface-variant max-w-[580px] mx-auto font-sans text-sm md:text-md">
          A progression of academic achievements, industry internships, and developer organization leadership roles.
        </p>
      </div>

      {/* Decorative vertical center line layout */}
      <div className="relative max-w-4xl mx-auto" id="timeline-list-container">
        {/* Glow track bar */}
        <div className="absolute left-[20px] md:left-1/2 transform md:-translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent z-0" />

        {experiences.map((exp, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`relative mb-16 md:mb-24 flex flex-col md:flex-row items-stretch ${
                isEven ? "md:flex-row-reverse" : ""
              }`}
              id={`experience-timeline-item-${index}`}
            >
              {/* Pulsing glow point connector */}
              <div
                className="absolute left-[20px] md:left-1/2 transform -translate-x-[9px] md:-translate-x-[9px] top-0.5 w-[20px] h-[20px] rounded-full bg-surface-container border border-outline/30 z-20 flex items-center justify-center cursor-pointer hover:scale-125 transition-transform"
                title={exp.year}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    isEven ? "bg-primary shadow-[0_0_12px_#baf2ff]" : "bg-secondary shadow-[0_0_12px_#ecb2ff]"
                  }`}
                />
              </div>

              {/* Left empty block for alignment */}
              <div className="hidden md:block w-1/2" />

              {/* Timeline Card Container */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 z-15">
                <div
                  className={`glass-panel p-6 md:p-8 rounded-2xl hover:bg-surface-container-high/60 ${
                    isEven ? "hover:border-primary/50" : "hover:border-secondary/50"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold leading-none uppercase tracking-wider block mb-3.5 ${
                      isEven ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {exp.year}
                  </span>

                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-2.5 bg-surface-container/80 rounded-xl border border-outline/10 text-on-surface">
                      {index === 0 ? (
                        <School className="w-5 h-5 text-surface-tint" />
                      ) : index === 1 ? (
                        <Briefcase className="w-5 h-5 text-secondary" />
                      ) : (
                        <Award className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg md:text-xl text-on-surface leading-snug">
                        {exp.role}
                      </h3>
                      <h4 className="text-xs font-mono text-on-surface-variant font-medium uppercase tracking-wide mt-1">
                        {exp.company}
                      </h4>
                    </div>
                  </div>

                  <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed font-sans mb-5">
                    {exp.description}
                  </p>

                  <div className="flex gap-2.5 flex-wrap">
                    {exp.skills.map((s, sidx) => (
                      <span
                        key={sidx}
                        className="bg-surface-container border border-outline/5 text-on-surface-variant text-[10px] font-mono px-2.5 py-1 rounded-md"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
