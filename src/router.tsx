import { createContext, useCallback, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

type RouterValue = {
  pathname: string;
  navigate: (to: string) => void;
};

const RouterContext = createContext<RouterValue | null>(null);

const currentPath = () => window.location.pathname;

export const Router = ({ children }: { children: ReactNode }) => {
  const [pathname, setPathname] = useState(currentPath);

  useEffect(() => {
    const handlePopState = () => setPathname(currentPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to === window.location.pathname) {
      return;
    }

    window.history.pushState(null, '', to);
    setPathname(currentPath());
  }, []);

  const value = useMemo(() => ({ pathname, navigate }), [navigate, pathname]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export const useLocation = () => {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error('useLocation must be used within Router');
  }

  return { pathname: router.pathname };
};

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
};

export const Link = ({ to, onClick, children, ...props }: LinkProps) => {
  const router = useContext(RouterContext);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      props.target
    ) {
      return;
    }

    event.preventDefault();
    router?.navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
