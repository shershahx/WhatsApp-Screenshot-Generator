import React from 'react';
import Bubble from './Bubble';
import { THEME_TYPES } from '../../types/constants';

export default function MessageList({ messages, os, theme, backgroundImage, onDeleteMessage }) {
  const isDark = theme === THEME_TYPES.DARK;
  
  const defaultBg = isDark 
    ? 'bg-[#0b141a]' 
    : 'bg-[#efeae2]';

  return (
    <div 
      className={`flex-1 overflow-y-auto px-4 py-3 ${defaultBg}`}
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      } : {}}
    >
      {messages.length === 0 ? (
        <div className={`flex items-center justify-center h-full ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          <p className="text-center">
            No messages yet.<br />
            Start adding messages from the control panel.
          </p>
        </div>
      ) : (
        messages.map((message) => (
          <Bubble
            key={message.id}
            message={message}
            os={os}
            theme={theme}
            onDelete={onDeleteMessage}
          />
        ))
      )}
    </div>
  );
}
