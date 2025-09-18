import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RecipeDifficulty } from '../types';

const CreateRecipePage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [countryOfOrigin, setCountryOfOrigin] = useState('');
  const [cuisineTags, setCuisineTags] = useState('');
  const [difficulty, setDifficulty] = useState<RecipeDifficulty>(RecipeDifficulty.EASY);
  const [prepTime, setPrepTime] = useState(0);
  const [cookTime, setCookTime] = useState(0);
  const [servings, setServings] = useState(1);

  const [ingredients, setIngredients] = useState([{ name: '', quantity: '' }]);
  const [steps, setSteps] = useState(['']);
  
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  useEffect(() => {
    // Clean up the object URL on unmount to prevent memory leaks
    return () => {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }
    };
  }, [videoPreview]);

  const handleIngredientChange = (index: number, field: 'name' | 'quantity', value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index][field] = value;
    setIngredients(newIngredients);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: '' }]);
  };

  const removeIngredient = (index: number) => {
    const newIngredients = ingredients.filter((_, i) => i !== index);
    setIngredients(newIngredients);
  };

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };

  const addStep = () => {
    setSteps([...steps, '']);
  };
  
  const removeStep = (index: number) => {
    const newSteps = steps.filter((_, i) => i !== index);
    setSteps(newSteps);
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveVideo = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }
    setVideoFile(null);
    setVideoPreview(null);
    const input = document.getElementById('video-upload') as HTMLInputElement;
    if (input) {
      input.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here,
    // like sending the data to a backend API.
    console.log({
      title,
      description,
      countryOfOrigin,
      cuisineTags: cuisineTags.split(',').map(tag => tag.trim()),
      difficulty,
      prepTime,
      cookTime,
      servings,
      ingredients,
      steps,
      videoFile,
    });
    alert('Recipe submitted! Check the console for the data.');
  };
  
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300";
  const inputClass = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm";
  const removeButtonClass = "flex-shrink-0 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-full transition-colors text-2xl font-bold leading-none h-8 w-8 flex items-center justify-center hover:bg-red-50 dark:hover:bg-gray-700";
  const addButtonClass = "mt-2 text-sm font-medium text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-300";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">Create a New Recipe</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        {/* Basic Info */}
        <fieldset className="space-y-4">
          <legend className="text-xl font-semibold mb-2 sr-only">Basic Information</legend>
          <div>
            <label htmlFor="title" className={labelClass}>Recipe Title</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} placeholder="e.g., Classic Spaghetti Carbonara" required />
          </div>
          <div>
            <label htmlFor="description" className={labelClass}>Description</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className={inputClass} placeholder="A short, enticing description of your recipe." required></textarea>
          </div>
        </fieldset>

        {/* Details Section */}
        <fieldset>
            <legend className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Details</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="countryOfOrigin" className={labelClass}>Country of Origin</label>
                    <input type="text" id="countryOfOrigin" value={countryOfOrigin} onChange={(e) => setCountryOfOrigin(e.target.value)} className={inputClass} placeholder="e.g., Italy" />
                </div>
                <div>
                    <label htmlFor="cuisineTags" className={labelClass}>Cuisine Tags (comma-separated)</label>
                    <input type="text" id="cuisineTags" value={cuisineTags} onChange={(e) => setCuisineTags(e.target.value)} className={inputClass} placeholder="e.g., Pasta, Italian, Dinner" />
                </div>
                <div>
                    <label htmlFor="difficulty" className={labelClass}>Difficulty</label>
                    <select id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value as RecipeDifficulty)} className={inputClass}>
                    {Object.values(RecipeDifficulty).map(level => <option key={level} value={level}>{level}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="servings" className={labelClass}>Servings</label>
                    <input type="number" id="servings" value={servings} onChange={(e) => setServings(Number(e.target.value))} min="1" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="prepTime" className={labelClass}>Prep Time (minutes)</label>
                    <input type="number" id="prepTime" value={prepTime} onChange={(e) => setPrepTime(Number(e.target.value))} min="0" className={inputClass} />
                </div>
                <div>
                    <label htmlFor="cookTime" className={labelClass}>Cook Time (minutes)</label>
                    <input type="number" id="cookTime" value={cookTime} onChange={(e) => setCookTime(Number(e.target.value))} min="0" className={inputClass} />
                </div>
            </div>
        </fieldset>
        
        {/* Ingredients Section */}
        <fieldset>
          <legend className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">Ingredients</legend>
          <div className="space-y-2">
            {ingredients.map((ing, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="text" value={ing.name} onChange={(e) => handleIngredientChange(index, 'name', e.target.value)} placeholder="Ingredient Name" className={`${inputClass} w-1/2`} required />
                <input type="text" value={ing.quantity} onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)} placeholder="Quantity" className={`${inputClass} w-1/2`} required />
                <button type="button" onClick={() => removeIngredient(index)} aria-label="Remove ingredient" className={removeButtonClass}>&times;</button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addIngredient} className={addButtonClass}>+ Add Ingredient</button>
        </fieldset>

        {/* Steps Section */}
        <fieldset>
          <legend className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">Instructions</legend>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-2">
                <span className="mt-2 pt-1 font-bold text-orange-500">{index + 1}.</span>
                <textarea value={step} onChange={(e) => handleStepChange(index, e.target.value)} rows={3} className={inputClass} placeholder={`Step ${index + 1}`} required></textarea>
                <button type="button" onClick={() => removeStep(index)} aria-label="Remove step" className={removeButtonClass}>&times;</button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addStep} className={addButtonClass}>+ Add Step</button>
        </fieldset>
        
        {/* Video Upload Section */}
        <fieldset>
            <legend className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">Recipe Video</legend>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                {videoPreview ? (
                <div className="relative w-full max-w-md">
                    <video src={videoPreview} controls className="w-full rounded-lg shadow-md" />
                    <button 
                    type="button" 
                    onClick={handleRemoveVideo} 
                    className="absolute -top-2 -right-2 bg-white dark:bg-gray-800 rounded-full p-1 shadow-lg hover:bg-red-100 dark:hover:bg-gray-700 transition-colors"
                    aria-label="Remove video"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    </button>
                </div>
                ) : (
                <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0013.5 5.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z" />
                    </svg>
                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                    <label htmlFor="video-upload" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-orange-500">
                        <span>Upload a video</span>
                        <input id="video-upload" name="video-upload" type="file" className="sr-only" accept="video/*" onChange={handleVideoChange} />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">MP4, MOV up to 50MB</p>
                </div>
                )}
            </div>
        </fieldset>

        {/* Submission */}
        <div className="text-center pt-4">
          <button type="submit" className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transform transition-transform">
            Create My Recipe
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreateRecipePage;