import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import DonateBlood from "@/pages/DonateBlood";
import RaiseFunds from "@/pages/RaiseFunds";
import MedicalEquipment from "@/pages/MedicalEquipment";
import SuccessStories from "@/pages/SuccessStories";
import Leaderboard from "@/pages/Leaderboard";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/donate-blood" component={DonateBlood} />
      <Route path="/raise-funds" component={RaiseFunds} />
      <Route path="/medical-equipment" component={MedicalEquipment} />
      <Route path="/success-stories" component={SuccessStories} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/about" component={About} />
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
