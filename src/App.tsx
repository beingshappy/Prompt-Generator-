import { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, Heart } from 'lucide-react';
import { ContextType, GeneratedPrompt } from './types';
import { generatePrompt } from './utils/promptGenerator';
import { getFavorites, saveFavorite, removeFavorite, isFavorite as checkIsFavorite } from './utils/localStorage';
import ContextSelector from './components/ContextSelector';
import PromptCard from './components/PromptCard';

function App() {
  const [selectedContext, setSelectedContext] = useState<ContextType>('ui');
  const [currentPrompts, setCurrentPrompts] = useState<GeneratedPrompt[]>([]);
  const [favorites, setFavorites] = useState<GeneratedPrompt[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    setFavorites(getFavorites());
    handleGenerate();
  }, []);

  const handleGenerate = () => {
    const prompts = Array.from({ length: 3 }, () => generatePrompt(selectedContext));
    setCurrentPrompts(prompts);
  };

  const handleContextChange = (context: ContextType) => {
    setSelectedContext(context);
    setShowFavorites(false);
  };

  const handleToggleFavorite = (prompt: GeneratedPrompt) => {
    if (checkIsFavorite(prompt.id)) {
      removeFavorite(prompt.id);
    } else {
      saveFavorite(prompt);
    }
    setFavorites(getFavorites());
  };

  useEffect(() => {
    if (selectedContext && !showFavorites) {
      handleGenerate();
    }
  }, [selectedContext]);

  const displayPrompts = showFavorites ? favorites : currentPrompts;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              AI Prompt Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Generate creative prompts for UI design, marketing, development, and game design
          </p>
        </div>

        <div className="mb-8">
          <ContextSelector selected={selectedContext} onSelect={handleContextChange} />
        </div>

        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setShowFavorites(false)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
              !showFavorites
                ? 'bg-gray-900 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            Generated
          </button>

          <button
            onClick={() => setShowFavorites(true)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 relative ${
              showFavorites
                ? 'bg-gray-900 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
            }`}
          >
            <Heart className="w-5 h-5" />
            Favorites
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>

          {!showFavorites && (
            <button
              onClick={handleGenerate}
              className="px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              <RefreshCw className="w-5 h-5" />
              Generate New
            </button>
          )}
        </div>

        {displayPrompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPrompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                isFavorited={checkIsFavorite(prompt.id)}
                onToggleFavorite={() => handleToggleFavorite(prompt)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No favorites yet. Start by generating some prompts!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
