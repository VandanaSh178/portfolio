import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Electronics and Communication Engineering",
    institution: "National Institute of Technology, Manipur",
    duration: "2023 – 2027",
    cgpa: "8.45/10",
    rank: "Top 5",
    status: "Final Year",

    coursework: [
      "Computer Architecture",
      "Digital Electronics",
      "Digital Communication",
      "Control Systems",
    ],

    technicalFoundations: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],

    activities: [
      "Ranked among the top 5 students in the department.",
      "Active participation in competitive programming and hackathons.",
      "Hands-on experience in backend development, full-stack applications, and AI-powered systems.",
    ],
  },
];

const Education = () => {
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
    hidden: { opacity: 0, y: 30 },

    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Academic Background
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Education
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
            My academic journey and technical foundation in
            engineering and computer science.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Education Cards */}
        <motion.div
          className="max-w-5xl mx-auto space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {educationData.map((edu) => (
            <motion.div
              key={edu.institution}
              variants={itemVariants}
              className="bg-gray-800/50 rounded-2xl p-6 md:p-10 border border-gray-700 hover:border-blue-500/50 transition-colors duration-300"
            >

              {/* Institution Details */}
              <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-blue-400">
                    {edu.institution}
                  </h3>

                  <p className="text-xl font-semibold text-white mt-3">
                    {edu.degree}
                  </p>

                  <p className="text-gray-300 mt-1">
                    {edu.branch}
                  </p>
                </div>

                <div className="md:text-right">
                  <span className="inline-block px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-semibold">
                    {edu.status}
                  </span>

                  <p className="text-gray-400 mt-3">
                    {edu.duration}
                  </p>
                </div>
              </div>

              {/* Academic Statistics */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="bg-black/20 border border-gray-700 rounded-xl p-6 text-center"
                >
                  <p className="text-3xl md:text-4xl font-bold text-blue-400">
                    {edu.cgpa}
                  </p>

                  <p className="text-gray-400 text-sm mt-2">
                    Cumulative GPA
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="bg-black/20 border border-gray-700 rounded-xl p-6 text-center"
                >
                  <p className="text-3xl md:text-4xl font-bold text-blue-400">
                    {edu.rank}
                  </p>

                  <p className="text-gray-400 text-sm mt-2">
                    Department Rank
                  </p>
                </motion.div>
              </div>

              {/* Relevant Coursework */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-white mb-4">
                  Relevant Coursework
                </h4>

                <div className="flex flex-wrap gap-3">
                  {edu.coursework.map((course) => (
                    <motion.span
                      key={course}
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Computer Science Fundamentals */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-white mb-4">
                  Computer Science Fundamentals
                </h4>

                <div className="flex flex-wrap gap-3">
                  {edu.technicalFoundations.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Academic Highlights */}
              <div>
                <h4 className="text-xl font-semibold text-white mb-4">
                  Academic Highlights
                </h4>

                <ul className="space-y-3">
                  {edu.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <span className="text-blue-400 mt-1">
                        ✦
                      </span>

                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Education;