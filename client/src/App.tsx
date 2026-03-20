import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import { useState } from "react";

import Home from "@/pages/Home";
import DonateBlood from "@/pages/DonateBlood";
import MedicalEquipment from "@/pages/MedicalEquipment";
import RaiseFunds from "@/pages/RaiseFunds";
import SuccessStories from "@/pages/SuccessStories";
import Leaderboard from "@/pages/Leaderboard";
import About from "@/pages/About";
import Profile from "@/pages/Profile";
import MyRewards from "@/pages/MyRewards";
import Ask from "@/pages/Ask";
import Dashboard from "@/pages/Dashboard";

interface User {
  id: string;
  username: string;
  email?: string;
  phone?: string;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/donate-blood" component={DonateBlood} />
      <Route path="/medical-equipment" component={MedicalEquipment} />
      <Route path="/raise-funds" component={RaiseFunds} />
      <Route path="/success-stories" component={SuccessStories} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/about" component={About} />
      <Route path="/profile" component={Profile} />
      <Route path="/my-rewards" component={MyRewards} />
      <Route path="/ask" component={Ask} />
      <Route path="/dashboard" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [, setLocation] = useLocation();

  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("cba_user");
    return stored ? JSON.parse(stored) : null;
  });

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleLoginSuccess = (userData: any) => {
    setUser(userData); 
    setIsLoginOpen(false); 
    setLocation("/profile");
  };

  const handleLogout = () => {
    localStorage.removeItem("cba_user");
    setUser(null);
    setLocation("/"); 
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Navbar 
          onLoginClick={() => setIsLoginOpen(true)} 
          user={user} 
          onLogout={handleLogout}
        />
        
        <main className="pt-16">
          <Router />
        </main>
        
        <LoginModal 
          isOpen={isLoginOpen} 
          onClose={() => setIsLoginOpen(false)} 
          onLoginSuccess={handleLoginSuccess}
        />
        
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}

export default App;