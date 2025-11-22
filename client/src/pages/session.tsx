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
  const [status, setStatus] = useState<'calibrating' | 'idle' | 'running' | 'paused' | 'completed'>('calibrating');
  const [duration, setDuration] = useState(0); // in seconds
  
  // EEG Data Hook (only run simulation when running)
  const { focusLevel, sessionData, message } = useEEGData(status === 'running');

  // Calibration Logic
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (status === 'calibrating') {
        timeout = setTimeout(() => {
            setStatus('running');
        }, 5000);
    }
    return () => clearTimeout(timeout);
  }, [status]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'running') {
      interval = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    setStatus('completed');
    // In a real app, we'd pass data via context or state management
    // For this mock, we'll just navigate and assume the Summary page can grab "last session" or we pass via router state if we could
    // To keep it simple for this prototype, I'll just navigate with a query param or use local storage
    localStorage.setItem('lastSessionData', JSON.stringify(sessionData));
    localStorage.setItem('lastSessionDuration', duration.toString());
    setLocation('/summary');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20">
        <div className="text-sm font-medium text-muted-foreground font-mono uppercase tracking-widest flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${status === 'running' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
          {status === 'calibrating' ? 'Calibrating Sensors...' : 'Neurofeedback Active'}
        </div>
        <Button variant="ghost" size="icon" onClick={() => setLocation("/")}>
            <X className="w-6 h-6 text-muted-foreground" />
        </Button>
      </div>

      {/* Main Visualization */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full">
        <div className="mb-12 transition-all duration-1000">
            <Orb focusLevel={status === 'calibrating' ? 50 : focusLevel} />
        </div>

        {/* Feedback Text */}
        <div className="h-12 mb-8 text-center">
            <AnimatePresence mode="wait">
                {status === 'calibrating' ? (
                     <motion.p
                        key="calibrating"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-2xl font-medium text-white/80 font-display"
                    >
                        Establishing baseline... relax.
                    </motion.p>
                ) : (
                    <motion.p
                        key={message}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-2xl font-medium text-white/80 font-display"
                    >
                        {message}
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
      
        {/* Timer */}
        <div className="text-6xl font-mono font-light text-white/40 tracking-widest mb-12 tabular-nums">
          {formatTime(duration)}
        </div>

        {/* Controls */}
        {status !== 'calibrating' && (
            <Controls 
            status={status as any}
            onStart={() => setStatus('running')}
            onPause={() => setStatus('paused')}
            onStop={() => {
                setStatus('idle');
                setDuration(0);
            }}
            onComplete={handleComplete}
            />
        )}
      </div>
      
      {/* Focus Meter (Subtle Background Indicator) */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-destructive via-primary to-teal-400 transition-all duration-1000 ease-linear" style={{ width: `${focusLevel}%`, opacity: 0.5 }} />
    </div>
  );
}
