
import React from 'react';

interface FloatingTextProps {
  x: number;
  y: number;
  value: string;
  onComplete: () => void;
}

export const FloatingText: React.FC<FloatingTextProps> = ({ x, y, value, onComplete }) => {
  React.useEffect(() => {
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className="float-number text-xl md:text-2xl drop-shadow-lg"
      style={{ left: x, top: y }}
    >
      +{value}
    </div>
  );
};
