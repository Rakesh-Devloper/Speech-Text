import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../constants/languages';
import { 
  Settings as SettingsIcon, 
  Save, 
  Trash2, 
  Volume2, 
  Type, 
  Moon, 
  Sun, 
  Check, 
  RefreshCw, 
  AlertTriangle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, deleteAllTranscripts, addToast, theme, setTheme } = useApp();
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const handleToggle = (key: 'autoSave' | 'interimResults' | 'continuous' | 'autoCapitalize') => {
    updateSettings({ [key]: !settings[key] });
    addToast(`${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} updated`, 'success');
  };

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ defaultLanguage: e.target.value });
    addToast('Default language updated', 'success');
  };

  const handleFontSizeChange = (size: 'sm' | 'base' | 'lg' | 'xl' | '2xl') => {
    updateSettings({ fontSize: size });
    addToast(`Font size set to ${size.toUpperCase()}`, 'success');
  };

  const handleClearHistory = () => {
    deleteAllTranscripts();
    setShowConfirmClear(false);
    addToast('All transcripts deleted successfully', 'info');
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
      {/* Title */}
      <div className="flex items-center gap-3.5 mb-10 pb-5 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="w-11 h-11 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-500">
          <SettingsIcon className="w-6 h-6 animate-spin-slow" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Configure your default speech dictation parameters</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Dictation Settings */}
        <section className="glass dark:bg-[#0f1526]/55 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-sm">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
            <Volume2 className="w-4.5 h-4.5 text-violet-500" />
            Dictation Engine Configurations
          </h2>

          <div className="space-y-4">
            {/* Continuous Recognition */}
            <div className="flex items-center justify-between py-1">
              <div>
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Continuous Recognition</label>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mt-0.5">Keep transcribing even after you pause speaking. Highly recommended for long dictations.</p>
              </div>
              <button
                onClick={() => handleToggle('continuous')}
                className={`w-11 h-6 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-violet-400 ${
                  settings.continuous ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500' : 'bg-slate-200 dark:bg-slate-800'
                } relative`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  settings.continuous ? 'left-6' : 'left-1'
                }`} />
              </button>
            </div>

            {/* Interim Results */}
            <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <div>
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Show Interim Results</label>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mt-0.5">Display real-time speech guesses as you speak before a final sentence compiles.</p>
              </div>
              <button
                onClick={() => handleToggle('interimResults')}
                className={`w-11 h-6 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-violet-400 ${
                  settings.interimResults ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500' : 'bg-slate-200 dark:bg-slate-800'
                } relative`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  settings.interimResults ? 'left-6' : 'left-1'
                }`} />
              </button>
            </div>

            {/* Auto Capitalization */}
            <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <div>
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Auto Capitalize Sentences</label>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mt-0.5">Automatically capitalize the first letter of each completed dictation phrase.</p>
              </div>
              <button
                onClick={() => handleToggle('autoCapitalize')}
                className={`w-11 h-6 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-violet-400 ${
                  settings.autoCapitalize ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500' : 'bg-slate-200 dark:bg-slate-800'
                } relative`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  settings.autoCapitalize ? 'left-6' : 'left-1'
                }`} />
              </button>
            </div>

            {/* Auto Save */}
            <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <div>
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Auto Save Drafts</label>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mt-0.5">Save transcript files instantly to local history. Prevents data loss during power outages.</p>
              </div>
              <button
                onClick={() => handleToggle('autoSave')}
                className={`w-11 h-6 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-violet-400 ${
                  settings.autoSave ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500' : 'bg-slate-200 dark:bg-slate-800'
                } relative`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  settings.autoSave ? 'left-6' : 'left-1'
                }`} />
              </button>
            </div>
          </div>
        </section>

        {/* Layout & Typography */}
        <section className="glass dark:bg-[#0f1526]/55 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-sm">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
            <Type className="w-4.5 h-4.5 text-fuchsia-500" />
            Theme and Editor Typography
          </h2>

          <div className="space-y-5">
            {/* Default Language selection */}
            <div>
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mb-1.5">Default Recording Language</label>
              <select
                value={settings.defaultLanguage}
                onChange={handleLangChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0e1321] text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {SUPPORTED_LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
            </div>

            {/* Font Size Selector */}
            <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mb-2.5">Editor Font Size</label>
              <div className="flex flex-wrap gap-2">
                {(['sm', 'base', 'lg', 'xl', '2xl'] as const).map(size => (
                  <button
                    key={size}
                    onClick={() => handleFontSizeChange(size)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase border transition-all ${
                      settings.fontSize === size
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white border-transparent shadow-md'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0e1321] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {size === 'base' ? 'Default (base)' : size}
                  </button>
                ))}
              </div>
            </div>

            {/* Dark Mode toggle */}
            <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mb-2.5">Appearance Mode</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center gap-2 py-3 border rounded-xl text-sm font-semibold transition-all ${
                    theme === 'light'
                      ? 'bg-violet-50/50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/45 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0e1321] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  Light Mode
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center gap-2 py-3 border rounded-xl text-sm font-semibold transition-all ${
                    theme === 'dark'
                      ? 'bg-violet-50/50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/45 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0e1321] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  Dark Mode
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Clear History Panel */}
        <section className="bg-red-500/5 dark:bg-red-500/5 p-6 rounded-2xl border border-red-500/20 dark:border-red-500/15 shadow-sm">
          <h2 className="text-base font-semibold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
            <Trash2 className="w-4.5 h-4.5" />
            Danger Zone
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 max-w-md">
            This action instantly wipes all saved transcript records inside this browser's Local Storage sandbox. This is irreversible.
          </p>

          <button
            onClick={() => setShowConfirmClear(true)}
            className="px-5 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl text-sm shadow-md shadow-red-500/10 transition-all flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Clear Local Archive
          </button>
        </section>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmClear && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-2xl shadow-xl w-full max-w-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-500/10 flex items-center justify-center text-red-600 mx-auto mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white text-center mb-1">Clear All Transcripts?</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center mb-6">
                Are you sure you want to delete all transcripts? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearHistory}
                  className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl text-xs shadow-lg shadow-red-500/20 transition"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default SettingsPage;