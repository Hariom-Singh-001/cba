import { useEffect, useState } from 'react';

const ads = [
  { id: 1, text: 'Save Lives', color: 'bg-primary' },
  { id: 2, text: 'Donate Blood', color: 'bg-destructive' },
  { id: 3, text: 'Fund Care', color: 'bg-secondary' },
  { id: 4, text: 'Support Health', color: 'bg-accent' },
];

export default function AdSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div
      className="fixed left-0 top-20 bottom-0 w-16 bg-card/50 backdrop-blur-sm border-r border-border z-40 hidden lg:flex flex-col items-center py-8 gap-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {ads.map((ad, index) => (
        <div
          key={ad.id}
          className={`w-12 h-12 rounded-md flex items-center justify-center text-xs font-semibold text-white transition-all duration-500 ${
            ad.color
          } ${index === currentIndex ? 'scale-110 opacity-100' : 'scale-90 opacity-50'}`}
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          {ad.text}
        </div>
      ))}
    </div>
  );
}
