import { DEVICE_SIZES } from './Preview';

export default function Toolbar({
  activeTab,
  onTabChange,
  device,
  onDeviceChange,
  onCopy,
  onDownload,
  onReset,
  onShare,
  onOpenTemplates,
  isConsoleOpen,
  onToggleConsole,
  isLiveMode,
  onToggleLiveMode,
  onRun,
}) {
  return (
    <div className="glass-strong px-3 py-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2" role="toolbar" aria-label="Editor toolbar">
      {/* Left: Tabs */}
      <div className="flex items-center gap-1">
        <TabButton
          active={activeTab === 'html'}
          onClick={() => onTabChange('html')}
          label="HTML"
          color="text-orange-400"
          id="tab-html"
        />
        <TabButton
          active={activeTab === 'css'}
          onClick={() => onTabChange('css')}
          label="CSS"
          color="text-blue-400"
          id="tab-css"
        />
        <TabButton
          active={activeTab === 'js'}
          onClick={() => onTabChange('js')}
          label="JS"
          color="text-yellow-400"
          id="tab-js"
        />
      </div>

      {/* Center: Device toggles */}
      <div className="flex items-center gap-1 sm:ml-auto border-r border-dark-700/50 pr-2">
        {Object.entries(DEVICE_SIZES).map(([key, { label, icon }]) => (
          <button
            key={key}
            onClick={() => onDeviceChange(key)}
            className={`px-2 py-1 rounded-lg text-xs font-medium transition-smooth flex items-center gap-1 ${
              device === key
                ? 'bg-accent-500/20 text-accent-400 shadow-sm'
                : 'text-dark-400 hover:text-dark-200 hover:bg-dark-700/50'
            }`}
            title={label}
            aria-label={`Preview as ${label}`}
            aria-pressed={device === key}
          >
            <span className="text-sm">{icon}</span>
            <span className="hidden md:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Execution Toggles */}
      <div className="flex items-center gap-2 border-r border-dark-700/50 pr-2">
        <button
          onClick={onToggleLiveMode}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-smooth flex items-center gap-1.5 ${
            isLiveMode
              ? 'bg-success-500/20 text-success-400 shadow-sm'
              : 'bg-dark-700/40 text-dark-400 hover:text-dark-200'
          }`}
          title="Toggle Auto-Run"
        >
          <div className={`w-2 h-2 rounded-full ${isLiveMode ? 'bg-success-500 animate-pulse' : 'bg-dark-500'}`} />
          Live
        </button>
        
        {!isLiveMode && (
          <button
            onClick={onRun}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-smooth flex items-center gap-1 bg-accent-500/20 text-accent-400 hover:bg-accent-500/30 shadow-sm"
          >
            ▶ Run
          </button>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        <ActionButton icon="💻" label="Console" onClick={onToggleConsole} active={isConsoleOpen} id="btn-console" />
        <ActionButton icon="📋" label="Copy Code" onClick={onCopy} id="btn-copy" />
        <ActionButton icon="💾" label="Download" onClick={onDownload} id="btn-download" />
        <ActionButton icon="🔗" label="Share" onClick={onShare} id="btn-share" />
        <ActionButton icon="📦" label="Templates" onClick={onOpenTemplates} id="btn-templates" />
        <ActionButton icon="🗑️" label="Reset" onClick={onReset} id="btn-reset" danger />
      </div>
    </div>
  );
}

function TabButton({ active, onClick, label, color, id }) {
  return (
    <button
      id={id}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-smooth ${
        active
          ? `bg-dark-700/80 ${color} shadow-sm`
          : 'text-dark-400 hover:text-dark-200 hover:bg-dark-700/40'
      }`}
      role="tab"
      aria-selected={active}
    >
      {label}
    </button>
  );
}

function ActionButton({ icon, label, onClick, id, danger, active }) {
  return (
    <button
      id={id}
      onClick={onClick}
      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-smooth ${
        danger
          ? 'text-dark-400 hover:text-danger-500 hover:bg-danger-500/10'
          : active
            ? 'text-accent-400 bg-accent-500/20 shadow-sm'
            : 'text-dark-400 hover:text-dark-200 hover:bg-dark-700/50'
      }`}
      title={label}
      aria-label={label}
    >
      {icon}
    </button>
  );
}
