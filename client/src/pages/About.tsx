import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { useState } from 'react';
import { Heart, Users, Target, Eye, Code, Layout, Server, Cpu } from 'lucide-react';
import logoImage from '@assets/generated_images/CBA_Healthcare_Logo_0b269405.png';

export default function About() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const team = [
    {
      name: 'Hariom Singh',
      role: 'Fullstack Developer',
      icon: Code,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      name: 'Pratham Kumar Singh',
      role: 'Frontend Developer',
      icon: Layout,
      color: 'text-secondary',
      bg: 'bg-secondary/10'
    },
    {
      name: 'Priyanshu Sharma',
      role: 'Backend Developer',
      icon: Server,
      color: 'text-accent-foreground',
      bg: 'bg-accent/10'
    },
    {
      name: 'Rabbi Raspreet Kaur',
      role: 'AI/ML Expert',
      icon: Cpu,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We believe in the power of human compassion to transform lives and communities.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Together, we create a network of support that spans across cities and countries.',
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'Every contribution, no matter how small, creates meaningful change in someone\'s life.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <img src={logoImage} alt="CBA Logo" className="h-24 w-24 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">About CBA</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Crowdfunding and Blood Management System - Connecting those who need help with those who can help
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <Card className="p-8">
              <Eye className="h-12 w-12 mb-4 text-primary" />
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                CBA was founded with a simple yet powerful mission: to create a platform where healthcare needs meet generous hearts. We believe that access to blood donations, medical funding, and essential equipment should never be a barrier to saving lives.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Through our integrated platform, we've helped thousands of people receive the care they need, facilitated tens of thousands of blood donations, and enabled countless medical equipment donations to reach those in critical need.
              </p>
            </Card>

            <Card className="p-8">
              <Target className="h-12 w-12 mb-4 text-secondary" />
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                We envision a world where no one has to face a medical crisis alone. A world where community support is just a click away, where blood donations are readily available, and where medical equipment reaches those who need it most.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                By leveraging technology and the goodwill of our global community, we're building a future where healthcare accessibility is a reality for everyone, everywhere.
              </p>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, idx) => (
                <Card key={idx} className="p-8 text-center hover-elevate">
                  <value.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-2xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-12 bg-gradient-to-r from-primary/10 to-secondary/10 text-center">
            <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
                <div className="text-muted-foreground">Lives Saved</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary mb-2">$2.5M</div>
                <div className="text-muted-foreground">Funds Raised</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent-foreground mb-2">10,000+</div>
                <div className="text-muted-foreground">Active Members</div>
              </div>
            </div>
          </Card>

          {/* Team Section */}
          <div className="mt-24 mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <Card key={idx} className="p-8 text-center hover-elevate border-t-4 border-t-primary/20 transition-all duration-300">
                  <div className={`h-16 w-16 mx-auto mb-6 rounded-2xl ${member.bg} flex items-center justify-center`}>
                    <member.icon className={`h-8 w-8 ${member.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                    {member.role}
                  </p>
                  <div className="mt-6 pt-6 border-t border-border/50 flex justify-center gap-4">
                    <div className="h-2 w-2 rounded-full bg-primary/20" />
                    <div className="h-2 w-2 rounded-full bg-primary/40" />
                    <div className="h-2 w-2 rounded-full bg-primary/20" />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Be part of a community that's making a real difference. Whether you donate blood, contribute to campaigns, or share equipment, every action counts.
            </p>
            <Button
              size="lg"
              onClick={() => setIsLoginOpen(true)}
              className="bg-primary text-primary-foreground"
              data-testid="button-get-started"
            >
              Get Started Today
            </Button>
          </div>
        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}