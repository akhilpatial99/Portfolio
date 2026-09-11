import { useState } from 'react';

import theme from "./theme/Theme";

 function Projects() {
  const [projects] = useState([
    {
  id: 6,
  title: "Gym Management System (Self Project)",
  description: "Developed a responsive Gym Management web application that allows users to explore gym services, view workout plans, and manage membership details. Implemented modern UI components, responsive layouts, and optimized performance to enhance user experience.",
  tech: ["React", "JavaScript", "HTML5", "CSS", "TailwindCSS","Node.js","Express.js","MongoDB","Emailjs"],
  image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f",
  link: "https://github.com/akhilpatial99/Gym-management-system.git",
},
{
  id: 2,
  title: "Construction Material Management System (Self Project)",
  description: "Built a full-stack Construction Material Management System using the MERN stack to manage cement, brick, and stone inventory. Implemented CRUD operations, integrated  APIs for real-time data handling, and used MongoDB for database management. ",
  tech: ["React","JavaScript", "HTML5", "CSS", "TailwindCSS", "Node.js", "Express.js", "MongoDB", "REST API"],
  image: "//www.netsuite.com/portal/assets/img/business-articles/inventory-management/social-construction-material-management.jpg",
  link: "https://github.com/akhilpatial99/construction-management-system.git",
},
  {
  id: 3,
  title: "E-Commerce Website (Self Project)",
  description: "Built a MERN-based e-commerce application with user authentication and product management. Implemented login and signup functionality using clerk auth, integrated REST APIs, and stored application data in MongoDB. Focused on responsive UI design and smooth user experience.",
  tech: ["React", "Node.js", "Express.js", "MongoDB", "REST API","Clerk Auth"],
  image: "https://simicart.com/wp-content/uploads/eCommerce-logo.jpg",
  link: "https://github.com/akhilpatial99/E-commerce.git",
},
    {
  id: 1,
  title: "Aarmation electric private limited (Company Project)",
  description: "Worked as a Frontend Developer Intern on a live company project. Contributed to building responsive UI components, and improving overall user experience. Collaborated with the development team to implement new features and optimize performance.",
  tech: ["React", "JavaScript", "HTML 5","CSS", "TailwindCSS"],
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdSVnuvHcUAGm2Ud7HOXDslw5xXzdOHFuYpQ&s",
  link: "#",
},

    {
  id: 4,
  title: "Movie Explorer App (Self Project)",
  description: "Developed a frontend web application that fetches and displays movie data using a public Movies API. Implemented search functionality, dynamic rendering, and responsive UI using React and Tailwind CSS. Focused on API integration and smooth user experience.",
  tech: ["React", "JavaScript", "Tailwind CSS", "REST API","HTML 5","CSS"],
  image: "https://happenings.lpu.in/wp-content/uploads/2018/01/636055955513037869162211565_movie.jpg",
  link: "https://github.com/akhilpatial99/Movie_Page.git",
},
    {
  id: 5,
  title: "Hospital Appointment Management System (Collage Project)",
  description: "Built a Hospital Appointment Management System to streamline patient appointment booking and doctor schedule management. Developed frontend using HTML, CSS, and JavaScript, and handled backend operations with PHP and MySQL database integration for secure data storage.",
  tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  image: "https://www.bookingpressplugin.com/wp-content/uploads/2023/12/Steps-to-Create-a-Patient-Appointment-Scheduling-System-Banner.webp", 
  link: "#", 
} 
    
  ]); 
 
  return ( 
    <section id="projects" className={`${theme.bgPage} min-h-screen py-20 px-4`}> 
      <div className="max-w-6xl mx-auto"> 
        <div className="text-center mb-16"> 
          <h1 className={`text-5xl font-bold ${theme.textPrimary} mb-4`}> 
            My <span className={theme.accentBlue}>Projects</span> 
          </h1> 
          <p className={`text-xl ${theme.textSecondary}`}>Explore my recent work and contributions</p> 
        </div> 
 
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> 
          {projects.map((project) => ( 
            <div 
              key={project.id}
              className={`group ${theme.bgCardSolid} rounded-lg overflow-hidden ${theme.borderGray700} hover:border-cyan-300 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50`} 
            > 
              <div className="relative overflow-hidden h-48"> 
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                /> 
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"> 
                  <a 
                    href={project.link} 
                    className={`px-6 py-2 ${theme.btnSolidBlue} text-white rounded-lg font-semibold ${theme.btnSolidBlueHover}`} 
                  > 
                     GitHub 
                  </a> 
                </div> 
              </div> 
              <div className="p-6"> 
                <h3 className={`text-xl font-bold ${theme.textPrimary} mb-2`}>{project.title}</h3> 
                <p className={`${theme.textSecondary} mb-4 text-sm`}>{project.description}</p> 
                <div className="flex flex-wrap gap-2"> 
                  {project.tech.map((tech, index) => ( 
                    <span 
                      key={index} 
                      className={`text-xs ${theme.badgeBg} px-3 py-1 rounded-full`} 
                    > 
                      {tech} 
                    </span> 
                  ))} 
                </div> 
              </div> 
            </div> 
          ))} 
        </div> 
      </div> 
    </section> 
  ); 
} 
export default Projects;