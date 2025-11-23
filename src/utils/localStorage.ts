import { GeneratedPrompt } from '../types';

const FAVORITES_KEY = 'ai-prompt-generator-favorites';

export const getFavorites = (): GeneratedPrompt[] => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
};

export const saveFavorite = (prompt: GeneratedPrompt): void => {
  try {
    const favorites = getFavorites();
    const exists = favorites.some(fav => fav.id === prompt.id);

    if (!exists) {
      const updated = [prompt, ...favorites];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    }
  } catch (error) {
    console.error('Error saving favorite:', error);
  }
};

export const removeFavorite = (promptId: string): void => {
  try {
    const favorites = getFavorites();
    const updated = favorites.filter(fav => fav.id !== promptId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error removing favorite:', error);
  }
};

export const isFavorite = (promptId: string): boolean => {
  const favorites = getFavorites();
  return favorites.some(fav => fav.id === promptId);
};
