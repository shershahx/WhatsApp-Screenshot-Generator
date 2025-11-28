import React from 'react';
import StatusBar from './StatusBar';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import InputFooter from './InputFooter';
import { OS_TYPES, THEME_TYPES } from '../../types/constants';

export default function PhoneFrame({ state, onDeleteMessage }) {
  const { os, theme, header, statusBar, messages, backgroundImage } = state;
  const isDark = theme === THEME_TYPES.DARK;
  const isIOS = os === OS_TYPES.IOS;

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-black p-8">
      <div 
        id="phone-preview"
        className={`relative ${isIOS ? 'w-[375px] h-[812px]' : 'w-[360px] h-[740px]'} rounded-[3rem] overflow-hidden shadow-2xl border-8 ${
          isDark ? 'border-gray-900' : 'border-gray-800'
        }`}
      >
        {/* Phone Notch (iOS only) */}
        {isIOS && (
          <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 ${isDark ? 'bg-black' : 'bg-white'} h-7 w-40 rounded-b-3xl z-50`}></div>
        )}

        {/* Phone Screen */}
        <div className={`h-full flex flex-col ${isDark ? 'bg-black' : 'bg-white'} font-${isIOS ? 'ios' : 'android'}`}>
          <StatusBar os={os} theme={theme} statusBar={statusBar} />
          <ChatHeader os={os} theme={theme} header={header} />
          <MessageList 
            messages={messages} 
            os={os} 
            theme={theme} 
            backgroundImage={backgroundImage}
            onDeleteMessage={onDeleteMessage}
          />
          <InputFooter os={os} theme={theme} />
        </div>
      </div>
    </div>
  );
}
