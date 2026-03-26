import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { JobCard } from "../components/JobCard";

export function FindJobs() {
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🚀 Fetch Jobs from API
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://ghrbackenddata.onrender.com/api/jobs");

      setJobs(res.data);
      setFilteredJobs(res.data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // 🔍 Search Filter
  useEffect(() => {
    const filtered = jobs.filter((job) =>
      `${job.title} ${job.company} ${job.skills?.join(" ") || ""}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );

    setFilteredJobs(filtered);
  }, [query, jobs]);

  return (
    <div className="min-h-screen bg-white text-black font-sans">

      {/* HERO */}
      <section className="px-6 pt-28 pb-16 max-w-8xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-semibold">
          Find Your Next Opportunity
        </h2>

        <p className="mt-4 text-gray-500 text-lg">
          Explore jobs across all domains
        </p>

        {/* SEARCH */}
        <div className="mt-10 flex justify-center">
          <div className="flex items-center w-full max-w-6xl border border-gray-300 rounded-full px-5 py-3 focus-within:border-black">
            <Search size={20} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search jobs, skills, companies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="ml-3 w-full outline-none text-sm bg-transparent"
            />
          </div>
        </div>
      </section>

      {/* JOB LIST */}
      <section className="pb-20 max-w-7xl mx-auto px-6">

        {/* STATES */}
        {loading && (
          <p className="text-center text-gray-400 py-20">
            Loading jobs...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500 py-20">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <p className="text-sm text-gray-500 mb-6">
              {filteredJobs.length} jobs found
            </p>

            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12"
            >
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))
              ) : (
                <div className="col-span-full text-center text-gray-400 py-20">
                  No jobs found
                </div>
              )}
            </motion.div>
          </>
        )}
      </section>
    </div>
  );
}