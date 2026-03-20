import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Stethoscope, MapPin, Phone, Package } from 'lucide-react';

interface EquipmentRequest {
  id: number;
  name: string;
  requirement: string;
  phone: string;
  address: string;
}

export default function MedicalEquipment() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [requests, setRequests] = useState<EquipmentRequest[]>([]); 
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    requirement: ''
  });

  useEffect(() => {
    const stored = localStorage.getItem("cba_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }

    fetch('/api/equipment')
      .then(res => res.json())
      .then(data => setRequests(data))
      .catch(err => console.error("Failed to fetch equipment:", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/equipment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: user?.id }),
      });

      if (response.ok) {
        const newRequest = await response.json();
        alert("Equipment request submitted!");
        setRequests([...requests, newRequest]);
        setFormData({ name: '', phone: '', address: '', requirement: '' });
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
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} user={null} onLogout={() => {}} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Medical Equipment Support</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Request vital medical equipment or donate unused items.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Stethoscope className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Request Equipment</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Patient / Requester Name</Label>
                    <Input id="name" name="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="requirement">Equipment Needed</Label>
                    <Input id="requirement" name="requirement" placeholder="e.g. Wheelchair" required value={formData.requirement} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contact Number</Label>
                    <Input id="phone" name="phone" placeholder="+1 234 567 8900" required value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address</Label>
                    <Textarea id="address" name="address" className="min-h-[100px]" placeholder="Enter full address..." required value={formData.address} onChange={handleChange} />
                  </div>
                  <Button type="submit" className="w-full" size="lg">Submit Request</Button>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
               <Card className="p-6 bg-secondary/10 border-none">
                 <h3 className="text-xl font-semibold mb-3">How it works</h3>
                 <ul className="space-y-4">
                   <li className="flex gap-3"><span className="font-bold text-primary">1.</span><span className="text-muted-foreground">Submit your request with details.</span></li>
                   <li className="flex gap-3"><span className="font-bold text-primary">2.</span><span className="text-muted-foreground">We verify availability.</span></li>
                   <li className="flex gap-3"><span className="font-bold text-primary">3.</span><span className="text-muted-foreground">We connect you with a donor.</span></li>
                 </ul>
               </Card>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Recent Requests</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {requests.length === 0 ? (
                <p className="text-center col-span-full text-muted-foreground">No active requests found.</p>
              ) : (
                requests.map((req) => (
                  <Card key={req.id} className="p-5 hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                    <div className="flex items-start justify-between mb-2">
                       <h3 className="font-bold text-lg">{req.requirement}</h3>
                       <Package className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Requested by: {req.name}</p>
                    <div className="flex flex-col gap-2 text-sm">
                      <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /><span className="truncate">{req.address}</span></div>
                      <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><span>{req.phone}</span></div>
                    </div>
                  </Card>
                ))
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