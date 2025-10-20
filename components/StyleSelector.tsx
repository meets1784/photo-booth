import React from 'react';
import { STYLE_OPTIONS } from '../constants';
import { StyleOption } from '../types';

interface StyleSelectorProps {
  selectedStyleId: string | null;
  onSelectStyle: (style: StyleOption) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyleId, onSelectStyle }) => {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
        {STYLE_OPTIONS.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelectStyle(style)}
            className={`p-2 text-center text-xs font-medium rounded-md transition-all duration-200
              ${selectedStyleId === style.id
                ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-offset-2 ring-offset-gray-800 ring-indigo-500 scale-105'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
              }`}
          >
            {style.name}
          </button>
        ))}
      </div>
    </div>
  );
};