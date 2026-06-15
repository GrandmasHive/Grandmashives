import React, { useEffect, useRef } from 'react';
import useIsDesktop from './useIsDesktop';

const CanvasCursor = () => {
  const isDesktop = useIsDesktop();
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const mousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isDesktop) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.arc(mousePosition.current.x, mousePosition.current.y, 20, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgba(219,255,0,0.3)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(219,255,0,0.8)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mousePosition.current.x, mousePosition.current.y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgba(219,255,0,0.8)';
      ctx.fill();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 9999,
      }}
    />
  );
};

export default CanvasCursor;
