import React from 'react';
import { MdArrowBack, MdVideocam, MdCall, MdMoreVert } from 'react-icons/md';
import { IoChevronBack } from 'react-icons/io5';
import { FaUser } from 'react-icons/fa';
import { OS_TYPES, THEME_TYPES } from '../../types/constants';

export default function ChatHeader({ os, theme, header }) {
  const isDark = theme === THEME_TYPES.DARK;
  const isIOS = os === OS_TYPES.IOS;

  const bgColor = isDark 
    ? (isIOS ? 'bg-[#1c1c1e]' : 'bg-[#202c33]')
    : (isIOS ? 'bg-[#f6f6f6]' : 'bg-[#008069]');
  
  const textColor = isDark || (!isDark && !isIOS)
    ? 'text-white' 
    : 'text-black';

  if (isIOS) {
    return (
      <div className={`${bgColor} ${textColor} px-4 py-3 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="flex items-center relative">
          <button className="flex items-center text-blue-500 absolute left-0">
            <IoChevronBack size={24} />
            <span className="text-sm">Chats</span>
          </button>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="font-semibold text-base leading-tight">{header.name}</div>
            <div className={`text-xs leading-tight ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {header.status}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Android Layout
  return (
    <div className={`${bgColor} ${textColor} px-4 py-3`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <MdArrowBack size={24} className="cursor-pointer flex-shrink-0" />
          <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center overflow-hidden flex-shrink-0">
            {header.avatarUrl ? (
              <img src={header.avatarUrl} alt={header.name} className="w-full h-full object-cover" />
            ) : (
              <FaUser size={18} className="text-gray-500" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-base leading-tight truncate">{header.name}</div>
            <div className="text-xs opacity-80 leading-tight truncate">{header.status}</div>
          </div>
        </div>
        <div className="flex items-center gap-5 flex-shrink-0">
          <MdVideocam size={24} className="cursor-pointer" />
          <MdCall size={20} className="cursor-pointer" />
          <MdMoreVert size={24} className="cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
