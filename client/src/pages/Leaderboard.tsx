import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import RegisterModal from '@/components/RegisterModal';
import { Trophy, Medal, Award, Droplet, Heart, Stethoscope } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';

export default function Leaderboard() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [topContributors, setTopContributors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard');
      if (response.ok) {
        const data = await response.json();
        setTopContributors(data);
      }
    } catch (error) {
      console.error("Failed to fetch leaderboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const bloodDonors = topContributors.filter(c => c.type === 'blood').slice(0, 10);
  const fundRaisers = topContributors.filter(c => c.type === 'funds').slice(0, 10);
  const equipmentDonors = topContributors.filter(c => c.type === 'equipment').slice(0, 10);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-8 w-8 text-yellow-500" />;
      case 2:
        return <Medal className="h-8 w-8 text-gray-400" />;
      case 3:
        return <Award className="h-8 w-8 text-amber-700" />;
      default:
        return <span className="text-2xl font-bold text-gray-500">{rank}</span>;
    }
  };

  const getInitials = (name: string) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const ContributorList = ({ contributors }: { contributors: typeof topContributors }) => (
    <div className="space-y-4">
      {loading ? (
        <p className="text-center py-12 text-gray-500 italic">Loading community heroes...</p>
      ) : contributors.length === 0 ? (
        <p className="text-center py-12 text-gray-500 italic">No contributors yet. Be the first!</p>
      ) : (
        <>
          {contributors.slice(0, 3).map((contributor) => (
            <Card
              key={contributor.rank}
              className={`p-6 bg-white/5 border-white/10 backdrop-blur-xl hover:border-primary/50 transition-all duration-300 ${
                contributor.rank === 1 ? 'border-yellow-500/30' :
                contributor.rank === 2 ? 'border-gray-400/30' :
                'border-amber-700/30'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  {getRankIcon(contributor.rank)}
                </div>
                <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                  <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                    {getInitials(contributor.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-white">{contributor.name}</h3>
                  <p className="text-sm text-gray-400">
                    {contributor.contributions} impact points
                  </p>
                </div>
                <Badge className="bg-primary text-white font-bold px-3 py-1 shadow-lg shadow-primary/20">
                  {contributor.rank === 1 ? 'Champion' : contributor.rank === 2 ? 'Runner-up' : 'Bronze'}
                </Badge>
              </div>
            </Card>
          ))}

          {contributors.slice(3).map((contributor) => (
            <Card key={contributor.rank} className="p-4 bg-white/5 border-white/10 backdrop-blur-xl hover:border-primary/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 text-center">
                  {getRankIcon(contributor.rank)}
                </div>
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-white/10 text-white font-medium">
                    {getInitials(contributor.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <h3 className="font-semibold text-white">{contributor.name}</h3>
                  <p className="text-sm text-gray-500">
                    {contributor.contributions} impact points
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen text-white">
      <ParticleBackground />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">Impact Leaderboard</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Celebrating our community heroes who make a life-saving difference every day
            </p>
            <Button
              size="lg"
              onClick={() => setIsRegisterOpen(true)}
              className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-6 shadow-xl shadow-primary/20"
              data-testid="button-start-contributing"
            >
              Start Contributing
            </Button>
          </div>

          <Tabs defaultValue="overall" className="space-y-10">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto bg-white/5 border border-white/10 p-1 rounded-2xl backdrop-blur-xl">
              <TabsTrigger value="overall" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white" data-testid="tab-overall">
                <Trophy className="h-4 w-4 mr-2" />
                Overall
              </TabsTrigger>
              <TabsTrigger value="blood" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white" data-testid="tab-blood">
                <Droplet className="h-4 w-4 mr-2" />
                Blood
              </TabsTrigger>
              <TabsTrigger value="funds" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white" data-testid="tab-funds">
                <Heart className="h-4 w-4 mr-2" />
                Funds
              </TabsTrigger>
              <TabsTrigger value="equipment" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white" data-testid="tab-equipment">
                <Stethoscope className="h-4 w-4 mr-2" />
                Equipment
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overall" className="animate-in fade-in duration-500">
              <ContributorList contributors={topContributors} />
            </TabsContent>

            <TabsContent value="blood" className="animate-in fade-in duration-500">
              <ContributorList contributors={bloodDonors} />
            </TabsContent>

            <TabsContent value="funds" className="animate-in fade-in duration-500">
              <ContributorList contributors={fundRaisers} />
            </TabsContent>

            <TabsContent value="equipment" className="animate-in fade-in duration-500">
              <ContributorList contributors={equipmentDonors} />
            </TabsContent>
          </Tabs>

          <Card className="mt-16 p-12 bg-gradient-to-br from-primary/20 to-secondary/20 border-white/10 backdrop-blur-xl text-center shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Trophy className="h-32 w-32 rotate-12" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-white">Want to See Your Name Here?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
              Join our community of heroes. Start contributing today and make a real, measurable difference in people's lives.
            </p>
            <Button
              size="lg"
              onClick={() => setIsRegisterOpen(true)}
              className="bg-white text-black hover:bg-gray-200 font-bold px-10 py-6"
              data-testid="button-join-now"
            >
              Join the Mission Now
            </Button>
          </Card>
        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} />
    </div>
  );
}
