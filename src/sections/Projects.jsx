import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiLayers, FiCode } from 'react-icons/fi';

const Projects = () => {
  // Changed from an array to a simple number
  const [repoCount, setRepoCount] = useState(0);

  // Featured industry-level projects
  const featuredProjects = [
    {
      title: "DentalFlow",
      description: "A MERN stack dental appointment booking system with patient management and clinic scheduling features.",
      tags: ["React.js", "Express.js", "Node.js", "MongoDB"],
      link: "https://github.com/Priyanshu831815/Dental-Appointment-Booking-System",
      color: "from-blue-600 to-indigo-700"
    },
    {
      title: "Quiz Web Interface",
      description: "Created a dynamic quiz web app UI with automated question flow and efficient state-based score computation.",
      tags: ["React.js", "Tailwind CSS"],
      link: "https://github.com/Priyanshu831815/Quiz-web-App-UI",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Food Reel Web App",
      description: "Built a full-stack MERN application enabling users to discover restaurants through short video reels, interact with content (likes, saves), and explore detailed food partner profiles with rich restaurant insights",
      tags: ["React.js", "Express.js", "Node.js", "MongoDB"],
      link: "https://github.com/Priyanshu831815/Food-Reel-Web-App",
      color: "from-purple-600 to-blue-600"
    },
    {
      title: "Weather Now Web App UI",
      description: "Developed a responsive Weather Web Application integrating the Open-Meteo Geocoding API and Open-Meteo Forecast API to enable city-based search and real-time weather data retrieval through efficient API chaining.",
      tags: ["React.js", "Tailwind CSS"],
      link: "https://github.com/Priyanshu831815/Weather-Now-Web-App-UI",
      color: "from-purple-600 to-green-600"
    },
     {
      title: "Tours & Travels Web App UI",
      description: "Built a responsive and interactive Tour & Travel web application UI showcasing travel packages, destination discovery, and smooth navigation, focused on delivering an engaging and user-friendly experience",
      tags: ["Html5", "CSS3","JavaScript"],
      link: "https://github.com/Priyanshu831815/Tours-and-Travels-Web-App-UI",
      color: "from-purple-600 to-yellow-600"
    }
  ];

  useEffect(() => {
    const fetchRepoCount = async () => {
      try {
        // Fetching your main user profile instead of the repos array
        const res = await axios.get('https://api.github.com/users/Priyanshu831815');
        // Setting state to the exact public_repos number
        setRepoCount(res.data.public_repos);
      } catch (err) {
        console.error("Error fetching GitHub data", err);
      }
    };
    fetchRepoCount();
  }, []);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Projects</h2>
          <div className="h-1.5 w-20 bg-yellow-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Featured Visual Cards */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          {featuredProjects.map((project, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -12, scale: 1.02 }}
              className={`p-10 rounded-[3rem] bg-gradient-to-br ${project.color} text-white shadow-2xl relative overflow-hidden group`}
            >
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <FiLayers size={250} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                    <FiCode size={24} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <p className="text-blue-50 mb-8 leading-relaxed text-lg">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1 bg-black/20 backdrop-blur-md rounded-full text-xs font-bold tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-2 rounded-xl font-bold hover:bg-opacity-90 transition-all">
                  GitHub <FiExternalLink />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Total Repositories Stat Card */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="mt-10 p-[1px] rounded-[3rem] bg-gradient-to-r from-blue-500 to-cyan-500 max-w-4xl mx-auto shadow-lg"
        >
          <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[3rem] flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8">
            
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="p-6 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-900 dark:text-white">
                <FiGithub size={48} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                  GitHub Activity
                </h3>
                <div className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter">
                  {repoCount}+ <span className="text-2xl md:text-3xl text-blue-500 font-bold tracking-normal">Repositories</span>
                </div>
              </div>
            </div>

            <a 
              href="https://github.com/Priyanshu831815" 
              target="_blank" 
              rel="noreferrer" 
              className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap"
            >
              View Full Profile <FiExternalLink size={18} />
            </a>
            
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Projects;