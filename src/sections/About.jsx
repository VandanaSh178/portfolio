import { motion } from "framer-motion";

const stats = [
  { value: "8.45", label: "CGPA / 10" },
  { value: "900+", label: "DSA Problems Solved" },
  { value: "1590", label: "Peak LeetCode Rating" },
  { value: "1405", label: "CodeChef Rating" },
];

const achievements = [
  "Secured 2nd position in the Ten Days of Code (Java) competition at NIT Durgapur.",

  "Selected for AlgoUniversity Graph Camp, demonstrating strong algorithmic problem-solving skills.",

  "Finalist at the Regen Hackathon, showcasing innovation and collaborative problem-solving.",

  "Solved 900+ DSA problems across competitive programming platforms.",

  "Contributed to open-source development through GirlScript Summer of Code (GSSoC'25).",
];

const skills = [
  "Java",
  "Python",
  "JavaScript",
  "SQL",
  "React.js",
  "Node.js",
  "Express.js",
  "FastAPI",
  "MongoDB",
  "MySQL",
  "Qdrant",
  "RAG",
  "LLM Integration",
  "REST APIs",
  "Git",
];

const StatCard = ({ value, label }) => (
  <motion.div
    className="bg-gray-800/50 p-6 rounded-xl text-center border border-gray-700 transition-colors duration-300"
    whileHover={{
      scale: 1.05,
      backgroundColor: "#1e3a8a",
    }}
    variants={{
      hidden: { opacity: 0, y: 50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
      },
    }}
  >
    <p className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
      {value}
    </p>

    <p className="text-sm text-gray-300">{label}</p>
  </motion.div>
);

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">

        {/* Main Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4 text-center text-white"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>

        {/* Professional Summary */}
        <motion.p
          className="text-lg text-center max-w-4xl mx-auto text-gray-300 leading-relaxed mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Final-year engineering student and aspiring Software Developer
          with a strong foundation in Data Structures, Algorithms,
          Object-Oriented Programming, and core Computer Science
          fundamentals. Passionate about building scalable backend
          systems, full-stack applications, and intelligent AI-powered
          solutions.
        </motion.p>

        {/* Statistics Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </motion.div>

        {/* My Journey and Education */}
        <motion.div
          className="flex flex-col lg:flex-row gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {/* My Journey */}
          <motion.div
            className="lg:w-1/2"
            variants={itemVariants}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              My Journey
            </h3>

            <div className="space-y-5 text-gray-300 leading-relaxed">
              <p>
                I'm Vandana Sharma, a final-year B.Tech student in
                Electronics and Communication Engineering at the
                National Institute of Technology, Manipur, with a
                CGPA of 8.45/10.
              </p>

              <p>
                My interest in software engineering has driven me to
                develop strong problem-solving skills and explore
                backend development, database internals, distributed
                system fundamentals, and artificial intelligence.
                Java is my strongest programming language, alongside
                experience with Python, JavaScript, and SQL.
              </p>

              <p>
                I've built projects such as{" "}
                <span className="text-blue-400 font-semibold">
                  DocuMind AI
                </span>
                , an intelligent document assistant powered by
                Retrieval-Augmented Generation (RAG);{" "}
                <span className="text-blue-400 font-semibold">
                  AeroDB-Core
                </span>
                , a Java-based database storage engine; and{" "}
                <span className="text-blue-400 font-semibold">
                  ShelfSync
                </span>
                , a full-stack library management platform.
              </p>

              <p>
                I enjoy understanding how systems work internally,
                solving challenging engineering problems, and
                transforming ideas into reliable software solutions.
                I'm actively seeking opportunities in Software
                Engineering, Backend Development, and AI Engineering.
              </p>
            </div>

            {/* Technical Skills */}
            <h3 className="text-2xl font-bold text-white mt-10 mb-5">
              Technical Skills
            </h3>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.08 }}
                  className="px-4 py-2 text-sm rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Education and Achievements */}
          <div className="lg:w-1/2 flex flex-col gap-8">

            {/* Education */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-white mb-4">
                Education
              </h3>

              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                <p className="font-semibold text-xl text-blue-400">
                  National Institute of Technology, Manipur
                </p>

                <p className="text-gray-300 mt-2">
                  Bachelor of Technology
                </p>

                <p className="text-gray-400">
                  Electronics and Communication Engineering
                </p>

                <div className="flex flex-wrap justify-between gap-2 mt-4">
                  <span className="text-gray-400">
                    2023 – 2027
                  </span>

                  <span className="text-blue-400 font-semibold">
                    CGPA: 8.45/10
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Key Achievements */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-white mb-4">
                Key Achievements
              </h3>

              <ul className="list-none space-y-3">
                {achievements.map((achievement) => (
                  <motion.li
                    key={achievement}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-3 bg-gray-800/50 p-4 rounded-lg border border-gray-700 text-gray-300"
                  >
                    <span className="text-blue-400 mt-1">
                      ✦
                    </span>

                    <span>{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Resume Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <a
            href="https://drive.google.com/file/d/1kr-UEkCs7CYatYP5noe2XSp1tkIFu0Jo/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:bg-blue-400 hover:text-white"
          >
            View My Resume ↗
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default About;