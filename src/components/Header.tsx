/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Menu, X, Code2, Download } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Journey" },
    { id: "contact", label: "Contact" },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-outline/10 bg-surface/40 backdrop-blur-xl transition-all">
      <nav className="max-w-[1280px] mx-auto px-6 py-4 flex justify-between items-center h-16">
        {/* Logo brand */}
        <button
          onClick={() => handleItemClick("hero")}
          className="font-display text-xl md:text-2xl font-extrabold tracking-wider text-primaryDrop drop-shadow-[0_0_8px_rgba(0,218,248,0.4)] flex items-center gap-2 hover:opacity-90 active:scale-95 transition-transform"
          id="btn-brand-logo"
        >
          <Code2 className="w-6 h-6 text-surface-tint" />
          <span className="text-primary-fixed neon-glow-text">DHASIN</span>
          <span className="text-secondary">.DEV</span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`font-sans text-[13px] uppercase tracking-widest font-semibold hover:text-primary transition-colors cursor-pointer relative py-1 ${
                activeSection === item.id ? "text-primary-fixed" : "text-on-surface-variant"
              }`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-surface-tint shadow-[0_0_8px_rgba(0,218,248,0.8)]" />
              )}
            </button>
          ))}
          <a
            href="mailto:dhasin2006@gmail.com?subject=Inquiry%20from%20Portfolio"
            className="bg-gradient-to-r from-primary/80 to-surface-tint text-on-primary px-5 py-1.5 rounded-full font-display font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_15px_rgba(0,218,248,0.5)] transition-all active:scale-95 duration-300 flex items-center gap-1.5"
            id="btn-resume-header"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-primary p-1.5 hover:bg-surface-container/50 rounded-lg transition-colors border border-outline/10"
          aria-label="Toggle menu"
          id="btn-mobile-nav-toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-outline/10 bg-surface/95 backdrop-blur-2xl px-6 py-6 space-y-4 shadow-xl flex flex-col" id="mobile-menu-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-left font-sans text-sm font-medium uppercase tracking-wider py-2.5 px-4 rounded-xl transition-all ${
                activeSection === item.id
                  ? "bg-primary/10 text-primary-fixed border-l-2 border-surface-tint"
                  : "text-on-surface-variant hover:bg-surface-container/40 hover:text-on-surface"
              }`}
              id={`mobile-nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <a
            href="mailto:dhasin2006@gmail.com?subject=Inquiry%20from%20Portfolio"
            className="w-full text-center bg-gradient-to-r from-primary to-surface-tint text-on-primary py-3 rounded-xl font-display font-bold text-sm tracking-widest uppercase hover:opacity-90 active:scale-98 block transition-all"
            id="mobile-nav-resume"
          >
            Download CV / Resume
          </a>
        </div>
      )}
    </header>
  );
}
