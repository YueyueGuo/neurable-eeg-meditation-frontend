import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Orb } from "@/components/meditation/orb";
import { Controls } from "@/components/meditation/controls";
import { useEEGData } from "@/lib/mock-eeg";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Session() {
  const [_, setLocation] = useLocation();
  // Default to 'running' immediately so the hook starts its 10s calibration logic
  const [status, setStatus] = useState<'idle' | 'running' | 'paused' | 'completed'>('running');
  const [duration, setDuration] = useState(0); // in seconds
  
  // EEG Data Hook - it now handles calibration internally based on isRunning
  const { focusLevel, sessionData, message, isCalibrating } = useEEGData(status === 'running');

  // Timer logic - only count when running AND not calibrating
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'running' && !isCalibrating) {
      interval = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status, isCalibrating]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    setStatus('completed');
    localStorage.setItem('lastSessionData', JSON.stringify(sessionData));
    localStorage.setItem('lastSessionDuration', duration.toString());
    setLocation('/summary');
  };

  // Start flow: Idle -> Running (Hook handles calibration)
  const handleStart = () => {
      setStatus('running');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20">
        <div className="text-sm font-medium text-muted-foreground font-mono uppercase tracking-widest flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${status === 'running' && !isCalibrating ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
          {isCalibrating && status === 'running' ? 'Calibrating Sensors...' : 'Neurofeedback Active'}
        </div>
        <Button variant="ghost" size="icon" onClick={() => setLocation("/")}>
            <X className="w-6 h-6 text-muted-foreground" />
        </Button>
      </div>

      {/* Main Visualization */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full pt-16">
        {/* Feedback Text */}
        <div className="h-24 mb-8 md:mb-4 text-center px-4 max-w-2xl flex items-center justify-center">
            <AnimatePresence mode="wait">
                <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-2xl md:text-3xl font-medium text-white/90 font-display leading-relaxed"
                >
                    {message}
                </motion.p>
            </AnimatePresence>
        </div>

        <div className="mb-8 md:mb-6 transition-all duration-1000">
            <Orb focusLevel={isCalibrating ? 50 : focusLevel} />
        </div>
      
        {/* Timer */}
        <div className={`text-6xl font-mono font-light text-white/40 tracking-widest mb-8 md:mb-6 tabular-nums transition-opacity duration-500 ${isCalibrating ? 'opacity-0' : 'opacity-100'}`}>
          {formatTime(duration)}
        </div>

        {/* Controls */}
        {!isCalibrating && (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <Controls 
                    status={status}
                    onStart={handleStart}
                    onPause={() => setStatus('paused')}
                    onStop={() => {
                        setStatus('idle');
                        setDuration(0);
                    }}
                    onComplete={handleComplete}
                />
            </motion.div>
        )}
      </div>
      
      {/* Focus Meter (Subtle Background Indicator) */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-destructive via-primary to-teal-400 transition-all duration-1000 ease-linear" style={{ width: `${focusLevel}%`, opacity: isCalibrating ? 0 : 0.5 }} />
    </div>
  );
}
