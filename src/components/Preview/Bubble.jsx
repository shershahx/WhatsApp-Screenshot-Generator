import React from 'react';
import { MdCheck, MdDoneAll } from 'react-icons/md';
import { OS_TYPES, THEME_TYPES, MESSAGE_TYPES, MESSAGE_STATUS } from '../../types/constants';

export default function Bubble({ message, os, theme, onDelete }) {
  const isDark = theme === THEME_TYPES.DARK;
  const isIOS = os === OS_TYPES.IOS;
  const isSent = message.type === MESSAGE_TYPES.SENT;

  // Determine bubble colors
  const getBubbleStyle = () => {
    if (isSent) {
      if (isIOS) {
        return isDark 
          ? 'bg-[#056162] text-white' 
          : 'bg-[#DCF8C6] text-black';
      } else {
        return 'bg-[#005c4b] text-white';
      }
    } else {
      if (isIOS) {
        return isDark 
          ? 'bg-[#262d31] text-white' 
          : 'bg-white text-black';
      } else {
        return isDark 
          ? 'bg-[#262d31] text-white' 
          : 'bg-white text-black';
      }
    }
  };

  const getTickColor = () => {
    if (message.status === MESSAGE_STATUS.READ) {
      return isIOS ? 'text-blue-500' : 'text-[#53bdeb]';
    }
    if (isSent && isIOS && !isDark) {
      return 'text-gray-600';
    }
    return isDark ? 'text-gray-400' : 'text-gray-500';
  };

  const borderRadius = isIOS 
    ? (isSent ? 'rounded-[18px] rounded-br-[4px]' : 'rounded-[18px] rounded-bl-[4px]')
    : (isSent ? 'rounded-[8px] rounded-br-[2px]' : 'rounded-[8px] rounded-bl-[2px]');

  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-1 group`}>
      <div className="relative">
        <div
          className={`${getBubbleStyle()} ${borderRadius} px-3 py-2 max-w-xs break-words shadow-md relative`}
        >
          <p className="text-sm whitespace-pre-wrap">{message.text}</p>
          <div className="flex items-center justify-end gap-1 mt-1">
            <span className={`text-xs ${isSent ? 'opacity-70' : 'opacity-60'}`}>
              {message.timestamp}
            </span>
            {isSent && (
              <span className={getTickColor()}>
                {message.status === MESSAGE_STATUS.SENT && <MdCheck size={14} />}
                {(message.status === MESSAGE_STATUS.DELIVERED || message.status === MESSAGE_STATUS.READ) && (
                  <MdDoneAll size={14} />
                )}
              </span>
            )}
          </div>
        </div>
        {/* Delete button on hover */}
        <button
          onClick={() => onDelete(message.id)}
          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold"
        >
          ×
        </button>
      </div>
    </div>
  );
}
