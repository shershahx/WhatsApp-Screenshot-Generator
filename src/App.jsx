import React, { useEffect } from 'react';
import { useChatGenerator } from './hooks/useChatGenerator';
import OSToggle from './components/Controls/OSToggle';
import ThemeToggle from './components/Controls/ThemeToggle';
import HeaderForm from './components/Controls/HeaderForm';
import StatusBarForm from './components/Controls/StatusBarForm';
import MessageInput from './components/Controls/MessageInput';
import BackgroundForm from './components/Controls/BackgroundForm';
import ExportButton from './components/Controls/ExportButton';
import PhoneFrame from './components/Preview/PhoneFrame';
import { THEME_TYPES } from './types/constants';

function App() {
  const [state, actions] = useChatGenerator();

  // Apply theme to document
  useEffect(() => {
    if (state.theme === THEME_TYPES.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* LEFT PANEL - Configurator (40%) */}
      <div className="w-2/5 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              MockChat Gen
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Create pixel-perfect WhatsApp conversation mockups
            </p>
          </div>

          <div className="space-y-6">
            {/* Global Settings */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
                Global Settings
              </h2>
              <OSToggle 
                currentOS={state.os} 
                onChange={actions.setOS} 
              />
              <ThemeToggle 
                currentTheme={state.theme} 
                onChange={actions.setTheme} 
              />
            </div>

            {/* Status Bar Configuration */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <StatusBarForm 
                statusBar={state.statusBar}
                onUpdate={actions.updateStatusBar}
              />
            </div>

            {/* Chat Header Configuration */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <HeaderForm 
                header={state.header}
                onUpdate={actions.updateHeader}
              />
            </div>

            {/* Background Configuration */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <BackgroundForm 
                backgroundImage={state.backgroundImage}
                onUpdate={actions.setBackground}
              />
            </div>

            {/* Message Input */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <MessageInput 
                currentMessage={state.currentMessage}
                onMessageChange={actions.setCurrentMessage}
                onAddMessage={actions.addMessage}
              />
            </div>

            {/* Export & Reset */}
            <div className="sticky bottom-0 bg-white dark:bg-gray-800 pt-4 pb-2">
              <ExportButton onReset={actions.resetChat} />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Preview (60%) */}
      <div className="w-3/5">
        <PhoneFrame 
          state={state}
          onDeleteMessage={actions.deleteMessage}
        />
      </div>
    </div>
  );
}

export default App;
