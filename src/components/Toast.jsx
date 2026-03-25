export default function Toast({ toasts }) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto px-4 py-2.5 rounded-xl glass-strong text-sm font-medium flex items-center gap-2 shadow-xl ${
            toast.exiting ? 'toast-exit' : 'toast-enter'
          }`}
        >
          <span className="text-base">
            {toast.type === 'success' && '✓'}
            {toast.type === 'error' && '✗'}
            {toast.type === 'info' && 'ℹ'}
          </span>
          <span className={
            toast.type === 'success' ? 'text-success-500' :
            toast.type === 'error' ? 'text-danger-500' :
            'text-accent-400'
          }>
            {toast.message}
          </span>
        </div>
      ))}
    </div>
  );
}
