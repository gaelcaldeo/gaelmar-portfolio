
"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.08] bg-[#10100F]/90 backdrop-blur-md">
      <div className="container flex h-[76px] items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-lg font-semibold tracking-[0.08em] text-[#F0EDE5] transition-colors hover:text-[#B99A70]"
        >
          GAELMAR<span className="text-[#B99A70]">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] tracking-wide text-[#A6A196] transition-colors duration-200 hover:text-[#F0EDE5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social Links and Contact */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/gaelcaldeo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#A6A196] transition-colors duration-200 hover:text-[#B99A70]"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/gaelmar-caldeo-4ba76a386/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[#A6A196] transition-colors duration-200 hover:text-[#B99A70]"
          >
            <FaLinkedinIn size={18} />
          </a>

          <a
            href="mailto:cgaelmar@gmail.com"
            className="hidden items-center gap-2 border-b border-[#B99A70]/60 pb-1 text-[12px] font-medium tracking-wide text-[#F0EDE5] transition-colors duration-200 hover:border-[#B99A70] hover:text-[#B99A70] sm:flex"
          >
            Let's Talk
            <ArrowUpRight size={14} />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="text-[#F0EDE5] transition-colors hover:text-[#B99A70] lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/[0.08] bg-[#10100F] lg:hidden"
        >
          <div className="container flex flex-col py-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-white/[0.06] py-3 text-sm text-[#A6A196] transition-colors duration-200 last:border-b-0 hover:text-[#B99A70]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="mailto:cgaelmar@gmail.com"
              onClick={closeMenu}
              className="mt-4 flex items-center gap-2 text-sm font-medium text-[#B99A70]"
            >
              Let's Talk
              <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
