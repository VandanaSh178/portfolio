import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import {
  FaBars,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

import { navLinks } from "../constants/index.jsx";

const NavBar = () =>  {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  const reduceMotion = useReducedMotion();

  // Avoid displaying Contact twice in desktop navigation
  const desktopLinks = navLinks.filter(
    (item) => item.link !== "#contact"
  );

  // ================================================
  // SCROLL AND ACTIVE SECTION TRACKING
  // ================================================

  useEffect(() => {
    let frameId = null;

    const updateScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 150;

      let currentSection = "#hero";
      let closestPosition = -Infinity;

      navLinks.forEach(({ link }) => {
        const section = document.getElementById(
          link.replace(/^#/, "")
        );

        if (!section) return;

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (
          sectionTop <= scrollPosition &&
          sectionTop > closestPosition
        ) {
          currentSection = link;
          closestPosition = sectionTop;
        }
      });

      // Highlight Contact when reaching the page bottom
      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

      if (
        reachedBottom &&
        document.getElementById("contact")
      ) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);

      frameId = null;
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(
          updateScroll
        );
      }
    };

    updateScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // ================================================
  // MOBILE MENU CONTROLS
  // ================================================

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  // ================================================
  // NAVIGATION HANDLER
  // ================================================

  const handleNavigation = (e, link) => {
    setMenuOpen(false);

    const target = document.getElementById(
      link.replace(/^#/, "")
    );

    // Preserve native anchor behavior if target is missing
    if (!target) return;

    e.preventDefault();

    setActiveSection(link);

    target.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", link);
  };

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled || menuOpen
            ? "bg-gray-950/95 backdrop-blur-xl border-b border-gray-800 py-3 shadow-lg"
            : "bg-gray-950/30 backdrop-blur-sm py-5"
        }
      `}
    >

      {/* Main Navigation Container */}

      <div
        className="max-w-[1600px] mx-auto
                   flex items-center justify-between
                   gap-5 px-5 md:px-8 xl:px-10"
      >

        {/* Logo and Personal Branding */}

        <a
          href="#hero"
          onClick={(e) => handleNavigation(e, "#hero")}
          aria-label="Vandana Sharma — Home"
          className="flex items-center gap-3 shrink-0 group"
        >

          <div
            className="w-10 h-10 rounded-xl
                       bg-blue-600/15
                       border border-blue-500/30
                       flex items-center justify-center
                       text-blue-400 font-bold text-sm
                       group-hover:bg-blue-600
                       group-hover:text-white
                       transition-colors duration-300"
          >
            VS
          </div>

          <div>

            <p
              className="text-white font-bold
                         text-base md:text-lg
                         whitespace-nowrap"
            >
              Vandana Sharma
            </p>

            <p className="hidden sm:block text-xs text-gray-400">
              Software Developer
            </p>

          </div>

        </a>

        {/* Desktop Navigation */}

        <nav
          className="hidden xl:flex"
          aria-label="Main navigation"
        >

          <ul className="flex items-center gap-4 2xl:gap-6">

            {desktopLinks.map(({ link, name }) => {

              const isActive = activeSection === link;

              return (
                <li key={link}>

                  <a
                    href={link}
                    onClick={(e) =>
                      handleNavigation(e, link)
                    }
                    aria-current={
                      isActive ? "location" : undefined
                    }
                    className={`
                      group relative block py-2
                      text-sm font-medium whitespace-nowrap
                      transition-colors duration-300
                      ${
                        isActive
                          ? "text-blue-400"
                          : "text-gray-300 hover:text-blue-400"
                      }
                    `}
                  >

                    {name}

                    {/* Active Link Underline */}

                    <span
                      aria-hidden="true"
                      className={`
                        absolute bottom-0 left-0
                        h-0.5 w-full rounded-full
                        bg-blue-500 origin-left
                        transition-transform duration-300
                        ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }
                      `}
                    />

                  </a>

                </li>
              );
            })}

          </ul>

        </nav>

        {/* Desktop Contact Button */}

        <a
          href="#contact"
          onClick={(e) =>
            handleNavigation(e, "#contact")
          }
          aria-current={
            activeSection === "#contact"
              ? "location"
              : undefined
          }
          className="hidden xl:inline-flex
                     items-center justify-center
                     gap-2 shrink-0
                     px-5 py-3 rounded-xl
                     bg-blue-600 text-white
                     text-sm font-semibold
                     hover:bg-blue-500
                     hover:shadow-lg
                     hover:shadow-blue-500/20
                     transition-all duration-300"
        >

          Contact Me

          <FaArrowRight
            size={12}
            aria-hidden="true"
          />

        </a>

        {/* Mobile Menu Toggle */}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="xl:hidden w-11 h-11
                     flex items-center justify-center
                     rounded-xl bg-gray-800/60
                     border border-gray-700
                     text-gray-200 hover:text-blue-400
                     hover:border-blue-500/50
                     transition-colors duration-300"
        >

          {menuOpen ? (
            <FaTimes size={21} aria-hidden="true" />
          ) : (
            <FaBars size={21} aria-hidden="true" />
          )}

        </button>

      </div>

      {/* Mobile Navigation Menu */}

      <AnimatePresence>

        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : -15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : -15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
            }}
            className="xl:hidden absolute top-full
                       left-0 w-full
                       bg-gray-950/95 backdrop-blur-xl
                       border-b border-gray-800
                       shadow-2xl
                       max-h-[calc(100dvh-100px)]
                       overflow-y-auto"
          >

            <div className="max-w-3xl mx-auto px-5 md:px-8 py-6">

              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
                Navigation
              </p>

              <ul className="space-y-2">

                {navLinks.map(({ link, name }) => {

                  const isActive =
                    activeSection === link;

                  return (
                    <li key={link}>

                      <a
                        href={link}
                        onClick={(e) =>
                          handleNavigation(e, link)
                        }
                        aria-current={
                          isActive
                            ? "location"
                            : undefined
                        }
                        className={`
                          flex items-center
                          justify-between
                          px-4 py-3 rounded-xl
                          text-sm font-medium
                          border transition-colors
                          duration-300
                          ${
                            isActive
                              ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                              : "border-transparent text-gray-300 hover:bg-gray-800/60 hover:text-white"
                          }
                        `}
                      >

                        {name}

                        <FaArrowRight
                          size={12}
                          className={
                            isActive
                              ? "text-blue-400"
                              : "text-gray-600"
                          }
                          aria-hidden="true"
                        />

                      </a>

                    </li>
                  );
                })}

              </ul>

              {/* Mobile Menu Footer */}

              <div className="mt-6 pt-5 border-t border-gray-800">

                <div className="flex items-center gap-2">

                  <span
                    className="w-2 h-2 rounded-full
                               bg-green-500
                               motion-safe:animate-pulse"
                    aria-hidden="true"
                  />

                  <p className="text-xs text-gray-400">
                    Open to Software Engineering Opportunities
                  </p>

                </div>

              </div>

            </div>

          </motion.nav>
        )}

      </AnimatePresence>

    </header>
  );
};

export default NavBar;