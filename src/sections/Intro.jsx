import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import resume from '../assets/resume.pdf';

const Intro = () => {
  return (
    <section 
      id="intro" 
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-white dark:bg-slate-900 transition-colors duration-500 relative overflow-hidden"
    >
      {/* Decorative background glow for Light/Dark mode */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-100/50 dark:bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        {/*
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="px-4 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300"
        >
          Full-Stack Software Engineer
        </motion.span>
        */}
       <h1 className="mt-6 font-black tracking-tighter">
  {/* Smaller greeting */}
  <span className="text-3xl md:text-5xl text-slate-700 dark:text-slate-300 mr-4">
    Hello, I am
  </span>
  
  {/* Large Name */}
  <span className="text-5xl md:text-8xl text-blue-600 text-slate-900 dark:text-white">
    Priyanshu Singh
  </span>
</h1>

        {/* Updated Animated Typing Effect */}
        <div className="mt-6 text-xl md:text-3xl font-bold text-slate-700 dark:text-slate-300 h-10">
          <TypeAnimation
            sequence={[
              'Building Scalable Web Apps',
              2000,
              'Core Java Enthusiast',
              2000,
              'React.js Enthusiast',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="mt-6 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Aspiring Full-Stack Software Engineer with a strong focus on the MERN stack, with hands-on experience building real-world applications featuring clean architecture and modern UI/UX. Proficient in React.js, Node.js, Express.js, and MongoDB, with a focus on performance and maintainability.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-xl font-bold shadow-lg hover:shadow-blue-500/20 transition-all"
          >
            View Projects
          </motion.a>
          
          <motion.a
            href={resume}
            download="Priyanshu_Singh_Resume.pdf" // Fixed: Added quotes so it registers as a string
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
          >
            Download Resume
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default Intro;