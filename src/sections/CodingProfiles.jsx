import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import ProfileCard from "../components/ProfileCard";
import {
  codingProfiles,
  skillStats,
} from "../constants/index.jsx";

// ======================================================
// CODEFORCES API
// ======================================================

const fetchCodeforces = async (handle, signal) => {
  const encodedHandle = encodeURIComponent(handle);

  const baseURL = "https://codeforces.com/api";

  const [infoRes, subRes] = await Promise.all([
    fetch(
      `${baseURL}/user.info?handles=${encodedHandle}`,
      { signal }
    ),

    fetch(
      `${baseURL}/user.status?handle=${encodedHandle}`,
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
    subData.status !== "OK" ||
    !infoData.result?.length ||
    !Array.isArray(subData.result)
  ) {
    throw new Error("Invalid Codeforces API response");
  }

  const user = infoData.result[0];

  // Count unique accepted problems
  const solvedProblems = new Set();

  subData.result.forEach((submission) => {
    if (
      submission.verdict !== "OK" ||
      !submission.problem
    ) {
      return;
    }

    const problem = submission.problem;

    const problemId = `${
      problem.contestId ??
      problem.problemsetName ??
      problem.name
    }-${problem.index}`;

    solvedProblems.add(problemId);
  });

  const rank = user.rank
    ? user.rank
        .split(" ")
        .map(
          (word) =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ")
    : "Unrated";

  return {
    "Problems Solved": solvedProblems.size,
    Rating: user.rating ?? "Unrated",
    "Peak Rating": user.maxRating ?? "Unrated",
    Rank: rank,
  };
};

// ======================================================
// CODING PROFILES COMPONENT
// ======================================================

const CodingProfiles = () => {
  const reduceMotion = useReducedMotion();

  const [profilesData, setProfilesData] = useState(() =>
    codingProfiles.map((profile) => ({
      ...profile,

      stats: profile.stats || {},

      isLive: false,

      isLoading: profile.name === "Codeforces",
    }))
  );

  const totalProblems =
    skillStats.find(
      (stat) => stat.label === "DSA Problems Solved"
    )?.value || "900+";

  // ====================================================
  // FETCH LIVE STATISTICS
  // ====================================================

  useEffect(() => {
    const controller = new AbortController();

    const codeforcesProfile = codingProfiles.find(
      (profile) => profile.name === "Codeforces"
    );

    if (!codeforcesProfile) {
      return () => controller.abort();
    }

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    const updateCodeforces = async () => {
      try {
        const stats = await fetchCodeforces(
          codeforcesProfile.username,
          controller.signal
        );

        if (controller.signal.aborted) return;

        setProfilesData((previousProfiles) =>
          previousProfiles.map((profile) =>
            profile.name === "Codeforces"
              ? {
                  ...profile,
                  stats: {
                    ...profile.stats,
                    ...stats,
                  },
                  isLive: true,
                  isLoading: false,
                }
              : profile
          )
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          console.warn(
            "Using recorded Codeforces statistics:",
            error.message
          );
        }
      } finally {
        clearTimeout(timeout);

        if (!cancelled) {
          setProfilesData((previousProfiles) =>
            previousProfiles.map((profile) =>
              profile.name === "Codeforces"
                ? {
                    ...profile,
                    isLoading: false,
                  }
                : profile
            )
          );
        }
      }
    };

    let cancelled = false;

    updateCodeforces();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  // ====================================================
  // ANIMATION VARIANTS
  // ====================================================

  const containerVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.5,
      },
    },
  };

  return (
    <section
      id="profiles"
      className="relative w-full py-20 md:py-24"
    >
      {/* Decorative Background */}

      <div
        className="absolute top-20 right-0 w-72 h-72
                   rounded-full bg-blue-500/5
                   blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}

        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Competitive Programming
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Coding Profiles
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            Explore my competitive programming journey,
            algorithmic problem-solving skills, and progress
            across multiple coding platforms.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Overall Achievement */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative overflow-hidden max-w-3xl mx-auto
                     mb-12 p-8 md:p-10 rounded-2xl
                     bg-gradient-to-br from-blue-500/10
                     to-gray-900/40
                     border border-blue-500/25 text-center"
        >
          <div
            className="absolute -top-16 -right-16 w-48 h-48
                       rounded-full bg-blue-500/10
                       blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <h3 className="relative text-5xl md:text-6xl font-bold text-blue-400">
            {totalProblems}
          </h3>

          <p className="relative text-lg md:text-xl font-semibold text-gray-200 mt-3">
            DSA Problems Solved Across Platforms
          </p>

          <p className="relative text-sm md:text-base text-gray-400 mt-3">
            Building strong foundations in algorithms,
            data structures, and computational thinking.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {[
              "Data Structures",
              "Algorithms",
              "Problem Solving",
              "Competitive Programming",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full
                           text-xs text-blue-300
                           bg-blue-500/10
                           border border-blue-500/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Coding Profiles Grid */}

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2
                     xl:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {profilesData.map((profile) => (
            <motion.div
              key={`${profile.name}-${profile.username}`}
              variants={itemVariants}
              className="flex flex-col h-full"
            >
              <div className="flex-1">
                <ProfileCard profile={profile} />
              </div>

              {/* Statistics Source */}

              <div
                className="flex justify-center items-center gap-2 mt-4"
                role="status"
              >
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    profile.isLoading
                      ? "bg-yellow-400 motion-safe:animate-pulse"
                      : profile.isLive
                      ? "bg-green-400"
                      : "bg-gray-500"
                  }`}
                />

                <span className="text-xs text-gray-400">
                  {profile.isLoading
                    ? "Updating Statistics..."
                    : profile.isLive
                    ? "Live Statistics"
                    : "Last Recorded Statistics"}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics Disclaimer */}

        <p className="text-center text-xs md:text-sm text-gray-500 mt-10">
          Codeforces statistics are fetched automatically when
          available. Other platform statistics reflect the
          last recorded values.
        </p>

      </div>
    </section>
  );
};

export default CodingProfiles;