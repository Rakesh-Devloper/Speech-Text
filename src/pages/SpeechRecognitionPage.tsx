import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from "../constants/languages";
import { 
  Mic, 
  MicOff, 
  Pause, 
  Play, 
  Square, 
  Trash2, 
  Copy, 
  Download, 
  Printer, 
  RefreshCw, 
  AlertTriangle, 
  Check, 
  Clock, 
  BookOpen, 
  FileCheck, 
  Sparkles,
  Info,
  Layers,
  ChevronDown,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SpeechRecognitionPage: React.FC = () => {
  const { 
    settings, 
    updateSettings, 
    addTranscript, 
    activeTranscript, 
    setActiveTranscript, 
    addToast 
  } = useApp();

  const {
    isSupported,
    isListening,
    isPaused,
    transcript,
    interimTranscript,
    error: recognitionError,
    start: startDictating,
    stop: stopDictating,
    pause: pauseDictating,
    resume: resumeDictating,
    clear: clearDictating,
    setTranscript
  } = useSpeechRecognition();

  const [editableText, setEditableText] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [speakingTime, setSpeakingTime] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showUndoBanner, setShowUndoBanner] = useState(false);
  const [backupText, setBackupText] = useState('');
  
  const textEditorRef = useRef<HTMLTextAreaElement>(null);
  const speakingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync loaded/active transcript from history if navigated
  useEffect(() => {
    if (activeTranscript) {
      setDocTitle(activeTranscript.title);
      setTranscript(activeTranscript.text);
      setSpeakingTime(activeTranscript.duration);
      setActiveTranscript(null); // Clear after loading
      addToast('Draft loaded successfully', 'success');
    } else if (!docTitle) {
      setDocTitle(`Draft - ${new Date().toLocaleDateString()}`);
    }
  }, [activeTranscript]);

  // Sync local editor state with transcript hook state
  useEffect(() => {
    if (transcript) {
      setEditableText(transcript);
    }
  }, [transcript]);

  // Speaking time stopwatch timer
  useEffect(() => {
    if (isListening && !isPaused) {
      speakingTimerRef.current = setInterval(() => {
        setSpeakingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (speakingTimerRef.current) {
        clearInterval(speakingTimerRef.current);
        speakingTimerRef.current = null;
      }
    }

    return () => {
      if (speakingTimerRef.current) {
        clearInterval(speakingTimerRef.current);
      }
    };
  }, [isListening, isPaused]);

  // Auto-scroll editor to bottom when text updates in active recording
  useEffect(() => {
    if (isListening && textEditorRef.current) {
      textEditorRef.current.scrollTop = textEditorRef.current.scrollHeight;
    }
  }, [editableText, interimTranscript, isListening]);

  // Document Stats
  const stats = useMemo(() => {
    const cleanText = editableText.trim();
    const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
    const charCount = editableText.length;
    const sentenceCount = cleanText ? cleanText.split(/[.!?]+/).filter(Boolean).length : 0;
    const estReadingTime = Math.ceil(wordCount / 200); // 200 words per minute average

    return {
      wordCount,
      charCount,
      sentenceCount,
      estReadingTime
    };
  }, [editableText]);

  // Handle Recording Controls
  const handleStartStop = () => {
    if (isListening) {
      stopDictating();
      addToast('Dictation session saved to workspace', 'info');
      // Auto save to local storage history if enabled
      if (settings.autoSave && editableText.trim()) {
        addTranscript(editableText, docTitle, settings.defaultLanguage, speakingTime);
      }
    } else {
      startDictating();
      addToast('Listening active...', 'success');
    }
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ defaultLanguage: e.target.value });
    addToast('Language updated', 'success');
  };

  // Copy to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(editableText);
    setCopied(true);
    addToast('Transcript copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  // Clear workspace transcript
  const handleClear = () => {
    if (!editableText.trim()) return;
    setBackupText(editableText);
    setTranscript('');
    setEditableText('');
    clearDictating();
    setShowUndoBanner(true);
    addToast('Workspace cleared. Undo active for 8 seconds.', 'info');

    // Auto dismiss undo banner after 8 seconds
    setTimeout(() => {
      setShowUndoBanner(false);
    }, 8000);
  };

  // Undo Clear action
  const handleUndoClear = () => {
    setTranscript(backupText);
    setEditableText(backupText);
    setShowUndoBanner(false);
    addToast('Workspace restored successfully!', 'success');
  };

  // Save to Archives manually
  const handleManualSave = () => {
    if (!editableText.trim()) {
      addToast('Cannot save an empty transcript', 'error');
      return;
    }
    addTranscript(editableText, docTitle, settings.defaultLanguage, speakingTime);
  };

  // Download TXT
  const handleDownload = () => {
    if (!editableText.trim()) {
      addToast('Cannot download empty transcript', 'error');
      return;
    }
    const blob = new Blob([editableText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${docTitle.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Download completed', 'success');
  };

  // Print Transcript
  const handlePrint = () => {
    if (!editableText.trim()) {
      addToast('Cannot print empty transcript', 'error');
      return;
    }
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${docTitle}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; padding: 40px; color: #1e293b; }
            h1 { font-size: 24px; font-weight: bold; margin-bottom: 8px; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; }
            .meta { font-size: 12px; color: #64748b; margin-bottom: 24px; }
            .content { font-size: 15px; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>${docTitle}</h1>
          <div class="meta">
            Created: ${new Date().toLocaleDateString()} | 
            Language Code: ${settings.defaultLanguage} | 
            Speaking Time: ${formatTime(speakingTime)}
          </div>
          <div class="content">${editableText}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}m ${s}s`;
  };

  // Add keyboard shortcut listeners in the dictation room
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle recording on SPACE (if user is NOT active in title or editor text field)
      if (e.code === 'Space' && document.activeElement !== textEditorRef.current && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
        e.preventDefault();
        handleStartStop();
      }
      // Pause recording on P
      if (e.key.toLowerCase() === 'p' && isListening && document.activeElement !== textEditorRef.current && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        if (isPaused) {
          resumeDictating();
        } else {
          pauseDictating();
        }
      }
      // Clear on Escape
      if (e.key === 'Escape' && document.activeElement !== textEditorRef.current && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isListening, isPaused, editableText, docTitle, settings.defaultLanguage, speakingTime]);

  // Unsupported Browser fallbacks
  if (!isSupported) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-500 mb-6">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Speech Recognition Unsupported</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
          Your active browser does not support the Web Speech API (SpeechRecognition). Firefox and Brave have this feature disabled by default.
        </p>
        <div className="bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 rounded-xl text-xs text-slate-600 dark:text-slate-400 w-full text-left mb-6">
          <p className="font-semibold mb-1.5 text-slate-700 dark:text-slate-200">Recommended Browsers:</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Google Chrome (Desktop / Mobile)</li>
            <li>Microsoft Edge (Desktop)</li>
            <li>Safari 14.1+ (macOS / iOS)</li>
          </ul>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-medium rounded-xl shadow-lg shadow-sky-500/10 hover:shadow-sky-500/20 text-sm transition-all"
        >
          Check again / Reload
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col lg:flex-row gap-8">
      {/* Editor & Micro indicators side */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Undo Clear Banner */}
        <AnimatePresence>
          {showUndoBanner && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 text-white p-4 rounded-2xl shadow-lg shadow-violet-500/10 mb-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <RotateCcw className="w-4 h-4 animate-spin-slow" />
                <span>Document cleared. You have a few seconds to restore it.</span>
              </div>
              <button
                onClick={handleUndoClear}
                className="px-4 py-1.5 bg-white text-violet-600 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm transition-all"
              >
                Undo Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Title input and language picker */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Give your transcript a title..."
              className="w-full bg-transparent border-none text-xl font-bold text-slate-900 dark:text-white focus:outline-none placeholder-slate-400 p-0"
            />
            <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
              <span className="font-semibold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent uppercase tracking-wider font-mono">WORKSPACE ACTIVE</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Recorded Time: {formatTime(speakingTime)}
              </span>
            </div>
          </div>

          <div className="relative shrink-0 flex items-center gap-2.5">
            {/* Language Dropdown */}
            <select
              value={settings.defaultLanguage}
              onChange={handleLanguageChange}
              disabled={isListening}
              className="px-4 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0e1321] text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-50"
            >
              {SUPPORTED_LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Text editor window */}
        <div className="relative flex-1 flex flex-col bg-white/70 dark:bg-[#0f1526]/55 glowing-card rounded-3xl border border-slate-200/60 dark:border-slate-800/60 overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-violet-500/50 focus-within:border-violet-500/40 transition-all min-h-[350px] backdrop-blur-sm">
          {/* Main workspace textbox */}
          <textarea
            ref={textEditorRef}
            value={editableText}
            onChange={(e) => {
              setEditableText(e.target.value);
              setTranscript(e.target.value);
            }}
            placeholder="Your transcribed text will stream here as you speak. Feel free to click inside and edit mistakes manually at any point..."
            className={`w-full flex-1 p-6 md:p-8 border-none resize-none focus:outline-none bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 leading-relaxed ${
              settings.fontSize === 'sm' ? 'text-xs' :
              settings.fontSize === 'lg' ? 'text-base' :
              settings.fontSize === 'xl' ? 'text-lg' :
              settings.fontSize === '2xl' ? 'text-xl' : 'text-sm'
            }`}
          />

          {/* Inline Interim result banner */}
          {interimTranscript && (
            <div className="px-6 md:px-8 py-3 bg-violet-50/50 dark:bg-violet-500/5 border-t border-slate-100 dark:border-slate-800/50 text-slate-500 dark:text-slate-400 italic text-xs flex gap-2 items-center">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-500 shrink-0 animate-pulse" />
              <span>{interimTranscript}...</span>
            </div>
          )}

          {/* Editor status line */}
          <div className="px-6 md:px-8 py-3 bg-slate-50/50 dark:bg-slate-950/25 border-t border-slate-100 dark:border-slate-800/50 text-[10px] font-mono text-slate-400 dark:text-slate-500 flex justify-between">
            <span>FONT SIZE: {settings.fontSize.toUpperCase()}</span>
            <span>AUTO-SAVE: {settings.autoSave ? 'ON' : 'OFF'}</span>
          </div>
        </div>

        {/* Toolbar controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
          <div className="flex gap-2.5">
            <button
              onClick={handleCopy}
              disabled={!editableText}
              className="p-3 bg-white/60 dark:bg-[#111726]/40 hover:bg-slate-100/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 disabled:opacity-40 transition-all focus:ring-2 focus:ring-violet-500"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-4.5 h-4.5 text-emerald-500" /> : <Copy className="w-4.5 h-4.5" />}
            </button>
            <button
              onClick={handleDownload}
              disabled={!editableText}
              className="p-3 bg-white/60 dark:bg-[#111726]/40 hover:bg-slate-100/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 disabled:opacity-40 transition-all focus:ring-2 focus:ring-violet-500"
              title="Download as TXT"
            >
              <Download className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={handlePrint}
              disabled={!editableText}
              className="p-3 bg-white/60 dark:bg-[#111726]/40 hover:bg-slate-100/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 disabled:opacity-40 transition-all focus:ring-2 focus:ring-violet-500"
              title="Print styled draft"
            >
              <Printer className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={handleClear}
              disabled={!editableText}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold rounded-2xl disabled:opacity-40 transition-all text-xs flex items-center gap-1.5 focus:ring-2 focus:ring-violet-500"
            >
              <Trash2 className="w-4 h-4 text-rose-500" />
              Clear workspace
            </button>
            <button
              onClick={handleManualSave}
              disabled={!editableText}
              className="px-5 py-3 bg-violet-50/80 hover:bg-violet-100/80 dark:bg-violet-500/10 dark:hover:bg-violet-500/20 text-violet-600 dark:text-violet-400 font-semibold rounded-2xl border border-violet-200/40 dark:border-violet-500/20 disabled:opacity-40 transition-all text-xs flex items-center gap-1.5 focus:ring-2 focus:ring-violet-500"
            >
              <FileCheck className="w-4 h-4 text-fuchsia-500" />
              Save to Archives
            </button>
          </div>
        </div>
      </div>

      {/* Mic controller & Stats pane */}
      <div className="w-full lg:w-80 shrink-0 flex flex-col gap-6">
        {/* Microphone card with visual waveform */}
        <div className="glass dark:bg-[#0f1526]/55 glowing-card p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col items-center text-center shadow-sm">
          <div className="relative mb-6">
            {/* Pulsing visual circles */}
            {isListening && !isPaused && (
              <>
                <motion.div 
                  animate={{ scale: [1, 1.8, 1] }} 
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-fuchsia-500/15 dark:bg-fuchsia-500/10 rounded-full"
                />
                <motion.div 
                  animate={{ scale: [1, 1.4, 1] }} 
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                  className="absolute inset-0 bg-violet-500/20 dark:bg-violet-500/5 rounded-full"
                />
              </>
            )}

            <button
              onClick={handleStartStop}
              className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl relative z-10 transition-all focus:outline-none focus:ring-4 ${
                isListening && !isPaused
                  ? 'bg-gradient-to-tr from-rose-500 via-fuchsia-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-fuchsia-500/25 ring-fuchsia-400/30'
                  : 'bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-500 hover:from-violet-700 hover:to-cyan-600 shadow-violet-500/25 ring-violet-400/30'
              }`}
            >
              {isListening && !isPaused ? <Mic className="w-8 h-8 animate-pulse" /> : <Mic className="w-8 h-8" />}
            </button>
          </div>

          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-1">
            {isListening ? (isPaused ? 'Recording Paused' : 'Listening Active') : 'Microphone Ready'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 max-w-xs leading-relaxed">
            {isListening 
              ? (isPaused ? "Tap 'Resume' to continue recording sound" : 'Dictating. Click mic to freeze and auto-save.') 
              : "Tap the mic icon above or hit 'Spacebar' to launch transcription."}
          </p>

          {/* Pause / Resume Controls */}
          {isListening && (
            <div className="flex gap-2.5 w-full">
              {isPaused ? (
                <button
                  onClick={resumeDictating}
                  className="flex-1 py-2.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white font-semibold rounded-2xl text-xs transition flex items-center justify-center gap-1.5 shadow-md shadow-violet-500/10"
                >
                  <Play className="w-3.5 h-3.5" />
                  Resume
                </button>
              ) : (
                <button
                  onClick={pauseDictating}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold rounded-2xl text-xs transition flex items-center justify-center gap-1.5"
                >
                  <Pause className="w-3.5 h-3.5" />
                  Pause Dictation
                </button>
              )}
            </div>
          )}

          {/* Voice Waveform Simulation */}
          {isListening && !isPaused && (
            <div className="flex gap-1 h-6 items-center justify-center mt-6 w-full px-8">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: [
                      i % 2 === 0 ? '6px' : '12px',
                      i % 3 === 0 ? '24px' : '10px',
                      i % 2 === 0 ? '14px' : '6px'
                    ]
                  }}
                  transition={{
                    duration: 0.6 + i * 0.08,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className={`w-1 rounded-full ${
                    i % 3 === 0 ? 'bg-violet-500' : i % 3 === 1 ? 'bg-fuchsia-500' : 'bg-cyan-500'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Live analytics / statistics panel */}
        <div className="glass dark:bg-[#0f1526]/55 glowing-card p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-500" />
            Live Analytics
          </h3>

          <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800/60">
              <span className="font-medium text-slate-400">Word Count</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{stats.wordCount}</span>
            </div>
            
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800/60">
              <span className="font-medium text-slate-400">Character Count</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{stats.charCount}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800/60">
              <span className="font-medium text-slate-400">Sentence Count</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{stats.sentenceCount}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800/60">
              <span className="font-medium text-slate-400">Speaking Time</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{formatTime(speakingTime)}</span>
            </div>

            <div className="flex justify-between items-center py-1.5">
              <span className="font-medium text-slate-400">Estimated Reading Time</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{stats.estReadingTime} min</span>
            </div>
          </div>
        </div>

        {/* Microphone status alert message */}
        {recognitionError && (
          <div className="p-4 bg-rose-500/5 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-2xl flex gap-2.5">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold">Microphone Connection Warning</p>
              <p className="text-[10px] leading-relaxed mt-1">{recognitionError}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default SpeechRecognitionPage;