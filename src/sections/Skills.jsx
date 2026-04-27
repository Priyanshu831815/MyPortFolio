import { motion } from 'framer-motion';
// Standard Simple Icons
import { 
  SiJavascript, SiReact, SiTailwindcss, SiHtml5, 
  SiNodedotjs, SiExpress, SiMongodb, SiOpenai, SiPostman, 
  SiGit, SiMongoose, SiVite, SiAuth0, SiGooglegemini , SiClaude,SiJson,SiGithub
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

// Use Font Awesome for Java, CSS3, and AWS to avoid export errors
import { FaJava, FaAws, FaCss3Alt } from 'react-icons/fa';
import { GiArtificialIntelligence } from 'react-icons/gi';
import { TbApi } from 'react-icons/tb';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Stack",
      skills: [
        { name: "React.js", icon: <SiReact />, color: "text-blue-400" },
        { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
        { name: "HTML5/CSS3", icon: <SiHtml5 />, color: "text-orange-500" },
        
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
        { name: "Express.js", icon: <SiExpress />, color: "text-slate-400" },
        { name: "MongoDB", icon: <SiMongodb />, color: "text-green-600" },
        { name: "Mongoose", icon: <SiMongoose />, color: "text-red-700" },
        { name: "Core Java", icon: <FaJava />, color: "text-red-500" },
      ]
    },
    {
      title: "APIs & Testing",
      skills: [
        { name: "REST API", icon: <TbApi />, color: "text-blue-500" },
        { name: "Postman", icon: <SiPostman />, color: "text-orange-500" },
        { name: "JSON", icon: <SiJson />, color: "text-slate-600 dark:text-slate-300" },
      ]
    },
    {
      title: "AI & Developer Tools",
      skills: [
        { name: "ChatGPT", icon: <SiOpenai />, color: "text-emerald-500" },
        { name: "Claude", icon: <SiClaude />, color: "text-amber-500" },
        { name: "Google Gemini", icon: <SiGooglegemini />, color: "text-blue-500" },
        { name: "VS Code", icon: <VscVscode />, color: "text-blue-500" },
        { name: "Git", icon: <SiGit />, color: "text-orange-600" },
        { name: "GitHub", icon: <SiGithub />, color: "text-slate-900 dark:text-white" },
        { name: "Vite", icon: <SiVite />, color: "text-purple-500" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header with "ALL" as the main focus */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter"
          >
            Skills & Technologies
          </motion.h2>
          <div className="h-1.5 w-24 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Unified Category Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-slate-50 dark:bg-slate-800/40 rounded-[2rem] border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8 text-center uppercase tracking-widest">
                {cat.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex flex-col items-center gap-3 group">
                    <div className={`text-3xl ${skill.color} p-3 rounded-2xl bg-white dark:bg-slate-900 shadow-sm transition-all group-hover:scale-110 group-hover:-rotate-6`}>
                      {skill.icon}
                    </div>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 tracking-tighter text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;