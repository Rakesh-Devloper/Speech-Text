import React from 'react';
import { Shield, Sparkles, Code, Heart, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
          About ScribeStudio
        </h1>

        <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto text-sm">
          A secure, high-performance, and elegant dictation platform powered entirely within your browser.
        </p>
      </div>

      <div className="space-y-12">
        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass dark:bg-[#0f1526]/55 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-sm"
        >
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-500 shrink-0">
              <Shield className="w-5 h-5" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2.5">
                Privacy First, Always
              </h2>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                ScribeStudio was built to provide fast and private speech-to-text directly in your browser.
              </p>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Your voice stays on your device whenever possible. No unnecessary cloud storage or tracking.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Core Principles */}
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 text-center">
            Our Core Principles
          </h2>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="glass dark:bg-[#0f1526]/45 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm text-center backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-50 dark:bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-500 mx-auto mb-4">
                <Sparkles className="w-5 h-5" />
              </div>

              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-2">
                Fast
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time speech recognition.
              </p>
            </div>

            <div className="glass dark:bg-[#0f1526]/45 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm text-center backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-500 mx-auto mb-4">
                <Shield className="w-5 h-5" />
              </div>

              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-2">
                Secure
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Privacy-first architecture.
              </p>
            </div>

            <div className="glass dark:bg-[#0f1526]/45 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm text-center backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 flex items-center justify-center text-cyan-500 mx-auto mb-4">
                <Code className="w-5 h-5" />
              </div>

              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-2">
                Modern
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Built with React, Vite and Tailwind CSS.
              </p>
            </div>
          </div>
        </div>

        {/* Tech */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass dark:bg-[#0f1526]/55 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-sm"
        >
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
            <Code className="w-5 h-5 text-fuchsia-500" />
            Technology
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              React
            </div>

            <div className="flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Tailwind CSS
            </div>

            <div className="flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Web Speech API
            </div>

            <div className="flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Local Storage
            </div>
          </div>
        </motion.div>

        <div className="text-center pt-6 text-xs text-slate-500 flex items-center justify-center gap-1">
          Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> for everyone.
        </div>
      </div>
    </div>
  );
};

export default AboutPage;