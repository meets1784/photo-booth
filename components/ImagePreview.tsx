import React from 'react';
import { DownloadIcon, RotateCwIcon, XIcon } from './icons';

interface ImagePreviewProps {
  title: string;
  src: string;
  onDownload: () => void;
  onRotate?: () => void;
  onClear?: () => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({ title, src, onDownload, onRotate, onClear }) => {
  return (
    <div className="flex flex-col h-full w-full">
        <h3 className="text-xl font-semibold mb-3 text-center text-indigo-300">{title}</h3>
        <div className="flex-1 relative w-full overflow-hidden rounded-lg bg-black/20">
            <img src={src} alt={title} className="w-full h-full object-contain" />
             {onClear && (
                 <button
                    onClick={onClear}
                    className="absolute top-2 right-2 p-1.5 bg-gray-900/50 hover:bg-red-600 rounded-full text-white transition-colors"
                    title="Clear Image"
                >
                    <XIcon className="w-5 h-5" />
                </button>
             )}
        </div>
        <div className="flex justify-center space-x-2 mt-4">
            <button
              onClick={onDownload}
              className="p-2 bg-green-600 hover:bg-green-700 rounded-full text-white transition-colors"
              title="Download Image"
            >
              <DownloadIcon className="w-5 h-5" />
            </button>
            {onRotate && (
              <button
                onClick={onRotate}
                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white transition-colors"
                title="Rotate Image"
              >
                <RotateCwIcon className="w-5 h-5" />
              </button>
            )}
      </div>
    </div>
  );
};