import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const GlowCard = ({
  card,
  children,
  className = "",
  enableGlow = true,
}) => {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const rating = Number.isFinite(card?.rating)
    ? Math.max(0, Math.min(5, Math.round(card.rating)))
    : null;

  // Update glow direction based on pointer position
  const handlePointerMove = (e) => {
    if (
      !enableGlow ||
      reduceMotion ||
      e.pointerType === "touch"
    ) {
      return;
    }

    const element = cardRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();

    const mouseX =
      e.clientX - rect.left - rect.width / 2;

    const mouseY =
      e.clientY - rect.top - rect.height / 2;

    const angle =
      (Math.atan2(mouseY, mouseX) * 180) / Math.PI;

    const normalizedAngle = (angle + 360) % 360;

    element.style.setProperty(
      "--start",
      `${normalizedAngle + 60}`
    );
  };

  // Reset glow direction
  const handlePointerLeave = () => {
    cardRef.current?.style.removeProperty("--start");
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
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
        amount: 0.15,
      }}
      whileHover={
        reduceMotion ? undefined : { y: -4 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.4,
      }}
      className={`
        card
        card-border
        group
        relative
        overflow-hidden
        rounded-2xl
        p-6
        md:p-8
        bg-gray-800/40
        border
        border-gray-700
        hover:border-blue-500/50
        hover:shadow-lg
        hover:shadow-blue-500/5
        transition-colors
        duration-300
        break-inside-avoid
        ${className}
      `}
    >

      {/* Existing Glow Effect */}

      {enableGlow && !reduceMotion && (
        <div
          className="glow pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Decorative Background */}

      <div
        className="absolute -top-20 -right-20
                   w-48 h-48 rounded-full
                   bg-blue-500/5 blur-3xl
                   group-hover:bg-blue-500/10
                   pointer-events-none
                   transition-colors duration-300"
        aria-hidden="true"
      />

      {/* Card Content */}

      <div className="relative z-10 flex flex-col h-full">

        {/* Optional Rating */}

        {rating !== null && (
          <div
            className="flex items-center gap-1.5 mb-5"
            role="img"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, index) => (
              <FaStar
                key={index}
                size={18}
                className={
                  index < rating
                    ? "text-yellow-400"
                    : "text-gray-600"
                }
                aria-hidden="true"
              />
            ))}
          </div>
        )}

        {/* Optional Review */}

        {card?.review && (
          <div className="mb-6">

            <FaQuoteLeft
              size={24}
              className="text-blue-400/50 mb-4"
              aria-hidden="true"
            />

            <blockquote className="text-gray-300 text-sm md:text-base leading-relaxed">
              {card.review}
            </blockquote>

          </div>
        )}

        {/* Custom Content */}

        {children}

      </div>

    </motion.article>
  );
};

export default GlowCard;