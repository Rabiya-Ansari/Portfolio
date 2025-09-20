import React, {useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Github, Linkedin, Mail,} from 'lucide-react';


const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [2000, 2800], [100, -100]);

  return (
    <motion.section
      ref={ref}
      id="contact"
      style={{ y }}
      className="py-20 bg-black"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Have a project in mind? I'd love to hear about it. Let's create something amazing together.
          </p>
          
          <motion.a
            href="mailto:john@example.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-purple-500/25"
          >
            <Mail className="w-5 h-5 mr-2" />
            Get In Touch
          </motion.a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center space-x-8"
        >
          {[
            { icon: Github, label: "GitHub", href: "#" },
            { icon: Linkedin, label: "LinkedIn", href: "#" },
            { icon: Mail, label: "Email", href: "mailto:john@example.com" }
          ].map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              whileHover={{ y: -5, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all group"
            >
              <contact.icon className="w-8 h-8 text-white mb-3 group-hover:text-purple-400 transition-colors" />
              <span className="text-white/70 group-hover:text-white transition-colors">
                {contact.label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
