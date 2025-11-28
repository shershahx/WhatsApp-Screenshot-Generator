import React from 'react';
import { MdSignalWifi4Bar, MdSignalWifiOff, MdBattery90 } from 'react-icons/md';

export default function StatusBarForm({ statusBar, onUpdate }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">
        Status Bar
      </h3>
      
      <div className="mb-4">
        <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
          Time
        </label>
        <input
          type="text"
          value={statusBar.time}
          onChange={(e) => onUpdate({ time: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="9:41 AM"
        />
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
          Battery Level (%)
        </label>
        <input
          type="number"
          min="0"
          max="100"
          value={statusBar.battery}
          onChange={(e) => onUpdate({ battery: parseInt(e.target.value) || 0 })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
          Signal Strength (Bars)
        </label>
        <input
          type="number"
          min="0"
          max="4"
          value={statusBar.signal}
          onChange={(e) => onUpdate({ signal: parseInt(e.target.value) || 0 })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="wifi-toggle"
          checked={statusBar.wifi}
          onChange={(e) => onUpdate({ wifi: e.target.checked })}
          className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
        />
        <label htmlFor="wifi-toggle" className="text-xs font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
          {statusBar.wifi ? <MdSignalWifi4Bar size={20} /> : <MdSignalWifiOff size={20} />}
          WiFi Enabled
        </label>
      </div>
    </div>
  );
}
