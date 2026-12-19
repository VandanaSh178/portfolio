import { motion } from "framer-motion";
import { projects } from "../constants";
import ProjectCard from "../components/ProjectCard";

const containerVariants = {
  hidden: { opacity: 0 },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            From Ideas to Implementation
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Featured Projects
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            A collection of projects showcasing my experience
            in backend engineering, database systems, full-stack
            development, and AI-powered applications. Each project
            reflects my passion for solving real-world problems
            through reliable and innovative software solutions.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Project Categories */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {[
            "Backend Engineering",
            "Full-Stack Development",
            "AI & RAG",
            "Database Systems",
            "Computer Vision",
          ].map((category) => (
            <span
              key={category}
              className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs md:text-sm font-medium"
            >
              {category}
            </span>
          ))}
        </motion.div>

        {/* Project Count */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <h3 className="text-lg font-semibold text-white">
            Selected Work
          </h3>

          <span className="text-sm text-gray-400">
            {projects.length} Featured Projects
          </span>
        </div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id ?? `${project.title}-${index}`}
              variants={itemVariants}
              className="h-full min-w-0"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {projects.length === 0 && (
          <div className="text-center py-12 mb-12 bg-gray-800/50 border border-gray-700 rounded-xl">
            <p className="text-gray-400">
              New projects will be added soon.
            </p>
          </div>
        )}

        {/* GitHub CTA */}
        <motion.div
          className="relative overflow-hidden text-center bg-gray-800/30 border border-gray-700 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* Decorative Background */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/10 blur-[80px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative">

            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Want to Explore More?
            </h3>

            <p className="text-gray-400 mt-4 max-w-xl mx-auto leading-relaxed">
              Explore my GitHub repositories for source code,
              technical documentation, personal projects,
              experiments, and open-source contributions.
            </p>

            <motion.a
              href="https://github.com/VandanaSh178"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 mt-8 px-6 md:px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-500 transition-colors duration-300"
            >

              {/* GitHub Icon */}
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.52 11.52 0 0112 6.895c1.02.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.804 5.628-5.475 5.921.429.372.823 1.102.823 2.222v3.293c0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297z" />
              </svg>

              View All Projects on GitHub

              <span aria-hidden="true">↗</span>

            </motion.a>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;