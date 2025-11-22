import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, History, Zap, Brain } from "lucide-react";
import type { EEGDataPoint } from "@/lib/mock-eeg";

export default function Summary() {
  const [_, setLocation] = useLocation();
  const [data, setData] = useState<EEGDataPoint[]>([]);
  const [duration, setDuration] = useState(0);
  const [isSaving, setIsSaving] = useState(true);

  useEffect(() => {
    const storedData = localStorage.getItem('lastSessionData');
    const storedDuration = localStorage.getItem('lastSessionDuration');
    
    if (storedData) setData(JSON.parse(storedData));
    if (storedDuration) setDuration(parseInt(storedDuration));

    // Save to backend
    const saveSession = async () => {
      if (!storedData || !storedDuration) {
        setIsSaving(false);
        return;
      }

      const parsedData = JSON.parse(storedData);
      const averageFocus = parsedData.length 
        ? Math.round(parsedData.reduce((acc: number, curr: EEGDataPoint) => acc + curr.focus, 0) / parsedData.length) 
        : 0;
      const timeInZone = parsedData.filter((d: EEGDataPoint) => d.focus > 70).length;

      try {
        await fetch('/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            duration: parseInt(storedDuration),
            averageFocus,
            timeInZone,
            focusData: parsedData
          })
        });
      } catch (error) {
        console.error('Failed to save session:', error);
      } finally {
        setIsSaving(false);
      }
    };

    saveSession();
  }, []);

  // Calculate Stats
  const averageFocus = data.length ? Math.round(data.reduce((acc, curr) => acc + curr.focus, 0) / data.length) : 0;
  const timeInZone = data.filter(d => d.focus > 70).length;
  const zonePercentage = data.length ? Math.round((timeInZone / data.length) * 100) : 0;

  // Format for Chart
  const chartData = data.map((d, i) => ({
    time: new Date(d.timestamp).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' }),
    focus: Math.round(d.focus),
  }));

  return (
    <div className="min-h-screen w-full bg-background p-6 md:p-12 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setLocation("/")} className="gap-2" data-testid="button-back-home">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setLocation("/history")} className="gap-2" data-testid="button-view-history">
              <History className="w-4 h-4" /> View History
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-white">Session Summary</h1>
          <p className="text-muted-foreground">
            {isSaving ? 'Saving your session...' : 'Your meditation session has been saved.'}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm" data-testid="card-average-focus">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Focus</CardTitle>
              <Brain className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white" data-testid="text-average-focus">{averageFocus}%</div>
              <p className="text-xs text-muted-foreground mt-1">Overall mental clarity</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm" data-testid="card-time-in-zone">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Time in Zone</CardTitle>
              <Zap className="w-4 h-4 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white" data-testid="text-zone-percentage">{zonePercentage}%</div>
              <p className="text-xs text-muted-foreground mt-1">Percentage of time above 70% focus</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm" data-testid="card-duration">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Duration</CardTitle>
              <div className="w-4 h-4 rounded-full bg-white/20" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white" data-testid="text-duration">{Math.floor(duration / 60)}m {duration % 60}s</div>
              <p className="text-xs text-muted-foreground mt-1">Total session length</p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Focus Flow</CardTitle>
          </CardHeader>
          <CardContent className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(263, 70%, 50%)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(263, 70%, 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis 
                    dataKey="time" 
                    stroke="rgba(255,255,255,0.3)" 
                    tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 12}}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis 
                    stroke="rgba(255,255,255,0.3)" 
                    tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 12}}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 100]}
                />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                />
                <Area 
                    type="monotone" 
                    dataKey="focus" 
                    stroke="hsl(263, 70%, 50%)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorFocus)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
