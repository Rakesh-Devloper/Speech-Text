import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mic, 
  Sparkles, 
  Clock, 
  Shield, 
  Globe, 
  History, 
  Download,  
  Compass, 
  ArrowRight,
  Tv,
  CheckCircle,
  HelpCircle,
  Cpu
} from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage: React.FC = () => {
  const features = [
    {
      icon: Mic,
      title: "Real-time Transcription",
      description: "Dictate with zero delay. Our system captures words instantly, processing final sentences in real-time."
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Dictate seamlessly in 10+ languages including English, Spanish, French, German, Hindi, Tamil, Telugu, and more."
    },
    {
      icon: Shield,
      title: "100% Client-Side Privacy",
      description: "Your recordings are handled strictly inside the browser sandbox. No audio recordings or transcripts are ever sent to a server."
    },
    {
      icon: History,
      title: "Durable History Manager",
      description: "Save transcripts to your local client history automatically. Organize, duplicate, and search previous transcriptions instantly."
    },
    {
      icon: Sparkles,
      title: "Live Word Analytics",
      description: "Get real-time statistics including word counts, character counts, sentences, speaking times, and estimated reading speeds."
    },
    {
      icon: Download,
      title: "Flexible Export Options",
      description: "Export your complete documents as clean TXT files, print styled copy directly, or duplicate templates with a single click."
    }
  ];

  const browserSupport = [
  {
    name: "Google Chrome",
    supported: true,
    desc: "Best Performance & full language support",
    icon: Globe,
  },
  {
    name: "Microsoft Edge",
    supported: true,
    desc: "Excellent continuous speech tracking",
    icon: Cpu,
  },
  {
    name: "Safari (macOS/iOS)",
    supported: true,
    desc: "Requires click-to-activate mic approval",
    icon: Compass,
  },
  {
    name: "Mozilla Firefox",
    supported: false,
    desc: "Web Speech API is disabled by default",
    icon: Tv,
  },
];

  const steps = [
    {
      num: "01",
      title: "Grant Permission",
      description: "Click 'Dictate' in the header, and allow microphone permissions so your browser can capture incoming audio."
    },
    {
      num: "02",
      title: "Configure Settings",
      description: "Select your preferred language (e.g., Hindi, Tamil, English) and toggle continuous or interim results to fit your speed."
    },
    {
      num: "03",
      title: "Speak and Edit",
      description: "Hit 'Start Dictation' and watch your speech convert into beautiful formatted text. Polish and edit directly in the text editor!"
    },
    {
      num: "04",
      title: "Save and Export",
      description: "Save drafts directly to your Local Storage history, download clean TXT files, or print perfectly formatted records."
    }
  ];

  const faqs = [
    {
      q: "Is my voice data shared with third parties?",
      a: "No! All audio capture and language processing happen entirely inside your local browser sandbox via the browser's native Web Speech API. ScribeStudio does not use a backend server and never collects your audio recordings or transcripts."
    },
    {
      q: "Does this require an internet connection?",
      a: "Yes. Most browsers (like Chrome and Safari) route the Web Speech API through their cloud servers to handle advanced language processing. Therefore, an active internet connection is required for high-accuracy speech-to-text transcription."
    },
    {
      q: "Why isn't it working in Mozilla Firefox?",
      a: "Mozilla Firefox has disabled the Web Speech API by default because of their sandbox privacy policies. We highly recommend using Google Chrome or Microsoft Edge for the best, most continuous speech-to-text experience."
    },
    {
      q: "How can I pause and resume transcription?",
      a: "While recording, click the 'Pause' button in ScribeStudio. Your mic will remain active but ScribeStudio will temporarily ignore input, allowing you to take a breath or read reference materials without interrupting your current transcript."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="flex-1 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 md:pt-28 md:pb-36 bg-transparent overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
          <div className="absolute -top-32 left-1/4 w-[350px] h-[350px] bg-violet-400/10 dark:bg-violet-500/10 rounded-full blur-[80px]" />
          <div className="absolute top-48 right-1/4 w-[450px] h-[450px] bg-fuchsia-400/10 dark:bg-fuchsia-500/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 left-1/3 w-[300px] h-[300px] bg-cyan-400/10 dark:bg-cyan-500/10 rounded-full blur-[90px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-violet-50/80 dark:bg-violet-500/10 border border-violet-200/50 dark:border-violet-500/20 text-violet-600 dark:text-violet-300 text-xs font-semibold mb-6 shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-500" />
            Empowered by Browser Web Speech API
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-bold font-sans tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6"
          >
            Speech to Text Studio, <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              100% Private & Instant.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Convert your voice into formatted text instantly, right in your browser. Beautiful layouts, multi-language support, robust transcript history, and comprehensive analytics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/record"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 hover:from-violet-700 hover:via-fuchsia-600 hover:to-cyan-600 text-white font-semibold rounded-2xl shadow-xl shadow-violet-500/20 dark:shadow-violet-500/10 hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all text-base focus:outline-none focus:ring-2 focus:ring-violet-400"
            >
              Start Recording
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
            <Link
              to="/history"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/60 dark:bg-slate-900/60 hover:bg-slate-100/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:-translate-y-0.5 transition-all text-base focus:outline-none focus:ring-2 focus:ring-violet-400 backdrop-blur-sm"
            >
              View Saved History
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="py-20 bg-white/30 dark:bg-slate-950/10 border-y border-slate-200/30 dark:border-slate-800/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Premium Transcription Features
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              ScribeStudio provides a comprehensive suite of professional features designed to optimize your transcription workflows.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass dark:bg-[#0f1526]/55 glowing-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-lg hover:border-violet-500/40 dark:hover:border-violet-500/40 hover:-translate-y-1 transition-all flex flex-col group relative overflow-hidden"
                >
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-tr from-violet-500/5 via-fuchsia-500/5 to-cyan-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />
                  
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-violet-500/10 to-fuchsia-500/10 dark:from-violet-500/15 dark:to-fuchsia-500/15 flex items-center justify-center text-violet-600 dark:text-violet-400 mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 bg-gradient-to-tr from-violet-600 to-fuchsia-500 bg-clip-text" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
                    {feat.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-1 z-10">
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              How ScribeStudio Works
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Get transcription outputs in four seamless steps. No configurations or logins required.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group p-4 rounded-2xl hover:bg-slate-100/30 dark:hover:bg-slate-800/10 transition-all">
                <div className="font-mono text-5xl font-extrabold bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 bg-clip-text text-transparent mb-4 group-hover:from-violet-500/35 group-hover:to-cyan-500/35 transition-all">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Browsers */}
      <section className="py-20 bg-white/30 dark:bg-slate-950/10 border-t border-slate-200/30 dark:border-slate-800/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Browser Compatibility
            </h2>
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              We leverage the native browser Web Speech API. Check the availability matrix below.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {browserSupport.map((browser, index) => {
              const Icon = browser.icon;
              return (
                <div 
                  key={index}
                  className={`glass dark:bg-[#0f1526]/55 glowing-card p-5 rounded-2xl border ${
                    browser.supported 
                      ? 'border-emerald-500/35 dark:border-emerald-500/20' 
                      : 'border-slate-200/60 dark:border-slate-800/60'
                  } shadow-sm flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                        browser.supported 
                          ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
                          : 'bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400'
                      }`}>
                        {browser.supported ? 'Supported' : 'Unsupported'}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">{browser.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{browser.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Get quick answers to common inquiries regarding ScribeStudio.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="glass dark:bg-[#0f1526]/40 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50"
              >
                <div className="flex gap-3.5">
                  <div className="w-5 h-5 shrink-0 text-violet-500 mt-1">
                    <HelpCircle className="w-5 h-5 text-violet-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-base mb-2">{faq.q}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start CTA Banner */}
      <section className="pb-24 pt-8 bg-transparent">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 rounded-3xl p-8 md:p-14 text-white text-center shadow-2xl shadow-violet-500/10 dark:shadow-[0_0_50px_rgba(139,92,246,0.25)] relative overflow-hidden">
            {/* Ambient visual overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/10 pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 animate-pulse">Ready to start dictating?</h2>
              <p className="text-violet-100 mb-8 leading-relaxed text-sm md:text-base">
                Experience secure, responsive, and incredibly fast voice-to-text conversion. Open ScribeStudio and dictate without borders.
              </p>
              <Link
                to="/record"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-600 hover:text-violet-700 hover:scale-105 font-bold rounded-2xl transition-all shadow-lg"
              >
                Launch dictation engine
                <ArrowRight className="w-4.5 h-4.5 text-fuchsia-500" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default LandingPage;