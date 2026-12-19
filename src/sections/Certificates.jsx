import { motion } from "framer-motion";
import { certificates } from "../constants/index.jsx";
import CertificateCard from "../components/CertificateCard";

const Certificates = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section id="certificates" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Continuous Learning
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Licenses & Certifications
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            A collection of certifications, technical credentials,
            and learning milestones reflecting my commitment to
            continuous professional development.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Certificates Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {certificates.map((cert, index) => (
            <CertificateCard
              key={cert.id ?? index}
              certificate={cert}
            />
          ))}
        </motion.div>

        {/* Empty State */}
        {certificates.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            New certifications will be added soon.
          </p>
        )}

      </div>
    </section>
  );
};

export default Certificates;