import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiMongodb, SiExpress } from "react-icons/si";
import { RiNextjsLine } from "react-icons/ri";

import theme from "./theme/Theme";

function Home() {
  const technologies = [
    { name: "React", icon: <FaReact />, color: "text-cyan-400" },
    { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
    { name: "Express", icon: <SiExpress />, color: "text-gray-300" },
    { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
    {
      name: "Next.js",
      icon: <RiNextjsLine />,
      color: "text-gray-900 dark:text-white",
    },
  ];

  return (
    <section
      id="home"
      className={`${theme.bgPage} relative min-h-screen overflow-hidden px-5 sm:px-6 flex items-center justify-center`}
    >
      {/* Background Glow */}
      <div
        className={`absolute top-10 left-0 sm:left-10 w-72 h-72 rounded-full ${theme.glowBlue} blur-3xl`}
      />

      <div
        className={`absolute bottom-0 right-0 sm:right-10 w-72 h-72 rounded-full ${theme.glowPurple} blur-3xl`}
      />

      <div
        className={`absolute top-1/2 left-1/2 w-60 h-60 -translate-x-1/2 -translate-y-1/2 rounded-full ${theme.glowBlueFaint} blur-3xl`}
      />

      <div className="relative z-10 w-full max-w-6xl grid md:grid-cols-2 gap-12 lg:gap-20 items-center py-16 md:py-20">

        {/* Content */}
        <div className="text-center md:text-left">

          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 mb-5 rounded-full text-sm ${theme.badgeAvailable}`}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </div>

          {/* Heading */}
          <h1
            className={`mb-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] ${theme.textPrimary}`}
          >
            Hi, I'm{" "}
            <span className={theme.gradientTextBluePurple}>
              AKHIL
            </span>
          </h1>

          {/* Description */}
          <div
            className={`max-w-xl mx-auto md:mx-0 space-y-5 mb-8 text-base sm:text-lg leading-7 ${theme.textSecondary}`}
          >

            <p>
              I'm a{" "}
              <span className={`font-semibold ${theme.accentBlueLight}`}>
                Full-Stack Developer
              </span>{" "}
              with hands-on experience building responsive and scalable web
              applications using React.js, Node.js, Express.js, and MongoDB.
            </p>

            
<p>
  Currently working as a{" "}
  <span className={`font-medium ${theme.textPrimary}`}>
    Front-End Developer Intern at ResoluteAI Software
  </span>
  , working on React.js-based user interfaces, RBAC implementation,
  and role-based permission management. Also developing REST APIs
  using Node.js and Express.js, performing CRUD operations with
  MongoDB, managing backend data, and integrating APIs with the
  frontend using Axios.
</p>




          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">

            {/* View My Work */}
            <a
              href="#projects"
              className={`px-6 sm:px-8 py-3 rounded-lg ${theme.btnGradient} ${theme.shadowBlue} ${theme.transitionAll} hover:scale-105 ${theme.shadowBlueHover} font-semibold`}
            >
              View My Work
            </a>

            {/* Get in Touch */}
            <a
              href="#contact"
              className={`px-6 sm:px-8 py-3 rounded-lg ${theme.borderBlueAccent} font-semibold ${theme.accentBlueLight} ${theme.transitionAll} ${theme.borderBlueHover} hover:bg-blue-500 hover:text-white`}
            >
              Get in Touch
            </a>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mt-10">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className={`group flex h-[72px] w-[72px] flex-col items-center justify-center gap-2 rounded-xl ${theme.borderWhite10} ${theme.bgIconBox} ${theme.transitionAll} ${theme.bgIconBoxHoverActive} ${theme.borderBlueHover}`}
              >
                <div
                  className={`text-3xl ${tech.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  {tech.icon}
                </div>

                <span
                  className={`text-[11px] ${theme.textMuted} transition-colors duration-300 ${theme.hoverWhite}`}
                >
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative group">

            {/* Glow */}
            <div
              className={`absolute -inset-5 rounded-full ${theme.glowProfileRing} blur-2xl opacity-70 ${theme.transitionAll} group-hover:opacity-100`}
            />

            {/* Image */}
            <div className="relative rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
              <img
                src="/img.jpg"
                alt="Akhil - Frontend Developer"
                className="relative h-56 w-56 sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80 rounded-full border-4 border-gray-50 dark:border-[#111827] object-cover shadow-2xl transition-all duration-500 group-hover:scale-[1.03]"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;