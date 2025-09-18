import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RecipeCard from '../components/RecipeCard';
import { Recipe } from '../types';

interface HomePageProps {
  searchQuery: string;
  recipes: Recipe[];
  isLiked: (recipeId: string) => boolean;
  onToggleLike: (recipeId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ searchQuery, recipes, isLiked, onToggleLike }) => {
  const filteredRecipes = recipes.filter(recipe => {
    const lowercasedQuery = searchQuery.toLowerCase().trim();
    if (!lowercasedQuery) return true;

    const titleMatch = recipe.title.toLowerCase().includes(lowercasedQuery);
    const tagMatch = recipe.cuisineTags.some(tag => tag.toLowerCase().includes(lowercasedQuery));

    return titleMatch || tagMatch;
  });

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">Discover Your Next Favorite Meal</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Explore thousands of recipes from around the world.</p>
      </div>
      
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
        <span className="font-semibold text-gray-800 dark:text-gray-200">Filter by:</span>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/50 transition">All</button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/50 transition">Italian</button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/50 transition">Thai</button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/50 transition">Mexican</button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/50 transition">Easy</button>
      </div>

      {filteredRecipes.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          <AnimatePresence>
            {filteredRecipes.map(recipe => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe} 
                isLiked={isLiked(recipe.id)}
                onToggleLike={() => onToggleLike(recipe.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
          <h2 className="text-2xl font-semibold">No Recipes Found</h2>
          <p className="mt-2">Try adjusting your search for "{searchQuery}".</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;