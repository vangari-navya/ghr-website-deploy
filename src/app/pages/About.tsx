import { motion } from "framer-motion";
import {
 
  
  TrendingUp,
  Search,
  CheckCircle,
} from "lucide-react";
import { Award, Target, Eye, Users, Building2, Globe, Briefcase } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
};

export function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">

      {/* HERO */}
      <section className="relative py-28 bg-gradient-to-r from-primary via-secondary to-primary text-white overflow-hidden">

        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,_white,_transparent_60%)]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-7xl mx-auto mt-10 px-6"
        >
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl font-semibold tracking-tight mb-6"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            About Our Company
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl max-w-2xl text-white/90 leading-relaxed"
          >
            Over four decades of excellence connecting world-class IT professionals
            with innovative companies across the technology industry.
          </motion.p>
        </motion.div>
      </section>

      {/* COMPANY SECTION */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* TEXT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-semibold mb-6 text-gray-900"
              style={{ fontFamily: "Poppins" }}
            >
               Recruitment Expertise
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-lg text-gray-600 leading-relaxed mb-4"
            >
              Since our founding over four decades ago, we have been at the
              forefront of IT recruitment — connecting talented professionals
              with innovative companies worldwide.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-lg text-gray-600 leading-relaxed mb-4"
            >
              Our specialized focus on software, infrastructure, and hardware
              positions allows us to deliver the highest quality candidates.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Through deep industry knowledge and personalized partnerships, we
              help businesses build exceptional teams and professionals advance
              their careers.
            </motion.p>
          </motion.div>

          {/* STATS */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={stagger}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { value: "10+", label: "Years Experience" },
              { value: "500+", label: "Placements" },
              { value: "500+", label: "Partner Companies" },
              { value: "95%", label: "Success Rate" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center"
              >
                <h3 className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

         <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold mb-4">
              Industries We Serve
            </h2>

            <p className="text-lg text-gray-500">
              Our expertise spans across multiple sectors of the IT ecosystem
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {[
              { icon: Building2, title: "Enterprise Software" },
              { icon: Globe, title: "Networking & Infrastructure" },
              { icon: Users, title: "Cybersecurity" },
              { icon: Award, title: "Hardware Engineering" },
              { icon: Briefcase, title: "Cloud Computing" },
              { icon: Target, title: "Data & Analytics" }
            ].map((industry, i) => {
              const Icon = industry.icon;

              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ y: -10 }}
                  className="bg-white p-10 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-6">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {industry.title}
                  </h3>

                  <p className="text-gray-500">
                    Specialized recruitment solutions tailored to this sector.
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

     
       <motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={stagger}
  className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden"
>
  <div className="max-w-[1700px] mx-auto px-8">

   
    <motion.div
      variants={fadeUp}
      className="text-center mb-20 max-w-3xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
        Why Choose Us
      </h2>

      <p className="text-lg text-gray-500 leading-relaxed">
        We've been connecting exceptional talent with outstanding
        opportunities for more than four decades.
      </p>
    </motion.div>


   
    <motion.div
      variants={stagger}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6"
    >
      {[
        {
          icon: Award,
          title: "10+ Years Experience",
          desc: "Decades of expertise in recruitment and talent placement across multiple industries.",
        },
        {
          icon: Users,
          title: "Expert Team",
          desc: "Dedicated recruitment specialists with deep industry knowledge and hiring expertise.",
        },
        {
          icon: Briefcase,
          title: "Top Companies",
          desc: "Strong partnerships with leading companies and organizations across various sectors.",
        },
        {
          icon: TrendingUp,
          title: "Career Growth",
          desc: "Helping professionals discover better opportunities and achieve long-term career success.",
        },
        {
          icon: Search,
          title: "Fast Hiring Process",
          desc: "Efficient recruitment processes that help companies hire the right talent quickly.",
        },
        
      ].map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={index}
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.03 }}
            transition={{ duration: 0.25 }}
            className="group relative px-6 py-6 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
          >

         
            <div className="w-14 h-14 flex items-center justify-center rounded-xl mb-5
            bg-gradient-to-br from-primary/20 to-primary/5
            group-hover:scale-110 transition-transform duration-300">

              <Icon size={26} className="text-primary" />

            </div>

       
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {item.title}
            </h3>

      
            <p className="text-gray-500 leading-relaxed text-sm">
              {item.desc}
            </p>

  
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary rounded-b-2xl
            group-hover:w-full transition-all duration-300"></div>

          </motion.div>
        );
      })}
    </motion.div>

  </div>
</motion.section>

      {/* INDUSTRIES */}
   

      {/* VALUES */}
      <section className="py-24 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-semibold mb-6">
            Our Core Values
          </h2>

          <p className="text-lg text-gray-500 mb-14">
            The principles guiding everything we do
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            {[
  {
    title: "Integrity",
    text: "Honest, transparent, and ethical in every interaction."
  },
  {
    title: "Excellence",
    text: "Delivering exceptional service and talent solutions."
  },
  {
    title: "Partnership",
    text: "Building long-term relationships based on trust."
  },
  {
    title: "Innovation",
    text: "Leveraging modern technology and creative thinking to stay ahead."
  },
  {
    title: "Agility",
    text: "Adapting quickly to changing hiring needs and market trends."
  },

  {
    title: "Commitment",
    text: "Dedicated to achieving the best outcomes for clients and candidates."
  }
].map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-8 shadow-md border border-gray-100"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {value.title}
                </h3>

                <p className="text-gray-500">
                  {value.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}