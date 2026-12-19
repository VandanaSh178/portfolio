import { logoIconsList } from "../constants";

const LogoIcon = ({ icon, duplicate = false }) => {
  return (
    <div
      className="flex-none flex-center marquee-item group"
      aria-hidden={duplicate ? true : undefined}
    >
      <div className="flex flex-col items-center justify-center gap-3">

        {/* Technology Logo */}
        <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-2xl bg-gray-800/50 border border-gray-700 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all duration-300">

          <img
            src={icon.imgPath}
            alt={duplicate ? "" : icon.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-12 h-12 md:w-14 md:h-14 object-contain group-hover:scale-110 transition-transform duration-300"
          />

        </div>

        {/* Technology Name */}
        <span className="text-xs md:text-sm font-medium text-gray-400 group-hover:text-blue-400 transition-colors duration-300">
          {icon.name}
        </span>

      </div>
    </div>
  );
};

const LogoShowcase = () => {
  if (!logoIconsList.length) return null;

  return (
    <section
      id="technologies"
      className="relative w-full py-16 md:py-20 overflow-hidden"
    >

      {/* Section Heading */}
      <div className="text-center px-6 mb-10">

        <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
          My Development Toolkit
        </span>

        <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
          Technologies I Work With
        </h2>

        <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
          Leveraging modern programming languages, frameworks,
          databases, and development tools to build reliable
          and intelligent software solutions.
        </p>

        <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />

      </div>

      {/* Technology Marquee */}
      <div className="relative overflow-hidden">

        {/* Gradient Edges */}
        <div className="gradient-edge pointer-events-none" />
        <div className="gradient-edge pointer-events-none" />

        <div className="marquee h-44 md:h-52">

          <div className="marquee-box md:gap-12 gap-6 hover:[animation-play-state:paused] motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:flex-wrap">

            {/* Original Logos */}
            {logoIconsList.map((icon, index) => (
              <LogoIcon
                key={`original-${icon.name}-${index}`}
                icon={icon}
              />
            ))}

            {/* Duplicate Logos for Seamless Scrolling */}
            {logoIconsList.map((icon, index) => (
              <div
                key={`duplicate-${icon.name}-${index}`}
                className="flex-none motion-reduce:hidden"
              >
                <LogoIcon
                  icon={icon}
                  duplicate
                />
              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default LogoShowcase;