import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import axios from "axios";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
};

export function Contact() {
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors: any = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";

    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Invalid phone number";

    if (!formData.message.trim())
      newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      await axios.post(
        "https://ghrbackenddata.onrender.com/api/contact",
        {
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        }
      );

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

    } catch (error: any) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">

      {/* HERO */}
     <section className="relative py-28 bg-gradient-to-r from-primary via-secondary to-primary text-white overflow-hidden">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
         className="max-w-7xl mt-10 mx-auto px-6"
        >
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl font-semibold mb-6"
          >
            Contact Our Team
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl text-white/90 max-w-2xl"
          >
            Reach out to our recruitment specialists for partnerships,
            hiring support, or career guidance.
          </motion.p>
        </motion.div>
      </section>

      {/* CONTENT */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT */}
          <motion.div initial="hidden" whileInView="visible" variants={stagger}>
            <motion.h2
              variants={fadeUp}
              className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4"
            >
              Get In Touch
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-gray-600 mb-8 text-sm sm:text-base"
            >
              Have questions or need assistance? Our team is ready to help you.
            </motion.p>

            <div className="space-y-4 sm:space-y-6">
              {[
                {
                  icon: MapPin,
                  title: "Office Address",
                  text: "Kukatpally, Hyderabad"
                },
                {
                  icon: Phone,
                  title: "Phone",
                  text: "+91 7989869915"
                },
                {
                  icon: Mail,
                  title: "Email",
                  text: "Ghrittechnologies@gmail.com"
                }
              ].map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-white shadow-sm border"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-gray-500 text-sm whitespace-pre-line">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border"
          >
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">
              Send Message
            </h2>

            {submitted ? (
              <div className="text-center py-8">
                <Send className="mx-auto mb-3 text-green-600" size={32} />
                <p className="text-green-700 font-medium">
                  Message Sent Successfully
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* INPUTS */}
                {["name", "email", "phone"].map((field) => (
                  <div key={field}>
                    <input
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      placeholder={field.toUpperCase()}
                      value={(formData as any)[field]}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 border rounded-lg text-sm sm:text-base"
                    />
                    {errors[field] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[field]}
                      </p>
                    )}
                  </div>
                ))}

                <div>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border rounded-lg text-sm sm:text-base"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 sm:py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Send size={16} />
                  {loading ? "Sending..." : "Send Message"}
                </button>

              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl overflow-hidden shadow border h-[250px] sm:h-[350px] md:h-[420px]">
            <iframe
              title="map"
              width="100%"
              height="100%"
              loading="lazy"
              src="https://maps.google.com/maps?q=Kukatpally%20Hyderabad&output=embed"
            />
          </div>
        </div>
      </section>

    </div>
  );
}