import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link } from "react-router";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

export function ProjectsHub() {
  return (
    <div className="relative min-h-screen bg-[#f8fafc] overflow-hidden">

      {/* PREMIUM BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100"></div>

      {/* soft glowing orbs */}
      <div className="absolute -top-40 -left-32 w-[400px] h-[400px] bg-[#1E5F85]/20 blur-[140px] rounded-full"></div>
      <div className="absolute -bottom-40 -right-32 w-[400px] h-[400px] bg-[#1E5F85]/20 blur-[140px] rounded-full"></div>

      {/* GRID PATTERN */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle,black_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >

          {/* BADGE */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium text-[#1E5F85] bg-[#1E5F85]/10 rounded-full"
          >
            <Sparkles size={16} />
            Career Opportunities
          </motion.div>

          {/* HEADING */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-6xl font-semibold leading-tight text-gray-900 tracking-tight"
          >
            We Provide{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#1E5F85] to-[#1E5F85] bg-clip-text text-transparent">
                Internships
              </span>
              <span className="absolute left-0 bottom-0 w-full h-[6px] bg-[#1E5F85]/30 rounded-full blur-sm opacity-60"></span>
            </span>{" "}
            &{" "}
            <span className="bg-gradient-to-r from-[#1E5F85] to-[#1E5F85] bg-clip-text text-transparent">
              Final Year Projects
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Helping students build real-world experience with industry-ready
            projects and internship opportunities across multiple domains.
          </motion.p>

          {/* CTA SECTION */}
          <motion.div variants={fadeUp} className="mt-16">

            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Start Your Career Journey 🚀
            </h2>

            {/* BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow: "0px 25px 60px rgba(30,95,133,0.35)"
              }}
              whileTap={{ scale: 0.96 }}
              className="
                relative mt-10 px-12 py-4
                text-white font-semibold text-lg
                rounded-2xl
                bg-[#1E5F85]
                shadow-xl
                overflow-hidden
                group
              "
            >
              {/* shimmer effect */}
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></span>
<Link to="/contact">
              <span className="relative z-10">Apply Now</span>
              </Link>
            </motion.button>

          </motion.div>
        </motion.div>

      </section>
    </div>
  );
}