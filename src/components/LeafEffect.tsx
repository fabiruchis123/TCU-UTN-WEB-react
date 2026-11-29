import React from 'react';

interface LeafEffectProps {
  isConstruction?: boolean;
}

const STATIC_LEAVES = [
  { id: 1, left: 6, duration: 16, delay: 0, size: 16 },
  { id: 2, left: 19, duration: 21, delay: -6, size: 14 },
  { id: 3, left: 34, duration: 18, delay: -11, size: 18 },
  { id: 4, left: 52, duration: 24, delay: -4, size: 15 },
  { id: 5, left: 68, duration: 19, delay: -9, size: 17 },
  { id: 6, left: 82, duration: 22, delay: -14, size: 14 },
  { id: 7, left: 91, duration: 17, delay: -3, size: 16 },
];

export const LeafEffect: React.FC<LeafEffectProps> = ({ isConstruction = false }) => {
  return (
    <div id="leaf-container" aria-hidden="true" style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {STATIC_LEAVES.map((leaf) => (
        <img
          key={leaf.id}
          src="/images/hoja.svg"
          alt=""
          className="leaf"
          loading="lazy"
          decoding="async"
          style={{
            left: `${leaf.left}%`,
            top: 0,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
            animationName: isConstruction ? 'fall-construccion' : 'fall',
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
};

export default LeafEffect;
