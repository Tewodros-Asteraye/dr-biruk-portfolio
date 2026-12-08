import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_PORTFOLIO_CONTENT } from '@/data/content';
import { PortfolioDataContext } from '@/context/portfolioContext';

export type PortfolioContent = typeof DEFAULT_PORTFOLIO_CONTENT;
type PortfolioSnapshot = Omit<Partial<PortfolioContent>, 'profile'> & {
  profile?: Partial<PortfolioContent['profile']> & {
    about?: Partial<PortfolioContent['profile']['about']>;
  };
};
export function PortfolioDataProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(DEFAULT_PORTFOLIO_CONTENT);

  const refresh = useCallback(async () => {
    const response = await fetch('/api/content');
    if (!response.ok) throw new Error(`Portfolio content request failed (${response.status})`);
    const snapshot = (await response.json()) as PortfolioSnapshot;
    setContent((current) => ({
      ...current,
      ...snapshot,
      profile: {
        ...current.profile,
        ...snapshot.profile,
        about: { ...current.profile.about, ...snapshot.profile?.about },
        heroStats: snapshot.profile?.heroStats ?? current.profile.heroStats,
      },
    }));
  }, []);

  useEffect(() => {
    void refresh().catch((error: unknown) => {
      console.warn('Using built-in portfolio content because the content API is unavailable.', error);
    });

    const updates = new EventSource('/api/content/events');
    updates.addEventListener('content-update', () => {
      void refresh().catch((error: unknown) => {
        console.error('Could not reload updated portfolio content.', error);
      });
    });
    return () => updates.close();
  }, [refresh]);

  const value = useMemo(() => ({ content, refresh }), [content, refresh]);
  return <PortfolioDataContext.Provider value={value}>{children}</PortfolioDataContext.Provider>;
}
