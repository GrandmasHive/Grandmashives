import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { titleForPath } from '../pageMeta';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titleForPath(pathname);
  }, [pathname]);

  return null;
};

export default ScrollToTop;