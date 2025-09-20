import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false); // 👈 mobile menu toggle state
  const { scrollY: motionScrollY } = useScroll();

  // Parallax transforms
  const headerY = useTransform(motionScrollY, [0, 300], [0, -50]);
  const logoScale = useTransform(motionScrollY, [0, 300], [1, 0.8]);
  const navOpacity = useTransform(motionScrollY, [0, 100], [1, 0.7]);
  const backgroundOpacity = useTransform(motionScrollY, [0, 200], [0, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate scroll progress
  const scrollProgress = Math.min(scrollY / 500, 1);
  const blurAmount = scrollProgress * 20;

  return (
    <>
      {/* Background blur */}
      <motion.div
        style={{ opacity: backgroundOpacity, y: headerY }}
        className="fixed top-0 w-full h-20 z-40 bg-gradient-to-r from-black/60 via-purple-900/40 to-black/60"
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          y: headerY,
          backdropFilter: `blur(${blurAmount}px)`,
        }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-black/70 border-b border-white/10 shadow-2xl shadow-purple-900/20"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-6">
          <div
            className={`flex justify-between items-center transition-all duration-500 ${
              isScrolled ? "py-3" : "py-6"
            }`}
          >
            {/* Logo */}
            <motion.div
              style={{ scale: logoScale, opacity: navOpacity }}
              whileHover={{
                scale: isScrolled ? 0.85 : 1.1,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.5 },
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-lg opacity-50 rounded-full" />
              <div
                className={`relative text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent transition-all duration-300 ${
                  isScrolled ? "text-xl" : "text-2xl"
                }`}
              >
                RabiyaAnsari
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              style={{ opacity: navOpacity }}
              className="hidden md:flex space-x-8"
            >
              {["Home", "About", "Projects", "Contact"].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: index * 0.1 + 0.3 },
                  }}
                  whileHover={{
                    scale: 1.1,
                    y: -2,
                    color: "#a855f7",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative font-medium transition-all duration-300 ${
                    isScrolled
                      ? "text-white/90 hover:text-purple-400"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </motion.div>

            {/* Mobile menu button */}
            <motion.button
              onClick={() => setMenuOpen(!menuOpen)} // 👈 toggle state
              style={{ opacity: navOpacity }}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <motion.div
                  animate={{
                    width: isScrolled ? "20px" : "24px",
                    rotate: scrollProgress * 45,
                  }}
                  className="h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"
                />
                <motion.div
                  animate={{
                    opacity: isScrolled ? 0.7 : 1,
                    width: isScrolled ? "16px" : "20px",
                  }}
                  className="h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"
                />
                <motion.div
                  animate={{
                    width: isScrolled ? "20px" : "24px",
                    rotate: scrollProgress * -45,
                  }}
                  className="h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"
                />
              </div>
            </motion.button>
          </div>

          {/* ✅ Mobile menu (toggle open/close) */}
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden mt-4 flex flex-col space-y-4 bg-black/80 p-6 rounded-xl border border-white/10"
            >
              {["Home", "About", "Projects", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)} // close menu on click
                  className="text-white/90 hover:text-purple-400 transition"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </nav>

        {/* Animated border */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{
            scaleX: isScrolled ? 1 : 0,
            opacity: isScrolled ? 1 : 0,
          }}
          transition={{ duration: 0.5 }}
          className="h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent origin-center"
        />
      </motion.header>

      {/* Scroll progress indicator */}
      <motion.div
        style={{
          scaleX: useTransform(
            motionScrollY,
            [0, document.body.scrollHeight - window.innerHeight],
            [0, 1]
          ),
        }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 origin-left z-50 shadow-lg shadow-purple-500/50"
      />
    </>
  );
};

export default Header;
