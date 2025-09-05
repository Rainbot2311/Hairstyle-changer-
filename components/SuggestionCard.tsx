import React from 'react';
import type { HairstyleSuggestion } from '../types';
import { SaveIcon } from './icons/SaveIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface SuggestionCardProps {
  suggestion: HairstyleSuggestion;
  onSave: (suggestion: HairstyleSuggestion) => void;
  isSaved: boolean;
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({ suggestion, onSave, isSaved }) => {
  return (
    <div className="bg-gray-900/50 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden animate-fade-in backdrop-blur-sm">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img className="h-80 w-full object-cover md:h-full md:w-80" src={suggestion.imageUrl} alt={suggestion.name} />
        </div>
        <div className="p-8 flex flex-col justify-between">
          <div>
            <div className="uppercase tracking-wide text-sm text-purple-400 font-semibold">Your AI-Generated Style</div>
            <h2 className="block mt-1 text-4xl leading-tight font-extrabold text-white">{suggestion.name}</h2>
            <p className="mt-4 text-gray-300">{suggestion.reasoning}</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onSave(suggestion)}
              disabled={isSaved}
              className="inline-flex items-center px-6 py-2 bg-green-600 text-white font-bold rounded-lg transition duration-300 ease-in-out transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
            >
              <SaveIcon />
              {isSaved ? 'Saved!' : 'Save Style'}
            </button>
            <a
                href={suggestion.imageUrl}
                download="ai-hairstyle.png"
                className="inline-flex items-center px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
                <DownloadIcon />
                Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
