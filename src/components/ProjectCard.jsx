import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaCode,
  FaLayerGroup,
  FaStar,
  FaLaptopCode,
  FaArrowRight,
} from "react-icons/fa";

const ProjectCard = ({ project }) => {
  const reduceMotion = useReducedMotion();
  const [failedImage, setFailedImage] = useState(null);

  if (!project) return null;

  const {
    title,
    description,
    category,
    featured,
    image,
    keyFeatures = [],
    technologies = [],
    liveDemoLink,
    sourceCodeLink,
  } = project;

  const hasImage = Boolean(image && failedImage !== image);

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 30,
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
      viewport={{ once: true, amount: 0.1 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group relative overflow-hidden
                 bg-gray-800/40 border border-gray-700
                 rounded-2xl h-full flex flex-col
                 hover:border-blue-500/50
                 hover:shadow-xl hover:shadow-blue-500/5
                 transition-colors duration-300"
    >

      {/* Project Image */}

      <div
        className="relative aspect-video overflow-hidden
                   bg-gradient-to-br from-gray-900
                   via-gray-800 to-blue-950
                   border-b border-gray-700"
      >

        {hasImage ? (
          <img
            src={image}
            alt={`${title} project preview`}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImage(image)}
            className="w-full h-full object-cover
                       motion-safe:group-hover:scale-105
                       motion-safe:transition-transform
                       duration-500"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col
                       items-center justify-center gap-4"
          >

            <div
              className="w-20 h-20 rounded-2xl
                         bg-blue-500/10
                         border border-blue-500/20
                         flex items-center justify-center"
            >
              <FaLaptopCode
                size={38}
                className="text-blue-400"
                aria-hidden="true"
              />
            </div>

            <span className="text-gray-400 text-sm font-medium">
              {category || "Software Engineering Project"}
            </span>

          </div>
        )}

        {/* Image Overlay */}

        <div
          className="absolute inset-0
                     bg-gradient-to-t
                     from-gray-950/70
                     via-transparent to-transparent
                     pointer-events-none"
          aria-hidden="true"
        />

        {/* Featured Badge */}

        {featured && (
          <span
            className="absolute top-4 right-4
                       inline-flex items-center gap-2
                       px-3 py-1.5 rounded-full
                       bg-yellow-500/15 backdrop-blur-md
                       border border-yellow-500/30
                       text-yellow-300 text-xs font-semibold"
          >

            <FaStar size={11} aria-hidden="true" />

            Featured

          </span>
        )}

      </div>

      {/* Project Content */}

      <div className="relative flex flex-col flex-1 p-6 md:p-7">

        {/* Category */}

        {category && (
          <div className="mb-4">

            <span
              className="inline-flex items-center gap-2
                         px-3 py-1.5 rounded-full
                         bg-blue-500/10
                         border border-blue-500/20
                         text-blue-300 text-xs font-medium"
            >

              <FaLayerGroup
                size={11}
                aria-hidden="true"
              />

              {category}

            </span>

          </div>
        )}

        {/* Project Title */}

        <h3
          className="text-xl md:text-2xl font-bold
                     text-white leading-snug mb-4
                     group-hover:text-blue-300
                     transition-colors duration-300"
        >
          {title}
        </h3>

        {/* Description */}

        {description && (
          <p
            className="text-sm md:text-base
                       text-gray-300 leading-relaxed mb-6"
          >
            {description}
          </p>
        )}

        {/* Key Features */}

        {keyFeatures?.length > 0 && (
          <div className="border-t border-gray-700 pt-5 mb-6">

            <h4
              className="flex items-center gap-2
                         text-sm font-semibold
                         text-white mb-4"
            >

              <FaCheckCircle
                className="text-blue-400"
                aria-hidden="true"
              />

              Key Features

            </h4>

            <ul className="space-y-3">

              {keyFeatures.map((feature, index) => (
                <li
                  key={`${feature}-${index}`}
                  className="flex items-start gap-3"
                >

                  <FaCheckCircle
                    size={13}
                    className="text-blue-400
                               shrink-0 mt-1"
                    aria-hidden="true"
                  />

                  <span
                    className="text-sm text-gray-400
                               leading-relaxed"
                  >
                    {feature}
                  </span>

                </li>
              ))}

            </ul>

          </div>
        )}

        {/* Technologies */}

        {technologies?.length > 0 && (
          <div className="border-t border-gray-700 pt-5 mb-6">

            <h4
              className="flex items-center gap-2
                         text-sm font-semibold
                         text-white mb-4"
            >

              <FaCode
                className="text-blue-400"
                aria-hidden="true"
              />

              Technology Stack

            </h4>

            <div className="flex flex-wrap gap-2">

              {technologies.map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="px-3 py-1.5 rounded-lg
                             bg-blue-500/10
                             border border-blue-500/20
                             text-blue-300 text-xs
                             font-medium
                             hover:bg-blue-500/20
                             transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}

            </div>

          </div>
        )}

        {/* Project Action Buttons */}

        <div className="mt-auto pt-5 border-t border-gray-700">

          <div
            className={`grid gap-3 ${
              liveDemoLink && sourceCodeLink
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1"
            }`}
          >

            {/* Live Demo */}

            {liveDemoLink && (
              <a
                href={liveDemoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} live demo (opens in a new tab)`}
                className="inline-flex items-center
                           justify-center gap-2
                           px-4 py-3 rounded-xl
                           bg-blue-600 text-white
                           text-sm font-semibold
                           hover:bg-blue-500
                           hover:shadow-lg
                           hover:shadow-blue-500/20
                           focus-visible:outline-2
                           focus-visible:outline-blue-400
                           focus-visible:outline-offset-4
                           transition-colors duration-300"
              >

                <FaExternalLinkAlt
                  size={13}
                  aria-hidden="true"
                />

                Live Demo

              </a>
            )}

            {/* Source Code */}

            {sourceCodeLink && (
              <a
                href={sourceCodeLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} source code (opens in a new tab)`}
                className="inline-flex items-center
                           justify-center gap-2
                           px-4 py-3 rounded-xl
                           bg-gray-900/60
                           border border-gray-600
                           text-gray-200 text-sm font-semibold
                           hover:bg-gray-700
                           hover:border-blue-500/50
                           hover:text-white
                           focus-visible:outline-2
                           focus-visible:outline-blue-400
                           focus-visible:outline-offset-4
                           transition-colors duration-300"
              >

                <FaGithub
                  size={17}
                  aria-hidden="true"
                />

                Source Code

              </a>
            )}

          </div>

          {/* Missing Links Fallback */}

          {!liveDemoLink && !sourceCodeLink && (
            <div
              className="flex items-center justify-center
                         gap-2 px-4 py-3 rounded-xl
                         bg-gray-900/40
                         border border-gray-700
                         text-gray-400 text-sm"
            >

              <FaCode aria-hidden="true" />

              Project details listed above

            </div>
          )}

          {/* Project Availability */}

          {(liveDemoLink || sourceCodeLink) && (
            <div
              className="flex items-center justify-between
                         gap-2 mt-4 text-xs text-gray-500"
            >

              <span className="flex items-center gap-2">

                <span
                  className={`w-2 h-2 rounded-full ${
                    liveDemoLink
                      ? "bg-green-500"
                      : "bg-blue-400"
                  }`}
                  aria-hidden="true"
                />

                {liveDemoLink
                  ? "Demo Available"
                  : "Source Code Available"}

              </span>

              <FaArrowRight
                size={11}
                className="text-gray-500"
                aria-hidden="true"
              />

            </div>
          )}

        </div>

        {/* Bottom Accent */}

        <div
          className="w-10 h-1 rounded-full
                     bg-blue-500 mt-5
                     group-hover:w-20
                     motion-safe:transition-all
                     duration-300"
          aria-hidden="true"
        />

      </div>

    </motion.article>
  );
};

export default ProjectCard;