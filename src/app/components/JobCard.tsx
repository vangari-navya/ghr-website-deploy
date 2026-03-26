import { Link } from "react-router";
import { MapPin, Briefcase, Building2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function JobCard({ job }: any) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group"
    >
      <div className="rounded-2xl p-[1px] bg-gradient-to-b from-gray-200 to-gray-100 hover:from-black hover:to-gray-400">

        <div className="bg-white rounded-2xl p-6 shadow-sm group-hover:shadow-lg">

          {/* TITLE */}
          <h3 className="text-lg font-semibold">
            {job.title}
          </h3>

          {/* COMPANY */}
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
            <Building2 size={16} />
            {job.company}
          </div>

          {/* META */}
          <div className="flex gap-2 mt-4 flex-wrap text-xs">
            <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
              <MapPin size={14} /> {job.location}
            </span>

            <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
              <Briefcase size={14} /> {job.experience}
            </span>
          </div>

          {/* TAGS */}
          <div className="flex gap-2 mt-3 flex-wrap text-xs">
            <span className="bg-gray-200 px-3 py-1 rounded-full">
              {job.type}
            </span>

            <span className="border px-3 py-1 rounded-full">
              {job.salary}
            </span>
          </div>

          {/* DESC */}
          <p className="text-sm text-gray-600 mt-3 line-clamp-2">
            {job.description}
          </p>

          {/* BUTTON */}
          <Link
         to={`/jobs/${job._id}`}
  state={{ job }}
            className="mt-4 block text-center border py-2 rounded-xl hover:bg-black hover:text-white"
          >
            View Details →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}