import { motion, useReducedMotion } from "framer-motion";

import {
  FaCertificate,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaFilePdf,
  FaAward,
} from "react-icons/fa";

const CertificateCard = ({ certificate }) => {
  const reduceMotion = useReducedMotion();

  if (!certificate) return null;

  const {
    title,
    issuer,
    date,
    link,
    category,
    featured,
    description,
  } = certificate;

  const isPdf = /\.pdf(?:[?#].*)?$/i.test(link || "");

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
                   transition-colors duration-300
                   pointer-events-none"
        aria-hidden="true"
      />

      {/* Certificate Header */}

      <div className="relative flex items-start justify-between gap-4 mb-6">

        {/* Certificate Icon */}

        <div
          className="w-14 h-14 rounded-xl
                     bg-blue-500/10
                     border border-blue-500/20
                     flex items-center justify-center
                     text-blue-400 shrink-0"
        >
          <FaCertificate
            size={26}
            aria-hidden="true"
          />
        </div>

        {/* Category and Featured Badge */}

        <div className="flex flex-wrap justify-end gap-2">

          {category && (
            <span
              className="px-3 py-1.5 rounded-full
                         bg-blue-500/10
                         border border-blue-500/20
                         text-blue-300 text-xs font-medium"
            >
              {category}
            </span>
          )}

          {featured && (
            <span
              className="inline-flex items-center gap-1.5
                         px-3 py-1.5 rounded-full
                         bg-yellow-500/10
                         border border-yellow-500/20
                         text-yellow-400 text-xs font-medium"
            >
              <FaAward aria-hidden="true" />

              Featured
            </span>
          )}

        </div>

      </div>

      {/* Certificate Details */}

      <div className="relative flex-1">

        {/* Certificate Title */}

        <h3
          className="text-lg md:text-xl font-bold
                     text-white leading-snug mb-3
                     group-hover:text-blue-300
                     transition-colors duration-300"
        >
          {title}
        </h3>

        {/* Issuing Organization */}

        {issuer && (
          <p className="text-sm md:text-base font-semibold text-blue-400 mb-4">
            {issuer}
          </p>
        )}

        {/* Issue Date */}

        {date && (
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">

            <FaCalendarAlt
              className="text-blue-400"
              aria-hidden="true"
            />

            <span>Issued: {date}</span>

          </div>
        )}

        {/* Optional Description */}

        {description && (
          <p className="text-sm text-gray-300 leading-relaxed mb-5">
            {description}
          </p>
        )}

      </div>

      {/* Certificate Footer */}

      <div className="relative mt-auto pt-5 border-t border-gray-700">

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${isPdf ? "View" : "Verify"} certificate: ${title} (opens in a new tab)`}
            className="flex items-center justify-center
                       gap-3 w-full px-4 py-3
                       rounded-xl
                       bg-blue-500/10
                       border border-blue-500/30
                       text-blue-300 text-sm font-semibold
                       hover:bg-blue-600
                       hover:border-blue-600
                       hover:text-white
                       focus-visible:outline-2
                       focus-visible:outline-blue-400
                       focus-visible:outline-offset-4
                       transition-colors duration-300"
          >

            {isPdf ? (
              <FaFilePdf
                size={16}
                aria-hidden="true"
              />
            ) : (
              <FaCertificate
                size={16}
                aria-hidden="true"
              />
            )}

            <span>
              {isPdf
                ? "View Certificate"
                : "Verify Certificate"}
            </span>

            <FaExternalLinkAlt
              size={12}
              aria-hidden="true"
            />

          </a>
        ) : (
          <div
            className="text-center text-sm text-gray-500
                       bg-gray-900/40
                       border border-gray-700
                       rounded-xl px-4 py-3"
          >
            Certificate link unavailable
          </div>
        )}

      </div>

      {/* Bottom Accent */}

      <div
        className="w-10 h-1 rounded-full bg-blue-500
                   mt-5 group-hover:w-20
                   motion-safe:transition-all duration-300"
        aria-hidden="true"
      />

    </motion.article>
  );
};

export default CertificateCard;