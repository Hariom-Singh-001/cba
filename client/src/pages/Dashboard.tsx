import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Users, 
  Droplets, 
  Package, 
  MessageSquare, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity,
  CreditCard,
  History
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import ParticleBackground from '@/components/ParticleBackground';

export default function Dashboard() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("cba_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const stats = [
    { label: 'Total Contributions', value: '$12,450', change: '+12.5%', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Blood Donated', value: '450 ml', change: '+5%', icon: Droplets, color: 'text-red-400' },
    { label: 'Active Campaigns', value: '8', change: '-2%', icon: Activity, color: 'text-blue-400' },
    { label: 'Network Reach', value: '1.2k', change: '+18%', icon: Users, color: 'text-purple-400' },
  ];

  const recentActivities = [
    { id: 1, type: 'donation', title: 'Donated to Heart Surgery Fund', amount: '$50', date: '2 hours ago', icon: CreditCard },
    { id: 2, type: 'blood', title: 'Blood Donation Appointment', status: 'Confirmed', date: 'Tomorrow, 10:00 AM', icon: Droplets },
    { id: 3, type: 'equipment', title: 'Wheelchair Request', status: 'In Review', date: 'Yesterday', icon: Package },
    { id: 4, type: 'story', title: 'Published a Success Story', date: '3 days ago', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen text-white overflow-x-hidden">
      <ParticleBackground />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />

      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">
              Welcome back, <span className="text-primary">{user?.username || 'Guest'}</span>
            </h1>
            <p className="text-gray-400">Here's what's happening with your CBA impact today.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-white flex gap-2">
              <History className="h-4 w-4" /> Activity Log
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-6 shadow-lg shadow-primary/20">
              New Contribution
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <Card key={idx} className="bg-white/5 border-white/10 backdrop-blur-xl p-6 hover:border-primary/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-primary/20 transition-colors`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className={`flex items-center text-xs font-medium ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change}
                  {stat.change.startsWith('+') ? <ArrowUpRight className="h-3 w-3 ml-1" /> : <ArrowDownRight className="h-3 w-3 ml-1" />}
                </div>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.label}</h3>
              <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Activity Feed */}
          <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Recent Impact</h2>
              <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/5">View All</Button>
            </div>
            
            <div className="space-y-6">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                  <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <activity.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-semibold text-lg mb-1">{activity.title}</h4>
                    <div className="flex items-center gap-3">
                      {activity.amount && <span className="text-green-400 font-medium">{activity.amount}</span>}
                      {activity.status && <span className="text-blue-400 font-medium px-2 py-0.5 bg-blue-400/10 rounded text-xs">{activity.status}</span>}
                      <span className="text-gray-500 text-sm">{activity.date}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions / Suggestions */}
          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-primary/20 to-purple-600/20 border-primary/20 backdrop-blur-xl p-8">
              <h3 className="text-xl font-bold mb-4">Goal Progress</h3>
              <p className="text-gray-400 text-sm mb-6">You are only $250 away from reaching your monthly donation goal of $1,500.</p>
              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden mb-6">
                <div className="bg-primary h-full w-[83%] shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
              </div>
              <Button className="w-full bg-white text-black hover:bg-gray-200 font-bold">Complete Goal</Button>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-8">
              <h3 className="text-xl font-bold mb-6">Recommended for You</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all">
                  <h4 className="font-semibold mb-2">Emergency O- Blood Needed</h4>
                  <p className="text-gray-500 text-xs mb-3">City Hospital • 2.5km away</p>
                  <Button size="sm" variant="outline" className="w-full border-red-400/30 text-red-400 hover:bg-red-400/10">I can help</Button>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all">
                  <h4 className="font-semibold mb-2">Wheelchair for Pediatric Unit</h4>
                  <p className="text-gray-500 text-xs mb-3">Goal: $850 • 90% Funded</p>
                  <Button size="sm" variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/10">Contribute $10</Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
