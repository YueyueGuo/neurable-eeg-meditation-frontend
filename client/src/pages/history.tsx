import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Brain, Clock, TrendingUp, Calendar } from "lucide-react";
import type { Session } from "@shared/schema";
import { format } from "date-fns";

export default function History() {
  const [_, setLocation] = useLocation();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await fetch('/api/sessions');
        const data = await response.json();
        setSessions(data);
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const totalSessions = sessions.length;
  const avgFocusOverall = sessions.length 
    ? Math.round(sessions.reduce((acc, s) => acc + s.averageFocus, 0) / sessions.length)
    : 0;
  const totalMinutes = Math.floor(sessions.reduce((acc, s) => acc + s.duration, 0) / 60);

  return (
    <div className="min-h-screen w-full bg-background p-6 md:p-12 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setLocation("/")} className="gap-2" data-testid="button-back-home">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Button>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-white">Meditation History</h1>
          <p className="text-muted-foreground">Your journey to mindfulness</p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Sessions</CardTitle>
              <Calendar className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white" data-testid="text-total-sessions">{totalSessions}</div>
              <p className="text-xs text-muted-foreground mt-1">Completed meditations</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Focus</CardTitle>
              <Brain className="w-4 h-4 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white" data-testid="text-avg-focus">{avgFocusOverall}%</div>
              <p className="text-xs text-muted-foreground mt-1">Across all sessions</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Time</CardTitle>
              <Clock className="w-4 h-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white" data-testid="text-total-time">{totalMinutes}m</div>
              <p className="text-xs text-muted-foreground mt-1">In meditation</p>
            </CardContent>
          </Card>
        </div>

        {/* Session List */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading sessions...</div>
            ) : sessions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No sessions yet. Start your first meditation!
              </div>
            ) : (
              <div className="space-y-3">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                    data-testid={`session-${session.id}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-sm font-medium text-white">
                          {format(new Date(session.completedAt), 'MMM d, yyyy • h:mm a')}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {Math.floor(session.duration / 60)}m {session.duration % 60}s
                        </div>
                        <div className="flex items-center gap-1">
                          <Brain className="w-3 h-3" />
                          {session.averageFocus}% avg
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {Math.round((session.timeInZone / session.duration) * 100)}% in zone
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
