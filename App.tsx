import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PersonalityInput } from './components/PersonalityInput';
import { SuggestionCard } from './components/SuggestionCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { getHairstyleSuggestion } from './services/geminiService';
import type { AppState, HairstyleSuggestion } from './types';
import { AppStatus } from './types';
import { SavedSuggestions } from './components/SavedSuggestions';
import { SuggestionModal } from './components/SuggestionModal';

const SAVED_STYLES_KEY = 'ai-hairstyle-suggestions';

type View = 'main' | 'saved';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppStatus.IDLE);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [personality, setPersonality] = useState<string>('');
  const [suggestion, setSuggestion] = useState<HairstyleSuggestion | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [view, setView] = useState<View>('main');
  const [savedSuggestions, setSavedSuggestions] = useState<HairstyleSuggestion[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState<HairstyleSuggestion | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SAVED_STYLES_KEY);
      if (stored) {
        setSavedSuggestions(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse saved suggestions from localStorage", e);
    }
  }, []);

  const handleSaveSuggestion = (suggestionToSave: HairstyleSuggestion) => {
    setSavedSuggestions(prevSuggestions => {
      // Prevent saving duplicates
      if (prevSuggestions.some(s => s.imageUrl === suggestionToSave.imageUrl)) {
        return prevSuggestions;
      }
      const newSuggestion = { ...suggestionToSave, id: Date.now().toString() };
      const updatedSuggestions = [...prevSuggestions, newSuggestion];
      localStorage.setItem(SAVED_STYLES_KEY, JSON.stringify(updatedSuggestions));
      return updatedSuggestions;
    });
  };

  const handleDeleteSuggestion = (suggestionId: string) => {
    setSavedSuggestions(prev => {
        const updated = prev.filter(s => s.id !== suggestionId);
        localStorage.setItem(SAVED_STYLES_KEY, JSON.stringify(updated));
        return updated;
    });
  };

  const handleReset = () => {
    setAppState(AppStatus.IDLE);
    setSuggestion(null);
    setError(null);
    setImageFile(null);
    // Keep personality for quicker re-submission
  };

  const handleCustomSubmit = useCallback(async () => {
    if (!imageFile) {
        setError('Please upload an image first.');
        return;
    }
    if (!personality.trim()) {
      setError('Please describe your personality.');
      return;
    }
    if (personality.trim().length < 15) {
        setError('Please provide a more detailed description (at least 15 characters) for a better suggestion.');
        return;
    }
    setAppState(AppStatus.LOADING);
    setError(null);
    try {
        const finalSuggestion = await getHairstyleSuggestion(imageFile, personality);
        setSuggestion(finalSuggestion);
        setAppState(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setAppState(AppStatus.ERROR);
    }
  }, [imageFile, personality]);

  const renderContent = () => {
    switch (appState) {
      case AppStatus.LOADING:
        return <LoadingSpinner />;
      case AppStatus.SUCCESS:
        return suggestion && (
          <div className="w-full max-w-3xl mx-auto">
            <SuggestionCard
              suggestion={suggestion}
              onSave={handleSaveSuggestion}
              isSaved={savedSuggestions.some(s => s.imageUrl === suggestion.imageUrl)}
            />
            <button
              onClick={handleReset}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
              Try Another Style
            </button>
          </div>
        );
      case AppStatus.ERROR:
        return (
          <div className="text-center bg-red-900/50 p-6 rounded-xl max-w-md mx-auto">
            <p className="text-red-300 ">{error}</p>
            <button
              onClick={handleReset}
              className="mt-6 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
            >
              Try Again
            </button>
          </div>
        );
      case AppStatus.IDLE:
      default:
        return (
          <div className="w-full max-w-4xl mx-auto space-y-8">
             <div className="animate-fade-in p-8 bg-gray-900/50 rounded-2xl border border-gray-700 backdrop-blur-sm space-y-6">
                <ImageUploader imageFile={imageFile} onImageChange={setImageFile} />
                <div className="border-b border-gray-700 my-6"></div>
                <PersonalityInput value={personality} onChange={setPersonality} />
                {error && <p className="text-red-400 text-center">{error}</p>}
                <button
                    onClick={handleCustomSubmit}
                    disabled={!imageFile || !personality.trim()}
                    className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 px-4 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                    <SparklesIcon />
                    Find My Perfect Hairstyle
                </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0a1e] text-gray-100 font-sans p-4 sm:p-6 md:p-8">
      {selectedSuggestion && (
        <SuggestionModal 
          suggestion={selectedSuggestion} 
          onClose={() => setSelectedSuggestion(null)} 
        />
      )}
      <div className="container mx-auto max-w-6xl">
        <Header />
        
        {view === 'main' && savedSuggestions.length > 0 && appState !== AppStatus.SUCCESS && (
          <div className="text-center my-8">
            <button
              onClick={() => setView('saved')}
              className="text-purple-400 hover:text-purple-300 font-semibold transition-colors py-2 px-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/70 border border-gray-700"
            >
              View My {savedSuggestions.length} Saved Style{savedSuggestions.length > 1 ? 's' : ''} &rarr;
            </button>
          </div>
        )}

        <main className="mt-8">
          {view === 'main' ? renderContent() : (
              <SavedSuggestions
                suggestions={savedSuggestions}
                onBack={() => setView('main')}
                onSelect={setSelectedSuggestion}
                onDelete={handleDeleteSuggestion}
              />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;