import { motion, useReducedMotion } from "framer-motion";
import { FaTrophy, FaExternalLinkAlt } from "react-icons/fa";

const AchievementCard = ({ achievement }) => {
  const reduceMotion = useReducedMotion();

  if (!achievement) return null;

  const {
    title,
    organization,
    subtitle,
    description,
    category,
    year,
    featured,
    link,
  } = achievement;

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
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group relative h-full overflow-hidden flex flex-col
                 bg-gray-800/40 border border-gray-700
                 rounded-2xl p-6 md:p-8
                 hover:border-blue-500/50
                 hover:shadow-lg hover:shadow-blue-500/5
                 transition-colors duration-300"
    >

      {/* Decorative Background */}
      <div
        className="absolute -top-12 -right-12 w-36 h-36
                   bg-blue-500/5 rounded-full
                   group-hover:bg-blue-500/10
                   transition-colors duration-500
                   pointer-events-none"
        aria-hidden="true"
      />

      {/* Card Header */}
      <div className="relative flex justify-between items-start gap-4 mb-6">

        <div className="flex items-center gap-3">

          {/* Achievement Icon */}
          <div
            className="w-12 h-12 shrink-0 rounded-xl
                       bg-blue-500/10 border border-blue-500/20
                       flex items-center justify-center
                       text-blue-400"
            aria-hidden="true"
          >
            <FaTrophy size={22} />
          </div>

          {/* Category */}
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-blue-400">
              {category || "Achievement"}
            </p>

            {year && (
              <p className="text-xs text-gray-500 mt-1">
                {year}
              </p>
            )}
          </div>

        </div>

        {/* Featured Badge */}
        {featured && (
          <span
            className="shrink-0 px-3 py-1 rounded-full
                       bg-blue-500/10 border border-blue-500/30
                       text-blue-300 text-xs font-semibold"
          >
            Featured
          </span>
        )}

      </div>

      {/* Achievement Title */}
      <h3
        className="relative text-xl md:text-2xl font-bold
                   text-white mb-3
                   group-hover:text-blue-300
                   transition-colors duration-300"
      >
        {title}
      </h3>

      {/* Organization */}
      {(organization || subtitle) && (
        <p className="relative text-sm md:text-base font-medium text-blue-400 mb-4">
          {organization || subtitle}
        </p>
      )}

      {/* Description */}
      {description && (
        <p className="relative text-sm md:text-base text-gray-400 leading-relaxed mb-6">
          {description}
        </p>
      )}

      {/* Verification Link */}
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-auto inline-flex items-center gap-2
                     text-sm font-medium text-blue-400
                     hover:text-blue-300 transition-colors"
        >
          View Achievement
          <FaExternalLinkAlt size={11} aria-hidden="true" />
        </a>
      )}

      {/* Bottom Accent */}
      <div
        className="mt-auto pt-4"
        aria-hidden="true"
      >
        <div
          className="w-10 h-1 rounded-full bg-blue-500
                     group-hover:w-20
                     transition-all duration-300"
        />
      </div>

    </motion.article>
  );
};

export default AchievementCard;