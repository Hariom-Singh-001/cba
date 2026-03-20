import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Shield, Gift, Lock, Zap } from "lucide-react";
import { useLocation } from "wouter";

export default function Rewards() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/");
    return null;
  }

  // REAL DATA from the User Profile 🚀
  const currentPoints = user.points || 0; // Fetches from database
  
  // Simple Level Logic: Level up every 200 points
  const currentLevel = Math.floor(currentPoints / 200) + 1;
  const nextLevelPoints = currentLevel * 200;
  const pointsNeeded = nextLevelPoints - currentPoints;
  const progress = ((currentPoints % 200) / 200) * 100;

  const badges = [
    { name: "First Drop", icon: <Zap className="h-6 w-6" />, description: "Donated blood for the first time", unlocked: true },
    { name: "Community Hero", icon: <Shield className="h-6 w-6" />, description: "Completed profile verification", unlocked: true },
    { name: "Life Saver", icon: <Trophy className="h-6 w-6" />, description: "5 Donations Milestone", unlocked: false },
    { name: "Campaign Leader", icon: <Star className="h-6 w-6" />, description: "Started your first campaign", unlocked: false },
  ];

  const perks = [
    { title: "Free Health Checkup", cost: 100, description: "Redeem for a basic body checkup at partner clinics." },
    { title: "Movie Ticket Voucher", cost: 300, description: "Get 50% off on your next movie booking." },
    { title: "Coffee on Us", cost: 50, description: "A free cappuccino at Starbucks." },
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* --- HEADER: LEVEL & POINTS --- */}
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <h1 className="text-4xl font-extrabold tracking-tight text-primary">
            Rewards & Achievements
          </h1>
          <p className="text-muted-foreground text-lg">
            Your kindness has value. Earn points and unlock real-world rewards.
          </p>
        </div>

        {/* --- LEVEL PROGRESS CARD --- */}
        <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-primary/20 shadow-2xl">
          <CardContent className="p-8">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Level {currentLevel}: Hero</h2>
                <p className="text-gray-400">Keep helping to reach "Guardian" status!</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-bold text-primary">{currentPoints}</span>
                <span className="text-gray-400"> / {nextLevelPoints} XP</span>
              </div>
            </div>
            
            {/* FIXED: Removed indicatorClassName */}
            <Progress value={progress} className="h-4 bg-gray-700" />
            
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* --- BADGES SECTION --- */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" /> Your Badges
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, idx) => (
                <Card 
                  key={idx} 
                  className={`border-border transition-all hover:scale-105 ${badge.unlocked ? 'bg-card' : 'bg-muted/50 opacity-70'}`}
                >
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3 pt-6">
                    <div className={`p-3 rounded-full ${badge.unlocked ? 'bg-primary/20 text-primary' : 'bg-gray-700 text-gray-500'}`}>
                      {badge.unlocked ? badge.icon : <Lock className="h-6 w-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{badge.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* --- PERKS REDEMPTION SECTION --- */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Gift className="h-5 w-5 text-purple-500" /> Redeem Perks
            </h3>
            <div className="space-y-4">
              {perks.map((perk, idx) => (
                <Card key={idx} className="bg-card border-border hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">{perk.title}</CardTitle>
                      <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded-full">
                        {perk.cost} XP
                      </span>
                    </div>
                    <CardDescription>{perk.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      disabled={currentPoints < perk.cost} 
                      className="w-full" 
                      variant={currentPoints >= perk.cost ? "default" : "secondary"}
                    >
                      {currentPoints >= perk.cost ? "Redeem Now" : `Need ${perk.cost - currentPoints} more XP`}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}