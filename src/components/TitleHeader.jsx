import { motion, useReducedMotion } from "framer-motion";

const TitleHeader = ({
  title,
  sub,
  description,
  align = "center",
  className = "",
  id,
  as: Heading = "h2",
}) => {
  const reduceMotion = useReducedMotion();

  const isLeftAligned = align === "left";

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
      }}
      className={`
        flex flex-col gap-4
        ${isLeftAligned
          ? "items-start text-left"
          : "items-center text-center"}
        ${className}
      `}
    >

      {/* Optional Section Badge */}

      {sub && (
        <div
          className="inline-flex items-center gap-2
                     px-4 py-2 rounded-full
                     bg-blue-500/10
                     border border-blue-500/20"
        >

          <span
            className="w-2 h-2 rounded-full bg-blue-400"
            aria-hidden="true"
          />

          <span
            className="text-blue-400 text-xs
                       md:text-sm font-semibold
                       uppercase tracking-widest"
          >
            {sub}
          </span>

        </div>
      )}

      {/* Section Heading */}

      <Heading
        id={id}
        className="text-3xl sm:text-4xl md:text-5xl
                   lg:text-6xl font-bold
                   text-white tracking-tight
                   leading-tight"
      >
        {title}
      </Heading>

      {/* Decorative Underline */}

      <motion.div
        initial={{
          scaleX: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          scaleX: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion ? 0 : 0.15,
        }}
        className={`
          w-20 h-1 rounded-full
          bg-gradient-to-r
          from-blue-600 to-cyan-400
          ${isLeftAligned ? "origin-left" : "origin-center"}
        `}
        aria-hidden="true"
      />

      {/* Optional Description */}

      {description && (
        <p
          className="max-w-3xl text-sm
                     sm:text-base md:text-lg
                     text-gray-400 leading-relaxed
                     mt-2"
        >
          {description}
        </p>
      )}

    </motion.div>
  );
};

export default TitleHeader;