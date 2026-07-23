import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../constants/languages';
import { 
  Search, 
  SortAsc, 
  SortDesc, 
  Calendar, 
  Clock, 
  FileText, 
  Trash2, 
  Copy, 
  Edit3, 
  ExternalLink, 
  Check, 
  Sparkles, 
  MoreVertical,
  Printer,
  X,
  FileCheck,
  Languages,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const HistoryPage: React.FC = () => {
  const { 
    transcripts, 
    deleteTranscript, 
    duplicateTranscript, 
    updateTranscript, 
    setActiveTranscript, 
    addToast 
  } = useApp();
  
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const [selectedTranscriptId, setSelectedTranscriptId] = useState<string | null>(null);
  const [editingTranscriptId, setEditingTranscriptId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editText, setEditText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedTranscript = useMemo(() => {
    return transcripts.find(tx => tx.id === selectedTranscriptId) || null;
  }, [selectedTranscriptId, transcripts]);

  // Handle Search and Filter
  const filteredTranscripts = useMemo(() => {
    let result = transcripts.filter(tx => 
      tx.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      tx.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }

    return result;
  }, [transcripts, searchTerm, sortBy]);

  // Open in Main Editor workspace
  const handleOpenInWorkspace = (tx: any) => {
    setActiveTranscript(tx);
    addToast(`Opened "${tx.title}" in workspace`, 'success');
    navigate('/record');
  };

  // Copy transcript text
  const handleCopyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast('Transcript copied to clipboard', 'success');
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Save changes to title/text
  const handleSaveChanges = () => {
    if (!editingTranscriptId) return;
    updateTranscript(editingTranscriptId, { title: editTitle, text: editText });
    setEditingTranscriptId(null);
    addToast('Changes saved successfully', 'success');
  };

  const handleStartEditing = (tx: any) => {
    setEditingTranscriptId(tx.id);
    setEditTitle(tx.title);
    setEditText(tx.text);
  };

  // Format Speaking Time
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}m ${s}s`;
  };

  const formatLangName = (code: string) => {
    return SUPPORTED_LANGUAGES.find(l => l.code === code)?.name || code;
  };

  // Printing Transcript
  const handlePrint = (tx: any) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${tx.title}</title>
          <style>
            body { font-family: -apple-system, sans-serif; line-height: 1.6; padding: 40px; color: #1e293b; }
            h1 { font-size: 24px; margin-bottom: 10px; border-bottom: 2px solid #e2e8f0; padding-bottom: 15px; }
            .meta { font-size: 12px; color: #64748b; margin-bottom: 30px; }
            .text { font-size: 15px; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>${tx.title}</h1>
          <div class="meta">
            Created: ${new Date(tx.createdAt).toLocaleString()} | 
            Language: ${formatLangName(tx.languageCode)} | 
            Duration: ${formatTime(tx.duration)}
          </div>
          <div class="text">${tx.text}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // Highlight words match helper
  const highlightMatch = (text: string, search: string) => {
    if (!search.trim()) return text;
    const regex = new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => 
          regex.test(part) 
            ? <mark key={i} className="bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-100 px-0.5 rounded">{part}</mark> 
            : part
        )}
      </>
    );
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col md:flex-row gap-8">
      {/* Search and List Side */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Transcript History</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Search and organize your previously saved drafts ({transcripts.length})</p>
          </div>
          
          <button
            onClick={() => navigate('/record')}
            className="px-4 py-2.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 hover:from-violet-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/10 text-xs flex items-center gap-1.5 transition-all self-stretch sm:self-auto justify-center hover:-translate-y-0.5"
          >
            <Plus className="w-4 h-4" />
            New Dictation
          </button>
        </div>

        {/* Filter and search bars */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by title or text..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0e1321] text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSortBy('newest')}
              className={`p-2.5 rounded-xl border transition-all ${
                sortBy === 'newest'
                  ? 'bg-violet-50 dark:bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400'
                  : 'bg-white dark:bg-[#0e1321] border-slate-200 dark:border-slate-800 text-slate-500'
              }`}
              title="Sort by Newest"
            >
              <SortDesc className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => setSortBy('oldest')}
              className={`p-2.5 rounded-xl border transition-all ${
                sortBy === 'oldest'
                  ? 'bg-violet-50 dark:bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400'
                  : 'bg-white dark:bg-[#0e1321] border-slate-200 dark:border-slate-800 text-slate-500'
              }`}
              title="Sort by Oldest"
            >
              <SortAsc className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Transcripts List */}
        <div className="space-y-4 flex-1">
          {filteredTranscripts.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800/80 rounded-2xl bg-white/40 dark:bg-slate-900/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800/80 rounded-2xl flex items-center justify-center text-slate-400 mx-auto mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">No Transcripts Found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                {searchTerm ? "No transcripts match your active search filter." : "Start transcribing with the mic to populate your saved archives!"}
              </p>
            </div>
          ) : (
            filteredTranscripts.map(tx => (
              <motion.div
                key={tx.id}
                layout
                onClick={() => setSelectedTranscriptId(tx.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative group ${
                  selectedTranscriptId === tx.id
                    ? 'border-violet-500 bg-violet-500/[0.03] dark:bg-violet-500/[0.03] glowing-card'
                    : 'border-slate-200/80 dark:border-slate-800/60 bg-white dark:bg-[#111726]/40 hover:border-slate-300 dark:hover:border-slate-700 hover:glowing-card'
                }`}
              >
                <div className="flex justify-between items-start mb-2.5">
                  <div className="min-w-0 pr-6">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {highlightMatch(tx.title, searchTerm)}
                    </h3>
                    <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(tx.createdAt).toLocaleDateString()}
                      </span>
                      <span className="text-slate-300 dark:text-slate-800 text-[10px]">•</span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {formatTime(tx.duration)}
                      </span>
                      <span className="text-slate-300 dark:text-slate-800 text-[10px]">•</span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        <Languages className="w-3.5 h-3.5" />
                        {formatLangName(tx.languageCode)}
                      </span>
                    </div>
                  </div>

                  {/* Actions Dropdown on Item directly */}
                  <div className="flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateTranscript(tx.id);
                      }}
                      className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg transition"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (selectedTranscriptId === tx.id) {
                          setSelectedTranscriptId(null);
                        }
                        deleteTranscript(tx.id);
                      }}
                      className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-500 hover:text-red-500 rounded-lg transition"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {highlightMatch(tx.text, searchTerm)}
                </p>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Details pane / Viewer Side */}
      <div className="w-full md:w-96 shrink-0 flex flex-col">
        <AnimatePresence mode="wait">
          {selectedTranscript ? (
            <motion.div
              key={selectedTranscript.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass dark:bg-[#0f1526]/55 glowing-card rounded-2xl border border-slate-200/50 dark:border-slate-800/50 p-6 flex flex-col sticky top-20 shadow-md backdrop-blur-sm"
            >
              {editingTranscriptId === selectedTranscript.id ? (
                /* Editing Mode */
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Document Title</label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0e1321] text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Transcript Text</label>
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      rows={10}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0e1321] text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 font-sans leading-relaxed"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setEditingTranscriptId(null)}
                      className="flex-1 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveChanges}
                      className="flex-1 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white rounded-xl text-xs font-semibold shadow-md transition"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                /* Standard View Mode */
                <div className="flex-1 flex flex-col min-w-0">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h2 className="font-bold text-base text-slate-900 dark:text-white leading-tight break-words flex-1">
                      {selectedTranscript.title}
                    </h2>
                    <button
                      onClick={() => setSelectedTranscriptId(null)}
                      className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quick stats board */}
                  <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 dark:bg-slate-950/20 rounded-2xl mb-5 text-[11px] border border-slate-200/30 dark:border-slate-800/20">
                    <div>
                      <span className="text-slate-400 block font-medium">Word Count</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">{selectedTranscript.wordCount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Char Count</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">{selectedTranscript.charCount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Reading Speed</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">
                        {Math.ceil(selectedTranscript.wordCount / 200)} min
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Sentences</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">{selectedTranscript.sentenceCount}</span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col gap-2.5 mb-6">
                    <button
                      onClick={() => handleOpenInWorkspace(selectedTranscript)}
                      className="w-full py-2.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 hover:from-violet-700 hover:via-fuchsia-600 hover:to-cyan-600 text-white font-semibold rounded-xl text-xs shadow-lg shadow-violet-500/15 transition-all flex items-center justify-center gap-1.5 hover:-translate-y-0.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open in Dictation Workspace
                    </button>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleStartEditing(selectedTranscript)}
                        className="py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center justify-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 opacity-70" />
                        Rename
                      </button>
                      <button
                        onClick={() => handleCopyToClipboard(selectedTranscript.text, selectedTranscript.id)}
                        className="py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center justify-center gap-1"
                      >
                        {copiedId === selectedTranscript.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-70" />
                        )}
                        Copy
                      </button>
                      <button
                        onClick={() => handlePrint(selectedTranscript)}
                        className="py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center justify-center gap-1"
                      >
                        <Printer className="w-3.5 h-3.5 opacity-70" />
                        Print
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Transcript Text box */}
                  <div className="flex-1 bg-slate-50/60 dark:bg-[#0c1221] border border-slate-100 dark:border-slate-800/80 p-4 rounded-xl overflow-y-auto max-h-[220px]">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                      {selectedTranscript.text}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="hidden md:block text-center py-24 border border-dashed border-slate-200 dark:border-slate-800/60 rounded-2xl p-6 bg-slate-50/20 dark:bg-slate-900/5 sticky top-20 backdrop-blur-sm">
              <FileCheck className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <p className="text-xs text-slate-400 font-medium">Select a transcript to view metadata and copy or edit its contents.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HistoryPage;
