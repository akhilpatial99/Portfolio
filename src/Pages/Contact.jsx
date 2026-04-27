import { useState } from "react";
import emailjs from "@emailjs/browser";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaMobileScreen } from "react-icons/fa6";
import { GrLocationPin } from "react-icons/gr";
import { FaGithub } from "react-icons/fa6";
import { GrLinkedin } from "react-icons/gr";
import { FaInstagramSquare } from "react-icons/fa";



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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send(
    serviceId,
    templateId,
    formData,
    publicKey
  )
  .then(() => {
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 3000);
  })
  .catch((error) => {
    console.log(error);
  });
};
  const contactInfo = [
    { icon: <MdOutlineMailOutline style={{ color: "red" }} />, label: "Email", value: "akhilpatial1316@gmail.com" },
    { icon: <FaMobileScreen style={{ color: "blue" }} />, label: "Phone", value: "+91 8503882867" },
    { icon: <GrLocationPin style={{ color: "red" }} />, label: "Location", value: "Palampur, Himachal Pradesh " },
  ];

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/akhilpatial99", icon: <FaGithub style={{ color: "white" }} /> },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/akhil-742b51356", icon: <GrLinkedin style={{ color: "blue" }} /> },
    { name: "Instagram", url: "https://www.instagram.com", icon: <FaInstagramSquare style={{ color: "pink" }} /> },
  ];

  return (
    <section className="min-h-screen bg-[#0f0f0f] py-20 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Get in <span className="text-blue-500">Touch</span>
          </h1>
          <p className="text-xl text-gray-400">
            Let's work together on something amazing
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* Contact Info */}
          <div>

            <h2 className="text-2xl font-bold text-white mb-8">
              Contact Information
            </h2>

            <div className="space-y-6 mb-12">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="text-3xl">{info.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {info.label}
                    </h3>
                    <p className="text-gray-400">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold text-white mb-4">
              Follow Me
            </h3>

            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="w-12 h-12 bg-[#1a1a1a] border border-gray-700 rounded-lg flex items-center justify-center text-xl hover:border-blue-500 hover:bg-blue-500/10 transition-all"
                >
                  {link.icon}
                </a>
              ))}
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-[#1a1a1a] p-8 rounded-lg border border-gray-700">

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-white font-semibold mb-2">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  placeholder="Your message here..."
                  className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all"
              >
                Send Message
              </button>

            </form>

            {submitted && (
              <div className="mt-4 p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-400 text-center">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;