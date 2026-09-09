import { Link } from "react-router-dom";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiMongodb, SiExpress } from "react-icons/si";
import { RiNextjsLine } from "react-icons/ri";

function Home() {
  const technologies = [
    { name: "React", icon: <FaReact />, color: "text-cyan-400" },
    { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
    { name: "Express", icon: <SiExpress />, color: "text-gray-300" },
    { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
    { name: "Next.js", icon: <RiNextjsLine />, color: "text-white" },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0f0f0f] via-[#111827] to-[#0f172a] px-5 sm:px-6 flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute top-10 left-0 sm:left-10 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 sm:right-10 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-60 h-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-6xl grid md:grid-cols-2 gap-12 lg:gap-20 items-center py-16 md:py-20">

        {/* Content */}
        <div className="text-center md:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 rounded-full border border-blue-500/20 bg-blue-500/10 text-sm font-medium text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </div>

          {/* Heading */}
          <h1 className="mb-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-white">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              AKHIL
            </span>
          </h1>

          {/* Description */}
          <div className="max-w-xl mx-auto md:mx-0 space-y-5 mb-8 text-base sm:text-lg leading-7 text-gray-400">
            <p>
              I'm a{" "}
              <span className="font-semibold text-blue-400">
                Frontend Developer
              </span>{" "}
              passionate about building responsive, user-friendly and modern
              web applications using React.js, JavaScript, Tailwind CSS and
              modern UI frameworks.
            </p>

            <p>
              I also have working knowledge of the{" "}
              <span className="font-medium text-white">MERN Stack</span> and
              enjoy turning ideas into real-world digital products with clean
              and maintainable code.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
            <Link
              to="/projects"
              className="px-6 sm:px-8 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/30"
            >
              View My Work
            </Link>

            <Link
              to="/contact"
              className="px-6 sm:px-8 py-3 rounded-lg border border-blue-500/60 font-semibold text-blue-400 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500 hover:text-white"
            >
              Get in Touch
            </Link>
          </div>

          {/* icon */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mt-10">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="group flex h-[72px] w-[72px] flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-blue-500/30 hover:bg-white/[0.07]"
              >
                <div
                  className={`text-3xl ${tech.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  {tech.icon}
                </div>

                <span className="text-[11px] text-gray-500 transition-colors duration-300 group-hover:text-gray-300">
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
            <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-blue-500/30 to-purple-500/30 blur-2xl opacity-70 transition-all duration-500 group-hover:opacity-100" />

            {/* Image */}
            <div className="relative rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
              <img
                src="/img.jpg"
                alt="Akhil - Frontend Developer"
                className="relative h-56 w-56 sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80 rounded-full border-4 border-[#111827] object-cover shadow-2xl transition-all duration-500 group-hover:scale-[1.03]"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;