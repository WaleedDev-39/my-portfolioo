'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#*';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerScramble = () => {
    if (reducedMotion) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    let frame = 0;
    const totalFrames = Math.max(14, text.length * 1.4);

    const step = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setScrambled(next);
      if (frame < totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setScrambled(null);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <span className={className} onMouseEnter={triggerScramble}>
      {scrambled ?? text}
    </span>
  );
}
