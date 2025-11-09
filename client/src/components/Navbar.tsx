import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X, User, Home, Trophy, MessageSquare, Info } from 'lucide-react';
import logoImage from '@assets/generated_images/CBA_Healthcare_Logo_0b269405.png';

export default function Navbar({ onLoginClick }: { onLoginClick: () => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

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
                data-testid={`link-nav-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-profile"
              onClick={() => console.log('Profile clicked')}
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              onClick={onLoginClick}
              className="bg-primary text-primary-foreground"
              data-testid="button-login"
            >
              Start Making a Difference
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg hover-elevate ${
                  location === item.path ? 'bg-accent text-primary' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            ))}
            <Button
              onClick={() => {
                onLoginClick();
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-primary text-primary-foreground"
            >
              Start Making a Difference
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
