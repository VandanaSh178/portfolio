import { lazy, Suspense } from "react";

// Essential components
import Navbar from "./components/NavBar";
import Hero from "./sections/Hero";
import Footer from "./sections/Footer";


// Lazy-loaded sections
const About = lazy(() => import("./sections/About"));
const Education = lazy(() => import("./sections/Education"));
const Skills = lazy(() => import("./sections/Skills"));
const Projects = lazy(() => import("./sections/Projects"));
const ShowcaseSection = lazy(() => import("./sections/ShowcaseSection"));
const Experience = lazy(() => import("./sections/Experience"));
const CodingProfiles = lazy(() => import("./sections/CodingProfiles"));
const Certificates = lazy(() => import("./sections/Certificates"));
const Achievements = lazy(() => import("./sections/Achievements"));
const LogoShowcase = lazy(() => import("./sections/LogoShowcase"));
const FeatureCards = lazy(() => import("./sections/FeatureCards"));
const Contact = lazy(() => import("./sections/Contact"));

// Loading fallback
const SectionLoader = () => (
  <div
    className="w-full min-h-40 flex items-center justify-center"
    role="status"
    aria-label="Loading section"
  >
    <div className="w-8 h-8 border-2 border-gray-700 border-t-blue-500 rounded-full animate-spin motion-reduce:animate-none" />
    <span className="sr-only">Loading...</span>
  </div>
);

// Reusable section wrapper
const LazySection = ({ children }) => (
  <Suspense fallback={<SectionLoader />}>
    {children}
  </Suspense>
);

const App = () => {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      <main id="main-content">

        {/* First Impression */}
        <Hero />

        {/* Professional Introduction */}
        <LazySection>
          <About />
        </LazySection>

        {/* Flagship Projects */}
        <LazySection>
          <ShowcaseSection />
        </LazySection>

        {/* Technical Expertise */}
        <LazySection>
          <Skills />
        </LazySection>

        {/* Development Toolkit */}
        <LazySection>
          <LogoShowcase />
        </LazySection>

        {/* Complete Project Portfolio */}
        <LazySection>
          <Projects />
        </LazySection>

        {/* Professional Experience */}
        <LazySection>
          <Experience />
        </LazySection>

        {/* Competitive Programming */}
        <LazySection>
          <CodingProfiles />
        </LazySection>

        {/* Academic Background */}
        <LazySection>
          <Education />
        </LazySection>

        <LazySection>
          <Achievements />
        </LazySection>

        {/* Certifications */}
        <LazySection>
          <Certificates />
        </LazySection>

        {/* Professional Strengths */}
        <LazySection>
          <FeatureCards />
        </LazySection>

        {/* Contact Form */}
        <LazySection>
          <Contact />
        </LazySection>

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default App;