/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowRight, Download, School, Star, Flame, Sparkles, Code, Github, Linkedin, Mail } from "lucide-react";
import Header from "./components/Header";
import BackgroundShader from "./components/BackgroundShader";
import TechnicalArsenal from "./components/TechnicalArsenal";
import ProjectShowcase from "./components/ProjectShowcase";
import AcademicJourney from "./components/AcademicJourney";
import ContactForm from "./components/ContactForm";
import AIAssistant from "./components/AIAssistant";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Typewriter effect variables
  const [typewriterText, setTypewriterText] = useState("");
  const phrases = ["Web Developer", "AI Enthusiast", "Programmer", "CSE Student"];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth Section Selection Click
  const handleNavClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Run dynamic section tracker on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "experience", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Typewriter effect processor loop
  useEffect(() => {
    let tSpeed = isDeleting ? 40 : 110;
    const currentPhrase = phrases[phraseIdx];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypewriterText(currentPhrase.substring(0, charIdx + 1));
        setCharIdx(prev => prev + 1);

        if (charIdx + 1 === currentPhrase.length) {
          setIsDeleting(true);
          tSpeed = 1800; // Peak pause
        }
      } else {
        setTypewriterText(currentPhrase.substring(0, charIdx - 1));
        setCharIdx(prev => prev - 1);

        if (charIdx - 1 === 0) {
          setIsDeleting(false);
          setPhraseIdx(prev => (prev + 1) % phrases.length);
          tSpeed = 300;
        }
      }
    }, tSpeed);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, phraseIdx]);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-on-surface select-none">
      {/* 1. Global High Performance WebGL Canvas background */}
      <BackgroundShader />

      {/* 2. Global header navigation */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* ---------------------------------------------------- */}
      {/* HERO SECTION                                         */}
      {/* ---------------------------------------------------- */}
      <section
        className="min-h-screen flex items-center px-6 max-w-[1280px] mx-auto pt-28 md:pt-16 pb-12 relative z-10"
        id="hero"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Landing Details block */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-surface-container-high/65 px-4 py-1.5 rounded-full border border-outline/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <span className="text-[11px] font-mono tracking-widest text-[#a5eeff] uppercase">
                AVAILABLE FOR INNOVATION
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                Hi, I'm <span className="text-primary-fixed neon-glow-text">Dhasin</span>
                <br />
                <span className="text-secondary tracking-wide text-2xl sm:text-4xl lg:text-5xl border-r-2 border-secondary pr-1.5 animate-pulse min-h-[40px] inline-block mt-2">
                  {typewriterText}
                </span>
              </h1>
              <p className="font-sans text-sm md:text-lg text-on-surface-variant max-w-[550px] leading-relaxed">
                A passionate Computer Science & Engineering undergraduate, engineering responsive full-stack applications with state-of-the-art interactive frameworks.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => handleNavClick("projects")}
                className="bg-gradient-to-r from-primary to-surface-tint hover:shadow-[0_0_20px_rgba(0,218,248,0.45)] text-on-primary-fixed px-6 py-3.5 rounded-xl font-display font-medium text-xs uppercase tracking-wider transition-all flex items-center gap-2 group cursor-pointer"
                id="btn-hero-projects"
              >
                Launch Projects Showcase
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              <button
                onClick={() => handleNavClick("contact")}
                className="border border-outline/30 hover:border-primary/50 text-on-surface hover:text-[#a5eeff] px-6 py-3.5 rounded-xl font-display font-medium text-xs uppercase tracking-wider backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer"
                id="btn-hero-contact"
              >
                Inquire Coordinates
              </button>
            </div>
          </div>

          {/* Hologram Profile Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full aspect-square max-w-[340px] md:max-w-[400px]">
              
              {/* Glowing vector aura */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/15 rounded-full blur-[100px]" />

              {/* Central Premium Profile Image Frame */}
              <div className="relative z-10 w-full h-full glass-panel rounded-[2rem] overflow-hidden border-2 border-primary/20 hover:border-surface-tint/40 shadow-xl group transition-all duration-300">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoxoGhGtcYw9pU4XqL_aEaNjkPq3pRJrEum7usfJSEBN5AicKuOrkYZoFrNgIDgej3PdLa9RDF9LTede6KfpLAF4dzfE-rP38GOqZDyCRmyCV4rLpHszYNk-V6_zo0UNwN_C8FOLCUub9_lykwrUU-ZwlA-TQK-pdqMOxyC0t6OVoIcxoszSPFeu57UVE539vDO2mA9T_bs3WBzMbEij1zUNS0iZqPi3H8O1akQ07NXea814tyvvGzytq32QjnpvZ0-XasIQaKRLwg"
                  alt="Dhasin Chandhiran"
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating micro widgets HUD stats */}
              <div
                className="absolute -top-6 -right-6 glass-panel px-4 py-3.5 rounded-2xl border border-primary/20 hover:border-primary flex items-center gap-2.5 transition-all cursor-pointer shadow-lg inline-block"
                onClick={() => handleNavClick("projects")}
                id="hud-stat-projects"
              >
                <div className="p-2 bg-primary/15 rounded-xl border border-primary/25">
                  <Flame className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-primary font-display font-extrabold text-lg leading-none">15+</div>
                  <div className="text-[9px] text-[#bac9cd] font-mono tracking-wider uppercase mt-1">MODULES BUILT</div>
                </div>
              </div>

              <div
                className="absolute -bottom-6 -left-6 glass-panel px-4 py-3.5 rounded-2xl border border-secondary/20 hover:border-secondary flex items-center gap-2.5 transition-all cursor-pointer shadow-lg inline-block"
                onClick={() => handleNavClick("skills")}
                id="hud-stat-skills"
              >
                <div className="p-2 bg-secondary/15 rounded-xl border border-secondary/25">
                  <Star className="w-4 h-4 text-[#ecb2ff]" />
                </div>
                <div>
                  <div className="text-secondary font-display font-extrabold text-lg leading-none">10+</div>
                  <div className="text-[9px] text-[#bac9cd] font-mono tracking-wider uppercase mt-1">CORE SKILLS</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* ABOUT SECTION                                        */}
      {/* ---------------------------------------------------- */}
      <section className="py-[120px] px-6 max-w-[1280px] mx-auto relative z-10" id="about">
        <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
          
          {/* Subtle refraction background flare */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-surface-container-high/60 px-3.5 py-1.5 rounded-full border border-outline/10">
                <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest text-[#a5eeff] uppercase">SYSTEM ANALYTICAL COMPILATION</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-primary-fixed drop-shadow-[0_0_6px_rgba(0,218,248,0.25)] leading-tight">
                Mastering the Digital Craft
              </h2>
              <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                I am a Computer Science and Engineering undergraduate with a deep-seated passion for problem-solving and technical innovation. My journey is defined by a constant pursuit of excellence in Full-stack Web Architecture, responsive client-state layouts, and Artificial Intelligence Foundations.
              </p>
              <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                I believe in building software that isn't just functional, but emotional—experiences that feel tactile, responsive, and beautifully structured. Whether it's crafting stateful micro-frontends or deploying neural nodes, my approach is always engineering-first.
              </p>
            </div>

            {/* Micro cubes metrics panel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="about-metrics-grid">
              <div className="glass-panel p-6 rounded-2xl text-center flex flex-col justify-center items-center hover:border-primary/50 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-[#baf2ff]/25" />
                <div className="p-3 bg-primary/10 rounded-xl border border-primary/25 mb-4 text-primary">
                  <School className="w-5 h-5 text-surface-tint" />
                </div>
                <div className="font-display font-extrabold text-xl text-on-surface">BE CSE Student</div>
                <div className="text-[10px] text-on-surface-variant font-mono tracking-widest uppercase mt-1">Ongoing Track</div>
              </div>

              <div className="glass-panel p-6 rounded-2xl text-center flex flex-col justify-center items-center hover:border-secondary/50 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-secondary/25" />
                <div className="p-3 bg-secondary/10 rounded-xl border border-secondary/25 mb-4 text-[#ecb2ff]">
                  <Star className="w-5 h-5 text-secondary animate-pulse" />
                </div>
                <div className="font-display font-extrabold text-xl text-on-surface">5+ Certifications</div>
                <div className="text-[10px] text-on-surface-variant font-mono tracking-widest uppercase mt-1">Credited Skills</div>
              </div>

              <div className="glass-panel p-6 rounded-2xl text-center col-span-1 sm:col-span-2 flex flex-col justify-center items-center hover:border-surface-tint/50 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-surface-tint/25" />
                <div className="p-3 bg-surface-tint/10 rounded-xl border border-surface-tint/25 mb-4 text-[#00daf8]">
                  <Code className="w-5 h-5 text-surface-tint" />
                </div>
                <div className="font-display font-extrabold text-xl text-on-surface">Modern Stack Integrator</div>
                <div className="text-[10px] text-on-surface-variant font-mono tracking-widest uppercase mt-1">JS, TS, Python, Java, WebGL Shaders</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technical Skills filtration section */}
      <TechnicalArsenal />

      {/* 4. Selected Projects with interactive simulation codes */}
      <ProjectShowcase />

      {/* 5. Evolutionary academic & work journey timeline */}
      <AcademicJourney />

      {/* 6. Contact Transmission form with active server DB logging */}
      <ContactForm />

      {/* 7. Floating Gemini Interactive Portals */}
      <AIAssistant />

      {/* ---------------------------------------------------- */}
      {/* GLOBAL FOOTER                                        */}
      {/* ---------------------------------------------------- */}
      <footer className="bg-surface-container-lowest/80 border-t border-outline/10 w-full relative z-10 select-none">
        <div className="max-w-[1280px] mx-auto p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display text-lg font-black tracking-widest flex items-center gap-1">
            <span className="text-primary">DHASIN</span>
            <span className="text-secondary">.DEV</span>
          </div>

          <div className="font-mono text-[11px] text-on-surface-variant text-center leading-relaxed">
            © {new Date().getFullYear()} Dhasin Chandhiran. Engineered with premium Obsidian Nebula parameters.
          </div>

          {/* Social connections */}
          <div className="flex gap-4.5">
            <a
              href="mailto:dhasin2006@gmail.com"
              className="p-2 rounded-lg bg-surface-container/60 hover:bg-primary/20 border border-outline/10 text-on-surface-variant hover:text-primary transition-all cursor-pointer"
              title="Dispatched directly to email terminal"
              id="footer-social-email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-surface-container/60 hover:bg-secondary/20 border border-outline/10 text-on-surface-variant hover:text-[#ecb2ff] transition-all cursor-pointer"
              title="Link to GitHub repository"
              id="footer-social-github"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-surface-container/60 hover:bg-surface-tint/20 border border-outline/10 text-on-surface-variant hover:text-surface-tint transition-all cursor-pointer"
              title="Link to LinkedIn account"
              id="footer-social-linkedin"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
