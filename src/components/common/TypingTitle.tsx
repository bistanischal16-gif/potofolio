import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypingTitleProps {
  titles: string[];
  className?: string;
}

export function TypingTitle({ titles, className = '' }: TypingTitleProps) {
  const prefersReduced = useReducedMotion();
  const safeTitles = titles.length > 0 ? titles : ['IT Student & Aspiring Full-Stack Developer'];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(safeTitles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(safeTitles[0]);
      return;
    }

    const current = safeTitles[titleIndex % safeTitles.length];
    let timeoutId: number;

    if (!isDeleting && displayText === current) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % safeTitles.length);
    } else {
      const nextLength = displayText.length + (isDeleting ? -1 : 1);
      const delay = isDeleting ? 28 : 52;
      timeoutId = window.setTimeout(() => {
        setDisplayText(current.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, titleIndex, safeTitles, prefersReduced]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{prefersReduced ? safeTitles[0] : displayText}</span>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-accent-primary"
        />
      )}
    </span>
  );
}
