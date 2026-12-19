import { motion, useReducedMotion } from "framer-motion";

import {
  FaCode,
  FaBrain,
  FaServer,
  FaDatabase,
  FaLaptopCode,
  FaTools,
  FaLayerGroup,
} from "react-icons/fa";

// Category-specific icons
const categoryIcons = {
  "Programming Languages": FaCode,
  "AI & LLM": FaBrain,
  "Backend Development": FaServer,
  "Frontend Development": FaLaptopCode,
  "Databases": FaDatabase,
  "Tools & Platforms": FaTools,
};

const SkillCard = ({ title, skills = [] }) => {
  const reduceMotion = useReducedMotion();

  const CategoryIcon =
    categoryIcons[title] || FaLayerGroup;

  const skillList = Array.isArray(skills) ? skills : [];

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.5,
      },
    },
  };

  return (
    <motion.article
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={
        reduceMotion ? undefined : { y: -4 }
      }
      className="group relative overflow-hidden
                 bg-gray-800/40 border border-gray-700
                 rounded-2xl p-6 md:p-7
                 h-full flex flex-col
                 hover:border-blue-500/50
                 hover:shadow-lg hover:shadow-blue-500/5
                 transition-colors duration-300"
    >

      {/* Decorative Background */}

      <div
        className="absolute -top-16 -right-16
                   w-40 h-40 rounded-full
                   bg-blue-500/5 blur-3xl
                   group-hover:bg-blue-500/10
                   pointer-events-none
                   transition-colors duration-300"
        aria-hidden="true"
      />

      {/* Category Header */}

      <div className="relative flex items-center gap-4 mb-6">

        {/* Category Icon */}

        <div
          className="w-12 h-12 rounded-xl
                     bg-blue-500/10
                     border border-blue-500/20
                     flex items-center justify-center
                     text-blue-400 shrink-0"
        >
          <CategoryIcon
            size={22}
            aria-hidden="true"
          />
        </div>

        {/* Category Information */}

        <div className="flex-1 min-w-0">

          <h3
            className="text-lg md:text-xl
                       font-bold text-white
                       leading-snug
                       group-hover:text-blue-300
                       transition-colors duration-300"
          >
            {title}
          </h3>

          <p className="text-xs text-gray-400 mt-1">
            {skillList.length}{" "}
            {skillList.length === 1
              ? "Technology / Skill"
              : "Technologies / Skills"}
          </p>

        </div>

      </div>

      {/* Divider */}

      <div className="h-px bg-gray-700 mb-6" />

      {/* Skills Grid */}

      {skillList.length > 0 ? (
        <ul
          className="relative grid grid-cols-1
                     min-[420px]:grid-cols-2
                     gap-3 flex-1 content-start"
        >

          {skillList.map((skill, index) => (
            <li
              key={`${skill.name}-${index}`}
              className="group/skill flex items-center
                         gap-3 min-w-0
                         px-3 py-3 rounded-xl
                         bg-gray-900/40
                         border border-gray-700/60
                         hover:bg-blue-500/5
                         hover:border-blue-500/30
                         transition-colors duration-300"
            >

              {/* Technology Icon */}

              <span
                className="w-9 h-9 shrink-0
                           rounded-lg
                           bg-blue-500/10
                           flex items-center justify-center
                           text-blue-400 text-xl
                           group-hover/skill:text-blue-300
                           motion-safe:group-hover/skill:scale-110
                           motion-safe:transition-transform
                           duration-300"
                aria-hidden="true"
              >
                {skill.icon || <FaCode />}
              </span>

              {/* Technology Name */}

              <span
                className="text-sm font-medium
                           text-gray-300
                           leading-snug
                           min-w-0 break-words
                           group-hover/skill:text-white
                           transition-colors duration-300"
              >
                {skill.name}
              </span>

            </li>
          ))}

        </ul>
      ) : (
        <div
          className="flex-1 flex items-center
                     justify-center py-8
                     text-sm text-gray-500"
        >
          No skills listed yet.
        </div>
      )}

      {/* Bottom Accent */}

      <div className="mt-auto pt-6">

        <div
          className="w-10 h-1 rounded-full
                     bg-blue-500
                     group-hover:w-20
                     motion-safe:transition-all
                     duration-300"
          aria-hidden="true"
        />

      </div>

    </motion.article>
  );
};

export default SkillCard;