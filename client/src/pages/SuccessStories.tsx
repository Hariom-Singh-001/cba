import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import LoginModal from '@/components/LoginModal';
import { MessageSquare, Quote } from 'lucide-react';

interface Story {
  id: number;
  name: string;
  story: string;
  image?: string;
}

export default function SuccessStories() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [stories, setStories] = useState<Story[]>([]);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    story: ''
  });

  // 1. Fetch Stories on Load
  useEffect(() => {
    fetch('/api/stories')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setStories(data);
        } else {
          setStories([]);
        }
      })
      .catch((err) => console.error("Failed to load stories:", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Submit New Story
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Your story has been shared!");
        const newStory = await response.json();
        setStories(prev => [...prev, newStory]); // Add to list instantly
        setFormData({ name: '', story: '' }); // Reset form
      } else {
        alert("Failed to share story.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Real Stories, Real Impact</h1>
            <p className="text-xl text-muted-foreground">
              Read how our community is changing lives, one act of kindness at a time.
            </p>
          </div>

          {/* Share Your Story Form */}
          <Card className="p-8 mb-16 border-primary/20 bg-primary/5">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Share Your Experience</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Your Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  placeholder="John D." 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-background"
                />
              </div>
              
              <div>
                <Label htmlFor="story">Your Story</Label>
                <Textarea 
                  id="story" 
                  name="story" 
                  placeholder="How did blood donation or this platform help you?" 
                  required 
                  value={formData.story}
                  onChange={handleChange}
                  className="bg-background h-32"
                />
              </div>

              <Button type="submit" size="lg">Publish Story</Button>
            </form>
          </Card>

          {/* Stories List */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold border-b pb-4">Latest Stories</h3>
            
            {stories.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No stories yet. Be the first to share yours!</p>
            ) : (
              <div className="grid gap-6">
                {stories.map((story) => (
                  <Card key={story.id} className="p-6">
                    <Quote className="h-8 w-8 text-primary/20 mb-4" />
                    <p className="text-lg mb-4 italic text-foreground/80">"{story.story}"</p>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold">
                        {story.name.charAt(0)}
                      </div>
                      <span className="font-semibold">{story.name}</span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>

      <Chatbot />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}