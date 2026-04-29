
import { Link } from "react-router-dom";


function Home() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#111827] to-[#0f172a] flex items-center justify-center px-6 relative overflow-hidden">

      {/*************** Background  **************************/}
      <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/********************* Content *******************/}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              AKHIL
            </span>
          </h1>

          <p className="text-lg text-gray-400 mb-8 max-w-xl">
            Passionate <span className="text-blue-400 font-semibold">Frontend Developer </span>
            specializing in building responsive and user-friendly web applications using
            React.js, JavaScript, HTML, CSS,Tailwind and modern UI frameworks.

            I also have working knowledge of the MERN Stack and enjoy transforming ideas
            into real-world digital products with clean code and modern UI.
          </p>

          <div className="flex justify-center md:justify-start gap-4 flex-wrap">
            <Link
              to="/projects"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
            >
              View My Work
            </Link>

            <Link
              to="/contact"
              className="px-8 py-3 border border-blue-500 text-blue-400 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/************** circle glow ***************************/}
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500"></div>

            {/******************** Image*************/}
            <img
              src="/img.jpg"
              alt="Profiles"
              className="relative w-72 h-72 object-cover rounded-full border-4 border-gray-800 shadow-2xl group-hover:scale-105 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;