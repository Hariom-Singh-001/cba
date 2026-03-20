import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Ticket, Copy, Check, ArrowLeft, Star } from "lucide-react";
import { useLocation } from "wouter";
import ParticleBackground from '@/components/ParticleBackground';

const REWARDS = [
  { id: 1, title: "Free Health Checkup", description: "Get a complimentary full body checkup at City Hospital.", code: "HEALTH2025", type: "voucher", expiry: "Valid until Dec 31, 2025" },
  { id: 2, title: "10% Off Pharmacy", description: "Flat 10% discount on all medicines at Apollo Pharmacy.", code: "MEDS10", type: "voucher", expiry: "Valid until Mar 31, 2025" },
  { id: 3, title: "Community Hero Badge", description: "Exclusive digital badge to display on your profile.", type: "perk", expiry: "Lifetime Validity" },
  { id: 4, title: "Priority Request Support", description: "Get priority assistance for your urgent blood requests.", type: "perk", expiry: "Valid for 1 year" }
];

export default function MyRewards() {
  const [user, setUser] = useState<any>(null);
  const [, setLocation] = useLocation();
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("cba_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("cba_user");
    window.location.href = "/";
  };

  const copyToClipboard = (code: string, id: number) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen text-white">
      <ParticleBackground />
      <Navbar onLoginClick={() => {}} user={user} onLogout={handleLogout} />

      <main className="relative z-10 pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <Button variant="ghost" onClick={() => setLocation("/profile")} className="pl-0 text-gray-400 hover:bg-white/5 hover:text-primary transition-all rounded-xl px-4">
              <ArrowLeft className="h-5 w-5 mr-2" /> Back to Profile
            </Button>
          </div>

          <div className="mb-12 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold flex items-center justify-center md:justify-start gap-4 mb-4 text-white">
              <Gift className="h-12 w-12 text-primary drop-shadow-[0_0_10px_rgba(var(--primary),0.5)]" /> My Rewards
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
              Perks and vouchers you've earned by making a difference in the CBA community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REWARDS.map((reward) => (
              <Card key={reward.id} className="p-8 bg-white/5 border-white/10 backdrop-blur-xl hover:border-primary/50 transition-all duration-300 flex flex-col justify-between shadow-2xl group border-l-4 border-l-primary/30">
                <div>
                  <div className="flex items-start justify-between mb-8">
                    <div className={`p-4 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-colors shadow-inner ${reward.type === 'voucher' ? 'text-purple-400' : 'text-yellow-400'}`}>
                      {reward.type === 'voucher' ? <Ticket className="h-7 w-7" /> : <Star className="h-7 w-7" />}
                    </div>
                    <span className="text-[10px] font-bold px-3 py-1 bg-white/5 text-gray-400 rounded-full border border-white/5 uppercase tracking-widest font-mono">
                      {reward.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{reward.title}</h3>
                  <p className="text-gray-400 mb-8 leading-relaxed font-medium">{reward.description}</p>
                </div>

                <div className="space-y-6">
                  {reward.code ? (
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-dashed border-primary/30 group-hover:border-primary/50 transition-colors">
                      <div className="flex-1">
                        <p className="text-[10px] text-gray-500 mb-1 uppercase font-bold tracking-widest">Voucher Code</p>
                        <code className="font-mono font-bold text-xl text-primary tracking-widest">{reward.code}</code>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => copyToClipboard(reward.code!, reward.id)}
                        className="h-12 w-12 rounded-xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all"
                      >
                        {copiedId === reward.id ? <Check className="h-5 w-5 text-green-400" /> : <Copy className="h-5 w-5 text-gray-400" />}
                      </Button>
                    </div>
                  ) : (
                    <div className="p-4 bg-green-400/10 rounded-2xl border border-green-400/20 text-green-400 text-sm font-bold flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                        <Check className="h-4 w-4" /> Active on your account
                    </div>
                  )}
                  <p className="text-[10px] text-gray-600 text-right font-bold uppercase tracking-widest">{reward.expiry}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}