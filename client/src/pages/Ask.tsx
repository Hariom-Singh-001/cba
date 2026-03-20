import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Send, User, Bot, Sparkles } from 'lucide-react';

export default function Ask() {
  const [messages, setMessages] = useState<{ text: string; isUser: boolean; timestamp: Date }[]>([
    { 
      text: "Hello! I'm your CBA AI Assistant. How can I help you today? You can ask about blood donation, medical equipment, or fundraising.", 
      isUser: false,
      timestamp: new Date()
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = { text: input, isUser: true, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    // Mock response logic
    setTimeout(() => {
      let responseText = "I'm processing your request. Our team will get back to you soon!";
      
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('blood') || lowerInput.includes('donate')) {
        responseText = "To donate blood, you can visit our 'Donate Blood' page. We have several centers across the city. Would you like me to help you find the nearest one?";
      } else if (lowerInput.includes('equipment') || lowerInput.includes('medical')) {
        responseText = "You can request or donate medical equipment through our 'Medical Equipment' section. We facilitate the sharing of wheelchairs, oxygen concentrators, and more.";
      } else if (lowerInput.includes('fund') || lowerInput.includes('money') || lowerInput.includes('raise')) {
        responseText = "Our 'Raise Funds' feature allows you to start a campaign for medical expenses. You'll need to provide some documentation to get started.";
      }

      setMessages(prev => [...prev, { 
        text: responseText, 
        isUser: false,
        timestamp: new Date()
      }]);
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl h-[calc(100vh-120px)] flex flex-col">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-3">
          <Sparkles className="text-primary h-8 w-8" />
          Ask CBA Assistant
        </h1>
        <p className="text-muted-foreground">Your AI-powered companion for all healthcare queries</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden border-2 shadow-xl">
        {/* Chat Header */}
        <div className="p-4 border-b bg-muted/50 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">CBA Support Bot</h3>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-muted-foreground">Online & Ready to help</span>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${msg.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.isUser ? 'bg-secondary' : 'bg-primary'
                }`}>
                  {msg.isUser ? <User className="h-4 w-4 text-secondary-foreground" /> : <Bot className="h-4 w-4 text-primary-foreground" />}
                </div>
                <div>
                  <div
                    className={`rounded-2xl px-4 py-2 shadow-sm ${
                      msg.isUser
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-card border border-border rounded-tl-none'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1 block">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t bg-background">
          <div className="flex gap-3 items-center">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your question here..."
              className="flex-1 h-12 rounded-xl border-2 focus-visible:ring-primary"
            />
            <Button
              onClick={handleSend}
              size="icon"
              className="h-12 w-12 rounded-xl shadow-lg hover:scale-105 transition-transform"
              disabled={!input.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-[10px] text-center text-muted-foreground mt-3">
            Powered by CBA AI. Always verify important medical information with professionals.
          </p>
        </div>
      </Card>
    </div>
  );
}
