import React, { useState } from 'react';
import { BookA, Languages } from 'lucide-react';
import { ViewState } from './types';
import IPAChart from './components/IPAChart';
import DictionaryView from './components/DictionaryView';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dictionary');

  return (
    <div className="h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold font-serif-ipa">
              ə
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-800">Paragon <span className="text-indigo-600">IPA Lab</span></h1>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="max-w-5xl mx-auto px-4 py-6 min-h-full">
          {view === 'dictionary' ? <DictionaryView /> : <IPAChart />}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-slate-200 safe-area-bottom fixed bottom-0 w-full z-30">
        <div className="max-w-md mx-auto flex justify-around">
          <button
            onClick={() => setView('dictionary')}
            className={`flex flex-col items-center justify-center py-3 px-6 w-full space-y-1 transition-colors ${
              view === 'dictionary' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <BookA size={24} strokeWidth={view === 'dictionary' ? 2.5 : 2} />
            <span className="text-xs font-medium">Dictionary</span>
          </button>
          
          <button
            onClick={() => setView('chart')}
            className={`flex flex-col items-center justify-center py-3 px-6 w-full space-y-1 transition-colors ${
              view === 'chart' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Languages size={24} strokeWidth={view === 'chart' ? 2.5 : 2} />
            <span className="text-xs font-medium">IPA Chart</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;