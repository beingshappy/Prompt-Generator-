import { useState } from 'react';
import { Copy, Heart, Check } from 'lucide-react';
import { GeneratedPrompt } from '../types';

interface PromptCardProps {
  prompt: GeneratedPrompt;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

export default function PromptCard({ prompt, isFavorited, onToggleFavorite }: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const contextColors = {
    ui: 'from-blue-500 to-cyan-500',
    marketing: 'from-pink-500 to-rose-500',
    dev: 'from-green-500 to-emerald-500',
    game: 'from-purple-500 to-indigo-500'
  };

  const contextBadgeColors = {
    ui: 'bg-blue-100 text-blue-700',
    marketing: 'bg-pink-100 text-pink-700',
    dev: 'bg-green-100 text-green-700',
    game: 'bg-purple-100 text-purple-700'
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className={`h-2 bg-gradient-to-r ${contextColors[prompt.context]}`} />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${contextBadgeColors[prompt.context]}`}>
            {prompt.context.toUpperCase()}
          </span>

          <button
            onClick={onToggleFavorite}
            className={`p-2 rounded-full transition-all duration-200 ${
              isFavorited
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
          </button>
        </div>

        <p className="text-gray-800 text-lg leading-relaxed mb-6 min-h-[80px]">
          {prompt.text}
        </p>

        <button
          onClick={handleCopy}
          className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white py-3 rounded-xl font-medium hover:from-gray-900 hover:to-black transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              Copy to Clipboard
            </>
          )}
        </button>
      </div>
    </div>
  );
}
