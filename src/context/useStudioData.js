import { createContext, useContext } from 'react';

export const StudioDataContext = createContext(null);

export function useStudioData() {
  const ctx = useContext(StudioDataContext);
  if (!ctx) {
    throw new Error('useStudioData must be used inside StudioDataProvider');
  }
  return ctx;
}
