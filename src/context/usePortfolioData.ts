import { useContext } from 'react';
import { PortfolioDataContext } from '@/context/portfolioContext';

export function usePortfolioData() {
  const context = useContext(PortfolioDataContext);
  if (!context) throw new Error('usePortfolioData must be used within PortfolioDataProvider');
  return context;
}
