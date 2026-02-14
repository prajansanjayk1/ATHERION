'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const title = "Structure. Scale.";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white pt-20">
      {/* Parallax Background Blobs */}
      <motion.div 
        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] pointer-events-none"
        animate={{ x: mousePosition.x * -2, y: mousePosition.y * -2 }}
        transition={{ type: 'spring', damping: 50 }}
      />
      <motion.div 
        className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"
        animate={{ x: mousePosition.x * 2, y: mousePosition.y * 2 }}
        transition={{ type: 'spring', damping: 50 }}
      />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          <motion.span 
            variants={letterVariants}
            className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8 backdrop-blur-md text-gray-300 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Elevate Your Digital Presence
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
            {title.split("").map((char, index) => (
              <motion.span key={index} variants={letterVariants}>
                {char}
              </motion.span>
            ))}
            <br />
            <motion.span 
              variants={letterVariants}
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse relative inline-block"
            >
              Success.
              <span className="absolute inset-0 bg-transparent blur-xl bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 opacity-50" />
            </motion.span>
          </h1>

          <motion.p 
            variants={letterVariants}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            We build high-performance digital systems that drive real growth using cutting-edge automation and scalable web solutions.
          </motion.p>
          
          <motion.div 
            variants={letterVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg transition-all relative overflow-hidden group"
            >
              <span className="relative z-10">Start Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              href="#services"
              className="glass-panel px-8 py-4 rounded-full font-bold text-lg text-white transition-all hover:border-white/30"
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none mix-blend-overlay" />
    </section>
  );
};

export default Hero;
