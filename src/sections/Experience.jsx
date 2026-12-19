import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";

import { expCards } from "../constants/index.jsx";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);

  const singleExperience = expCards.length === 1;

  // ====================================================
  // SCROLL ANIMATIONS
  // ====================================================

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const heading = sectionRef.current.querySelector(
            ".experience-heading"
          );

          gsap.from(heading, {
            opacity: 0,
            y: 25,
            duration: 0.7,
            ease: "power2.out",

            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              once: true,
            },
          });

          const cards = gsap.utils.toArray(
            ".timeline-card",
            sectionRef.current
          );

          cards.forEach((card) => {
            gsap.from(card, {
              y: 35,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",

              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                once: true,
              },
            });
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full py-20 md:py-24"
    >
      {/* Decorative Background */}

      <div
        className="absolute top-20 right-0 w-72 h-72
                   rounded-full bg-blue-500/5
                   blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}

        <div className="experience-heading text-center mb-12 md:mb-16">

          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Professional Development
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Experience & Contributions
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            My technical journey through open-source development,
            collaborative projects, and practical software
            engineering experiences.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />

        </div>

        {/* Experience Timeline */}

        <div
          className={`relative mx-auto flex flex-col gap-10 ${
            singleExperience ? "max-w-4xl" : "max-w-6xl"
          }`}
        >

          {/* Vertical Timeline */}

          {expCards.length > 1 && (
            <div
              className="absolute left-3 md:left-1/2
                         md:-translate-x-1/2 top-0 bottom-0
                         w-0.5 bg-gradient-to-b
                         from-blue-500 via-gray-700 to-transparent"
              aria-hidden="true"
            />
          )}

          {expCards.map((card, index) => (
            <article
              key={`${card.company}-${card.title}`}
              className={`timeline-card relative flex w-full ${
                singleExperience
                  ? "justify-center"
                  : index % 2 === 0
                  ? "md:justify-end"
                  : "md:justify-start"
              }`}
            >

              {/* Timeline Dot */}

              {!singleExperience && (
                <div
                  className="absolute left-3 md:left-1/2
                             -translate-x-1/2 top-10
                             w-5 h-5 bg-blue-500 rounded-full
                             border-4 border-gray-900 z-10
                             shadow-lg shadow-blue-500/30"
                  aria-hidden="true"
                />
              )}

              {/* Experience Card */}

              <div
                className={`group relative overflow-hidden
                            bg-gray-800/40 border border-gray-700
                            rounded-3xl p-6 md:p-8
                            hover:border-blue-500/50
                            hover:shadow-lg hover:shadow-blue-500/5
                            transition-all duration-300 ${
                              singleExperience
                                ? "w-full"
                                : "ml-10 md:ml-0 flex-1 md:flex-none md:w-[calc(50%-2rem)]"
                            }`}
              >

                {/* Decorative Glow */}

                <div
                  className="absolute -top-20 -right-20
                             w-56 h-56 rounded-full
                             bg-blue-500/5 blur-3xl
                             pointer-events-none"
                  aria-hidden="true"
                />

                {/* Organization Header */}

                <div className="relative flex flex-col sm:flex-row items-start gap-5 mb-6">

                  {/* Organization Logo */}

                  <div
                    className="w-16 h-16 md:w-20 md:h-20
                               shrink-0 rounded-2xl
                               bg-white p-3
                               flex items-center justify-center"
                  >
                    {card.logoPath ? (
                      <img
                        src={card.logoPath}
                        alt={`${card.company} logo`}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <FaBriefcase
                        size={28}
                        className="text-blue-600"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Role and Organization */}

                  <div className="flex-1 min-w-0">

                    <div className="flex flex-wrap items-center gap-3 mb-3">

                      {card.status && (
                        <span
                          className="inline-flex items-center gap-2
                                     px-3 py-1.5 rounded-full
                                     bg-blue-500/10
                                     border border-blue-500/20
                                     text-blue-300 text-xs font-medium"
                        >
                          <span
                            className="w-2 h-2 rounded-full bg-blue-400"
                            aria-hidden="true"
                          />

                          {card.status}
                        </span>
                      )}

                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                      {card.title}
                    </h3>

                    <p className="text-lg font-semibold text-blue-400 mt-2">
                      {card.company}
                    </p>

                    {/* Date and Location */}

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-400 mt-4">

                      {card.date && (
                        <span className="flex items-center gap-2">
                          <FaCalendarAlt
                            className="text-blue-400"
                            aria-hidden="true"
                          />

                          {card.date}
                        </span>
                      )}

                      {card.location && (
                        <span className="flex items-center gap-2">
                          <FaMapMarkerAlt
                            className="text-blue-400"
                            aria-hidden="true"
                          />

                          {card.location}
                        </span>
                      )}

                    </div>

                  </div>
                </div>

                {/* Description */}

                {card.description && (
                  <p className="relative text-sm md:text-base text-gray-300 leading-relaxed mb-6">
                    {card.description}
                  </p>
                )}

                {/* Key Contributions */}

                {!!card.responsibilities?.length && (
                  <div className="relative border-t border-gray-700 pt-6 mb-6">

                    <h4 className="flex items-center gap-3 text-lg font-semibold text-white mb-5">
                      <FaBriefcase
                        className="text-blue-400"
                        aria-hidden="true"
                      />

                      Key Contributions
                    </h4>

                    <ul className="space-y-4">

                      {card.responsibilities.map((item, i) => (
                        <li
                          key={`${item}-${i}`}
                          className="flex items-start gap-3"
                        >
                          <FaCheckCircle
                            className="text-blue-400 shrink-0 mt-1"
                            aria-hidden="true"
                          />

                          <span className="text-sm md:text-base text-gray-300 leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}

                    </ul>

                  </div>
                )}

                {/* Technologies and Skills */}

                {!!card.techStack?.length && (
                  <div className="relative border-t border-gray-700 pt-6">

                    <h4 className="flex items-center gap-3 text-lg font-semibold text-white mb-5">
                      <FaCode
                        className="text-blue-400"
                        aria-hidden="true"
                      />

                      Technologies & Skills
                    </h4>

                    <div className="flex flex-wrap gap-2.5">

                      {card.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3.5 py-2 rounded-lg
                                     bg-blue-500/10
                                     border border-blue-500/20
                                     text-blue-300 text-xs
                                     md:text-sm font-medium
                                     hover:border-blue-500/50
                                     transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                  </div>
                )}

                {/* Optional Experience Link */}

                {card.link && (
                  <div className="relative mt-6">

                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2
                                 text-sm font-medium text-blue-400
                                 hover:text-blue-300 transition-colors"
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

                <div
                  className="w-12 h-1 bg-blue-500 rounded-full
                             mt-8 group-hover:w-24
                             transition-all duration-300"
                  aria-hidden="true"
                />

              </div>

            </article>
          ))}

          {/* Empty State */}

          {expCards.length === 0 && (
            <div
              className="text-center p-10 rounded-2xl
                         border border-gray-700 bg-gray-800/40"
            >
              <FaBriefcase
                size={36}
                className="text-blue-400 mx-auto mb-5"
                aria-hidden="true"
              />

              <h3 className="text-xl font-semibold text-white">
                Building My Professional Journey
              </h3>

              <p className="text-gray-400 mt-3">
                New experiences and contributions will be added soon.
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

export default Experience;