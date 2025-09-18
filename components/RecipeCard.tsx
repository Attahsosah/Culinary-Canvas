import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Recipe } from '../types';
import ClockIcon from './icons/ClockIcon';
import ChefHatIcon from './icons/ChefHatIcon';
import HeartIcon from './icons/HeartIcon';

interface RecipeCardProps {
  recipe: Recipe;
  isLiked: boolean;
  onToggleLike: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, isLiked, onToggleLike }) => {
  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to recipe page when clicking the button
    e.stopPropagation();
    onToggleLike();
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg dark:shadow-gray-700/50 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300"
    >
      <Link to={`/recipe/${recipe.id}`} className="block">
        <div className="relative">
          <img src={recipe.images[0]} alt={recipe.title} className="w-full h-48 object-cover" />
          <div className="absolute top-2 left-2 bg-white/80 dark:bg-gray-900/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-200">
            {recipe.countryOfOrigin}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate">{recipe.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">by {recipe.owner.displayName}</p>
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 mt-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <ClockIcon className="w-4 h-4 text-orange-500" />
                <span>{recipe.prepTime + recipe.cookTime} min</span>
              </div>
              <div className="flex items-center space-x-1">
                <ChefHatIcon className="w-4 h-4 text-orange-500" />
                <span>{recipe.difficulty}</span>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 1.2 }}
              onClick={handleLikeClick}
              className="flex items-center space-x-1.5 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors duration-200"
              aria-label={isLiked ? 'Unlike this recipe' : 'Like this recipe'}
            >
              <HeartIcon className={`w-5 h-5 ${isLiked ? 'text-red-500 fill-current' : ''}`} />
              <span className="font-medium text-sm">{recipe.likes}</span>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RecipeCard;