import { lazy, Suspense, useEffect, useState } from 'react';
import AquariumTunnelHero from '../components/AquariumTunnelHero';

const HomeContent = lazy(() => import('./HomeContent'));

const Home = () => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowContent(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AquariumTunnelHero />
      {showContent && (
        <Suspense fallback={null}>
          <HomeContent />
        </Suspense>
      )}
    </>
  );
};

export default Home;
