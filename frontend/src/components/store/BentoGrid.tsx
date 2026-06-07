import type { ReactNode } from 'react';
import './BentoGrid.css';

const spanPattern = ['span-8', 'span-4', 'span-3', 'span-3', 'span-6', 'span-6', 'span-4', 'span-4', 'span-4'];

interface BentoGridProps {
  children: ReactNode[];
}

export function BentoGrid({ children }: BentoGridProps) {
  return (
    <div className="bento-grid">
      {children.map((child, index) => (
        <div key={index} className={`bento-cell ${spanPattern[index % spanPattern.length]}`}>
          {child}
        </div>
      ))}
    </div>
  );
}
