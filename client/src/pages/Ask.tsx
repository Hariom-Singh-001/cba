import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ParticleBackground from '@/components/ParticleBackground';

export default function Ask() {
  const [messages, setMessages] = useState<{ text: string; isUser: boolean; timestamp: Date }[]>([
    { 
      text: "Hello! I'm your CBA AI Assistant. How can I help you today?", 
      isUser: false,
      timestamp: new Date()
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage = { text: input, isUser: true, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: currentInput }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch response');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { 
        text: data.text, 
        isUser: false,
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        text: "I'm sorry, I'm having trouble connecting right now. Please try again later.", 
        isUser: false,
        timestamp: new Date()
      }]);
    }
  };

  return (
    <div className="min-h-screen text-white flex flex-col">
      <ParticleBackground />
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      <main className="relative z-10 container mx-auto px-4 pt-24 pb-8 max-w-4xl h-[calc(100vh-40px)] flex flex-col">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold mb-2 flex items-center justify-center gap-3 text-white">
            <Sparkles className="text-primary h-8 w-8" />
            Ask CBA Assistant
          </h1>
          <p className="text-gray-400">Your AI-powered companion for all healthcare queries</p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl rounded-3xl">
          {/* Chat Header */}
          <div className="p-5 border-b border-white/10 bg-white/5 flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/20">
              <Bot className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">CBA Support Bot</h3>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
                <span className="text-xs text-gray-400 font-medium">Online & Ready to help</span>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
              >
                <div className={`flex gap-4 max-w-[85%] ${msg.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                    msg.isUser ? 'bg-secondary border border-secondary/20' : 'bg-primary border border-primary/20'
                  }`}>
                    {msg.isUser ? <User className="h-5 w-5 text-secondary-foreground" /> : <Bot className="h-5 w-5 text-primary-foreground" />}
                  </div>
                  <div className={`flex flex-col ${msg.isUser ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`rounded-2xl px-5 py-3 shadow-md backdrop-blur-sm ${
                        msg.isUser
                          ? 'bg-primary/90 text-white rounded-tr-none'
                          : 'bg-white/10 text-gray-200 border border-white/10 rounded-tl-none'
                      }`}
                    >
                      <p className="text-sm leading-relaxed font-medium">{msg.text}</p>
                    </div>
                    <span className="text-[10px] text-gray-500 mt-2 font-semibold uppercase tracking-wider">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/10 bg-white/5 backdrop-blur-md">
            <div className="flex gap-4 items-center">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your question here..."
                className="flex-1 h-14 rounded-2xl border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus-visible:ring-primary focus-visible:border-primary transition-all text-base"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="h-14 w-14 rounded-2xl shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 hover:scale-105 transition-all"
                disabled={!input.trim()}
              >
                <Send className="h-6 w-6 text-white" />
              </Button>
            </div>
            <p className="text-[10px] text-center text-gray-500 mt-4 font-medium uppercase tracking-widest">
              Powered by CBA AI. Always verify important medical information with professionals.
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}
