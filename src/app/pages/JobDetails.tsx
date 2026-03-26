import { useParams, Link, Navigate,useLocation } from "react-router";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Building2,
  DollarSign,
  ArrowLeft
} from "lucide-react";
import { useState,useEffect } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};

export function JobDetails() {
const { id } = useParams();           
  const location = useLocation();          

  const [job, setJob] = useState(location.state?.job || null);


useEffect(() => {
  if (!job) {
    fetch(`https://ghrbackenddata.onrender.com/jobs/${id}`)
      .then(res => res.json())
      .then(data => setJob(data));
  }
}, [id]);

  

  return (
    <div className="relative min-h-screen bg-[#f8fafc] overflow-hidden py-16">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100"></div>
      <div className="absolute -top-40 -left-32 w-[400px] h-[400px] bg-[#1E5F85]/20 blur-[140px] rounded-full"></div>
      <div className="absolute -bottom-40 -right-32 w-[400px] h-[400px] bg-[#1E5F85]/20 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        {/* Back */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-[#1E5F85] hover:opacity-80 mb-10 mt-20 transition"
          >
            <ArrowLeft size={20} />
            Back to Jobs
          </Link>
        </motion.div>

       <motion.div variants={stagger} initial="hidden" animate="visible">
  <motion.div
    variants={fadeUp}
    className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-10"
  >
    {/* Title */}
    <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
      {job.title}
    </h1>

    {/* Meta Info */}
    <div className="flex flex-wrap gap-6 mt-6 text-gray-600">
      <div className="flex items-center gap-2">
        <Building2 size={18} />
        <span>{job.company}</span>
      </div>
      <div className="flex items-center gap-2">
        <MapPin size={18} />
        <span>{job.location}</span>
      </div>
      <div className="flex items-center gap-2">
        <Briefcase size={18} />
        <span>{job.experience}</span>
      </div>
      {job.salary && (
        <div className="flex items-center gap-2">
          <DollarSign size={18} />
          <span>{job.salary}</span>
        </div>
      )}
    </div>

    {/* Job Type */}
    <div className="mt-6">
      <span className="px-4 py-2 text-sm font-medium rounded-full bg-[#1E5F85]/10 text-[#1E5F85]">
        {job.type}
      </span>
    </div>

    {/* Divider */}
    <div className="my-8 h-px bg-gray-200"></div>

    {/* Description */}
    <h2 className="text-xl font-semibold text-gray-900 mb-4">
      Job Description
    </h2>

    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
      {job.fullDescription}
    </p>

    {/* Skills */}
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Skills Required
      </h2>

      <div className="flex flex-wrap gap-3">
        {job.skills.map((skill, index) => (
          <motion.span
            key={index}
            whileHover={{ scale: 1.08 }}
            className="px-4 py-2 text-sm font-medium rounded-xl bg-[#1E5F85]/10 text-[#1E5F85]"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">
          Interested in this position?
        </h3>
        <p className="text-gray-500 mt-1">
          Apply now to start your journey with {job.company}
        </p>
      </div>

      <motion.div
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to="/contact"
          className="px-8 py-4 bg-[#1E5F85] text-white font-semibold rounded-xl shadow-lg"
        >
          Apply Now
        </Link>
      </motion.div>
    </div>
  </motion.div>
</motion.div>
      </div>
    </div>
  );
}