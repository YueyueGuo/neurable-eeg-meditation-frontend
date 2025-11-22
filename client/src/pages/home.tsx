import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_deep_space_nebula_background_for_meditation.png";

export default function Home() {
  const [_, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="mb-4 bg-[#1C1611] rounded-full p-4">
          <img 
            src="/flo-logo.png" 
            alt="Flo" 
            className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-2xl"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white drop-shadow-lg">
          Flo
        </h1>
        
        <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
          Your meditation companion. Find your flow with real-time neurofeedback and mindful guidance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-8">
          <Button 
            size="lg" 
            onClick={() => setLocation("/session")}
            className="h-14 px-8 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all shadow-[0_0_30px_rgba(237,123,85,0.3)]"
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
