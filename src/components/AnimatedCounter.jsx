import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { skillStats } from "../constants/index.jsx";

gsap.registerPlugin(ScrollTrigger);

// Extract numeric values, prefixes, suffixes and decimal precision
const parseCounterValue = (value) => {
  const text = String(value);

  const match = text.match(
    /^(.*?)(\d+(?:\.\d+)?)(.*)$/
  );

  if (!match) return null;

  const [, prefix, number, suffix] = match;

  return {
    value: Number(number),
    prefix,
    suffix,
    decimals: number.includes(".")
      ? number.split(".")[1].length
      : 0,
  };
};

const AnimatedCounter = () => {
  const counterRef = useRef(null);

  // ====================================================
  // COUNTER ANIMATION
  // ====================================================

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const elements = gsap.utils.toArray(
            ".counter-number",
            counterRef.current
          );

          elements.forEach((element, index) => {
            const item = skillStats[index];

            if (!item) return;

            const parsed = parseCounterValue(item.value);

            if (!parsed) return;

            const {
              value,
              prefix,
              suffix,
              decimals,
            } = parsed;

            const counter = { value: 0 };

            const formatValue = (number) =>
              `${prefix}${number.toFixed(decimals)}${suffix}`;

            element.textContent = formatValue(0);

            gsap.to(counter, {
              value,
              duration: 2,
              ease: "power2.out",

              scrollTrigger: {
                trigger: counterRef.current,
                start: "top 85%",
                once: true,
              },

              onUpdate: () => {
                element.textContent = formatValue(
                  counter.value
                );
              },

              onComplete: () => {
                element.textContent = String(item.value);
              },
            });

            // Restore final value when animations are removed
          });

          return () => {
            elements.forEach((element, index) => {
              if (skillStats[index]) {
                element.textContent = String(
                  skillStats[index].value
                );
              }
            });
          };
        }
      );

      return () => mm.revert();
    },
    { scope: counterRef }
  );

  if (!skillStats.length) return null;

  return (
    <section
      id="counter"
      ref={counterRef}
      className="relative w-full py-12 md:py-20"
      aria-label="Career and academic highlights"
    >
      {/* Decorative Background */}

      <div
        className="absolute top-0 right-0 w-64 h-64
                   rounded-full bg-blue-500/5
                   blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}

        <div className="text-center mb-10">

          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Progress in Numbers
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            Key Highlights
          </h2>

          <p className="text-sm md:text-base text-gray-400 mt-3">
            Academic excellence, problem-solving skills,
            and continuous technical growth.
          </p>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />

        </div>

        {/* Counter Grid */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {skillStats.map((item) => (
            <article
              key={item.label}
              className="group relative overflow-hidden
                         bg-gray-800/40 border border-gray-700
                         rounded-2xl p-5 md:p-8
                         flex flex-col items-center justify-center
                         text-center
                         hover:border-blue-500/50
                         hover:shadow-lg hover:shadow-blue-500/5
                         transition-all duration-300"
            >

              {/* Decorative Glow */}

              <div
                className="absolute -top-12 -right-12
                           w-32 h-32 rounded-full
                           bg-blue-500/5
                           group-hover:bg-blue-500/10
                           transition-colors duration-300
                           pointer-events-none"
                aria-hidden="true"
              />

              {/* Animated Number */}

              <div
                className="counter-number relative
                           text-3xl md:text-4xl xl:text-5xl
                           font-bold text-blue-400
                           tabular-nums mb-3"
                aria-hidden="true"
              >
                {item.value}
              </div>

              {/* Accessible Final Value */}

              <span className="sr-only">
                {item.value}
              </span>

              {/* Counter Label */}

              <h3 className="relative text-xs md:text-base font-medium text-gray-300">
                {item.label}
              </h3>

              {/* Optional Description */}

              {item.description && (
                <p className="relative text-xs text-gray-500 mt-2">
                  {item.description}
                </p>
              )}

              {/* Bottom Accent */}

              <div
                className="w-8 h-1 rounded-full bg-blue-500
                           mt-5 group-hover:w-16
                           transition-all duration-300"
                aria-hidden="true"
              />

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default AnimatedCounter;