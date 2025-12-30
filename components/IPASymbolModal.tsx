import React from 'react';
import { IPASymbol } from '../types';
import { Volume2, X } from 'lucide-react';
import { speakWord } from '../services/audioService';

interface IPASymbolModalProps {
  symbol: IPASymbol | null;
  onClose: () => void;
}

const IPASymbolModal: React.FC<IPASymbolModalProps> = ({ symbol, onClose }) => {
  if (!symbol) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-6 bg-slate-50 border-b border-slate-100">
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
            >
                <X size={20} />
            </button>
            <div className="flex flex-col items-center">
                <div className="text-8xl font-serif-ipa text-indigo-600 mb-2 font-medium">
                    {symbol.symbol}
                </div>
                <h2 className="text-xl font-semibold text-slate-800 text-center">{symbol.name}</h2>
                <span className="text-sm font-medium text-slate-500 bg-slate-200 px-3 py-1 rounded-full mt-2">
                    {symbol.category}
                </span>
            </div>
        </div>

        <div className="p-6 space-y-6">
            <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h3>
                <p className="text-slate-700 leading-relaxed">
                    {symbol.description}
                </p>
            </div>

            <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Example Words</h3>
                <div className="grid grid-cols-2 gap-3">
                    {symbol.examples.map((word) => (
                        <button 
                            key={word}
                            onClick={() => speakWord(word)}
                            className="flex items-center justify-between px-4 py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 rounded-lg transition-colors group text-left"
                        >
                            <span className="font-medium">{word}</span>
                            <Volume2 size={16} className="text-indigo-400 group-hover:text-indigo-600" />
                        </button>
                    ))}
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">Tap a word to hear pronunciation</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default IPASymbolModal;