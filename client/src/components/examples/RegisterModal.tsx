import { useState } from 'react';
import RegisterModal from '../RegisterModal';
import { Button } from '@/components/ui/button';

export default function RegisterModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Register</Button>
      <RegisterModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
