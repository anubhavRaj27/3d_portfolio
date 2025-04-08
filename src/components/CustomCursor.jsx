import React, { useState, useEffect } from 'react';

export default function CustomCursor() {
  // Track the cursor coordinates in state
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isInBlendZone, setIsInBlendZone] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      setCoords({ x: clientX, y: clientY });

      const hoveredElement = document.elementFromPoint(clientX, clientY);
      const isBlend = hoveredElement?.closest('.blend-zone');
      setIsInBlendZone(!!isBlend);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      className={`invert-cursor ${isInBlendZone ? 'blend-active' : ''}`}
      style={{
        left: coords.x,
        top: coords.y
      }}
    />
  );
}
