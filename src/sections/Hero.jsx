import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Button from "../components/Button";
import { words } from "../constants/index.jsx";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  const heroRef = useRef(null);
  const wordWrapperRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Animate hero content
          gsap.fromTo(
            ".hero-animate",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              stagger: 0.15,
              duration: 0.9,
              ease: "power3.out",
            }
          );

          // Animate 3D model container
          gsap.fromTo(
            ".hero-model",
            {
              opacity: 0,
              scale: 0.95,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: "power2.out",
            }
          );

          // Responsive word slider
          const wrapper = wordWrapperRef.current;

          if (!wrapper || words.length <= 1) return;

          const wordSlider = gsap.timeline({
            repeat: -1,
            defaults: {
              ease: "power2.inOut",
              duration: 0.7,
            },
          });

          words.forEach((_, index) => {
            if (index > 0) {
              wordSlider.to(wrapper, {
                yPercent: -(index * 100) / words.length,
                delay: 1.5,
              });
            }
          });

          // Return to first word
          wordSlider.to(wrapper, {
            yPercent: 0,
            delay: 1.5,
          });
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-screen overflow-hidden"
    >

      {/* Decorative Background */}
      <div
        className="absolute top-20 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="absolute bottom-10 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Layout */}
      <div className="relative flex flex-col lg:flex-row items-center w-full min-h-screen pt-28 lg:pt-20">

        {/* LEFT COLUMN: Hero Content */}
        <header className="w-full lg:w-1/2 flex flex-col justify-center items-start px-6 md:px-12 lg:px-16 xl:px-20">

          <div className="flex flex-col gap-6 w-full">

            {/* Availability Badge */}
            <div className="hero-animate">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30">

                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />

                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>

                <span className="text-green-400 text-xs md:text-sm font-medium">
                  Open to Software Engineering Opportunities
                </span>

              </div>
            </div>

            {/* Introduction */}
            <div className="hero-animate">
              <p className="text-blue-400 font-semibold text-lg md:text-xl tracking-wide">
                Hi, I'm Vandana Sharma
              </p>
            </div>

            {/* Main Heading */}
            <div className="hero-text">

              <h1 className="text-4xl sm:text-5xl xl:text-7xl font-bold leading-tight text-white">

                <span className="hero-animate block">
                  Building
                </span>

                {/* Animated Words */}
                <span className="hero-animate block text-blue-400 h-[3.5rem] sm:h-[4.5rem] xl:h-[5.5rem] overflow-hidden">

                  <span
                    ref={wordWrapperRef}
                    className="flex flex-col"
                  >
                    {words.map((word, index) => (
                      <span
                        key={`${word.text}-${index}`}
                        className="flex shrink-0 items-center h-[3.5rem] sm:h-[4.5rem] xl:h-[5.5rem]"
                      >
                        {word.text}
                      </span>
                    ))}
                  </span>

                </span>

                <span className="hero-animate block">
                  Into Impactful
                </span>

                <span className="hero-animate block">
                  Solutions.
                </span>

              </h1>

            </div>

            {/* Professional Roles */}
            <div className="hero-animate flex flex-wrap gap-2">
              {[
                "Software Developer",
                "Backend Development",
                "AI & RAG",
              ].map((role) => (
                <span
                  key={role}
                  className="px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs md:text-sm"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Professional Summary */}
            <p className="hero-animate text-gray-300 text-base md:text-lg max-w-xl leading-relaxed">
              Final-year engineering student at NIT Manipur,
              passionate about building scalable backend systems,
              full-stack applications, and intelligent AI-powered
              solutions. Strong foundation in Java, Python,
              Data Structures, and Computer Science fundamentals.
            </p>

            {/* Quick Statistics */}
            <div className="hero-animate grid grid-cols-3 gap-3 max-w-lg py-4">

              <div className="border-l-2 border-blue-500 pl-3">
                <p className="text-xl md:text-3xl font-bold text-white">
                  8.45
                </p>

                <p className="text-xs md:text-sm text-gray-400 mt-1">
                  CGPA
                </p>
              </div>

              <div className="border-l-2 border-blue-500 pl-3">
                <p className="text-xl md:text-3xl font-bold text-white">
                  900+
                </p>

                <p className="text-xs md:text-sm text-gray-400 mt-1">
                  DSA Problems
                </p>
              </div>

              <div className="border-l-2 border-blue-500 pl-3">
                <p className="text-xl md:text-3xl font-bold text-white">
                  1590
                </p>

                <p className="text-xs md:text-sm text-gray-400 mt-1">
                  Peak LC Rating
                </p>
              </div>

            </div>

            {/* Call-to-Action Buttons */}
            <div className="hero-animate flex flex-wrap items-center gap-4 mt-2">

              <Button
                text="EXPLORE MY WORK"
                className="md:w-64 md:h-16 w-56 h-14"
                id="counter"
              />

              <a
                href="https://drive.google.com/file/d/1GsRNy4-aUbVsWhMICzNle7Vkffob9ZV-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg border border-blue-500/50 text-blue-400 font-semibold text-sm hover:bg-blue-500 hover:text-white transition-colors duration-300"
              >
                View Resume

                <span aria-hidden="true">↗</span>
              </a>

            </div>

          </div>
        </header>

        {/* RIGHT COLUMN: 3D Model */}
        <figure className="hero-model relative w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-[calc(100vh-5rem)] mt-8 lg:mt-0">

          <HeroExperience />

        </figure>

      </div>
    </section>
  );
};

export default Hero;