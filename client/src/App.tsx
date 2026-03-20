import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import { useState } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";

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

function AppContent() {
  const { user, logout, isLoginOpen, setIsLoginOpen } = useAuth();
  const [, setLocation] = useLocation();

  const handleLoginSuccess = () => {
    setLocation("/profile");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <Navbar 
        onLoginClick={() => setIsLoginOpen(true)} 
        user={user as any} 
        onLogout={logout}
      />
      
      <main>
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
      </main>
      
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
      
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;