import { Link } from "react-router";
import {
  CheckCircle,
  ProjectorIcon,
} from "lucide-react";
import { JobCard } from "../components/JobCard";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import p1 from "../../assets/p1.png";
import p2 from "../../assets/p2.png";
import p3 from "../../assets/p3.png";
import p4 from "../../assets/p4.png";
import p5 from "../../assets/p5.png";
import p6 from "../../assets/p6.png";
import p11 from "../../assets/p11.png";
import p7 from "../../assets/p7.png";
import p8 from "../../assets/p8.png";
import p9 from "../../assets/p9.png";
import p10 from "../../assets/p10.png";
import img1 from "../../assets/img1.png";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.png";
import { ProjectsHub } from "./ProjectsHub";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};


export function Home() {
    const logos = [p1,p2,p3,p4,p5,p6,p11,p7,p8,p9,p10];
 

  const heroImages = [img1, img2, img3];

  const [currentIndex, setCurrentIndex] = useState(0);

  const [jobs, setJobs] = useState([]);
const featuredJobs = jobs;
  useEffect(() => {
  const fetchJobs = async () => {
    try {
      const res = await fetch("https://ghrbackenddata.onrender.com/api/jobs");
      const data = await res.json();

      console.log("API DATA:", data); // ✅ DEBUG

      // ✅ handle both cases (array or object)
      const jobsArray = Array.isArray(data) ? data : data.jobs;

      // ✅ if no createdAt → just take first 3
      const latestJobs = jobsArray
        ?.slice(0, 3);
        console.log("latestJobs",latestJobs)

      setJobs(latestJobs||[]);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  fetchJobs();
}, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* HERO SECTION */}

      <section className="relative h-screen text-white overflow-hidden">

        {/* Background Images */}
        {heroImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{
              opacity: index === currentIndex ? 1 : 0,
              scale: index === currentIndex ? 1 : 1.1,
            }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-center px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl text-center space-y-6"
          >
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
            >
              Connecting Talent with Opportunity
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-gray-200 font-light"
            >
              We help job seekers build their careers by connecting them with
              the best job opportunities.
            </motion.p>

            <motion.div
  variants={fadeUp}
  className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 pt-4 w-full"
>
  {/* Find Jobs */}
  <motion.div whileHover={{ scale: 1.05 }} className="w-full sm:w-auto">
    <Link
      to="/jobs"
      className="w-full sm:w-auto text-center block px-6 sm:px-8 py-3 bg-primary text-white rounded-lg font-semibold shadow-lg"
    >
      Find Jobs
    </Link>
  </motion.div>

  {/* Learn More */}
  <motion.div whileHover={{ scale: 1.05 }} className="w-full sm:w-auto">
    <Link
      to="/about"
      className="w-full sm:w-auto text-center block px-6 sm:px-8 py-3 border border-white/40 rounded-lg font-medium backdrop-blur-md hover:bg-white/10"
    >
      Learn More
    </Link>
  </motion.div>
</motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED JOBS */}
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={stagger}
  className="relative py-24 bg-gradient-to-b from-background via-muted/20 to-background"
>
  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      variants={fadeUp}
      className="text-center max-w-2xl mx-auto mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
        Featured Jobs
      </h2>

      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
        Discover the latest opportunities in hardware and software IT
        positions from top companies.
      </p>
    </motion.div>
 
    <motion.div
      variants={stagger}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {featuredJobs.length === 0 ? (
  <p className="text-center col-span-3 text-gray-500">
    No jobs available
  </p>
) : (
  featuredJobs.map((job) => (
    <motion.div key={job._id}>
      <JobCard job={job} />
    </motion.div>
  ))
)}
    </motion.div>

  
  

  </div>
</motion.section>


    
{/* SERVICES */}
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={stagger}
  className="py-24 bg-gray-50"
>
  <div className="max-w-7xl mx-auto px-6">

    {/* Section Heading */}
    <motion.div variants={fadeUp} className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
        Our Services
      </h2>

      <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
        We provide professional recruitment and consulting services across
        multiple industries, helping companies find the right talent and
        professionals discover the right career opportunities.
      </p>
    </motion.div>

    {/* Services Grid */}
  <motion.div
  variants={stagger}
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
>
{[
  { title: "IT & Software Recruitment" },
  { title: "Healthcare Recruitment" },
  { title: "Finance & Banking Recruitment" },
  { title: "Engineering & Manufacturing" },
  { title: "Sales & Marketing Hiring" },
  { title: "HR & Administrative Staffing" },
  { title: "Career Guidance" },
  { title: "Recruitment Consulting" },
  { title: "Digital Marketing Recruitment" },
  { title: "Startup & Remote Hiring" },
  { title: "Education & Training Staffing" },
  { title: "Logistics & Supply Chain Recruitment" }
].map((service, index) => (
    <motion.div
      key={index}
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.04 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 text-center"
    >

      {/* Hover gradient */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 to-indigo-500/0 group-hover:from-blue-500/5 group-hover:to-indigo-500/5 transition duration-300"></div>

      <div className="relative flex flex-col items-center gap-4">

        {/* Icon */}
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-blue-100 transition">
          <CheckCircle className="text-blue-600" size={28} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 leading-snug">
          {service.title}
        </h3>

      </div>

    </motion.div>
  ))}
</motion.div>
  </div>
</motion.section>

 <ProjectsHub />

<section className="py-24 bg-white overflow-hidden relative">

      {/* Heading */}
      <motion.div
        initial={{opacity:0,y:40}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.8}}
        viewport={{once:true}}
        className="text-center mb-16"
      >

        <motion.h2
          initial={{opacity:0,scale:0.9}}
          whileInView={{opacity:1,scale:1}}
          transition={{duration:0.6}}
          className="text-4xl md:text-5xl font-bold text-gray-900"
        >
          Our Collabs Company
        </motion.h2>

        <motion.p
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{delay:0.2,duration:0.6}}
          className="text-gray-500 mt-4 text-lg"
        >
          Trusted by companies across multiple industries
        </motion.p>

      </motion.div>


      {/* Gradient fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
      <div className="pointer-events-none absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10"></div>


      {/* Logo Slider */}
      <div className="relative w-full overflow-hidden">

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear"
          }}
          className="flex gap-20 w-max items-center w-[400px] h-[200px]"
        >

          {[...logos, ...logos].map((logo, index) => (
            <motion.img
              key={index}
              src={logo}
              alt="company"
              whileHover={{
                scale:1.15,
                y:-5
              }}
              transition={{type:"spring", stiffness:200}}
              className="h-45 object-contain opacity-70 hover:opacity-100 transition"
            />
          ))}

        </motion.div>

      </div>

    </section>


<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="relative py-28 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-blue-50"
>

  {/* Background Glow Effects */}
  <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-indigo-400 opacity-20 blur-[120px] rounded-full"></div>
  <div className="absolute bottom-[-120px] right-[-80px] w-[300px] h-[300px] bg-blue-400 opacity-20 blur-[120px] rounded-full"></div>

  <div className="relative max-w-5xl mx-auto px-6">

    {/* Glass Card */}
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="
        backdrop-blur-xl bg-white/60
        border border-white/30
        shadow-[0_20px_60px_rgba(0,0,0,0.08)]
        rounded-3xl
        px-10 py-14
        text-center
      "
    >

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900"
      >
        Looking to Hire Top Talent?
      </motion.h2>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
      >
        Whether you're a startup or an enterprise — connect with qualified candidates,
        streamline hiring, and build your team faster with our platform.
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex justify-center"
      >
        <Link to="/contact">
     <motion.button
  whileHover={{
    scale: 1.06,
    boxShadow: "0px 20px 40px rgba(30,95,133,0.4)"
  }}
  whileTap={{ scale: 0.95 }}
  className="
    relative group
    inline-flex items-center gap-3
    px-10 py-4
    rounded-2xl
    text-white
    font-semibold text-lg
    bg-[#1E5F85] hover:bg-[#174e6d]
    overflow-hidden
    transition-all duration-300
  "
>

            {/* Glow Layer */}
            <span className="
              absolute inset-0
              bg-gradient-to-r from-indigo-400 to-blue-400
              opacity-0 group-hover:opacity-30
              blur-xl transition duration-500
            "></span>

            {/* Text */}
            <span className="relative z-10">
              Contact for Hiring
            </span>

            {/* Arrow Animation */}
            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative z-10"
            >
              
            </motion.span>

          </motion.button>
        </Link>
      </motion.div>

    </motion.div>
  </div>
</motion.section>

   
    </div>
  );
}