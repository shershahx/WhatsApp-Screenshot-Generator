import React from 'react';
import { MdLightMode, MdDarkMode } from 'react-icons/md';
import { THEME_TYPES } from '../../types/constants';

export default function ThemeToggle({ currentTheme, onChange }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
        Theme
      </label>
      <div className="flex gap-2">
        <button
          onClick={() => onChange(THEME_TYPES.LIGHT)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all ${
            currentTheme === THEME_TYPES.LIGHT
              ? 'bg-yellow-400 text-gray-900 border-yellow-400'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-yellow-400'
          }`}
        >
          <MdLightMode size={20} />
          <span className="font-medium">Light</span>
        </button>
        <button
          onClick={() => onChange(THEME_TYPES.DARK)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all ${
            currentTheme === THEME_TYPES.DARK
              ? 'bg-gray-700 text-white border-gray-700'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-gray-500'
          }`}
        >
          <MdDarkMode size={20} />
          <span className="font-medium">Dark</span>
        </button>
      </div>
    </div>
  );
}
