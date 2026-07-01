import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from '../router';
import AquariumNavbar from './AquariumNavbar';
import { siteMeta } from '../config/siteMeta';

const Footer = lazy(() => import('./Footer'));

const pageTitles: Record<string, string> = {
  '/': siteMeta.websiteName,
  '/about': '私たちについて',
  '/exhibits': '展示',
  '/marine-life': '生きもの図鑑',
  '/visit': '来館ガイド',
  '/conservation': '海を守る取り組み',
  '/contact': 'お問い合わせ',
  '/privacy-policy': 'プライバシーポリシー',
  '/terms': '利用規約',
};

const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const currentTitle = pageTitles[pathname] ?? siteMeta.websiteName;
    document.title =
      pathname === '/'
        ? `${siteMeta.websiteName} | ${siteMeta.tagline}`
        : `${currentTitle} | ${siteMeta.websiteName}`;
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowFooter(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AquariumNavbar />
      <main>
        {children}
      </main>
      {showFooter && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
    </>
  );
};

export default Layout;
