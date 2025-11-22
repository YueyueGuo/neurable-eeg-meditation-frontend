import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { BrainCircuit, ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_deep_space_nebula_background_for_meditation.png";

export default function Home() {
  const [_, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
          <BrainCircuit className="w-12 h-12 text-primary" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white drop-shadow-lg">
          MindStream
        </h1>
        
        <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
          Your real-time neurofeedback meditation companion. Connect your focus, visualize your mind, and find your flow state.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-8">
          <Button 
            size="lg" 
            onClick={() => setLocation("/session")}
            className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-white/90 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            data-testid="button-start-session"
          >
            Start Session <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {/* Footer Mock */}
      <div className="absolute bottom-8 text-sm text-white/20">
        Simulated EEG Connection • v1.0.0
      </div>
    </div>
  );
}
