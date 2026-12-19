import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const featuredProjects = [
  {
    id: "documind",
    title: "DocuMind AI",
    category: "AI Engineering • RAG",
    description:
      "An intelligent document assistant that enables users to upload PDFs and ask natural language questions, delivering context-aware answers with source citations.",
    image: "/images/documind.png",
    techStack: [
      "React",
      "FastAPI",
      "Qdrant",
      "FastEmbed",
      "Cohere",
      "Groq",
    ],
    github: "https://github.com/VandanaSh178/DocuMind-AI",
    demo: null,
  },
  {
    id: "aerodb",
    title: "AeroDB-Core",
    category: "Database Systems • Java",
    description:
      "A lightweight Java-based database storage engine implementing 4KB page storage, slotted pages, an LRU buffer pool manager, and B+ Tree indexing.",
    image: "/images/aerodb.png",
    techStack: [
      "Java",
      "Java NIO",
      "B+ Tree",
      "LRU Cache",
      "FileChannel",
    ],
    github: "https://github.com/VandanaSh178/AeroDB",
    demo: null,
  },
  {
    id: "shelfsync",
    title: "ShelfSync",
    category: "Full-Stack • Backend Engineering",
    description:
      "A comprehensive library management platform featuring secure authentication, role-based access control, book borrowing, fine management, and automated email notifications.",
    image: "/images/shelfsync.png",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Redux Toolkit",
    ],
    github: "https://github.com/VandanaSh178/ShelfSync",
    demo: "https://shelf-sync-1.vercel.app/",
  },
];

const ProjectShowcaseCard = ({ project, featured = false }) => {
  return (
    <article
      className={`showcase-card group relative overflow-hidden rounded-2xl border border-gray-700 bg-gray-800/40 hover:border-blue-500/50 transition-colors duration-300 ${
        featured ? "lg:row-span-2" : ""
      }`}
    >

      {/* Project Image */}
      <div
        className={`relative overflow-hidden bg-gray-900 ${
          featured
            ? "h-[250px] md:h-[400px]"
            : "h-[220px] md:h-[250px]"
        }`}
      >
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Featured Badge */}
        {featured && (
          <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold">
            Featured Project
          </span>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6 md:p-8">

        <p className="text-blue-400 text-xs md:text-sm font-semibold uppercase tracking-wider">
          {project.category}
        </p>

        <h3
          className={`font-bold text-white mt-3 group-hover:text-blue-400 transition-colors duration-300 ${
            featured
              ? "text-3xl md:text-4xl"
              : "text-2xl md:text-3xl"
          }`}
        >
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-4">
          {project.description}
        </p>

        {/* Technology Stack */}
        <div className="flex flex-wrap gap-2 mt-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="flex flex-wrap items-center gap-3 mt-6">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-600 text-gray-300 text-sm font-semibold hover:border-blue-500 hover:text-blue-400 transition-colors duration-300"
          >
            Source Code
            <span aria-hidden="true">↗</span>
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 transition-colors duration-300"
            >
              Live Demo
              <span aria-hidden="true">↗</span>
            </a>
          )}

        </div>
      </div>
    </article>
  );
};

const AppShowcase = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Section Heading Animation
          gsap.fromTo(
            ".showcase-heading",
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".showcase-heading",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Individual Project Animations
          gsap.utils.toArray(".showcase-card").forEach(
            (card) => {
              gsap.fromTo(
                card,
                {
                  opacity: 0,
                  y: 50,
                },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.9,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                    once: true,
                  },
                }
              );
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}
        <div className="showcase-heading text-center mb-16">

          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Engineering in Action
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Selected Work
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            Exploring the intersection of artificial intelligence,
            database systems, and modern software engineering
            through practical, end-to-end projects.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />

        </div>

        {/* Featured Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">

          {featuredProjects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              featured={index === 0}
            />
          ))}

        </div>

        {/* View More Projects */}
        <div className="text-center mt-12">

          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-blue-500/50 bg-blue-500/10 text-blue-400 font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-300"
          >
            Explore All Projects

            <span aria-hidden="true">↓</span>
          </a>

        </div>

      </div>
    </section>
  );
};

export default AppShowcase;