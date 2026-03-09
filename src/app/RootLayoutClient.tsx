'use client';

import { useEffect, useState } from 'react';
import StyleGuide from '@/components/StyleGuide';
import Chatbot from '@/components/Chatbot';

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const [showStyleGuide, setShowStyleGuide] = useState(false);
  const [buffer, setBuffer] = useState('');
  const SECRET = 'siemprewifiui';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const next = (buffer + e.key).slice(-SECRET.length);
      setBuffer(next);
      if (next === SECRET) {
        setShowStyleGuide(prev => !prev);
        setBuffer('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [buffer]);

  return (
    <>
      {showStyleGuide ? <StyleGuide /> : children}
      <Chatbot />
    </>
  );
}
