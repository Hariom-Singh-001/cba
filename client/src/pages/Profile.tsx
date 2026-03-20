import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { User, Mail, Phone, Droplet, Heart, LogOut, Gift, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import ParticleBackground from '@/components/ParticleBackground';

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
    <div className="min-h-screen text-white">
      <ParticleBackground />
      <Navbar onLoginClick={() => {}} user={user} onLogout={handleLogout} />
      
      <main className="relative z-10 pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-6 mb-10 p-6 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl">
            <div className="h-24 w-24 bg-primary/20 rounded-2xl flex items-center justify-center border-2 border-primary/30 shadow-[0_0_20px_rgba(var(--primary),0.3)]">
              <User className="h-12 w-12 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold capitalize text-white mb-1">{user.username}</h1>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20 uppercase tracking-widest">Community Hero</span>
                <span className="text-gray-400 font-medium">• {user.points || 0} Points</span>
              </div>
            </div>
          </div>

          <div className="grid gap-8">
            <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl shadow-xl">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white">
                <User className="h-6 w-6 text-primary" /> Personal Information
              </h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Address</label>
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 text-gray-300">
                      <Mail className="h-5 w-5 opacity-40 text-primary" />
                      <span className="font-medium">{user.email || "No email provided"}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone Number</label>
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 text-gray-300">
                      <Phone className="h-5 w-5 opacity-40 text-primary" />
                      <span className="font-medium">{user.phone || "No phone provided"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl shadow-xl border-l-4 border-l-red-500 hover:border-red-500/50 transition-all group">
                 <h3 className="font-bold mb-4 flex items-center gap-3 text-red-400">
                   <Droplet className="h-6 w-6 group-hover:scale-110 transition-transform" /> Blood Donations
                 </h3>
                 <p className="text-5xl font-extrabold text-white mb-2 tracking-tight">{stats.donationCount}</p>
                 <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Lives impacted by your donations</p>
               </Card>
               <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl shadow-xl border-l-4 border-l-green-500 hover:border-green-500/50 transition-all group">
                 <h3 className="font-bold mb-4 flex items-center gap-3 text-green-400">
                   <Heart className="h-6 w-6 group-hover:scale-110 transition-transform" /> Campaigns Started
                 </h3>
                 <p className="text-5xl font-extrabold text-white mb-2 tracking-tight">{stats.campaignCount}</p>
                 <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Fundraising initiatives launched</p>
               </Card>
            </div>

            <Button 
                onClick={() => setLocation("/my-rewards")}
                className="w-full py-8 text-xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 text-white shadow-2xl shadow-purple-900/20 transition-all rounded-2xl group border-none"
            >
                <Gift className="mr-4 h-7 w-7 group-hover:rotate-12 transition-transform" /> 
                View My Rewards & Perks
                <ChevronRight className="ml-auto h-6 w-6 opacity-50 group-hover:translate-x-1 transition-transform" />
            </Button>

            <div className="flex justify-center mt-6 pb-12">
                <Button variant="ghost" className="text-gray-500 hover:text-red-400 hover:bg-red-400/5 font-bold transition-colors" onClick={handleLogout}>
                   <LogOut className="mr-2 h-5 w-5" /> Sign Out
                </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}