import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_USERS, MOCK_RECIPES } from '../constants';
import RecipeCard from '../components/RecipeCard';
import { motion, AnimatePresence } from 'framer-motion';

interface ProfilePageProps {
    isLiked: (recipeId: string) => boolean;
    onToggleLike: (recipeId: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ isLiked, onToggleLike }) => {
    const { userId } = useParams<{ userId: string }>();
    const user = MOCK_USERS.find(u => u.id === userId);
    const userRecipes = MOCK_RECIPES.filter(r => r.owner.id === userId);

    const [activeTab, setActiveTab] = useState('created');

    if (!user) {
        return <div className="text-center py-10">User not found.</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Profile Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                    <img src={user.avatar} alt={user.displayName} className="w-32 h-32 rounded-full object-cover border-4 border-orange-200" />
                    <div className="sm:ml-8 mt-4 sm:mt-0">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{user.displayName}</h1>
                        <p className="text-md text-gray-500 dark:text-gray-400">@{user.username}</p>
                        <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-xl">{user.bio}</p>
                        <div className="mt-4 flex justify-center sm:justify-start space-x-6 text-center">
                            <div>
                                <p className="text-xl font-bold text-gray-800 dark:text-gray-200">{userRecipes.length}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Recipes</p>
                            </div>
                            <div>
                                <p className="text-xl font-bold text-gray-800 dark:text-gray-200">1.2k</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Followers</p>
                            </div>
                            <div>
                                <p className="text-xl font-bold text-gray-800 dark:text-gray-200">340</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Following</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="mb-8 border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab('created')}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'created' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-500'}`}
                    >
                        Created Recipes
                    </button>
                    <button
                        onClick={() => setActiveTab('saved')}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'saved' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-500'}`}
                    >
                        Saved Recipes
                    </button>
                </nav>
            </div>
            
            {/* Recipe Grid */}
            <div>
              <AnimatePresence mode="wait">
                  <motion.div
                      key={activeTab}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                  >
                      {activeTab === 'created' && (
                          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                              <AnimatePresence>
                                  {userRecipes.map(recipe => (
                                      <RecipeCard 
                                        key={recipe.id} 
                                        recipe={recipe} 
                                        isLiked={isLiked(recipe.id)}
                                        onToggleLike={() => onToggleLike(recipe.id)}
                                      />
                                  ))}
                              </AnimatePresence>
                          </motion.div>
                      )}
                      {activeTab === 'saved' && (
                          <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                              <p>Saved recipes feature coming soon!</p>
                          </div>
                      )}
                  </motion.div>
              </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default ProfilePage;