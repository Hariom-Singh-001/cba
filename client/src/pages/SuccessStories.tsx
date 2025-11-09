import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import StoryModal from '@/components/StoryModal';
import { MessageSquare, Heart, Droplet, Stethoscope } from 'lucide-react';
import medicalTeamImage from '@assets/generated_images/Medical_Team_Collaboration_5d5717d0.png';

export default function SuccessStories() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const stories = [
    {
      id: 1,
      title: 'A Second Chance at Life',
      author: 'Michael Chen',
      type: 'blood-donation',
      excerpt: 'After a severe accident, I needed 8 units of blood. Thanks to generous donors through CBA, I\'m alive today and spending precious time with my family.',
      date: '2 days ago',
    },
    {
      id: 2,
      title: 'Community Helped Fund My Surgery',
      author: 'Sarah Johnson',
      type: 'fundraising',
      excerpt: 'The CBA community raised $45,000 for my heart surgery. I\'m forever grateful to every single person who contributed to my campaign.',
      date: '1 week ago',
    },
    {
      id: 3,
      title: 'Oxygen Concentrator Saved My Mother',
      author: 'David Patel',
      type: 'equipment',
      excerpt: 'During the pandemic, we desperately needed an oxygen concentrator. Someone donated one through CBA, and it saved my mother\'s life.',
      date: '2 weeks ago',
    },
    {
      id: 4,
      title: 'From Recipient to Regular Donor',
      author: 'Emma Williams',
      type: 'blood-donation',
      excerpt: 'I received blood donations during childbirth complications. Now I donate regularly to pay it forward and help others in need.',
      date: '3 weeks ago',
    },
    {
      id: 5,
      title: 'Cancer Treatment Made Possible',
      author: 'James Rodriguez',
      type: 'fundraising',
      excerpt: 'My cancer treatment was beyond our financial reach. The CBA community rallied together and made the impossible possible.',
      date: '1 month ago',
    },
    {
      id: 6,
      title: 'Wheelchair Changed Everything',
      author: 'Lisa Martinez',
      type: 'equipment',
      excerpt: 'After my accident, mobility was a challenge. A donated wheelchair through CBA gave me my independence back.',
      date: '1 month ago',
    },
  ];

  const getStoryIcon = (type: string) => {
    switch (type) {
      case 'blood-donation':
        return <Droplet className="h-4 w-4" />;
      case 'fundraising':
        return <Heart className="h-4 w-4" />;
      case 'equipment':
        return <Stethoscope className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStoryBadge = (type: string) => {
    const badges = {
      'blood-donation': { label: 'Blood Donation', className: 'bg-primary' },
      'fundraising': { label: 'Fundraising', className: 'bg-secondary' },
      'equipment': { label: 'Equipment', className: 'bg-accent' },
    };
    return badges[type as keyof typeof badges] || { label: 'Story', className: 'bg-muted' };
  };

  const filteredStories = activeTab === 'all' 
    ? stories 
    : stories.filter(story => story.type === activeTab);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-80 rounded-lg overflow-hidden mb-12">
            <img
              src={medicalTeamImage}
              alt="Success Stories"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50 flex items-center">
              <div className="max-w-2xl px-8">
                <MessageSquare className="h-16 w-16 mb-4 text-primary" />
                <h1 className="text-4xl sm:text-5xl font-bold mb-4">Success Stories</h1>
                <p className="text-xl text-foreground/90 mb-6">
                  Real stories from real people whose lives were changed by the CBA community
                </p>
                <Button
                  size="lg"
                  onClick={() => setIsStoryModalOpen(true)}
                  className="bg-primary text-primary-foreground"
                  data-testid="button-share-story"
                >
                  Share Your Story
                </Button>
              </div>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="all" data-testid="tab-all-stories">All Stories</TabsTrigger>
              <TabsTrigger value="blood-donation" data-testid="tab-blood-donation">Blood Donation</TabsTrigger>
              <TabsTrigger value="fundraising" data-testid="tab-fundraising">Fundraising</TabsTrigger>
              <TabsTrigger value="equipment" data-testid="tab-equipment">Equipment</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => {
              const badge = getStoryBadge(story.type);
              return (
                <Card key={story.id} className="p-6 hover-elevate flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={badge.className} data-testid={`badge-${story.id}`}>
                      <span className="flex items-center gap-1">
                        {getStoryIcon(story.type)}
                        {badge.label}
                      </span>
                    </Badge>
                    <span className="text-xs text-muted-foreground">{story.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">By {story.author}</p>
                  <p className="text-muted-foreground mb-4 flex-grow">{story.excerpt}</p>
                  
                  <Button
                    variant="outline"
                    className="w-full"
                    data-testid={`button-read-more-${story.id}`}
                  >
                    Read Full Story
                  </Button>
                </Card>
              );
            })}
          </div>

          {filteredStories.length === 0 && (
            <div className="text-center py-16">
              <MessageSquare className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-2xl font-semibold mb-2">No stories yet</h3>
              <p className="text-muted-foreground mb-6">Be the first to share your story!</p>
              <Button
                onClick={() => setIsStoryModalOpen(true)}
                className="bg-primary"
              >
                Share Your Story
              </Button>
            </div>
          )}
        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <StoryModal isOpen={isStoryModalOpen} onClose={() => setIsStoryModalOpen(false)} />
    </div>
  );
}
