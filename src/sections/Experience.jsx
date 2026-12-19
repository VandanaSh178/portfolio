import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { expCards } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-green-400 shrink-0"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const Experience = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".experience-heading", {
            opacity: 0,
            y: -30,
            duration: 0.8,
            scrollTrigger: {
              trigger: ".experience-heading",
              start: "top 85%",
              once: true,
            },
          });

          gsap.utils.toArray(".timeline-card").forEach((card) => {
            gsap.from(card, {
              y: 40,
              opacity: 0,
              duration: 0.8,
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
      className="py-24"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Title */}
        <div className="experience-heading text-center mb-16">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Professional Development
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Experience & Contributions
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            My technical journey, collaborative experiences,
            open-source contributions, and practical learning
            milestones.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </div>

        {/* Experience Timeline */}
        <div className="relative max-w-6xl mx-auto flex flex-col gap-10">

          {/* Vertical Timeline */}
          {expCards.length > 0 && (
            <div
              className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-gray-700 to-gray-800"
              aria-hidden="true"
            />
          )}

          {expCards.map((card, index) => (
            <div
              key={`${card.company}-${card.title}-${index}`}
              className={`timeline-card relative flex w-full ${
                index % 2 === 0
                  ? "md:justify-end"
                  : "md:justify-start"
              }`}
            >

              {/* Timeline Dot */}
              <div
                className="absolute left-3 md:left-1/2 -translate-x-1/2 top-8 w-5 h-5 bg-blue-500 rounded-full border-4 border-gray-900 z-10 shadow-lg shadow-blue-500/30"
                aria-hidden="true"
              />

              {/* Experience Card */}
              <div
                className="ml-10 md:ml-0 w-[calc(100%-2.5rem)] md:w-[calc(50%-2rem)] bg-gray-800/50 p-6 md:p-8 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
              >

                {/* Card Header */}
                <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {card.title}
                  </h3>

                  {card.status && (
                    <span className="bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
                      {card.status}
                    </span>
                  )}
                </div>

                {/* Organization */}
                <p className="text-lg font-semibold text-blue-400 mb-2">
                  {card.company}
                </p>

                {/* Date and Location */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400 mb-6">
                  {card.date && <span>{card.date}</span>}

                  {card.date && card.location && (
                    <span className="text-blue-400">•</span>
                  )}

                  {card.location && (
                    <span>{card.location}</span>
                  )}
                </div>

                {/* Responsibilities */}
                {card.responsibilities?.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-base font-semibold text-white mb-4">
                      Key Contributions
                    </h4>

                    <ul className="space-y-4 text-gray-300">
                      {card.responsibilities.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3"
                        >
                          <span className="mt-0.5">
                            <CheckIcon />
                          </span>

                          <span className="text-sm md:text-base leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                {card.techStack?.length > 0 && (
                  <div className="pt-5 border-t border-gray-700">
                    <h4 className="text-base font-semibold text-white mb-4">
                      Technologies & Skills
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {card.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-medium px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          ))}

          {/* Empty State */}
          {expCards.length === 0 && (
            <div className="text-center p-10 rounded-xl border border-gray-700 bg-gray-800/50">
              <p className="text-gray-400">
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