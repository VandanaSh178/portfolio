import { motion, useReducedMotion } from "framer-motion";
import {
  achievements,
  achievementsStats,
} from "../constants/index.jsx";

import AchievementCard from "../components/AchievementCard";

const Achievements = () => {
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
      id="achievements"
      className="relative w-full py-24"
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
          className="text-center mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Milestones & Recognition
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Achievements
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            A collection of milestones in competitive programming,
            academic excellence, hackathons, and collaborative
            software development.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Achievement Statistics */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {achievementsStats.map((stat) => (
            <motion.article
              key={stat.label}
              variants={itemVariants}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className="group relative overflow-hidden
                         bg-gray-800/40 border border-gray-700
                         rounded-2xl p-5 md:p-8 text-center
                         hover:border-blue-500/50
                         transition-colors duration-300"
            >
              <div
                className="absolute -top-10 -right-10
                           w-24 h-24 rounded-full bg-blue-500/5
                           pointer-events-none"
                aria-hidden="true"
              />

              <p className="relative text-3xl md:text-4xl font-bold text-blue-400 mb-3">
                {stat.value}
              </p>

              <p className="relative text-xs md:text-sm text-gray-400">
                {stat.label}
              </p>

              <div
                className="w-8 h-1 bg-blue-500 rounded-full
                           mx-auto mt-4 group-hover:w-16
                           transition-all duration-300"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>

        {/* Achievement Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.title}
              achievement={achievement}
            />
          ))}
        </motion.div>

        {/* Empty State */}
        {achievements.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            More achievements coming soon.
          </div>
        )}

      </div>
    </section>
  );
};

export default Achievements;