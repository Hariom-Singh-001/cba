import { useState } from 'react';
import StoryModal from '../StoryModal';
import { Button } from '@/components/ui/button';

export default function StoryModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Share Story</Button>
      <StoryModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
