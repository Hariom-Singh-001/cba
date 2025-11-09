import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Heart, DollarSign, Users } from 'lucide-react';

export default function RaiseFunds() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [category, setCategory] = useState('');

  const campaigns = [
    { title: 'Medical Treatment for Sarah', raised: 15000, goal: 25000, supporters: 143 },
    { title: 'Cancer Treatment Fund', raised: 32000, goal: 50000, supporters: 287 },
    { title: 'Emergency Surgery Support', raised: 8500, goal: 15000, supporters: 95 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Campaign created');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-secondary" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Raise Funds</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create a campaign or support healthcare causes that matter
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Create a Campaign</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="campaign-title">Campaign Title</Label>
                  <Input
                    id="campaign-title"
                    type="text"
                    placeholder="Help John Beat Cancer"
                    data-testid="input-campaign-title"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="campaign-category">Category</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger data-testid="select-campaign-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medical-treatment">Medical Treatment</SelectItem>
                      <SelectItem value="surgery">Surgery</SelectItem>
                      <SelectItem value="medication">Medication</SelectItem>
                      <SelectItem value="rehabilitation">Rehabilitation</SelectItem>
                      <SelectItem value="emergency">Emergency Care</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="campaign-goal">Funding Goal ($)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="campaign-goal"
                      type="number"
                      placeholder="25000"
                      className="pl-10"
                      data-testid="input-campaign-goal"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="campaign-description">Campaign Description</Label>
                  <Textarea
                    id="campaign-description"
                    placeholder="Share the story and why you need support..."
                    className="min-h-[150px]"
                    data-testid="textarea-campaign-description"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="campaign-image">Campaign Image</Label>
                  <Input
                    id="campaign-image"
                    type="file"
                    accept="image/*"
                    data-testid="input-campaign-image"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-secondary text-secondary-foreground"
                  data-testid="button-submit-campaign"
                >
                  Create Campaign
                </Button>
              </form>
            </Card>

            <div className="space-y-6">
              <Card className="p-6 bg-secondary/10">
                <h3 className="text-xl font-semibold mb-4">Campaign Tips</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    <span>Be transparent about your medical needs and costs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    <span>Share regular updates with your supporters</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    <span>Use clear photos and detailed descriptions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    <span>Set a realistic funding goal</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">How It Works</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-white text-xs flex items-center justify-center">1</span>
                    <span>Create your campaign with details and documentation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-white text-xs flex items-center justify-center">2</span>
                    <span>Share with friends, family, and the community</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-white text-xs flex items-center justify-center">3</span>
                    <span>Receive donations directly to your account</span>
                  </li>
                </ol>
              </Card>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-8">Featured Campaigns</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {campaigns.map((campaign, idx) => (
                <Card key={idx} className="p-6 hover-elevate">
                  <h3 className="text-xl font-semibold mb-4">{campaign.title}</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Raised</span>
                      <span className="font-semibold">${campaign.raised.toLocaleString()}</span>
                    </div>
                    <Progress value={(campaign.raised / campaign.goal) * 100} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Goal: ${campaign.goal.toLocaleString()}</span>
                      <span className="text-muted-foreground">{Math.round((campaign.raised / campaign.goal) * 100)}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Users className="h-4 w-4" />
                    <span>{campaign.supporters} supporters</span>
                  </div>

                  <Button className="w-full bg-secondary" data-testid={`button-donate-${idx}`}>
                    Donate Now
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
