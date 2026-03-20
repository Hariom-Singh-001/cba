import os

# Define the file paths and their updated content
files = {
    "server/storage.ts": r"""
import { db } from "./db";
import { hash } from "bcrypt"; 

import {
  RegisterUser,
  BloodDonation,
  CampaignInput,
  EquipmentRequestInput,
  StoryInput
} from "./types";

// -------------------------------
// USERS
// -------------------------------
export async function createUser(data: RegisterUser) {
  const hashedPassword = await hash(data.password, 10);

  const [rows]: any = await db.query(
    `INSERT INTO users (username, email, password, phone, bloodType) 
     VALUES (?, ?, ?, ?, ?)`,
    [data.username, data.email, hashedPassword, data.phone || null, data.bloodType || null]
  );

  const { password, ...safeUser } = data;
  return { id: rows.insertId, ...safeUser };
}

export async function getUserByUsername(username: string) {
  const [rows]: any = await db.query(
    `SELECT * FROM users WHERE username = ?`,
    [username]
  );
  return rows[0];
}

// -------------------------------
// BLOOD DONATION FORM
// -------------------------------
export async function saveBloodDonation(data: BloodDonation) {
  const [rows]: any = await db.query(
    `INSERT INTO blood_donations (name, age, phone, bloodGroup, city)
     VALUES (?, ?, ?, ?, ?)`,
    [data.name, data.age, data.phone, data.bloodGroup, data.city]
  );

  return { id: rows.insertId, ...data };
}

// -------------------------------
// RAISE FUND -> CAMPAIGNS
// -------------------------------
export async function saveFundCampaign(data: CampaignInput) {
  const [rows]: any = await db.query(
    `INSERT INTO campaigns (title, description, amount, image)
     VALUES (?, ?, ?, ?)`,
    [data.title, data.description, data.amount, data.image || null]
  );

  return { id: rows.insertId, ...data };
}

export async function getAllCampaigns() {
  const [rows]: any = await db.query(`SELECT * FROM campaigns`);
  return rows;
}

export async function getCampaignById(id: number) {
  const [rows]: any = await db.query(
    `SELECT * FROM campaigns WHERE id = ?`,
    [id]
  );
  return rows[0];
}

// -------------------------------
// MEDICAL EQUIPMENT REQUEST
// -------------------------------
export async function saveEquipmentRequest(data: EquipmentRequestInput) {
  const [rows]: any = await db.query(
    `INSERT INTO equipment_requests (name, requirement, phone, address)
     VALUES (?, ?, ?, ?)`,
    [data.name, data.requirement, data.phone, data.address]
  );

  return { id: rows.insertId, ...data };
}

// NEW: Get All Equipment Requests
export async function getAllEquipment() {
  const [rows]: any = await db.query(`SELECT * FROM equipment_requests`);
  return rows;
}

// -------------------------------
// SUCCESS STORIES
// -------------------------------
export async function saveStory(data: StoryInput) {
  const [rows]: any = await db.query(
    `INSERT INTO stories (name, story, image)
     VALUES (?, ?, ?)`,
    [data.name, data.story, data.image || null]
  );

  return { id: rows.insertId, ...data };
}

export async function getStories() {
  const [rows]: any = await db.query(`SELECT * FROM stories`);
  return rows;
}
""",

    "server/routes.ts": r"""
import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import * as storage from "./storage";
import { compare } from "bcrypt";
import { RegisterUser, LoginUser, BloodDonation, CampaignInput, EquipmentRequestInput, StoryInput } from "./types";

export async function registerRoutes(app: Express): Promise<Server> {

  // --- 1. USER AUTHENTICATION ---
  
  app.post("/api/register", async (req: Request, res: Response) => {
    try {
      const existingUser = await storage.getUserByUsername(req.body.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }
      const user = await storage.createUser(req.body as RegisterUser);
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ message: "Error registering user" });
    }
  });

  app.post("/api/login", async (req: Request, res: Response) => {
    try {
      const user = await storage.getUserByUsername(req.body.username);
      if (!user || !(await compare(req.body.password, user.password))) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      const { password, ...userInfo } = user;
      res.json({ message: "Login successful", user: userInfo });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // --- 2. BLOOD DONATION ---

  app.post("/api/donate", async (req: Request, res: Response) => {
    try {
      const result = await storage.saveBloodDonation(req.body as BloodDonation);
      res.status(201).json(result);
    } catch (error) {
      res.status(500).json({ message: "Failed to submit donation request" });
    }
  });

  // --- 3. CAMPAIGNS ---

  app.get("/api/campaigns", async (req: Request, res: Response) => {
    try {
      const campaigns = await storage.getAllCampaigns();
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  app.post("/api/campaigns", async (req: Request, res: Response) => {
    try {
      const campaign = await storage.saveFundCampaign(req.body as CampaignInput);
      res.status(201).json(campaign);
    } catch (error) {
      res.status(500).json({ message: "Failed to create campaign" });
    }
  });

  // --- 4. MEDICAL EQUIPMENT ---

  app.get("/api/equipment", async (req: Request, res: Response) => {
    try {
      const equipment = await storage.getAllEquipment();
      res.json(equipment);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch equipment requests" });
    }
  });

  app.post("/api/equipment", async (req: Request, res: Response) => {
    try {
      const request = await storage.saveEquipmentRequest(req.body as EquipmentRequestInput);
      res.status(201).json(request);
    } catch (error) {
      res.status(500).json({ message: "Failed to submit equipment request" });
    }
  });

  // --- 5. STORIES ---

  app.get("/api/stories", async (req: Request, res: Response) => {
    try {
      const stories = await storage.getStories();
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  app.post("/api/stories", async (req: Request, res: Response) => {
    try {
      const story = await storage.saveStory(req.body as StoryInput);
      res.status(201).json(story);
    } catch (error) {
      res.status(500).json({ message: "Failed to post story" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
""",

    "client/src/App.tsx": r"""
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import { useState } from "react";

import Home from "@/pages/Home";
import DonateBlood from "@/pages/DonateBlood";
import MedicalEquipment from "@/pages/MedicalEquipment";
import RaiseFunds from "@/pages/RaiseFunds";
import SuccessStories from "@/pages/SuccessStories";
import Leaderboard from "@/pages/Leaderboard";
import About from "@/pages/About";
import Profile from "@/pages/Profile";
import MyRewards from "@/pages/MyRewards";

interface User {
  username: string;
  email?: string;
  phone?: string;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/donate-blood" component={DonateBlood} />
      <Route path="/medical-equipment" component={MedicalEquipment} />
      <Route path="/raise-funds" component={RaiseFunds} />
      <Route path="/success-stories" component={SuccessStories} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/about" component={About} />
      <Route path="/profile" component={Profile} />
      <Route path="/my-rewards" component={MyRewards} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [, setLocation] = useLocation();

  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("cba_user");
    return stored ? JSON.parse(stored) : null;
  });

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleLoginSuccess = (userData: any) => {
    setUser(userData); 
    setIsLoginOpen(false); 
    setLocation("/profile");
  };

  const handleLogout = () => {
    localStorage.removeItem("cba_user");
    setUser(null);
    setLocation("/"); 
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Navbar 
          onLoginClick={() => setIsLoginOpen(true)} 
          user={user} 
          onLogout={handleLogout}
        />
        
        <main className="pt-16">
          <Router />
        </main>
        
        <LoginModal 
          isOpen={isLoginOpen} 
          onClose={() => setIsLoginOpen(false)} 
          onLoginSuccess={handleLoginSuccess}
        />
        
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}

export default App;
""",

    "client/src/components/Navbar.tsx": r"""
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X, Home, Trophy, MessageSquare, Info, User } from 'lucide-react';
import logoImage from '@assets/generated_images/CBA_Healthcare_Logo_0b269405.png';

interface UserData {
  username: string;
  email?: string;
}

interface NavbarProps {
  onLoginClick: () => void;
  user: UserData | null;
  onLogout: () => void;
}

export default function Navbar({ onLoginClick, user: propUser, onLogout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  
  const [user, setUser] = useState<UserData | null>(propUser);

  useEffect(() => {
    if (propUser) {
      setUser(propUser);
    } else {
      const stored = localStorage.getItem("cba_user");
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch (e) {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }
  }, [propUser]);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { path: '/success-stories', label: 'Success Stories', icon: MessageSquare },
    { path: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 hover-elevate rounded-lg px-3 py-2">
            <img src={logoImage} alt="CBA Logo" className="h-10 w-10" />
            <span className="text-2xl font-semibold">CBA</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg hover-elevate transition-colors ${
                  location === item.path ? 'text-primary' : 'text-foreground/80'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={onLoginClick}
              className="bg-primary text-primary-foreground"
            >
              Start Making a Difference
            </Button>

            {user ? (
              <Link href="/profile">
                <Button 
                  variant="outline"
                  className="gap-2 border-primary/20 text-primary hover:bg-primary/10"
                >
                  <User className="h-4 w-4" />
                  My Account
                </Button>
              </Link>
            ) : (
              <Button 
                onClick={onLoginClick}
                variant="outline"
                className="gap-2 border-primary/20 text-primary hover:bg-primary/10"
              >
                <User className="h-4 w-4" />
                My Account
              </Button>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
           <div className="px-4 py-4 space-y-2">
             {navItems.map((item) => (
               <Link key={item.path} href={item.path} className="flex items-center gap-3 px-4 py-3 rounded-lg hover-elevate">
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
               </Link>
             ))}
             
             <Button onClick={onLoginClick} className="w-full bg-primary text-primary-foreground">
               Start Making a Difference
             </Button>

             {user ? (
               <Link href="/profile">
                 <Button variant="outline" className="w-full gap-2">
                    <User className="h-4 w-4" />
                    My Account
                 </Button>
               </Link>
             ) : (
               <Button onClick={onLoginClick} variant="outline" className="w-full gap-2">
                  <User className="h-4 w-4" />
                  My Account
               </Button>
             )}
           </div>
        </div>
      )}
    </nav>
  );
}
""",

    "client/src/components/LoginModal.tsx": r"""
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
        setNewUser(formData);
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
""",

    "client/src/pages/Profile.tsx": r"""
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { User, Mail, Phone, Droplet, Heart, LogOut, Gift, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("cba_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setLocation("/"); 
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("cba_user");
    window.location.href = "/";
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => {}} user={user} onLogout={handleLogout} />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary">
              <User className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold capitalize">{user.username}</h1>
              <p className="text-muted-foreground">Community Hero</p>
            </div>
          </div>

          <div className="grid gap-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <User className="h-5 w-5" /> Personal Information
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                    <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-md border border-border">
                      <Mail className="h-4 w-4 opacity-50" />
                      {user.email || "No email provided"}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
                    <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-md border border-border">
                      <Phone className="h-4 w-4 opacity-50" />
                      {user.phone || "No phone provided"}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="p-6 border-l-4 border-l-red-500 bg-red-500/5">
                 <h3 className="font-semibold mb-2 flex items-center gap-2 text-red-700">
                   <Droplet className="h-5 w-5" /> Blood Donations
                 </h3>
                 <p className="text-3xl font-bold">0</p>
                 <p className="text-xs text-muted-foreground">Lives impacted by your donations</p>
               </Card>
               <Card className="p-6 border-l-4 border-l-green-500 bg-green-500/5">
                 <h3 className="font-semibold mb-2 flex items-center gap-2 text-green-700">
                   <Heart className="h-5 w-5" /> Campaigns Supported
                 </h3>
                 <p className="text-3xl font-bold">$0</p>
                 <p className="text-xs text-muted-foreground">Total funds contributed</p>
               </Card>
            </div>

            <Button 
                onClick={() => setLocation("/my-rewards")}
                className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-md transition-all"
            >
                <Gift className="mr-3 h-6 w-6" /> 
                View My Rewards & Perks
                <ChevronRight className="ml-auto h-5 w-5 opacity-70" />
            </Button>

            <div className="flex justify-end mt-4">
                <Button variant="ghost" className="text-muted-foreground hover:text-destructive" onClick={handleLogout}>
                   <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
""",

    "client/src/pages/MyRewards.tsx": r"""
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Ticket, Copy, Check, ArrowLeft, Star } from "lucide-react";
import { useLocation } from "wouter";

const REWARDS = [
  { id: 1, title: "Free Health Checkup", description: "Get a complimentary full body checkup at City Hospital.", code: "HEALTH2025", type: "voucher", expiry: "Valid until Dec 31, 2025" },
  { id: 2, title: "10% Off Pharmacy", description: "Flat 10% discount on all medicines at Apollo Pharmacy.", code: "MEDS10", type: "voucher", expiry: "Valid until Mar 31, 2025" },
  { id: 3, title: "Community Hero Badge", description: "Exclusive digital badge to display on your profile.", type: "perk", expiry: "Lifetime Validity" },
  { id: 4, title: "Priority Request Support", description: "Get priority assistance for your urgent blood requests.", type: "perk", expiry: "Valid for 1 year" }
];

export default function MyRewards() {
  const [user, setUser] = useState<any>(null);
  const [, setLocation] = useLocation();
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("cba_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("cba_user");
    window.location.href = "/";
  };

  const copyToClipboard = (code: string, id: number) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => {}} user={user} onLogout={handleLogout} />

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={() => setLocation("/profile")} className="pl-0 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="h-5 w-5 mr-2" /> Back to Profile
            </Button>
          </div>

          <div className="mb-8">
            <h1 className="text-4xl font-bold flex items-center gap-3 mb-2">
              <Gift className="h-10 w-10 text-primary" /> My Rewards
            </h1>
            <p className="text-xl text-muted-foreground">
              Perks and vouchers you've earned by making a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REWARDS.map((reward) => (
              <Card key={reward.id} className="p-6 flex flex-col justify-between hover:shadow-lg transition-all border-l-4 border-l-primary/50">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-full ${reward.type === 'voucher' ? 'bg-purple-100 text-purple-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      {reward.type === 'voucher' ? <Ticket className="h-6 w-6" /> : <Star className="h-6 w-6" />}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-secondary rounded-full uppercase tracking-wider text-muted-foreground">
                      {reward.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{reward.title}</h3>
                  <p className="text-muted-foreground mb-6">{reward.description}</p>
                </div>

                <div className="space-y-4">
                  {reward.code ? (
                    <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-lg border border-dashed border-primary/40">
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">Voucher Code</p>
                        <code className="font-mono font-bold text-lg text-primary tracking-wide">{reward.code}</code>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => copyToClipboard(reward.code!, reward.id)}
                        className="h-10 w-10"
                      >
                        {copiedId === reward.id ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                      </Button>
                    </div>
                  ) : (
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200 text-green-700 text-sm font-medium flex items-center gap-2">
                        <Check className="h-4 w-4" /> Active on your account
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground text-right">{reward.expiry}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
""",
    
    "client/src/pages/MedicalEquipment.tsx": r"""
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
  const [requests, setRequests] = useState<EquipmentRequest[]>([]); 
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    requirement: ''
  });

  useEffect(() => {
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
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newRequest = await response.json();
        alert("Equipment request submitted!");
        setRequests([...requests, newRequest]);
        setFormData({ name: '', phone: '', address: '', requirement: '' });
      } else {
        alert("Failed to submit request.");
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
""",
    
    "client/src/pages/DonateBlood.tsx": r"""
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { Droplet } from 'lucide-react';

export default function DonateBlood() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', age: '', phone: '', city: '', bloodGroup: '' });
  const [agreed, setAgreed] = useState(false);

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
        body: JSON.stringify({ ...formData, age: parseInt(formData.age) }),
      });

      if (response.ok) {
        alert("Donation request submitted successfully!");
        setFormData({ name: '', age: '', phone: '', city: '', bloodGroup: '' });
        setAgreed(false);
      } else {
        alert("Failed to submit request.");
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-4xl font-bold mb-6">Donate Blood, Save Lives</h1>
              <p className="text-xl text-muted-foreground mb-8">Your donation can save up to three lives.</p>
              <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2"><Label>Full Name</Label><Input name="name" required onChange={handleChange} value={formData.name} /></div>
                    <div className="space-y-2"><Label>Age</Label><Input name="age" type="number" required onChange={handleChange} value={formData.age} /></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2"><Label>Phone</Label><Input name="phone" type="tel" required onChange={handleChange} value={formData.phone} /></div>
                    <div className="space-y-2">
                      <Label>Blood Type</Label>
                      <Select onValueChange={handleSelectChange} value={formData.bloodGroup}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>{bloodTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2"><Label>City</Label><Input name="city" required onChange={handleChange} value={formData.city} /></div>
                  <div className="flex items-start space-x-2">
                    <Checkbox checked={agreed} onCheckedChange={(c) => setAgreed(c as boolean)} />
                    <Label>I confirm I am in good health.</Label>
                  </div>
                  <Button type="submit" className="w-full" size="lg">Register as Donor</Button>
                </form>
              </Card>
            </div>
            <div className="space-y-8">
               <Card className="p-6 bg-primary/5 border-primary/20">
                <div className="flex items-start gap-4">
                  <Droplet className="h-6 w-6 text-primary mt-1" />
                  <div><h3 className="font-semibold mb-2">Why Donate?</h3><p className="text-sm text-muted-foreground">Every 2 seconds someone needs blood.</p></div>
                </div>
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
"""
}

# Loop through the files dictionary and write content
for filepath, content in files.items():
    # Ensure directory exists
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    
    # Write file content
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content.strip())
        print(f"Updated: {filepath}")

print("\nAll files updated successfully!")