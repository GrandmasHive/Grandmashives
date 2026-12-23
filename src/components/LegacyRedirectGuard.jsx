import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LEGACY_REDIRECTS } from '../routes';

// Sends any old address to its current page (in-app links; vercel.json covers direct visits).
const LegacyRedirectGuard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = LEGACY_REDIRECTS[location.pathname];
    if (target) {
      navigate(target, { replace: true });
    }
  }, [location.pathname, navigate]);

  return null;
};

export default LegacyRedirectGuard;
