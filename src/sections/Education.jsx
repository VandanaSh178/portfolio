import { motion, useReducedMotion } from "framer-motion";

import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTrophy,
  FaBookOpen,
  FaLaptopCode,
  FaCheckCircle,
} from "react-icons/fa";

import { education } from "../constants/index.jsx";

const Education = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
    },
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
    <section
      id="education"
      className="relative w-full py-20 md:py-24"
    >
      {/* Decorative Background */}

      <div
        className="absolute top-20 left-0 w-72 h-72
                   rounded-full bg-blue-500/5
                   blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}

        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Academic Background
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Education
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            My academic journey, engineering background,
            and technical foundation in computer science
            and software development.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Education Cards */}

        <motion.div
          className="max-w-5xl mx-auto space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {education.map((edu) => (
            <motion.article
              key={`${edu.institution}-${edu.degree}`}
              variants={itemVariants}
              className="relative overflow-hidden
                         bg-gray-800/40 border border-gray-700
                         rounded-3xl p-6 md:p-10
                         hover:border-blue-500/50
                         transition-colors duration-300"
            >

              {/* Decorative Glow */}

              <div
                className="absolute -top-20 -right-20
                           w-64 h-64 rounded-full
                           bg-blue-500/5 blur-3xl
                           pointer-events-none"
                aria-hidden="true"
              />

              {/* Institution Header */}

              <div className="relative flex flex-col md:flex-row md:justify-between gap-6 mb-10">

                <div className="flex flex-col sm:flex-row items-start gap-5">

                  {/* Institute Logo */}

                  <div
                    className="w-20 h-20 md:w-24 md:h-24
                               shrink-0 rounded-2xl
                               bg-white p-3
                               flex items-center justify-center"
                  >
                    {edu.logoPath ? (
                      <img
                        src={edu.logoPath}
                        alt={`${edu.institution} logo`}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <FaGraduationCap
                        size={40}
                        className="text-blue-600"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Institution Details */}

                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                      {edu.institution}
                    </h3>

                    <p className="text-lg md:text-xl font-semibold text-blue-400 mt-3">
                      {edu.degree}
                    </p>

                    <p className="text-gray-300 mt-2">
                      {edu.branch}
                    </p>

                    {edu.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-400 mt-3">
                        <FaMapMarkerAlt
                          className="text-blue-400"
                          aria-hidden="true"
                        />
                        {edu.location}
                      </div>
                    )}
                  </div>
                </div>

                {/* Duration and Status */}

                <div className="flex flex-col items-start md:items-end gap-3 shrink-0">

                  {edu.status && (
                    <span
                      className="inline-flex items-center gap-2
                                 px-4 py-2 rounded-full
                                 bg-green-500/10
                                 border border-green-500/20
                                 text-green-400 text-sm font-medium"
                    >
                      <span
                        className="w-2 h-2 rounded-full
                                   bg-green-400
                                   motion-safe:animate-pulse"
                        aria-hidden="true"
                      />

                      {edu.status}
                    </span>
                  )}

                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <FaCalendarAlt
                      className="text-blue-400"
                      aria-hidden="true"
                    />

                    {edu.duration}
                  </div>

                </div>
              </div>

              {/* Academic Statistics */}

              <div className="grid grid-cols-2 gap-4 md:gap-6 mb-10">

                {/* CGPA */}

                <motion.div
                  whileHover={
                    reduceMotion ? undefined : { y: -4 }
                  }
                  className="bg-black/30 border border-gray-700
                             rounded-2xl p-5 md:p-8
                             text-center
                             hover:border-blue-500/40
                             transition-colors"
                >
                  <FaGraduationCap
                    size={26}
                    className="text-blue-400 mx-auto mb-4"
                    aria-hidden="true"
                  />

                  <p className="text-3xl md:text-5xl font-bold text-blue-400">
                    {edu.cgpa}
                  </p>

                  <p className="text-gray-400 text-xs md:text-sm mt-3">
                    Cumulative GPA
                  </p>
                </motion.div>

                {/* Department Rank */}

                <motion.div
                  whileHover={
                    reduceMotion ? undefined : { y: -4 }
                  }
                  className="bg-black/30 border border-gray-700
                             rounded-2xl p-5 md:p-8
                             text-center
                             hover:border-blue-500/40
                             transition-colors"
                >
                  <FaTrophy
                    size={24}
                    className="text-yellow-400 mx-auto mb-4"
                    aria-hidden="true"
                  />

                  <p className="text-3xl md:text-5xl font-bold text-blue-400">
                    {edu.rank}
                  </p>

                  <p className="text-gray-400 text-xs md:text-sm mt-3">
                    Department Rank
                  </p>
                </motion.div>

              </div>

              {/* Academic Coursework */}

              {!!edu.coursework?.length && (
                <div className="mb-8">

                  <h4 className="flex items-center gap-3 text-lg md:text-xl font-semibold text-white mb-5">
                    <FaBookOpen
                      className="text-blue-400"
                      aria-hidden="true"
                    />

                    Relevant Engineering Coursework
                  </h4>

                  <div className="flex flex-wrap gap-3">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-4 py-2 rounded-lg
                                   bg-blue-500/10
                                   border border-blue-500/20
                                   text-blue-300 text-sm
                                   hover:border-blue-500/50
                                   transition-colors"
                      >
                        {course}
                      </span>
                    ))}
                  </div>

                </div>
              )}

              {/* Computer Science Fundamentals */}

              {!!edu.technicalFoundations?.length && (
                <div className="mb-8">

                  <h4 className="flex items-center gap-3 text-lg md:text-xl font-semibold text-white mb-5">
                    <FaLaptopCode
                      className="text-blue-400"
                      aria-hidden="true"
                    />

                    Computer Science Fundamentals
                  </h4>

                  <div className="flex flex-wrap gap-3">
                    {edu.technicalFoundations.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 rounded-lg
                                   bg-slate-800/60
                                   border border-slate-700
                                   text-gray-300 text-sm
                                   hover:border-blue-500/50
                                   transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              )}

              {/* Academic Highlights */}

              {!!edu.activities?.length && (
                <div className="border-t border-gray-700 pt-8">

                  <h4 className="flex items-center gap-3 text-lg md:text-xl font-semibold text-white mb-5">
                    <FaTrophy
                      className="text-blue-400"
                      aria-hidden="true"
                    />

                    Academic Highlights
                  </h4>

                  <ul className="space-y-4">
                    {edu.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-3
                                   text-sm md:text-base
                                   text-gray-300 leading-relaxed"
                      >
                        <FaCheckCircle
                          className="text-blue-400 shrink-0 mt-1"
                          aria-hidden="true"
                        />

                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              )}

            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Education;