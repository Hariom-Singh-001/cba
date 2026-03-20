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
import ParticleBackground from '@/components/ParticleBackground';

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
    <div className="min-h-screen text-white">
      <ParticleBackground />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-white">Real Stories, Real Impact</h1>
            <p className="text-xl text-gray-400">
              Read how our community is changing lives, one act of kindness at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Share Your Story Form (Sticky Left) */}
            <div className="lg:col-span-1">
              <Card className="p-8 sticky top-24 border-white/10 bg-white/5 backdrop-blur-xl shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white">Share Your Experience</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-300">Your Name</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      placeholder="e.g. John D." 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-11"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="story" className="text-sm font-semibold text-gray-300">Your Impact Story</Label>
                    <Textarea 
                      id="story" 
                      name="story" 
                      placeholder="Tell the community how blood donation or CBA helped you..." 
                      required 
                      value={formData.story}
                      onChange={handleChange}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-40 resize-none p-4"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full text-lg font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
                    Publish My Story
                  </Button>
                  
                  <p className="text-xs text-center text-gray-500 italic mt-4">
                    By publishing, you agree to share your story with the CBA community.
                  </p>
                </form>
              </Card>
            </div>

            {/* Stories List (Right Grid) */}
            <div className="lg:col-span-2 space-y-8">
              <h3 className="text-3xl font-bold flex items-center gap-3 text-white">
                Latest Stories 
                <span className="text-sm font-normal text-gray-400 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                  {stories.length}
                </span>
              </h3>
              
              {stories.length === 0 ? (
                <Card className="p-12 border-dashed border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center justify-center text-center">
                  <p className="text-gray-500 text-lg mb-4">No stories yet. Be the first to inspire others!</p>
                  <div className="h-20 w-20 rounded-full bg-white/5 flex items-center justify-center">
                    <Quote className="h-10 w-10 text-gray-600" />
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {stories.map((story) => (
                    <Card key={story.id} className="p-6 flex flex-col bg-white/5 border-white/10 backdrop-blur-xl hover:border-primary/50 transition-all duration-300 border-l-4 border-l-primary shadow-md">
                      <Quote className="h-10 w-10 text-primary/20 mb-4 flex-shrink-0" />
                      <p className="text-base mb-6 italic text-gray-300 flex-grow leading-relaxed">"{story.story}"</p>
                      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary font-bold border border-primary/10">
                          {story.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold block text-sm text-white">{story.name}</span>
                          <span className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">Verified Story</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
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