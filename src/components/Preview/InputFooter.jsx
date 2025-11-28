import React from 'react';
import { MdAddCircle, MdInsertEmoticon, MdMic, MdAttachFile } from 'react-icons/md';
import { OS_TYPES, THEME_TYPES } from '../../types/constants';

export default function InputFooter({ os, theme }) {
  const isDark = theme === THEME_TYPES.DARK;
  const isIOS = os === OS_TYPES.IOS;

  const bgColor = isDark 
    ? (isIOS ? 'bg-[#1c1c1e]' : 'bg-[#1f2c33]')
    : (isIOS ? 'bg-[#f6f6f6]' : 'bg-[#f0f2f5]');

  const inputBg = isDark
    ? 'bg-[#2a2a2c]'
    : 'bg-white';

  const textColor = isDark ? 'text-white' : 'text-gray-800';

  return (
    <div className={`${bgColor} px-3 py-2 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
      <div className="flex items-center gap-2">
        {!isIOS && (
          <button className={`${textColor} opacity-70 flex-shrink-0`}>
            <MdInsertEmoticon size={24} />
          </button>
        )}
        
        <div className={`flex-1 flex items-center gap-2 ${inputBg} rounded-full px-4 py-2`}>
          {isIOS && (
            <button className="text-gray-500 flex-shrink-0">
              <MdAddCircle size={24} />
            </button>
          )}
          <input
            type="text"
            placeholder="Message"
            className={`flex-1 bg-transparent outline-none text-sm ${textColor} min-w-0`}
            disabled
          />
          {!isIOS && (
            <button className="text-gray-500 flex-shrink-0">
              <MdAttachFile size={20} />
            </button>
          )}
        </div>

        <button className="text-[#00a884] flex-shrink-0">
          <MdMic size={24} />
        </button>
      </div>
    </div>
  );
}
