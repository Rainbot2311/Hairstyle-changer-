import React from 'react';
import type { HairstyleSuggestion } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface SuggestionModalProps {
  suggestion: HairstyleSuggestion;
  onClose: () => void;
}

export const SuggestionModal: React.FC<SuggestionModalProps> = ({ suggestion, onClose }) => {
  // Add keyboard support for closing the modal with the Escape key for accessibility
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal content
      >
        <img 
          src={suggestion.imageUrl} 
          alt={suggestion.name}
          className="w-full md:w-1/2 h-64 md:h-auto object-cover"
        />
        <div className="p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="uppercase tracking-wide text-sm text-purple-400 font-semibold">Saved Style</div>
            <h2 className="block mt-1 text-4xl leading-tight font-extrabold text-white">{suggestion.name}</h2>
            <p className="mt-4 text-gray-300">{suggestion.reasoning}</p>
          </div>
          <div className="mt-6 flex flex-wrap justify-end gap-4">
            <a
                href={suggestion.imageUrl}
                download="ai-hairstyle.png"
                className="inline-flex items-center px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition"
            >
                <DownloadIcon />
                Download
            </a>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
              aria-label="Close"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
