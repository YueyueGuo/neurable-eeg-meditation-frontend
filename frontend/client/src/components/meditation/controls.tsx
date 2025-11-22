import { Button } from "@/components/ui/button";
import { Play, Pause, Square, CheckCircle } from "lucide-react";

interface ControlsProps {
  status: 'idle' | 'running' | 'paused' | 'completed';
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  onComplete: () => void;
}

export function Controls({ status, onStart, onPause, onStop, onComplete }: ControlsProps) {
  return (
    <div className="flex items-center gap-6 p-6 rounded-full glass">
      {status === 'idle' && (
         <Button 
            onClick={onStart} 
            size="lg" 
            className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 transition-all hover:scale-105"
            data-testid="button-start"
          >
            <Play className="h-8 w-8 fill-current ml-1" />
         </Button>
      )}

      {status === 'running' && (
        <>
          <Button 
            onClick={onPause} 
            variant="outline" 
            size="icon"
            className="h-14 w-14 rounded-full border-white/10 hover:bg-white/10"
            data-testid="button-pause"
          >
            <Pause className="h-6 w-6" />
          </Button>
          
          <Button 
            onClick={onComplete} 
            size="lg"
            className="h-16 w-16 rounded-full bg-emerald-500 hover:bg-emerald-600 hover:scale-105 transition-all"
             data-testid="button-complete"
          >
            <CheckCircle className="h-8 w-8" />
          </Button>
        </>
      )}

      {status === 'paused' && (
        <>
           <Button 
            onClick={onStart} 
            size="lg" 
            className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 hover:scale-105 transition-all"
            data-testid="button-resume"
          >
            <Play className="h-8 w-8 fill-current ml-1" />
         </Button>
         <Button 
            onClick={onStop} 
            variant="ghost"
            size="icon"
            className="h-12 w-12 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            data-testid="button-stop"
          >
            <Square className="h-5 w-5 fill-current" />
          </Button>
        </>
      )}
    </div>
  );
}
