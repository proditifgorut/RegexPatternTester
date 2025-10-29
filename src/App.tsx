import React, { useState, useEffect } from 'react';
import RegexTester from './components/RegexTester';
import SavedPatterns from './components/SavedPatterns';
import Header from './components/Header';

interface SavedPattern {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  testString: string;
  savedAt: string;
}

function App() {
  const [savedPatterns, setSavedPatterns] = useState<SavedPattern[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('regexPatterns');
    if (stored) {
      try {
        setSavedPatterns(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading saved patterns:', e);
      }
    }
  }, []);

  const savePattern = (pattern: string, flags: string, testString: string, name: string) => {
    const newPattern: SavedPattern = {
      id: Date.now().toString(),
      name,
      pattern,
      flags,
      testString,
      savedAt: new Date().toISOString(),
    };

    const updated = [newPattern, ...savedPatterns];
    setSavedPatterns(updated);
    localStorage.setItem('regexPatterns', JSON.stringify(updated));
  };

  const deletePattern = (id: string) => {
    const updated = savedPatterns.filter(p => p.id !== id);
    setSavedPatterns(updated);
    localStorage.setItem('regexPatterns', JSON.stringify(updated));
  };

  const clearAllPatterns = () => {
    setSavedPatterns([]);
    localStorage.removeItem('regexPatterns');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RegexTester onSave={savePattern} />
          </div>
          
          <div className="lg:col-span-1">
            <SavedPatterns
              patterns={savedPatterns}
              onDelete={deletePattern}
              onClearAll={clearAllPatterns}
            />
          </div>
        </div>
      </main>

      <footer className="mt-16 pb-8 text-center text-sm text-slate-600">
        <p>© 2025 Regex Pattern Tester. Dibuat dengan ❤️ menggunakan React & TypeScript</p>
      </footer>
    </div>
  );
}

export default App;
