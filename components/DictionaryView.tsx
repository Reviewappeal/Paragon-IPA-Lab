import React, { useState, useMemo } from 'react';
import { Search, Volume2, BookOpen } from 'lucide-react';
import { DICTIONARY } from '../data/dictionary';
import { speakWord } from '../services/audioService';

const DictionaryView: React.FC = () => {
  const [query, setQuery] = useState('');

  // Memoize filtered results for performance
  const results = useMemo(() => {
    if (!query.trim()) return [];
    
    const lowerQuery = query.toLowerCase().trim();
    
    // Convert dictionary object to array for filtering
    return Object.entries(DICTIONARY)
      .filter(([word]) => word.toLowerCase().includes(lowerQuery))
      .sort((a, b) => {
        // Sort exact matches first, then starts with, then alphabetical
        const aWord = a[0];
        const bWord = b[0];
        if (aWord === lowerQuery) return -1;
        if (bWord === lowerQuery) return 1;
        if (aWord.startsWith(lowerQuery) && !bWord.startsWith(lowerQuery)) return -1;
        if (!aWord.startsWith(lowerQuery) && bWord.startsWith(lowerQuery)) return 1;
        return aWord.localeCompare(bWord);
      })
      .slice(0, 50); // Limit results for rendering performance
  }, [query]);

  return (
    <div className="max-w-2xl mx-auto pb-24 h-full flex flex-col">
      <div className="sticky top-0 bg-slate-50 pt-2 pb-6 z-10">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl leading-5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm transition-all text-lg"
            placeholder="Search for a word..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {query === '' ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400">
            <BookOpen size={48} className="mb-4 text-slate-200" />
            <p>Type a word to find its IPA transcription</p>
            <p className="text-sm mt-2 text-slate-300">Offline Dictionary Ready</p>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-3">
            {results.map(([word, ipa]) => (
              <div 
                key={word} 
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => speakWord(word)}
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-800 capitalize">{word}</h3>
                  <p className="text-indigo-600 font-serif-ipa text-lg mt-1">{ipa}</p>
                </div>
                <button 
                  className="p-3 rounded-full bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors"
                  aria-label="Play pronunciation"
                >
                  <Volume2 size={24} />
                </button>
              </div>
            ))}
            {results.length === 50 && (
                <div className="text-center py-4 text-slate-400 text-sm">
                    Showing top 50 results...
                </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">No definition found for "{query}"</p>
            <p className="text-slate-400 text-sm mt-2">Try checking the spelling or searching a simpler root word.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DictionaryView;