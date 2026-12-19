import { motion, useReducedMotion } from "framer-motion";

import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";

const ExpContent = ({ expContent }) => {
  const reduceMotion = useReducedMotion();

  if (!expContent) return null;

  const {
    title,
    company,
    logoPath,
    date,
    location,
    status,
    description,
    responsibilities = [],
    techStack = [],
    link,
  } = expContent;

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="group relative overflow-hidden
                 bg-gray-800/40 border border-gray-700
                 rounded-2xl p-6 md:p-8
                 h-full flex flex-col
                 hover:border-blue-500/50
                 hover:shadow-lg hover:shadow-blue-500/5
                 transition-colors duration-300"
    >

      {/* Decorative Background */}

      <div
        className="absolute -top-16 -right-16
                   w-48 h-48 rounded-full
                   bg-blue-500/5 blur-3xl
                   pointer-events-none"
        aria-hidden="true"
      />

      {/* Organization Header */}

      <div className="relative flex flex-col sm:flex-row items-start gap-5 mb-6">

        {/* Organization Logo */}

        <div
          className="w-16 h-16 rounded-xl bg-white
                     p-3 shrink-0 flex items-center
                     justify-center"
        >
          {logoPath ? (
            <img
              src={logoPath}
              alt={`${company || "Organization"} logo`}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          ) : (
            <FaBriefcase
              size={26}
              className="text-blue-600"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Role Details */}

        <div className="flex-1 min-w-0">

          {status && (
            <span
              className="inline-flex px-3 py-1.5
                         rounded-full bg-blue-500/10
                         border border-blue-500/20
                         text-blue-300 text-xs
                         font-medium mb-3"
            >
              {status}
            </span>
          )}

          <h3 className="text-xl md:text-2xl font-bold text-white">
            {title}
          </h3>

          {company && (
            <p className="text-lg font-semibold text-blue-400 mt-2">
              {company}
            </p>
          )}

          {/* Date and Location */}

          <div className="flex flex-wrap gap-4 text-sm text-gray-400 mt-4">

            {date && (
              <span className="flex items-center gap-2">
                <FaCalendarAlt
                  className="text-blue-400"
                  aria-hidden="true"
                />

                {date}
              </span>
            )}

            {location && (
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt
                  className="text-blue-400"
                  aria-hidden="true"
                />

                {location}
              </span>
            )}

          </div>

        </div>

      </div>

      {/* Description */}

      {description && (
        <p className="relative text-sm md:text-base text-gray-300 leading-relaxed mb-6">
          {description}
        </p>
      )}

      {/* Key Contributions */}

      {responsibilities?.length > 0 && (
        <div className="relative border-t border-gray-700 pt-6 mb-6">

          <h4 className="flex items-center gap-3 text-lg font-semibold text-white mb-4">

            <FaBriefcase
              className="text-blue-400"
              aria-hidden="true"
            />

            Key Contributions

          </h4>

          <ul className="space-y-4">

            {responsibilities.map((responsibility, index) => (
              <li
                key={`${responsibility}-${index}`}
                className="flex items-start gap-3"
              >

                <FaCheckCircle
                  className="text-blue-400 shrink-0 mt-1"
                  aria-hidden="true"
                />

                <span className="text-sm md:text-base text-gray-300 leading-relaxed">
                  {responsibility}
                </span>

              </li>
            ))}

          </ul>

        </div>
      )}

      {/* Technologies and Skills */}

      {techStack?.length > 0 && (
        <div className="relative border-t border-gray-700 pt-6">

          <h4 className="flex items-center gap-3 text-lg font-semibold text-white mb-4">

            <FaCode
              className="text-blue-400"
              aria-hidden="true"
            />

            Technologies & Skills

          </h4>

          <div className="flex flex-wrap gap-2">

            {techStack.map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="px-3 py-2 rounded-lg
                           bg-blue-500/10
                           border border-blue-500/20
                           text-blue-300 text-xs
                           md:text-sm font-medium"
              >
                {tech}
              </span>
            ))}

          </div>

        </div>
      )}

      {/* Optional Contribution Link */}

      {link && (
        <div className="relative mt-6">

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
                       text-sm font-semibold text-blue-400
                       hover:text-blue-300
                       transition-colors duration-300"
          >

            View Contribution

            <FaExternalLinkAlt
              size={12}
              aria-hidden="true"
            />

          </a>

        </div>
      )}

      {/* Bottom Accent */}

      <div className="mt-auto pt-6">

        <div
          className="w-10 h-1 rounded-full bg-blue-500
                     group-hover:w-20
                     motion-safe:transition-all duration-300"
          aria-hidden="true"
        />

      </div>

    </motion.article>
  );
};

export default ExpContent;