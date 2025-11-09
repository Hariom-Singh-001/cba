import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Stethoscope, Search } from 'lucide-react';
import equipmentImage from '@assets/generated_images/Medical_Equipment_Display_40c2b687.png';

export default function MedicalEquipment() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [urgency, setUrgency] = useState('');

  const equipment = [
    { name: 'Oxygen Concentrator', available: true, location: 'New York' },
    { name: 'Wheelchair', available: true, location: 'Los Angeles' },
    { name: 'Hospital Bed', available: false, location: 'Chicago' },
    { name: 'Blood Pressure Monitor', available: true, location: 'Houston' },
    { name: 'Nebulizer', available: true, location: 'Phoenix' },
    { name: 'Walking Aid', available: false, location: 'Philadelphia' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Equipment request submitted');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-64 rounded-lg overflow-hidden mb-8">
            <img
              src={equipmentImage}
              alt="Medical Equipment"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-accent/80 to-accent/40 flex items-center justify-center">
              <div className="text-center text-white">
                <Stethoscope className="h-16 w-16 mx-auto mb-4" />
                <h1 className="text-4xl sm:text-5xl font-bold">Medical Equipment</h1>
                <p className="text-xl mt-2">Request or donate life-saving equipment</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Request Equipment</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="requester-name">Full Name</Label>
                  <Input
                    id="requester-name"
                    type="text"
                    placeholder="John Doe"
                    data-testid="input-requester-name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requester-email">Email</Label>
                  <Input
                    id="requester-email"
                    type="email"
                    placeholder="john@example.com"
                    data-testid="input-requester-email"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requester-phone">Phone Number</Label>
                  <Input
                    id="requester-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    data-testid="input-requester-phone"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="equipment-name">Equipment Needed</Label>
                  <Input
                    id="equipment-name"
                    type="text"
                    placeholder="e.g., Oxygen Concentrator"
                    data-testid="input-equipment-name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    placeholder="1"
                    data-testid="input-quantity"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Urgency Level</Label>
                  <Select value={urgency} onValueChange={setUrgency} required>
                    <SelectTrigger data-testid="select-urgency">
                      <SelectValue placeholder="Select urgency level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Can wait</SelectItem>
                      <SelectItem value="medium">Medium - Needed soon</SelectItem>
                      <SelectItem value="high">High - Urgent</SelectItem>
                      <SelectItem value="critical">Critical - Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="equipment-location">Your Location</Label>
                  <Input
                    id="equipment-location"
                    type="text"
                    placeholder="City, State"
                    data-testid="input-equipment-location"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground"
                  data-testid="button-submit-equipment"
                >
                  Submit Request
                </Button>
              </form>
            </Card>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">How It Works</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white text-xs flex items-center justify-center">1</span>
                    <span>Submit your equipment request with details</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white text-xs flex items-center justify-center">2</span>
                    <span>We match you with available equipment donors</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white text-xs flex items-center justify-center">3</span>
                    <span>Coordinate pickup or delivery with the donor</span>
                  </li>
                </ol>
              </Card>

              <Card className="p-6 bg-secondary/10">
                <h3 className="text-xl font-semibold mb-4">Have Equipment to Donate?</h3>
                <p className="text-muted-foreground mb-4">
                  If you have medical equipment in good condition that you no longer need, consider donating it to help someone in need.
                </p>
                <Button className="w-full bg-secondary" data-testid="button-donate-equipment">
                  Donate Equipment
                </Button>
              </Card>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Available Equipment</h2>
              <div className="relative w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search equipment..."
                  className="pl-10"
                  data-testid="input-search-equipment"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {equipment.map((item, idx) => (
                <Card key={idx} className="p-6 hover-elevate">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <Badge
                      variant={item.available ? 'default' : 'secondary'}
                      className={item.available ? 'bg-secondary' : ''}
                      data-testid={`status-${idx}`}
                    >
                      {item.available ? 'Available' : 'Requested'}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">Location: {item.location}</p>
                  
                  <Button
                    variant={item.available ? 'default' : 'outline'}
                    className={item.available ? 'w-full bg-accent' : 'w-full'}
                    disabled={!item.available}
                    data-testid={`button-request-${idx}`}
                  >
                    {item.available ? 'Request Item' : 'Not Available'}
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
