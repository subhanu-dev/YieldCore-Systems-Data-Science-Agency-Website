import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-primary z-50 flex flex-col items-center justify-center">
      {/* Background elements */}
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-accent opacity-5 blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.08, 0.05] 
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-cta opacity-5 blur-3xl -translate-x-20 translate-y-20"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.05, 0.08, 0.05] 
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5 
        }}
      />

      {/* Logo and animation container */}
      <div className="relative z-10">
        {/* Pulsing rings */}
        <motion.div
          className="absolute inset-0 rounded-full border border-cta/20"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute inset-0 rounded-full border border-accent/30"
          animate={{ 
            scale: [1, 1.8, 1],
            opacity: [0.3, 0, 0.3]
          }}
          transition={{
            duration: 2.5,
            delay: 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Main circular loader */}
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Spinning gradient circle */}
          <motion.div 
            className="absolute w-full h-full rounded-full"
            style={{
              background: `conic-gradient(from 0deg, #34C88B, #34C88B, transparent)`,
              backgroundSize: '100% 100%'
            }}
            animate={{ rotate: 360 }}
            transition={{ 
              duration: 2,
              repeat: Infinity, 
              ease: "linear"
            }}
          />
          
          {/* Inner circle with bg */}
          <div className="absolute w-36 h-36 rounded-full bg-primary flex items-center justify-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-background">
                Yield<span className="text-cta">core</span>
              </div>
              <div className="text-xs tracking-widest text-subtext mt-1">SYSTEMS</div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="relative mt-12 w-56">
        <div className="h-1 bg-background/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cta to-accent"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
        </div>
        
        {/* Loading text */}
        <motion.p 
          className="absolute text-subtext text-sm mt-3 left-1/2 transform -translate-x-1/2"
          animate={{ 
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Initializing...
        </motion.p>
      </div>
    </div>
  );
};

export default Loader;
