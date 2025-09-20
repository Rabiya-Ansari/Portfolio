import React from "react";
import { motion} from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-8 bg-gradient-to-r from-purple-900 to-pink-900 text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-white/80"
      >
        © 2024 John Doe. Built with React, Tailwind CSS, and Framer Motion.
      </motion.p>
    </footer>
  );
};

export default Footer;
