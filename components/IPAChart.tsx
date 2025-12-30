import React, { useState } from 'react';
import { IPACategory, IPASymbol } from '../types';
import { IPA_SYMBOLS } from '../data/ipaSymbols';
import IPASymbolModal from './IPASymbolModal';

const IPAChart: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState<IPASymbol | null>(null);

  // Group symbols by category for display
  const monophthongs = IPA_SYMBOLS.filter(s => s.category === IPACategory.MONOPHTHONG);
  const diphthongs = IPA_SYMBOLS.filter(s => s.category === IPACategory.DIPHTHONG);
  const consonants = IPA_SYMBOLS.filter(s => 
    s.category !== IPACategory.MONOPHTHONG && s.category !== IPACategory.DIPHTHONG
  );

  const renderSymbolCard = (symbol: IPASymbol) => (
    <button
      key={symbol.symbol}
      onClick={() => setSelectedSymbol(symbol)}
      className="aspect-square flex flex-col items-center justify-center p-2 bg-white border border-slate-200 rounded-xl hover:border-indigo-500 hover:shadow-lg hover:-translate-y-0.5 transition-all group"
    >
      <span className="text-3xl sm:text-4xl font-serif-ipa text-slate-800 group-hover:text-indigo-600">
        {symbol.symbol}
      </span>
      <span className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate w-full text-center px-1">
        {symbol.examples[0]}
      </span>
    </button>
  );

  return (
    <div className="pb-24">
      <IPASymbolModal 
        symbol={selectedSymbol} 
        onClose={() => setSelectedSymbol(null)} 
      />

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Vowels Section */}
        <section>
          <div className="flex items-baseline space-x-3 mb-6 border-b border-slate-200 pb-2">
            <h2 className="text-2xl font-bold text-slate-800">Vowels</h2>
            <span className="text-slate-500 text-sm">Monophthongs</span>
          </div>
          
          <div className="bg-slate-100/50 p-4 sm:p-6 rounded-3xl">
            {/* Short & Long Vowels Grid - roughly arranged by mouth position concept usually used in charts */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4">
              {monophthongs.map(renderSymbolCard)}
            </div>
          </div>
        </section>

        {/* Diphthongs Section */}
        <section>
          <div className="flex items-baseline space-x-3 mb-6 border-b border-slate-200 pb-2">
            <h2 className="text-2xl font-bold text-slate-800">Diphthongs</h2>
            <span className="text-slate-500 text-sm">Double Vowel Sounds</span>
          </div>
          <div className="bg-slate-100/50 p-4 sm:p-6 rounded-3xl">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
              {diphthongs.map(renderSymbolCard)}
            </div>
          </div>
        </section>

        {/* Consonants Section */}
        <section>
          <div className="flex items-baseline space-x-3 mb-6 border-b border-slate-200 pb-2">
            <h2 className="text-2xl font-bold text-slate-800">Consonants</h2>
            <span className="text-slate-500 text-sm">Voiced & Voiceless</span>
          </div>
          <div className="bg-slate-100/50 p-4 sm:p-6 rounded-3xl">
             {/* Pairs logic is complex to render perfectly dynamically, so we use a responsive grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
              {consonants.map(renderSymbolCard)}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default IPAChart;