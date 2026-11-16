import React, { useEffect, useState, useRef } from 'react';

interface CountUpProps {
  value: string;
  className?: string;
  duration?: number;
}

export const CountUp: React.FC<CountUpProps> = ({ value, className = '', duration = 1800 }) => {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  // Extract number and suffix (e.g. "12+" -> num: 12, suffix: "+", "98.2%" -> num: 98.2, suffix: "%", "100k+" -> num: 100, suffix: "k+")
  const match = value.match(/([\d.]+)(.*)/);
  const targetNum = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const isDecimal = value.includes('.');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const startTime = performance.now();
          const step = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            // EaseOutExpo
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = targetNum * ease;

            setDisplayValue(isDecimal ? current.toFixed(1) : Math.floor(current).toString());

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(isDecimal ? targetNum.toFixed(1) : targetNum.toString());
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, targetNum, duration, isDecimal]);

  return (
    <span ref={elementRef} className={className}>
      {hasAnimated ? `${displayValue}${suffix}` : value}
    </span>
  );
};
