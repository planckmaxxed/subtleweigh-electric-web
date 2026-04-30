'use client';

import { useEffect, useState } from 'react';

const phrases = [
  'At Subtleweigh, we craft solutions that drive industrial progress.',
  'At Subtleweigh, you’ll do more than contribute—you’ll create.',
  'Join a team 🤜🤛 where your ideas 💡 matter, and your work 🔧 shapes the future 🚀 of automation 🤖 and weighing technology 🦾.',
];

const TYPE_MS = 38;
const ERASE_MS = 18;
const HOLD_AT_FULL = 1800;
const HOLD_AT_EMPTY = 350;

export default function CareersTypewriter() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing'>('typing');

  useEffect(() => {
    const target = phrases[phraseIdx];
    const next = phrases[(phraseIdx + 1) % phrases.length];
    // Erase only down to the longest shared prefix with the next phrase
    const commonPrefix = sharedPrefix(target, next);
    let timer: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (text.length < target.length) {
        timer = setTimeout(() => {
          const chars = Array.from(target);
          setText(chars.slice(0, Array.from(text).length + 1).join(''));
        }, TYPE_MS);
      } else {
        timer = setTimeout(() => setPhase('holding'), 0);
      }
    } else if (phase === 'holding') {
      timer = setTimeout(() => setPhase('erasing'), HOLD_AT_FULL);
    } else {
      // erasing — stop at the shared prefix with the next phrase
      if (text.length > commonPrefix.length) {
        timer = setTimeout(() => {
          const chars = Array.from(text);
          setText(chars.slice(0, chars.length - 1).join(''));
        }, ERASE_MS);
      } else {
        timer = setTimeout(() => {
          setPhraseIdx((i) => (i + 1) % phrases.length);
          setPhase('typing');
        }, HOLD_AT_EMPTY);
      }
    }

    return () => clearTimeout(timer);
  }, [text, phase, phraseIdx]);

  return (
    <p className="min-h-[5rem] text-2xl font-medium leading-relaxed text-zinc-900 sm:text-3xl sm:leading-snug">
      {text}
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-red-700 animate-pulse"
      />
    </p>
  );
}

function sharedPrefix(a: string, b: string): string {
  const ac = Array.from(a);
  const bc = Array.from(b);
  let i = 0;
  while (i < ac.length && i < bc.length && ac[i] === bc[i]) i++;
  return ac.slice(0, i).join('');
}
