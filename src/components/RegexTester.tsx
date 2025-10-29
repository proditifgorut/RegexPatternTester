import React, { useState, useEffect } from 'react';
import { Save, Copy, AlertCircle, CheckCircle2, RotateCcw, Info } from 'lucide-react';
import MatchHighlighter from './MatchHighlighter';
import SavePatternModal from './SavePatternModal';

interface RegexTesterProps {
  onSave: (pattern: string, flags: string, testString: string, name: string) => void;
}

const RegexTester: React.FC<RegexTesterProps> = ({ onSave }) => {
  const [pattern, setPattern] = useState('\\b\\w+@\\w+\\.\\w+\\b');
  const [flags, setFlags] = useState({ g: true, i: false, m: false, s: false, u: false, y: false });
  const [testString, setTestString] = useState('Contoh email: test@example.com dan admin@test.org');
  const [matches, setMatches] = useState<RegExpMatchArray[]>([]);
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);

  useEffect(() => {
    testRegex();
  }, [pattern, flags, testString]);

  const getFlagsString = () => {
    return Object.entries(flags)
      .filter(([_, value]) => value)
      .map(([key, _]) => key)
      .join('');
  };

  const testRegex = () => {
    setError('');
    setMatches([]);

    if (!pattern) return;

    try {
      const flagsStr = getFlagsString();
      const regex = new RegExp(pattern, flagsStr);
      
      if (flags.g) {
        const allMatches: RegExpMatchArray[] = [];
        let match;
        const globalRegex = new RegExp(pattern, flagsStr);
        
        while ((match = globalRegex.exec(testString)) !== null) {
          allMatches.push(match);
          if (match.index === globalRegex.lastIndex) {
            globalRegex.lastIndex++;
          }
        }
        setMatches(allMatches);
      } else {
        const match = testString.match(regex);
        if (match) {
          setMatches([match]);
        }
      }
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const copyPattern = () => {
    const flagsStr = getFlagsString();
    const fullPattern = `/${pattern}/${flagsStr}`;
    navigator.clipboard.writeText(fullPattern);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetAll = () => {
    setPattern('');
    setTestString('');
    setFlags({ g: true, i: false, m: false, s: false, u: false, y: false });
    setError('');
    setMatches([]);
  };

  const handleSave = (name: string) => {
    const flagsStr = getFlagsString();
    onSave(pattern, flagsStr, testString, name);
    setShowSaveModal(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Editor Regex</h2>
        <p className="text-blue-100">Masukkan pola regex dan string untuk diuji</p>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Pola Regex
          </label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-lg">/</span>
              <input
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="w-full pl-8 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none font-mono text-slate-800 transition-all"
                placeholder="Masukkan pola regex..."
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-lg">/{getFlagsString()}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-3">
            {Object.entries(flags).map(([flag, value]) => (
              <label
                key={flag}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all ${
                  value
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setFlags({ ...flags, [flag]: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <span className="font-mono font-bold text-sm">{flag}</span>
              </label>
            ))}
          </div>

          <div className="mt-3 bg-slate-50 rounded-lg p-3 border border-slate-200">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-slate-600 space-y-1">
                <p><strong>g</strong> = global, <strong>i</strong> = case-insensitive, <strong>m</strong> = multiline</p>
                <p><strong>s</strong> = dotAll, <strong>u</strong> = unicode, <strong>y</strong> = sticky</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            String untuk Diuji
          </label>
          <textarea
            value={testString}
            onChange={(e) => setTestString(e.target.value)}
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none font-mono text-sm text-slate-800 resize-none transition-all"
            rows={6}
            placeholder="Masukkan teks yang ingin diuji dengan pola regex..."
          />
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-800">Error Regex</p>
              <p className="text-sm text-red-600 mt-1 font-mono">{error}</p>
            </div>
          </div>
        )}

        {!error && matches.length > 0 && (
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <p className="font-semibold text-green-800">
                {matches.length} Kecocokan Ditemukan
              </p>
            </div>
            
            <MatchHighlighter text={testString} matches={matches} />

            <div className="mt-4 space-y-2">
              {matches.map((match, index) => (
                <div key={index} className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                      Kecocokan #{index + 1}
                    </span>
                    <span className="text-xs text-slate-500">
                      Posisi: {match.index}
                    </span>
                  </div>
                  <p className="font-mono text-sm text-slate-800 bg-slate-50 p-2 rounded border border-slate-200 break-all">
                    {match[0]}
                  </p>
                  {match.length > 1 && (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs font-semibold text-slate-600">Grup Tangkapan:</p>
                      {match.slice(1).map((group, groupIndex) => (
                        <p key={groupIndex} className="text-xs font-mono text-slate-700 ml-2">
                          ${groupIndex + 1}: {group || '(kosong)'}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {!error && matches.length === 0 && testString && pattern && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-800">Tidak Ada Kecocokan</p>
              <p className="text-sm text-amber-600 mt-1">Pola regex tidak menemukan kecocokan dalam string yang diberikan.</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200">
          <button
            onClick={() => setShowSaveModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40"
          >
            <Save className="w-4 h-4" />
            Simpan Pola
          </button>

          <button
            onClick={copyPattern}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                Tersalin!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Salin Pola
              </>
            )}
          </button>

          <button
            onClick={resetAll}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {showSaveModal && (
        <SavePatternModal
          onSave={handleSave}
          onClose={() => setShowSaveModal(false)}
        />
      )}
    </div>
  );
};

export default RegexTester;
