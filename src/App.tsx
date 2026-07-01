import { lazy, Suspense, type ReactNode } from 'react';
import { Router, useLocation } from './router';
import Layout from './components/Layout';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Exhibits = lazy(() => import('./pages/Exhibits'));
const MarineLife = lazy(() => import('./pages/MarineLife'));
const VisitGuide = lazy(() => import('./pages/VisitGuide'));
const Conservation = lazy(() => import('./pages/Conservation'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));

const withSuspense = (children: ReactNode) => (
  <Suspense fallback={null}>{children}</Suspense>
);

const getRoute = (pathname: string) => {
  switch (pathname) {
    case '/about':
      return withSuspense(<About />);
    case '/exhibits':
      return withSuspense(<Exhibits />);
    case '/marine-life':
      return withSuspense(<MarineLife />);
    case '/visit':
      return withSuspense(<VisitGuide />);
    case '/conservation':
      return withSuspense(<Conservation />);
    case '/contact':
      return withSuspense(<Contact />);
    case '/privacy-policy':
      return withSuspense(<PrivacyPolicy />);
    case '/terms':
      return withSuspense(<Terms />);
    default:
      return <Home />;
  }
};

const AppRoutes = () => {
  const { pathname } = useLocation();

  return <Layout>{getRoute(pathname)}</Layout>;
};

const App = () => {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;
