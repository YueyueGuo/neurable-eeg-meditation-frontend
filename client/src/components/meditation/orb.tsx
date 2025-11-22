import { motion } from "framer-motion";

interface OrbProps {
  focusLevel: number;
}

export function Orb({ focusLevel }: OrbProps) {
  // Warm color palette: Low focus (warm red/orange) -> High focus (warm peach/coral)
  // 0-100 scale
  
  let hue = 15; // Warm orange
  let saturation = 85;
  let lightness = 65;
  
  if (focusLevel < 50) {
    // Low focus: deeper warm oranges/reds
    hue = 10 + (focusLevel / 50) * 5; // 10 -> 15
    saturation = 90 - (focusLevel / 50) * 10; // 90 -> 80
    lightness = 55 + (focusLevel / 50) * 10; // 55 -> 65
  } else {
    // High focus: lighter peachy tones
    hue = 15 + ((focusLevel - 50) / 50) * 15; // 15 -> 30
    saturation = 80 + ((focusLevel - 50) / 50) * 5; // 80 -> 85
    lightness = 65 + ((focusLevel - 50) / 50) * 10; // 65 -> 75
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
