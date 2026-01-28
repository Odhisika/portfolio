'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const [positions, setPositions] = useState<{ left: string; top: string }[]>([]);

  useEffect(() => {
    // Generate random positions only on the client-side
    const newPositions = Array.from({ length: 50 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }));
    setPositions(newPositions);
  }, []); // Empty dependency array ensures this runs once after mount

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {positions.map((position, index) => (
        <motion.div
          key={index}
          className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
          style={{ left: position.left, top: position.top }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.3, 1, 0.3],
            transition: {
              repeat: Infinity,
              duration: 2 + index * 0.2,
              ease: 'easeInOut',
            },
          }}
        />
      ))}
    </div>
  );
}