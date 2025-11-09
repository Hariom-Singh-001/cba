import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Droplet, Calendar, MapPin, CheckCircle } from 'lucide-react';
import bloodDonationImage from '@assets/generated_images/Blood_Donation_Equipment_90314701.png';

export default function DonateBlood() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [bloodType, setBloodType] = useState('');
  const [agreed, setAgreed] = useState(false);

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Blood donation form submitted');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-64 rounded-lg overflow-hidden mb-8">
            <img
              src={bloodDonationImage}
              alt="Blood Donation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40 flex items-center justify-center">
              <div className="text-center text-white">
                <Droplet className="h-16 w-16 mx-auto mb-4" />
                <h1 className="text-4xl sm:text-5xl font-bold">Donate Blood</h1>
                <p className="text-xl mt-2">Be a hero. Save lives.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Schedule Your Donation</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="donor-name">Full Name</Label>
                  <Input
                    id="donor-name"
                    type="text"
                    placeholder="John Doe"
                    data-testid="input-donor-name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="donor-email">Email</Label>
                  <Input
                    id="donor-email"
                    type="email"
                    placeholder="john@example.com"
                    data-testid="input-donor-email"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="donor-phone">Phone Number</Label>
                  <Input
                    id="donor-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    data-testid="input-donor-phone"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Blood Type</Label>
                  <Select value={bloodType} onValueChange={setBloodType} required>
                    <SelectTrigger data-testid="select-blood-type">
                      <SelectValue placeholder="Select your blood type" />
                    </SelectTrigger>
                    <SelectContent>
                      {bloodTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="donation-date">Preferred Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="donation-date"
                      type="date"
                      className="pl-10"
                      data-testid="input-donation-date"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="location"
                      type="text"
                      placeholder="City or ZIP code"
                      className="pl-10"
                      data-testid="input-location"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="eligibility"
                    checked={agreed}
                    onCheckedChange={(checked) => setAgreed(checked as boolean)}
                    data-testid="checkbox-eligibility"
                  />
                  <label htmlFor="eligibility" className="text-sm text-muted-foreground cursor-pointer">
                    I confirm that I am over 18 years old, weigh at least 110 lbs, and am in good health.
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground"
                  disabled={!agreed}
                  data-testid="button-submit-donation"
                >
                  Schedule Donation
                </Button>
              </form>
            </Card>

            <div className="space-y-6">
              <Card className="p-6 bg-primary/10">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Eligibility Criteria
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Be at least 18 years old</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Weigh at least 110 pounds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Be in good general health</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Have not donated blood in the last 56 days</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-secondary/10">
                <h3 className="text-xl font-semibold mb-4">Why Donate Blood?</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>Every donation can save up to 3 lives</li>
                  <li>Blood is needed every 2 seconds</li>
                  <li>Only 3% of eligible donors donate yearly</li>
                  <li>There's no substitute for human blood</li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Donation Process</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">1</span>
                    <span>Registration and health screening</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">2</span>
                    <span>Blood donation (8-10 minutes)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">3</span>
                    <span>Rest and refreshments</span>
                  </li>
                </ol>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
