import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ToastContainer } from './Toasts';
import { 
  Mic, 
  History, 
  Settings as SettingsIcon, 
  HelpCircle, 
  Info, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Keyboard,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC = () => {
  const { theme, setTheme, addToast } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const location = useLocation();

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    addToast(`Switched to ${newTheme} mode`, 'success');
  };

  const navItems = [
    { to: '/', label: 'Overview', icon: Compass, exact: true },
    { to: '/record', label: 'Dictate', icon: Mic },
    { to: '/history', label: 'History', icon: History },
    { to: '/settings', label: 'Settings', icon: SettingsIcon },
    { to: '/help', label: 'User Guide', icon: HelpCircle },
    { to: '/about', label: 'About', icon: Info },
  ];

  const toggleShortcuts = () => setShowShortcuts(!showShortcuts);

  // Monitor keyboard shortcuts globally
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle shortcuts panel: Shift + ?
      if (e.key === '?' && e.shiftKey) {
        e.preventDefault();
        setShowShortcuts(prev => !prev);
      }
      // Toggle theme: Alt + T
      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col mesh-gradient text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Toast notifications */}
      <ToastContainer />

      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/40 dark:border-slate-800/40 bg-white/50 dark:bg-[#070913]/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-violet-500 rounded-lg p-1"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-all">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 dark:from-white dark:via-fuchsia-300 dark:to-cyan-200 bg-clip-text text-transparent">
                  ScribeStudio
                </span>
                <span className="text-[10px] font-mono block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent font-bold tracking-wider uppercase leading-none mt-0.5">
                  Web Speech API
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact 
                  ? location.pathname === item.to 
                  : location.pathname.startsWith(item.to) && (item.to !== '/' || location.pathname === '/');
                
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all relative focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                      isActive 
                        ? 'text-violet-600 dark:text-violet-400 bg-violet-50/60 dark:bg-violet-500/10' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-violet-500' : 'opacity-70'}`} />
                    {item.label}
                    {isActive && (
                      <motion.div 
                        layoutId="active-indicator" 
                        className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 rounded-full" 
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Keyboard Shortcuts Button */}
            <button
              onClick={toggleShortcuts}
              title="Keyboard shortcuts (Shift + ?)"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-violet-500"
              aria-label="Keyboard Shortcuts"
            >
              <Keyboard className="w-5 h-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              title="Toggle system theme"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-violet-500"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 md:hidden transition-all focus:outline-none focus:ring-2 focus:ring-violet-500"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#070913]/95 backdrop-blur-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact 
                  ? location.pathname === item.to 
                  : location.pathname.startsWith(item.to) && (item.to !== '/' || location.pathname === '/');

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive 
                        ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/15' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/50 py-6 text-center text-xs text-slate-500 dark:text-slate-500 mt-auto bg-white/40 dark:bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ScribeStudio. Fully client-side. No audio data ever leaves your browser.</p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-slate-800 dark:hover:text-slate-300">About ScribeStudio</Link>
            <span className="text-slate-300 dark:text-slate-800">|</span>
            <Link to="/help" className="hover:text-slate-800 dark:hover:text-slate-300">User Guide</Link>
          </div>
        </div>
      </footer>

      {/* Shortcuts Help Modal */}
      <AnimatePresence>
        {showShortcuts && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-2xl shadow-xl w-full max-w-md relative overflow-hidden"
            >
              <button
                onClick={toggleShortcuts}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400">
                  <Keyboard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Keyboard Shortcuts</h3>
                  <p className="text-xs text-slate-500">Boost your transcription speed</p>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/60">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Toggle Theme</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">Alt</kbd>
                    <span className="text-slate-400 text-xs self-center">+</span>
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">T</kbd>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/60">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Start / Stop recording</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">Space</kbd>
                  </div>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/60">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Pause / Resume recording</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">P</kbd>
                  </div>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/60">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Clear Dictation Area</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">Esc</kbd>
                  </div>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Show Shortcuts panel</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">Shift</kbd>
                    <span className="text-slate-400 text-xs self-center">+</span>
                    <kbd className="px-2 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-500">?</kbd>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={toggleShortcuts}
                  className="w-full py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-medium rounded-xl shadow-lg shadow-sky-500/20 transition-all text-sm"
                >
                  Got it, close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
