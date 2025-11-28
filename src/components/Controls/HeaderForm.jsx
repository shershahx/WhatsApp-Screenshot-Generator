import React, { useRef } from 'react';
import { FaUser } from 'react-icons/fa';

export default function HeaderForm({ header, onUpdate }) {
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ avatarUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">
        Chat Header
      </h3>
      
      <div className="mb-4">
        <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
          Profile Picture
        </label>
        <div className="flex items-center gap-4">
          <div 
            className="w-16 h-16 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => fileInputRef.current?.click()}
          >
            {header.avatarUrl ? (
              <img src={header.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <FaUser size={24} className="text-gray-500" />
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors"
          >
            Upload Image
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
          Name
        </label>
        <input
          type="text"
          value={header.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter contact name"
        />
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
          Status
        </label>
        <input
          type="text"
          value={header.status}
          onChange={(e) => onUpdate({ status: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Online, Typing..., etc."
        />
      </div>
    </div>
  );
}
