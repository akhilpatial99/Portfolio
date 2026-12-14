
import theme from "./theme/Theme";

function About() {
  const skills = [
    {
      category: "Frontend",
      items: [
        "JavaScript",
        "React.js",
        "React Router DOM",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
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
        "JWT Authentication",
        "Cookie Parser",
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
        "CRUD Operations",
        "API Integration",
        "Teamwork",
      ],
    },
  ];

  const experience = [
    {
      role: "Front-End Developer Intern",
      company: "ResoluteAI Software",
      duration: "January 2026 - Present",
       description:
  "Contributing to the development of full-stack web applications by building responsive user interfaces, implementing role-based access control, and managing user permissions. Developing backend functionality for data management, handling CRUD operations, integrating frontend and backend services, and improving application performance and workflow efficiency.",
    },
    {
      role: "Web Development Trainee",
      company: "Kreativan Technology",
      duration: "February 2025 - June 2025",
      description:
        "Completed web development training with a focus on MERN stack technologies. Worked on real-world projects, developed responsive user interfaces, and gained practical experience in frontend development and web application development.",
    },
  ];

  const quickFacts = [
    "Full-Stack Developer with MERN Stack experience",
    "Hands-on experience in frontend and backend development",
    "Experience with REST APIs, MongoDB, and CRUD operations",
    "Built multiple academic and personal projects",
    "Focused on clean and maintainable code",
  ];

  return (
    <section
      id="about"
      className="min-h-screen px-4 sm:px-6 py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-14">
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-bold ${theme.textPrimary} mb-4`}
          >
            About <span className={theme.accentBlue}>Me</span>
          </h1>

          <p className={`text-sm sm:text-base md:text-lg ${theme.textSecondary}`}>
            Full-Stack Developer | MERN Stack | Continuous Learner
          </p>
        </div>

        {/* About + Quick Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-14 sm:mb-16">

          {/* Who I Am */}
          <div
            className={`${theme.bgCard} p-5 sm:p-6 md:p-8 rounded-2xl ${theme.borderWhite10} ${theme.borderBlueHover} ${theme.transitionAll}`}
          >
            <h2
              className={`text-2xl sm:text-3xl font-bold ${theme.textPrimary} mb-5 sm:mb-6`}
            >
              Who I Am
            </h2>

            <div className={`space-y-4 ${theme.textSecondary} leading-7 text-sm sm:text-base`}>
              <p>
                I'm a passionate{" "}
                <span className={`${theme.accentBlueLight} font-semibold`}>
                  Full-Stack Developer 
                </span>{" "}
                with hands-on experience building responsive and user-friendly
                web applications using React.js, JavaScript, Node.js,
                Express.js, and MongoDB.
              </p>

              <p>
                Currently working as a{" "}
                <span className={`${theme.textPrimary} font-medium`}>
                  Full-Stack Developer Intern at ResoluteAI Software
                </span>
                , developing React.js interfaces, implementing RBAC,
                building REST APIs, performing CRUD operations with MongoDB,
                and integrating backend APIs with the frontend using Axios.
              </p>

              <p>
                I enjoy solving problems, learning new technologies, and
                writing clean, reusable, and maintainable code to build
                efficient web applications.
              </p>
            </div>
          </div>

          {/* Quick Facts */}
          <div
            className={`${theme.bgCard} p-5 sm:p-6 md:p-8 rounded-2xl ${theme.borderWhite10} ${theme.borderBlueHover} ${theme.transitionAll}`}
          >
            <h2
              className={`text-2xl sm:text-3xl font-bold ${theme.textPrimary} mb-5 sm:mb-6`}
            >
              Quick Facts
            </h2>

            <ul className="space-y-4 sm:space-y-5">
              {quickFacts.map((fact, index) => (
                <li
                  key={index}
                  className={`flex items-start gap-3 ${theme.textSecondary} text-sm sm:text-base`}
                >
                  <span className="flex-shrink-0 mt-0.5 text-green-400 font-bold">
                    ✓
                  </span>

                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-14 sm:mb-16">
          <div className="text-center mb-7 sm:mb-8">
            <h2
              className={`text-3xl sm:text-4xl font-bold ${theme.textPrimary}`}
            >
              Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className={`group ${theme.bgCard} p-5 sm:p-6 rounded-2xl ${theme.borderWhite10} ${theme.borderBlueHover40} hover:-translate-y-1 ${theme.transitionAll}`}
              >
                <h3
                  className={`text-lg font-bold ${theme.accentBlueLight} mb-5`}
                >
                  {skill.category}
                </h3>

                <ul className="space-y-2.5">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-sm ${theme.textSecondary} group-hover:text-gray-900 dark:group-hover:text-gray-300 transition-colors`}
                    >
                      <span className={`${theme.accentBlue} flex-shrink-0`}>
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <div className="text-center mb-7 sm:mb-8">
            <h2
              className={`text-3xl sm:text-4xl font-bold ${theme.textPrimary}`}
            >
              Experience
            </h2>
          </div>

          <div className="relative space-y-5 sm:space-y-6">
            {experience.map((exp, index) => (
              <div
                key={index}
                className={`relative ${theme.bgCard} p-5 sm:p-6 md:p-7 rounded-2xl ${theme.borderWhite10} border-l-4 ${theme.borderBlueLeft} ${theme.borderBlueHover40} ${theme.transitionAll}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div className="min-w-0">
                    <h3
                      className={`text-lg sm:text-xl font-bold ${theme.textPrimary}`}
                    >
                      {exp.role}
                    </h3>

                    <p className={`${theme.accentBlueLight} font-medium mt-1`}>
                      {exp.company}
                    </p>
                  </div>

                  <span className={`text-xs sm:text-sm ${theme.textMuted} flex-shrink-0`}>
                    {exp.duration}
                  </span>
                </div>

                <p className={`${theme.textSecondary} text-sm sm:text-base leading-7`}>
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
