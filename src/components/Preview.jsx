import { useRef, useEffect, useMemo, useState, useCallback } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import ConsolePanel from './ConsolePanel';

const DEVICE_SIZES = {
  mobile: { width: 375, label: 'Mobile', icon: '📱' },
  tablet: { width: 768, label: 'Tablet', icon: '📲' },
  desktop: { width: '100%', label: 'Desktop', icon: '🖥️' },
};

export default function Preview({ html: htmlCode, css: cssCode, js: jsCode, device, isConsoleOpen, isLiveMode, runTrigger }) {
  const iframeRef = useRef(null);
  const [logs, setLogs] = useState([]);

  const debouncedHtml = useDebounce(htmlCode, 300);
  const debouncedCss = useDebounce(cssCode, 300);
  const debouncedJs = useDebounce(jsCode || '', 300);

  const [activeHtml, setActiveHtml] = useState(htmlCode);
  const [activeCss, setActiveCss] = useState(cssCode);
  const [activeJs, setActiveJs] = useState(jsCode || '');

  // Live Mode: continually sync debounced changes
  useEffect(() => {
    if (isLiveMode) {
      setActiveHtml(debouncedHtml);
      setActiveCss(debouncedCss);
      setActiveJs(debouncedJs);
    }
  }, [debouncedHtml, debouncedCss, debouncedJs, isLiveMode]);

  // Manual Mode: only sync on runTrigger
  useEffect(() => {
    if (!isLiveMode && runTrigger > 0) {
      setActiveHtml(htmlCode);
      setActiveCss(cssCode);
      setActiveJs(jsCode || '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runTrigger, isLiveMode]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'CONSOLE_MESSAGE') {
        setLogs(prev => [...prev, { level: event.data.level, payload: event.data.payload }]);
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
     setLogs([]);
  }, [activeHtml, activeCss, activeJs]);

  const srcdoc = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script>
    (function() {
      const formatArg = (arg) => {
        if (arg instanceof Error) return arg.message;
        if (typeof arg === 'object') {
          try { return JSON.stringify(arg); } catch(e) { return String(arg); }
        }
        return String(arg);
      };
      const sendToParent = (level, args) => {
        try {
          const payload = Array.from(args).map(formatArg).join(' ');
          window.parent.postMessage({ type: 'CONSOLE_MESSAGE', level, payload }, '*');
        } catch(e) {}
      };
      
      const originalLog = console.log;
      console.log = function(...args) { sendToParent('log', args); originalLog.apply(console, args); };
      
      const originalError = console.error;
      console.error = function(...args) { sendToParent('error', args); originalError.apply(console, args); };
      
      const originalWarn = console.warn;
      console.warn = function(...args) { sendToParent('warn', args); originalWarn.apply(console, args); };
      
      window.onerror = function(msg) {
        sendToParent('error', [msg]);
        return false;
      };
    })();
  </script>
  <style>
    ${activeCss}
  </style>
</head>
<body style="background:#0b0b0f; color:white;">
  ${activeHtml}
  <script>
    ${activeJs}
  </script>
</body>
</html>`;
  }, [activeHtml, activeCss, activeJs]);

  useEffect(() => {
    if (iframeRef.current) {
      // Reassign srcdoc directly to bypass history stacking
      // and securely sandbox the new state context.
      iframeRef.current.srcdoc = srcdoc;
    }
  }, [srcdoc]);

  const deviceConfig = DEVICE_SIZES[device] || DEVICE_SIZES.desktop;
  const frameWidth = typeof deviceConfig.width === 'number'
    ? `${deviceConfig.width}px`
    : deviceConfig.width;

  // Resizer state processing
  const [consoleHeight, setConsoleHeight] = useState(192);
  const isResizingHeight = useRef(false);
  const containerRef = useRef(null);

  const startResizeHeight = useCallback((e) => {
    e.preventDefault();
    isResizingHeight.current = true;
    document.addEventListener('mousemove', resizeHeight);
    document.addEventListener('mouseup', stopResizeHeight);
  }, []); // eslint-disable-next-line react-hooks/exhaustive-deps

  const resizeHeight = useCallback((e) => {
    if (!isResizingHeight.current) return;
    const container = containerRef.current;
    if (!container) return;
    
    const containerRect = container.getBoundingClientRect();
    const newHeight = containerRect.bottom - e.clientY;
    
    if (newHeight >= 120 && newHeight <= containerRect.height * 0.8) {
      setConsoleHeight(newHeight);
    }
  }, []);

  const stopResizeHeight = useCallback(() => {
    isResizingHeight.current = false;
    document.removeEventListener('mousemove', resizeHeight);
    document.removeEventListener('mouseup', stopResizeHeight);
  }, [resizeHeight]);

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', resizeHeight);
      document.removeEventListener('mouseup', stopResizeHeight);
    };
  }, [resizeHeight, stopResizeHeight]);

  return (
    <div ref={containerRef} className="h-full w-full flex flex-col items-center overflow-hidden bg-dark-950">
      <div className="flex-1 w-full flex items-start justify-center overflow-auto p-2 min-h-0">
        <div
          className="preview-frame h-full bg-[#0b0b0f] rounded-lg overflow-hidden shadow-2xl shadow-black/20"
          style={{
            width: frameWidth,
            maxWidth: '100%',
            border: device !== 'desktop' ? '3px solid #252533' : 'none',
            borderRadius: device !== 'desktop' ? '16px' : '8px',
          }}
        >
          <iframe
            ref={iframeRef}
            title="Code Preview"
            sandbox="allow-scripts allow-same-origin"
            className="w-full h-full border-0 bg-[#0b0b0f]"
          />
        </div>
      </div>
      {isConsoleOpen && (
        <>
          {/* Vertical Resizer */}
          <div
            className="h-1.5 w-full bg-dark-800 hover:bg-accent-500/50 cursor-row-resize active:bg-accent-500 transition-colors z-10 shrink-0 border-t border-dark-700/50 relative"
            onMouseDown={startResizeHeight}
          />
          <div style={{ height: `${consoleHeight}px` }} className="w-full shrink-0 flex flex-col">
            <ConsolePanel logs={logs} onClear={() => setLogs([])} />
          </div>
        </>
      )}
    </div>
  );
}

export { DEVICE_SIZES };
