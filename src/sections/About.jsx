import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">About Me</h2>
          <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              MERN Stack Developer with a strong focus on building scalable, high-performance web applications that solve real-world problems. Skilled in React.js, Node.js, Express.js, and MongoDB, I specialize in developing modern, user-centric solutions with clean architecture and efficient backend systems. 
            </p>
            <p>
             My experience includes building full-stack applications like a dental appointment booking platform with authentication and management features. I am passionate about writing clean, maintainable code and leveraging AI tools like ChatGPT and Gemini to improve development efficiency and problem-solving.
            </p>
          
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;