
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Mail,
} from "lucide-react";
import Navbar from "@/components/navbar";

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Supabase",
  "Git",
  "GitHub",
  "Vercel",
];

const projects = [
  {
    name: "GAEL HOMS",
    category: "Healthcare Operations Management System",
    description:
      "A healthcare operations management platform designed to organize patient information, insurance policies, eligibility checks, claims, authorizations, and operational activities.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    github:
      "https://github.com/gaelcaldeo/health-operation-management-system",
    demo: "https://health-operation-management-system.vercel.app",
    type: "FEATURED PROJECT",
    images: [
      "/images/health-ops-mangement-1.png",
      "/images/health-ops-mangement-2.png",
    ],
  },
  {
    name: "GAEL SHOE E-COMMERCE",
    category: "Shoe E-commerce Platform",
    description:
      "A modern shoe shopping platform featuring product presentation and a streetwear-inspired visual identity, built with a focus on a clean shopping experience.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    github: "https://github.com/gaelcaldeo/e-commerce-shoes",
    demo: "https://e-commerce-shoes-nspc.vercel.app/",
    type: "PERSONAL PROJECT",
    images: [
      "/images/e-commerce-1.png",
      "/images/e-commerce-2.png",
    ],
  },
  {
    name: "JOBTRACK",
    category: "Job Application Tracking System",
    description:
      "A job application tracker designed to organize applications, monitor application progress, and manage job search activities in one place.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    github: "https://github.com/gaelcaldeo/job-application-tracker",
    demo: "https://job-application-tracker-gael-fdbd.vercel.app",
    type: "PERSONAL PROJECT",
    images: [
      "/images/job-tracker-1.png",
      "/images/job-tracker-2.png",
    ],
  },
];

const experiences = [
  {
    role: "Junior Full Stack Web Developer",
    company: "GON Web3 Gaming Platform",
    period: "December 2025 — August 2026",
    description:
      "Worked on web application development using modern frontend and backend technologies.",
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
  },
  {
    role: "Healthcare Operations Associate",
    company: "Accenture",
    period: "September 2016 — January 2024",
    description:
      "Over seven years of experience supporting U.S. healthcare insurance operations, including claims processing, eligibility verification, prior authorization, and medical records review.",
    stack: [
      "Claims Processing",
      "Eligibility Verification",
      "Prior Authorization",
      "Healthcare Operations",
    ],
  },
];

function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal>
      <div className="mb-12 max-w-2xl">
        <p className="mb-5 text-xs font-medium tracking-[0.2em] text-[#B99A70]">
          {eyebrow}
        </p>

        <h2 className="text-3xl font-medium leading-tight tracking-[-0.035em] text-[#F0EDE5] sm:text-4xl md:text-5xl">
          {title}
        </h2>

        {description && (
          <p className="mt-5 max-w-xl leading-8 text-[#A6A196]">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function ProjectVisual({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const currentImage = images[activeIndex];

  useEffect(() => {
    images.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [images]);

  const previous = () => {
    setActiveIndex((current) =>
      (current - 1 + images.length) % images.length
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      (current + 1) % images.length
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, images.length]);

  return (
    <>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#191917]">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="absolute inset-0 h-full w-full cursor-zoom-in"
          aria-label={`Open ${name} screenshots`}
        >
          <Image
            src={currentImage}
            alt={`${name} screenshot ${activeIndex + 1}`}
            fill
            loading="lazy"
            sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 1024px) calc(100vw - 48px), 586px"
            className="object-contain p-3"
          />
        </button>

        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-3 border border-white/10 bg-[#10100F]/90 px-3 py-2 text-xs text-[#F0EDE5]">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous screenshot"
              className="px-1 text-lg transition-colors hover:text-[#B99A70]"
            >
              ‹
            </button>

            <span className="tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="px-1 text-lg transition-colors hover:text-[#B99A70]"
            >
              ›
            </button>
          </div>
        )}

        <div className="pointer-events-none absolute left-4 top-4 border border-white/10 bg-[#10100F]/80 px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#A6A196]">
          VIEW PROJECT
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10100F]/[0.98] p-4 sm:p-8"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${name} screenshot preview`}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close preview"
            className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-2xl text-white transition-colors hover:border-[#B99A70] hover:text-[#B99A70]"
          >
            ×
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previous();
              }}
              aria-label="Previous screenshot"
              className="absolute left-3 z-30 flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-2xl text-white transition-colors hover:border-[#B99A70] hover:text-[#B99A70] sm:left-8"
            >
              ‹
            </button>
          )}

          <div
            className="relative h-[75vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={currentImage}
              alt={`${name} screenshot ${activeIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1200px) calc(100vw - 32px), 1152px"
              className="object-contain"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next screenshot"
              className="absolute right-3 z-30 flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-2xl text-white transition-colors hover:border-[#B99A70] hover:text-[#B99A70] sm:right-8"
            >
              ›
            </button>
          )}

          <div className="absolute bottom-5 left-0 right-0 text-center">
            <p className="text-sm font-medium text-[#F0EDE5]">
              {name}
            </p>
            <p className="mt-1 text-xs text-[#A6A196]">
              {activeIndex + 1} of {images.length} screenshots
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default function Home() {
  return (
    <main id="home" className="overflow-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center">
        <div className="container relative z-10 pb-20 pt-32">
          <Reveal>
            <div className="mb-10 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#B99A70]" />
              <span className="text-xs tracking-[0.18em] text-[#A6A196]">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="max-w-5xl text-5xl font-medium leading-[1.08] tracking-[-0.045em] text-[#F0EDE5] sm:text-6xl md:text-8xl">
              Building digital
              <br />
              <span className="font-serif italic text-[#B99A70]">
                experiences.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-base leading-8 text-[#A6A196] md:text-lg">
              Hi, I'm Gaelmar Caldeo. A Junior Full Stack Web
              Developer passionate about building modern,
              responsive, and practical web applications.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#A6A196]">
              <span>Next.js</span>
              <span className="text-[#B99A70]">/</span>
              <span>React</span>
              <span className="text-[#B99A70]">/</span>
              <span>TypeScript</span>
              <span className="text-[#B99A70]">/</span>
              <span>Supabase</span>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 border border-[#B99A70] bg-[#B99A70] px-6 py-4 text-sm font-semibold text-[#10100F] transition-colors hover:bg-[#C9AE88]"
              >
                Explore My Work
                <ArrowRight size={18} />
              </a>

              <a
                href="mailto:cgaelmar@gmail.com"
                className="inline-flex items-center gap-2 border border-white/20 px-6 py-4 text-sm text-[#F0EDE5] transition-colors hover:border-[#B99A70] hover:text-[#B99A70]"
              >
                Contact Me
                <ArrowUpRight size={17} />
              </a>
            </div>
          </Reveal>

          <div className="mt-24 flex items-center gap-3 text-xs tracking-[0.16em] text-[#77736B]">
            <Code2 size={16} className="text-[#B99A70]" />
            FULL STACK WEB DEVELOPER
            <ArrowDown size={14} />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-white/10 py-28"
      >
        <div className="container">
          <SectionHeading
            eyebrow="ABOUT"
            title="Technology meets real-world experience."
            description="My professional journey combines years of healthcare operations experience with a growing passion for software development."
          />

          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="space-y-5 leading-8 text-[#A6A196]">
                <p>
                  Before moving into web development, I spent over
                  seven years working in U.S. healthcare insurance
                  operations at Accenture.
                </p>
                <p>
                  That experience helped me develop an understanding
                  of complex business processes, data accuracy,
                  documentation, and operational workflows.
                </p>
                <p>
                  I later pursued web development and gained
                  hands-on experience building applications with
                  Next.js, React, TypeScript, and Supabase.
                </p>
                <p>
                  Today, I'm focused on improving my engineering
                  fundamentals, building useful applications, and
                  growing as a full stack developer.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="border-y border-white/10 py-5">
                <p className="mb-5 text-xs font-medium tracking-[0.18em] text-[#B99A70]">
                  QUICK PROFILE
                </p>

                {[
                  ["Based in", "Philippines"],
                  ["Focus", "Full Stack Development"],
                  ["Frontend", "React & Next.js"],
                  ["Backend", "Supabase"],
                  ["Currently", "Building and learning"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 border-b border-white/[0.07] py-4 text-sm last:border-0"
                  >
                    <span className="text-[#77736B]">{label}</span>
                    <span className="text-right text-[#F0EDE5]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 border-t border-white/10 py-28"
      >
        <div className="container">
          <SectionHeading
            eyebrow="TECHNOLOGY"
            title="Tools I work with."
            description="Technologies I've used while developing projects and strengthening my full stack development skills."
          />

          <div className="grid gap-x-12 md:grid-cols-2">
            {technologies.map((tech, index) => (
              <Reveal key={tech}>
                <div className="flex items-center justify-between border-b border-white/10 py-5">
                  <span className="text-base text-[#F0EDE5] sm:text-lg">
                    {tech}
                  </span>
                  <span className="text-xs tabular-nums text-[#77736B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 border-t border-white/10 py-28"
      >
        <div className="container">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Projects I've built."
            description="Practical applications that demonstrate my experience with modern web development technologies."
          />


<div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
  {projects.map((project, index) => (
    <Reveal key={project.name} delay={index * 0.1}>
      <article className="flex h-full flex-col overflow-hidden border border-white/10 bg-[#191917] transition-colors duration-300 hover:border-[#B99A70]/40">
        <ProjectVisual
          images={project.images}
          name={project.name}
        />

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium tracking-[0.16em] text-[#B99A70]">
              {project.type}
            </span>

            <span className="flex items-center gap-2 text-[10px] tracking-wider text-[#A6A196]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B99A70]" />
              LIVE
            </span>
          </div>

          <h3 className="text-xl font-medium tracking-tight text-[#F0EDE5] sm:text-2xl">
            {project.name}
          </h3>

          <p className="mt-2 text-sm text-[#77736B]">
            {project.category}
          </p>

          <p className="mt-5 leading-7 text-[#A6A196]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-xs text-[#A6A196]">
            {project.stack.map((item, stackIndex) => (
              <span key={item} className="flex items-center gap-3">
                {item}
                {stackIndex !== project.stack.length - 1 && (
                  <span className="text-[#B99A70]">/</span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.name} live website`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#B99A70] transition-colors hover:text-[#C9AE88]"
            >
              Live Website
              <ExternalLink size={15} />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className="inline-flex items-center gap-2 text-sm text-[#A6A196] transition-colors hover:text-[#F0EDE5]"
            >
              Source Code
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  ))}
</div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 border-t border-white/10 py-28"
      >
        <div className="container">
          <SectionHeading
            eyebrow="EXPERIENCE"
            title="My professional journey."
            description="A combination of healthcare operations experience and hands-on software development."
          />

          <div className="relative">
            <div className="absolute bottom-8 left-[7px] top-8 w-px bg-white/10" />

            {experiences.map((experience) => (
              <Reveal key={experience.company}>
                <div className="relative border-b border-white/10 py-8 pl-10 sm:py-10">
                  <div className="absolute left-0 top-10 h-4 w-4 rounded-full border-4 border-[#10100F] bg-[#B99A70]" />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs tracking-[0.12em] text-[#B99A70]">
                      {experience.period}
                    </span>
                    <BriefcaseBusiness
                      size={18}
                      className="text-[#77736B]"
                    />
                  </div>

                  <h3 className="mt-4 text-xl font-medium tracking-tight text-[#F0EDE5] sm:text-2xl">
                    {experience.role}
                  </h3>

                  <p className="mt-2 text-[#A6A196]">
                    {experience.company}
                  </p>

                  <p className="mt-5 max-w-3xl leading-7 text-[#77736B]">
                    {experience.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#A6A196]">
                    {experience.stack.map((item, index) => (
                      <span key={item} className="flex items-center gap-4">
                        {item}
                        {index !== experience.stack.length - 1 && (
                          <span className="text-[#B99A70]">/</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-white/10 py-28"
      >
        <div className="container">
          <Reveal>
            <div className="border-y border-white/10 px-6 py-20 text-center sm:px-12 sm:py-28">
              <p className="mb-5 text-xs font-medium tracking-[0.2em] text-[#B99A70]">
                GET IN TOUCH
              </p>

              <h2 className="text-4xl font-medium tracking-[-0.035em] text-[#F0EDE5] sm:text-6xl">
                Let's build something
                <br />
                <span className="font-serif italic text-[#B99A70]">
                  meaningful.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A6A196]">
                I'm open to opportunities where I can contribute,
                learn, and continue growing as a developer.
                Let's connect.
              </p>

              <a
                href="mailto:cgaelmar@gmail.com"
                className="mt-9 inline-flex items-center gap-3 border border-[#B99A70] bg-[#B99A70] px-7 py-4 text-sm font-semibold text-[#10100F] transition-colors hover:bg-[#C9AE88]"
              >
                <Mail size={18} />
                cgaelmar@gmail.com
                <ArrowUpRight size={17} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <a
            href="#home"
            className="text-lg font-semibold tracking-tight text-[#F0EDE5]"
          >
            GAELMAR<span className="text-[#B99A70]">.</span>DEV
          </a>

          <p className="text-xs text-[#77736B]">
            © {new Date().getFullYear()} Gaelmar Caldeo. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs text-[#A6A196] transition-colors hover:text-[#B99A70]"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </main>
  );
}
