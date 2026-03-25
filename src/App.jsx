import { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingSection from './components/LandingSection';
import Toolbar from './components/Toolbar';
import CodeEditor from './components/CodeEditor';
import Preview from './components/Preview';
import TemplateModal from './components/TemplateModal';
import Toast from './components/Toast';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useShareableUrl } from './hooks/useShareableUrl';
import { useToast } from './hooks/useToast';
import { defaultTemplate } from './data/templates';

export default function App() {
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('');
  const [jsCode, setJsCode] = useState('');
  const [activeTab, setActiveTab] = useState('html');
  const [device, setDevice] = useState('desktop');
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [runTrigger, setRunTrigger] = useState(0);
  const [editorWidth, setEditorWidth] = useState(50);
  const isResizingWidth = useRef(false);

  const startResizeWidth = useCallback((e) => {
    e.preventDefault();
    isResizingWidth.current = true;
    document.addEventListener('mousemove', resizeWidth);
    document.addEventListener('mouseup', stopResizeWidth);
  }, []); // eslint-disable-next-line react-hooks/exhaustive-deps

  const resizeWidth = useCallback((e) => {
    if (!isResizingWidth.current) return;
    const newWidth = (e.clientX / window.innerWidth) * 100;
    if (newWidth > 20 && newWidth < 80) {
      setEditorWidth(newWidth);
    }
  }, []);

  const stopResizeWidth = useCallback(() => {
    isResizingWidth.current = false;
    document.removeEventListener('mousemove', resizeWidth);
    document.removeEventListener('mouseup', stopResizeWidth);
  }, [resizeWidth]);

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', resizeWidth);
      document.removeEventListener('mouseup', stopResizeWidth);
    };
  }, [resizeWidth, stopResizeWidth]);

  const { loadState, saveState, clearState } = useLocalStorage();
  const { decodeState, encodeState } = useShareableUrl();
  const { toasts, showToast } = useToast();
  const saveTimeoutRef = useRef(null);

  // Initialize state from URL hash -> localStorage -> default template
  useEffect(() => {
    const urlState = decodeState();
    if (urlState && (urlState.html || urlState.css || urlState.js)) {
      setHtmlCode(urlState.html || '');
      setCssCode(urlState.css || '');
      setJsCode(urlState.js || '');
    } else {
      const savedState = loadState();
      if (savedState && (savedState.html || savedState.css || savedState.js)) {
        setHtmlCode(savedState.html || '');
        setCssCode(savedState.css || '');
        setJsCode(savedState.js || '');
      } else {
        setHtmlCode(defaultTemplate.html);
        setCssCode(defaultTemplate.css);
        setJsCode(defaultTemplate.js || '');
      }
    }
    setIsInitialized(true);
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save to localStorage (debounced)
  useEffect(() => {
    if (!isInitialized) return;

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      saveState(htmlCode, cssCode, jsCode);
    }, 1000);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [htmlCode, cssCode, jsCode, isInitialized, saveState]);

  const handleCopy = useCallback(async () => {
    const fullCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeCanvas Export</title>
  <style>
${cssCode}
  </style>
</head>
<body>
${htmlCode}
</body>
</html>`;

    try {
      await navigator.clipboard.writeText(fullCode);
      showToast('Code copied to clipboard!', 'success');
    } catch {
      showToast('Failed to copy', 'error');
    }
  }, [htmlCode, cssCode, showToast]);

  const handleDownload = useCallback(() => {
    const fullCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeCanvas Export</title>
  <style>
${cssCode}
  </style>
</head>
<body>
${htmlCode}
</body>
</html>`;

    const blob = new Blob([fullCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codecanvas-export.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('HTML file downloaded!', 'success');
  }, [htmlCode, cssCode, showToast]);

  const handleReset = useCallback(() => {
    setHtmlCode('');
    setCssCode('');
    setJsCode('');
    clearState();
    window.history.replaceState(null, '', window.location.pathname);
    showToast('Editor cleared', 'info');
  }, [clearState, showToast]);

  const handleShare = useCallback(async () => {
    const shareUrl = encodeState(htmlCode, cssCode, jsCode);
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Shareable link copied!', 'success');
    } catch {
      showToast('Failed to copy link', 'error');
    }
  }, [htmlCode, cssCode, encodeState, showToast]);

  const handleTemplateSelect = useCallback((template) => {
    setHtmlCode(template.html);
    setCssCode(template.css);
    showToast(`"${template.name}" template loaded`, 'success');
  }, [showToast]);

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen bg-dark-950 flex flex-col overflow-hidden">
      <Header />

      {!isEditorOpen ? (
        <div className="flex-1 overflow-auto flex items-center pb-12 transition-smooth">
          <div className="w-full">
            <LandingSection onStart={() => setIsEditorOpen(true)} />
          </div>
        </div>
      ) : (
        <main id="editor" className="flex-1 flex flex-col min-h-0 transition-smooth" role="main">
        {/* Toolbar */}
        <Toolbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          device={device}
          onDeviceChange={setDevice}
          onCopy={handleCopy}
          onDownload={handleDownload}
          onReset={handleReset}
          onShare={handleShare}
          onOpenTemplates={() => setTemplateModalOpen(true)}
          isConsoleOpen={isConsoleOpen}
          onToggleConsole={() => setIsConsoleOpen(!isConsoleOpen)}
          isLiveMode={isLiveMode}
          onToggleLiveMode={() => setIsLiveMode(!isLiveMode)}
          onRun={() => setRunTrigger(prev => prev + 1)}
        />

        {/* Split editor + preview */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Editor pane */}
          <div className="flex flex-col min-w-0 min-h-0" style={{ flex: `0 0 ${editorWidth}%` }}>
            {/* Editor tab indicator */}
            <div className="px-3 py-1.5 flex items-center gap-2 bg-dark-900/50 border-b border-dark-700/30">
              <div className={`w-2 h-2 rounded-full ${activeTab === 'html' ? 'bg-orange-400' : activeTab === 'css' ? 'bg-blue-400' : 'bg-yellow-400'}`} />
              <span className="text-[11px] font-mono text-dark-400">
                {activeTab === 'html' ? 'index.html' : activeTab === 'css' ? 'style.css' : 'script.js'}
              </span>
              <span className="ml-auto text-[10px] text-dark-600 font-mono">
                {(activeTab === 'html' ? htmlCode : activeTab === 'css' ? cssCode : jsCode).split('\n').length} lines
              </span>
            </div>

            {/* Editor */}
            <div className="flex-1 overflow-hidden bg-dark-900 min-h-0 relative">
              <div className={activeTab === 'html' ? 'absolute inset-0' : 'hidden'}>
                <CodeEditor
                  value={htmlCode}
                  language="html"
                  onChange={setHtmlCode}
                />
              </div>
              <div className={activeTab === 'css' ? 'absolute inset-0' : 'hidden'}>
                <CodeEditor
                  value={cssCode}
                  language="css"
                  onChange={setCssCode}
                />
              </div>
              <div className={activeTab === 'js' ? 'absolute inset-0' : 'hidden'}>
                <CodeEditor
                  value={jsCode}
                  language="javascript"
                  onChange={setJsCode}
                />
              </div>
            </div>
          </div>

          {/* Horizontal Resizer */}
          <div
            className="w-1.5 bg-dark-800 hover:bg-accent-500/50 cursor-col-resize active:bg-accent-500 transition-colors z-10 hidden lg:block shrink-0"
            onMouseDown={startResizeWidth}
          />

          {/* Preview pane */}
          <div className="flex-1 flex flex-col min-w-0 min-h-0">
            {/* Preview header */}
            <div className="px-3 py-1.5 flex items-center gap-2 bg-dark-900/50 border-b border-dark-700/30">
              <div className="flex gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-danger-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-warning-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-success-500/60" />
              </div>
              <span className="text-[11px] font-mono text-dark-400 ml-1">Preview</span>
            </div>

            {/* Preview */}
            <div className="flex-1 overflow-hidden min-h-0 relative">
              <div className="absolute inset-0">
                <Preview
                  html={htmlCode}
                  css={cssCode}
                  js={jsCode}
                  device={device}
                  isConsoleOpen={isConsoleOpen}
                  isLiveMode={isLiveMode}
                  runTrigger={runTrigger}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      )}

      <Footer />

      {/* Template Modal */}
      <TemplateModal
        isOpen={templateModalOpen}
        onClose={() => setTemplateModalOpen(false)}
        onSelect={handleTemplateSelect}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} />
    </div>
  );
}
