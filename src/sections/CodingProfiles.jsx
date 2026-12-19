import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProfileCard from "../components/ProfileCard";

const platforms = [
  {
    name: "Codeforces",
    username: "vandana_sharma",
    logo: "/images/codeforces-Logo-Vector.svg-.png",
    link: "https://codeforces.com/profile/vandana_sharma",
  },
  {
    name: "LeetCode",
    username: "vandana17sh",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    link: "https://leetcode.com/u/vandana17sh/",
  },
  {
    name: "CodeChef",
    username: "gaze_grace_42",
    logo: "/images/codechef-logo-startuptalky.jpg",
    link: "https://www.codechef.com/users/gaze_grace_42",
  },
  {
    name: "GeeksforGeeks",
    username: "striver__178",
    logo: "/images/gfg_logo.png",
    link: "https://www.geeksforgeeks.org/profile/striver__178",
  },
];

// Last recorded platform statistics
const fallbackStats = {
  Codeforces: {
    "Contests Participated": "5+",
    Status: "Active",
  },

  LeetCode: {
    "Problems Solved": "518+",
    Rating: 1543,
    "Peak Rating": 1590,
  },

  CodeChef: {
    Rating: 1405,
    Star: "2 ⭐",
  },

  GeeksforGeeks: {
    "Problems Solved": "311+",
    "Coding Score": "1068+",
    "Institute Rank": 21,
  },
};

// Fetch live Codeforces statistics
const fetchCodeforces = async (handle, signal) => {
  const encodedHandle = encodeURIComponent(handle);

  const [infoRes, subRes] = await Promise.all([
    fetch(
      `https://codeforces.com/api/user.info?handles=${encodedHandle}`,
      { signal }
    ),
    fetch(
      `https://codeforces.com/api/user.status?handle=${encodedHandle}`,
      { signal }
    ),
  ]);

  if (!infoRes.ok || !subRes.ok) {
    throw new Error("Unable to fetch Codeforces statistics");
  }

  const [infoData, subData] = await Promise.all([
    infoRes.json(),
    subRes.json(),
  ]);

  if (
    infoData.status !== "OK" ||
    subData.status !== "OK"
  ) {
    throw new Error("Invalid Codeforces API response");
  }

  const user = infoData.result[0];

  // Count unique accepted problems
  const solvedProblems = new Set();

  subData.result.forEach((submission) => {
    if (submission.verdict === "OK") {
      const problem = submission.problem;

      const problemId =
        `${problem.contestId ?? problem.problemsetName ?? "unknown"}-${problem.index}`;

      solvedProblems.add(problemId);
    }
  });

  return {
    Rating: user.rating ?? "Unrated",
    "Peak Rating": user.maxRating ?? "Unrated",
    "Problems Solved": solvedProblems.size,
    Rank: user.rank
      ? user.rank.charAt(0).toUpperCase() + user.rank.slice(1)
      : "Unrated",
  };
};

const CodingProfiles = () => {
  // Render cards immediately using available statistics
  const [profilesData, setProfilesData] = useState(
    () =>
      platforms.map((platform) => ({
        ...platform,
        stats: fallbackStats[platform.name] || {},
        isLive: false,
      }))
  );

  useEffect(() => {
    const controller = new AbortController();

    const updateCodeforces = async () => {
      try {
        const stats = await fetchCodeforces(
          "vandana_sharma",
          controller.signal
        );

        setProfilesData((previousProfiles) =>
          previousProfiles.map((profile) =>
            profile.name === "Codeforces"
              ? {
                  ...profile,
                  stats,
                  isLive: true,
                }
              : profile
          )
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Codeforces API error:", error);
        }
      }
    };

    updateCodeforces();

    return () => controller.abort();
  }, []);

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
    hidden: {
      opacity: 0,
      y: 30,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="profiles" className="py-24">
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
            Competitive Programming
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Coding Profiles
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            Explore my competitive programming journey,
            problem-solving achievements, and coding profiles
            across leading platforms.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Overall Achievement */}
        <motion.div
          className="max-w-3xl mx-auto mb-12 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-4xl font-bold text-blue-400">
            900+
          </h3>

          <p className="text-lg text-gray-300 mt-2">
            DSA Problems Solved Across Platforms
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Consistently strengthening algorithmic thinking
            and problem-solving skills.
          </p>
        </motion.div>

        {/* Profiles Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {profilesData.map((profile) => (
            <motion.div
              key={`${profile.name}-${profile.username}`}
              variants={itemVariants}
              className="h-full"
            >
              <ProfileCard profile={profile} />

              {/* Statistics Source */}
              <div className="flex justify-center items-center gap-2 mt-3">
                <span
                  className={`w-2 h-2 rounded-full ${
                    profile.isLive
                      ? "bg-green-400 animate-pulse"
                      : "bg-gray-500"
                  }`}
                />

                <span className="text-xs text-gray-400">
                  {profile.isLive
                    ? "Live Statistics"
                    : "Last Recorded Statistics"}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default CodingProfiles;