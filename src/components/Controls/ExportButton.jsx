import React from 'react';
import html2canvas from 'html2canvas';
import { MdDownload, MdRefresh } from 'react-icons/md';

export default function ExportButton({ onReset }) {
  const handleExport = async () => {
    const phoneFrame = document.getElementById('phone-preview');
    if (!phoneFrame) return;

    try {
      const canvas = await html2canvas(phoneFrame, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const link = document.createElement('a');
      link.download = `mockchat-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export. Please try again.');
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleExport}
        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg"
      >
        <MdDownload size={20} />
        Export as PNG
      </button>
      <button
        onClick={onReset}
        className="py-3 px-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors shadow-lg"
        title="Reset Chat"
      >
        <MdRefresh size={20} />
      </button>
    </div>
  );
}
