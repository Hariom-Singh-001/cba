import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Droplet } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';

export default function DonateBlood() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    age: '', 
    phone: '', 
    city: '', 
    bloodGroup: '',
    abhaId: ''
  });
  const [agreed, setAgreed] = useState(false);
  const [recentDonations, setRecentDonations] = useState<any[]>([]);

  React.useEffect(() => {
    const stored = localStorage.getItem("cba_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const response = await fetch('/api/donate');
      if (response.ok) {
        const data = await response.json();
        setRecentDonations(data);
      }
    } catch (error) {
      console.error("Failed to fetch donations:", error);
    }
  };

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value: string) => {
    setFormData({ ...formData, bloodGroup: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { alert("Please agree to the terms."); return; }

    try {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          age: parseInt(formData.age),
          userId: user?.id 
        }),
      });

      if (response.ok) {
        alert("Donation request submitted successfully!");
        setFormData({ 
          name: '', 
          age: '', 
          phone: '', 
          city: '', 
          bloodGroup: '',
          abhaId: ''
        });
        setAgreed(false);
        fetchDonations(); // Refresh list
      } else {
        const errorData = await response.json();
        alert(`Failed to submit request: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error.");
    }
  };

  return (
    <div className="min-h-screen text-white">
      <ParticleBackground />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} user={null} onLogout={() => {}} />
      
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-4xl font-bold mb-6 text-white">Donate Blood, Save Lives</h1>
              <p className="text-xl text-gray-400 mb-8">Your donation can save up to three lives.</p>
              <Card className="p-6 bg-white/5 border-white/10 backdrop-blur-xl shadow-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-gray-300">Full Name</Label>
                      <Input name="name" required onChange={handleChange} value={formData.name} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-300">Age</Label>
                      <Input name="age" type="number" required onChange={handleChange} value={formData.age} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-gray-300">Phone</Label>
                      <Input name="phone" type="tel" required onChange={handleChange} value={formData.phone} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-300">Blood Type</Label>
                      <Select onValueChange={handleSelectChange} value={formData.bloodGroup}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0a0a0a] border-white/10 text-white">
                          {bloodTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">City</Label>
                    <Input name="city" required onChange={handleChange} value={formData.city} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="abhaId" className="text-gray-300">ABHA ID (14 digits)</Label>
                    <Input 
                      id="abhaId" 
                      name="abhaId" 
                      placeholder="12-3456-7890-1234" 
                      maxLength={14}
                      onChange={handleChange} 
                      value={formData.abhaId} 
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox checked={agreed} onCheckedChange={(c) => setAgreed(c as boolean)} className="border-white/10 data-[state=checked]:bg-primary" />
                    <Label className="text-gray-400">I confirm I am in good health.</Label>
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 shadow-lg shadow-primary/20" size="lg">
                    Register as Donor
                  </Button>
                </form>
              </Card>
            </div>
            <div className="space-y-8">
               <Card className="p-6 bg-white/5 border-white/10 backdrop-blur-xl shadow-xl">
                <div className="flex items-start gap-4">
                  <Droplet className="h-6 w-6 text-red-400 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2 text-white text-lg">Why Donate?</h3>
                    <p className="text-sm text-gray-400">Every 2 seconds someone needs blood. Your contribution is vital to saving lives in our community.</p>
                  </div>
                </div>
              </Card>

              <div>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-white">
                  <Droplet className="h-6 w-6 text-red-400" />
                  Recent Registrations
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {recentDonations.length === 0 ? (
                    <p className="text-gray-500 italic text-center p-8 bg-white/5 rounded-lg border border-white/10 backdrop-blur-xl">No recent donations found.</p>
                  ) : (
                    recentDonations.slice(0, 5).map((donation) => (
                      <Card key={donation.id} className="p-4 bg-white/5 border-white/10 backdrop-blur-xl hover:border-primary/50 transition-all duration-300 border-l-4 border-l-red-400">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-lg text-white">{donation.name}</h4>
                            <p className="text-sm text-gray-400">{donation.city} • {donation.age} years old</p>
                          </div>
                          <Badge variant="outline" className="bg-red-400/10 text-red-400 border-red-400/20 font-bold px-3 py-1">
                            {donation.bloodGroup}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Registered on {new Date(donation.donation_date).toLocaleDateString()}
                        </p>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}