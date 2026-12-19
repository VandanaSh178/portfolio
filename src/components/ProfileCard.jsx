import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";

import {
  FaCode,
  FaExternalLinkAlt,
  FaChartLine,
} from "react-icons/fa";

// Platform-specific accent colors
const platformColors = {
  LeetCode: "#FFA116",
  CodeChef: "#A47551",
  GeeksforGeeks: "#2F8D46",
  Codeforces: "#1F8ACB",
  HackerRank: "#00EA64",
};

// Support numeric values and numeric strings with suffixes
const StatValue = ({ value, reduceMotion }) => {
  const text = String(value ?? "—");

  const match = text.match(
    /^(\d+(?:\.\d+)?)(\+|%)?$/
  );

  if (!match || reduceMotion) {
    return <span>{text}</span>;
  }

  const number = Number(match[1]);
  const suffix = match[2] || "";

  const decimals = match[1].includes(".")
    ? match[1].split(".")[1].length
    : 0;

  return (
    <>
      <span aria-hidden="true">
        <CountUp
          start={0}
          end={number}
          duration={1.5}
          decimals={decimals}
          suffix={suffix}
          separator=","
          enableScrollSpy
          scrollSpyOnce
          preserveValue
        />
      </span>

      <span className="sr-only">
        {text}
      </span>
    </>
  );
};

const ProfileCard = ({ profile }) => {
  const reduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  if (!profile) return null;

  const {
    name,
    username,
    logo,
    stats = {},
    link,
  } = profile;

  const accentColor =
    platformColors[name] || "#60a5fa";

  const statEntries = Object.entries(stats || {});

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
        reduceMotion ? undefined : { y: -5 }
      }
      className="group relative overflow-hidden
                 bg-gray-800/40 border border-gray-700
                 rounded-2xl p-6 md:p-7
                 flex flex-col h-full
                 hover:border-blue-500/50
                 hover:shadow-lg hover:shadow-blue-500/5
                 transition-colors duration-300"
    >

      {/* Platform Accent Line */}

      <div
        className="absolute top-0 left-0 w-full h-0.5"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

      {/* Decorative Background */}

      <div
        className="absolute -top-16 -right-16
                   w-40 h-40 rounded-full
                   blur-3xl opacity-5
                   group-hover:opacity-10
                   pointer-events-none
                   transition-opacity duration-300"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

      {/* Card Header */}

      <div className="relative flex items-center gap-4 mb-6">

        {/* Platform Logo */}

        <div
          className="w-16 h-16 rounded-xl
                     bg-white p-3 shrink-0
                     flex items-center justify-center"
        >

          {logo && !imageFailed ? (
            <img
              src={logo}
              alt={`${name} logo`}
              className="w-full h-full object-contain"
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <FaCode
              size={26}
              style={{ color: accentColor }}
              aria-hidden="true"
            />
          )}

        </div>

        {/* Platform Information */}

        <div className="flex-1 min-w-0">

          <h3
            className="text-xl font-bold text-white
                       group-hover:text-blue-300
                       transition-colors duration-300"
          >
            {name}
          </h3>

          {username && (
            <p className="text-sm text-gray-400 mt-1 break-all">
              @{username}
            </p>
          )}

        </div>

      </div>

      {/* Statistics Heading */}

      <div className="flex items-center gap-2 mb-4">

        <FaChartLine
          className="text-blue-400"
          aria-hidden="true"
        />

        <h4
          className="text-xs font-semibold
                     uppercase tracking-wider
                     text-gray-400"
        >
          Coding Statistics
        </h4>

      </div>

      {/* Statistics */}

      <div className="relative flex-grow space-y-3 mb-6">

        {statEntries.length > 0 ? (
          statEntries.map(([key, value]) => (
            <div
              key={key}
              className="flex items-center
                         justify-between gap-4
                         px-4 py-3 rounded-xl
                         bg-gray-900/50
                         border border-gray-700/60"
            >

              <span className="text-sm text-gray-400">
                {key}
              </span>

              <span
                className="text-base md:text-lg
                           font-bold text-white
                           text-right break-words
                           min-w-0 tabular-nums"
              >
                <StatValue
                  value={value}
                  reduceMotion={reduceMotion}
                />
              </span>

            </div>
          ))
        ) : (
          <p
            className="text-sm text-gray-500
                       text-center py-5"
          >
            Statistics currently unavailable.
          </p>
        )}

      </div>

      {/* Profile Button */}

      <div className="relative mt-auto pt-5 border-t border-gray-700">

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${name} profile (opens in a new tab)`}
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

            <FaCode
              size={16}
              aria-hidden="true"
            />

            View Profile

            <FaExternalLinkAlt
              size={12}
              aria-hidden="true"
            />

          </a>
        ) : (
          <div
            className="text-center text-sm text-gray-500
                       bg-gray-900/40 border border-gray-700
                       rounded-xl px-4 py-3"
          >
            Profile link unavailable
          </div>
        )}

      </div>

      {/* Bottom Accent */}

      <div
        className="w-10 h-1 rounded-full mt-5
                   group-hover:w-20
                   motion-safe:transition-all
                   duration-300"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

    </motion.article>
  );
};

export default ProfileCard;