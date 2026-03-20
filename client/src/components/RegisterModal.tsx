import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle } from 'lucide-react';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegisterModal({ isOpen, onClose }: RegisterModalProps) {
  const [step, setStep] = useState(1);
  const [bloodType, setBloodType] = useState('');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      console.log('Registration completed');
      onClose();
      setStep(1);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-center">
            {step === 3 ? 'Welcome Aboard!' : 'Join CBA Community'}
          </DialogTitle>
        </DialogHeader>

        <div className="flex justify-center gap-2 mb-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-2 w-12 rounded-full ${
                i <= step ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reg-name">Full Name</Label>
              <Input
                id="reg-name"
                type="text"
                placeholder="John Doe"
                data-testid="input-reg-name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-email">Email</Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="john@example.com"
                data-testid="input-reg-email"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-phone">Phone Number</Label>
              <Input
                id="reg-phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                data-testid="input-reg-phone"
                required
              />
            </div>

            <Button type="submit" className="w-full bg-primary" data-testid="button-reg-next-1">
              Next
            </Button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reg-username">Username</Label>
              <Input
                id="reg-username"
                type="text"
                placeholder="johndoe"
                data-testid="input-reg-username"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-password">Password</Label>
              <Input
                id="reg-password"
                type="password"
                placeholder="••••••••"
                data-testid="input-reg-password"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-blood-type">Blood Type (Optional)</Label>
              <Select value={bloodType} onValueChange={setBloodType}>
                <SelectTrigger data-testid="select-reg-blood-type">
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
                data-testid="button-reg-back"
              >
                Back
              </Button>
              <Button type="submit" className="flex-1 bg-primary" data-testid="button-reg-next-2">
                Next
              </Button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="text-center space-y-6 py-8">
            <div className="flex justify-center">
              <div className="bg-primary/20 rounded-full p-4">
                <CheckCircle className="h-16 w-16 text-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Registration Successful!</h3>
              <p className="text-muted-foreground">
                You're now part of the CBA community. Start making a difference today!
              </p>
            </div>
            <Button
              onClick={() => {
                onClose();
                setStep(1);
              }}
              className="w-full bg-primary"
              data-testid="button-reg-finish"
            >
              Get Started
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
