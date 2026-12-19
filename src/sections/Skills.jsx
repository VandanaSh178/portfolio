import { motion, useReducedMotion } from "framer-motion";
import {
  skillsData,
  additionalTech,
  coursework,
  skillStats,
} from "../constants/index.jsx";

import SkillCard from "../components/SkillCard";

const Skills = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: reduceMotion ? 1 : 0 },

    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
      },
    },
  };

  return (
    <section id="skills" className="relative w-full py-24">

      {/* Decorative Background */}
      <div
        className="absolute top-20 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Knowledge & Expertise
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Technical Skills
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            A strong foundation in computer science fundamentals,
            combined with hands-on experience in backend engineering,
            database systems, full-stack development, and intelligent
            AI-powered applications.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Primary Areas of Expertise */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            "Software Engineering",
            "Backend Development",
            "Problem Solving",
            "AI & RAG",
            "Database Systems",
            "Full-Stack Development",
          ].map((area) => (
            <motion.span
              key={area}
              variants={itemVariants}
              className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs md:text-sm font-medium"
            >
              {area}
            </motion.span>
          ))}
        </motion.div>

        {/* Main Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {skillsData.map((category, index) => (
            <motion.div
              key={`${category.title}-${index}`}
              variants={itemVariants}
              className="h-full min-w-0"
            >
              <SkillCard
                title={category.title}
                skills={category.skills}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Technologies & CS Fundamentals */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          {/* Additional Technologies */}
          <motion.article
            variants={itemVariants}
            className="group bg-gray-800/40 p-6 md:p-8 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-colors duration-300"
          >
            <div className="flex items-center gap-4 mb-6">

              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 8l-4 4 4 4"
                  />
                </svg>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white">
                Additional Technologies
              </h3>

            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Tools, libraries, and platforms used across my
              development projects and technical experiments.
            </p>

            <div className="flex flex-wrap gap-3">
              {additionalTech.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-700/50 border border-gray-600 text-gray-300 text-sm font-medium hover:border-blue-500/50 hover:text-blue-400 transition-colors duration-300"
                >
                  {tech.icon}
                  {tech.name}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Computer Science Fundamentals */}
          <motion.article
            variants={itemVariants}
            className="group bg-gray-800/40 p-6 md:p-8 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-colors duration-300"
          >
            <div className="flex items-center gap-4 mb-6">

              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C9.832 4.62 6.246 4.62 4 6.253v13C6.246 17.62 9.832 17.62 12 19.253m0-13C14.168 4.62 17.754 4.62 20 6.253v13C17.754 17.62 14.168 17.62 12 19.253"
                  />
                </svg>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white">
                Computer Science Fundamentals
              </h3>

            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Core concepts that support efficient problem-solving,
              software design, and system-level understanding.
            </p>

            <ul className="space-y-3">
              {coursework.map((course) => (
                <li
                  key={course}
                  className="flex items-center gap-3 text-gray-300 text-sm md:text-base"
                >
                  <span
                    className="w-2 h-2 shrink-0 bg-blue-400 rounded-full"
                    aria-hidden="true"
                  />

                  <span>{course}</span>
                </li>
              ))}
            </ul>

          </motion.article>

        </motion.div>

        {/* Technical Statistics */}
        {skillStats.length > 0 && (
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {skillStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={reduceMotion ? {} : { y: -5 }}
                className="group relative overflow-hidden bg-gray-800/40 p-5 md:p-8 rounded-2xl text-center border border-gray-700 hover:border-blue-500/50 transition-colors duration-300"
              >

                <div
                  className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/5 rounded-full pointer-events-none"
                  aria-hidden="true"
                />

                <p className="relative text-3xl md:text-4xl font-bold text-blue-400 mb-3">
                  {stat.value}
                </p>

                <p className="relative text-xs md:text-sm text-gray-400">
                  {stat.label}
                </p>

                <div
                  className="w-8 h-1 bg-blue-500 rounded-full mx-auto mt-4 group-hover:w-16 transition-all duration-300"
                  aria-hidden="true"
                />

              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default Skills;