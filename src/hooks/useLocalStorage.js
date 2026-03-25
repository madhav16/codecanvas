import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'codecanvas_state';

export function useLocalStorage() {
  const [isLoaded, setIsLoaded] = useState(false);

  const loadState = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load from localStorage:', e);
    }
    return null;
  }, []);

  const saveState = useCallback((html, css, js) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ html, css, js, timestamp: Date.now() }));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, []);

  const clearState = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to clear localStorage:', e);
    }
  }, []);

  return { loadState, saveState, clearState, isLoaded, setIsLoaded };
}
