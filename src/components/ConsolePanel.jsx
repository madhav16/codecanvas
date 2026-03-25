import React, { useRef, useEffect } from 'react';

export default function ConsolePanel({ logs, onClear }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex flex-col h-full bg-dark-900 border-t border-dark-700/50 shrink-0 w-full">
      <div className="flex items-center justify-between px-3 py-1.5 bg-dark-800 border-b border-dark-700/50">
        <span className="text-[11px] font-mono text-dark-400 font-semibold tracking-wider">CONSOLE</span>
        <button
          onClick={onClear}
          className="text-[10px] text-dark-400 hover:text-dark-100 transition-smooth"
          title="Clear Console"
        >
          🚫 Clear
        </button>
      </div>
      <div className="flex-1 overflow-auto p-2 font-mono text-[12px] leading-relaxed">
        {logs.length === 0 ? (
          <div className="text-dark-500 italic">No output...</div>
        ) : (
          logs.map((log, i) => (
            <div
              key={i}
              className={`border-b border-dark-700/30 py-1 last:border-0 ${
                log.level === 'error' ? 'text-danger-500' :
                log.level === 'warn' ? 'text-warning-500' :
                'text-dark-200'
              }`}
            >
              <span className="text-dark-500 mr-2 select-none">&gt;</span>
              {log.payload}
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
