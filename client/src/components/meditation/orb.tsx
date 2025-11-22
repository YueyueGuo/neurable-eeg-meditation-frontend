import { motion } from "framer-motion";

interface OrbProps {
  focusLevel: number;
  isCalibrating?: boolean;
}

export function Orb({ focusLevel, isCalibrating = false }: OrbProps) {
  // Fixed parameters for calibration state
  if (isCalibrating) {
    const color = 'hsl(300, 70%, 70%)'; // Light magenta
    const baseScale = 1.0;
    const duration = 4;

    return (
      <div className="relative flex items-center justify-center w-96 h-96 orb-container">
        <motion.div
          className="absolute w-48 h-48 rounded-full blur-xl"
          animate={{
            scale: [baseScale, baseScale * 1.1, baseScale],
            backgroundColor: color,
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full blur-3xl opacity-30"
          animate={{
            scale: [baseScale * 1.1, baseScale * 1.3, baseScale * 1.1],
            backgroundColor: color,
          }}
          transition={{
            duration: duration * 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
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
  
  // State-based colors for meditation (with hysteresis around threshold)
  let hue: number;
  let saturation: number;
  let lightness: number;
  
  if (focusLevel < 48) {
    // Orange for distracted/low focus
    hue = 20;
    saturation = 85;
    lightness = 60;
  } else if (focusLevel > 52) {
    // Greenish blue for focused
    hue = 180;
    saturation = 70;
    lightness = 60;
  } else {
    // Transition zone - blend between orange and cyan
    const blend = (focusLevel - 48) / 4; // 0 to 1
    hue = 20 + blend * (180 - 20);
    saturation = 85 - blend * (85 - 70);
    lightness = 60;
  }

  const baseScale = 0.8 + (focusLevel / 100) * 0.4;
  const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  const duration = 2 + (focusLevel / 100) * 4;

  return (
    <div className="relative flex items-center justify-center w-96 h-96 orb-container">
      {/* Core Orb */}
      <motion.div
        className="absolute w-48 h-48 rounded-full blur-xl"
        animate={{
          scale: [baseScale, baseScale * 1.1, baseScale],
          backgroundColor: color,
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "easeInOut",
          scale: { duration: duration, repeat: Infinity, ease: "easeInOut" },
          backgroundColor: { duration: 1 },
          opacity: { duration: duration, repeat: Infinity, ease: "easeInOut" }
        }}
      />
      
      {/* Outer Glow */}
      <motion.div
        className="absolute w-64 h-64 rounded-full blur-3xl opacity-30"
        animate={{
          scale: [baseScale * 1.1, baseScale * 1.3, baseScale * 1.1],
          backgroundColor: color,
        }}
        transition={{
          duration: duration * 1.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
          backgroundColor: { duration: 1 }
        }}
      />

      {/* Particle Ring */}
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
