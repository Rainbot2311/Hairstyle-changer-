
import React from 'react';
import type { HairstyleSuggestion } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface SavedSuggestionsProps {
  suggestions: HairstyleSuggestion[];
  onBack: () => void;
  onSelect: (suggestion: HairstyleSuggestion) => void;
  onDelete: (suggestionId: string) => void;
}

export const SavedSuggestions: React.FC<SavedSuggestionsProps> = ({ suggestions, onBack, onSelect, onDelete }) => {
  
  const handleDeleteClick = (e: React.MouseEvent, suggestionId: string) => {
    e.stopPropagation(); // Prevent opening the modal when clicking the delete button
    onDelete(suggestionId);
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
        <h2 className="text-4xl font-bold text-white">My Saved Styles</h2>
        <button
          onClick={onBack}
          className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 self-start sm:self-center border border-gray-700"
        >
          &larr; Back to Studio
        </button>
      </div>

      {suggestions.length === 0 ? (
        <div className="text-center py-20 bg-gray-900/50 border border-gray-700 rounded-xl">
          <p className="text-gray-400 text-lg">You haven't saved any suggestions yet.</p>
          <p className="text-gray-500 mt-2">Go back and find your perfect hairstyle!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {suggestions.map((suggestion) => (
            <div 
              key={suggestion.id} 
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              onClick={() => onSelect(suggestion)}
            >
              <img className="w-full h-64 object-cover" src={suggestion.imageUrl} alt={suggestion.name} />
              <div className="p-5">
                <h3 className="text-xl font-bold text-white truncate">{suggestion.name}</h3>
                <p className="mt-2 text-gray-400 text-sm h-20 overflow-hidden line-clamp-4">{suggestion.reasoning}</p>
              </div>
              {suggestion.id && (
                  <button 
                    onClick={(e) => handleDeleteClick(e, suggestion.id!)}
                    className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 hover:bg-red-700 transition-all duration-200 z-10"
                    aria-label="Delete style"
                  >
                      <TrashIcon />
                  </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};