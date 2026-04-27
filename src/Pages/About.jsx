function About() {
  const skills = [
    { category: "Frontend", items: ["JavaScript", "React", "React Router Dom", "Tailwind CSS", "HTML 5", "CSS", "Axios", "Bootstap", "Material ui"] },
    { category: "Backend", items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs",] },
    { category: "Tools", items: ["Git", "GitHub", "VS Code", "Vite", "Postman","Cors","Nodemon"] },
    { category: "Other", items: ["Problem Solving", "Responsive Web Design", "Teamwork",] },
  ];

  const experience = [
    {
      role: "Frontend Developer Intern",
      company: "ResoluteAI Software",
      duration: "january 2026 - Present",
      description:
        "Currently working as a Frontend Developer Intern at ResoluteAI Software. Developing responsive and user-friendly web applications using modern frontend technologies. Focused on improving UI/UX design, performance optimization, and real-world project implementation."
    },
    {
      role: "Web Development Trainee",
      company: "Kreativan Technology",
      duration: "Feb 2025 - June 2025",
      description:
        "Successfully completed web development Initial training specializing in MERN stack technologies. Worked on real-world projects, built responsive user interfaces, developed front-End project, and provided technical support."
    },

  ];

  return (
    <section className="min-h-screen bg-[#0f0f0f] py-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            About <span className="text-blue-500">Me</span>
          </h1>
          <p className="text-xl text-gray-400">
            MERN Stack Developer | Fresher | Passionate Learner
          </p>
        </div>

        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          <div className="bg-[#1a1a1a] p-8 rounded-lg border border-gray-700">
            <h2 className="text-3xl font-bold text-white mb-6">Who I Am</h2>
            <p className="text-gray-400 mb-4">
              I'm a passionate <span className="text-blue-400 font-semibold">Frontend Developer</span>
              who enjoys building responsive and user-friendly web applications
              using React.js, JavaScript, HTML, and CSS TailwindCss.
              I also have basic knowledge of the MERN Stack.
            </p>
            <p className="text-gray-400 mb-4">
              As a fresher, I am constantly learning and improving my skills.
              I focus on writing clean code, understanding core concepts, and
              building real-world projects to gain hands-on experience.
            </p>
            <p className="text-gray-400">
              My goal is to grow as a full-stack developer and contribute to
              innovative and impactful projects.
            </p>
          </div>

          {/* Quick Facts */}
          <div className="bg-[#1a1a1a] p-8 rounded-lg border border-gray-700">
            <h2 className="text-3xl font-bold text-white mb-6">Quick Facts</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <span className="text-gray-400">Fresher MERN Stack Developer</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <span className="text-gray-400">Built Multiple Academic & Personal Projects</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <span className="text-gray-400">Strong in Frontend & Responsive Design</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <span className="text-gray-400">Quick Learner & Team Player</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-all"
              >
                <h3 className="text-lg font-bold text-blue-500 mb-4">
                  {skill.category}
                </h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-gray-400 text-sm">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            EXPERIENCE
          </h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] p-6 rounded-lg border-l-4 border-l-blue-500 border border-gray-700"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-blue-400">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-400">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-gray-400">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;