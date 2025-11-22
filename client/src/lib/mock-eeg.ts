import { useState, useEffect, useRef } from 'react';

export type FocusState = 'focused' | 'distracted' | 'neutral';

export interface EEGDataPoint {
  timestamp: number;
  focus: number;
  state: FocusState;
}

export function useEEGData(isRunning: boolean) {
  const [focusLevel, setFocusLevel] = useState(50);
  const [sessionData, setSessionData] = useState<EEGDataPoint[]>([]);
  const [message, setMessage] = useState("Calibrating sensors...");
  const [isCalibrating, setIsCalibrating] = useState(true);
  
  // Ref to keep track of the current trend (drifting up or down)
  const trendRef = useRef(0); 
  const lastStateRef = useRef<FocusState>('neutral');
  const calibrationTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Reset calibration when stopping
  useEffect(() => {
    if (!isRunning) {
      setIsCalibrating(true);
      setMessage("Calibrating sensors...");
      setFocusLevel(50);
      lastStateRef.current = 'neutral';
      if (calibrationTimerRef.current) clearTimeout(calibrationTimerRef.current);
    } else {
       // Start calibration sequence
       setMessage("Calibrating sensors... breathe normally.");
       calibrationTimerRef.current = setTimeout(() => {
           setIsCalibrating(false);
           setMessage("Baseline established. Let's start meditating.");
       }, 10000);
    }
    
    return () => {
        if (calibrationTimerRef.current) clearTimeout(calibrationTimerRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || isCalibrating) return;

    const interval = setInterval(() => {
      setFocusLevel((prev) => {
        // Simulate semi-realistic drift
        const momentum = trendRef.current;
        const nudge = (Math.random() - 0.5) * 10;
        
        let next = prev + nudge + momentum;
        
        // Change momentum occasionally
        if (Math.random() > 0.85) {
          trendRef.current = (Math.random() - 0.5) * 3;
        }

        // Clamp between 0 and 100
        if (next > 100) next = 100;
        if (next < 0) next = 0;
        
        // Determine state
        let currentState: FocusState = 'neutral';
        
        if (next > 70) {
            currentState = 'focused';
        } else if (next < 40) {
            currentState = 'distracted';
        }

        // State Transition Messages
        if (currentState !== lastStateRef.current) {
            if (currentState === 'distracted') {
                 setMessage("Your mind is wandering. Gently acknowledge the thought and return to your breath.");
            } else if (currentState === 'focused' && lastStateRef.current === 'neutral') {
                 setMessage("Excellent. You've returned to the present moment.");
            } else if (currentState === 'focused' && lastStateRef.current === 'focused') {
                 // Already focused, maybe sustained
            } else if (currentState === 'neutral' && lastStateRef.current === 'distracted') {
                 setMessage("Good. Re-centering...");
            }
            lastStateRef.current = currentState;
        }
        
        // Random reinforcement if state is stable
        if (Math.random() > 0.92) {
             if (currentState === 'focused') {
                 setMessage("You are in deep flow. Maintain this clarity.");
             } else if (currentState === 'neutral') {
                 setMessage("Steady breathing...");
             }
        }

        setSessionData(prevData => [
          ...prevData, 
          { timestamp: Date.now(), focus: next, state: currentState }
        ]);

        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isCalibrating]);

  return { focusLevel, sessionData, message, isCalibrating };
}
