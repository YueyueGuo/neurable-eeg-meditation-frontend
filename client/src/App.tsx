import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Session from "@/pages/session";
import Summary from "@/pages/summary";
import History from "@/pages/history";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/session" component={Session}/>
      <Route path="/summary" component={Summary}/>
      <Route path="/history" component={History}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
