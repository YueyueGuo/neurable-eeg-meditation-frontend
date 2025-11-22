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
  const [message, setMessage] = useState("Calibrate your breathing...");
  
  // Ref to keep track of the current trend (drifting up or down)
  const trendRef = useRef(0); 
  
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setFocusLevel((prev) => {
        // Simulate semi-realistic drift
        // Random nudge between -5 and 5, plus momentum
        const momentum = trendRef.current;
        const nudge = (Math.random() - 0.5) * 10;
        
        let next = prev + nudge + momentum;
        
        // Change momentum occasionally
        if (Math.random() > 0.8) {
          trendRef.current = (Math.random() - 0.5) * 2;
        }

        // Clamp between 0 and 100
        if (next > 100) next = 100;
        if (next < 0) next = 0;
        
        // Determine state
        let currentState: FocusState = 'neutral';
        let currentMsg = "";
        
        if (next > 70) {
            currentState = 'focused';
            if (Math.random() > 0.9) currentMsg = "You're doing great, stay in the zone.";
        } else if (next < 40) {
            currentState = 'distracted';
            if (Math.random() > 0.9) currentMsg = "Your mind is wandering. Gently bring it back.";
        } else {
            if (Math.random() > 0.95) currentMsg = "Breathe in... Breathe out...";
        }
        
        if (currentMsg) setMessage(currentMsg);

        setSessionData(prevData => [
          ...prevData, 
          { timestamp: Date.now(), focus: next, state: currentState }
        ]);

        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return { focusLevel, sessionData, message };
}
