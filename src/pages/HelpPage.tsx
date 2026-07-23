import React from 'react';
import { HelpCircle, Shield, AlertTriangle, BookOpen, Volume2, Mic, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const HelpPage: React.FC = () => {
  const guides = [
    {
      title: "Optimizing Your Recordings",
      icon: Volume2,
      color: "text-amber-500 bg-amber-50 dark:bg-amber-500/10",
      tips: [
        "Ensure you are in a quiet environment. Ambient noises can create transcription inaccuracies.",
        "Speak clearly, evenly, and at a moderate pace.",
        "Use an external high-quality USB microphone instead of your laptop's integrated microphone where possible.",
        "Ensure you select the exact language you are speaking in the language dropdown."
      ]
    },
    {
      title: "Granting Microphone Access",
      icon: Mic,
      color: "text-sky-500 bg-sky-50 dark:bg-sky-500/10",
      tips: [
        "When entering the Dictation page, your browser will display a permission prompt asking for microphone access.",
        "Select 'Allow' to authorize ScribeStudio to transcribe your audio in real-time.",
        "If you accidentally select 'Block', click the lock icon in your browser's address bar next to the URL and toggle microphone access back to 'Allow'."
      ]
    },
    {
      title: "Managing Drafts & Backups",
      icon: BookOpen,
      color: "text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10",
      tips: [
        "Enable 'Auto Save' in Settings to automatically sync active recordings to your browser cache.",
        "Check the History tab frequently to search, sort, duplicate, rename, or download previous transcripts.",
        "Since data resides locally, clearing your browser cookies/cache can erase saved transcripts. Use the 'Download TXT' or 'Print' features for important documents."
      ]
    }
  ];

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
          User Guide & Support
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto text-sm">
          Need help? Explore our setup instructions, best practices, and standard troubleshooting guides below.
        </p>
      </div>

      <div className="space-y-10">
        {/* Guides List */}
        <div className="grid md:grid-cols-3 gap-6">
          {guides.map((g, idx) => {
            const Icon = g.icon;
            // Map icons to gorgeous multi-colors
            const iconBg = idx === 0 
              ? "text-violet-500 bg-violet-50 dark:bg-violet-500/10"
              : idx === 1
                ? "text-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-500/10"
                : "text-cyan-500 bg-cyan-50 dark:bg-cyan-500/10";
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass dark:bg-[#0f1526]/55 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-sm"
              >
                <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-5 shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">{g.title}</h2>
                <ul className="space-y-3">
                  {g.tips.map((tip, tIdx) => (
                    <li key={tIdx} className="flex gap-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Browser Sandbox Note */}
        <div className="bg-violet-50/50 dark:bg-violet-500/5 rounded-2xl border border-violet-500/20 p-6 backdrop-blur-sm">
          <div className="flex gap-4">
            <Shield className="w-6 h-6 text-violet-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-violet-900 dark:text-violet-400 mb-1.5">Is ScribeStudio safe to use for sensitive data?</h3>
              <p className="text-xs text-violet-800/90 dark:text-violet-400/80 leading-relaxed font-sans">
                Yes. ScribeStudio utilizes local client-side processing, meaning no text transcripts or raw recordings are sent to our servers. Your data is stored strictly within your browser's private indexed state.
              </p>
            </div>
          </div>
        </div>

        {/* Troubleshooting Section */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-fuchsia-500" />
            Troubleshooting Common Issues
          </h2>

          <div className="space-y-4">
            <div className="glass dark:bg-[#0f1526]/35 border border-slate-200/50 dark:border-slate-800/40 p-6 rounded-2xl backdrop-blur-sm">
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1.5">My transcription stops randomly after a few seconds</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Some browsers automatically terminate speech recognition connections if they detect silent pauses. ScribeStudio has a built-in auto-restart feature to mitigate this, but ensure you speak steadily and keep continuous recognition enabled in your settings.
              </p>
            </div>

            <div className="glass dark:bg-[#0f1526]/35 border border-slate-200/50 dark:border-slate-800/40 p-6 rounded-2xl backdrop-blur-sm">
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1.5">I am getting a continuous Network Error</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Most browsers execute speech translation inside cloud-hosted algorithms. An active and stable internet connection is required for Web Speech recognition to compute language structures properly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HelpPage;