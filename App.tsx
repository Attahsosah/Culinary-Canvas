import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RecipePage from './pages/RecipePage';
import CreateRecipePage from './pages/CreateRecipePage';
import ProfilePage from './pages/ProfilePage';
import { MOCK_RECIPES } from './constants';
import { Recipe } from './types';
import { ThemeProvider } from './contexts/ThemeContext';

const LIKED_RECIPES_KEY = 'likedRecipes';

/**
 * Custom hook to manage liked recipes using localStorage for persistence.
 */
const useLikes = () => {
  const [likedIds, setLikedIds] = useState<Set<string>>(() => {
    try {
      const item = window.localStorage.getItem(LIKED_RECIPES_KEY);
      return item ? new Set(JSON.parse(item)) : new Set();
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return new Set();
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LIKED_RECIPES_KEY, JSON.stringify(Array.from(likedIds)));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [likedIds]);

  const toggleLike = useCallback((recipeId: string) => {
    setLikedIds(prevIds => {
      const newIds = new Set(prevIds);
      if (newIds.has(recipeId)) {
        newIds.delete(recipeId);
      } else {
        newIds.add(recipeId);
      }
      return newIds;
    });
  }, []);

  const isLiked = useCallback((recipeId: string) => {
    return likedIds.has(recipeId);
  }, [likedIds]);

  return { isLiked, toggleLike };
};


const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>(MOCK_RECIPES);
  const { isLiked, toggleLike } = useLikes();

  const handleToggleLike = (recipeId: string) => {
    const currentlyLiked = isLiked(recipeId);
    toggleLike(recipeId);

    setRecipes(prevRecipes =>
      prevRecipes.map(recipe => {
        if (recipe.id === recipeId) {
          return {
            ...recipe,
            likes: currentlyLiked ? recipe.likes - 1 : recipe.likes + 1,
          };
        }
        return recipe;
      })
    );
  };

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen font-sans text-gray-800 dark:text-gray-200">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<HomePage searchQuery={searchQuery} recipes={recipes} isLiked={isLiked} onToggleLike={handleToggleLike} />} />
            <Route path="/recipe/:id" element={<RecipePage recipes={recipes} isLiked={isLiked} onToggleLike={handleToggleLike} />} />
            <Route path="/create" element={<CreateRecipePage />} />
            <Route path="/profile/:userId" element={<ProfilePage isLiked={isLiked} onToggleLike={handleToggleLike} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;