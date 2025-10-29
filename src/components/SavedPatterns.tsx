import React, { useState } from 'react';
import { Bookmark, Trash2, Copy, CheckCircle2, Calendar, Code, Trash, ChevronDown, ChevronUp } from 'lucide-react';

interface SavedPattern {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  testString: string;
  savedAt: string;
}

interface SavedPatternsProps {
  patterns: SavedPattern[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

const SavedPatterns: React.FC<SavedPatternsProps> = ({ patterns, onDelete, onClearAll }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyPattern = (pattern: string, flags: string, id: string) => {
    const fullPattern = `/${pattern}/${flags}`;
    navigator.clipboard.writeText(fullPattern);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden h-fit sticky top-6">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
        <div className="flex items-center gap-3 mb-2">
          <Bookmark className="w-6 h-6 text-white" />
          <h2 className="text-2xl font-bold text-white">Pola Tersimpan</h2>
        </div>
        <p className="text-indigo-100">Akses cepat pola regex favorit Anda</p>
      </div>

      <div className="p-6">
        {patterns.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium mb-1">Belum Ada Pola Tersimpan</p>
            <p className="text-sm text-slate-500">Simpan pola regex favorit Anda untuk akses cepat</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-slate-600">
                {patterns.length} pola tersimpan
              </p>
              {patterns.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 transition-colors"
                >
                  <Trash className="w-3.5 h-3.5" />
                  Hapus Semua
                </button>
              )}
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {patterns.map((pattern) => {
                const isExpanded = expandedId === pattern.id;
                
                return (
                  <div
                    key={pattern.id}
                    className="border-2 border-slate-200 rounded-xl overflow-hidden hover:border-indigo-300 transition-all"
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-slate-800 mb-1 truncate">
                            {pattern.name}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Calendar className="w-3 h-3" />
                            {formatDate(pattern.savedAt)}
                          </div>
                        </div>
                        <button
                          onClick={() => onDelete(pattern.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-3 mb-3 border border-slate-200">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Code className="w-3.5 h-3.5 text-slate-500" />
                          <span className="text-xs font-semibold text-slate-600">Pola Regex</span>
                        </div>
                        <p className="font-mono text-sm text-slate-800 break-all">
                          /{pattern.pattern}/{pattern.flags}
                        </p>
                      </div>

                      {isExpanded && pattern.testString && (
                        <div className="bg-blue-50 rounded-lg p-3 mb-3 border border-blue-200">
                          <p className="text-xs font-semibold text-blue-700 mb-1.5">String Uji</p>
                          <p className="font-mono text-xs text-blue-900 break-all">
                            {pattern.testString}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => copyPattern(pattern.pattern, pattern.flags, pattern.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg text-sm font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all shadow-md"
                        >
                          {copiedId === pattern.id ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              Tersalin!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Salin
                            </>
                          )}
                        </button>

                        {pattern.testString && (
                          <button
                            onClick={() => toggleExpand(pattern.id)}
                            className="px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-all"
                          >
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SavedPatterns;
