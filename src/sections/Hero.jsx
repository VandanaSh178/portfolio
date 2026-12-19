import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

import Button from "../components/Button";

import {
  words,
  skillStats,
} from "../constants/index.jsx";

import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  const heroRef = useRef(null);
  const wordWrapperRef = useRef(null);

  const heroStats = [
    {
      value:
        skillStats.find(
          (stat) => stat.label === "Academic CGPA"
        )?.value ?? "8.45",
      label: "CGPA",
    },
    {
      value:
        skillStats.find(
          (stat) => stat.label === "DSA Problems Solved"
        )?.value ?? "900+",
      label: "DSA Problems",
    },
    {
      value:
        skillStats.find(
          (stat) => stat.label === "Peak LeetCode Rating"
        )?.value ?? "1590",
      label: "Peak LC Rating",
    },
  ];

  const displayWords = words.length
    ? words
    : [{ text: "Ideas" }];

  const sliderWords = [
    ...displayWords,
    displayWords[0],
  ];

  // ====================================================
  // HERO ANIMATIONS
  // ====================================================

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Hero content entrance

          gsap.fromTo(
            ".hero-animate",
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              stagger: 0.1,
              duration: 0.8,
              ease: "power3.out",
            }
          );

          // 3D model entrance

          gsap.fromTo(
            ".hero-model",
            {
              opacity: 0,
              scale: 0.96,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: "power2.out",
            }
          );

          // Animated word slider

          const wrapper = wordWrapperRef.current;

          if (!wrapper || displayWords.length <= 1) {
            return;
          }

          const wordSlider = gsap.timeline({
            repeat: -1,
            defaults: {
              ease: "power2.inOut",
              duration: 0.65,
            },
          });

          for (
            let index = 1;
            index < sliderWords.length;
            index++
          ) {
            wordSlider.to(wrapper, {
              yPercent:
                -(index * 100) / sliderWords.length,

              delay: 1.8,
            });
          }

          // Seamless reset to the original first word

          wordSlider.set(wrapper, {
            yPercent: 0,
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
        className="absolute top-20 left-0
                   w-72 h-72 md:w-96 md:h-96
                   bg-blue-600/10 rounded-full
                   blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="absolute bottom-10 right-0
                   w-72 h-72 md:w-96 md:h-96
                   bg-blue-500/10 rounded-full
                   blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Layout */}

      <div
        className="relative flex flex-col lg:flex-row
                   items-center w-full min-h-screen
                   pt-28 lg:pt-24 pb-10 lg:pb-0"
      >

        {/* LEFT COLUMN: Hero Content */}

        <header
          className="w-full lg:w-1/2
                     flex flex-col justify-center
                     items-start px-6 md:px-12
                     lg:px-16 xl:px-20"
        >

          <div className="flex flex-col gap-5 md:gap-6 w-full">

            {/* Availability Badge */}

            <div className="hero-animate">

              <div
                className="inline-flex items-center gap-3
                           px-4 py-2 rounded-full
                           bg-green-500/10
                           border border-green-500/30"
              >

                <span
                  className="relative flex h-2.5 w-2.5 shrink-0"
                  aria-hidden="true"
                >
                  <span
                    className="absolute inline-flex h-full w-full
                               rounded-full bg-green-400 opacity-75
                               motion-safe:animate-ping"
                  />

                  <span
                    className="relative inline-flex
                               rounded-full h-2.5 w-2.5
                               bg-green-500"
                  />
                </span>

                <span className="text-green-400 text-xs md:text-sm font-medium">
                  Open to Software Engineering Opportunities
                </span>

              </div>

            </div>

            {/* Introduction */}

            <div className="hero-animate">

              <p className="text-gray-400 text-base md:text-lg">
                Hello, I'm
              </p>

              <p
                className="text-blue-400 font-bold
                           text-2xl md:text-3xl mt-1"
              >
                Vandana Sharma
              </p>

            </div>

            {/* Main Heading */}

            <div>

              <h1
                className="text-4xl sm:text-5xl
                           xl:text-6xl 2xl:text-7xl
                           font-bold leading-tight text-white"
              >

                {/* Accessible Heading */}

                <span className="sr-only">
                  Building scalable software and intelligent solutions.
                </span>

                {/* Visual Animated Heading */}

                <span aria-hidden="true">

                  <span className="hero-animate block">
                    Turning
                  </span>

                  {/* Animated Words */}

                  <span
                    className="hero-animate block text-blue-400
                               h-[3.5rem] sm:h-[4.5rem]
                               xl:h-[5rem] 2xl:h-[5.5rem]
                               overflow-hidden"
                  >

                    <span
                      ref={wordWrapperRef}
                      className="flex flex-col"
                    >

                      {sliderWords.map((word, index) => (
                        <span
                          key={`${word.text}-${index}`}
                          className="flex shrink-0 items-center
                                     h-[3.5rem] sm:h-[4.5rem]
                                     xl:h-[5rem] 2xl:h-[5.5rem]"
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
                    Software.
                  </span>

                </span>

              </h1>

            </div>

            {/* Professional Roles */}

            <div className="hero-animate flex flex-wrap gap-2">

              {[
                "Software Engineering",
                "Backend Development",
                "AI & RAG",
                "Full-Stack Development",
              ].map((role) => (
                <span
                  key={role}
                  className="px-3 py-2 rounded-lg
                             bg-blue-500/10
                             border border-blue-500/20
                             text-blue-300 text-xs md:text-sm"
                >
                  {role}
                </span>
              ))}

            </div>

            {/* Professional Summary */}

            <p
              className="hero-animate text-gray-300
                         text-base md:text-lg max-w-xl
                         leading-relaxed"
            >
              Final-year B.Tech student at{" "}
              <span className="text-white font-semibold">
                NIT Manipur
              </span>{" "}
              with a strong foundation in Java, Python,
              data structures, and computer science.

              Passionate about building reliable backend systems,
              full-stack applications, and intelligent AI-powered
              solutions.
            </p>

            {/* Quick Statistics */}

            <div
              className="hero-animate grid grid-cols-3
                         gap-3 md:gap-5 max-w-lg py-3"
            >

              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-blue-500 pl-3"
                >

                  <p className="text-xl md:text-3xl font-bold text-white">
                    {stat.value}
                  </p>

                  <p className="text-xs md:text-sm text-gray-400 mt-1">
                    {stat.label}
                  </p>

                </div>
              ))}

            </div>

            {/* Call-to-Action Buttons */}

            <div className="hero-animate flex flex-wrap items-center gap-4 mt-2">

              <Button
                text="EXPLORE MY WORK"
                className="md:w-64 md:h-16 w-56 h-14"
                id="work"
              />

              <a
                href="https://drive.google.com/file/d/1GsRNy4-aUbVsWhMICzNle7Vkffob9ZV-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center
                           gap-3 px-6 py-4 rounded-xl
                           border border-blue-500/50
                           text-blue-400 font-semibold text-sm
                           hover:bg-blue-500 hover:text-white
                           transition-colors duration-300"
              >
                View Resume

                <FaArrowUpRightFromSquare
                  size={12}
                  aria-hidden="true"
                />

              </a>

            </div>

            {/* Social Profiles */}

            <div className="hero-animate flex items-center gap-4 mt-2">

              <span className="text-sm text-gray-500">
                Connect with me
              </span>

              <div className="w-8 h-px bg-gray-700" />

              <a
                href="https://github.com/VandanaSh178"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="w-11 h-11 flex items-center
                           justify-center rounded-xl
                           bg-gray-800/50 border border-gray-700
                           text-gray-300 hover:text-blue-400
                           hover:border-blue-500/50
                           transition-colors duration-300"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/vandana-sharma-2baba6205/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                className="w-11 h-11 flex items-center
                           justify-center rounded-xl
                           bg-gray-800/50 border border-gray-700
                           text-gray-300 hover:text-blue-400
                           hover:border-blue-500/50
                           transition-colors duration-300"
              >
                <FaLinkedin size={21} />
              </a>

            </div>

          </div>

        </header>

        {/* RIGHT COLUMN: 3D Model */}

        <figure
          className="hero-model relative w-full lg:w-1/2
                     h-[350px] sm:h-[450px]
                     lg:h-[calc(100vh-6rem)]
                     lg:min-h-[550px]
                     mt-8 lg:mt-0"
          aria-label="Interactive 3D developer workspace"
        >

          <HeroExperience />

        </figure>

      </div>

    </section>
  );
};

export default Hero;