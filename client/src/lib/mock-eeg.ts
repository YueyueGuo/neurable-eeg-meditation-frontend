import { useState, useEffect, useRef } from 'react';

export type FocusState = 'focused' | 'distracted' | 'neutral';

export interface EEGDataPoint {
  timestamp: number;
  focus: number; // 0-1 scale (matching API format)
}

const FOCUS_THRESHOLD = 0.5; // Above this is "in zone"

export function useEEGData(isRunning: boolean) {
  const [focusLevel, setFocusLevel] = useState(0.5); // Now 0-1 scale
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
      setFocusLevel(0.5);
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
        // Simulate semi-realistic drift (now on 0-1 scale)
        const momentum = trendRef.current;
        const nudge = (Math.random() - 0.5) * 0.1; // Smaller nudge for 0-1 scale
        
        let next = prev + nudge + momentum;
        
        // Change momentum occasionally
        if (Math.random() > 0.85) {
          trendRef.current = (Math.random() - 0.5) * 0.03;
        }

        // Clamp between 0 and 1
        if (next > 1) next = 1;
        if (next < 0) next = 0;
        
        // Determine state using new threshold
        let currentState: FocusState = 'neutral';
        
        if (next > 0.7) {
            currentState = 'focused';
        } else if (next < 0.4) {
            currentState = 'distracted';
        }

        // State Transition Messages
        if (currentState !== lastStateRef.current) {
            if (currentState === 'distracted') {
                 setMessage("Your mind is wandering. Gently acknowledge the thought and return to your breath.");
            } else if (currentState === 'focused' && lastStateRef.current === 'neutral') {
                 setMessage("Excellent. You've returned to the present moment.");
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
          { timestamp: Date.now() / 1000, focus: next } // Unix timestamp in seconds
        ]);

        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isCalibrating]);

  return { focusLevel, sessionData, message, isCalibrating };
}

// Helper to calculate stats from session data
export function calculateSessionStats(data: EEGDataPoint[], duration: number) {
  if (data.length === 0) {
    return { averageFocus: 0, timeInZone: 0, zonePercentage: 0 };
  }

  const averageFocus = data.reduce((acc, curr) => acc + (curr.focus || 0), 0) / data.length;
  const timeInZone = data.filter(d => d.focus !== null && d.focus > FOCUS_THRESHOLD).length;
  const zonePercentage = Math.round((timeInZone / data.length) * 100);

  return {
    averageFocus: Math.round(averageFocus * 100), // Convert to percentage for display
    timeInZone,
    zonePercentage
  };
}
