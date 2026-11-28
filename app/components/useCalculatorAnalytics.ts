'use client';

import { useEffect, useMemo } from 'react';
import { createCalculatorEngagementTracker } from '@/lib/analytics';

export function useCalculatorAnalytics(calculator: 'tco' | 'eor', path: string) {
  const tracker = useMemo(() => createCalculatorEngagementTracker(calculator, path), [calculator, path]);
  useEffect(() => {
    const beforeVendorClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="/go/"]')) tracker.flush();
    };
    const onHidden = () => { if (document.visibilityState === 'hidden') tracker.flush(); };
    window.addEventListener('pagehide', tracker.flush);
    document.addEventListener('visibilitychange', onHidden);
    document.addEventListener('click', beforeVendorClick, true);
    return () => {
      tracker.flush();
      window.removeEventListener('pagehide', tracker.flush);
      document.removeEventListener('visibilitychange', onHidden);
      document.removeEventListener('click', beforeVendorClick, true);
    };
  }, [tracker]);
  return tracker;
}
