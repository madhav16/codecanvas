import { useCallback } from 'react';
import LZString from 'lz-string';

export function useShareableUrl() {
  const encodeState = useCallback((html, css, js) => {
    try {
      const data = JSON.stringify({ html, css, js });
      const compressed = LZString.compressToEncodedURIComponent(data);
      const url = new URL(window.location.href);
      url.hash = compressed;
      return url.toString();
    } catch (e) {
      console.warn('Failed to encode state:', e);
      return window.location.href;
    }
  }, []);

  const decodeState = useCallback(() => {
    try {
      const hash = window.location.hash.slice(1);
      if (!hash) return null;
      const decompressed = LZString.decompressFromEncodedURIComponent(hash);
      if (!decompressed) return null;
      return JSON.parse(decompressed);
    } catch (e) {
      console.warn('Failed to decode state:', e);
      return null;
    }
  }, []);

  const updateUrl = useCallback((html, css, js) => {
    try {
      const data = JSON.stringify({ html, css, js });
      const compressed = LZString.compressToEncodedURIComponent(data);
      window.history.replaceState(null, '', `#${compressed}`);
    } catch (e) {
      console.warn('Failed to update URL:', e);
    }
  }, []);

  return { encodeState, decodeState, updateUrl };
}
