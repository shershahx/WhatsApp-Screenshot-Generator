import React from 'react';
import { MdSignalCellularAlt, MdSignalWifi4Bar, MdBattery90, MdBattery60, MdBattery30 } from 'react-icons/md';
import { OS_TYPES, THEME_TYPES } from '../../types/constants';

export default function StatusBar({ os, theme, statusBar }) {
  const getBatteryIcon = () => {
    const { battery } = statusBar;
    if (battery > 60) return <MdBattery90 size={20} />;
    if (battery > 30) return <MdBattery60 size={20} />;
    return <MdBattery30 size={20} />;
  };

  const getSignalBars = () => {
    const isIOS = os === OS_TYPES.IOS;
    const bars = [];
    
    if (isIOS) {
      // iOS uses circular dots
      for (let i = 0; i < 4; i++) {
        bars.push(
          <div
            key={i}
            className={`rounded-full ${i < statusBar.signal ? 'bg-current' : 'bg-gray-400 opacity-30'}`}
            style={{ width: '5px', height: '5px' }}
          />
        );
      }
    } else {
      // Android uses vertical bars
      for (let i = 0; i < 4; i++) {
        bars.push(
          <div
            key={i}
            className={`w-1 rounded-sm ${i < statusBar.signal ? 'bg-current' : 'bg-gray-400 opacity-30'}`}
            style={{ height: `${(i + 1) * 3 + 2}px` }}
          />
        );
      }
    }
    return bars;
  };

  const isDark = theme === THEME_TYPES.DARK;
  const textColor = isDark ? 'text-white' : 'text-black';

  return (
    <div className={`flex items-center justify-between px-6 py-2 text-xs font-medium ${textColor}`}>
      <div className="flex items-center">
        <span className="leading-none">{statusBar.time}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className={`flex ${os === OS_TYPES.IOS ? 'items-center gap-1' : 'items-end gap-0.5'}`}>
          {getSignalBars()}
        </div>
        {statusBar.wifi && <MdSignalWifi4Bar size={16} className="flex-shrink-0" />}
        <div className="flex items-center gap-0.5">
          <span className="leading-none flex-shrink-0">{getBatteryIcon()}</span>
          <span className="text-xs leading-none">{statusBar.battery}%</span>
        </div>
      </div>
    </div>
  );
}
