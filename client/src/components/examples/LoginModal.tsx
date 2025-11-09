import { useState } from 'react';
import LoginModal from '../LoginModal';
import { Button } from '@/components/ui/button';

export default function LoginModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Login Modal</Button>
      <LoginModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
