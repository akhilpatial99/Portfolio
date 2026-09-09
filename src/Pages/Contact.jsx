import { useState } from "react";
import emailjs from "@emailjs/browser";

import { MdOutlineMailOutline } from "react-icons/md";
import { FaMobileScreen } from "react-icons/fa6";
import { GrLocationPin, GrLinkedin } from "react-icons/gr";
import { FaGithub, FaInstagramSquare } from "react-icons/fa";
import { FiSend, FiArrowUpRight } from "react-icons/fi";

const serviceId = import.meta.env.VITE_SERVICE_ID;
const templateId = import.meta.env.VITE_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_PUBLIC_KEY;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
    setError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSending(true);
    setSubmitted(false);
    setError(false);

    emailjs
      .send(serviceId, templateId, formData, publicKey)
      .then(() => {
        setSubmitted(true);

        setFormData({
          name: "",
          email: "",
          message: "",
        });

        setTimeout(() => {
          setSubmitted(false);
        }, 4000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setError(true);

        setTimeout(() => {
          setError(false);
        }, 4000);
      })
      .finally(() => {
        setSending(false);
      });
  };

  const contactInfo = [
    {
      icon: <MdOutlineMailOutline />,
      label: "Email",
      value: "akhilpatial1316@gmail.com",
      color: "text-red-400",
    },
    {
      icon: <FaMobileScreen />,
      label: "Phone",
      value: "+91 8503882867",
      color: "text-blue-400",
    },
    {
      icon: <GrLocationPin />,
      label: "Location",
      value: "Palampur, Himachal Pradesh",
      color: "text-red-400",
    },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/akhilpatial99",
      icon: <FaGithub />,
      color: "group-hover:text-white",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/akhil-742b51356",
      icon: <GrLinkedin />,
      color: "group-hover:text-blue-400",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com",
      icon: <FaInstagramSquare />,
      color: "group-hover:text-pink-400",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#111827] to-[#0f172a] px-5 sm:px-6 py-16 md:py-20 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-blue-500/10 rounded-full blur-3xl top-20 left-0" />
      <div className="absolute w-72 h-72 bg-purple-500/10 rounded-full blur-3xl bottom-0 right-0" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-14 md:mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get in{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-400">
            Let's work together on something amazing
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Contact Information */}
          <div className="bg-[#1a1a1a]/80 p-6 sm:p-8 rounded-2xl border border-white/10">

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Contact Information
            </h2>

            <div className="space-y-6 mb-12">

              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className={`w-12 h-12 flex-shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl ${info.color} group-hover:border-blue-500/30 transition-all duration-300`}
                  >
                    {info.icon}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {info.label}
                    </h3>

                    <p className="text-sm sm:text-base text-gray-400 break-words">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            {/* Social Links */}
            <h3 className="text-xl font-bold text-white mb-5">
              Follow Me
            </h3>

            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className={`group w-12 h-12 rounded-xl bg-[#0f0f0f] border border-white/10 flex items-center justify-center text-xl text-gray-400 hover:border-blue-500/40 hover:bg-blue-500/10 ${link.color} transition-all duration-300 hover:-translate-y-1`}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#1a1a1a]/80 p-6 sm:p-8 rounded-2xl border border-white/10">

            <div className="mb-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Send a Message
              </h2>

              <p className="text-gray-500 text-sm">
                
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="block text-white font-medium mb-2">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3.5 bg-[#0f0f0f] border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-white font-medium mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3.5 bg-[#0f0f0f] border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-white font-medium mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  placeholder="Your message here..."
                  className="w-full px-4 py-3.5 bg-[#0f0f0f] border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {sending ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <FiSend />
                  </>
                )}
              </button>

            </form>

            {/* Success Message */}
            {submitted && (
              <div className="mt-5 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-center text-sm">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-5 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center text-sm">
                Something went wrong. Please try again.
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;