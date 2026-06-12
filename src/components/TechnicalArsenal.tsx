/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Terminal, Database, Globe, Network, Cpu, SlidersHorizontal, Eye } from "lucide-react";
import { Skill } from "../types";

export default function TechnicalArsenal() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const skills: Skill[] = [
    { name: "React (Vite)", category: "Frontend", level: 90, iconName: "globe" },
    { name: "JavaScript / TS", category: "Frontend", level: 85, iconName: "globe" },
    { name: "Tailwind CSS", category: "Frontend", level: 95, iconName: "globe" },
    { name: "Node.js", category: "Backend", level: 80, iconName: "database" },
    { name: "Express", category: "Backend", level: 85, iconName: "database" },
    { name: "Python", category: "AI & Data Science", level: 80, iconName: "cpu" },
    { name: "AI Foundations", category: "AI & Data Science", level: 75, iconName: "cpu" },
    { name: "Custom Shaders / WebGL", category: "AI & Data Science", level: 70, iconName: "network" },
    { name: "Java & C++", category: "Backend", level: 80, iconName: "database" },
    { name: "Git & GitHub", category: "Tools & DevOps", level: 85, iconName: "cpu" },
    { name: "Vercel / Cloud Run", category: "Tools & DevOps", level: 80, iconName: "cpu" },
  ];

  const categories = ["All", "Frontend", "Backend", "AI & Data Science", "Tools & DevOps"];

  const filteredSkills = selectedCategory === "All"
    ? skills
    : skills.filter(item => item.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "globe": return <Globe className="w-5 h-5 text-primary-fixed" />;
      case "database": return <Database className="w-5 h-5 text-secondary" />;
      case "cpu": return <Cpu className="w-5 h-5 text-surface-tint" />;
      case "network": return <Network className="w-5 h-5 text-purple-400" />;
      default: return <Terminal className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <section className="py-[120px] px-6 max-w-[1280px] mx-auto relative z-10" id="skills">
      {/* Dynamic Header */}
      <div className="text-center mb-16 space-y-4">
        <div className="inline-flex items-center gap-1.5 bg-surface-container-high/60 px-4 py-1.5 rounded-full border border-outline/10">
          <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] font-mono tracking-widest text-[#a5eeff] uppercase">SYSTEM PARAMETERS</span>
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-on-surface leading-tight tracking-tight">
          Technical <span className="text-primary-fixed neon-glow-text">Arsenal</span>
        </h2>
        <p className="text-on-surface-variant max-w-[620px] mx-auto font-sans text-sm md:text-md leading-relaxed">
          Dhasin's compilation of tech stacks, parameters, and algorithms used to construct high-speed software. Click categories below to filter modules.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3.5 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold font-sans cursor-pointer transition-all border ${
              selectedCategory === cat
                ? "bg-primary/10 text-primary-fixed border-surface-tint shadow-[0_0_15px_rgba(0,218,248,0.15)]"
                : "bg-surface-container-high/40 border-outline/10 text-on-surface-variant hover:border-primary/30 hover:text-on-surface"
            }`}
            id={`skill-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="skills-grid-container">
        {filteredSkills.map((skill, index) => (
          <div
            key={index}
            className="glass-panel p-6 rounded-2xl group hover:border-surface-tint hover:bg-surface-container-high/60 relative overflow-hidden"
            id={`skill-item-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
          >
            {/* Ambient Refraction line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            <div className="flex justify-between items-center mb-5">
              <div className="p-3 bg-surface-container/60 rounded-xl border border-outline/10 group-hover:border-surface-tint/50 transition-colors">
                {getIcon(skill.iconName)}
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono uppercase text-on-surface-variant tracking-wider bg-surface-container/50 px-2 py-1 rounded-md">
                  {skill.category}
                </span>
                <div className="text-xs font-mono font-bold text-primary mt-1.5">{skill.level}%</div>
              </div>
            </div>

            <h3 className="font-display font-bold text-lg text-on-surface mb-4 tracking-wide group-hover:text-primary transition-colors">
              {skill.name}
            </h3>

            {/* Laser-Loading Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-on-surface-variant font-mono">
                <span>MODULE THREAD</span>
                <span className="text-surface-tint group-hover:animate-pulse">ACTIVE</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden border border-outline/5 relative">
                <div
                  className="h-full bg-gradient-to-r from-primary/60 to-surface-tint rounded-full transition-all duration-[1200s] ease-out shadow-[0_0_8px_#00e0ff]"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative CoreHUD Widget */}
      <div className="mt-16 p-6 rounded-2xl bg-surface-container-lowest/40 border border-outline/10 max-w-[800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-32 -bottom-32 w-64 h-64 bg-secondary/5 blur-[80px] rounded-full pointer-events-none"></div>
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-secondary/10 rounded-full border border-secondary/30 text-secondary animate-pulse">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-md text-on-surface uppercase tracking-wider">Dynamic System Integration</h4>
            <p className="font-sans text-xs text-on-surface-variant leading-relaxed max-w-[500px]">
              Technologies operate interactively. All components are responsive, cross-compiled via Vite, styled using modern Tailwind layers, and ready for deployment.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-[11px] font-mono text-on-surface-variant">NODE TELEMETRY:</span>
          <span className="text-xs bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-bold px-3 py-1 rounded-lg">ONLINE</span>
        </div>
      </div>
    </section>
  );
}
