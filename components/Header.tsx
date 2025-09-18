import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MOCK_USERS } from '../constants';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  const currentUser = MOCK_USERS[0]; // Mock current user

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md dark:shadow-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-2xl font-bold text-orange-600">
              Culinary Canvas
            </Link>
            <nav className="hidden md:flex space-x-6">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200 text-sm font-medium ${isActive ? 'text-orange-500 dark:text-orange-400' : ''}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/create"
                className={({ isActive }) =>
                  `text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200 text-sm font-medium ${isActive ? 'text-orange-500 dark:text-orange-400' : ''}`
                }
              >
                Create Recipe
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-32 sm:w-48 lg:w-64 pl-4 pr-10 py-2 border rounded-full text-sm bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-200 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
             <ThemeToggle />
            <Link to={`/profile/${currentUser.id}`}>
              <img
                src={currentUser.avatar}
                alt={currentUser.displayName}
                className="h-10 w-10 rounded-full object-cover border-2 border-transparent hover:border-orange-500 transition"
              />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;