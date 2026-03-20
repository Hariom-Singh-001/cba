import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Ticket, Copy, Check, ArrowLeft, Star } from "lucide-react";
import { useLocation } from "wouter";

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
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => {}} user={user} onLogout={handleLogout} />

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={() => setLocation("/profile")} className="pl-0 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="h-5 w-5 mr-2" /> Back to Profile
            </Button>
          </div>

          <div className="mb-8">
            <h1 className="text-4xl font-bold flex items-center gap-3 mb-2">
              <Gift className="h-10 w-10 text-primary" /> My Rewards
            </h1>
            <p className="text-xl text-muted-foreground">
              Perks and vouchers you've earned by making a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REWARDS.map((reward) => (
              <Card key={reward.id} className="p-6 flex flex-col justify-between hover:shadow-lg transition-all border-l-4 border-l-primary/50">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-full ${reward.type === 'voucher' ? 'bg-purple-100 text-purple-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      {reward.type === 'voucher' ? <Ticket className="h-6 w-6" /> : <Star className="h-6 w-6" />}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-secondary rounded-full uppercase tracking-wider text-muted-foreground">
                      {reward.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{reward.title}</h3>
                  <p className="text-muted-foreground mb-6">{reward.description}</p>
                </div>

                <div className="space-y-4">
                  {reward.code ? (
                    <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-lg border border-dashed border-primary/40">
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">Voucher Code</p>
                        <code className="font-mono font-bold text-lg text-primary tracking-wide">{reward.code}</code>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => copyToClipboard(reward.code!, reward.id)}
                        className="h-10 w-10"
                      >
                        {copiedId === reward.id ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                      </Button>
                    </div>
                  ) : (
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200 text-green-700 text-sm font-medium flex items-center gap-2">
                        <Check className="h-4 w-4" /> Active on your account
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground text-right">{reward.expiry}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}