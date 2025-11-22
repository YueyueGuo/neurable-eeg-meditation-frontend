import { motion } from "framer-motion";

interface OrbProps {
  focusLevel: number;
}

export function Orb({ focusLevel }: OrbProps) {
  // Interpolate values based on focus level for smooth transitions
  // Focus: 0 -> 100
  
  // Hue: 0 (Red/Orange) -> 100 (Blue/Cyan)
  // We want roughly: 20 (Orange) -> 263 (Purple) -> 190 (Cyan)
  // Let's map it simply:
  // 0-50: 20 -> 263
  // 50-100: 263 -> 190
  
  let hue = 263;
  if (focusLevel < 50) {
      hue = 20 + (focusLevel / 50) * (263 - 20);
  } else {
      hue = 263 + ((focusLevel - 50) / 50) * (190 - 263); // 263 down to 190
  }

  // Scale: 0.8 -> 1.2
  const baseScale = 0.8 + (focusLevel / 100) * 0.4;
  
  const color = `hsl(${hue}, 80%, 60%)`;
  
  // Breathing speed: Fast (stressed) -> Slow (relaxed)
  // 0 -> 2s
  // 100 -> 6s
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
          // Using separate transitions for different properties can help smoothness
          scale: { duration: duration, repeat: Infinity, ease: "easeInOut" },
          backgroundColor: { duration: 1 }, // Smooth color transition over 1s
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
