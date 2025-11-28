import React from 'react';
import { IoLogoApple, IoLogoAndroid } from 'react-icons/io5';
import { OS_TYPES } from '../../types/constants';

export default function OSToggle({ currentOS, onChange }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
        Operating System
      </label>
      <div className="flex gap-2">
        <button
          onClick={() => onChange(OS_TYPES.IOS)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all ${
            currentOS === OS_TYPES.IOS
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-blue-400'
          }`}
        >
          <IoLogoApple size={24} />
          <span className="font-medium">iOS</span>
        </button>
        <button
          onClick={() => onChange(OS_TYPES.ANDROID)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all ${
            currentOS === OS_TYPES.ANDROID
              ? 'bg-green-500 text-white border-green-500'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-green-400'
          }`}
        >
          <IoLogoAndroid size={24} />
          <span className="font-medium">Android</span>
        </button>
      </div>
    </div>
  );
}
