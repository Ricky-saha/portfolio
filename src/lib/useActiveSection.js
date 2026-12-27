import { useCallback, useSyncExternalStore } from 'react';

function subscribe(onChange) {
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  return () => {
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
  };
}

// Returns the id of the last section whose top has passed the upper third of the
// viewport. `ids` must be a stable array in document order.
export function useActiveSection(ids) {
  const getSnapshot = useCallback(() => {
    const { scrollHeight } = document.documentElement;
    const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
    if (atBottom) return ids.at(-1);

    const line = window.innerHeight / 3;
    return ids.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= line) ?? ids[0];
  }, [ids]);

  return useSyncExternalStore(subscribe, getSnapshot);
}
