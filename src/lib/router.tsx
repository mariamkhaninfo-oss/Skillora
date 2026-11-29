import React, { createContext, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  hash: '',
  navigate: () => {},
});

function parseUrl(raw: string): { pathname: string; hash: string } {
  const [pathPart, hashPart] = raw.split('#');
  const normalizedPath = pathPart && pathPart.startsWith('/') ? pathPart : `/${pathPart || ''}`;
  return {
    pathname: normalizedPath === '' ? '/' : normalizedPath.replace(/\/+$/, '') || '/',
    hash: hashPart ? `#${hashPart}` : '',
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname.replace(/\/+$/, '') || '/',
    hash: window.location.hash || '',
  }));

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname.replace(/\/+$/, '') || '/',
        hash: window.location.hash || '',
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    const parsed = parseUrl(to);
    const fullTarget = `${parsed.pathname}${parsed.hash}`;

    if (fullTarget !== `${window.location.pathname}${window.location.hash}`) {
      window.history.pushState({}, '', fullTarget);
    }

    setLocationState(parsed);

    if (parsed.hash) {
      requestAnimationFrame(() => {
        const targetEl = document.getElementById(parsed.hash.slice(1));
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function AppLink({ href, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      href.startsWith('http') ||
      href.startsWith('mailto:')
    ) {
      return;
    }

    e.preventDefault();
    onClick?.(e);
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
