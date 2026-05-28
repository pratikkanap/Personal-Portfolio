"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
};

export function Typewriter({ words }: TypewriterProps) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = words[wordIndex];
    const speed = typing ? 85 : 45;

    const timeout = setTimeout(() => {
      if (typing) {
        const next = current.slice(0, display.length + 1);
        setDisplay(next);
        if (next === current) {
          setTimeout(() => setTyping(false), 1000);
        }
      } else {
        const next = current.slice(0, display.length - 1);
        setDisplay(next);
        if (next.length === 0) {
          setTyping(true);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [display, typing, wordIndex, words]);

  return (
    <span className="inline-flex min-h-8 items-center text-cyan-300">
      {display}
      <span className="ml-1 h-6 w-[2px] animate-pulse bg-cyan-300" />
    </span>
  );
}

