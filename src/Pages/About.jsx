import theme from "./theme/Theme";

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
    <section
      id="about"
      className={`min-h-screen px-5 sm:px-6 py-16 md:py-20`}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className={`text-4xl sm:text-5xl font-bold ${theme.textPrimary} mb-4`}>
            About <span className={theme.accentBlue}>Me</span>
          </h1>

          <p className={`text-base sm:text-lg ${theme.textSecondary}`}>
            Frontend Developer | MERN Stack | Continuous Learner
          </p>
        </div>

        {/* About + Quick Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">

          {/* Who I Am */}
          <div
            className={`${theme.bgCard} p-6 sm:p-8 rounded-2xl ${theme.borderWhite10} ${theme.borderBlueHover} ${theme.transitionAll}`}
          >
            <h2 className={`text-2xl sm:text-3xl font-bold ${theme.textPrimary} mb-6`}>
              Who I Am
            </h2>

            <div className={`space-y-4 ${theme.textSecondary} leading-7`}>
              <p>
                I'm a passionate{" "}
                <span className={`${theme.accentBlueLight} font-semibold`}>
                  Frontend Developer
                </span>{" "}
                who enjoys building responsive, user-friendly and modern web
                applications using React.js, JavaScript, HTML, CSS and
                Tailwind CSS.
              </p>

              <p>
                I also have working knowledge of the{" "}
                <span className={`${theme.textPrimary} font-medium`}>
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
          <div
            className={`${theme.bgCard} p-6 sm:p-8 rounded-2xl ${theme.borderWhite10} ${theme.borderBlueHover} ${theme.transitionAll}`}
          >
            <h2 className={`text-2xl sm:text-3xl font-bold ${theme.textPrimary} mb-6`}>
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
                  className={`flex items-start gap-3 ${theme.textSecondary}`}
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
            <h2 className={`text-3xl sm:text-4xl font-bold ${theme.textPrimary}`}>
              Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className={`group ${theme.bgCard} p-6 rounded-2xl ${theme.borderWhite10} ${theme.borderBlueHover40} hover:-translate-y-1 ${theme.transitionAll}`}
              >
                <h3 className={`text-lg font-bold ${theme.accentBlueLight} mb-5`}>
                  {skill.category}
                </h3>

                <ul className="space-y-2.5">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2 text-sm ${theme.textSecondary} group-hover:text-gray-900 dark:group-hover:text-gray-300 transition-colors`}
                    >
                      <span className={theme.accentBlue}>•</span>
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
            <h2 className={`text-3xl sm:text-4xl font-bold ${theme.textPrimary}`}>
              Experience
            </h2>
          </div>

          <div className="relative space-y-6">
            {experience.map((exp, index) => (
              <div
                key={index}
                className={`relative ${theme.bgCard} p-6 sm:p-7 rounded-2xl ${theme.borderWhite10} border-l-4 ${theme.borderBlueLeft} ${theme.borderBlueHover40} ${theme.transitionAll}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className={`text-xl font-bold ${theme.textPrimary}`}>
                      {exp.role}
                    </h3>

                    <p className={`${theme.accentBlueLight} font-medium mt-1`}>
                      {exp.company}
                    </p>
                  </div>

                  <span className={`text-sm ${theme.textMuted}`}>
                    {exp.duration}
                  </span>
                </div>

                <p className={`${theme.textSecondary} leading-7`}>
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