import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Droplet, Heart, Stethoscope, TrendingUp, Users, Award, MessageSquare } from 'lucide-react';
import Navbar from '@/components/Navbar';
import VideoBackground from '@/components/VideoBackground';
import AdSlider from '@/components/AdSlider';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const features = [
    {
      icon: Droplet,
      title: 'Donate Blood',
      description: 'Save lives by donating blood. Find nearby donation centers and schedule appointments.',
      link: '/donate-blood',
      color: 'text-primary',
    },
    {
      icon: Heart,
      title: 'Raise Funds',
      description: "Create or support healthcare campaigns. Make a difference in someone's medical journey.",
      link: '/raise-funds',
      color: 'text-secondary',
    },
    {
      icon: Stethoscope,
      title: 'Medical Equipment',
      description: 'Request or donate medical equipment. Connect those in need with life-saving devices.',
      link: '/medical-equipment',
      color: 'text-accent-foreground',
    },
    {
      icon: MessageSquare,
      title: 'Ask',
      description: 'Have questions? Our AI assistant is here to help you with all your blood donation and healthcare queries.',
      link: '/ask',
      color: 'text-secondary',
    },
  ];

  const stats = [
    { icon: Users, label: 'Active Donors', value: '10,000+' },
    { icon: TrendingUp, label: 'Funds Raised', value: '$2.5M' },
    { icon: Award, label: 'Lives Saved', value: '50,000+' },
  ];

  // DEBUG: helpful console log you can remove later
  if (!features || !stats) {
    console.warn('Home: features or stats missing', { features, stats });
  }

  return (
    <div className="min-h-screen">
      <VideoBackground />
      <AdSlider />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />

      <main className="pt-16 lg:pl-16">
        <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white drop-shadow-lg">
              Together We Can
              <span className="block text-primary">Save Lives</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
              Join CBA - Your platform for blood donation, healthcare crowdfunding, and medical equipment sharing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsLoginOpen(true)}
                className="bg-primary text-primary-foreground text-lg px-8 py-6"
                data-testid="button-hero-cta"
              >
                Start Making a Difference
              </Button>

              {/* Outline button that navigates to /about. If your Button supports asChild + forwarding refs this will work. */}
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6"
                asChild
                aria-label="Learn more about the platform"
              >
                <Link href="/about" data-testid="link-learn-more">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background/95">
          <div className="max-w-7xl mx-auto">
            {/* Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {stats.map((stat) => {
                const Icon = stat.icon; // safe icon render
                return (
                  <Card key={stat.label} className="p-8 text-center hover-elevate">
                    <Icon className="h-12 w-12 mx-auto mb-4 text-primary" aria-hidden />
                    <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </Card>
                );
              })}
            </div>

            <h2 className="text-4xl font-bold text-center mb-12">How Can You Help?</h2>

            {/* Features grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => {
                const Icon = feature.icon; // safe icon render
                const testId = `button-${feature.title.toLowerCase().replace(/\s+/g, '-')}`;

                return (
                  <Card key={feature.title} className="p-8 hover-elevate">
                    <Icon className={`h-12 w-12 mb-4 ${feature.color}`} aria-hidden />
                    <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground mb-6">{feature.description}</p>

                    {/* If asChild causes issues, replace with a Link wrapping the Button or onClick navigation; see notes below */}
                    <Button asChild className="w-full" data-testid={testId} aria-label={`Get started with ${feature.title}`}>
                      <Link href={feature.link}>Get Started</Link>
                    </Button>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
