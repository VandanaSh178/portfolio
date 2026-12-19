import { motion } from "framer-motion";
import { abilities } from "../constants";

const containerVariants = {
  hidden: { opacity: 0 },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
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

const FeatureCards = () => {
  return (
    <section id="strengths" className="py-20 w-full">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            What I Bring
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Core Strengths
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            Combining technical expertise, analytical thinking,
            and continuous learning to build reliable and
            impactful software solutions.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {abilities.map(({ imgPath, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden bg-gray-800/50 border border-gray-700 hover:border-blue-500/50 rounded-2xl p-6 md:p-8 flex flex-col gap-5 transition-colors duration-300"
            >

              {/* Decorative Background */}
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors duration-300 pointer-events-none"
                aria-hidden="true"
              />

              {/* Feature Icon */}
              <div className="relative w-16 h-16 flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:border-blue-500/50 transition-colors duration-300">
                <img
                  src={imgPath}
                  alt=""
                  loading="lazy"
                  className="w-9 h-9 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Feature Title */}
              <h3 className="relative text-white text-xl md:text-2xl font-bold group-hover:text-blue-400 transition-colors duration-300">
                {title}
              </h3>

              {/* Feature Description */}
              <p className="relative text-gray-400 text-base leading-relaxed">
                {desc}
              </p>

              {/* Bottom Accent */}
              <div
                className="mt-auto w-10 h-1 bg-blue-500 rounded-full group-hover:w-20 transition-all duration-300"
                aria-hidden="true"
              />

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FeatureCards;