import { useState } from 'react';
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

export default function Leaderboard() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const topContributors = [
    { name: 'Sarah Johnson', contributions: 156, type: 'blood', rank: 1 },
    { name: 'Michael Chen', contributions: 143, type: 'funds', rank: 2 },
    { name: 'Emily Davis', contributions: 128, type: 'blood', rank: 3 },
    { name: 'David Wilson', contributions: 115, type: 'equipment', rank: 4 },
    { name: 'Jessica Brown', contributions: 98, type: 'funds', rank: 5 },
    { name: 'Robert Miller', contributions: 87, type: 'blood', rank: 6 },
    { name: 'Amanda Garcia', contributions: 76, type: 'equipment', rank: 7 },
    { name: 'James Martinez', contributions: 65, type: 'funds', rank: 8 },
    { name: 'Lisa Rodriguez', contributions: 54, type: 'blood', rank: 9 },
    { name: 'William Lee', contributions: 43, type: 'equipment', rank: 10 },
  ];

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
        return <span className="text-2xl font-bold text-muted-foreground">{rank}</span>;
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const ContributorList = ({ contributors }: { contributors: typeof topContributors }) => (
    <div className="space-y-4">
      {contributors.slice(0, 3).map((contributor) => (
        <Card
          key={contributor.rank}
          className={`p-6 hover-elevate ${
            contributor.rank === 1 ? 'bg-yellow-500/10 border-yellow-500/30' :
            contributor.rank === 2 ? 'bg-gray-400/10 border-gray-400/30' :
            'bg-amber-700/10 border-amber-700/30'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              {getRankIcon(contributor.rank)}
            </div>
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {getInitials(contributor.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <h3 className="font-semibold text-lg">{contributor.name}</h3>
              <p className="text-sm text-muted-foreground">
                {contributor.contributions} contributions
              </p>
            </div>
            <Badge className="bg-primary">
              {contributor.rank === 1 ? 'Champion' : contributor.rank === 2 ? 'Runner-up' : 'Bronze'}
            </Badge>
          </div>
        </Card>
      ))}

      {contributors.slice(3).map((contributor) => (
        <Card key={contributor.rank} className="p-4 hover-elevate">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-8 text-center">
              {getRankIcon(contributor.rank)}
            </div>
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-muted">
                {getInitials(contributor.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <h3 className="font-medium">{contributor.name}</h3>
              <p className="text-sm text-muted-foreground">
                {contributor.contributions} contributions
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Leaderboard</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
              Celebrating our community heroes who make a difference every day
            </p>
            <Button
              size="lg"
              onClick={() => setIsRegisterOpen(true)}
              className="bg-primary text-primary-foreground"
              data-testid="button-start-contributing"
            >
              Start Contributing
            </Button>
          </div>

          <Tabs defaultValue="overall" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="overall" data-testid="tab-overall">
                <Trophy className="h-4 w-4 mr-2" />
                Overall
              </TabsTrigger>
              <TabsTrigger value="blood" data-testid="tab-blood">
                <Droplet className="h-4 w-4 mr-2" />
                Blood
              </TabsTrigger>
              <TabsTrigger value="funds" data-testid="tab-funds">
                <Heart className="h-4 w-4 mr-2" />
                Funds
              </TabsTrigger>
              <TabsTrigger value="equipment" data-testid="tab-equipment">
                <Stethoscope className="h-4 w-4 mr-2" />
                Equipment
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overall">
              <ContributorList contributors={topContributors} />
            </TabsContent>

            <TabsContent value="blood">
              <ContributorList contributors={bloodDonors} />
            </TabsContent>

            <TabsContent value="funds">
              <ContributorList contributors={fundRaisers} />
            </TabsContent>

            <TabsContent value="equipment">
              <ContributorList contributors={equipmentDonors} />
            </TabsContent>
          </Tabs>

          <Card className="mt-12 p-8 bg-primary/10 text-center">
            <h2 className="text-2xl font-bold mb-3">Want to See Your Name Here?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our community of heroes. Start contributing today and make a real difference in people's lives.
            </p>
            <Button
              size="lg"
              onClick={() => setIsRegisterOpen(true)}
              className="bg-primary text-primary-foreground"
              data-testid="button-join-now"
            >
              Join Now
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
