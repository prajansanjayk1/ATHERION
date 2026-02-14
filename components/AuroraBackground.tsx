'use client';

import { motion } from 'framer-motion';

const AuroraBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-black">
        <motion.div
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-30"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear",
          }}
        >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(76,29,149,0.3),transparent_50%)] blur-[100px]" />
            <div className="absolute top-[20%] left-[20%] w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.3),transparent_50%)] blur-[100px]" />
            <div className="absolute top-[-20%] left-[-20%] w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.2),transparent_50%)] blur-[100px]" />
        </motion.div>
        
        <motion.div
            className="absolute top-0 left-0 w-full h-full opacity-20"
            animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
            }}
            style={{
                backgroundImage: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
                backgroundSize: '100% 100%',
            }}
        />
      </div>
    </div>
  );
};

export default AuroraBackground;
