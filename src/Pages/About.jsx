function About() {
  const skills = [
    {
      category: "Frontend",
      items: [
        "JavaScript",
        "React",
        "React Router DOM",
        "Tailwind CSS",
        "HTML5",
        "CSS",
        "Axios",
        "Bootstrap",
        "Material UI",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "REST APIs",
      ],
    },
    {
      category: "Tools",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "Vite",
        "Postman",
        "CORS",
        "Nodemon",
      ],
    },
    {
      category: "Other",
      items: [
        "Problem Solving",
        "Responsive Web Design",
        "Teamwork",
      ],
    },
  ];

  const experience = [
    {
      role: "Frontend Developer Intern",
      company: "ResoluteAI Software",
      duration: "January 2026 - Present",
      description:
        "Working as a Frontend Developer Intern, developing responsive and user-friendly web applications using modern frontend technologies. Focusing on UI/UX, performance optimization, reusable components, and real-world project development.",
    },
    {
      role: "Web Development Trainee",
      company: "Kreativan Technology",
      duration: "February 2025 - June 2025",
      description:
        "Completed web development training with a focus on MERN stack technologies. Worked on real-world projects, developed responsive user interfaces, and gained hands-on experience with frontend and backend development.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#111827] to-[#0f172a] px-5 sm:px-6 py-16 md:py-20">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="text-blue-500">Me</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-400">
            Frontend Developer | MERN Stack | Continuous Learner
          </p>
        </div>

        {/* About + Quick Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">

          {/* Who I Am */}
          <div className="bg-[#1a1a1a]/80 p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Who I Am
            </h2>

            <div className="space-y-4 text-gray-400 leading-7">
              <p>
                I'm a passionate{" "}
                <span className="text-blue-400 font-semibold">
                  Frontend Developer
                </span>{" "}
                who enjoys building responsive, user-friendly and modern web
                applications using React.js, JavaScript, HTML, CSS and
                Tailwind CSS.
              </p>

              <p>
                I also have working knowledge of the{" "}
                <span className="text-white font-medium">
                  MERN Stack
                </span>{" "}
                and enjoy working on real-world projects to improve my
                development skills.
              </p>

              <p>
                I'm continuously learning new technologies and focusing on
                writing clean, reusable and maintainable code. My goal is to
                grow as a full-stack developer and contribute to meaningful
                digital products.
              </p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="bg-[#1a1a1a]/80 p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Quick Facts
            </h2>

            <ul className="space-y-5">
              {[
                "Frontend Developer with MERN Stack knowledge",
                "Built multiple academic and personal projects",
                "Strong focus on responsive web design",
                "Quick learner and team player",
              ].map((fact, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-400"
                >
                  <span className="flex-shrink-0 mt-1 text-green-400 font-bold">
                    ✓
                  </span>

                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className="group bg-[#1a1a1a]/80 p-6 rounded-2xl border border-white/10 hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-blue-400 mb-5">
                  {skill.category}
                </h3>

                <ul className="space-y-2.5">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-gray-300 transition-colors"
                    >
                      <span className="text-blue-500">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Experience
            </h2>
          </div>

          <div className="relative space-y-6">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="relative bg-[#1a1a1a]/80 p-6 sm:p-7 rounded-2xl border border-white/10 border-l-4 border-l-blue-500 hover:border-blue-500/40 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {exp.role}
                    </h3>

                    <p className="text-blue-400 font-medium mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-sm text-gray-500">
                    {exp.duration}
                  </span>
                </div>

                <p className="text-gray-400 leading-7">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;