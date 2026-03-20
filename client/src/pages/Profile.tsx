import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { User, Mail, Phone, Droplet, Heart, LogOut, Gift, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({ donationCount: 0, campaignCount: 0 });
  const [, setLocation] = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("cba_user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchStats(parsedUser.id);
    } else {
      setLocation("/"); 
    }
  }, [setLocation]);

  const fetchStats = async (userId: string) => {
    try {
      const response = await fetch(`/api/user/stats/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("cba_user");
    window.location.href = "/";
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => {}} user={user} onLogout={handleLogout} />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary">
              <User className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold capitalize">{user.username}</h1>
              <p className="text-muted-foreground">Community Hero • {user.points || 0} Points</p>
            </div>
          </div>

          <div className="grid gap-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <User className="h-5 w-5" /> Personal Information
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                    <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-md border border-border">
                      <Mail className="h-4 w-4 opacity-50" />
                      {user.email || "No email provided"}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
                    <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-md border border-border">
                      <Phone className="h-4 w-4 opacity-50" />
                      {user.phone || "No phone provided"}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="p-6 border-l-4 border-l-red-500 bg-red-500/5">
                 <h3 className="font-semibold mb-2 flex items-center gap-2 text-red-700">
                   <Droplet className="h-5 w-5" /> Blood Donations
                 </h3>
                 <p className="text-3xl font-bold">{stats.donationCount}</p>
                 <p className="text-xs text-muted-foreground">Lives impacted by your donations</p>
               </Card>
               <Card className="p-6 border-l-4 border-l-green-500 bg-green-500/5">
                 <h3 className="font-semibold mb-2 flex items-center gap-2 text-green-700">
                   <Heart className="h-5 w-5" /> Campaigns Started
                 </h3>
                 <p className="text-3xl font-bold">{stats.campaignCount}</p>
                 <p className="text-xs text-muted-foreground">Fundraising initiatives launched</p>
               </Card>
            </div>

            <Button 
                onClick={() => setLocation("/my-rewards")}
                className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-md transition-all"
            >
                <Gift className="mr-3 h-6 w-6" /> 
                View My Rewards & Perks
                <ChevronRight className="ml-auto h-5 w-5 opacity-70" />
            </Button>

            <div className="flex justify-end mt-4">
                <Button variant="ghost" className="text-muted-foreground hover:text-destructive" onClick={handleLogout}>
                   <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}