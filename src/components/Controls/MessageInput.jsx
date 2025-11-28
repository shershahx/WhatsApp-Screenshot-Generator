import React from 'react';
import { MESSAGE_TYPES } from '../../types/constants';

export default function MessageInput({ currentMessage, onMessageChange, onAddMessage }) {
  const handleSubmit = (type) => {
    if (currentMessage.trim()) {
      onAddMessage(currentMessage, type);
    }
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">
        Add Message
      </h3>
      
      <textarea
        value={currentMessage}
        onChange={(e) => onMessageChange(e.target.value)}
        placeholder="Type your message here..."
        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows="3"
      />
      
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => handleSubmit(MESSAGE_TYPES.SENT)}
          disabled={!currentMessage.trim()}
          className="flex-1 py-2 px-4 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
        >
          Add as Sender
        </button>
        <button
          onClick={() => handleSubmit(MESSAGE_TYPES.RECEIVED)}
          disabled={!currentMessage.trim()}
          className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
        >
          Add as Receiver
        </button>
      </div>
    </div>
  );
}
