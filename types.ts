
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
}

export interface Ingredient {
  id: string;
  name: string;
  quantity: string;
}

export interface Comment {
  id: string;
  user: User;
  body: string;
  createdAt: string;
}

export enum RecipeDifficulty {
    EASY = 'Easy',
    MEDIUM = 'Medium',
    HARD = 'Hard'
}

export interface Recipe {
  id: string;
  owner: User;
  title: string;
  countryOfOrigin: string;
  cuisineTags: string[];
  difficulty: RecipeDifficulty;
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  description: string;
  steps: string[];
  ingredients: Ingredient[];
  images: string[];
  isPublic: boolean;
  likes: number;
  saves: number;
  comments: Comment[];
}
