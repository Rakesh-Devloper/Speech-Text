import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md glass dark:bg-[#0f1526]/55 p-10 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl backdrop-blur-sm"
      >
        <div className="w-16 h-16 rounded-2xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-500 mx-auto mb-6">
          <Compass className="w-8 h-8 text-fuchsia-500" />
        </div>
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent mb-2 tracking-tight">404</h1>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">Page Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
          The requested page could not be located on ScribeStudio. Let's guide you back safely.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 hover:from-violet-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/10 transition-all text-sm w-full justify-center hover:-translate-y-0.5"
        >
          <Home className="w-4.5 h-4.5" />
          Back to Homepage
        </Link>
      </motion.div>
    </div>
  );
};
export default NotFoundPage;