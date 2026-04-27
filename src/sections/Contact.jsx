import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const gmailLink = "https://mail.google.com/mail/?view=cm&fs=1&to=ps8448373@gmail.com&su=Portfolio Inquiry";
  const contactLinks = [
    { icon: <FiMail />, label: "Email", value: "ps8448373@gmail.com", href: gmailLink },
    { icon: <FiLinkedin />, label: "LinkedIn", value: "Connect on LinkedIn", href: "https://www.linkedin.com/in/priyanshu-singh-5725a0238/" },
    { icon: <FiGithub />, label: "GitHub", value: "Follow on GitHub", href: "https://github.com/Priyanshu831815" },
    { icon: <FiPhone />, label: "Phone", value: "+91-8318153358", href: "tel:+918318153358" }
  ];

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Get In Touch</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Based in Lucknow, Uttar Pradesh — open to opportunities.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactLinks.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex flex-col items-center group transition-all"
            >
              <div className="text-3xl text-blue-500 mb-4 group-hover:scale-110 transition-transform">
                {link.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">{link.label}</h3>
              <span className="text-slate-900 dark:text-white font-medium text-center">{link.value}</span>
            </motion.a>
          ))}
        </div>

        <div className="mt-20 p-10 rounded-[3rem] bg-blue-600 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Let's build something amazing together!</h3>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          <a 
            href={gmailLink}
            target='_blank'
            className="px-10 py-4 bg-white text-blue-600 rounded-2xl font-bold hover:shadow-xl transition-all inline-block"
          >
            Send a Message
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;