import { motion } from "framer-motion";
import { socialImgs } from "../constants/index.jsx";

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Coding Profiles", href: "#profiles" },
  { name: "Certifications", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

const Footer = () => {
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="relative bg-gray-900/50 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">

          {/* Personal Branding */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Vandana<span className="text-blue-400"> Sharma.</span>
            </h2>

            <p className="text-blue-400 text-sm font-medium mt-3">
              Software Developer | Backend & AI Enthusiast
            </p>

            <p className="text-gray-400 text-sm leading-relaxed mt-4 max-w-sm">
              Passionate about building scalable software,
              reliable backend systems, and intelligent
              AI-powered applications. Always learning,
              building, and solving meaningful problems.
            </p>

            <div className="flex items-center gap-2 mt-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />

                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>

              <span className="text-sm text-green-400">
                Open to opportunities
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>

            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Let's Connect
            </h3>

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Interested in collaborating, discussing technology,
              or exploring new opportunities? Feel free to reach out.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {socialImgs.map((social, index) => (
                <motion.a
                  key={social.name ?? index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${social.name} profile`}
                  title={social.name}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 flex items-center justify-center rounded-xl bg-gray-800/70 border border-gray-700 hover:border-blue-500/50 hover:bg-blue-500/10 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  <img
                    src={social.imgPath}
                    alt=""
                    loading="lazy"
                    className="w-5 h-5 object-contain"
                  />
                </motion.a>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Get in touch
              <span aria-hidden="true">↗</span>
            </a>
          </div>

        </div>

        {/* Footer Divider */}
        <div className="border-t border-gray-800 pt-8">

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-5">

            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Vandana Sharma.
              All rights reserved.
            </p>

            <p className="text-gray-500 text-xs text-center">
              Designed & Developed by{" "}
              <span className="text-blue-400 font-medium">
                Vandana Sharma
              </span>
            </p>

            {/* Back to Top */}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll back to top"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-700 bg-gray-800/50 text-sm text-gray-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors duration-300"
            >
              Back to Top

              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </motion.button>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;