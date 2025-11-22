import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface OrbProps {
  focusLevel: number;
}

export function Orb({ focusLevel }: OrbProps) {
  // Map focus level to visual properties
  // High focus (100) -> Blue/Teal, Large, Steady
  // Low focus (0) -> Purple/Red, Smaller, Erratic

  const [color, setColor] = useState("hsl(263, 70%, 50%)"); // Primary purple
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (focusLevel > 70) {
      // Focused: Calm Blue/Cyan
      setColor("hsl(190, 90%, 50%)");
      setScale(1.2);
    } else if (focusLevel < 40) {
      // Distracted: Warm/Orange
      setColor("hsl(20, 80%, 60%)");
      setScale(0.9);
    } else {
      // Neutral: Primary Purple
      setColor("hsl(263, 70%, 50%)");
      setScale(1);
    }
  }, [focusLevel]);

  return (
    <div className="relative flex items-center justify-center w-96 h-96 orb-container">
      {/* Core Orb */}
      <motion.div
        className="absolute w-48 h-48 rounded-full blur-xl"
        animate={{
          scale: [scale, scale * 1.1, scale],
          backgroundColor: color,
          opacity: [0.6, 0.8, 0.6],
        }}
        transition={{
          duration: focusLevel > 70 ? 6 : 3, // Slower breathing when focused
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Outer Glow */}
      <motion.div
        className="absolute w-64 h-64 rounded-full blur-3xl opacity-30"
        animate={{
          scale: [scale * 1.1, scale * 1.3, scale * 1.1],
          backgroundColor: color,
        }}
        transition={{
          duration: focusLevel > 70 ? 8 : 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Particle Ring (Mocking "Neural Activity") */}
      <motion.div
        className="absolute w-80 h-80 rounded-full border border-white/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
       <motion.div
        className="absolute w-72 h-72 rounded-full border border-white/5 border-dashed"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
