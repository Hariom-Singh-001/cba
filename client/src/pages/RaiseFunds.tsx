import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Users } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';

// FIX: Allow image to be string, null, or undefined to prevent TS errors
interface Campaign {
  id: number;
  title: string;
  description: string;
  amount: number;
  image?: string | null; 
}

export default function RaiseFunds() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    gstNumber: ''
  });

  // 1. Fetch Campaigns on Page Load
  useEffect(() => {
    const stored = localStorage.getItem("cba_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }

    fetch('/api/campaigns')
      .then((res) => res.json())
      .then((data) => {
        // Ensure data is an array before setting it
        if (Array.isArray(data)) {
          setCampaigns(data);
        } else {
          console.error("API did not return an array", data);
          setCampaigns([]);
        }
      })
      .catch((err) => console.error("Failed to load campaigns:", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Safety check for amount
    const amountValue = parseFloat(formData.amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      const response = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          amount: amountValue,
          userId: user?.id,
          gstNumber: formData.gstNumber
        }),
      });

      if (response.ok) {
        const newCampaign = await response.json();
        alert("Campaign created successfully!");
        setFormData({ title: '', description: '', amount: '', gstNumber: '' }); // Reset form
        
        // Add new campaign to list safely
        setCampaigns(prev => [...prev, newCampaign]); 
      } else {
        const errorData = await response.json();
        alert(`Failed to create campaign: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error.");
    }
  };

  return (
    <div className="min-h-screen text-white">
      <ParticleBackground />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left: Create Campaign Form */}
            <div>
              <h1 className="text-4xl font-bold mb-6 text-white">Start a Fundraiser</h1>
              <p className="text-xl text-gray-400 mb-8">
                Help those in need by starting a medical fundraising campaign.
              </p>

              <Card className="p-6 bg-white/5 border-white/10 backdrop-blur-xl shadow-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-gray-300">Campaign Title</Label>
                    <Input 
                      id="title" 
                      name="title" 
                      placeholder="e.g. Heart Surgery for John" 
                      required 
                      onChange={handleChange} 
                      value={formData.title} 
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount" className="text-gray-300">Goal Amount ($)</Label>
                    <Input 
                      id="amount" 
                      name="amount" 
                      type="number" 
                      placeholder="5000" 
                      required 
                      onChange={handleChange} 
                      value={formData.amount} 
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gstNumber" className="text-gray-300">GST Number (Optional)</Label>
                    <Input 
                      id="gstNumber" 
                      name="gstNumber" 
                      placeholder="Enter GST number for verification" 
                      onChange={handleChange} 
                      value={formData.gstNumber} 
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-gray-300">Story / Description</Label>
                    <Textarea 
                      id="description" 
                      name="description" 
                      placeholder="Tell us why this fund is needed..." 
                      className="h-32 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                      required 
                      onChange={handleChange} 
                      value={formData.description} 
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 shadow-lg shadow-primary/20" size="lg">
                    Create Campaign
                  </Button>
                </form>
              </Card>
            </div>

            {/* Right: List of Campaigns */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Active Campaigns</h2>
              
              {campaigns.length === 0 ? (
                <p className="text-gray-500 italic text-center p-12 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl">No active campaigns yet. Be the first to start one!</p>
              ) : (
                <div className="grid gap-6">
                  {campaigns.map((campaign) => (
                    <Card key={campaign.id} className="p-6 bg-white/5 border-white/10 backdrop-blur-xl hover:border-primary/50 transition-all duration-300 shadow-md">
                      <h3 className="text-xl font-semibold mb-2 text-white">{campaign.title}</h3>
                      <p className="text-sm text-gray-400 mb-6 line-clamp-2 leading-relaxed">
                        {campaign.description}
                      </p>
                      
                      <div className="space-y-4 mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Raised: <span className="text-green-400 font-medium">$0</span></span>
                          <span className="text-gray-300 font-semibold">Goal: ${campaign.amount}</span>
                        </div>
                        <Progress value={0} className="h-2 bg-white/10" />
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                        <Users className="h-4 w-4 text-primary" />
                        <span>Be the first supporter</span>
                      </div>

                      <Button className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-bold">
                        Donate Now
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}