import { createContext } from 'react';
import type { DEFAULT_PORTFOLIO_CONTENT } from '@/data/content';

export type PortfolioContent = typeof DEFAULT_PORTFOLIO_CONTENT;
type PortfolioDataValue = {
  content: PortfolioContent;
  refresh: () => Promise<void>;
};

export const PortfolioDataContext = createContext<PortfolioDataValue | null>(null);
