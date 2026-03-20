import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Mail, Lock, User, Phone, CheckCircle2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"; 

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: (user: any) => void; 
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState('login');
  const [showSuccess, setShowSuccess] = useState(false); 
  const [newUser, setNewUser] = useState<any>(null);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const username = (form.elements.namedItem('email') as HTMLInputElement).value; 
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("cba_user", JSON.stringify(data.user));
        window.location.reload(); 
      } else {
        toast({ title: "Login Failed", description: "Invalid credentials", variant: "destructive" });
      }
    } catch (err) {
      console.error(err);
      toast({ title: "Error", description: "Something went wrong", variant: "destructive" });
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    
    const formData = {
      username: (form.elements.namedItem('signup-name') as HTMLInputElement).value,
      email: (form.elements.namedItem('signup-email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('signup-phone') as HTMLInputElement).value,
      password: (form.elements.namedItem('signup-password') as HTMLInputElement).value,
    };

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        setNewUser(data);
        setShowSuccess(true);
      } else {
        const errorData = await res.json();
        toast({ title: "Registration Failed", description: errorData.message, variant: "destructive" });
      }
    } catch (err) {
      console.error(err);
      toast({ title: "Error", description: "Could not connect to server", variant: "destructive" });
    }
  };

  const handleContinue = () => {
    if (newUser) {
        localStorage.setItem("cba_user", JSON.stringify(newUser));
        window.location.reload();
    } else {
      setShowSuccess(false);
      onClose();
    }
  };

  if (showSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="flex flex-col items-center justify-center space-y-4 py-6">
            <h2 className="text-2xl font-bold">Welcome Aboard!</h2>
            <div className="bg-red-900/20 p-6 rounded-full">
               <CheckCircle2 className="h-16 w-16 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">Registration Successful!</h3>
            <p className="text-muted-foreground">You're now part of the CBA community.</p>
            <Button onClick={handleContinue} className="bg-primary text-primary-foreground mt-4">Continue</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle className="text-2xl font-semibold text-center">Welcome to CBA</DialogTitle></DialogHeader>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2"><Label>Username</Label><Input name="email" required className="pl-10"/></div>
              <div className="space-y-2"><Label>Password</Label><Input name="password" type="password" required className="pl-10"/></div>
              <Button type="submit" className="w-full">Login</Button>
            </form>
          </TabsContent>
          <TabsContent value="signup" className="space-y-4">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2"><Label>Username</Label><Input name="signup-name" required className="pl-10"/></div>
              <div className="space-y-2"><Label>Email</Label><Input name="signup-email" required className="pl-10"/></div>
              <div className="space-y-2"><Label>Phone</Label><Input name="signup-phone" required className="pl-10"/></div>
              <div className="space-y-2"><Label>Password</Label><Input name="signup-password" type="password" required className="pl-10"/></div>
              <Button type="submit" className="w-full">Create Account</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}