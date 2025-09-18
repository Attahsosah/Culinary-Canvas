import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} Culinary Canvas. All rights reserved.</p>
        <div className="mt-2 space-x-4 text-sm">
          <a href="#" className="hover:text-orange-500 dark:hover:text-orange-400">About</a>
          <a href="#" className="hover:text-orange-500 dark:hover:text-orange-400">Privacy Policy</a>
          <a href="#" className="hover:text-orange-500 dark:hover:text-orange-400">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;