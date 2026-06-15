import { useState, useEffect } from 'react';

const getIsDesktop = () =>
  window.innerWidth > 1024 && !('ontouchstart' in window) && navigator.maxTouchPoints === 0;

export default function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return getIsDesktop();
  });

  useEffect(() => {
    const update = () => setIsDesktop(getIsDesktop());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return isDesktop;
}
