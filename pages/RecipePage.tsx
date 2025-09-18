import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Recipe } from '../types';
import ClockIcon from '../components/icons/ClockIcon';
import ChefHatIcon from '../components/icons/ChefHatIcon';
import HeartIcon from '../components/icons/HeartIcon';
import BookmarkIcon from '../components/icons/BookmarkIcon';
import ShareIcon from '../components/icons/ShareIcon';
import { getGeminiProTip } from '../services/geminiService';

interface RecipePageProps {
  recipes: Recipe[];
  isLiked: (recipeId: string) => boolean;
  onToggleLike: (recipeId: string) => void;
}

const RecipePage: React.FC<RecipePageProps> = ({ recipes, isLiked, onToggleLike }) => {
  const { id } = useParams<{ id: string }>();
  const recipe = recipes.find(r => r.id === id);

  const [proTip, setProTip] = useState<string | null>(null);
  const [isLoadingTip, setIsLoadingTip] = useState(true);
  const [tipError, setTipError] = useState<string | null>(null);
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);

  useEffect(() => {
    if (recipe) {
      setIsLoadingTip(true);
      setTipError(null);
      getGeminiProTip(recipe.title)
        .then(tip => {
          setProTip(tip);
        })
        .catch(error => {
          setTipError(error.message || 'Could not load a tip.');
        })
        .finally(() => {
          setIsLoadingTip(false);
        });
    }
  }, [recipe]);

  if (!recipe) {
    return <div className="text-center py-10">Recipe not found.</div>;
  }
  
  const handleLikeClick = () => {
    onToggleLike(recipe.id);
  };

  const handleShareClick = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShowCopiedMessage(true);
      setTimeout(() => setShowCopiedMessage(false), 2500); // Hide after 2.5 seconds
    }).catch(err => {
      console.error("Failed to copy URL:", err);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        {/* Header Section */}
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">{recipe.title}</h1>
              <Link to={`/profile/${recipe.owner.id}`} className="text-md text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors mt-2 block">
                by {recipe.owner.displayName}
              </Link>
            </div>
            <div className="relative flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
                <motion.button whileTap={{ scale: 1.2 }} onClick={handleLikeClick} className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-gray-700 transition-colors" aria-label={isLiked(recipe.id) ? 'Unlike recipe' : 'Like recipe'}>
                    <HeartIcon className={`w-6 h-6 sm:w-7 sm:h-7 ${isLiked(recipe.id) ? 'text-red-500 fill-current' : 'text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-500'}`} />
                </motion.button>
                <button className="p-2 rounded-full hover:bg-orange-50 dark:hover:bg-gray-700 transition-colors" aria-label="Save recipe">
                    <BookmarkIcon className="w-6 h-6 sm:w-7 sm:h-7 text-gray-500 hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400" />
                </button>
                <motion.button whileTap={{ scale: 1.2 }} onClick={handleShareClick} className="p-2 rounded-full hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors" aria-label="Share recipe">
                    <ShareIcon className="w-6 h-6 sm:w-7 sm:h-7 text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400" />
                </motion.button>
                <AnimatePresence>
                    {showCopiedMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="absolute top-full mt-2 right-0 bg-gray-800 text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-lg whitespace-nowrap"
                        >
                            Link Copied!
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">{recipe.description}</p>
        </div>

        {/* Image */}
        <img src={recipe.images[0]} alt={recipe.title} className="w-full h-64 sm:h-96 object-cover" />

        {/* Recipe Stats */}
        <div className="flex justify-around p-4 sm:p-6 bg-gray-50 dark:bg-gray-800/50 border-y border-gray-200 dark:border-gray-700 text-center">
            <div className="flex items-center flex-col sm:flex-row space-x-2">
                <ClockIcon className="w-6 h-6 text-orange-500" />
                <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{recipe.prepTime + recipe.cookTime} min</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Time</p>
                </div>
            </div>
             <div className="flex items-center flex-col sm:flex-row space-x-2">
                <ChefHatIcon className="w-6 h-6 text-orange-500" />
                <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{recipe.difficulty}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Difficulty</p>
                </div>
            </div>
             <div className="flex items-center flex-col sm:flex-row space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{recipe.servings}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Servings</p>
                </div>
            </div>
        </div>
        
        {/* Gemini Pro Tip */}
        <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">Chef's Pro Tip ✨</h2>
            <div className="bg-orange-50 dark:bg-gray-700/50 border-l-4 border-orange-400 p-4 rounded-r-lg">
                {isLoadingTip && <p className="text-gray-600 dark:text-gray-300 animate-pulse">Getting a fresh tip from our AI chef...</p>}
                {tipError && <p className="text-red-600">{tipError}</p>}
                {proTip && <p className="text-gray-700 dark:text-gray-200 whitespace-pre-wrap">{proTip}</p>}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 sm:p-8">
          {/* Ingredients */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Ingredients</h2>
            <ul className="space-y-3">
              {recipe.ingredients.map(ing => (
                <li key={ing.id} className="flex items-baseline">
                  <span className="h-2 w-2 bg-orange-400 rounded-full mr-3 flex-shrink-0"></span>
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{ing.name}</span>
                    <span className="text-gray-600 dark:text-gray-400 text-sm block">{ing.quantity}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Instructions</h2>
            <ol className="space-y-6">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex">
                  <span className="flex-shrink-0 bg-orange-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm mr-4">{index + 1}</span>
                  <p className="text-gray-700 dark:text-gray-300 self-center">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Comments Section */}
        <div className="p-6 sm:p-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Comments ({recipe.comments.length})</h2>
          <div className="space-y-4">
            {recipe.comments.map(comment => (
              <div key={comment.id} className="flex items-start space-x-3">
                <img src={comment.user.avatar} alt={comment.user.displayName} className="w-10 h-10 rounded-full object-cover"/>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-200">{comment.user.displayName} <span className="text-sm text-gray-500 dark:text-gray-400 font-normal ml-2">{comment.createdAt}</span></p>
                  <p className="text-gray-600 dark:text-gray-300">{comment.body}</p>
                </div>
              </div>
            ))}
            {recipe.comments.length === 0 && <p className="text-gray-500 dark:text-gray-400">Be the first to comment!</p>}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default RecipePage;