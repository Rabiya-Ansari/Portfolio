import React, { useRef } from 'react';
import { motion,useInView ,useScroll, useTransform,} from "framer-motion";
import { Code, Zap, Palette } from "lucide-react";
const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [800, 1600], [100, -100]);

  const skills = [
    { name: "Frontend", icon: Code, items: ["React", "Vue", "TypeScript", "Tailwind"] },
    { name: "Backend", icon: Zap, items: ["Node.js", "Python", "PostgreSQL", "MongoDB"] },
    { name: "Design", icon: Palette, items: ["Figma", "Adobe XD", "Photoshop", "Illustrator"] }
  ];

  return (
    <motion.section
      ref={ref}
      id="about"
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
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate developer with 5+ years of experience creating digital experiences 
            that combine beautiful design with powerful functionality. I love turning complex 
            problems into simple, elegant solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg mr-4">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{skill.name}</h3>
              </div>
              <div className="space-y-3">
                {skill.items.map((item) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 10 }}
                    className="text-white/70 hover:text-white transition-colors cursor-pointer"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};


export default About;
